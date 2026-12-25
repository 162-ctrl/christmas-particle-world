(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var $d={exports:{}},Ol={};var ax;function jb(){if(ax)return Ol;ax=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:r,type:s,key:h,ref:l!==void 0?l:null,props:u}}return Ol.Fragment=t,Ol.jsx=i,Ol.jsxs=i,Ol}var sx;function Kb(){return sx||(sx=1,$d.exports=jb()),$d.exports}var it=Kb(),tp={exports:{}},ve={};var rx;function Qb(){if(rx)return ve;rx=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),x=Symbol.iterator;function E(N){return N===null||typeof N!="object"?null:(N=x&&N[x]||N["@@iterator"],typeof N=="function"?N:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,M={};function R(N,q,vt){this.props=N,this.context=q,this.refs=M,this.updater=vt||T}R.prototype.isReactComponent={},R.prototype.setState=function(N,q){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,q,"setState")},R.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function O(){}O.prototype=R.prototype;function D(N,q,vt){this.props=N,this.context=q,this.refs=M,this.updater=vt||T}var z=D.prototype=new O;z.constructor=D,y(z,R.prototype),z.isPureReactComponent=!0;var L=Array.isArray;function b(){}var U={H:null,A:null,T:null,S:null},X=Object.prototype.hasOwnProperty;function B(N,q,vt){var Mt=vt.ref;return{$$typeof:r,type:N,key:q,ref:Mt!==void 0?Mt:null,props:vt}}function V(N,q){return B(N.type,q,N.props)}function Z(N){return typeof N=="object"&&N!==null&&N.$$typeof===r}function ht(N){var q={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(vt){return q[vt]})}var P=/\/+/g;function et(N,q){return typeof N=="object"&&N!==null&&N.key!=null?ht(""+N.key):q.toString(36)}function k(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(b,b):(N.status="pending",N.then(function(q){N.status==="pending"&&(N.status="fulfilled",N.value=q)},function(q){N.status==="pending"&&(N.status="rejected",N.reason=q)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function G(N,q,vt,Mt,Rt){var Lt=typeof N;(Lt==="undefined"||Lt==="boolean")&&(N=null);var Jt=!1;if(N===null)Jt=!0;else switch(Lt){case"bigint":case"string":case"number":Jt=!0;break;case"object":switch(N.$$typeof){case r:case t:Jt=!0;break;case v:return Jt=N._init,G(Jt(N._payload),q,vt,Mt,Rt)}}if(Jt)return Rt=Rt(N),Jt=Mt===""?"."+et(N,0):Mt,L(Rt)?(vt="",Jt!=null&&(vt=Jt.replace(P,"$&/")+"/"),G(Rt,q,vt,"",function(oe){return oe})):Rt!=null&&(Z(Rt)&&(Rt=V(Rt,vt+(Rt.key==null||N&&N.key===Rt.key?"":(""+Rt.key).replace(P,"$&/")+"/")+Jt)),q.push(Rt)),1;Jt=0;var bt=Mt===""?".":Mt+":";if(L(N))for(var Pt=0;Pt<N.length;Pt++)Mt=N[Pt],Lt=bt+et(Mt,Pt),Jt+=G(Mt,q,vt,Lt,Rt);else if(Pt=E(N),typeof Pt=="function")for(N=Pt.call(N),Pt=0;!(Mt=N.next()).done;)Mt=Mt.value,Lt=bt+et(Mt,Pt++),Jt+=G(Mt,q,vt,Lt,Rt);else if(Lt==="object"){if(typeof N.then=="function")return G(k(N),q,vt,Mt,Rt);throw q=String(N),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.")}return Jt}function st(N,q,vt){if(N==null)return N;var Mt=[],Rt=0;return G(N,Mt,"","",function(Lt){return q.call(vt,Lt,Rt++)}),Mt}function K(N){if(N._status===-1){var q=N._result,vt=q();vt.then(function(Mt){(N._status===0||N._status===-1)&&(N._status=1,N._result=Mt,vt.status===void 0&&(vt.status="fulfilled",vt.value=Mt))},function(Mt){(N._status===0||N._status===-1)&&(N._status=2,N._result=Mt,vt.status===void 0&&(vt.status="rejected",vt.reason=Mt))}),N._status===-1&&(N._status=0,N._result=vt)}if(N._status===1)return N._result.default;throw N._result}var J=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)};function rt(N){var q=U.T,vt={};vt.types=q!==null?q.types:null,U.T=vt;try{var Mt=N(),Rt=U.S;Rt!==null&&Rt(vt,Mt),typeof Mt=="object"&&Mt!==null&&typeof Mt.then=="function"&&Mt.then(b,J)}catch(Lt){J(Lt)}finally{q!==null&&vt.types!==null&&(q.types=vt.types),U.T=q}}function St(N){var q=U.T;if(q!==null){var vt=q.types;vt===null?q.types=[N]:vt.indexOf(N)===-1&&vt.push(N)}else rt(St.bind(null,N))}var kt={map:st,forEach:function(N,q,vt){st(N,function(){q.apply(this,arguments)},vt)},count:function(N){var q=0;return st(N,function(){q++}),q},toArray:function(N){return st(N,function(q){return q})||[]},only:function(N){if(!Z(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return ve.Activity=g,ve.Children=kt,ve.Component=R,ve.Fragment=i,ve.Profiler=l,ve.PureComponent=D,ve.StrictMode=s,ve.Suspense=p,ve.ViewTransition=_,ve.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=U,ve.__COMPILER_RUNTIME={__proto__:null,c:function(N){return U.H.useMemoCache(N)}},ve.addTransitionType=St,ve.cache=function(N){return function(){return N.apply(null,arguments)}},ve.cacheSignal=function(){return null},ve.cloneElement=function(N,q,vt){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var Mt=y({},N.props),Rt=N.key;if(q!=null)for(Lt in q.key!==void 0&&(Rt=""+q.key),q)!X.call(q,Lt)||Lt==="key"||Lt==="__self"||Lt==="__source"||Lt==="ref"&&q.ref===void 0||(Mt[Lt]=q[Lt]);var Lt=arguments.length-2;if(Lt===1)Mt.children=vt;else if(1<Lt){for(var Jt=Array(Lt),bt=0;bt<Lt;bt++)Jt[bt]=arguments[bt+2];Mt.children=Jt}return B(N.type,Rt,Mt)},ve.createContext=function(N){return N={$$typeof:h,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:u,_context:N},N},ve.createElement=function(N,q,vt){var Mt,Rt={},Lt=null;if(q!=null)for(Mt in q.key!==void 0&&(Lt=""+q.key),q)X.call(q,Mt)&&Mt!=="key"&&Mt!=="__self"&&Mt!=="__source"&&(Rt[Mt]=q[Mt]);var Jt=arguments.length-2;if(Jt===1)Rt.children=vt;else if(1<Jt){for(var bt=Array(Jt),Pt=0;Pt<Jt;Pt++)bt[Pt]=arguments[Pt+2];Rt.children=bt}if(N&&N.defaultProps)for(Mt in Jt=N.defaultProps,Jt)Rt[Mt]===void 0&&(Rt[Mt]=Jt[Mt]);return B(N,Lt,Rt)},ve.createRef=function(){return{current:null}},ve.forwardRef=function(N){return{$$typeof:d,render:N}},ve.isValidElement=Z,ve.lazy=function(N){return{$$typeof:v,_payload:{_status:-1,_result:N},_init:K}},ve.memo=function(N,q){return{$$typeof:m,type:N,compare:q===void 0?null:q}},ve.startTransition=rt,ve.unstable_useCacheRefresh=function(){return U.H.useCacheRefresh()},ve.use=function(N){return U.H.use(N)},ve.useActionState=function(N,q,vt){return U.H.useActionState(N,q,vt)},ve.useCallback=function(N,q){return U.H.useCallback(N,q)},ve.useContext=function(N){return U.H.useContext(N)},ve.useDebugValue=function(){},ve.useDeferredValue=function(N,q){return U.H.useDeferredValue(N,q)},ve.useEffect=function(N,q){return U.H.useEffect(N,q)},ve.useEffectEvent=function(N){return U.H.useEffectEvent(N)},ve.useId=function(){return U.H.useId()},ve.useImperativeHandle=function(N,q,vt){return U.H.useImperativeHandle(N,q,vt)},ve.useInsertionEffect=function(N,q){return U.H.useInsertionEffect(N,q)},ve.useLayoutEffect=function(N,q){return U.H.useLayoutEffect(N,q)},ve.useMemo=function(N,q){return U.H.useMemo(N,q)},ve.useOptimistic=function(N,q){return U.H.useOptimistic(N,q)},ve.useReducer=function(N,q,vt){return U.H.useReducer(N,q,vt)},ve.useRef=function(N){return U.H.useRef(N)},ve.useState=function(N){return U.H.useState(N)},ve.useSyncExternalStore=function(N,q,vt){return U.H.useSyncExternalStore(N,q,vt)},ve.useTransition=function(){return U.H.useTransition()},ve.version="19.3.1",ve}var ox;function Tm(){return ox||(ox=1,tp.exports=Qb()),tp.exports}var Ut=Tm(),ep={exports:{}},Pl={},np={exports:{}},ip={};var lx;function Jb(){return lx||(lx=1,(function(r){function t(k,G){var st=k.length;k.push(G);t:for(;0<st;){var K=st-1>>>1,J=k[K];if(0<l(J,G))k[K]=G,k[st]=J,st=K;else break t}}function i(k){return k.length===0?null:k[0]}function s(k){if(k.length===0)return null;var G=k[0],st=k.pop();if(st!==G){k[0]=st;t:for(var K=0,J=k.length,rt=J>>>1;K<rt;){var St=2*(K+1)-1,kt=k[St],N=St+1,q=k[N];if(0>l(kt,st))N<J&&0>l(q,kt)?(k[K]=q,k[N]=st,K=N):(k[K]=kt,k[St]=st,K=St);else if(N<J&&0>l(q,st))k[K]=q,k[N]=st,K=N;else break t}}return G}function l(k,G){var st=k.sortIndex-G.sortIndex;return st!==0?st:k.id-G.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;r.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();r.unstable_now=function(){return h.now()-d}}var p=[],m=[],v=1,g=null,_=3,x=!1,E=!1,T=!1,y=!1,M=typeof setTimeout=="function"?setTimeout:null,R=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function D(k){for(var G=i(m);G!==null;){if(G.callback===null)s(m);else if(G.startTime<=k)s(m),G.sortIndex=G.expirationTime,t(p,G);else break;G=i(m)}}function z(k){if(T=!1,D(k),!E)if(i(p)!==null)E=!0,L||(L=!0,Z());else{var G=i(m);G!==null&&et(z,G.startTime-k)}}var L=!1,b=-1,U=5,X=-1;function B(){return y?!0:!(r.unstable_now()-X<U)}function V(){if(y=!1,L){var k=r.unstable_now();X=k;var G=!0;try{t:{E=!1,T&&(T=!1,R(b),b=-1),x=!0;var st=_;try{e:{for(D(k),g=i(p);g!==null&&!(g.expirationTime>k&&B());){var K=g.callback;if(typeof K=="function"){g.callback=null,_=g.priorityLevel;var J=K(g.expirationTime<=k);if(k=r.unstable_now(),typeof J=="function"){g.callback=J,D(k),G=!0;break e}g===i(p)&&s(p),D(k)}else s(p);g=i(p)}if(g!==null)G=!0;else{var rt=i(m);rt!==null&&et(z,rt.startTime-k),G=!1}}break t}finally{g=null,_=st,x=!1}G=void 0}}finally{G?Z():L=!1}}}var Z;if(typeof O=="function")Z=function(){O(V)};else if(typeof MessageChannel<"u"){var ht=new MessageChannel,P=ht.port2;ht.port1.onmessage=V,Z=function(){P.postMessage(null)}}else Z=function(){M(V,0)};function et(k,G){b=M(function(){k(r.unstable_now())},G)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(k){k.callback=null},r.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<k?Math.floor(1e3/k):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_next=function(k){switch(_){case 1:case 2:case 3:var G=3;break;default:G=_}var st=_;_=G;try{return k()}finally{_=st}},r.unstable_requestPaint=function(){y=!0},r.unstable_runWithPriority=function(k,G){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var st=_;_=k;try{return G()}finally{_=st}},r.unstable_scheduleCallback=function(k,G,st){var K=r.unstable_now();switch(typeof st=="object"&&st!==null?(st=st.delay,st=typeof st=="number"&&0<st?K+st:K):st=K,k){case 1:var J=-1;break;case 2:J=250;break;case 5:J=1073741823;break;case 4:J=1e4;break;default:J=5e3}return J=st+J,k={id:v++,callback:G,priorityLevel:k,startTime:st,expirationTime:J,sortIndex:-1},st>K?(k.sortIndex=st,t(m,k),i(p)===null&&k===i(m)&&(T?(R(b),b=-1):T=!0,et(z,st-K))):(k.sortIndex=J,t(p,k),E||x||(E=!0,L||(L=!0,Z()))),k},r.unstable_shouldYield=B,r.unstable_wrapCallback=function(k){var G=_;return function(){var st=_;_=G;try{return k.apply(this,arguments)}finally{_=st}}}})(ip)),ip}var ux;function $b(){return ux||(ux=1,np.exports=Jb()),np.exports}var ap={exports:{}},$n={};var cx;function tE(){if(cx)return $n;cx=1;var r=Tm();function t(v){var g="https://react.dev/errors/"+v;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)g+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,g,_){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:x==null?null:x===h?h:""+x,children:v,containerInfo:g,implementation:_}}var p=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,g){if(v==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return $n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,$n.browser=function(v){return{$$typeof:u,_reason:v}},$n.createPortal=function(v,g){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return d(v,g,null,_)},$n.flushSync=function(v){var g=p.T,_=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=g,s.p=_,s.d.f()}},$n.preconnect=function(v,g){typeof v=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(v,g))},$n.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},$n.preinit=function(v,g){if(typeof v=="string"&&g&&typeof g.as=="string"){var _=g.as,x=m(_,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,T=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;_==="style"?s.d.S(v,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:x,integrity:E,fetchPriority:T}):_==="script"&&s.d.X(v,{crossOrigin:x,integrity:E,fetchPriority:T,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},$n.preinitModule=function(v,g){if(typeof v=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var _=m(g.as,g.crossOrigin);s.d.M(v,{crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(v)},$n.preload=function(v,g){if(typeof v=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var _=g.as,x=m(_,g.crossOrigin);s.d.L(v,_,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},$n.preloadModule=function(v,g){if(typeof v=="string")if(g){var _=m(g.as,g.crossOrigin);s.d.m(v,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(v)},$n.requestFormReset=function(v){s.d.r(v)},$n.unstable_batchedUpdates=function(v,g){return v(g)},$n.useFormState=function(v,g,_){return p.H.useFormState(v,g,_)},$n.useFormStatus=function(){return p.H.useHostTransitionStatus()},$n.version="19.3.1",$n}var fx;function eE(){if(fx)return ap.exports;fx=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),ap.exports=tE(),ap.exports}var hx;function nE(){if(hx)return Pl;hx=1;var r=$b(),t=Tm(),i=eE();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,o=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(o=c.return,o!==null){a=o;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),e;if(f===o)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==o.return)a=c,o=f;else{for(var S=!1,w=c.child;w;){if(w===a){S=!0,a=c,o=f;break}if(w===o){S=!0,o=c,a=f;break}w=w.sibling}if(!S){for(w=f.child;w;){if(w===a){S=!0,a=f,o=c;break}if(w===o){S=!0,o=f,a=c;break}w=w.sibling}if(!S)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function v(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=v(e),n!==null)return n;e=e.sibling}return null}function g(e,n,a,o,c,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,o,c,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,a,o,c,f))return!0;e=e.sibling}return!1}function _(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function x(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function E(e){var n=[null,null],a=_(e);return a===null||T(n,e,a.child,{foundSelf:!1}),n}function T(e,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(e,n,a.child,o))return!0;a=a.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var M=null,R=null;function O(e,n,a){return e===a?!0:e===n?(M=e,!0):!1}function D(e,n,a){return e===a?(R=e,!1):e===n?(R!==null&&(M=e),!0):!1}function z(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function L(e,n,a){for(var o=0,c=e;c;c=a(c))o++;c=0;for(var f=n;f;f=a(f))c++;for(;0<o-c;)e=a(e),o--;for(;0<c-o;)n=a(n),c--;for(;o--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var b=Object.assign,U=Symbol.for("react.element"),X=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),ht=Symbol.for("react.profiler"),P=Symbol.for("react.consumer"),et=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),st=Symbol.for("react.suspense_list"),K=Symbol.for("react.memo"),J=Symbol.for("react.lazy"),rt=Symbol.for("react.activity"),St=Symbol.for("react.legacy_hidden"),kt=Symbol.for("react.memo_cache_sentinel"),N=Symbol.for("react.view_transition"),q=Symbol.for("react.recoverable"),vt=Symbol.iterator;function Mt(e){return e===null||typeof e!="object"?null:(e=vt&&e[vt]||e["@@iterator"],typeof e=="function"?e:null)}var Rt=Symbol.for("react.client.reference");function Lt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Rt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case V:return"Fragment";case ht:return"Profiler";case Z:return"StrictMode";case G:return"Suspense";case st:return"SuspenseList";case rt:return"Activity";case N:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case B:return"Portal";case et:return e.displayName||"Context";case P:return(e._context.displayName||"Context")+".Consumer";case k:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case K:return n=e.displayName||null,n!==null?n:Lt(e.type)||"Memo";case J:n=e._payload,e=e._init;try{return Lt(e(n))}catch{}}return null}var Jt=Array.isArray,bt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Pt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},ce=[],be=-1;function fe(e){return{current:e}}function xe(e){0>be||(e.current=ce[be],ce[be]=null,be--)}function Xt(e,n){be++,ce[be]=e.current,e.current=n}var Ne=fe(null),we=fe(null),Ke=fe(null),Qe=fe(null);function gn(e,n){switch(Xt(Ke,n),Xt(we,e),Xt(Ne,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?d_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=d_(n),e=p_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}xe(Ne),Xt(Ne,e)}function j(){xe(Ne),xe(we),xe(Ke)}function dn(e){var n=e.memoizedState;n!==null&&(oo._currentValue=n.memoizedState,Xt(Qe,e)),n=Ne.current;var a=p_(n,e.type);n!==a&&(Xt(we,e),Xt(Ne,a))}function De(e){we.current===e&&(xe(Ne),xe(we)),Qe.current===e&&(xe(Qe),oo._currentValue=oe)}var Ie,It;function ke(e){if(Ie===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ie=n&&n[1]||"",It=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ie+e+It}var re=!1;function he(e,n){if(!e||re)return"";re=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var At=function(){throw Error()};if(Object.defineProperty(At.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(At,[])}catch(qt){var $=qt}Reflect.construct(e,[],At)}else{try{At.call()}catch(qt){$=qt}At=!1;try{var ft=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),At=!0,new e}finally{At&&(ft!==void 0?Object.defineProperty(e.prototype,"props",ft):delete e.prototype.props)}}}else{try{throw Error()}catch(qt){$=qt}(At=e())&&typeof At.catch=="function"&&At.catch(function(){})}}catch(qt){if(qt&&$&&typeof qt.stack=="string")return[qt.stack,$.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),S=f[0],w=f[1];if(S&&w){var F=S.split(`
`),at=w.split(`
`);for(c=o=0;o<F.length&&!F[o].includes("DetermineComponentFrameRoot");)o++;for(;c<at.length&&!at[c].includes("DetermineComponentFrameRoot");)c++;if(o===F.length||c===at.length)for(o=F.length-1,c=at.length-1;1<=o&&0<=c&&F[o]!==at[c];)c--;for(;1<=o&&0<=c;o--,c--)if(F[o]!==at[c]){if(o!==1||c!==1)do if(o--,c--,0>c||F[o]!==at[c]){var dt=`
`+F[o].replace(" at new "," at ");return e.displayName&&dt.includes("<anonymous>")&&(dt=dt.replace("<anonymous>",e.displayName)),dt}while(1<=o&&0<=c);break}}}finally{re=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?ke(a):""}function I(e,n){switch(e.tag){case 26:case 27:case 5:return ke(e.type);case 16:return ke("Lazy");case 13:return e.child!==n&&n!==null?ke("Suspense Fallback"):ke("Suspense");case 19:return ke("SuspenseList");case 0:case 15:return he(e.type,!1);case 11:return he(e.type.render,!1);case 1:return he(e.type,!0);case 31:return ke("Activity");case 30:return ke("ViewTransition");default:return""}}function A(e){try{var n="",a=null;do n+=I(e,a),a=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var ot=Object.prototype.hasOwnProperty,Nt=r.unstable_scheduleCallback,_t=r.unstable_cancelCallback,zt=r.unstable_shouldYield,Ft=r.unstable_requestPaint,mt=r.unstable_now,Et=r.unstable_getCurrentPriorityLevel,Bt=r.unstable_ImmediatePriority,H=r.unstable_UserBlockingPriority,yt=r.unstable_NormalPriority,xt=r.unstable_LowPriority,Ht=r.unstable_IdlePriority,Ot=r.log,wt=r.unstable_setDisableYieldValue,ee=null,ue=null;function Dt(e){if(typeof Ot=="function"&&wt(e),ue&&typeof ue.setStrictMode=="function")try{ue.setStrictMode(ee,e)}catch{}}var Kt=Math.clz32?Math.clz32:Ct,tt=Math.log,pt=Math.LN2;function Ct(e){return e>>>=0,e===0?32:31-(tt(e)/pt|0)|0}var jt=256,ie=262144,on=4194304;function Pn(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Mn(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var c=0,f=e.suspendedLanes,S=e.pingedLanes;e=e.warmLanes;var w=o&134217727;return w!==0?(o=w&~f,o!==0?c=Pn(o):(S&=w,S!==0?c=Pn(S):a||(a=w&~e,a!==0&&(c=Pn(a))))):(w=o&~f,w!==0?c=Pn(w):S!==0?c=Pn(S):a||(a=o&~e,a!==0&&(c=Pn(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Xe(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Je(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var o=31-Kt(a),c=1<<o;n|=e[o],a&=~c}return n}function We(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ai(){var e=on;return on<<=1,(on&62914560)===0&&(on=4194304),e}function Bi(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function pi(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function La(e,n,a,o,c,f){var S=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var w=e.entanglements,F=e.expirationTimes,at=e.hiddenUpdates;for(a=S&~a;0<a;){var dt=31-Kt(a),At=1<<dt;w[dt]=0,F[dt]=-1;var $=at[dt];if($!==null)for(at[dt]=null,dt=0;dt<$.length;dt++){var ft=$[dt];ft!==null&&(ft.lane&=-536870913)}a&=~At}o!==0&&ns(e,o,0),f!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=f&~(S&~n))}function ns(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-Kt(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function ko(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-Kt(a),c=1<<o;c&n|e[o]&n&&(e[o]|=n),a&=~c}}function is(e,n){var a=n&-n;return a=(a&42)!==0?1:Xo(a),(a&(e.suspendedLanes|n))!==0?0:a}function Xo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Er(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Wo(){var e=Pt.p;return e!==0?e:(e=window.event,e===void 0?32:Q_(e.type))}function ru(e,n){var a=Pt.p;try{return Pt.p=e,n()}finally{Pt.p=a}}var ta=Math.random().toString(36).slice(2),In="__reactFiber$"+ta,qn="__reactProps$"+ta,C="__reactContainer$"+ta,W="__reactEvents$"+ta,gt="__reactListeners$"+ta,ut="__reactHandles$"+ta,ct="__reactResources$"+ta,Gt="__reactMarker$"+ta,Qt="__reactLoad$"+ta;function Vt(e){delete e[In],delete e[qn],delete e[gt],delete e[ut]}function Yt(e){var n;if(n=e[In])return n;for(var a=e.parentNode;a;){if(n=a[C]||a[In]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=N_(e);e!==null;){if(a=e[In])return a;e=N_(e)}return n}e=a,a=e.parentNode}return null}function te(e){if(e=e[In]||e[C]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function de(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function Me(e){var n=e[ct];return n||(n=e[ct]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Wt(e){e[Gt]=!0}function Re(e){e[Qt]=void 0}var vn=new Set,en={};function He(e,n){_n(e,n),_n(e+"Capture",n)}function _n(e,n){for(en[e]=n,e=0;e<n.length;e++)vn.add(n[e])}var ne=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Gn={},Ge={};function Oa(e){return ot.call(Ge,e)?!0:ot.call(Gn,e)?!1:ne.test(e)?Ge[e]=!0:(Gn[e]=!0,!1)}var me=!1;function Xs(){var e=me;return me=!1,e}function wi(e,n,a){if(Oa(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function Hi(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function ye(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,o)}}function qe(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function mi(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function hn(e,n,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,f=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(S){a=""+S,f.call(this,S)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function yn(e){if(!e._valueTracker){var n=mi(e)?"checked":"value";e._valueTracker=hn(e,n,""+e[n])}}function Gi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=mi(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}var ou=/[\n"\\]/g;function Vi(e){return e.replace(ou,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Df(e,n,a,o,c,f,S,w){e.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?e.type=S:e.removeAttribute("type"),n!=null?S==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+qe(n)):e.value!==""+qe(n)&&(e.value=""+qe(n)):S!=="submit"&&S!=="reset"||e.removeAttribute("value"),n!=null?S==="number"&&e.value==n?Nf(e,qe(e.value)):Nf(e,qe(n)):a!=null?Nf(e,qe(a)):o!=null&&e.removeAttribute("value"),c==null&&f!=null&&(e.defaultChecked=!!f),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.name=""+qe(w):e.removeAttribute("name")}function n0(e,n,a,o,c,f,S,w){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){yn(e);return}a=a!=null?""+qe(a):"",n=n!=null?""+qe(n):a,w||n===e.value||(e.value=n),e.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=w?e.checked:!!o,e.defaultChecked=!!o,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(e.name=S),yn(e)}function Nf(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Tr(e,n,a,o){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&o&&(e[a].defaultSelected=!0)}else{for(a=""+qe(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,o&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function i0(e,n,a){if(n!=null&&(n=""+qe(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+qe(a):""}function a0(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(Jt(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=qe(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),yn(e)}function Ar(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var vM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function s0(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||vM.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function r0(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="",me=!0);for(var c in n)o=n[c],n.hasOwnProperty(c)&&a[c]!==o&&(s0(e,c,o),me=!0)}else for(var f in n)n.hasOwnProperty(f)&&s0(e,f,n[f])}function Uf(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _M=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),xM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function lu(e){return xM.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function pa(){}var Lf=null;function Of(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var wr=null,Rr=null;function o0(e){var n=te(e);if(n&&(e=n.stateNode)){var a=e[qn]||null;t:switch(e=n.stateNode,n.type){case"input":if(Df(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Vi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var c=o[qn]||null;if(!c)throw Error(s(90));Df(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&Gi(o)}break t;case"textarea":i0(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Tr(e,!!a.multiple,n,!1)}}}var Pf=!1;function l0(e,n,a){if(Pf)return e(n,a);Pf=!0;try{var o=e(n);return o}finally{if(Pf=!1,(wr!==null||Rr!==null)&&(lc(),wr&&(n=wr,e=Rr,Rr=wr=null,o0(n),e)))for(n=0;n<e.length;n++)o0(e[n])}}function Yo(e,n){var a=e.stateNode;if(a===null)return null;var o=a[qn]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Pa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),If=!1;if(Pa)try{var qo={};Object.defineProperty(qo,"passive",{get:function(){If=!0}}),window.addEventListener("test",qo,qo),window.removeEventListener("test",qo,qo)}catch{If=!1}var as=null,zf=null,uu=null;function u0(){if(uu)return uu;var e,n=zf,a=n.length,o,c="value"in as?as.value:as.textContent,f=c.length;for(e=0;e<a&&n[e]===c[e];e++);var S=a-e;for(o=1;o<=S&&n[a-o]===c[f-o];o++);return uu=c.slice(e,1<o?1-o:void 0)}function cu(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function fu(){return!0}function c0(){return!1}function ri(e){function n(a,o,c,f,S){this._reactName=a,this._targetInst=c,this.type=o,this.nativeEvent=f,this.target=S,this.currentTarget=null;for(var w in e)e.hasOwnProperty(w)&&(a=e[w],this[w]=a?a(f):f[w]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?fu:c0,this.isPropagationStopped=c0,this}return b(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=fu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=fu)},persist:function(){},isPersistent:fu}),n}var ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hu=ri(ss),Zo=b({},ss,{view:0,detail:0}),SM=ri(Zo),Ff,Bf,jo,du=b({},Zo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==jo&&(jo&&e.type==="mousemove"?(Ff=e.screenX-jo.screenX,Bf=e.screenY-jo.screenY):Bf=Ff=0,jo=e),Ff)},movementY:function(e){return"movementY"in e?e.movementY:Bf}}),f0=ri(du),MM=b({},du,{dataTransfer:0}),yM=ri(MM),bM=b({},Zo,{relatedTarget:0}),Hf=ri(bM),EM=b({},ss,{animationName:0,elapsedTime:0,pseudoElement:0}),TM=ri(EM),AM=b({},ss,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),wM=ri(AM),RM=b({},ss,{data:0}),h0=ri(RM),CM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},DM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},NM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function UM(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=NM[e])?!!n[e]:!1}function Gf(){return UM}var LM=b({},Zo,{key:function(e){if(e.key){var n=CM[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=cu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?DM[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gf,charCode:function(e){return e.type==="keypress"?cu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?cu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),OM=ri(LM),PM=b({},du,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),d0=ri(PM),IM=b({},ss,{submitter:0}),zM=ri(IM),FM=b({},Zo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gf}),BM=ri(FM),HM=b({},ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),GM=ri(HM),VM=b({},du,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),kM=ri(VM),XM=b({},ss,{newState:0,oldState:0,source:0}),WM=ri(XM),YM=[9,13,27,32],Vf=Pa&&"CompositionEvent"in window,Ko=null;Pa&&"documentMode"in document&&(Ko=document.documentMode);var qM=Pa&&"TextEvent"in window&&!Ko,p0=Pa&&(!Vf||Ko&&8<Ko&&11>=Ko),m0=" ",g0=!1;function v0(e,n){switch(e){case"keyup":return YM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Cr=!1;function ZM(e,n){switch(e){case"compositionend":return _0(n);case"keypress":return n.which!==32?null:(g0=!0,m0);case"textInput":return e=n.data,e===m0&&g0?null:e;default:return null}}function jM(e,n){if(Cr)return e==="compositionend"||!Vf&&v0(e,n)?(e=u0(),uu=zf=as=null,Cr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return p0&&n.locale!=="ko"?null:n.data;default:return null}}var KM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function x0(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!KM[e.type]:n==="textarea"}function S0(e,n,a,o){wr?Rr?Rr.push(o):Rr=[o]:wr=o,n=pc(n,"onChange"),0<n.length&&(a=new hu("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var Qo=null,Jo=null;function QM(e){o_(e,0)}function pu(e){var n=de(e);if(Gi(n))return e}function M0(e,n){if(e==="change")return n}var y0=!1;if(Pa){var kf;if(Pa){var Xf="oninput"in document;if(!Xf){var b0=document.createElement("div");b0.setAttribute("oninput","return;"),Xf=typeof b0.oninput=="function"}kf=Xf}else kf=!1;y0=kf&&(!document.documentMode||9<document.documentMode)}function E0(){Qo&&(Qo.detachEvent("onpropertychange",T0),Jo=Qo=null)}function T0(e){if(e.propertyName==="value"&&pu(Jo)){var n=[];S0(n,Jo,e,Of(e)),l0(QM,n)}}function JM(e,n,a){e==="focusin"?(E0(),Qo=n,Jo=a,Qo.attachEvent("onpropertychange",T0)):e==="focusout"&&E0()}function $M(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return pu(Jo)}function ty(e,n){if(e==="click")return pu(n)}function ey(e,n){if(e==="input"||e==="change")return pu(n)}function ny(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Ri=typeof Object.is=="function"?Object.is:ny;function $o(e,n){if(Ri(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var c=a[o];if(!ot.call(n,c)||!Ri(e[c],n[c]))return!1}return!0}function Wf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function A0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function w0(e,n){var a=A0(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=A0(a)}}function R0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?R0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function C0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Wf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Wf(e.document)}return n}function Yf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var iy=Pa&&"documentMode"in document&&11>=document.documentMode,Dr=null,qf=null,tl=null,Zf=!1;function D0(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Zf||Dr==null||Dr!==Wf(o)||(o=Dr,"selectionStart"in o&&Yf(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),tl&&$o(tl,o)||(tl=o,o=pc(qf,"onSelect"),0<o.length&&(n=new hu("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=Dr)))}function Ws(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Nr={animationend:Ws("Animation","AnimationEnd"),animationiteration:Ws("Animation","AnimationIteration"),animationstart:Ws("Animation","AnimationStart"),transitionrun:Ws("Transition","TransitionRun"),transitionstart:Ws("Transition","TransitionStart"),transitioncancel:Ws("Transition","TransitionCancel"),transitionend:Ws("Transition","TransitionEnd")},jf={},N0={};Pa&&(N0=document.createElement("div").style,"AnimationEvent"in window||(delete Nr.animationend.animation,delete Nr.animationiteration.animation,delete Nr.animationstart.animation),"TransitionEvent"in window||delete Nr.transitionend.transition);function Ys(e){if(jf[e])return jf[e];if(!Nr[e])return e;var n=Nr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in N0)return jf[e]=n[a];return e}var U0=Ys("animationend"),L0=Ys("animationiteration"),O0=Ys("animationstart"),ay=Ys("transitionrun"),sy=Ys("transitionstart"),ry=Ys("transitioncancel"),P0=Ys("transitionend"),I0=new Map,Kf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Kf.push("scrollEnd");function ea(e,n){I0.set(e,n),He(n,[e])}var oy=0;function Ia(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=sa.identifierPrefix;var a=oy++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function z0(e){if(e==null||typeof e=="string")return e;var n=null,a=Qr;if(a!==null)for(var o=0;o<a.length;o++){var c=e[a[o]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function za(e,n){return e=z0(e),n=z0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var mu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ki=[],Ur=0,Qf=0;function gu(){for(var e=Ur,n=Qf=Ur=0;n<e;){var a=ki[n];ki[n++]=null;var o=ki[n];ki[n++]=null;var c=ki[n];ki[n++]=null;var f=ki[n];if(ki[n++]=null,o!==null&&c!==null){var S=o.pending;S===null?c.next=c:(c.next=S.next,S.next=c),o.pending=c}f!==0&&F0(a,c,f)}}function vu(e,n,a,o){ki[Ur++]=e,ki[Ur++]=n,ki[Ur++]=a,ki[Ur++]=o,Qf|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function Jf(e,n,a,o){return vu(e,n,a,o),_u(e)}function qs(e,n){return vu(e,null,null,n),_u(e)}function F0(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var c=!1,f=e.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(c=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,c&&n!==null&&(c=31-Kt(a),e=f.hiddenUpdates,o=e[c],o===null?e[c]=[n]:o.push(n),n.lane=a|536870912),f):null}function _u(e){if(50<yl)throw yl=0,oc=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Lr={};function ly(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gi(e,n,a,o){return new ly(e,n,a,o)}function $f(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Fa(e,n){var a=e.alternate;return a===null?(a=gi(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function B0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function xu(e,n,a,o,c,f){var S=0;if(o=e,typeof o=="function")$f(o)&&(S=1);else if(typeof o=="string")S=Ib(e,a,Ne.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(o){case rt:return e=gi(31,a,n,c),e.elementType=rt,e.lanes=f,e;case V:return Zs(a.children,c,f,n);case Z:S=8,c|=24;break;case ht:return e=gi(12,a,n,c|2),e.elementType=ht,e.lanes=f,e;case G:return e=gi(13,a,n,c),e.elementType=G,e.lanes=f,e;case st:return e=gi(19,a,n,c),e.elementType=st,e.lanes=f,e;case St:case N:return e=c|32,e=gi(30,a,n,e),e.elementType=N,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case et:S=10;break t;case P:S=9;break t;case k:S=11;break t;case K:S=14;break t;case J:S=16,o=null;break t}S=29,a=Error(s(130,e===null?"null":typeof e,"")),o=null}return n=gi(S,a,n,c),n.elementType=e,n.type=o,n.lanes=f,n}function Zs(e,n,a,o){return e=gi(7,e,o,n),e.lanes=a,e}function th(e,n,a){return e=gi(6,e,null,n),e.lanes=a,e}function H0(e){var n=gi(18,null,null,0);return n.stateNode=e,n}function eh(e,n,a){return n=gi(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var G0=new WeakMap;function Xi(e,n){if(typeof e=="object"&&e!==null){var a=G0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:A(n)},G0.set(e,n),n)}return{value:e,source:n,stack:A(n)}}var Or=[],Pr=0,Su=null,el=0,Wi=[],Yi=0,rs=null,ma=1,ga="";function Ba(e,n){Or[Pr++]=el,Or[Pr++]=Su,Su=e,el=n}function V0(e,n,a){Wi[Yi++]=ma,Wi[Yi++]=ga,Wi[Yi++]=rs,rs=e;var o=ma;e=ga;var c=32-Kt(o)-1;o&=~(1<<c),a+=1;var f=32-Kt(n)+c;if(30<f){var S=c-c%5;f=(o&(1<<S)-1).toString(32),o>>=S,c-=S,ma=1<<32-Kt(n)+c|a<<c|o,ga=f+e}else ma=1<<f|a<<c|o,ga=e}function Mu(e){e.return!==null&&(Ba(e,1),V0(e,1,0))}function nh(e){for(;e===Su;)Su=Or[--Pr],Or[Pr]=null,el=Or[--Pr],Or[Pr]=null;for(;e===rs;)rs=Wi[--Yi],Wi[Yi]=null,ga=Wi[--Yi],Wi[Yi]=null,ma=Wi[--Yi],Wi[Yi]=null}function k0(e,n){Wi[Yi++]=ma,Wi[Yi++]=ga,Wi[Yi++]=rs,ma=n.id,ga=n.overflow,rs=e}var Vn=null,cn=null,Ce=!1,os=null,qi=!1,ih=Error(s(519));function ls(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw nl(Xi(n,e)),ih}function X0(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[In]=e,n[qn]=o,a){case"dialog":Le("cancel",n),Le("close",n);break;case"iframe":case"object":case"embed":Le("load",n);break;case"video":case"audio":for(a=0;a<El.length;a++)Le(El[a],n);break;case"source":Le("error",n);break;case"img":case"image":case"link":Le("error",n),Le("load",n);break;case"details":Le("toggle",n);break;case"input":Le("invalid",n),n0(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Le("invalid",n);break;case"textarea":Le("invalid",n),a0(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||f_(n.textContent,a)?(o.popover!=null&&(Le("beforetoggle",n),Le("toggle",n)),o.onScroll!=null&&Le("scroll",n),o.onScrollEnd!=null&&Le("scrollend",n),o.onClick!=null&&(n.onclick=pa),n=!0):n=!1,n||ls(e,!0)}function yu(e){for(Vn=e.return;Vn;)switch(Vn.tag){case 5:case 31:case 13:qi=!1;return;case 27:case 3:qi=!0;return;default:Vn=Vn.return}}function Ir(e){if(e!==Vn)return!1;if(!Ce)return yu(e),Ce=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Ld(e.type,e.memoizedProps)),a=!a),a&&cn&&ls(e),yu(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));cn=D_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));cn=D_(e)}else n===27?(n=cn,Es(e.type)?(e=Vd,Vd=null,cn=e):cn=n):cn=Vn?ji(e.stateNode.nextSibling):null;return!0}function js(){cn=Vn=null,Ce=!1}function ah(){var e=os;return e!==null&&(xi===null?xi=e:xi.push.apply(xi,e),os=null),e}function nl(e){os===null?os=[e]:os.push(e)}var sh=fe(null),Ks=null,Ha=null;function us(e,n,a){Xt(sh,n._currentValue),n._currentValue=a}function Ga(e){e._currentValue=sh.current,xe(sh)}function bu(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function rh(e,n,a,o){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var f=c.dependencies;if(f!==null){var S=c.child;f=f.firstContext;t:for(;f!==null;){var w=f;f=c;for(var F=0;F<n.length;F++)if(w.context===n[F]){f.lanes|=a,w=f.alternate,w!==null&&(w.lanes|=a),bu(f.return,a,e),o||(S=null);break t}f=w.next}}else if(c.tag===18){if(S=c.return,S===null)throw Error(s(341));S.lanes|=a,f=S.alternate,f!==null&&(f.lanes|=a),bu(S,a,e),S=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,S=c.alternate,S!==null&&(S.lanes|=a),bu(c.return,a,e),S=c.child,S=S!==null?S.sibling:null):S=c.child;if(S!==null)S.return=c;else for(S=c;S!==null;){if(S===e){S=null;break}if(c=S.sibling,c!==null){c.return=S.return,S=c;break}S=S.return}c=S}}function Qs(e,n,a,o){e=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var S=c.alternate;if(S===null)throw Error(s(387));if(S=S.memoizedProps,S!==null){var w=c.type;Ri(c.pendingProps.value,S.value)||(e!==null?e.push(w):e=[w])}}else if(c===Qe.current){if(S=c.alternate,S===null)throw Error(s(387));S.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(oo):e=[oo])}c=c.return}return e!==null&&rh(n,e,a,o),n.flags|=262144,e!==null}function Eu(e){for(e=e.firstContext;e!==null;){if(!Ri(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Js(e){Ks=e,Ha=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Zn(e){return W0(Ks,e)}function Tu(e,n){return Ks===null&&Js(e),W0(e,n)}function W0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ha===null){if(e===null)throw Error(s(308));Ha=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ha=Ha.next=n;return a}var uy=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},cy=r.unstable_scheduleCallback,fy=r.unstable_NormalPriority,Rn={$$typeof:et,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function oh(){return{controller:new uy,data:new Map,refCount:0}}function il(e){e.refCount--,e.refCount===0&&cy(fy,function(){e.controller.abort()})}function Y0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var o=n[e];a.indexOf(o)===-1&&a.push(o)}}}var al=null;function hy(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var sl=null,lh=0,$s=0,zr=null;function dy(e,n){if(sl===null){var a=sl=[];lh=0,$s=Ed(),zr={status:"pending",value:void 0,then:function(o){a.push(o)}}}return lh++,n.then(q0,q0),n}function q0(){if(--lh===0&&(al=null,sl!==null)){zr!==null&&(zr.status="fulfilled");var e=sl;sl=null,$s=0,zr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function py(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),o}var Z0=bt.S;bt.S=function(e,n){if(Hv=mt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&dy(e,n),al!==null)for(var a=eo;a!==null;)Y0(a,al),a=a.next;if(a=e.types,a!==null){for(var o=eo;o!==null;)Y0(o,a),o=o.next;if($s!==0){o=al,o===null&&(o=al=[]);for(var c=0;c<a.length;c++){var f=a[c];o.indexOf(f)===-1&&o.push(f)}}}Z0!==null&&Z0(e,n)};var tr=fe(null);function uh(){var e=tr.current;return e!==null?e:ln.pooledCache}function Au(e,n){n===null?Xt(tr,tr.current):Xt(tr,n.pool)}function j0(){var e=uh();return e===null?null:{parent:Rn._currentValue,pool:e}}var Fr=Error(s(460)),ch=Error(s(474)),wu=Error(s(542)),Ru={then:function(){}};function K0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Q0(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(pa,pa),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,$0(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(pa,pa);else{if(e=ln,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,$0(e),e}throw nr=n,Fr}}function er(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(nr=a,Fr):a}}var nr=null;function J0(){if(nr===null)throw Error(s(459));var e=nr;return nr=null,e}function $0(e){if(e===Fr||e===wu)throw Error(s(483))}var Br=null,rl=0;function Cu(e){var n=rl;return rl+=1,Br===null&&(Br=[]),Q0(Br,e,n)}function cs(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Du(e,n){throw n.$$typeof===U?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function tg(e){function n(nt,Y){if(e){var lt=nt.deletions;lt===null?(nt.deletions=[Y],nt.flags|=16):lt.push(Y)}}function a(nt,Y){if(!e)return null;for(;Y!==null;)n(nt,Y),Y=Y.sibling;return null}function o(nt){for(var Y=new Map;nt!==null;)nt.key===null?Y.set(nt.index,nt):Y.set(nt.key,nt),nt=nt.sibling;return Y}function c(nt,Y){return nt=Fa(nt,Y),nt.index=0,nt.sibling=null,nt}function f(nt,Y,lt){return nt.index=lt,e?(lt=nt.alternate,lt!==null?(lt=lt.index,lt<Y?(nt.flags|=2,Y):lt):(nt.flags|=134217730,Y)):(nt.flags|=1048576,Y)}function S(nt){return e&&nt.alternate===null&&(nt.flags|=134217730),nt}function w(nt,Y,lt,Tt){return Y===null||Y.tag!==6?(Y=th(lt,nt.mode,Tt),Y.return=nt,Y):(Y=c(Y,lt),Y.return=nt,Y)}function F(nt,Y,lt,Tt){var $t=lt.type;return $t===V?(nt=dt(nt,Y,lt.props.children,Tt,lt.key),cs(nt,lt),nt):Y!==null&&(Y.elementType===$t||typeof $t=="object"&&$t!==null&&$t.$$typeof===J&&er($t)===Y.type)?(Y=c(Y,lt.props),cs(Y,lt),Y.return=nt,Y):(Y=xu(lt.type,lt.key,lt.props,null,nt.mode,Tt),cs(Y,lt),Y.return=nt,Y)}function at(nt,Y,lt,Tt){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==lt.containerInfo||Y.stateNode.implementation!==lt.implementation?(Y=eh(lt,nt.mode,Tt),Y.return=nt,Y):(Y=c(Y,lt.children||[]),Y.return=nt,Y)}function dt(nt,Y,lt,Tt,$t){return Y===null||Y.tag!==7?(Y=Zs(lt,nt.mode,Tt,$t),Y.return=nt,Y):(Y=c(Y,lt),Y.return=nt,Y)}function At(nt,Y,lt){if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return Y=th(""+Y,nt.mode,lt),Y.return=nt,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case X:return lt=xu(Y.type,Y.key,Y.props,null,nt.mode,lt),cs(lt,Y),lt.return=nt,lt;case B:return Y=eh(Y,nt.mode,lt),Y.return=nt,Y;case J:return Y=er(Y),At(nt,Y,lt)}if(Jt(Y)||Mt(Y))return Y=Zs(Y,nt.mode,lt,null),Y.return=nt,Y;if(typeof Y.then=="function")return At(nt,Cu(Y),lt);if(Y.$$typeof===et)return At(nt,Tu(nt,Y),lt);Du(nt,Y)}return null}function $(nt,Y,lt,Tt){var $t=Y!==null?Y.key:null;if(typeof lt=="string"&&lt!==""||typeof lt=="number"||typeof lt=="bigint")return $t!==null?null:w(nt,Y,""+lt,Tt);if(typeof lt=="object"&&lt!==null){switch(lt.$$typeof){case X:return lt.key===$t?F(nt,Y,lt,Tt):null;case B:return lt.key===$t?at(nt,Y,lt,Tt):null;case J:return lt=er(lt),$(nt,Y,lt,Tt)}if(Jt(lt)||Mt(lt))return $t!==null?null:dt(nt,Y,lt,Tt,null);if(typeof lt.then=="function")return $(nt,Y,Cu(lt),Tt);if(lt.$$typeof===et)return $(nt,Y,Tu(nt,lt),Tt);Du(nt,lt)}return null}function ft(nt,Y,lt,Tt,$t){if(typeof Tt=="string"&&Tt!==""||typeof Tt=="number"||typeof Tt=="bigint")return nt=nt.get(lt)||null,w(Y,nt,""+Tt,$t);if(typeof Tt=="object"&&Tt!==null){switch(Tt.$$typeof){case X:return nt=nt.get(Tt.key===null?lt:Tt.key)||null,F(Y,nt,Tt,$t);case B:return nt=nt.get(Tt.key===null?lt:Tt.key)||null,at(Y,nt,Tt,$t);case J:return Tt=er(Tt),ft(nt,Y,lt,Tt,$t)}if(Jt(Tt)||Mt(Tt))return nt=nt.get(lt)||null,dt(Y,nt,Tt,$t,null);if(typeof Tt.then=="function")return ft(nt,Y,lt,Cu(Tt),$t);if(Tt.$$typeof===et)return ft(nt,Y,lt,Tu(Y,Tt),$t);Du(Y,Tt)}return null}function qt(nt,Y,lt,Tt){for(var $t=null,Fe=null,le=Y,pe=Y=0,Nn=null;le!==null&&pe<lt.length;pe++){le.index>pe?(Nn=le,le=null):Nn=le.sibling;var Ve=$(nt,le,lt[pe],Tt);if(Ve===null){le===null&&(le=Nn);break}e&&le&&Ve.alternate===null&&n(nt,le),Y=f(Ve,Y,pe),Fe===null?$t=Ve:Fe.sibling=Ve,Fe=Ve,le=Nn}if(pe===lt.length)return a(nt,le),Ce&&Ba(nt,pe),$t;if(le===null){for(;pe<lt.length;pe++)le=At(nt,lt[pe],Tt),le!==null&&(Y=f(le,Y,pe),Fe===null?$t=le:Fe.sibling=le,Fe=le);return Ce&&Ba(nt,pe),$t}for(le=o(le);pe<lt.length;pe++)Nn=ft(le,nt,pe,lt[pe],Tt),Nn!==null&&(e&&(Ve=Nn.alternate,Ve!==null&&le.delete(Ve.key===null?pe:Ve.key)),Y=f(Nn,Y,pe),Fe===null?$t=Nn:Fe.sibling=Nn,Fe=Nn);return e&&le.forEach(function(Cs){return n(nt,Cs)}),Ce&&Ba(nt,pe),$t}function ae(nt,Y,lt,Tt){if(lt==null)throw Error(s(151));for(var $t=null,Fe=null,le=Y,pe=Y=0,Nn=null,Ve=lt.next();le!==null&&!Ve.done;pe++,Ve=lt.next()){le.index>pe?(Nn=le,le=null):Nn=le.sibling;var Cs=$(nt,le,Ve.value,Tt);if(Cs===null){le===null&&(le=Nn);break}e&&le&&Cs.alternate===null&&n(nt,le),Y=f(Cs,Y,pe),Fe===null?$t=Cs:Fe.sibling=Cs,Fe=Cs,le=Nn}if(Ve.done)return a(nt,le),Ce&&Ba(nt,pe),$t;if(le===null){for(;!Ve.done;pe++,Ve=lt.next())Ve=At(nt,Ve.value,Tt),Ve!==null&&(Y=f(Ve,Y,pe),Fe===null?$t=Ve:Fe.sibling=Ve,Fe=Ve);return Ce&&Ba(nt,pe),$t}for(le=o(le);!Ve.done;pe++,Ve=lt.next())Ve=ft(le,nt,pe,Ve.value,Tt),Ve!==null&&(e&&(Nn=Ve.alternate,Nn!==null&&le.delete(Nn.key===null?pe:Nn.key)),Y=f(Ve,Y,pe),Fe===null?$t=Ve:Fe.sibling=Ve,Fe=Ve);return e&&le.forEach(function(Zb){return n(nt,Zb)}),Ce&&Ba(nt,pe),$t}function Te(nt,Y,lt,Tt){if(typeof lt=="object"&&lt!==null&&lt.type===V&&lt.key===null&&lt.props.ref===void 0&&(lt=lt.props.children),typeof lt=="object"&&lt!==null){switch(lt.$$typeof){case X:t:{for(var $t=lt.key;Y!==null;){if(Y.key===$t){if($t=lt.type,$t===V){if(Y.tag===7){a(nt,Y.sibling),Tt=c(Y,lt.props.children),cs(Tt,lt),Tt.return=nt,nt=Tt;break t}}else if(Y.elementType===$t||typeof $t=="object"&&$t!==null&&$t.$$typeof===J&&er($t)===Y.type){a(nt,Y.sibling),Tt=c(Y,lt.props),cs(Tt,lt),Tt.return=nt,nt=Tt;break t}a(nt,Y);break}else n(nt,Y);Y=Y.sibling}lt.type===V?(Tt=Zs(lt.props.children,nt.mode,Tt,lt.key),cs(Tt,lt),Tt.return=nt,nt=Tt):(Tt=xu(lt.type,lt.key,lt.props,null,nt.mode,Tt),cs(Tt,lt),Tt.return=nt,nt=Tt)}return S(nt);case B:t:{for($t=lt.key;Y!==null;){if(Y.key===$t)if(Y.tag===4&&Y.stateNode.containerInfo===lt.containerInfo&&Y.stateNode.implementation===lt.implementation){a(nt,Y.sibling),Tt=c(Y,lt.children||[]),Tt.return=nt,nt=Tt;break t}else{a(nt,Y);break}else n(nt,Y);Y=Y.sibling}Tt=eh(lt,nt.mode,Tt),Tt.return=nt,nt=Tt}return S(nt);case J:return lt=er(lt),Te(nt,Y,lt,Tt)}if(Jt(lt))return qt(nt,Y,lt,Tt);if(Mt(lt)){if($t=Mt(lt),typeof $t!="function")throw Error(s(150));return lt=$t.call(lt),ae(nt,Y,lt,Tt)}if(typeof lt.then=="function")return Te(nt,Y,Cu(lt),Tt);if(lt.$$typeof===et)return Te(nt,Y,Tu(nt,lt),Tt);Du(nt,lt)}return typeof lt=="string"&&lt!==""||typeof lt=="number"||typeof lt=="bigint"?(lt=""+lt,Y!==null&&Y.tag===6?(a(nt,Y.sibling),Tt=c(Y,lt),Tt.return=nt,nt=Tt):(a(nt,Y),Tt=th(lt,nt.mode,Tt),Tt.return=nt,nt=Tt),S(nt)):a(nt,Y)}return function(nt,Y,lt,Tt){try{rl=0;var $t=Te(nt,Y,lt,Tt);return Br=null,$t}catch(le){if(le===Fr||le===wu)throw le;var Fe=gi(29,le,null,nt.mode);return Fe.lanes=Tt,Fe.return=nt,Fe}}}var ir=tg(!0),eg=tg(!1),fs=!1;function fh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function hh(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function hs(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ds(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Ze&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=_u(e),F0(e,null,a),n}return vu(e,o,n,a),_u(e)}function ol(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,ko(e,a)}}function dh(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=S:f=f.next=S,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var ph=!1;function ll(){if(ph){var e=zr;if(e!==null)throw e}}function ul(e,n,a,o){ph=!1;var c=e.updateQueue;fs=!1;var f=c.firstBaseUpdate,S=c.lastBaseUpdate,w=c.shared.pending;if(w!==null){c.shared.pending=null;var F=w,at=F.next;F.next=null,S===null?f=at:S.next=at,S=F;var dt=e.alternate;dt!==null&&(dt=dt.updateQueue,w=dt.lastBaseUpdate,w!==S&&(w===null?dt.firstBaseUpdate=at:w.next=at,dt.lastBaseUpdate=F))}if(f!==null){var At=c.baseState;S=0,dt=at=F=null,w=f;do{var $=w.lane&-536870913,ft=$!==w.lane;if(ft?(ze&$)===$:(o&$)===$){$!==0&&$===$s&&(ph=!0),dt!==null&&(dt=dt.next={lane:0,tag:w.tag,payload:w.payload,callback:null,next:null});t:{var qt=e,ae=w;$=n;var Te=a;switch(ae.tag){case 1:if(qt=ae.payload,typeof qt=="function"){At=qt.call(Te,At,$);break t}At=qt;break t;case 3:qt.flags=qt.flags&-65537|128;case 0:if(qt=ae.payload,$=typeof qt=="function"?qt.call(Te,At,$):qt,$==null)break t;At=b({},At,$);break t;case 2:fs=!0}}$=w.callback,$!==null&&(e.flags|=64,ft&&(e.flags|=8192),ft=c.callbacks,ft===null?c.callbacks=[$]:ft.push($))}else ft={lane:$,tag:w.tag,payload:w.payload,callback:w.callback,next:null},dt===null?(at=dt=ft,F=At):dt=dt.next=ft,S|=$;if(w=w.next,w===null){if(w=c.shared.pending,w===null)break;ft=w,w=ft.next,ft.next=null,c.lastBaseUpdate=ft,c.shared.pending=null}}while(!0);dt===null&&(F=At),c.baseState=F,c.firstBaseUpdate=at,c.lastBaseUpdate=dt,f===null&&(c.shared.lanes=0),Ss|=S,e.lanes=S,e.memoizedState=At}}function ng(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function ig(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)ng(a[e],n)}var ps=fe(null),Nu=fe(0);function ag(e,n){e=Ya,Xt(Nu,e),Xt(ps,n),Ya=e|n.baseLanes}function mh(){Xt(Nu,Ya),Xt(ps,ps.current)}function gh(){Ya=Nu.current,xe(ps),xe(Nu)}var jn=fe(null),ni=null;function ms(e){var n=e.alternate;Xt(Kn,Kn.current&1),Xt(jn,e),ni===null&&(n===null||ps.current!==null||n.memoizedState!==null)&&(ni=e)}function vh(e){Xt(Kn,Kn.current),Xt(jn,e),ni===null&&(ni=e)}function sg(e){e.tag===22?(Xt(Kn,Kn.current),Xt(jn,e),ni===null&&(ni=e)):gs()}function gs(){Xt(Kn,Kn.current),Xt(jn,jn.current)}function Ci(e){xe(jn),ni===e&&(ni=null),xe(Kn)}var Kn=fe(0);function cl(e,n){Xt(jn,jn.current),Xt(Kn,n)}function _h(e){xe(Kn),xe(jn),ni===e&&(ni=null)}function Uu(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Hd(a)||Gd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Va=0,Ee=null,rn=null,Cn=null,Lu=!1,Hr=!1,ar=!1,Ou=0,fl=0,Gr=null,my=0;function bn(){throw Error(s(321))}function xh(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!Ri(e[a],n[a]))return!1;return!0}function Sh(e,n,a,o,c,f){return Va=f,Ee=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,bt.H=e===null||e.memoizedState===null?Vg:kg,ar=!1,f=a(o,c),ar=!1,Hr&&(f=og(n,a,o,c)),rg(e),f}function rg(e){bt.H=Gu;var n=rn!==null&&rn.next!==null;if(Va=0,Cn=rn=Ee=null,Lu=!1,fl=0,Gr=null,n)throw Error(s(300));e===null||Dn||(e=e.dependencies,e!==null&&Eu(e)&&(Dn=!0))}function og(e,n,a,o){Ee=e;var c=0;do{if(Hr&&(Gr=null),fl=0,Hr=!1,25<=c)throw Error(s(301));if(c+=1,Cn=rn=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}bt.H=by,f=n(a,o)}while(Hr);return f}function gy(){var e=bt.H,n=e.useState()[0];return n=typeof n.then=="function"?hl(n):n,e=e.useState()[0],(rn!==null?rn.memoizedState:null)!==e&&(Ee.flags|=1024),n}function Mh(){var e=Ou!==0;return Ou=0,e}function yh(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function bh(e){if(Lu){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Lu=!1}Va=0,Cn=rn=Ee=null,Hr=!1,fl=Ou=0,Gr=null}function oi(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Cn===null?Ee.memoizedState=Cn=e:Cn=Cn.next=e,Cn}function An(){if(rn===null){var e=Ee.alternate;e=e!==null?e.memoizedState:null}else e=rn.next;var n=Cn===null?Ee.memoizedState:Cn.next;if(n!==null)Cn=n,rn=e;else{if(e===null)throw Ee.alternate===null?Error(s(467)):Error(s(310));rn=e,e={memoizedState:rn.memoizedState,baseState:rn.baseState,baseQueue:rn.baseQueue,queue:rn.queue,next:null},Cn===null?Ee.memoizedState=Cn=e:Cn=Cn.next=e}return Cn}function Pu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function hl(e){var n=fl;return fl+=1,Gr===null&&(Gr=[]),e=Q0(Gr,e,n),n=Ee,(Cn===null?n.memoizedState:Cn.next)===null&&(n=n.alternate,bt.H=n===null||n.memoizedState===null?Vg:kg),e}function Iu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return hl(e);if(e.$$typeof===q)return;if(e.$$typeof===et)return Zn(e)}throw Error(s(438,String(e)))}function Eh(e){var n=null,a=Ee.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=Ee.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Pu(),Ee.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=kt;return n.index++,a}function ka(e,n){return typeof n=="function"?n(e):n}function zu(e){var n=An();return Th(n,rn,e)}function Th(e,n,a){var o=e.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var c=e.baseQueue,f=o.pending;if(f!==null){if(c!==null){var S=c.next;c.next=f.next,f.next=S}n.baseQueue=c=f,o.pending=null}if(f=e.baseState,c===null)e.memoizedState=f;else{n=c.next;var w=S=null,F=null,at=n,dt=!1;do{var At=at.lane&-536870913;if(At!==at.lane?(ze&At)===At:(Va&At)===At){var $=at.revertLane;if($===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:at.action,hasEagerState:at.hasEagerState,eagerState:at.eagerState,next:null}),At===$s&&(dt=!0);else if((Va&$)===$){at=at.next,$===$s&&(dt=!0);continue}else At={lane:0,revertLane:at.revertLane,gesture:null,action:at.action,hasEagerState:at.hasEagerState,eagerState:at.eagerState,next:null},F===null?(w=F=At,S=f):F=F.next=At,Ee.lanes|=$,Ss|=$;At=at.action,ar&&a(f,At),f=at.hasEagerState?at.eagerState:a(f,At)}else $={lane:At,revertLane:at.revertLane,gesture:at.gesture,action:at.action,hasEagerState:at.hasEagerState,eagerState:at.eagerState,next:null},F===null?(w=F=$,S=f):F=F.next=$,Ee.lanes|=At,Ss|=At;at=at.next}while(at!==null&&at!==n);if(F===null?S=f:F.next=w,!Ri(f,e.memoizedState)&&(Dn=!0,dt&&(a=zr,a!==null)))throw a;e.memoizedState=f,e.baseState=S,e.baseQueue=F,o.lastRenderedState=f}return c===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function Ah(e){var n=An(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var o=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var S=c=c.next;do f=e(f,S.action),S=S.next;while(S!==c);Ri(f,n.memoizedState)||(Dn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function lg(e,n,a){var o=Ee,c=An(),f=Ce;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var S=!Ri((rn||c).memoizedState,a);if(S&&(c.memoizedState=a,Dn=!0),c=c.queue,Ch(fg.bind(null,o,c,e),[e]),e=c.getSnapshot!==n||S||Cn!==null&&(Cn.memoizedState.tag&1)!==0,Vr(e?9:8,{destroy:void 0},cg.bind(null,o,c,a,n),null),e){if(o.flags|=2048,ln===null)throw Error(s(349));f||(Va&127)!==0||ug(o,n,a)}return a}function ug(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=Ee.updateQueue,n===null?(n=Pu(),Ee.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function cg(e,n,a,o){n.value=a,n.getSnapshot=o,hg(n)&&dg(e)}function fg(e,n,a){return a(function(){hg(n)&&dg(e)})}function hg(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!Ri(e,a)}catch{return!0}}function dg(e){var n=qs(e,2);n!==null&&Si(n,e,2)}function wh(e){var n=oi();if(typeof e=="function"){var a=e;if(e=a(),ar){Dt(!0);try{a()}finally{Dt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ka,lastRenderedState:e},n}function pg(e,n,a,o){return e.baseState=a,Th(e,rn,typeof o=="function"?o:ka)}function vy(e,n,a,o,c){if(Hu(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){f.listeners.push(S)}};bt.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,mg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function mg(e,n){var a=n.action,o=n.payload,c=e.state;if(n.isTransition){var f=bt.T,S={};S.types=f!==null?f.types:null,bt.T=S;try{var w=a(c,o),F=bt.S;F!==null&&F(S,w),gg(e,n,w)}catch(at){Rh(e,n,at)}finally{f!==null&&S.types!==null&&(f.types=S.types),bt.T=f}}else try{f=a(c,o),gg(e,n,f)}catch(at){Rh(e,n,at)}}function gg(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){vg(e,n,o)},function(o){return Rh(e,n,o)}):vg(e,n,a)}function vg(e,n,a){n.status="fulfilled",n.value=a,_g(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,mg(e,a)))}function Rh(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,_g(n),n=n.next;while(n!==o)}e.action=null}function _g(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function xg(e,n){return n}function Sg(e,n){if(Ce){var a=ln.formState;if(a!==null){t:{var o=Ee;if(Ce){if(cn){e:{for(var c=cn,f=qi;c.nodeType!==8;){if(!f){c=null;break e}if(c=ji(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){cn=ji(c.nextSibling),o=c.data==="F!";break t}}ls(o)}o=!1}o&&(n=a[0])}}return a=oi(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xg,lastRenderedState:n},a.queue=o,a=Bg.bind(null,Ee,o),o.dispatch=a,o=wh(!1),f=Oh.bind(null,Ee,!1,o.queue),o=oi(),c={state:n,dispatch:null,action:e,pending:null},o.queue=c,a=vy.bind(null,Ee,c,f,a),c.dispatch=a,o.memoizedState=e,[n,a,!1]}function Mg(e){var n=An();return yg(n,rn,e)}function yg(e,n,a){if(n=Th(e,n,xg)[0],e=zu(ka)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=hl(n)}catch(S){throw S===Fr?wu:S}else o=n;n=An();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(Ee.flags|=2048,Vr(9,{destroy:void 0},_y.bind(null,c,a),null)),[o,f,e]}function _y(e,n){e.action=n}function bg(e){var n=An(),a=rn;if(a!==null)return yg(n,a,e);An(),n=n.memoizedState,a=An();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function Vr(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=Ee.updateQueue,n===null&&(n=Pu(),Ee.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function Eg(){return An().memoizedState}function Fu(e,n,a,o){var c=oi();Ee.flags|=e,c.memoizedState=Vr(1|n,{destroy:void 0},a,o===void 0?null:o)}function Bu(e,n,a,o){var c=An();o=o===void 0?null:o;var f=c.memoizedState.inst;rn!==null&&o!==null&&xh(o,rn.memoizedState.deps)?c.memoizedState=Vr(n,f,a,o):(Ee.flags|=e,c.memoizedState=Vr(1|n,f,a,o))}function Tg(e,n){Fu(8390656,8,e,n)}function Ch(e,n){Bu(2048,8,e,n)}function xy(e){Ee.flags|=4;var n=Ee.updateQueue;if(n===null)n=Pu(),Ee.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Ag(e){var n=An().memoizedState;return xy({ref:n,nextImpl:e}),function(){if((Ze&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function wg(e,n){return Bu(4,2,e,n)}function Rg(e,n){return Bu(4,4,e,n)}function Cg(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Dg(e,n,a){a=a!=null?a.concat([e]):null,Bu(4,4,Cg.bind(null,n,e),a)}function Dh(){}function Ng(e,n){var a=An();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&xh(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function Ug(e,n){var a=An();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&xh(n,o[1]))return o[0];if(o=e(),ar){Dt(!0);try{e()}finally{Dt(!1)}}return a.memoizedState=[o,n],o}function Nh(e,n,a){return a===void 0||(Va&1073741824)!==0&&(ze&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=Vv(),Ee.lanes|=e,Ss|=e,a)}function Lg(e,n,a,o){return Ri(a,n)?a:ps.current!==null?(e=Nh(e,a,o),Ri(e,n)||(Dn=!0),e):(Va&106)===0||(Va&1073741824)!==0&&(ze&261930)===0?(Dn=!0,e.memoizedState=a):(e=Vv(),Ee.lanes|=e,Ss|=e,n)}function Og(e,n,a,o,c){var f=Pt.p;Pt.p=f!==0&&8>f?f:8;var S=bt.T,w={};w.types=S!==null?S.types:null,bt.T=w,Oh(e,!1,n,a);try{var F=c(),at=bt.S;if(at!==null&&at(w,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var dt=py(F,o);dl(e,n,dt,Li(e))}else dl(e,n,o,Li(e))}catch(At){dl(e,n,{then:function(){},status:"rejected",reason:At},Li())}finally{Pt.p=f,S!==null&&w.types!==null&&(S.types=w.types),bt.T=S}}function Sy(){}function Uh(e,n,a,o){if(e.tag!==5)throw Error(s(476));var c=Pg(e).queue;Og(e,c,n,oe,a===null?Sy:function(){return Ig(e),a(o)})}function Pg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ka,lastRenderedState:oe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ka,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Ig(e){var n=Pg(e);n.next===null&&(n=e.alternate.memoizedState),dl(e,n.next.queue,{},Li())}function Lh(){return Zn(oo)}function zg(){return An().memoizedState}function Fg(){return An().memoizedState}function My(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Li();e=hs(a);var o=ds(n,e,a);o!==null&&(Si(o,n,a),ol(o,n,a)),n={cache:oh()},e.payload=n;return}n=n.return}}function yy(e,n,a){var o=Li();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Hu(e)?Hg(n,a):(a=Jf(e,n,a,o),a!==null&&(Si(a,e,o),Gg(a,n,o)))}function Bg(e,n,a){var o=Li();dl(e,n,a,o)}function dl(e,n,a,o){var c={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Hu(e))Hg(n,c);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var S=n.lastRenderedState,w=f(S,a);if(c.hasEagerState=!0,c.eagerState=w,Ri(w,S))return vu(e,n,c,0),ln===null&&gu(),!1}catch{}if(a=Jf(e,n,c,o),a!==null)return Si(a,e,o),Gg(a,n,o),!0}return!1}function Oh(e,n,a,o){if(o={lane:2,revertLane:Ed(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Hu(e)){if(n)throw Error(s(479))}else n=Jf(e,a,o,2),n!==null&&Si(n,e,2)}function Hu(e){var n=e.alternate;return e===Ee||n!==null&&n===Ee}function Hg(e,n){Hr=Lu=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Gg(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,ko(e,a)}}var Gu={readContext:Zn,use:Iu,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useLayoutEffect:bn,useInsertionEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useSyncExternalStore:bn,useId:bn,useHostTransitionStatus:bn,useFormState:bn,useActionState:bn,useOptimistic:bn,useMemoCache:bn,useCacheRefresh:bn,useEffectEvent:bn},Vg={readContext:Zn,use:Iu,useCallback:function(e,n){return oi().memoizedState=[e,n===void 0?null:n],e},useContext:Zn,useEffect:Tg,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Fu(4194308,4,Cg.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Fu(4194308,4,e,n)},useInsertionEffect:function(e,n){Fu(4,2,e,n)},useMemo:function(e,n){var a=oi();n=n===void 0?null:n;var o=e();if(ar){Dt(!0);try{e()}finally{Dt(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=oi();if(a!==void 0){var c=a(n);if(ar){Dt(!0);try{a(n)}finally{Dt(!1)}}}else c=n;return o.memoizedState=o.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},o.queue=e,e=e.dispatch=yy.bind(null,Ee,e),[o.memoizedState,e]},useRef:function(e){var n=oi();return e={current:e},n.memoizedState=e},useState:function(e){e=wh(e);var n=e.queue,a=Bg.bind(null,Ee,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Dh,useDeferredValue:function(e,n){var a=oi();return Nh(a,e,n)},useTransition:function(){var e=wh(!1);return e=Og.bind(null,Ee,e.queue,!0,!1),oi().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=Ee,c=oi();if(Ce){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),ln===null)throw Error(s(349));(ze&127)!==0||ug(o,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,Tg(fg.bind(null,o,f,e),[e]),o.flags|=2048,Vr(9,{destroy:void 0},cg.bind(null,o,f,a,n),null),a},useId:function(){var e=oi(),n=ln.identifierPrefix;if(Ce){var a=ga,o=ma;a=(o&~(1<<32-Kt(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Ou++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=my++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Lh,useFormState:Sg,useActionState:Sg,useOptimistic:function(e){var n=oi();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Oh.bind(null,Ee,!0,a),a.dispatch=n,[e,n]},useMemoCache:Eh,useCacheRefresh:function(){return oi().memoizedState=My.bind(null,Ee)},useEffectEvent:function(e){var n=oi(),a={impl:e};return n.memoizedState=a,function(){if((Ze&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},kg={readContext:Zn,use:Iu,useCallback:Ng,useContext:Zn,useEffect:Ch,useImperativeHandle:Dg,useInsertionEffect:wg,useLayoutEffect:Rg,useMemo:Ug,useReducer:zu,useRef:Eg,useState:function(){return zu(ka)},useDebugValue:Dh,useDeferredValue:function(e,n){var a=An();return Lg(a,rn.memoizedState,e,n)},useTransition:function(){var e=zu(ka)[0],n=An().memoizedState;return[typeof e=="boolean"?e:hl(e),n]},useSyncExternalStore:lg,useId:zg,useHostTransitionStatus:Lh,useFormState:Mg,useActionState:Mg,useOptimistic:function(e,n){var a=An();return pg(a,rn,e,n)},useMemoCache:Eh,useCacheRefresh:Fg,useEffectEvent:Ag},by={readContext:Zn,use:Iu,useCallback:Ng,useContext:Zn,useEffect:Ch,useImperativeHandle:Dg,useInsertionEffect:wg,useLayoutEffect:Rg,useMemo:Ug,useReducer:Ah,useRef:Eg,useState:function(){return Ah(ka)},useDebugValue:Dh,useDeferredValue:function(e,n){var a=An();return rn===null?Nh(a,e,n):Lg(a,rn.memoizedState,e,n)},useTransition:function(){var e=Ah(ka)[0],n=An().memoizedState;return[typeof e=="boolean"?e:hl(e),n]},useSyncExternalStore:lg,useId:zg,useHostTransitionStatus:Lh,useFormState:bg,useActionState:bg,useOptimistic:function(e,n){var a=An();return rn!==null?pg(a,rn,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Eh,useCacheRefresh:Fg,useEffectEvent:Ag};function Ph(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:b({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Ih={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=Li(),c=hs(o);c.payload=n,a!=null&&(c.callback=a),n=ds(e,c,o),n!==null&&(Si(n,e,o),ol(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=Li(),c=hs(o);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=ds(e,c,o),n!==null&&(Si(n,e,o),ol(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Li(),o=hs(a);o.tag=2,n!=null&&(o.callback=n),n=ds(e,o,a),n!==null&&(Si(n,e,a),ol(n,e,a))}};function Xg(e,n,a,o,c,f,S){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,f,S):n.prototype&&n.prototype.isPureReactComponent?!$o(a,o)||!$o(c,f):!0}function Wg(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&Ih.enqueueReplaceState(n,n.state,null)}function sr(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=b({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function Yg(e){mu(e)}function qg(e){console.error(e)}function Zg(e){mu(e)}function Vu(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function jg(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function zh(e,n,a){return a=hs(a),a.tag=3,a.payload={element:null},a.callback=function(){Vu(e,n)},a}function Kg(e){return e=hs(e),e.tag=3,e}function Qg(e,n,a,o){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=o.value;e.payload=function(){return c(f)},e.callback=function(){jg(n,a,o)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(e.callback=function(){jg(n,a,o),typeof c!="function"&&(Ms===null?Ms=new Set([this]):Ms.add(this));var w=o.stack;this.componentDidCatch(o.value,{componentStack:w!==null?w:""})})}function Ey(e,n,a,o,c){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Qs(n,a,c,!0),a=jn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ni===null?uc():a.alternate===null&&En===0&&(En=3),a.flags&=-257,a.flags|=65536,a.lanes=c,o===Ru?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Md(e,o,c)),!1;case 22:return a.flags|=65536,o===Ru?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Md(e,o,c)),!1}throw Error(s(435,a.tag))}return Md(e,o,c),uc(),!1}if(Ce)return n=jn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==ih&&(e=Error(s(422),{cause:o}),nl(Xi(e,a)))):(o!==ih&&(n=Error(s(423),{cause:o}),nl(Xi(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,o=Xi(o,a),c=zh(e.stateNode,o,c),dh(e,c),En!==4&&(En=2)),!1;var f=Error(s(520),{cause:o});if(f=Xi(f,a),Ml===null?Ml=[f]:Ml.push(f),En!==4&&(En=2),n===null)return!0;o=Xi(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=zh(a.stateNode,o,e),dh(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ms===null||!Ms.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=Kg(c),Qg(c,e,a,o),dh(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Fh=Error(s(461)),Dn=!1;function zn(e,n,a,o){n.child=e===null?eg(n,null,a,o):ir(n,e.child,a,o)}function Jg(e,n,a,o,c){a=a.render;var f=n.ref;if("ref"in o){var S={};for(var w in o)w!=="ref"&&(S[w]=o[w])}else S=o;return Js(n),o=Sh(e,n,a,S,f,c),w=Mh(),e!==null&&!Dn?(yh(e,n,c),Xa(e,n,c)):(Ce&&w&&Mu(n),n.flags|=1,zn(e,n,o,c),n.child)}function $g(e,n,a,o,c){if(e===null){var f=a.type;return typeof f=="function"&&!$f(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,tv(e,n,f,o,c)):(e=xu(a.type,null,o,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!Yh(e,c)){var S=f.memoizedProps;if(a=a.compare,a=a!==null?a:$o,a(S,o)&&e.ref===n.ref)return Xa(e,n,c)}return n.flags|=1,e=Fa(f,o),e.ref=n.ref,e.return=n,n.child=e}function tv(e,n,a,o,c){if(e!==null){var f=e.memoizedProps;if($o(f,o)&&e.ref===n.ref)if(Dn=!1,n.pendingProps=o=f,Yh(e,c))(e.flags&131072)!==0&&(Dn=!0);else return n.lanes=e.lanes,Xa(e,n,c)}return Bh(e,n,a,o,c)}function ev(e,n,a,o){var c=o.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(o=n.child=e.child,c=0;o!==null;)c=c|o.lanes|o.childLanes,o=o.sibling;o=c&~f}else o=0,n.child=null;return nv(e,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Au(n,f!==null?f.cachePool:null),f!==null?ag(n,f):mh(),sg(n);else return o=n.lanes=536870912,nv(e,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(Au(n,f.cachePool),ag(n,f),gs(),n.memoizedState=null):(e!==null&&Au(n,null),mh(),gs());return zn(e,n,c,a),n.child}function pl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function nv(e,n,a,o,c){var f=uh();return f=f===null?null:{parent:Rn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&Au(n,null),mh(),sg(n),e!==null&&Qs(e,n,o,!0),n.childLanes=c,null}function ku(e,n){return n=Xu({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function iv(e,n,a){return ir(n,e.child,null,a),e=ku(n,n.pendingProps),e.flags|=2,Ci(n),n.memoizedState=null,e}function Ty(e,n,a){var o=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Ce){if(o.mode==="hidden")return e=ku(n,o),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},pl(null,e);if(vh(n),(e=cn)?(e=C_(e,qi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:rs!==null?{id:ma,overflow:ga}:null,retryLane:536870912,hydrationErrors:null},a=H0(e),a.return=n,n.child=a,Vn=n,cn=null)):e=null,e===null)throw ls(n);return n.lanes=536870912,null}return ku(n,o)}var f=e.memoizedState;if(f!==null){var S=f.dehydrated;if(vh(n),c)if(n.flags&256)n.flags&=-257,n=iv(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(Dn||Qs(e,n,a,!1),c=(a&e.childLanes)!==0,Dn||c){if(ps.current===null){if(o=ln,o!==null&&(S=is(o,a),S!==0&&S!==f.retryLane))throw f.retryLane=S,qs(e,S),Si(o,e,S),Fh;uc()}n=iv(e,n,a)}else e=f.treeContext,cn=ji(S.nextSibling),Vn=n,Ce=!0,os=null,qi=!1,e!==null&&k0(n,e),n=ku(n,o),n.flags|=134221824;return n}return e=Fa(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function kr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Bh(e,n,a,o,c){return Js(n),a=Sh(e,n,a,o,void 0,c),o=Mh(),e!==null&&!Dn?(yh(e,n,c),Xa(e,n,c)):(Ce&&o&&Mu(n),n.flags|=1,zn(e,n,a,c),n.child)}function av(e,n,a,o,c,f){return Js(n),n.updateQueue=null,a=og(n,o,a,c),rg(e),o=Mh(),e!==null&&!Dn?(yh(e,n,f),Xa(e,n,f)):(Ce&&o&&Mu(n),n.flags|=1,zn(e,n,a,f),n.child)}function sv(e,n,a,o,c){if(Js(n),n.stateNode===null){var f=Lr,S=a.contextType;typeof S=="object"&&S!==null&&(f=Zn(S)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Ih,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},fh(n),S=a.contextType,f.context=typeof S=="object"&&S!==null?Zn(S):Lr,f.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(Ph(n,a,S,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(S=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),S!==f.state&&Ih.enqueueReplaceState(f,f.state,null),ul(n,o,f,c),ll(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){f=n.stateNode;var w=n.memoizedProps,F=sr(a,w);f.props=F;var at=f.context,dt=a.contextType;S=Lr,typeof dt=="object"&&dt!==null&&(S=Zn(dt));var At=a.getDerivedStateFromProps;dt=typeof At=="function"||typeof f.getSnapshotBeforeUpdate=="function",w=n.pendingProps!==w,dt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(w||at!==S)&&Wg(n,f,o,S),fs=!1;var $=n.memoizedState;f.state=$,ul(n,o,f,c),ll(),at=n.memoizedState,w||$!==at||fs?(typeof At=="function"&&(Ph(n,a,At,o),at=n.memoizedState),(F=fs||Xg(n,a,F,o,$,at,S))?(dt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=at),f.props=o,f.state=at,f.context=S,o=F):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,hh(e,n),S=n.memoizedProps,dt=sr(a,S),f.props=dt,At=n.pendingProps,$=f.context,at=a.contextType,F=Lr,typeof at=="object"&&at!==null&&(F=Zn(at)),w=a.getDerivedStateFromProps,(at=typeof w=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(S!==At||$!==F)&&Wg(n,f,o,F),fs=!1,$=n.memoizedState,f.state=$,ul(n,o,f,c),ll();var ft=n.memoizedState;S!==At||$!==ft||fs||e!==null&&e.dependencies!==null&&Eu(e.dependencies)?(typeof w=="function"&&(Ph(n,a,w,o),ft=n.memoizedState),(dt=fs||Xg(n,a,dt,o,$,ft,F)||e!==null&&e.dependencies!==null&&Eu(e.dependencies))?(at||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,ft,F),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,ft,F)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||S===e.memoizedProps&&$===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&$===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ft),f.props=o,f.state=ft,f.context=F,o=dt):(typeof f.componentDidUpdate!="function"||S===e.memoizedProps&&$===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&$===e.memoizedState||(n.flags|=1024),o=!1)}return f=o,kr(e,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&o?(n.child=ir(n,e.child,null,c),n.child=ir(n,null,a,c)):zn(e,n,a,c),n.memoizedState=f.state,e=n.child):e=Xa(e,n,c),e}function rv(e,n,a,o){return js(),n.flags|=256,zn(e,n,a,o),n.child}var Hh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Gh(e){return{baseLanes:e,cachePool:j0()}}function Vh(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Ui),e}function ov(e,n,a){var o=n.pendingProps,c=!1,f=(n.flags&128)!==0,S;if((S=f)||(S=e!==null&&e.memoizedState===null?!1:(Kn.current&2)!==0),S&&(c=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,e===null){if(Ce){if(c?ms(n):gs(),(e=cn)?(e=C_(e,qi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:rs!==null?{id:ma,overflow:ga}:null,retryLane:536870912,hydrationErrors:null},a=H0(e),a.return=n,n.child=a,Vn=n,cn=null)):e=null,e===null)throw ls(n);return Gd(e)?n.lanes=32:n.lanes=536870912,null}return f=o.children,o=o.fallback,c?(gs(),c=n.mode,f=Xu({mode:"hidden",children:f},c),o=Zs(o,c,a,null),f.return=n,o.return=n,f.sibling=o,n.child=f,o=n.child,o.memoizedState=Gh(a),o.childLanes=Vh(e,S,a),n.memoizedState=Hh,pl(null,o)):(ms(n),kh(n,f))}var w=e.memoizedState;if(w!==null){var F=w.dehydrated;if(F!==null)return Ay(e,n,f,S,o,F,w,a)}return c?(gs(),c=o.fallback,f=n.mode,w=e.child,F=w.sibling,o=Fa(w,{mode:"hidden",children:o.children}),o.subtreeFlags=w.subtreeFlags&1206910976,F!==null?c=Fa(F,c):(c=Zs(c,f,a,null),c.flags|=2),c.return=n,o.return=n,o.sibling=c,n.child=o,pl(null,o),o=n.child,c=e.child.memoizedState,c===null?c=Gh(a):(f=c.cachePool,f!==null?(w=Rn._currentValue,f=f.parent!==w?{parent:w,pool:w}:f):f=j0(),c={baseLanes:c.baseLanes|a,cachePool:f}),o.memoizedState=c,o.childLanes=Vh(e,S,a),n.memoizedState=Hh,pl(e.child,o)):(ms(n),a=e.child,e=a.sibling,a=Fa(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(S=n.deletions,S===null?(n.deletions=[e],n.flags|=16):S.push(e)),n.child=a,n.memoizedState=null,a)}function kh(e,n){return n=Xu({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Xu(e,n){return e=gi(22,e,null,n),e.lanes=0,e}function Wu(e,n,a){return ir(n,e.child,null,a),e=kh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Ay(e,n,a,o,c,f,S,w){if(a)return n.flags&256?(ms(n),n.flags&=-257,Wu(e,n,w)):n.memoizedState!==null?(gs(),n.child=e.child,n.flags|=128,null):(gs(),f=c.fallback,S=n.mode,c=Xu({mode:"visible",children:c.children},S),f=Zs(f,S,w,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,ir(n,e.child,null,w),c=n.child,c.memoizedState=Gh(w),c.childLanes=Vh(e,o,w),n.memoizedState=Hh,pl(null,c));if(ms(n),Gd(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var F=o.dgst;return o=F,o!==""&&(c=Error(s(419)),c.stack="",c.digest=o,nl({value:c,source:null,stack:null})),Wu(e,n,w)}if(Dn||Qs(e,n,w,!1),o=(w&e.childLanes)!==0,Dn||o){if(ps.current!==null)return Wu(e,n,w);if(o=ln,o!==null&&(c=is(o,w),c!==0&&c!==S.retryLane))throw S.retryLane=c,qs(e,c),Si(o,e,c),Fh;return Hd(f)||uc(),Wu(e,n,w)}return Hd(f)?(n.flags|=192,n.child=e.child,null):(e=S.treeContext,cn=ji(f.nextSibling),Vn=n,Ce=!0,os=null,qi=!1,e!==null&&k0(n,e),n=kh(n,c.children),n.flags|=134221824,n)}function lv(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),bu(e.return,n,a)}function uv(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&Uu(a)===null&&(n=e),e=e.sibling}return n}function Yu(e,n,a,o,c,f){var S=e.memoizedState;S===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:c,treeForkCount:f}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=o,S.tail=a,S.tailMode=c,S.treeForkCount=f)}function Xh(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function Wh(e,n,a){var o=n.pendingProps,c=o.revealOrder,f=o.tail;o=o.children;var S=Kn.current;if(n.flags&128)return cl(n,S),null;var w=(S&2)!==0;if(w?(S=S&1|2,n.flags|=128):S&=1,cl(n,S),c==="backwards"&&e!==null?(Xh(e),zn(e,n,o,a),Xh(e)):zn(e,n,o,a),o=Ce?el:0,!w&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&lv(e,a,n);else if(e.tag===19)lv(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":a=uv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Xh(n)),Yu(n,!0,c,null,f,o);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&Uu(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}Yu(n,!0,a,null,f,o);break;case"together":Yu(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=uv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Yu(n,!1,c,a,f,o)}return n.child}function cv(e,n,a){var o=n.pendingProps;return us(n,n.type,o.value),zn(e,n,o.children,a),n.child}function Xa(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Ss|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Qs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Fa(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Fa(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Yh(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Eu(e)))}function wy(e,n,a){switch(n.tag){case 3:gn(n,n.stateNode.containerInfo),us(n,Rn,e.memoizedState.cache),js();break;case 27:case 5:dn(n);break;case 4:gn(n,n.stateNode.containerInfo);break;case 10:us(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,vh(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return ms(n),n.flags|=128,null;o=Qs(e,n,a,!1);var c=n.child.childLanes;return o||(a&c)!==0?ov(e,n,a):(ms(n),e=Xa(e,n,a),e!==null?e.sibling:null)}ms(n);break;case 19:if(n.flags&128)return Wh(e,n,a);if(c=(e.flags&128)!==0,o=(a&n.childLanes)!==0,o||(Qs(e,n,a,!1),o=(a&n.childLanes)!==0),c){if(o)return Wh(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),cl(n,Kn.current),o)break;return null;case 22:return n.lanes=0,ev(e,n,a,n.pendingProps);case 24:us(n,Rn,e.memoizedState.cache)}return Xa(e,n,a)}function fv(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)Dn=!0;else{if(!Yh(e,a)&&(n.flags&128)===0)return Dn=!1,wy(e,n,a);Dn=(e.flags&131072)!==0}else Dn=!1,Ce&&(n.flags&1048576)!==0&&V0(n,el,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=er(n.elementType),n.type=e,typeof e=="function")$f(e)?(o=sr(e,o),n.tag=1,n=sv(null,n,e,o,a)):(n.tag=0,n=Bh(null,n,e,o,a));else{if(e!=null){var c=e.$$typeof;if(c===k){n.tag=11,n=Jg(null,n,e,o,a);break t}else if(c===K){n.tag=14,n=$g(null,n,e,o,a);break t}else if(c===et){n.tag=10,n.type=e,n=cv(null,n,a);break t}}throw n=Lt(e)||e,Error(s(306,n,""))}}return n;case 0:return Bh(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,c=sr(o,n.pendingProps),sv(e,n,o,c,a);case 3:t:{if(gn(n,n.stateNode.containerInfo),e===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;c=f.element,hh(e,n),ul(n,o,null,a);var S=n.memoizedState;if(o=S.cache,us(n,Rn,o),o!==f.cache&&rh(n,[Rn],a,!0),ll(),o=S.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=rv(e,n,o,a);break t}else if(o!==c){c=Xi(Error(s(424)),n),nl(c),n=rv(e,n,o,a);break t}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,cn=ji(e.firstChild),Vn=n,Ce=!0,os=null,qi=!0,a=eg(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(js(),o===c){n=Xa(e,n,a);break t}zn(e,n,o,a)}n=n.child}return n;case 26:return kr(e,n),e===null?(a=I_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ce||(n.stateNode=m_(n.type,n.pendingProps,Ke.current,n)):n.memoizedState=I_(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return dn(n),e===null&&Ce&&(o=n.stateNode=U_(n.type,n.pendingProps,Ke.current),Vn=n,qi=!0,c=cn,Es(n.type)?(Vd=c,cn=ji(o.firstChild)):cn=c),zn(e,n,n.pendingProps.children,a),kr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Ce&&((c=o=cn)&&(o=Mb(o,n.type,n.pendingProps,qi),o!==null?(n.stateNode=o,Vn=n,cn=ji(o.firstChild),qi=!1,c=!0):c=!1),c||ls(n)),dn(n),c=n.type,f=n.pendingProps,S=e!==null?e.memoizedProps:null,o=f.children,Ld(c,f)?o=null:S!==null&&Ld(c,S)&&(n.flags|=32),n.memoizedState!==null&&(c=Sh(e,n,gy,null,null,a),oo._currentValue=c),kr(e,n),zn(e,n,o,a),n.child;case 6:return e===null&&Ce&&((e=a=cn)&&(a=yb(a,n.pendingProps,qi),a!==null?(n.stateNode=a,Vn=n,cn=null,e=!0):e=!1),e||ls(n)),null;case 13:return ov(e,n,a);case 4:return gn(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=ir(n,null,o,a):zn(e,n,o,a),n.child;case 11:return Jg(e,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,kr(e,n),zn(e,n,o,a),n.child;case 8:return zn(e,n,n.pendingProps.children,a),n.child;case 12:return zn(e,n,n.pendingProps.children,a),n.child;case 10:return cv(e,n,a);case 9:return c=n.type._context,o=n.pendingProps.children,Js(n),c=Zn(c),o=o(c),n.flags|=1,zn(e,n,o,a),n.child;case 14:return $g(e,n,n.type,n.pendingProps,a);case 15:return tv(e,n,n.type,n.pendingProps,a);case 19:return Wh(e,n,a);case 31:return Ty(e,n,a);case 22:return ev(e,n,a,n.pendingProps);case 24:return Js(n),o=Zn(Rn),e===null?(c=uh(),c===null&&(c=ln,f=oh(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:o,cache:c},fh(n),us(n,Rn,c)):((e.lanes&a)!==0&&(hh(e,n),ul(n,null,null,a),ll()),c=e.memoizedState,f=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),us(n,Rn,o)):(o=f.cache,us(n,Rn,o),o!==c.cache&&rh(n,[Rn],a,!0))),zn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=e===null?18882560:18874368:Ce&&Mu(n),e!==null&&e.memoizedProps.name!==o.name?n.flags|=4194816:kr(e,n),zn(e,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Wa(e){e.flags|=4}function qh(e,n,a,o,c){var f;if((f=(e.mode&32)!==0)&&(f=a===null?H_(n,o):H_(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(Yv())e.flags|=8192;else throw nr=Ru,ch}else e.flags&=-16777217}function hv(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!G_(n))if(Yv())e.flags|=8192;else throw nr=Ru,ch}function qu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Ai():536870912,e.lanes|=n,Zr|=n)}function ml(e,n){if(!Ce)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function fn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags&1206910976,o|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function Ry(e,n,a){var o=n.pendingProps;switch(nh(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fn(n),null;case 1:return fn(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Ga(Rn),j(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Ir(n)?Wa(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ah())),fn(n),null;case 26:var c=n.type,f=n.memoizedState;return e===null?(Wa(n),f!==null?(fn(n),hv(n,f)):(fn(n),qh(n,c,null,o,a))):f?f!==e.memoizedState?(Wa(n),fn(n),hv(n,f)):(fn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&Wa(n),fn(n),qh(n,c,e,o,a)),null;case 27:if(De(n),a=Ke.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Wa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return fn(n),n.subtreeFlags&=-33554433,null}e=Ne.current,Ir(n)?X0(n):(e=U_(c,o,a),n.stateNode=e,Wa(n))}return fn(n),n.subtreeFlags&=-33554433,null;case 5:if(De(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Wa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return fn(n),n.subtreeFlags&=-33554433,null}if(f=Ne.current,Ir(n))X0(n);else{var S=Al(Ke.current);switch(f){case 1:f=S.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=S.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=S.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=S.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=S.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?S.createElement("select",{is:o.is}):S.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?S.createElement(c,{is:o.is}):S.createElement(c)}}f[In]=n,f[qn]=o;t:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)f.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break t;for(;S.sibling===null;){if(S.return===null||S.return===n)break t;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=f;t:switch(Jn(f,c,o),c){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&Wa(n)}}return fn(n),n.subtreeFlags&=-33554433,qh(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&Wa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(e=Ke.current,Ir(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,c=Vn,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}e[In]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||f_(e.nodeValue,a)),e||ls(n,!0)}else e=Al(e).createTextNode(o),e[In]=n,n.stateNode=e}return fn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(o=Ir(n),a!==null){if(e===null){if(!o)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[In]=n}else js(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;fn(n),e=!1}else a=ah(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Ci(n),n):(Ci(n),null);if((n.flags&128)!==0)throw Error(s(558))}return fn(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=Ir(n),o!==null&&o.dehydrated!==null){if(e===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[In]=n}else js(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;fn(n),c=!1}else c=ah(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(Ci(n),n):(Ci(n),null)}return Ci(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==c&&(o.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),qu(n,n.updateQueue),fn(n),null);case 4:return j(),e===null&&Rd(n.stateNode.containerInfo),n.flags|=67108864,fn(n),null;case 10:return Ga(n.type),fn(n),null;case 19:if(_h(n),o=n.memoizedState,o===null)return fn(n),null;if(c=(n.flags&128)!==0,f=o.rendering,f===null)if(c)ml(o,!1);else{if(En!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=Uu(e),f!==null){for(n.flags|=128,ml(o,!1),e=f.updateQueue,n.updateQueue=e,qu(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)B0(a,e),a=a.sibling;return cl(n,Kn.current&1|2),Ce&&Ba(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&mt()>sc&&(n.flags|=128,c=!0,ml(o,!1),n.lanes=4194304)}else{if(!c)if(e=Uu(f),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,qu(n,e),ml(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!Ce)return fn(n),null}else 2*mt()-o.renderingStartTime>sc&&a!==536870912&&(n.flags|=128,c=!0,ml(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(e=o.last,e!==null?e.sibling=f:n.child=f,o.last=f)}if(o.tail!==null){e=o.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return o.rendering=e,o.tail=e.sibling,o.renderingStartTime=mt(),e.sibling=null,f=Kn.current,f=c?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||Ce?cl(n,f):(a=f,Xt(jn,n),Xt(Kn,a),ni===null&&(ni=n)),Ce&&Ba(n,o.treeForkCount),e}return fn(n),null;case 22:case 23:return Ci(n),gh(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(fn(n),n.subtreeFlags&6&&(n.flags|=8192)):fn(n),a=n.updateQueue,a!==null&&qu(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&xe(tr),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ga(Rn),fn(n),null;case 25:return null;case 30:return n.flags|=33554432,fn(n),null}throw Error(s(156,n.tag))}function Cy(e,n){switch(nh(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ga(Rn),j(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return De(n),null;case 31:if(n.memoizedState!==null){if(Ci(n),n.alternate===null)throw Error(s(340));js()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Ci(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));js()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return _h(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return j(),null;case 10:return Ga(n.type),null;case 22:case 23:return Ci(n),gh(),e!==null&&xe(tr),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ga(Rn),null;case 25:return null;default:return null}}function dv(e,n){switch(nh(n),n.tag){case 3:Ga(Rn),j();break;case 26:case 27:case 5:De(n);break;case 4:j();break;case 31:n.memoizedState!==null&&Ci(n);break;case 13:Ci(n);break;case 19:_h(n);break;case 10:Ga(n.type);break;case 22:case 23:Ci(n),gh(),e!==null&&xe(tr);break;case 24:Ga(Rn)}}function gl(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var c=o.next;a=c;do{if((a.tag&e)===e){o=void 0;var f=a.create,S=a.inst;o=f(),S.destroy=o}a=a.next}while(a!==c)}}catch(w){an(n,n.return,w)}}function vs(e,n,a){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var f=c.next;o=f;do{if((o.tag&e)===e){var S=o.inst,w=S.destroy;if(w!==void 0){S.destroy=void 0,c=n;var F=a,at=w;try{at()}catch(dt){an(c,F,dt)}}}o=o.next}while(o!==f)}}catch(dt){an(n,n.return,dt)}}function pv(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{ig(n,a)}catch(o){an(e,e.return,o)}}}function mv(e,n,a){a.props=sr(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){an(e,n,o)}}function va(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:var c=e.stateNode,f=Ia(e.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=y_(f)),o=c.ref;break;case 7:if(e.stateNode===null){var S=new Oi(e);g(e.child,!1,xb,S,void 0,void 0),e.stateNode=S}o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(w){an(e,n,w)}}function Qn(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(c){an(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){an(e,n,c)}else a.current=null}function Zu(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)R_(e.stateNode,n[a])}function gv(e){for(var n=e.return;n!==null&&(jh(n)&&R_(e.stateNode,n.stateNode),!Zh(n));)n=n.return}function vl(e){for(var n=e.return;n!==null&&(jh(n)&&Sb(e.stateNode,n.stateNode),!Zh(n));)n=n.return}function Zh(e){return e.tag===5||e.tag===3||e.tag===27}function jh(e){return e&&e.tag===7&&e.stateNode!==null}function Kh(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(c){an(e,e.return,c)}}function Qh(e,n,a){try{var o=e.stateNode;eb(o,e.type,a,n),o[qn]=n}catch(c){an(e,e.return,c)}}function vv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Es(e.type)||e.tag===4}function Jh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||vv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Es(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function $h(e,n,a,o){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=pa)),Zu(e,o),me=!0;else if(c!==4&&(c===27&&(Zu(e,o),o=null,Es(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for($h(e,n,a,o),e=e.sibling;e!==null;)$h(e,n,a,o),e=e.sibling}function ju(e,n,a,o){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Zu(e,o),me=!0;else if(c!==4&&(c===27&&(Zu(e,o),o=null,Es(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(ju(e,n,a,o),e=e.sibling;e!==null;)ju(e,n,a,o),e=e.sibling}function _v(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Jn(n,o,a),n[In]=e,n[qn]=a}catch(f){an(e,e.return,f)}}var Ku=!1,Di=null;function xv(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ku=!0)}var _a=null;function Sv(){var e=_a;return _a=null,e}var vi=0;function Xr(e,n,a,o,c){return vi=0,Mv(e.child,n,a,o,c)}function Mv(e,n,a,o,c){for(var f=!1;e!==null;){if(e.tag===5){var S=e.stateNode;if(o!==null){var w=Id(S);o.push(w),w.view&&(f=!0)}else f||Id(S).view&&(f=!0);Ku=!0,S_(S,vi===0?n:n+"_"+vi,a),vi++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||Mv(e.child,n,a,o,c)&&(f=!0));e=e.sibling}return f}function xa(e,n){for(;e!==null;)e.tag===5?M_(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||xa(e.child,n)),e=e.sibling}function Qu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Qu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=za(n.default,n.share),n!=="none"&&(Xr(e,a,n,null,!1)||xa(e.child,!1))}e=e.sibling}}function td(e,n){if(e.tag===30){var a=e.stateNode,o=e.memoizedProps,c=Ia(o,a),f=za(o.default,a.paired?o.share:o.enter);f!=="none"?Xr(e,c,f,null,!1)?(Qu(e),a.paired||n||Jr(e,o.onEnter)):xa(e.child,!1):Qu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)td(e,n),e=e.sibling;else Qu(e)}function ed(e){if(Di!==null&&Di.size!==0){var n=Di;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var c=n.get(o);if(c!==void 0){var f=za(a.default,a.share);if(f!=="none"&&(Xr(e,o,f,null,!1)?(f=e.stateNode,c.paired=f,f.paired=c,Jr(e,a.onShare)):xa(e.child,!1)),n.delete(o),n.size===0)break}}}ed(e)}e=e.sibling}}}function nd(e){if(e.tag===30){var n=e.memoizedProps,a=Ia(n,e.stateNode),o=Di!==null?Di.get(a):void 0,c=za(n.default,o!==void 0?n.share:n.exit);c!=="none"&&(Xr(e,a,c,null,!1)?o!==void 0?(c=e.stateNode,o.paired=c,c.paired=o,Di.delete(a),Jr(e,n.onShare)):Jr(e,n.onExit):xa(e.child,!1)),Di!==null&&ed(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)nd(e),e=e.sibling;else Di!==null&&ed(e)}function yv(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=Ia(n,e.stateNode);n=za(n.default,n.update),e.flags&=-5,n!=="none"&&Xr(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&yv(e);e=e.sibling}}function id(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,xa(e.child,!1))}id(e)}e=e.sibling}}function Ju(e){if(e.tag===30)e.stateNode.paired=null,xa(e.child,!1),id(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ju(e),e=e.sibling;else id(e)}function bv(e){for(e=e.child;e!==null;)e.tag===30?xa(e.child,!1):(e.subtreeFlags&33554432)!==0&&bv(e),e=e.sibling}function ad(e,n,a,o,c,f,S){for(var w=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(f!==null&&vi<f.length){var at=f[vi],dt=Id(F);(at.view||dt.view)&&(w=!0);var At;if(At=(e.flags&4)===0)if(dt.clip)At=!0;else{At=at.rect;var $=dt.rect;At=At.y!==$.y||At.x!==$.x||At.height!==$.height||At.width!==$.width}At&&(e.flags|=4),dt.abs?dt=!at.abs:(at=at.rect,dt=dt.rect,dt=at.height!==dt.height||at.width!==dt.width),dt&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&S_(F,vi===0?a:a+"_"+vi,c),w&&(e.flags&4)!==0||(_a===null&&(_a=[]),_a.push(F,vi===0?o:o+"_"+vi,n.memoizedProps)),vi++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&S?e.flags|=n.flags&32:ad(e,n.child,a,o,c,f,S)&&(w=!0));n=n.sibling}return w}function Ev(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,o=e.stateNode,c=Ia(a,o),f=za(a.default,a.update),S;S=e.memoizedState,e.memoizedState=null,o=e;var w=e.child;vi=0,c=ad(o,w,c,c,f,S,!1),(e.flags&4)!==0&&c&&Jr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Ev(e);e=e.sibling}}var kn=!1,$e=!1,Sa=!1,sd=!1,Tv=typeof WeakSet=="function"?WeakSet:Set,Xn=null,Ma=!1,_l=!1,$u=!1,rd=!1;function Dy(e,n,a){if(e=e.containerInfo,Nd=lo,e=C0(e),Yf(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else t:{o=(o=e.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var f=c.anchorOffset,S=c.focusNode;c=c.focusOffset;try{o.nodeType,S.nodeType}catch{o=null;break t}var w=0,F=-1,at=-1,dt=0,At=0,$=e,ft=null;e:for(;;){for(var qt;$!==o||f!==0&&$.nodeType!==3||(F=w+f),$!==S||c!==0&&$.nodeType!==3||(at=w+c),$.nodeType===3&&(w+=$.nodeValue.length),(qt=$.firstChild)!==null;)ft=$,$=qt;for(;;){if($===e)break e;if(ft===o&&++dt===f&&(F=w),ft===S&&++At===c&&(at=w),(qt=$.nextSibling)!==null)break;$=ft,ft=$.parentNode}$=qt}o=F===-1||at===-1?null:{start:F,end:at}}else o=null}o=o||{start:0,end:0}}else o=null;for(Ud={focusedElem:e,selectionRange:o},lo=!1,a=(a&335544064)===a,Xn=n,n=a?9270:1024;Xn!==null;){if(e=Xn,a&&(o=e.deletions,o!==null))for(f=0;f<o.length;f++)a&&nd(o[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&xv(e),tc(a);else{if(e.tag===22){if(o=e.alternate,e.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&nd(o),tc(a);continue}else if(o!==null&&o.memoizedState!==null){a&&xv(e),tc(a);continue}}o=e.child,(e.subtreeFlags&n)!==0&&o!==null?(o.return=e,Xn=o):(a&&yv(e),tc(a))}}Di=null}function tc(e){for(;Xn!==null;){var n=Xn,a=e,o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&o!==null){a=void 0,c=o.memoizedProps,o=o.memoizedState;var f=n.stateNode;try{var S=sr(n.type,c);a=f.getSnapshotBeforeUpdate(S,o),f.__reactInternalSnapshotBeforeUpdate=a}catch(w){an(n,n.return,w)}}break;case 3:if((c&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)Bd(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":Bd(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=Ia(o.memoizedProps,o.stateNode),c=n.memoizedProps,c=za(c.default,c.update),c!=="none"&&Xr(o,a,c,o.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(o=n.sibling,o!==null){o.return=n.return,Xn=o;break}Xn=n.return}}function Av(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:ya(e,a),o&4&&gl(5,a);break;case 1:if(ya(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(S){an(a,a.return,S)}else{var c=sr(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(S){an(a,a.return,S)}}o&64&&pv(a),o&512&&va(a,a.return);break;case 3:if(ya(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{ig(e,n)}catch(S){an(a,a.return,S)}}break;case 27:n===null&&o&4&&_v(a);case 26:case 5:ya(e,a),n===null&&o&4&&Kh(a),o&512&&va(a,a.return);break;case 12:ya(e,a);break;case 31:ya(e,a),o&4&&Dv(e,a);break;case 13:ya(e,a),o&4&&Nv(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Vy.bind(null,a),bb(e,a))));break;case 22:if(o=a.memoizedState!==null||kn,!o){var f=n!==null&&n.memoizedState!==null||$e;n=kn,c=$e,kn=o,($e=f)&&!c?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),aa(e,a,o)):ya(e,a),kn=n,$e=c}break;case 30:ya(e,a),o&512&&va(a,a.return);break;case 7:o&512&&va(a,a.return);default:ya(e,a)}}function od(e,n){for(e=e.child;e!==null;)wv(e,n),e=e.sibling}function wv(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var c=e.stateNode,f=e.memoizedProps.style,S=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=S==null||typeof S=="boolean"?"":(""+S).trim()}}catch(F){an(e,e.return,F)}ld(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,me=!0}catch(F){an(e,e.return,F)}break;case 18:try{var w=e.stateNode;n?x_(w,!0):x_(e.stateNode,!1)}catch(F){an(e,e.return,F)}break;case 22:case 23:e.memoizedState===null&&od(e,n);break;default:od(e,n)}}function ld(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,o=n;switch(a.tag){case 4:wv(a,o);break t;case 22:a.memoizedState===null&&ld(a,o);break t;default:ld(a,o)}}e=e.sibling}}function Rv(e){var n=e.alternate;n!==null&&(e.alternate=null,Rv(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Vt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var pn=null,_i=!1;function na(e,n,a){for(a=a.child;a!==null;)Cv(e,n,a),a=a.sibling}function Cv(e,n,a){if(ue&&typeof ue.onCommitFiberUnmount=="function")try{ue.onCommitFiberUnmount(ee,a)}catch{}switch(a.tag){case 26:$e||Qn(a,n),na(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!$e&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:$e||Qn(a,n),vl(a);var o=pn,c=_i;Es(a.type)&&(pn=a.stateNode,_i=!1),na(e,n,a),L_(a.stateNode,a.type,a.memoizedProps),pn=o,_i=c;break;case 5:$e||Qn(a,n),vl(a);case 6:if(a.tag===6&&vl(a),o=pn,c=_i,pn=null,na(e,n,a),pn=o,_i=c,pn!==null)if(_i)try{(pn.nodeType===9?pn.body:pn.nodeName==="HTML"?pn.ownerDocument.body:pn).removeChild(a.stateNode),me=!0}catch(f){an(a,n,f)}else try{pn.removeChild(a.stateNode),me=!0}catch(f){an(a,n,f)}break;case 18:pn!==null&&(_i?(e=pn,__(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),uo(e)):__(pn,a.stateNode));break;case 4:o=pn,c=_i,pn=a.stateNode.containerInfo,_i=!0,na(e,n,a),pn=o,_i=c;break;case 0:case 11:case 14:case 15:vs(2,a,n),$e||vs(4,a,n),na(e,n,a);break;case 1:$e||(Qn(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&mv(a,n,o)),na(e,n,a);break;case 21:na(e,n,a);break;case 22:$e=(o=$e)||a.memoizedState!==null,na(e,n,a),$e=o;break;case 30:Qn(a,n),na(e,n,a);break;case 7:$e||Qn(a,n),na(e,n,a);break;default:na(e,n,a)}}function Dv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{uo(e)}catch(a){an(n,n.return,a)}}}function Nv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{uo(e)}catch(a){an(n,n.return,a)}}function Ny(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Tv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Tv),n;default:throw Error(s(435,e.tag))}}function ec(e,n){var a=Ny(e);n.forEach(function(o){if(!a.has(o)){a.add(o);var c=ky.bind(null,e,o);o.then(c,c)}})}function li(e,n,a){var o=n.deletions;if(o!==null)for(var c=0;c<o.length;c++){var f=o[c],S=e,w=n,F=w;t:for(;F!==null;){switch(F.tag){case 27:if(Es(F.type)){pn=F.stateNode,_i=!1;break t}break;case 5:pn=F.stateNode,_i=!1;break t;case 3:case 4:pn=F.stateNode.containerInfo,_i=!0;break t}F=F.return}if(pn===null)throw Error(s(160));Cv(S,w,f),pn=null,_i=!1,S=f.alternate,S!==null&&(S.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Uv(n,e,a),n=n.sibling}var ia=null;function Uv(e,n,a){var o=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(o=e.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var S=o[f];S.ref.impl=S.nextImpl}li(n,e,a),ui(e),c&4&&(vs(3,e,e.return),gl(3,e),vs(5,e,e.return));break;case 1:li(n,e,a),ui(e),c&512&&($e||o===null||Qn(o,o.return)),c&64&&kn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=ia,li(n,e,a),ui(e),c&512&&($e||o===null||Qn(o,o.return)),c&4)if(c=o!==null?o.memoizedState:null,a=e.memoizedState,o===null)if(a===null)if(e.stateNode===null)if(kn)e.stateNode=m_(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":o=c.getElementsByTagName("title")[0],(!o||o[Gt]||o[In]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=c.createElement(n),c.head.insertBefore(o,c.querySelector("head > title"))),Jn(o,n,a),o[In]=e,Wt(o),n=o;break t;case"link":if(f=B_("link","href",c).get(n+(a.href||""))){for(S=0;S<f.length;S++)if(o=f[S],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(S,1);break e}}o=c.createElement(n),Jn(o,n,a),c.head.appendChild(o);break;case"meta":if(f=B_("meta","content",c).get(n+(a.content||""))){for(S=0;S<f.length;S++)if(o=f[S],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(S,1);break e}}o=c.createElement(n),Jn(o,n,a),c.head.appendChild(o);break;default:throw Error(s(468,n))}o[In]=e,Wt(o),n=o}e.stateNode=n}else kn||Yd(f,e.type,e.stateNode);else e.stateNode=F_(f,a,e.memoizedProps);else c!==a?(c===null?(n=o.stateNode,n===null||$e||n.parentNode.removeChild(n)):c.count--,a===null?kn||Yd(f,e.type,e.stateNode):F_(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Qh(e,e.memoizedProps,o.memoizedProps);break;case 27:li(n,e,a),ui(e),c&512&&($e||o===null||Qn(o,o.return)),o!==null&&c&4&&Qh(e,e.memoizedProps,o.memoizedProps);break;case 5:if(f=Sa,Sa=!1,li(n,e,a),Sa=f,ui(e),c&512&&($e||o===null||Qn(o,o.return)),e.flags&32){n=e.stateNode;try{Ar(n,""),me=!0}catch(dt){an(e,e.return,dt)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,Qh(e,n,o!==null?o.memoizedProps:n)),c&1024&&(sd=!0);break;case 6:if(li(n,e,a),ui(e),c&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,me=!0}catch(dt){an(e,e.return,dt)}}break;case 3:if(me=!1,gc=null,f=ia,ia=wl(n.containerInfo),li(n,e,a),ia=f,ui(e),c&4&&o!==null&&o.memoizedState.isDehydrated)try{uo(n.containerInfo)}catch(dt){an(e,e.return,dt)}sd&&(sd=!1,Lv(e)),me=!1;break;case 4:c=Sa,Sa=kn,o=Xs(),f=ia,ia=wl(e.stateNode.containerInfo),li(n,e,a),ui(e),ia=f,me&&_l&&($u=!0),me=o,Sa=c;break;case 12:li(n,e,a),ui(e);break;case 31:li(n,e,a),ui(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ec(e,n)));break;case 13:li(n,e,a),ui(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(ac=mt()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ec(e,n)));break;case 22:f=e.memoizedState!==null,S=o!==null&&o.memoizedState!==null;var w=kn,F=$e,at=Sa;kn=w||f,Sa=at||f,$e=F||S,li(n,e,a),$e=F,Sa=at,kn=w,ui(e),c&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||o===null||S||kn||$e||(n=S||$e,a=kn,o=$e,kn=f||kn,$e=n,_s(e,2),kn=a,$e=o),!f&&Sa||od(e,f)),c&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,ec(e,a))));break;case 19:li(n,e,a),ui(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ec(e,n)));break;case 30:c&512&&($e||o===null||Qn(o,o.return)),c=Xs(),f=_l,S=(a&335544064)===a,w=e.memoizedProps,_l=S&&za(w.default,w.update)!=="none",li(n,e,a),ui(e),S&&o!==null&&me&&(e.flags|=4),_l=f,me=c;break;case 21:break;case 7:c&512&&($e||o===null||Qn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=e);default:li(n,e,a),ui(e)}}function ui(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if(vv(o)){a=o;break}o=o.return}o=null;for(var c=e.return;c!==null;){if(jh(c)){var f=c.stateNode;o===null?o=[f]:o.push(f)}if(Zh(c))break;c=c.return}var S=o;if(a==null)throw Error(s(160));switch(a.tag){case 27:var w=a.stateNode,F=Jh(e);ju(e,F,w,S);break;case 5:var at=a.stateNode;a.flags&32&&(Ar(at,""),a.flags&=-33);var dt=Jh(e);ju(e,dt,at,S);break;case 3:case 4:var At=a.stateNode.containerInfo,$=Jh(e);$h(e,$,At,S);break;default:throw Error(s(161))}}catch(ft){an(e,e.return,ft)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Lv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Lv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,lo=!0,n.reset(),lo=!1),e=e.sibling}}function Wr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Ov(n,e),n=n.sibling;else Ev(n)}function Ov(e,n){var a=e.alternate;if(a===null)td(e,!1);else switch(e.tag){case 3:if(rd=Ma=!1,Sv(),Wr(n,e),!Ma&&!$u){if(e=_a,e!==null)for(var o=0;o<e.length;o+=3){a=e[o];var c=e[o+1];M_(a,e[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),rd=!0}_a=null;break;case 5:Wr(n,e);break;case 4:o=Ma,Ma=!1,Wr(n,e),Ma&&($u=!0),Ma=o;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?td(e,!1):Wr(n,e));break;case 30:o=Ma,c=Sv(),Ma=!1,Wr(n,e),Ma&&(e.flags|=4);var f=e.memoizedProps,S=e.stateNode;n=Ia(f,S),S=Ia(a.memoizedProps,S);var w=za(f.default,f.update);w==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,vi=0,n=ad(e,a,n,S,w,f,!0),vi!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Jr(e,e.memoizedProps.onUpdate),_a=c):c!==null&&(c.push.apply(c,_a),_a=c),Ma=(e.flags&32)!==0?!0:o;break;default:Wr(n,e)}}function ya(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Av(e,n.alternate,n),n=n.sibling}function _s(e,n){for(e=e.child;e!==null;){var a=e,o=n;switch(a.tag){case 0:case 11:case 14:case 15:vs(4,a,a.return),_s(a,o);break;case 1:Qn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&mv(a,a.return,c),_s(a,o);break;case 27:(o&2)!==0&&L_(a.stateNode,a.type,a.memoizedProps);case 5:Qn(a,a.return),a.tag!==5&&a.tag!==27||vl(a),_s(a,o);break;case 6:vl(a);break;case 26:Qn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||$e||c.parentNode.removeChild(c),_s(a,o);break;case 22:a.memoizedState===null&&_s(a,o);break;case 30:Qn(a,a.return),_s(a,o);break;case 7:Qn(a,a.return);default:_s(a,o)}e=e.sibling}}function aa(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,c=e,f=n,S=f.flags,w=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:aa(c,f,a),gl(4,f);break;case 1:if(aa(c,f,a),o=f,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(dt){an(o,o.return,dt)}if(o=f,c=o.updateQueue,c!==null){var F=o.stateNode;try{var at=c.shared.hiddenCallbacks;if(at!==null)for(c.shared.hiddenCallbacks=null,c=0;c<at.length;c++)ng(at[c],F)}catch(dt){an(o,o.return,dt)}}w&&S&64&&pv(f),va(f,f.return);break;case 27:(a&2)!==0&&_v(f);case 5:f.tag!==5&&f.tag!==27||gv(f),aa(c,f,a),w&&o===null&&S&4&&Kh(f),va(f,f.return);break;case 6:gv(f);break;case 26:F=f.stateNode,f.memoizedState!==null||F===null||kn||Yd(wl(F.ownerDocument),f.type,F),aa(c,f,a),w&&o===null&&S&4&&Kh(f),va(f,f.return);break;case 12:aa(c,f,a);break;case 31:aa(c,f,a),w&&S&4&&Dv(c,f);break;case 13:aa(c,f,a),w&&S&4&&Nv(c,f);break;case 22:f.memoizedState===null&&aa(c,f,a),va(f,f.return);break;case 30:aa(c,f,a),va(f,f.return);break;case 7:va(f,f.return);default:aa(c,f,a)}n=n.sibling}}function ud(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&il(a))}function cd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&il(e))}function Zi(e,n,a,o){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)Pv(e,n,a,o),n=n.sibling;else c&&bv(n)}function Pv(e,n,a,o){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ju(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Zi(e,n,a,o),f&2048&&gl(9,n);break;case 1:Zi(e,n,a,o);break;case 3:Zi(e,n,a,o),c&&rd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&il(f)));break;case 12:if(f&2048){Zi(e,n,a,o),f=n.stateNode;try{var S=n.memoizedProps,w=S.id,F=S.onPostCommit;typeof F=="function"&&F(w,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(at){an(n,n.return,at)}}else Zi(e,n,a,o);break;case 31:Zi(e,n,a,o);break;case 13:Zi(e,n,a,o);break;case 23:break;case 22:S=n.stateNode,w=n.alternate,n.memoizedState!==null?(c&&w!==null&&w.memoizedState===null&&Ju(w),S._visibility&2?Zi(e,n,a,o):xl(e,n)):(c&&w!==null&&w.memoizedState!==null&&Ju(n),S._visibility&2?Zi(e,n,a,o):(S._visibility|=2,Yr(e,n,a,o,(n.subtreeFlags&10256)!==0||!1))),f&2048&&ud(w,n);break;case 24:Zi(e,n,a,o),f&2048&&cd(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(xa(f.child,!0),xa(n.child,!0))),Zi(e,n,a,o);break;default:Zi(e,n,a,o)}}function Yr(e,n,a,o,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,S=n,w=a,F=o,at=S.flags;switch(S.tag){case 0:case 11:case 15:Yr(f,S,w,F,c),gl(8,S);break;case 23:break;case 22:var dt=S.stateNode;S.memoizedState!==null?dt._visibility&2?Yr(f,S,w,F,c):xl(f,S):(dt._visibility|=2,Yr(f,S,w,F,c)),c&&at&2048&&ud(S.alternate,S);break;case 24:Yr(f,S,w,F,c),c&&at&2048&&cd(S.alternate,S);break;default:Yr(f,S,w,F,c)}n=n.sibling}}function xl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,c=o.flags;switch(o.tag){case 22:xl(a,o),c&2048&&ud(o.alternate,o);break;case 24:xl(a,o),c&2048&&cd(o.alternate,o);break;default:xl(a,o)}n=n.sibling}}var rr=8192;function or(e,n,a){if(e.subtreeFlags&rr)for(e=e.child;e!==null;)Iv(e,n,a),e=e.sibling}function Iv(e,n,a){switch(e.tag){case 26:or(e,n,a),e.flags&rr&&(e.memoizedState!==null?zb(a,ia,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&k_(a,e)));break;case 5:or(e,n,a),e.flags&rr&&(e=e.stateNode,(n&335544128)===n&&k_(a,e));break;case 3:case 4:var o=ia;ia=wl(e.stateNode.containerInfo),or(e,n,a),ia=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=rr,rr=16777216,or(e,n,a),rr=o):or(e,n,a));break;case 30:if((e.flags&rr)!==0&&(o=e.memoizedProps.name,o!=null&&o!=="auto")){var c=e.stateNode;c.paired=null,Di===null&&(Di=new Map),Di.set(o,c)}or(e,n,a);break;default:or(e,n,a)}}function zv(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Sl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Xn=o,Bv(o,e)}zv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fv(e),e=e.sibling}function Fv(e){switch(e.tag){case 0:case 11:case 15:Sl(e),e.flags&2048&&vs(9,e,e.return);break;case 3:Sl(e);break;case 12:Sl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,nc(e)):Sl(e);break;default:Sl(e)}}function nc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Xn=o,Bv(o,e)}zv(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:vs(8,n,n.return),nc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,nc(n));break;default:nc(n)}e=e.sibling}}function Bv(e,n){for(;Xn!==null;){var a=Xn;switch(a.tag){case 0:case 11:case 15:vs(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:il(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,Xn=o;else t:for(a=e;Xn!==null;){o=Xn;var c=o.sibling,f=o.return;if(Rv(o),o===a){Xn=null;break t}if(c!==null){c.return=f,Xn=c;break t}Xn=f}}}var Uy={getCacheForType:function(e){var n=Zn(Rn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Zn(Rn).controller.signal}},Ly=typeof WeakMap=="function"?WeakMap:Map,Ze=0,ln=null,Ue=null,ze=0,nn=0,Ni=null,xs=!1,qr=!1,fd=!1,Ya=0,En=0,Ss=0,lr=0,ic=0,Ui=0,Zr=0,Ml=null,xi=null,hd=!1,ac=0,Hv=0,sc=1/0,rc=null,Ms=null,xn=0,sa=null,ur=null,ba=0,dd=0,pd=null,Gv=null,jr=null,Kr=null,Qr=null,yl=0,oc=null;function Li(){return(Ze&2)!==0&&ze!==0?ze&-ze:bt.T!==null?Ed():Wo()}function Vv(){if(Ui===0)if((ze&536870912)===0||Ce){var e=ie;ie<<=1,(ie&3932160)===0&&(ie=262144),Ui=e}else Ui=536870912;return e=jn.current,e!==null&&(e.flags|=32),Ui}function Jr(e,n){if(n!=null){var a=e.stateNode,o=a.ref;o===null&&(o=a.ref=y_(Ia(e.memoizedProps,a))),Kr===null&&(Kr=[]),Kr.push(n.bind(null,o))}}function Si(e,n,a){(e===ln&&(nn===2||nn===9)||e.cancelPendingCommit!==null)&&($r(e,0),ys(e,ze,Ui,!1)),pi(e,a),((Ze&2)===0||e!==ln)&&(e===ln&&((Ze&2)===0&&(lr|=a),En===4&&ys(e,ze,Ui,!1)),Ea(e))}function kv(e,n,a){if((Ze&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Xe(e,n),c=o?Iy(e,n):gd(e,n,!0),f=o;do{if(c===0){qr&&!o&&ys(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!Oy(a)){c=gd(e,n,!1),f=!1;continue}if(c===2){if(f=n,e.errorRecoveryDisabledLanes&f)var S=0;else S=e.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;t:{var w=e;c=Ml;var F=w.current.memoizedState.isDehydrated;if(F&&($r(w,S).flags|=256),S=gd(w,S,!1),S!==2&&S!==6){if(fd&&!F){w.errorRecoveryDisabledLanes|=f,lr|=f,c=4;break t}f=xi,xi=c,f!==null&&(xi===null?xi=f:xi.push.apply(xi,f))}c=S}if(f=!1,c!==2)continue}}if(c===1){$r(e,0),ys(e,n,0,!0);break}t:{switch(o=e,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ys(o,n,Ui,!xs);break t;case 2:xi=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=ac+300-mt(),10<c)){if(ys(o,n,Ui,!xs),Mn(o,0,!0)!==0)break t;ba=n,o.timeoutHandle=Pd(Xv.bind(null,o,a,xi,rc,hd,n,Ui,lr,Zr,xs,f,"Throttled",-0,0),c);break t}Xv(o,a,xi,rc,hd,n,Ui,lr,Zr,xs,f,null,-0,0)}}break}while(!0);Ea(e)}function Xv(e,n,a,o,c,f,S,w,F,at,dt,At,$,ft){e.timeoutHandle=-1;var qt=n.subtreeFlags,ae=(f&335544064)===f;if(At=null,(ae||qt&8192||(qt&16785408)===16785408)&&(At={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:pa},Di=null,Iv(n,f,At),ae&&(qt=At,ae=e.containerInfo,ae=(ae.nodeType===9?ae:ae.ownerDocument).__reactViewTransition,ae!=null&&(qt.count++,qt.waitingForViewTransition=!0,qt=Dl.bind(qt),ae.finished.then(qt,qt))),qt=(f&62914560)===f?ac-mt():(f&4194048)===f?Hv-mt():0,qt=Fb(At,qt),qt!==null)){ba=f,e.cancelPendingCommit=qt(Jv.bind(null,e,n,f,a,o,c,S,w,F,at,dt,At,null,$,ft)),ys(e,f,S,!at);return}Jv(e,n,f,a,o,c,S,w,F,at,dt,At)}function Oy(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var c=a[o],f=c.getSnapshot;c=c.value;try{if(!Ri(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ys(e,n,a,o){n=Je(e,n),n&=~ic,n&=~lr,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var c=n;0<c;){var f=31-Kt(c),S=1<<f;o[f]=-1,c&=~S}a!==0&&ns(e,a,n)}function lc(){return(Ze&6)===0?(bl(0),!1):!0}function md(){if(Ue!==null){if(nn===0)var e=Ue.return;else e=Ue,Ha=Ks=null,bh(e),Br=null,rl=0,e=Ue;for(;e!==null;)dv(e.alternate,e),e=e.return;Ue=null}}function $r(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,ab(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ba=0,md(),ln=e,Ue=a=Fa(e.current,null),ze=n,nn=0,Ni=null,xs=!1,qr=Xe(e,n),fd=!1,Zr=Ui=ic=lr=Ss=En=0,xi=Ml=null,hd=!1,Ya=Je(e,n),gu(),a}function Wv(e,n){Ee=null,bt.H=Gu,n===Fr||n===wu?(n=J0(),nn=3):n===ch?(n=J0(),nn=4):nn=n===Fh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Ni=n,Ue===null&&(En=1,Vu(e,Xi(n,e.current)))}function Yv(){var e=jn.current;return e===null?!0:(ze&4194048)===ze?ni===null:(ze&62914560)===ze||(ze&536870912)!==0?e===ni:!1}function qv(){var e=bt.H;return bt.H=Gu,e===null?Gu:e}function Zv(){var e=bt.A;return bt.A=Uy,e}function uc(){En=4,xs||(ze&4194048)!==ze&&jn.current!==null||(qr=!0),(Ss&134217727)===0&&(lr&134217727)===0||ln===null||ys(ln,ze,Ui,!1)}function gd(e,n,a){var o=Ze;Ze|=2;var c=qv(),f=Zv();(ln!==e||ze!==n)&&(rc=null,$r(e,n)),n=!1;var S=En;t:do try{if(nn!==0&&Ue!==null){var w=Ue,F=Ni;switch(nn){case 8:md(),S=6;break t;case 3:case 2:case 9:case 6:jn.current===null&&(n=!0);var at=nn;if(nn=0,Ni=null,to(e,w,F,at),a&&qr){S=0;break t}break;default:at=nn,nn=0,Ni=null,to(e,w,F,at)}}Py(),S=En;break}catch(dt){Wv(e,dt)}while(!0);return n&&e.shellSuspendCounter++,Ha=Ks=null,Ze=o,bt.H=c,bt.A=f,Ue===null&&(ln=null,ze=0,gu()),S}function Py(){for(;Ue!==null;)jv(Ue)}function Iy(e,n){var a=Ze;Ze|=2;var o=qv(),c=Zv();ln!==e||ze!==n?(rc=null,sc=mt()+500,$r(e,n)):qr=Xe(e,n);t:do try{if(nn!==0&&Ue!==null){n=Ue;var f=Ni;e:switch(nn){case 1:nn=0,Ni=null,to(e,n,f,1);break;case 2:case 9:if(K0(f)){nn=0,Ni=null,Kv(n);break}n=function(){nn!==2&&nn!==9||ln!==e||(nn=7),Ea(e)},f.then(n,n);break t;case 3:nn=7;break t;case 4:nn=5;break t;case 7:K0(f)?(nn=0,Ni=null,Kv(n)):(nn=0,Ni=null,to(e,n,f,7));break;case 5:var S=null;switch(Ue.tag){case 26:S=Ue.memoizedState;case 5:case 27:var w=Ue;if(S?G_(S):w.stateNode.complete){nn=0,Ni=null;var F=w.sibling;if(F!==null)Ue=F;else{var at=w.return;at!==null?(Ue=at,cc(at)):Ue=null}break e}}nn=0,Ni=null,to(e,n,f,5);break;case 6:nn=0,Ni=null,to(e,n,f,6);break;case 8:md(),En=6;break t;default:throw Error(s(462))}}zy();break}catch(dt){Wv(e,dt)}while(!0);return Ha=Ks=null,bt.H=o,bt.A=c,Ze=a,Ue!==null?0:(ln=null,ze=0,gu(),En)}function zy(){for(;Ue!==null&&!zt();)jv(Ue)}function jv(e){var n=fv(e.alternate,e,Ya);e.memoizedProps=e.pendingProps,n===null?cc(e):Ue=n}function Kv(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=av(a,n,n.pendingProps,n.type,void 0,ze);break;case 11:n=av(a,n,n.pendingProps,n.type.render,n.ref,ze);break;case 5:bh(n);var o=n;o===Vn&&(Ce?(yu(o),o.tag===5&&o.stateNode!=null&&(cn=o.stateNode)):(yu(o),Ce=!0));default:dv(a,n),n=Ue=B0(n,Ya),n=fv(a,n,Ya)}e.memoizedProps=e.pendingProps,n===null?cc(e):Ue=n}function to(e,n,a,o){Ha=Ks=null,bh(n),Br=null,rl=0;var c=n.return;try{if(Ey(e,c,n,a,ze)){En=1,Vu(e,Xi(a,e.current)),Ue=null;return}}catch(f){if(c!==null)throw Ue=c,f;En=1,Vu(e,Xi(a,e.current)),Ue=null;return}n.flags&32768?(Ce||o===1?e=!0:qr||(ze&536870912)!==0?e=!1:(xs=e=!0,(o===2||o===9||o===3||o===6)&&(o=jn.current,o!==null&&o.tag===13&&(o.flags|=16384))),Qv(n,e)):cc(n)}function cc(e){var n=e;do{if((n.flags&32768)!==0){Qv(n,xs);return}e=n.return;var a=Ry(n.alternate,n,Ya);if(a!==null){Ue=a;return}if(n=n.sibling,n!==null){Ue=n;return}Ue=n=e}while(n!==null);En===0&&(En=5)}function Qv(e,n){do{var a=Cy(e.alternate,e);if(a!==null){a.flags&=32767,Ue=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Ue=e;return}Ue=e=a}while(e!==null);En=6,Ue=null}function Jv(e,n,a,o,c,f,S,w,F,at,dt,At){e.cancelPendingCommit=null;do fc();while(xn!==0);if((Ze&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===ln&&(Ue=ln=null,ze=0),ur=n,sa=e,ba=a,pd=c,Gv=o,Fy(e,n,a,S,w,F,At)}}function Fy(e,n,a,o,c,f,S){var w=n.lanes|n.childLanes;if(dd=w,w|=Qf,La(e,a,w,o,c,f),Kr=null,(a&335544064)===a?(Qr=hy(e),o=10262):(Qr=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(e.callbackNode=null,e.callbackPriority=0,Xy(yt,function(){return Sd(),null})):(e.callbackNode=null,e.callbackPriority=0),Ku=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=bt.T,bt.T=null,c=Pt.p,Pt.p=2,f=Ze,Ze|=4;try{Dy(e,n,a)}finally{Ze=f,Pt.p=c,bt.T=o}}xn=1,Ku?jr=cb(S,e.containerInfo,Qr,vd,_d,Hy,xd,Sd,By):(vd(),_d(),xd())}function By(e){if(xn!==0){var n=sa.onRecoverableError;n(e,{componentStack:null})}}function Hy(){xn===3&&(xn=0,Ov(ur,sa),xn=4)}function vd(){if(xn===1){xn=0;var e=sa,n=ur,a=ba,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=bt.T,bt.T=null;var c=Pt.p;Pt.p=2;var f=Ze;Ze|=4;try{_l=$u=!1,Uv(n,e,a),a=Ud;var S=C0(e.containerInfo),w=a.focusedElem,F=a.selectionRange;if(S!==w&&w&&w.ownerDocument&&R0(w.ownerDocument.documentElement,w)){if(F!==null&&Yf(w)){var at=F.start,dt=F.end;if(dt===void 0&&(dt=at),"selectionStart"in w)w.selectionStart=at,w.selectionEnd=Math.min(dt,w.value.length);else{var At=w.ownerDocument||document,$=At&&At.defaultView||window;if($.getSelection){var ft=$.getSelection(),qt=w.textContent.length,ae=Math.min(F.start,qt),Te=F.end===void 0?ae:Math.min(F.end,qt);!ft.extend&&ae>Te&&(S=Te,Te=ae,ae=S);var nt=w0(w,ae),Y=w0(w,Te);if(nt&&Y&&(ft.rangeCount!==1||ft.anchorNode!==nt.node||ft.anchorOffset!==nt.offset||ft.focusNode!==Y.node||ft.focusOffset!==Y.offset)){var lt=At.createRange();lt.setStart(nt.node,nt.offset),ft.removeAllRanges(),ae>Te?(ft.addRange(lt),ft.extend(Y.node,Y.offset)):(lt.setEnd(Y.node,Y.offset),ft.addRange(lt))}}}}for(At=[],ft=w;ft=ft.parentNode;)ft.nodeType===1&&At.push({element:ft,left:ft.scrollLeft,top:ft.scrollTop});for(typeof w.focus=="function"&&w.focus(),w=0;w<At.length;w++){var Tt=At[w];Tt.element.scrollLeft=Tt.left,Tt.element.scrollTop=Tt.top}}lo=!!Nd,Ud=Nd=null}finally{Ze=f,Pt.p=c,bt.T=o}}e.current=n,xn=2}}function _d(){if(xn===2){xn=0;var e=sa,n=ur,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=bt.T,bt.T=null;var o=Pt.p;Pt.p=2;var c=Ze;Ze|=4;try{Av(e,n.alternate,n)}finally{Ze=c,Pt.p=o,bt.T=a}}xn=3}}function xd(){if(xn===4||xn===3){xn=0;var e=jr;jr=null,Ft();var n=sa,a=ur,o=ba,c=Gv,f=(o&335544064)===o?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?xn=5:(xn=0,ur=sa=null,$v(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Ms=null),Er(o),a=a.stateNode,ue&&typeof ue.onCommitFiberRoot=="function")try{ue.onCommitFiberRoot(ee,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=bt.T,f=Pt.p,Pt.p=2,bt.T=null;try{for(var S=n.onRecoverableError,w=0;w<c.length;w++){var F=c[w];S(F.value,{componentStack:F.stack})}}finally{bt.T=a,Pt.p=f}}if(c=Kr,S=Qr,Qr=null,c!==null&&(Kr=null,S===null&&(S=[]),e!==null))for(F=0;F<c.length;F++)a=(0,c[F])(S),a!==void 0&&e.finished.finally(a);(ba&3)!==0&&fc(),Ea(n),f=n.pendingLanes,(o&261930)!==0&&(f&42)!==0?n===oc?yl++:(yl=0,oc=n):(yl=0,oc=null),bl(0)}}function $v(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,il(n)))}function fc(){return jr!==null&&(jr.skipTransition(),jr=null),vd(),_d(),xd(),Sd()}function Sd(){if(xn!==5)return!1;var e=sa,n=dd;dd=0;var a=Er(ba),o=bt.T,c=Pt.p;try{Pt.p=32>a?32:a,bt.T=null,a=pd,pd=null;var f=sa,S=ba;if(xn=0,ur=sa=null,ba=0,(Ze&6)!==0)throw Error(s(331));var w=Ze;if(Ze|=4,Fv(f.current),Pv(f,f.current,S,a),Ze=w,bl(0,!1),ue&&typeof ue.onPostCommitFiberRoot=="function")try{ue.onPostCommitFiberRoot(ee,f)}catch{}return!0}finally{Pt.p=c,bt.T=o,$v(e,n)}}function t_(e,n,a){n=Xi(a,n),n=zh(e.stateNode,n,2),e=ds(e,n,2),e!==null&&(pi(e,2),Ea(e))}function an(e,n,a){if(e.tag===3)t_(e,e,a);else for(;n!==null;){if(n.tag===3){t_(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Ms===null||!Ms.has(o))){e=Xi(a,e),a=Kg(2),o=ds(n,a,2),o!==null&&(Qg(a,o,n,e),pi(o,2),Ea(o));break}}n=n.return}}function Md(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new Ly;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(a)||(fd=!0,c.add(a),e=Gy.bind(null,e,n,a),n.then(e,e))}function Gy(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,ln===e&&(ze&a)===a&&((En===4||En===3&&(ze&62914560)===ze&&300>mt()-ac)&&(Ze&2)===0?$r(e,0):ic|=a,Zr===ze&&(Zr=0)),Ea(e)}function e_(e,n){n===0&&(n=Ai()),e=qs(e,n),e!==null&&(pi(e,n),Ea(e))}function Vy(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),e_(e,a)}function ky(e,n){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),e_(e,a)}function Xy(e,n){return Nt(e,n)}var eo=null,no=null,yd=!1,hc=!1,bd=!1,bs=0;function Ea(e){e!==no&&e.next===null&&(no===null?eo=no=e:no=no.next=e),hc=!0,yd||(yd=!0,Yy())}function bl(e,n){if(!bd&&hc){bd=!0;do for(var a=!1,o=eo;o!==null;){if(e!==0){var c=o.pendingLanes;if(c===0)var f=0;else{var S=o.suspendedLanes,w=o.pingedLanes;f=(1<<31-Kt(42|e)+1)-1,f&=c&~(S&~w),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,s_(o,f))}else f=ze,f=Mn(o,o===ln?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||Xe(o,f)||(a=!0,s_(o,f));o=o.next}while(a);bd=!1}}function Wy(){n_()}function n_(){hc=yd=!1;var e=0;bs!==0&&ib()&&(e=bs);for(var n=mt(),a=null,o=eo;o!==null;){var c=o.next,f=i_(o,n);f===0?(o.next=null,a===null?eo=c:a.next=c,c===null&&(no=a)):(a=o,(e!==0||(f&3)!==0)&&(hc=!0)),o=c}xn!==0&&xn!==5||bl(e),bs!==0&&(bs=0)}function i_(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,c=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var S=31-Kt(f),w=1<<S,F=c[S];F===-1?((w&a)===0||(w&o)!==0)&&(c[S]=We(w,n)):F<=n&&(e.expiredLanes|=w),f&=~w}if(n=ln,a=ze,a=Mn(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&(nn===2||nn===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&_t(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Xe(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&_t(o),Er(a)){case 2:case 8:a=H;break;case 32:a=yt;break;case 268435456:a=Ht;break;default:a=yt}return o=a_.bind(null,e),a=Nt(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&_t(o),e.callbackPriority=2,e.callbackNode=null,2}function a_(e,n){if(xn!==0&&xn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(fc()&&e.callbackNode!==a)return null;var o=ze;return o=Mn(e,e===ln?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(kv(e,o,n),i_(e,mt()),e.callbackNode!=null&&e.callbackNode===a?a_.bind(null,e):null)}function s_(e,n){if(fc())return null;kv(e,n,!0)}function Yy(){sb(function(){(Ze&6)!==0?Nt(Bt,Wy):n_()})}function Ed(){if(bs===0){var e=$s;e===0&&(e=jt,jt<<=1,(jt&261888)===0&&(jt=256)),bs=e}return bs}function r_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:lu(e)}function qy(e,n,a,o,c){if(n==="submit"&&a&&a.stateNode===c){var f=r_((c[qn]||null).action),S=o.submitter;S&&(n=(n=S[qn]||null)?r_(n.formAction):S.getAttribute("formAction"),n!==null&&(f=n,S=null));var w=new hu("action","action",null,o,c);e.push({event:w,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(bs!==0){var F=new FormData(c,S);Uh(a,{pending:!0,data:F,method:c.method,action:f},null,F)}}else typeof f=="function"&&(w.preventDefault(),F=new FormData(c,S),Uh(a,{pending:!0,data:F,method:c.method,action:f},f,F))},currentTarget:c}]})}}for(var Td=0;Td<Kf.length;Td++){var Ad=Kf[Td],Zy=Ad.toLowerCase(),jy=Ad[0].toUpperCase()+Ad.slice(1);ea(Zy,"on"+jy)}ea(U0,"onAnimationEnd"),ea(L0,"onAnimationIteration"),ea(O0,"onAnimationStart"),ea("dblclick","onDoubleClick"),ea("focusin","onFocus"),ea("focusout","onBlur"),ea(ay,"onTransitionRun"),ea(sy,"onTransitionStart"),ea(ry,"onTransitionCancel"),ea(P0,"onTransitionEnd"),_n("onMouseEnter",["mouseout","mouseover"]),_n("onMouseLeave",["mouseout","mouseover"]),_n("onPointerEnter",["pointerout","pointerover"]),_n("onPointerLeave",["pointerout","pointerover"]),He("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),He("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),He("onBeforeInput",["compositionend","keypress","textInput","paste"]),He("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),He("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),He("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var El="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ky=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(El));function o_(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],c=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var S=o.length-1;0<=S;S--){var w=o[S],F=w.instance,at=w.currentTarget;if(w=w.listener,F!==f&&c.isPropagationStopped())break t;f=w,c.currentTarget=at;try{f(c)}catch(dt){mu(dt)}c.currentTarget=null,f=F}else for(S=0;S<o.length;S++){if(w=o[S],F=w.instance,at=w.currentTarget,w=w.listener,F!==f&&c.isPropagationStopped())break t;f=w,c.currentTarget=at;try{f(c)}catch(dt){mu(dt)}c.currentTarget=null,f=F}}}}function Le(e,n){var a=n[W];a===void 0&&(a=n[W]=new Set);var o=e+"__bubble";a.has(o)||(l_(n,e,2,!1),a.add(o))}function wd(e,n,a){var o=0;n&&(o|=4),l_(a,e,o,n)}var dc="_reactListening"+Math.random().toString(36).slice(2);function Rd(e){if(!e[dc]){e[dc]=!0,vn.forEach(function(a){a!=="selectionchange"&&(Ky.has(a)||wd(a,!1,e),wd(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[dc]||(n[dc]=!0,wd("selectionchange",!1,n))}}function l_(e,n,a,o){switch(Q_(n)){case 2:var c=Vb;break;case 8:c=kb;break;default:c=Zd}a=c.bind(null,n,a,e),c=void 0,!If||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function Cd(e,n,a,o,c){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var S=o.tag;if(S===3||S===4){var w=o.stateNode.containerInfo;if(w===c)break;if(S===4)for(S=o.return;S!==null;){var F=S.tag;if((F===3||F===4)&&S.stateNode.containerInfo===c)return;S=S.return}for(;w!==null;){if(S=Yt(w),S===null)return;if(F=S.tag,F===5||F===6||F===26||F===27){o=f=S;continue t}w=w.parentNode}}o=o.return}l0(function(){var at=f,dt=Of(a),At=[];t:{var $=I0.get(e);if($!==void 0){var ft=hu,qt=e;switch(e){case"keypress":if(cu(a)===0)break t;case"keydown":case"keyup":ft=OM;break;case"focusin":qt="focus",ft=Hf;break;case"focusout":qt="blur",ft=Hf;break;case"beforeblur":case"afterblur":ft=Hf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ft=f0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ft=yM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ft=BM;break;case U0:case L0:case O0:ft=TM;break;case P0:ft=GM;break;case"scroll":case"scrollend":ft=SM;break;case"wheel":ft=kM;break;case"copy":case"cut":case"paste":ft=wM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ft=d0;break;case"submit":ft=zM;break;case"toggle":case"beforetoggle":ft=WM}var ae=(n&4)!==0,Te=!ae&&(e==="scroll"||e==="scrollend"),nt=ae?$!==null?$+"Capture":null:$;ae=[];for(var Y=at,lt;Y!==null;){var Tt=Y;if(lt=Tt.stateNode,Tt=Tt.tag,Tt!==5&&Tt!==26&&Tt!==27||lt===null||nt===null||(Tt=Yo(Y,nt),Tt!=null&&ae.push(Tl(Y,Tt,lt))),Te)break;Y=Y.return}0<ae.length&&($=new ft($,qt,null,a,dt),At.push({event:$,listeners:ae}))}}if((n&7)===0){t:{if(ft=e==="mouseover"||e==="pointerover",$=e==="mouseout"||e==="pointerout",ft&&a!==Lf&&(qt=a.relatedTarget||a.fromElement)&&(Yt(qt)||qt[C]))break t;($||ft)&&(qt=dt.window===dt?dt:(ft=dt.ownerDocument)?ft.defaultView||ft.parentWindow:window,$?(ft=a.relatedTarget||a.toElement,$=at,ft=ft?Yt(ft):null,ft!==null&&(Te=u(ft),ae=ft.tag,ft!==Te||ae!==5&&ae!==27&&ae!==6)&&(ft=null)):($=null,ft=at),$!==ft&&(ae=f0,Tt="onMouseLeave",nt="onMouseEnter",Y="mouse",(e==="pointerout"||e==="pointerover")&&(ae=d0,Tt="onPointerLeave",nt="onPointerEnter",Y="pointer"),Te=$==null?qt:de($),lt=ft==null?qt:de(ft),qt=new ae(Tt,Y+"leave",$,a,dt),qt.target=Te,qt.relatedTarget=lt,Tt=null,Yt(dt)===at&&(ae=new ae(nt,Y+"enter",ft,a,dt),ae.target=lt,ae.relatedTarget=Te,Tt=ae),Te=Tt,ae=$&&ft?L($,ft,Qy):null,$!==null&&u_(At,qt,$,ae,!1),ft!==null&&Te!==null&&u_(At,Te,ft,ae,!0)))}t:{if($=at?de(at):window,ft=$.nodeName&&$.nodeName.toLowerCase(),ft==="select"||ft==="input"&&$.type==="file")var $t=M0;else if(x0($))if(y0)$t=ey;else{$t=$M;var Fe=JM}else ft=$.nodeName,!ft||ft.toLowerCase()!=="input"||$.type!=="checkbox"&&$.type!=="radio"?at&&Uf(at.elementType)&&($t=M0):$t=ty;if($t&&($t=$t(e,at))){S0(At,$t,a,dt);break t}Fe&&Fe(e,$,at)}switch(Fe=at?de(at):window,e){case"focusin":(x0(Fe)||Fe.contentEditable==="true")&&(Dr=Fe,qf=at,tl=null);break;case"focusout":tl=qf=Dr=null;break;case"mousedown":Zf=!0;break;case"contextmenu":case"mouseup":case"dragend":Zf=!1,D0(At,a,dt);break;case"selectionchange":if(iy)break;case"keydown":case"keyup":D0(At,a,dt)}var le;if(Vf)t:{switch(e){case"compositionstart":var pe="onCompositionStart";break t;case"compositionend":pe="onCompositionEnd";break t;case"compositionupdate":pe="onCompositionUpdate";break t}pe=void 0}else Cr?v0(e,a)&&(pe="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(pe="onCompositionStart");pe&&(p0&&a.locale!=="ko"&&(Cr||pe!=="onCompositionStart"?pe==="onCompositionEnd"&&Cr&&(le=u0()):(as=dt,zf="value"in as?as.value:as.textContent,Cr=!0)),Fe=pc(at,pe),0<Fe.length&&(pe=new h0(pe,e,null,a,dt),At.push({event:pe,listeners:Fe}),le?pe.data=le:(le=_0(a),le!==null&&(pe.data=le)))),(le=qM?ZM(e,a):jM(e,a))&&(pe=pc(at,"onBeforeInput"),0<pe.length&&(Fe=new h0("onBeforeInput","beforeinput",null,a,dt),At.push({event:Fe,listeners:pe}),Fe.data=le)),qy(At,e,at,a,dt)}o_(At,n)})}function Tl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function pc(e,n){for(var a=n+"Capture",o=[];e!==null;){var c=e,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Yo(e,a),c!=null&&o.unshift(Tl(e,c,f)),c=Yo(e,n),c!=null&&o.push(Tl(e,c,f))),e.tag===3)return o;e=e.return}return[]}function Qy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function u_(e,n,a,o,c){for(var f=n._reactName,S=[];a!==null&&a!==o;){var w=a,F=w.alternate,at=w.stateNode;if(w=w.tag,F!==null&&F===o)break;w!==5&&w!==26&&w!==27||at===null||(F=at,c?(at=Yo(a,f),at!=null&&S.unshift(Tl(a,at,F))):c||(at=Yo(a,f),at!=null&&S.push(Tl(a,at,F)))),a=a.return}S.length!==0&&e.push({event:n,listeners:S})}var Jy=/\r\n?/g,$y=/\u0000|\uFFFD/g;function c_(e){return(typeof e=="string"?e:""+e).replace(Jy,`
`).replace($y,"")}function f_(e,n){return n=c_(n),c_(e)===n}function sn(e,n,a,o,c,f){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||Ar(e,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&Ar(e,""+o);else return;break;case"className":Hi(e,"class",o);break;case"tabIndex":Hi(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Hi(e,a,o);break;case"style":r0(e,o,f);return;case"data":if(n!=="object"){Hi(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=lu(o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&sn(e,n,"name",c.name,c,null),sn(e,n,"formEncType",c.formEncType,c,null),sn(e,n,"formMethod",c.formMethod,c,null),sn(e,n,"formTarget",c.formTarget,c,null)):(sn(e,n,"encType",c.encType,c,null),sn(e,n,"method",c.method,c,null),sn(e,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=lu(o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=pa);return;case"onScroll":o!=null&&Le("scroll",e);return;case"onScrollEnd":o!=null&&Le("scrollend",e);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=lu(o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":Le("beforetoggle",e),Le("toggle",e),wi(e,"popover",o);break;case"xlinkActuate":ye(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":ye(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":ye(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":ye(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":ye(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":ye(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":ye(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":ye(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":ye(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":wi(e,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=_M.get(a)||a,wi(e,a,o);else return}me=!0}function Dd(e,n,a,o,c,f){switch(a){case"style":r0(e,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof o=="string")Ar(e,o);else if(typeof o=="number"||typeof o=="bigint")Ar(e,""+o);else return;break;case"onScroll":o!=null&&Le("scroll",e);return;case"onScrollEnd":o!=null&&Le("scrollend",e);return;case"onClick":o!=null&&(e.onclick=pa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!en.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=e[qn]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,c),typeof o=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,o,c);break t}me=!0,a in e?e[a]=o:o===!0?e.setAttribute(a,""):wi(e,a,o)}return}me=!0}function Jn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Le("error",e),Le("load",e);var o=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var S=a[f];if(S!=null)switch(f){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:sn(e,n,f,S,a,null)}}c&&sn(e,n,"srcSet",a.srcSet,a,null),o&&sn(e,n,"src",a.src,a,null);return;case"input":Le("invalid",e);var w=f=S=c=null,F=null,at=null;for(o in a)if(a.hasOwnProperty(o)){var dt=a[o];if(dt!=null)switch(o){case"name":c=dt;break;case"type":S=dt;break;case"checked":F=dt;break;case"defaultChecked":at=dt;break;case"value":f=dt;break;case"defaultValue":w=dt;break;case"children":case"dangerouslySetInnerHTML":if(dt!=null)throw Error(s(137,n));break;default:sn(e,n,o,dt,a,null)}}n0(e,f,w,F,at,S,c,!1);return;case"select":Le("invalid",e),o=S=f=null;for(c in a)if(a.hasOwnProperty(c)&&(w=a[c],w!=null))switch(c){case"value":f=w;break;case"defaultValue":S=w;break;case"multiple":o=w;default:sn(e,n,c,w,a,null)}n=f,a=S,e.multiple=!!o,n!=null?Tr(e,!!o,n,!1):a!=null&&Tr(e,!!o,a,!0);return;case"textarea":Le("invalid",e),f=c=o=null;for(S in a)if(a.hasOwnProperty(S)&&(w=a[S],w!=null))switch(S){case"value":o=w;break;case"defaultValue":c=w;break;case"children":f=w;break;case"dangerouslySetInnerHTML":if(w!=null)throw Error(s(91));break;default:sn(e,n,S,w,a,null)}a0(e,o,c,f);return;case"option":for(F in a)a.hasOwnProperty(F)&&(o=a[F],o!=null)&&(F==="selected"?e.selected=o&&typeof o!="function"&&typeof o!="symbol":sn(e,n,F,o,a,null));return;case"dialog":Le("beforetoggle",e),Le("toggle",e),Le("cancel",e),Le("close",e);break;case"iframe":case"object":Le("load",e);break;case"video":case"audio":for(o=0;o<El.length;o++)Le(El[o],e);break;case"image":Le("error",e),Le("load",e);break;case"details":Le("toggle",e);break;case"embed":case"source":case"link":Le("error",e),Le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(at in a)if(a.hasOwnProperty(at)&&(o=a[at],o!=null))switch(at){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:sn(e,n,at,o,a,null)}return;default:if(Uf(n)){for(dt in a)a.hasOwnProperty(dt)&&(o=a[dt],o!==void 0&&Dd(e,n,dt,o,a,void 0));return}}for(w in a)a.hasOwnProperty(w)&&(o=a[w],o!=null&&sn(e,n,w,o,a,null))}var tb={};function eb(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,S=null,w=null,F=null,at=null,dt=null;for(ft in a){var At=a[ft];if(a.hasOwnProperty(ft)&&At!=null)switch(ft){case"checked":break;case"value":break;case"defaultValue":F=At;default:o.hasOwnProperty(ft)||sn(e,n,ft,null,o,At)}}for(var $ in o){var ft=o[$];if(At=a[$],o.hasOwnProperty($)&&(ft!=null||At!=null))switch($){case"type":ft!==At&&(me=!0),f=ft;break;case"name":ft!==At&&(me=!0),c=ft;break;case"checked":ft!==At&&(me=!0),at=ft;break;case"defaultChecked":ft!==At&&(me=!0),dt=ft;break;case"value":ft!==At&&(me=!0),S=ft;break;case"defaultValue":ft!==At&&(me=!0),w=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(s(137,n));break;default:ft!==At&&sn(e,n,$,ft,o,At)}}Df(e,S,w,F,at,dt,f,c);return;case"select":ft=S=w=$=null;for(f in a)if(F=a[f],a.hasOwnProperty(f)&&F!=null)switch(f){case"value":break;case"multiple":ft=F;default:o.hasOwnProperty(f)||sn(e,n,f,null,o,F)}for(c in o)if(f=o[c],F=a[c],o.hasOwnProperty(c)&&(f!=null||F!=null))switch(c){case"value":f!==F&&(me=!0),$=f;break;case"defaultValue":f!==F&&(me=!0),w=f;break;case"multiple":f!==F&&(me=!0),S=f;default:f!==F&&sn(e,n,c,f,o,F)}n=w,a=S,o=ft,$!=null?Tr(e,!!a,$,!1):!!o!=!!a&&(n!=null?Tr(e,!!a,n,!0):Tr(e,!!a,a?[]:"",!1));return;case"textarea":ft=$=null;for(w in a)if(c=a[w],a.hasOwnProperty(w)&&c!=null&&!o.hasOwnProperty(w))switch(w){case"value":break;case"children":break;default:sn(e,n,w,null,o,c)}for(S in o)if(c=o[S],f=a[S],o.hasOwnProperty(S)&&(c!=null||f!=null))switch(S){case"value":c!==f&&(me=!0),$=c;break;case"defaultValue":c!==f&&(me=!0),ft=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&sn(e,n,S,c,o,f)}i0(e,$,ft);return;case"option":for(var qt in a)$=a[qt],a.hasOwnProperty(qt)&&$!=null&&!o.hasOwnProperty(qt)&&(qt==="selected"?e.selected=!1:sn(e,n,qt,null,o,$));for(F in o)$=o[F],ft=a[F],o.hasOwnProperty(F)&&$!==ft&&($!=null||ft!=null)&&(F==="selected"?($!==ft&&(me=!0),e.selected=$&&typeof $!="function"&&typeof $!="symbol"):sn(e,n,F,$,o,ft));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ae in a)$=a[ae],a.hasOwnProperty(ae)&&$!=null&&!o.hasOwnProperty(ae)&&sn(e,n,ae,null,o,$);for(at in o)if($=o[at],ft=a[at],o.hasOwnProperty(at)&&$!==ft&&($!=null||ft!=null))switch(at){case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(s(137,n));break;default:sn(e,n,at,$,o,ft)}return;default:if(Uf(n)){for(var Te in a)$=a[Te],a.hasOwnProperty(Te)&&$!==void 0&&!o.hasOwnProperty(Te)&&Dd(e,n,Te,void 0,o,$);for(dt in o)$=o[dt],ft=a[dt],!o.hasOwnProperty(dt)||$===ft||$===void 0&&ft===void 0||Dd(e,n,dt,$,o,ft);return}}for(var nt in a)$=a[nt],a.hasOwnProperty(nt)&&$!=null&&!o.hasOwnProperty(nt)&&sn(e,n,nt,null,o,$);for(At in o)$=o[At],ft=a[At],!o.hasOwnProperty(At)||$===ft||$==null&&ft==null||sn(e,n,At,$,o,ft)}function h_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function nb(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var c=a[o],f=c.transferSize,S=c.initiatorType,w=c.duration;if(f&&w&&h_(S)){for(S=0,w=c.responseEnd,o+=1;o<a.length;o++){var F=a[o],at=F.startTime;if(at>w)break;var dt=F.transferSize,At=F.initiatorType;dt&&h_(At)&&(F=F.responseEnd,S+=dt*(F<w?1:(w-at)/(F-at)))}if(--o,n+=8*(f+S)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Nd=null,Ud=null;function Al(e){return e.nodeType===9?e:e.ownerDocument}function d_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function p_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function m_(e,n,a,o){return a=Al(a).createElement(e),a[In]=o,a[qn]=n,Jn(a,e,n),Wt(a),a}function Ld(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Od=null;function ib(){var e=window.event;return e&&e.type==="popstate"?e===Od?!1:(Od=e,!0):(Od=null,!1)}var Pd=typeof setTimeout=="function"?setTimeout:void 0,ab=typeof clearTimeout=="function"?clearTimeout:void 0,g_=typeof Promise=="function"?Promise:void 0,v_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Pd,sb=typeof queueMicrotask=="function"?queueMicrotask:typeof g_<"u"?function(e){return g_.resolve(null).then(e).catch(rb)}:Pd;function rb(e){setTimeout(function(){throw e})}function Es(e){return e==="head"}function __(e,n){var a=n,o=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(c),uo(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")kd(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,kd(a);for(var f=a.firstChild;f;){var S=f.nextSibling,w=f.nodeName;f[Gt]||w==="SCRIPT"||w==="STYLE"||w==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=S}}else a==="body"&&kd(e.ownerDocument.body);a=c}while(a);uo(n)}function x_(e,n){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function S_(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var o=1;else for(var c=o=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&o++}o===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function M_(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function ob(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Id(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return ob(n,a,e)}function lb(e){return e.documentElement.clientHeight}function ub(e){this.addEventListener("load",e),this.addEventListener("error",e)}function cb(e,n,a,o,c,f,S,w,F){var at=n.nodeType===9?n:n.ownerDocument;try{var dt=at.startViewTransition({update:function(){var $=at.defaultView,ft=$.navigation&&$.navigation.transition,qt=at.fonts.status;o();var ae=[];if(qt==="loaded"&&(lb(at),at.fonts.status==="loading"&&ae.push(at.fonts.ready)),qt=ae.length,e!==null)for(var Te=e.suspenseyImages,nt=0,Y=0;Y<Te.length;Y++){var lt=Te[Y];if(!lt.complete){var Tt=lt.getBoundingClientRect();if(0<Tt.bottom&&0<Tt.right&&Tt.top<$.innerHeight&&Tt.left<$.innerWidth){if(nt+=V_(lt),nt>vc){ae.length=qt;break}lt=new Promise(ub.bind(lt)),ae.push(lt)}}}if(0<ae.length)return $=Promise.race([Promise.all(ae),new Promise(function($t){return setTimeout($t,500)})]).then(c,c),(ft?Promise.allSettled([ft.finished,$]):$).then(f,f);if(c(),ft)return ft.finished.then(f,f);f()},types:a});at.__reactViewTransition=dt;var At=[];return dt.ready.then(function(){for(var $=at.documentElement.getAnimations({subtree:!0}),ft=0;ft<$.length;ft++){var qt=$[ft],ae=qt.effect,Te=ae.pseudoElement;if(Te!=null&&Te.startsWith("::view-transition")){At.push(qt),qt=ae.getKeyframes();for(var nt=Te=void 0,Y=!0,lt=0;lt<qt.length;lt++){var Tt=qt[lt],$t=Tt.width;if(Te===void 0)Te=$t;else if(Te!==$t){Y=!1;break}if($t=Tt.height,nt===void 0)nt=$t;else if(nt!==$t){Y=!1;break}delete Tt.width,delete Tt.height,Tt.transform==="none"&&delete Tt.transform}Y&&Te!==void 0&&nt!==void 0&&(ae.setKeyframes(qt),Y=getComputedStyle(ae.target,ae.pseudoElement),Y.width!==Te||Y.height!==nt)&&(Y=qt[0],Y.width=Te,Y.height=nt,Y=qt[qt.length-1],Y.width=Te,Y.height=nt,ae.setKeyframes(qt))}}S()},function($){at.__reactViewTransition===dt&&(at.__reactViewTransition=null);try{typeof $=="object"&&$!==null&&$.name==="InvalidStateError"&&($.message==="View transition was skipped because document visibility state is hidden."||$.message==="Skipping view transition because document visibility state has become hidden."||$.message==="Skipping view transition because viewport size changed."||$.message==="Transition was aborted because of invalid state")&&($=null),$!==null&&F($)}finally{o(),c(),S()}}),dt.finished.finally(function(){for(var $=0;$<At.length;$++)At[$].cancel();at.__reactViewTransition===dt&&(at.__reactViewTransition=null),w()}),dt}catch{return o(),c(),S(),null}}function cr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}cr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:b({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},cr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),o=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===e&&f.pseudoElement===n&&o.push(a[c])}return o},cr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function y_(e){return{name:e,group:new cr("group",e),imagePair:new cr("image-pair",e),old:new cr("old",e),new:new cr("new",e)}}function Oi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Oi.prototype.addEventListener=function(e,n,a){var o=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(E_(f,e,n,a)===-1){var S=this,w=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(w=function(F){S.removeEventListener(e,n,a),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),o!==null&&(c=S.removeEventListener.bind(S,e,n,a),o.addEventListener("abort",c,{once:!0}),c=o.removeEventListener.bind(o,"abort",c)),o=io(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:w,cleanup:c}),g(this._fragmentFiber.child,!1,fb,e,w,o)}this._eventListeners=f}};function fb(e,n,a,o){return y(e).addEventListener(n,a,o),!1}Oi.prototype.removeEventListener=function(e,n,a){var o=this._eventListeners;if(o!==null&&(n=E_(o,e,n,a),n!==-1)){var c=o[n];a=c.attachedListener;var f=c.cleanup;c=io(c.optionsOrUseCapture),g(this._fragmentFiber.child,!1,hb,e,a,c),o.splice(n,1),f!==null&&f()}};function hb(e,n,a,o){return y(e).removeEventListener(n,a,o),!1}function io(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function b_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function E_(e,n,a,o){if(e.length===0)return-1;o=b_(o);for(var c=0;c<e.length;c++){var f=e[c];if(f.type===n&&f.listener===a&&b_(f.optionsOrUseCapture)===o)return c}return-1}Oi.prototype.dispatchEvent=function(e){var n=_(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];o.addEventListener(f.type,f.attachedListener,io(f.optionsOrUseCapture))}if(n.appendChild(o),e=o.dispatchEvent(e),a)for(c=0;c<a.length;c++)f=a[c],o.removeEventListener(f.type,f.attachedListener,io(f.optionsOrUseCapture));return n.removeChild(o),e}return n.dispatchEvent(e)},Oi.prototype.focus=function(e){g(this._fragmentFiber.child,!0,T_,e,void 0,void 0)};function T_(e,n){return e.tag===6?!1:(e=y(e),Eb(e,n))}Oi.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,zd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!T_(n[a],e);a--);};function zd(e,n){return n.push(e),!1}Oi.prototype.blur=function(){var e=_(this._fragmentFiber);e!==null&&(e=y(e),e=Al(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,db,e,void 0,void 0))};function db(e,n){return e.tag===6?!1:(e=y(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Oi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,pb,e,void 0,void 0)};function pb(e,n){return e.tag===6||(e=y(e),n.observe(e)),!1}Oi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,mb,e,void 0,void 0);for(var a=n=0;a<ra.length;a++){var o=ra[a];o.fragmentInstance===this&&o.observer===e?e.unobserve(o.instance):ra[n++]=o}ra.length=n}};function mb(e,n){return e.tag===6||(e=y(e),n.unobserve(e)),!1}var ra=[],Fd=!1;function gb(e,n,a){ra.push({fragmentInstance:e,observer:n,instance:a}),Fd||(Fd=!0,Tb(function(){Fd=!1;var o=ra;ra=[];for(var c=0;c<o.length;c++){var f=o[c];f.observer.unobserve(f.instance)}}))}Oi.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,vb,e,void 0,void 0),e};function vb(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=y(e),n.push.apply(n,e.getClientRects());return!1}Oi.prototype.getRootNode=function(e){var n=_(this._fragmentFiber);return n===null?this:y(n).getRootNode(e)},Oi.prototype.compareDocumentPosition=function(e){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,zd,a,void 0,void 0);var o=y(n);if(a.length===0){if(a=o,x(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=o=a.compareDocumentPosition(e);return a===e?c=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=y(a).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),c=y(a[a.length-1]);var f=x(this._fragmentFiber)?n.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var S=n.compareDocumentPosition(e),w=c.compareDocumentPosition(e),F=S&Node.DOCUMENT_POSITION_CONTAINED_BY||w&Node.DOCUMENT_POSITION_CONTAINED_BY;return w=o&&f&&S&Node.DOCUMENT_POSITION_FOLLOWING&&w&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===e||f&&c===e||F||w?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===e||!f&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:S,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||_b(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function _b(e,n,a,o,c){var f=Yt(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=L(a,f,z),n===null?n=!1:(g(n,!0,O,f,a),f=M,M=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===o)&&(n=L(o,f,z),n===null?n=!1:(g(n,!0,D,f,o),f=M,R=M=null,n=f!==null)),n):!1}function A_(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Oi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,zd,n,void 0,void 0);var a=e!==!1;if(n.length===0){var o=E(this._fragmentFiber);if(o=a?o[1]||o[0]||_(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){e=y(o),A_(e,a);return}if(o=y(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(e);return}o.scrollIntoView(e)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var c=n[o];c.tag===6?(c=y(c),A_(c,a)):y(c).scrollIntoView(e),o+=a?-1:1}};function xb(e,n){return e=y(e),w_(e,n),!1}function w_(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function R_(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];e.addEventListener(c.type,c.attachedListener,io(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var S=0,w=0;w<ra.length;w++){var F=ra[w];(F.fragmentInstance!==n||F.observer!==f||F.instance!==e)&&(ra[S++]=F)}ra.length=S,f.observe(e)}),w_(e,n))}function Sb(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];e.removeEventListener(c.type,c.attachedListener,io(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?gb(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Bd(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Bd(a),Vt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Mb(e,n,a,o){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[Gt])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=ji(e.nextSibling),e===null)break}return null}function yb(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ji(e.nextSibling),e===null))return null;return e}function C_(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ji(e.nextSibling),e===null))return null;return e}function Hd(e){return e.data==="$?"||e.data==="$~"}function Gd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function bb(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function ji(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Vd=null;function D_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return ji(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function N_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function Eb(e,n){function a(){o=!0}if(e.ownerDocument.activeElement===e)return!0;var o=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return o}function Tb(e){v_(function(){v_(function(n){return e(n)})})}function U_(e,n,a){switch(n=Al(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function L_(e,n,a){for(var o in a){var c=a[o];a.hasOwnProperty(o)&&c!=null&&sn(e,n,o,null,tb,c)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===pa&&(e.onclick=null),Vt(e)}function kd(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Vt(e)}var Ki=new Map,O_=new Set;function wl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var qa=Pt.d;Pt.d={f:Ab,r:wb,D:Rb,C:Cb,L:Db,m:Nb,X:Lb,S:Ub,M:Ob};function Ab(){var e=qa.f(),n=lc();return e||n}function wb(e){var n=te(e);n!==null&&n.tag===5&&n.type==="form"?Ig(n):qa.r(e)}var ao=typeof document>"u"?null:document;function P_(e,n,a){var o=ao;if(o&&typeof n=="string"&&n){var c=Vi(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),O_.has(c)||(O_.add(c),e={rel:e,crossOrigin:a,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),Jn(n,"link",e),Wt(n),o.head.appendChild(n)))}}function Rb(e){qa.D(e),P_("dns-prefetch",e,null)}function Cb(e,n){qa.C(e,n),P_("preconnect",e,n)}function Db(e,n,a){qa.L(e,n,a);var o=ao;if(o&&e&&n){var c='link[rel="preload"][as="'+Vi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Vi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Vi(a.imageSizes)+'"]')):c+='[href="'+Vi(e)+'"]';var f=c;switch(n){case"style":f=so(e);break;case"script":f=ro(e)}if(!(Ki.has(f)||(e=b({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Ki.set(f,e),o.querySelector(c)!==null||n==="style"&&o.querySelector(Rl(f))||n==="script"&&o.querySelector(Cl(f))))){var S=o.createElement("link");Jn(S,"link",e),n==="style"&&(S[Qt]=!0,S.onload=S.onerror=function(){Re(S)}),Wt(S),o.head.appendChild(S)}}}function Nb(e,n){qa.m(e,n);var a=ao;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Vi(o)+'"][href="'+Vi(e)+'"]',f=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=ro(e)}if(!Ki.has(f)&&(e=b({rel:"modulepreload",href:e},n),Ki.set(f,e),a.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Cl(f)))return}o=a.createElement("link"),Jn(o,"link",e),Wt(o),a.head.appendChild(o)}}}function Ub(e,n,a){qa.S(e,n,a);var o=ao;if(o&&e){var c=Me(o).hoistableStyles,f=so(e);n=n||"default";var S=c.get(f);if(!S){var w={loading:0,preload:null};if(S=o.querySelector(Rl(f)))w.loading=5;else{e=b({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Ki.get(f))&&Xd(e,a);var F=S=o.createElement("link");Wt(F),Jn(F,"link",e),F._p=new Promise(function(at,dt){F.onload=at,F.onerror=dt}),F.addEventListener("load",function(){w.loading|=1}),F.addEventListener("error",function(){w.loading|=2}),w.loading|=4,mc(S,n,o)}S={type:"stylesheet",instance:S,count:1,state:w},c.set(f,S)}}}function Lb(e,n){qa.X(e,n);var a=ao;if(a&&e){var o=Me(a).hoistableScripts,c=ro(e),f=o.get(c);f||(f=a.querySelector(Cl(c)),f||(e=b({src:e,async:!0},n),(n=Ki.get(c))&&Wd(e,n),f=a.createElement("script"),Wt(f),Jn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function Ob(e,n){qa.M(e,n);var a=ao;if(a&&e){var o=Me(a).hoistableScripts,c=ro(e),f=o.get(c);f||(f=a.querySelector(Cl(c)),f||(e=b({src:e,async:!0,type:"module"},n),(n=Ki.get(c))&&Wd(e,n),f=a.createElement("script"),Wt(f),Jn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function I_(e,n,a,o){var c=(c=Ke.current)?wl(c):null;if(!c)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=so(a.href),n=Me(c).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=so(a.href);var f=Me(c).hoistableStyles,S=f.get(e);if(S||(c=c.ownerDocument||c,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,S),(f=c.querySelector(Rl(e)))?f._p||(S.instance=f,S.state.loading=5):(f=Ki.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ki.set(e,f)),Pb(c,e,f,S.state))),n&&o===null)throw Error(s(528,""));return S}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=ro(a),n=Me(c).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function so(e){return'href="'+Vi(e)+'"'}function Rl(e){return'link[rel="stylesheet"]['+e+"]"}function z_(e){return b({},e,{"data-precedence":e.precedence,precedence:null})}function Pb(e,n,a,o){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Qt]!==!0){o.loading=1;return}}else n=e.createElement("link"),n[Qt]=!0,n.onload=n.onerror=Re.bind(null,n),Jn(n,"link",a),Wt(n),e.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function ro(e){return'[src="'+Vi(e)+'"]'}function Cl(e){return"script[async]"+e}function F_(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+Vi(a.href)+'"]');if(o)return n.instance=o,Wt(o),o;var c=b({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),Wt(o),Jn(o,"style",c),mc(o,a.precedence,e),n.instance=o;case"stylesheet":c=so(a.href);var f=e.querySelector(Rl(c));if(f)return n.state.loading|=4,n.instance=f,Wt(f),f;o=z_(a),(c=Ki.get(c))&&Xd(o,c),f=(e.ownerDocument||e).createElement("link"),Wt(f);var S=f;return S._p=new Promise(function(w,F){S.onload=w,S.onerror=F}),Jn(f,"link",o),n.state.loading|=4,mc(f,a.precedence,e),n.instance=f;case"script":return f=ro(a.src),(c=e.querySelector(Cl(f)))?(n.instance=c,Wt(c),c):(o=a,(c=Ki.get(f))&&(o=b({},a),Wd(o,c)),e=e.ownerDocument||e,c=e.createElement("script"),Wt(c),Jn(c,"link",o),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,mc(o,a.precedence,e));return n.instance}function mc(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,f=c,S=0;S<o.length;S++){var w=o[S];if(w.dataset.precedence===n)f=w;else if(f!==c)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Xd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Wd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var gc=null;function B_(e,n,a){if(gc===null){var o=new Map,c=gc=new Map;c.set(a,o)}else c=gc,o=c.get(a),o||(o=new Map,c.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var f=a[c];if(!(f[Gt]||f[In]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var S=f.getAttribute(n)||"";S=e+S;var w=o.get(S);w?w.push(f):o.set(S,[f])}}return o}function Yd(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function Ib(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function H_(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function G_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function V_(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function k_(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=V_(n),e.suspenseyImages.push(n)),e=Bb.bind(e),n.decode().then(e,e))}function zb(e,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=so(o.href),f=n.querySelector(Rl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Dl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Wt(f);return}f=n.ownerDocument||n,o=z_(o),(c=Ki.get(c))&&Xd(o,c),f=f.createElement("link"),Wt(f);var S=f;S._p=new Promise(function(w,F){S.onload=w,S.onerror=F}),Jn(f,"link",o),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Dl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var vc=0;function Fb(e,n){return e.stylesheets&&e.count===0&&xc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&xc(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&vc===0&&(vc=62500*nb());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&xc(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>vc?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(c)}}:null}function X_(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)xc(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Dl(){this.count--,X_(this)}function Bb(){this.imgCount--,X_(this)}var _c=null;function xc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,_c=new Map,n.forEach(Hb,e),_c=null,Dl.call(e))}function Hb(e,n){if(!(n.state.loading&4)){var a=_c.get(e);if(a)var o=a.get(null);else{a=new Map,_c.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var S=c[f];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),o=S)}o&&a.set(null,o)}c=n.instance,S=c.getAttribute("data-precedence"),f=a.get(S)||o,f===o&&a.set(null,c),a.set(S,c),this.count++,o=Dl.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),f?f.parentNode.insertBefore(c,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var oo={$$typeof:et,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function Gb(e,n,a,o,c,f,S,w,F){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Bi(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Bi(0),this.hiddenUpdates=Bi(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function W_(e,n,a,o,c,f,S,w,F,at,dt,At){return e=new Gb(e,n,a,S,F,at,dt,At,w),n=1,f===!0&&(n|=24),f=gi(3,null,null,n),e.current=f,f.stateNode=e,n=oh(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},fh(f),e}function Y_(e){return e?(e=Lr,e):Lr}function q_(e,n,a,o,c,f){c=Y_(c),o.context===null?o.context=c:o.pendingContext=c,o=hs(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=ds(e,o,n),a!==null&&(Si(a,e,n),ol(a,e,n))}function Z_(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function qd(e,n){Z_(e,n),(e=e.alternate)&&Z_(e,n)}function j_(e){if(e.tag===13||e.tag===31){var n=qs(e,67108864);n!==null&&Si(n,e,67108864),qd(e,67108864)}}function K_(e){if(e.tag===13||e.tag===31){var n=Li();n=Xo(n);var a=qs(e,n);a!==null&&Si(a,e,n),qd(e,n)}}var lo=!0;function Vb(e,n,a,o){var c=bt.T;bt.T=null;var f=Pt.p;try{Pt.p=2,Zd(e,n,a,o)}finally{Pt.p=f,bt.T=c}}function kb(e,n,a,o){var c=bt.T;bt.T=null;var f=Pt.p;try{Pt.p=8,Zd(e,n,a,o)}finally{Pt.p=f,bt.T=c}}function Zd(e,n,a,o){if(lo){var c=jd(o);if(c===null)Cd(e,n,o,Sc,a),J_(e,o);else if(Wb(c,e,n,a,o))o.stopPropagation();else if(J_(e,o),n&4&&-1<Xb.indexOf(e)){for(;c!==null;){var f=te(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var S=Pn(f.pendingLanes);if(S!==0){var w=f;for(w.pendingLanes|=2,w.entangledLanes|=2;S;){var F=1<<31-Kt(S);w.entanglements[1]|=F,S&=~F}Ea(f),(Ze&6)===0&&(sc=mt()+500,bl(0))}}break;case 31:case 13:w=qs(f,2),w!==null&&Si(w,f,2),lc(),qd(f,2)}if(f=jd(o),f===null&&Cd(e,n,o,Sc,a),f===c)break;c=f}c!==null&&o.stopPropagation()}else Cd(e,n,o,null,a)}}function jd(e){return e=Of(e),Kd(e)}var Sc=null;function Kd(e){if(Sc=null,e=Yt(e),e!==null){var n=u(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Sc=e,null}function Q_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Et()){case Bt:return 2;case H:return 8;case yt:case xt:return 32;case Ht:return 268435456;default:return 32}default:return 32}}var Qd=!1,Ts=null,As=null,ws=null,Nl=new Map,Ul=new Map,Rs=[],Xb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function J_(e,n){switch(e){case"focusin":case"focusout":Ts=null;break;case"dragenter":case"dragleave":As=null;break;case"mouseover":case"mouseout":ws=null;break;case"pointerover":case"pointerout":Nl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ul.delete(n.pointerId)}}function Ll(e,n,a,o,c,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[c]},n!==null&&(n=te(n),n!==null&&j_(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function Wb(e,n,a,o,c){switch(n){case"focusin":return Ts=Ll(Ts,e,n,a,o,c),!0;case"dragenter":return As=Ll(As,e,n,a,o,c),!0;case"mouseover":return ws=Ll(ws,e,n,a,o,c),!0;case"pointerover":var f=c.pointerId;return Nl.set(f,Ll(Nl.get(f)||null,e,n,a,o,c)),!0;case"gotpointercapture":return f=c.pointerId,Ul.set(f,Ll(Ul.get(f)||null,e,n,a,o,c)),!0}return!1}function $_(e){var n=Yt(e.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,ru(e.priority,function(){K_(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,ru(e.priority,function(){K_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Mc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=jd(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);Lf=o,a.target.dispatchEvent(o),Lf=null}else return n=te(a),n!==null&&j_(n),e.blockedOn=a,!1;n.shift()}return!0}function tx(e,n,a){Mc(e)&&a.delete(n)}function Yb(){Qd=!1,Ts!==null&&Mc(Ts)&&(Ts=null),As!==null&&Mc(As)&&(As=null),ws!==null&&Mc(ws)&&(ws=null),Nl.forEach(tx),Ul.forEach(tx)}function yc(e,n){e.blockedOn===n&&(e.blockedOn=null,Qd||(Qd=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Yb)))}var bc=null;function ex(e){bc!==e&&(bc=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){bc===e&&(bc=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],c=e[n+2];if(typeof o!="function"){if(Kd(o||a)===null)continue;break}var f=te(a);f!==null&&(e.splice(n,3),n-=3,Uh(f,{pending:!0,data:c,method:a.method,action:o},o,c))}}))}function uo(e){function n(F){return yc(F,e)}Ts!==null&&yc(Ts,e),As!==null&&yc(As,e),ws!==null&&yc(ws,e),Nl.forEach(n),Ul.forEach(n);for(var a=0;a<Rs.length;a++){var o=Rs[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Rs.length&&(a=Rs[0],a.blockedOn===null);)$_(a),a.blockedOn===null&&Rs.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var c=a[o],f=a[o+1],S=c[qn]||null;if(typeof f=="function")S||ex(a);else if(S){var w=null;if(f&&f.hasAttribute("formAction")){if(c=f,S=f[qn]||null)w=S.formAction;else if(Kd(c)!==null)continue}else w=S.action;typeof w=="function"?a[o+1]=w:(a.splice(o,3),o-=3),ex(a)}}}function nx(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(S){return c=S})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Jd(e){this._internalRoot=e}Ec.prototype.render=Jd.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=Li();q_(a,o,e,n,null,null)},Ec.prototype.unmount=Jd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;q_(e.current,2,null,e,null,null),lc(),n[C]=null}};function Ec(e){this._internalRoot=e}Ec.prototype.unstable_scheduleHydration=function(e){if(e){var n=Wo();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Rs.length&&n!==0&&n<Rs[a].priority;a++);Rs.splice(a,0,e),a===0&&$_(e)}};var ix=t.version;if(ix!=="19.3.1")throw Error(s(527,ix,"19.3.1"));Pt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var qb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Tc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Tc.isDisabled&&Tc.supportsFiber)try{ee=Tc.inject(qb),ue=Tc}catch{}}return Pl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,o="",c=Yg,f=qg,S=Zg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=W_(e,1,!1,null,null,a,o,null,c,f,S,nx),e[C]=n.current,Rd(e),new Jd(n)},Pl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var o=!1,c="",f=Yg,S=qg,w=Zg,F=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(w=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=W_(e,1,!0,n,a??null,o,c,F,f,S,w,nx),n.context=Y_(null),a=n.current,o=Li(),o=Xo(o),c=hs(o),c.callback=null,ds(a,c,o),a=o,n.current.lanes=a,pi(n,a),Ea(n),e[C]=n.current,Rd(e),new Ec(n)},Pl.version="19.3.1",Pl}var dx;function iE(){if(dx)return ep.exports;dx=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),ep.exports=nE(),ep.exports}var aE=iE();const Am="187",Uo={ROTATE:0,DOLLY:1,PAN:2},Do={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sE=0,px=1,rE=2,nf=1,oE=2,Yl=3,Sr=0,bi=1,yi=2,gr=0,vr=1,ti=2,mx=3,gx=4,lE=5,Ro=100,uE=101,cE=102,fE=103,hE=104,dE=200,pE=201,mE=202,gE=203,ES=204,TS=205,vE=206,_E=207,xE=208,SE=209,ME=210,yE=211,bE=212,EE=213,TE=214,Op=0,Pp=1,Ip=2,jl=3,zp=4,Fp=5,Bp=6,Hp=7,AS=0,AE=1,wE=2,ts=0,wm=1,Rm=2,Cm=3,Ef=4,Dm=5,Nm=6,Um=7,wS=300,Oo=301,Kl=302,sp=303,rp=304,Gp=1e3,$a=1001,Vp=1002,ei=1003,RE=1004,Ac=1005,On=1006,op=1007,Ca=1008,Ji=1009,RS=1010,CS=1011,Ql=1012,Lm=1013,Ua=1014,Da=1015,Ei=1016,Om=1017,Pm=1018,Po=1020,DS=35902,NS=35899,US=1021,LS=1022,Na=1023,Bs=1026,zs=1027,OS=1028,Im=1029,Mr=1030,zm=1031,Fm=1033,af=33776,sf=33777,rf=33778,of=33779,kp=35840,Xp=35841,Wp=35842,Yp=35843,qp=36196,Zp=37492,jp=37496,Kp=37488,Qp=37489,df=37490,Jp=37491,$p=37808,tm=37809,em=37810,nm=37811,im=37812,am=37813,sm=37814,rm=37815,om=37816,lm=37817,um=37818,cm=37819,fm=37820,hm=37821,dm=36492,pm=36494,mm=36495,gm=36283,vm=36284,pf=36285,_m=36286,CE=3200,vx=0,DE=1,Is="",Ln="srgb",mf="srgb-linear",gf="linear",tn="srgb",lp=7680,NE=519,UE=512,LE=513,OE=514,PS=515,PE=516,IE=517,IS=518,zS=519,FS=35044,_x="300 es",ha=2e3,vf=2001;function zE(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function _f(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function FE(){const r=_f("canvas");return r.style.display="block",r}const xx={};function xf(...r){const t="THREE."+r.shift();console.log(t,...r)}function BS(r){const t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=r[1];i&&i.isStackTrace?r[0]+=" "+i.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function ge(...r){r=BS(r);const t="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...r)}}function Ye(...r){r=BS(r);const t="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...r)}}function lf(...r){const t=r.join(" ");t in xx||(xx[t]=!0,ge(...r))}function BE(r,t,i){return new Promise(function(s,l){function u(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const HE={[Op]:Op,[Ip]:Bp,[zp]:zp,[jl]:Fp,[Pp]:Pp,[Bp]:Ip,[Hp]:Hp,[Fp]:jl};class ks{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,t);t.target=null}}}const ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=Math.PI/180,xm=180/Math.PI;function yr(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(ii[r&255]+ii[r>>8&255]+ii[r>>16&255]+ii[r>>24&255]+"-"+ii[t&255]+ii[t>>8&255]+"-"+ii[t>>16&15|64]+ii[t>>24&255]+"-"+ii[i&63|128]+ii[i>>8&255]+"-"+ii[i>>16&255]+ii[i>>24&255]+ii[s&255]+ii[s>>8&255]+ii[s>>16&255]+ii[s>>24&255]).toLowerCase()}function Pe(r,t,i){return Math.max(t,Math.min(i,r))}function GE(r,t){return(r%t+t)%t}function up(r,t,i){return(1-i)*r+i*t}function VE(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Tf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function HS(r,t){if(t.constructor===Float32Array)return r;const i=Tf(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/i,-1)}function GS(r,t){if(t.constructor===Float32Array)return r;const i=Tf(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*i)}const kE={DEG2RAD:uf},Jm=class Jm{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Pe(this.x,t.x,i.x),this.y=Pe(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Pe(this.x,t,i),this.y=Pe(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Pe(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Pe(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-t.x,h=this.y-t.y;return this.x=u*s-h*l+t.x,this.y=u*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jm.prototype.isVector2=!0;let se=Jm;class Hs{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,u,h,d){let p=s[l+0],m=s[l+1],v=s[l+2],g=s[l+3],_=u[h+0],x=u[h+1],E=u[h+2],T=u[h+3];if(g!==T||p!==_||m!==x||v!==E){let y=p*_+m*x+v*E+g*T;y<0&&(_=-_,x=-x,E=-E,T=-T,y=-y);let M=1-d;if(y<.9995){const R=Math.acos(y),O=Math.sin(R);M=Math.sin(M*R)/O,d=Math.sin(d*R)/O,p=p*M+_*d,m=m*M+x*d,v=v*M+E*d,g=g*M+T*d}else{p=p*M+_*d,m=m*M+x*d,v=v*M+E*d,g=g*M+T*d;const R=1/Math.sqrt(p*p+m*m+v*v+g*g);p*=R,m*=R,v*=R,g*=R}}t[i]=p,t[i+1]=m,t[i+2]=v,t[i+3]=g}static multiplyQuaternionsFlat(t,i,s,l,u,h){const d=s[l],p=s[l+1],m=s[l+2],v=s[l+3],g=u[h],_=u[h+1],x=u[h+2],E=u[h+3];return t[i]=d*E+v*g+p*x-m*_,t[i+1]=p*E+v*_+m*g-d*x,t[i+2]=m*E+v*x+d*_-p*g,t[i+3]=v*E-d*g-p*_-m*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,u=t._z,h=t._order,d=Math.cos,p=Math.sin,m=d(s/2),v=d(l/2),g=d(u/2),_=p(s/2),x=p(l/2),E=p(u/2);switch(h){case"XYZ":this._x=_*v*g+m*x*E,this._y=m*x*g-_*v*E,this._z=m*v*E+_*x*g,this._w=m*v*g-_*x*E;break;case"YXZ":this._x=_*v*g+m*x*E,this._y=m*x*g-_*v*E,this._z=m*v*E-_*x*g,this._w=m*v*g+_*x*E;break;case"ZXY":this._x=_*v*g-m*x*E,this._y=m*x*g+_*v*E,this._z=m*v*E+_*x*g,this._w=m*v*g-_*x*E;break;case"ZYX":this._x=_*v*g-m*x*E,this._y=m*x*g+_*v*E,this._z=m*v*E-_*x*g,this._w=m*v*g+_*x*E;break;case"YZX":this._x=_*v*g+m*x*E,this._y=m*x*g+_*v*E,this._z=m*v*E-_*x*g,this._w=m*v*g-_*x*E;break;case"XZY":this._x=_*v*g-m*x*E,this._y=m*x*g-_*v*E,this._z=m*v*E+_*x*g,this._w=m*v*g+_*x*E;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],p=i[9],m=i[2],v=i[6],g=i[10],_=s+d+g;if(_>0){const x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(v-p)*x,this._y=(u-m)*x,this._z=(h-l)*x}else if(s>d&&s>g){const x=2*Math.sqrt(1+s-d-g);this._w=(v-p)/x,this._x=.25*x,this._y=(l+h)/x,this._z=(u+m)/x}else if(d>g){const x=2*Math.sqrt(1+d-s-g);this._w=(u-m)/x,this._x=(l+h)/x,this._y=.25*x,this._z=(p+v)/x}else{const x=2*Math.sqrt(1+g-s-d);this._w=(h-l)/x,this._x=(u+m)/x,this._y=(p+v)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,u=t._z,h=t._w,d=i._x,p=i._y,m=i._z,v=i._w;return this._x=s*v+h*d+l*m-u*p,this._y=l*v+h*p+u*d-s*m,this._z=u*v+h*m+s*p-l*d,this._w=h*v-s*d-l*p-u*m,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,u=t._z,h=t._w,d=this.dot(t);d<0&&(s=-s,l=-l,u=-u,h=-h,d=-d);let p=1-i;if(d<.9995){const m=Math.acos(d),v=Math.sin(m);p=Math.sin(p*m)/v,i=Math.sin(i*m)/v,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+h*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+h*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),u*Math.sin(i),u*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const $m=class $m{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Sx.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Sx.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=t.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,u=t.x,h=t.y,d=t.z,p=t.w,m=2*(h*l-d*s),v=2*(d*i-u*l),g=2*(u*s-h*i);return this.x=i+p*m+h*g-d*v,this.y=s+p*v+d*m-u*g,this.z=l+p*g+u*v-h*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Pe(this.x,t.x,i.x),this.y=Pe(this.y,t.y,i.y),this.z=Pe(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Pe(this.x,t,i),this.y=Pe(this.y,t,i),this.z=Pe(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Pe(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,u=t.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-u*d,this.y=u*h-s*p,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return cp.copy(this).projectOnVector(t),this.sub(cp)}reflect(t){return this.sub(cp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Pe(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$m.prototype.isVector3=!0;let Q=$m;const cp=new Q,Sx=new Hs,t0=class t0{constructor(t,i,s,l,u,h,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,h,d,p,m)}set(t,i,s,l,u,h,d,p,m){const v=this.elements;return v[0]=t,v[1]=l,v[2]=d,v[3]=i,v[4]=u,v[5]=p,v[6]=s,v[7]=h,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],v=s[4],g=s[7],_=s[2],x=s[5],E=s[8],T=l[0],y=l[3],M=l[6],R=l[1],O=l[4],D=l[7],z=l[2],L=l[5],b=l[8];return u[0]=h*T+d*R+p*z,u[3]=h*y+d*O+p*L,u[6]=h*M+d*D+p*b,u[1]=m*T+v*R+g*z,u[4]=m*y+v*O+g*L,u[7]=m*M+v*D+g*b,u[2]=_*T+x*R+E*z,u[5]=_*y+x*O+E*L,u[8]=_*M+x*D+E*b,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],p=t[6],m=t[7],v=t[8];return i*h*v-i*d*m-s*u*v+s*d*p+l*u*m-l*h*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],p=t[6],m=t[7],v=t[8],g=v*h-d*m,_=d*p-v*u,x=m*u-h*p,E=i*g+s*_+l*x;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=g*T,t[1]=(l*m-v*s)*T,t[2]=(d*s-l*h)*T,t[3]=_*T,t[4]=(v*i-l*p)*T,t[5]=(l*u-d*i)*T,t[6]=x*T,t[7]=(s*p-m*i)*T,t[8]=(h*i-s*u)*T,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,u,h,d){const p=Math.cos(u),m=Math.sin(u);return this.set(s*p,s*m,-s*(p*h+m*d)+h+t,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(t,i){return lf("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fp.makeScale(t,i)),this}rotate(t){return lf("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fp.makeRotation(-t)),this}translate(t,i){return lf("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fp.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};t0.prototype.isMatrix3=!0;let _e=t0;const fp=new _e,Mx=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yx=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function XE(){const r={enabled:!0,workingColorSpace:mf,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===tn&&(l.r=es(l.r),l.g=es(l.g),l.b=es(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===tn&&(l.r=Lo(l.r),l.g=Lo(l.g),l.b=Lo(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Is?gf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[h].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[mf]:{primaries:t,whitePoint:s,transfer:gf,toXYZ:Mx,fromXYZ:yx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:s,transfer:tn,toXYZ:Mx,fromXYZ:yx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),r}const Be=XE();function es(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Lo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let co;class WE{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{co===void 0&&(co=_f("canvas")),co.width=t.width,co.height=t.height;const l=co.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=co}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=_f("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=es(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(es(i[s]/255)*255):i[s]=es(i[s]);return{data:i,width:t.width,height:t.height}}else return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let YE=0;class Bm{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:YE++}),this.uuid=yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(hp(l[h].image)):u.push(hp(l[h]))}else u=hp(l);s.url=u}return i||(t.images[this.uuid]=s),s}}function hp(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?WE.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}let qE=0;const dp=new Q;class Yn extends ks{constructor(t=Yn.DEFAULT_IMAGE,i=Yn.DEFAULT_MAPPING,s=$a,l=$a,u=On,h=Ca,d=Na,p=Ji,m=Yn.DEFAULT_ANISOTROPY,v=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qE++}),this.uuid=yr(),this.name="",this.source=new Bm(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dp).x}get height(){return this.source.getSize(dp).y}get depth(){return this.source.getSize(dp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){ge(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ge(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wS)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gp:t.x=t.x-Math.floor(t.x);break;case $a:t.x=t.x<0?0:1;break;case Vp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gp:t.y=t.y-Math.floor(t.y);break;case $a:t.y=t.y<0?0:1;break;case Vp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=wS;Yn.DEFAULT_ANISOTROPY=1;const e0=class e0{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,u;const p=t.elements,m=p[0],v=p[4],g=p[8],_=p[1],x=p[5],E=p[9],T=p[2],y=p[6],M=p[10];if(Math.abs(v-_)<.01&&Math.abs(g-T)<.01&&Math.abs(E-y)<.01){if(Math.abs(v+_)<.1&&Math.abs(g+T)<.1&&Math.abs(E+y)<.1&&Math.abs(m+x+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(m+1)/2,D=(x+1)/2,z=(M+1)/2,L=(v+_)/4,b=(g+T)/4,U=(E+y)/4;return O>D&&O>z?O<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(O),l=L/s,u=b/s):D>z?D<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(D),s=L/l,u=U/l):z<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(z),s=b/u,l=U/u),this.set(s,l,u,i),this}let R=Math.sqrt((y-E)*(y-E)+(g-T)*(g-T)+(_-v)*(_-v));return Math.abs(R)<.001&&(R=1),this.x=(y-E)/R,this.y=(g-T)/R,this.z=(_-v)/R,this.w=Math.acos((m+x+M-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Pe(this.x,t.x,i.x),this.y=Pe(this.y,t.y,i.y),this.z=Pe(this.z,t.z,i.z),this.w=Pe(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Pe(this.x,t,i),this.y=Pe(this.y,t,i),this.z=Pe(this.z,t,i),this.w=Pe(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Pe(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};e0.prototype.isVector4=!0;let Tn=e0;class ZE extends ks{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new Tn(0,0,t,i),this.scissorTest=!1,this.viewport=new Tn(0,0,t,i),this.textures=[];const l=s.count;for(let u=0;u<l;u++)this.textures[u]=new Yn({width:t,height:i,depth:s.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new Bm(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends ZE{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class VS extends Yn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=ei,this.minFilter=ei,this.wrapR=$a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class jE extends Yn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=ei,this.minFilter=ei,this.wrapR=$a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const bf=class bf{constructor(t,i,s,l,u,h,d,p,m,v,g,_,x,E,T,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,h,d,p,m,v,g,_,x,E,T,y)}set(t,i,s,l,u,h,d,p,m,v,g,_,x,E,T,y){const M=this.elements;return M[0]=t,M[4]=i,M[8]=s,M[12]=l,M[1]=u,M[5]=h,M[9]=d,M[13]=p,M[2]=m,M[6]=v,M[10]=g,M[14]=_,M[3]=x,M[7]=E,M[11]=T,M[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bf().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/fo.setFromMatrixColumn(t,0).length(),u=1/fo.setFromMatrixColumn(t,1).length(),h=1/fo.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,u=t.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),v=Math.cos(u),g=Math.sin(u);if(t.order==="XYZ"){const _=h*v,x=h*g,E=d*v,T=d*g;i[0]=p*v,i[4]=-p*g,i[8]=m,i[1]=x+E*m,i[5]=_-T*m,i[9]=-d*p,i[2]=T-_*m,i[6]=E+x*m,i[10]=h*p}else if(t.order==="YXZ"){const _=p*v,x=p*g,E=m*v,T=m*g;i[0]=_+T*d,i[4]=E*d-x,i[8]=h*m,i[1]=h*g,i[5]=h*v,i[9]=-d,i[2]=x*d-E,i[6]=T+_*d,i[10]=h*p}else if(t.order==="ZXY"){const _=p*v,x=p*g,E=m*v,T=m*g;i[0]=_-T*d,i[4]=-h*g,i[8]=E+x*d,i[1]=x+E*d,i[5]=h*v,i[9]=T-_*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(t.order==="ZYX"){const _=h*v,x=h*g,E=d*v,T=d*g;i[0]=p*v,i[4]=E*m-x,i[8]=_*m+T,i[1]=p*g,i[5]=T*m+_,i[9]=x*m-E,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(t.order==="YZX"){const _=h*p,x=h*m,E=d*p,T=d*m;i[0]=p*v,i[4]=T-_*g,i[8]=E*g+x,i[1]=g,i[5]=h*v,i[9]=-d*v,i[2]=-m*v,i[6]=x*g+E,i[10]=_-T*g}else if(t.order==="XZY"){const _=h*p,x=h*m,E=d*p,T=d*m;i[0]=p*v,i[4]=-g,i[8]=m*v,i[1]=_*g+T,i[5]=h*v,i[9]=x*g-E,i[2]=E*g-x,i[6]=d*v,i[10]=T*g+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(KE,t,QE)}lookAt(t,i,s){const l=this.elements;return Pi.subVectors(t,i),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),Ds.crossVectors(s,Pi),Ds.lengthSq()===0&&(Math.abs(s.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),Ds.crossVectors(s,Pi)),Ds.normalize(),wc.crossVectors(Pi,Ds),l[0]=Ds.x,l[4]=wc.x,l[8]=Pi.x,l[1]=Ds.y,l[5]=wc.y,l[9]=Pi.y,l[2]=Ds.z,l[6]=wc.z,l[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],v=s[1],g=s[5],_=s[9],x=s[13],E=s[2],T=s[6],y=s[10],M=s[14],R=s[3],O=s[7],D=s[11],z=s[15],L=l[0],b=l[4],U=l[8],X=l[12],B=l[1],V=l[5],Z=l[9],ht=l[13],P=l[2],et=l[6],k=l[10],G=l[14],st=l[3],K=l[7],J=l[11],rt=l[15];return u[0]=h*L+d*B+p*P+m*st,u[4]=h*b+d*V+p*et+m*K,u[8]=h*U+d*Z+p*k+m*J,u[12]=h*X+d*ht+p*G+m*rt,u[1]=v*L+g*B+_*P+x*st,u[5]=v*b+g*V+_*et+x*K,u[9]=v*U+g*Z+_*k+x*J,u[13]=v*X+g*ht+_*G+x*rt,u[2]=E*L+T*B+y*P+M*st,u[6]=E*b+T*V+y*et+M*K,u[10]=E*U+T*Z+y*k+M*J,u[14]=E*X+T*ht+y*G+M*rt,u[3]=R*L+O*B+D*P+z*st,u[7]=R*b+O*V+D*et+z*K,u[11]=R*U+O*Z+D*k+z*J,u[15]=R*X+O*ht+D*G+z*rt,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[12],h=t[1],d=t[5],p=t[9],m=t[13],v=t[2],g=t[6],_=t[10],x=t[14],E=t[3],T=t[7],y=t[11],M=t[15],R=p*x-m*_,O=d*x-m*g,D=d*_-p*g,z=h*x-m*v,L=h*_-p*v,b=h*g-d*v;return i*(T*R-y*O+M*D)-s*(E*R-y*z+M*L)+l*(E*O-T*z+M*b)-u*(E*D-T*L+y*b)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[1],h=t[5],d=t[9],p=t[2],m=t[6],v=t[10];return i*(h*v-d*m)-s*(u*v-d*p)+l*(u*m-h*p)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],p=t[6],m=t[7],v=t[8],g=t[9],_=t[10],x=t[11],E=t[12],T=t[13],y=t[14],M=t[15],R=i*d-s*h,O=i*p-l*h,D=i*m-u*h,z=s*p-l*d,L=s*m-u*d,b=l*m-u*p,U=v*T-g*E,X=v*y-_*E,B=v*M-x*E,V=g*y-_*T,Z=g*M-x*T,ht=_*M-x*y,P=R*ht-O*Z+D*V+z*B-L*X+b*U;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const et=1/P;return t[0]=(d*ht-p*Z+m*V)*et,t[1]=(l*Z-s*ht-u*V)*et,t[2]=(T*b-y*L+M*z)*et,t[3]=(_*L-g*b-x*z)*et,t[4]=(p*B-h*ht-m*X)*et,t[5]=(i*ht-l*B+u*X)*et,t[6]=(y*D-E*b-M*O)*et,t[7]=(v*b-_*D+x*O)*et,t[8]=(h*Z-d*B+m*U)*et,t[9]=(s*B-i*Z-u*U)*et,t[10]=(E*L-T*D+M*R)*et,t[11]=(g*D-v*L-x*R)*et,t[12]=(d*X-h*V-p*U)*et,t[13]=(i*V-s*X+l*U)*et,t[14]=(T*O-E*z-y*R)*et,t[15]=(v*z-g*O+_*R)*et,this}scale(t){const i=this.elements,s=t.x,l=t.y,u=t.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=t.x,d=t.y,p=t.z,m=u*h,v=u*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,v*d+s,v*p-l*h,0,m*p-l*d,v*p+l*h,u*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,u,h){return this.set(1,s,u,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,p=i._w,m=u+u,v=h+h,g=d+d,_=u*m,x=u*v,E=u*g,T=h*v,y=h*g,M=d*g,R=p*m,O=p*v,D=p*g,z=s.x,L=s.y,b=s.z;return l[0]=(1-(T+M))*z,l[1]=(x+D)*z,l[2]=(E-O)*z,l[3]=0,l[4]=(x-D)*L,l[5]=(1-(_+M))*L,l[6]=(y+R)*L,l[7]=0,l[8]=(E+O)*b,l[9]=(y-R)*b,l[10]=(1-(_+T))*b,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),i.identity(),this;let h=fo.set(l[0],l[1],l[2]).length();const d=fo.set(l[4],l[5],l[6]).length(),p=fo.set(l[8],l[9],l[10]).length();u<0&&(h=-h),oa.copy(this);const m=1/h,v=1/d,g=1/p;return oa.elements[0]*=m,oa.elements[1]*=m,oa.elements[2]*=m,oa.elements[4]*=v,oa.elements[5]*=v,oa.elements[6]*=v,oa.elements[8]*=g,oa.elements[9]*=g,oa.elements[10]*=g,i.setFromRotationMatrix(oa),s.x=h,s.y=d,s.z=p,this}makePerspective(t,i,s,l,u,h,d=ha,p=!1){const m=this.elements,v=2*u/(i-t),g=2*u/(s-l),_=(i+t)/(i-t),x=(s+l)/(s-l);let E,T;if(p)E=u/(h-u),T=h*u/(h-u);else if(d===ha)E=-(h+u)/(h-u),T=-2*h*u/(h-u);else if(d===vf)E=-h/(h-u),T=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=v,m[4]=0,m[8]=_,m[12]=0,m[1]=0,m[5]=g,m[9]=x,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=T,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,u,h,d=ha,p=!1){const m=this.elements,v=2/(i-t),g=2/(s-l),_=-(i+t)/(i-t),x=-(s+l)/(s-l);let E,T;if(p)E=1/(h-u),T=h/(h-u);else if(d===ha)E=-2/(h-u),T=-(h+u)/(h-u);else if(d===vf)E=-1/(h-u),T=-u/(h-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=v,m[4]=0,m[8]=0,m[12]=_,m[1]=0,m[5]=g,m[9]=0,m[13]=x,m[2]=0,m[6]=0,m[10]=E,m[14]=T,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};bf.prototype.isMatrix4=!0;let Sn=bf;const fo=new Q,oa=new Sn,KE=new Q(0,0,0),QE=new Q(1,1,1),Ds=new Q,wc=new Q,Pi=new Q,bx=new Sn,Ex=new Hs;class Gs{constructor(t=0,i=0,s=0,l=Gs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,u=l[0],h=l[4],d=l[8],p=l[1],m=l[5],v=l[9],g=l[2],_=l[6],x=l[10];switch(i){case"XYZ":this._y=Math.asin(Pe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,x),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(_,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,x),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,u),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Pe(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Pe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-g,u)):(this._x=0,this._y=Math.atan2(d,x));break;case"XZY":this._z=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(_,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-v,x),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return bx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bx,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Ex.setFromEuler(this),this.setFromQuaternion(Ex,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gs.DEFAULT_ORDER="XYZ";class kS{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let JE=0;const Tx=new Q,ho=new Hs,Za=new Sn,Rc=new Q,Il=new Q,$E=new Q,t1=new Hs,Ax=new Q(1,0,0),wx=new Q(0,1,0),Rx=new Q(0,0,1),Cx={type:"added"},e1={type:"removed"},po={type:"childadded",child:null},pp={type:"childremoved",child:null};class hi extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:JE++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hi.DEFAULT_UP.clone();const t=new Q,i=new Gs,s=new Hs,l=new Q(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Sn},normalMatrix:{value:new _e}}),this.matrix=new Sn,this.matrixWorld=new Sn,this.matrixAutoUpdate=hi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ho.setFromAxisAngle(t,i),this.quaternion.multiply(ho),this}rotateOnWorldAxis(t,i){return ho.setFromAxisAngle(t,i),this.quaternion.premultiply(ho),this}rotateX(t){return this.rotateOnAxis(Ax,t)}rotateY(t){return this.rotateOnAxis(wx,t)}rotateZ(t){return this.rotateOnAxis(Rx,t)}translateOnAxis(t,i){return Tx.copy(t).applyQuaternion(this.quaternion),this.position.add(Tx.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Ax,t)}translateY(t){return this.translateOnAxis(wx,t)}translateZ(t){return this.translateOnAxis(Rx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Za.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?Rc.copy(t):Rc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Il.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Za.lookAt(Il,Rc,this.up):Za.lookAt(Rc,Il,this.up),this.quaternion.setFromRotationMatrix(Za),l&&(Za.extractRotation(l.matrixWorld),ho.setFromRotationMatrix(Za),this.quaternion.premultiply(ho.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cx),po.child=t,this.dispatchEvent(po),po.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(e1),pp.child=t,this.dispatchEvent(pp),pp.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Za.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Za.multiply(t.parent.matrixWorld)),t.applyMatrix4(Za),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cx),po.child=t,this.dispatchEvent(po),po.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Il,t,$E),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Il,t1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*s-u[8]*l,u[13]+=s-u[1]*i-u[5]*s-u[9]*l,u[14]+=l-u[2]*i-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const u=this.children;for(let h=0,d=u.length;h<d;h++)u[h].updateWorldMatrix(!1,!0,s)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const g=p[m];u(t.shapes,g)}else u(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(t.materials,this.material[p]));l.material=d}else l.material=u(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(u(t.animations,p))}}if(i){const d=h(t.geometries),p=h(t.materials),m=h(t.textures),v=h(t.images),g=h(t.shapes),_=h(t.skeletons),x=h(t.animations),E=h(t.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),g.length>0&&(s.shapes=g),_.length>0&&(s.skeletons=_),x.length>0&&(s.animations=x),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const m in d){const v=d[m];delete v.metadata,p.push(v)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}hi.DEFAULT_UP=new Q(0,1,0);hi.DEFAULT_MATRIX_AUTO_UPDATE=!0;hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class da extends hi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const n1={type:"move"};class mp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new da,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new da,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new da,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,u=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){h=!0;for(const T of t.hand.values()){const y=i.getJointPose(T,s),M=this._getHandJoint(m,T);y!==null&&(M.matrix.fromArray(y.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=y.radius),M.visible=y!==null}const v=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],_=v.position.distanceTo(g.position),x=.02,E=.005;m.inputState.pinching&&_>x+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&_<=x-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(u=i.getPose(t.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(n1)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new da;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const XS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Cc={h:0,s:0,l:0};function gp(r,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(t-r)*6*i:i<1/2?t:i<2/3?r+(t-r)*6*(2/3-i):r}class Se{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Be.workingColorSpace){return this.r=t,this.g=i,this.b=s,Be.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Be.workingColorSpace){if(t=GE(t,1),i=Pe(i,0,1),s=Pe(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=gp(h,u,t+1/3),this.g=gp(h,u,t),this.b=gp(h,u,t-1/3)}return Be.colorSpaceToWorking(this,l),this}setStyle(t,i=Ln){function s(u){u!==void 0&&parseFloat(u)<1&&ge("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,i);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:ge("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Ln){const s=XS[t.toLowerCase()];return s!==void 0?this.setHex(s,i):ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=Lo(t.r),this.g=Lo(t.g),this.b=Lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return Be.workingToColorSpace(ai.copy(this),t),Math.round(Pe(ai.r*255,0,255))*65536+Math.round(Pe(ai.g*255,0,255))*256+Math.round(Pe(ai.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Be.workingColorSpace){Be.workingToColorSpace(ai.copy(this),i);const s=ai.r,l=ai.g,u=ai.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let p,m;const v=(d+h)/2;if(d===h)p=0,m=0;else{const g=h-d;switch(m=v<=.5?g/(h+d):g/(2-h-d),h){case s:p=(l-u)/g+(l<u?6:0);break;case l:p=(u-s)/g+2;break;case u:p=(s-l)/g+4;break}p/=6}return t.h=p,t.s=m,t.l=v,t}getRGB(t,i=Be.workingColorSpace){return Be.workingToColorSpace(ai.copy(this),i),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=Ln){Be.workingToColorSpace(ai.copy(this),t);const i=ai.r,s=ai.g,l=ai.b;return t!==Ln?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Ns),this.setHSL(Ns.h+t,Ns.s+i,Ns.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Ns),t.getHSL(Cc);const s=up(Ns.h,Cc.h,i),l=up(Ns.s,Cc.s,i),u=up(Ns.l,Cc.l,i);return this.setHSL(s,l,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,u=t.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ai=new Se;Se.NAMES=XS;class i1 extends hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gs,this.environmentIntensity=1,this.environmentRotation=new Gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const la=new Q,ja=new Q,vp=new Q,Ka=new Q,mo=new Q,go=new Q,Dx=new Q,_p=new Q,xp=new Q,Sp=new Q,Mp=new Tn,yp=new Tn,bp=new Tn;class $i{constructor(t=new Q,i=new Q,s=new Q){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),la.subVectors(t,i),l.cross(la);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(t,i,s,l,u){la.subVectors(l,i),ja.subVectors(s,i),vp.subVectors(t,i);const h=la.dot(la),d=la.dot(ja),p=la.dot(vp),m=ja.dot(ja),v=ja.dot(vp),g=h*m-d*d;if(g===0)return u.set(0,0,0),null;const _=1/g,x=(m*p-d*v)*_,E=(h*v-d*p)*_;return u.set(1-x-E,E,x)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Ka)===null?!1:Ka.x>=0&&Ka.y>=0&&Ka.x+Ka.y<=1}static getInterpolation(t,i,s,l,u,h,d,p){return this.getBarycoord(t,i,s,l,Ka)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Ka.x),p.addScaledVector(h,Ka.y),p.addScaledVector(d,Ka.z),p)}static getInterpolatedAttribute(t,i,s,l,u,h){return Mp.setScalar(0),yp.setScalar(0),bp.setScalar(0),Mp.fromBufferAttribute(t,i),yp.fromBufferAttribute(t,s),bp.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(Mp,u.x),h.addScaledVector(yp,u.y),h.addScaledVector(bp,u.z),h}static isFrontFacing(t,i,s,l){return la.subVectors(s,i),ja.subVectors(t,i),la.cross(ja).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return la.subVectors(this.c,this.b),ja.subVectors(this.a,this.b),la.cross(ja).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return $i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return $i.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,u){return $i.getInterpolation(t,this.a,this.b,this.c,i,s,l,u)}containsPoint(t){return $i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return $i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,u=this.c;let h,d;mo.subVectors(l,s),go.subVectors(u,s),_p.subVectors(t,s);const p=mo.dot(_p),m=go.dot(_p);if(p<=0&&m<=0)return i.copy(s);xp.subVectors(t,l);const v=mo.dot(xp),g=go.dot(xp);if(v>=0&&g<=v)return i.copy(l);const _=p*g-v*m;if(_<=0&&p>=0&&v<=0&&p-v>0)return h=p/(p-v),i.copy(s).addScaledVector(mo,h);Sp.subVectors(t,u);const x=mo.dot(Sp),E=go.dot(Sp);if(E>=0&&x<=E)return i.copy(u);const T=x*m-p*E;if(T<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(s).addScaledVector(go,d);const y=v*E-x*g;if(y<=0&&g-v>=0&&x-E>=0)return Dx.subVectors(u,l),d=(g-v)/(g-v+(x-E)),i.copy(l).addScaledVector(Dx,d);const M=1/(y+T+_);return h=T*M,d=_*M,i.copy(s).addScaledVector(mo,h).addScaledVector(go,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class eu{constructor(t=new Q(1/0,1/0,1/0),i=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(ua.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(ua.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=ua.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let h=0,d=u.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,ua):ua.fromBufferAttribute(u,h),ua.applyMatrix4(t.matrixWorld),this.expandByPoint(ua);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dc.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Dc.copy(s.boundingBox)),Dc.applyMatrix4(t.matrixWorld),this.union(Dc)}const l=t.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ua),ua.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zl),Nc.subVectors(this.max,zl),vo.subVectors(t.a,zl),_o.subVectors(t.b,zl),xo.subVectors(t.c,zl),Us.subVectors(_o,vo),Ls.subVectors(xo,_o),fr.subVectors(vo,xo);let i=[0,-Us.z,Us.y,0,-Ls.z,Ls.y,0,-fr.z,fr.y,Us.z,0,-Us.x,Ls.z,0,-Ls.x,fr.z,0,-fr.x,-Us.y,Us.x,0,-Ls.y,Ls.x,0,-fr.y,fr.x,0];return!Ep(i,vo,_o,xo,Nc)||(i=[1,0,0,0,1,0,0,0,1],!Ep(i,vo,_o,xo,Nc))?!1:(Uc.crossVectors(Us,Ls),i=[Uc.x,Uc.y,Uc.z],Ep(i,vo,_o,xo,Nc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ua).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ua).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Qa=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],ua=new Q,Dc=new eu,vo=new Q,_o=new Q,xo=new Q,Us=new Q,Ls=new Q,fr=new Q,zl=new Q,Nc=new Q,Uc=new Q,hr=new Q;function Ep(r,t,i,s,l){for(let u=0,h=r.length-3;u<=h;u+=3){hr.fromArray(r,u);const d=l.x*Math.abs(hr.x)+l.y*Math.abs(hr.y)+l.z*Math.abs(hr.z),p=t.dot(hr),m=i.dot(hr),v=s.dot(hr);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>d)return!1}return!0}const Un=new Q,Lc=new se;let a1=0;class Oe extends ks{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a1++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=FS,this.updateRanges=[],this.gpuType=Da,this.version=0,this._normalizationScale=t!==void 0?Tf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Lc.fromBufferAttribute(this,i),Lc.applyMatrix3(t),this.setXY(i,Lc.x,Lc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Un.fromBufferAttribute(this,i),Un.applyMatrix3(t),this.setXYZ(i,Un.x,Un.y,Un.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)Un.fromBufferAttribute(this,i),Un.applyMatrix4(t),this.setXYZ(i,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Un.fromBufferAttribute(this,i),Un.applyNormalMatrix(t),this.setXYZ(i,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Un.fromBufferAttribute(this,i),Un.transformDirection(t),this.setXYZ(i,Un.x,Un.y,Un.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,u){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):HS(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):GS(t,this.array)}}class WS extends Oe{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class YS extends Oe{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class un extends Oe{constructor(t,i,s){super(new Float32Array(t),i,s)}}const s1=new eu,Fl=new Q,Tp=new Q;class Af{constructor(t=new Q,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):s1.setFromPoints(t).getCenter(s);let l=0;for(let u=0,h=t.length;u<h;u++)l=Math.max(l,s.distanceToSquared(t[u]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fl.subVectors(t,this.center);const i=Fl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Fl,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fl.copy(t.center).add(Tp)),this.expandByPoint(Fl.copy(t.center).sub(Tp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let r1=0;const Qi=new Sn,Ap=new hi,So=new Q,Ii=new eu,Bl=new eu,Wn=new Q;class wn extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zE(t)?YS:WS)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new _e().getNormalMatrix(t);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qi.makeRotationFromQuaternion(t),this.applyMatrix4(Qi),this}rotateX(t){return Qi.makeRotationX(t),this.applyMatrix4(Qi),this}rotateY(t){return Qi.makeRotationY(t),this.applyMatrix4(Qi),this}rotateZ(t){return Qi.makeRotationZ(t),this.applyMatrix4(Qi),this}translate(t,i,s){return Qi.makeTranslation(t,i,s),this.applyMatrix4(Qi),this}scale(t,i,s){return Qi.makeScale(t,i,s),this.applyMatrix4(Qi),this}lookAt(t){return Ap.lookAt(t),Ap.updateMatrix(),this.applyMatrix4(Ap.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(So).negate(),this.translate(So.x,So.y,So.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=t.length;l<u;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new un(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const u=t[l];i.setXYZ(l,u.x,u.y,u.z||0)}t.length>i.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new eu);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];Ii.setFromBufferAttribute(u),this.morphTargetsRelative?(Wn.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(Wn),Wn.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(Wn)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Af);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){const s=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];Bl.setFromBufferAttribute(d),this.morphTargetsRelative?(Wn.addVectors(Ii.min,Bl.min),Ii.expandByPoint(Wn),Wn.addVectors(Ii.max,Bl.max),Ii.expandByPoint(Wn)):(Ii.expandByPoint(Bl.min),Ii.expandByPoint(Bl.max))}Ii.getCenter(s);let l=0;for(let u=0,h=t.count;u<h;u++)Wn.fromBufferAttribute(t,u),l=Math.max(l,s.distanceToSquared(Wn));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],p=this.morphTargetsRelative;for(let m=0,v=d.count;m<v;m++)Wn.fromBufferAttribute(d,m),p&&(So.fromBufferAttribute(t,m),Wn.add(So)),l=Math.max(l,s.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new Oe(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const d=[],p=[],m=new Uint8Array(s.count);for(let X=0;X<s.count;X++)d[X]=new Q,p[X]=new Q;const v=new Q,g=new Q,_=new Q,x=new se,E=new se,T=new se,y=new Q,M=new Q;function R(X,B,V){m[X]=m[B]=m[V]=1,v.fromBufferAttribute(s,X),g.fromBufferAttribute(s,B),_.fromBufferAttribute(s,V),x.fromBufferAttribute(u,X),E.fromBufferAttribute(u,B),T.fromBufferAttribute(u,V),g.sub(v),_.sub(v),E.sub(x),T.sub(x);const Z=1/(E.x*T.y-T.x*E.y);isFinite(Z)&&(y.copy(g).multiplyScalar(T.y).addScaledVector(_,-E.y).multiplyScalar(Z),M.copy(_).multiplyScalar(E.x).addScaledVector(g,-T.x).multiplyScalar(Z),d[X].add(y),d[B].add(y),d[V].add(y),p[X].add(M),p[B].add(M),p[V].add(M))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let X=0,B=O.length;X<B;++X){const V=O[X],Z=V.start,ht=V.count;for(let P=Z,et=Z+ht;P<et;P+=3)R(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const D=new Q,z=new Q,L=new Q,b=new Q;function U(X){L.fromBufferAttribute(l,X),b.copy(L);const B=d[X];D.copy(B),D.sub(L.multiplyScalar(L.dot(B))).normalize(),z.crossVectors(b,B);const Z=z.dot(p[X])<0?-1:1;h.setXYZW(X,D.x,D.y,D.z,Z)}for(let X=0,B=s.count;X<B;++X)m[X]&&U(X);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Oe(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,x=s.count;_<x;_++)s.setXYZ(_,0,0,0);const l=new Q,u=new Q,h=new Q,d=new Q,p=new Q,m=new Q,v=new Q,g=new Q;if(t)for(let _=0,x=t.count;_<x;_+=3){const E=t.getX(_+0),T=t.getX(_+1),y=t.getX(_+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,y),v.subVectors(h,u),g.subVectors(l,u),v.cross(g),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,T),m.fromBufferAttribute(s,y),d.add(v),p.add(v),m.add(v),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(y,m.x,m.y,m.z)}else for(let _=0,x=i.count;_<x;_+=3)l.fromBufferAttribute(i,_+0),u.fromBufferAttribute(i,_+1),h.fromBufferAttribute(i,_+2),v.subVectors(h,u),g.subVectors(l,u),v.cross(g),s.setXYZ(_+0,v.x,v.y,v.z),s.setXYZ(_+1,v.x,v.y,v.z),s.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Wn.fromBufferAttribute(t,i),Wn.normalize(),t.setXYZ(i,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function t(d,p){const m=d.array,v=d.itemSize,g=d.normalized,_=new m.constructor(p.length*v);let x=0,E=0;for(let T=0,y=p.length;T<y;T++){d.isInterleavedBufferAttribute?x=p[T]*d.data.stride+d.offset:x=p[T]*v;for(let M=0;M<v;M++)_[E++]=m[x++]}return new Oe(_,v,g)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new wn,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,s);i.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let v=0,g=m.length;v<g;v++){const _=m[v],x=t(_,s);p.push(x)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let g=0,_=m.length;g<_;g++){const x=m[g];v.push(x.toJSON(t.data))}v.length>0&&(l[p]=v,u=!0)}u&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const u=t.morphAttributes;for(const m in u){const v=[],g=u[m];for(let _=0,x=g.length;_<x;_++)v.push(g[_].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let m=0,v=h.length;m<v;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class o1{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=FS,this.updateRanges=[],this.version=0,this.uuid=yr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let l=0,u=this.stride;l<u;l++)this.array[t+l]=i.array[s+l];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const i=Nx(this.array);t.arrayBuffers[i]===void 0&&(t.arrayBuffers[i]=this.array.slice(0).buffer);const s=new this.array.constructor(t.arrayBuffers[i]),l=new this.constructor(s,this.stride);return l.setUsage(this.usage),l}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const i=Nx(this.array);t.arrayBuffers[i]===void 0&&(t.arrayBuffers[i]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const s={uuid:this.uuid,buffer:i,type:this.array.constructor.name,stride:this.stride};return s.usage=this.usage,s}}function Nx(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=yr()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}const ci=new Q;class Sf{constructor(t,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=l,this._normalizationScale=t!==void 0?Tf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)ci.fromBufferAttribute(this,i),ci.applyMatrix4(t),this.setXYZ(i,ci.x,ci.y,ci.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)ci.fromBufferAttribute(this,i),ci.applyNormalMatrix(t),this.setXYZ(i,ci.x,ci.y,ci.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)ci.fromBufferAttribute(this,i),ci.transformDirection(t),this.setXYZ(i,ci.x,ci.y,ci.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(t,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,l){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this}setXYZW(t,i,s,l,u){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this.data.array[t+3]=u,this}clone(t){if(t===void 0){xf("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return new Oe(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Sf(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){xf("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):HS(t,this.data.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):GS(t,this.data.array)}}const wp=new Q,l1=new Q,u1=new _e;class wa{constructor(t=new Q(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=wp.subVectors(s,i).cross(l1.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(wp),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const h=-(t.start.dot(this.normal)+this.constant)/u;return s===!0&&(h<0||h>1)?null:i.copy(t.start).addScaledVector(l,h)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||u1.getNormalMatrix(t),l=this.coplanarPoint(wp).applyMatrix4(t),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let c1=0;class Ho extends ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=vr,this.side=Sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ES,this.blendDst=TS,this.blendEquation=Ro,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=jl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=NE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lp,this.stencilZFail=lp,this.stencilZPass=lp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){ge(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ge(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const p=u[d];delete p.metadata,h.push(p)}return h}if(i){const u=l(t.textures),h=l(t.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new wa().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new se().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Fs extends Ho{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Mo;const Hl=new Q,yo=new Q,bo=new Q,Eo=new se,Gl=new se,qS=new Sn,Oc=new Q,Vl=new Q,Pc=new Q,Ux=new se,Rp=new se,Lx=new se;class _r extends hi{constructor(t=new Fs){if(super(),this.isSprite=!0,this.type="Sprite",Mo===void 0){Mo=new wn;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new o1(i,5);Mo.setIndex([0,1,2,0,2,3]),Mo.setAttribute("position",new Sf(s,3,0,!1)),Mo.setAttribute("uv",new Sf(s,2,3,!1))}this.geometry=Mo,this.material=t,this.center=new se(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,i){t.camera===null&&Ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yo.setFromMatrixScale(this.matrixWorld),qS.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yo.multiplyScalar(-bo.z);const s=this.material.rotation;let l,u;s!==0&&(u=Math.cos(s),l=Math.sin(s));const h=this.center;Ic(Oc.set(-.5,-.5,0),bo,h,yo,l,u),Ic(Vl.set(.5,-.5,0),bo,h,yo,l,u),Ic(Pc.set(.5,.5,0),bo,h,yo,l,u),Ux.set(0,0),Rp.set(1,0),Lx.set(1,1);let d=t.ray.intersectTriangle(Oc,Vl,Pc,!1,Hl);if(d===null&&(Ic(Vl.set(-.5,.5,0),bo,h,yo,l,u),Rp.set(0,1),d=t.ray.intersectTriangle(Oc,Pc,Vl,!1,Hl),d===null))return;const p=t.ray.origin.distanceTo(Hl);p<t.near||p>t.far||i.push({distance:p,point:Hl.clone(),uv:$i.getInterpolation(Hl,Oc,Vl,Pc,Ux,Rp,Lx,new se),face:null,object:this})}copy(t,i){return super.copy(t,i),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const i=super.toJSON(t);return i.object.center=this.center.toArray(),i}}function Ic(r,t,i,s,l,u){Eo.subVectors(r,i).addScalar(.5).multiply(s),l!==void 0?(Gl.x=u*Eo.x-l*Eo.y,Gl.y=l*Eo.x+u*Eo.y):Gl.copy(Eo),r.copy(t),r.x+=Gl.x,r.y+=Gl.y,r.applyMatrix4(qS)}const Ja=new Q,Cp=new Q,zc=new Q,Fc=new Q;class wf{constructor(t=new Q,i=new Q(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ja)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Ja.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Ja.copy(this.origin).addScaledVector(this.direction,i),Ja.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){Cp.copy(t).add(i).multiplyScalar(.5),zc.copy(i).sub(t).normalize(),Fc.copy(this.origin).sub(Cp);const u=t.distanceTo(i)*.5,h=-this.direction.dot(zc),d=Fc.dot(this.direction),p=-Fc.dot(zc),m=Fc.lengthSq(),v=Math.abs(1-h*h);let g,_,x,E;if(v>0)if(g=h*p-d,_=h*d-p,E=u*v,g>=0)if(_>=-E)if(_<=E){const T=1/v;g*=T,_*=T,x=g*(g+h*_+2*d)+_*(h*g+_+2*p)+m}else _=u,g=Math.max(0,-(h*_+d)),x=-g*g+_*(_+2*p)+m;else _=-u,g=Math.max(0,-(h*_+d)),x=-g*g+_*(_+2*p)+m;else _<=-E?(g=Math.max(0,-(-h*u+d)),_=g>0?-u:Math.min(Math.max(-u,-p),u),x=-g*g+_*(_+2*p)+m):_<=E?(g=0,_=Math.min(Math.max(-u,-p),u),x=_*(_+2*p)+m):(g=Math.max(0,-(h*u+d)),_=g>0?u:Math.min(Math.max(-u,-p),u),x=-g*g+_*(_+2*p)+m);else _=h>0?-u:u,g=Math.max(0,-(h*_+d)),x=-g*g+_*(_+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Cp).addScaledVector(zc,_),x}intersectSphere(t,i){if(t.radius<0)return null;Ja.subVectors(t.center,this.origin);const s=Ja.dot(this.direction),l=Ja.dot(Ja)-s*s,u=t.radius*t.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,u,h,d,p;const m=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,_=this.origin;return m>=0?(s=(t.min.x-_.x)*m,l=(t.max.x-_.x)*m):(s=(t.max.x-_.x)*m,l=(t.min.x-_.x)*m),v>=0?(u=(t.min.y-_.y)*v,h=(t.max.y-_.y)*v):(u=(t.max.y-_.y)*v,h=(t.min.y-_.y)*v),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),g>=0?(d=(t.min.z-_.z)*g,p=(t.max.z-_.z)*g):(d=(t.max.z-_.z)*g,p=(t.min.z-_.z)*g),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Ja)!==null}intersectTriangle(t,i,s,l,u){const h=this.origin,d=this.direction,p=d.x,m=d.y,v=d.z,g=t.x-h.x,_=t.y-h.y,x=t.z-h.z,E=i.x-h.x,T=i.y-h.y,y=i.z-h.z,M=s.x-h.x,R=s.y-h.y,O=s.z-h.z,D=Math.abs(p),z=Math.abs(m),L=Math.abs(v);let b,U,X,B,V,Z,ht,P,et,k,G,st;if(D>=z&&D>=L?(X=p,Z=g,et=E,st=M,p>=0?(b=m,U=v,B=_,V=x,ht=T,P=y,k=R,G=O):(b=v,U=m,B=x,V=_,ht=y,P=T,k=O,G=R)):z>=L?(X=m,Z=_,et=T,st=R,m>=0?(b=v,U=p,B=x,V=g,ht=y,P=E,k=O,G=M):(b=p,U=v,B=g,V=x,ht=E,P=y,k=M,G=O)):(X=v,Z=x,et=y,st=O,v>=0?(b=p,U=m,B=g,V=_,ht=E,P=T,k=M,G=R):(b=m,U=p,B=_,V=g,ht=T,P=E,k=R,G=M)),X===0)return null;const K=b/X,J=U/X,rt=1/X,St=B-K*Z,kt=V-J*Z,N=ht-K*et,q=P-J*et,vt=k-K*st,Mt=G-J*st,Rt=vt*q-Mt*N,Lt=St*Mt-kt*vt,Jt=N*kt-q*St;if(l){if(Rt<0||Lt<0||Jt<0)return null}else if((Rt<0||Lt<0||Jt<0)&&(Rt>0||Lt>0||Jt>0))return null;const bt=Rt+Lt+Jt;if(bt===0)return null;const Pt=rt*(Rt*Z+Lt*et+Jt*st);return(bt>0?Pt<0:Pt>0)?null:this.at(Pt/bt,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jl extends Ho{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gs,this.combine=AS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ox=new Sn,dr=new wf,Bc=new Af,Px=new Q,Hc=new Q,Gc=new Q,Vc=new Q,Dp=new Q,kc=new Q,Ix=new Q,Xc=new Q;class di extends hi{constructor(t=new wn,i=new Jl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(u&&d){kc.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const v=d[p],g=u[p];v!==0&&(Dp.fromBufferAttribute(g,t),h?kc.addScaledVector(Dp,v):kc.addScaledVector(Dp.sub(i),v))}i.add(kc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Bc.copy(s.boundingSphere),Bc.applyMatrix4(u),dr.copy(t.ray).recast(t.near),!(Bc.containsPoint(dr.origin)===!1&&(dr.intersectSphere(Bc,Px)===null||dr.origin.distanceToSquared(Px)>(t.far-t.near)**2))&&(Ox.copy(u).invert(),dr.copy(t.ray).applyMatrix4(Ox),!(s.boundingBox!==null&&dr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,dr)))}_computeIntersections(t,i,s){let l;const u=this.geometry,h=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,v=u.attributes.uv1,g=u.attributes.normal,_=u.groups,x=u.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,T=_.length;E<T;E++){const y=_[E],M=h[y.materialIndex],R=Math.max(y.start,x.start),O=Math.min(d.count,Math.min(y.start+y.count,x.start+x.count));for(let D=R,z=O;D<z;D+=3){const L=d.getX(D),b=d.getX(D+1),U=d.getX(D+2);l=Wc(this,M,t,s,m,v,g,L,b,U),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,x.start),T=Math.min(d.count,x.start+x.count);for(let y=E,M=T;y<M;y+=3){const R=d.getX(y),O=d.getX(y+1),D=d.getX(y+2);l=Wc(this,h,t,s,m,v,g,R,O,D),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,T=_.length;E<T;E++){const y=_[E],M=h[y.materialIndex],R=Math.max(y.start,x.start),O=Math.min(p.count,Math.min(y.start+y.count,x.start+x.count));for(let D=R,z=O;D<z;D+=3){const L=D,b=D+1,U=D+2;l=Wc(this,M,t,s,m,v,g,L,b,U),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,x.start),T=Math.min(p.count,x.start+x.count);for(let y=E,M=T;y<M;y+=3){const R=y,O=y+1,D=y+2;l=Wc(this,h,t,s,m,v,g,R,O,D),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function f1(r,t,i,s,l,u,h,d){let p;if(t.side===bi?p=s.intersectTriangle(h,u,l,!0,d):p=s.intersectTriangle(l,u,h,t.side===Sr,d),p===null)return null;Xc.copy(d),Xc.applyMatrix4(r.matrixWorld);const m=i.ray.origin.distanceTo(Xc);return m<i.near||m>i.far?null:{distance:m,point:Xc.clone(),object:r}}function Wc(r,t,i,s,l,u,h,d,p,m){r.getVertexPosition(d,Hc),r.getVertexPosition(p,Gc),r.getVertexPosition(m,Vc);const v=f1(r,t,i,s,Hc,Gc,Vc,Ix);if(v){const g=new Q;$i.getBarycoord(Ix,Hc,Gc,Vc,g),l&&(v.uv=$i.getInterpolatedAttribute(l,d,p,m,g,new se)),u&&(v.uv1=$i.getInterpolatedAttribute(u,d,p,m,g,new se)),h&&(v.normal=$i.getInterpolatedAttribute(h,d,p,m,g,new Q),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const _={a:d,b:p,c:m,normal:new Q,materialIndex:0};$i.getNormal(Hc,Gc,Vc,_.normal),v.face=_,v.barycoord=g}return v}class h1 extends Yn{constructor(t=null,i=1,s=1,l,u,h,d,p,m=ei,v=ei,g,_){super(null,h,d,p,m,v,l,u,g,_),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const pr=new Af,d1=new se(.5,.5),Yc=new Q;class Mf{constructor(t=new wa,i=new wa,s=new wa,l=new wa,u=new wa,h=new wa){this.planes=[t,i,s,l,u,h]}set(t,i,s,l,u,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=ha,s=!1){const l=this.planes,u=t.elements,h=u[0],d=u[1],p=u[2],m=u[3],v=u[4],g=u[5],_=u[6],x=u[7],E=u[8],T=u[9],y=u[10],M=u[11],R=u[12],O=u[13],D=u[14],z=u[15];if(l[0].setComponents(m-h,x-v,M-E,z-R).normalize(),l[1].setComponents(m+h,x+v,M+E,z+R).normalize(),l[2].setComponents(m+d,x+g,M+T,z+O).normalize(),l[3].setComponents(m-d,x-g,M-T,z-O).normalize(),s)l[4].setComponents(p,_,y,D).normalize(),l[5].setComponents(m-p,x-_,M-y,z-D).normalize();else if(l[4].setComponents(m-p,x-_,M-y,z-D).normalize(),i===ha)l[5].setComponents(m+p,x+_,M+y,z+D).normalize();else if(i===vf)l[5].setComponents(p,_,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),pr.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);const i=d1.distanceTo(t.center);return pr.radius=.7071067811865476+i,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Yc.x=l.normal.x>0?t.max.x:t.min.x,Yc.y=l.normal.y>0?t.max.y:t.min.y,Yc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Yc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const zx=new Sn;class Hm{constructor(){this.coordinateSystem=ha,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const u=i[l];zx.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),s[l]===void 0&&(s[l]=new Mf),s[l].setFromProjectionMatrix(zx,u.coordinateSystem,u.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new Mf),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new Hm().copy(this)}}class p1 extends Ho{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Fx=new Sn,Sm=new wf,qc=new Af,Zc=new Q;class xr extends hi{constructor(t=new wn,i=new p1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.matrixWorld,u=t.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),qc.copy(s.boundingSphere),qc.applyMatrix4(l),qc.radius+=u,t.ray.intersectsSphere(qc)===!1)return;Fx.copy(l).invert(),Sm.copy(t.ray).applyMatrix4(Fx);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=s.index,g=s.attributes.position;if(m!==null){const _=Math.max(0,h.start),x=Math.min(m.count,h.start+h.count);for(let E=_,T=x;E<T;E++){const y=m.getX(E);Zc.fromBufferAttribute(g,y),Bx(Zc,y,p,l,t,i,this)}}else{const _=Math.max(0,h.start),x=Math.min(g.count,h.start+h.count);for(let E=_,T=x;E<T;E++)Zc.fromBufferAttribute(g,E),Bx(Zc,E,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function Bx(r,t,i,s,l,u,h){const d=Sm.distanceSqToPoint(r);if(d<i){const p=new Q;Sm.closestPointToPoint(r,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;u.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:h})}}class ZS extends Yn{constructor(t=[],i=Oo,s,l,u,h,d,p,m,v){super(t,i,s,l,u,h,d,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class nu extends Yn{constructor(t,i,s,l,u,h,d,p,m){super(t,i,s,l,u,h,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Io extends Yn{constructor(t,i,s=Ua,l,u,h,d=ei,p=ei,m,v=Bs,g=1){if(v!==Bs&&v!==zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:t,height:i,depth:g};super(_,l,u,h,d,p,v,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class jS extends Io{constructor(t,i=Ua,s=Oo,l,u,h=ei,d=ei,p,m=Bs){const v={width:t,height:t,depth:1},g=[v,v,v,v,v,v];super(t,t,i,s,l,u,h,d,p,m),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class KS extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class iu extends wn{constructor(t=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const p=[],m=[],v=[],g=[];let _=0,x=0;E("z","y","x",-1,-1,s,i,t,h,u,0),E("z","y","x",1,-1,s,i,-t,h,u,1),E("x","z","y",1,1,t,s,i,l,h,2),E("x","z","y",1,-1,t,s,-i,l,h,3),E("x","y","z",1,-1,t,i,s,l,u,4),E("x","y","z",-1,-1,t,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new un(m,3)),this.setAttribute("normal",new un(v,3)),this.setAttribute("uv",new un(g,2));function E(T,y,M,R,O,D,z,L,b,U,X){const B=D/b,V=z/U,Z=D/2,ht=z/2,P=L/2,et=b+1,k=U+1;let G=0,st=0;const K=new Q;for(let J=0;J<k;J++){const rt=J*V-ht;for(let St=0;St<et;St++){const kt=St*B-Z;K[T]=kt*R,K[y]=rt*O,K[M]=P,m.push(K.x,K.y,K.z),K[T]=0,K[y]=0,K[M]=L>0?1:-1,v.push(K.x,K.y,K.z),g.push(St/b),g.push(1-J/U),G+=1}}for(let J=0;J<U;J++)for(let rt=0;rt<b;rt++){const St=_+rt+et*J,kt=_+rt+et*(J+1),N=_+(rt+1)+et*(J+1),q=_+(rt+1)+et*J;p.push(St,kt,q),p.push(kt,N,q),st+=6}d.addGroup(x,st,X),x+=st,_+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new iu(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Gm extends wn{constructor(t=1,i=1,s=1,l=32,u=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),u=Math.floor(u);const v=[],g=[],_=[],x=[];let E=0;const T=[],y=s/2;let M=0;R(),h===!1&&(t>0&&O(!0),i>0&&O(!1)),this.setIndex(v),this.setAttribute("position",new un(g,3)),this.setAttribute("normal",new un(_,3)),this.setAttribute("uv",new un(x,2));function R(){const D=new Q,z=new Q;let L=0;const b=(i-t)/s;for(let U=0;U<=u;U++){const X=[],B=U/u,V=B*(i-t)+t;for(let Z=0;Z<=l;Z++){const ht=Z/l,P=ht*p+d,et=Math.sin(P),k=Math.cos(P);z.x=V*et,z.y=-B*s+y,z.z=V*k,g.push(z.x,z.y,z.z),D.set(et,b,k).normalize(),_.push(D.x,D.y,D.z),x.push(ht,1-B),X.push(E++)}T.push(X)}for(let U=0;U<l;U++)for(let X=0;X<u;X++){const B=T[X][U],V=T[X+1][U],Z=T[X+1][U+1],ht=T[X][U+1];(t>0||X!==0)&&(v.push(B,V,ht),L+=3),(i>0||X!==u-1)&&(v.push(V,Z,ht),L+=3)}m.addGroup(M,L,0),M+=L}function O(D){const z=E,L=new se,b=new Q;let U=0;const X=D===!0?t:i,B=D===!0?1:-1;for(let Z=1;Z<=l;Z++)g.push(0,y*B,0),_.push(0,B,0),x.push(.5,.5),E++;const V=E;for(let Z=0;Z<=l;Z++){const P=Z/l*p+d,et=Math.cos(P),k=Math.sin(P);b.x=X*k,b.y=y*B,b.z=X*et,g.push(b.x,b.y,b.z),_.push(0,B,0),L.x=et*.5+.5,L.y=k*.5*B+.5,x.push(L.x,L.y),E++}for(let Z=0;Z<l;Z++){const ht=z+Z,P=V+Z;D===!0?v.push(P,P+1,ht):v.push(P+1,P,ht),U+=3}m.addGroup(M,U,D===!0?1:2),M+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class br extends wn{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const u=t/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,v=p+1,g=t/d,_=i/p,x=[],E=[],T=[],y=[];for(let M=0;M<v;M++){const R=M*_-h;for(let O=0;O<m;O++){const D=O*g-u;E.push(D,-R,0),T.push(0,0,1),y.push(O/d),y.push(1-M/p)}}for(let M=0;M<p;M++)for(let R=0;R<d;R++){const O=R+m*M,D=R+m*(M+1),z=R+1+m*(M+1),L=R+1+m*M;x.push(O,D,L),x.push(D,z,L)}this.setIndex(x),this.setAttribute("position",new un(E,3)),this.setAttribute("normal",new un(T,3)),this.setAttribute("uv",new un(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new br(t.width,t.height,t.widthSegments,t.heightSegments)}}class Vm extends wn{constructor(t=.5,i=1,s=32,l=1,u=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:u,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],p=[],m=[],v=[];let g=t;const _=(i-t)/l,x=new Q,E=new se;for(let T=0;T<=l;T++){for(let y=0;y<=s;y++){const M=u+y/s*h;x.x=g*Math.cos(M),x.y=g*Math.sin(M),p.push(x.x,x.y,x.z),m.push(0,0,1),E.x=(x.x/i+1)/2,E.y=(x.y/i+1)/2,v.push(E.x,E.y)}g+=_}for(let T=0;T<l;T++){const y=T*(s+1);for(let M=0;M<s;M++){const R=M+y,O=R,D=R+s+1,z=R+s+2,L=R+1;d.push(O,D,L),d.push(D,z,L)}}this.setIndex(d),this.setAttribute("position",new un(p,3)),this.setAttribute("normal",new un(m,3)),this.setAttribute("uv",new un(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vm(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class km extends wn{constructor(t=1,i=.4,s=12,l=48,u=Math.PI*2,h=0,d=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:l,arc:u,thetaStart:h,thetaLength:d},s=Math.floor(s),l=Math.floor(l);const p=[],m=[],v=[],g=[],_=new Q,x=new Q,E=new Q;for(let T=0;T<=s;T++){const y=h+T/s*d;for(let M=0;M<=l;M++){const R=M/l*u;x.x=(t+i*Math.cos(y))*Math.cos(R),x.y=(t+i*Math.cos(y))*Math.sin(R),x.z=i*Math.sin(y),m.push(x.x,x.y,x.z),_.x=t*Math.cos(R),_.y=t*Math.sin(R),E.subVectors(x,_).normalize(),v.push(E.x,E.y,E.z),g.push(M/l),g.push(T/s)}}for(let T=1;T<=s;T++)for(let y=1;y<=l;y++){const M=(l+1)*T+y-1,R=(l+1)*(T-1)+y-1,O=(l+1)*(T-1)+y,D=(l+1)*T+y;p.push(M,R,D),p.push(R,O,D)}this.setIndex(p),this.setAttribute("position",new un(m,3)),this.setAttribute("normal",new un(v,3)),this.setAttribute("uv",new un(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new km(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function zo(r){const t={};for(const i in r){t[i]={};for(const s in r[i]){const l=r[i][s];if(Hx(l))l.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(Hx(l[0])){const u=[];for(let h=0,d=l.length;h<d;h++)u[h]=l[h].clone();t[i][s]=u}else t[i][s]=l.slice();else t[i][s]=l}}return t}function fi(r){const t={};for(let i=0;i<r.length;i++){const s=zo(r[i]);for(const l in s)t[l]=s[l]}return t}function Hx(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function m1(r){const t=[];for(let i=0;i<r.length;i++)t.push(r[i].clone());return t}function QS(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}const $l={clone:zo,merge:fi};var g1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mn extends Ho{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g1,this.fragmentShader=v1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zo(t.uniforms),this.uniformsGroups=m1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Se().setHex(l.value);break;case"v2":this.uniforms[s].value=new se().fromArray(l.value);break;case"v3":this.uniforms[s].value=new Q().fromArray(l.value);break;case"v4":this.uniforms[s].value=new Tn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new _e().fromArray(l.value);break;case"m4":this.uniforms[s].value=new Sn().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class JS extends mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _1 extends Ho{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=CE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class x1 extends Ho{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const jc=new Q,Kc=new Hs,Ta=new Q;class $S extends hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Sn,this.projectionMatrix=new Sn,this.projectionMatrixInverse=new Sn,this.coordinateSystem=ha,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(jc,Kc,Ta),Ta.x===1&&Ta.y===1&&Ta.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jc,Kc,Ta.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){super.updateWorldMatrix(t,i,s),this.matrixWorld.decompose(jc,Kc,Ta),Ta.x===1&&Ta.y===1&&Ta.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jc,Kc,Ta.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Os=new Q,Gx=new se,Vx=new se;class fa extends $S{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=xm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(uf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xm*2*Math.atan(Math.tan(uf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Os.x,Os.y).multiplyScalar(-t/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Os.x,Os.y).multiplyScalar(-t/Os.z)}getViewSize(t,i){return this.getViewBounds(t,Gx,Vx),i.subVectors(Vx,Gx)}setViewOffset(t,i,s,l,u,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(uf*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;u+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(u+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class tM extends $S{constructor(t=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-t,h=s+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,h=u+m*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const To=-90,Ao=1;class Mm extends hi{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new fa(To,Ao,t,i);l.layers=this.layers,this.add(l);const u=new fa(To,Ao,t,i);u.layers=this.layers,this.add(u);const h=new fa(To,Ao,t,i);h.layers=this.layers,this.add(h);const d=new fa(To,Ao,t,i);d.layers=this.layers,this.add(d);const p=new fa(To,Ao,t,i);p.layers=this.layers,this.add(p);const m=new fa(To,Ao,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,p]=i;for(const m of i)this.remove(m);if(t===ha)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===vf)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,p,m,v]=this.children,g=t.getRenderTarget(),_=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const T=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,u),t.setRenderTarget(s,1,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,2,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,3,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(s,4,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),s.texture.mipmapsAutoUpdate=T,t.setRenderTarget(s,5,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,v),t.setRenderTarget(g,_,x),t.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class S1 extends fa{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class M1{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=y1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function y1(){this._document.hidden===!1&&this.reset()}class b1{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ge("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();t=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=t}return t}}class ym{constructor(t=1,i=0,s=0){this.radius=t,this.phi=i,this.theta=s}set(t,i,s){return this.radius=t,this.phi=i,this.theta=s,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Pe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,i,s){return this.radius=Math.sqrt(t*t+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,s),this.phi=Math.acos(Pe(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class E1 extends ks{constructor(t,i=null){super(),this.object=t,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function kx(r,t,i,s){const l=T1(s);switch(i){case US:return r*t;case OS:return r*t/l.components*l.byteLength;case Im:return r*t/l.components*l.byteLength;case Mr:return r*t*2/l.components*l.byteLength;case zm:return r*t*2/l.components*l.byteLength;case LS:return r*t*3/l.components*l.byteLength;case Na:return r*t*4/l.components*l.byteLength;case Fm:return r*t*4/l.components*l.byteLength;case af:case sf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case rf:case of:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Xp:case Yp:return Math.max(r,16)*Math.max(t,8)/4;case kp:case Wp:return Math.max(r,8)*Math.max(t,8)/2;case qp:case Zp:case Kp:case Qp:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case jp:case df:case Jp:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case $p:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case tm:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case em:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case nm:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case im:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case am:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case sm:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case rm:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case om:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case lm:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case um:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case cm:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case fm:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case hm:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case dm:case pm:case mm:return Math.ceil(r/4)*Math.ceil(t/4)*16;case gm:case vm:return Math.ceil(r/4)*Math.ceil(t/4)*8;case pf:case _m:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function T1(r){switch(r){case Ji:case RS:return{byteLength:1,components:1};case Ql:case CS:case Ei:return{byteLength:2,components:1};case Om:case Pm:return{byteLength:2,components:4};case Ua:case Lm:case Da:return{byteLength:4,components:1};case DS:case NS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Am}}));typeof window<"u"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Am);function eM(){let r=null,t=!1,i=null,s=null;function l(u,h){s=r.requestAnimationFrame(l),i(u,h)}return{start:function(){t!==!0&&i!==null&&r!==null&&(s=r.requestAnimationFrame(l),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(u){i=u},setContext:function(u){r=u}}}function A1(r){const t=new WeakMap;function i(d,p){const m=d.array,v=d.usage,g=m.byteLength,_=r.createBuffer();r.bindBuffer(p,_),r.bufferData(p,m,v),d.onUploadCallback();let x;if(m instanceof Float32Array)x=r.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)x=r.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?x=r.HALF_FLOAT:x=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)x=r.SHORT;else if(m instanceof Uint32Array)x=r.UNSIGNED_INT;else if(m instanceof Int32Array)x=r.INT;else if(m instanceof Int8Array)x=r.BYTE;else if(m instanceof Uint8Array)x=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)x=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:_,type:x,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,m){const v=p.array,g=p.updateRanges;if(r.bindBuffer(m,d),g.length===0)r.bufferSubData(m,0,v);else{g.sort((x,E)=>x.start-E.start);let _=0;for(let x=1;x<g.length;x++){const E=g[_],T=g[x];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++_,g[_]=T)}g.length=_+1;for(let x=0,E=g.length;x<E;x++){const T=g[x];r.bufferSubData(m,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(r.deleteBuffer(p.buffer),t.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=t.get(d);(!v||v.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:u,update:h}}var w1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,C1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,O1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,I1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,H1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,G1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,K1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Q1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nT="gl_FragColor = linearToOutputTexel( gl_FragColor );",iT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,sT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,oT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,uT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,_T=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,xT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ST=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,MT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ET=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,TT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,AT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,RT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,CT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,DT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,LT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,OT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,PT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,IT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,FT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,BT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,GT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,kT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,WT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,YT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,KT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,QT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,JT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$T=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,nA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,uA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,fA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,pA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,gA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_A=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,SA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,MA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,yA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,EA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,TA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const AA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,LA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,OA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,PA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,IA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,BA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,HA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,GA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,XA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,WA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,YA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ZA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,QA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$A=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,e2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,n2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,a2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,s2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ae={alphahash_fragment:w1,alphahash_pars_fragment:R1,alphamap_fragment:C1,alphamap_pars_fragment:D1,alphatest_fragment:N1,alphatest_pars_fragment:U1,aomap_fragment:L1,aomap_pars_fragment:O1,batching_pars_vertex:P1,batching_vertex:I1,begin_vertex:z1,beginnormal_vertex:F1,bsdfs:B1,iridescence_fragment:H1,bumpmap_pars_fragment:G1,clipping_planes_fragment:V1,clipping_planes_pars_fragment:k1,clipping_planes_pars_vertex:X1,clipping_planes_vertex:W1,color_fragment:Y1,color_pars_fragment:q1,color_pars_vertex:Z1,color_vertex:j1,common:K1,defaultnormal_vertex:Q1,displacementmap_pars_vertex:J1,displacementmap_vertex:$1,emissivemap_fragment:tT,emissivemap_pars_fragment:eT,colorspace_fragment:nT,colorspace_pars_fragment:iT,envmap_fragment:aT,envmap_common_pars_fragment:sT,envmap_pars_fragment:rT,envmap_pars_vertex:oT,envmap_physical_pars_fragment:_T,envmap_vertex:lT,fog_vertex:uT,fog_pars_vertex:cT,fog_fragment:fT,fog_pars_fragment:hT,gradientmap_pars_fragment:dT,lightmap_pars_fragment:pT,lights_lambert_fragment:mT,lights_lambert_pars_fragment:gT,lights_pars_begin:vT,lights_toon_fragment:xT,lights_toon_pars_fragment:ST,lights_phong_fragment:MT,lights_phong_pars_fragment:yT,lights_physical_fragment:bT,lights_physical_pars_fragment:ET,lights_fragment_begin:TT,lights_fragment_maps:AT,lights_fragment_end:wT,lightprobes_pars_fragment:RT,logdepthbuf_fragment:CT,logdepthbuf_pars_fragment:DT,logdepthbuf_pars_vertex:NT,logdepthbuf_vertex:UT,map_fragment:LT,map_pars_fragment:OT,map_particle_fragment:PT,map_particle_pars_fragment:IT,metalnessmap_fragment:zT,metalnessmap_pars_fragment:FT,morphinstance_vertex:BT,morphcolor_vertex:HT,morphnormal_vertex:GT,morphtarget_pars_vertex:VT,morphtarget_vertex:kT,normal_fragment_begin:XT,normal_fragment_maps:WT,normal_pars_fragment:YT,normal_pars_vertex:qT,normal_vertex:ZT,normalmap_pars_fragment:jT,clearcoat_normal_fragment_begin:KT,clearcoat_normal_fragment_maps:QT,clearcoat_pars_fragment:JT,iridescence_pars_fragment:$T,opaque_fragment:tA,packing:eA,premultiplied_alpha_fragment:nA,project_vertex:iA,dithering_fragment:aA,dithering_pars_fragment:sA,roughnessmap_fragment:rA,roughnessmap_pars_fragment:oA,shadowmap_pars_fragment:lA,shadowmap_pars_vertex:uA,shadowmap_vertex:cA,shadowmask_pars_fragment:fA,skinbase_vertex:hA,skinning_pars_vertex:dA,skinning_vertex:pA,skinnormal_vertex:mA,specularmap_fragment:gA,specularmap_pars_fragment:vA,tonemapping_fragment:_A,tonemapping_pars_fragment:xA,transmission_fragment:SA,transmission_pars_fragment:MA,uv_pars_fragment:yA,uv_pars_vertex:bA,uv_vertex:EA,worldpos_vertex:TA,background_vert:AA,background_frag:wA,backgroundCube_vert:RA,backgroundCube_frag:CA,cube_vert:DA,cube_frag:NA,depth_vert:UA,depth_frag:LA,distance_vert:OA,distance_frag:PA,equirect_vert:IA,equirect_frag:zA,linedashed_vert:FA,linedashed_frag:BA,meshbasic_vert:HA,meshbasic_frag:GA,meshlambert_vert:VA,meshlambert_frag:kA,meshmatcap_vert:XA,meshmatcap_frag:WA,meshnormal_vert:YA,meshnormal_frag:qA,meshphong_vert:ZA,meshphong_frag:jA,meshphysical_vert:KA,meshphysical_frag:QA,meshtoon_vert:JA,meshtoon_frag:$A,points_vert:t2,points_frag:e2,shadow_vert:n2,shadow_frag:i2,sprite_vert:a2,sprite_frag:s2},Zt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Ra={basic:{uniforms:fi([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:fi([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:fi([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:fi([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:fi([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:fi([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:fi([Zt.points,Zt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:fi([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:fi([Zt.common,Zt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:fi([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:fi([Zt.sprite,Zt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:fi([Zt.common,Zt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:fi([Zt.lights,Zt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Ra.physical={uniforms:fi([Ra.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};const Qc={r:0,b:0,g:0},r2=new Sn,nM=new _e;nM.set(-1,0,0,0,1,0,0,0,1);function o2(r,t,i,s,l,u){const h=new Se(0);let d=l===!0?0:1,p,m,v=null,g=0,_=null;function x(R){let O=R.isScene===!0?R.background:null;if(O&&O.isTexture){const D=R.backgroundBlurriness>0;O=t.get(O,D)}return O}function E(R){let O=!1;const D=x(R);D===null?y(h,d):D&&D.isColor&&(y(D,1),O=!0);const z=r.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,u):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(r.autoClear||O)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function T(R,O){const D=x(O);D&&D.isCubeTexture?(m===void 0&&(m=new di(new iu(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:zo(Ra.backgroundCube.uniforms),vertexShader:Ra.backgroundCube.vertexShader,fragmentShader:Ra.backgroundCube.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(z,L,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=D,m.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(r2.makeRotationFromEuler(O.backgroundRotation)).transpose(),D.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(nM),m.material.toneMapped=Be.getTransfer(D.colorSpace)!==tn,(v!==D||g!==D.version||_!==r.toneMapping)&&(m.material.needsUpdate=!0,v=D,g=D.version,_=r.toneMapping),m.layers.enableAll(),R.unshift(m,m.geometry,m.material,0,0,null)):D&&D.isTexture&&(p===void 0&&(p=new di(new br(2,2),new mn({name:"BackgroundMaterial",uniforms:zo(Ra.background.uniforms),vertexShader:Ra.background.vertexShader,fragmentShader:Ra.background.fragmentShader,side:Sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=D,p.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,p.material.toneMapped=Be.getTransfer(D.colorSpace)!==tn,D.matrixAutoUpdate===!0&&D.updateMatrix(),p.material.uniforms.uvTransform.value.copy(D.matrix),(v!==D||g!==D.version||_!==r.toneMapping)&&(p.material.needsUpdate=!0,v=D,g=D.version,_=r.toneMapping),p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null))}function y(R,O){R.getRGB(Qc,QS(r)),i.buffers.color.setClear(Qc.r,Qc.g,Qc.b,O,u)}function M(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(R,O=1){h.set(R),d=O,y(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(R){d=R,y(h,d)},render:E,addToRenderList:T,dispose:M}}function l2(r,t){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=_(null);let u=l,h=!1;function d(V,Z,ht,P,et){let k=!1;const G=g(V,P,ht,Z);u!==G&&(u=G,m(u.object)),k=x(V,P,ht,et),k&&E(V,P,ht,et),et!==null&&t.update(et,r.ELEMENT_ARRAY_BUFFER),(k||h)&&(h=!1,D(V,Z,ht,P),et!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function p(){return r.createVertexArray()}function m(V){return r.bindVertexArray(V)}function v(V){return r.deleteVertexArray(V)}function g(V,Z,ht,P){const et=P.wireframe===!0;let k=s[Z.id];k===void 0&&(k={},s[Z.id]=k);const G=V.isInstancedMesh===!0?V.id:0;let st=k[G];st===void 0&&(st={},k[G]=st);let K=st[ht.id];K===void 0&&(K={},st[ht.id]=K);let J=K[et];return J===void 0&&(J=_(p()),K[et]=J),J}function _(V){const Z=[],ht=[],P=[];for(let et=0;et<i;et++)Z[et]=0,ht[et]=0,P[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:ht,attributeDivisors:P,object:V,attributes:{},index:null}}function x(V,Z,ht,P){const et=u.attributes,k=Z.attributes;let G=0;const st=ht.getAttributes();for(const K in st)if(st[K].location>=0){const rt=et[K];let St=k[K];if(St===void 0&&(K==="instanceMatrix"&&V.instanceMatrix&&(St=V.instanceMatrix),K==="instanceColor"&&V.instanceColor&&(St=V.instanceColor)),rt===void 0||rt.attribute!==St||St&&rt.data!==St.data)return!0;G++}return u.attributesNum!==G||u.index!==P}function E(V,Z,ht,P){const et={},k=Z.attributes;let G=0;const st=ht.getAttributes();for(const K in st)if(st[K].location>=0){let rt=k[K];rt===void 0&&(K==="instanceMatrix"&&V.instanceMatrix&&(rt=V.instanceMatrix),K==="instanceColor"&&V.instanceColor&&(rt=V.instanceColor));const St={};St.attribute=rt,rt&&rt.data&&(St.data=rt.data),et[K]=St,G++}u.attributes=et,u.attributesNum=G,u.index=P}function T(){const V=u.newAttributes;for(let Z=0,ht=V.length;Z<ht;Z++)V[Z]=0}function y(V){M(V,0)}function M(V,Z){const ht=u.newAttributes,P=u.enabledAttributes,et=u.attributeDivisors;ht[V]=1,P[V]===0&&(r.enableVertexAttribArray(V),P[V]=1),et[V]!==Z&&(r.vertexAttribDivisor(V,Z),et[V]=Z)}function R(){const V=u.newAttributes,Z=u.enabledAttributes;for(let ht=0,P=Z.length;ht<P;ht++)Z[ht]!==V[ht]&&(r.disableVertexAttribArray(ht),Z[ht]=0)}function O(V,Z,ht,P,et,k,G){G===!0?r.vertexAttribIPointer(V,Z,ht,et,k):r.vertexAttribPointer(V,Z,ht,P,et,k)}function D(V,Z,ht,P){T();const et=P.attributes,k=ht.getAttributes(),G=Z.defaultAttributeValues;for(const st in k){const K=k[st];if(K.location>=0){let J=et[st];if(J===void 0&&(st==="instanceMatrix"&&V.instanceMatrix&&(J=V.instanceMatrix),st==="instanceColor"&&V.instanceColor&&(J=V.instanceColor)),J!==void 0){const rt=J.normalized,St=J.itemSize,kt=t.get(J);if(kt===void 0)continue;const N=kt.buffer,q=kt.type,vt=kt.bytesPerElement,Mt=q===r.INT||q===r.UNSIGNED_INT||J.gpuType===Lm;if(J.isInterleavedBufferAttribute){const Rt=J.data,Lt=Rt.isInterleavedBuffer===!0?Rt.stride:Rt.itemSize,Jt=J.offset;if(Rt.isInstancedInterleavedBuffer||Rt.isInstancedBufferAttribute){for(let bt=0;bt<K.locationSize;bt++)M(K.location+bt,Rt.meshPerAttribute);V.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let bt=0;bt<K.locationSize;bt++)y(K.location+bt);r.bindBuffer(r.ARRAY_BUFFER,N);for(let bt=0;bt<K.locationSize;bt++)O(K.location+bt,St/K.locationSize,q,rt,Lt*vt,(Jt+St/K.locationSize*bt)*vt,Mt)}else{if(J.isInstancedBufferAttribute){for(let Rt=0;Rt<K.locationSize;Rt++)M(K.location+Rt,J.meshPerAttribute);V.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Rt=0;Rt<K.locationSize;Rt++)y(K.location+Rt);r.bindBuffer(r.ARRAY_BUFFER,N);for(let Rt=0;Rt<K.locationSize;Rt++)O(K.location+Rt,St/K.locationSize,q,rt,St*vt,St/K.locationSize*Rt*vt,Mt)}}else if(G!==void 0){const rt=G[st];if(rt!==void 0)switch(rt.length){case 2:r.vertexAttrib2fv(K.location,rt);break;case 3:r.vertexAttrib3fv(K.location,rt);break;case 4:r.vertexAttrib4fv(K.location,rt);break;default:r.vertexAttrib1fv(K.location,rt)}}}}R()}function z(){X();for(const V in s){const Z=s[V];for(const ht in Z){const P=Z[ht];for(const et in P){const k=P[et];for(const G in k)v(k[G].object),delete k[G];delete P[et]}}delete s[V]}}function L(V){if(s[V.id]===void 0)return;const Z=s[V.id];for(const ht in Z){const P=Z[ht];for(const et in P){const k=P[et];for(const G in k)v(k[G].object),delete k[G];delete P[et]}}delete s[V.id]}function b(V){for(const Z in s){const ht=s[Z];for(const P in ht){const et=ht[P];if(et[V.id]===void 0)continue;const k=et[V.id];for(const G in k)v(k[G].object),delete k[G];delete et[V.id]}}}function U(V){for(const Z in s){const ht=s[Z],P=V.isInstancedMesh===!0?V.id:0,et=ht[P];if(et!==void 0){for(const k in et){const G=et[k];for(const st in G)v(G[st].object),delete G[st];delete et[k]}delete ht[P],Object.keys(ht).length===0&&delete s[Z]}}}function X(){B(),h=!0,u!==l&&(u=l,m(u.object))}function B(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:X,resetDefaultState:B,dispose:z,releaseStatesOfGeometry:L,releaseStatesOfObject:U,releaseStatesOfProgram:b,initAttributes:T,enableAttribute:y,disableUnusedAttributes:R}}function u2(r,t,i){let s;function l(p){s=p}function u(p,m){r.drawArrays(s,p,m),i.update(m,s,1)}function h(p,m,v){v!==0&&(r.drawArraysInstanced(s,p,m,v),i.update(m,s,v))}function d(p,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,v);let _=0;for(let x=0;x<v;x++)_+=m[x];i.update(_,s,1)}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function c2(r,t,i,s){let l;function u(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");l=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(b){return!(b!==Na&&s.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(b){const U=b===Ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Ji&&b!==Da&&!U&&s.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function p(b){if(b==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=p(m);v!==m&&(ge("WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const g=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const x=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),M=r.getParameter(r.MAX_VERTEX_ATTRIBS),R=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),O=r.getParameter(r.MAX_VARYING_VECTORS),D=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),z=r.getParameter(r.MAX_SAMPLES),L=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:y,maxAttributes:M,maxVertexUniforms:R,maxVaryings:O,maxFragmentUniforms:D,maxSamples:z,samples:L}}function f2(r){const t=this;let i=null,s=0,l=!1,u=!1;const h=new wa,d=new _e,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const x=g.length!==0||_||s!==0||l;return l=_,s=g.length,x},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(g,_){i=v(g,_,0)},this.setState=function(g,_,x){const E=g.clippingPlanes,T=g.clipIntersection,y=g.clipShadows,M=r.get(g);if(!l||E===null||E.length===0||u&&!y)u?v(null):m();else{const R=u?0:s,O=R*4;let D=M.clippingState||null;p.value=D,D=v(E,_,O,x);for(let z=0;z!==O;++z)D[z]=i[z];M.clippingState=D,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function v(g,_,x,E){const T=g!==null?g.length:0;let y=null;if(T!==0){if(y=p.value,E!==!0||y===null){const M=x+T*4,R=_.matrixWorldInverse;d.getNormalMatrix(R),(y===null||y.length<M)&&(y=new Float32Array(M));for(let O=0,D=x;O!==T;++O,D+=4)h.copy(g[O]).applyMatrix4(R,d),h.normal.toArray(y,D),y[D+3]=h.constant}p.value=y,p.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,y}}class Xm extends Ti{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new ZS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new iu(5,5,5),u=new mn({name:"CubemapFromEquirect",uniforms:zo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:bi,blending:gr});u.uniforms.tEquirect.value=i;const h=new di(l,u),d=i.minFilter;return i.minFilter===Ca&&(i.minFilter=On),new Mm(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const u=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(u)}}const Xx=256,h2=3,d2=20,iM=256,aM=16,p2=3,m2=new Q,g2=new Se;class yf{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mm(1,10,null),this._boxMesh=new di(new iu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,u={}){const{size:h=256,position:d=m2}=u,p=this._renderer;this._setSize(h);const m=this._allocateTarget(),v=this._getSourceTarget(!0);i>0&&(v.texture.mipmapsAutoUpdate=!1);const g=p.autoClear,_=p.autoClearColor,x=p.autoClearDepth,E=p.autoClearStencil,T=t.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,T===null&&(t.background=p.getClearColor(g2));const y=new Mm(s,l,v);return y.position.copy(d),y.update(p,t),p.autoClear=g,p.autoClearColor=_,p.autoClearDepth=x,p.autoClearStencil=E,t.background=T,i>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Xx,VE(t))}_fromTexture(t,i){t.mapping===Oo||t.mapping===Kl?this._setSize(t.image.length===0?Xx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=Wx(t,!1,!1),s=Math.log2(t)-h2;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=Wx(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,s){const l=this._boxMesh,u=this._cubeCamera;l.material=s,u.renderTarget=t,u.activeMipmapLevel=i;const h=t.width>>i;t.viewport.set(0,0,h,h),u.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===Oo||t.mapping===Kl?(this._cubemapMaterial===null&&(this._cubemapMaterial=qx()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yx()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v2(),this._integrationMaterial=_2());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(i/aM);for(let h=0;h<=s;h++){const d=yf.lodToRoughness(h,s);if(h>s-p2)u.roughness.value=d,this._renderCube(t,h,this._integrationMaterial);else{const p=d>0?Math.log2(i)+.5*Math.log2(6/(iM*Math.pow(d,4)))+.5:0;l.roughness.value=d,l.lodBias.value=p,this._renderCube(t,h,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=x2());const s=this._blurMaterial,l=s.uniforms,u=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=u.texture,this._renderCube(t,0,s),l.envMap.value=t.texture,this._renderCube(u,0,s)}}function Wx(r,t,i){return new Xm(r,{minFilter:Ca,generateMipmaps:t,type:Ei,colorSpace:mf,depthBuffer:i})}function au(r,t,i){return new mn({name:r,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:i,side:bi,blending:gr,depthTest:!1,depthWrite:!1})}function v2(){return au("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${iM}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _2(){return au("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:aM}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function x2(){return au("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Yx(){return au("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function qx(){return au("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function S2(r){let t=new WeakMap,i=new WeakMap,s=null;function l(_,x=!1){return _==null?null:x?h(_):u(_)}function u(_){if(_&&_.isTexture){const x=_.mapping;if(x===sp||x===rp)if(t.has(_)){const E=t.get(_).texture;return d(E,_.mapping)}else{const E=_.image;if(E&&E.height>0){const T=new Xm(E.height);return T.fromEquirectangularTexture(r,_),t.set(_,T),_.addEventListener("dispose",m),d(T.texture,_.mapping)}else return null}}return _}function h(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const x=_.mapping,E=x===sp||x===rp,T=x===Oo||x===Kl;if(E||T){let y=i.get(_);const M=y!==void 0?y.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==M)return s===null&&(s=new yf(r)),y=E?s.fromEquirectangular(_,y):s.fromCubemap(_,y),y.texture.pmremVersion=_.pmremVersion,i.set(_,y),y.texture;if(y!==void 0)return y.texture;{const R=_.image;return E&&R&&R.height>0||T&&R&&p(R)?(s===null&&(s=new yf(r)),y=E?s.fromEquirectangular(_):s.fromCubemap(_),y.texture.pmremVersion=_.pmremVersion,i.set(_,y),_.addEventListener("dispose",v),y.texture):null}}}return _}function d(_,x){return x===sp?_.mapping=Oo:x===rp&&(_.mapping=Kl),_}function p(_){let x=0;const E=6;for(let T=0;T<E;T++)_[T]!==void 0&&x++;return x===E}function m(_){const x=_.target;x.removeEventListener("dispose",m);const E=t.get(x);E!==void 0&&(t.delete(x),E.dispose())}function v(_){const x=_.target;x.removeEventListener("dispose",v);const E=i.get(x);E!==void 0&&(i.delete(x),E.dispose())}function g(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function M2(r){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=r.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&lf("WebGLRenderer: "+s+" extension not supported."),l}}}function y2(r,t,i,s){const l={},u=new WeakMap,h=new FinalizationRegistry(E=>delete l[E]);function d(E){p(E.target)}function p(E){E.index!==null&&t.remove(E.index);for(const y in E.attributes)t.remove(E.attributes[y]);E.removeEventListener("dispose",d),delete l[E.id],h.unregister(E);const T=u.get(E);T&&(t.remove(T),u.delete(E)),s.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,i.memory.geometries--}function m(E,T){return l[T.id]!==void 0||(T.addEventListener("dispose",d),l[T.id]=new WeakRef(T),h.register(T,T.id,T),i.memory.geometries++),T}function v(E){const T=E.attributes;for(const y in T)t.update(T[y],r.ARRAY_BUFFER)}function g(E){const T=E.index,y=E.attributes.position;let M=0;if(y===void 0)return;const R=T!==null?T.array.length:y.array.length/3-1,O=y.count>=65535?YS:WS,D=new O(Math.ceil(R/3)*6,1),z=D.array;if(T!==null){const b=T.array;M=T.version;for(let U=0,X=0;U<R;U+=3){const B=b[U+0],V=b[U+1],Z=b[U+2];z[X++]=B,z[X++]=V,z[X++]=V,z[X++]=Z,z[X++]=Z,z[X++]=B}}else{M=y.version;for(let b=0,U=0;b<R;b+=3){const X=b+0,B=b+1,V=b+2;z[U++]=X,z[U++]=B,z[U++]=B,z[U++]=V,z[U++]=V,z[U++]=X}}D.version=M;const L=u.get(E);L&&t.remove(L),u.set(E,D)}function _(E){const T=u.get(E);if(T){const y=E.index;y!==null&&T.version<y.version&&g(E)}else g(E);return u.get(E)}function x(){for(const E in l){const T=l[E].deref();T!==void 0&&p(T)}}return{get:m,update:v,getWireframeAttribute:_,dispose:x}}function b2(r,t,i){let s;function l(g){s=g}let u,h;function d(g){u=g.type,h=g.bytesPerElement}function p(g,_){r.drawElements(s,_,u,g*h),i.update(_,s,1)}function m(g,_,x){x!==0&&(r.drawElementsInstanced(s,_,u,g*h,x),i.update(_,s,x))}function v(g,_,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,_,0,u,g,0,x);let T=0;for(let y=0;y<x;y++)T+=_[y];i.update(T,s,1)}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=v}function E2(r){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case r.TRIANGLES:i.triangles+=d*(u/3);break;case r.LINES:i.lines+=d*(u/2);break;case r.LINE_STRIP:i.lines+=d*(u-1);break;case r.LINE_LOOP:i.lines+=d*u;break;case r.POINTS:i.points+=d*u;break;default:Ye("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function T2(r,t,i){const s=new WeakMap,l=new Tn;function u(h,d,p){const m=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=v!==void 0?v.length:0;let _=s.get(d);if(_===void 0||_.count!==g){let X=function(){b.dispose(),s.delete(d),d.removeEventListener("dispose",X)};_!==void 0&&_.texture.dispose();const x=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,T=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],M=d.morphAttributes.normal||[],R=d.morphAttributes.color||[];let O=0;x===!0&&(O=1),E===!0&&(O=2),T===!0&&(O=3);let D=d.attributes.position.count*O,z=1;D>t.maxTextureSize&&(z=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const L=new Float32Array(D*z*4*g),b=new VS(L,D,z,g);b.type=Da,b.needsUpdate=!0;const U=O*4;for(let B=0;B<g;B++){const V=y[B],Z=M[B],ht=R[B],P=D*z*4*B;for(let et=0;et<V.count;et++){const k=et*U;x===!0&&(l.fromBufferAttribute(V,et),L[P+k+0]=l.x,L[P+k+1]=l.y,L[P+k+2]=l.z,L[P+k+3]=0),E===!0&&(l.fromBufferAttribute(Z,et),L[P+k+4]=l.x,L[P+k+5]=l.y,L[P+k+6]=l.z,L[P+k+7]=0),T===!0&&(l.fromBufferAttribute(ht,et),L[P+k+8]=l.x,L[P+k+9]=l.y,L[P+k+10]=l.z,L[P+k+11]=ht.itemSize===4?l.w:1)}}_={count:g,texture:b,size:new se(D,z)},s.set(d,_),d.addEventListener("dispose",X)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",h.morphTexture,i);else{let x=0;for(let T=0;T<m.length;T++)x+=m[T];const E=d.morphTargetsRelative?1:1-x;p.getUniforms().setValue(r,"morphTargetBaseInfluence",E),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",_.texture,i),p.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}return{update:u}}function A2(r,t,i,s,l){let u=new WeakMap;function h(m){const v=l.render.frame,g=m.geometry,_=t.get(m,g);if(u.get(_)!==v&&(t.update(_),u.set(_,v)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),u.get(m)!==v&&(i.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,r.ARRAY_BUFFER),u.set(m,v))),m.isSkinnedMesh){const x=m.skeleton;u.get(x)!==v&&(x.update(),u.set(x,v))}return _}function d(){u=new WeakMap}function p(m){const v=m.target;v.removeEventListener("dispose",p),s.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:h,dispose:d}}const w2={[wm]:"LINEAR_TONE_MAPPING",[Rm]:"REINHARD_TONE_MAPPING",[Cm]:"CINEON_TONE_MAPPING",[Ef]:"ACES_FILMIC_TONE_MAPPING",[Nm]:"AGX_TONE_MAPPING",[Um]:"NEUTRAL_TONE_MAPPING",[Dm]:"CUSTOM_TONE_MAPPING"};function R2(r,t,i,s,l,u){const h=new Ti(t,i,{type:r,depthBuffer:l,stencilBuffer:u,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,p=null,m=null;const v=new wn;v.setAttribute("position",new un([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new un([0,2,0,0,2,0],2));const g=new JS({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new di(v,g),x=new tM(-1,1,1,-1,0,1);let E=null,T=null,y=!1,M,R=null,O=[],D=!1;this.setSize=function(z,L){h.setSize(z,L),d!==null&&d.setSize(z,L),p!==null&&p.setSize(z,L);for(let b=0;b<O.length;b++){const U=O[b];U.setSize&&U.setSize(z,L)}},this.setEffects=function(z){O=z,D=O.length>0&&O[0].isRenderPass===!0;const L=h.width,b=h.height;O.length>0&&d===null&&(d=new Ti(L,b,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),p=new Ti(L,b,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));const U=l===!0&&O.some(X=>X.needsDepthTexture===!0);U!==(h.depthTexture!==null)&&(U===!0&&m===null&&(m=new Io(L,b),u===!0&&(m.format=zs,m.type=Po)),h.dispose(),h.depthTexture=U?m:null,h.resolveDepthBuffer=U,h.storeMultisampledDepthBuffer=U);for(let X=0;X<O.length;X++){const B=O[X];B.setSize&&B.setSize(L,b),U&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(m)}},this.begin=function(z,L){if(y||z.toneMapping===ts&&O.length===0)return!1;if(R=L,L!==null){const b=L.width,U=L.height;(h.width!==b||h.height!==U)&&this.setSize(b,U)}return D===!1&&z.setRenderTarget(h),M=z.toneMapping,z.toneMapping=ts,!0},this.hasRenderPass=function(){return D},this.end=function(z,L){z.toneMapping=M,y=!0;let b=h,U=d;for(let X=0;X<O.length;X++){const B=O[X];B.enabled!==!1&&(B.render(z,U,b,L),B.needsSwap!==!1&&(b=U,U=U===d?p:d))}if(E!==z.outputColorSpace||T!==z.toneMapping){E=z.outputColorSpace,T=z.toneMapping,g.defines={},Be.getTransfer(E)===tn&&(g.defines.SRGB_TRANSFER="");const X=w2[T];X&&(g.defines[X]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=b.texture,z.setRenderTarget(R),z.render(_,x),R=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),v.dispose(),g.dispose()}}const sM=new Yn,rM=new Io(1,1),oM=new jS(1),lM=new VS,uM=new jE,cM=new ZS,Zx=[],jx=[],Kx=new Float32Array(16),Qx=new Float32Array(9),Jx=new Float32Array(4);function Go(r,t,i){const s=r[0];if(s<=0||s>0)return r;const l=t*i;let u=Zx[l];if(u===void 0&&(u=new Float32Array(l),Zx[l]=u),t!==0){s.toArray(u,0);for(let h=1,d=0;h!==t;++h)d+=i,r[h].toArray(u,d)}return u}function Bn(r,t){if(r.length!==t.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==t[i])return!1;return!0}function Hn(r,t){for(let i=0,s=t.length;i<s;i++)r[i]=t[i]}function Rf(r,t){let i=jx[t];i===void 0&&(i=new Int32Array(t),jx[t]=i);for(let s=0;s!==t;++s)i[s]=r.allocateTextureUnit();return i}function C2(r,t){const i=this.cache;i[0]!==t&&(r.uniform1f(this.addr,t),i[0]=t)}function D2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Bn(i,t))return;r.uniform2fv(this.addr,t),Hn(i,t)}}function N2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Bn(i,t))return;r.uniform3fv(this.addr,t),Hn(i,t)}}function U2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Bn(i,t))return;r.uniform4fv(this.addr,t),Hn(i,t)}}function L2(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Bn(i,t))return;r.uniformMatrix2fv(this.addr,!1,t),Hn(i,t)}else{if(Bn(i,s))return;Jx.set(s),r.uniformMatrix2fv(this.addr,!1,Jx),Hn(i,s)}}function O2(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Bn(i,t))return;r.uniformMatrix3fv(this.addr,!1,t),Hn(i,t)}else{if(Bn(i,s))return;Qx.set(s),r.uniformMatrix3fv(this.addr,!1,Qx),Hn(i,s)}}function P2(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Bn(i,t))return;r.uniformMatrix4fv(this.addr,!1,t),Hn(i,t)}else{if(Bn(i,s))return;Kx.set(s),r.uniformMatrix4fv(this.addr,!1,Kx),Hn(i,s)}}function I2(r,t){const i=this.cache;i[0]!==t&&(r.uniform1i(this.addr,t),i[0]=t)}function z2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Bn(i,t))return;r.uniform2iv(this.addr,t),Hn(i,t)}}function F2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Bn(i,t))return;r.uniform3iv(this.addr,t),Hn(i,t)}}function B2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Bn(i,t))return;r.uniform4iv(this.addr,t),Hn(i,t)}}function H2(r,t){const i=this.cache;i[0]!==t&&(r.uniform1ui(this.addr,t),i[0]=t)}function G2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Bn(i,t))return;r.uniform2uiv(this.addr,t),Hn(i,t)}}function V2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Bn(i,t))return;r.uniform3uiv(this.addr,t),Hn(i,t)}}function k2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Bn(i,t))return;r.uniform4uiv(this.addr,t),Hn(i,t)}}function Cf(r){return r.version===0&&(r.compareFunction=zS,r.needsUpdate=!0),r}function X2(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let u;this.type===r.SAMPLER_2D_SHADOW?u=Cf(rM):u=sM,i.setTexture2D(t||u,l)}function W2(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||uM,l)}function Y2(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let u;this.type===r.SAMPLER_CUBE_SHADOW?u=Cf(oM):u=cM,i.setTextureCube(t||u,l)}function q2(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||lM,l)}function Z2(r){switch(r){case 5126:return C2;case 35664:return D2;case 35665:return N2;case 35666:return U2;case 35674:return L2;case 35675:return O2;case 35676:return P2;case 5124:case 35670:return I2;case 35667:case 35671:return z2;case 35668:case 35672:return F2;case 35669:case 35673:return B2;case 5125:return H2;case 36294:return G2;case 36295:return V2;case 36296:return k2;case 35678:case 36198:case 36298:case 36306:case 35682:return X2;case 35679:case 36299:case 36307:return W2;case 35680:case 36300:case 36308:case 36293:return Y2;case 36289:case 36303:case 36311:case 36292:return q2}}function j2(r,t){r.uniform1fv(this.addr,t)}function K2(r,t){const i=Go(t,this.size,2);r.uniform2fv(this.addr,i)}function Q2(r,t){const i=Go(t,this.size,3);r.uniform3fv(this.addr,i)}function J2(r,t){const i=Go(t,this.size,4);r.uniform4fv(this.addr,i)}function $2(r,t){const i=Go(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function tw(r,t){const i=Go(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function ew(r,t){const i=Go(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function nw(r,t){r.uniform1iv(this.addr,t)}function iw(r,t){r.uniform2iv(this.addr,t)}function aw(r,t){r.uniform3iv(this.addr,t)}function sw(r,t){r.uniform4iv(this.addr,t)}function rw(r,t){r.uniform1uiv(this.addr,t)}function ow(r,t){r.uniform2uiv(this.addr,t)}function lw(r,t){r.uniform3uiv(this.addr,t)}function uw(r,t){r.uniform4uiv(this.addr,t)}function cw(r,t,i){const s=this.cache,l=t.length,u=Rf(i,l);Bn(s,u)||(r.uniform1iv(this.addr,u),Hn(s,u));let h;this.type===r.SAMPLER_2D_SHADOW?h=Cf(rM):h=sM;for(let d=0;d!==l;++d)i.setTexture2D(t[d]||h,u[d])}function fw(r,t,i){const s=this.cache,l=t.length,u=Rf(i,l);Bn(s,u)||(r.uniform1iv(this.addr,u),Hn(s,u));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||uM,u[h])}function hw(r,t,i){const s=this.cache,l=t.length,u=Rf(i,l);Bn(s,u)||(r.uniform1iv(this.addr,u),Hn(s,u));let h;this.type===r.SAMPLER_CUBE_SHADOW?h=Cf(oM):h=cM;for(let d=0;d!==l;++d)i.setTextureCube(t[d]||h,u[d])}function dw(r,t,i){const s=this.cache,l=t.length,u=Rf(i,l);Bn(s,u)||(r.uniform1iv(this.addr,u),Hn(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||lM,u[h])}function pw(r){switch(r){case 5126:return j2;case 35664:return K2;case 35665:return Q2;case 35666:return J2;case 35674:return $2;case 35675:return tw;case 35676:return ew;case 5124:case 35670:return nw;case 35667:case 35671:return iw;case 35668:case 35672:return aw;case 35669:case 35673:return sw;case 5125:return rw;case 36294:return ow;case 36295:return lw;case 36296:return uw;case 35678:case 36198:case 36298:case 36306:case 35682:return cw;case 35679:case 36299:case 36307:return fw;case 35680:case 36300:case 36308:case 36293:return hw;case 36289:case 36303:case 36311:case 36292:return dw}}class mw{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=Z2(i.type)}}class gw{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=pw(i.type)}}class vw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(t,i[d.id],s)}}}const Np=/(\w+)(\])?(\[|\.)?/g;function $x(r,t){r.seq.push(t),r.map[t.id]=t}function _w(r,t,i){const s=r.name,l=s.length;for(Np.lastIndex=0;;){const u=Np.exec(s),h=Np.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){$x(i,m===void 0?new mw(d,r,t):new gw(d,r,t));break}else{let g=i.map[d];g===void 0&&(g=new vw(d),$x(i,g)),i=g}}}class cf{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=t.getActiveUniform(i,h),p=t.getUniformLocation(i,d.name);_w(d,p,this)}const l=[],u=[];for(const h of this.seq)h.type===t.SAMPLER_2D_SHADOW||h.type===t.SAMPLER_CUBE_SHADOW||h.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(h):u.push(h);l.length>0&&(this.seq=l.concat(u))}setValue(t,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],p=s[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,u=t.length;l!==u;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function tS(r,t,i){const s=r.createShader(t);return r.shaderSource(s,i),r.compileShader(s),s}const xw=37297;let Sw=0;function Mw(r,t){const i=r.split(`
`),s=[],l=Math.max(t-6,0),u=Math.min(t+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const eS=new _e;function yw(r){Be._getMatrix(eS,Be.workingColorSpace,r);const t=`mat3( ${eS.elements.map(i=>i.toFixed(4))} )`;switch(Be.getTransfer(r)){case gf:return[t,"LinearTransferOETF"];case tn:return[t,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function nS(r,t,i){const s=r.getShaderParameter(t,r.COMPILE_STATUS),u=(r.getShaderInfoLog(t)||"").trim();if(s&&u==="")return"";const h=/ERROR: 0:(\d+)/.exec(u);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+u+`

`+Mw(r.getShaderSource(t),d)}else return u}function bw(r,t){const i=yw(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Ew={[wm]:"Linear",[Rm]:"Reinhard",[Cm]:"Cineon",[Ef]:"ACESFilmic",[Nm]:"AgX",[Um]:"Neutral",[Dm]:"Custom"};function Tw(r,t){const i=Ew[t];return i===void 0?(ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Jc=new Q;function Aw(){Be.getLuminanceCoefficients(Jc);const r=Jc.x.toFixed(4),t=Jc.y.toFixed(4),i=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ww(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ql).join(`
`)}function Rw(r){const t=[];for(const i in r){const s=r[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function Cw(r,t){const i={},s=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=r.getActiveAttrib(t,l),h=u.name;let d=1;u.type===r.FLOAT_MAT2&&(d=2),u.type===r.FLOAT_MAT3&&(d=3),u.type===r.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:r.getAttribLocation(t,h),locationSize:d}}return i}function ql(r){return r!==""}function iS(r,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function aS(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Dw=/^[ \t]*#include +<([\w\d./]+)>/gm;function bm(r){return r.replace(Dw,Nw)}function Nw(r,t){const i=Ae[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bm(i)}const Uw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sS(r){return r.replace(Uw,Lw)}function Lw(r,t,i,s){let l="";for(let u=parseInt(t);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function rS(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Ow={[nf]:"SHADOWMAP_TYPE_PCF",[Yl]:"SHADOWMAP_TYPE_VSM"};function Pw(r){return Ow[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Iw={[Kl]:"ENVMAP_MODE_REFRACTION"};function zw(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Iw[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Fw={[AS]:"ENVMAP_BLENDING_MULTIPLY",[AE]:"ENVMAP_BLENDING_MIX",[wE]:"ENVMAP_BLENDING_ADD"};function Bw(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Fw[r.combine]||"ENVMAP_BLENDING_NONE"}function Hw(r,t,i,s){const l=r.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=Pw(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=zw(i),g=Bw(i),_=ww(i),x=Rw(u),E=l.createProgram();let T,y,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(T=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x].filter(ql).join(`
`),T.length>0&&(T+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x].filter(ql).join(`
`),y.length>0&&(y+=`
`)):(T=[rS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ql).join(`
`),y=[rS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ts?"#define TONE_MAPPING":"",i.toneMapping!==ts?Ae.tonemapping_pars_fragment:"",i.toneMapping!==ts?Tw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,bw("linearToOutputTexel",i.outputColorSpace),Aw(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ql).join(`
`)),h=bm(h),h=iS(h,i),h=aS(h,i),d=bm(d),d=iS(d,i),d=aS(d,i),h=sS(h),d=sS(d),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,T=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,y=["#define varying in",i.glslVersion===_x?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===_x?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const R=M+T+h,O=M+y+d,D=tS(l,l.VERTEX_SHADER,R),z=tS(l,l.FRAGMENT_SHADER,O);l.attachShader(E,D),l.attachShader(E,z),i.index0AttributeName!==void 0?l.bindAttribLocation(E,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(E,0,"position"),l.linkProgram(E);function L(B){if(r.debug.checkShaderErrors){const V=l.getProgramInfoLog(E)||"",Z=l.getShaderInfoLog(D)||"",ht=l.getShaderInfoLog(z)||"",P=V.trim(),et=Z.trim(),k=ht.trim();let G=!0,st=!0;if(l.getProgramParameter(E,l.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,E,D,z);else{const K=nS(l,D,"vertex"),J=nS(l,z,"fragment");Ye("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(E,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+P+`
`+K+`
`+J)}else P!==""?ge("WebGLProgram: Program Info Log:",P):(et===""||k==="")&&(st=!1);st&&(B.diagnostics={runnable:G,programLog:P,vertexShader:{log:et,prefix:T},fragmentShader:{log:k,prefix:y}})}l.deleteShader(D),l.deleteShader(z),b=new cf(l,E),U=Cw(l,E)}let b;this.getUniforms=function(){return b===void 0&&L(this),b};let U;this.getAttributes=function(){return U===void 0&&L(this),U};let X=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=l.getProgramParameter(E,xw)),X},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(E),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Sw++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=D,this.fragmentShader=z,this}let Gw=0;class Vw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new kw(t),i.set(t,s)),s}}class kw{constructor(t){this.id=Gw++,this.code=t,this.usedTimes=0}}function Xw(r){return r===Mr||r===df||r===pf}function Ww(r,t,i,s,l,u){const h=new kS,d=new Vw,p=new Set,m=[],v=new Map,g=s.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return p.add(b),b===0?"uv":`uv${b}`}function E(b,U,X,B,V,Z){const ht=B.fog,P=V.geometry,et=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,G=t.get(b.envMap||et,k),st=_[b.type];let K=s.precision;b.precision!==null&&(K=s.getMaxPrecision(b.precision),K!==b.precision&&ge("WebGLProgram.getParameters:",b.precision,"not supported, using",K,"instead."));const J=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,rt=J!==void 0?J.length:0;let St=0;P.morphAttributes.position!==void 0&&(St=1),P.morphAttributes.normal!==void 0&&(St=2),P.morphAttributes.color!==void 0&&(St=3);let kt,N,q,vt;if(st){const pt=Ra[st];kt=pt.vertexShader,N=pt.fragmentShader}else{kt=b.vertexShader,N=b.fragmentShader;const pt=d.getVertexShaderStage(b),Ct=d.getFragmentShaderStage(b);d.update(b,pt,Ct),q=pt.id,vt=Ct.id}const Mt=r.getRenderTarget(),Rt=r.state.buffers.depth.getReversed(),Lt=V.isInstancedMesh===!0,Jt=V.isBatchedMesh===!0,bt=!!b.map,Pt=!!b.matcap,oe=!!G,ce=oe&&G.isPMREMTexture===!0,be=!!b.aoMap,fe=!!b.lightMap,xe=!!b.bumpMap&&b.wireframe===!1,Xt=!!b.normalMap,Ne=!!b.displacementMap,we=!!b.emissiveMap,Ke=!!b.metalnessMap,Qe=!!b.roughnessMap,gn=b.anisotropy>0,j=b.clearcoat>0,dn=b.diffuseRoughness>0,De=b.dispersion>0,Ie=b.retroreflectivity>0,It=b.iridescence>0,ke=b.sheen>0,re=b.transmission>0,he=gn&&!!b.anisotropyMap,I=j&&!!b.clearcoatMap,A=j&&!!b.clearcoatNormalMap,ot=j&&!!b.clearcoatRoughnessMap,Nt=dn&&!!b.diffuseRoughnessMap,_t=It&&!!b.iridescenceMap,zt=It&&!!b.iridescenceThicknessMap,Ft=ke&&!!b.sheenColorMap,mt=ke&&!!b.sheenRoughnessMap,Et=!!b.specularMap,Bt=!!b.specularColorMap,H=!!b.specularIntensityMap,yt=re&&!!b.transmissionMap,xt=re&&!!b.thicknessMap,Ht=!!b.gradientMap,Ot=!!b.alphaMap,wt=b.alphaTest>0,ee=!!b.alphaHash,ue=!!b.extensions;let Dt=ts;b.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(Dt=r.toneMapping);const Kt=ce?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,tt={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:kt,fragmentShader:N,defines:b.defines,customVertexShaderID:q,customFragmentShaderID:vt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:K,batching:Jt,batchingColor:Jt&&V._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&V.instanceColor!==null,instancingMorph:Lt&&V.morphTexture!==null,outputColorSpace:Mt===null?r.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:bt,matcap:Pt,envMap:oe,envMapMode:oe&&G.mapping,envMapPMREM:ce,envMapMaxLod:ce?Kt.length-1:null,envMapSize:ce?Kt[0].width:null,aoMap:be,lightMap:fe,bumpMap:xe,normalMap:Xt,displacementMap:Ne,emissiveMap:we,normalMapObjectSpace:Xt&&b.normalMapType===DE,normalMapTangentSpace:Xt&&b.normalMapType===vx,packedNormalMap:Xt&&b.normalMapType===vx&&Xw(b.normalMap.format),metalnessMap:Ke,roughnessMap:Qe,anisotropy:gn,anisotropyMap:he,clearcoat:j,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:ot,diffuseRoughness:dn,diffuseRoughnessMap:Nt,dispersion:De,retroreflection:Ie,iridescence:It,iridescenceMap:_t,iridescenceThicknessMap:zt,sheen:ke,sheenColorMap:Ft,sheenRoughnessMap:mt,specularMap:Et,specularColorMap:Bt,specularIntensityMap:H,transmission:re,transmissionMap:yt,thicknessMap:xt,gradientMap:Ht,opaque:b.transparent===!1&&b.blending===vr&&b.alphaToCoverage===!1,alphaMap:Ot,alphaTest:wt,alphaHash:ee,combine:b.combine,mapUv:bt&&x(b.map.channel),aoMapUv:be&&x(b.aoMap.channel),lightMapUv:fe&&x(b.lightMap.channel),bumpMapUv:xe&&x(b.bumpMap.channel),normalMapUv:Xt&&x(b.normalMap.channel),displacementMapUv:Ne&&x(b.displacementMap.channel),emissiveMapUv:we&&x(b.emissiveMap.channel),metalnessMapUv:Ke&&x(b.metalnessMap.channel),roughnessMapUv:Qe&&x(b.roughnessMap.channel),anisotropyMapUv:he&&x(b.anisotropyMap.channel),clearcoatMapUv:I&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:A&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Nt&&x(b.diffuseRoughnessMap.channel),iridescenceMapUv:_t&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:mt&&x(b.sheenRoughnessMap.channel),specularMapUv:Et&&x(b.specularMap.channel),specularColorMapUv:Bt&&x(b.specularColorMap.channel),specularIntensityMapUv:H&&x(b.specularIntensityMap.channel),transmissionMapUv:yt&&x(b.transmissionMap.channel),thicknessMapUv:xt&&x(b.thicknessMap.channel),alphaMapUv:Ot&&x(b.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Xt||gn),vertexNormals:!!P.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!P.attributes.uv&&(bt||Ot),fog:!!ht,useFog:b.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||P.attributes.normal===void 0&&Xt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Rt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:St,numSunLights:U.sun.length,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numSunLightShadows:U.sunShadowMap.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numLightProbeGrids:Z.filter(pt=>pt.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&X.length>0,shadowMapType:r.shadowMap.type,toneMapping:Dt,decodeVideoTexture:bt&&b.map.isVideoTexture===!0&&Be.getTransfer(b.map.colorSpace)===tn,decodeVideoTextureEmissive:we&&b.emissiveMap.isVideoTexture===!0&&Be.getTransfer(b.emissiveMap.colorSpace)===tn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===yi,flipSided:b.side===bi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ue&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&b.extensions.multiDraw===!0||Jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return tt.vertexUv1s=p.has(1),tt.vertexUv2s=p.has(2),tt.vertexUv3s=p.has(3),p.clear(),tt}function T(b){const U=[];if(b.shaderID?U.push(b.shaderID):(U.push(b.customVertexShaderID),U.push(b.customFragmentShaderID)),b.defines!==void 0)for(const X in b.defines)U.push(X),U.push(b.defines[X]);return b.isRawShaderMaterial===!1&&(y(U,b),M(U,b),U.push(r.outputColorSpace)),U.push(b.customProgramCacheKey),U.join()}function y(b,U){b.push(U.precision),b.push(U.outputColorSpace),b.push(U.envMapMode),b.push(U.envMapPMREM),b.push(U.envMapMaxLod),b.push(U.envMapSize),b.push(U.mapUv),b.push(U.alphaMapUv),b.push(U.lightMapUv),b.push(U.aoMapUv),b.push(U.bumpMapUv),b.push(U.normalMapUv),b.push(U.displacementMapUv),b.push(U.emissiveMapUv),b.push(U.metalnessMapUv),b.push(U.roughnessMapUv),b.push(U.anisotropyMapUv),b.push(U.clearcoatMapUv),b.push(U.clearcoatNormalMapUv),b.push(U.clearcoatRoughnessMapUv),b.push(U.diffuseRoughnessMapUv),b.push(U.iridescenceMapUv),b.push(U.iridescenceThicknessMapUv),b.push(U.sheenColorMapUv),b.push(U.sheenRoughnessMapUv),b.push(U.specularMapUv),b.push(U.specularColorMapUv),b.push(U.specularIntensityMapUv),b.push(U.transmissionMapUv),b.push(U.thicknessMapUv),b.push(U.combine),b.push(U.fogExp2),b.push(U.sizeAttenuation),b.push(U.morphTargetsCount),b.push(U.numSunLights),b.push(U.numDirLights),b.push(U.numPointLights),b.push(U.numSpotLights),b.push(U.numSpotLightMaps),b.push(U.numHemiLights),b.push(U.numRectAreaLights),b.push(U.numSunLightShadows),b.push(U.numDirLightShadows),b.push(U.numPointLightShadows),b.push(U.numSpotLightShadows),b.push(U.numSpotLightShadowsWithMaps),b.push(U.numLightProbes),b.push(U.numLightProbeGrids),b.push(U.shadowMapType),b.push(U.toneMapping),b.push(U.numClippingPlanes),b.push(U.numClipIntersection),b.push(U.depthPacking)}function M(b,U){h.disableAll(),U.instancing&&h.enable(0),U.instancingColor&&h.enable(1),U.instancingMorph&&h.enable(2),U.matcap&&h.enable(3),U.envMap&&h.enable(4),U.normalMapObjectSpace&&h.enable(5),U.normalMapTangentSpace&&h.enable(6),U.clearcoat&&h.enable(7),U.iridescence&&h.enable(8),U.alphaTest&&h.enable(9),U.vertexColors&&h.enable(10),U.vertexAlphas&&h.enable(11),U.vertexUv1s&&h.enable(12),U.vertexUv2s&&h.enable(13),U.vertexUv3s&&h.enable(14),U.vertexTangents&&h.enable(15),U.anisotropy&&h.enable(16),U.alphaHash&&h.enable(17),U.batching&&h.enable(18),U.dispersion&&h.enable(19),U.retroreflection&&h.enable(24),U.diffuseRoughness&&h.enable(25),U.batchingColor&&h.enable(20),U.gradientMap&&h.enable(21),U.packedNormalMap&&h.enable(22),U.vertexNormals&&h.enable(23),b.push(h.mask),h.disableAll(),U.fog&&h.enable(0),U.useFog&&h.enable(1),U.flatShading&&h.enable(2),U.logarithmicDepthBuffer&&h.enable(3),U.reversedDepthBuffer&&h.enable(4),U.skinning&&h.enable(5),U.morphTargets&&h.enable(6),U.morphNormals&&h.enable(7),U.morphColors&&h.enable(8),U.premultipliedAlpha&&h.enable(9),U.shadowMapEnabled&&h.enable(10),U.doubleSided&&h.enable(11),U.flipSided&&h.enable(12),U.useDepthPacking&&h.enable(13),U.dithering&&h.enable(14),U.transmission&&h.enable(15),U.sheen&&h.enable(16),U.opaque&&h.enable(17),U.pointsUvs&&h.enable(18),U.decodeVideoTexture&&h.enable(19),U.decodeVideoTextureEmissive&&h.enable(20),U.alphaToCoverage&&h.enable(21),U.numLightProbeGrids>0&&h.enable(22),U.hasPositionAttribute&&h.enable(23),b.push(h.mask)}function R(b){const U=_[b.type];let X;if(U){const B=Ra[U];X=$l.clone(B.uniforms)}else X=b.uniforms;return X}function O(b,U){let X=v.get(U);return X!==void 0?++X.usedTimes:(X=new Hw(r,U,b,l),m.push(X),v.set(U,X)),X}function D(b){if(--b.usedTimes===0){const U=m.indexOf(b);m[U]=m[m.length-1],m.pop(),v.delete(b.cacheKey),b.destroy()}}function z(b){d.remove(b)}function L(){d.dispose()}return{getParameters:E,getProgramCacheKey:T,getUniforms:R,acquireProgram:O,releaseProgram:D,releaseShaderCache:z,programs:m,dispose:L}}function Yw(){let r=new WeakMap;function t(h){return r.has(h)}function i(h){let d=r.get(h);return d===void 0&&(d={},r.set(h,d)),d}function s(h){r.delete(h)}function l(h,d,p){r.get(h)[d]=p}function u(){r=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:u}}function qw(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function oS(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function lS(){const r=[];let t=0;const i=[],s=[],l=[];function u(){t=0,i.length=0,s.length=0,l.length=0}function h(_){let x=0;return _.isInstancedMesh&&(x+=2),_.isSkinnedMesh&&(x+=1),x}function d(_,x,E,T,y,M){let R=r[t];return R===void 0?(R={id:_.id,object:_,geometry:x,material:E,materialVariant:h(_),groupOrder:T,renderOrder:_.renderOrder,z:y,group:M},r[t]=R):(R.id=_.id,R.object=_,R.geometry=x,R.material=E,R.materialVariant=h(_),R.groupOrder=T,R.renderOrder=_.renderOrder,R.z=y,R.group=M),t++,R}function p(_,x,E,T,y,M,R){R.reversedDepth===!0&&(y=-y);const O=d(_,x,E,T,y,M);E.transmission>0?s.push(O):E.transparent===!0?l.push(O):i.push(O)}function m(_,x,E,T,y,M){const R=d(_,x,E,T,y,M);E.transmission>0?s.unshift(R):E.transparent===!0?l.unshift(R):i.unshift(R)}function v(_,x){i.length>1&&i.sort(_||qw),s.length>1&&s.sort(x||oS),l.length>1&&l.sort(x||oS)}function g(){for(let _=t,x=r.length;_<x;_++){const E=r[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:p,unshift:m,finish:g,sort:v}}function Zw(){let r=new WeakMap;function t(s,l){const u=r.get(s);let h;return u===void 0?(h=new lS,r.set(s,[h])):l>=u.length?(h=new lS,u.push(h)):h=u[l],h}function i(){r=new WeakMap}return{get:t,dispose:i}}function jw(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new Q,color:new Se};break;case"SpotLight":i={position:new Q,direction:new Q,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Q,color:new Se,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Q,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":i={color:new Se,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return r[t.id]=i,i}}}function Kw(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=i,i}}}let Qw=0;function Jw(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function $w(r){const t=new jw,i=Kw(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new Q);const l=new Q,u=new Sn,h=new Sn;function d(m){let v=0,g=0,_=0;for(let Z=0;Z<9;Z++)s.probe[Z].set(0,0,0);let x=0,E=0,T=0,y=0,M=0,R=0,O=0,D=0,z=0,L=0,b=0,U=0,X=0,B=0;m.sort(Jw);for(let Z=0,ht=m.length;Z<ht;Z++){const P=m[Z],et=P.color,k=P.intensity,G=P.distance;let st=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Mr?st=P.shadow.map.texture:st=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)v+=et.r*k,g+=et.g*k,_+=et.b*k;else if(P.isLightProbe){for(let K=0;K<9;K++)s.probe[K].addScaledVector(P.sh.coefficients[K],k);B++}else if(P.isSunLight){const K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,rt=i.get(P);rt.shadowIntensity=J.intensity,rt.shadowBias=J.bias,rt.shadowNormalBias=J.normalBias,rt.shadowRadius=J.radius,rt.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),s.sunShadow[E]=rt,s.sunShadowMap[E]=st;const St=J.getViewportCount();for(let kt=0;kt<St;kt++)s.sunShadowMatrix[T+kt]=J.getMatrix(kt),s.sunShadowCascade[T+kt]=J._cascadeData[kt];T+=St,E++}s.sun[x]=K,x++}else if(P.isDirectionalLight){const K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,rt=i.get(P);rt.shadowIntensity=J.intensity,rt.shadowBias=J.bias,rt.shadowNormalBias=J.normalBias,rt.shadowRadius=J.radius,rt.shadowMapSize=J.mapSize,s.directionalShadow[y]=rt,s.directionalShadowMap[y]=st,s.directionalShadowMatrix[y]=P.shadow.matrix,z++}s.directional[y]=K,y++}else if(P.isSpotLight){const K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(et).multiplyScalar(k),K.distance=G,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,s.spot[R]=K;const J=P.shadow;if(P.map&&(s.spotLightMap[U]=P.map,U++,J.updateMatrices(P),P.castShadow&&X++),s.spotLightMatrix[R]=J.matrix,P.castShadow){const rt=i.get(P);rt.shadowIntensity=J.intensity,rt.shadowBias=J.bias,rt.shadowNormalBias=J.normalBias,rt.shadowRadius=J.radius,rt.shadowMapSize=J.mapSize,s.spotShadow[R]=rt,s.spotShadowMap[R]=st,b++}R++}else if(P.isRectAreaLight){const K=t.get(P);K.color.copy(et).multiplyScalar(k),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),s.rectArea[O]=K,O++}else if(P.isPointLight){const K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){const J=P.shadow,rt=i.get(P);rt.shadowIntensity=J.intensity,rt.shadowBias=J.bias,rt.shadowNormalBias=J.normalBias,rt.shadowRadius=J.radius,rt.shadowMapSize=J.mapSize,rt.shadowCameraNear=J.camera.near,rt.shadowCameraFar=J.camera.far,s.pointShadow[M]=rt,s.pointShadowMap[M]=st,s.pointShadowMatrix[M]=P.shadow.matrix,L++}s.point[M]=K,M++}else if(P.isHemisphereLight){const K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(k),K.groundColor.copy(P.groundColor).multiplyScalar(k),s.hemi[D]=K,D++}}O>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Zt.LTC_FLOAT_1,s.rectAreaLTC2=Zt.LTC_FLOAT_2):(s.rectAreaLTC1=Zt.LTC_HALF_1,s.rectAreaLTC2=Zt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=g,s.ambient[2]=_;const V=s.hash;(V.sunLength!==x||V.directionalLength!==y||V.pointLength!==M||V.spotLength!==R||V.rectAreaLength!==O||V.hemiLength!==D||V.numSunShadows!==E||V.numDirectionalShadows!==z||V.numPointShadows!==L||V.numSpotShadows!==b||V.numSpotMaps!==U||V.numLightProbes!==B)&&(s.sun.length=x,s.directional.length=y,s.spot.length=R,s.rectArea.length=O,s.point.length=M,s.hemi.length=D,s.sunShadow.length=E,s.sunShadowMap.length=E,s.sunShadowMatrix.length=T,s.sunShadowCascade.length=T,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.directionalShadowMatrix.length=z,s.pointShadow.length=L,s.pointShadowMap.length=L,s.pointShadowMatrix.length=L,s.spotShadow.length=b,s.spotShadowMap.length=b,s.spotLightMatrix.length=b+U-X,s.spotLightMap.length=U,s.numSpotLightShadowsWithMaps=X,s.numLightProbes=B,V.sunLength=x,V.directionalLength=y,V.pointLength=M,V.spotLength=R,V.rectAreaLength=O,V.hemiLength=D,V.numSunShadows=E,V.numDirectionalShadows=z,V.numPointShadows=L,V.numSpotShadows=b,V.numSpotMaps=U,V.numLightProbes=B,s.version=Qw++)}function p(m,v){let g=0,_=0,x=0,E=0,T=0,y=0;const M=v.matrixWorldInverse;for(let R=0,O=m.length;R<O;R++){const D=m[R];if(D.isSunLight){const z=s.sun[g];z.direction.setFromMatrixPosition(D.matrixWorld),z.direction.transformDirection(M),g++}else if(D.isDirectionalLight){const z=s.directional[_];z.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(M),_++}else if(D.isSpotLight){const z=s.spot[E];z.position.setFromMatrixPosition(D.matrixWorld),z.position.applyMatrix4(M),z.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(M),E++}else if(D.isRectAreaLight){const z=s.rectArea[T];z.position.setFromMatrixPosition(D.matrixWorld),z.position.applyMatrix4(M),h.identity(),u.copy(D.matrixWorld),u.premultiply(M),h.extractRotation(u),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),z.halfWidth.applyMatrix4(h),z.halfHeight.applyMatrix4(h),T++}else if(D.isPointLight){const z=s.point[x];z.position.setFromMatrixPosition(D.matrixWorld),z.position.applyMatrix4(M),x++}else if(D.isHemisphereLight){const z=s.hemi[y];z.direction.setFromMatrixPosition(D.matrixWorld),z.direction.transformDirection(M),y++}}}return{setup:d,setupView:p,state:s}}function uS(r){const t=new $w(r),i=[],s=[],l=[];function u(g){v.camera=g,i.length=0,s.length=0,l.length=0}function h(g){g.isLightProbeGrid?l.push(g):i.push(g)}function d(g){s.push(g)}function p(){t.setup(i),l.sort((g,_)=>g.priority-_.priority||g.id-_.id)}function m(g){t.setupView(i,g)}const v={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:v,setupLights:p,setupLightsView:m,pushLight:h,pushShadow:d}}function tR(r){let t=new WeakMap;function i(l,u=0){const h=t.get(l);let d;return h===void 0?(d=new uS(r),t.set(l,[d])):u>=h.length?(d=new uS(r),h.push(d)):d=h[u],d}function s(){t=new WeakMap}return{get:i,dispose:s}}const eR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,iR=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],aR=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],cS=new Sn,kl=new Q,Up=new Q;function sR(r,t,i){let s=new Mf;const l=new se,u=new se,h=new Tn,d=new _1,p=new x1,m={},v=i.maxTextureSize,g={[Sr]:bi,[bi]:Sr,[yi]:yi},_=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:eR,fragmentShader:nR}),x=_.clone();x.defines.HORIZONTAL_PASS=1;const E=new wn;E.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new di(E,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nf;let M=this.type;this.render=function(L,b,U){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||L.length===0)return;this.type===oE&&(ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nf);const X=r.getRenderTarget(),B=r.getActiveCubeFace(),V=r.getActiveMipmapLevel(),Z=r.state;Z.setBlending(gr),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const ht=M!==this.type;ht&&b.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(et=>et.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,et=L.length;P<et;P++){const k=L[P],G=k.shadow;if(G===void 0){ge("WebGLShadowMap:",k,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;l.copy(G.mapSize);const st=G.getFrameExtents();l.multiply(st),u.copy(G.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(u.x=Math.floor(v/st.x),l.x=u.x*st.x,G.mapSize.x=u.x),l.y>v&&(u.y=Math.floor(v/st.y),l.y=u.y*st.y,G.mapSize.y=u.y));const K=r.state.buffers.depth.getReversed();if(G.camera._reversedDepth=K,G.map===null||ht===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Yl){if(k.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ti(l.x,l.y,{format:Mr,type:Ei,minFilter:On,magFilter:On,generateMipmaps:!1}),G.map.texture.name=k.name+".shadowMap",G.map.depthTexture=new Io(l.x,l.y,Da),G.map.depthTexture.name=k.name+".shadowMapDepth",G.map.depthTexture.format=Bs,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ei,G.map.depthTexture.magFilter=ei}else k.isPointLight?(G.map=new Xm(l.x),G.map.depthTexture=new jS(l.x,Ua)):(G.map=new Ti(l.x,l.y),G.map.depthTexture=new Io(l.x,l.y,Ua)),G.map.depthTexture.name=k.name+".shadowMap",G.map.depthTexture.format=Bs,this.type===nf?(G.map.depthTexture.compareFunction=K?IS:PS,G.map.depthTexture.minFilter=On,G.map.depthTexture.magFilter=On):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ei,G.map.depthTexture.magFilter=ei);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==l.x||G.map.height!==l.y)&&G.map.setSize(l.x,l.y);const J=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();k.isPointLight!==!0&&G.updateMatrices(k,U);const rt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:U.layers;for(let St=0;St<J;St++){const kt=G.getCamera(St);if(k.isPointLight){const N=G.camera,q=G.matrix,vt=k.distance||N.far;vt!==N.far&&(N.far=vt,N.updateProjectionMatrix()),kl.setFromMatrixPosition(k.matrixWorld),N.position.copy(kl),Up.copy(N.position),Up.add(iR[St]),N.up.copy(aR[St]),N.lookAt(Up),N.updateMatrixWorld(),q.makeTranslation(-kl.x,-kl.y,-kl.z),cS.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),G._frustum.setFromProjectionMatrix(cS,N.coordinateSystem,N.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,St),r.clear();else{St===0&&(r.setRenderTarget(G.map),r.clear());const N=G.getViewport(St);h.set(u.x*N.x,u.y*N.y,u.x*N.z,u.y*N.w),Z.viewport(h)}s=G.getFrustum(St),D(b,U,kt,k,rt,this.type)}G.isPointLightShadow!==!0&&this.type===Yl&&R(G,U),G.needsUpdate=!1}M=this.type,y.needsUpdate=!1,r.setRenderTarget(X,B,V)};function R(L,b){const U=t.update(T);_.defines.VSM_SAMPLES!==L.blurSamples&&(_.defines.VSM_SAMPLES=L.blurSamples,x.defines.VSM_SAMPLES=L.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),L.mapPass===null?L.mapPass=new Ti(l.x,l.y,{format:Mr,type:Ei}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),_.uniforms.shadow_pass.value=L.map.depthTexture,_.uniforms.resolution.value.set(L.map.width,L.map.height),_.uniforms.radius.value=L.radius,r.setRenderTarget(L.mapPass),r.clear(),r.renderBufferDirect(b,null,U,_,T,null),x.uniforms.shadow_pass.value=L.mapPass.texture,x.uniforms.resolution.value.set(L.map.width,L.map.height),x.uniforms.radius.value=L.radius,r.setRenderTarget(L.map),r.clear(),r.renderBufferDirect(b,null,U,x,T,null)}function O(L,b,U,X){let B=null;const V=U.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(V!==void 0)B=V;else if(B=U.isPointLight===!0?p:d,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const Z=B.uuid,ht=b.uuid;let P=m[Z];P===void 0&&(P={},m[Z]=P);let et=P[ht];et===void 0&&(et=B.clone(),P[ht]=et,b.addEventListener("dispose",z)),B=et}if(B.visible=b.visible,B.wireframe=b.wireframe,X===Yl?B.side=b.shadowSide!==null?b.shadowSide:b.side:B.side=b.shadowSide!==null?b.shadowSide:g[b.side],B.alphaMap=b.alphaMap,B.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,B.map=b.map,B.clipShadows=b.clipShadows,B.clippingPlanes=b.clippingPlanes,B.clipIntersection=b.clipIntersection,B.displacementMap=b.displacementMap,B.displacementScale=b.displacementScale,B.displacementBias=b.displacementBias,B.wireframeLinewidth=b.wireframeLinewidth,B.linewidth=b.linewidth,U.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const Z=r.properties.get(B);Z.light=U}return B}function D(L,b,U,X,B,V){if(L.visible===!1)return;if(L.layers.test(B)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&V===Yl)&&(!L.frustumCulled||L.intersectsFrustum(s))){L.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,L.matrixWorld);const P=t.update(L),et=L.material;if(Array.isArray(et)){const k=P.groups;for(let G=0,st=k.length;G<st;G++){const K=k[G],J=et[K.materialIndex];if(J&&J.visible){const rt=O(L,J,X,V);L.onBeforeShadow(r,L,b,U,P,rt,K),r.renderBufferDirect(U,null,P,rt,L,K),L.onAfterShadow(r,L,b,U,P,rt,K)}}}else if(et.visible){const k=O(L,et,X,V);L.onBeforeShadow(r,L,b,U,P,k,null),r.renderBufferDirect(U,null,P,k,L,null),L.onAfterShadow(r,L,b,U,P,k,null)}}const ht=L.children;for(let P=0,et=ht.length;P<et;P++)D(ht[P],b,U,X,B,V)}function z(L){L.target.removeEventListener("dispose",z);for(const U in m){const X=m[U],B=L.target.uuid;B in X&&(X[B].dispose(),delete X[B])}}}function rR(r,t){function i(){let H=!1;const yt=new Tn;let xt=null;const Ht=new Tn(0,0,0,0);return{setMask:function(Ot){xt!==Ot&&!H&&(r.colorMask(Ot,Ot,Ot,Ot),xt=Ot)},setLocked:function(Ot){H=Ot},setClear:function(Ot,wt,ee,ue,Dt){Dt===!0&&(Ot*=ue,wt*=ue,ee*=ue),yt.set(Ot,wt,ee,ue),Ht.equals(yt)===!1&&(r.clearColor(Ot,wt,ee,ue),Ht.copy(yt))},reset:function(){H=!1,xt=null,Ht.set(-1,0,0,0)}}}function s(){let H=!1,yt=!1,xt=null,Ht=null,Ot=null;return{setReversed:function(wt){if(yt!==wt){const ee=t.get("EXT_clip_control");wt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),yt=wt;const ue=Ot;Ot=null,this.setClear(ue)}},getReversed:function(){return yt},setTest:function(wt){wt?Rt(r.DEPTH_TEST):Lt(r.DEPTH_TEST)},setMask:function(wt){xt!==wt&&!H&&(r.depthMask(wt),xt=wt)},setFunc:function(wt){if(yt&&(wt=HE[wt]),Ht!==wt){switch(wt){case Op:r.depthFunc(r.NEVER);break;case Pp:r.depthFunc(r.ALWAYS);break;case Ip:r.depthFunc(r.LESS);break;case jl:r.depthFunc(r.LEQUAL);break;case zp:r.depthFunc(r.EQUAL);break;case Fp:r.depthFunc(r.GEQUAL);break;case Bp:r.depthFunc(r.GREATER);break;case Hp:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ht=wt}},setLocked:function(wt){H=wt},setClear:function(wt){Ot!==wt&&(Ot=wt,yt&&(wt=1-wt),r.clearDepth(wt))},reset:function(){H=!1,xt=null,Ht=null,Ot=null,yt=!1}}}function l(){let H=!1,yt=null,xt=null,Ht=null,Ot=null,wt=null,ee=null,ue=null,Dt=null;return{setTest:function(Kt){H||(Kt?Rt(r.STENCIL_TEST):Lt(r.STENCIL_TEST))},setMask:function(Kt){yt!==Kt&&!H&&(r.stencilMask(Kt),yt=Kt)},setFunc:function(Kt,tt,pt){(xt!==Kt||Ht!==tt||Ot!==pt)&&(r.stencilFunc(Kt,tt,pt),xt=Kt,Ht=tt,Ot=pt)},setOp:function(Kt,tt,pt){(wt!==Kt||ee!==tt||ue!==pt)&&(r.stencilOp(Kt,tt,pt),wt=Kt,ee=tt,ue=pt)},setLocked:function(Kt){H=Kt},setClear:function(Kt){Dt!==Kt&&(r.clearStencil(Kt),Dt=Kt)},reset:function(){H=!1,yt=null,xt=null,Ht=null,Ot=null,wt=null,ee=null,ue=null,Dt=null}}}const u=new i,h=new s,d=new l;let p={};const m=new WeakMap;let v={},g={},_={},x=new WeakMap,E=[],T=null,y=!1,M=null,R=null,O=null,D=null,z=null,L=null,b=null,U=new Se(0,0,0),X=0,B=!1,V=null,Z=null,ht=null,P=null,et=null;const k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,st=0;const K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=st>=1):K.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=st>=2);let J=null,rt={};const St=r.getParameter(r.SCISSOR_BOX),kt=r.getParameter(r.VIEWPORT),N=new Tn().fromArray(St),q=new Tn().fromArray(kt);function vt(H,yt,xt,Ht){const Ot=new Uint8Array(4),wt=r.createTexture();r.bindTexture(H,wt),r.texParameteri(H,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(H,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ee=0;ee<xt;ee++)H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?r.texImage3D(yt,0,r.RGBA,1,1,Ht,0,r.RGBA,r.UNSIGNED_BYTE,Ot):r.texImage2D(yt+ee,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ot);return wt}const Mt={};Mt[r.TEXTURE_2D]=vt(r.TEXTURE_2D,r.TEXTURE_2D,1),Mt[r.TEXTURE_CUBE_MAP]=vt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[r.TEXTURE_2D_ARRAY]=vt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Mt[r.TEXTURE_3D]=vt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),Rt(r.DEPTH_TEST),h.setFunc(jl),xe(!1),Xt(px),Rt(r.CULL_FACE),be(gr);function Rt(H){v[H]!==!0&&(r.enable(H),v[H]=!0)}function Lt(H){v[H]!==!1&&(r.disable(H),v[H]=!1)}function Jt(H,yt){return _[H]!==yt?(r.bindFramebuffer(H,yt),_[H]=yt,H===r.DRAW_FRAMEBUFFER&&(_[r.FRAMEBUFFER]=yt),H===r.FRAMEBUFFER&&(_[r.DRAW_FRAMEBUFFER]=yt),!0):!1}function bt(H,yt){let xt=E,Ht=!1;if(H){xt=x.get(yt),xt===void 0&&(xt=[],x.set(yt,xt));const Ot=H.textures;if(xt.length!==Ot.length||xt[0]!==r.COLOR_ATTACHMENT0){for(let wt=0,ee=Ot.length;wt<ee;wt++)xt[wt]=r.COLOR_ATTACHMENT0+wt;xt.length=Ot.length,Ht=!0}}else xt[0]!==r.BACK&&(xt[0]=r.BACK,Ht=!0);Ht&&r.drawBuffers(xt)}function Pt(H){return T!==H?(r.useProgram(H),T=H,!0):!1}const oe={[Ro]:r.FUNC_ADD,[uE]:r.FUNC_SUBTRACT,[cE]:r.FUNC_REVERSE_SUBTRACT};oe[fE]=r.MIN,oe[hE]=r.MAX;const ce={[dE]:r.ZERO,[pE]:r.ONE,[mE]:r.SRC_COLOR,[ES]:r.SRC_ALPHA,[ME]:r.SRC_ALPHA_SATURATE,[xE]:r.DST_COLOR,[vE]:r.DST_ALPHA,[gE]:r.ONE_MINUS_SRC_COLOR,[TS]:r.ONE_MINUS_SRC_ALPHA,[SE]:r.ONE_MINUS_DST_COLOR,[_E]:r.ONE_MINUS_DST_ALPHA,[yE]:r.CONSTANT_COLOR,[bE]:r.ONE_MINUS_CONSTANT_COLOR,[EE]:r.CONSTANT_ALPHA,[TE]:r.ONE_MINUS_CONSTANT_ALPHA};function be(H,yt,xt,Ht,Ot,wt,ee,ue,Dt,Kt){if(H===gr){y===!0&&(Lt(r.BLEND),y=!1);return}if(y===!1&&(Rt(r.BLEND),y=!0),H!==lE){if(H!==M||Kt!==B){if((R!==Ro||z!==Ro)&&(r.blendEquation(r.FUNC_ADD),R=Ro,z=Ro),Kt)switch(H){case vr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ti:r.blendFunc(r.ONE,r.ONE);break;case mx:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case gx:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Ye("WebGLState: Invalid blending: ",H);break}else switch(H){case vr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ti:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case mx:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gx:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",H);break}O=null,D=null,L=null,b=null,U.set(0,0,0),X=0,M=H,B=Kt}return}Ot=Ot||yt,wt=wt||xt,ee=ee||Ht,(yt!==R||Ot!==z)&&(r.blendEquationSeparate(oe[yt],oe[Ot]),R=yt,z=Ot),(xt!==O||Ht!==D||wt!==L||ee!==b)&&(r.blendFuncSeparate(ce[xt],ce[Ht],ce[wt],ce[ee]),O=xt,D=Ht,L=wt,b=ee),(ue.equals(U)===!1||Dt!==X)&&(r.blendColor(ue.r,ue.g,ue.b,Dt),U.copy(ue),X=Dt),M=H,B=!1}function fe(H,yt){H.side===yi?Lt(r.CULL_FACE):Rt(r.CULL_FACE);let xt=H.side===bi;yt&&(xt=!xt),xe(xt),H.blending===vr&&H.transparent===!1?be(gr):be(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),h.setFunc(H.depthFunc),h.setTest(H.depthTest),h.setMask(H.depthWrite),u.setMask(H.colorWrite);const Ht=H.stencilWrite;d.setTest(Ht),Ht&&(d.setMask(H.stencilWriteMask),d.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),d.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),we(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Rt(r.SAMPLE_ALPHA_TO_COVERAGE):Lt(r.SAMPLE_ALPHA_TO_COVERAGE)}function xe(H){V!==H&&(H?r.frontFace(r.CW):r.frontFace(r.CCW),V=H)}function Xt(H){H!==sE?(Rt(r.CULL_FACE),H!==Z&&(H===px?r.cullFace(r.BACK):H===rE?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Lt(r.CULL_FACE),Z=H}function Ne(H){H!==ht&&(G&&r.lineWidth(H),ht=H)}function we(H,yt,xt){H?(Rt(r.POLYGON_OFFSET_FILL),(P!==yt||et!==xt)&&(P=yt,et=xt,h.getReversed()&&(yt=-yt,xt=-xt),r.polygonOffset(yt,xt))):Lt(r.POLYGON_OFFSET_FILL)}function Ke(H){H?Rt(r.SCISSOR_TEST):Lt(r.SCISSOR_TEST)}function Qe(H){H===void 0&&(H=r.TEXTURE0+k-1),J!==H&&(r.activeTexture(H),J=H)}function gn(H,yt,xt){xt===void 0&&(J===null?xt=r.TEXTURE0+k-1:xt=J);let Ht=rt[xt];Ht===void 0&&(Ht={type:void 0,texture:void 0},rt[xt]=Ht),(Ht.type!==H||Ht.texture!==yt)&&(J!==xt&&(r.activeTexture(xt),J=xt),r.bindTexture(H,yt||Mt[H]),Ht.type=H,Ht.texture=yt)}function j(){const H=rt[J];H!==void 0&&H.type!==void 0&&(r.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function dn(){try{r.compressedTexImage2D(...arguments)}catch(H){Ye("WebGLState:",H)}}function De(){try{r.compressedTexImage3D(...arguments)}catch(H){Ye("WebGLState:",H)}}function Ie(){try{r.texSubImage2D(...arguments)}catch(H){Ye("WebGLState:",H)}}function It(){try{r.texSubImage3D(...arguments)}catch(H){Ye("WebGLState:",H)}}function ke(){try{r.compressedTexSubImage2D(...arguments)}catch(H){Ye("WebGLState:",H)}}function re(){try{r.compressedTexSubImage3D(...arguments)}catch(H){Ye("WebGLState:",H)}}function he(){try{r.texStorage2D(...arguments)}catch(H){Ye("WebGLState:",H)}}function I(){try{r.texStorage3D(...arguments)}catch(H){Ye("WebGLState:",H)}}function A(){try{r.texImage2D(...arguments)}catch(H){Ye("WebGLState:",H)}}function ot(){try{r.texImage3D(...arguments)}catch(H){Ye("WebGLState:",H)}}function Nt(H){return g[H]!==void 0?g[H]:r.getParameter(H)}function _t(H,yt){g[H]!==yt&&(r.pixelStorei(H,yt),g[H]=yt)}function zt(H){N.equals(H)===!1&&(r.scissor(H.x,H.y,H.z,H.w),N.copy(H))}function Ft(H){q.equals(H)===!1&&(r.viewport(H.x,H.y,H.z,H.w),q.copy(H))}function mt(H,yt){let xt=m.get(yt);xt===void 0&&(xt=new WeakMap,m.set(yt,xt));let Ht=xt.get(H);Ht===void 0&&(Ht=r.getUniformBlockIndex(yt,H.name),r.uniformBlockBinding(yt,Ht,Ht),xt.set(H,Ht))}function Et(H,yt,xt){const Ot=m.get(yt).get(H);p[Ot]!==xt&&(r.bindBufferBase(r.UNIFORM_BUFFER,Ot,xt),p[Ot]=xt)}function Bt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),h.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),v={},g={},J=null,rt={},_={},p={},x=new WeakMap,E=[],T=null,y=!1,M=null,R=null,O=null,D=null,z=null,L=null,b=null,U=new Se(0,0,0),X=0,B=!1,V=null,Z=null,ht=null,P=null,et=null,N.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:Rt,disable:Lt,bindFramebuffer:Jt,drawBuffers:bt,useProgram:Pt,setBlending:be,setMaterial:fe,setFlipSided:xe,setCullFace:Xt,setLineWidth:Ne,setPolygonOffset:we,setScissorTest:Ke,activeTexture:Qe,bindTexture:gn,unbindTexture:j,compressedTexImage2D:dn,compressedTexImage3D:De,texImage2D:A,texImage3D:ot,pixelStorei:_t,getParameter:Nt,updateUBOMapping:mt,uniformBlockBinding:Et,texStorage2D:he,texStorage3D:I,texSubImage2D:Ie,texSubImage3D:It,compressedTexSubImage2D:ke,compressedTexSubImage3D:re,scissor:zt,viewport:Ft,reset:Bt}}function oR(r,t,i,s,l,u,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new se,v=new WeakMap,g=new Set;let _;const x=new WeakMap,E=new Set,T=new FinalizationRegistry(I=>E.delete(I));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(I,A){return y?new OffscreenCanvas(I,A):_f("canvas")}function R(I,A,ot){let Nt=1;const _t=he(I);if((_t.width>ot||_t.height>ot)&&(Nt=ot/Math.max(_t.width,_t.height)),Nt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const zt=Math.floor(Nt*_t.width),Ft=Math.floor(Nt*_t.height);_===void 0&&(_=M(zt,Ft));const mt=A?M(zt,Ft):_;return mt.width=zt,mt.height=Ft,mt.getContext("2d").drawImage(I,0,0,zt,Ft),ge("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+zt+"x"+Ft+")."),mt}else return"data"in I&&ge("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),I;return I}function O(I){return I.generateMipmaps}function D(I){r.generateMipmap(I)}function z(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function L(I,A,ot,Nt,_t,zt=!1){if(I!==null){if(r[I]!==void 0)return r[I];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ft;Nt&&(Ft=t.get("EXT_texture_norm16"),Ft||ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=A;if(A===r.RED&&(ot===r.FLOAT&&(mt=r.R32F),ot===r.HALF_FLOAT&&(mt=r.R16F),ot===r.UNSIGNED_BYTE&&(mt=r.R8),ot===r.UNSIGNED_SHORT&&Ft&&(mt=Ft.R16_EXT),ot===r.SHORT&&Ft&&(mt=Ft.R16_SNORM_EXT)),A===r.RED_INTEGER&&(ot===r.UNSIGNED_BYTE&&(mt=r.R8UI),ot===r.UNSIGNED_SHORT&&(mt=r.R16UI),ot===r.UNSIGNED_INT&&(mt=r.R32UI),ot===r.BYTE&&(mt=r.R8I),ot===r.SHORT&&(mt=r.R16I),ot===r.INT&&(mt=r.R32I)),A===r.RG&&(ot===r.FLOAT&&(mt=r.RG32F),ot===r.HALF_FLOAT&&(mt=r.RG16F),ot===r.UNSIGNED_BYTE&&(mt=r.RG8),ot===r.UNSIGNED_SHORT&&Ft&&(mt=Ft.RG16_EXT),ot===r.SHORT&&Ft&&(mt=Ft.RG16_SNORM_EXT)),A===r.RG_INTEGER&&(ot===r.UNSIGNED_BYTE&&(mt=r.RG8UI),ot===r.UNSIGNED_SHORT&&(mt=r.RG16UI),ot===r.UNSIGNED_INT&&(mt=r.RG32UI),ot===r.BYTE&&(mt=r.RG8I),ot===r.SHORT&&(mt=r.RG16I),ot===r.INT&&(mt=r.RG32I)),A===r.RGB_INTEGER&&(ot===r.UNSIGNED_BYTE&&(mt=r.RGB8UI),ot===r.UNSIGNED_SHORT&&(mt=r.RGB16UI),ot===r.UNSIGNED_INT&&(mt=r.RGB32UI),ot===r.BYTE&&(mt=r.RGB8I),ot===r.SHORT&&(mt=r.RGB16I),ot===r.INT&&(mt=r.RGB32I)),A===r.RGBA_INTEGER&&(ot===r.UNSIGNED_BYTE&&(mt=r.RGBA8UI),ot===r.UNSIGNED_SHORT&&(mt=r.RGBA16UI),ot===r.UNSIGNED_INT&&(mt=r.RGBA32UI),ot===r.BYTE&&(mt=r.RGBA8I),ot===r.SHORT&&(mt=r.RGBA16I),ot===r.INT&&(mt=r.RGBA32I)),A===r.RGB&&(ot===r.UNSIGNED_SHORT&&Ft&&(mt=Ft.RGB16_EXT),ot===r.SHORT&&Ft&&(mt=Ft.RGB16_SNORM_EXT),ot===r.UNSIGNED_INT_5_9_9_9_REV&&(mt=r.RGB9_E5),ot===r.UNSIGNED_INT_10F_11F_11F_REV&&(mt=r.R11F_G11F_B10F)),A===r.RGBA){const Et=zt?gf:Be.getTransfer(_t);ot===r.FLOAT&&(mt=r.RGBA32F),ot===r.HALF_FLOAT&&(mt=r.RGBA16F),ot===r.UNSIGNED_BYTE&&(mt=Et===tn?r.SRGB8_ALPHA8:r.RGBA8),ot===r.UNSIGNED_SHORT&&Ft&&(mt=Ft.RGBA16_EXT),ot===r.SHORT&&Ft&&(mt=Ft.RGBA16_SNORM_EXT),ot===r.UNSIGNED_SHORT_4_4_4_4&&(mt=r.RGBA4),ot===r.UNSIGNED_SHORT_5_5_5_1&&(mt=r.RGB5_A1)}return(mt===r.R16F||mt===r.R32F||mt===r.RG16F||mt===r.RG32F||mt===r.RGBA16F||mt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function b(I,A){let ot;return I?A===null||A===Ua||A===Po?ot=r.DEPTH24_STENCIL8:A===Da?ot=r.DEPTH32F_STENCIL8:A===Ql&&(ot=r.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ua||A===Po?ot=r.DEPTH_COMPONENT24:A===Da?ot=r.DEPTH_COMPONENT32F:A===Ql&&(ot=r.DEPTH_COMPONENT16),ot}function U(I,A){return O(I)===!0||I.isFramebufferTexture&&I.minFilter!==ei&&I.minFilter!==On?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function X(I){const A=new WeakRef(I);s.get(I).__ref=A,E.add(A),T.register(I,A,A)}function B(I){const A=s.get(I).__ref;A!==void 0&&(E.delete(A),T.unregister(A))}function V(I){ht(I.target)}function Z(I){P(I.target)}function ht(I){I.removeEventListener("dispose",V),B(I),k(I),I.isVideoTexture&&v.delete(I),I.isHTMLTexture&&g.delete(I)}function P(I){I.removeEventListener("dispose",Z),B(I),st(I)}function et(){for(const I of E){const A=I.deref();A!==void 0&&(A.isRenderTarget===!0?P(A):ht(A))}E.clear(),g.clear()}function k(I){const A=s.get(I);if(A.__webglInit===void 0)return;const ot=I.source,Nt=x.get(ot);if(Nt){const _t=Nt[A.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&G(I),Object.keys(Nt).length===0&&x.delete(ot)}s.remove(I)}function G(I){const A=s.get(I);r.deleteTexture(A.__webglTexture);const ot=I.source,Nt=x.get(ot);delete Nt[A.__cacheKey],h.memory.textures--}function st(I){const A=s.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();const ot=I.depthTexture;if(ot&&ot.renderTarget===I&&ht(ot),I.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(A.__webglFramebuffer[_t]))for(let zt=0;zt<A.__webglFramebuffer[_t].length;zt++)r.deleteFramebuffer(A.__webglFramebuffer[_t][zt]);else r.deleteFramebuffer(A.__webglFramebuffer[_t]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[_t])}else{if(Array.isArray(A.__webglFramebuffer))for(let _t=0;_t<A.__webglFramebuffer.length;_t++)r.deleteFramebuffer(A.__webglFramebuffer[_t]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let _t=0;_t<A.__webglColorRenderbuffer.length;_t++)A.__webglColorRenderbuffer[_t]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[_t]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Nt=I.textures;for(let _t=0,zt=Nt.length;_t<zt;_t++){const Ft=s.get(Nt[_t]);Ft.__webglTexture&&(r.deleteTexture(Ft.__webglTexture),h.memory.textures--),s.remove(Nt[_t])}s.remove(I)}let K=0;function J(){K=0}function rt(){return K}function St(I){K=I}function kt(){const I=K;return I>=l.maxTextures&&ge("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+l.maxTextures),K+=1,I}function N(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function q(I,A){const ot=s.get(I);if(I.isVideoTexture&&ke(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ot.__version!==I.version){const Nt=I.image;if(Nt===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else if(Nt.complete===!1)ge("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(ot,I,A);return}}else I.isExternalTexture&&(ot.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(r.TEXTURE_2D,ot.__webglTexture,r.TEXTURE0+A)}function vt(I,A){const ot=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ot.__version!==I.version){fe(ot,I,A);return}else I.isExternalTexture&&(ot.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(r.TEXTURE_2D_ARRAY,ot.__webglTexture,r.TEXTURE0+A)}function Mt(I,A){const ot=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ot.__version!==I.version){fe(ot,I,A);return}i.bindTexture(r.TEXTURE_3D,ot.__webglTexture,r.TEXTURE0+A)}function Rt(I,A){const ot=s.get(I);if(I.version>0&&ot.__version!==I.version){xe(ot,I,A);return}i.bindTexture(r.TEXTURE_CUBE_MAP,ot.__webglTexture,r.TEXTURE0+A)}const Lt={[Gp]:r.REPEAT,[$a]:r.CLAMP_TO_EDGE,[Vp]:r.MIRRORED_REPEAT},Jt={[ei]:r.NEAREST,[RE]:r.NEAREST_MIPMAP_NEAREST,[Ac]:r.NEAREST_MIPMAP_LINEAR,[On]:r.LINEAR,[op]:r.LINEAR_MIPMAP_NEAREST,[Ca]:r.LINEAR_MIPMAP_LINEAR},bt={[UE]:r.NEVER,[zS]:r.ALWAYS,[LE]:r.LESS,[PS]:r.LEQUAL,[OE]:r.EQUAL,[IS]:r.GEQUAL,[PE]:r.GREATER,[IE]:r.NOTEQUAL};function Pt(I,A){if(A.type===Da&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===On||A.magFilter===op||A.magFilter===Ac||A.magFilter===Ca||A.minFilter===On||A.minFilter===op||A.minFilter===Ac||A.minFilter===Ca)&&ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,Lt[A.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,Lt[A.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,Lt[A.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,Jt[A.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,Jt[A.minFilter]),A.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,bt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ei||A.minFilter!==Ac&&A.minFilter!==Ca||A.type===Da&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const ot=t.get("EXT_texture_filter_anisotropic");r.texParameterf(I,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function oe(I,A){let ot=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",V),X(A));const Nt=A.source;let _t=x.get(Nt);_t===void 0&&(_t={},x.set(Nt,_t));const zt=N(A);if(zt!==I.__cacheKey){_t[zt]===void 0&&(_t[zt]={texture:r.createTexture(),usedTimes:0},h.memory.textures++,ot=!0),_t[zt].usedTimes++;const Ft=_t[I.__cacheKey];Ft!==void 0&&(_t[I.__cacheKey].usedTimes--,Ft.usedTimes===0&&G(A)),I.__cacheKey=zt,I.__webglTexture=_t[zt].texture}return ot}function ce(I,A,ot){return Math.floor(Math.floor(I/ot)/A)}function be(I,A,ot,Nt){const zt=I.updateRanges;if(zt.length===0)i.texSubImage2D(r.TEXTURE_2D,0,0,0,A.width,A.height,ot,Nt,A.data);else{zt.sort((H,yt)=>H.start-yt.start);let Ft=0;for(let H=1;H<zt.length;H++){const yt=zt[Ft],xt=zt[H],Ht=yt.start+yt.count,Ot=ce(xt.start,A.width,4),wt=ce(yt.start,A.width,4);xt.start<=Ht+1&&Ot===wt&&ce(xt.start+xt.count-1,A.width,4)===Ot?yt.count=Math.max(yt.count,xt.start+xt.count-yt.start):(++Ft,zt[Ft]=xt)}zt.length=Ft+1;const mt=i.getParameter(r.UNPACK_ROW_LENGTH),Et=i.getParameter(r.UNPACK_SKIP_PIXELS),Bt=i.getParameter(r.UNPACK_SKIP_ROWS);i.pixelStorei(r.UNPACK_ROW_LENGTH,A.width);for(let H=0,yt=zt.length;H<yt;H++){const xt=zt[H],Ht=Math.floor(xt.start/4),Ot=Math.ceil(xt.count/4),wt=Ht%A.width,ee=Math.floor(Ht/A.width),ue=Ot,Dt=1;i.pixelStorei(r.UNPACK_SKIP_PIXELS,wt),i.pixelStorei(r.UNPACK_SKIP_ROWS,ee),i.texSubImage2D(r.TEXTURE_2D,0,wt,ee,ue,Dt,ot,Nt,A.data)}I.clearUpdateRanges(),i.pixelStorei(r.UNPACK_ROW_LENGTH,mt),i.pixelStorei(r.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(r.UNPACK_SKIP_ROWS,Bt)}}function fe(I,A,ot){let Nt=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Nt=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Nt=r.TEXTURE_3D);const _t=oe(I,A),zt=A.source;i.bindTexture(Nt,I.__webglTexture,r.TEXTURE0+ot);const Ft=s.get(zt);if(zt.version!==Ft.__version||_t===!0){if(i.activeTexture(r.TEXTURE0+ot),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Dt=Be.getPrimaries(Be.workingColorSpace),Kt=A.colorSpace===Is?null:Be.getPrimaries(A.colorSpace),tt=A.colorSpace===Is||Dt===Kt?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}i.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment);let Et=R(A.image,!1,l.maxTextureSize);Et=re(A,Et);const Bt=u.convert(A.format,A.colorSpace),H=u.convert(A.type);let yt=L(A.internalFormat,Bt,H,A.normalized,A.colorSpace,A.isVideoTexture);Pt(Nt,A);let xt;const Ht=A.mipmaps,Ot=A.isVideoTexture!==!0,wt=Ft.__version===void 0||_t===!0,ee=zt.dataReady,ue=U(A,Et);if(A.isDepthTexture)yt=b(A.format===zs,A.type),wt&&(Ot?i.texStorage2D(r.TEXTURE_2D,1,yt,Et.width,Et.height):i.texImage2D(r.TEXTURE_2D,0,yt,Et.width,Et.height,0,Bt,H,null));else if(A.isDataTexture)if(Ht.length>0){Ot&&wt&&i.texStorage2D(r.TEXTURE_2D,ue,yt,Ht[0].width,Ht[0].height);for(let Dt=0,Kt=Ht.length;Dt<Kt;Dt++)xt=Ht[Dt],Ot?ee&&i.texSubImage2D(r.TEXTURE_2D,Dt,0,0,xt.width,xt.height,Bt,H,xt.data):i.texImage2D(r.TEXTURE_2D,Dt,yt,xt.width,xt.height,0,Bt,H,xt.data);A.generateMipmaps=!1}else Ot?(wt&&i.texStorage2D(r.TEXTURE_2D,ue,yt,Et.width,Et.height),ee&&be(A,Et,Bt,H)):i.texImage2D(r.TEXTURE_2D,0,yt,Et.width,Et.height,0,Bt,H,Et.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ot&&wt&&i.texStorage3D(r.TEXTURE_2D_ARRAY,ue,yt,Ht[0].width,Ht[0].height,Et.depth);for(let Dt=0,Kt=Ht.length;Dt<Kt;Dt++)if(xt=Ht[Dt],A.format!==Na)if(Bt!==null)if(Ot){if(ee)if(A.layerUpdates.size>0){const tt=kx(xt.width,xt.height,A.format,A.type);for(const pt of A.layerUpdates){const Ct=xt.data.subarray(pt*tt/xt.data.BYTES_PER_ELEMENT,(pt+1)*tt/xt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Dt,0,0,pt,xt.width,xt.height,1,Bt,Ct)}}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Dt,0,0,0,xt.width,xt.height,Et.depth,Bt,xt.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Dt,yt,xt.width,xt.height,Et.depth,0,xt.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?ee&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,Dt,0,0,0,xt.width,xt.height,Et.depth,Bt,H,xt.data):i.texImage3D(r.TEXTURE_2D_ARRAY,Dt,yt,xt.width,xt.height,Et.depth,0,Bt,H,xt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ot&&wt&&i.texStorage2D(r.TEXTURE_2D,ue,yt,Ht[0].width,Ht[0].height);for(let Dt=0,Kt=Ht.length;Dt<Kt;Dt++)xt=Ht[Dt],A.format!==Na?Bt!==null?Ot?ee&&i.compressedTexSubImage2D(r.TEXTURE_2D,Dt,0,0,xt.width,xt.height,Bt,xt.data):i.compressedTexImage2D(r.TEXTURE_2D,Dt,yt,xt.width,xt.height,0,xt.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?ee&&i.texSubImage2D(r.TEXTURE_2D,Dt,0,0,xt.width,xt.height,Bt,H,xt.data):i.texImage2D(r.TEXTURE_2D,Dt,yt,xt.width,xt.height,0,Bt,H,xt.data)}else if(A.isDataArrayTexture)if(Ot){if(wt&&i.texStorage3D(r.TEXTURE_2D_ARRAY,ue,yt,Et.width,Et.height,Et.depth),ee)if(A.layerUpdates.size>0){const Dt=kx(Et.width,Et.height,A.format,A.type);for(const Kt of A.layerUpdates){const tt=Et.data.subarray(Kt*Dt/Et.data.BYTES_PER_ELEMENT,(Kt+1)*Dt/Et.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Kt,Et.width,Et.height,1,Bt,H,tt)}A.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Bt,H,Et.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,yt,Et.width,Et.height,Et.depth,0,Bt,H,Et.data);else if(A.isData3DTexture)Ot?(wt&&i.texStorage3D(r.TEXTURE_3D,ue,yt,Et.width,Et.height,Et.depth),ee&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Bt,H,Et.data)):i.texImage3D(r.TEXTURE_3D,0,yt,Et.width,Et.height,Et.depth,0,Bt,H,Et.data);else if(A.isFramebufferTexture){if(wt)if(Ot)i.texStorage2D(r.TEXTURE_2D,ue,yt,Et.width,Et.height);else{let Dt=Et.width,Kt=Et.height;for(let tt=0;tt<ue;tt++)i.texImage2D(r.TEXTURE_2D,tt,yt,Dt,Kt,0,Bt,H,null),Dt>>=1,Kt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in r){const Dt=r.canvas;if(Dt.hasAttribute("layoutsubtree")||Dt.setAttribute("layoutsubtree","true"),Et.parentNode!==Dt){Dt.appendChild(Et),g.add(A),Dt.onpaint=Kt=>{const tt=Kt.changedElements;for(const pt of g)tt.includes(pt.image)&&(pt.needsUpdate=!0)},Dt.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,Et);else{const tt=r.RGBA,pt=r.RGBA,Ct=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,tt,pt,Ct,Et)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Ht.length>0){if(Ot&&wt){const Dt=he(Ht[0]);i.texStorage2D(r.TEXTURE_2D,ue,yt,Dt.width,Dt.height)}for(let Dt=0,Kt=Ht.length;Dt<Kt;Dt++)xt=Ht[Dt],Ot?ee&&i.texSubImage2D(r.TEXTURE_2D,Dt,0,0,Bt,H,xt):i.texImage2D(r.TEXTURE_2D,Dt,yt,Bt,H,xt);A.generateMipmaps=!1}else if(Ot){if(wt){const Dt=he(Et);i.texStorage2D(r.TEXTURE_2D,ue,yt,Dt.width,Dt.height)}ee&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Bt,H,Et)}else i.texImage2D(r.TEXTURE_2D,0,yt,Bt,H,Et);O(A)&&A.mipmapsAutoUpdate===!0&&D(Nt),Ft.__version=zt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function xe(I,A,ot){if(A.image.length!==6)return;const Nt=oe(I,A),_t=A.source;i.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+ot);const zt=s.get(_t);if(_t.version!==zt.__version||Nt===!0){i.activeTexture(r.TEXTURE0+ot);const Ft=Be.getPrimaries(Be.workingColorSpace),mt=A.colorSpace===Is?null:Be.getPrimaries(A.colorSpace),Et=A.colorSpace===Is||Ft===mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const Bt=A.isCompressedTexture||A.image[0].isCompressedTexture,H=A.image[0]&&A.image[0].isDataTexture,yt=[];for(let pt=0;pt<6;pt++)!Bt&&!H?yt[pt]=R(A.image[pt],!0,l.maxCubemapSize):yt[pt]=H?A.image[pt].image:A.image[pt],yt[pt]=re(A,yt[pt]);const xt=yt[0],Ht=u.convert(A.format,A.colorSpace),Ot=u.convert(A.type);let wt=L(A.internalFormat,Ht,Ot,A.normalized,A.colorSpace);const ee=A.isVideoTexture!==!0,ue=zt.__version===void 0||Nt===!0,Dt=_t.dataReady;let Kt=U(A,xt);Pt(r.TEXTURE_CUBE_MAP,A);let tt;if(A.isDepthTexture){if(wt=b(A.format===zs,A.type),ue)if(ee)i.texStorage2D(r.TEXTURE_CUBE_MAP,1,wt,xt.width,xt.height);else for(let pt=0;pt<6;pt++)i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,wt,xt.width,xt.height,0,Ht,Ot,null)}else if(Bt){ee&&ue&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Kt,wt,xt.width,xt.height);for(let pt=0;pt<6;pt++){tt=yt[pt].mipmaps;for(let Ct=0;Ct<tt.length;Ct++){const jt=tt[Ct];A.format!==Na?Ht!==null?ee?Dt&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct,0,0,jt.width,jt.height,Ht,jt.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct,wt,jt.width,jt.height,0,jt.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?Dt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct,0,0,jt.width,jt.height,Ht,Ot,jt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct,wt,jt.width,jt.height,0,Ht,Ot,jt.data)}}}else{if(tt=A.mipmaps,ee&&ue){tt.length>0&&Kt++;const pt=he(yt[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Kt,wt,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(H){ee?Dt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,yt[pt].width,yt[pt].height,Ht,Ot,yt[pt].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,wt,yt[pt].width,yt[pt].height,0,Ht,Ot,yt[pt].data);for(let Ct=0;Ct<tt.length;Ct++){const ie=tt[Ct].image[pt].image;ee?Dt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct+1,0,0,ie.width,ie.height,Ht,Ot,ie.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct+1,wt,ie.width,ie.height,0,Ht,Ot,ie.data)}}else{ee?Dt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Ht,Ot,yt[pt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,wt,Ht,Ot,yt[pt]);for(let Ct=0;Ct<tt.length;Ct++){const jt=tt[Ct];ee?Dt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct+1,0,0,Ht,Ot,jt.image[pt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct+1,wt,Ht,Ot,jt.image[pt])}}}O(A)&&A.mipmapsAutoUpdate===!0&&D(r.TEXTURE_CUBE_MAP),zt.__version=_t.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Xt(I,A,ot,Nt,_t,zt){const Ft=u.convert(ot.format,ot.colorSpace),mt=u.convert(ot.type),Et=L(ot.internalFormat,Ft,mt,ot.normalized,ot.colorSpace),Bt=s.get(A),H=s.get(ot);if(H.__renderTarget=A,!Bt.__hasExternalTextures){const yt=Math.max(1,A.width>>zt),xt=Math.max(1,A.height>>zt);_t===r.TEXTURE_3D||_t===r.TEXTURE_2D_ARRAY?i.texImage3D(_t,zt,Et,yt,xt,A.depth,0,Ft,mt,null):i.texImage2D(_t,zt,Et,yt,xt,0,Ft,mt,null)}i.bindFramebuffer(r.FRAMEBUFFER,I),It(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Nt,_t,H.__webglTexture,0,Ie(A)):(_t===r.TEXTURE_2D||_t>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Nt,_t,H.__webglTexture,zt),i.bindFramebuffer(r.FRAMEBUFFER,null)}function Ne(I,A,ot){if(r.bindRenderbuffer(r.RENDERBUFFER,I),A.depthBuffer){const Nt=A.depthTexture,_t=Nt&&Nt.isDepthTexture?Nt.type:null,zt=b(A.stencilBuffer,_t),Ft=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;It(A)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ie(A),zt,A.width,A.height):ot?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ie(A),zt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,zt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ft,r.RENDERBUFFER,I)}else{const Nt=A.textures;for(let _t=0;_t<Nt.length;_t++){const zt=Nt[_t],Ft=u.convert(zt.format,zt.colorSpace),mt=u.convert(zt.type),Et=L(zt.internalFormat,Ft,mt,zt.normalized,zt.colorSpace);It(A)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ie(A),Et,A.width,A.height):ot?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ie(A),Et,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Et,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function we(I,A,ot){const Nt=A.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(r.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const _t=s.get(A.depthTexture);_t.__renderTarget=A;const zt=Nt?A.depthTexture.image[0]:A.depthTexture.image;(!_t.__webglTexture||zt.width!==A.width||zt.height!==A.height)&&(zt.width=A.width,zt.height=A.height,A.depthTexture.needsUpdate=!0),Nt?Rt(A.depthTexture,0):q(A.depthTexture,0);const Ft=_t.__webglTexture,mt=Ie(A),Et=Nt?r.TEXTURE_CUBE_MAP_POSITIVE_X+ot:r.TEXTURE_2D,Bt=A.depthTexture.format===zs?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(A.depthTexture.format===Bs)It(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Bt,Et,Ft,0,mt):r.framebufferTexture2D(r.FRAMEBUFFER,Bt,Et,Ft,0);else if(A.depthTexture.format===zs)It(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Bt,Et,Ft,0,mt):r.framebufferTexture2D(r.FRAMEBUFFER,Bt,Et,Ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(I){const A=s.get(I),ot=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const Nt=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Nt){const _t=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Nt.removeEventListener("dispose",_t)};Nt.addEventListener("dispose",_t),A.__depthDisposeCallback=_t}A.__boundDepthTexture=Nt}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(ot)for(let Nt=0;Nt<6;Nt++)we(A.__webglFramebuffer[Nt],I,Nt);else I.texture.mipmaps.length>0?we(A.__webglFramebuffer[0],I,0):we(A.__webglFramebuffer,I,0);else if(ot){A.__webglDepthbuffer=[];for(let Nt=0;Nt<6;Nt++)if(i.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[Nt]),A.__webglDepthbuffer[Nt]===void 0)A.__webglDepthbuffer[Nt]=r.createRenderbuffer(),Ne(A.__webglDepthbuffer[Nt],I,!1);else{const _t=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,zt=A.__webglDepthbuffer[Nt];r.bindRenderbuffer(r.RENDERBUFFER,zt),r.framebufferRenderbuffer(r.FRAMEBUFFER,_t,r.RENDERBUFFER,zt)}}else if(I.texture.mipmaps.length>0?i.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[0]):i.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),Ne(A.__webglDepthbuffer,I,!1);else{const _t=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,zt=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,zt),r.framebufferRenderbuffer(r.FRAMEBUFFER,_t,r.RENDERBUFFER,zt)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function Qe(I,A,ot){const Nt=s.get(I);A!==void 0&&Xt(Nt.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ot!==void 0&&Ke(I)}function gn(I){const A=I.texture,ot=s.get(I),Nt=s.get(A);I.addEventListener("dispose",Z),X(I);const _t=I.textures,zt=I.isWebGLCubeRenderTarget===!0,Ft=_t.length>1;if(Ft||(Nt.__webglTexture===void 0&&(Nt.__webglTexture=r.createTexture()),Nt.__version=A.version,h.memory.textures++),zt){ot.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(A.mipmaps.length>0){ot.__webglFramebuffer[mt]=[];for(let Et=0;Et<A.mipmaps.length;Et++)ot.__webglFramebuffer[mt][Et]=r.createFramebuffer()}else ot.__webglFramebuffer[mt]=r.createFramebuffer()}else{if(A.mipmaps.length>0){ot.__webglFramebuffer=[];for(let mt=0;mt<A.mipmaps.length;mt++)ot.__webglFramebuffer[mt]=r.createFramebuffer()}else ot.__webglFramebuffer=r.createFramebuffer();if(Ft)for(let mt=0,Et=_t.length;mt<Et;mt++){const Bt=s.get(_t[mt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=r.createTexture(),h.memory.textures++)}if(I.samples>0&&It(I)===!1){ot.__webglMultisampledFramebuffer=r.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let mt=0;mt<_t.length;mt++){const Et=_t[mt];ot.__webglColorRenderbuffer[mt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ot.__webglColorRenderbuffer[mt]);const Bt=u.convert(Et.format,Et.colorSpace),H=u.convert(Et.type),yt=L(Et.internalFormat,Bt,H,Et.normalized,Et.colorSpace,I.isXRRenderTarget===!0),xt=Ie(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,xt,yt,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,ot.__webglColorRenderbuffer[mt])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(ot.__webglDepthRenderbuffer=r.createRenderbuffer(),Ne(ot.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(zt){i.bindTexture(r.TEXTURE_CUBE_MAP,Nt.__webglTexture),Pt(r.TEXTURE_CUBE_MAP,A);for(let mt=0;mt<6;mt++)if(A.mipmaps.length>0)for(let Et=0;Et<A.mipmaps.length;Et++)Xt(ot.__webglFramebuffer[mt][Et],I,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Et);else Xt(ot.__webglFramebuffer[mt],I,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);O(A)?D(r.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}else if(Ft){for(let mt=0,Et=_t.length;mt<Et;mt++){const Bt=_t[mt],H=s.get(Bt);let yt=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(yt=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(yt,H.__webglTexture),Pt(yt,Bt),Xt(ot.__webglFramebuffer,I,Bt,r.COLOR_ATTACHMENT0+mt,yt,0),O(Bt)&&D(yt)}i.unbindTexture()}else{let mt=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(mt=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(mt,Nt.__webglTexture),Pt(mt,A),A.mipmaps.length>0)for(let Et=0;Et<A.mipmaps.length;Et++)Xt(ot.__webglFramebuffer[Et],I,A,r.COLOR_ATTACHMENT0,mt,Et);else Xt(ot.__webglFramebuffer,I,A,r.COLOR_ATTACHMENT0,mt,0);O(A)?D(mt):A.mipmaps.length>0&&r.texParameteri(mt,r.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}I.depthBuffer&&Ke(I)}function j(I){const A=I.textures;for(let ot=0,Nt=A.length;ot<Nt;ot++){const _t=A[ot];if(O(_t)&&_t.mipmapsAutoUpdate===!0){const zt=z(I),Ft=s.get(_t).__webglTexture;i.bindTexture(zt,Ft),D(zt),i.unbindTexture()}}}const dn=[];function De(I){if(I.samples>0){if(It(I)===!1){const A=I.textures,ot=I.width,Nt=I.height;let _t=r.COLOR_BUFFER_BIT;const zt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ft=s.get(I),mt=A.length>1;if(mt)for(let Bt=0;Bt<A.length;Bt++)i.bindFramebuffer(r.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Bt,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Ft.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Bt,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Bt=0;Bt<A.length;Bt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(_t|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(_t|=r.STENCIL_BUFFER_BIT)),mt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ft.__webglColorRenderbuffer[Bt]);const H=s.get(A[Bt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,H,0)}r.blitFramebuffer(0,0,ot,Nt,0,0,ot,Nt,_t,r.NEAREST),p===!0&&(dn.length=0,dn.push(r.COLOR_ATTACHMENT0+Bt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&dn.push(zt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,dn))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),mt)for(let Bt=0;Bt<A.length;Bt++){i.bindFramebuffer(r.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Bt,r.RENDERBUFFER,Ft.__webglColorRenderbuffer[Bt]);const H=s.get(A[Bt]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Ft.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Bt,r.TEXTURE_2D,H,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&p){const A=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function Ie(I){return Math.min(l.maxSamples,I.samples)}function It(I){const A=s.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ke(I){const A=h.render.frame;v.get(I)!==A&&(v.set(I,A),I.update())}function re(I,A){const ot=I.colorSpace,Nt=I.format,_t=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ot!==mf&&ot!==Is&&(Be.getTransfer(ot)===tn?(Nt!==Na||_t!==Ji)&&ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",ot)),A}function he(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(m.width=I.naturalWidth||I.width,m.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(m.width=I.displayWidth,m.height=I.displayHeight):(m.width=I.width,m.height=I.height),m}this.allocateTextureUnit=kt,this.resetTextureUnits=J,this.getTextureUnits=rt,this.setTextureUnits=St,this.setTexture2D=q,this.setTexture2DArray=vt,this.setTexture3D=Mt,this.setTextureCube=Rt,this.rebindTextures=Qe,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=It,this.dispose=et}function lR(r,t){function i(s,l=Is){let u;const h=Be.getTransfer(l);if(s===Ji)return r.UNSIGNED_BYTE;if(s===Om)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Pm)return r.UNSIGNED_SHORT_5_5_5_1;if(s===DS)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===NS)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===RS)return r.BYTE;if(s===CS)return r.SHORT;if(s===Ql)return r.UNSIGNED_SHORT;if(s===Lm)return r.INT;if(s===Ua)return r.UNSIGNED_INT;if(s===Da)return r.FLOAT;if(s===Ei)return r.HALF_FLOAT;if(s===US)return r.ALPHA;if(s===LS)return r.RGB;if(s===Na)return r.RGBA;if(s===Bs)return r.DEPTH_COMPONENT;if(s===zs)return r.DEPTH_STENCIL;if(s===OS)return r.RED;if(s===Im)return r.RED_INTEGER;if(s===Mr)return r.RG;if(s===zm)return r.RG_INTEGER;if(s===Fm)return r.RGBA_INTEGER;if(s===af||s===sf||s===rf||s===of)if(h===tn)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===af)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===sf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===rf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===of)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===af)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===sf)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===rf)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===of)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===kp||s===Xp||s===Wp||s===Yp)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===kp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Xp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Wp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Yp)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===qp||s===Zp||s===jp||s===Kp||s===Qp||s===df||s===Jp)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(s===qp||s===Zp)return h===tn?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===jp)return h===tn?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===Kp)return u.COMPRESSED_R11_EAC;if(s===Qp)return u.COMPRESSED_SIGNED_R11_EAC;if(s===df)return u.COMPRESSED_RG11_EAC;if(s===Jp)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===$p||s===tm||s===em||s===nm||s===im||s===am||s===sm||s===rm||s===om||s===lm||s===um||s===cm||s===fm||s===hm)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(s===$p)return h===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===tm)return h===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===em)return h===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===nm)return h===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===im)return h===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===am)return h===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===sm)return h===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===rm)return h===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===om)return h===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===lm)return h===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===um)return h===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===cm)return h===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===fm)return h===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===hm)return h===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===dm||s===pm||s===mm)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(s===dm)return h===tn?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===pm)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===mm)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===gm||s===vm||s===pf||s===_m)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(s===gm)return u.COMPRESSED_RED_RGTC1_EXT;if(s===vm)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===pf)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===_m)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Po?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}const uR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class fR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new KS(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new mn({vertexShader:uR,fragmentShader:cR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new di(new br(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hR extends ks{constructor(t,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",p=1,m=null,v=null,g=null,_=null,x=null,E=null;const T=typeof XRWebGLBinding<"u",y=new fR,M={},R=i.getContextAttributes();let O=null,D=null;const z=[],L=[],b=new se;let U=null,X=null;const B=new fa;B.viewport=new Tn;const V=new fa;V.viewport=new Tn;const Z=[B,V],ht=new S1;let P=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let q=z[N];return q===void 0&&(q=new mp,z[N]=q),q.getTargetRaySpace()},this.getControllerGrip=function(N){let q=z[N];return q===void 0&&(q=new mp,z[N]=q),q.getGripSpace()},this.getHand=function(N){let q=z[N];return q===void 0&&(q=new mp,z[N]=q),q.getHandSpace()};function k(N){const q=L.indexOf(N.inputSource);if(q===-1)return;const vt=z[q];vt!==void 0&&(vt.update(N.inputSource,N.frame,m||h),vt.dispatchEvent({type:N.type,data:N.inputSource}))}function G(){l.removeEventListener("select",k),l.removeEventListener("selectstart",k),l.removeEventListener("selectend",k),l.removeEventListener("squeeze",k),l.removeEventListener("squeezestart",k),l.removeEventListener("squeezeend",k),l.removeEventListener("end",G),l.removeEventListener("inputsourceschange",st);for(let N=0;N<z.length;N++){const q=L[N];q!==null&&(L[N]=null,z[N].disconnect(q))}P=null,et=null,y.reset();for(const N in M)delete M[N];if(t.setRenderTarget(O),x=null,_=null,g=null,l=null,D=null,kt.stop(),s.isPresenting=!1,t.setPixelRatio(U),t.setSize(b.width,b.height,!1),X!==null){const N=X.camera;N.fov=X.fov,N.zoom=X.zoom,N.updateProjectionMatrix(),X=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){u=N,s.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){d=N,s.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(N){m=N},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return g===null&&T&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(N){if(l=N,l!==null){if(O=t.getRenderTarget(),l.addEventListener("select",k),l.addEventListener("selectstart",k),l.addEventListener("selectend",k),l.addEventListener("squeeze",k),l.addEventListener("squeezestart",k),l.addEventListener("squeezeend",k),l.addEventListener("end",G),l.addEventListener("inputsourceschange",st),R.xrCompatible!==!0&&await i.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(b),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Mt=null,Rt=null;R.depth&&(Rt=R.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,vt=R.stencil?zs:Bs,Mt=R.stencil?Po:Ua);const Lt={colorFormat:i.RGBA8,depthFormat:Rt,scaleFactor:u};g=this.getBinding(),_=g.createProjectionLayer(Lt),l.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),D=new Ti(_.textureWidth,_.textureHeight,{format:Na,type:Ji,depthTexture:new Io(_.textureWidth,_.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const vt={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:u};x=new XRWebGLLayer(l,i,vt),l.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),D=new Ti(x.framebufferWidth,x.framebufferHeight,{format:Na,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),kt.setContext(l),kt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function st(N){for(let q=0;q<N.removed.length;q++){const vt=N.removed[q],Mt=L.indexOf(vt);Mt>=0&&(L[Mt]=null,z[Mt].disconnect(vt))}for(let q=0;q<N.added.length;q++){const vt=N.added[q];let Mt=L.indexOf(vt);if(Mt===-1){for(let Lt=0;Lt<z.length;Lt++)if(Lt>=L.length){L.push(vt),Mt=Lt;break}else if(L[Lt]===null){L[Lt]=vt,Mt=Lt;break}if(Mt===-1)break}const Rt=z[Mt];Rt&&Rt.connect(vt)}}function K(N,q){q===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(q.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(l===null)return;let q=N.near,vt=N.far;y.texture!==null&&(y.depthNear>0&&(q=y.depthNear),y.depthFar>0&&(vt=y.depthFar)),ht.near=V.near=B.near=q,ht.far=V.far=B.far=vt,(P!==ht.near||et!==ht.far)&&(l.updateRenderState({depthNear:ht.near,depthFar:ht.far}),P=ht.near,et=ht.far),ht.layers.mask=N.layers.mask|6,B.layers.mask=ht.layers.mask&-5,V.layers.mask=ht.layers.mask&-3;const Mt=N.parent,Rt=ht.cameras;K(ht,Mt);for(let Lt=0;Lt<Rt.length;Lt++)K(Rt[Lt],Mt);ht.projectionMatrix.copy(B.projectionMatrix),ht.projectionMatrixInverse.copy(B.projectionMatrixInverse),X===null&&N.isPerspectiveCamera&&(X={camera:N,fov:N.fov,zoom:N.zoom}),J(N,ht,Mt)};function J(N,q,vt){vt===null?N.matrix.copy(q.matrixWorld):(N.matrix.copy(vt.matrixWorld),N.matrix.invert(),N.matrix.multiply(q.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(q.projectionMatrix),N.projectionMatrixInverse.copy(q.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=xm*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return ht},this.getFoveation=function(){if(!(_===null&&x===null))return p},this.setFoveation=function(N){p=N,_!==null&&(_.fixedFoveation=N),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=N)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(ht)},this.getCameraTexture=function(N){return M[N]};let rt=null;function St(N,q){if(v=q.getViewerPose(m||h),E=q,v!==null){const vt=v.views;x!==null&&(t.setRenderTargetFramebuffer(D,x.framebuffer),t.setRenderTarget(D));let Mt=!1;vt.length!==ht.cameras.length&&(ht.cameras.length=0,Mt=!0);for(let bt=0;bt<vt.length;bt++){const Pt=vt[bt];let oe=null;if(x!==null)oe=x.getViewport(Pt);else{const be=g.getViewSubImage(_,Pt);oe=be.viewport,bt===0&&(t.setRenderTargetTextures(D,be.colorTexture,be.depthStencilTexture),t.setRenderTarget(D))}let ce=Z[bt];ce===void 0&&(ce=new fa,ce.layers.enable(bt),ce.viewport=new Tn,Z[bt]=ce),ce.matrix.fromArray(Pt.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Pt.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(oe.x,oe.y,oe.width,oe.height),bt===0&&(ht.matrix.copy(ce.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale)),Mt===!0&&ht.cameras.push(ce)}const Rt=l.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&T){g=s.getBinding();const bt=g.getDepthInformation(vt[0]);bt&&bt.isValid&&bt.texture&&y.init(bt,l.renderState)}if(Rt&&Rt.includes("camera-access")&&T){t.state.unbindTexture(),g=s.getBinding();for(let bt=0;bt<vt.length;bt++){const Pt=vt[bt].camera;if(Pt){let oe=M[Pt];oe||(oe=new KS,M[Pt]=oe);const ce=g.getCameraImage(Pt);oe.sourceTexture=ce}}}}for(let vt=0;vt<z.length;vt++){const Mt=L[vt],Rt=z[vt];Mt!==null&&Rt!==void 0&&Rt.update(Mt,q,m||h)}rt&&rt(N,q),q.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:q}),E=null}const kt=new eM;kt.setAnimationLoop(St),this.setAnimationLoop=function(N){rt=N},this.dispose=function(){}}}const dR=new Sn,fM=new _e;fM.set(-1,0,0,0,1,0,0,0,1);function pR(r,t){function i(y,M){y.matrixAutoUpdate===!0&&y.updateMatrix(),M.value.copy(y.matrix)}function s(y,M){M.color.getRGB(y.fogColor.value,QS(r)),M.isFog?(y.fogNear.value=M.near,y.fogFar.value=M.far):M.isFogExp2&&(y.fogDensity.value=M.density)}function l(y,M,R,O,D){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?u(y,M):M.isMeshLambertMaterial?(u(y,M),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(u(y,M),g(y,M)):M.isMeshPhongMaterial?(u(y,M),v(y,M),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(u(y,M),_(y,M),M.isMeshPhysicalMaterial&&x(y,M,D)):M.isMeshMatcapMaterial?(u(y,M),E(y,M)):M.isMeshDepthMaterial?u(y,M):M.isMeshDistanceMaterial?(u(y,M),T(y,M)):M.isMeshNormalMaterial?u(y,M):M.isLineBasicMaterial?(h(y,M),M.isLineDashedMaterial&&d(y,M)):M.isPointsMaterial?p(y,M,R,O):M.isSpriteMaterial?m(y,M):M.isShadowMaterial?(y.color.value.copy(M.color),y.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function u(y,M){y.opacity.value=M.opacity,M.color&&y.diffuse.value.copy(M.color),M.emissive&&y.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(y.map.value=M.map,i(M.map,y.mapTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,i(M.alphaMap,y.alphaMapTransform)),M.bumpMap&&(y.bumpMap.value=M.bumpMap,i(M.bumpMap,y.bumpMapTransform),y.bumpScale.value=M.bumpScale,M.side===bi&&(y.bumpScale.value*=-1)),M.normalMap&&(y.normalMap.value=M.normalMap,i(M.normalMap,y.normalMapTransform),y.normalScale.value.copy(M.normalScale),M.side===bi&&y.normalScale.value.negate()),M.displacementMap&&(y.displacementMap.value=M.displacementMap,i(M.displacementMap,y.displacementMapTransform),y.displacementScale.value=M.displacementScale,y.displacementBias.value=M.displacementBias),M.emissiveMap&&(y.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,y.emissiveMapTransform)),M.specularMap&&(y.specularMap.value=M.specularMap,i(M.specularMap,y.specularMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest);const R=t.get(M),O=R.envMap,D=R.envMapRotation;O&&(y.envMap.value=O,y.envMapRotation.value.setFromMatrix4(dR.makeRotationFromEuler(D)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(fM),y.reflectivity.value=M.reflectivity,y.ior.value=M.ior,y.refractionRatio.value=M.refractionRatio),M.lightMap&&(y.lightMap.value=M.lightMap,y.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,y.lightMapTransform)),M.aoMap&&(y.aoMap.value=M.aoMap,y.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,y.aoMapTransform))}function h(y,M){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,M.map&&(y.map.value=M.map,i(M.map,y.mapTransform))}function d(y,M){y.dashSize.value=M.dashSize,y.totalSize.value=M.dashSize+M.gapSize,y.scale.value=M.scale}function p(y,M,R,O){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,y.size.value=M.size*R,y.scale.value=O*.5,M.map&&(y.map.value=M.map,i(M.map,y.uvTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,i(M.alphaMap,y.alphaMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest)}function m(y,M){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,y.rotation.value=M.rotation,M.map&&(y.map.value=M.map,i(M.map,y.mapTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,i(M.alphaMap,y.alphaMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest)}function v(y,M){y.specular.value.copy(M.specular),y.shininess.value=Math.max(M.shininess,1e-4)}function g(y,M){M.gradientMap&&(y.gradientMap.value=M.gradientMap)}function _(y,M){y.metalness.value=M.metalness,M.metalnessMap&&(y.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,y.metalnessMapTransform)),y.roughness.value=M.roughness,M.roughnessMap&&(y.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,y.roughnessMapTransform)),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)}function x(y,M,R){y.ior.value=M.ior,M.diffuseRoughness>0&&(y.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),M.sheen>0&&(y.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),y.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(y.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,y.sheenColorMapTransform)),M.sheenRoughnessMap&&(y.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,y.sheenRoughnessMapTransform))),M.clearcoat>0&&(y.clearcoat.value=M.clearcoat,y.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(y.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,y.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(y.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===bi&&y.clearcoatNormalScale.value.negate())),M.dispersion>0&&(y.dispersion.value=M.dispersion),M.retroreflectivity>0&&(y.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(y.iridescence.value=M.iridescence,y.iridescenceIOR.value=M.iridescenceIOR,y.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(y.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,y.iridescenceMapTransform)),M.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),M.transmission>0&&(y.transmission.value=M.transmission,y.transmissionSamplerMap.value=R.texture,y.transmissionSamplerSize.value.set(R.width,R.height),M.transmissionMap&&(y.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,y.transmissionMapTransform)),y.thickness.value=M.thickness,M.thicknessMap&&(y.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=M.attenuationDistance,y.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(y.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(y.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=M.specularIntensity,y.specularColor.value.copy(M.specularColor),M.specularColorMap&&(y.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,y.specularColorMapTransform)),M.specularIntensityMap&&(y.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,M){M.matcap&&(y.matcap.value=M.matcap)}function T(y,M){const R=t.get(M).light;y.referencePosition.value.setFromMatrixPosition(R.matrixWorld),y.nearDistance.value=R.shadow.camera.near,y.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function mR(r,t,i,s){let l={},u={};function h(R,O){const D=O.program;s.uniformBlockBinding(R,D,l[R.id])}function d(R,O){let D=l[R.id];D===void 0&&(E(R),D=p(R),l[R.id]=D,R.addEventListener("dispose",y));const z=O.program;s.updateUBOMapping(R,z);const L=t.render.frame;u[R.id]!==L&&(m(R),u[R.id]=L)}function p(R){const O=r.createBuffer(),D=R.__size,z=R.usage;return r.bindBuffer(r.UNIFORM_BUFFER,O),r.bufferData(r.UNIFORM_BUFFER,D,z),r.bindBuffer(r.UNIFORM_BUFFER,null),O}function m(R){const O=l[R.id],D=R.uniforms,z=R.__cache;r.bindBuffer(r.UNIFORM_BUFFER,O);for(let L=0,b=D.length;L<b;L++){const U=D[L];if(Array.isArray(U))for(let X=0,B=U.length;X<B;X++)v(U[X],L,X,z);else v(U,L,0,z)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function v(R,O,D,z){if(_(R,O,D,z)===!0){const L=R.__offset,b=R.value;if(Array.isArray(b)){let U=0;for(let X=0;X<b.length;X++){const B=b[X],V=T(B,!0);g(B,R.__data,U),U+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else g(b,R.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,L,R.__data)}}function g(R,O,D){typeof R=="number"||typeof R=="boolean"?O[D]=R:R.isMatrix3?(O[D]=R.elements[0],O[D+1]=R.elements[1],O[D+2]=R.elements[2],O[D+3]=0,O[D+4]=R.elements[3],O[D+5]=R.elements[4],O[D+6]=R.elements[5],O[D+7]=0,O[D+8]=R.elements[6],O[D+9]=R.elements[7],O[D+10]=R.elements[8],O[D+11]=0):ArrayBuffer.isView(R)?O.set(R.subarray(0,O.length-D),D):R.toArray(O,D)}function _(R,O,D,z){const L=R.value,b=O+"_"+D;if(Array.isArray(L)){z[b]===void 0&&(z[b]=[]);const U=z[b];let X=!1;for(let B=0;B<L.length;B++)x(L[B],U,B)===!0&&(X=!0);return X}return x(L,z,b)}function x(R,O,D){if(O[D]===void 0)return typeof R=="number"||typeof R=="boolean"?O[D]=R:ArrayBuffer.isView(R)?O[D]=R.slice():O[D]=R.clone(),!0;{const z=O[D];if(typeof R=="number"||typeof R=="boolean"){if(z!==R)return O[D]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(z.equals(R)===!1)return z.copy(R),!0}}return!1}function E(R){const O=R.uniforms;let D=0;const z=16;for(let b=0,U=O.length;b<U;b++){const X=Array.isArray(O[b])?O[b]:[O[b]];for(let B=0,V=X.length;B<V;B++){const Z=X[B],ht=Array.isArray(Z.value)?Z.value:[Z.value],P=Array.isArray(O[b])||Array.isArray(Z.value);let et=D;for(let G=0,st=ht.length;G<st;G++){const K=ht[G],J=T(K,P),rt=D%z,St=rt%J.boundary,kt=rt+St;D+=St,kt!==0&&z-kt<J.storage&&(D+=z-kt),G===0&&(et=D),D+=J.storage}const k=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new k((D-et)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=et}}const L=D%z;return L>0&&(D+=z-L),R.__size=D,R.__cache={},this}function T(R,O){const D={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(D.boundary=4,D.storage=4):R.isVector2?(D.boundary=8,D.storage=8):R.isVector3||R.isColor?(D.boundary=16,D.storage=12):R.isVector4?(D.boundary=16,D.storage=16):R.isMatrix3?(D.boundary=16,D.storage=48):R.isMatrix4?(D.boundary=16,D.storage=64):R.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(D.boundary=16,D.storage=R.byteLength):ge("WebGLRenderer: Unsupported uniform value type.",R),O===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function y(R){const O=R.target;O.removeEventListener("dispose",y),r.deleteBuffer(l[O.id]),delete l[O.id],delete u[O.id]}function M(){for(const R in l)r.deleteBuffer(l[R]);l={},u={}}return{bind:h,update:d,dispose:M}}const gR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Aa=null;function vR(){return Aa===null&&(Aa=new h1(gR,16,16,Mr,Ei),Aa.name="DFG_LUT",Aa.minFilter=On,Aa.magFilter=On,Aa.wrapS=$a,Aa.wrapT=$a,Aa.generateMipmaps=!1,Aa.needsUpdate=!0),Aa}class _R{constructor(t={}){const{canvas:i=FE(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:x=Ji}=t;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=h;const T=x,y=new Set([Fm,zm,Im]),M=new Set([Ji,Ua,Ql,Po,Om,Pm]),R=new Uint32Array(4),O=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]};let z=null,L=null;const b=[],U=[];let X=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let V=!1,Z=null,ht=null,P=null,et=null;this._outputColorSpace=Ln;let k=0,G=0,st=null,K=-1,J=null;const rt=new Tn,St=new Tn;let kt=null;const N=new Se(0);let q=0,vt=i.width,Mt=i.height,Rt=1,Lt=null,Jt=null;const bt=new Tn(0,0,vt,Mt),Pt=new Tn(0,0,vt,Mt);let oe=!1;const ce=new Mf,be=new Hm;let fe=!1,xe=!1;const Xt=new Sn,Ne=new Q,we=new Tn,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qe=!1;function gn(){return st===null?Rt:1}let j=s;function dn(C,W){return i.getContext(C,W)}let De,Ie,It,ke,re,he,I,A,ot,Nt,_t,zt,Ft,mt,Et,Bt,H,yt,xt,Ht,Ot,wt,ee;try{const C={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Am}`),i.addEventListener("webglcontextlost",Kt,!1),i.addEventListener("webglcontextrestored",tt,!1),i.addEventListener("webglcontextcreationerror",pt,!1),j===null){const W="webgl2";if(j=dn(W,C),j===null)throw dn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(C){throw i.removeEventListener("webglcontextlost",Kt,!1),i.removeEventListener("webglcontextrestored",tt,!1),i.removeEventListener("webglcontextcreationerror",pt,!1),Ye("WebGLRenderer: "+C.message),C}function ue(){De=new M2(j),De.init(),Ot=new lR(j,De),Ie=new c2(j,De,t,Ot),It=new rR(j,De),Ie.reversedDepthBuffer&&_&&It.buffers.depth.setReversed(!0),ht=j.createFramebuffer(),P=j.createFramebuffer(),et=j.createFramebuffer(),ke=new E2(j),re=new Yw,he=new oR(j,De,It,re,Ie,Ot,ke),I=new S2(B),A=new A1(j),wt=new l2(j,A),ot=new y2(j,A,ke,wt),Nt=new A2(j,ot,A,wt,ke),yt=new T2(j,Ie,he),Et=new f2(re),_t=new Ww(B,I,De,Ie,wt,Et),zt=new pR(B,re),Ft=new Zw,mt=new tR(De),H=new o2(B,I,It,Nt,E,p),Bt=new sR(B,Nt,Ie),ee=new mR(j,ke,Ie,It),xt=new u2(j,De,ke),Ht=new b2(j,De,ke),ke.programs=_t.programs,B.capabilities=Ie,B.extensions=De,B.properties=re,B.renderLists=Ft,B.shadowMap=Bt,B.state=It,B.info=ke}T!==Ji&&(X=new R2(T,i.width,i.height,d,l,u));const Dt=new hR(B,j);this.xr=Dt,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const C=De.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=De.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Rt},this.setPixelRatio=function(C){C!==void 0&&(Rt=C,this.setSize(vt,Mt,!1))},this.getSize=function(C){return C.set(vt,Mt)},this.setSize=function(C,W,gt=!0){if(Dt.isPresenting){ge("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=C,Mt=W,i.width=Math.floor(C*Rt),i.height=Math.floor(W*Rt),gt===!0&&(i.style.width=C+"px",i.style.height=W+"px"),X!==null&&X.setSize(i.width,i.height),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(vt*Rt,Mt*Rt).floor()},this.setDrawingBufferSize=function(C,W,gt){vt=C,Mt=W,Rt=gt,i.width=Math.floor(C*gt),i.height=Math.floor(W*gt),this.setViewport(0,0,C,W)},this.setEffects=function(C){if(T===Ji){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let W=0;W<C.length;W++)if(C[W].isOutputPass===!0){ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(rt)},this.getViewport=function(C){return C.copy(bt)},this.setViewport=function(C,W,gt,ut){C.isVector4?bt.set(C.x,C.y,C.z,C.w):bt.set(C,W,gt,ut),It.viewport(rt.copy(bt).multiplyScalar(gn()).round())},this.getScissor=function(C){return C.copy(Pt)},this.setScissor=function(C,W,gt,ut){C.isVector4?Pt.set(C.x,C.y,C.z,C.w):Pt.set(C,W,gt,ut),It.scissor(St.copy(Pt).multiplyScalar(gn()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(C){It.setScissorTest(oe=C)},this.setOpaqueSort=function(C){Lt=C},this.setTransparentSort=function(C){Jt=C},this.getClearColor=function(C){return C.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,gt=!0){let ut=0;if(C){let ct=!1;if(st!==null){const Gt=st.texture.format;ct=y.has(Gt)}if(ct){const Gt=st.texture.type,Qt=M.has(Gt),Vt=H.getClearColor(),Yt=H.getClearAlpha(),te=Vt.r,de=Vt.g,Me=Vt.b;Qt?(R[0]=te,R[1]=de,R[2]=Me,R[3]=Yt,j.clearBufferuiv(j.COLOR,0,R)):(O[0]=te,O[1]=de,O[2]=Me,O[3]=Yt,j.clearBufferiv(j.COLOR,0,O))}else ut|=j.COLOR_BUFFER_BIT}W&&(ut|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(ut|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ut!==0&&j.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),Z=C},this.dispose=function(){i.removeEventListener("webglcontextlost",Kt,!1),i.removeEventListener("webglcontextrestored",tt,!1),i.removeEventListener("webglcontextcreationerror",pt,!1),H.dispose(),Ft.dispose(),mt.dispose(),he.dispose(),re.dispose(),I.dispose(),Nt.dispose(),ot.dispose(),wt.dispose(),ee.dispose(),_t.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",Xe),Dt.removeEventListener("sessionend",Je),We.stop()};function Kt(C){C.preventDefault(),xf("WebGLRenderer: Context Lost."),V=!0}function tt(){xf("WebGLRenderer: Context Restored."),V=!1;const C=ke.autoReset,W=Bt.enabled,gt=Bt.autoUpdate,ut=Bt.needsUpdate,ct=Bt.type;ue(),ke.autoReset=C,Bt.enabled=W,Bt.autoUpdate=gt,Bt.needsUpdate=ut,Bt.type=ct}function pt(C){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ct(C){const W=C.target;W.removeEventListener("dispose",Ct),jt(W)}function jt(C){ie(C),re.remove(C)}function ie(C){const W=re.get(C).programs;W!==void 0&&(W.forEach(function(gt){_t.releaseProgram(gt)}),C.isShaderMaterial&&_t.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,gt,ut,ct,Gt){W===null&&(W=Ke);const Qt=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,Vt=ru(C,W,gt,ut,ct);It.setMaterial(ut,Qt);let Yt=gt.index,te=1;if(ut.wireframe===!0){if(Yt=ot.getWireframeAttribute(gt),Yt===void 0)return;te=2}const de=gt.drawRange,Me=gt.attributes.position;let Wt=de.start*te,Re=(de.start+de.count)*te;Gt!==null&&(Wt=Math.max(Wt,Gt.start*te),Re=Math.min(Re,(Gt.start+Gt.count)*te)),Yt!==null?(Wt=Math.max(Wt,0),Re=Math.min(Re,Yt.count)):Me!=null&&(Wt=Math.max(Wt,0),Re=Math.min(Re,Me.count));const vn=Re-Wt;if(vn<0||vn===1/0)return;wt.setup(ct,ut,Vt,gt,Yt);let en,He=xt;if(Yt!==null&&(en=A.get(Yt),He=Ht,He.setIndex(en)),ct.isMesh)ut.wireframe===!0?(It.setLineWidth(ut.wireframeLinewidth*gn()),He.setMode(j.LINES)):He.setMode(j.TRIANGLES);else if(ct.isLine){let _n=ut.linewidth;_n===void 0&&(_n=1),It.setLineWidth(_n*gn()),ct.isLineSegments?He.setMode(j.LINES):ct.isLineLoop?He.setMode(j.LINE_LOOP):He.setMode(j.LINE_STRIP)}else ct.isPoints?He.setMode(j.POINTS):ct.isSprite&&He.setMode(j.TRIANGLES);if(ct.isBatchedMesh)if(De.get("WEBGL_multi_draw"))He.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{const _n=ct._multiDrawStarts,ne=ct._multiDrawCounts,Gn=ct._multiDrawCount,Ge=Yt?A.get(Yt).bytesPerElement:1,Oa=re.get(ut).currentProgram.getUniforms();for(let me=0;me<Gn;me++)Oa.setValue(j,"_gl_DrawID",me),He.render(_n[me]/Ge,ne[me])}else if(ct.isInstancedMesh)He.renderInstances(Wt,vn,ct.count);else if(gt.isInstancedBufferGeometry){const _n=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,ne=Math.min(gt.instanceCount,_n);He.renderInstances(Wt,vn,ne)}else He.render(Wt,vn)};function on(C,W,gt,ut){Z!==null&&C.isNodeMaterial&&Z.setObject(ut,C),fe===!0&&Et.setState(C,gt,!1),C.transparent===!0&&C.side===yi&&C.forceSinglePass===!1?(C.side=bi,C.needsUpdate=!0,is(C,W,ut),C.side=Sr,C.needsUpdate=!0,is(C,W,ut),C.side=yi):is(C,W,ut)}this.compile=function(C,W,gt=null){gt===null&&(gt=C),Z!==null&&Z.renderStart(C,W,gt),L=mt.get(gt),L.init(W),U.push(L),gt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(W.layers)&&(L.pushLight(ct),ct.castShadow&&L.pushShadow(ct))}),C!==gt&&C.traverseVisible(function(ct){ct.isLight&&ct.layers.test(W.layers)&&(L.pushLight(ct),ct.castShadow&&L.pushShadow(ct))}),L.setupLights(),Z!==null&&Z.updateLights(L.state.lightsArray),xe=this.localClippingEnabled,fe=Et.init(this.clippingPlanes,xe),fe===!0&&Et.setGlobalState(this.clippingPlanes,W),Z!==null&&Bt.render(L.state.shadowsArray,gt,W);const ut=new Set;return C.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;const Gt=ct.material;if(Gt)if(Array.isArray(Gt))for(let Qt=0;Qt<Gt.length;Qt++){const Vt=Gt[Qt];on(Vt,gt,W,ct),ut.add(Vt)}else on(Gt,gt,W,ct),ut.add(Gt)}),L=U.pop(),Z!==null&&Z.renderEnd(),ut},this.compileAsync=function(C,W,gt=null){const ut=this.compile(C,W,gt);return new Promise(ct=>{function Gt(){if(ut.forEach(function(Qt){const Yt=re.get(Qt).currentProgram;(Yt===void 0||Yt.isReady())&&ut.delete(Qt)}),ut.size===0){ct(C);return}setTimeout(Gt,10)}De.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let Pn=null;function Mn(C){Pn&&Pn(C)}function Xe(){We.stop()}function Je(){We.start()}const We=new eM;We.setAnimationLoop(Mn),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(C){Pn=C,Dt.setAnimationLoop(C),C===null?We.stop():We.start()},Dt.addEventListener("sessionstart",Xe),Dt.addEventListener("sessionend",Je),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;Z!==null&&Z.renderStart(C,W);const gt=Dt.enabled===!0&&Dt.isPresenting===!0,ut=X!==null&&(st===null||gt)&&X.begin(B,st);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(W),W=Dt.getCamera()),C.isScene===!0&&C.onBeforeRender(B,C,W,st),L=mt.get(C,U.length),L.init(W),L.state.textureUnits=he.getTextureUnits(),U.push(L),Xt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?be.setFromArrayCamera(W):ce.setFromProjectionMatrix(Xt,ha,W.reversedDepth),xe=this.localClippingEnabled,fe=Et.init(this.clippingPlanes,xe),z=Ft.get(C,b.length),z.init(),b.push(z),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){const Qt=B.xr.getDepthSensingMesh();Qt!==null&&Ai(Qt,W,-1/0,B.sortObjects)}Ai(C,W,0,B.sortObjects),z.finish(),Z!==null&&Z.updateLights(L.state.lightsArray),B.sortObjects===!0&&z.sort(Lt,Jt),Qe=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,Qe&&H.addToRenderList(z,C),this.info.autoReset===!0&&this.info.reset(),fe===!0&&Et.beginShadows();const ct=L.state.shadowsArray;if(Bt.render(ct,C,W),fe===!0&&Et.endShadows(),(ut&&X.hasRenderPass())===!1){const Qt=z.opaque,Vt=z.transmissive;if(L.setupLights(),W.isArrayCamera){const Yt=W.cameras;if(Vt.length>0)for(let te=0,de=Yt.length;te<de;te++){const Me=Yt[te];pi(Qt,Vt,C,Me)}Qe&&H.render(C);for(let te=0,de=Yt.length;te<de;te++){const Me=Yt[te];Bi(z,C,Me,Me.viewport)}}else Vt.length>0&&pi(Qt,Vt,C,W),Qe&&H.render(C),Bi(z,C,W)}st!==null&&G===0&&(he.updateMultisampleRenderTarget(st),he.updateRenderTargetMipmap(st)),ut&&X.end(B),C.isScene===!0&&C.onAfterRender(B,C,W),wt.resetDefaultState(),K=-1,J=null,U.pop(),U.length>0?(L=U[U.length-1],he.setTextureUnits(L.state.textureUnits),fe===!0&&Et.setGlobalState(B.clippingPlanes,L.state.camera)):L=null,b.pop(),b.length>0?z=b[b.length-1]:z=null,Z!==null&&Z.renderEnd()};function Ai(C,W,gt,ut){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)gt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)L.pushLight(C),C.castShadow&&L.pushShadow(C);else if(C.isSprite){const Qt=W.isArrayCamera?be:ce;if(!C.frustumCulled||C.intersectsFrustum(Qt)){ut&&we.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Xt);const Vt=Nt.update(C),Yt=C.material;Yt.visible&&z.push(C,Vt,Yt,gt,we.z,null,W)}}else if(C.isMesh||C.isLine||C.isPoints){const Qt=W.isArrayCamera?be:ce;if(!C.frustumCulled||C.intersectsFrustum(Qt)){const Vt=Nt.update(C),Yt=C.material;if(ut&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),we.copy(C.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),we.copy(Vt.boundingSphere.center)),we.applyMatrix4(C.matrixWorld).applyMatrix4(Xt)),Array.isArray(Yt)){const te=Vt.groups;for(let de=0,Me=te.length;de<Me;de++){const Wt=te[de],Re=Yt[Wt.materialIndex];Re&&Re.visible&&z.push(C,Vt,Re,gt,we.z,Wt,W)}}else Yt.visible&&z.push(C,Vt,Yt,gt,we.z,null,W)}}}const Gt=C.children;for(let Qt=0,Vt=Gt.length;Qt<Vt;Qt++)Ai(Gt[Qt],W,gt,ut)}function Bi(C,W,gt,ut){const{opaque:ct,transmissive:Gt,transparent:Qt}=C;L.setupLightsView(gt),fe===!0&&Et.setGlobalState(B.clippingPlanes,gt),ut&&It.viewport(rt.copy(ut)),ct.length>0&&La(ct,W,gt),Gt.length>0&&La(Gt,W,gt),Qt.length>0&&La(Qt,W,gt),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function pi(C,W,gt,ut){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[ut.id]===void 0){const Wt=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[ut.id]=new Ti(1,1,{generateMipmaps:!0,type:Wt?Ei:Ji,minFilter:Ca,samples:Math.max(4,Ie.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}const Gt=L.state.transmissionRenderTarget[ut.id],Qt=ut.viewport||rt;Gt.setSize(Qt.z*B.transmissionResolutionScale,Qt.w*B.transmissionResolutionScale);const Vt=B.getRenderTarget(),Yt=B.getActiveCubeFace(),te=B.getActiveMipmapLevel();B.setRenderTarget(Gt),B.getClearColor(N),q=B.getClearAlpha(),q<1&&B.setClearColor(16777215,.5),B.clear(),Qe&&H.render(gt);const de=B.toneMapping;B.toneMapping=ts;const Me=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),L.setupLightsView(ut),fe===!0&&Et.setGlobalState(B.clippingPlanes,ut),La(C,gt,ut),he.updateMultisampleRenderTarget(Gt),he.updateRenderTargetMipmap(Gt),De.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Re=0,vn=W.length;Re<vn;Re++){const en=W[Re],{object:He,geometry:_n,material:ne,group:Gn}=en;if(ne.side===yi&&He.layers.test(ut.layers)){const Ge=ne.side;ne.side=bi,ne.needsUpdate=!0,ns(He,gt,ut,_n,ne,Gn),ne.side=Ge,ne.needsUpdate=!0,Wt=!0}}Wt===!0&&(he.updateMultisampleRenderTarget(Gt),he.updateRenderTargetMipmap(Gt))}B.setRenderTarget(Vt,Yt,te),B.setClearColor(N,q),Me!==void 0&&(ut.viewport=Me),B.toneMapping=de}function La(C,W,gt){const ut=W.isScene===!0?W.overrideMaterial:null;for(let ct=0,Gt=C.length;ct<Gt;ct++){const Qt=C[ct],{object:Vt,geometry:Yt,group:te}=Qt;let de=Qt.material;de.allowOverride===!0&&ut!==null&&(de=ut),Vt.layers.test(gt.layers)&&ns(Vt,W,gt,Yt,de,te)}}function ns(C,W,gt,ut,ct,Gt){Z!==null&&ct.isNodeMaterial&&Z.setObject(C,ct),C.onBeforeRender(B,W,gt,ut,ct,Gt),C.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ct.onBeforeRender(B,W,gt,ut,C,Gt),ct.transparent===!0&&ct.side===yi&&ct.forceSinglePass===!1?(ct.side=bi,ct.needsUpdate=!0,B.renderBufferDirect(gt,W,ut,ct,C,Gt),ct.side=Sr,ct.needsUpdate=!0,B.renderBufferDirect(gt,W,ut,ct,C,Gt),ct.side=yi):B.renderBufferDirect(gt,W,ut,ct,C,Gt),C.onAfterRender(B,W,gt,ut,ct,Gt)}function ko(C){let W=0;for(const gt of C)gt.texture!==null&&W++;return W}function is(C,W,gt){W.isScene!==!0&&(W=Ke);const ut=re.get(C),ct=L.state.lights,Gt=L.state.shadowsArray,Qt=ct.state.version,Vt=_t.getParameters(C,ct.state,Gt,W,gt,L.state.lightProbeGridArray),Yt=_t.getProgramCacheKey(Vt);let te=ut.programs;ut.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?W.environment:null,ut.fog=W.fog;const de=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ut.envMap=I.get(C.envMap||ut.environment,de),ut.envMapRotation=ut.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,te===void 0&&(C.addEventListener("dispose",Ct),te=new Map,ut.programs=te,ut.programVariants=new Map);let Me=te.get(Yt);if(Me!==void 0){if(ut.currentProgram===Me&&ut.lightsStateVersion===Qt)return Wo(C,Vt),Me}else Vt.uniforms=_t.getUniforms(C),Z!==null&&C.isNodeMaterial&&Z.build(C,gt,Vt),C.onBeforeCompile(Vt,B),Me=_t.acquireProgram(Vt,Yt),te.set(Yt,Me),ut.uniforms=Vt.uniforms;const Wt=ut.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Wt.clippingPlanes=Et.uniform),Wo(C,Vt),ut.needsLights=In(C),ut.lightsStateVersion=Qt,ut.needsLights&&(Wt.ambientLightColor.value=ct.state.ambient,Wt.lightProbe.value=ct.state.probe,Wt.sunLights.value=ct.state.sun,Wt.sunLightShadows.value=ct.state.sunShadow,Wt.directionalLights.value=ct.state.directional,Wt.directionalLightShadows.value=ct.state.directionalShadow,Wt.spotLights.value=ct.state.spot,Wt.spotLightShadows.value=ct.state.spotShadow,Wt.rectAreaLights.value=ct.state.rectArea,Wt.ltc_1.value=ct.state.rectAreaLTC1,Wt.ltc_2.value=ct.state.rectAreaLTC2,Wt.pointLights.value=ct.state.point,Wt.pointLightShadows.value=ct.state.pointShadow,Wt.hemisphereLights.value=ct.state.hemi,Wt.sunShadowMatrix.value=ct.state.sunShadowMatrix,Wt.sunShadowCascade.value=ct.state.sunShadowCascade,Wt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Wt.spotLightMatrix.value=ct.state.spotLightMatrix,Wt.spotLightMap.value=ct.state.spotLightMap,Wt.pointShadowMatrix.value=ct.state.pointShadowMatrix),ut.numLightProbeGrids=ko(L.state.lightProbeGridArray),ut.currentProgram=Me,ut.uniformsList=null,Me}function Xo(C,W,gt,ut,ct){const Gt=re.get(C),Qt=Gt.currentProgram.id+","+ut+","+ct;let Vt=Gt.programVariants.get(Qt);return Vt===void 0?(Vt=is(C,W,gt),Gt.programVariants.set(Qt,Vt)):(Gt.currentProgram=Vt,Gt.uniformsList=null,Gt.outputColorSpace=ut,Gt.toneMapping=ct),Vt}function Er(C){if(C.uniformsList===null){const W=C.currentProgram.getUniforms();C.uniformsList=cf.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function Wo(C,W){const gt=re.get(C);gt.outputColorSpace=W.outputColorSpace,gt.batching=W.batching,gt.batchingColor=W.batchingColor,gt.instancing=W.instancing,gt.instancingColor=W.instancingColor,gt.instancingMorph=W.instancingMorph,gt.skinning=W.skinning,gt.morphTargets=W.morphTargets,gt.morphNormals=W.morphNormals,gt.morphColors=W.morphColors,gt.morphTargetsCount=W.morphTargetsCount,gt.numClippingPlanes=W.numClippingPlanes,gt.numIntersection=W.numClipIntersection,gt.vertexAlphas=W.vertexAlphas,gt.vertexTangents=W.vertexTangents,gt.toneMapping=W.toneMapping}function ru(C,W,gt,ut,ct){W.isScene!==!0&&(W=Ke),he.resetTextureUnits();const Gt=W.fog,Qt=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial?W.environment:null,Vt=st===null?B.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Be.workingColorSpace,Yt=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial&&!ut.envMap||ut.isMeshPhongMaterial&&!ut.envMap,te=I.get(ut.envMap||Qt,Yt),de=ut.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,Me=!!gt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Wt=!!gt.morphAttributes.position,Re=!!gt.morphAttributes.normal,vn=!!gt.morphAttributes.color;let en=ts;ut.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(en=B.toneMapping);const He=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,_n=He!==void 0?He.length:0,ne=re.get(ut),Gn=L.state.lights;if(fe===!0&&(xe===!0||C!==J)){const hn=C===J&&ut.id===K;Et.setState(ut,C,hn)}let Ge=!1,Oa=!1;ut.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==Gn.state.version||ct.isBatchedMesh&&ne.batching===!1||!ct.isBatchedMesh&&ne.batching===!0||ct.isBatchedMesh&&ne.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&ne.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&ne.instancing===!1||!ct.isInstancedMesh&&ne.instancing===!0||ct.isSkinnedMesh&&ne.skinning===!1||!ct.isSkinnedMesh&&ne.skinning===!0||ct.isInstancedMesh&&ne.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&ne.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&ne.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&ne.instancingMorph===!1&&ct.morphTexture!==null||ne.envMap!==te||ut.fog===!0&&ne.fog!==Gt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Et.numPlanes||ne.numIntersection!==Et.numIntersection)||ne.vertexAlphas!==de||ne.vertexTangents!==Me||ne.morphTargets!==Wt||ne.morphNormals!==Re||ne.morphColors!==vn||ne.morphTargetsCount!==_n||ne.numLightProbeGrids!==ko(L.state.lightProbeGridArray)?Ge=!0:(ne.outputColorSpace!==Vt||ne.toneMapping!==en)&&(Oa=!0):(Ge=!0,ne.__version=ut.version);let me=ne.currentProgram;(Ge===!0||Oa===!0)&&(me=Oa===!0?Xo(ut,W,ct,Vt,en):is(ut,W,ct),Z&&ut.isNodeMaterial&&Z.onUpdateProgram(ut,me,ne));let Xs=!1,wi=!1,Hi=!1;const ye=me.getUniforms(),qe=ne.uniforms;if(It.useProgram(me.program)&&(Xs=!0,wi=!0,Hi=!0),ut.id!==K&&(K=ut.id,wi=!0),Xs||J!==C){It.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ye.setValue(j,"projectionMatrix",C.projectionMatrix),ye.setValue(j,"viewMatrix",C.matrixWorldInverse);const yn=ye.map.cameraPosition;yn!==void 0&&yn.setValue(j,Ne.setFromMatrixPosition(C.matrixWorld)),Ie.logarithmicDepthBuffer&&ye.setValue(j,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&ye.setValue(j,"isOrthographic",C.isOrthographicCamera===!0),J!==C&&(J=C,wi=!0,Hi=!0)}if(ne.needsLights&&(Gn.state.sunShadowMap.length>0&&ye.setValue(j,"sunShadowMap",Gn.state.sunShadowMap,he),Gn.state.directionalShadowMap.length>0&&ye.setValue(j,"directionalShadowMap",Gn.state.directionalShadowMap,he),Gn.state.spotShadowMap.length>0&&ye.setValue(j,"spotShadowMap",Gn.state.spotShadowMap,he),Gn.state.pointShadowMap.length>0&&ye.setValue(j,"pointShadowMap",Gn.state.pointShadowMap,he)),ct.isSkinnedMesh){ye.setOptional(j,ct,"bindMatrix"),ye.setOptional(j,ct,"bindMatrixInverse");const hn=ct.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),ye.setValue(j,"boneTexture",hn.boneTexture,he))}ct.isBatchedMesh&&(ye.setOptional(j,ct,"batchingTexture"),ye.setValue(j,"batchingTexture",ct._matricesTexture,he),ye.setOptional(j,ct,"batchingIdTexture"),ye.setValue(j,"batchingIdTexture",ct._indirectTexture,he),ye.setOptional(j,ct,"batchingColorTexture"),ct._colorsTexture!==null&&ye.setValue(j,"batchingColorTexture",ct._colorsTexture,he));const mi=gt.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&yt.update(ct,gt,me),(wi||ne.receiveShadow!==ct.receiveShadow)&&(ne.receiveShadow=ct.receiveShadow,ye.setValue(j,"receiveShadow",ct.receiveShadow)),(ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial)&&ut.envMap===null&&W.environment!==null&&(qe.envMapIntensity.value=W.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=vR()),wi){if(ye.setValue(j,"toneMappingExposure",B.toneMappingExposure),ne.needsLights&&ta(qe,Hi),Gt&&ut.fog===!0&&zt.refreshFogUniforms(qe,Gt),zt.refreshMaterialUniforms(qe,ut,Rt,Mt,L.state.transmissionRenderTarget[C.id]),ne.needsLights&&ne.numLightProbeGrids>0){const hn=D;let yn=0;for(const Gi of L.state.lightProbeGridArray)Gi.texture!==null&&(hn.textures[yn]=Gi.texture,hn.min[yn]=Gi.boundingBox.min,hn.max[yn]=Gi.boundingBox.max,hn.resolution[yn]=Gi.resolution,yn++);for(const Gi in hn)hn[Gi].length=yn;qe.probesSH.value=hn.textures,qe.probesMin.value=hn.min,qe.probesMax.value=hn.max,qe.probesResolution.value=hn.resolution}cf.upload(j,Er(ne),qe,he)}if(ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(cf.upload(j,Er(ne),qe,he),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&ye.setValue(j,"center",ct.center),ye.setValue(j,"modelViewMatrix",ct.modelViewMatrix),ye.setValue(j,"normalMatrix",ct.normalMatrix),ye.setValue(j,"modelMatrix",ct.matrixWorld),ut.uniformsGroups!==void 0){const hn=ut.uniformsGroups;for(let yn=0,Gi=hn.length;yn<Gi;yn++){const ou=hn[yn];ee.update(ou,me),ee.bind(ou,me)}}return me}function ta(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.sunLights.needsUpdate=W,C.sunLightShadows.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function In(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(C,W,gt){const ut=re.get(C);ut.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),re.get(C.texture).__webglTexture=W,re.get(C.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:gt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){const gt=re.get(C);gt.__webglFramebuffer=W,gt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,gt=0){st=C,k=W,G=gt;let ut=null,ct=!1,Gt=!1;if(C){const Vt=re.get(C);if(Vt.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(j.FRAMEBUFFER,Vt.__webglFramebuffer),rt.copy(C.viewport),St.copy(C.scissor),kt=C.scissorTest,It.viewport(rt),It.scissor(St),It.setScissorTest(kt),K=-1;return}else if(Vt.__webglFramebuffer===void 0)he.setupRenderTarget(C);else if(Vt.__hasExternalTextures)he.rebindTextures(C,re.get(C.texture).__webglTexture,re.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const de=C.depthTexture;if(Vt.__boundDepthTexture!==de){if(de!==null&&re.has(de)&&(C.width!==de.image.width||C.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(C)}}const Yt=C.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Gt=!0);const te=re.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(te[W])?ut=te[W][gt]:ut=te[W],ct=!0):C.samples>0&&he.useMultisampledRTT(C)===!1?ut=re.get(C).__webglMultisampledFramebuffer:Array.isArray(te)?ut=te[gt]:ut=te,rt.copy(C.viewport),St.copy(C.scissor),kt=C.scissorTest}else rt.copy(bt).multiplyScalar(Rt).floor(),St.copy(Pt).multiplyScalar(Rt).floor(),kt=oe;if(gt!==0&&(ut=ht),It.bindFramebuffer(j.FRAMEBUFFER,ut)&&It.drawBuffers(C,ut),It.viewport(rt),It.scissor(St),It.setScissorTest(kt),ct){const Vt=re.get(C.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+W,Vt.__webglTexture,gt)}else if(Gt){const Vt=W;for(let Yt=0;Yt<C.textures.length;Yt++){const te=re.get(C.textures[Yt]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Yt,te.__webglTexture,gt,Vt)}}else if(C!==null&&gt!==0){const Vt=re.get(C.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Vt.__webglTexture,gt)}K=-1};function qn(C){const W=re.get(C);return(W.__readFormat!==C.format||W.__readType!==C.type)&&(W.__readFormat=C.format,W.__readType=C.type,W.__formatReadable=Ie.textureFormatReadable(C.format),W.__typeReadable=Ie.textureTypeReadable(C.type)),W}this.readRenderTargetPixels=function(C,W,gt,ut,ct,Gt,Qt,Vt=0){if(!(C&&C.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=re.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Qt!==void 0&&(Yt=Yt[Qt],Array.isArray(Yt)&&(Yt=Yt[0])),Yt){It.bindFramebuffer(j.FRAMEBUFFER,Yt);try{const te=C.textures[Vt],de=te.format,Me=te.type;C.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Vt);const Wt=qn(te);if(Wt.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-ut&&gt>=0&&gt<=C.height-ct&&j.readPixels(W,gt,ut,ct,Ot.convert(de),Ot.convert(Me),Gt)}finally{const te=st!==null?re.get(st).__webglFramebuffer:null;It.bindFramebuffer(j.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(C,W,gt,ut,ct,Gt,Qt,Vt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=re.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Qt!==void 0&&(Yt=Yt[Qt],Array.isArray(Yt)&&(Yt=Yt[0])),Yt)if(W>=0&&W<=C.width-ut&&gt>=0&&gt<=C.height-ct){It.bindFramebuffer(j.FRAMEBUFFER,Yt);const te=C.textures[Vt],de=te.format,Me=te.type;C.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Vt);const Wt=qn(te);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Re=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Re),j.bufferData(j.PIXEL_PACK_BUFFER,Gt.byteLength,j.STREAM_READ),j.readPixels(W,gt,ut,ct,Ot.convert(de),Ot.convert(Me),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);const vn=st!==null?re.get(st).__webglFramebuffer:null;It.bindFramebuffer(j.FRAMEBUFFER,vn);const en=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await BE(j,en,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Re),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Gt),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Re),j.deleteSync(en),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,gt=0){const ut=Math.pow(2,-gt),ct=Math.floor(C.image.width*ut),Gt=Math.floor(C.image.height*ut),Qt=W!==null?W.x:0,Vt=W!==null?W.y:0;he.setTexture2D(C,0),j.copyTexSubImage2D(j.TEXTURE_2D,gt,0,0,Qt,Vt,ct,Gt),It.unbindTexture()},this.copyTextureToTexture=function(C,W,gt=null,ut=null,ct=0,Gt=0){let Qt,Vt,Yt,te,de,Me,Wt,Re,vn;const en=C.isCompressedTexture?C.mipmaps[Gt]:C.image;if(gt!==null)Qt=gt.max.x-gt.min.x,Vt=gt.max.y-gt.min.y,Yt=gt.isBox3?gt.max.z-gt.min.z:1,te=gt.min.x,de=gt.min.y,Me=gt.isBox3?gt.min.z:0;else{const ye=Math.pow(2,-ct);Qt=Math.floor(en.width*ye),Vt=Math.floor(en.height*ye),C.isDataArrayTexture?Yt=en.depth:C.isData3DTexture?Yt=Math.floor(en.depth*ye):Yt=1,te=0,de=0,Me=0}ut!==null?(Wt=ut.x,Re=ut.y,vn=ut.z):(Wt=0,Re=0,vn=0);const He=Ot.convert(W.format),_n=Ot.convert(W.type);let ne;W.isData3DTexture?(he.setTexture3D(W,0),ne=j.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(he.setTexture2DArray(W,0),ne=j.TEXTURE_2D_ARRAY):(he.setTexture2D(W,0),ne=j.TEXTURE_2D),It.activeTexture(j.TEXTURE0),It.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,W.flipY),It.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),It.pixelStorei(j.UNPACK_ALIGNMENT,W.unpackAlignment);const Gn=It.getParameter(j.UNPACK_ROW_LENGTH),Ge=It.getParameter(j.UNPACK_IMAGE_HEIGHT),Oa=It.getParameter(j.UNPACK_SKIP_PIXELS),me=It.getParameter(j.UNPACK_SKIP_ROWS),Xs=It.getParameter(j.UNPACK_SKIP_IMAGES);It.pixelStorei(j.UNPACK_ROW_LENGTH,en.width),It.pixelStorei(j.UNPACK_IMAGE_HEIGHT,en.height),It.pixelStorei(j.UNPACK_SKIP_PIXELS,te),It.pixelStorei(j.UNPACK_SKIP_ROWS,de),It.pixelStorei(j.UNPACK_SKIP_IMAGES,Me);const wi=C.isDataArrayTexture||C.isData3DTexture,Hi=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){const ye=re.get(C),qe=re.get(W),mi=re.get(ye.__renderTarget),hn=re.get(qe.__renderTarget);It.bindFramebuffer(j.READ_FRAMEBUFFER,mi.__webglFramebuffer),It.bindFramebuffer(j.DRAW_FRAMEBUFFER,hn.__webglFramebuffer);for(let yn=0;yn<Yt;yn++)wi&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,re.get(C).__webglTexture,ct,Me+yn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,re.get(W).__webglTexture,Gt,vn+yn)),j.blitFramebuffer(te,de,te+Qt,de+Vt,Wt,Re,Wt+Qt,Re+Vt,j.DEPTH_BUFFER_BIT,j.NEAREST);It.bindFramebuffer(j.READ_FRAMEBUFFER,null),It.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(ct!==0||C.isRenderTargetTexture||re.has(C)){const ye=re.get(C),qe=re.get(W);It.bindFramebuffer(j.READ_FRAMEBUFFER,P),It.bindFramebuffer(j.DRAW_FRAMEBUFFER,et);for(let mi=0;mi<Yt;mi++)wi?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ye.__webglTexture,ct,Me+mi):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,ye.__webglTexture,ct),Hi?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,qe.__webglTexture,Gt,vn+mi):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,qe.__webglTexture,Gt),ct!==0?j.blitFramebuffer(te,de,te+Qt,de+Vt,Wt,Re,Wt+Qt,Re+Vt,j.COLOR_BUFFER_BIT,j.NEAREST):Hi?j.copyTexSubImage3D(ne,Gt,Wt,Re,vn+mi,te,de,Qt,Vt):j.copyTexSubImage2D(ne,Gt,Wt,Re,te,de,Qt,Vt);It.bindFramebuffer(j.READ_FRAMEBUFFER,null),It.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Hi?C.isDataTexture||C.isData3DTexture?j.texSubImage3D(ne,Gt,Wt,Re,vn,Qt,Vt,Yt,He,_n,en.data):W.isCompressedArrayTexture?j.compressedTexSubImage3D(ne,Gt,Wt,Re,vn,Qt,Vt,Yt,He,en.data):j.texSubImage3D(ne,Gt,Wt,Re,vn,Qt,Vt,Yt,He,_n,en):C.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Gt,Wt,Re,Qt,Vt,He,_n,en.data):C.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Gt,Wt,Re,en.width,en.height,He,en.data):j.texSubImage2D(j.TEXTURE_2D,Gt,Wt,Re,Qt,Vt,He,_n,en);It.pixelStorei(j.UNPACK_ROW_LENGTH,Gn),It.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ge),It.pixelStorei(j.UNPACK_SKIP_PIXELS,Oa),It.pixelStorei(j.UNPACK_SKIP_ROWS,me),It.pixelStorei(j.UNPACK_SKIP_IMAGES,Xs),Gt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&j.generateMipmap(ne),It.unbindTexture()},this.initRenderTarget=function(C){re.get(C).__webglFramebuffer===void 0&&he.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?he.setTextureCube(C,0):C.isData3DTexture?he.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?he.setTexture2DArray(C,0):he.setTexture2D(C,0),It.unbindTexture()},this.resetState=function(){k=0,G=0,st=null,It.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ha}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),i.unpackColorSpace=Be._getUnpackColorSpace()}}const fS={type:"change"},Wm={type:"start"},hM={type:"end"},$c=new wf,hS=new wa,xR=Math.cos(70*kE.DEG2RAD),Fn=new Q,Mi=2*Math.PI,je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Lp=1e-6;class SR extends E1{constructor(t,i=null){super(t,i),this.state=je.NONE,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Uo.ROTATE,MIDDLE:Uo.DOLLY,RIGHT:Uo.PAN},this.touches={ONE:Do.ROTATE,TWO:Do.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new Hs,this._lastTargetPosition=new Q,this._quat=new Hs().setFromUnitVectors(t.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ym,this._sphericalDelta=new ym,this._scale=1,this._panOffset=new Q,this._rotateStart=new se,this._rotateEnd=new se,this._rotateDelta=new se,this._panStart=new se,this._panEnd=new se,this._panDelta=new se,this._dollyStart=new se,this._dollyEnd=new se,this._dollyDelta=new se,this._dollyDirection=new Q,this._mouse=new se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=yR.bind(this),this._onPointerDown=MR.bind(this),this._onPointerUp=bR.bind(this),this._onContextMenu=DR.bind(this),this._onMouseWheel=AR.bind(this),this._onKeyDown=wR.bind(this),this._onTouchStart=RR.bind(this),this._onTouchMove=CR.bind(this),this._onMouseDown=ER.bind(this),this._onMouseMove=TR.bind(this),this._interceptControlDown=NR.bind(this),this._interceptControlUp=UR.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=je.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fS),this.update(),this.state=je.NONE}pan(t,i){this._pan(t,i),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const i=this.object.position;Fn.copy(i).sub(this.target),Fn.applyQuaternion(this._quat),this._spherical.setFromVector3(Fn),this.autoRotate&&this.state===je.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=Mi:s>Math.PI&&(s-=Mi),l<-Math.PI?l+=Mi:l>Math.PI&&(l-=Mi),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let u=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),u=h!=this._spherical.radius}if(Fn.setFromSpherical(this._spherical),Fn.applyQuaternion(this._quatInverse),i.copy(this.target).add(Fn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=Fn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),u=!!p}else if(this.object.isOrthographicCamera){const d=new Q(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),u=p!==this.object.zoom;const m=new Q(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),h=Fn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):($c.origin.copy(this.object.position),$c.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($c.direction))<xR?this.object.lookAt(this.target):(hS.setFromNormalAndCoplanarPoint(this.object.up,this.target),$c.intersectPlane(hS,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),u=!0)}return this._scale=1,this._performCursorZoom=!1,u||this._lastPosition.distanceToSquared(this.object.position)>Lp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Lp||this._lastTargetPosition.distanceToSquared(this.target)>Lp?(this.dispatchEvent(fS),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Mi/60*this.autoRotateSpeed*t:Mi/60/60*this.autoRotateSpeed}_getZoomScale(t){const i=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,i){Fn.setFromMatrixColumn(i,0),Fn.multiplyScalar(-t),this._panOffset.add(Fn)}_panUp(t,i){this.screenSpacePanning===!0?Fn.setFromMatrixColumn(i,1):(Fn.setFromMatrixColumn(i,0),Fn.crossVectors(this.object.up,Fn)),Fn.multiplyScalar(t),this._panOffset.add(Fn)}_pan(t,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;Fn.copy(l).sub(this.target);let u=Fn.length();u*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*u/s.clientHeight,this.object.matrix),this._panUp(2*i*u/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=t-s.left,u=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(u/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Mi*this._rotateDelta.x/i.clientHeight),this._rotateUp(Mi*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let i=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,u=Math.sqrt(s*s+l*l);this._dollyStart.set(0,u)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),l=.5*(t.pageX+s.x),u=.5*(t.pageY+s.y);this._rotateEnd.set(l,u)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Mi*this._rotateDelta.x/i.clientHeight),this._rotateUp(Mi*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,u=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,u),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(t.pageX+i.x)*.5,d=(t.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(t){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId)return!0;return!1}_trackPointer(t){let i=this._pointerPositions[t.pointerId];i===void 0&&(i=new se,this._pointerPositions[t.pointerId]=i),i.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const i=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(t){const i=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function MR(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function yR(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function bR(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hM),this.state=je.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],i=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:i.x,pageY:i.y});break}}function ER(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Uo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=je.DOLLY;break;case Uo.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=je.ROTATE}break;case Uo.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=je.PAN}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(Wm)}function TR(r){switch(this.state){case je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function AR(r){this.enabled===!1||this.enableZoom===!1||this.state!==je.NONE||(r.preventDefault(),this.dispatchEvent(Wm),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(hM))}function wR(r){this.enabled!==!1&&this._handleKeyDown(r)}function RR(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case Do.ROTATE:if(this.enableRotate===!1){this.state=je.NONE;break}this._handleTouchStartRotate(r),this.state=je.TOUCH_ROTATE;break;case Do.PAN:if(this.enablePan===!1){this.state=je.NONE;break}this._handleTouchStartPan(r),this.state=je.TOUCH_PAN;break;default:this.state=je.NONE}break;case 2:switch(this.touches.TWO){case Do.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=je.TOUCH_DOLLY_PAN;break;case Do.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=je.TOUCH_DOLLY_ROTATE;break;default:this.state=je.NONE}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(Wm)}function CR(r){switch(this._trackPointer(r),this.state){case je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=je.NONE}}function DR(r){this.enabled!==!1&&r.preventDefault()}function NR(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function UR(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ff={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Vo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const LR=new tM(-1,1,1,-1,0,1);class OR extends wn{constructor(){super(),this.setAttribute("position",new un([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new un([0,2,0,0,2,0],2))}}const PR=new OR;class Ym{constructor(t){this._mesh=new di(PR,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,LR)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class IR extends Vo{constructor(t,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,t instanceof mn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=$l.clone(t.uniforms),this.material=new mn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ym(this.material)}render(t,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class dS extends Vo{constructor(t,i){super(),this.scene=t,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,i,s){const l=t.getContext(),u=t.state;u.buffers.color.setMask(!1),u.buffers.depth.setMask(!1),u.buffers.color.setLocked(!0),u.buffers.depth.setLocked(!0);let h,d;this.inverse?(h=0,d=1):(h=1,d=0),u.buffers.stencil.setTest(!0),u.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),u.buffers.stencil.setFunc(l.ALWAYS,h,4294967295),u.buffers.stencil.setClear(d),u.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),u.buffers.color.setLocked(!1),u.buffers.depth.setLocked(!1),u.buffers.color.setMask(!0),u.buffers.depth.setMask(!0),u.buffers.stencil.setLocked(!1),u.buffers.stencil.setFunc(l.EQUAL,1,4294967295),u.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),u.buffers.stencil.setLocked(!0)}}class zR extends Vo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class FR{constructor(t,i){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),i===void 0){const s=t.getSize(new se);this._width=s.width,this._height=s.height,i=new Ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ei}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new IR(ff),this.copyPass.material.blending=gr,this.timer=new M1}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,i){this.passes.splice(i,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const i=this.passes.indexOf(t);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(t){for(let i=t+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let l=0,u=this.passes.length;l<u;l++){const h=this.passes[l];if(h.enabled!==!1){if(h.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),h.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),h.needsSwap){if(s){const d=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),p.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}dS!==void 0&&(h instanceof dS?s=!0:h instanceof zR&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(t){if(t===void 0){const i=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,i){this._width=t,this._height=i;const s=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(s,l),this.renderTarget2.setSize(s,l);for(let u=0;u<this.passes.length;u++)this.passes[u].setSize(s,l)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class BR extends Vo{constructor(t,i,s=null,l=null,u=null){super(),this.scene=t,this.camera=i,this.overrideMaterial=s,this.clearColor=l,this.clearAlpha=u,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Se}render(t,i,s){const l=t.autoClear;t.autoClear=!1;let u,h;this.overrideMaterial!==null&&(h=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(u=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(u),this.overrideMaterial!==null&&(this.scene.overrideMaterial=h),t.autoClear=l}}const HR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Se(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Fo extends Vo{constructor(t,i=1,s,l){super(),this.strength=i,this.radius=s,this.threshold=l,this.resolution=t!==void 0?new se(t.x,t.y):new se(256,256),this.clearColor=new Se(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let u=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);this.renderTargetBright=new Ti(u,h,{type:Ei,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){const g=new Ti(u,h,{type:Ei,depthBuffer:!1});g.texture.name="UnrealBloomPass.h"+v,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);const _=new Ti(u,h,{type:Ei,depthBuffer:!1});_.texture.name="UnrealBloomPass.v"+v,_.texture.generateMipmaps=!1,this.renderTargetsVertical.push(_),u=Math.round(u/2),h=Math.round(h/2)}const d=HR;this.highPassUniforms=$l.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mn({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const p=[6,10,14,18,22];u=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(p[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new se(1/u,1/h),u=Math.round(u/2),h=Math.round(h/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new Q(1,1,1),new Q(1,1,1),new Q(1,1,1),new Q(1,1,1),new Q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$l.clone(ff.uniforms),this.blendMaterial=new mn({uniforms:this.copyUniforms,vertexShader:ff.vertexShader,fragmentShader:ff.fragmentShader,premultipliedAlpha:!0,blending:ti,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Se,this._oldClearAlpha=1,this._basic=new Jl,this._fsQuad=new Ym(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,i){let s=Math.round(t/2),l=Math.round(i/2);this.renderTargetBright.setSize(s,l);for(let u=0;u<this.nMips;u++)this.renderTargetsHorizontal[u].setSize(s,l),this.renderTargetsVertical[u].setSize(s,l),this.separableBlurMaterials[u].uniforms.invSize.value=new se(1/s,1/l),s=Math.round(s/2),l=Math.round(l/2)}render(t,i,s,l,u){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const h=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),u&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let d=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this._fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[p].uniforms.direction.value=Fo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[p]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=Fo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[p]),t.clear(),this._fsQuad.render(t),d=this.renderTargetsVertical[p];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,u&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(s),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=h}_getSeparableBlurMaterial(t){const i=[],s=t/3;for(let h=0;h<t;h++)i.push(.39894*Math.exp(-.5*h*h/(s*s))/s);const l=[],u=[];for(let h=1;h<t;h+=2){const d=i[h],p=h+1<t?i[h+1]:0,m=d+p;l.push((h*d+(h+1)*p)/m),u.push(m)}return new mn({defines:{KERNEL_PAIRS:l.length},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:l},gaussianWeights:{value:u}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new mn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Fo.BlurDirectionX=new se(1,0);Fo.BlurDirectionY=new se(0,1);const tf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class GR extends Vo{constructor(){super(),this.isOutputPass=!0,this.uniforms=$l.clone(tf.uniforms),this.material=new JS({name:tf.name,uniforms:this.uniforms,vertexShader:tf.vertexShader,fragmentShader:tf.fragmentShader}),this._fsQuad=new Ym(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,i,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Be.getTransfer(this._outputColorSpace)===tn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Rm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Cm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ef?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Um?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Dm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Zl=8.6;function Bo(r){return r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2}function pS(r){return r===1?1:1-Math.pow(2,-10*r)}const VR=`
  uniform float uCurveR;
  varying vec2 vUv;
  varying vec3 vPos;
  void main() {
    vUv = uv;
    vec3 p = position;
    // 把平面卷成柱面：照片像"贴"在树/星球表面上，而不是举在面前的一张卡
    if (uCurveR > 0.001) {
      float th = p.x / uCurveR;
      p.x = uCurveR * sin(th);
      p.z = uCurveR * cos(th) - uCurveR;
    }
    vPos = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,kR=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform float uSoft;
  uniform float uTime;
  uniform float uSeed;
  uniform float uGlow;
  uniform float uFuse;
  uniform vec2 uDust;
  // 指针在照片局部空间的位置：这里被"挖空"，由粒子接管
  uniform vec3 uHole;
  uniform float uHoleR;
  uniform float uHoleOn;
  // 聚焦时把照片装进一张拍立得相框：0 = 没有框，1 = 完整白边
  uniform float uFrame;
  varying vec2 vUv;
  varying vec3 vPos;

  void main() {
    // 白边：左右与上方窄、下方宽（拍立得留白）
    float b = uFrame * 0.052;
    vec2 puv = (vUv - vec2(b, b * 2.6)) / vec2(1.0 - b * 2.0, 1.0 - b * 3.6);
    float inPhoto =
      step(0.0, puv.x) * step(puv.x, 1.0) * step(0.0, puv.y) * step(puv.y, 1.0);
    vec4 tex = texture2D(uMap, clamp(puv, 0.0, 1.0));
    // 边缘不是淡出，而是随机"碎成星尘"，和粒子世界的语言一致
    vec2 d = min(vUv, 1.0 - vUv);
    float edge = smoothstep(0.0, uSoft, min(d.x, d.y));
    float grain = fract(sin(dot(floor(vUv * uDust), vec2(12.9898, 78.233))) * 43758.5453);
    // 融合时用随机颗粒把边缘打散；聚焦（uFuse=0）时用平滑淡出，保持照片干净
    float dustKeep = step(grain, 0.35 + 0.65 * edge);
    float softKeep = smoothstep(0.0, uSoft, min(d.x, d.y));
    float keep = mix(softKeep, dustKeep, uFuse);
    // uFuse=1：暗部变透明，照片像"长"进粒子形状里；uFuse=0：完整还原照片
    float lum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    float vis = smoothstep(0.02, 0.32, lum);
    float alpha = tex.a * keep * uOpacity * mix(1.0, 0.55 + 0.45 * vis, uFuse);
    // 指针靠近的地方把照片"挖空"，露出来的位置由同位置的粒子接管（散成星尘）
    float hd = distance(vPos, uHole);
    float hole = smoothstep(uHoleR, uHoleR * 1.75, hd);
    alpha *= mix(1.0, hole, uHoleOn);
    float breathe = 0.96 + 0.04 * sin(uTime * 0.9 + uSeed * 6.2831);
    vec3 col = tex.rgb * breathe * uGlow;
    // 相框：照片外的那圈画成暖白纸卡，并且保持不透明
    float frameAmt = (1.0 - inPhoto) * step(0.01, uFrame);
    col = mix(col, vec3(0.95, 0.93, 0.88), frameAmt);
    // 相框是干净的纸卡（不参与边缘星尘打散），只在最外沿 2% 轻微柔化
    alpha = mix(alpha, smoothstep(0.0, 0.018, min(d.x, d.y)) * uOpacity, frameAmt);
    gl_FragColor = vec4(col, alpha);
  }
`;class XR{object;mesh;material;planeWidth;mixValue=0;mixFrom=0;mixTo=0;mixStart=0;mixDur=0;mixEase=Bo;turbulence=.32;yaw=0;pitch=0;curveR=0;dir;spin;sourceUrl;cord;ring;cordGeo;cordMat;ringGeo;ringMat;constructor(t,i,s={}){const l=s.planeHeight??Zl,u=l*(i||1);this.planeWidth=u,this.sourceUrl=s.sourceUrl;const h=new br(u,l,48,1);this.material=new mn({uniforms:{uMap:{value:t},uOpacity:{value:1},uSoft:{value:.22},uTime:{value:0},uSeed:{value:Math.random()},uGlow:{value:1.08},uCurveR:{value:0},uDust:{value:new se(230,290)},uFuse:{value:1},uHole:{value:new Q(999,999,999)},uHoleR:{value:1.15},uHoleOn:{value:0},uFrame:{value:0}},vertexShader:VR,fragmentShader:kR,transparent:!0,depthWrite:!1,depthTest:!0,side:yi}),this.mesh=new di(h,this.material),this.mesh.frustumCulled=!1,this.object=new da,this.object.add(this.mesh),this.cordGeo=new Gm(.03,.03,1.5,6),this.cordMat=new Jl({color:15122810}),this.cord=new di(this.cordGeo,this.cordMat),this.cord.position.set(0,l*.5+.75,0),this.mesh.add(this.cord),this.ringGeo=new km(.13,.03,6,14),this.ringMat=new Jl({color:15122810}),this.ring=new di(this.ringGeo,this.ringMat),this.ring.position.set(0,l*.5+1.5,0),this.mesh.add(this.ring);const d=Math.random()*Math.PI*2,p=Math.acos(2*Math.random()-1);this.dir=new Q(Math.sin(p)*Math.cos(d)*1.35,Math.cos(p)*.8,Math.sin(p)*Math.sin(d)*.95),this.spin=new Q((Math.random()-.5)*.9,(Math.random()-.5)*1.1,(Math.random()-.5)*.7)}get mix(){return this.mixValue}get opacity(){return this.material.uniforms.uOpacity.value}animateMix(t,i=1.2,s=Bo){this.mixFrom=this.mixValue,this.mixTo=t,this.mixStart=performance.now()/1e3,this.mixDur=i,this.mixEase=s}setMixImmediate(t){this.mixValue=t,this.mixDur=0,this.applyTransform(0)}setTurbulence(t){this.turbulence=t}setOpacity(t){this.material.uniforms.uOpacity.value=t}setCurve(t){this.material.uniforms.uCurveR.value=Math.max(0,t)}setFuse(t){this.material.uniforms.uFuse.value=t}setFrame(t){this.material.uniforms.uFrame.value=Math.max(0,Math.min(1,t))}setHole(t,i=1.15){const s=this.material.uniforms.uHole.value;t?(s.copy(t),this.material.uniforms.uHoleOn.value=1):(s.set(999,999,999),this.material.uniforms.uHoleOn.value=0),this.material.uniforms.uHoleR.value=i}applyTransform(t){const i=(1-this.mixValue)*this.turbulence,s=Math.sin(t*.7+this.material.uniforms.uSeed.value*6.28)*.05;this.mesh.position.set(this.dir.x*i*3.2,this.dir.y*i*3.2+s,this.dir.z*i*2.4),this.mesh.rotation.set(this.spin.x*i,this.spin.y*i,this.spin.z*i);const l=1-i*.22;this.mesh.scale.setScalar(l)}update(t){if(this.mixDur>0){const i=Math.min(1,(performance.now()/1e3-this.mixStart)/this.mixDur);this.mixValue=this.mixFrom+(this.mixTo-this.mixFrom)*this.mixEase(i),i>=1&&(this.mixDur=0)}this.material.uniforms.uTime.value=t,this.applyTransform(t)}dispose(){this.mesh.geometry.dispose(),this.cordGeo.dispose(),this.cordMat.dispose(),this.ringGeo.dispose(),this.ringMat.dispose(),this.material.uniforms.uMap.value?.dispose(),this.material.dispose(),this.sourceUrl&&URL.revokeObjectURL(this.sourceUrl)}}const WR=`
  uniform float uCurveR;
  uniform float uTime;
  uniform float uMix;
  uniform float uTurb;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uPointer;
  uniform float uPush;
  uniform float uRadius;
  uniform float uFuse;

  attribute float aSize;
  attribute float aRand;
  attribute float aAlpha;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vNear;
  varying float vBurst;

  void main() {
    vColor = color;
    vec3 p = position;

    // 卷成柱面：照片像贴在树/星球的弧面上，而不是举在面前的一块平面
    if (uCurveR > 0.001) {
      float th = p.x / uCurveR;
      p.x = uCurveR * sin(th);
      p.z = uCurveR * cos(th) - uCurveR;
    }

    float seed = aRand * 6.2831853;
    float spread = (1.0 - uMix) * uTurb;

    // 静止时极轻微呼吸；散开时整团漂出去
    p += vec3(
      sin(uTime * 0.55 + seed * 1.7),
      cos(uTime * 0.48 + seed * 2.3),
      sin(uTime * 0.42 + seed * 1.1)
    ) * (0.012 + spread * 1.5);
    p += (vec3(fract(seed * 7.13), fract(seed * 3.71), fract(seed * 5.37)) - 0.5) * spread * 7.0;

    // 指针/手把粒子推开：越近推得越远，离开后自然弹回原位（无状态，纯距离场）
    vec3 toP = p - uPointer;
    float dist = length(toP);
    float near = smoothstep(uRadius, 0.0, dist);
    p += normalize(toP + vec3(0.0001, 0.001, 0.0002)) * near * uPush * 2.4;
    p.y += near * uPush * 0.45;
    p.z += near * uPush * 0.6;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float px = uSize * aSize * uPixelRatio / max(0.6, -mv.z);
    gl_PointSize = clamp(px, 1.0, 11.0 * uPixelRatio);

    // 融合状态下暗部更淡，粒子形状里"透"出来
    float twinkle = 0.9 + 0.1 * sin(uTime * 2.1 + seed * 4.0);
    vAlpha = aAlpha * twinkle * mix(0.55, 1.0, uMix) * mix(1.0, 0.55 + 0.45 * aRand, uFuse);
    // 只有"被扰动"的粒子才可见：静止时交给清晰的贴图，散开/被推开时才露出粒子
    vNear = near;
    vBurst = 1.0 - uMix;
  }
`,YR=`
  uniform float uOpacity;
  uniform float uHoleOn;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vNear;
  varying float vBurst;

  void main() {
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    // 静止时粒子让位给清晰贴图：只有被推开或整团散开时才显形
    float reveal = max(smoothstep(0.04, 0.45, vNear), smoothstep(0.02, 0.4, vBurst));
    float vis = mix(1.0, reveal, uHoleOn);
    if (vis < 0.01) discard;
    float a = exp(-d * d * 2.6);
    gl_FragColor = vec4(vColor, a * vAlpha * uOpacity * vis);
  }
`,wo=r=>r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4);class qR{object;material;planeWidth;count;card;points;yaw=0;pitch=0;curveR=0;mixValue=0;mixFrom=0;mixTo=0;mixElapsed=0;mixDur=0;mixEase=Bo;opacityValue=1;turbulence=.35;sourceUrl;pointerOn=!1;holeLocal=new Q;constructor(t,i,s={}){this.sourceUrl=s.sourceUrl;const l=Math.max(2e3,Math.min(26e3,Math.round(s.budget??2e4)));this.planeWidth=Zl*(Number.isFinite(i)&&i>0?i:1);const u=Math.max(24,Math.round(Math.sqrt(l*(this.planeWidth/Zl)))),h=Math.max(24,Math.round(l/u)),d=document.createElement("canvas");d.width=u,d.height=h;const p=d.getContext("2d",{willReadFrequently:!0});if(!p)throw new Error("无法创建 2D 上下文");p.drawImage(t,0,0,u,h);const m=p.getImageData(0,0,u,h).data;let v=0;for(let D=0;D<m.length;D+=4)v+=wo(m[D]/255)*.299+wo(m[D+1]/255)*.587+wo(m[D+2]/255)*.114;const g=v/Math.max(1,m.length/4),_=Math.min(1.9,Math.max(.85,.14/Math.max(.02,g))),x=[],E=[],T=[],y=[],M=[];this.planeWidth/2;for(let D=0;D<h;D++)for(let z=0;z<u;z++){const L=(D*u+z)*4;if(m[L+3]/255<.12)continue;const U=m[L]/255,X=m[L+1]/255,B=m[L+2]/255,V=U*.299+X*.587+B*.114;if(V<.02&&Math.random()>.5)continue;const Z=(z+Math.random())/u,ht=(D+Math.random())/h;x.push((Z-.5)*this.planeWidth,(.5-ht)*Zl,0);const P=V>.5?1-.35*Math.min(1,(V-.5)/.5):1,et=_*P;E.push(wo(U)*et,wo(X)*et,wo(B)*et),T.push(.7+V*.95+Math.random()*.25),y.push(Math.random()),M.push(.2+.8*Math.pow(V,.55))}x.length===0&&(x.push(0,0,0),E.push(.5,.5,.5),T.push(1),y.push(Math.random()),M.push(1));const R=new wn;R.setAttribute("position",new un(x,3)),R.setAttribute("color",new un(E,3)),R.setAttribute("aSize",new un(T,1)),R.setAttribute("aRand",new un(y,1)),R.setAttribute("aAlpha",new un(M,1)),this.count=y.length,this.material=new mn({uniforms:{uCurveR:{value:0},uTime:{value:0},uMix:{value:0},uTurb:{value:this.turbulence},uSize:{value:13},uPixelRatio:{value:Math.min(2,window.devicePixelRatio||1)},uPointer:{value:new Q(999,999,999)},uPush:{value:.85},uRadius:{value:1.15},uFuse:{value:.9},uOpacity:{value:1},uHoleOn:{value:0}},vertexShader:WR,fragmentShader:YR,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0}),this.object=new da,this.points=new xr(R,this.material),this.points.frustumCulled=!1;const O=new Yn(t);O.colorSpace=Ln,O.minFilter=Ca,O.magFilter=On,O.generateMipmaps=!0,O.anisotropy=8,O.needsUpdate=!0,this.card=new XR(O,Number.isFinite(i)&&i>0?i:1,{sourceUrl:s.sourceUrl}),this.object.add(this.card.object),this.object.add(this.points)}get mix(){return this.mixValue}get opacity(){return this.opacityValue}get particles(){return this.count}setPointer(t){const i=this.material.uniforms.uPointer.value;t?(this.object.updateWorldMatrix(!0,!1),this.holeLocal.copy(t),this.object.worldToLocal(this.holeLocal),i.copy(this.holeLocal),this.pointerOn=!0):(i.set(999,999,999),this.pointerOn=!1),this.material.uniforms.uHoleOn.value=this.pointerOn?1:0,this.card.setHole(this.pointerOn?this.holeLocal:null)}setPointerStrength(t){this.material.uniforms.uPush.value=t}setTurbulence(t){this.turbulence=t,this.material.uniforms.uTurb.value=t}setOpacity(t){this.opacityValue=t,this.material.uniforms.uOpacity.value=t}setCurve(t){this.curveR=t,this.material.uniforms.uCurveR.value=t,this.card.setCurve(t)}setFuse(t){const i=Math.max(0,Math.min(1,t));this.material.uniforms.uFuse.value=i,this.card.setFuse(i)}setFrame(t){this.card.setFrame(t)}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t}setSize(t){this.material.uniforms.uSize.value=t}animateMix(t,i=1,s){this.mixFrom=this.mixValue,this.mixTo=t,this.mixElapsed=0,this.mixDur=Math.max(1e-4,i),this.mixEase=s??Bo}setMixImmediate(t){this.mixValue=t,this.mixFrom=t,this.mixTo=t,this.mixDur=0,this.material.uniforms.uMix.value=t}update(t){if(this.material.uniforms.uTime.value=t,this.mixDur>0){this.mixElapsed+=1/60;const i=Math.min(1,this.mixElapsed/this.mixDur);this.mixValue=this.mixFrom+(this.mixTo-this.mixFrom)*this.mixEase(i),i>=1&&(this.mixDur=0),this.material.uniforms.uMix.value=this.mixValue}this.card.setOpacity(this.opacityValue*Math.pow(Math.max(0,this.mixValue),.5)),this.card.update(t)}dispose(){this.points.geometry.dispose(),this.material.dispose(),this.card.dispose()}}const ZR=`
  uniform float uTime;
  uniform float uPixelRatio;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aRand;
  varying vec3 vColor;
  varying float vA;
  void main(){
    vColor = aColor;
    vA = 0.65 + 0.35 * sin(uTime * 0.9 + aRand * 40.0);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio * 2.2;
  }
`,jR=`
  varying vec3 vColor;
  varying float vA;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, a * vA * 0.9);
  }
`,KR=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec3 uPointer;
  uniform float uPointerOn;
  uniform float uPush;
  uniform float uBuild;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aRand;
  varying vec3 vColor;
  varying float vA;
  void main(){
    vColor = aColor;
    vA = 0.74 + 0.26 * sin(uTime * 1.6 + aRand * 36.0);
    // 开场时粒子从树底往上逐层"生长"出来（uBuild 0→1）
    float cutY = -4.8 + uBuild * 10.6;
    float reveal = 1.0 - smoothstep(cutY - 0.7, cutY + 0.7, position.y);
    vA *= reveal;
    vec3 p = position;
    // 指针/手靠近：装饰粒子被推开，离开后弹回原位（形状不变）
    if (uPointerOn > 0.5) {
      vec3 toP = p - uPointer;
      float dist = length(toP);
      float near = smoothstep(1.65, 0.0, dist);
      p += normalize(toP + vec3(0.0001, 0.001, 0.0002)) * near * uPush;
      p.y += near * uPush * 0.25;
    }
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uPixelRatio * 26.0 / max(1.0, -mv.z), 1.0, 5.5 * uPixelRatio);
  }
`,QR=`
  uniform float uFade;
  varying vec3 vColor;
  varying float vA;
  void main(){
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    float a = exp(-d * d * 8.5);
    // 粒子重叠很多，需要逐点压暗，否则叠加后会糊成白色
    gl_FragColor = vec4(vColor * 0.36, a * vA * uFade);
  }
`,JR=`
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aSeed;
  attribute float aSize;
  varying float vA;
  void main(){
    vec3 p = position;
    float fall = mod(p.y + 11.0 - uTime * (0.55 + aSeed * 0.75), 22.0) - 11.0;
    p.y = fall;
    p.x += sin(uTime * 0.35 + aSeed * 12.0) * 0.9;
    p.z += cos(uTime * 0.28 + aSeed * 9.0) * 0.6;
    vA = 0.25 + aSeed * 0.5;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio * 2.6 / max(0.6, -mv.z * 0.06);
  }
`,$R=`
  varying float vA;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(0.86, 0.93, 1.0, a * vA);
  }
`,t3=[{id:"tree",name:"圣诞树",hint:"照片挂在树上，围成一圈",camera:19},{id:"planet",name:"照片星球",hint:"照片铺满星球表面",camera:22},{id:"galaxy",name:"星空回忆",hint:"照片沿着星旋臂散开",camera:24},{id:"gift",name:"礼物盒",hint:"照片贴着礼盒的六个面",camera:20},{id:"free",name:"自由空间",hint:"照片排成一条弧线，随手排列",camera:15.5}],zi=Math.PI*2;function dM(r){return r==="galaxy"?.46:r==="planet"?.28:0}function pM(r,t,i,s){if(!r)return[t,i,s];const l=Math.cos(r),u=Math.sin(r);return[t,i*l-s*u,i*u+s*l]}function Fi(r,t){return r+Math.random()*(t-r)}function e3(r,t,i){const s=Math.max(1,i);switch(r){case"tree":{const d=Math.PI*.82,p=-d/2+(t+.5)/s*d,m=.26+t*.6180339%1*.46,v=.86+.14*Math.pow(Math.abs(Math.sin(m*Math.PI*7+.4)),.7),g=3.78*Math.pow(1-m,.92)*v,_=-3.72+m*7.95,x=g+.62,E=Math.sin(p)*x,T=Math.cos(p)*x,y=Math.atan2(-E,15.5-T);return{x:E,y:_,z:T,scale:s===1?.26:s<=3?.2:s<=6?.16:.13,yaw:y,pitch:0,curveR:0}}case"planet":{const u=2+Fi(-.8,1.2)+(s>1?t%2?-.7:.7:0),h=Math.sqrt(Math.max(.4,(7.8*.6)**2-u*u)),d=(t+.5)/s*Math.PI*.68-Math.PI*.34,p=Math.sin(d)*h,m=Math.cos(d)*h;return{x:p,y:u*.6,z:m,scale:.42,yaw:Math.atan2(p,m),pitch:0,curveR:7.8*.9}}case"galaxy":{const l=t%2===0?0:Math.PI,u=3.6+t/s*6,h=l+u*.62+Fi(-.12,.12);return{x:Math.cos(h)*u,y:1.1+Fi(0,.8),z:Math.sin(h)*u*.86,scale:.4,yaw:Math.atan2(Math.cos(h)*u,Math.sin(h)*u*.86),pitch:-Math.PI/2+.18,curveR:0}}case"gift":{const l=t%6,u=6.4,h=Fi(-.36,.36)*u,d=Fi(-.36,.36)*u,p=u*.5,m=[{x:h,y:d,z:p,yaw:0},{x:h,y:d,z:-p,yaw:Math.PI},{x:p,y:d,z:h,yaw:Math.PI/2},{x:-p,y:d,z:h,yaw:-Math.PI/2},{x:h,y:p,z:d,yaw:0},{x:h,y:-p,z:d,yaw:0}][l];return{...m,scale:.42,yaw:m.yaw,pitch:0,curveR:0}}default:{const l=s<=3?s:3,u=Math.ceil(s/l),h=t%l,d=Math.floor(t/l),p=4.9,m=Math.min(4,7.6/Math.max(1,u)),v=(h-(l-1)/2)*p,g=2.6+(t%2?-.45:.45);return{x:v,y:((u-1)/2-d)*m+.2,z:g,scale:s===1?.62:s<=4?.42:.34,yaw:Math.atan2(v,g),pitch:0,curveR:0}}}}function n3(r,t,i){const s=e3(r,t,i),[l,u,h]=pM(dM(r),s.x,s.y,s.z);return{...s,x:l,y:u,z:h}}function si(r,t,i,s,l,u,h,d,p){r.p.push(t,i,s),r.c.push(l,u,h),r.s.push(d),r.z.push(p)}function su(r){return{positions:new Float32Array(r.p),colors:new Float32Array(r.c),sizes:new Float32Array(r.s),seeds:new Float32Array(r.z)}}function i3(){const r={p:[],c:[],s:[],z:[]},t=7,i=-3.72,s=7.95,l=3.85,u=s/t,h=2800;for(let g=0;g<t;g++){const _=g/t,x=i+_*s,E=l*Math.pow(1-_*.92,.92),T=u*1.26;for(let y=0;y<h;y++){const M=Math.pow(Math.random(),.9),R=Math.random()*zi,O=E*(1-.84*M)*(.96+.06*Math.sin(R*12+g*1.7)),D=Math.max(0,1-M/.36),z=x+M*T-.28*D*D,L=Math.cos(R)*O,b=Math.sin(R)*O,U=O>.001?.58+.42*(b/O*.5+.5):.8;if(M<.22&&Math.random()<.72){const X=(.72+.28*Math.random())*U;si(r,L,z,b,.85*X,.95*X,1*X,1.4+Math.random()*1.7,Math.random())}else{const X=Math.random();let B=.62,V=.84,Z=1;X<.45?(B=.82,V=.92,Z=1):X<.72?(B=.5,V=.78,Z=1):X<.86?(B=.38,V=.92,Z=.72):X<.95?(B=1,V=.82,Z=.5):(B=1,V=.68,Z=.78);const ht=(.35+.45*M)*U+.12;si(r,L,z,b,B*ht,V*ht,Z*ht,.85+Math.random()*1.2,Math.random())}}for(let y=0;y<220;y++){const M=Math.random()*zi,R=E*(.98+Math.random()*.06),O=x-.26+Math.random()*.14,D=.62+Math.random()*.38;si(r,Math.cos(M)*R,O,Math.sin(M)*R,.82*D,.94*D,1*D,1.2+Math.random()*1.6,Math.random())}}for(let g=0;g<2e3;g++){const _=Math.pow(Math.random(),.8),x=i+_*s,E=l*Math.pow(1-_*.92,.92),T=Math.random()*zi,y=E*Math.random()*.62,M=.26+Math.random()*.26;si(r,Math.cos(T)*y,x,Math.sin(T)*y,.18*M,.52*M,.62*M,.8+Math.random()*1,Math.random())}const d=1500;for(let g=0;g<d;g++){const _=(g+.5)/d,x=_,E=i+.25+x*(s-.55),T=l*Math.pow(1-x*.92,.92)*1.02,y=_*zi*5.5+.4;si(r,Math.cos(y)*T,E+(Math.random()-.5)*.12,Math.sin(y)*T,1,.74+Math.random()*.18,.36+Math.random()*.2,2+Math.random()*1.5,Math.random())}const p=420,m=[[1,.3,.36],[1,.8,.38],[.36,.68,1],[1,.52,.82],[.55,1,.72]];for(let g=0;g<p;g++){const _=Math.pow(Math.random(),.8)*.9,x=i+.35+_*(s-.8),E=l*Math.pow(1-_*.92,.92)*1.03,T=Math.random()*zi,y=m[Math.random()*m.length|0];si(r,Math.cos(T)*E,x,Math.sin(T)*E,y[0],y[1],y[2],2.6+Math.random()*1.8,Math.random())}const v=[[.82,.94,1],[.55,.8,1],[1,.86,.6],[1,.62,.74]];for(let g=0;g<3500;g++){const _=Math.random()*zi,x=2.4+Math.pow(Math.random(),.72)*8.6,E=-4.4+Math.random()*10,T=v[Math.random()*v.length|0];si(r,Math.cos(_)*x,E,Math.sin(_)*x*.72-.8,T[0],T[1],T[2],1.1+Math.random()*2.3,Math.random())}for(let g=0;g<300;g++){const _=Math.random()*zi,x=Math.pow(Math.random(),.6)*.62;si(r,Math.cos(_)*x,4.32+Math.sin(_)*x*.8,Math.sin(_)*x,1,.86,.58,1.4+Math.random()*2,Math.random())}return su(r)}function a3(){const r={p:[],c:[],s:[],z:[]},t=6.1,i=4800;for(let s=0;s<i;s++){const l=Math.acos(1-2*Math.random()),u=Math.random()*zi,h=t*(1+Fi(-.012,.012)),d=Math.sin(l)*Math.cos(u)*h,p=Math.cos(l)*h*.92,m=Math.sin(l)*Math.sin(u)*h,v=.5+.5*Math.sin(p*1.6+u*.4);si(r,d,p,m,.16+.28*v,.34+.4*v,.62+.3*v,1.2+Math.random()*1.1,Math.random())}for(let s=0;s<2600;s++){const l=Math.random()*zi,u=8.2+Fi(-.75,.75);si(r,Math.cos(l)*u,Fi(-.28,.28),Math.sin(l)*u,.72,.62,.5,1.1+Math.random()*.9,Math.random())}return su(r)}function s3(){const r={p:[],c:[],s:[],z:[]},t=2,i=6200;for(let s=0;s<i;s++){const l=Math.random()*t|0,u=1.2+Math.pow(Math.random(),.6)*10.5,h=l/t*zi+u*.62+Fi(-.16,.16),d=.18+u*.055,p=Math.cos(h)*u+Fi(-d,d),m=Math.sin(h)*u+Fi(-d,d),v=Fi(-.42,.42)*(1-Math.min(1,u/12))+Fi(-.1,.1),g=Math.max(0,1-u/5.2);si(r,p,v,m,.32+.62*g,.36+.42*g,.72-.18*g,.9+Math.random()*1.3,Math.random())}for(let s=0;s<1400;s++){const l=Math.pow(Math.random(),2)*1.5,u=Math.random()*zi,h=Math.acos(1-2*Math.random());si(r,Math.sin(h)*Math.cos(u)*l,Math.cos(h)*l*.5,Math.sin(h)*Math.sin(u)*l,1,.86,.6,1.4+Math.random()*1.4,Math.random())}return su(r)}function r3(){const r={p:[],c:[],s:[],z:[]},i=6.4*.5,s=5200;for(let l=0;l<s;l++){const u=l%12,h=Math.random()*2-1,d=Math.random()<.5?-1:1;let p=0,m=0,v=0;if(u<4?(p=h*i,m=d*i,v=u%2===0?i:-i):u<8?(m=h*i,p=d*i,v=u%2===0?i:-i):(v=h*i,p=d*i,m=u%2===0?i:-i),Math.abs(p)<.55||Math.abs(v)<.55)si(r,p,m,v,1,.3,.34,1.5+Math.random(),Math.random());else{const _=.3+Math.random()*.28;si(r,p,m,v,_,.72*_+.16,.42*_,1.1+Math.random()*1.1,Math.random())}}for(let l=0;l<900;l++){const u=Math.random()*zi,h=Math.pow(Math.random(),.7)*1.5;si(r,Math.cos(u)*h*1.4,i+.4+Math.sin(u)*h*.6,Math.sin(u)*h*1.4,1,.72,.4,1.3+Math.random()*1.3,Math.random())}return su(r)}function o3(){const r={p:[],c:[],s:[],z:[]};for(let t=0;t<2200;t++){const i=Math.acos(1-2*Math.random()),s=Math.random()*zi,l=8+Math.random()*16;si(r,Math.sin(i)*Math.cos(s)*l,Math.cos(i)*l*.7,Math.sin(i)*Math.sin(s)*l,.3,.42,.72,.8+Math.random(),Math.random())}return su(r)}function l3(r){let t;switch(r){case"tree":t=i3();break;case"planet":t=a3();break;case"galaxy":t=s3();break;case"gift":t=r3();break;default:t=o3()}const i=dM(r);if(i){const s=t.positions;for(let l=0;l<s.length;l+=3){const[u,h,d]=pM(i,s[l],s[l+1],s[l+2]);s[l]=u,s[l+1]=h,s[l+2]=d}}return t}const tu=256;function qm(){const r=document.createElement("canvas");r.width=tu,r.height=tu;const t=r.getContext("2d");if(!t)throw new Error("2d context 不可用");return{cv:r,ctx:t}}function Zm(r,t,i,s,l){const u=r.createRadialGradient(t,i,0,t,i,s);u.addColorStop(0,l),u.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=u,r.beginPath(),r.arc(t,i,s,0,Math.PI*2),r.fill()}function u3(r,t){const{cv:i,ctx:s}=qm(),l=tu,u=l*.2,h=l*.36,d=l*.6,p=l*.46;s.fillStyle=r,s.beginPath(),s.roundRect(u,h,d,p,l*.05),s.fill();const m=s.createLinearGradient(u,h,u+d,h+p);return m.addColorStop(0,"rgba(255,255,255,0.22)"),m.addColorStop(.45,"rgba(255,255,255,0)"),m.addColorStop(1,"rgba(0,0,0,0.35)"),s.fillStyle=m,s.beginPath(),s.roundRect(u,h,d,p,l*.05),s.fill(),s.fillStyle=r,s.beginPath(),s.roundRect(u-l*.03,h-l*.09,d+l*.06,l*.13,l*.03),s.fill(),s.fillStyle=t,s.fillRect(l*.46,h-l*.09,l*.08,p+l*.09),s.fillRect(u,h+l*.02,d,l*.06),s.fillStyle="rgba(255,255,255,0.38)",s.fillRect(l*.47,h-l*.09,l*.02,p+l*.09),s.strokeStyle=t,s.lineWidth=l*.045,s.beginPath(),s.ellipse(l*.39,h-l*.12,l*.1,l*.06,-.5,0,Math.PI*2),s.stroke(),s.beginPath(),s.ellipse(l*.61,h-l*.12,l*.1,l*.06,.5,0,Math.PI*2),s.stroke(),Zm(s,l*.5,l*.55,l*.4,"rgba(255,214,150,0.16)"),i}function c3(r,t){const{cv:i,ctx:s}=qm(),l=tu,u=l*.5,h=l*.54,d=l*.3;Zm(s,u,h,Math.min(d*1.45,l*.44),"rgba(255,220,170,0.14)");const p=s.createRadialGradient(u-d*.35,h-d*.42,d*.1,u,h,d);return p.addColorStop(0,"#ffffff"),p.addColorStop(.18,r),p.addColorStop(1,t),s.fillStyle=p,s.beginPath(),s.arc(u,h,d,0,Math.PI*2),s.fill(),s.fillStyle="rgba(255,255,255,0.75)",s.beginPath(),s.ellipse(u-d*.34,h-d*.4,d*.22,d*.14,-.6,0,Math.PI*2),s.fill(),s.fillStyle="#e8c580",s.fillRect(u-l*.05,h-d-l*.05,l*.1,l*.07),s.strokeStyle="rgba(232,197,128,0.7)",s.lineWidth=l*.012,s.beginPath(),s.arc(u,h-d-l*.06,l*.045,Math.PI,0),s.stroke(),i}function f3(){const{cv:r,ctx:t}=qm(),i=tu,s=i*.5,l=i*.3,u=i*.74;Zm(t,s,i*.55,i*.4,"rgba(255,226,160,0.18)");const h=t.createLinearGradient(s-i*.22,l,s+i*.22,u);return h.addColorStop(0,"#fff3cf"),h.addColorStop(.45,"#f0c169"),h.addColorStop(1,"#a5762c"),t.fillStyle=h,t.beginPath(),t.moveTo(s-i*.07,l),t.bezierCurveTo(s-i*.3,l+i*.1,s-i*.26,u-i*.06,s-i*.3,u),t.lineTo(s+i*.3,u),t.bezierCurveTo(s+i*.26,u-i*.06,s+i*.3,l+i*.1,s+i*.07,l),t.closePath(),t.fill(),t.fillStyle="#7a5420",t.beginPath(),t.ellipse(s,u,i*.3,i*.055,0,0,Math.PI*2),t.fill(),t.strokeStyle="#e8c580",t.lineWidth=i*.035,t.beginPath(),t.arc(s,l-i*.02,i*.055,Math.PI,0),t.stroke(),t.fillStyle="rgba(255,255,255,0.5)",t.beginPath(),t.ellipse(s-i*.12,l+i*.16,i*.035,i*.11,-.2,0,Math.PI*2),t.fill(),r}const mS=new Map;function h3(r,t){const i=`${r}:${t}`,s=mS.get(i);if(s)return s;let l;if(r==="gift"){const h=["#d8434a","#3f74d8","#2f9a6a","#b64bd0"],d=["#ffd88a","#ffe1ea","#ffd88a","#f6e7ff"];l=u3(h[t%h.length],d[t%d.length])}else if(r==="bauble"){const h=["#ffd98a","#ff9ec4","#8fd6ff","#c2a4ff"][t%4],d=["#8a5a1f","#8e2f55","#1f4a78","#4a2a7a"][t%4];l=c3(h,d)}else l=f3();const u=new Yn(l);return u.colorSpace=Ln,u.needsUpdate=!0,u.minFilter=Ca,u.magFilter=On,u.generateMipmaps=!0,u.anisotropy=4,mS.set(i,u),u}function d3(r=18){const t=[],i=["gift","bauble","bell","bauble"];for(let s=0;s<r;s++){const l=i[s%i.length],u=new Fs({map:h3(l,s),transparent:!0,depthWrite:!1,blending:vr}),h=new _r(u),d=s/r*Math.PI*2+s%3*.19,p=7+s*1.9%3.2,m=-2.8+s*2.7%5.8,v=.3+s*.21%.26;h.position.set(Math.cos(d)*p,m,Math.sin(d)*p*.62-1.2),h.scale.set(v,v,1),t.push({sprite:h,baseY:m,phase:s*.77,spin:(s%5-2)*.06})}return t}function p3(r,t,i){for(const s of r)s.sprite.position.y=s.baseY+Math.sin(t*.55+s.phase)*.14,s.sprite.material.rotation+=s.spin*.004,s.sprite.material.opacity=Math.max(0,Math.min(1,i)),s.sprite.visible=i>.01}const m3=`
  varying vec2 vUv;
  void main(){
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,g3=`
  uniform float uTime;
  uniform float uIntensity;
  uniform float uReady;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;

  float hash(vec2 p){
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float noise(vec2 p){
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p){
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++){
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main(){
    vec2 uv = vUv;
    float t = uTime * 0.045;

    // 帘幕走向：低频波浪决定"哪里亮"，高频正弦拉出一条条竖直光丝
    float n1 = fbm(vec2(uv.x * 5.2 + t * 1.3, uv.y * 1.15 - t * 0.7));
    float n2 = fbm(vec2(uv.x * 13.0 - t * 1.9, uv.y * 2.1 + t * 0.5));
    float rayPhase = fbm(vec2(uv.x * 6.0 + t * 0.6, uv.y * 1.4 + t * 0.3)) * 7.0;
    float rays = 0.5 + 0.5 * sin(uv.x * 86.0 + rayPhase + sin(uv.y * 5.0 + t * 2.0) * 1.4);
    rays = pow(rays, 1.6);

    float streak = pow(clamp(n1 * 0.78 + n2 * 0.46, 0.0, 1.0), 2.6);
    float main = smoothstep(0.44, 0.86, n1 + n2 * 0.22);
    // 上亮下淡：像从夜空垂下来的光帘
    float curtain = smoothstep(0.02, 0.72, uv.y) * (1.0 - smoothstep(0.88, 1.0, uv.y));
    // 面片边缘淡出
    float edge = smoothstep(0.0, 0.2, uv.x) * smoothstep(1.0, 0.8, uv.x)
               * smoothstep(0.0, 0.2, uv.y) * smoothstep(1.0, 0.82, uv.y);
    float a = (streak * 0.45 + main * 0.7) * (0.45 + 0.55 * rays) * curtain * edge;

    vec3 col = mix(uColorA, uColorB, smoothstep(0.12, 0.88, uv.y));
    col += vec3(0.25, 0.75, 0.62) * pow(rays, 2.0) * main * 0.28;
    gl_FragColor = vec4(col * (0.8 + 0.5 * streak), a * uIntensity * uReady);
  }
`;function v3(){const r=new da,t={uTime:{value:0},uReady:{value:1}},i=[{x:-13,y:8.8,z:-24,w:30,h:11,rotY:.5,rotZ:-.04,inten:.72,a:"#4fe3b8",b:"#7a5cff"},{x:12.5,y:8.3,z:-27,w:32,h:12,rotY:-.42,rotZ:.04,inten:.66,a:"#52d7c0",b:"#c46cff"},{x:-2,y:9.8,z:-35,w:44,h:10,rotY:.08,rotZ:-.015,inten:.32,a:"#3fb7a0",b:"#6a5fd0"}];for(const s of i){const l=new br(s.w,s.h,1,1),u=new mn({uniforms:{uTime:t.uTime,uReady:t.uReady,uIntensity:{value:s.inten},uColorA:{value:new Se(s.a)},uColorB:{value:new Se(s.b)}},vertexShader:m3,fragmentShader:g3,transparent:!0,depthWrite:!1,side:yi,blending:ti}),h=new di(l,u);h.position.set(s.x,s.y,s.z),h.rotation.set(0,s.rotY,s.rotZ),r.add(h)}return{group:r,uniforms:t}}const _3=`
  attribute float aTop;
  varying float vTop;
  varying vec3 vPos;
  void main(){
    vTop = aTop;
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,x3=`
  uniform vec3 uBody;
  uniform vec3 uRim;
  uniform vec3 uSnow;
  uniform vec3 uHaze;
  uniform float uFade;
  varying float vTop;
  varying vec3 vPos;

  float hash(vec2 p){
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float noise(vec2 p){
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  void main(){
    float n = noise(vec2(vPos.x * 0.35, vPos.y * 0.55)) * 0.6
            + noise(vec2(vPos.x * 1.1, vPos.y * 1.3)) * 0.4;
    // 山体：底部融入夜雾，往上过渡到深蓝岩石
    vec3 body = mix(uHaze, uBody, smoothstep(0.0, 0.55, vTop));
    // 雪线随山脊位置起伏，雪顶亮、雪脚暗
    float line = 0.8 + (n - 0.5) * 0.16 + sin(vPos.x * 0.23 + 1.3) * 0.035;
    float snow = smoothstep(line - 0.05, line + 0.12, vTop);
    vec3 snowCol = mix(uSnow * 0.45, uSnow, smoothstep(line, 1.0, vTop));
    // 朝上的脊线一点点冷色轮廓光（很窄，不再是一圈粗蓝边）
    float rim = smoothstep(0.985, 1.0, vTop) * (0.45 + 0.55 * n);
    vec3 col = mix(body, snowCol, snow * 0.72);
    col += uRim * rim * 0.28;
    col += (hash(floor(vPos.xy * 3.0)) - 0.5) * 0.014;
    gl_FragColor = vec4(col * uFade, 1.0);
  }
`;function S3(){const r=new da,t={uFade:{value:1}},i=[{z:-20,base:-14,height:6.6,color:"#1a2941",rim:"#8fc4f0",snow:"#93aacb",haze:"#0d1729",jag:1,span:34},{z:-26,base:-14,height:7.2,color:"#111d31",rim:"#6fa8df",snow:"#7388ab",haze:"#080e1c",jag:1.25,span:44},{z:-33,base:-14,height:7.8,color:"#0a1322",rim:"#4f83bd",snow:"#57698c",haze:"#050a15",jag:1.5,span:56}];for(const s of i){const u=-s.span,h=s.span,d=[],p=[],m=x=>{const E=(x-u)/(h-u),T=.44+.28*Math.abs(Math.sin(x*.14*s.jag+s.z*.7))+.12*Math.abs(Math.sin(x*.38*s.jag+s.z*1.7))+.06*Math.abs(Math.sin(x*.95*s.jag+s.z*.6))+.025*Math.abs(Math.sin(x*2.2+s.z)),y=.48+.44*Math.sin(Math.PI*Math.min(1,Math.max(0,E)));return s.base+s.height*Math.min(1.2,T)*y};for(let x=0;x<260;x++){const E=u+(h-u)*x/260,T=u+(h-u)*(x+1)/260,y=m(E),M=m(T);d.push(E,s.base,0,E,y,0,T,M,0),p.push(0,1,1),d.push(E,s.base,0,T,M,0,T,s.base,0),p.push(0,1,0)}const v=new wn;v.setAttribute("position",new un(d,3)),v.setAttribute("aTop",new un(p,1));const g=new mn({uniforms:{uBody:{value:new Se(s.color)},uRim:{value:new Se(s.rim)},uSnow:{value:new Se(s.snow)},uHaze:{value:new Se(s.haze)},uFade:t.uFade},vertexShader:_3,fragmentShader:x3,transparent:!1,side:yi}),_=new di(v,g);_.position.z=s.z,_.frustumCulled=!1,r.add(_)}return{group:r,uniforms:t}}const M3=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uUnroll;
  uniform float uSpin;
  uniform float uAlpha;

  attribute float aT;
  attribute float aSeed;
  attribute float aSize;

  varying float vAlpha;
  varying vec3 vColor;

  const float TURNS = 5.0;
  const float TAU = 6.2831853;
  const float Y_BOT = -3.75;
  const float Y_TOP = 3.75;
  const float R_BOT = 3.58;
  const float R_TOP = 0.14;

  void main(){
    float t = aT;
    float ang = t * TURNS * TAU + uSpin;

    // 锥形螺旋：半径随高度收窄，做出"树"的轮廓
    float y = mix(Y_BOT, Y_TOP, t);
    float r = mix(R_BOT, R_TOP, pow(t, 0.82));
    vec3 helix = vec3(cos(ang) * r, y + (aSeed - 0.5) * 0.22 + sin(ang * 3.0 + aSeed * 6.0) * 0.06, sin(ang) * r);

    // 开场：所有点先聚成一圈平躺的光环（在星星高度上）
    vec3 ring = vec3(cos(ang) * 2.05, 0.55, sin(ang) * 2.05);

    // 从下往上逐层展开：底部的点先离开光环，顶部的点最后到位
    float delay = t * 0.6;
    float k = clamp((uUnroll - delay) / 0.4, 0.0, 1.0);
    k = k * k * (3.0 - 2.0 * k);

    vec3 p = mix(ring, helix, k);
    // 展开过程中轻微向外鼓一下，像被离心力甩开
    p.xz *= 1.0 + 0.12 * sin(k * 3.14159);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    // 一道明亮的"领头光"从下往上扫过，紧跟其后的点会先被点亮
    float head = uUnroll - (t * 0.6 + 0.2);
    float headGlow = exp(-pow(head * 6.0, 2.0));
    float twinkle = 0.58 + 0.42 * sin(uTime * 2.4 + aSeed * 40.0);
    vAlpha = uAlpha * (twinkle + headGlow * 0.9) * smoothstep(0.0, 0.14, t) * (1.0 - smoothstep(0.86, 1.0, t));
    // 冰蓝 → 紫 → 暖金白的渐变色带，领头处最亮
    vec3 col = mix(vec3(0.45, 0.78, 1.0), vec3(0.72, 0.5, 1.0), smoothstep(0.0, 0.55, t));
    col = mix(col, vec3(1.0, 0.86, 0.55), smoothstep(0.5, 1.0, t));
    vColor = mix(col, vec3(1.0, 0.98, 0.92), headGlow * 0.75);

    gl_PointSize = clamp(aSize * uPixelRatio * (1.0 + headGlow * 0.9) * 52.0 / max(1.0, -mv.z), 1.0, 8.5 * uPixelRatio);
  }
`,y3=`
  varying float vAlpha;
  varying vec3 vColor;
  void main(){
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    float a = exp(-d * d * 6.0);
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`;function b3(r=8e3){const t=new wn,i=new Float32Array(r),s=new Float32Array(r),l=new Float32Array(r),u=new Float32Array(r*3);for(let p=0;p<r;p++){const m=(p+Math.random()*.8)/r;i[p]=Math.min(1,Math.max(0,m)),s[p]=Math.random(),l[p]=.8+Math.random()*1.4}t.setAttribute("position",new Oe(u,3)),t.setAttribute("aT",new Oe(i,1)),t.setAttribute("aSeed",new Oe(s,1)),t.setAttribute("aSize",new Oe(l,1));const h=new mn({uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uUnroll:{value:0},uSpin:{value:0},uAlpha:{value:0}},vertexShader:M3,fragmentShader:y3,transparent:!0,depthWrite:!1,blending:ti}),d=new xr(t,h);return d.frustumCulled=!1,{points:d,mat:h,dispose:()=>{t.dispose(),h.dispose()}}}function E3(){const t=document.createElement("canvas");t.width=t.height=256;const i=t.getContext("2d"),s=256/2,l=i.createRadialGradient(s,s,0,s,s,s);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.12,"rgba(255,250,235,0.85)"),l.addColorStop(.34,"rgba(255,235,190,0.22)"),l.addColorStop(1,"rgba(255,220,160,0)"),i.fillStyle=l,i.fillRect(0,0,256,256),i.globalCompositeOperation="lighter";for(const h of[0,Math.PI/2]){i.save(),i.translate(s,s),i.rotate(h);const d=i.createLinearGradient(-s,0,s,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.45,"rgba(255,250,235,0.55)"),d.addColorStop(.5,"rgba(255,255,255,1)"),d.addColorStop(.55,"rgba(255,250,235,0.55)"),d.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=d,i.fillRect(-s,-1.6,256,3.2),i.restore()}const u=new nu(t);return u.colorSpace=Ln,u.needsUpdate=!0,u}function T3(){const t=document.createElement("canvas");t.width=t.height=512;const i=t.getContext("2d"),s=512/2;i.translate(s,s);const l=i.createRadialGradient(0,0,0,0,0,s);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.18,"rgba(220,242,255,0.55)"),l.addColorStop(.5,"rgba(140,200,255,0.12)"),l.addColorStop(1,"rgba(100,160,255,0)"),i.fillStyle=l,i.fillRect(-s,-s,512,512),i.strokeStyle="rgba(238, 250, 255, 0.96)",i.lineCap="round",i.shadowColor="rgba(160, 220, 255, 0.9)",i.shadowBlur=18;const u=(d,p,m)=>{i.lineWidth=p,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-d),i.stroke();const v=[.34,.55,.76];for(const g of v){const _=-d*g,x=d*(.34-g*.18);i.lineWidth=Math.max(2,p*(1-g*.55));for(const E of[-1,1])i.beginPath(),i.moveTo(0,_),i.lineTo(E*x,_-x*.72),i.stroke()}i.beginPath(),i.arc(0,-d,m,0,Math.PI*2),i.fillStyle="rgba(255,255,255,0.9)",i.fill()};for(let d=0;d<6;d++)i.save(),i.rotate(Math.PI*2*d/6),u(210,13,5),i.restore();i.shadowBlur=10;for(let d=0;d<6;d++)i.save(),i.rotate(Math.PI*2*d/6+Math.PI/6),i.strokeStyle="rgba(210, 235, 255, 0.7)",u(120,6,3),i.restore();i.setTransform(1,0,0,1,0,0);const h=new nu(t);return h.colorSpace=Ln,h.minFilter=On,h.magFilter=On,h.generateMipmaps=!1,h.needsUpdate=!0,h}function A3(){const t=document.createElement("canvas");t.width=t.height=512;const i=t.getContext("2d"),s=[[.35,.42,.36,"rgba(92, 72, 220, 0.42)"],[.62,.36,.3,"rgba(60, 130, 235, 0.36)"],[.55,.62,.34,"rgba(150, 70, 220, 0.30)"],[.24,.62,.26,"rgba(60, 190, 220, 0.24)"],[.78,.58,.24,"rgba(120, 90, 240, 0.24)"]];for(const[u,h,d,p]of s){const m=i.createRadialGradient(u*512,h*512,0,u*512,h*512,d*512);m.addColorStop(0,p),m.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=m,i.fillRect(0,0,512,512)}const l=new nu(t);return l.colorSpace=Ln,l.minFilter=On,l.magFilter=On,l.generateMipmaps=!1,l.needsUpdate=!0,l}const w3=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,R3=`
  uniform float uTime;
  uniform float uAlpha;
  uniform float uRipple;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv - 0.5;
    float d = length(p);
    float radial = 1.0 - smoothstep(0.0, 0.5, d);
    float ang = atan(p.y, p.x);
    float wave = 0.5 + 0.5 * sin(d * 70.0 - uTime * 2.2 + sin(ang * 6.0 + uTime * 0.5) * 0.8);
    float shimmer = 0.5 + 0.5 * sin(d * 140.0 - uTime * 3.4);
    float ripple = pow(0.5 + 0.5 * sin(d * 150.0 - uTime * 4.2), 6.0);
    vec3 cyan = vec3(0.3, 0.72, 1.0);
    vec3 gold = vec3(1.0, 0.82, 0.45);
    vec3 col = mix(cyan, gold, smoothstep(0.05, 0.32, d));
    float a = radial * radial * (0.14 + 0.24 * wave * shimmer) * uAlpha;
    a += radial * ripple * uRipple * 0.7;
    gl_FragColor = vec4(col, a);
  }
`,C3=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uStart;
  attribute vec3 aDir;
  attribute float aSpeed;
  attribute float aDelay;
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vA;
  void main() {
    float age = clamp((uTime - uStart - aDelay) / 3.4, 0.0, 1.0);
    float ease = 1.0 - pow(1.0 - age, 3.0);
    vec3 p = aDir * (aSpeed * ease);
    p.y += sin(uTime * 2.0 + aDelay * 10.0) * 0.12 * ease;
    vec4 mv = modelViewMatrix * vec4(p + vec3(0.0, 1.5, 1.2), 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uPixelRatio * (1.0 - 0.35 * age) * 40.0 / max(1.0, -mv.z), 1.0, 9.0 * uPixelRatio);
    vColor = aColor;
    vA = smoothstep(0.0, 0.08, age) * (1.0 - smoothstep(0.55, 1.0, age));
  }
`,D3=`
  varying vec3 vColor;
  varying float vA;
  void main() {
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    float a = exp(-d * d * 7.0);
    gl_FragColor = vec4(vColor, a * vA * 0.9);
  }
`;function N3(){const r=new da,t=P=>Math.min(1,Math.max(0,P)),i=P=>1-Math.pow(1-P,3),s=(P,et,k)=>{const G=t((k-P)/(et-P));return G*G*(3-2*G)},l=A3(),u=[],h=[],d=[[-3,4.5,-15,38,22],[5,1,-18,28,17]];for(const[P,et,k,G,st]of d){const K=new Fs({map:l,transparent:!0,depthWrite:!1,blending:ti,opacity:0}),J=new _r(K);J.position.set(P,et,k),J.scale.set(G,st,1),r.add(J),h.push(J),u.push(K)}const p=T3(),m=new Fs({map:p,color:16777215,transparent:!0,depthWrite:!1,blending:ti,opacity:0}),v=new _r(m);v.position.set(0,1.6,1.6),v.scale.setScalar(.2),r.add(v);const g=[],_=64;for(let P=0;P<_;P++){const et=new Fs({map:p,transparent:!0,depthWrite:!1,blending:ti,opacity:0}),k=new _r(et);k.position.set(0,0,-4),r.add(k),g.push({sprite:k,mat:et,angle:P/_*Math.PI*2+Math.random()*.5,radius:3.6+Math.random()*7.6,baseY:-2.2+Math.random()*8.2,speed:.1+Math.random()*.3,phase:Math.random()*Math.PI*2,size:.36+Math.random()*1})}const x=2600,E=new Float32Array(x*3),T=new Float32Array(x*3),y=new Float32Array(x),M=new Float32Array(x),R=new Float32Array(x),O=new Float32Array(x*3);for(let P=0;P<x;P++){const et=Math.random()*Math.PI*2,k=(Math.random()-.35)*Math.PI*.9,G=Math.cos(et)*Math.cos(k),st=Math.sin(k),K=Math.sin(et)*Math.cos(k)*.55;T[P*3]=G,T[P*3+1]=st,T[P*3+2]=K,y[P]=1.5+Math.random()*4.2,M[P]=Math.random()*.65,R[P]=1.3+Math.random()*2.6;const J=Math.random();O[P*3]=1,O[P*3+1]=.86+.14*J,O[P*3+2]=.55+.45*J}const D=new wn;D.setAttribute("position",new Oe(E,3)),D.setAttribute("aDir",new Oe(T,3)),D.setAttribute("aSpeed",new Oe(y,1)),D.setAttribute("aDelay",new Oe(M,1)),D.setAttribute("aSize",new Oe(R,1)),D.setAttribute("aColor",new Oe(O,3));const z=new mn({uniforms:{uTime:{value:0},uPixelRatio:{value:window.devicePixelRatio||1},uStart:{value:5.3}},vertexShader:C3,fragmentShader:D3,transparent:!0,depthWrite:!1,blending:ti}),L=new xr(D,z);L.frustumCulled=!1,r.add(L);const b=new br(17,17,1,1),U=new mn({uniforms:{uTime:{value:0},uAlpha:{value:.8},uRipple:{value:0}},vertexShader:w3,fragmentShader:R3,transparent:!0,depthWrite:!1,side:yi,blending:ti}),X=new di(b,U);X.rotation.x=-Math.PI/2,X.position.set(0,-3.86,.2),r.add(X);const B=new Vm(.94,1,84),V=[],Z=[];for(let P=0;P<7;P++){const et=new Jl({color:P%2===0?12577023:16769184,transparent:!0,opacity:0,depthWrite:!1,side:yi,blending:ti}),k=new di(B,et);k.rotation.x=-Math.PI/2,k.position.set(0,-3.83,.3),k.visible=!1,r.add(k),V.push(k),Z.push(et)}return{group:r,update:(P,et)=>{if(U.uniforms.uTime.value=P,z.uniforms.uTime.value=P,z.uniforms.uPixelRatio.value=window.devicePixelRatio||1,!(et&&P<16.5)){v.visible=!1;for(const rt of V)rt.visible=!1;L.visible=!1;for(const rt of h)rt.visible=!1;for(const rt of g)rt.sprite.visible=!1;U.uniforms.uRipple.value=0,U.uniforms.uAlpha.value=.5;return}const G=s(0,2.2,P)*(1-s(9,12.5,P));for(let rt=0;rt<h.length;rt++)h[rt].visible=G>.003,u[rt].opacity=G*(rt===0?.8:.55),u[rt].rotation=P*(rt===0?.02:-.015);const st=t(P/.8)*(1-t((P-5.1)/.8));if(v.visible=st>.002,v.visible){const rt=i(t(P/3.2)),St=1+.045*Math.sin(P*3.6);v.scale.setScalar((.25+5.2*rt)*St),m.opacity=st,m.rotation=P*.32;const kt=t((P-3.8)/1.6);m.color.setRGB(1,1-.1*kt,1-.38*kt)}const K=s(.3,1.6,P)*(1-s(13.4,16.2,P));for(const rt of g){if(rt.sprite.visible=K>.003,!rt.sprite.visible)continue;const St=rt.angle+P*rt.speed;rt.sprite.position.set(Math.cos(St)*rt.radius,rt.baseY+Math.sin(P*.5+rt.phase)*.7,Math.sin(St)*rt.radius*.45-2.5),rt.sprite.scale.setScalar(rt.size*(.8+.2*Math.sin(P+rt.phase))),rt.mat.opacity=K*(.42+.26*Math.sin(P*1.7+rt.phase)),rt.mat.rotation=P*.25*(rt.phase%2===0?1:-1)}L.visible=P>5.25&&P<9.8;const J=s(5.4,6.4,P)*(1-s(10.2,11.6,P));U.uniforms.uRipple.value=J,U.uniforms.uAlpha.value=.6+.5*J;for(let rt=0;rt<V.length;rt++){const St=P-5.5-rt*.28,kt=2.1;if(St<0||P>11.6){V[rt].visible=!1;continue}const N=St%kt/kt,q=t((11.6-P)/1.1),vt=Math.pow(1-N,2)*.72*q;if(vt<=.003){V[rt].visible=!1;continue}V[rt].visible=!0,V[rt].scale.setScalar(.8+N*8.4),Z[rt].opacity=vt}},dispose:()=>{p.dispose(),l.dispose(),m.dispose();for(const P of u)P.dispose();for(const P of g)P.mat.dispose();D.dispose(),z.dispose(),b.dispose(),U.dispose(),B.dispose();for(const P of Z)P.dispose()}}}const U3=`
  uniform float uTime;
  uniform float uPixelRatio;
  attribute vec3 aOrigin;
  attribute vec3 aDir;
  attribute vec3 aColor;
  attribute float aSpeed;
  attribute float aStart;
  attribute float aSize;
  attribute float aSeed;
  varying vec3 vColor;
  varying float vA;

  void main() {
    float period = 5.5;
    float life = 2.6;
    float age = mod(uTime - aStart + period * 10.0, period);
    float k = clamp(age / life, 0.0, 1.0);
    float ease = 1.0 - pow(1.0 - k, 2.4);
    vec3 p = aOrigin + aDir * (aSpeed * ease);
    p.y -= 1.3 * k * k;
    p += vec3(sin(uTime * 3.0 + aSeed * 12.0), cos(uTime * 2.5 + aSeed * 9.0), 0.0) * 0.12 * k;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uPixelRatio * 42.0 / max(1.0, -mv.z), 1.5, 9.0 * uPixelRatio);
    vColor = aColor;
    float fade = smoothstep(0.0, 0.05, k) * (1.0 - smoothstep(0.62, 1.0, k));
    vA = k < 1.0 ? fade : 0.0;
  }
`,L3=`
  varying vec3 vColor;
  varying float vA;
  void main() {
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    float a = exp(-d * d * 8.0);
    gl_FragColor = vec4(vColor * 1.55, a * vA);
  }
`;function O3(){const r=new da,t=[{origin:[-7.8,3.3,-2.5],start:.2,color:[1,.8,.42],speed:3.5,count:180},{origin:[7.8,2.9,-2.8],start:.8,color:[1,.5,.66],speed:3.1,count:180},{origin:[-4.8,5.8,-4.5],start:1.4,color:[.55,.88,1],speed:3.3,count:170},{origin:[5.4,5.2,-4.5],start:2,color:[1,.9,.72],speed:3.4,count:170},{origin:[.2,6.6,-5.5],start:2.6,color:[.72,.66,1],speed:3.1,count:170},{origin:[-6.2,1.6,-3.5],start:3.2,color:[1,.66,.36],speed:2.9,count:160},{origin:[6.4,1.6,-3.5],start:3.8,color:[.6,1,.84],speed:2.9,count:160},{origin:[-2.4,7.2,-6.5],start:4.4,color:[.82,.72,1],speed:3.2,count:160},{origin:[2.4,7.2,-6.5],start:5,color:[1,.68,.8],speed:3.2,count:160}],i=t.reduce((T,y)=>T+y.count,0),s=new Float32Array(i*3),l=new Float32Array(i*3),u=new Float32Array(i*3),h=new Float32Array(i*3),d=new Float32Array(i),p=new Float32Array(i),m=new Float32Array(i),v=new Float32Array(i);let g=0;for(const T of t)for(let y=0;y<T.count;y++){l[g*3]=T.origin[0],l[g*3+1]=T.origin[1],l[g*3+2]=T.origin[2];const M=Math.random()*Math.PI*2,R=Math.acos(2*Math.random()-1);u[g*3]=Math.sin(R)*Math.cos(M),u[g*3+1]=Math.cos(R)*.85,u[g*3+2]=Math.sin(R)*Math.sin(M)*.6;const O=.75+Math.random()*.45;h[g*3]=T.color[0]*O,h[g*3+1]=T.color[1]*O,h[g*3+2]=T.color[2]*O,d[g]=T.speed*(.75+Math.random()*.5),p[g]=T.start,m[g]=2.2+Math.random()*2.8,v[g]=Math.random(),g++}const _=new wn;_.setAttribute("position",new Oe(s,3)),_.setAttribute("aOrigin",new Oe(l,3)),_.setAttribute("aDir",new Oe(u,3)),_.setAttribute("aColor",new Oe(h,3)),_.setAttribute("aSpeed",new Oe(d,1)),_.setAttribute("aStart",new Oe(p,1)),_.setAttribute("aSize",new Oe(m,1)),_.setAttribute("aSeed",new Oe(v,1));const x=new mn({uniforms:{uTime:{value:0},uPixelRatio:{value:window.devicePixelRatio||1}},vertexShader:U3,fragmentShader:L3,transparent:!0,depthWrite:!1,blending:ti}),E=new xr(_,x);return E.frustumCulled=!1,r.add(E),{group:r,update:(T,y)=>{x.uniforms.uTime.value=T,x.uniforms.uPixelRatio.value=y},dispose:()=>{_.dispose(),x.dispose()}}}const gS=256;function P3(r){const t=document.createElement("canvas");t.width=t.height=gS;const i=t.getContext("2d"),s=gS,l=s*.5,u=s*.52,h=s*.36,d=i.createRadialGradient(l,u,0,l,u,s*.44);d.addColorStop(0,"rgba(255,210,130,0.26)"),d.addColorStop(.5,"rgba(255,180,90,0.1)"),d.addColorStop(1,"rgba(255,180,90,0)"),i.fillStyle=d,i.fillRect(0,0,s,s);const p=["#b8323f","#2f6fb8","#2f8a5f","#8b47b5"],m=p[r%p.length],v=s*.2,g=s*.38,_=s*.6,x=s*.42,E=i.createLinearGradient(v,g,v+_,g+x);return E.addColorStop(0,"rgba(255,255,255,0.28)"),E.addColorStop(.4,m),E.addColorStop(1,"rgba(0,0,0,0.35)"),i.fillStyle=E,i.beginPath(),i.roundRect(v,g,_,x,s*.05),i.fill(),i.fillStyle=m,i.beginPath(),i.roundRect(v-s*.03,g-s*.1,_+s*.06,s*.14,s*.03),i.fill(),i.fillStyle="#ffd98a",i.fillRect(s*.46,g-s*.1,s*.08,x+s*.1),i.fillRect(v,g+s*.02,_,s*.06),i.strokeStyle="#ffd98a",i.lineWidth=s*.045,i.beginPath(),i.ellipse(s*.39,g-s*.13,s*.1,s*.06,-.5,0,Math.PI*2),i.stroke(),i.beginPath(),i.ellipse(s*.61,g-s*.13,s*.1,s*.06,.5,0,Math.PI*2),i.stroke(),i.fillStyle="rgba(10,16,36,0.78)",i.beginPath(),i.arc(l,u+s*.02,h*.36,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255,220,150,0.9)",i.lineWidth=s*.025,i.stroke(),i.fillStyle="#ffe6ad",i.font=`bold ${Math.round(s*.26)}px Georgia, serif`,i.textAlign="center",i.textBaseline="middle",i.fillText("?",l,u+s*.03),t}function I3(){const r=[],t=[];for(let s=0;s<4;s++){const l=new nu(P3(s));l.colorSpace=Ln,l.needsUpdate=!0,t.push(l)}const i=2.39996;for(let s=0;s<6;s++){const l=s*i+1.8,u=7.9+s%2*.85,h=Math.sin(l)*u,d=Math.cos(l)*u*.86,p=-1.4+s*.6180339%1*3.4,m=.3+s%3*.03,v=new Fs({map:t[s%t.length],transparent:!0,depthWrite:!1,blending:vr}),g=new _r(v);g.position.set(h,p,d),g.scale.setScalar(m),r.push({id:s,sprite:g,material:v,baseY:p,baseScale:m,phase:s*1.31,opened:!1,pulse:0})}return r}function z3(r,t,i,s=1){for(const l of r){l.sprite.position.y=l.baseY+Math.sin(t*1.1+l.phase)*.08,l.pulse=Math.max(0,l.pulse-i*2.2);const u=l.baseScale*(1+l.pulse*.35)*(l.opened?1.08:1);l.sprite.scale.setScalar(u),l.material.opacity=(.76+.08*Math.sin(t*1.6+l.phase))*s,l.sprite.visible=s>.01}}function F3(r){for(const t of r){const i=t.material.map;t.material.dispose(),i?.dispose()}}const B3=new Q(0,.4,15.5);class No{renderer;scene;camera;controls;composer;bloom;clock=new b1;slots=[];raf=0;starsMat;starsObj=null;snowMat;halo;focusedId=null;fpsCb;disposed=!1;handZoom=null;camTarget=null;sceneId="free";decor=null;props=[];propsFade=1;blindBoxes=[];worldscape=null;ribbon=null;introFx=null;fireworks=null;star=null;introT=0;introEnabled=!new URLSearchParams(window.location.search).get("intro")?.includes("0");introOn=!1;stage=new da;swayNx=0;swayNy=0;embed=.55;worldPos=new Q;pointerNdc=null;pointerLocal=new Q;pointerWorld=new Q;pointerRay=new wf;pointerPlane=new wa;camDir=new Q;slotWorld=new Q;boxScreen=new Q;origin=new Q(0,0,0);constructor(t,i={}){this.fpsCb=i.onFps,this.renderer=new _R({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Ef,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=Ln,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setClearColor(0,0),this.scene=new i1,this.scene.add(this.stage),this.camera=new fa(45,window.innerWidth/window.innerHeight,.1,240),this.camera.position.copy(B3),this.controls=new SR(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.rotateSpeed=.55,this.controls.zoomSpeed=.7,this.controls.panSpeed=.5,this.controls.minDistance=6,this.controls.maxDistance=60,this.controls.autoRotateSpeed=.12,this.controls.addEventListener("start",this.onInteractStart),this.controls.addEventListener("end",this.onInteractEnd),this.controls.saveState(),this.onInteractEnd(),this.composer=new FR(this.renderer),this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.composer.setSize(window.innerWidth,window.innerHeight),this.composer.addPass(new BR(this.scene,this.camera)),this.bloom=new Fo(new se(window.innerWidth,window.innerHeight),No.isMobile()?.34:.46,.62,.86),this.composer.addPass(this.bloom),this.composer.addPass(new GR),this.halo=this.makeHalo(),this.scene.add(this.halo);const s=this.makeStars();this.starsMat=s.mat,this.starsObj=s.points,this.scene.add(s.points);const l=this.makeSnow();this.snowMat=l.mat,this.scene.add(l.points),window.addEventListener("resize",this.onResize),this.setScene("free"),this.tick()}get currentScene(){return this.sceneId}startIntro(){!this.introEnabled||this.introOn||!this.ribbon||(this.introOn=!0,this.introT=0)}setScene(t){this.sceneId=t,this.buildDecor(t),this.layout();const i=t3.find(s=>s.id===t)?.camera;i&&(this.camTarget=i,window.setTimeout(()=>{this.camTarget=null},1600))}buildDecor(t){for(const h of this.blindBoxes)this.stage.remove(h.sprite),h.material.dispose(),h.material.map?.dispose();if(this.blindBoxes=[],t==="tree"){this.blindBoxes=I3();for(const h of this.blindBoxes)this.stage.add(h.sprite)}for(const h of this.props)this.stage.remove(h.sprite),h.sprite.material.dispose();if(this.props=[],t==="tree"){this.props=d3(No.isMobile()?18:32);for(const h of this.props)this.stage.add(h.sprite);this.propsFade=this.introOn?0:1}if(this.introFx&&(this.stage.remove(this.introFx.group),this.introFx.dispose(),this.introFx=null),this.ribbon&&(this.stage.remove(this.ribbon.points),this.ribbon.dispose(),this.ribbon=null),this.star&&(this.stage.remove(this.star),this.star.material.map?.dispose(),this.star.material.dispose(),this.star=null),t==="tree"){const h=b3(No.isMobile()?3e3:6e3);this.stage.add(h.points),this.ribbon=h;const d=E3(),p=new Fs({map:d,color:16777215,transparent:!0,depthWrite:!1,blending:ti}),m=new _r(p);m.position.set(0,.55,0),m.scale.setScalar(1.5),this.stage.add(m),this.star=m,this.introT=0,this.introFx=N3(),this.stage.add(this.introFx.group)}if(this.worldscape&&(this.stage.remove(this.worldscape.aurora.group),this.stage.remove(this.worldscape.mountains.group),this.worldscape=null),this.fireworks&&(this.stage.remove(this.fireworks.group),this.fireworks.dispose(),this.fireworks=null),t==="tree"){const h=v3(),d=S3();this.stage.add(d.group),this.stage.add(h.group),this.worldscape={aurora:h,mountains:d},this.fireworks=O3(),this.stage.add(this.fireworks.group)}this.decor&&(this.stage.remove(this.decor.points),this.decor.points.geometry.dispose(),this.decor.mat.dispose(),this.decor=null);const i=l3(t),s=new wn;s.setAttribute("position",new Oe(i.positions,3)),s.setAttribute("aColor",new Oe(i.colors,3)),s.setAttribute("aSize",new Oe(i.sizes,1)),s.setAttribute("aRand",new Oe(i.seeds,1));const l=new mn({uniforms:{uTime:{value:0},uPixelRatio:{value:this.renderer.getPixelRatio()},uFade:{value:t==="tree"&&this.introOn?0:1},uPointer:{value:new Q(999,999,999)},uPointerOn:{value:0},uPush:{value:.95},uBuild:{value:1}},vertexShader:KR,fragmentShader:QR,transparent:!0,depthWrite:!1,blending:ti}),u=new xr(s,l);u.frustumCulled=!1,this.stage.add(u),this.decor={points:u,mat:l}}sync(t){const i=new Map(t.map(l=>[l.id,l.photo]));for(const l of[...this.slots])i.has(l.id)&&i.get(l.id)===l.photo||(this.stage.remove(l.photo.object),l.photo.dispose(),this.slots=this.slots.filter(h=>h!==l));for(const l of t)this.slots.some(u=>u.id===l.id&&u.photo===l.photo)||(this.stage.add(l.photo.object),l.photo.mix<=.001&&l.photo.animateMix(1,1.6,Bo),this.slots.push({id:l.id,photo:l.photo,pos:new Q(0,0,0),targetPos:new Q(0,0,0),scale:.6,targetScale:1,targetOpacity:1,yaw:0,targetYaw:0,pitch:0,targetPitch:0,curveR:0,targetCurveR:0}));const s=new Map(t.map((l,u)=>[l.id,u]));this.slots.sort((l,u)=>(s.get(l.id)??0)-(s.get(u.id)??0)),this.layout()}layout(){const t=this.slots.length;if(!t)return;const i=this.focusedId?this.slots.findIndex(s=>s.id===this.focusedId):-1;if(i>=0){this.slots.forEach((s,l)=>{l===i?(s.targetPos.copy(s.pos),s.targetPos.z+=1.1,s.targetScale=Math.max(.85,s.scale*1.7),s.targetOpacity=1,s.targetCurveR=0,s.targetYaw=0,s.targetPitch=0):(s.targetPos.copy(s.pos),s.targetPos.multiplyScalar(1.12),s.targetScale=s.scale*.92,s.targetOpacity=.22)});return}this.slots.forEach((s,l)=>{const u=n3(this.sceneId,l,t),d=this.sceneId==="tree"||this.sceneId==="planet"?1.05-this.embed*.5:1;s.targetPos.set(u.x*d,u.y,u.z*d),s.targetScale=u.scale,s.targetOpacity=1,s.targetYaw=u.yaw,s.targetPitch=u.pitch,s.targetCurveR=u.curveR})}setEmbed(t){this.embed=Math.max(0,Math.min(1,t)),this.layout()}setHandSway(t,i){this.swayNx=Math.max(-1,Math.min(1,t)),this.swayNy=Math.max(-1,Math.min(1,i))}rotateBy(t){if(!Number.isFinite(t)||Math.abs(t)<1e-5)return;this.controls.autoRotate=!1;const i=new Q().subVectors(this.camera.position,this.controls.target),s=new ym().setFromVector3(i);s.theta-=t,i.setFromSpherical(s),this.camera.position.copy(this.controls.target).add(i),this.camera.lookAt(this.controls.target),this.controls.update()}setPointerNdc(t,i=0){if(t===null||!Number.isFinite(t)||!Number.isFinite(i)){this.pointerNdc=null;return}this.pointerNdc||(this.pointerNdc=new se),this.pointerNdc.set(t,i)}focus(t){this.focusedId=t,this.layout(),this.slots.forEach(i=>{const s=t?i.id===t:!0;i.photo.animateMix(s?1:0,1.2)}),t?this.controls.autoRotate=!1:this.onInteractEnd()}gatherAll(){this.slots.forEach(t=>{t.photo.setTurbulence(.28),t.photo.animateMix(1,1.15)})}scatterAll(){this.slots.forEach(t=>{t.photo.setTurbulence(.95),t.photo.animateMix(0,1.1,pS)})}reformAll(){this.slots.forEach((t,i)=>{t.photo.setTurbulence(1.15),t.photo.animateMix(0,.42,pS),window.setTimeout(()=>{t.photo.setTurbulence(.28),t.photo.animateMix(1,1.3,Bo)},360+i*40)})}resetView(){this.controls.reset()}setHandZoom(t){this.handZoom=t}nearestSlot(t,i,s=.22){const l=new Q;let u=null,h=s;for(const d of this.slots){if(d.photo.object.getWorldPosition(this.worldPos),l.copy(this.worldPos).project(this.camera),l.z>1)continue;const p=l.x*.5+.5,m=-l.y*.5+.5,v=Math.hypot(t-p,i-m);v<h&&(h=v,u=d.id)}return u}pickAt(t,i,s=1.25){const l=new Q,u=this.camera.fov*Math.PI/180,h=Math.tan(u/2),d=this.camera.aspect||1;let p=null,m=1/0;for(const v of this.slots){v.photo.object.getWorldPosition(this.worldPos);const _=-l.copy(this.worldPos).applyMatrix4(this.camera.matrixWorldInverse).z;if(_<=.1)continue;l.copy(this.worldPos).project(this.camera);const x=l.x*.5+.5,E=-l.y*.5+.5,T=Zl*v.scale/2/(_*h),y=v.photo.planeWidth*v.scale/2/(_*h*d),M=Math.abs(t-x),R=Math.abs(i-E);M<=y*s&&R<=T*s&&_<m&&(m=_,p=v.id)}return p}pickBox(t,i,s=1){if(this.sceneId!=="tree")return null;let l=null,u=1/0;const h=42*s;for(const d of this.blindBoxes){if(d.sprite.getWorldPosition(this.worldPos),this.boxScreen.copy(this.worldPos).project(this.camera),this.boxScreen.z>1)continue;const p=(this.boxScreen.x*.5+.5)*window.innerWidth,m=(-this.boxScreen.y*.5+.5)*window.innerHeight,v=Math.hypot(p-t*window.innerWidth,m-i*window.innerHeight);v<h&&v<u&&(u=v,l=d.id)}return l}openBox(t){const i=this.blindBoxes.find(s=>s.id===t);i&&(i.opened=!0,i.pulse=1)}async capture(){const t=this.scene.background;this.scene.background=new Se(395796),this.composer.render();const i=this.renderer.domElement,s=await new Promise(l=>{if(typeof i.toBlob!="function"){l(null);return}i.toBlob(u=>l(u),"image/png")});return this.scene.background=t,s}get decorParticles(){return this.decor?this.decor.points.geometry.getAttribute("position").count:0}get slotCount(){return this.slots.length}get slotDebug(){const t=new Q;return this.slots.map(i=>(i.photo.object.getWorldPosition(this.worldPos),t.copy(this.worldPos).project(this.camera),{id:i.id.slice(0,4),x:+this.worldPos.x.toFixed(2),y:+this.worldPos.y.toFixed(2),z:+this.worldPos.z.toFixed(2),scale:+i.scale.toFixed(2),op:+i.photo.opacity.toFixed(2),sx:Math.round((t.x*.5+.5)*window.innerWidth),sy:Math.round((-t.y*.5+.5)*window.innerHeight)}))}makeHalo(){const t=document.createElement("canvas");t.width=t.height=256;const i=t.getContext("2d"),s=i.createRadialGradient(128,128,0,128,128,128);s.addColorStop(0,"rgba(190, 210, 255, .55)"),s.addColorStop(.38,"rgba(130, 160, 255, .18)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=s,i.fillRect(0,0,256,256);const l=new nu(t);l.colorSpace=Ln;const u=new _r(new Fs({map:l,transparent:!0,depthWrite:!1,blending:ti,opacity:.5}));return u.scale.set(16,16,1),u.position.z=-1.6,u}makeStars(){const i=new Float32Array(7200),s=new Float32Array(2400*3),l=new Float32Array(2400),u=new Float32Array(2400),h=new Se;for(let v=0;v<2400;v++){const g=26+Math.random()*46,_=Math.random()*Math.PI*2,x=Math.acos(2*Math.random()-1);i[v*3]=g*Math.sin(x)*Math.cos(_),i[v*3+1]=g*Math.cos(x)*.8,i[v*3+2]=g*Math.sin(x)*Math.sin(_)-12;const E=Math.random()<.14;h.setHSL(E?.09:.6,E?.55:.35,.75+Math.random()*.2),s[v*3]=h.r,s[v*3+1]=h.g,s[v*3+2]=h.b,l[v]=.6+Math.random()*1.5,u[v]=Math.random()}const d=new wn;d.setAttribute("position",new Oe(i,3)),d.setAttribute("aColor",new Oe(s,3)),d.setAttribute("aSize",new Oe(l,1)),d.setAttribute("aRand",new Oe(u,1));const p=new mn({uniforms:{uTime:{value:0},uPixelRatio:{value:this.renderer.getPixelRatio()}},vertexShader:ZR,fragmentShader:jR,transparent:!0,depthWrite:!1,blending:ti}),m=new xr(d,p);return m.frustumCulled=!1,{points:m,mat:p}}makeSnow(){const i=new Float32Array(4200),s=new Float32Array(1400),l=new Float32Array(1400);for(let p=0;p<1400;p++)i[p*3]=(Math.random()-.5)*34,i[p*3+1]=(Math.random()-.5)*22,i[p*3+2]=(Math.random()-.5)*20+2,s[p]=Math.random(),l[p]=.7+Math.random()*1.6;const u=new wn;u.setAttribute("position",new Oe(i,3)),u.setAttribute("aSeed",new Oe(s,1)),u.setAttribute("aSize",new Oe(l,1));const h=new mn({uniforms:{uTime:{value:0},uPixelRatio:{value:this.renderer.getPixelRatio()}},vertexShader:JR,fragmentShader:$R,transparent:!0,depthWrite:!1,blending:ti}),d=new xr(u,h);return d.frustumCulled=!1,{points:d,mat:h}}targetPixelRatio(){const t=window.devicePixelRatio||1,i=No.isMobile()?1.5:1.75;return this.quality>=2?Math.min(t,i):this.quality===1?Math.min(t,Math.min(i,1.5)):Math.min(t,1.25)}onResize=()=>{const t=window.innerWidth,i=window.innerHeight;this.camera.aspect=t/i,this.camera.updateProjectionMatrix();const s=this.targetPixelRatio();this.renderer.setPixelRatio(s),this.renderer.setSize(t,i),this.composer.setPixelRatio(s),this.composer.setSize(t,i);const l=this.renderer.getPixelRatio();this.starsMat.uniforms.uPixelRatio.value=l,this.snowMat.uniforms.uPixelRatio.value=l,this.decor&&(this.decor.mat.uniforms.uPixelRatio.value=l)};tick=()=>{if(this.disposed)return;this.raf=requestAnimationFrame(this.tick);const t=Math.min(this.clock.getDelta(),.05),i=this.clock.elapsedTime;this.starsMat.uniforms.uTime.value=i,this.snowMat.uniforms.uTime.value=i,this.worldscape&&(this.worldscape.aurora.uniforms.uTime.value=i),this.fireworks&&this.fireworks.update(i,this.renderer.getPixelRatio()),this.ribbon&&this.introOn&&(this.introT+=t);const s=this.introT,l=this.ribbon&&this.introOn?Math.min(1,Math.max(0,(s-13.8)/1.6)):1,u=Math.min(1,Math.max(0,(s-11)/3.6)),h=this.ribbon&&this.introOn?u*u*(3-2*u):1;if(this.introFx&&this.introFx.update(s,this.introOn),this.ribbon){const x=s,E=this.ribbon.mat.uniforms;E.uTime.value=i;const T=x>15.8?.78:1;if(!this.introOn)E.uUnroll.value=1,E.uAlpha.value=.72;else{const y=Math.min(1,Math.max(0,(x-9)/3.4));E.uUnroll.value=y*y*(3-2*y),E.uAlpha.value=Math.min(1,Math.max(0,(x-8.6)/.9))*T}if(E.uSpin.value=x*.12,this.star)if(!this.introOn)this.star.position.y=4.7,this.star.scale.setScalar(2.4),this.star.material.opacity=1;else{const y=Math.min(1,Math.max(0,(x-10.8)/.9)),M=Math.min(1,Math.max(0,(x-11.4)/2.4)),R=M*M*(3-2*M);this.star.position.y=.55+(4.7-.55)*R;const O=1+.08*Math.sin(x*3.4);this.star.scale.setScalar((1.7+.7*(1-R))*y*O),this.star.material.opacity=y}}if(this.decor){this.decor.mat.uniforms.uTime.value=i,this.decor.mat.uniforms.uBuild.value=h;const x=this.focusedId?.15:1,E=this.decor.mat.uniforms.uFade;E.value+=(x-E.value)*Math.min(1,t*3),this.decor.points.visible=h>.005&&E.value>.005}if(this.props.length){let x=this.focusedId?.35:1;this.ribbon&&this.introOn&&s<14.2&&(x*=Math.min(1,Math.max(0,(s-12.4)/1.8))),this.ribbon&&this.introOn&&s<12.4?this.propsFade=0:this.propsFade+=(x-this.propsFade)*Math.min(1,t*3.2),p3(this.props,i,this.propsFade)}this.blindBoxes.length&&z3(this.blindBoxes,i,t,l);const d=Math.min(1,t*3.2);this.stage.rotation.y+=(this.swayNx*.26-this.stage.rotation.y)*d,this.stage.rotation.x+=(-this.swayNy*.16-this.stage.rotation.x)*d;const p=Math.min(1,t*3.4),m=new Gs(0,0,0,"YXZ");let v=!1;this.pointerNdc&&(this.camera.getWorldDirection(this.camDir).normalize(),this.pointerRay.origin.copy(this.camera.position),this.pointerRay.direction.set(this.pointerNdc.x,this.pointerNdc.y,.5).unproject(this.camera).sub(this.camera.position).normalize(),v=!0);let g=!1;if(v){this.pointerPlane.setFromNormalAndCoplanarPoint(this.camDir,this.origin);const x=this.pointerRay.intersectPlane(this.pointerPlane,this.pointerWorld);x&&(this.pointerLocal.copy(x),this.stage.worldToLocal(this.pointerLocal),g=!0)}this.decor&&(this.decor.mat.uniforms.uPointer.value.copy(this.pointerLocal),this.decor.mat.uniforms.uPointerOn.value=g?1:0);for(const x of this.slots){x.photo.update(i),x.pos.lerp(x.targetPos,p),x.scale+=(x.targetScale-x.scale)*p;const E=x.photo.opacity+(x.targetOpacity-x.photo.opacity)*p;if(x.photo.setOpacity(E*l),x.photo.object.visible=l>.005,x.photo.yaw+=(x.targetYaw-x.photo.yaw)*p,x.photo.pitch+=(x.targetPitch-x.photo.pitch)*p,x.photo.curveR+=(x.targetCurveR-x.photo.curveR)*p,x.photo.setCurve(x.photo.curveR),x.photo.object.position.copy(x.pos),x.photo.object.scale.setScalar(x.scale),x.id===this.focusedId?(x.photo.object.quaternion.copy(this.camera.quaternion),x.photo.setFuse(0),x.photo.setFrame(1)):(this.sceneId==="tree"?x.photo.object.quaternion.copy(this.camera.quaternion):(m.set(x.photo.pitch,x.photo.yaw,0),x.photo.object.quaternion.setFromEuler(m)),x.photo.setFuse(.9),x.photo.setFrame(1)),v){x.photo.object.getWorldPosition(this.slotWorld),this.pointerPlane.setFromNormalAndCoplanarPoint(this.camDir,this.slotWorld);const T=this.pointerRay.intersectPlane(this.pointerPlane,this.pointerWorld);x.photo.setPointer(T)}else x.photo.setPointer(null)}this.halo.material.opacity=.42+.24*(this.slots[0]?.photo.mix??0);const _=this.camTarget??this.handZoom;if(_!==null){const x=this.camera.position.clone().sub(this.controls.target),E=x.length(),T=E+(_-E)*.09;this.camera.position.copy(this.controls.target).addScaledVector(x.normalize(),T)}if(this.controls.update(),this.composer.render(),this.fpsCb){this.frames++;const x=performance.now();if(x-this.lastFpsAt>500){const E=Math.round(this.frames*1e3/(x-this.lastFpsAt));this.fpsCb(E),this.adaptQuality(E),this.frames=0,this.lastFpsAt=x}}};adaptQuality(t){if(t>=34){this.slowRounds=0;return}this.slowRounds++,!(this.slowRounds<2)&&(this.slowRounds=0,this.quality>0&&(this.quality--,this.bloom.strength=this.quality===1?.34:.26,this.onResize()))}frames=0;lastFpsAt=0;slowRounds=0;quality=2;static isMobile(){return typeof window>"u"?!1:(window.matchMedia?.("(pointer: coarse)").matches??!1)||window.innerWidth<820}idleTimer=0;drift=new URLSearchParams(window.location.search).get("drift")==="1";onInteractStart=()=>{this.controls.autoRotate=!1,window.clearTimeout(this.idleTimer)};onInteractEnd=()=>{window.clearTimeout(this.idleTimer),this.drift&&(this.idleTimer=window.setTimeout(()=>{!this.disposed&&!this.focusedId&&(this.controls.autoRotate=!0)},5e3))};dispose(){this.disposed=!0,cancelAnimationFrame(this.raf),window.removeEventListener("resize",this.onResize),window.clearTimeout(this.idleTimer),this.controls.removeEventListener("start",this.onInteractStart),this.controls.removeEventListener("end",this.onInteractEnd),this.controls.dispose(),this.decor&&(this.decor.points.geometry.dispose(),this.decor.mat.dispose(),this.decor=null),this.introFx&&(this.introFx.dispose(),this.introFx=null),this.fireworks&&(this.fireworks.dispose(),this.fireworks=null),F3(this.blindBoxes),this.blindBoxes=[];for(const t of this.slots)t.photo.dispose();this.slots=[],this.composer.dispose(),this.renderer.dispose()}}const Co=Math.PI*2;function Ps(r,t,i,s,l,u){const h=r.createRadialGradient(t,i,0,t,i,s);h.addColorStop(0,`rgba(${l},${u})`),h.addColorStop(.35,`rgba(${l},${u*.55})`),h.addColorStop(1,`rgba(${l},0)`),r.fillStyle=h,r.beginPath(),r.arc(t,i,s,0,Co),r.fill()}function H3(r=640,t=860){const i=document.createElement("canvas");i.width=r,i.height=t;const s=i.getContext("2d");if(!s)throw new Error("无法创建画布");const l=r*.5,u=t*.865,h=t*.155,d=u+t*.01,p=r*.315,m=d-h,v=s.createLinearGradient(0,0,0,u);v.addColorStop(0,"#050a18"),v.addColorStop(.42,"#0b1430"),v.addColorStop(.78,"#16224c"),v.addColorStop(1,"#243566"),s.fillStyle=v,s.fillRect(0,0,r,u+2),s.globalCompositeOperation="lighter";for(let M=0;M<44;M++){const R=Math.random()*r,O=Math.random()*u*.96,D=8+Math.random()*46,z=Math.random(),L=z<.5?"255,196,126":z<.8?"150,192,255":"255,146,158";Ps(s,R,O,D,L,.1+Math.random()*.14)}for(let M=0;M<240;M++){const R=Math.random()*r,O=Math.random()*u*.92;s.globalAlpha=.1+Math.random()*.55,s.fillStyle=Math.random()<.22?"#ffe4ac":"#d7e4ff",s.beginPath(),s.arc(R,O,.3+Math.random()*1.5,0,Co),s.fill()}s.globalAlpha=1;const g=s.createRadialGradient(l,t*.46,0,l,t*.46,r*.62);g.addColorStop(0,"rgba(255,206,140,.26)"),g.addColorStop(.42,"rgba(255,164,92,.1)"),g.addColorStop(1,"rgba(255,150,80,0)"),s.fillStyle=g,s.fillRect(0,0,r,u),s.globalCompositeOperation="source-over";const _=s.createLinearGradient(0,u-24,0,t);_.addColorStop(0,"#42618f"),_.addColorStop(.35,"#2b3c66"),_.addColorStop(1,"#111a30"),s.fillStyle=_,s.fillRect(0,u-24,r,t-u+24);for(let M=0;M<7;M++){const R=u+10+M*22,O=s.createLinearGradient(0,R-26,0,R+26);O.addColorStop(0,`rgba(150,180,235,${.05+M*.008})`),O.addColorStop(1,"rgba(120,150,210,0)"),s.fillStyle=O,s.beginPath(),s.ellipse(r*(.15+M*.13),R,r*.26,24,0,0,Co),s.fill()}const x=s.createLinearGradient(0,h,0,d);x.addColorStop(0,"#2f9c6c"),x.addColorStop(.45,"#1c6e4e"),x.addColorStop(1,"#0b3326"),s.fillStyle=x,s.beginPath(),s.moveTo(l,h),s.quadraticCurveTo(l-p*.42,h+m*.46,l-p,d),s.lineTo(l+p,d),s.quadraticCurveTo(l+p*.42,h+m*.46,l,h),s.closePath(),s.fill(),s.fillStyle="#1a1108",s.fillRect(l-r*.035,d-8,r*.07,t*.055),s.globalCompositeOperation="lighter";for(let M=0;M<2600;M++){const R=Math.pow(Math.random(),.72),O=h+m*R,D=p*R*(.55+.45*Math.sqrt(R)),z=Math.random()*2-1,L=l+z*D,b=1-Math.min(1,Math.abs(z)*.85),X=Math.random()<.28?"150,225,196":"206,236,168";Ps(s,L,O,2.2+Math.random()*3.4,X,.12+b*.34+Math.random()*.1)}const E=3;for(let M=0;M<E;M++){const R=M/E*Co,O=3.1;for(let D=0;D<=420;D++){const z=D/420;if(z<.035)continue;const L=z*O*Co+R,b=h+m*z,U=p*z*.96,X=Math.cos(L);if(X<-.2)continue;const B=l+Math.sin(L)*U,V=(X+1)/2,Z=D%9===0,ht=Z?"255,248,220":"255,206,138";Ps(s,B,b,Z?4.2+V*4.2:2.6,ht,(Z?.85:.4)*(.4+V*.6))}}const T=["255,86,96","255,198,92","126,196,255","255,132,196","168,255,206"];for(let M=0;M<46;M++){const R=.12+Math.random()*.85,O=h+m*R,D=p*R*.82,z=l+(Math.random()*2-1)*D,L=T[Math.random()*T.length|0],b=(M%7===0?9:5)+Math.random()*4;Ps(s,z,O,b*2.6,L,.3),Ps(s,z,O,b,L,.95)}{const M=h-t*.045,R=r*.072;Ps(s,l,M,R*3.6,"255,214,150",.42),Ps(s,l,M,R*1.5,"255,248,224",.85);const O=s.createLinearGradient(l-R,M-R,l+R,M+R);O.addColorStop(0,"rgba(255,252,236,1)"),O.addColorStop(.5,"rgba(255,226,168,.96)"),O.addColorStop(1,"rgba(255,182,96,.9)"),s.fillStyle=O,s.beginPath();for(let D=0;D<10;D++){const z=-Math.PI/2+D*Math.PI/5,L=D%2===0?R:R*.42,b=l+Math.cos(z)*L,U=M+Math.sin(z)*L;D===0?s.moveTo(b,U):s.lineTo(b,U)}s.closePath(),s.fill()}for(let M=0;M<130;M++){const R=l+(Math.random()*2-1)*p*1.05,O=u+Math.random()*(t-u),D=1-(O-u)/(t-u);Ps(s,R,O,2+Math.random()*5,"255,192,124",.06*D+Math.random()*.05*D)}for(let M=0;M<340;M++){const R=Math.random()*r,O=u+Math.random()*(t-u)*.85;s.globalAlpha=.12+Math.random()*.5,s.fillStyle=Math.random()<.3?"#ffe9c4":"#cfe2ff",s.beginPath(),s.arc(R,O,.4+Math.random()*1.3,0,Co),s.fill()}s.globalAlpha=1;const y=s.createRadialGradient(l,t*.42,0,l,t*.42,r*.75);return y.addColorStop(0,"rgba(255,224,178,.10)"),y.addColorStop(.55,"rgba(180,170,255,.03)"),y.addColorStop(1,"rgba(120,140,220,0)"),s.fillStyle=y,s.fillRect(0,0,r,t),s.globalCompositeOperation="source-over",i}const G3="christmas-particle-world",Vs="photos",V3=1;let ef=null;function jm(){return ef||(ef=new Promise((r,t)=>{const i=indexedDB.open(G3,V3);i.onupgradeneeded=()=>{const s=i.result;s.objectStoreNames.contains(Vs)||s.createObjectStore(Vs,{keyPath:"id"}).createIndex("createdAt","createdAt")},i.onsuccess=()=>r(i.result),i.onerror=()=>t(i.error??new Error("IndexedDB 打开失败"))}),ef)}async function k3(){const r=await jm();return new Promise((t,i)=>{const l=r.transaction(Vs,"readonly").objectStore(Vs).getAll();l.onsuccess=()=>{const u=l.result??[];u.sort((h,d)=>h.createdAt-d.createdAt),t(u)},l.onerror=()=>i(l.error??new Error("读取照片失败"))})}async function vS(r){const t=await jm();return new Promise((i,s)=>{const l=t.transaction(Vs,"readwrite");l.objectStore(Vs).put(r),l.oncomplete=()=>i(),l.onerror=()=>s(l.error??new Error("保存照片失败"))})}async function X3(r){const t=await jm();return new Promise((i,s)=>{const l=t.transaction(Vs,"readwrite");l.objectStore(Vs).delete(r),l.oncomplete=()=>i(),l.onerror=()=>s(l.error??new Error("删除照片失败"))})}const W3="modulepreload",Y3=function(r,t){return new URL(r,t).href},_S={},q3=function(t,i,s){let l=Promise.resolve();if(i&&i.length>0){let m=function(v){return Promise.all(v.map(g=>Promise.resolve(g).then(_=>({status:"fulfilled",value:_}),_=>({status:"rejected",reason:_}))))};const h=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),p=d?.nonce||d?.getAttribute("nonce");l=m(i.map(v=>{if(v=Y3(v,s),v in _S)return;_S[v]=!0;const g=v.endsWith(".css"),_=g?'[rel="stylesheet"]':"";if(s)for(let E=h.length-1;E>=0;E--){const T=h[E];if(T.href===v&&(!g||T.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${v}"]${_}`))return;const x=document.createElement("link");if(x.rel=g?"stylesheet":W3,g||(x.as="script"),x.crossOrigin="",x.href=v,p&&x.setAttribute("nonce",p),document.head.appendChild(x),g)return new Promise((E,T)=>{x.addEventListener("load",E),x.addEventListener("error",()=>T(new Error(`Unable to preload CSS for ${v}`)))})}))}function u(h){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=h,window.dispatchEvent(d),!d.defaultPrevented)throw h}return l.then(h=>{for(const d of h||[])d.status==="rejected"&&u(d.reason);return t().catch(u)})},hf={pinchOn:.5,pinchOff:.66,pinchDwellMs:70,pinchCooldownMs:260,lostResetMs:420,openEnter:.8,openExit:.58,fistEnter:.16,fistExit:.3,modeDwellMs:200,smoothAlpha:.58,pointerSide:"right",useSpell:!1,swipeSpeed:1.15,swipeTravel:.16,swipeCooldownMs:700},xS=[8,12,16,20];function Km(r,t){return Math.hypot(r.x-t.x,r.y-t.y)}function Em(r){return Math.min(1,Math.max(0,r))}function mM(r){return Math.max(.04,Km(r[0],r[9]))}function Z3(r){return Km(r[4],r[8])/mM(r)}function SS(r){let t=0;for(const s of xS)t+=Km(r[0],r[s]);const i=t/xS.length/mM(r);return Em((i-1)/.75)}const Qm="cpw.gesture.overrides.v2";function mr(){try{const r=localStorage.getItem(Qm);if(!r)return{};const t=JSON.parse(r);if(!t||typeof t!="object")return{};const i={},s=["pinchOn","pinchOff","openEnter","openExit","fistEnter","fistExit","smoothAlpha"];for(const l of s){const u=t[l];typeof u=="number"&&Number.isFinite(u)&&(i[l]=u)}return i}catch{return{}}}function j3(r){try{localStorage.setItem(Qm,JSON.stringify(r))}catch{}}function K3(){try{localStorage.removeItem(Qm)}catch{}}function Xl(r){return{cfg:{...hf,...r},pinchRatio:1,pinchSmooth:1,pinched:!1,pinchDwell:0,pinchCooldown:0,spellMode:"none",spellDwell:0,lostFor:0,pointerX:.5,pointerY:.5,hasPointer:!1,handCount:0,spellOpenness:0,hasSpell:!1,pointerOpenness:0,pointerFist:!1,pointerFistDwell:0,pointerFistCooldown:0,vy:0,pvx:0,pvy:0,pointerFrames:0,pointerSpeed:0,pinchOffsetX:0,pinchOffsetY:0,rawY:0,swipeCooldown:0,swipeTravel:0}}function MS(r,t,i,s=3.2,l=.55){const u=i>0?Math.abs(t-r)/i:0,h=s+l*u,d=1/(2*Math.PI*h),p=d/(d+Math.max(1e-4,i));return r+(t-r)*Math.min(1,Math.max(0,p))}function Wl(r,t,i){return r+(t-r)*i}function Q3(r,t){if(r.length===0)return{pointer:null,spell:null};if(r.length===1)return(t==="right"?r[0].landmarks[8].x>=.5:r[0].landmarks[8].x<=.5)?{pointer:r[0],spell:null}:{pointer:null,spell:r[0]};const i=[...r].sort((u,h)=>u.landmarks[8].x-h.landmarks[8].x),s=i[i.length-1],l=i[0];if(Math.abs(s.landmarks[8].x-l.landmarks[8].x)<.12){const u=t==="right"?"Right":"Left",h=r.find(d=>d.handedness===u);if(h)return{pointer:h,spell:r.find(d=>d!==h)??null}}return t==="right"?{pointer:s,spell:l}:{pointer:l,spell:s}}function J3(r,t,i){const s=[],l=r.cfg,u=Math.max(0,Math.min(200,i));r.handCount=t.length;const{pointer:h,spell:d}=Q3(t,l.pointerSide);if(r.pinchCooldown>0&&(r.pinchCooldown=Math.max(0,r.pinchCooldown-u)),r.pointerFistCooldown>0&&(r.pointerFistCooldown=Math.max(0,r.pointerFistCooldown-u)),h){r.lostFor=0,r.hasPointer=!0;const p=Z3(h.landmarks);r.pinchRatio=p,r.pinchSmooth=Wl(r.pinchSmooth,p,l.smoothAlpha),r.pointerOpenness=Wl(r.pointerOpenness,SS(h.landmarks),l.smoothAlpha);const m=r.pinched;r.pinched?r.pinchSmooth>l.pinchOff?(r.pinchDwell+=u,r.pinchDwell>=l.pinchDwellMs&&(r.pinched=!1,r.pinchDwell=0,s.push("release"))):r.pinchDwell=Math.max(0,r.pinchDwell-u*1.5):r.pinchSmooth<l.pinchOn?(r.pinchDwell+=u,r.pinchDwell>=l.pinchDwellMs&&(r.pinched=!0,r.pinchDwell=0,r.pinchCooldown<=0&&(s.push("pinch"),r.pinchCooldown=l.pinchCooldownMs))):r.pinchDwell=Math.max(0,r.pinchDwell-u*1.5);const v=m&&!r.pinched;r.pointerFist?r.pointerOpenness>l.fistExit?(r.pointerFistDwell+=u,r.pointerFistDwell>=l.pinchDwellMs&&(r.pointerFist=!1,r.pointerFistDwell=0)):r.pointerFistDwell=Math.max(0,r.pointerFistDwell-u*1.5):r.pointerOpenness<l.fistEnter?(r.pointerFistDwell+=u,r.pointerFistDwell>=l.pinchDwellMs&&(r.pointerFist=!0,r.pointerFistDwell=0,r.pointerFistCooldown<=0&&(s.push("select"),r.pointerFistCooldown=l.pinchCooldownMs))):r.pointerFistDwell=Math.max(0,r.pointerFistDwell-u*1.5);const g=h.landmarks[8],_=u/1e3,x=r.pointerFrames===0||v?g.y:r.rawY;r.rawY=g.y;const E=Em(.5+(g.x-.5)*1.22),T=Em(.5+(g.y-.5)*1.22);if(r.pinched&&!m&&(Number.isFinite(r.pointerX)&&r.pointerFrames>0?(r.pinchOffsetX=r.pointerX-E,r.pinchOffsetY=r.pointerY-T):(r.pinchOffsetX=0,r.pinchOffsetY=0)),!r.pinched){const R=Math.exp(-_/.12);r.pinchOffsetX*=R,r.pinchOffsetY*=R,Math.abs(r.pinchOffsetX)<8e-4&&(r.pinchOffsetX=0),Math.abs(r.pinchOffsetY)<8e-4&&(r.pinchOffsetY=0)}const y=E+r.pinchOffsetX,M=T+r.pinchOffsetY;if(!Number.isFinite(r.pointerX)||r.pointerFrames===0)r.pointerX=y,r.pointerY=M,r.pvx=0,r.pvy=0,r.vy=0,r.swipeTravel=0,r.pointerFrames=1,r.pointerSpeed=0;else{r.pointerFrames++;const R=MS(r.pointerX,y,_,3.6,.6),O=MS(r.pointerY,M,_,3.6,.6),D=Math.min(1,u/120);r.pvx=r.pvx*(1-D)+(R-r.pointerX)/Math.max(.001,_)*D,r.pvy=r.pvy*(1-D)+(O-r.pointerY)/Math.max(.001,_)*D,r.pointerX=R+r.pvx*_*.28,r.pointerY=O+r.pvy*_*.28,r.pointerSpeed=Math.hypot(r.pvx,r.pvy)}if(r.pinched)r.vy=0,r.swipeTravel=0;else{const R=g.y-x;u>0&&(r.vy=r.vy*.6+R/_*.4),r.swipeTravel+=R,r.swipeCooldown>0&&(r.swipeCooldown=Math.max(0,r.swipeCooldown-u)),r.pointerFrames>3&&r.swipeCooldown<=0&&(r.vy>l.swipeSpeed&&r.swipeTravel>l.swipeTravel?(s.push("swipeDown"),r.swipeCooldown=l.swipeCooldownMs,r.swipeTravel=0,r.vy=0):r.vy<-l.swipeSpeed&&r.swipeTravel<-l.swipeTravel&&(s.push("swipeUp"),r.swipeCooldown=l.swipeCooldownMs,r.swipeTravel=0,r.vy=0)),Math.abs(r.vy)<l.swipeSpeed*.35&&(r.swipeTravel*=.82)}}else r.hasPointer=!1,r.lostFor+=u,r.pointerFrames=0,r.pvx=0,r.pvy=0,r.vy=0,r.swipeTravel=0,r.pointerSpeed=0,r.pinchRatio=1,r.pinchSmooth=Wl(r.pinchSmooth,1,Math.min(1,l.smoothAlpha*.6)),r.lostFor>l.lostResetMs&&(r.pinched=!1,r.pinchDwell=0,r.pointerFist=!1,r.pointerFistDwell=0);if(r.hasSpell=!!d,d){const p=SS(d.landmarks);if(r.spellOpenness=Wl(r.spellOpenness,p,l.smoothAlpha),!l.useSpell)r.spellMode="none",r.spellDwell=0;else if(r.spellMode==="none"){const m=r.spellOpenness>l.openEnter,v=r.spellOpenness<l.fistEnter;m||v?(r.spellDwell+=u,r.spellDwell>=l.modeDwellMs&&(r.spellMode=m?"open":"fist",r.spellDwell=0,s.push(m?"spread":"fist"))):r.spellDwell=Math.max(0,r.spellDwell-u*1.2)}else r.spellMode==="open"?r.spellOpenness<l.openExit&&(r.spellMode="none",r.spellDwell=0):r.spellMode==="fist"&&r.spellOpenness>l.fistExit&&(r.spellMode="none",r.spellDwell=0)}else r.spellMode="none",r.spellDwell=0,r.spellOpenness=Wl(r.spellOpenness,0,.2);return s}const $3="./hand-sample.jpg";function tC(r={}){const{onFrame:t,onGesture:i,demo:s=!1,pointerSide:l="right",debug:u=!1,source:h="local"}=r,[d,p]=Ut.useState("off"),[m,v]=Ut.useState(""),[g,_]=Ut.useState(null),x=Ut.useRef(null),E=Ut.useRef(null),T=Ut.useRef(null),y=Ut.useRef(null),M=Ut.useRef(null),R=Ut.useRef(null),O=Ut.useRef(0),D=Ut.useRef(!1),z=Ut.useRef(0),L=Ut.useRef(Xl({pointerSide:l,...mr()})),b=Ut.useRef(u),U=Ut.useRef(0),X=Ut.useRef({detectMs:0,fps:0,lastAt:0,emaMs:0}),B=Ut.useRef(t),V=Ut.useRef(i);B.current=t,V.current=i,b.current=u;const Z=Ut.useCallback(()=>{z.current++,D.current=!1,cancelAnimationFrame(O.current),O.current=0,M.current?.abort(),M.current=null,y.current?.getTracks().forEach(K=>K.stop()),y.current=null;const G=x.current;G&&(G.srcObject=null);const st=E.current;st&&st.getContext("2d")?.clearRect(0,0,st.width,st.height),T.current?.close(),T.current=null,L.current=Xl({pointerSide:l,...mr()}),p("off"),v(""),_(null)},[l]),ht=Ut.useCallback((G,st)=>{const K=G.hands.map(q=>({handedness:q.handedness,score:q.score,landmarks:q.landmarks})),J=L.current,rt=J3(J,K,st),St=X.current,kt=performance.now();if(St.lastAt>0){const q=1e3/Math.max(1,st);St.fps=St.fps*.85+q*.15}St.lastAt=kt;const N={pointer:J.hasPointer?{x:J.pointerX,y:J.pointerY}:null,pinchRatio:J.pinchSmooth,pinched:J.pinched,spellMode:J.spellMode,openness:J.spellOpenness,spellPresent:J.hasSpell,pointerOpenness:J.pointerOpenness,pointerSpeed:J.pointerSpeed,handCount:J.handCount,detectMs:Math.round(St.emaMs),detectFps:Math.round(St.fps)};for(const q of rt)V.current?.({type:q,hand:G.hands[0]});if(B.current?.(G,st,N),b.current){const q=performance.now();q-U.current>120&&(U.current=q,_(N))}},[]),P=Ut.useCallback(async()=>{const G=x.current,st=T.current;if(!G||!st)return;let K=performance.now();const J=kt=>{if(!D.current||G.readyState<2||G.videoWidth===0)return;const N=Math.max(1,kt-K);K=kt;try{const q=performance.now(),vt=st.detectVideo(G,kt),Mt=performance.now()-q,Rt=X.current;Rt.emaMs=Rt.emaMs>0?Rt.emaMs*.8+Mt*.2:Mt,ht(vt,N)}catch{}},rt=G;if(typeof rt.requestVideoFrameCallback=="function"){const kt=N=>{D.current&&(J(typeof N=="number"&&N>0?N:performance.now()),rt.requestVideoFrameCallback(kt))};rt.requestVideoFrameCallback(kt);return}const St=()=>{D.current&&(O.current=requestAnimationFrame(St),J(performance.now()))};O.current=requestAnimationFrame(St)},[ht]),et=Ut.useCallback(async(G,st)=>{const K=T.current;if(!K)return;R.current||(R.current=document.createElement("canvas"));const J=R.current;J.width=320,J.height=240;const rt=J.getContext("2d");if(!rt)return;let St=new Uint8Array(0),kt=performance.now();const N=(Lt,Jt,bt,Pt)=>{for(let oe=Pt;oe<Lt.length-1;oe++)if(Lt[oe]===Jt&&Lt[oe+1]===bt)return oe;return-1},q=async Lt=>{if(!D.current)return;let Jt=null;try{const oe=new Uint8Array(Lt.byteLength);oe.set(Lt);const ce=new Blob([oe],{type:"image/jpeg"});if(typeof createImageBitmap=="function")Jt=await createImageBitmap(ce),rt.drawImage(Jt,0,0,J.width,J.height);else{const fe=URL.createObjectURL(ce);try{const xe=new Image;xe.src=fe,await xe.decode(),rt.drawImage(xe,0,0,J.width,J.height)}finally{URL.revokeObjectURL(fe)}}const be=E.current;if(be){const fe=be.getContext("2d");fe&&(fe.save(),fe.translate(be.width,0),fe.scale(-1,1),fe.drawImage(J,0,0,be.width,be.height),fe.restore())}}finally{Jt?.close()}if(!D.current)return;const bt=performance.now(),Pt=Math.max(1,bt-kt);kt=bt;try{const oe=performance.now(),ce=K.detectVideo(J,bt),be=performance.now()-oe,fe=X.current;fe.emaMs=fe.emaMs>0?fe.emaMs*.8+be*.2:be,ht(ce,Pt)}catch{}};let vt=null,Mt=!1;const Rt=async()=>{if(!Mt){Mt=!0;try{for(;D.current&&vt;){const Lt=vt;vt=null,await q(Lt)}}finally{Mt=!1}}};try{for(;D.current;){const{value:Lt,done:Jt}=await G.read();if(Jt)break;if(!Lt||Lt.length===0)continue;const bt=new Uint8Array(St.length+Lt.length);bt.set(St),bt.set(Lt,St.length),St=bt;let Pt=N(St,255,216,0);if(Pt<0){St.length>1&&(St=St.slice(St.length-1));continue}for(Pt>0&&(St=St.slice(Pt));D.current;){const oe=N(St,255,217,2);if(oe<0)break;const ce=St.slice(0,oe+2);St=St.slice(oe+2),vt=ce,Rt();const be=N(St,255,216,0);if(be<0){St.length>1&&(St=St.slice(St.length-1));break}be>0&&(St=St.slice(be))}}}catch(Lt){if(!st.aborted&&D.current){const Jt=Lt;v(`远程摄像头连接中断：${Jt.message||Jt.name}`)}}},[ht]),k=Ut.useCallback(async()=>{if(D.current)return;const G=++z.current;p("loading"),v(h==="remote"?"正在连接电脑摄像头…":"正在加载手势模型…");try{const{HandTracker:st}=await q3(async()=>{const{HandTracker:St}=await import("./hands-DBf7FxGO.js");return{HandTracker:St}},[],import.meta.url);if(G!==z.current)return;if(s){const St=new URLSearchParams(window.location.search).get("hands")==="demo2",kt=await st.create({mode:"IMAGE",numHands:2,mirror:!0});if(G!==z.current){kt.close();return}T.current=kt;const N=new Image;N.src=$3,await N.decode();const q=kt.detectImage(N);if(!q.has)throw new Error("示例照片里没有识别到手");D.current=!0,L.current=Xl({pointerSide:l,...mr()}),p("running"),v(St?"演示模式：合成双手，验证扩散 / 聚合":"演示模式：用静态照片驱动手势管线");const vt=performance.now();let Mt=vt;const Rt=q.hands[0].palm.x,Lt=q.hands[0].palm.y,Jt=()=>{if(!D.current)return;O.current=requestAnimationFrame(Jt);const bt=performance.now();if(bt-Mt<40)return;const Pt=bt-Mt;Mt=bt;const oe=(bt-vt)/1e3,ce=.5+.3*Math.sin(oe*.55),be=.52+.06*Math.sin(oe*.4),fe=St?1.8:.5+.5*Math.sin(oe*1.1),xe=q.hands.map(Xt=>{const Ne=Xt.landmarks.map(Qe=>({...Qe,x:Qe.x-Rt+ce,y:Qe.y-Lt+be})),we=Ne[4],Ke=Ne[8];return Ne[4]={x:we.x+(Ke.x-we.x)*fe,y:we.y+(Ke.y-we.y)*fe,z:we.z+(Ke.z-we.z)*fe},{...Xt,landmarks:Ne,palm:Ne[9],indexTip:Ne[8]}});if(St&&q.hands[0]){const Xt=q.hands[0],Ne=Xt.landmarks[9],Ke=.3+1.8*(.5+.5*Math.sin(oe*.45)),Qe=1-Ne.x-.26,gn=.54,j=new Set([3,4,7,8,11,12,15,16,19,20]),dn=Xt.landmarks.map((De,Ie)=>{const It=Qe+(1-De.x-(1-Ne.x)),ke=gn+(De.y-Ne.y);return j.has(Ie)?{...De,x:Qe+(It-Qe)*Ke,y:gn+(ke-gn)*Ke}:{...De,x:It,y:ke}});xe.push({...Xt,handedness:"Left",landmarks:dn,palm:dn[9],indexTip:dn[8]})}ht({hands:xe,has:xe.length>0},Pt)};O.current=requestAnimationFrame(Jt);return}if(h==="remote"){v("正在加载手势模型…");const St=await st.create({mode:"VIDEO",numHands:2,mirror:!0});if(G!==z.current){St.close();return}T.current=St,v("正在连接电脑摄像头…");for(let q=0;q<12&&!E.current;q++)await new Promise(vt=>requestAnimationFrame(()=>vt()));const kt=new AbortController;M.current=kt;let N;try{N=await fetch("/cam/stream",{signal:kt.signal,cache:"no-store"})}catch{throw new Error("连接不到电脑摄像头：请确认电脑端运行着 scripts/serve_remote.py，并用同一个地址打开本页")}if(G!==z.current)return;if(!N.ok||!N.body){let q=`电脑摄像头不可用（HTTP ${N.status}）`;try{const vt=N.headers.get("content-type")||"",Mt=await N.text();if(vt.includes("application/json")){const Rt=JSON.parse(Mt);Rt?.error&&(q=`电脑摄像头不可用：${Rt.error}`)}else vt.includes("text/html")||/^\s*<!doctype|^\s*<html/i.test(Mt)?q=`电脑摄像头不可用（HTTP ${N.status}）：摄像头服务未就绪。请确认电脑端运行着 scripts/serve_remote.py，且 8092 端口没有被静态服务器占用`:Mt.trim()&&(q=`电脑摄像头不可用：${Mt.trim().slice(0,100)}`)}catch{}throw new Error(q)}D.current=!0,L.current=Xl({pointerSide:l,...mr()}),p("running"),v("识别中 · 电脑摄像头"),et(N.body.getReader(),kt.signal);return}if(!navigator.mediaDevices?.getUserMedia){const St=window.isSecureContext?"浏览器不支持摄像头":"当前页面不是安全连接：电脑请用 http://localhost:5175 ；手机用手机摄像头请用 https://IP:8443";throw Object.assign(new Error(St),{name:"NoMediaDevices"})}let K;try{K=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:480},height:{ideal:360},frameRate:{ideal:30,max:60},facingMode:"user"},audio:!1})}catch(St){if(St.name==="OverconstrainedError")K=await navigator.mediaDevices.getUserMedia({video:!0,audio:!1});else throw St}if(G!==z.current){K.getTracks().forEach(St=>St.stop());return}y.current=K;const J=x.current;if(!J)throw new Error("缺少视频元素");if(J.srcObject=K,await J.play(),G!==z.current)return;v("正在加载手势模型…");const rt=await st.create({mode:"VIDEO",numHands:2,mirror:!0});if(G!==z.current){rt.close();return}T.current=rt,L.current=Xl({pointerSide:l,...mr()}),D.current=!0,p("running"),v("识别中 · 右手选照片（停一下或捏合），左手左右转动场景"),P()}catch(st){if(G!==z.current)return;const K=st;D.current=!1,y.current?.getTracks().forEach(J=>J.stop()),y.current=null,K.name==="NotAllowedError"||K.name==="SecurityError"?(p("denied"),v("摄像头权限被拒绝：请在地址栏左侧允许摄像头后重试")):K.name==="NotFoundError"?(p("error"),v("没有找到可用摄像头")):K.name==="NotReadableError"?(p("error"),v("摄像头被其它程序占用或无法启动（关闭占用摄像头的应用后重试）")):K.name==="NoMediaDevices"?(p("error"),v(K.message||"浏览器不支持摄像头")):(p("error"),v(K.message||"手势识别启动失败"))}},[s,l,ht,P,et,h]);return Ut.useEffect(()=>()=>Z(),[Z]),{status:d,message:m,videoRef:x,previewRef:E,start:k,stop:Z,debugInfo:g}}const eC=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];class nC{ctx=null;master=null;windGain=null;started=!1;get running(){return this.started}async start(){if(this.started)return;const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const i=new t;await i.resume().catch(()=>{});const s=i.createGain();s.gain.value=0,s.connect(i.destination);const l=i.sampleRate*4,u=i.createBuffer(1,l,i.sampleRate),h=u.getChannelData(0);let d=0;for(let x=0;x<l;x++){const E=Math.random()*2-1;d=(d+.02*E)/1.02,h[x]=d*3.2}const p=i.createBufferSource();p.buffer=u,p.loop=!0;const m=i.createBiquadFilter();m.type="bandpass",m.frequency.value=520,m.Q.value=.7;const v=i.createGain();v.gain.value=.5,p.connect(m).connect(v).connect(s);const g=i.createOscillator();g.frequency.value=.05;const _=i.createGain();_.gain.value=.22,g.connect(_).connect(v.gain),g.start(),p.start(),this.ctx=i,this.master=s,this.windGain=v,this.started=!0,s.gain.linearRampToValueAtTime(.16,i.currentTime+1.6)}async stop(){if(!this.ctx||!this.master)return;const t=this.ctx;this.master.gain.cancelScheduledValues(t.currentTime),this.master.gain.linearRampToValueAtTime(0,t.currentTime+.6),this.started=!1,window.setTimeout(()=>{t.close().catch(()=>{})},700),this.ctx=null,this.master=null}chime(t=784){const i=this.ctx,s=this.master;if(!i||!s)return;const l=i.currentTime;[t,t*1.5,t*2.02].forEach((h,d)=>{const p=i.createOscillator(),m=i.createGain();p.type="sine",p.frequency.value=h,m.gain.setValueAtTime(0,l),m.gain.linearRampToValueAtTime(.16/(d+1),l+.012),m.gain.exponentialRampToValueAtTime(1e-4,l+1.5+d*.35),p.connect(m).connect(s),p.start(l),p.stop(l+2.2+d*.35)})}whoosh(t=!0,i=1.1){const s=this.ctx,l=this.master;if(!s||!l)return;const u=s.currentTime,h=Math.floor(s.sampleRate*i),d=s.createBuffer(1,h,s.sampleRate),p=d.getChannelData(0);for(let _=0;_<h;_++)p[_]=(Math.random()*2-1)*(1-_/h);const m=s.createBufferSource();m.buffer=d;const v=s.createBiquadFilter();v.type="bandpass",v.Q.value=1.1,v.frequency.setValueAtTime(t?320:1400,u),v.frequency.exponentialRampToValueAtTime(t?2200:260,u+i);const g=s.createGain();g.gain.setValueAtTime(.14,u),g.gain.exponentialRampToValueAtTime(1e-4,u+i),m.connect(v).connect(g).connect(l),m.start(u),m.stop(u+i)}}const ca=new nC,yS=[{title:"平安喜乐",text:"愿你这一整个冬天，都被温柔和星光包围。"},{title:"圣诞快乐",text:"愿所有美好都像雪花一样，悄悄落在你身边。"},{title:"心想事成",text:"今年许下的愿望，来年都会一一实现。"},{title:"万事胜意",text:"愿你所念皆如愿，所行皆坦途。"},{title:"岁岁欢愉",text:"愿你眼里有光，心中有爱，四季都暖。"},{title:"好运常伴",text:"愿好运像星星一样，每晚都陪着你。"}],iC=["愿你被这个世界温柔以待","平安喜乐 万事胜意","星光不问赶路人","岁岁常欢愉 年年皆胜意","愿所求皆如愿","所有美好如约而至","Merry Christmas","愿你眼里有光 心中有爱","好运像星星一样常伴"];function bS(){return typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`p_${Date.now()}_${Math.random().toString(36).slice(2,9)}`}function aC(){const r=Ut.useRef(null),t=Ut.useRef(null),i=Ut.useRef(new Map),s=Ut.useRef(null),l=Ut.useRef(0),u=Ut.useRef([]),[h,d]=Ut.useState([]),[p,m]=Ut.useState(null),[v,g]=Ut.useState(""),[_,x]=Ut.useState(0),[E,T]=Ut.useState(0),[y,M]=Ut.useState(!1),[R,O]=Ut.useState(!1),[D,z]=Ut.useState(null),[L,b]=Ut.useState(!1),U=Ut.useMemo(()=>!new URLSearchParams(window.location.search).get("intro")?.includes("0"),[]),[X,B]=Ut.useState(()=>!U),[V,Z]=Ut.useState(!1),[ht,P]=Ut.useState(null),[et,k]=Ut.useState(0),[G,st]=Ut.useState(!1),[K,J]=Ut.useState(()=>new URLSearchParams(window.location.search).get("help")==="1"),rt=Ut.useRef(null),St=Ut.useRef(null),kt=Ut.useRef(null),N=Ut.useRef(null),q=Ut.useRef({id:null,ms:0,out:0}),vt=Ut.useRef(null),Mt=Ut.useRef(null),Rt=Ut.useRef(0),Lt=Ut.useRef(0),[Jt,bt]=Ut.useState([]),[Pt,oe]=Ut.useState(""),ce=Ut.useRef(()=>{}),be=Ut.useRef(()=>{}),[fe,xe]=Ut.useState(null);u.current=h;const Xt=Ut.useCallback(tt=>{z(tt),window.clearTimeout(l.current),l.current=window.setTimeout(()=>z(null),2200)},[]),Ne=Ut.useCallback(()=>{const tt=t.current;if(!tt)return;const pt=u.current.filter(Ct=>i.current.has(Ct.stored.id)).map(Ct=>({id:Ct.stored.id,photo:i.current.get(Ct.stored.id)}));tt.sync(pt),T(tt.decorParticles)},[]),we=Ut.useCallback(async(tt,pt=!0)=>{if(i.current.has(tt.id))return!0;try{const Ct=new Image,jt=URL.createObjectURL(tt.blob);Ct.src=jt,await Ct.decode();const ie=Ct.naturalWidth&&Ct.naturalHeight?Ct.naturalWidth/Ct.naturalHeight:1,on=i.current.size,Pn=Math.round(Math.min(9e3,Math.max(4500,18e3/(on+1)))),Mn=new qR(Ct,ie,{budget:Pn,sourceUrl:jt});return i.current.set(tt.id,Mn),d(Xe=>{const Je=Xe.some(We=>We.stored.id===tt.id)?Xe:[...Xe,{stored:tt,url:URL.createObjectURL(tt.blob)}];return u.current=Je,Je}),!0}catch(Ct){return pt&&Xt(`照片读取失败：${Ct.message}`),!1}},[Xt]);Ut.useEffect(()=>{const tt=r.current;if(!tt)return;const pt=new No(tt,{onFps:x});t.current=pt,pt.setScene("tree"),pt.setEmbed(Rt.current);let Ct=!1,jt=null;const ie=Je=>{const We=tt.getBoundingClientRect();return{nx:(Je.clientX-We.left)/Math.max(1,We.width),ny:(Je.clientY-We.top)/Math.max(1,We.height)}},on=Je=>{jt={x:Je.clientX,y:Je.clientY,t:performance.now()}},Pn=Je=>{const We=jt;if(jt=null,!We||Math.hypot(Je.clientX-We.x,Je.clientY-We.y)>9||performance.now()-We.t>700)return;const{nx:Bi,ny:pi}=ie(Je),La=pt.pickBox(Bi,pi);if(La!==null){be.current(La);return}const ns=pt.pickAt(Bi,pi,1);ns&&ce.current(ns)},Mn=Je=>{if(jt)return;const{nx:We,ny:Ai}=ie(Je);pt.setPointerNdc(We*2-1,-(Ai*2-1)),tt.style.cursor=pt.pickBox(We,Ai)!==null||pt.pickAt(We,Ai,1)?"pointer":"grab"},Xe=()=>pt.setPointerNdc(null);return tt.addEventListener("pointerdown",on),tt.addEventListener("pointerup",Pn),tt.addEventListener("pointermove",Mn),tt.addEventListener("pointerleave",Xe),(async()=>{try{const Je=await k3();for(const We of Je){if(Ct)return;await we(We,!1)}}catch{}Ct||(Ne(),b(!0),tt.dataset.ready="1",document.documentElement.classList.add("booted"))})(),()=>{Ct=!0,tt.removeEventListener("pointerdown",on),tt.removeEventListener("pointerup",Pn),tt.removeEventListener("pointermove",Mn),tt.removeEventListener("pointerleave",Xe),pt.dispose(),t.current=null,i.current.clear()}},[we,Ne]),Ut.useEffect(()=>{L&&Ne()},[h,L,Ne]),Ut.useEffect(()=>{document.documentElement.classList.toggle("entered",X)},[X]),Ut.useEffect(()=>{if(!X||!U){Z(!1);return}Z(!0);const tt=window.setTimeout(()=>Z(!1),16500);return()=>window.clearTimeout(tt)},[X,U]),Ut.useEffect(()=>{document.documentElement.classList.toggle("intro-running",V)},[V]);const Ke=Ut.useCallback(()=>{t.current?.startIntro(),B(!0)},[]);Ut.useEffect(()=>{Rt.current=et,t.current?.setEmbed(et)},[et,L]);const Qe=Ut.useCallback(async tt=>{const pt=tt.filter(jt=>jt.type.startsWith("image/"));if(!pt.length){Xt("请选择图片文件");return}M(!0);let Ct=0;for(const jt of pt)try{const ie=await createImageBitmap(jt),on={id:bS(),name:jt.name,blob:jt,createdAt:Date.now()+Ct,width:ie.width,height:ie.height};ie.close?.(),await vS(on),await we(on)&&(Ct+=1)}catch(ie){Xt(`「${jt.name}」导入失败：${ie.message}`)}M(!1),Ct&&Xt(Ct===1?"照片已加入":`已加入 ${Ct} 张照片`)},[Xt,we]),gn=Ut.useCallback(async()=>{M(!0);try{const tt=H3(),pt=await new Promise(jt=>tt.toBlob(ie=>jt(ie),"image/jpeg",.94));if(!pt)throw new Error("示例图生成失败");const Ct={id:bS(),name:"示例 · 圣诞粒子树",blob:pt,createdAt:Date.now(),width:tt.width,height:tt.height};await vS(Ct),await we(Ct),Xt("示例照片已载入")}catch(tt){Xt(tt.message)}finally{M(!1)}},[Xt,we]);Ut.useRef(!1),Ut.useEffect(()=>{},[L,Qe,Xt]);const j=Ut.useCallback(tt=>{const pt=Mt.current===tt?null:tt;Mt.current=pt,m(pt),t.current?.focus(pt),pt&&ca.chime()},[]);ce.current=j;const dn=Ut.useCallback(tt=>{t.current?.openBox(tt);const pt=yS[tt%yS.length];xe(pt),ca.chime(),Xt("拆开了一个圣诞盲盒")},[Xt]);be.current=dn;const De=Ut.useCallback(async()=>{const tt=t.current;if(!tt)return;const pt=await tt.capture();if(!pt){Xt("导出失败：当前浏览器不支持");return}const Ct=URL.createObjectURL(pt),jt=document.createElement("a"),ie=new Date,on=`${ie.getFullYear()}${String(ie.getMonth()+1).padStart(2,"0")}${String(ie.getDate()).padStart(2,"0")}-${String(ie.getHours()).padStart(2,"0")}${String(ie.getMinutes()).padStart(2,"0")}`;jt.href=Ct,jt.download=`particle-world-${on}.png`,jt.click(),window.setTimeout(()=>URL.revokeObjectURL(Ct),4e3),Xt("已导出当前画面")},[Xt]),Ie=Ut.useCallback(()=>{Mt.current=null,m(null),t.current?.focus(null),q.current.ms=0},[]),It=Ut.useMemo(()=>(new URLSearchParams(window.location.search).get("hands")||"").startsWith("demo"),[]),ke=Ut.useMemo(()=>new URLSearchParams(window.location.search).get("pointer")==="left"?"left":"right",[]),re=Ut.useMemo(()=>new URLSearchParams(window.location.search).get("debug")==="1",[]),he=Ut.useMemo(()=>{const tt=new URLSearchParams(window.location.search).get("cam");return tt==="remote"||tt==="local"?tt:/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)?"remote":"local"},[]),[I,A]=Ut.useState(he),[ot,Nt]=Ut.useState(()=>({...hf,...mr()})),[_t,zt]=Ut.useState({pMin:1/0,pMax:-1/0,oMin:1/0,oMax:-1/0}),Ft=_t.pMax-_t.pMin,mt=_t.oMax-_t.oMin,Et=Number.isFinite(_t.pMax)&&Ft>.25||Number.isFinite(_t.oMax)&&mt>.15,Bt=(tt,pt)=>Number.isFinite(tt)&&Number.isFinite(pt)?`${tt.toFixed(2)} – ${pt.toFixed(2)}`:"—",H=Ut.useCallback(()=>{const tt={...mr()};Ft>.25&&(tt.pinchOn=+(_t.pMin+Ft*.3).toFixed(3),tt.pinchOff=+(_t.pMin+Ft*.62).toFixed(3)),mt>.15&&(tt.openEnter=+(_t.oMax-mt*.18).toFixed(3),tt.openExit=+(_t.oMax-mt*.42).toFixed(3),tt.fistEnter=+(_t.oMin+mt*.22).toFixed(3),tt.fistExit=+(_t.oMin+mt*.45).toFixed(3)),j3(tt),Nt({...hf,...tt}),Xt("已按本机数值校准，重新开启手势后生效")},[_t.oMax,_t.oMin,_t.pMin,mt,Ft,Xt]),yt=Ut.useCallback(()=>{K3(),Nt({...hf}),zt({pMin:1/0,pMax:-1/0,oMin:1/0,oMax:-1/0}),Xt("已恢复默认手势阈值")},[Xt]),xt=Ut.useCallback(tt=>{Mt.current=tt,m(tt),t.current?.focus(tt),tt&&ca.chime()},[]),Ht=Ut.useCallback((tt,pt,Ct)=>{const jt=rt.current,ie=t.current;jt&&(Ct.pointer?(jt.style.opacity="1",jt.style.transform=`translate3d(${Ct.pointer.x*window.innerWidth}px, ${Ct.pointer.y*window.innerHeight}px, 0)`,jt.classList.toggle("pinching",Ct.pinched)):jt.style.opacity="0");const on=Ct.pointer&&ie?ie.pickAt(Ct.pointer.x,Ct.pointer.y,1.5)??ie.nearestSlot(Ct.pointer.x,Ct.pointer.y,.36):null,Pn=Ct.pointer&&ie?ie.pickBox(Ct.pointer.x,Ct.pointer.y):null;if(N.current=Pn,jt&&(on||Pn!==null)?jt.classList.add("target"):jt&&jt.classList.remove("target"),on!==kt.current&&(kt.current=on,P(on)),jt&&jt.style.setProperty("--hold","0"),ie){if(Ct.spellPresent){const Xe=26-Ct.openness*19;ie.setHandZoom(Math.min(26,Math.max(7,Xe)))}else ie.setHandZoom(null);if(Ct.pointer){const Xe=vt.current;if(Xe!==null){const Je=Ct.pointer.x-Xe;Math.abs(Je)>.0015&&ie.rotateBy(-Je*2.4)}vt.current=Ct.pointer.x}else vt.current=null;Ct.pointer&&ie.setHandSway(Ct.pointer.x*2-1,Ct.pointer.y*2-1),ie.setPointerNdc(Ct.pointer?Ct.pointer.x*2-1:null,Ct.pointer?-(Ct.pointer.y*2-1):0)}const Mn=St.current;if(Mn){const Xe=Mn.getContext("2d");if(Xe){Xe.clearRect(0,0,Mn.width,Mn.height);for(const Je of tt.hands){Xe.strokeStyle=Je.handedness==="Right"?"rgba(232,197,128,.9)":"rgba(140,200,255,.9)",Xe.lineWidth=2,Xe.beginPath();for(const[We,Ai]of eC){const Bi=Je.landmarks[We],pi=Je.landmarks[Ai];Xe.moveTo(Bi.x*Mn.width,Bi.y*Mn.height),Xe.lineTo(pi.x*Mn.width,pi.y*Mn.height)}Xe.stroke(),Xe.fillStyle="rgba(255,255,255,.9)";for(const We of Je.landmarks)Xe.beginPath(),Xe.arc(We.x*Mn.width,We.y*Mn.height,1.6,0,Math.PI*2),Xe.fill()}}}},[]),Ot=Ut.useCallback(tt=>{if(tt.type==="select"){const pt=N.current;if(pt!==null){dn(pt);return}const Ct=kt.current;Ct&&Mt.current===Ct?Ie():Ct&&xt(Ct)}else tt.type==="swipeDown"||tt.type==="spread"?(t.current?.scatterAll(),ca.whoosh(!0)):(tt.type==="swipeUp"||tt.type==="fist")&&(t.current?.gatherAll(),ca.whoosh(!1))},[xt,Ie,dn]),wt=tC({onFrame:Ht,onGesture:Ot,demo:It,pointerSide:ke,debug:re,source:I});Ut.useEffect(()=>{const tt=()=>{const Ct=new Date,jt=ie=>String(ie).padStart(2,"0");g(`${Ct.getMonth()+1}月${Ct.getDate()}日 ${jt(Ct.getHours())}:${jt(Ct.getMinutes())}`)};tt();const pt=window.setInterval(tt,15e3);return()=>window.clearInterval(pt)},[]),Ut.useEffect(()=>{It&&wt.start()},[It]),Ut.useEffect(()=>{const tt=wt.debugInfo;!re||!tt||zt(pt=>({pMin:Math.min(pt.pMin,tt.pinchRatio),pMax:Math.max(pt.pMax,tt.pinchRatio),oMin:Math.min(pt.oMin,tt.pointerOpenness),oMax:Math.max(pt.oMax,tt.pointerOpenness)}))},[re,wt.debugInfo]);const ee=Ut.useCallback(async tt=>{const pt=u.current.find(jt=>jt.stored.id===tt);await X3(tt),i.current.delete(tt),pt&&URL.revokeObjectURL(pt.url);const Ct=u.current.filter(jt=>jt.stored.id!==tt);u.current=Ct,d(Ct),p===tt&&(m(null),t.current?.focus(null)),Xt("已移除")},[Xt,p]);Ut.useEffect(()=>{const tt=pt=>{if(!(pt.target instanceof HTMLInputElement))if(pt.code==="Space"){pt.preventDefault();const Ct=t.current;if(!Ct)return;const jt=i.current.values().next().value;if(!jt)return;jt.mix>.5?Ct.scatterAll():Ct.gatherAll()}else pt.key==="Escape"?K?J(!1):Ie():pt.key.toLowerCase()==="r"?t.current?.resetView():pt.key==="?"||pt.shiftKey&&pt.key==="/"?J(Ct=>!Ct):pt.key.toLowerCase()==="e"&&De()};return window.addEventListener("keydown",tt),()=>window.removeEventListener("keydown",tt)},[Ie,De,K]);const ue=Ut.useCallback(()=>{const tt=Pt.trim().slice(0,40);if(!tt){Xt("先写一句祝福再发送吧");return}const pt=["#ffe8b6","#c9e7ff","#ffd3e0","#d6ffe8"],Ct=++Lt.current,jt=7+Math.random()*4;bt(ie=>[...ie.slice(-7),{id:Ct,text:tt,top:16+Math.random()*62,dur:jt,color:pt[Ct%pt.length]}]),oe(""),ca.chime(),window.setTimeout(()=>{bt(ie=>ie.filter(on=>on.id!==Ct))},jt*1e3+400)},[Pt,Xt]),Dt=Ut.useRef(0);Ut.useEffect(()=>{const tt=ie=>{ie.dataTransfer?.types.includes("Files")&&(ie.preventDefault(),Dt.current+=1,O(!0))},pt=ie=>{ie.dataTransfer?.types.includes("Files")&&(ie.preventDefault(),ie.dataTransfer.dropEffect="copy")},Ct=ie=>{ie.dataTransfer?.types.includes("Files")&&(ie.preventDefault(),Dt.current=Math.max(0,Dt.current-1),Dt.current===0&&O(!1))},jt=ie=>{if(!ie.dataTransfer)return;ie.preventDefault(),Dt.current=0,O(!1);const on=Array.from(ie.dataTransfer.files);on.length&&Qe(on)};return window.addEventListener("dragenter",tt),window.addEventListener("dragover",pt),window.addEventListener("dragleave",Ct),window.addEventListener("drop",jt),()=>{window.removeEventListener("dragenter",tt),window.removeEventListener("dragover",pt),window.removeEventListener("dragleave",Ct),window.removeEventListener("drop",jt)}},[Qe]);const Kt=h.length>0;return it.jsxs(it.Fragment,{children:[it.jsx("canvas",{id:"scene",ref:r}),it.jsx("div",{className:"vignette"}),it.jsx("div",{className:"grain"}),it.jsxs("div",{className:"shooting-stars","aria-hidden":"true",children:[it.jsx("i",{}),it.jsx("i",{}),it.jsx("i",{}),it.jsx("i",{})]}),V&&it.jsx("div",{className:"rising-wishes","aria-hidden":"true",children:iC.map((tt,pt)=>{const Ct=["shoot-l","shoot-r","swirl"][pt%3],jt=Ct==="shoot-l"?58+pt*13%26:Ct==="shoot-r"?8+pt*11%22:26+pt*17%44;return it.jsx("span",{className:`wish ${Ct}`,style:{left:`${jt}%`,animationDelay:`${7.2+pt*.55}s`},children:tt},pt)})}),it.jsx("div",{className:"danmaku-layer","aria-hidden":"true",children:Jt.map(tt=>it.jsxs("span",{className:"danmaku",style:{top:`${tt.top}vh`,color:tt.color,animationDuration:`${tt.dur}s`},onAnimationEnd:()=>bt(pt=>pt.filter(Ct=>Ct.id!==tt.id)),children:["✨ ",tt.text]},tt.id))}),it.jsxs("header",{className:"brand",children:[it.jsx("div",{className:"kicker",children:"Christmas"}),it.jsxs("h1",{children:["PARTICLE ",it.jsx("em",{children:"WORLD"})]}),it.jsx("div",{className:"sub",children:"圣诞粒子奇境 · V0.1"}),it.jsxs("div",{className:"greeting",children:[it.jsx("span",{className:"to",children:"朋友，圣诞快乐！"}),it.jsx("span",{className:"now",children:v})]})]}),it.jsxs("div",{id:"hud",children:[it.jsxs("div",{className:"pill",children:[it.jsx("span",{className:`dot${_&&_<32?" warn":""}`}),it.jsxs("span",{children:[_," FPS"]})]}),it.jsx("div",{className:"pill",children:it.jsxs("span",{children:[E.toLocaleString("en-US")," 装饰粒子"]})}),it.jsx("button",{className:"pill help-open","aria-label":"使用说明",onClick:()=>J(!0),children:"?"})]}),K&&it.jsx("div",{className:"help",onClick:()=>J(!1),children:it.jsxs("div",{className:"help-card",onClick:tt=>tt.stopPropagation(),children:[it.jsx("h2",{children:"怎么玩"}),it.jsxs("div",{className:"help-grid",children:[it.jsxs("div",{children:[it.jsx("h3",{children:"鼠标 / 触屏"}),it.jsxs("ul",{children:[it.jsx("li",{children:"点照片 → 聚焦；再点一次退出"}),it.jsx("li",{children:"点树周围漂浮的「?」礼物盒 → 拆开一句圣诞祝福"}),it.jsx("li",{children:"拖拽旋转、滚轮或双指缩放"}),it.jsx("li",{children:"空格 散开 / 归位，R 复位，Esc 退出聚焦"}),it.jsx("li",{children:"底部输入框发一条弹幕祝福，缩略图可单张删除"})]})]}),it.jsxs("div",{children:[it.jsx("h3",{children:"摄像头手势"}),it.jsxs("ul",{children:[it.jsxs("li",{children:["右手左右拨动 → 整个画面左右转动，光标对准照片；",it.jsx("b",{children:"右手握拳"})," → 选取 / 放大照片（再握拳退出）"]}),it.jsxs("li",{children:["左手",it.jsx("b",{children:"张开 / 并拢"})," → 整体画面放大 / 缩小"]}),it.jsx("li",{children:"快速下挥 → 散开，上挥 → 归位（慢慢移动不会误触发）"})]})]})]}),it.jsx("p",{className:"help-note",children:"照片只在浏览器里处理：采样在内存里完成，原图存在 IndexedDB，摄像头画面只供本页识别，不会上传到公网。"}),it.jsx("button",{className:"primary",onClick:()=>J(!1),children:"开始玩"})]})}),!X&&it.jsx("div",{className:"enter-cover",role:"dialog","aria-label":"进入圣诞夜",children:it.jsxs("div",{className:"enter-card",children:[it.jsx("div",{className:"enter-kicker",children:"✦ AURORA NOEL ✦"}),it.jsxs("h1",{children:["Merry ",it.jsx("em",{children:"Christmas"})]}),it.jsx("p",{children:"今夜，星光落满枝头"}),it.jsx("button",{className:"enter-btn",onClick:Ke,children:"点击进入圣诞夜"})]})}),!Kt&&L&&it.jsxs("div",{className:"empty-hint",children:[it.jsx("h2",{children:"把你的照片挂进这个星夜"}),it.jsx("p",{children:"拖入照片 · 或点下面的「上传照片」/「示例照片」"})]}),p&&it.jsxs("button",{className:"focus-exit",onClick:()=>Ie(),children:[it.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:it.jsx("path",{d:"M14 6l-6 6 6 6"})}),"退出聚焦"]}),X&&!V&&it.jsx("div",{className:"merry-script","aria-hidden":"true",children:"Merry Christmas"}),it.jsxs("div",{id:"hint",children:[it.jsxs("div",{className:"hint-desktop",children:[it.jsx("b",{children:"拖拽"})," 旋转 · ",it.jsx("b",{children:"滚轮"})," 缩放 · ",it.jsx("b",{children:"空格"})," 散开 / 归位 · ",it.jsx("b",{children:"R"})," 复位"]}),it.jsxs("div",{className:"hint-desktop",children:[it.jsx("b",{children:"点击缩略图"})," 聚焦 · ",it.jsx("b",{children:"Esc"})," 退出聚焦"]}),it.jsxs("div",{className:"hint-touch",children:[it.jsx("b",{children:"单指"})," 旋转 · ",it.jsx("b",{children:"双指"})," 缩放 · ",it.jsx("b",{children:"轻点照片"})," 聚焦"]})]}),it.jsxs("div",{className:"dock",children:[it.jsxs("form",{className:"danmaku-bar",onSubmit:tt=>{tt.preventDefault(),ue()},children:[it.jsx("input",{value:Pt,onChange:tt=>oe(tt.target.value),placeholder:"写一句圣诞祝福，发送成弹幕…","aria-label":"输入弹幕祝福",maxLength:40,autoComplete:"off"}),it.jsx("button",{type:"submit",children:"发送"})]}),it.jsxs("div",{className:"tray",children:[h.length===0&&it.jsx("span",{className:"tray-empty",children:"还没有照片"}),h.map(tt=>it.jsxs("div",{className:"thumb-wrap",children:[it.jsx("button",{className:`thumb${p===tt.stored.id?" active":""}`,title:`${tt.stored.name}（点击聚焦）`,onClick:()=>j(tt.stored.id),children:it.jsx("img",{src:tt.url,alt:tt.stored.name})}),it.jsx("button",{className:"x","aria-label":"移除照片",onClick:()=>{ee(tt.stored.id)},children:"✕"})]},tt.stored.id))]}),it.jsxs("div",{className:"controls",children:[it.jsxs("button",{className:"primary",disabled:y,onClick:()=>s.current?.click(),children:[it.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[it.jsx("path",{d:"M12 16V4m0 0L7 9m5-5 5 5"}),it.jsx("path",{d:"M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"})]}),"上传照片"]}),it.jsxs("button",{disabled:y,onClick:()=>{gn()},children:[it.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:it.jsx("path",{d:"m12 3 2.4 5.2 5.6.7-4.2 3.9 1.1 5.6L12 15.8 7.1 18.4l1.1-5.6L4 8.9l5.6-.7Z"})}),"示例照片"]}),it.jsxs("button",{disabled:!Kt,onClick:()=>{t.current?.gatherAll(),ca.whoosh(!1)},children:[it.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[it.jsx("path",{d:"M12 3v6m0 6v6M3 12h6m6 0h6"}),it.jsx("circle",{cx:"12",cy:"12",r:"2.2"})]}),"归位"]}),it.jsxs("button",{disabled:!Kt,onClick:()=>{t.current?.scatterAll(),ca.whoosh(!0)},children:[it.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:it.jsx("path",{d:"M6 6l4 4m8-4-4 4M6 18l4-4m8 4-4-4"})}),"散开"]}),it.jsxs("button",{disabled:!Kt,onClick:()=>{t.current?.reformAll(),ca.whoosh(!0,.8)},children:[it.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[it.jsx("path",{d:"M20 12a8 8 0 1 1-3.2-6.4"}),it.jsx("path",{d:"M20 4v5h-5"})]}),"重组"]}),it.jsxs("button",{onClick:()=>t.current?.resetView(),children:[it.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[it.jsx("circle",{cx:"12",cy:"12",r:"7"}),it.jsx("path",{d:"M12 5V2m0 20v-3M5 12H2m20 0h-3"})]}),"重置视角"]}),it.jsxs("label",{className:"embed",title:"照片是贴在形状表面，还是沉进形状内部",children:[it.jsx("span",{children:"融合"}),it.jsx("input",{type:"range",min:0,max:1,step:.05,value:et,onChange:tt=>k(Number(tt.target.value))})]}),it.jsxs("button",{title:"把当前画面存成 PNG",onClick:()=>{De()},children:[it.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[it.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),it.jsx("circle",{cx:"12",cy:"12",r:"3.2"})]}),"导出画面"]}),it.jsxs("button",{className:wt.status==="running"?"on":"",onClick:()=>{wt.status==="running"||wt.status==="loading"?wt.stop():wt.start()},children:[it.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:it.jsx("path",{d:"M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v5.5a5.5 5.5 0 0 1-5.5 5.5h-1A4.5 4.5 0 0 1 7 16.5V14"})}),wt.status==="running"?"关闭手势":wt.status==="loading"?"加载中…":"手势识别"]}),!It&&it.jsxs("button",{title:"手机访问时选「电脑」：由电脑上的摄像头采集并推流到本页",className:I==="remote"?"on":"",onClick:()=>{(wt.status==="running"||wt.status==="loading")&&wt.stop(),A(tt=>tt==="local"?"remote":"local"),Xt(I==="local"?"已切换到电脑摄像头，点「手势识别」开始":"已切换到本机摄像头，点「手势识别」开始")},children:["摄像头：",I==="remote"?"电脑":"本机"]}),it.jsxs("button",{className:G?"on":"",title:"程序化合成的风声、铃声与气流声",onClick:()=>{G?(ca.stop(),st(!1)):ca.start().then(()=>st(!0))},children:[it.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[it.jsx("path",{d:"M4 9v6h3l5 4V5L7 9H4Z"}),G?it.jsx("path",{d:"M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"}):it.jsx("path",{d:"m16 9 5 6m0-6-5 6"})]}),G?"关闭声景":"声景"]})]})]}),re&&it.jsxs("div",{className:"gesture-debug slots",children:[it.jsxs("div",{className:"row",children:[it.jsx("span",{children:"照片槽位"}),it.jsx("b",{children:t.current?.slotCount??0})]}),(t.current?.slotDebug??[]).map(tt=>it.jsxs("div",{className:"row",children:[it.jsx("span",{children:tt.id}),it.jsxs("b",{children:[tt.x," / ",tt.y," / ",tt.z]}),it.jsxs("i",{children:[tt.scale," · ",tt.op," · ",tt.sx,",",tt.sy]})]},tt.id))]}),re&&wt.debugInfo&&it.jsxs("div",{className:"gesture-debug",children:[it.jsxs("div",{className:"row",children:[it.jsx("span",{children:"手"}),it.jsx("b",{children:wt.debugInfo.handCount})]}),it.jsxs("div",{className:"row",children:[it.jsx("span",{children:"识别"}),it.jsxs("b",{children:[wt.debugInfo.detectFps,"fps"]}),it.jsxs("i",{children:[wt.debugInfo.detectMs,"ms/帧"]})]}),it.jsxs("div",{className:"row",children:[it.jsx("span",{children:"捏合比"}),it.jsx("b",{children:wt.debugInfo.pinchRatio.toFixed(2)}),it.jsx("i",{className:wt.debugInfo.pinched?"on":"",children:wt.debugInfo.pinched?"捏住":"松开"})]}),it.jsxs("div",{className:"row",children:[it.jsx("span",{children:"指针手张开"}),it.jsx("b",{children:wt.debugInfo.pointerOpenness.toFixed(2)})]}),it.jsxs("div",{className:"row",children:[it.jsx("span",{children:"法术手张开"}),it.jsx("b",{children:wt.debugInfo.spellPresent?wt.debugInfo.openness.toFixed(2):"—"}),it.jsx("i",{children:wt.debugInfo.spellMode})]}),it.jsxs("div",{className:"bar",children:[it.jsx("div",{style:{width:`${Math.min(100,wt.debugInfo.pinchRatio*100)}%`}}),it.jsx("s",{style:{left:`${ot.pinchOn*100}%`}}),it.jsx("s",{style:{left:`${ot.pinchOff*100}%`}})]}),it.jsxs("div",{className:"range",children:["捏合区间 ",Bt(_t.pMin,_t.pMax)," · 张开区间 ",Bt(_t.oMin,_t.oMax)]}),it.jsxs("div",{className:"actions",children:[it.jsx("button",{onClick:H,disabled:!Et,children:"应用校准"}),it.jsx("button",{onClick:yt,children:"恢复默认"})]})]}),(wt.status==="running"||wt.status==="loading")&&it.jsxs("div",{className:`hand-panel${wt.status==="running"?" live":""}`,children:[I==="remote"&&!It?it.jsx("canvas",{ref:wt.previewRef,className:"hand-preview",width:150,height:112}):it.jsx("video",{ref:wt.videoRef,muted:!0,playsInline:!0}),it.jsx("canvas",{ref:St,width:150,height:112}),it.jsx("div",{className:"hand-tip",children:wt.message})]}),wt.status!=="running"&&wt.status!=="loading"&&wt.status!=="off"&&it.jsx("div",{className:"hand-note",children:wt.message}),it.jsx("div",{id:"hand-cursor",ref:rt}),R&&it.jsx("div",{className:"dropzone",children:it.jsxs("div",{className:"box",children:[it.jsx("h2",{children:"松手即可加入"}),it.jsx("p",{children:"照片会在本地载入 · 数据只留在这台电脑"})]})}),fe&&it.jsx("div",{className:"blessing-backdrop",onClick:()=>xe(null),children:it.jsxs("div",{className:"blessing-card",onClick:tt=>tt.stopPropagation(),children:[it.jsx("div",{className:"blessing-kicker",children:"🎁 圣诞盲盒 · 已拆开"}),it.jsx("h2",{children:fe.title}),it.jsx("p",{children:fe.text}),it.jsx("button",{onClick:()=>xe(null),children:"收下这份祝福"})]})}),it.jsx("div",{id:"toast",className:D?"on":"",children:D}),it.jsx("input",{ref:s,type:"file",accept:"image/*",multiple:!0,hidden:!0,onChange:tt=>{const pt=Array.from(tt.target.files??[]);tt.target.value="",pt.length&&Qe(pt)}})]})}const gM=document.getElementById("root");if(!gM)throw new Error("找不到 #root 容器");aE.createRoot(gM).render(it.jsx(Ut.StrictMode,{children:it.jsx(aC,{})}));export{eC as H};
