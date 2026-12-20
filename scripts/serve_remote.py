"""Christmas Particle World — 电脑摄像头 + 静态站点服务。

同时提供：
  - HTTP  : http://<电脑局域网IP>:8092/          （手机可直接用，静态文件 + 电脑摄像头推流）
  - HTTPS : https://<电脑局域网IP>:8443/         （需要手机信任 .tmp/cert/ca.crt，用于调用手机本机摄像头）

电脑摄像头推流（OpenCV，需服务端已安装 opencv-python）：
  GET /cam/stream   multipart/x-mixed-replace MJPEG（手机/浏览器页面实时显示）
  GET /cam/status   JSON 状态
"""
from __future__ import annotations

import argparse
import functools
import http.server
import json
import os
import socket
import ssl
import threading
import time

try:
    import cv2
except Exception:  # pragma: no cover
    cv2 = None


class CameraHub:
    def __init__(self, index: int = 0, width: int = 640, height: int = 480, quality: int = 72):
        self.index = index
        self.width = width
        self.height = height
        self.quality = quality
        self.cond = threading.Condition()
        self.clients = 0
        self.idle_since = None
        self.running = False
        self.frame = None
        self.seq = 0
        self.error = None
        self.thread = None

    def add_client(self) -> None:
        with self.cond:
            self.clients += 1
            self.idle_since = None
            if not self.running:
                self.running = True
                self.error = None
                self.frame = None
                self.seq = 0
                self.thread = threading.Thread(target=self._loop, daemon=True)
                self.thread.start()

    def remove_client(self) -> None:
        with self.cond:
            self.clients = max(0, self.clients - 1)
            self.idle_since = time.time() if self.clients == 0 else None

    def status(self) -> dict:
        with self.cond:
            return {
                'running': self.running,
                'clients': self.clients,
                'seq': self.seq,
                'error': self.error,
                'opencv': cv2 is not None,
            }

    def wait_frame(self, last_seq: int, timeout: float = 0.5):
        """等待新帧；超时返回当前 (seq, frame)。摄像头出错时抛 RuntimeError。"""
        deadline = time.monotonic() + timeout
        with self.cond:
            while self.seq == last_seq and self.running and not self.error:
                remaining = deadline - time.monotonic()
                if remaining <= 0:
                    break
                self.cond.wait(remaining)
            if self.error and self.seq == last_seq:
                raise RuntimeError(self.error)
            return self.seq, self.frame

    def _loop(self) -> None:
        cap = None
        try:
            if cv2 is None:
                raise RuntimeError('服务端未安装 opencv-python（pip install opencv-python）')
            backends = []
            if hasattr(cv2, 'CAP_DSHOW'):
                backends.append(cv2.CAP_DSHOW)
            backends.append(cv2.CAP_ANY)
            for backend in backends:
                c = cv2.VideoCapture(self.index, backend)
                if c.isOpened():
                    cap = c
                    break
                c.release()
            if cap is None:
                raise RuntimeError('无法打开电脑摄像头（可能被其它程序占用，或被系统隐私设置禁用）')
            cap.set(cv2.CAP_PROP_FRAME_WIDTH, self.width)
            cap.set(cv2.CAP_PROP_FRAME_HEIGHT, self.height)
            try:
                cap.set(cv2.CAP_PROP_FPS, 30)
            except Exception:
                pass
            while True:
                with self.cond:
                    if self.clients == 0 and self.idle_since is not None and time.time() - self.idle_since > 2.5:
                        break
                ok, frame = cap.read()
                if not ok or frame is None:
                    time.sleep(0.01)
                    continue
                ok2, buf = cv2.imencode('.jpg', frame, [int(cv2.IMWRITE_JPEG_QUALITY), self.quality])
                if not ok2:
                    continue
                data = buf.tobytes()
                with self.cond:
                    self.frame = data
                    self.seq += 1
                    self.error = None
                    self.cond.notify_all()
        except Exception as exc:  # noqa: BLE001
            with self.cond:
                self.error = str(exc)
                self.cond.notify_all()
        finally:
            if cap is not None:
                cap.release()
            with self.cond:
                self.running = False
                self.thread = None
                self.frame = None
                self.cond.notify_all()


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        super().end_headers()

    def log_message(self, fmt, *args):
        pass

    def _cors(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Headers', '*')

    def do_GET(self):
        path = self.path.split('?', 1)[0]
        if path == '/cam/stream':
            self._stream()
        elif path == '/cam/status':
            self._status()
        else:
            super().do_GET()

    def _status(self):
        hub: CameraHub = self.server.hub  # type: ignore[attr-defined]
        body = json.dumps(hub.status(), ensure_ascii=False).encode('utf-8')
        self.send_response(200)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self._cors()
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _stream(self):
        hub: CameraHub = self.server.hub  # type: ignore[attr-defined]
        hub.add_client()
        try:
            # 先确认摄像头能出帧，避免发了 200 后卡死
            try:
                seq, data = hub.wait_frame(-1, timeout=0.5)
                deadline = time.time() + 10.0
                while data is None and time.time() < deadline:
                    running = False
                    with hub.cond:
                        running = hub.running
                    if not running and hub.error:
                        break
                    if not running and hub.thread is None:
                        break
                    seq, data = hub.wait_frame(-1, timeout=0.3)
            except RuntimeError:
                data = None
            if data is None:
                with hub.cond:
                    err = hub.error or '电脑摄像头未就绪'
                body = json.dumps({'error': err}, ensure_ascii=False).encode('utf-8')
                self.send_response(503)
                self.send_header('Content-Type', 'application/json; charset=utf-8')
                self._cors()
                self.send_header('Content-Length', str(len(body)))
                self.end_headers()
                self.wfile.write(body)
                return

            self.send_response(200)
            self.send_header('Content-Type', 'multipart/x-mixed-replace; boundary=frame')
            self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
            self.send_header('Pragma', 'no-cache')
            self._cors()
            self.end_headers()

            last_seq = -1
            current_seq, current = seq, data
            while True:
                if current is not None and current_seq != last_seq:
                    last_seq = current_seq
                    header = (
                        b'--frame\r\n'
                        b'Content-Type: image/jpeg\r\n'
                        b'Content-Length: ' + str(len(current)).encode('ascii') + b'\r\n\r\n'
                    )
                    self.wfile.write(header)
                    self.wfile.write(current)
                    self.wfile.write(b'\r\n')
                    self.wfile.flush()
                with hub.cond:
                    still = hub.running
                    err = hub.error
                if not still:
                    if err:
                        break
                    # 摄像头暂时停止但当前有客户端：通常不会发生（客户端存在时不会 idle 退出）
                    break
                try:
                    current_seq, current = hub.wait_frame(last_seq, timeout=0.5)
                except RuntimeError:
                    break
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError, TimeoutError, OSError):
            pass
        finally:
            hub.remove_client()


def lan_ip() -> str:
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        try:
            s.connect(('8.8.8.8', 80))
            return s.getsockname()[0]
        finally:
            s.close()
    except Exception:
        return '127.0.0.1'


def make_server(port: int, root: str, hub: CameraHub, ssl_ctx: ssl.SSLContext | None):
    handler = functools.partial(Handler, directory=root)
    srv = http.server.ThreadingHTTPServer(('0.0.0.0', port), handler)
    srv.hub = hub  # type: ignore[attr-defined]
    if ssl_ctx is not None:
        srv.socket = ssl_ctx.wrap_socket(srv.socket, server_side=True)
    return srv


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--root', default='dist')
    ap.add_argument('--http-port', type=int, default=8092)
    ap.add_argument('--https-port', type=int, default=8443)
    ap.add_argument('--cert', default='.tmp/cert/server.crt')
    ap.add_argument('--key', default='.tmp/cert/server.key')
    ap.add_argument('--camera', type=int, default=0)
    ap.add_argument('--no-https', action='store_true')
    ap.add_argument('--no-http', action='store_true')
    args = ap.parse_args()

    root = os.path.abspath(args.root)
    hub = CameraHub(index=args.camera)
    ip = lan_ip()
    servers = []

    if not args.no_http:
        srv = make_server(args.http_port, root, hub, None)
        servers.append(srv)
        print(f'HTTP  ready on http://{ip}:{args.http_port}/  (localhost: http://127.0.0.1:{args.http_port}/)', flush=True)
    if not args.no_https:
        if os.path.exists(args.cert) and os.path.exists(args.key):
            ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
            ctx.load_cert_chain(certfile=args.cert, keyfile=args.key)
            srv = make_server(args.https_port, root, hub, ctx)
            servers.append(srv)
            print(f'HTTPS ready on https://{ip}:{args.https_port}/  (CA: http://{ip}:{args.http_port}/ca.crt)', flush=True)
        else:
            print(f'HTTPS skipped: cert/key not found ({args.cert}, {args.key})', flush=True)

    if not servers:
        raise SystemExit('no server started')
    print('Camera stream: /cam/stream  status: /cam/status', flush=True)
    threads = []
    for srv in servers:
        t = threading.Thread(target=srv.serve_forever, daemon=True)
        t.start()
        threads.append(t)
    try:
        while True:
            time.sleep(3600)
    except KeyboardInterrupt:
        for srv in servers:
            srv.shutdown()


if __name__ == '__main__':
    main()
