(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var sp={exports:{}},zl={};var fx;function h1(){if(fx)return zl;fx=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:r,type:s,key:h,ref:l!==void 0?l:null,props:c}}return zl.Fragment=t,zl.jsx=i,zl.jsxs=i,zl}var hx;function d1(){return hx||(hx=1,sp.exports=h1()),sp.exports}var Q=d1(),rp={exports:{}},be={};var dx;function p1(){if(dx)return be;dx=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),x=Symbol.iterator;function E(N){return N===null||typeof N!="object"?null:(N=x&&N[x]||N["@@iterator"],typeof N=="function"?N:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,M={};function w(N,j,W){this.props=N,this.context=j,this.refs=M,this.updater=W||T}w.prototype.isReactComponent={},w.prototype.setState=function(N,j){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,j,"setState")},w.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function L(){}L.prototype=w.prototype;function D(N,j,W){this.props=N,this.context=j,this.refs=M,this.updater=W||T}var I=D.prototype=new L;I.constructor=D,y(I,w.prototype),I.isPureReactComponent=!0;var O=Array.isArray;function b(){}var U={H:null,A:null,T:null,S:null},X=Object.prototype.hasOwnProperty;function B(N,j,W){var _t=W.ref;return{$$typeof:r,type:N,key:j,ref:_t!==void 0?_t:null,props:W}}function k(N,j){return B(N.type,j,N.props)}function K(N){return typeof N=="object"&&N!==null&&N.$$typeof===r}function ct(N){var j={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(W){return j[W]})}var F=/\/+/g;function st(N,j){return typeof N=="object"&&N!==null&&N.key!=null?ct(""+N.key):j.toString(36)}function Z(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(b,b):(N.status="pending",N.then(function(j){N.status==="pending"&&(N.status="fulfilled",N.value=j)},function(j){N.status==="pending"&&(N.status="rejected",N.reason=j)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function V(N,j,W,_t,vt){var wt=typeof N;(wt==="undefined"||wt==="boolean")&&(N=null);var jt=!1;if(N===null)jt=!0;else switch(wt){case"bigint":case"string":case"number":jt=!0;break;case"object":switch(N.$$typeof){case r:case t:jt=!0;break;case v:return jt=N._init,V(jt(N._payload),j,W,_t,vt)}}if(jt)return vt=vt(N),jt=_t===""?"."+st(N,0):_t,O(vt)?(W="",jt!=null&&(W=jt.replace(F,"$&/")+"/"),V(vt,j,W,"",function(ie){return ie})):vt!=null&&(K(vt)&&(vt=k(vt,W+(vt.key==null||N&&N.key===vt.key?"":(""+vt.key).replace(F,"$&/")+"/")+jt)),j.push(vt)),1;jt=0;var St=_t===""?".":_t+":";if(O(N))for(var Nt=0;Nt<N.length;Nt++)_t=N[Nt],wt=St+st(_t,Nt),jt+=V(_t,j,W,wt,vt);else if(Nt=E(N),typeof Nt=="function")for(N=Nt.call(N),Nt=0;!(_t=N.next()).done;)_t=_t.value,wt=St+st(_t,Nt++),jt+=V(_t,j,W,wt,vt);else if(wt==="object"){if(typeof N.then=="function")return V(Z(N),j,W,_t,vt);throw j=String(N),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return jt}function at(N,j,W){if(N==null)return N;var _t=[],vt=0;return V(N,_t,"","",function(wt){return j.call(W,wt,vt++)}),_t}function $(N){if(N._status===-1){var j=N._result,W=j();W.then(function(_t){(N._status===0||N._status===-1)&&(N._status=1,N._result=_t,W.status===void 0&&(W.status="fulfilled",W.value=_t))},function(_t){(N._status===0||N._status===-1)&&(N._status=2,N._result=_t,W.status===void 0&&(W.status="rejected",W.reason=_t))}),N._status===-1&&(N._status=0,N._result=W)}if(N._status===1)return N._result.default;throw N._result}var et=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)};function Mt(N){var j=U.T,W={};W.types=j!==null?j.types:null,U.T=W;try{var _t=N(),vt=U.S;vt!==null&&vt(W,_t),typeof _t=="object"&&_t!==null&&typeof _t.then=="function"&&_t.then(b,et)}catch(wt){et(wt)}finally{j!==null&&W.types!==null&&(j.types=W.types),U.T=j}}function bt(N){var j=U.T;if(j!==null){var W=j.types;W===null?j.types=[N]:W.indexOf(N)===-1&&W.push(N)}else Mt(bt.bind(null,N))}var Vt={map:at,forEach:function(N,j,W){at(N,function(){j.apply(this,arguments)},W)},count:function(N){var j=0;return at(N,function(){j++}),j},toArray:function(N){return at(N,function(j){return j})||[]},only:function(N){if(!K(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return be.Activity=g,be.Children=Vt,be.Component=w,be.Fragment=i,be.Profiler=l,be.PureComponent=D,be.StrictMode=s,be.Suspense=p,be.ViewTransition=_,be.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=U,be.__COMPILER_RUNTIME={__proto__:null,c:function(N){return U.H.useMemoCache(N)}},be.addTransitionType=bt,be.cache=function(N){return function(){return N.apply(null,arguments)}},be.cacheSignal=function(){return null},be.cloneElement=function(N,j,W){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var _t=y({},N.props),vt=N.key;if(j!=null)for(wt in j.key!==void 0&&(vt=""+j.key),j)!X.call(j,wt)||wt==="key"||wt==="__self"||wt==="__source"||wt==="ref"&&j.ref===void 0||(_t[wt]=j[wt]);var wt=arguments.length-2;if(wt===1)_t.children=W;else if(1<wt){for(var jt=Array(wt),St=0;St<wt;St++)jt[St]=arguments[St+2];_t.children=jt}return B(N.type,vt,_t)},be.createContext=function(N){return N={$$typeof:h,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:c,_context:N},N},be.createElement=function(N,j,W){var _t,vt={},wt=null;if(j!=null)for(_t in j.key!==void 0&&(wt=""+j.key),j)X.call(j,_t)&&_t!=="key"&&_t!=="__self"&&_t!=="__source"&&(vt[_t]=j[_t]);var jt=arguments.length-2;if(jt===1)vt.children=W;else if(1<jt){for(var St=Array(jt),Nt=0;Nt<jt;Nt++)St[Nt]=arguments[Nt+2];vt.children=St}if(N&&N.defaultProps)for(_t in jt=N.defaultProps,jt)vt[_t]===void 0&&(vt[_t]=jt[_t]);return B(N,wt,vt)},be.createRef=function(){return{current:null}},be.forwardRef=function(N){return{$$typeof:d,render:N}},be.isValidElement=K,be.lazy=function(N){return{$$typeof:v,_payload:{_status:-1,_result:N},_init:$}},be.memo=function(N,j){return{$$typeof:m,type:N,compare:j===void 0?null:j}},be.startTransition=Mt,be.unstable_useCacheRefresh=function(){return U.H.useCacheRefresh()},be.use=function(N){return U.H.use(N)},be.useActionState=function(N,j,W){return U.H.useActionState(N,j,W)},be.useCallback=function(N,j){return U.H.useCallback(N,j)},be.useContext=function(N){return U.H.useContext(N)},be.useDebugValue=function(){},be.useDeferredValue=function(N,j){return U.H.useDeferredValue(N,j)},be.useEffect=function(N,j){return U.H.useEffect(N,j)},be.useEffectEvent=function(N){return U.H.useEffectEvent(N)},be.useId=function(){return U.H.useId()},be.useImperativeHandle=function(N,j,W){return U.H.useImperativeHandle(N,j,W)},be.useInsertionEffect=function(N,j){return U.H.useInsertionEffect(N,j)},be.useLayoutEffect=function(N,j){return U.H.useLayoutEffect(N,j)},be.useMemo=function(N,j){return U.H.useMemo(N,j)},be.useOptimistic=function(N,j){return U.H.useOptimistic(N,j)},be.useReducer=function(N,j,W){return U.H.useReducer(N,j,W)},be.useRef=function(N){return U.H.useRef(N)},be.useState=function(N){return U.H.useState(N)},be.useSyncExternalStore=function(N,j,W){return U.H.useSyncExternalStore(N,j,W)},be.useTransition=function(){return U.H.useTransition()},be.version="19.3.1",be}var px;function Um(){return px||(px=1,rp.exports=p1()),rp.exports}var Ct=Um(),op={exports:{}},Fl={},lp={exports:{}},cp={};var mx;function m1(){return mx||(mx=1,(function(r){function t(Z,V){var at=Z.length;Z.push(V);t:for(;0<at;){var $=at-1>>>1,et=Z[$];if(0<l(et,V))Z[$]=V,Z[at]=et,at=$;else break t}}function i(Z){return Z.length===0?null:Z[0]}function s(Z){if(Z.length===0)return null;var V=Z[0],at=Z.pop();if(at!==V){Z[0]=at;t:for(var $=0,et=Z.length,Mt=et>>>1;$<Mt;){var bt=2*($+1)-1,Vt=Z[bt],N=bt+1,j=Z[N];if(0>l(Vt,at))N<et&&0>l(j,Vt)?(Z[$]=j,Z[N]=at,$=N):(Z[$]=Vt,Z[bt]=at,$=bt);else if(N<et&&0>l(j,at))Z[$]=j,Z[N]=at,$=N;else break t}}return V}function l(Z,V){var at=Z.sortIndex-V.sortIndex;return at!==0?at:Z.id-V.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();r.unstable_now=function(){return h.now()-d}}var p=[],m=[],v=1,g=null,_=3,x=!1,E=!1,T=!1,y=!1,M=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function D(Z){for(var V=i(m);V!==null;){if(V.callback===null)s(m);else if(V.startTime<=Z)s(m),V.sortIndex=V.expirationTime,t(p,V);else break;V=i(m)}}function I(Z){if(T=!1,D(Z),!E)if(i(p)!==null)E=!0,O||(O=!0,K());else{var V=i(m);V!==null&&st(I,V.startTime-Z)}}var O=!1,b=-1,U=5,X=-1;function B(){return y?!0:!(r.unstable_now()-X<U)}function k(){if(y=!1,O){var Z=r.unstable_now();X=Z;var V=!0;try{t:{E=!1,T&&(T=!1,w(b),b=-1),x=!0;var at=_;try{e:{for(D(Z),g=i(p);g!==null&&!(g.expirationTime>Z&&B());){var $=g.callback;if(typeof $=="function"){g.callback=null,_=g.priorityLevel;var et=$(g.expirationTime<=Z);if(Z=r.unstable_now(),typeof et=="function"){g.callback=et,D(Z),V=!0;break e}g===i(p)&&s(p),D(Z)}else s(p);g=i(p)}if(g!==null)V=!0;else{var Mt=i(m);Mt!==null&&st(I,Mt.startTime-Z),V=!1}}break t}finally{g=null,_=at,x=!1}V=void 0}}finally{V?K():O=!1}}}var K;if(typeof L=="function")K=function(){L(k)};else if(typeof MessageChannel<"u"){var ct=new MessageChannel,F=ct.port2;ct.port1.onmessage=k,K=function(){F.postMessage(null)}}else K=function(){M(k,0)};function st(Z,V){b=M(function(){Z(r.unstable_now())},V)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(Z){Z.callback=null},r.unstable_forceFrameRate=function(Z){0>Z||125<Z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<Z?Math.floor(1e3/Z):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_next=function(Z){switch(_){case 1:case 2:case 3:var V=3;break;default:V=_}var at=_;_=V;try{return Z()}finally{_=at}},r.unstable_requestPaint=function(){y=!0},r.unstable_runWithPriority=function(Z,V){switch(Z){case 1:case 2:case 3:case 4:case 5:break;default:Z=3}var at=_;_=Z;try{return V()}finally{_=at}},r.unstable_scheduleCallback=function(Z,V,at){var $=r.unstable_now();switch(typeof at=="object"&&at!==null?(at=at.delay,at=typeof at=="number"&&0<at?$+at:$):at=$,Z){case 1:var et=-1;break;case 2:et=250;break;case 5:et=1073741823;break;case 4:et=1e4;break;default:et=5e3}return et=at+et,Z={id:v++,callback:V,priorityLevel:Z,startTime:at,expirationTime:et,sortIndex:-1},at>$?(Z.sortIndex=at,t(m,Z),i(p)===null&&Z===i(m)&&(T?(w(b),b=-1):T=!0,st(I,at-$))):(Z.sortIndex=et,t(p,Z),E||x||(E=!0,O||(O=!0,K()))),Z},r.unstable_shouldYield=B,r.unstable_wrapCallback=function(Z){var V=_;return function(){var at=_;_=V;try{return Z.apply(this,arguments)}finally{_=at}}}})(cp)),cp}var gx;function g1(){return gx||(gx=1,lp.exports=m1()),lp.exports}var up={exports:{}},si={};var vx;function v1(){if(vx)return si;vx=1;var r=Um();function t(v){var g="https://react.dev/errors/"+v;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)g+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,g,_){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:x==null?null:x===h?h:""+x,children:v,containerInfo:g,implementation:_}}var p=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,g){if(v==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return si.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,si.browser=function(v){return{$$typeof:c,_reason:v}},si.createPortal=function(v,g){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return d(v,g,null,_)},si.flushSync=function(v){var g=p.T,_=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=g,s.p=_,s.d.f()}},si.preconnect=function(v,g){typeof v=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(v,g))},si.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},si.preinit=function(v,g){if(typeof v=="string"&&g&&typeof g.as=="string"){var _=g.as,x=m(_,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,T=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;_==="style"?s.d.S(v,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:x,integrity:E,fetchPriority:T}):_==="script"&&s.d.X(v,{crossOrigin:x,integrity:E,fetchPriority:T,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},si.preinitModule=function(v,g){if(typeof v=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var _=m(g.as,g.crossOrigin);s.d.M(v,{crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(v)},si.preload=function(v,g){if(typeof v=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var _=g.as,x=m(_,g.crossOrigin);s.d.L(v,_,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},si.preloadModule=function(v,g){if(typeof v=="string")if(g){var _=m(g.as,g.crossOrigin);s.d.m(v,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(v)},si.requestFormReset=function(v){s.d.r(v)},si.unstable_batchedUpdates=function(v,g){return v(g)},si.useFormState=function(v,g,_){return p.H.useFormState(v,g,_)},si.useFormStatus=function(){return p.H.useHostTransitionStatus()},si.version="19.3.1",si}var _x;function _1(){if(_x)return up.exports;_x=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),up.exports=v1(),up.exports}var xx;function x1(){if(xx)return Fl;xx=1;var r=g1(),t=Um(),i=_1();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,o=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),e;if(f===o)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==o.return)a=u,o=f;else{for(var S=!1,R=u.child;R;){if(R===a){S=!0,a=u,o=f;break}if(R===o){S=!0,o=u,a=f;break}R=R.sibling}if(!S){for(R=f.child;R;){if(R===a){S=!0,a=f,o=u;break}if(R===o){S=!0,o=f,a=u;break}R=R.sibling}if(!S)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function v(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=v(e),n!==null)return n;e=e.sibling}return null}function g(e,n,a,o,u,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,o,u,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,a,o,u,f))return!0;e=e.sibling}return!1}function _(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function x(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function E(e){var n=[null,null],a=_(e);return a===null||T(n,e,a.child,{foundSelf:!1}),n}function T(e,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(e,n,a.child,o))return!0;a=a.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var M=null,w=null;function L(e,n,a){return e===a?!0:e===n?(M=e,!0):!1}function D(e,n,a){return e===a?(w=e,!1):e===n?(w!==null&&(M=e),!0):!1}function I(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function O(e,n,a){for(var o=0,u=e;u;u=a(u))o++;u=0;for(var f=n;f;f=a(f))u++;for(;0<o-u;)e=a(e),o--;for(;0<u-o;)n=a(n),u--;for(;o--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var b=Object.assign,U=Symbol.for("react.element"),X=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),K=Symbol.for("react.strict_mode"),ct=Symbol.for("react.profiler"),F=Symbol.for("react.consumer"),st=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),at=Symbol.for("react.suspense_list"),$=Symbol.for("react.memo"),et=Symbol.for("react.lazy"),Mt=Symbol.for("react.activity"),bt=Symbol.for("react.legacy_hidden"),Vt=Symbol.for("react.memo_cache_sentinel"),N=Symbol.for("react.view_transition"),j=Symbol.for("react.recoverable"),W=Symbol.iterator;function _t(e){return e===null||typeof e!="object"?null:(e=W&&e[W]||e["@@iterator"],typeof e=="function"?e:null)}var vt=Symbol.for("react.client.reference");function wt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===vt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case k:return"Fragment";case ct:return"Profiler";case K:return"StrictMode";case V:return"Suspense";case at:return"SuspenseList";case Mt:return"Activity";case N:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case B:return"Portal";case st:return e.displayName||"Context";case F:return(e._context.displayName||"Context")+".Consumer";case Z:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case $:return n=e.displayName||null,n!==null?n:wt(e.type)||"Memo";case et:n=e._payload,e=e._init;try{return wt(e(n))}catch{}}return null}var jt=Array.isArray,St=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Nt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ie={pending:!1,data:null,method:null,action:null},Ut=[],pe=-1;function ce(e){return{current:e}}function Me(e){0>pe||(e.current=Ut[pe],Ut[pe]=null,pe--)}function $t(e,n){pe++,Ut[pe]=e.current,e.current=n}var ge=ce(null),Be=ce(null),qe=ce(null),ln=ce(null);function Sn(e,n){switch($t(qe,n),$t(Be,e),$t(ge,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?S_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=S_(n),e=M_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Me(ge),$t(ge,e)}function G(){Me(ge),Me(Be),Me(qe)}function Tn(e){var n=e.memoizedState;n!==null&&(ho._currentValue=n.memoizedState,$t(ln,e)),n=ge.current;var a=M_(n,e.type);n!==a&&($t(Be,e),$t(ge,a))}function Ue(e){Be.current===e&&(Me(ge),Me(Be)),ln.current===e&&(Me(ln),ho._currentValue=ie)}var Pe,kt;function He(e){if(Pe===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Pe=n&&n[1]||"",kt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Pe+e+kt}var ue=!1;function me(e,n){if(!e||ue)return"";ue=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var At=function(){throw Error()};if(Object.defineProperty(At.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(At,[])}catch(qt){var tt=qt}Reflect.construct(e,[],At)}else{try{At.call()}catch(qt){tt=qt}At=!1;try{var ht=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),At=!0,new e}finally{At&&(ht!==void 0?Object.defineProperty(e.prototype,"props",ht):delete e.prototype.props)}}}else{try{throw Error()}catch(qt){tt=qt}(At=e())&&typeof At.catch=="function"&&At.catch(function(){})}}catch(qt){if(qt&&tt&&typeof qt.stack=="string")return[qt.stack,tt.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),S=f[0],R=f[1];if(S&&R){var z=S.split(`
`),it=R.split(`
`);for(u=o=0;o<z.length&&!z[o].includes("DetermineComponentFrameRoot");)o++;for(;u<it.length&&!it[u].includes("DetermineComponentFrameRoot");)u++;if(o===z.length||u===it.length)for(o=z.length-1,u=it.length-1;1<=o&&0<=u&&z[o]!==it[u];)u--;for(;1<=o&&0<=u;o--,u--)if(z[o]!==it[u]){if(o!==1||u!==1)do if(o--,u--,0>u||z[o]!==it[u]){var dt=`
`+z[o].replace(" at new "," at ");return e.displayName&&dt.includes("<anonymous>")&&(dt=dt.replace("<anonymous>",e.displayName)),dt}while(1<=o&&0<=u);break}}}finally{ue=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?He(a):""}function P(e,n){switch(e.tag){case 26:case 27:case 5:return He(e.type);case 16:return He("Lazy");case 13:return e.child!==n&&n!==null?He("Suspense Fallback"):He("Suspense");case 19:return He("SuspenseList");case 0:case 15:return me(e.type,!1);case 11:return me(e.type.render,!1);case 1:return me(e.type,!0);case 31:return He("Activity");case 30:return He("ViewTransition");default:return""}}function A(e){try{var n="",a=null;do n+=P(e,a),a=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var rt=Object.prototype.hasOwnProperty,Rt=r.unstable_scheduleCallback,Tt=r.unstable_cancelCallback,Pt=r.unstable_shouldYield,Xt=r.unstable_requestPaint,pt=r.unstable_now,yt=r.unstable_getCurrentPriorityLevel,zt=r.unstable_ImmediatePriority,H=r.unstable_UserBlockingPriority,mt=r.unstable_NormalPriority,xt=r.unstable_LowPriority,It=r.unstable_IdlePriority,Lt=r.log,Ft=r.unstable_setDisableYieldValue,ae=null,he=null;function Dt(e){if(typeof Lt=="function"&&Ft(e),he&&typeof he.setStrictMode=="function")try{he.setStrictMode(ae,e)}catch{}}var Qt=Math.clz32?Math.clz32:ee,Ee=Math.log,Zt=Math.LN2;function ee(e){return e>>>=0,e===0?32:31-(Ee(e)/Zt|0)|0}var mn=256,mi=262144,Oi=4194304;function li(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Pi(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var u=0,f=e.suspendedLanes,S=e.pingedLanes;e=e.warmLanes;var R=o&134217727;return R!==0?(o=R&~f,o!==0?u=li(o):(S&=R,S!==0?u=li(S):a||(a=R&~e,a!==0&&(u=li(a))))):(R=o&~f,R!==0?u=li(R):S!==0?u=li(S):a||(a=o&~e,a!==0&&(u=li(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function ot(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Bt(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var o=31-Qt(a),u=1<<o;n|=e[o],a&=~u}return n}function Ot(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function le(){var e=Oi;return Oi<<=1,(Oi&62914560)===0&&(Oi=4194304),e}function de(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function cn(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function An(e,n,a,o,u,f){var S=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var R=e.entanglements,z=e.expirationTimes,it=e.hiddenUpdates;for(a=S&~a;0<a;){var dt=31-Qt(a),At=1<<dt;R[dt]=0,z[dt]=-1;var tt=it[dt];if(tt!==null)for(it[dt]=null,dt=0;dt<tt.length;dt++){var ht=tt[dt];ht!==null&&(ht.lane&=-536870913)}a&=~At}o!==0&&en(e,o,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(S&~n))}function en(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-Qt(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function Ln(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-Qt(a),u=1<<o;u&n|e[o]&n&&(e[o]|=n),a&=~u}}function Je(e,n){var a=n&-n;return a=(a&42)!==0?1:gn(a),(a&(e.suspendedLanes|n))!==0?0:a}function gn(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function yi(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function la(){var e=Nt.p;return e!==0?e:(e=window.event,e===void 0?32:ax(e.type))}function Ks(e,n){var a=Nt.p;try{return Nt.p=e,n()}finally{Nt.p=a}}var bi=Math.random().toString(36).slice(2),wn="__reactFiber$"+bi,$n="__reactProps$"+bi,C="__reactContainer$"+bi,Y="__reactEvents$"+bi,gt="__reactListeners$"+bi,ut="__reactHandles$"+bi,ft="__reactResources$"+bi,Ht="__reactMarker$"+bi,Jt="__reactLoad$"+bi;function Gt(e){delete e[wn],delete e[$n],delete e[gt],delete e[ut]}function Yt(e){var n;if(n=e[wn])return n;for(var a=e.parentNode;a;){if(n=a[C]||a[wn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=F_(e);e!==null;){if(a=e[wn])return a;e=F_(e)}return n}e=a,a=e.parentNode}return null}function ne(e){if(e=e[wn]||e[C]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function ve(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function Ae(e){var n=e[ft];return n||(n=e[ft]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Wt(e){e[Ht]=!0}function Le(e){e[Jt]=void 0}var Mn=new Set,nn={};function Xe(e,n){yn(e,n),yn(e+"Capture",n)}function yn(e,n){for(nn[e]=n,e=0;e<n.length;e++)Mn.add(n[e])}var se=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Yn={},We={};function Ha(e){return rt.call(We,e)?!0:rt.call(Yn,e)?!1:se.test(e)?We[e]=!0:(Yn[e]=!0,!1)}var xe=!1;function Qs(){var e=xe;return xe=!1,e}function Ii(e,n,a){if(Ha(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function Zi(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function we(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,o)}}function je(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ei(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function vn(e,n,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(S){a=""+S,f.call(this,S)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Rn(e){if(!e._valueTracker){var n=Ei(e)?"checked":"value";e._valueTracker=vn(e,n,""+e[n])}}function ji(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=Ei(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}var uc=/[\n"\\]/g;function Ki(e){return e.replace(uc,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function If(e,n,a,o,u,f,S,R){e.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?e.type=S:e.removeAttribute("type"),n!=null?S==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+je(n)):e.value!==""+je(n)&&(e.value=""+je(n)):S!=="submit"&&S!=="reset"||e.removeAttribute("value"),n!=null?S==="number"&&e.value==n?zf(e,je(e.value)):zf(e,je(n)):a!=null?zf(e,je(a)):o!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?e.name=""+je(R):e.removeAttribute("name")}function c0(e,n,a,o,u,f,S,R){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Rn(e);return}a=a!=null?""+je(a):"",n=n!=null?""+je(n):a,R||n===e.value||(e.value=n),e.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=R?e.checked:!!o,e.defaultChecked=!!o,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(e.name=S),Rn(e)}function zf(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Dr(e,n,a,o){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&o&&(e[a].defaultSelected=!0)}else{for(a=""+je(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,o&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function u0(e,n,a){if(n!=null&&(n=""+je(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+je(a):""}function f0(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(jt(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=je(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),Rn(e)}function Nr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var OM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function h0(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||OM.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function d0(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="",xe=!0);for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&(h0(e,u,o),xe=!0)}else for(var f in n)n.hasOwnProperty(f)&&h0(e,f,n[f])}function Ff(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var PM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),IM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function fc(e){return IM.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ma(){}var Bf=null;function Hf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ur=null,Lr=null;function p0(e){var n=ne(e);if(n&&(e=n.stateNode)){var a=e[$n]||null;t:switch(e=n.stateNode,n.type){case"input":if(If(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ki(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var u=o[$n]||null;if(!u)throw Error(s(90));If(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&ji(o)}break t;case"textarea":u0(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Dr(e,!!a.multiple,n,!1)}}}var Gf=!1;function m0(e,n,a){if(Gf)return e(n,a);Gf=!0;try{var o=e(n);return o}finally{if(Gf=!1,(Ur!==null||Lr!==null)&&(fu(),Ur&&(n=Ur,e=Lr,Lr=Ur=null,p0(n),e)))for(n=0;n<e.length;n++)p0(e[n])}}function jo(e,n){var a=e.stateNode;if(a===null)return null;var o=a[$n]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ga=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vf=!1;if(Ga)try{var Ko={};Object.defineProperty(Ko,"passive",{get:function(){Vf=!0}}),window.addEventListener("test",Ko,Ko),window.removeEventListener("test",Ko,Ko)}catch{Vf=!1}var us=null,kf=null,hc=null;function g0(){if(hc)return hc;var e,n=kf,a=n.length,o,u="value"in us?us.value:us.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var S=a-e;for(o=1;o<=S&&n[a-o]===u[f-o];o++);return hc=u.slice(e,1<o?1-o:void 0)}function dc(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function pc(){return!0}function v0(){return!1}function gi(e){function n(a,o,u,f,S){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=S,this.currentTarget=null;for(var R in e)e.hasOwnProperty(R)&&(a=e[R],this[R]=a?a(f):f[R]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?pc:v0,this.isPropagationStopped=v0,this}return b(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=pc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=pc)},persist:function(){},isPersistent:pc}),n}var fs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},mc=gi(fs),Qo=b({},fs,{view:0,detail:0}),zM=gi(Qo),Xf,Wf,Jo,gc=b({},Qo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Jo&&(Jo&&e.type==="mousemove"?(Xf=e.screenX-Jo.screenX,Wf=e.screenY-Jo.screenY):Wf=Xf=0,Jo=e),Xf)},movementY:function(e){return"movementY"in e?e.movementY:Wf}}),_0=gi(gc),FM=b({},gc,{dataTransfer:0}),BM=gi(FM),HM=b({},Qo,{relatedTarget:0}),Yf=gi(HM),GM=b({},fs,{animationName:0,elapsedTime:0,pseudoElement:0}),VM=gi(GM),kM=b({},fs,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),XM=gi(kM),WM=b({},fs,{data:0}),x0=gi(WM),YM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},qM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ZM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jM(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=ZM[e])?!!n[e]:!1}function qf(){return jM}var KM=b({},Qo,{key:function(e){if(e.key){var n=YM[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=dc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?qM[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qf,charCode:function(e){return e.type==="keypress"?dc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?dc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),QM=gi(KM),JM=b({},gc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),S0=gi(JM),$M=b({},fs,{submitter:0}),ty=gi($M),ey=b({},Qo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qf}),ny=gi(ey),iy=b({},fs,{propertyName:0,elapsedTime:0,pseudoElement:0}),ay=gi(iy),sy=b({},gc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ry=gi(sy),oy=b({},fs,{newState:0,oldState:0,source:0}),ly=gi(oy),cy=[9,13,27,32],Zf=Ga&&"CompositionEvent"in window,$o=null;Ga&&"documentMode"in document&&($o=document.documentMode);var uy=Ga&&"TextEvent"in window&&!$o,M0=Ga&&(!Zf||$o&&8<$o&&11>=$o),y0=" ",b0=!1;function E0(e,n){switch(e){case"keyup":return cy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function T0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Or=!1;function fy(e,n){switch(e){case"compositionend":return T0(n);case"keypress":return n.which!==32?null:(b0=!0,y0);case"textInput":return e=n.data,e===y0&&b0?null:e;default:return null}}function hy(e,n){if(Or)return e==="compositionend"||!Zf&&E0(e,n)?(e=g0(),hc=kf=us=null,Or=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return M0&&n.locale!=="ko"?null:n.data;default:return null}}var dy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function A0(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!dy[e.type]:n==="textarea"}function w0(e,n,a,o){Ur?Lr?Lr.push(o):Lr=[o]:Ur=o,n=vu(n,"onChange"),0<n.length&&(a=new mc("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var tl=null,el=null;function py(e){p_(e,0)}function vc(e){var n=ve(e);if(ji(n))return e}function R0(e,n){if(e==="change")return n}var C0=!1;if(Ga){var jf;if(Ga){var Kf="oninput"in document;if(!Kf){var D0=document.createElement("div");D0.setAttribute("oninput","return;"),Kf=typeof D0.oninput=="function"}jf=Kf}else jf=!1;C0=jf&&(!document.documentMode||9<document.documentMode)}function N0(){tl&&(tl.detachEvent("onpropertychange",U0),el=tl=null)}function U0(e){if(e.propertyName==="value"&&vc(el)){var n=[];w0(n,el,e,Hf(e)),m0(py,n)}}function my(e,n,a){e==="focusin"?(N0(),tl=n,el=a,tl.attachEvent("onpropertychange",U0)):e==="focusout"&&N0()}function gy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return vc(el)}function vy(e,n){if(e==="click")return vc(n)}function _y(e,n){if(e==="input"||e==="change")return vc(n)}function xy(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var zi=typeof Object.is=="function"?Object.is:xy;function nl(e,n){if(zi(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!rt.call(n,u)||!zi(e[u],n[u]))return!1}return!0}function Qf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function L0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function O0(e,n){var a=L0(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=L0(a)}}function P0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?P0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function I0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Qf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Qf(e.document)}return n}function Jf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Sy=Ga&&"documentMode"in document&&11>=document.documentMode,Pr=null,$f=null,il=null,th=!1;function z0(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;th||Pr==null||Pr!==Qf(o)||(o=Pr,"selectionStart"in o&&Jf(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),il&&nl(il,o)||(il=o,o=vu($f,"onSelect"),0<o.length&&(n=new mc("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=Pr)))}function Js(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Ir={animationend:Js("Animation","AnimationEnd"),animationiteration:Js("Animation","AnimationIteration"),animationstart:Js("Animation","AnimationStart"),transitionrun:Js("Transition","TransitionRun"),transitionstart:Js("Transition","TransitionStart"),transitioncancel:Js("Transition","TransitionCancel"),transitionend:Js("Transition","TransitionEnd")},eh={},F0={};Ga&&(F0=document.createElement("div").style,"AnimationEvent"in window||(delete Ir.animationend.animation,delete Ir.animationiteration.animation,delete Ir.animationstart.animation),"TransitionEvent"in window||delete Ir.transitionend.transition);function $s(e){if(eh[e])return eh[e];if(!Ir[e])return e;var n=Ir[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in F0)return eh[e]=n[a];return e}var B0=$s("animationend"),H0=$s("animationiteration"),G0=$s("animationstart"),My=$s("transitionrun"),yy=$s("transitionstart"),by=$s("transitioncancel"),V0=$s("transitionend"),k0=new Map,nh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");nh.push("scrollEnd");function ca(e,n){k0.set(e,n),Xe(n,[e])}var Ey=0;function Va(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=da.identifierPrefix;var a=Ey++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function X0(e){if(e==null||typeof e=="string")return e;var n=null,a=no;if(a!==null)for(var o=0;o<a.length;o++){var u=e[a[o]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??e.default}function ka(e,n){return e=X0(e),n=X0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var _c=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Qi=[],zr=0,ih=0;function xc(){for(var e=zr,n=ih=zr=0;n<e;){var a=Qi[n];Qi[n++]=null;var o=Qi[n];Qi[n++]=null;var u=Qi[n];Qi[n++]=null;var f=Qi[n];if(Qi[n++]=null,o!==null&&u!==null){var S=o.pending;S===null?u.next=u:(u.next=S.next,S.next=u),o.pending=u}f!==0&&W0(a,u,f)}}function Sc(e,n,a,o){Qi[zr++]=e,Qi[zr++]=n,Qi[zr++]=a,Qi[zr++]=o,ih|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function ah(e,n,a,o){return Sc(e,n,a,o),Mc(e)}function tr(e,n){return Sc(e,null,null,n),Mc(e)}function W0(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-Qt(a),e=f.hiddenUpdates,o=e[u],o===null?e[u]=[n]:o.push(n),n.lane=a|536870912),f):null}function Mc(e){if(50<Tl)throw Tl=0,uu=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Fr={};function Ty(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ti(e,n,a,o){return new Ty(e,n,a,o)}function sh(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Xa(e,n){var a=e.alternate;return a===null?(a=Ti(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Y0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function yc(e,n,a,o,u,f){var S=0;if(o=e,typeof o=="function")sh(o)&&(S=1);else if(typeof o=="string")S=$b(e,a,ge.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(o){case Mt:return e=Ti(31,a,n,u),e.elementType=Mt,e.lanes=f,e;case k:return er(a.children,u,f,n);case K:S=8,u|=24;break;case ct:return e=Ti(12,a,n,u|2),e.elementType=ct,e.lanes=f,e;case V:return e=Ti(13,a,n,u),e.elementType=V,e.lanes=f,e;case at:return e=Ti(19,a,n,u),e.elementType=at,e.lanes=f,e;case bt:case N:return e=u|32,e=Ti(30,a,n,e),e.elementType=N,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case st:S=10;break t;case F:S=9;break t;case Z:S=11;break t;case $:S=14;break t;case et:S=16,o=null;break t}S=29,a=Error(s(130,e===null?"null":typeof e,"")),o=null}return n=Ti(S,a,n,u),n.elementType=e,n.type=o,n.lanes=f,n}function er(e,n,a,o){return e=Ti(7,e,o,n),e.lanes=a,e}function rh(e,n,a){return e=Ti(6,e,null,n),e.lanes=a,e}function q0(e){var n=Ti(18,null,null,0);return n.stateNode=e,n}function oh(e,n,a){return n=Ti(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Z0=new WeakMap;function Ji(e,n){if(typeof e=="object"&&e!==null){var a=Z0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:A(n)},Z0.set(e,n),n)}return{value:e,source:n,stack:A(n)}}var Br=[],Hr=0,bc=null,al=0,$i=[],ta=0,hs=null,ya=1,ba="";function Wa(e,n){Br[Hr++]=al,Br[Hr++]=bc,bc=e,al=n}function j0(e,n,a){$i[ta++]=ya,$i[ta++]=ba,$i[ta++]=hs,hs=e;var o=ya;e=ba;var u=32-Qt(o)-1;o&=~(1<<u),a+=1;var f=32-Qt(n)+u;if(30<f){var S=u-u%5;f=(o&(1<<S)-1).toString(32),o>>=S,u-=S,ya=1<<32-Qt(n)+u|a<<u|o,ba=f+e}else ya=1<<f|a<<u|o,ba=e}function Ec(e){e.return!==null&&(Wa(e,1),j0(e,1,0))}function lh(e){for(;e===bc;)bc=Br[--Hr],Br[Hr]=null,al=Br[--Hr],Br[Hr]=null;for(;e===hs;)hs=$i[--ta],$i[ta]=null,ba=$i[--ta],$i[ta]=null,ya=$i[--ta],$i[ta]=null}function K0(e,n){$i[ta++]=ya,$i[ta++]=ba,$i[ta++]=hs,ya=n.id,ba=n.overflow,hs=e}var qn=null,hn=null,Oe=!1,ds=null,ea=!1,ch=Error(s(519));function ps(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw sl(Ji(n,e)),ch}function Q0(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[wn]=e,n[$n]=o,a){case"dialog":ze("cancel",n),ze("close",n);break;case"iframe":case"object":case"embed":ze("load",n);break;case"video":case"audio":for(a=0;a<wl.length;a++)ze(wl[a],n);break;case"source":ze("error",n);break;case"img":case"image":case"link":ze("error",n),ze("load",n);break;case"details":ze("toggle",n);break;case"input":ze("invalid",n),c0(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":ze("invalid",n);break;case"textarea":ze("invalid",n),f0(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||__(n.textContent,a)?(o.popover!=null&&(ze("beforetoggle",n),ze("toggle",n)),o.onScroll!=null&&ze("scroll",n),o.onScrollEnd!=null&&ze("scrollend",n),o.onClick!=null&&(n.onclick=Ma),n=!0):n=!1,n||ps(e,!0)}function Tc(e){for(qn=e.return;qn;)switch(qn.tag){case 5:case 31:case 13:ea=!1;return;case 27:case 3:ea=!0;return;default:qn=qn.return}}function Gr(e){if(e!==qn)return!1;if(!Oe)return Tc(e),Oe=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Bd(e.type,e.memoizedProps)),a=!a),a&&hn&&ps(e),Tc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));hn=z_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));hn=z_(e)}else n===27?(n=hn,Ds(e.type)?(e=Zd,Zd=null,hn=e):hn=n):hn=qn?ia(e.stateNode.nextSibling):null;return!0}function nr(){hn=qn=null,Oe=!1}function uh(){var e=ds;return e!==null&&(Ri===null?Ri=e:Ri.push.apply(Ri,e),ds=null),e}function sl(e){ds===null?ds=[e]:ds.push(e)}var fh=ce(null),ir=null,Ya=null;function ms(e,n,a){$t(fh,n._currentValue),n._currentValue=a}function qa(e){e._currentValue=fh.current,Me(fh)}function Ac(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function hh(e,n,a,o){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var S=u.child;f=f.firstContext;t:for(;f!==null;){var R=f;f=u;for(var z=0;z<n.length;z++)if(R.context===n[z]){f.lanes|=a,R=f.alternate,R!==null&&(R.lanes|=a),Ac(f.return,a,e),o||(S=null);break t}f=R.next}}else if(u.tag===18){if(S=u.return,S===null)throw Error(s(341));S.lanes|=a,f=S.alternate,f!==null&&(f.lanes|=a),Ac(S,a,e),S=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,S=u.alternate,S!==null&&(S.lanes|=a),Ac(u.return,a,e),S=u.child,S=S!==null?S.sibling:null):S=u.child;if(S!==null)S.return=u;else for(S=u;S!==null;){if(S===e){S=null;break}if(u=S.sibling,u!==null){u.return=S.return,S=u;break}S=S.return}u=S}}function ar(e,n,a,o){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var S=u.alternate;if(S===null)throw Error(s(387));if(S=S.memoizedProps,S!==null){var R=u.type;zi(u.pendingProps.value,S.value)||(e!==null?e.push(R):e=[R])}}else if(u===ln.current){if(S=u.alternate,S===null)throw Error(s(387));S.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(ho):e=[ho])}u=u.return}return e!==null&&hh(n,e,a,o),n.flags|=262144,e!==null}function wc(e){for(e=e.firstContext;e!==null;){if(!zi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function sr(e){ir=e,Ya=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ti(e){return J0(ir,e)}function Rc(e,n){return ir===null&&sr(e),J0(e,n)}function J0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ya===null){if(e===null)throw Error(s(308));Ya=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ya=Ya.next=n;return a}var Ay=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},wy=r.unstable_scheduleCallback,Ry=r.unstable_NormalPriority,On={$$typeof:st,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function dh(){return{controller:new Ay,data:new Map,refCount:0}}function rl(e){e.refCount--,e.refCount===0&&wy(Ry,function(){e.controller.abort()})}function $0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var o=n[e];a.indexOf(o)===-1&&a.push(o)}}}var ol=null;function Cy(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var ll=null,ph=0,rr=0,Vr=null;function Dy(e,n){if(ll===null){var a=ll=[];ph=0,rr=Dd(),Vr={status:"pending",value:void 0,then:function(o){a.push(o)}}}return ph++,n.then(tg,tg),n}function tg(){if(--ph===0&&(ol=null,ll!==null)){Vr!==null&&(Vr.status="fulfilled");var e=ll;ll=null,rr=0,Vr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Ny(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var eg=St.S;St.S=function(e,n){if(qv=pt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Dy(e,n),ol!==null)for(var a=ro;a!==null;)$0(a,ol),a=a.next;if(a=e.types,a!==null){for(var o=ro;o!==null;)$0(o,a),o=o.next;if(rr!==0){o=ol,o===null&&(o=ol=[]);for(var u=0;u<a.length;u++){var f=a[u];o.indexOf(f)===-1&&o.push(f)}}}eg!==null&&eg(e,n)};var or=ce(null);function mh(){var e=or.current;return e!==null?e:fn.pooledCache}function Cc(e,n){n===null?$t(or,or.current):$t(or,n.pool)}function ng(){var e=mh();return e===null?null:{parent:On._currentValue,pool:e}}var kr=Error(s(460)),gh=Error(s(474)),Dc=Error(s(542)),Nc={then:function(){}};function ig(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ag(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Ma,Ma),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,rg(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(Ma,Ma);else{if(e=fn,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,rg(e),e}throw cr=n,kr}}function lr(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(cr=a,kr):a}}var cr=null;function sg(){if(cr===null)throw Error(s(459));var e=cr;return cr=null,e}function rg(e){if(e===kr||e===Dc)throw Error(s(483))}var Xr=null,cl=0;function Uc(e){var n=cl;return cl+=1,Xr===null&&(Xr=[]),ag(Xr,e,n)}function gs(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Lc(e,n){throw n.$$typeof===U?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function og(e){function n(nt,q){if(e){var lt=nt.deletions;lt===null?(nt.deletions=[q],nt.flags|=16):lt.push(q)}}function a(nt,q){if(!e)return null;for(;q!==null;)n(nt,q),q=q.sibling;return null}function o(nt){for(var q=new Map;nt!==null;)nt.key===null?q.set(nt.index,nt):q.set(nt.key,nt),nt=nt.sibling;return q}function u(nt,q){return nt=Xa(nt,q),nt.index=0,nt.sibling=null,nt}function f(nt,q,lt){return nt.index=lt,e?(lt=nt.alternate,lt!==null?(lt=lt.index,lt<q?(nt.flags|=2,q):lt):(nt.flags|=134217730,q)):(nt.flags|=1048576,q)}function S(nt){return e&&nt.alternate===null&&(nt.flags|=134217730),nt}function R(nt,q,lt,Et){return q===null||q.tag!==6?(q=rh(lt,nt.mode,Et),q.return=nt,q):(q=u(q,lt),q.return=nt,q)}function z(nt,q,lt,Et){var te=lt.type;return te===k?(nt=dt(nt,q,lt.props.children,Et,lt.key),gs(nt,lt),nt):q!==null&&(q.elementType===te||typeof te=="object"&&te!==null&&te.$$typeof===et&&lr(te)===q.type)?(q=u(q,lt.props),gs(q,lt),q.return=nt,q):(q=yc(lt.type,lt.key,lt.props,null,nt.mode,Et),gs(q,lt),q.return=nt,q)}function it(nt,q,lt,Et){return q===null||q.tag!==4||q.stateNode.containerInfo!==lt.containerInfo||q.stateNode.implementation!==lt.implementation?(q=oh(lt,nt.mode,Et),q.return=nt,q):(q=u(q,lt.children||[]),q.return=nt,q)}function dt(nt,q,lt,Et,te){return q===null||q.tag!==7?(q=er(lt,nt.mode,Et,te),q.return=nt,q):(q=u(q,lt),q.return=nt,q)}function At(nt,q,lt){if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint")return q=rh(""+q,nt.mode,lt),q.return=nt,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case X:return lt=yc(q.type,q.key,q.props,null,nt.mode,lt),gs(lt,q),lt.return=nt,lt;case B:return q=oh(q,nt.mode,lt),q.return=nt,q;case et:return q=lr(q),At(nt,q,lt)}if(jt(q)||_t(q))return q=er(q,nt.mode,lt,null),q.return=nt,q;if(typeof q.then=="function")return At(nt,Uc(q),lt);if(q.$$typeof===st)return At(nt,Rc(nt,q),lt);Lc(nt,q)}return null}function tt(nt,q,lt,Et){var te=q!==null?q.key:null;if(typeof lt=="string"&&lt!==""||typeof lt=="number"||typeof lt=="bigint")return te!==null?null:R(nt,q,""+lt,Et);if(typeof lt=="object"&&lt!==null){switch(lt.$$typeof){case X:return lt.key===te?z(nt,q,lt,Et):null;case B:return lt.key===te?it(nt,q,lt,Et):null;case et:return lt=lr(lt),tt(nt,q,lt,Et)}if(jt(lt)||_t(lt))return te!==null?null:dt(nt,q,lt,Et,null);if(typeof lt.then=="function")return tt(nt,q,Uc(lt),Et);if(lt.$$typeof===st)return tt(nt,q,Rc(nt,lt),Et);Lc(nt,lt)}return null}function ht(nt,q,lt,Et,te){if(typeof Et=="string"&&Et!==""||typeof Et=="number"||typeof Et=="bigint")return nt=nt.get(lt)||null,R(q,nt,""+Et,te);if(typeof Et=="object"&&Et!==null){switch(Et.$$typeof){case X:return nt=nt.get(Et.key===null?lt:Et.key)||null,z(q,nt,Et,te);case B:return nt=nt.get(Et.key===null?lt:Et.key)||null,it(q,nt,Et,te);case et:return Et=lr(Et),ht(nt,q,lt,Et,te)}if(jt(Et)||_t(Et))return nt=nt.get(lt)||null,dt(q,nt,Et,te,null);if(typeof Et.then=="function")return ht(nt,q,lt,Uc(Et),te);if(Et.$$typeof===st)return ht(nt,q,lt,Rc(q,Et),te);Lc(q,Et)}return null}function qt(nt,q,lt,Et){for(var te=null,Ve=null,fe=q,_e=q=0,zn=null;fe!==null&&_e<lt.length;_e++){fe.index>_e?(zn=fe,fe=null):zn=fe.sibling;var Ye=tt(nt,fe,lt[_e],Et);if(Ye===null){fe===null&&(fe=zn);break}e&&fe&&Ye.alternate===null&&n(nt,fe),q=f(Ye,q,_e),Ve===null?te=Ye:Ve.sibling=Ye,Ve=Ye,fe=zn}if(_e===lt.length)return a(nt,fe),Oe&&Wa(nt,_e),te;if(fe===null){for(;_e<lt.length;_e++)fe=At(nt,lt[_e],Et),fe!==null&&(q=f(fe,q,_e),Ve===null?te=fe:Ve.sibling=fe,Ve=fe);return Oe&&Wa(nt,_e),te}for(fe=o(fe);_e<lt.length;_e++)zn=ht(fe,nt,_e,lt[_e],Et),zn!==null&&(e&&(Ye=zn.alternate,Ye!==null&&fe.delete(Ye.key===null?_e:Ye.key)),q=f(zn,q,_e),Ve===null?te=zn:Ve.sibling=zn,Ve=zn);return e&&fe.forEach(function(Ps){return n(nt,Ps)}),Oe&&Wa(nt,_e),te}function re(nt,q,lt,Et){if(lt==null)throw Error(s(151));for(var te=null,Ve=null,fe=q,_e=q=0,zn=null,Ye=lt.next();fe!==null&&!Ye.done;_e++,Ye=lt.next()){fe.index>_e?(zn=fe,fe=null):zn=fe.sibling;var Ps=tt(nt,fe,Ye.value,Et);if(Ps===null){fe===null&&(fe=zn);break}e&&fe&&Ps.alternate===null&&n(nt,fe),q=f(Ps,q,_e),Ve===null?te=Ps:Ve.sibling=Ps,Ve=Ps,fe=zn}if(Ye.done)return a(nt,fe),Oe&&Wa(nt,_e),te;if(fe===null){for(;!Ye.done;_e++,Ye=lt.next())Ye=At(nt,Ye.value,Et),Ye!==null&&(q=f(Ye,q,_e),Ve===null?te=Ye:Ve.sibling=Ye,Ve=Ye);return Oe&&Wa(nt,_e),te}for(fe=o(fe);!Ye.done;_e++,Ye=lt.next())Ye=ht(fe,nt,_e,Ye.value,Et),Ye!==null&&(e&&(zn=Ye.alternate,zn!==null&&fe.delete(zn.key===null?_e:zn.key)),q=f(Ye,q,_e),Ve===null?te=Ye:Ve.sibling=Ye,Ve=Ye);return e&&fe.forEach(function(f1){return n(nt,f1)}),Oe&&Wa(nt,_e),te}function De(nt,q,lt,Et){if(typeof lt=="object"&&lt!==null&&lt.type===k&&lt.key===null&&lt.props.ref===void 0&&(lt=lt.props.children),typeof lt=="object"&&lt!==null){switch(lt.$$typeof){case X:t:{for(var te=lt.key;q!==null;){if(q.key===te){if(te=lt.type,te===k){if(q.tag===7){a(nt,q.sibling),Et=u(q,lt.props.children),gs(Et,lt),Et.return=nt,nt=Et;break t}}else if(q.elementType===te||typeof te=="object"&&te!==null&&te.$$typeof===et&&lr(te)===q.type){a(nt,q.sibling),Et=u(q,lt.props),gs(Et,lt),Et.return=nt,nt=Et;break t}a(nt,q);break}else n(nt,q);q=q.sibling}lt.type===k?(Et=er(lt.props.children,nt.mode,Et,lt.key),gs(Et,lt),Et.return=nt,nt=Et):(Et=yc(lt.type,lt.key,lt.props,null,nt.mode,Et),gs(Et,lt),Et.return=nt,nt=Et)}return S(nt);case B:t:{for(te=lt.key;q!==null;){if(q.key===te)if(q.tag===4&&q.stateNode.containerInfo===lt.containerInfo&&q.stateNode.implementation===lt.implementation){a(nt,q.sibling),Et=u(q,lt.children||[]),Et.return=nt,nt=Et;break t}else{a(nt,q);break}else n(nt,q);q=q.sibling}Et=oh(lt,nt.mode,Et),Et.return=nt,nt=Et}return S(nt);case et:return lt=lr(lt),De(nt,q,lt,Et)}if(jt(lt))return qt(nt,q,lt,Et);if(_t(lt)){if(te=_t(lt),typeof te!="function")throw Error(s(150));return lt=te.call(lt),re(nt,q,lt,Et)}if(typeof lt.then=="function")return De(nt,q,Uc(lt),Et);if(lt.$$typeof===st)return De(nt,q,Rc(nt,lt),Et);Lc(nt,lt)}return typeof lt=="string"&&lt!==""||typeof lt=="number"||typeof lt=="bigint"?(lt=""+lt,q!==null&&q.tag===6?(a(nt,q.sibling),Et=u(q,lt),Et.return=nt,nt=Et):(a(nt,q),Et=rh(lt,nt.mode,Et),Et.return=nt,nt=Et),S(nt)):a(nt,q)}return function(nt,q,lt,Et){try{cl=0;var te=De(nt,q,lt,Et);return Xr=null,te}catch(fe){if(fe===kr||fe===Dc)throw fe;var Ve=Ti(29,fe,null,nt.mode);return Ve.lanes=Et,Ve.return=nt,Ve}}}var ur=og(!0),lg=og(!1),vs=!1;function vh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _h(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function _s(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function xs(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Ke&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Mc(e),W0(e,null,a),n}return Sc(e,o,n,a),Mc(e)}function ul(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Ln(e,a)}}function xh(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=S:f=f.next=S,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Sh=!1;function fl(){if(Sh){var e=Vr;if(e!==null)throw e}}function hl(e,n,a,o){Sh=!1;var u=e.updateQueue;vs=!1;var f=u.firstBaseUpdate,S=u.lastBaseUpdate,R=u.shared.pending;if(R!==null){u.shared.pending=null;var z=R,it=z.next;z.next=null,S===null?f=it:S.next=it,S=z;var dt=e.alternate;dt!==null&&(dt=dt.updateQueue,R=dt.lastBaseUpdate,R!==S&&(R===null?dt.firstBaseUpdate=it:R.next=it,dt.lastBaseUpdate=z))}if(f!==null){var At=u.baseState;S=0,dt=it=z=null,R=f;do{var tt=R.lane&-536870913,ht=tt!==R.lane;if(ht?(Ge&tt)===tt:(o&tt)===tt){tt!==0&&tt===rr&&(Sh=!0),dt!==null&&(dt=dt.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});t:{var qt=e,re=R;tt=n;var De=a;switch(re.tag){case 1:if(qt=re.payload,typeof qt=="function"){At=qt.call(De,At,tt);break t}At=qt;break t;case 3:qt.flags=qt.flags&-65537|128;case 0:if(qt=re.payload,tt=typeof qt=="function"?qt.call(De,At,tt):qt,tt==null)break t;At=b({},At,tt);break t;case 2:vs=!0}}tt=R.callback,tt!==null&&(e.flags|=64,ht&&(e.flags|=8192),ht=u.callbacks,ht===null?u.callbacks=[tt]:ht.push(tt))}else ht={lane:tt,tag:R.tag,payload:R.payload,callback:R.callback,next:null},dt===null?(it=dt=ht,z=At):dt=dt.next=ht,S|=tt;if(R=R.next,R===null){if(R=u.shared.pending,R===null)break;ht=R,R=ht.next,ht.next=null,u.lastBaseUpdate=ht,u.shared.pending=null}}while(!0);dt===null&&(z=At),u.baseState=z,u.firstBaseUpdate=it,u.lastBaseUpdate=dt,f===null&&(u.shared.lanes=0),As|=S,e.lanes=S,e.memoizedState=At}}function cg(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function ug(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)cg(a[e],n)}var Ss=ce(null),Oc=ce(0);function fg(e,n){e=Ja,$t(Oc,e),$t(Ss,n),Ja=e|n.baseLanes}function Mh(){$t(Oc,Ja),$t(Ss,Ss.current)}function yh(){Ja=Oc.current,Me(Ss),Me(Oc)}var ei=ce(null),ci=null;function Ms(e){var n=e.alternate;$t(ni,ni.current&1),$t(ei,e),ci===null&&(n===null||Ss.current!==null||n.memoizedState!==null)&&(ci=e)}function bh(e){$t(ni,ni.current),$t(ei,e),ci===null&&(ci=e)}function hg(e){e.tag===22?($t(ni,ni.current),$t(ei,e),ci===null&&(ci=e)):ys()}function ys(){$t(ni,ni.current),$t(ei,ei.current)}function Fi(e){Me(ei),ci===e&&(ci=null),Me(ni)}var ni=ce(0);function dl(e,n){$t(ei,ei.current),$t(ni,n)}function Eh(e){Me(ni),Me(ei),ci===e&&(ci=null)}function Pc(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Yd(a)||qd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Za=0,Ce=null,un=null,Pn=null,Ic=!1,Wr=!1,fr=!1,zc=0,pl=0,Yr=null,Uy=0;function Cn(){throw Error(s(321))}function Th(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!zi(e[a],n[a]))return!1;return!0}function Ah(e,n,a,o,u,f){return Za=f,Ce=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,St.H=e===null||e.memoizedState===null?jg:Kg,fr=!1,f=a(o,u),fr=!1,Wr&&(f=pg(n,a,o,u)),dg(e),f}function dg(e){St.H=Xc;var n=un!==null&&un.next!==null;if(Za=0,Pn=un=Ce=null,Ic=!1,pl=0,Yr=null,n)throw Error(s(300));e===null||In||(e=e.dependencies,e!==null&&wc(e)&&(In=!0))}function pg(e,n,a,o){Ce=e;var u=0;do{if(Wr&&(Yr=null),pl=0,Wr=!1,25<=u)throw Error(s(301));if(u+=1,Pn=un=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}St.H=Hy,f=n(a,o)}while(Wr);return f}function Ly(){var e=St.H,n=e.useState()[0];return n=typeof n.then=="function"?ml(n):n,e=e.useState()[0],(un!==null?un.memoizedState:null)!==e&&(Ce.flags|=1024),n}function wh(){var e=zc!==0;return zc=0,e}function Rh(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Ch(e){if(Ic){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Ic=!1}Za=0,Pn=un=Ce=null,Wr=!1,pl=zc=0,Yr=null}function vi(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Pn===null?Ce.memoizedState=Pn=e:Pn=Pn.next=e,Pn}function Un(){if(un===null){var e=Ce.alternate;e=e!==null?e.memoizedState:null}else e=un.next;var n=Pn===null?Ce.memoizedState:Pn.next;if(n!==null)Pn=n,un=e;else{if(e===null)throw Ce.alternate===null?Error(s(467)):Error(s(310));un=e,e={memoizedState:un.memoizedState,baseState:un.baseState,baseQueue:un.baseQueue,queue:un.queue,next:null},Pn===null?Ce.memoizedState=Pn=e:Pn=Pn.next=e}return Pn}function Fc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ml(e){var n=pl;return pl+=1,Yr===null&&(Yr=[]),e=ag(Yr,e,n),n=Ce,(Pn===null?n.memoizedState:Pn.next)===null&&(n=n.alternate,St.H=n===null||n.memoizedState===null?jg:Kg),e}function Bc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ml(e);if(e.$$typeof===j)return;if(e.$$typeof===st)return ti(e)}throw Error(s(438,String(e)))}function Dh(e){var n=null,a=Ce.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=Ce.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Fc(),Ce.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=Vt;return n.index++,a}function ja(e,n){return typeof n=="function"?n(e):n}function Hc(e){var n=Un();return Nh(n,un,e)}function Nh(e,n,a){var o=e.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var u=e.baseQueue,f=o.pending;if(f!==null){if(u!==null){var S=u.next;u.next=f.next,f.next=S}n.baseQueue=u=f,o.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var R=S=null,z=null,it=n,dt=!1;do{var At=it.lane&-536870913;if(At!==it.lane?(Ge&At)===At:(Za&At)===At){var tt=it.revertLane;if(tt===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null}),At===rr&&(dt=!0);else if((Za&tt)===tt){it=it.next,tt===rr&&(dt=!0);continue}else At={lane:0,revertLane:it.revertLane,gesture:null,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null},z===null?(R=z=At,S=f):z=z.next=At,Ce.lanes|=tt,As|=tt;At=it.action,fr&&a(f,At),f=it.hasEagerState?it.eagerState:a(f,At)}else tt={lane:At,revertLane:it.revertLane,gesture:it.gesture,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null},z===null?(R=z=tt,S=f):z=z.next=tt,Ce.lanes|=At,As|=At;it=it.next}while(it!==null&&it!==n);if(z===null?S=f:z.next=R,!zi(f,e.memoizedState)&&(In=!0,dt&&(a=Vr,a!==null)))throw a;e.memoizedState=f,e.baseState=S,e.baseQueue=z,o.lastRenderedState=f}return u===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function Uh(e){var n=Un(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var o=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var S=u=u.next;do f=e(f,S.action),S=S.next;while(S!==u);zi(f,n.memoizedState)||(In=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function mg(e,n,a){var o=Ce,u=Un(),f=Oe;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var S=!zi((un||u).memoizedState,a);if(S&&(u.memoizedState=a,In=!0),u=u.queue,Ph(_g.bind(null,o,u,e),[e]),e=u.getSnapshot!==n||S||Pn!==null&&(Pn.memoizedState.tag&1)!==0,qr(e?9:8,{destroy:void 0},vg.bind(null,o,u,a,n),null),e){if(o.flags|=2048,fn===null)throw Error(s(349));f||(Za&127)!==0||gg(o,n,a)}return a}function gg(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=Ce.updateQueue,n===null?(n=Fc(),Ce.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function vg(e,n,a,o){n.value=a,n.getSnapshot=o,xg(n)&&Sg(e)}function _g(e,n,a){return a(function(){xg(n)&&Sg(e)})}function xg(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!zi(e,a)}catch{return!0}}function Sg(e){var n=tr(e,2);n!==null&&Ci(n,e,2)}function Lh(e){var n=vi();if(typeof e=="function"){var a=e;if(e=a(),fr){Dt(!0);try{a()}finally{Dt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ja,lastRenderedState:e},n}function Mg(e,n,a,o){return e.baseState=a,Nh(e,un,typeof o=="function"?o:ja)}function Oy(e,n,a,o,u){if(kc(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){f.listeners.push(S)}};St.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,yg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function yg(e,n){var a=n.action,o=n.payload,u=e.state;if(n.isTransition){var f=St.T,S={};S.types=f!==null?f.types:null,St.T=S;try{var R=a(u,o),z=St.S;z!==null&&z(S,R),bg(e,n,R)}catch(it){Oh(e,n,it)}finally{f!==null&&S.types!==null&&(f.types=S.types),St.T=f}}else try{f=a(u,o),bg(e,n,f)}catch(it){Oh(e,n,it)}}function bg(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Eg(e,n,o)},function(o){return Oh(e,n,o)}):Eg(e,n,a)}function Eg(e,n,a){n.status="fulfilled",n.value=a,Tg(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,yg(e,a)))}function Oh(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Tg(n),n=n.next;while(n!==o)}e.action=null}function Tg(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Ag(e,n){return n}function wg(e,n){if(Oe){var a=fn.formState;if(a!==null){t:{var o=Ce;if(Oe){if(hn){e:{for(var u=hn,f=ea;u.nodeType!==8;){if(!f){u=null;break e}if(u=ia(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){hn=ia(u.nextSibling),o=u.data==="F!";break t}}ps(o)}o=!1}o&&(n=a[0])}}return a=vi(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ag,lastRenderedState:n},a.queue=o,a=Yg.bind(null,Ce,o),o.dispatch=a,o=Lh(!1),f=Hh.bind(null,Ce,!1,o.queue),o=vi(),u={state:n,dispatch:null,action:e,pending:null},o.queue=u,a=Oy.bind(null,Ce,u,f,a),u.dispatch=a,o.memoizedState=e,[n,a,!1]}function Rg(e){var n=Un();return Cg(n,un,e)}function Cg(e,n,a){if(n=Nh(e,n,Ag)[0],e=Hc(ja)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=ml(n)}catch(S){throw S===kr?Dc:S}else o=n;n=Un();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(Ce.flags|=2048,qr(9,{destroy:void 0},Py.bind(null,u,a),null)),[o,f,e]}function Py(e,n){e.action=n}function Dg(e){var n=Un(),a=un;if(a!==null)return Cg(n,a,e);Un(),n=n.memoizedState,a=Un();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function qr(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=Ce.updateQueue,n===null&&(n=Fc(),Ce.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function Ng(){return Un().memoizedState}function Gc(e,n,a,o){var u=vi();Ce.flags|=e,u.memoizedState=qr(1|n,{destroy:void 0},a,o===void 0?null:o)}function Vc(e,n,a,o){var u=Un();o=o===void 0?null:o;var f=u.memoizedState.inst;un!==null&&o!==null&&Th(o,un.memoizedState.deps)?u.memoizedState=qr(n,f,a,o):(Ce.flags|=e,u.memoizedState=qr(1|n,f,a,o))}function Ug(e,n){Gc(8390656,8,e,n)}function Ph(e,n){Vc(2048,8,e,n)}function Iy(e){Ce.flags|=4;var n=Ce.updateQueue;if(n===null)n=Fc(),Ce.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Lg(e){var n=Un().memoizedState;return Iy({ref:n,nextImpl:e}),function(){if((Ke&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Og(e,n){return Vc(4,2,e,n)}function Pg(e,n){return Vc(4,4,e,n)}function Ig(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function zg(e,n,a){a=a!=null?a.concat([e]):null,Vc(4,4,Ig.bind(null,n,e),a)}function Ih(){}function Fg(e,n){var a=Un();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Th(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function Bg(e,n){var a=Un();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Th(n,o[1]))return o[0];if(o=e(),fr){Dt(!0);try{e()}finally{Dt(!1)}}return a.memoizedState=[o,n],o}function zh(e,n,a){return a===void 0||(Za&1073741824)!==0&&(Ge&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=jv(),Ce.lanes|=e,As|=e,a)}function Hg(e,n,a,o){return zi(a,n)?a:Ss.current!==null?(e=zh(e,a,o),zi(e,n)||(In=!0),e):(Za&106)===0||(Za&1073741824)!==0&&(Ge&261930)===0?(In=!0,e.memoizedState=a):(e=jv(),Ce.lanes|=e,As|=e,n)}function Gg(e,n,a,o,u){var f=Nt.p;Nt.p=f!==0&&8>f?f:8;var S=St.T,R={};R.types=S!==null?S.types:null,St.T=R,Hh(e,!1,n,a);try{var z=u(),it=St.S;if(it!==null&&it(R,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var dt=Ny(z,o);gl(e,n,dt,Vi(e))}else gl(e,n,o,Vi(e))}catch(At){gl(e,n,{then:function(){},status:"rejected",reason:At},Vi())}finally{Nt.p=f,S!==null&&R.types!==null&&(S.types=R.types),St.T=S}}function zy(){}function Fh(e,n,a,o){if(e.tag!==5)throw Error(s(476));var u=Vg(e).queue;Gg(e,u,n,ie,a===null?zy:function(){return kg(e),a(o)})}function Vg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:ie,baseState:ie,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ja,lastRenderedState:ie},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ja,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function kg(e){var n=Vg(e);n.next===null&&(n=e.alternate.memoizedState),gl(e,n.next.queue,{},Vi())}function Bh(){return ti(ho)}function Xg(){return Un().memoizedState}function Wg(){return Un().memoizedState}function Fy(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Vi();e=_s(a);var o=xs(n,e,a);o!==null&&(Ci(o,n,a),ul(o,n,a)),n={cache:dh()},e.payload=n;return}n=n.return}}function By(e,n,a){var o=Vi();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},kc(e)?qg(n,a):(a=ah(e,n,a,o),a!==null&&(Ci(a,e,o),Zg(a,n,o)))}function Yg(e,n,a){var o=Vi();gl(e,n,a,o)}function gl(e,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(kc(e))qg(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var S=n.lastRenderedState,R=f(S,a);if(u.hasEagerState=!0,u.eagerState=R,zi(R,S))return Sc(e,n,u,0),fn===null&&xc(),!1}catch{}if(a=ah(e,n,u,o),a!==null)return Ci(a,e,o),Zg(a,n,o),!0}return!1}function Hh(e,n,a,o){if(o={lane:2,revertLane:Dd(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},kc(e)){if(n)throw Error(s(479))}else n=ah(e,a,o,2),n!==null&&Ci(n,e,2)}function kc(e){var n=e.alternate;return e===Ce||n!==null&&n===Ce}function qg(e,n){Wr=Ic=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Zg(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Ln(e,a)}}var Xc={readContext:ti,use:Bc,useCallback:Cn,useContext:Cn,useEffect:Cn,useImperativeHandle:Cn,useLayoutEffect:Cn,useInsertionEffect:Cn,useMemo:Cn,useReducer:Cn,useRef:Cn,useState:Cn,useDebugValue:Cn,useDeferredValue:Cn,useTransition:Cn,useSyncExternalStore:Cn,useId:Cn,useHostTransitionStatus:Cn,useFormState:Cn,useActionState:Cn,useOptimistic:Cn,useMemoCache:Cn,useCacheRefresh:Cn,useEffectEvent:Cn},jg={readContext:ti,use:Bc,useCallback:function(e,n){return vi().memoizedState=[e,n===void 0?null:n],e},useContext:ti,useEffect:Ug,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Gc(4194308,4,Ig.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Gc(4194308,4,e,n)},useInsertionEffect:function(e,n){Gc(4,2,e,n)},useMemo:function(e,n){var a=vi();n=n===void 0?null:n;var o=e();if(fr){Dt(!0);try{e()}finally{Dt(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=vi();if(a!==void 0){var u=a(n);if(fr){Dt(!0);try{a(n)}finally{Dt(!1)}}}else u=n;return o.memoizedState=o.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},o.queue=e,e=e.dispatch=By.bind(null,Ce,e),[o.memoizedState,e]},useRef:function(e){var n=vi();return e={current:e},n.memoizedState=e},useState:function(e){e=Lh(e);var n=e.queue,a=Yg.bind(null,Ce,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Ih,useDeferredValue:function(e,n){var a=vi();return zh(a,e,n)},useTransition:function(){var e=Lh(!1);return e=Gg.bind(null,Ce,e.queue,!0,!1),vi().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=Ce,u=vi();if(Oe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),fn===null)throw Error(s(349));(Ge&127)!==0||gg(o,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Ug(_g.bind(null,o,f,e),[e]),o.flags|=2048,qr(9,{destroy:void 0},vg.bind(null,o,f,a,n),null),a},useId:function(){var e=vi(),n=fn.identifierPrefix;if(Oe){var a=ba,o=ya;a=(o&~(1<<32-Qt(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=zc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Uy++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Bh,useFormState:wg,useActionState:wg,useOptimistic:function(e){var n=vi();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Hh.bind(null,Ce,!0,a),a.dispatch=n,[e,n]},useMemoCache:Dh,useCacheRefresh:function(){return vi().memoizedState=Fy.bind(null,Ce)},useEffectEvent:function(e){var n=vi(),a={impl:e};return n.memoizedState=a,function(){if((Ke&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Kg={readContext:ti,use:Bc,useCallback:Fg,useContext:ti,useEffect:Ph,useImperativeHandle:zg,useInsertionEffect:Og,useLayoutEffect:Pg,useMemo:Bg,useReducer:Hc,useRef:Ng,useState:function(){return Hc(ja)},useDebugValue:Ih,useDeferredValue:function(e,n){var a=Un();return Hg(a,un.memoizedState,e,n)},useTransition:function(){var e=Hc(ja)[0],n=Un().memoizedState;return[typeof e=="boolean"?e:ml(e),n]},useSyncExternalStore:mg,useId:Xg,useHostTransitionStatus:Bh,useFormState:Rg,useActionState:Rg,useOptimistic:function(e,n){var a=Un();return Mg(a,un,e,n)},useMemoCache:Dh,useCacheRefresh:Wg,useEffectEvent:Lg},Hy={readContext:ti,use:Bc,useCallback:Fg,useContext:ti,useEffect:Ph,useImperativeHandle:zg,useInsertionEffect:Og,useLayoutEffect:Pg,useMemo:Bg,useReducer:Uh,useRef:Ng,useState:function(){return Uh(ja)},useDebugValue:Ih,useDeferredValue:function(e,n){var a=Un();return un===null?zh(a,e,n):Hg(a,un.memoizedState,e,n)},useTransition:function(){var e=Uh(ja)[0],n=Un().memoizedState;return[typeof e=="boolean"?e:ml(e),n]},useSyncExternalStore:mg,useId:Xg,useHostTransitionStatus:Bh,useFormState:Dg,useActionState:Dg,useOptimistic:function(e,n){var a=Un();return un!==null?Mg(a,un,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Dh,useCacheRefresh:Wg,useEffectEvent:Lg};function Gh(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:b({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Vh={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=Vi(),u=_s(o);u.payload=n,a!=null&&(u.callback=a),n=xs(e,u,o),n!==null&&(Ci(n,e,o),ul(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=Vi(),u=_s(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=xs(e,u,o),n!==null&&(Ci(n,e,o),ul(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Vi(),o=_s(a);o.tag=2,n!=null&&(o.callback=n),n=xs(e,o,a),n!==null&&(Ci(n,e,a),ul(n,e,a))}};function Qg(e,n,a,o,u,f,S){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,f,S):n.prototype&&n.prototype.isPureReactComponent?!nl(a,o)||!nl(u,f):!0}function Jg(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&Vh.enqueueReplaceState(n,n.state,null)}function hr(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=b({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function $g(e){_c(e)}function tv(e){console.error(e)}function ev(e){_c(e)}function Wc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function nv(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function kh(e,n,a){return a=_s(a),a.tag=3,a.payload={element:null},a.callback=function(){Wc(e,n)},a}function iv(e){return e=_s(e),e.tag=3,e}function av(e,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;e.payload=function(){return u(f)},e.callback=function(){nv(n,a,o)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(e.callback=function(){nv(n,a,o),typeof u!="function"&&(ws===null?ws=new Set([this]):ws.add(this));var R=o.stack;this.componentDidCatch(o.value,{componentStack:R!==null?R:""})})}function Gy(e,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&ar(n,a,u,!0),a=ei.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ci===null?hu():a.alternate===null&&Dn===0&&(Dn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===Nc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),wd(e,o,u)),!1;case 22:return a.flags|=65536,o===Nc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),wd(e,o,u)),!1}throw Error(s(435,a.tag))}return wd(e,o,u),hu(),!1}if(Oe)return n=ei.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==ch&&(e=Error(s(422),{cause:o}),sl(Ji(e,a)))):(o!==ch&&(n=Error(s(423),{cause:o}),sl(Ji(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,o=Ji(o,a),u=kh(e.stateNode,o,u),xh(e,u),Dn!==4&&(Dn=2)),!1;var f=Error(s(520),{cause:o});if(f=Ji(f,a),El===null?El=[f]:El.push(f),Dn!==4&&(Dn=2),n===null)return!0;o=Ji(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=kh(a.stateNode,o,e),xh(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ws===null||!ws.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=iv(u),av(u,e,a,o),xh(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Xh=Error(s(461)),In=!1;function Gn(e,n,a,o){n.child=e===null?lg(n,null,a,o):ur(n,e.child,a,o)}function sv(e,n,a,o,u){a=a.render;var f=n.ref;if("ref"in o){var S={};for(var R in o)R!=="ref"&&(S[R]=o[R])}else S=o;return sr(n),o=Ah(e,n,a,S,f,u),R=wh(),e!==null&&!In?(Rh(e,n,u),Ka(e,n,u)):(Oe&&R&&Ec(n),n.flags|=1,Gn(e,n,o,u),n.child)}function rv(e,n,a,o,u){if(e===null){var f=a.type;return typeof f=="function"&&!sh(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,ov(e,n,f,o,u)):(e=yc(a.type,null,o,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!Jh(e,u)){var S=f.memoizedProps;if(a=a.compare,a=a!==null?a:nl,a(S,o)&&e.ref===n.ref)return Ka(e,n,u)}return n.flags|=1,e=Xa(f,o),e.ref=n.ref,e.return=n,n.child=e}function ov(e,n,a,o,u){if(e!==null){var f=e.memoizedProps;if(nl(f,o)&&e.ref===n.ref)if(In=!1,n.pendingProps=o=f,Jh(e,u))(e.flags&131072)!==0&&(In=!0);else return n.lanes=e.lanes,Ka(e,n,u)}return Wh(e,n,a,o,u)}function lv(e,n,a,o){var u=o.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(o=n.child=e.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,n.child=null;return cv(e,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Cc(n,f!==null?f.cachePool:null),f!==null?fg(n,f):Mh(),hg(n);else return o=n.lanes=536870912,cv(e,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(Cc(n,f.cachePool),fg(n,f),ys(),n.memoizedState=null):(e!==null&&Cc(n,null),Mh(),ys());return Gn(e,n,u,a),n.child}function vl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function cv(e,n,a,o,u){var f=mh();return f=f===null?null:{parent:On._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&Cc(n,null),Mh(),hg(n),e!==null&&ar(e,n,o,!0),n.childLanes=u,null}function Yc(e,n){return n=qc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function uv(e,n,a){return ur(n,e.child,null,a),e=Yc(n,n.pendingProps),e.flags|=2,Fi(n),n.memoizedState=null,e}function Vy(e,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Oe){if(o.mode==="hidden")return e=Yc(n,o),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},vl(null,e);if(bh(n),(e=hn)?(e=I_(e,ea),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:hs!==null?{id:ya,overflow:ba}:null,retryLane:536870912,hydrationErrors:null},a=q0(e),a.return=n,n.child=a,qn=n,hn=null)):e=null,e===null)throw ps(n);return n.lanes=536870912,null}return Yc(n,o)}var f=e.memoizedState;if(f!==null){var S=f.dehydrated;if(bh(n),u)if(n.flags&256)n.flags&=-257,n=uv(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(In||ar(e,n,a,!1),u=(a&e.childLanes)!==0,In||u){if(Ss.current===null){if(o=fn,o!==null&&(S=Je(o,a),S!==0&&S!==f.retryLane))throw f.retryLane=S,tr(e,S),Ci(o,e,S),Xh;hu()}n=uv(e,n,a)}else e=f.treeContext,hn=ia(S.nextSibling),qn=n,Oe=!0,ds=null,ea=!1,e!==null&&K0(n,e),n=Yc(n,o),n.flags|=134221824;return n}return e=Xa(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Zr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Wh(e,n,a,o,u){return sr(n),a=Ah(e,n,a,o,void 0,u),o=wh(),e!==null&&!In?(Rh(e,n,u),Ka(e,n,u)):(Oe&&o&&Ec(n),n.flags|=1,Gn(e,n,a,u),n.child)}function fv(e,n,a,o,u,f){return sr(n),n.updateQueue=null,a=pg(n,o,a,u),dg(e),o=wh(),e!==null&&!In?(Rh(e,n,f),Ka(e,n,f)):(Oe&&o&&Ec(n),n.flags|=1,Gn(e,n,a,f),n.child)}function hv(e,n,a,o,u){if(sr(n),n.stateNode===null){var f=Fr,S=a.contextType;typeof S=="object"&&S!==null&&(f=ti(S)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Vh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},vh(n),S=a.contextType,f.context=typeof S=="object"&&S!==null?ti(S):Fr,f.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(Gh(n,a,S,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(S=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),S!==f.state&&Vh.enqueueReplaceState(f,f.state,null),hl(n,o,f,u),fl(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){f=n.stateNode;var R=n.memoizedProps,z=hr(a,R);f.props=z;var it=f.context,dt=a.contextType;S=Fr,typeof dt=="object"&&dt!==null&&(S=ti(dt));var At=a.getDerivedStateFromProps;dt=typeof At=="function"||typeof f.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,dt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(R||it!==S)&&Jg(n,f,o,S),vs=!1;var tt=n.memoizedState;f.state=tt,hl(n,o,f,u),fl(),it=n.memoizedState,R||tt!==it||vs?(typeof At=="function"&&(Gh(n,a,At,o),it=n.memoizedState),(z=vs||Qg(n,a,z,o,tt,it,S))?(dt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=it),f.props=o,f.state=it,f.context=S,o=z):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,_h(e,n),S=n.memoizedProps,dt=hr(a,S),f.props=dt,At=n.pendingProps,tt=f.context,it=a.contextType,z=Fr,typeof it=="object"&&it!==null&&(z=ti(it)),R=a.getDerivedStateFromProps,(it=typeof R=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(S!==At||tt!==z)&&Jg(n,f,o,z),vs=!1,tt=n.memoizedState,f.state=tt,hl(n,o,f,u),fl();var ht=n.memoizedState;S!==At||tt!==ht||vs||e!==null&&e.dependencies!==null&&wc(e.dependencies)?(typeof R=="function"&&(Gh(n,a,R,o),ht=n.memoizedState),(dt=vs||Qg(n,a,dt,o,tt,ht,z)||e!==null&&e.dependencies!==null&&wc(e.dependencies))?(it||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,ht,z),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,ht,z)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||S===e.memoizedProps&&tt===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&tt===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ht),f.props=o,f.state=ht,f.context=z,o=dt):(typeof f.componentDidUpdate!="function"||S===e.memoizedProps&&tt===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&tt===e.memoizedState||(n.flags|=1024),o=!1)}return f=o,Zr(e,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&o?(n.child=ur(n,e.child,null,u),n.child=ur(n,null,a,u)):Gn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Ka(e,n,u),e}function dv(e,n,a,o){return nr(),n.flags|=256,Gn(e,n,a,o),n.child}var Yh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function qh(e){return{baseLanes:e,cachePool:ng()}}function Zh(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Gi),e}function pv(e,n,a){var o=n.pendingProps,u=!1,f=(n.flags&128)!==0,S;if((S=f)||(S=e!==null&&e.memoizedState===null?!1:(ni.current&2)!==0),S&&(u=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,e===null){if(Oe){if(u?Ms(n):ys(),(e=hn)?(e=I_(e,ea),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:hs!==null?{id:ya,overflow:ba}:null,retryLane:536870912,hydrationErrors:null},a=q0(e),a.return=n,n.child=a,qn=n,hn=null)):e=null,e===null)throw ps(n);return qd(e)?n.lanes=32:n.lanes=536870912,null}return f=o.children,o=o.fallback,u?(ys(),u=n.mode,f=qc({mode:"hidden",children:f},u),o=er(o,u,a,null),f.return=n,o.return=n,f.sibling=o,n.child=f,o=n.child,o.memoizedState=qh(a),o.childLanes=Zh(e,S,a),n.memoizedState=Yh,vl(null,o)):(Ms(n),jh(n,f))}var R=e.memoizedState;if(R!==null){var z=R.dehydrated;if(z!==null)return ky(e,n,f,S,o,z,R,a)}return u?(ys(),u=o.fallback,f=n.mode,R=e.child,z=R.sibling,o=Xa(R,{mode:"hidden",children:o.children}),o.subtreeFlags=R.subtreeFlags&1206910976,z!==null?u=Xa(z,u):(u=er(u,f,a,null),u.flags|=2),u.return=n,o.return=n,o.sibling=u,n.child=o,vl(null,o),o=n.child,u=e.child.memoizedState,u===null?u=qh(a):(f=u.cachePool,f!==null?(R=On._currentValue,f=f.parent!==R?{parent:R,pool:R}:f):f=ng(),u={baseLanes:u.baseLanes|a,cachePool:f}),o.memoizedState=u,o.childLanes=Zh(e,S,a),n.memoizedState=Yh,vl(e.child,o)):(Ms(n),a=e.child,e=a.sibling,a=Xa(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(S=n.deletions,S===null?(n.deletions=[e],n.flags|=16):S.push(e)),n.child=a,n.memoizedState=null,a)}function jh(e,n){return n=qc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function qc(e,n){return e=Ti(22,e,null,n),e.lanes=0,e}function Zc(e,n,a){return ur(n,e.child,null,a),e=jh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function ky(e,n,a,o,u,f,S,R){if(a)return n.flags&256?(Ms(n),n.flags&=-257,Zc(e,n,R)):n.memoizedState!==null?(ys(),n.child=e.child,n.flags|=128,null):(ys(),f=u.fallback,S=n.mode,u=qc({mode:"visible",children:u.children},S),f=er(f,S,R,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,ur(n,e.child,null,R),u=n.child,u.memoizedState=qh(R),u.childLanes=Zh(e,o,R),n.memoizedState=Yh,vl(null,u));if(Ms(n),qd(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var z=o.dgst;return o=z,o!==""&&(u=Error(s(419)),u.stack="",u.digest=o,sl({value:u,source:null,stack:null})),Zc(e,n,R)}if(In||ar(e,n,R,!1),o=(R&e.childLanes)!==0,In||o){if(Ss.current!==null)return Zc(e,n,R);if(o=fn,o!==null&&(u=Je(o,R),u!==0&&u!==S.retryLane))throw S.retryLane=u,tr(e,u),Ci(o,e,u),Xh;return Yd(f)||hu(),Zc(e,n,R)}return Yd(f)?(n.flags|=192,n.child=e.child,null):(e=S.treeContext,hn=ia(f.nextSibling),qn=n,Oe=!0,ds=null,ea=!1,e!==null&&K0(n,e),n=jh(n,u.children),n.flags|=134221824,n)}function mv(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),Ac(e.return,n,a)}function gv(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&Pc(a)===null&&(n=e),e=e.sibling}return n}function jc(e,n,a,o,u,f){var S=e.memoizedState;S===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:f}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=o,S.tail=a,S.tailMode=u,S.treeForkCount=f)}function Kh(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function Qh(e,n,a){var o=n.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var S=ni.current;if(n.flags&128)return dl(n,S),null;var R=(S&2)!==0;if(R?(S=S&1|2,n.flags|=128):S&=1,dl(n,S),u==="backwards"&&e!==null?(Kh(e),Gn(e,n,o,a),Kh(e)):Gn(e,n,o,a),o=Oe?al:0,!R&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&mv(e,a,n);else if(e.tag===19)mv(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":a=gv(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Kh(n)),jc(n,!0,u,null,f,o);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&Pc(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}jc(n,!0,a,null,f,o);break;case"together":jc(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=gv(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),jc(n,!1,u,a,f,o)}return n.child}function vv(e,n,a){var o=n.pendingProps;return ms(n,n.type,o.value),Gn(e,n,o.children,a),n.child}function Ka(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),As|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(ar(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Xa(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Xa(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Jh(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&wc(e)))}function Xy(e,n,a){switch(n.tag){case 3:Sn(n,n.stateNode.containerInfo),ms(n,On,e.memoizedState.cache),nr();break;case 27:case 5:Tn(n);break;case 4:Sn(n,n.stateNode.containerInfo);break;case 10:ms(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,bh(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return Ms(n),n.flags|=128,null;o=ar(e,n,a,!1);var u=n.child.childLanes;return o||(a&u)!==0?pv(e,n,a):(Ms(n),e=Ka(e,n,a),e!==null?e.sibling:null)}Ms(n);break;case 19:if(n.flags&128)return Qh(e,n,a);if(u=(e.flags&128)!==0,o=(a&n.childLanes)!==0,o||(ar(e,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return Qh(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),dl(n,ni.current),o)break;return null;case 22:return n.lanes=0,lv(e,n,a,n.pendingProps);case 24:ms(n,On,e.memoizedState.cache)}return Ka(e,n,a)}function _v(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)In=!0;else{if(!Jh(e,a)&&(n.flags&128)===0)return In=!1,Xy(e,n,a);In=(e.flags&131072)!==0}else In=!1,Oe&&(n.flags&1048576)!==0&&j0(n,al,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=lr(n.elementType),n.type=e,typeof e=="function")sh(e)?(o=hr(e,o),n.tag=1,n=hv(null,n,e,o,a)):(n.tag=0,n=Wh(null,n,e,o,a));else{if(e!=null){var u=e.$$typeof;if(u===Z){n.tag=11,n=sv(null,n,e,o,a);break t}else if(u===$){n.tag=14,n=rv(null,n,e,o,a);break t}else if(u===st){n.tag=10,n.type=e,n=vv(null,n,a);break t}}throw n=wt(e)||e,Error(s(306,n,""))}}return n;case 0:return Wh(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=hr(o,n.pendingProps),hv(e,n,o,u,a);case 3:t:{if(Sn(n,n.stateNode.containerInfo),e===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;u=f.element,_h(e,n),hl(n,o,null,a);var S=n.memoizedState;if(o=S.cache,ms(n,On,o),o!==f.cache&&hh(n,[On],a,!0),fl(),o=S.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=dv(e,n,o,a);break t}else if(o!==u){u=Ji(Error(s(424)),n),sl(u),n=dv(e,n,o,a);break t}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,hn=ia(e.firstChild),qn=n,Oe=!0,ds=null,ea=!0,a=lg(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(nr(),o===u){n=Ka(e,n,a);break t}Gn(e,n,o,a)}n=n.child}return n;case 26:return Zr(e,n),e===null?(a=k_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Oe||(n.stateNode=y_(n.type,n.pendingProps,qe.current,n)):n.memoizedState=k_(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Tn(n),e===null&&Oe&&(o=n.stateNode=B_(n.type,n.pendingProps,qe.current),qn=n,ea=!0,u=hn,Ds(n.type)?(Zd=u,hn=ia(o.firstChild)):hn=u),Gn(e,n,n.pendingProps.children,a),Zr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Oe&&((u=o=hn)&&(o=Fb(o,n.type,n.pendingProps,ea),o!==null?(n.stateNode=o,qn=n,hn=ia(o.firstChild),ea=!1,u=!0):u=!1),u||ps(n)),Tn(n),u=n.type,f=n.pendingProps,S=e!==null?e.memoizedProps:null,o=f.children,Bd(u,f)?o=null:S!==null&&Bd(u,S)&&(n.flags|=32),n.memoizedState!==null&&(u=Ah(e,n,Ly,null,null,a),ho._currentValue=u),Zr(e,n),Gn(e,n,o,a),n.child;case 6:return e===null&&Oe&&((e=a=hn)&&(a=Bb(a,n.pendingProps,ea),a!==null?(n.stateNode=a,qn=n,hn=null,e=!0):e=!1),e||ps(n)),null;case 13:return pv(e,n,a);case 4:return Sn(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=ur(n,null,o,a):Gn(e,n,o,a),n.child;case 11:return sv(e,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,Zr(e,n),Gn(e,n,o,a),n.child;case 8:return Gn(e,n,n.pendingProps.children,a),n.child;case 12:return Gn(e,n,n.pendingProps.children,a),n.child;case 10:return vv(e,n,a);case 9:return u=n.type._context,o=n.pendingProps.children,sr(n),u=ti(u),o=o(u),n.flags|=1,Gn(e,n,o,a),n.child;case 14:return rv(e,n,n.type,n.pendingProps,a);case 15:return ov(e,n,n.type,n.pendingProps,a);case 19:return Qh(e,n,a);case 31:return Vy(e,n,a);case 22:return lv(e,n,a,n.pendingProps);case 24:return sr(n),o=ti(On),e===null?(u=mh(),u===null&&(u=fn,f=dh(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:o,cache:u},vh(n),ms(n,On,u)):((e.lanes&a)!==0&&(_h(e,n),hl(n,null,null,a),fl()),u=e.memoizedState,f=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ms(n,On,o)):(o=f.cache,ms(n,On,o),o!==u.cache&&hh(n,[On],a,!0))),Gn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=e===null?18882560:18874368:Oe&&Ec(n),e!==null&&e.memoizedProps.name!==o.name?n.flags|=4194816:Zr(e,n),Gn(e,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Qa(e){e.flags|=4}function $h(e,n,a,o,u){var f;if((f=(e.mode&32)!==0)&&(f=a===null?q_(n,o):q_(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if($v())e.flags|=8192;else throw cr=Nc,gh}else e.flags&=-16777217}function xv(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Z_(n))if($v())e.flags|=8192;else throw cr=Nc,gh}function Kc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?le():536870912,e.lanes|=n,$r|=n)}function _l(e,n){if(!Oe)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function dn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&1206910976,o|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function Wy(e,n,a){var o=n.pendingProps;switch(lh(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return dn(n),null;case 1:return dn(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),qa(On),G(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Gr(n)?Qa(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,uh())),dn(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(Qa(n),f!==null?(dn(n),xv(n,f)):(dn(n),$h(n,u,null,o,a))):f?f!==e.memoizedState?(Qa(n),dn(n),xv(n,f)):(dn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&Qa(n),dn(n),$h(n,u,e,o,a)),null;case 27:if(Ue(n),a=qe.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Qa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return dn(n),n.subtreeFlags&=-33554433,null}e=ge.current,Gr(n)?Q0(n):(e=B_(u,o,a),n.stateNode=e,Qa(n))}return dn(n),n.subtreeFlags&=-33554433,null;case 5:if(Ue(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Qa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return dn(n),n.subtreeFlags&=-33554433,null}if(f=ge.current,Gr(n))Q0(n);else{var S=Cl(qe.current);switch(f){case 1:f=S.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=S.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=S.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?S.createElement("select",{is:o.is}):S.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?S.createElement(u,{is:o.is}):S.createElement(u)}}f[wn]=n,f[$n]=o;t:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)f.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break t;for(;S.sibling===null;){if(S.return===null||S.return===n)break t;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=f;t:switch(ai(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&Qa(n)}}return dn(n),n.subtreeFlags&=-33554433,$h(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&Qa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(e=qe.current,Gr(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,u=qn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}e[wn]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||__(e.nodeValue,a)),e||ps(n,!0)}else e=Cl(e).createTextNode(o),e[wn]=n,n.stateNode=e}return dn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(o=Gr(n),a!==null){if(e===null){if(!o)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[wn]=n}else nr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;dn(n),e=!1}else a=uh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Fi(n),n):(Fi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return dn(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Gr(n),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[wn]=n}else nr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;dn(n),u=!1}else u=uh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Fi(n),n):(Fi(n),null)}return Fi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Kc(n,n.updateQueue),dn(n),null);case 4:return G(),e===null&&Od(n.stateNode.containerInfo),n.flags|=67108864,dn(n),null;case 10:return qa(n.type),dn(n),null;case 19:if(Eh(n),o=n.memoizedState,o===null)return dn(n),null;if(u=(n.flags&128)!==0,f=o.rendering,f===null)if(u)_l(o,!1);else{if(Dn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=Pc(e),f!==null){for(n.flags|=128,_l(o,!1),e=f.updateQueue,n.updateQueue=e,Kc(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Y0(a,e),a=a.sibling;return dl(n,ni.current&1|2),Oe&&Wa(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&pt()>lu&&(n.flags|=128,u=!0,_l(o,!1),n.lanes=4194304)}else{if(!u)if(e=Pc(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Kc(n,e),_l(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!Oe)return dn(n),null}else 2*pt()-o.renderingStartTime>lu&&a!==536870912&&(n.flags|=128,u=!0,_l(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(e=o.last,e!==null?e.sibling=f:n.child=f,o.last=f)}if(o.tail!==null){e=o.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return o.rendering=e,o.tail=e.sibling,o.renderingStartTime=pt(),e.sibling=null,f=ni.current,f=u?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||Oe?dl(n,f):(a=f,$t(ei,n),$t(ni,a),ci===null&&(ci=n)),Oe&&Wa(n,o.treeForkCount),e}return dn(n),null;case 22:case 23:return Fi(n),yh(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(dn(n),n.subtreeFlags&6&&(n.flags|=8192)):dn(n),a=n.updateQueue,a!==null&&Kc(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&Me(or),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),qa(On),dn(n),null;case 25:return null;case 30:return n.flags|=33554432,dn(n),null}throw Error(s(156,n.tag))}function Yy(e,n){switch(lh(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return qa(On),G(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Ue(n),null;case 31:if(n.memoizedState!==null){if(Fi(n),n.alternate===null)throw Error(s(340));nr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Fi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));nr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Eh(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return G(),null;case 10:return qa(n.type),null;case 22:case 23:return Fi(n),yh(),e!==null&&Me(or),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return qa(On),null;case 25:return null;default:return null}}function Sv(e,n){switch(lh(n),n.tag){case 3:qa(On),G();break;case 26:case 27:case 5:Ue(n);break;case 4:G();break;case 31:n.memoizedState!==null&&Fi(n);break;case 13:Fi(n);break;case 19:Eh(n);break;case 10:qa(n.type);break;case 22:case 23:Fi(n),yh(),e!==null&&Me(or);break;case 24:qa(On)}}function xl(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&e)===e){o=void 0;var f=a.create,S=a.inst;o=f(),S.destroy=o}a=a.next}while(a!==u)}}catch(R){sn(n,n.return,R)}}function bs(e,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&e)===e){var S=o.inst,R=S.destroy;if(R!==void 0){S.destroy=void 0,u=n;var z=a,it=R;try{it()}catch(dt){sn(u,z,dt)}}}o=o.next}while(o!==f)}}catch(dt){sn(n,n.return,dt)}}function Mv(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{ug(n,a)}catch(o){sn(e,e.return,o)}}}function yv(e,n,a){a.props=hr(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){sn(e,n,o)}}function Ea(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:var u=e.stateNode,f=Va(e.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=C_(f)),o=u.ref;break;case 7:if(e.stateNode===null){var S=new ki(e);g(e.child,!1,Ib,S,void 0,void 0),e.stateNode=S}o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(R){sn(e,n,R)}}function ii(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){sn(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){sn(e,n,u)}else a.current=null}function Qc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)P_(e.stateNode,n[a])}function bv(e){for(var n=e.return;n!==null&&(ed(n)&&P_(e.stateNode,n.stateNode),!td(n));)n=n.return}function Sl(e){for(var n=e.return;n!==null&&(ed(n)&&zb(e.stateNode,n.stateNode),!td(n));)n=n.return}function td(e){return e.tag===5||e.tag===3||e.tag===27}function ed(e){return e&&e.tag===7&&e.stateNode!==null}function nd(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){sn(e,e.return,u)}}function id(e,n,a){try{var o=e.stateNode;_b(o,e.type,a,n),o[$n]=n}catch(u){sn(e,e.return,u)}}function Ev(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ds(e.type)||e.tag===4}function ad(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Ev(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ds(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function sd(e,n,a,o){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ma)),Qc(e,o),xe=!0;else if(u!==4&&(u===27&&(Qc(e,o),o=null,Ds(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(sd(e,n,a,o),e=e.sibling;e!==null;)sd(e,n,a,o),e=e.sibling}function Jc(e,n,a,o){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Qc(e,o),xe=!0;else if(u!==4&&(u===27&&(Qc(e,o),o=null,Ds(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Jc(e,n,a,o),e=e.sibling;e!==null;)Jc(e,n,a,o),e=e.sibling}function Tv(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);ai(n,o,a),n[wn]=e,n[$n]=a}catch(f){sn(e,e.return,f)}}var $c=!1,Bi=null;function Av(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&($c=!0)}var Ta=null;function wv(){var e=Ta;return Ta=null,e}var Ai=0;function jr(e,n,a,o,u){return Ai=0,Rv(e.child,n,a,o,u)}function Rv(e,n,a,o,u){for(var f=!1;e!==null;){if(e.tag===5){var S=e.stateNode;if(o!==null){var R=Vd(S);o.push(R),R.view&&(f=!0)}else f||Vd(S).view&&(f=!0);$c=!0,w_(S,Ai===0?n:n+"_"+Ai,a),Ai++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||Rv(e.child,n,a,o,u)&&(f=!0));e=e.sibling}return f}function Aa(e,n){for(;e!==null;)e.tag===5?R_(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Aa(e.child,n)),e=e.sibling}function tu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(tu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ka(n.default,n.share),n!=="none"&&(jr(e,a,n,null,!1)||Aa(e.child,!1))}e=e.sibling}}function rd(e,n){if(e.tag===30){var a=e.stateNode,o=e.memoizedProps,u=Va(o,a),f=ka(o.default,a.paired?o.share:o.enter);f!=="none"?jr(e,u,f,null,!1)?(tu(e),a.paired||n||io(e,o.onEnter)):Aa(e.child,!1):tu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)rd(e,n),e=e.sibling;else tu(e)}function od(e){if(Bi!==null&&Bi.size!==0){var n=Bi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var u=n.get(o);if(u!==void 0){var f=ka(a.default,a.share);if(f!=="none"&&(jr(e,o,f,null,!1)?(f=e.stateNode,u.paired=f,f.paired=u,io(e,a.onShare)):Aa(e.child,!1)),n.delete(o),n.size===0)break}}}od(e)}e=e.sibling}}}function ld(e){if(e.tag===30){var n=e.memoizedProps,a=Va(n,e.stateNode),o=Bi!==null?Bi.get(a):void 0,u=ka(n.default,o!==void 0?n.share:n.exit);u!=="none"&&(jr(e,a,u,null,!1)?o!==void 0?(u=e.stateNode,o.paired=u,u.paired=o,Bi.delete(a),io(e,n.onShare)):io(e,n.onExit):Aa(e.child,!1)),Bi!==null&&od(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ld(e),e=e.sibling;else Bi!==null&&od(e)}function Cv(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=Va(n,e.stateNode);n=ka(n.default,n.update),e.flags&=-5,n!=="none"&&jr(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Cv(e);e=e.sibling}}function cd(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Aa(e.child,!1))}cd(e)}e=e.sibling}}function eu(e){if(e.tag===30)e.stateNode.paired=null,Aa(e.child,!1),cd(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)eu(e),e=e.sibling;else cd(e)}function Dv(e){for(e=e.child;e!==null;)e.tag===30?Aa(e.child,!1):(e.subtreeFlags&33554432)!==0&&Dv(e),e=e.sibling}function ud(e,n,a,o,u,f,S){for(var R=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(f!==null&&Ai<f.length){var it=f[Ai],dt=Vd(z);(it.view||dt.view)&&(R=!0);var At;if(At=(e.flags&4)===0)if(dt.clip)At=!0;else{At=it.rect;var tt=dt.rect;At=At.y!==tt.y||At.x!==tt.x||At.height!==tt.height||At.width!==tt.width}At&&(e.flags|=4),dt.abs?dt=!it.abs:(it=it.rect,dt=dt.rect,dt=it.height!==dt.height||it.width!==dt.width),dt&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&w_(z,Ai===0?a:a+"_"+Ai,u),R&&(e.flags&4)!==0||(Ta===null&&(Ta=[]),Ta.push(z,Ai===0?o:o+"_"+Ai,n.memoizedProps)),Ai++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&S?e.flags|=n.flags&32:ud(e,n.child,a,o,u,f,S)&&(R=!0));n=n.sibling}return R}function Nv(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,o=e.stateNode,u=Va(a,o),f=ka(a.default,a.update),S;S=e.memoizedState,e.memoizedState=null,o=e;var R=e.child;Ai=0,u=ud(o,R,u,u,f,S,!1),(e.flags&4)!==0&&u&&io(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Nv(e);e=e.sibling}}var Zn=!1,$e=!1,wa=!1,fd=!1,Uv=typeof WeakSet=="function"?WeakSet:Set,jn=null,Ra=!1,Ml=!1,nu=!1,hd=!1;function qy(e,n,a){if(e=e.containerInfo,zd=po,e=I0(e),Jf(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else t:{o=(o=e.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var f=u.anchorOffset,S=u.focusNode;u=u.focusOffset;try{o.nodeType,S.nodeType}catch{o=null;break t}var R=0,z=-1,it=-1,dt=0,At=0,tt=e,ht=null;e:for(;;){for(var qt;tt!==o||f!==0&&tt.nodeType!==3||(z=R+f),tt!==S||u!==0&&tt.nodeType!==3||(it=R+u),tt.nodeType===3&&(R+=tt.nodeValue.length),(qt=tt.firstChild)!==null;)ht=tt,tt=qt;for(;;){if(tt===e)break e;if(ht===o&&++dt===f&&(z=R),ht===S&&++At===u&&(it=R),(qt=tt.nextSibling)!==null)break;tt=ht,ht=tt.parentNode}tt=qt}o=z===-1||it===-1?null:{start:z,end:it}}else o=null}o=o||{start:0,end:0}}else o=null;for(Fd={focusedElem:e,selectionRange:o},po=!1,a=(a&335544064)===a,jn=n,n=a?9270:1024;jn!==null;){if(e=jn,a&&(o=e.deletions,o!==null))for(f=0;f<o.length;f++)a&&ld(o[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&Av(e),iu(a);else{if(e.tag===22){if(o=e.alternate,e.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&ld(o),iu(a);continue}else if(o!==null&&o.memoizedState!==null){a&&Av(e),iu(a);continue}}o=e.child,(e.subtreeFlags&n)!==0&&o!==null?(o.return=e,jn=o):(a&&Cv(e),iu(a))}}Bi=null}function iu(e){for(;jn!==null;){var n=jn,a=e,o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&o!==null){a=void 0,u=o.memoizedProps,o=o.memoizedState;var f=n.stateNode;try{var S=hr(n.type,u);a=f.getSnapshotBeforeUpdate(S,o),f.__reactInternalSnapshotBeforeUpdate=a}catch(R){sn(n,n.return,R)}}break;case 3:if((u&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)Wd(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":Wd(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=Va(o.memoizedProps,o.stateNode),u=n.memoizedProps,u=ka(u.default,u.update),u!=="none"&&jr(o,a,u,o.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(o=n.sibling,o!==null){o.return=n.return,jn=o;break}jn=n.return}}function Lv(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:Ca(e,a),o&4&&xl(5,a);break;case 1:if(Ca(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(S){sn(a,a.return,S)}else{var u=hr(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(S){sn(a,a.return,S)}}o&64&&Mv(a),o&512&&Ea(a,a.return);break;case 3:if(Ca(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{ug(e,n)}catch(S){sn(a,a.return,S)}}break;case 27:n===null&&o&4&&Tv(a);case 26:case 5:Ca(e,a),n===null&&o&4&&nd(a),o&512&&Ea(a,a.return);break;case 12:Ca(e,a);break;case 31:Ca(e,a),o&4&&zv(e,a);break;case 13:Ca(e,a),o&4&&Fv(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=sb.bind(null,a),Hb(e,a))));break;case 22:if(o=a.memoizedState!==null||Zn,!o){var f=n!==null&&n.memoizedState!==null||$e;n=Zn,u=$e,Zn=o,($e=f)&&!u?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),ha(e,a,o)):Ca(e,a),Zn=n,$e=u}break;case 30:Ca(e,a),o&512&&Ea(a,a.return);break;case 7:o&512&&Ea(a,a.return);default:Ca(e,a)}}function dd(e,n){for(e=e.child;e!==null;)Ov(e,n),e=e.sibling}function Ov(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var u=e.stateNode,f=e.memoizedProps.style,S=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=S==null||typeof S=="boolean"?"":(""+S).trim()}}catch(z){sn(e,e.return,z)}pd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,xe=!0}catch(z){sn(e,e.return,z)}break;case 18:try{var R=e.stateNode;n?A_(R,!0):A_(e.stateNode,!1)}catch(z){sn(e,e.return,z)}break;case 22:case 23:e.memoizedState===null&&dd(e,n);break;default:dd(e,n)}}function pd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,o=n;switch(a.tag){case 4:Ov(a,o);break t;case 22:a.memoizedState===null&&pd(a,o);break t;default:pd(a,o)}}e=e.sibling}}function Pv(e){var n=e.alternate;n!==null&&(e.alternate=null,Pv(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Gt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var _n=null,wi=!1;function ua(e,n,a){for(a=a.child;a!==null;)Iv(e,n,a),a=a.sibling}function Iv(e,n,a){if(he&&typeof he.onCommitFiberUnmount=="function")try{he.onCommitFiberUnmount(ae,a)}catch{}switch(a.tag){case 26:$e||ii(a,n),ua(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!$e&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:$e||ii(a,n),Sl(a);var o=_n,u=wi;Ds(a.type)&&(_n=a.stateNode,wi=!1),ua(e,n,a),H_(a.stateNode,a.type,a.memoizedProps),_n=o,wi=u;break;case 5:$e||ii(a,n),Sl(a);case 6:if(a.tag===6&&Sl(a),o=_n,u=wi,_n=null,ua(e,n,a),_n=o,wi=u,_n!==null)if(wi)try{(_n.nodeType===9?_n.body:_n.nodeName==="HTML"?_n.ownerDocument.body:_n).removeChild(a.stateNode),xe=!0}catch(f){sn(a,n,f)}else try{_n.removeChild(a.stateNode),xe=!0}catch(f){sn(a,n,f)}break;case 18:_n!==null&&(wi?(e=_n,T_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),mo(e)):T_(_n,a.stateNode));break;case 4:o=_n,u=wi,_n=a.stateNode.containerInfo,wi=!0,ua(e,n,a),_n=o,wi=u;break;case 0:case 11:case 14:case 15:bs(2,a,n),$e||bs(4,a,n),ua(e,n,a);break;case 1:$e||(ii(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&yv(a,n,o)),ua(e,n,a);break;case 21:ua(e,n,a);break;case 22:$e=(o=$e)||a.memoizedState!==null,ua(e,n,a),$e=o;break;case 30:ii(a,n),ua(e,n,a);break;case 7:$e||ii(a,n),ua(e,n,a);break;default:ua(e,n,a)}}function zv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{mo(e)}catch(a){sn(n,n.return,a)}}}function Fv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{mo(e)}catch(a){sn(n,n.return,a)}}function Zy(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Uv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Uv),n;default:throw Error(s(435,e.tag))}}function au(e,n){var a=Zy(e);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=rb.bind(null,e,o);o.then(u,u)}})}function _i(e,n,a){var o=n.deletions;if(o!==null)for(var u=0;u<o.length;u++){var f=o[u],S=e,R=n,z=R;t:for(;z!==null;){switch(z.tag){case 27:if(Ds(z.type)){_n=z.stateNode,wi=!1;break t}break;case 5:_n=z.stateNode,wi=!1;break t;case 3:case 4:_n=z.stateNode.containerInfo,wi=!0;break t}z=z.return}if(_n===null)throw Error(s(160));Iv(S,R,f),_n=null,wi=!1,S=f.alternate,S!==null&&(S.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Bv(n,e,a),n=n.sibling}var fa=null;function Bv(e,n,a){var o=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(o=e.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var S=o[f];S.ref.impl=S.nextImpl}_i(n,e,a),xi(e),u&4&&(bs(3,e,e.return),xl(3,e),bs(5,e,e.return));break;case 1:_i(n,e,a),xi(e),u&512&&($e||o===null||ii(o,o.return)),u&64&&Zn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=fa,_i(n,e,a),xi(e),u&512&&($e||o===null||ii(o,o.return)),u&4)if(u=o!==null?o.memoizedState:null,a=e.memoizedState,o===null)if(a===null)if(e.stateNode===null)if(Zn)e.stateNode=y_(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":o=u.getElementsByTagName("title")[0],(!o||o[Ht]||o[wn]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=u.createElement(n),u.head.insertBefore(o,u.querySelector("head > title"))),ai(o,n,a),o[wn]=e,Wt(o),n=o;break t;case"link":if(f=Y_("link","href",u).get(n+(a.href||""))){for(S=0;S<f.length;S++)if(o=f[S],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(S,1);break e}}o=u.createElement(n),ai(o,n,a),u.head.appendChild(o);break;case"meta":if(f=Y_("meta","content",u).get(n+(a.content||""))){for(S=0;S<f.length;S++)if(o=f[S],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(S,1);break e}}o=u.createElement(n),ai(o,n,a),u.head.appendChild(o);break;default:throw Error(s(468,n))}o[wn]=e,Wt(o),n=o}e.stateNode=n}else Zn||Jd(f,e.type,e.stateNode);else e.stateNode=W_(f,a,e.memoizedProps);else u!==a?(u===null?(n=o.stateNode,n===null||$e||n.parentNode.removeChild(n)):u.count--,a===null?Zn||Jd(f,e.type,e.stateNode):W_(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&id(e,e.memoizedProps,o.memoizedProps);break;case 27:_i(n,e,a),xi(e),u&512&&($e||o===null||ii(o,o.return)),o!==null&&u&4&&id(e,e.memoizedProps,o.memoizedProps);break;case 5:if(f=wa,wa=!1,_i(n,e,a),wa=f,xi(e),u&512&&($e||o===null||ii(o,o.return)),e.flags&32){n=e.stateNode;try{Nr(n,""),xe=!0}catch(dt){sn(e,e.return,dt)}}u&4&&e.stateNode!=null&&(n=e.memoizedProps,id(e,n,o!==null?o.memoizedProps:n)),u&1024&&(fd=!0);break;case 6:if(_i(n,e,a),xi(e),u&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,xe=!0}catch(dt){sn(e,e.return,dt)}}break;case 3:if(xe=!1,xu=null,f=fa,fa=Dl(n.containerInfo),_i(n,e,a),fa=f,xi(e),u&4&&o!==null&&o.memoizedState.isDehydrated)try{mo(n.containerInfo)}catch(dt){sn(e,e.return,dt)}fd&&(fd=!1,Hv(e)),xe=!1;break;case 4:u=wa,wa=Zn,o=Qs(),f=fa,fa=Dl(e.stateNode.containerInfo),_i(n,e,a),xi(e),fa=f,xe&&Ml&&(nu=!0),xe=o,wa=u;break;case 12:_i(n,e,a),xi(e);break;case 31:_i(n,e,a),xi(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,au(e,n)));break;case 13:_i(n,e,a),xi(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(ou=pt()),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,au(e,n)));break;case 22:f=e.memoizedState!==null,S=o!==null&&o.memoizedState!==null;var R=Zn,z=$e,it=wa;Zn=R||f,wa=it||f,$e=z||S,_i(n,e,a),$e=z,wa=it,Zn=R,xi(e),u&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||o===null||S||Zn||$e||(n=S||$e,a=Zn,o=$e,Zn=f||Zn,$e=n,Es(e,2),Zn=a,$e=o),!f&&wa||dd(e,f)),u&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,au(e,a))));break;case 19:_i(n,e,a),xi(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,au(e,n)));break;case 30:u&512&&($e||o===null||ii(o,o.return)),u=Qs(),f=Ml,S=(a&335544064)===a,R=e.memoizedProps,Ml=S&&ka(R.default,R.update)!=="none",_i(n,e,a),xi(e),S&&o!==null&&xe&&(e.flags|=4),Ml=f,xe=u;break;case 21:break;case 7:u&512&&($e||o===null||ii(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=e);default:_i(n,e,a),xi(e)}}function xi(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if(Ev(o)){a=o;break}o=o.return}o=null;for(var u=e.return;u!==null;){if(ed(u)){var f=u.stateNode;o===null?o=[f]:o.push(f)}if(td(u))break;u=u.return}var S=o;if(a==null)throw Error(s(160));switch(a.tag){case 27:var R=a.stateNode,z=ad(e);Jc(e,z,R,S);break;case 5:var it=a.stateNode;a.flags&32&&(Nr(it,""),a.flags&=-33);var dt=ad(e);Jc(e,dt,it,S);break;case 3:case 4:var At=a.stateNode.containerInfo,tt=ad(e);sd(e,tt,At,S);break;default:throw Error(s(161))}}catch(ht){sn(e,e.return,ht)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Hv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Hv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,po=!0,n.reset(),po=!1),e=e.sibling}}function Kr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Gv(n,e),n=n.sibling;else Nv(n)}function Gv(e,n){var a=e.alternate;if(a===null)rd(e,!1);else switch(e.tag){case 3:if(hd=Ra=!1,wv(),Kr(n,e),!Ra&&!nu){if(e=Ta,e!==null)for(var o=0;o<e.length;o+=3){a=e[o];var u=e[o+1];R_(a,e[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),hd=!0}Ta=null;break;case 5:Kr(n,e);break;case 4:o=Ra,Ra=!1,Kr(n,e),Ra&&(nu=!0),Ra=o;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?rd(e,!1):Kr(n,e));break;case 30:o=Ra,u=wv(),Ra=!1,Kr(n,e),Ra&&(e.flags|=4);var f=e.memoizedProps,S=e.stateNode;n=Va(f,S),S=Va(a.memoizedProps,S);var R=ka(f.default,f.update);R==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,Ai=0,n=ud(e,a,n,S,R,f,!0),Ai!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(io(e,e.memoizedProps.onUpdate),Ta=u):u!==null&&(u.push.apply(u,Ta),Ta=u),Ra=(e.flags&32)!==0?!0:o;break;default:Kr(n,e)}}function Ca(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Lv(e,n.alternate,n),n=n.sibling}function Es(e,n){for(e=e.child;e!==null;){var a=e,o=n;switch(a.tag){case 0:case 11:case 14:case 15:bs(4,a,a.return),Es(a,o);break;case 1:ii(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&yv(a,a.return,u),Es(a,o);break;case 27:(o&2)!==0&&H_(a.stateNode,a.type,a.memoizedProps);case 5:ii(a,a.return),a.tag!==5&&a.tag!==27||Sl(a),Es(a,o);break;case 6:Sl(a);break;case 26:ii(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||$e||u.parentNode.removeChild(u),Es(a,o);break;case 22:a.memoizedState===null&&Es(a,o);break;case 30:ii(a,a.return),Es(a,o);break;case 7:ii(a,a.return);default:Es(a,o)}e=e.sibling}}function ha(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,u=e,f=n,S=f.flags,R=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:ha(u,f,a),xl(4,f);break;case 1:if(ha(u,f,a),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(dt){sn(o,o.return,dt)}if(o=f,u=o.updateQueue,u!==null){var z=o.stateNode;try{var it=u.shared.hiddenCallbacks;if(it!==null)for(u.shared.hiddenCallbacks=null,u=0;u<it.length;u++)cg(it[u],z)}catch(dt){sn(o,o.return,dt)}}R&&S&64&&Mv(f),Ea(f,f.return);break;case 27:(a&2)!==0&&Tv(f);case 5:f.tag!==5&&f.tag!==27||bv(f),ha(u,f,a),R&&o===null&&S&4&&nd(f),Ea(f,f.return);break;case 6:bv(f);break;case 26:z=f.stateNode,f.memoizedState!==null||z===null||Zn||Jd(Dl(z.ownerDocument),f.type,z),ha(u,f,a),R&&o===null&&S&4&&nd(f),Ea(f,f.return);break;case 12:ha(u,f,a);break;case 31:ha(u,f,a),R&&S&4&&zv(u,f);break;case 13:ha(u,f,a),R&&S&4&&Fv(u,f);break;case 22:f.memoizedState===null&&ha(u,f,a),Ea(f,f.return);break;case 30:ha(u,f,a),Ea(f,f.return);break;case 7:Ea(f,f.return);default:ha(u,f,a)}n=n.sibling}}function md(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&rl(a))}function gd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&rl(e))}function na(e,n,a,o){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)Vv(e,n,a,o),n=n.sibling;else u&&Dv(n)}function Vv(e,n,a,o){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&eu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:na(e,n,a,o),f&2048&&xl(9,n);break;case 1:na(e,n,a,o);break;case 3:na(e,n,a,o),u&&hd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&rl(f)));break;case 12:if(f&2048){na(e,n,a,o),f=n.stateNode;try{var S=n.memoizedProps,R=S.id,z=S.onPostCommit;typeof z=="function"&&z(R,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(it){sn(n,n.return,it)}}else na(e,n,a,o);break;case 31:na(e,n,a,o);break;case 13:na(e,n,a,o);break;case 23:break;case 22:S=n.stateNode,R=n.alternate,n.memoizedState!==null?(u&&R!==null&&R.memoizedState===null&&eu(R),S._visibility&2?na(e,n,a,o):yl(e,n)):(u&&R!==null&&R.memoizedState!==null&&eu(n),S._visibility&2?na(e,n,a,o):(S._visibility|=2,Qr(e,n,a,o,(n.subtreeFlags&10256)!==0||!1))),f&2048&&md(R,n);break;case 24:na(e,n,a,o),f&2048&&gd(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Aa(f.child,!0),Aa(n.child,!0))),na(e,n,a,o);break;default:na(e,n,a,o)}}function Qr(e,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,S=n,R=a,z=o,it=S.flags;switch(S.tag){case 0:case 11:case 15:Qr(f,S,R,z,u),xl(8,S);break;case 23:break;case 22:var dt=S.stateNode;S.memoizedState!==null?dt._visibility&2?Qr(f,S,R,z,u):yl(f,S):(dt._visibility|=2,Qr(f,S,R,z,u)),u&&it&2048&&md(S.alternate,S);break;case 24:Qr(f,S,R,z,u),u&&it&2048&&gd(S.alternate,S);break;default:Qr(f,S,R,z,u)}n=n.sibling}}function yl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,u=o.flags;switch(o.tag){case 22:yl(a,o),u&2048&&md(o.alternate,o);break;case 24:yl(a,o),u&2048&&gd(o.alternate,o);break;default:yl(a,o)}n=n.sibling}}var dr=8192;function pr(e,n,a){if(e.subtreeFlags&dr)for(e=e.child;e!==null;)kv(e,n,a),e=e.sibling}function kv(e,n,a){switch(e.tag){case 26:pr(e,n,a),e.flags&dr&&(e.memoizedState!==null?t1(a,fa,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&K_(a,e)));break;case 5:pr(e,n,a),e.flags&dr&&(e=e.stateNode,(n&335544128)===n&&K_(a,e));break;case 3:case 4:var o=fa;fa=Dl(e.stateNode.containerInfo),pr(e,n,a),fa=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=dr,dr=16777216,pr(e,n,a),dr=o):pr(e,n,a));break;case 30:if((e.flags&dr)!==0&&(o=e.memoizedProps.name,o!=null&&o!=="auto")){var u=e.stateNode;u.paired=null,Bi===null&&(Bi=new Map),Bi.set(o,u)}pr(e,n,a);break;default:pr(e,n,a)}}function Xv(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function bl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];jn=o,Yv(o,e)}Xv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Wv(e),e=e.sibling}function Wv(e){switch(e.tag){case 0:case 11:case 15:bl(e),e.flags&2048&&bs(9,e,e.return);break;case 3:bl(e);break;case 12:bl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,su(e)):bl(e);break;default:bl(e)}}function su(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];jn=o,Yv(o,e)}Xv(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:bs(8,n,n.return),su(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,su(n));break;default:su(n)}e=e.sibling}}function Yv(e,n){for(;jn!==null;){var a=jn;switch(a.tag){case 0:case 11:case 15:bs(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:rl(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,jn=o;else t:for(a=e;jn!==null;){o=jn;var u=o.sibling,f=o.return;if(Pv(o),o===a){jn=null;break t}if(u!==null){u.return=f,jn=u;break t}jn=f}}}var jy={getCacheForType:function(e){var n=ti(On),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return ti(On).controller.signal}},Ky=typeof WeakMap=="function"?WeakMap:Map,Ke=0,fn=null,Ie=null,Ge=0,an=0,Hi=null,Ts=!1,Jr=!1,vd=!1,Ja=0,Dn=0,As=0,mr=0,ru=0,Gi=0,$r=0,El=null,Ri=null,_d=!1,ou=0,qv=0,lu=1/0,cu=null,ws=null,bn=0,da=null,gr=null,Da=0,xd=0,Sd=null,Zv=null,to=null,eo=null,no=null,Tl=0,uu=null;function Vi(){return(Ke&2)!==0&&Ge!==0?Ge&-Ge:St.T!==null?Dd():la()}function jv(){if(Gi===0)if((Ge&536870912)===0||Oe){var e=mi;mi<<=1,(mi&3932160)===0&&(mi=262144),Gi=e}else Gi=536870912;return e=ei.current,e!==null&&(e.flags|=32),Gi}function io(e,n){if(n!=null){var a=e.stateNode,o=a.ref;o===null&&(o=a.ref=C_(Va(e.memoizedProps,a))),eo===null&&(eo=[]),eo.push(n.bind(null,o))}}function Ci(e,n,a){(e===fn&&(an===2||an===9)||e.cancelPendingCommit!==null)&&(ao(e,0),Rs(e,Ge,Gi,!1)),cn(e,a),((Ke&2)===0||e!==fn)&&(e===fn&&((Ke&2)===0&&(mr|=a),Dn===4&&Rs(e,Ge,Gi,!1)),Na(e))}function Kv(e,n,a){if((Ke&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&e.expiredLanes)===0||ot(e,n),u=o?$y(e,n):yd(e,n,!0),f=o;do{if(u===0){Jr&&!o&&Rs(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!Qy(a)){u=yd(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var S=0;else S=e.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;t:{var R=e;u=El;var z=R.current.memoizedState.isDehydrated;if(z&&(ao(R,S).flags|=256),S=yd(R,S,!1),S!==2&&S!==6){if(vd&&!z){R.errorRecoveryDisabledLanes|=f,mr|=f,u=4;break t}f=Ri,Ri=u,f!==null&&(Ri===null?Ri=f:Ri.push.apply(Ri,f))}u=S}if(f=!1,u!==2)continue}}if(u===1){ao(e,0),Rs(e,n,0,!0);break}t:{switch(o=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Rs(o,n,Gi,!Ts);break t;case 2:Ri=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=ou+300-pt(),10<u)){if(Rs(o,n,Gi,!Ts),Pi(o,0,!0)!==0)break t;Da=n,o.timeoutHandle=Gd(Qv.bind(null,o,a,Ri,cu,_d,n,Gi,mr,$r,Ts,f,"Throttled",-0,0),u);break t}Qv(o,a,Ri,cu,_d,n,Gi,mr,$r,Ts,f,null,-0,0)}}break}while(!0);Na(e)}function Qv(e,n,a,o,u,f,S,R,z,it,dt,At,tt,ht){e.timeoutHandle=-1;var qt=n.subtreeFlags,re=(f&335544064)===f;if(At=null,(re||qt&8192||(qt&16785408)===16785408)&&(At={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ma},Bi=null,kv(n,f,At),re&&(qt=At,re=e.containerInfo,re=(re.nodeType===9?re:re.ownerDocument).__reactViewTransition,re!=null&&(qt.count++,qt.waitingForViewTransition=!0,qt=Ll.bind(qt),re.finished.then(qt,qt))),qt=(f&62914560)===f?ou-pt():(f&4194048)===f?qv-pt():0,qt=e1(At,qt),qt!==null)){Da=f,e.cancelPendingCommit=qt(s_.bind(null,e,n,f,a,o,u,S,R,z,it,dt,At,null,tt,ht)),Rs(e,f,S,!it);return}s_(e,n,f,a,o,u,S,R,z,it,dt,At)}function Qy(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],f=u.getSnapshot;u=u.value;try{if(!zi(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Rs(e,n,a,o){n=Bt(e,n),n&=~ru,n&=~mr,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var u=n;0<u;){var f=31-Qt(u),S=1<<f;o[f]=-1,u&=~S}a!==0&&en(e,a,n)}function fu(){return(Ke&6)===0?(Al(0),!1):!0}function Md(){if(Ie!==null){if(an===0)var e=Ie.return;else e=Ie,Ya=ir=null,Ch(e),Xr=null,cl=0,e=Ie;for(;e!==null;)Sv(e.alternate,e),e=e.return;Ie=null}}function ao(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,Mb(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Da=0,Md(),fn=e,Ie=a=Xa(e.current,null),Ge=n,an=0,Hi=null,Ts=!1,Jr=ot(e,n),vd=!1,$r=Gi=ru=mr=As=Dn=0,Ri=El=null,_d=!1,Ja=Bt(e,n),xc(),a}function Jv(e,n){Ce=null,St.H=Xc,n===kr||n===Dc?(n=sg(),an=3):n===gh?(n=sg(),an=4):an=n===Xh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Hi=n,Ie===null&&(Dn=1,Wc(e,Ji(n,e.current)))}function $v(){var e=ei.current;return e===null?!0:(Ge&4194048)===Ge?ci===null:(Ge&62914560)===Ge||(Ge&536870912)!==0?e===ci:!1}function t_(){var e=St.H;return St.H=Xc,e===null?Xc:e}function e_(){var e=St.A;return St.A=jy,e}function hu(){Dn=4,Ts||(Ge&4194048)!==Ge&&ei.current!==null||(Jr=!0),(As&134217727)===0&&(mr&134217727)===0||fn===null||Rs(fn,Ge,Gi,!1)}function yd(e,n,a){var o=Ke;Ke|=2;var u=t_(),f=e_();(fn!==e||Ge!==n)&&(cu=null,ao(e,n)),n=!1;var S=Dn;t:do try{if(an!==0&&Ie!==null){var R=Ie,z=Hi;switch(an){case 8:Md(),S=6;break t;case 3:case 2:case 9:case 6:ei.current===null&&(n=!0);var it=an;if(an=0,Hi=null,so(e,R,z,it),a&&Jr){S=0;break t}break;default:it=an,an=0,Hi=null,so(e,R,z,it)}}Jy(),S=Dn;break}catch(dt){Jv(e,dt)}while(!0);return n&&e.shellSuspendCounter++,Ya=ir=null,Ke=o,St.H=u,St.A=f,Ie===null&&(fn=null,Ge=0,xc()),S}function Jy(){for(;Ie!==null;)n_(Ie)}function $y(e,n){var a=Ke;Ke|=2;var o=t_(),u=e_();fn!==e||Ge!==n?(cu=null,lu=pt()+500,ao(e,n)):Jr=ot(e,n);t:do try{if(an!==0&&Ie!==null){n=Ie;var f=Hi;e:switch(an){case 1:an=0,Hi=null,so(e,n,f,1);break;case 2:case 9:if(ig(f)){an=0,Hi=null,i_(n);break}n=function(){an!==2&&an!==9||fn!==e||(an=7),Na(e)},f.then(n,n);break t;case 3:an=7;break t;case 4:an=5;break t;case 7:ig(f)?(an=0,Hi=null,i_(n)):(an=0,Hi=null,so(e,n,f,7));break;case 5:var S=null;switch(Ie.tag){case 26:S=Ie.memoizedState;case 5:case 27:var R=Ie;if(S?Z_(S):R.stateNode.complete){an=0,Hi=null;var z=R.sibling;if(z!==null)Ie=z;else{var it=R.return;it!==null?(Ie=it,du(it)):Ie=null}break e}}an=0,Hi=null,so(e,n,f,5);break;case 6:an=0,Hi=null,so(e,n,f,6);break;case 8:Md(),Dn=6;break t;default:throw Error(s(462))}}tb();break}catch(dt){Jv(e,dt)}while(!0);return Ya=ir=null,St.H=o,St.A=u,Ke=a,Ie!==null?0:(fn=null,Ge=0,xc(),Dn)}function tb(){for(;Ie!==null&&!Pt();)n_(Ie)}function n_(e){var n=_v(e.alternate,e,Ja);e.memoizedProps=e.pendingProps,n===null?du(e):Ie=n}function i_(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=fv(a,n,n.pendingProps,n.type,void 0,Ge);break;case 11:n=fv(a,n,n.pendingProps,n.type.render,n.ref,Ge);break;case 5:Ch(n);var o=n;o===qn&&(Oe?(Tc(o),o.tag===5&&o.stateNode!=null&&(hn=o.stateNode)):(Tc(o),Oe=!0));default:Sv(a,n),n=Ie=Y0(n,Ja),n=_v(a,n,Ja)}e.memoizedProps=e.pendingProps,n===null?du(e):Ie=n}function so(e,n,a,o){Ya=ir=null,Ch(n),Xr=null,cl=0;var u=n.return;try{if(Gy(e,u,n,a,Ge)){Dn=1,Wc(e,Ji(a,e.current)),Ie=null;return}}catch(f){if(u!==null)throw Ie=u,f;Dn=1,Wc(e,Ji(a,e.current)),Ie=null;return}n.flags&32768?(Oe||o===1?e=!0:Jr||(Ge&536870912)!==0?e=!1:(Ts=e=!0,(o===2||o===9||o===3||o===6)&&(o=ei.current,o!==null&&o.tag===13&&(o.flags|=16384))),a_(n,e)):du(n)}function du(e){var n=e;do{if((n.flags&32768)!==0){a_(n,Ts);return}e=n.return;var a=Wy(n.alternate,n,Ja);if(a!==null){Ie=a;return}if(n=n.sibling,n!==null){Ie=n;return}Ie=n=e}while(n!==null);Dn===0&&(Dn=5)}function a_(e,n){do{var a=Yy(e.alternate,e);if(a!==null){a.flags&=32767,Ie=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Ie=e;return}Ie=e=a}while(e!==null);Dn=6,Ie=null}function s_(e,n,a,o,u,f,S,R,z,it,dt,At){e.cancelPendingCommit=null;do pu();while(bn!==0);if((Ke&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===fn&&(Ie=fn=null,Ge=0),gr=n,da=e,Da=a,Sd=u,Zv=o,eb(e,n,a,S,R,z,At)}}function eb(e,n,a,o,u,f,S){var R=n.lanes|n.childLanes;if(xd=R,R|=ih,An(e,a,R,o,u,f),eo=null,(a&335544064)===a?(no=Cy(e),o=10262):(no=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(e.callbackNode=null,e.callbackPriority=0,ob(mt,function(){return Ad(),null})):(e.callbackNode=null,e.callbackPriority=0),$c=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=St.T,St.T=null,u=Nt.p,Nt.p=2,f=Ke,Ke|=4;try{qy(e,n,a)}finally{Ke=f,Nt.p=u,St.T=o}}bn=1,$c?to=wb(S,e.containerInfo,no,bd,Ed,ib,Td,Ad,nb):(bd(),Ed(),Td())}function nb(e){if(bn!==0){var n=da.onRecoverableError;n(e,{componentStack:null})}}function ib(){bn===3&&(bn=0,Gv(gr,da),bn=4)}function bd(){if(bn===1){bn=0;var e=da,n=gr,a=Da,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=St.T,St.T=null;var u=Nt.p;Nt.p=2;var f=Ke;Ke|=4;try{Ml=nu=!1,Bv(n,e,a),a=Fd;var S=I0(e.containerInfo),R=a.focusedElem,z=a.selectionRange;if(S!==R&&R&&R.ownerDocument&&P0(R.ownerDocument.documentElement,R)){if(z!==null&&Jf(R)){var it=z.start,dt=z.end;if(dt===void 0&&(dt=it),"selectionStart"in R)R.selectionStart=it,R.selectionEnd=Math.min(dt,R.value.length);else{var At=R.ownerDocument||document,tt=At&&At.defaultView||window;if(tt.getSelection){var ht=tt.getSelection(),qt=R.textContent.length,re=Math.min(z.start,qt),De=z.end===void 0?re:Math.min(z.end,qt);!ht.extend&&re>De&&(S=De,De=re,re=S);var nt=O0(R,re),q=O0(R,De);if(nt&&q&&(ht.rangeCount!==1||ht.anchorNode!==nt.node||ht.anchorOffset!==nt.offset||ht.focusNode!==q.node||ht.focusOffset!==q.offset)){var lt=At.createRange();lt.setStart(nt.node,nt.offset),ht.removeAllRanges(),re>De?(ht.addRange(lt),ht.extend(q.node,q.offset)):(lt.setEnd(q.node,q.offset),ht.addRange(lt))}}}}for(At=[],ht=R;ht=ht.parentNode;)ht.nodeType===1&&At.push({element:ht,left:ht.scrollLeft,top:ht.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<At.length;R++){var Et=At[R];Et.element.scrollLeft=Et.left,Et.element.scrollTop=Et.top}}po=!!zd,Fd=zd=null}finally{Ke=f,Nt.p=u,St.T=o}}e.current=n,bn=2}}function Ed(){if(bn===2){bn=0;var e=da,n=gr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=St.T,St.T=null;var o=Nt.p;Nt.p=2;var u=Ke;Ke|=4;try{Lv(e,n.alternate,n)}finally{Ke=u,Nt.p=o,St.T=a}}bn=3}}function Td(){if(bn===4||bn===3){bn=0;var e=to;to=null,Xt();var n=da,a=gr,o=Da,u=Zv,f=(o&335544064)===o?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?bn=5:(bn=0,gr=da=null,r_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(ws=null),yi(o),a=a.stateNode,he&&typeof he.onCommitFiberRoot=="function")try{he.onCommitFiberRoot(ae,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=St.T,f=Nt.p,Nt.p=2,St.T=null;try{for(var S=n.onRecoverableError,R=0;R<u.length;R++){var z=u[R];S(z.value,{componentStack:z.stack})}}finally{St.T=a,Nt.p=f}}if(u=eo,S=no,no=null,u!==null&&(eo=null,S===null&&(S=[]),e!==null))for(z=0;z<u.length;z++)a=(0,u[z])(S),a!==void 0&&e.finished.finally(a);(Da&3)!==0&&pu(),Na(n),f=n.pendingLanes,(o&261930)!==0&&(f&42)!==0?n===uu?Tl++:(Tl=0,uu=n):(Tl=0,uu=null),Al(0)}}function r_(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,rl(n)))}function pu(){return to!==null&&(to.skipTransition(),to=null),bd(),Ed(),Td(),Ad()}function Ad(){if(bn!==5)return!1;var e=da,n=xd;xd=0;var a=yi(Da),o=St.T,u=Nt.p;try{Nt.p=32>a?32:a,St.T=null,a=Sd,Sd=null;var f=da,S=Da;if(bn=0,gr=da=null,Da=0,(Ke&6)!==0)throw Error(s(331));var R=Ke;if(Ke|=4,Wv(f.current),Vv(f,f.current,S,a),Ke=R,Al(0,!1),he&&typeof he.onPostCommitFiberRoot=="function")try{he.onPostCommitFiberRoot(ae,f)}catch{}return!0}finally{Nt.p=u,St.T=o,r_(e,n)}}function o_(e,n,a){n=Ji(a,n),n=kh(e.stateNode,n,2),e=xs(e,n,2),e!==null&&(cn(e,2),Na(e))}function sn(e,n,a){if(e.tag===3)o_(e,e,a);else for(;n!==null;){if(n.tag===3){o_(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(ws===null||!ws.has(o))){e=Ji(a,e),a=iv(2),o=xs(n,a,2),o!==null&&(av(a,o,n,e),cn(o,2),Na(o));break}}n=n.return}}function wd(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new Ky;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(vd=!0,u.add(a),e=ab.bind(null,e,n,a),n.then(e,e))}function ab(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,fn===e&&(Ge&a)===a&&((Dn===4||Dn===3&&(Ge&62914560)===Ge&&300>pt()-ou)&&(Ke&2)===0?ao(e,0):ru|=a,$r===Ge&&($r=0)),Na(e)}function l_(e,n){n===0&&(n=le()),e=tr(e,n),e!==null&&(cn(e,n),Na(e))}function sb(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),l_(e,a)}function rb(e,n){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),l_(e,a)}function ob(e,n){return Rt(e,n)}var ro=null,oo=null,Rd=!1,mu=!1,Cd=!1,Cs=0;function Na(e){e!==oo&&e.next===null&&(oo===null?ro=oo=e:oo=oo.next=e),mu=!0,Rd||(Rd=!0,cb())}function Al(e,n){if(!Cd&&mu){Cd=!0;do for(var a=!1,o=ro;o!==null;){if(e!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var S=o.suspendedLanes,R=o.pingedLanes;f=(1<<31-Qt(42|e)+1)-1,f&=u&~(S&~R),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,h_(o,f))}else f=Ge,f=Pi(o,o===fn?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||ot(o,f)||(a=!0,h_(o,f));o=o.next}while(a);Cd=!1}}function lb(){c_()}function c_(){mu=Rd=!1;var e=0;Cs!==0&&Sb()&&(e=Cs);for(var n=pt(),a=null,o=ro;o!==null;){var u=o.next,f=u_(o,n);f===0?(o.next=null,a===null?ro=u:a.next=u,u===null&&(oo=a)):(a=o,(e!==0||(f&3)!==0)&&(mu=!0)),o=u}bn!==0&&bn!==5||Al(e),Cs!==0&&(Cs=0)}function u_(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var S=31-Qt(f),R=1<<S,z=u[S];z===-1?((R&a)===0||(R&o)!==0)&&(u[S]=Ot(R,n)):z<=n&&(e.expiredLanes|=R),f&=~R}if(n=fn,a=Ge,a=Pi(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&(an===2||an===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&Tt(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||ot(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&Tt(o),yi(a)){case 2:case 8:a=H;break;case 32:a=mt;break;case 268435456:a=It;break;default:a=mt}return o=f_.bind(null,e),a=Rt(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&Tt(o),e.callbackPriority=2,e.callbackNode=null,2}function f_(e,n){if(bn!==0&&bn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(pu()&&e.callbackNode!==a)return null;var o=Ge;return o=Pi(e,e===fn?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(Kv(e,o,n),u_(e,pt()),e.callbackNode!=null&&e.callbackNode===a?f_.bind(null,e):null)}function h_(e,n){if(pu())return null;Kv(e,n,!0)}function cb(){yb(function(){(Ke&6)!==0?Rt(zt,lb):c_()})}function Dd(){if(Cs===0){var e=rr;e===0&&(e=mn,mn<<=1,(mn&261888)===0&&(mn=256)),Cs=e}return Cs}function d_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:fc(e)}function ub(e,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var f=d_((u[$n]||null).action),S=o.submitter;S&&(n=(n=S[$n]||null)?d_(n.formAction):S.getAttribute("formAction"),n!==null&&(f=n,S=null));var R=new mc("action","action",null,o,u);e.push({event:R,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Cs!==0){var z=new FormData(u,S);Fh(a,{pending:!0,data:z,method:u.method,action:f},null,z)}}else typeof f=="function"&&(R.preventDefault(),z=new FormData(u,S),Fh(a,{pending:!0,data:z,method:u.method,action:f},f,z))},currentTarget:u}]})}}for(var Nd=0;Nd<nh.length;Nd++){var Ud=nh[Nd],fb=Ud.toLowerCase(),hb=Ud[0].toUpperCase()+Ud.slice(1);ca(fb,"on"+hb)}ca(B0,"onAnimationEnd"),ca(H0,"onAnimationIteration"),ca(G0,"onAnimationStart"),ca("dblclick","onDoubleClick"),ca("focusin","onFocus"),ca("focusout","onBlur"),ca(My,"onTransitionRun"),ca(yy,"onTransitionStart"),ca(by,"onTransitionCancel"),ca(V0,"onTransitionEnd"),yn("onMouseEnter",["mouseout","mouseover"]),yn("onMouseLeave",["mouseout","mouseover"]),yn("onPointerEnter",["pointerout","pointerover"]),yn("onPointerLeave",["pointerout","pointerover"]),Xe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Xe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Xe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Xe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Xe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Xe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),db=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wl));function p_(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],u=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var S=o.length-1;0<=S;S--){var R=o[S],z=R.instance,it=R.currentTarget;if(R=R.listener,z!==f&&u.isPropagationStopped())break t;f=R,u.currentTarget=it;try{f(u)}catch(dt){_c(dt)}u.currentTarget=null,f=z}else for(S=0;S<o.length;S++){if(R=o[S],z=R.instance,it=R.currentTarget,R=R.listener,z!==f&&u.isPropagationStopped())break t;f=R,u.currentTarget=it;try{f(u)}catch(dt){_c(dt)}u.currentTarget=null,f=z}}}}function ze(e,n){var a=n[Y];a===void 0&&(a=n[Y]=new Set);var o=e+"__bubble";a.has(o)||(m_(n,e,2,!1),a.add(o))}function Ld(e,n,a){var o=0;n&&(o|=4),m_(a,e,o,n)}var gu="_reactListening"+Math.random().toString(36).slice(2);function Od(e){if(!e[gu]){e[gu]=!0,Mn.forEach(function(a){a!=="selectionchange"&&(db.has(a)||Ld(a,!1,e),Ld(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[gu]||(n[gu]=!0,Ld("selectionchange",!1,n))}}function m_(e,n,a,o){switch(ax(n)){case 2:var u=s1;break;case 8:u=r1;break;default:u=tp}a=u.bind(null,n,a,e),u=void 0,!Vf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Pd(e,n,a,o,u){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var S=o.tag;if(S===3||S===4){var R=o.stateNode.containerInfo;if(R===u)break;if(S===4)for(S=o.return;S!==null;){var z=S.tag;if((z===3||z===4)&&S.stateNode.containerInfo===u)return;S=S.return}for(;R!==null;){if(S=Yt(R),S===null)return;if(z=S.tag,z===5||z===6||z===26||z===27){o=f=S;continue t}R=R.parentNode}}o=o.return}m0(function(){var it=f,dt=Hf(a),At=[];t:{var tt=k0.get(e);if(tt!==void 0){var ht=mc,qt=e;switch(e){case"keypress":if(dc(a)===0)break t;case"keydown":case"keyup":ht=QM;break;case"focusin":qt="focus",ht=Yf;break;case"focusout":qt="blur",ht=Yf;break;case"beforeblur":case"afterblur":ht=Yf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ht=_0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ht=BM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ht=ny;break;case B0:case H0:case G0:ht=VM;break;case V0:ht=ay;break;case"scroll":case"scrollend":ht=zM;break;case"wheel":ht=ry;break;case"copy":case"cut":case"paste":ht=XM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ht=S0;break;case"submit":ht=ty;break;case"toggle":case"beforetoggle":ht=ly}var re=(n&4)!==0,De=!re&&(e==="scroll"||e==="scrollend"),nt=re?tt!==null?tt+"Capture":null:tt;re=[];for(var q=it,lt;q!==null;){var Et=q;if(lt=Et.stateNode,Et=Et.tag,Et!==5&&Et!==26&&Et!==27||lt===null||nt===null||(Et=jo(q,nt),Et!=null&&re.push(Rl(q,Et,lt))),De)break;q=q.return}0<re.length&&(tt=new ht(tt,qt,null,a,dt),At.push({event:tt,listeners:re}))}}if((n&7)===0){t:{if(ht=e==="mouseover"||e==="pointerover",tt=e==="mouseout"||e==="pointerout",ht&&a!==Bf&&(qt=a.relatedTarget||a.fromElement)&&(Yt(qt)||qt[C]))break t;(tt||ht)&&(qt=dt.window===dt?dt:(ht=dt.ownerDocument)?ht.defaultView||ht.parentWindow:window,tt?(ht=a.relatedTarget||a.toElement,tt=it,ht=ht?Yt(ht):null,ht!==null&&(De=c(ht),re=ht.tag,ht!==De||re!==5&&re!==27&&re!==6)&&(ht=null)):(tt=null,ht=it),tt!==ht&&(re=_0,Et="onMouseLeave",nt="onMouseEnter",q="mouse",(e==="pointerout"||e==="pointerover")&&(re=S0,Et="onPointerLeave",nt="onPointerEnter",q="pointer"),De=tt==null?qt:ve(tt),lt=ht==null?qt:ve(ht),qt=new re(Et,q+"leave",tt,a,dt),qt.target=De,qt.relatedTarget=lt,Et=null,Yt(dt)===it&&(re=new re(nt,q+"enter",ht,a,dt),re.target=lt,re.relatedTarget=De,Et=re),De=Et,re=tt&&ht?O(tt,ht,pb):null,tt!==null&&g_(At,qt,tt,re,!1),ht!==null&&De!==null&&g_(At,De,ht,re,!0)))}t:{if(tt=it?ve(it):window,ht=tt.nodeName&&tt.nodeName.toLowerCase(),ht==="select"||ht==="input"&&tt.type==="file")var te=R0;else if(A0(tt))if(C0)te=_y;else{te=gy;var Ve=my}else ht=tt.nodeName,!ht||ht.toLowerCase()!=="input"||tt.type!=="checkbox"&&tt.type!=="radio"?it&&Ff(it.elementType)&&(te=R0):te=vy;if(te&&(te=te(e,it))){w0(At,te,a,dt);break t}Ve&&Ve(e,tt,it)}switch(Ve=it?ve(it):window,e){case"focusin":(A0(Ve)||Ve.contentEditable==="true")&&(Pr=Ve,$f=it,il=null);break;case"focusout":il=$f=Pr=null;break;case"mousedown":th=!0;break;case"contextmenu":case"mouseup":case"dragend":th=!1,z0(At,a,dt);break;case"selectionchange":if(Sy)break;case"keydown":case"keyup":z0(At,a,dt)}var fe;if(Zf)t:{switch(e){case"compositionstart":var _e="onCompositionStart";break t;case"compositionend":_e="onCompositionEnd";break t;case"compositionupdate":_e="onCompositionUpdate";break t}_e=void 0}else Or?E0(e,a)&&(_e="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(_e="onCompositionStart");_e&&(M0&&a.locale!=="ko"&&(Or||_e!=="onCompositionStart"?_e==="onCompositionEnd"&&Or&&(fe=g0()):(us=dt,kf="value"in us?us.value:us.textContent,Or=!0)),Ve=vu(it,_e),0<Ve.length&&(_e=new x0(_e,e,null,a,dt),At.push({event:_e,listeners:Ve}),fe?_e.data=fe:(fe=T0(a),fe!==null&&(_e.data=fe)))),(fe=uy?fy(e,a):hy(e,a))&&(_e=vu(it,"onBeforeInput"),0<_e.length&&(Ve=new x0("onBeforeInput","beforeinput",null,a,dt),At.push({event:Ve,listeners:_e}),Ve.data=fe)),ub(At,e,it,a,dt)}p_(At,n)})}function Rl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function vu(e,n){for(var a=n+"Capture",o=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=jo(e,a),u!=null&&o.unshift(Rl(e,u,f)),u=jo(e,n),u!=null&&o.push(Rl(e,u,f))),e.tag===3)return o;e=e.return}return[]}function pb(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function g_(e,n,a,o,u){for(var f=n._reactName,S=[];a!==null&&a!==o;){var R=a,z=R.alternate,it=R.stateNode;if(R=R.tag,z!==null&&z===o)break;R!==5&&R!==26&&R!==27||it===null||(z=it,u?(it=jo(a,f),it!=null&&S.unshift(Rl(a,it,z))):u||(it=jo(a,f),it!=null&&S.push(Rl(a,it,z)))),a=a.return}S.length!==0&&e.push({event:n,listeners:S})}var mb=/\r\n?/g,gb=/\u0000|\uFFFD/g;function v_(e){return(typeof e=="string"?e:""+e).replace(mb,`
`).replace(gb,"")}function __(e,n){return n=v_(n),v_(e)===n}function rn(e,n,a,o,u,f){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||Nr(e,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&Nr(e,""+o);else return;break;case"className":Zi(e,"class",o);break;case"tabIndex":Zi(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Zi(e,a,o);break;case"style":d0(e,o,f);return;case"data":if(n!=="object"){Zi(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=fc(o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&rn(e,n,"name",u.name,u,null),rn(e,n,"formEncType",u.formEncType,u,null),rn(e,n,"formMethod",u.formMethod,u,null),rn(e,n,"formTarget",u.formTarget,u,null)):(rn(e,n,"encType",u.encType,u,null),rn(e,n,"method",u.method,u,null),rn(e,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=fc(o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=Ma);return;case"onScroll":o!=null&&ze("scroll",e);return;case"onScrollEnd":o!=null&&ze("scrollend",e);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=fc(o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":ze("beforetoggle",e),ze("toggle",e),Ii(e,"popover",o);break;case"xlinkActuate":we(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":we(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":we(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":we(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":we(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":we(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":we(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":we(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":we(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Ii(e,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=PM.get(a)||a,Ii(e,a,o);else return}xe=!0}function Id(e,n,a,o,u,f){switch(a){case"style":d0(e,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof o=="string")Nr(e,o);else if(typeof o=="number"||typeof o=="bigint")Nr(e,""+o);else return;break;case"onScroll":o!=null&&ze("scroll",e);return;case"onScrollEnd":o!=null&&ze("scrollend",e);return;case"onClick":o!=null&&(e.onclick=Ma);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!nn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=e[$n]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,u),typeof o=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,o,u);break t}xe=!0,a in e?e[a]=o:o===!0?e.setAttribute(a,""):Ii(e,a,o)}return}xe=!0}function ai(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ze("error",e),ze("load",e);var o=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var S=a[f];if(S!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:rn(e,n,f,S,a,null)}}u&&rn(e,n,"srcSet",a.srcSet,a,null),o&&rn(e,n,"src",a.src,a,null);return;case"input":ze("invalid",e);var R=f=S=u=null,z=null,it=null;for(o in a)if(a.hasOwnProperty(o)){var dt=a[o];if(dt!=null)switch(o){case"name":u=dt;break;case"type":S=dt;break;case"checked":z=dt;break;case"defaultChecked":it=dt;break;case"value":f=dt;break;case"defaultValue":R=dt;break;case"children":case"dangerouslySetInnerHTML":if(dt!=null)throw Error(s(137,n));break;default:rn(e,n,o,dt,a,null)}}c0(e,f,R,z,it,S,u,!1);return;case"select":ze("invalid",e),o=S=f=null;for(u in a)if(a.hasOwnProperty(u)&&(R=a[u],R!=null))switch(u){case"value":f=R;break;case"defaultValue":S=R;break;case"multiple":o=R;default:rn(e,n,u,R,a,null)}n=f,a=S,e.multiple=!!o,n!=null?Dr(e,!!o,n,!1):a!=null&&Dr(e,!!o,a,!0);return;case"textarea":ze("invalid",e),f=u=o=null;for(S in a)if(a.hasOwnProperty(S)&&(R=a[S],R!=null))switch(S){case"value":o=R;break;case"defaultValue":u=R;break;case"children":f=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(91));break;default:rn(e,n,S,R,a,null)}f0(e,o,u,f);return;case"option":for(z in a)a.hasOwnProperty(z)&&(o=a[z],o!=null)&&(z==="selected"?e.selected=o&&typeof o!="function"&&typeof o!="symbol":rn(e,n,z,o,a,null));return;case"dialog":ze("beforetoggle",e),ze("toggle",e),ze("cancel",e),ze("close",e);break;case"iframe":case"object":ze("load",e);break;case"video":case"audio":for(o=0;o<wl.length;o++)ze(wl[o],e);break;case"image":ze("error",e),ze("load",e);break;case"details":ze("toggle",e);break;case"embed":case"source":case"link":ze("error",e),ze("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(it in a)if(a.hasOwnProperty(it)&&(o=a[it],o!=null))switch(it){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:rn(e,n,it,o,a,null)}return;default:if(Ff(n)){for(dt in a)a.hasOwnProperty(dt)&&(o=a[dt],o!==void 0&&Id(e,n,dt,o,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(o=a[R],o!=null&&rn(e,n,R,o,a,null))}var vb={};function _b(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,S=null,R=null,z=null,it=null,dt=null;for(ht in a){var At=a[ht];if(a.hasOwnProperty(ht)&&At!=null)switch(ht){case"checked":break;case"value":break;case"defaultValue":z=At;default:o.hasOwnProperty(ht)||rn(e,n,ht,null,o,At)}}for(var tt in o){var ht=o[tt];if(At=a[tt],o.hasOwnProperty(tt)&&(ht!=null||At!=null))switch(tt){case"type":ht!==At&&(xe=!0),f=ht;break;case"name":ht!==At&&(xe=!0),u=ht;break;case"checked":ht!==At&&(xe=!0),it=ht;break;case"defaultChecked":ht!==At&&(xe=!0),dt=ht;break;case"value":ht!==At&&(xe=!0),S=ht;break;case"defaultValue":ht!==At&&(xe=!0),R=ht;break;case"children":case"dangerouslySetInnerHTML":if(ht!=null)throw Error(s(137,n));break;default:ht!==At&&rn(e,n,tt,ht,o,At)}}If(e,S,R,z,it,dt,f,u);return;case"select":ht=S=R=tt=null;for(f in a)if(z=a[f],a.hasOwnProperty(f)&&z!=null)switch(f){case"value":break;case"multiple":ht=z;default:o.hasOwnProperty(f)||rn(e,n,f,null,o,z)}for(u in o)if(f=o[u],z=a[u],o.hasOwnProperty(u)&&(f!=null||z!=null))switch(u){case"value":f!==z&&(xe=!0),tt=f;break;case"defaultValue":f!==z&&(xe=!0),R=f;break;case"multiple":f!==z&&(xe=!0),S=f;default:f!==z&&rn(e,n,u,f,o,z)}n=R,a=S,o=ht,tt!=null?Dr(e,!!a,tt,!1):!!o!=!!a&&(n!=null?Dr(e,!!a,n,!0):Dr(e,!!a,a?[]:"",!1));return;case"textarea":ht=tt=null;for(R in a)if(u=a[R],a.hasOwnProperty(R)&&u!=null&&!o.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:rn(e,n,R,null,o,u)}for(S in o)if(u=o[S],f=a[S],o.hasOwnProperty(S)&&(u!=null||f!=null))switch(S){case"value":u!==f&&(xe=!0),tt=u;break;case"defaultValue":u!==f&&(xe=!0),ht=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&rn(e,n,S,u,o,f)}u0(e,tt,ht);return;case"option":for(var qt in a)tt=a[qt],a.hasOwnProperty(qt)&&tt!=null&&!o.hasOwnProperty(qt)&&(qt==="selected"?e.selected=!1:rn(e,n,qt,null,o,tt));for(z in o)tt=o[z],ht=a[z],o.hasOwnProperty(z)&&tt!==ht&&(tt!=null||ht!=null)&&(z==="selected"?(tt!==ht&&(xe=!0),e.selected=tt&&typeof tt!="function"&&typeof tt!="symbol"):rn(e,n,z,tt,o,ht));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var re in a)tt=a[re],a.hasOwnProperty(re)&&tt!=null&&!o.hasOwnProperty(re)&&rn(e,n,re,null,o,tt);for(it in o)if(tt=o[it],ht=a[it],o.hasOwnProperty(it)&&tt!==ht&&(tt!=null||ht!=null))switch(it){case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(s(137,n));break;default:rn(e,n,it,tt,o,ht)}return;default:if(Ff(n)){for(var De in a)tt=a[De],a.hasOwnProperty(De)&&tt!==void 0&&!o.hasOwnProperty(De)&&Id(e,n,De,void 0,o,tt);for(dt in o)tt=o[dt],ht=a[dt],!o.hasOwnProperty(dt)||tt===ht||tt===void 0&&ht===void 0||Id(e,n,dt,tt,o,ht);return}}for(var nt in a)tt=a[nt],a.hasOwnProperty(nt)&&tt!=null&&!o.hasOwnProperty(nt)&&rn(e,n,nt,null,o,tt);for(At in o)tt=o[At],ht=a[At],!o.hasOwnProperty(At)||tt===ht||tt==null&&ht==null||rn(e,n,At,tt,o,ht)}function x_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function xb(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],f=u.transferSize,S=u.initiatorType,R=u.duration;if(f&&R&&x_(S)){for(S=0,R=u.responseEnd,o+=1;o<a.length;o++){var z=a[o],it=z.startTime;if(it>R)break;var dt=z.transferSize,At=z.initiatorType;dt&&x_(At)&&(z=z.responseEnd,S+=dt*(z<R?1:(R-it)/(z-it)))}if(--o,n+=8*(f+S)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var zd=null,Fd=null;function Cl(e){return e.nodeType===9?e:e.ownerDocument}function S_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function M_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function y_(e,n,a,o){return a=Cl(a).createElement(e),a[wn]=o,a[$n]=n,ai(a,e,n),Wt(a),a}function Bd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Hd=null;function Sb(){var e=window.event;return e&&e.type==="popstate"?e===Hd?!1:(Hd=e,!0):(Hd=null,!1)}var Gd=typeof setTimeout=="function"?setTimeout:void 0,Mb=typeof clearTimeout=="function"?clearTimeout:void 0,b_=typeof Promise=="function"?Promise:void 0,E_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Gd,yb=typeof queueMicrotask=="function"?queueMicrotask:typeof b_<"u"?function(e){return b_.resolve(null).then(e).catch(bb)}:Gd;function bb(e){setTimeout(function(){throw e})}function Ds(e){return e==="head"}function T_(e,n){var a=n,o=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(u),mo(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")jd(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,jd(a);for(var f=a.firstChild;f;){var S=f.nextSibling,R=f.nodeName;f[Ht]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=S}}else a==="body"&&jd(e.ownerDocument.body);a=u}while(a);mo(n)}function A_(e,n){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function w_(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var o=1;else for(var u=o=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&o++}o===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function R_(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Eb(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Vd(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return Eb(n,a,e)}function Tb(e){return e.documentElement.clientHeight}function Ab(e){this.addEventListener("load",e),this.addEventListener("error",e)}function wb(e,n,a,o,u,f,S,R,z){var it=n.nodeType===9?n:n.ownerDocument;try{var dt=it.startViewTransition({update:function(){var tt=it.defaultView,ht=tt.navigation&&tt.navigation.transition,qt=it.fonts.status;o();var re=[];if(qt==="loaded"&&(Tb(it),it.fonts.status==="loading"&&re.push(it.fonts.ready)),qt=re.length,e!==null)for(var De=e.suspenseyImages,nt=0,q=0;q<De.length;q++){var lt=De[q];if(!lt.complete){var Et=lt.getBoundingClientRect();if(0<Et.bottom&&0<Et.right&&Et.top<tt.innerHeight&&Et.left<tt.innerWidth){if(nt+=j_(lt),nt>Su){re.length=qt;break}lt=new Promise(Ab.bind(lt)),re.push(lt)}}}if(0<re.length)return tt=Promise.race([Promise.all(re),new Promise(function(te){return setTimeout(te,500)})]).then(u,u),(ht?Promise.allSettled([ht.finished,tt]):tt).then(f,f);if(u(),ht)return ht.finished.then(f,f);f()},types:a});it.__reactViewTransition=dt;var At=[];return dt.ready.then(function(){for(var tt=it.documentElement.getAnimations({subtree:!0}),ht=0;ht<tt.length;ht++){var qt=tt[ht],re=qt.effect,De=re.pseudoElement;if(De!=null&&De.startsWith("::view-transition")){At.push(qt),qt=re.getKeyframes();for(var nt=De=void 0,q=!0,lt=0;lt<qt.length;lt++){var Et=qt[lt],te=Et.width;if(De===void 0)De=te;else if(De!==te){q=!1;break}if(te=Et.height,nt===void 0)nt=te;else if(nt!==te){q=!1;break}delete Et.width,delete Et.height,Et.transform==="none"&&delete Et.transform}q&&De!==void 0&&nt!==void 0&&(re.setKeyframes(qt),q=getComputedStyle(re.target,re.pseudoElement),q.width!==De||q.height!==nt)&&(q=qt[0],q.width=De,q.height=nt,q=qt[qt.length-1],q.width=De,q.height=nt,re.setKeyframes(qt))}}S()},function(tt){it.__reactViewTransition===dt&&(it.__reactViewTransition=null);try{typeof tt=="object"&&tt!==null&&tt.name==="InvalidStateError"&&(tt.message==="View transition was skipped because document visibility state is hidden."||tt.message==="Skipping view transition because document visibility state has become hidden."||tt.message==="Skipping view transition because viewport size changed."||tt.message==="Transition was aborted because of invalid state")&&(tt=null),tt!==null&&z(tt)}finally{o(),u(),S()}}),dt.finished.finally(function(){for(var tt=0;tt<At.length;tt++)At[tt].cancel();it.__reactViewTransition===dt&&(it.__reactViewTransition=null),R()}),dt}catch{return o(),u(),S(),null}}function vr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}vr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:b({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},vr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),o=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===e&&f.pseudoElement===n&&o.push(a[u])}return o},vr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function C_(e){return{name:e,group:new vr("group",e),imagePair:new vr("image-pair",e),old:new vr("old",e),new:new vr("new",e)}}function ki(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ki.prototype.addEventListener=function(e,n,a){var o=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(N_(f,e,n,a)===-1){var S=this,R=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(R=function(z){S.removeEventListener(e,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),o!==null&&(u=S.removeEventListener.bind(S,e,n,a),o.addEventListener("abort",u,{once:!0}),u=o.removeEventListener.bind(o,"abort",u)),o=lo(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:R,cleanup:u}),g(this._fragmentFiber.child,!1,Rb,e,R,o)}this._eventListeners=f}};function Rb(e,n,a,o){return y(e).addEventListener(n,a,o),!1}ki.prototype.removeEventListener=function(e,n,a){var o=this._eventListeners;if(o!==null&&(n=N_(o,e,n,a),n!==-1)){var u=o[n];a=u.attachedListener;var f=u.cleanup;u=lo(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,Cb,e,a,u),o.splice(n,1),f!==null&&f()}};function Cb(e,n,a,o){return y(e).removeEventListener(n,a,o),!1}function lo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function D_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function N_(e,n,a,o){if(e.length===0)return-1;o=D_(o);for(var u=0;u<e.length;u++){var f=e[u];if(f.type===n&&f.listener===a&&D_(f.optionsOrUseCapture)===o)return u}return-1}ki.prototype.dispatchEvent=function(e){var n=_(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];o.addEventListener(f.type,f.attachedListener,lo(f.optionsOrUseCapture))}if(n.appendChild(o),e=o.dispatchEvent(e),a)for(u=0;u<a.length;u++)f=a[u],o.removeEventListener(f.type,f.attachedListener,lo(f.optionsOrUseCapture));return n.removeChild(o),e}return n.dispatchEvent(e)},ki.prototype.focus=function(e){g(this._fragmentFiber.child,!0,U_,e,void 0,void 0)};function U_(e,n){return e.tag===6?!1:(e=y(e),Gb(e,n))}ki.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,kd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!U_(n[a],e);a--);};function kd(e,n){return n.push(e),!1}ki.prototype.blur=function(){var e=_(this._fragmentFiber);e!==null&&(e=y(e),e=Cl(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,Db,e,void 0,void 0))};function Db(e,n){return e.tag===6?!1:(e=y(e),e===n||e.contains(n)?(n.blur(),!0):!1)}ki.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,Nb,e,void 0,void 0)};function Nb(e,n){return e.tag===6||(e=y(e),n.observe(e)),!1}ki.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,Ub,e,void 0,void 0);for(var a=n=0;a<pa.length;a++){var o=pa[a];o.fragmentInstance===this&&o.observer===e?e.unobserve(o.instance):pa[n++]=o}pa.length=n}};function Ub(e,n){return e.tag===6||(e=y(e),n.unobserve(e)),!1}var pa=[],Xd=!1;function Lb(e,n,a){pa.push({fragmentInstance:e,observer:n,instance:a}),Xd||(Xd=!0,Vb(function(){Xd=!1;var o=pa;pa=[];for(var u=0;u<o.length;u++){var f=o[u];f.observer.unobserve(f.instance)}}))}ki.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,Ob,e,void 0,void 0),e};function Ob(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=y(e),n.push.apply(n,e.getClientRects());return!1}ki.prototype.getRootNode=function(e){var n=_(this._fragmentFiber);return n===null?this:y(n).getRootNode(e)},ki.prototype.compareDocumentPosition=function(e){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,kd,a,void 0,void 0);var o=y(n);if(a.length===0){if(a=o,x(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=o=a.compareDocumentPosition(e);return a===e?u=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=y(a).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),u=y(a[a.length-1]);var f=x(this._fragmentFiber)?n.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var S=n.compareDocumentPosition(e),R=u.compareDocumentPosition(e),z=S&Node.DOCUMENT_POSITION_CONTAINED_BY||R&Node.DOCUMENT_POSITION_CONTAINED_BY;return R=o&&f&&S&Node.DOCUMENT_POSITION_FOLLOWING&&R&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===e||f&&u===e||z||R?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===e||!f&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:S,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Pb(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Pb(e,n,a,o,u){var f=Yt(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=O(a,f,I),n===null?n=!1:(g(n,!0,L,f,a),f=M,M=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===o)&&(n=O(o,f,I),n===null?n=!1:(g(n,!0,D,f,o),f=M,w=M=null,n=f!==null)),n):!1}function L_(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ki.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,kd,n,void 0,void 0);var a=e!==!1;if(n.length===0){var o=E(this._fragmentFiber);if(o=a?o[1]||o[0]||_(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){e=y(o),L_(e,a);return}if(o=y(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(e);return}o.scrollIntoView(e)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var u=n[o];u.tag===6?(u=y(u),L_(u,a)):y(u).scrollIntoView(e),o+=a?-1:1}};function Ib(e,n){return e=y(e),O_(e,n),!1}function O_(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function P_(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o];e.addEventListener(u.type,u.attachedListener,lo(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var S=0,R=0;R<pa.length;R++){var z=pa[R];(z.fragmentInstance!==n||z.observer!==f||z.instance!==e)&&(pa[S++]=z)}pa.length=S,f.observe(e)}),O_(e,n))}function zb(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o];e.removeEventListener(u.type,u.attachedListener,lo(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?Lb(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Wd(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Wd(a),Gt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Fb(e,n,a,o){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[Ht])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=ia(e.nextSibling),e===null)break}return null}function Bb(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ia(e.nextSibling),e===null))return null;return e}function I_(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ia(e.nextSibling),e===null))return null;return e}function Yd(e){return e.data==="$?"||e.data==="$~"}function qd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Hb(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function ia(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Zd=null;function z_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return ia(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function F_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function Gb(e,n){function a(){o=!0}if(e.ownerDocument.activeElement===e)return!0;var o=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return o}function Vb(e){E_(function(){E_(function(n){return e(n)})})}function B_(e,n,a){switch(n=Cl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function H_(e,n,a){for(var o in a){var u=a[o];a.hasOwnProperty(o)&&u!=null&&rn(e,n,o,null,vb,u)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ma&&(e.onclick=null),Gt(e)}function jd(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Gt(e)}var aa=new Map,G_=new Set;function Dl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var $a=Nt.d;Nt.d={f:kb,r:Xb,D:Wb,C:Yb,L:qb,m:Zb,X:Kb,S:jb,M:Qb};function kb(){var e=$a.f(),n=fu();return e||n}function Xb(e){var n=ne(e);n!==null&&n.tag===5&&n.type==="form"?kg(n):$a.r(e)}var co=typeof document>"u"?null:document;function V_(e,n,a){var o=co;if(o&&typeof n=="string"&&n){var u=Ki(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),G_.has(u)||(G_.add(u),e={rel:e,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),ai(n,"link",e),Wt(n),o.head.appendChild(n)))}}function Wb(e){$a.D(e),V_("dns-prefetch",e,null)}function Yb(e,n){$a.C(e,n),V_("preconnect",e,n)}function qb(e,n,a){$a.L(e,n,a);var o=co;if(o&&e&&n){var u='link[rel="preload"][as="'+Ki(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Ki(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Ki(a.imageSizes)+'"]')):u+='[href="'+Ki(e)+'"]';var f=u;switch(n){case"style":f=uo(e);break;case"script":f=fo(e)}if(!(aa.has(f)||(e=b({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),aa.set(f,e),o.querySelector(u)!==null||n==="style"&&o.querySelector(Nl(f))||n==="script"&&o.querySelector(Ul(f))))){var S=o.createElement("link");ai(S,"link",e),n==="style"&&(S[Jt]=!0,S.onload=S.onerror=function(){Le(S)}),Wt(S),o.head.appendChild(S)}}}function Zb(e,n){$a.m(e,n);var a=co;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Ki(o)+'"][href="'+Ki(e)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=fo(e)}if(!aa.has(f)&&(e=b({rel:"modulepreload",href:e},n),aa.set(f,e),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Ul(f)))return}o=a.createElement("link"),ai(o,"link",e),Wt(o),a.head.appendChild(o)}}}function jb(e,n,a){$a.S(e,n,a);var o=co;if(o&&e){var u=Ae(o).hoistableStyles,f=uo(e);n=n||"default";var S=u.get(f);if(!S){var R={loading:0,preload:null};if(S=o.querySelector(Nl(f)))R.loading=5;else{e=b({rel:"stylesheet",href:e,"data-precedence":n},a),(a=aa.get(f))&&Kd(e,a);var z=S=o.createElement("link");Wt(z),ai(z,"link",e),z._p=new Promise(function(it,dt){z.onload=it,z.onerror=dt}),z.addEventListener("load",function(){R.loading|=1}),z.addEventListener("error",function(){R.loading|=2}),R.loading|=4,_u(S,n,o)}S={type:"stylesheet",instance:S,count:1,state:R},u.set(f,S)}}}function Kb(e,n){$a.X(e,n);var a=co;if(a&&e){var o=Ae(a).hoistableScripts,u=fo(e),f=o.get(u);f||(f=a.querySelector(Ul(u)),f||(e=b({src:e,async:!0},n),(n=aa.get(u))&&Qd(e,n),f=a.createElement("script"),Wt(f),ai(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function Qb(e,n){$a.M(e,n);var a=co;if(a&&e){var o=Ae(a).hoistableScripts,u=fo(e),f=o.get(u);f||(f=a.querySelector(Ul(u)),f||(e=b({src:e,async:!0,type:"module"},n),(n=aa.get(u))&&Qd(e,n),f=a.createElement("script"),Wt(f),ai(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function k_(e,n,a,o){var u=(u=qe.current)?Dl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=uo(a.href),n=Ae(u).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=uo(a.href);var f=Ae(u).hoistableStyles,S=f.get(e);if(S||(u=u.ownerDocument||u,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,S),(f=u.querySelector(Nl(e)))?f._p||(S.instance=f,S.state.loading=5):(f=aa.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},aa.set(e,f)),Jb(u,e,f,S.state))),n&&o===null)throw Error(s(528,""));return S}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=fo(a),n=Ae(u).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function uo(e){return'href="'+Ki(e)+'"'}function Nl(e){return'link[rel="stylesheet"]['+e+"]"}function X_(e){return b({},e,{"data-precedence":e.precedence,precedence:null})}function Jb(e,n,a,o){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Jt]!==!0){o.loading=1;return}}else n=e.createElement("link"),n[Jt]=!0,n.onload=n.onerror=Le.bind(null,n),ai(n,"link",a),Wt(n),e.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function fo(e){return'[src="'+Ki(e)+'"]'}function Ul(e){return"script[async]"+e}function W_(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+Ki(a.href)+'"]');if(o)return n.instance=o,Wt(o),o;var u=b({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),Wt(o),ai(o,"style",u),_u(o,a.precedence,e),n.instance=o;case"stylesheet":u=uo(a.href);var f=e.querySelector(Nl(u));if(f)return n.state.loading|=4,n.instance=f,Wt(f),f;o=X_(a),(u=aa.get(u))&&Kd(o,u),f=(e.ownerDocument||e).createElement("link"),Wt(f);var S=f;return S._p=new Promise(function(R,z){S.onload=R,S.onerror=z}),ai(f,"link",o),n.state.loading|=4,_u(f,a.precedence,e),n.instance=f;case"script":return f=fo(a.src),(u=e.querySelector(Ul(f)))?(n.instance=u,Wt(u),u):(o=a,(u=aa.get(f))&&(o=b({},a),Qd(o,u)),e=e.ownerDocument||e,u=e.createElement("script"),Wt(u),ai(u,"link",o),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,_u(o,a.precedence,e));return n.instance}function _u(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,S=0;S<o.length;S++){var R=o[S];if(R.dataset.precedence===n)f=R;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Kd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Qd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var xu=null;function Y_(e,n,a){if(xu===null){var o=new Map,u=xu=new Map;u.set(a,o)}else u=xu,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[Ht]||f[wn]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var S=f.getAttribute(n)||"";S=e+S;var R=o.get(S);R?R.push(f):o.set(S,[f])}}return o}function Jd(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function $b(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function q_(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Z_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function j_(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function K_(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=j_(n),e.suspenseyImages.push(n)),e=n1.bind(e),n.decode().then(e,e))}function t1(e,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=uo(o.href),f=n.querySelector(Nl(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Ll.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Wt(f);return}f=n.ownerDocument||n,o=X_(o),(u=aa.get(u))&&Kd(o,u),f=f.createElement("link"),Wt(f);var S=f;S._p=new Promise(function(R,z){S.onload=R,S.onerror=z}),ai(f,"link",o),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Ll.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Su=0;function e1(e,n){return e.stylesheets&&e.count===0&&yu(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&yu(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Su===0&&(Su=62500*xb());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&yu(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Su?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function Q_(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)yu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Ll(){this.count--,Q_(this)}function n1(){this.imgCount--,Q_(this)}var Mu=null;function yu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Mu=new Map,n.forEach(i1,e),Mu=null,Ll.call(e))}function i1(e,n){if(!(n.state.loading&4)){var a=Mu.get(e);if(a)var o=a.get(null);else{a=new Map,Mu.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var S=u[f];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),o=S)}o&&a.set(null,o)}u=n.instance,S=u.getAttribute("data-precedence"),f=a.get(S)||o,f===o&&a.set(null,u),a.set(S,u),this.count++,o=Ll.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var ho={$$typeof:st,Provider:null,Consumer:null,_currentValue:ie,_currentValue2:ie,_threadCount:0};function a1(e,n,a,o,u,f,S,R,z){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=de(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=de(0),this.hiddenUpdates=de(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function J_(e,n,a,o,u,f,S,R,z,it,dt,At){return e=new a1(e,n,a,S,z,it,dt,At,R),n=1,f===!0&&(n|=24),f=Ti(3,null,null,n),e.current=f,f.stateNode=e,n=dh(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},vh(f),e}function $_(e){return e?(e=Fr,e):Fr}function tx(e,n,a,o,u,f){u=$_(u),o.context===null?o.context=u:o.pendingContext=u,o=_s(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=xs(e,o,n),a!==null&&(Ci(a,e,n),ul(a,e,n))}function ex(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function $d(e,n){ex(e,n),(e=e.alternate)&&ex(e,n)}function nx(e){if(e.tag===13||e.tag===31){var n=tr(e,67108864);n!==null&&Ci(n,e,67108864),$d(e,67108864)}}function ix(e){if(e.tag===13||e.tag===31){var n=Vi();n=gn(n);var a=tr(e,n);a!==null&&Ci(a,e,n),$d(e,n)}}var po=!0;function s1(e,n,a,o){var u=St.T;St.T=null;var f=Nt.p;try{Nt.p=2,tp(e,n,a,o)}finally{Nt.p=f,St.T=u}}function r1(e,n,a,o){var u=St.T;St.T=null;var f=Nt.p;try{Nt.p=8,tp(e,n,a,o)}finally{Nt.p=f,St.T=u}}function tp(e,n,a,o){if(po){var u=ep(o);if(u===null)Pd(e,n,o,bu,a),sx(e,o);else if(l1(u,e,n,a,o))o.stopPropagation();else if(sx(e,o),n&4&&-1<o1.indexOf(e)){for(;u!==null;){var f=ne(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var S=li(f.pendingLanes);if(S!==0){var R=f;for(R.pendingLanes|=2,R.entangledLanes|=2;S;){var z=1<<31-Qt(S);R.entanglements[1]|=z,S&=~z}Na(f),(Ke&6)===0&&(lu=pt()+500,Al(0))}}break;case 31:case 13:R=tr(f,2),R!==null&&Ci(R,f,2),fu(),$d(f,2)}if(f=ep(o),f===null&&Pd(e,n,o,bu,a),f===u)break;u=f}u!==null&&o.stopPropagation()}else Pd(e,n,o,null,a)}}function ep(e){return e=Hf(e),np(e)}var bu=null;function np(e){if(bu=null,e=Yt(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return bu=e,null}function ax(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(yt()){case zt:return 2;case H:return 8;case mt:case xt:return 32;case It:return 268435456;default:return 32}default:return 32}}var ip=!1,Ns=null,Us=null,Ls=null,Ol=new Map,Pl=new Map,Os=[],o1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function sx(e,n){switch(e){case"focusin":case"focusout":Ns=null;break;case"dragenter":case"dragleave":Us=null;break;case"mouseover":case"mouseout":Ls=null;break;case"pointerover":case"pointerout":Ol.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Pl.delete(n.pointerId)}}function Il(e,n,a,o,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},n!==null&&(n=ne(n),n!==null&&nx(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function l1(e,n,a,o,u){switch(n){case"focusin":return Ns=Il(Ns,e,n,a,o,u),!0;case"dragenter":return Us=Il(Us,e,n,a,o,u),!0;case"mouseover":return Ls=Il(Ls,e,n,a,o,u),!0;case"pointerover":var f=u.pointerId;return Ol.set(f,Il(Ol.get(f)||null,e,n,a,o,u)),!0;case"gotpointercapture":return f=u.pointerId,Pl.set(f,Il(Pl.get(f)||null,e,n,a,o,u)),!0}return!1}function rx(e){var n=Yt(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,Ks(e.priority,function(){ix(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,Ks(e.priority,function(){ix(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Eu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=ep(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);Bf=o,a.target.dispatchEvent(o),Bf=null}else return n=ne(a),n!==null&&nx(n),e.blockedOn=a,!1;n.shift()}return!0}function ox(e,n,a){Eu(e)&&a.delete(n)}function c1(){ip=!1,Ns!==null&&Eu(Ns)&&(Ns=null),Us!==null&&Eu(Us)&&(Us=null),Ls!==null&&Eu(Ls)&&(Ls=null),Ol.forEach(ox),Pl.forEach(ox)}function Tu(e,n){e.blockedOn===n&&(e.blockedOn=null,ip||(ip=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,c1)))}var Au=null;function lx(e){Au!==e&&(Au=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Au===e&&(Au=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],u=e[n+2];if(typeof o!="function"){if(np(o||a)===null)continue;break}var f=ne(a);f!==null&&(e.splice(n,3),n-=3,Fh(f,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function mo(e){function n(z){return Tu(z,e)}Ns!==null&&Tu(Ns,e),Us!==null&&Tu(Us,e),Ls!==null&&Tu(Ls,e),Ol.forEach(n),Pl.forEach(n);for(var a=0;a<Os.length;a++){var o=Os[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Os.length&&(a=Os[0],a.blockedOn===null);)rx(a),a.blockedOn===null&&Os.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],f=a[o+1],S=u[$n]||null;if(typeof f=="function")S||lx(a);else if(S){var R=null;if(f&&f.hasAttribute("formAction")){if(u=f,S=f[$n]||null)R=S.formAction;else if(np(u)!==null)continue}else R=S.action;typeof R=="function"?a[o+1]=R:(a.splice(o,3),o-=3),lx(a)}}}function cx(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(S){return u=S})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function ap(e){this._internalRoot=e}wu.prototype.render=ap.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=Vi();tx(a,o,e,n,null,null)},wu.prototype.unmount=ap.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;tx(e.current,2,null,e,null,null),fu(),n[C]=null}};function wu(e){this._internalRoot=e}wu.prototype.unstable_scheduleHydration=function(e){if(e){var n=la();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Os.length&&n!==0&&n<Os[a].priority;a++);Os.splice(a,0,e),a===0&&rx(e)}};var ux=t.version;if(ux!=="19.3.1")throw Error(s(527,ux,"19.3.1"));Nt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var u1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:St,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ru=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ru.isDisabled&&Ru.supportsFiber)try{ae=Ru.inject(u1),he=Ru}catch{}}return Fl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,o="",u=$g,f=tv,S=ev;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=J_(e,1,!1,null,null,a,o,null,u,f,S,cx),e[C]=n.current,Od(e),new ap(n)},Fl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var o=!1,u="",f=$g,S=tv,R=ev,z=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=J_(e,1,!0,n,a??null,o,u,z,f,S,R,cx),n.context=$_(null),a=n.current,o=Vi(),o=gn(o),u=_s(o),u.callback=null,xs(a,u,o),a=o,n.current.lanes=a,cn(n,a),Na(n),e[C]=n.current,Od(e),new wu(n)},Fl.version="19.3.1",Fl}var Sx;function S1(){if(Sx)return op.exports;Sx=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),op.exports=x1(),op.exports}var M1=S1();const Lm="187",Fo={ROTATE:0,DOLLY:1,PAN:2},Po={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},y1=0,Mx=1,b1=2,lf=1,E1=2,Kl=3,Ar=0,Ni=1,di=2,br=0,Er=1,kn=2,yx=3,bx=4,T1=5,Lo=100,A1=101,w1=102,R1=103,C1=104,D1=200,N1=201,U1=202,L1=203,BS=204,HS=205,O1=206,P1=207,I1=208,z1=209,F1=210,B1=211,H1=212,G1=213,V1=214,Gp=0,Vp=1,kp=2,Jl=3,Xp=4,Wp=5,Yp=6,qp=7,GS=0,k1=1,X1=2,os=0,Om=1,Pm=2,Im=3,Uf=4,zm=5,Fm=6,Bm=7,VS=300,Ho=301,$l=302,fp=303,hp=304,Zp=1e3,ss=1001,jp=1002,ri=1003,W1=1004,Cu=1005,Hn=1006,dp=1007,Ia=1008,ra=1009,kS=1010,XS=1011,tc=1012,Hm=1013,Ba=1014,za=1015,Ui=1016,Gm=1017,Vm=1018,Go=1020,WS=35902,YS=35899,qS=1021,ZS=1022,Fa=1023,Ws=1026,ks=1027,jS=1028,km=1029,wr=1030,Xm=1031,Wm=1033,cf=33776,uf=33777,ff=33778,hf=33779,Kp=35840,Qp=35841,Jp=35842,$p=35843,tm=36196,em=37492,nm=37496,im=37488,am=37489,_f=37490,sm=37491,rm=37808,om=37809,lm=37810,cm=37811,um=37812,fm=37813,hm=37814,dm=37815,pm=37816,mm=37817,gm=37818,vm=37819,_m=37820,xm=37821,Sm=36492,Mm=36494,ym=36495,bm=36283,Em=36284,xf=36285,Tm=36286,Y1=3200,Ex=0,q1=1,Vs="",Bn="srgb",Sf="srgb-linear",Mf="linear",tn="srgb",pp=7680,Z1=519,j1=512,K1=513,Q1=514,KS=515,J1=516,$1=517,QS=518,JS=519,$S=35044,Tx="300 es",xa=2e3,yf=2001;function tE(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function bf(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function eE(){const r=bf("canvas");return r.style.display="block",r}const Ax={};function Ef(...r){const t="THREE."+r.shift();console.log(t,...r)}function tM(r){const t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=r[1];i&&i.isStackTrace?r[0]+=" "+i.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Se(...r){r=tM(r);const t="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...r)}}function Ze(...r){r=tM(r);const t="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...r)}}function df(...r){const t=r.join(" ");t in Ax||(Ax[t]=!0,Se(...r))}function nE(r,t,i){return new Promise(function(s,l){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const iE={[Gp]:Gp,[kp]:Yp,[Xp]:Xp,[Jl]:Wp,[Vp]:Vp,[Yp]:kp,[qp]:qp,[Wp]:Jl};class js{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pf=Math.PI/180,Am=180/Math.PI;function Rr(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(ui[r&255]+ui[r>>8&255]+ui[r>>16&255]+ui[r>>24&255]+"-"+ui[t&255]+ui[t>>8&255]+"-"+ui[t>>16&15|64]+ui[t>>24&255]+"-"+ui[i&63|128]+ui[i>>8&255]+"-"+ui[i>>16&255]+ui[i>>24&255]+ui[s&255]+ui[s>>8&255]+ui[s>>16&255]+ui[s>>24&255]).toLowerCase()}function Fe(r,t,i){return Math.max(t,Math.min(i,r))}function aE(r,t){return(r%t+t)%t}function mp(r,t,i){return(1-i)*r+i*t}function sE(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Lf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eM(r,t){if(t.constructor===Float32Array)return r;const i=Lf(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/i,-1)}function nM(r,t){if(t.constructor===Float32Array)return r;const i=Lf(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*i)}const rE={DEG2RAD:pf},s0=class s0{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Fe(this.x,t.x,i.x),this.y=Fe(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Fe(this.x,t,i),this.y=Fe(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Fe(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Fe(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*s-h*l+t.x,this.y=c*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};s0.prototype.isVector2=!0;let oe=s0;class Ys{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,h,d){let p=s[l+0],m=s[l+1],v=s[l+2],g=s[l+3],_=c[h+0],x=c[h+1],E=c[h+2],T=c[h+3];if(g!==T||p!==_||m!==x||v!==E){let y=p*_+m*x+v*E+g*T;y<0&&(_=-_,x=-x,E=-E,T=-T,y=-y);let M=1-d;if(y<.9995){const w=Math.acos(y),L=Math.sin(w);M=Math.sin(M*w)/L,d=Math.sin(d*w)/L,p=p*M+_*d,m=m*M+x*d,v=v*M+E*d,g=g*M+T*d}else{p=p*M+_*d,m=m*M+x*d,v=v*M+E*d,g=g*M+T*d;const w=1/Math.sqrt(p*p+m*m+v*v+g*g);p*=w,m*=w,v*=w,g*=w}}t[i]=p,t[i+1]=m,t[i+2]=v,t[i+3]=g}static multiplyQuaternionsFlat(t,i,s,l,c,h){const d=s[l],p=s[l+1],m=s[l+2],v=s[l+3],g=c[h],_=c[h+1],x=c[h+2],E=c[h+3];return t[i]=d*E+v*g+p*x-m*_,t[i+1]=p*E+v*_+m*g-d*x,t[i+2]=m*E+v*x+d*_-p*g,t[i+3]=v*E-d*g-p*_-m*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,h=t._order,d=Math.cos,p=Math.sin,m=d(s/2),v=d(l/2),g=d(c/2),_=p(s/2),x=p(l/2),E=p(c/2);switch(h){case"XYZ":this._x=_*v*g+m*x*E,this._y=m*x*g-_*v*E,this._z=m*v*E+_*x*g,this._w=m*v*g-_*x*E;break;case"YXZ":this._x=_*v*g+m*x*E,this._y=m*x*g-_*v*E,this._z=m*v*E-_*x*g,this._w=m*v*g+_*x*E;break;case"ZXY":this._x=_*v*g-m*x*E,this._y=m*x*g+_*v*E,this._z=m*v*E+_*x*g,this._w=m*v*g-_*x*E;break;case"ZYX":this._x=_*v*g-m*x*E,this._y=m*x*g+_*v*E,this._z=m*v*E-_*x*g,this._w=m*v*g+_*x*E;break;case"YZX":this._x=_*v*g+m*x*E,this._y=m*x*g+_*v*E,this._z=m*v*E-_*x*g,this._w=m*v*g-_*x*E;break;case"XZY":this._x=_*v*g-m*x*E,this._y=m*x*g-_*v*E,this._z=m*v*E+_*x*g,this._w=m*v*g+_*x*E;break;default:Se("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],m=i[2],v=i[6],g=i[10],_=s+d+g;if(_>0){const x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(v-p)*x,this._y=(c-m)*x,this._z=(h-l)*x}else if(s>d&&s>g){const x=2*Math.sqrt(1+s-d-g);this._w=(v-p)/x,this._x=.25*x,this._y=(l+h)/x,this._z=(c+m)/x}else if(d>g){const x=2*Math.sqrt(1+d-s-g);this._w=(c-m)/x,this._x=(l+h)/x,this._y=.25*x,this._z=(p+v)/x}else{const x=2*Math.sqrt(1+g-s-d);this._w=(h-l)/x,this._x=(c+m)/x,this._y=(p+v)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,h=t._w,d=i._x,p=i._y,m=i._z,v=i._w;return this._x=s*v+h*d+l*m-c*p,this._y=l*v+h*p+c*d-s*m,this._z=c*v+h*m+s*p-l*d,this._w=h*v-s*d-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,c=t._z,h=t._w,d=this.dot(t);d<0&&(s=-s,l=-l,c=-c,h=-h,d=-d);let p=1-i;if(d<.9995){const m=Math.acos(d),v=Math.sin(m);p=Math.sin(p*m)/v,i=Math.sin(i*m)/v,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+h*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+h*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const r0=class r0{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(wx.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(wx.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,h=t.y,d=t.z,p=t.w,m=2*(h*l-d*s),v=2*(d*i-c*l),g=2*(c*s-h*i);return this.x=i+p*m+h*g-d*v,this.y=s+p*v+d*m-c*g,this.z=l+p*g+c*v-h*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Fe(this.x,t.x,i.x),this.y=Fe(this.y,t.y,i.y),this.z=Fe(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Fe(this.x,t,i),this.y=Fe(this.y,t,i),this.z=Fe(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Fe(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-s*p,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return gp.copy(this).projectOnVector(t),this.sub(gp)}reflect(t){return this.sub(gp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Fe(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};r0.prototype.isVector3=!0;let J=r0;const gp=new J,wx=new Ys,o0=class o0{constructor(t,i,s,l,c,h,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,p,m)}set(t,i,s,l,c,h,d,p,m){const v=this.elements;return v[0]=t,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=p,v[6]=s,v[7]=h,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],v=s[4],g=s[7],_=s[2],x=s[5],E=s[8],T=l[0],y=l[3],M=l[6],w=l[1],L=l[4],D=l[7],I=l[2],O=l[5],b=l[8];return c[0]=h*T+d*w+p*I,c[3]=h*y+d*L+p*O,c[6]=h*M+d*D+p*b,c[1]=m*T+v*w+g*I,c[4]=m*y+v*L+g*O,c[7]=m*M+v*D+g*b,c[2]=_*T+x*w+E*I,c[5]=_*y+x*L+E*O,c[8]=_*M+x*D+E*b,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],v=t[8];return i*h*v-i*d*m-s*c*v+s*d*p+l*c*m-l*h*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],v=t[8],g=v*h-d*m,_=d*p-v*c,x=m*c-h*p,E=i*g+s*_+l*x;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=g*T,t[1]=(l*m-v*s)*T,t[2]=(d*s-l*h)*T,t[3]=_*T,t[4]=(v*i-l*p)*T,t[5]=(l*c-d*i)*T,t[6]=x*T,t[7]=(s*p-m*i)*T,t[8]=(h*i-s*c)*T,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,h,d){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*h+m*d)+h+t,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(t,i){return df("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vp.makeScale(t,i)),this}rotate(t){return df("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vp.makeRotation(-t)),this}translate(t,i){return df("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vp.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};o0.prototype.isMatrix3=!0;let Te=o0;const vp=new Te,Rx=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cx=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oE(){const r={enabled:!0,workingColorSpace:Sf,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===tn&&(l.r=ls(l.r),l.g=ls(l.g),l.b=ls(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===tn&&(l.r=Bo(l.r),l.g=Bo(l.g),l.b=Bo(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Vs?Mf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[h].fromXYZ).multiply(this.spaces[c].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[Sf]:{primaries:t,whitePoint:s,transfer:Mf,toXYZ:Rx,fromXYZ:Cx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:t,whitePoint:s,transfer:tn,toXYZ:Rx,fromXYZ:Cx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),r}const ke=oE();function ls(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Bo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let go;class lE{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{go===void 0&&(go=bf("canvas")),go.width=t.width,go.height=t.height;const l=go.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=go}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=bf("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=ls(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ls(i[s]/255)*255):i[s]=ls(i[s]);return{data:i,width:t.width,height:t.height}}else return Se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cE=0;class Ym{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cE++}),this.uuid=Rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(_p(l[h].image)):c.push(_p(l[h]))}else c=_p(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function _p(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?lE.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Se("Texture: Unable to serialize Texture."),{})}let uE=0;const xp=new J;class Jn extends js{constructor(t=Jn.DEFAULT_IMAGE,i=Jn.DEFAULT_MAPPING,s=ss,l=ss,c=Hn,h=Ia,d=Fa,p=ra,m=Jn.DEFAULT_ANISOTROPY,v=Vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uE++}),this.uuid=Rr(),this.name="",this.source=new Ym(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xp).x}get height(){return this.source.getSize(xp).y}get depth(){return this.source.getSize(xp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){Se(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){Se(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==VS)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zp:t.x=t.x-Math.floor(t.x);break;case ss:t.x=t.x<0?0:1;break;case jp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zp:t.y=t.y-Math.floor(t.y);break;case ss:t.y=t.y<0?0:1;break;case jp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=VS;Jn.DEFAULT_ANISOTROPY=1;const l0=class l0{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const p=t.elements,m=p[0],v=p[4],g=p[8],_=p[1],x=p[5],E=p[9],T=p[2],y=p[6],M=p[10];if(Math.abs(v-_)<.01&&Math.abs(g-T)<.01&&Math.abs(E-y)<.01){if(Math.abs(v+_)<.1&&Math.abs(g+T)<.1&&Math.abs(E+y)<.1&&Math.abs(m+x+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(m+1)/2,D=(x+1)/2,I=(M+1)/2,O=(v+_)/4,b=(g+T)/4,U=(E+y)/4;return L>D&&L>I?L<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(L),l=O/s,c=b/s):D>I?D<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(D),s=O/l,c=U/l):I<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(I),s=b/c,l=U/c),this.set(s,l,c,i),this}let w=Math.sqrt((y-E)*(y-E)+(g-T)*(g-T)+(_-v)*(_-v));return Math.abs(w)<.001&&(w=1),this.x=(y-E)/w,this.y=(g-T)/w,this.z=(_-v)/w,this.w=Math.acos((m+x+M-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Fe(this.x,t.x,i.x),this.y=Fe(this.y,t.y,i.y),this.z=Fe(this.z,t.z,i.z),this.w=Fe(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Fe(this.x,t,i),this.y=Fe(this.y,t,i),this.z=Fe(this.z,t,i),this.w=Fe(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Fe(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};l0.prototype.isVector4=!0;let Nn=l0;class fE extends js{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new Nn(0,0,t,i),this.scissorTest=!1,this.viewport=new Nn(0,0,t,i),this.textures=[];const l=s.count;for(let c=0;c<l;c++)this.textures[c]=new Jn({width:t,height:i,depth:s.depth}),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new Ym(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends fE{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class iM extends Jn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=ri,this.minFilter=ri,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hE extends Jn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=ri,this.minFilter=ri,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Nf=class Nf{constructor(t,i,s,l,c,h,d,p,m,v,g,_,x,E,T,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,p,m,v,g,_,x,E,T,y)}set(t,i,s,l,c,h,d,p,m,v,g,_,x,E,T,y){const M=this.elements;return M[0]=t,M[4]=i,M[8]=s,M[12]=l,M[1]=c,M[5]=h,M[9]=d,M[13]=p,M[2]=m,M[6]=v,M[10]=g,M[14]=_,M[3]=x,M[7]=E,M[11]=T,M[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nf().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/vo.setFromMatrixColumn(t,0).length(),c=1/vo.setFromMatrixColumn(t,1).length(),h=1/vo.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),v=Math.cos(c),g=Math.sin(c);if(t.order==="XYZ"){const _=h*v,x=h*g,E=d*v,T=d*g;i[0]=p*v,i[4]=-p*g,i[8]=m,i[1]=x+E*m,i[5]=_-T*m,i[9]=-d*p,i[2]=T-_*m,i[6]=E+x*m,i[10]=h*p}else if(t.order==="YXZ"){const _=p*v,x=p*g,E=m*v,T=m*g;i[0]=_+T*d,i[4]=E*d-x,i[8]=h*m,i[1]=h*g,i[5]=h*v,i[9]=-d,i[2]=x*d-E,i[6]=T+_*d,i[10]=h*p}else if(t.order==="ZXY"){const _=p*v,x=p*g,E=m*v,T=m*g;i[0]=_-T*d,i[4]=-h*g,i[8]=E+x*d,i[1]=x+E*d,i[5]=h*v,i[9]=T-_*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(t.order==="ZYX"){const _=h*v,x=h*g,E=d*v,T=d*g;i[0]=p*v,i[4]=E*m-x,i[8]=_*m+T,i[1]=p*g,i[5]=T*m+_,i[9]=x*m-E,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(t.order==="YZX"){const _=h*p,x=h*m,E=d*p,T=d*m;i[0]=p*v,i[4]=T-_*g,i[8]=E*g+x,i[1]=g,i[5]=h*v,i[9]=-d*v,i[2]=-m*v,i[6]=x*g+E,i[10]=_-T*g}else if(t.order==="XZY"){const _=h*p,x=h*m,E=d*p,T=d*m;i[0]=p*v,i[4]=-g,i[8]=m*v,i[1]=_*g+T,i[5]=h*v,i[9]=x*g-E,i[2]=E*g-x,i[6]=d*v,i[10]=T*g+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dE,t,pE)}lookAt(t,i,s){const l=this.elements;return Xi.subVectors(t,i),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),Is.crossVectors(s,Xi),Is.lengthSq()===0&&(Math.abs(s.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),Is.crossVectors(s,Xi)),Is.normalize(),Du.crossVectors(Xi,Is),l[0]=Is.x,l[4]=Du.x,l[8]=Xi.x,l[1]=Is.y,l[5]=Du.y,l[9]=Xi.y,l[2]=Is.z,l[6]=Du.z,l[10]=Xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],v=s[1],g=s[5],_=s[9],x=s[13],E=s[2],T=s[6],y=s[10],M=s[14],w=s[3],L=s[7],D=s[11],I=s[15],O=l[0],b=l[4],U=l[8],X=l[12],B=l[1],k=l[5],K=l[9],ct=l[13],F=l[2],st=l[6],Z=l[10],V=l[14],at=l[3],$=l[7],et=l[11],Mt=l[15];return c[0]=h*O+d*B+p*F+m*at,c[4]=h*b+d*k+p*st+m*$,c[8]=h*U+d*K+p*Z+m*et,c[12]=h*X+d*ct+p*V+m*Mt,c[1]=v*O+g*B+_*F+x*at,c[5]=v*b+g*k+_*st+x*$,c[9]=v*U+g*K+_*Z+x*et,c[13]=v*X+g*ct+_*V+x*Mt,c[2]=E*O+T*B+y*F+M*at,c[6]=E*b+T*k+y*st+M*$,c[10]=E*U+T*K+y*Z+M*et,c[14]=E*X+T*ct+y*V+M*Mt,c[3]=w*O+L*B+D*F+I*at,c[7]=w*b+L*k+D*st+I*$,c[11]=w*U+L*K+D*Z+I*et,c[15]=w*X+L*ct+D*V+I*Mt,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],h=t[1],d=t[5],p=t[9],m=t[13],v=t[2],g=t[6],_=t[10],x=t[14],E=t[3],T=t[7],y=t[11],M=t[15],w=p*x-m*_,L=d*x-m*g,D=d*_-p*g,I=h*x-m*v,O=h*_-p*v,b=h*g-d*v;return i*(T*w-y*L+M*D)-s*(E*w-y*I+M*O)+l*(E*L-T*I+M*b)-c*(E*D-T*O+y*b)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[1],h=t[5],d=t[9],p=t[2],m=t[6],v=t[10];return i*(h*v-d*m)-s*(c*v-d*p)+l*(c*m-h*p)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],v=t[8],g=t[9],_=t[10],x=t[11],E=t[12],T=t[13],y=t[14],M=t[15],w=i*d-s*h,L=i*p-l*h,D=i*m-c*h,I=s*p-l*d,O=s*m-c*d,b=l*m-c*p,U=v*T-g*E,X=v*y-_*E,B=v*M-x*E,k=g*y-_*T,K=g*M-x*T,ct=_*M-x*y,F=w*ct-L*K+D*k+I*B-O*X+b*U;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const st=1/F;return t[0]=(d*ct-p*K+m*k)*st,t[1]=(l*K-s*ct-c*k)*st,t[2]=(T*b-y*O+M*I)*st,t[3]=(_*O-g*b-x*I)*st,t[4]=(p*B-h*ct-m*X)*st,t[5]=(i*ct-l*B+c*X)*st,t[6]=(y*D-E*b-M*L)*st,t[7]=(v*b-_*D+x*L)*st,t[8]=(h*K-d*B+m*U)*st,t[9]=(s*B-i*K-c*U)*st,t[10]=(E*O-T*D+M*w)*st,t[11]=(g*D-v*O-x*w)*st,t[12]=(d*X-h*k-p*U)*st,t[13]=(i*k-s*X+l*U)*st,t[14]=(T*L-E*I-y*w)*st,t[15]=(v*I-g*L+_*w)*st,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=t.x,d=t.y,p=t.z,m=c*h,v=c*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,v*d+s,v*p-l*h,0,m*p-l*d,v*p+l*h,c*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,h){return this.set(1,s,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,m=c+c,v=h+h,g=d+d,_=c*m,x=c*v,E=c*g,T=h*v,y=h*g,M=d*g,w=p*m,L=p*v,D=p*g,I=s.x,O=s.y,b=s.z;return l[0]=(1-(T+M))*I,l[1]=(x+D)*I,l[2]=(E-L)*I,l[3]=0,l[4]=(x-D)*O,l[5]=(1-(_+M))*O,l[6]=(y+w)*O,l[7]=0,l[8]=(E+L)*b,l[9]=(y-w)*b,l[10]=(1-(_+T))*b,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const c=this.determinantAffine();if(c===0)return s.set(1,1,1),i.identity(),this;let h=vo.set(l[0],l[1],l[2]).length();const d=vo.set(l[4],l[5],l[6]).length(),p=vo.set(l[8],l[9],l[10]).length();c<0&&(h=-h),ma.copy(this);const m=1/h,v=1/d,g=1/p;return ma.elements[0]*=m,ma.elements[1]*=m,ma.elements[2]*=m,ma.elements[4]*=v,ma.elements[5]*=v,ma.elements[6]*=v,ma.elements[8]*=g,ma.elements[9]*=g,ma.elements[10]*=g,i.setFromRotationMatrix(ma),s.x=h,s.y=d,s.z=p,this}makePerspective(t,i,s,l,c,h,d=xa,p=!1){const m=this.elements,v=2*c/(i-t),g=2*c/(s-l),_=(i+t)/(i-t),x=(s+l)/(s-l);let E,T;if(p)E=c/(h-c),T=h*c/(h-c);else if(d===xa)E=-(h+c)/(h-c),T=-2*h*c/(h-c);else if(d===yf)E=-h/(h-c),T=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=v,m[4]=0,m[8]=_,m[12]=0,m[1]=0,m[5]=g,m[9]=x,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=T,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,c,h,d=xa,p=!1){const m=this.elements,v=2/(i-t),g=2/(s-l),_=-(i+t)/(i-t),x=-(s+l)/(s-l);let E,T;if(p)E=1/(h-c),T=h/(h-c);else if(d===xa)E=-2/(h-c),T=-(h+c)/(h-c);else if(d===yf)E=-1/(h-c),T=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=v,m[4]=0,m[8]=0,m[12]=_,m[1]=0,m[5]=g,m[9]=0,m[13]=x,m[2]=0,m[6]=0,m[10]=E,m[14]=T,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};Nf.prototype.isMatrix4=!0;let xn=Nf;const vo=new J,ma=new xn,dE=new J(0,0,0),pE=new J(1,1,1),Is=new J,Du=new J,Xi=new J,Dx=new xn,Nx=new Ys;class qs{constructor(t=0,i=0,s=0,l=qs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],v=l[9],g=l[2],_=l[6],x=l[10];switch(i){case"XYZ":this._y=Math.asin(Fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,x),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(_,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,x),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Fe(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Fe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,x));break;case"XZY":this._z=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(_,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,x),this._y=0);break;default:Se("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return Dx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dx,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Nx.setFromEuler(this),this.setFromQuaternion(Nx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qs.DEFAULT_ORDER="XYZ";class aM{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let mE=0;const Ux=new J,_o=new Ys,ts=new xn,Nu=new J,Bl=new J,gE=new J,vE=new Ys,Lx=new J(1,0,0),Ox=new J(0,1,0),Px=new J(0,0,1),Ix={type:"added"},_E={type:"removed"},xo={type:"childadded",child:null},Sp={type:"childremoved",child:null};class pi extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mE++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pi.DEFAULT_UP.clone();const t=new J,i=new qs,s=new Ys,l=new J(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new xn},normalMatrix:{value:new Te}}),this.matrix=new xn,this.matrixWorld=new xn,this.matrixAutoUpdate=pi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aM,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return _o.setFromAxisAngle(t,i),this.quaternion.multiply(_o),this}rotateOnWorldAxis(t,i){return _o.setFromAxisAngle(t,i),this.quaternion.premultiply(_o),this}rotateX(t){return this.rotateOnAxis(Lx,t)}rotateY(t){return this.rotateOnAxis(Ox,t)}rotateZ(t){return this.rotateOnAxis(Px,t)}translateOnAxis(t,i){return Ux.copy(t).applyQuaternion(this.quaternion),this.position.add(Ux.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Lx,t)}translateY(t){return this.translateOnAxis(Ox,t)}translateZ(t){return this.translateOnAxis(Px,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?Nu.copy(t):Nu.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Bl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Bl,Nu,this.up):ts.lookAt(Nu,Bl,this.up),this.quaternion.setFromRotationMatrix(ts),l&&(ts.extractRotation(l.matrixWorld),_o.setFromRotationMatrix(ts),this.quaternion.premultiply(_o.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ze("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ix),xo.child=t,this.dispatchEvent(xo),xo.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(_E),Sp.child=t,this.dispatchEvent(Sp),Sp.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ix),xo.child=t,this.dispatchEvent(xo),xo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bl,t,gE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bl,vE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const c=this.children;for(let h=0,d=c.length;h<d;h++)c[h].updateWorldMatrix(!1,!0,s)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const g=p[m];c(t.shapes,g)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(t.materials,this.material[p]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(t.animations,p))}}if(i){const d=h(t.geometries),p=h(t.materials),m=h(t.textures),v=h(t.images),g=h(t.shapes),_=h(t.skeletons),x=h(t.animations),E=h(t.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),g.length>0&&(s.shapes=g),_.length>0&&(s.skeletons=_),x.length>0&&(s.animations=x),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const m in d){const v=d[m];delete v.metadata,p.push(v)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}pi.DEFAULT_UP=new J(0,1,0);pi.DEFAULT_MATRIX_AUTO_UPDATE=!0;pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Sa extends pi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xE={type:"move"};class Mp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){h=!0;for(const T of t.hand.values()){const y=i.getJointPose(T,s),M=this._getHandJoint(m,T);y!==null&&(M.matrix.fromArray(y.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=y.radius),M.visible=y!==null}const v=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],_=v.position.distanceTo(g.position),x=.02,E=.005;m.inputState.pinching&&_>x+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&_<=x-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(xE)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new Sa;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const sM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},Uu={h:0,s:0,l:0};function yp(r,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(t-r)*6*i:i<1/2?t:i<2/3?r+(t-r)*6*(2/3-i):r}class ye{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=ke.workingColorSpace){return this.r=t,this.g=i,this.b=s,ke.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=ke.workingColorSpace){if(t=aE(t,1),i=Fe(i,0,1),s=Fe(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=yp(h,c,t+1/3),this.g=yp(h,c,t),this.b=yp(h,c,t-1/3)}return ke.colorSpaceToWorking(this,l),this}setStyle(t,i=Bn){function s(c){c!==void 0&&parseFloat(c)<1&&Se("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseFloat(c[1]))/100,Math.min(100,parseFloat(c[2]))/100,Math.min(100,parseFloat(c[3]))/100,i);break;case"hsl":case"hsla":if(c=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:Se("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);Se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Bn){const s=sM[t.toLowerCase()];return s!==void 0?this.setHex(s,i):Se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Bo(t.r),this.g=Bo(t.g),this.b=Bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Bn){return ke.workingToColorSpace(fi.copy(this),t),Math.round(Fe(fi.r*255,0,255))*65536+Math.round(Fe(fi.g*255,0,255))*256+Math.round(Fe(fi.b*255,0,255))}getHexString(t=Bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=ke.workingColorSpace){ke.workingToColorSpace(fi.copy(this),i);const s=fi.r,l=fi.g,c=fi.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let p,m;const v=(d+h)/2;if(d===h)p=0,m=0;else{const g=h-d;switch(m=v<=.5?g/(h+d):g/(2-h-d),h){case s:p=(l-c)/g+(l<c?6:0);break;case l:p=(c-s)/g+2;break;case c:p=(s-l)/g+4;break}p/=6}return t.h=p,t.s=m,t.l=v,t}getRGB(t,i=ke.workingColorSpace){return ke.workingToColorSpace(fi.copy(this),i),t.r=fi.r,t.g=fi.g,t.b=fi.b,t}getStyle(t=Bn){ke.workingToColorSpace(fi.copy(this),t);const i=fi.r,s=fi.g,l=fi.b;return t!==Bn?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(zs),this.setHSL(zs.h+t,zs.s+i,zs.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(zs),t.getHSL(Uu);const s=mp(zs.h,Uu.h,i),l=mp(zs.s,Uu.s,i),c=mp(zs.l,Uu.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fi=new ye;ye.NAMES=sM;class zx extends pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qs,this.environmentIntensity=1,this.environmentRotation=new qs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const ga=new J,es=new J,bp=new J,ns=new J,So=new J,Mo=new J,Fx=new J,Ep=new J,Tp=new J,Ap=new J,wp=new Nn,Rp=new Nn,Cp=new Nn;class oa{constructor(t=new J,i=new J,s=new J){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),ga.subVectors(t,i),l.cross(ga);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){ga.subVectors(l,i),es.subVectors(s,i),bp.subVectors(t,i);const h=ga.dot(ga),d=ga.dot(es),p=ga.dot(bp),m=es.dot(es),v=es.dot(bp),g=h*m-d*d;if(g===0)return c.set(0,0,0),null;const _=1/g,x=(m*p-d*v)*_,E=(h*v-d*p)*_;return c.set(1-x-E,E,x)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,i,s,l,c,h,d,p){return this.getBarycoord(t,i,s,l,ns)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,ns.x),p.addScaledVector(h,ns.y),p.addScaledVector(d,ns.z),p)}static getInterpolatedAttribute(t,i,s,l,c,h){return wp.setScalar(0),Rp.setScalar(0),Cp.setScalar(0),wp.fromBufferAttribute(t,i),Rp.fromBufferAttribute(t,s),Cp.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(wp,c.x),h.addScaledVector(Rp,c.y),h.addScaledVector(Cp,c.z),h}static isFrontFacing(t,i,s,l){return ga.subVectors(s,i),es.subVectors(t,i),ga.cross(es).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ga.subVectors(this.c,this.b),es.subVectors(this.a,this.b),ga.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return oa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return oa.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return oa.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return oa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return oa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let h,d;So.subVectors(l,s),Mo.subVectors(c,s),Ep.subVectors(t,s);const p=So.dot(Ep),m=Mo.dot(Ep);if(p<=0&&m<=0)return i.copy(s);Tp.subVectors(t,l);const v=So.dot(Tp),g=Mo.dot(Tp);if(v>=0&&g<=v)return i.copy(l);const _=p*g-v*m;if(_<=0&&p>=0&&v<=0&&p-v>0)return h=p/(p-v),i.copy(s).addScaledVector(So,h);Ap.subVectors(t,c);const x=So.dot(Ap),E=Mo.dot(Ap);if(E>=0&&x<=E)return i.copy(c);const T=x*m-p*E;if(T<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(s).addScaledVector(Mo,d);const y=v*E-x*g;if(y<=0&&g-v>=0&&x-E>=0)return Fx.subVectors(c,l),d=(g-v)/(g-v+(x-E)),i.copy(l).addScaledVector(Fx,d);const M=1/(y+T+_);return h=T*M,d=_*M,i.copy(s).addScaledVector(So,h).addScaledVector(Mo,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ic{constructor(t=new J(1/0,1/0,1/0),i=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(va.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(va.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=va.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let h=0,d=c.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,va):va.fromBufferAttribute(c,h),va.applyMatrix4(t.matrixWorld),this.expandByPoint(va);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lu.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Lu.copy(s.boundingBox)),Lu.applyMatrix4(t.matrixWorld),this.union(Lu)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,va),va.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hl),Ou.subVectors(this.max,Hl),yo.subVectors(t.a,Hl),bo.subVectors(t.b,Hl),Eo.subVectors(t.c,Hl),Fs.subVectors(bo,yo),Bs.subVectors(Eo,bo),_r.subVectors(yo,Eo);let i=[0,-Fs.z,Fs.y,0,-Bs.z,Bs.y,0,-_r.z,_r.y,Fs.z,0,-Fs.x,Bs.z,0,-Bs.x,_r.z,0,-_r.x,-Fs.y,Fs.x,0,-Bs.y,Bs.x,0,-_r.y,_r.x,0];return!Dp(i,yo,bo,Eo,Ou)||(i=[1,0,0,0,1,0,0,0,1],!Dp(i,yo,bo,Eo,Ou))?!1:(Pu.crossVectors(Fs,Bs),i=[Pu.x,Pu.y,Pu.z],Dp(i,yo,bo,Eo,Ou))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,va).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(va).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const is=[new J,new J,new J,new J,new J,new J,new J,new J],va=new J,Lu=new ic,yo=new J,bo=new J,Eo=new J,Fs=new J,Bs=new J,_r=new J,Hl=new J,Ou=new J,Pu=new J,xr=new J;function Dp(r,t,i,s,l){for(let c=0,h=r.length-3;c<=h;c+=3){xr.fromArray(r,c);const d=l.x*Math.abs(xr.x)+l.y*Math.abs(xr.y)+l.z*Math.abs(xr.z),p=t.dot(xr),m=i.dot(xr),v=s.dot(xr);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>d)return!1}return!0}const Fn=new J,Iu=new oe;let SE=0;class Re extends js{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:SE++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=$S,this.updateRanges=[],this.gpuType=za,this.version=0,this._normalizationScale=t!==void 0?Lf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Iu.fromBufferAttribute(this,i),Iu.applyMatrix3(t),this.setXY(i,Iu.x,Iu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Fn.fromBufferAttribute(this,i),Fn.applyMatrix3(t),this.setXYZ(i,Fn.x,Fn.y,Fn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)Fn.fromBufferAttribute(this,i),Fn.applyMatrix4(t),this.setXYZ(i,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Fn.fromBufferAttribute(this,i),Fn.applyNormalMatrix(t),this.setXYZ(i,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Fn.fromBufferAttribute(this,i),Fn.transformDirection(t),this.setXYZ(i,Fn.x,Fn.y,Fn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),c=this._normalize(c)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):eM(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):nM(t,this.array)}}class rM extends Re{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class oM extends Re{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class on extends Re{constructor(t,i,s){super(new Float32Array(t),i,s)}}const ME=new ic,Gl=new J,Np=new J;class ac{constructor(t=new J,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):ME.setFromPoints(t).getCenter(s);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gl.subVectors(t,this.center);const i=Gl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Gl,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Np.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gl.copy(t.center).add(Np)),this.expandByPoint(Gl.copy(t.center).sub(Np))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let yE=0;const sa=new xn,Up=new pi,To=new J,Wi=new ic,Vl=new ic,Kn=new J;class En extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yE++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tE(t)?oM:rM)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new Te().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return sa.makeRotationFromQuaternion(t),this.applyMatrix4(sa),this}rotateX(t){return sa.makeRotationX(t),this.applyMatrix4(sa),this}rotateY(t){return sa.makeRotationY(t),this.applyMatrix4(sa),this}rotateZ(t){return sa.makeRotationZ(t),this.applyMatrix4(sa),this}translate(t,i,s){return sa.makeTranslation(t,i,s),this.applyMatrix4(sa),this}scale(t,i,s){return sa.makeScale(t,i,s),this.applyMatrix4(sa),this}lookAt(t){return Up.lookAt(t),Up.updateMatrix(),this.applyMatrix4(Up.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(To).negate(),this.translate(To.x,To.y,To.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new on(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&Se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ic);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Wi.setFromBufferAttribute(c),this.morphTargetsRelative?(Kn.addVectors(this.boundingBox.min,Wi.min),this.boundingBox.expandByPoint(Kn),Kn.addVectors(this.boundingBox.max,Wi.max),this.boundingBox.expandByPoint(Kn)):(this.boundingBox.expandByPoint(Wi.min),this.boundingBox.expandByPoint(Wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ac);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){const s=this.boundingSphere.center;if(Wi.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Vl.setFromBufferAttribute(d),this.morphTargetsRelative?(Kn.addVectors(Wi.min,Vl.min),Wi.expandByPoint(Kn),Kn.addVectors(Wi.max,Vl.max),Wi.expandByPoint(Kn)):(Wi.expandByPoint(Vl.min),Wi.expandByPoint(Vl.max))}Wi.getCenter(s);let l=0;for(let c=0,h=t.count;c<h;c++)Kn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(Kn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,v=d.count;m<v;m++)Kn.fromBufferAttribute(d,m),p&&(To.fromBufferAttribute(t,m),Kn.add(To)),l=Math.max(l,s.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new Re(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const d=[],p=[],m=new Uint8Array(s.count);for(let X=0;X<s.count;X++)d[X]=new J,p[X]=new J;const v=new J,g=new J,_=new J,x=new oe,E=new oe,T=new oe,y=new J,M=new J;function w(X,B,k){m[X]=m[B]=m[k]=1,v.fromBufferAttribute(s,X),g.fromBufferAttribute(s,B),_.fromBufferAttribute(s,k),x.fromBufferAttribute(c,X),E.fromBufferAttribute(c,B),T.fromBufferAttribute(c,k),g.sub(v),_.sub(v),E.sub(x),T.sub(x);const K=1/(E.x*T.y-T.x*E.y);isFinite(K)&&(y.copy(g).multiplyScalar(T.y).addScaledVector(_,-E.y).multiplyScalar(K),M.copy(_).multiplyScalar(E.x).addScaledVector(g,-T.x).multiplyScalar(K),d[X].add(y),d[B].add(y),d[k].add(y),p[X].add(M),p[B].add(M),p[k].add(M))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let X=0,B=L.length;X<B;++X){const k=L[X],K=k.start,ct=k.count;for(let F=K,st=K+ct;F<st;F+=3)w(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const D=new J,I=new J,O=new J,b=new J;function U(X){O.fromBufferAttribute(l,X),b.copy(O);const B=d[X];D.copy(B),D.sub(O.multiplyScalar(O.dot(B))).normalize(),I.crossVectors(b,B);const K=I.dot(p[X])<0?-1:1;h.setXYZW(X,D.x,D.y,D.z,K)}for(let X=0,B=s.count;X<B;++X)m[X]&&U(X);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Re(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,x=s.count;_<x;_++)s.setXYZ(_,0,0,0);const l=new J,c=new J,h=new J,d=new J,p=new J,m=new J,v=new J,g=new J;if(t)for(let _=0,x=t.count;_<x;_+=3){const E=t.getX(_+0),T=t.getX(_+1),y=t.getX(_+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,y),v.subVectors(h,c),g.subVectors(l,c),v.cross(g),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,T),m.fromBufferAttribute(s,y),d.add(v),p.add(v),m.add(v),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(y,m.x,m.y,m.z)}else for(let _=0,x=i.count;_<x;_+=3)l.fromBufferAttribute(i,_+0),c.fromBufferAttribute(i,_+1),h.fromBufferAttribute(i,_+2),v.subVectors(h,c),g.subVectors(l,c),v.cross(g),s.setXYZ(_+0,v.x,v.y,v.z),s.setXYZ(_+1,v.x,v.y,v.z),s.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Kn.fromBufferAttribute(t,i),Kn.normalize(),t.setXYZ(i,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(d,p){const m=d.array,v=d.itemSize,g=d.normalized,_=new m.constructor(p.length*v);let x=0,E=0;for(let T=0,y=p.length;T<y;T++){d.isInterleavedBufferAttribute?x=p[T]*d.data.stride+d.offset:x=p[T]*v;for(let M=0;M<v;M++)_[E++]=m[x++]}return new Re(_,v,g)}if(this.index===null)return Se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new En,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,s);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let v=0,g=m.length;v<g;v++){const _=m[v],x=t(_,s);p.push(x)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let g=0,_=m.length;g<_;g++){const x=m[g];v.push(x.toJSON(t.data))}v.length>0&&(l[p]=v,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const c=t.morphAttributes;for(const m in c){const v=[],g=c[m];for(let _=0,x=g.length;_<x;_++)v.push(g[_].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let m=0,v=h.length;m<v;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bE{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=$S,this.updateRanges=[],this.version=0,this.uuid=Rr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[t+l]=i.array[s+l];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const i=Bx(this.array);t.arrayBuffers[i]===void 0&&(t.arrayBuffers[i]=this.array.slice(0).buffer);const s=new this.array.constructor(t.arrayBuffers[i]),l=new this.constructor(s,this.stride);return l.setUsage(this.usage),l}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const i=Bx(this.array);t.arrayBuffers[i]===void 0&&(t.arrayBuffers[i]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const s={uuid:this.uuid,buffer:i,type:this.array.constructor.name,stride:this.stride};return s.usage=this.usage,s}}function Bx(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Rr()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}const Si=new J;class Tf{constructor(t,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=l,this._normalizationScale=t!==void 0?Lf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)Si.fromBufferAttribute(this,i),Si.applyMatrix4(t),this.setXYZ(i,Si.x,Si.y,Si.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Si.fromBufferAttribute(this,i),Si.applyNormalMatrix(t),this.setXYZ(i,Si.x,Si.y,Si.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Si.fromBufferAttribute(this,i),Si.transformDirection(t),this.setXYZ(i,Si.x,Si.y,Si.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(t,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,l){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),c=this._normalize(c)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this.data.array[t+3]=c,this}clone(t){if(t===void 0){Ef("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new Re(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Tf(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ef("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):eM(t,this.data.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):nM(t,this.data.array)}}const Lp=new J,EE=new J,TE=new Te;class Oa{constructor(t=new J(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Lp.subVectors(s,i).cross(EE.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(Lp),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const h=-(t.start.dot(this.normal)+this.constant)/c;return s===!0&&(h<0||h>1)?null:i.copy(t.start).addScaledVector(l,h)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||TE.getNormalMatrix(t),l=this.coplanarPoint(Lp).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let AE=0;class Cr extends js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:AE++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=Er,this.side=Ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=BS,this.blendDst=HS,this.blendEquation=Lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Jl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Z1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pp,this.stencilZFail=pp,this.stencilZPass=pp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){Se(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){Se(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new Oa().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new oe().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class rs extends Cr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ao;const kl=new J,wo=new J,Ro=new J,Co=new oe,Xl=new oe,lM=new xn,zu=new J,Wl=new J,Fu=new J,Hx=new oe,Op=new oe,Gx=new oe;class Xs extends pi{constructor(t=new rs){if(super(),this.isSprite=!0,this.type="Sprite",Ao===void 0){Ao=new En;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new bE(i,5);Ao.setIndex([0,1,2,0,2,3]),Ao.setAttribute("position",new Tf(s,3,0,!1)),Ao.setAttribute("uv",new Tf(s,2,3,!1))}this.geometry=Ao,this.material=t,this.center=new oe(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,i){t.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wo.setFromMatrixScale(this.matrixWorld),lM.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ro.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wo.multiplyScalar(-Ro.z);const s=this.material.rotation;let l,c;s!==0&&(c=Math.cos(s),l=Math.sin(s));const h=this.center;Bu(zu.set(-.5,-.5,0),Ro,h,wo,l,c),Bu(Wl.set(.5,-.5,0),Ro,h,wo,l,c),Bu(Fu.set(.5,.5,0),Ro,h,wo,l,c),Hx.set(0,0),Op.set(1,0),Gx.set(1,1);let d=t.ray.intersectTriangle(zu,Wl,Fu,!1,kl);if(d===null&&(Bu(Wl.set(-.5,.5,0),Ro,h,wo,l,c),Op.set(0,1),d=t.ray.intersectTriangle(zu,Fu,Wl,!1,kl),d===null))return;const p=t.ray.origin.distanceTo(kl);p<t.near||p>t.far||i.push({distance:p,point:kl.clone(),uv:oa.getInterpolation(kl,zu,Wl,Fu,Hx,Op,Gx,new oe),face:null,object:this})}copy(t,i){return super.copy(t,i),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const i=super.toJSON(t);return i.object.center=this.center.toArray(),i}}function Bu(r,t,i,s,l,c){Co.subVectors(r,i).addScalar(.5).multiply(s),l!==void 0?(Xl.x=c*Co.x-l*Co.y,Xl.y=l*Co.x+c*Co.y):Xl.copy(Co),r.copy(t),r.x+=Xl.x,r.y+=Xl.y,r.applyMatrix4(lM)}const as=new J,Pp=new J,Hu=new J,Gu=new J;class sc{constructor(t=new J,i=new J(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=as.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,i),as.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){Pp.copy(t).add(i).multiplyScalar(.5),Hu.copy(i).sub(t).normalize(),Gu.copy(this.origin).sub(Pp);const c=t.distanceTo(i)*.5,h=-this.direction.dot(Hu),d=Gu.dot(this.direction),p=-Gu.dot(Hu),m=Gu.lengthSq(),v=Math.abs(1-h*h);let g,_,x,E;if(v>0)if(g=h*p-d,_=h*d-p,E=c*v,g>=0)if(_>=-E)if(_<=E){const T=1/v;g*=T,_*=T,x=g*(g+h*_+2*d)+_*(h*g+_+2*p)+m}else _=c,g=Math.max(0,-(h*_+d)),x=-g*g+_*(_+2*p)+m;else _=-c,g=Math.max(0,-(h*_+d)),x=-g*g+_*(_+2*p)+m;else _<=-E?(g=Math.max(0,-(-h*c+d)),_=g>0?-c:Math.min(Math.max(-c,-p),c),x=-g*g+_*(_+2*p)+m):_<=E?(g=0,_=Math.min(Math.max(-c,-p),c),x=_*(_+2*p)+m):(g=Math.max(0,-(h*c+d)),_=g>0?c:Math.min(Math.max(-c,-p),c),x=-g*g+_*(_+2*p)+m);else _=h>0?-c:c,g=Math.max(0,-(h*_+d)),x=-g*g+_*(_+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Pp).addScaledVector(Hu,_),x}intersectSphere(t,i){if(t.radius<0)return null;as.subVectors(t.center,this.origin);const s=as.dot(this.direction),l=as.dot(as)-s*s,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,h,d,p;const m=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,_=this.origin;return m>=0?(s=(t.min.x-_.x)*m,l=(t.max.x-_.x)*m):(s=(t.max.x-_.x)*m,l=(t.min.x-_.x)*m),v>=0?(c=(t.min.y-_.y)*v,h=(t.max.y-_.y)*v):(c=(t.max.y-_.y)*v,h=(t.min.y-_.y)*v),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),g>=0?(d=(t.min.z-_.z)*g,p=(t.max.z-_.z)*g):(d=(t.max.z-_.z)*g,p=(t.min.z-_.z)*g),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,i,s,l,c){const h=this.origin,d=this.direction,p=d.x,m=d.y,v=d.z,g=t.x-h.x,_=t.y-h.y,x=t.z-h.z,E=i.x-h.x,T=i.y-h.y,y=i.z-h.z,M=s.x-h.x,w=s.y-h.y,L=s.z-h.z,D=Math.abs(p),I=Math.abs(m),O=Math.abs(v);let b,U,X,B,k,K,ct,F,st,Z,V,at;if(D>=I&&D>=O?(X=p,K=g,st=E,at=M,p>=0?(b=m,U=v,B=_,k=x,ct=T,F=y,Z=w,V=L):(b=v,U=m,B=x,k=_,ct=y,F=T,Z=L,V=w)):I>=O?(X=m,K=_,st=T,at=w,m>=0?(b=v,U=p,B=x,k=g,ct=y,F=E,Z=L,V=M):(b=p,U=v,B=g,k=x,ct=E,F=y,Z=M,V=L)):(X=v,K=x,st=y,at=L,v>=0?(b=p,U=m,B=g,k=_,ct=E,F=T,Z=M,V=w):(b=m,U=p,B=_,k=g,ct=T,F=E,Z=w,V=M)),X===0)return null;const $=b/X,et=U/X,Mt=1/X,bt=B-$*K,Vt=k-et*K,N=ct-$*st,j=F-et*st,W=Z-$*at,_t=V-et*at,vt=W*j-_t*N,wt=bt*_t-Vt*W,jt=N*Vt-j*bt;if(l){if(vt<0||wt<0||jt<0)return null}else if((vt<0||wt<0||jt<0)&&(vt>0||wt>0||jt>0))return null;const St=vt+wt+jt;if(St===0)return null;const Nt=Mt*(vt*K+wt*st+jt*at);return(St>0?Nt<0:Nt>0)?null:this.at(Nt/St,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vo extends Cr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qs,this.combine=GS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Vx=new xn,Sr=new sc,Vu=new ac,kx=new J,ku=new J,Xu=new J,Wu=new J,Ip=new J,Yu=new J,Xx=new J,qu=new J;class oi extends pi{constructor(t=new En,i=new Vo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){Yu.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const v=d[p],g=c[p];v!==0&&(Ip.fromBufferAttribute(g,t),h?Yu.addScaledVector(Ip,v):Yu.addScaledVector(Ip.sub(i),v))}i.add(Yu)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Vu.copy(s.boundingSphere),Vu.applyMatrix4(c),Sr.copy(t.ray).recast(t.near),!(Vu.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(Vu,kx)===null||Sr.origin.distanceToSquared(kx)>(t.far-t.near)**2))&&(Vx.copy(c).invert(),Sr.copy(t.ray).applyMatrix4(Vx),!(s.boundingBox!==null&&Sr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,Sr)))}_computeIntersections(t,i,s){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,v=c.attributes.uv1,g=c.attributes.normal,_=c.groups,x=c.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,T=_.length;E<T;E++){const y=_[E],M=h[y.materialIndex],w=Math.max(y.start,x.start),L=Math.min(d.count,Math.min(y.start+y.count,x.start+x.count));for(let D=w,I=L;D<I;D+=3){const O=d.getX(D),b=d.getX(D+1),U=d.getX(D+2);l=Zu(this,M,t,s,m,v,g,O,b,U),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,x.start),T=Math.min(d.count,x.start+x.count);for(let y=E,M=T;y<M;y+=3){const w=d.getX(y),L=d.getX(y+1),D=d.getX(y+2);l=Zu(this,h,t,s,m,v,g,w,L,D),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,T=_.length;E<T;E++){const y=_[E],M=h[y.materialIndex],w=Math.max(y.start,x.start),L=Math.min(p.count,Math.min(y.start+y.count,x.start+x.count));for(let D=w,I=L;D<I;D+=3){const O=D,b=D+1,U=D+2;l=Zu(this,M,t,s,m,v,g,O,b,U),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,x.start),T=Math.min(p.count,x.start+x.count);for(let y=E,M=T;y<M;y+=3){const w=y,L=y+1,D=y+2;l=Zu(this,h,t,s,m,v,g,w,L,D),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function wE(r,t,i,s,l,c,h,d){let p;if(t.side===Ni?p=s.intersectTriangle(h,c,l,!0,d):p=s.intersectTriangle(l,c,h,t.side===Ar,d),p===null)return null;qu.copy(d),qu.applyMatrix4(r.matrixWorld);const m=i.ray.origin.distanceTo(qu);return m<i.near||m>i.far?null:{distance:m,point:qu.clone(),object:r}}function Zu(r,t,i,s,l,c,h,d,p,m){r.getVertexPosition(d,ku),r.getVertexPosition(p,Xu),r.getVertexPosition(m,Wu);const v=wE(r,t,i,s,ku,Xu,Wu,Xx);if(v){const g=new J;oa.getBarycoord(Xx,ku,Xu,Wu,g),l&&(v.uv=oa.getInterpolatedAttribute(l,d,p,m,g,new oe)),c&&(v.uv1=oa.getInterpolatedAttribute(c,d,p,m,g,new oe)),h&&(v.normal=oa.getInterpolatedAttribute(h,d,p,m,g,new J),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const _={a:d,b:p,c:m,normal:new J,materialIndex:0};oa.getNormal(ku,Xu,Wu,_.normal),v.face=_,v.barycoord=g}return v}class RE extends Jn{constructor(t=null,i=1,s=1,l,c,h,d,p,m=ri,v=ri,g,_){super(null,h,d,p,m,v,l,c,g,_),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Mr=new ac,CE=new oe(.5,.5),ju=new J;class Af{constructor(t=new Oa,i=new Oa,s=new Oa,l=new Oa,c=new Oa,h=new Oa){this.planes=[t,i,s,l,c,h]}set(t,i,s,l,c,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=xa,s=!1){const l=this.planes,c=t.elements,h=c[0],d=c[1],p=c[2],m=c[3],v=c[4],g=c[5],_=c[6],x=c[7],E=c[8],T=c[9],y=c[10],M=c[11],w=c[12],L=c[13],D=c[14],I=c[15];if(l[0].setComponents(m-h,x-v,M-E,I-w).normalize(),l[1].setComponents(m+h,x+v,M+E,I+w).normalize(),l[2].setComponents(m+d,x+g,M+T,I+L).normalize(),l[3].setComponents(m-d,x-g,M-T,I-L).normalize(),s)l[4].setComponents(p,_,y,D).normalize(),l[5].setComponents(m-p,x-_,M-y,I-D).normalize();else if(l[4].setComponents(m-p,x-_,M-y,I-D).normalize(),i===xa)l[5].setComponents(m+p,x+_,M+y,I+D).normalize();else if(i===yf)l[5].setComponents(p,_,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Mr.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(t){Mr.center.set(0,0,0);const i=CE.distanceTo(t.center);return Mr.radius=.7071067811865476+i,Mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(ju.x=l.normal.x>0?t.max.x:t.min.x,ju.y=l.normal.y>0?t.max.y:t.min.y,ju.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(ju)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Wx=new xn;class qm{constructor(){this.coordinateSystem=xa,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const c=i[l];Wx.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),s[l]===void 0&&(s[l]=new Af),s[l].setFromProjectionMatrix(Wx,c.coordinateSystem,c.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new Af),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new qm().copy(this)}}class DE extends Cr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const wf=new J,Rf=new J,Yx=new xn,Yl=new sc,Ku=new ac,zp=new J,qx=new J;class NE extends pi{constructor(t=new En,i=new DE){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)wf.fromBufferAttribute(i,l-1),Rf.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=wf.distanceTo(Rf);t.setAttribute("lineDistance",new on(s,1))}else Se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Ku.copy(s.boundingSphere),Ku.applyMatrix4(l),Ku.radius+=c,t.ray.intersectsSphere(Ku)===!1)return;Yx.copy(l).invert(),Yl.copy(t.ray).applyMatrix4(Yx);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=this.isLineSegments?2:1,v=s.index,_=s.attributes.position;if(v!==null){const x=Math.max(0,h.start),E=Math.min(v.count,h.start+h.count);for(let T=x,y=E-1;T<y;T+=m){const M=v.getX(T),w=v.getX(T+1),L=Qu(this,t,Yl,p,M,w,T);L&&i.push(L)}if(this.isLineLoop){const T=v.getX(E-1),y=v.getX(x),M=Qu(this,t,Yl,p,T,y,E-1);M&&i.push(M)}}else{const x=Math.max(0,h.start),E=Math.min(_.count,h.start+h.count);for(let T=x,y=E-1;T<y;T+=m){const M=Qu(this,t,Yl,p,T,T+1,T);M&&i.push(M)}if(this.isLineLoop){const T=Qu(this,t,Yl,p,E-1,x,E-1);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Qu(r,t,i,s,l,c,h){const d=r.geometry.attributes.position;if(wf.fromBufferAttribute(d,l),Rf.fromBufferAttribute(d,c),i.distanceSqToSegment(wf,Rf,zp,qx)>s)return;zp.applyMatrix4(r.matrixWorld);const m=t.ray.origin.distanceTo(zp);if(!(m<t.near||m>t.far))return{distance:m,point:qx.clone().applyMatrix4(r.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:r}}const Zx=new J,jx=new J;class UE extends NE{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)Zx.fromBufferAttribute(i,l),jx.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+Zx.distanceTo(jx);t.setAttribute("lineDistance",new on(s,1))}else Se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class LE extends Cr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Kx=new xn,wm=new sc,Ju=new ac,$u=new J;class Tr extends pi{constructor(t=new En,i=new LE){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Ju.copy(s.boundingSphere),Ju.applyMatrix4(l),Ju.radius+=c,t.ray.intersectsSphere(Ju)===!1)return;Kx.copy(l).invert(),wm.copy(t.ray).applyMatrix4(Kx);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=s.index,g=s.attributes.position;if(m!==null){const _=Math.max(0,h.start),x=Math.min(m.count,h.start+h.count);for(let E=_,T=x;E<T;E++){const y=m.getX(E);$u.fromBufferAttribute(g,y),Qx($u,y,p,l,t,i,this)}}else{const _=Math.max(0,h.start),x=Math.min(g.count,h.start+h.count);for(let E=_,T=x;E<T;E++)$u.fromBufferAttribute(g,E),Qx($u,E,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Qx(r,t,i,s,l,c,h){const d=wm.distanceSqToPoint(r);if(d<i){const p=new J;wm.closestPointToPoint(r,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:h})}}class cM extends Jn{constructor(t=[],i=Ho,s,l,c,h,d,p,m,v){super(t,i,s,l,c,h,d,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rc extends Jn{constructor(t,i,s,l,c,h,d,p,m){super(t,i,s,l,c,h,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ko extends Jn{constructor(t,i,s=Ba,l,c,h,d=ri,p=ri,m,v=Ws,g=1){if(v!==Ws&&v!==ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:t,height:i,depth:g};super(_,l,c,h,d,p,v,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ym(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class uM extends ko{constructor(t,i=Ba,s=Ho,l,c,h=ri,d=ri,p,m=Ws){const v={width:t,height:t,depth:1},g=[v,v,v,v,v,v];super(t,t,i,s,l,c,h,d,p,m),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class fM extends Jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class oc extends En{constructor(t=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],m=[],v=[],g=[];let _=0,x=0;E("z","y","x",-1,-1,s,i,t,h,c,0),E("z","y","x",1,-1,s,i,-t,h,c,1),E("x","z","y",1,1,t,s,i,l,h,2),E("x","z","y",1,-1,t,s,-i,l,h,3),E("x","y","z",1,-1,t,i,s,l,c,4),E("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new on(m,3)),this.setAttribute("normal",new on(v,3)),this.setAttribute("uv",new on(g,2));function E(T,y,M,w,L,D,I,O,b,U,X){const B=D/b,k=I/U,K=D/2,ct=I/2,F=O/2,st=b+1,Z=U+1;let V=0,at=0;const $=new J;for(let et=0;et<Z;et++){const Mt=et*k-ct;for(let bt=0;bt<st;bt++){const Vt=bt*B-K;$[T]=Vt*w,$[y]=Mt*L,$[M]=F,m.push($.x,$.y,$.z),$[T]=0,$[y]=0,$[M]=O>0?1:-1,v.push($.x,$.y,$.z),g.push(bt/b),g.push(1-et/U),V+=1}}for(let et=0;et<U;et++)for(let Mt=0;Mt<b;Mt++){const bt=_+Mt+st*et,Vt=_+Mt+st*(et+1),N=_+(Mt+1)+st*(et+1),j=_+(Mt+1)+st*et;p.push(bt,Vt,j),p.push(Vt,N,j),at+=6}d.addGroup(x,at,X),x+=at,_+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Zm extends En{constructor(t=1,i=1,s=1,l=32,c=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const v=[],g=[],_=[],x=[];let E=0;const T=[],y=s/2;let M=0;w(),h===!1&&(t>0&&L(!0),i>0&&L(!1)),this.setIndex(v),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(_,3)),this.setAttribute("uv",new on(x,2));function w(){const D=new J,I=new J;let O=0;const b=(i-t)/s;for(let U=0;U<=c;U++){const X=[],B=U/c,k=B*(i-t)+t;for(let K=0;K<=l;K++){const ct=K/l,F=ct*p+d,st=Math.sin(F),Z=Math.cos(F);I.x=k*st,I.y=-B*s+y,I.z=k*Z,g.push(I.x,I.y,I.z),D.set(st,b,Z).normalize(),_.push(D.x,D.y,D.z),x.push(ct,1-B),X.push(E++)}T.push(X)}for(let U=0;U<l;U++)for(let X=0;X<c;X++){const B=T[X][U],k=T[X+1][U],K=T[X+1][U+1],ct=T[X][U+1];(t>0||X!==0)&&(v.push(B,k,ct),O+=3),(i>0||X!==c-1)&&(v.push(k,K,ct),O+=3)}m.addGroup(M,O,0),M+=O}function L(D){const I=E,O=new oe,b=new J;let U=0;const X=D===!0?t:i,B=D===!0?1:-1;for(let K=1;K<=l;K++)g.push(0,y*B,0),_.push(0,B,0),x.push(.5,.5),E++;const k=E;for(let K=0;K<=l;K++){const F=K/l*p+d,st=Math.cos(F),Z=Math.sin(F);b.x=X*Z,b.y=y*B,b.z=X*st,g.push(b.x,b.y,b.z),_.push(0,B,0),O.x=st*.5+.5,O.y=Z*.5*B+.5,x.push(O.x,O.y),E++}for(let K=0;K<l;K++){const ct=I+K,F=k+K;D===!0?v.push(F,F+1,ct):v.push(F+1,F,ct),U+=3}m.addGroup(M,U,D===!0?1:2),M+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cs extends En{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,v=p+1,g=t/d,_=i/p,x=[],E=[],T=[],y=[];for(let M=0;M<v;M++){const w=M*_-h;for(let L=0;L<m;L++){const D=L*g-c;E.push(D,-w,0),T.push(0,0,1),y.push(L/d),y.push(1-M/p)}}for(let M=0;M<p;M++)for(let w=0;w<d;w++){const L=w+m*M,D=w+m*(M+1),I=w+1+m*(M+1),O=w+1+m*M;x.push(L,D,O),x.push(D,I,O)}this.setIndex(x),this.setAttribute("position",new on(E,3)),this.setAttribute("normal",new on(T,3)),this.setAttribute("uv",new on(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cs(t.width,t.height,t.widthSegments,t.heightSegments)}}class jm extends En{constructor(t=.5,i=1,s=32,l=1,c=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:c,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],p=[],m=[],v=[];let g=t;const _=(i-t)/l,x=new J,E=new oe;for(let T=0;T<=l;T++){for(let y=0;y<=s;y++){const M=c+y/s*h;x.x=g*Math.cos(M),x.y=g*Math.sin(M),p.push(x.x,x.y,x.z),m.push(0,0,1),E.x=(x.x/i+1)/2,E.y=(x.y/i+1)/2,v.push(E.x,E.y)}g+=_}for(let T=0;T<l;T++){const y=T*(s+1);for(let M=0;M<s;M++){const w=M+y,L=w,D=w+s+1,I=w+s+2,O=w+1;d.push(L,D,O),d.push(D,I,O)}}this.setIndex(d),this.setAttribute("position",new on(p,3)),this.setAttribute("normal",new on(m,3)),this.setAttribute("uv",new on(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jm(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Km extends En{constructor(t=1,i=.4,s=12,l=48,c=Math.PI*2,h=0,d=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:l,arc:c,thetaStart:h,thetaLength:d},s=Math.floor(s),l=Math.floor(l);const p=[],m=[],v=[],g=[],_=new J,x=new J,E=new J;for(let T=0;T<=s;T++){const y=h+T/s*d;for(let M=0;M<=l;M++){const w=M/l*c;x.x=(t+i*Math.cos(y))*Math.cos(w),x.y=(t+i*Math.cos(y))*Math.sin(w),x.z=i*Math.sin(y),m.push(x.x,x.y,x.z),_.x=t*Math.cos(w),_.y=t*Math.sin(w),E.subVectors(x,_).normalize(),v.push(E.x,E.y,E.z),g.push(M/l),g.push(T/s)}}for(let T=1;T<=s;T++)for(let y=1;y<=l;y++){const M=(l+1)*T+y-1,w=(l+1)*(T-1)+y-1,L=(l+1)*(T-1)+y,D=(l+1)*T+y;p.push(M,w,D),p.push(w,L,D)}this.setIndex(p),this.setAttribute("position",new on(m,3)),this.setAttribute("normal",new on(v,3)),this.setAttribute("uv",new on(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Km(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Xo(r){const t={};for(const i in r){t[i]={};for(const s in r[i]){const l=r[i][s];if(Jx(l))l.isRenderTargetTexture?(Se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(Jx(l[0])){const c=[];for(let h=0,d=l.length;h<d;h++)c[h]=l[h].clone();t[i][s]=c}else t[i][s]=l.slice();else t[i][s]=l}}return t}function Mi(r){const t={};for(let i=0;i<r.length;i++){const s=Xo(r[i]);for(const l in s)t[l]=s[l]}return t}function Jx(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function OE(r){const t=[];for(let i=0;i<r.length;i++)t.push(r[i].clone());return t}function hM(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}const ec={clone:Xo,merge:Mi};var PE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,IE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends Cr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=PE,this.fragmentShader=IE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xo(t.uniforms),this.uniformsGroups=OE(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new ye().setHex(l.value);break;case"v2":this.uniforms[s].value=new oe().fromArray(l.value);break;case"v3":this.uniforms[s].value=new J().fromArray(l.value);break;case"v4":this.uniforms[s].value=new Nn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new Te().fromArray(l.value);break;case"m4":this.uniforms[s].value=new xn().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class dM extends pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zE extends Cr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Y1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class FE extends Cr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const tf=new J,ef=new Ys,Ua=new J;class pM extends pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xn,this.projectionMatrix=new xn,this.projectionMatrixInverse=new xn,this.coordinateSystem=xa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tf,ef,Ua),Ua.x===1&&Ua.y===1&&Ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tf,ef,Ua.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){super.updateWorldMatrix(t,i,s),this.matrixWorld.decompose(tf,ef,Ua),Ua.x===1&&Ua.y===1&&Ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tf,ef,Ua.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Hs=new J,$x=new oe,tS=new oe;class _a extends pM{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Am*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(pf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Am*2*Math.atan(Math.tan(pf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z)}getViewSize(t,i){return this.getViewBounds(t,$x,tS),i.subVectors(tS,$x)}setViewOffset(t,i,s,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(pf*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class mM extends pM{constructor(t=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,h=s+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Do=-90,No=1;class Rm extends pi{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new _a(Do,No,t,i);l.layers=this.layers,this.add(l);const c=new _a(Do,No,t,i);c.layers=this.layers,this.add(c);const h=new _a(Do,No,t,i);h.layers=this.layers,this.add(h);const d=new _a(Do,No,t,i);d.layers=this.layers,this.add(d);const p=new _a(Do,No,t,i);p.layers=this.layers,this.add(p);const m=new _a(Do,No,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,p]=i;for(const m of i)this.remove(m);if(t===xa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===yf)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,m,v]=this.children,g=t.getRenderTarget(),_=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const T=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,c),t.setRenderTarget(s,1,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,2,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,3,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(s,4,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),s.texture.mipmapsAutoUpdate=T,t.setRenderTarget(s,5,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,v),t.setRenderTarget(g,_,x),t.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class BE extends _a{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class HE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=GE.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function GE(){this._document.hidden===!1&&this.reset()}class VE{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Se("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();t=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=t}return t}}class Cm{constructor(t=1,i=0,s=0){this.radius=t,this.phi=i,this.theta=s}set(t,i,s){return this.radius=t,this.phi=i,this.theta=s,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,i,s){return this.radius=Math.sqrt(t*t+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,s),this.phi=Math.acos(Fe(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class kE extends js{constructor(t,i=null){super(),this.object=t,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function eS(r,t,i,s){const l=XE(s);switch(i){case qS:return r*t;case jS:return r*t/l.components*l.byteLength;case km:return r*t/l.components*l.byteLength;case wr:return r*t*2/l.components*l.byteLength;case Xm:return r*t*2/l.components*l.byteLength;case ZS:return r*t*3/l.components*l.byteLength;case Fa:return r*t*4/l.components*l.byteLength;case Wm:return r*t*4/l.components*l.byteLength;case cf:case uf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ff:case hf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Qp:case $p:return Math.max(r,16)*Math.max(t,8)/4;case Kp:case Jp:return Math.max(r,8)*Math.max(t,8)/2;case tm:case em:case im:case am:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case nm:case _f:case sm:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case rm:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case om:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case lm:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case cm:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case um:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case fm:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case hm:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case dm:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case pm:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case mm:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case gm:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case vm:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case _m:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case xm:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Sm:case Mm:case ym:return Math.ceil(r/4)*Math.ceil(t/4)*16;case bm:case Em:return Math.ceil(r/4)*Math.ceil(t/4)*8;case xf:case Tm:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function XE(r){switch(r){case ra:case kS:return{byteLength:1,components:1};case tc:case XS:case Ui:return{byteLength:2,components:1};case Gm:case Vm:return{byteLength:2,components:4};case Ba:case Hm:case za:return{byteLength:4,components:1};case WS:case YS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lm}}));typeof window<"u"&&(window.__THREE__?Se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lm);function gM(){let r=null,t=!1,i=null,s=null;function l(c,h){s=r.requestAnimationFrame(l),i(c,h)}return{start:function(){t!==!0&&i!==null&&r!==null&&(s=r.requestAnimationFrame(l),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function WE(r){const t=new WeakMap;function i(d,p){const m=d.array,v=d.usage,g=m.byteLength,_=r.createBuffer();r.bindBuffer(p,_),r.bufferData(p,m,v),d.onUploadCallback();let x;if(m instanceof Float32Array)x=r.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)x=r.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?x=r.HALF_FLOAT:x=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)x=r.SHORT;else if(m instanceof Uint32Array)x=r.UNSIGNED_INT;else if(m instanceof Int32Array)x=r.INT;else if(m instanceof Int8Array)x=r.BYTE;else if(m instanceof Uint8Array)x=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)x=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:_,type:x,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,m){const v=p.array,g=p.updateRanges;if(r.bindBuffer(m,d),g.length===0)r.bufferSubData(m,0,v);else{g.sort((x,E)=>x.start-E.start);let _=0;for(let x=1;x<g.length;x++){const E=g[_],T=g[x];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++_,g[_]=T)}g.length=_+1;for(let x=0,E=g.length;x<E;x++){const T=g[x];r.bufferSubData(m,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(r.deleteBuffer(p.buffer),t.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=t.get(d);(!v||v.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:h}}var YE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qE=`#ifdef USE_ALPHAHASH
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
#endif`,ZE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,KE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,QE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,JE=`#ifdef USE_AOMAP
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
#endif`,$E=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tT=`#ifdef USE_BATCHING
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
#endif`,eT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,aT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sT=`#ifdef USE_IRIDESCENCE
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
#endif`,rT=`#ifdef USE_BUMPMAP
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
#endif`,oT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mT=`#define PI 3.141592653589793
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
} // validated`,gT=`vec3 transformedNormal = objectNormal;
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
#endif`,vT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_T=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ST=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,MT="gl_FragColor = linearToOutputTexel( gl_FragColor );",yT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bT=`#ifdef USE_ENVMAP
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
#endif`,ET=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,TT=`#ifdef USE_ENVMAP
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
#endif`,AT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wT=`#ifdef USE_ENVMAP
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
#endif`,RT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,CT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,DT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,NT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UT=`#ifdef USE_GRADIENTMAP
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
}`,LT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,PT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,IT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zT=`#ifdef USE_ENVMAP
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
#endif`,FT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,BT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,HT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,VT=`PhysicalMaterial material;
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
#endif`,kT=`uniform sampler2D dfgLUT;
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
}`,XT=`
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
#endif`,WT=`#if defined( RE_IndirectDiffuse )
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
#endif`,YT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ZT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,JT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$T=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eA=`#if defined( USE_POINTS_UV )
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
#endif`,nA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,aA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sA=`#if defined( USE_MORPHCOLORS )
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
#endif`,rA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oA=`#ifdef USE_MORPHTARGETS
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
#endif`,lA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pA=`#ifdef USE_NORMALMAP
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
#endif`,mA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_A=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,MA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,EA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,DA=`float getShadowMask() {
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
}`,NA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,UA=`#ifdef USE_SKINNING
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
#endif`,LA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OA=`#ifdef USE_SKINNING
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
#endif`,PA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,IA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,FA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,BA=`#ifdef USE_TRANSMISSION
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
#endif`,HA=`#ifdef USE_TRANSMISSION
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
#endif`,GA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const WA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YA=`uniform sampler2D t2D;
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
}`,qA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZA=`uniform float backgroundBlurriness;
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
}`,jA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QA=`#include <common>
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
}`,JA=`#if DEPTH_PACKING == 3200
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
}`,$A=`#define DISTANCE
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
}`,t2=`#define DISTANCE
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
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i2=`uniform float scale;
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
}`,a2=`uniform vec3 diffuse;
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
}`,s2=`#include <common>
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
}`,r2=`uniform vec3 diffuse;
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
}`,o2=`#define LAMBERT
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
}`,l2=`#define LAMBERT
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
}`,c2=`#define MATCAP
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
}`,u2=`#define MATCAP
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
}`,f2=`#define NORMAL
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
}`,h2=`#define NORMAL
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
}`,d2=`#define PHONG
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
}`,p2=`#define PHONG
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
}`,m2=`#define STANDARD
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
}`,g2=`#define STANDARD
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
}`,v2=`#define TOON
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
}`,_2=`#define TOON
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
}`,x2=`uniform float size;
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
}`,S2=`uniform vec3 diffuse;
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
}`,M2=`#include <common>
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
}`,y2=`uniform vec3 color;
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
}`,b2=`uniform float rotation;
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
}`,E2=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:YE,alphahash_pars_fragment:qE,alphamap_fragment:ZE,alphamap_pars_fragment:jE,alphatest_fragment:KE,alphatest_pars_fragment:QE,aomap_fragment:JE,aomap_pars_fragment:$E,batching_pars_vertex:tT,batching_vertex:eT,begin_vertex:nT,beginnormal_vertex:iT,bsdfs:aT,iridescence_fragment:sT,bumpmap_pars_fragment:rT,clipping_planes_fragment:oT,clipping_planes_pars_fragment:lT,clipping_planes_pars_vertex:cT,clipping_planes_vertex:uT,color_fragment:fT,color_pars_fragment:hT,color_pars_vertex:dT,color_vertex:pT,common:mT,defaultnormal_vertex:gT,displacementmap_pars_vertex:vT,displacementmap_vertex:_T,emissivemap_fragment:xT,emissivemap_pars_fragment:ST,colorspace_fragment:MT,colorspace_pars_fragment:yT,envmap_fragment:bT,envmap_common_pars_fragment:ET,envmap_pars_fragment:TT,envmap_pars_vertex:AT,envmap_physical_pars_fragment:zT,envmap_vertex:wT,fog_vertex:RT,fog_pars_vertex:CT,fog_fragment:DT,fog_pars_fragment:NT,gradientmap_pars_fragment:UT,lightmap_pars_fragment:LT,lights_lambert_fragment:OT,lights_lambert_pars_fragment:PT,lights_pars_begin:IT,lights_toon_fragment:FT,lights_toon_pars_fragment:BT,lights_phong_fragment:HT,lights_phong_pars_fragment:GT,lights_physical_fragment:VT,lights_physical_pars_fragment:kT,lights_fragment_begin:XT,lights_fragment_maps:WT,lights_fragment_end:YT,lightprobes_pars_fragment:qT,logdepthbuf_fragment:ZT,logdepthbuf_pars_fragment:jT,logdepthbuf_pars_vertex:KT,logdepthbuf_vertex:QT,map_fragment:JT,map_pars_fragment:$T,map_particle_fragment:tA,map_particle_pars_fragment:eA,metalnessmap_fragment:nA,metalnessmap_pars_fragment:iA,morphinstance_vertex:aA,morphcolor_vertex:sA,morphnormal_vertex:rA,morphtarget_pars_vertex:oA,morphtarget_vertex:lA,normal_fragment_begin:cA,normal_fragment_maps:uA,normal_pars_fragment:fA,normal_pars_vertex:hA,normal_vertex:dA,normalmap_pars_fragment:pA,clearcoat_normal_fragment_begin:mA,clearcoat_normal_fragment_maps:gA,clearcoat_pars_fragment:vA,iridescence_pars_fragment:_A,opaque_fragment:xA,packing:SA,premultiplied_alpha_fragment:MA,project_vertex:yA,dithering_fragment:bA,dithering_pars_fragment:EA,roughnessmap_fragment:TA,roughnessmap_pars_fragment:AA,shadowmap_pars_fragment:wA,shadowmap_pars_vertex:RA,shadowmap_vertex:CA,shadowmask_pars_fragment:DA,skinbase_vertex:NA,skinning_pars_vertex:UA,skinning_vertex:LA,skinnormal_vertex:OA,specularmap_fragment:PA,specularmap_pars_fragment:IA,tonemapping_fragment:zA,tonemapping_pars_fragment:FA,transmission_fragment:BA,transmission_pars_fragment:HA,uv_pars_fragment:GA,uv_pars_vertex:VA,uv_vertex:kA,worldpos_vertex:XA,background_vert:WA,background_frag:YA,backgroundCube_vert:qA,backgroundCube_frag:ZA,cube_vert:jA,cube_frag:KA,depth_vert:QA,depth_frag:JA,distance_vert:$A,distance_frag:t2,equirect_vert:e2,equirect_frag:n2,linedashed_vert:i2,linedashed_frag:a2,meshbasic_vert:s2,meshbasic_frag:r2,meshlambert_vert:o2,meshlambert_frag:l2,meshmatcap_vert:c2,meshmatcap_frag:u2,meshnormal_vert:f2,meshnormal_frag:h2,meshphong_vert:d2,meshphong_frag:p2,meshphysical_vert:m2,meshphysical_frag:g2,meshtoon_vert:v2,meshtoon_frag:_2,points_vert:x2,points_frag:S2,shadow_vert:M2,shadow_frag:y2,sprite_vert:b2,sprite_frag:E2},Kt={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},Pa={basic:{uniforms:Mi([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:Mi([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:Mi([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:Mi([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:Mi([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:Mi([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:Mi([Kt.points,Kt.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:Mi([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:Mi([Kt.common,Kt.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:Mi([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:Mi([Kt.sprite,Kt.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:Mi([Kt.common,Kt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:Mi([Kt.lights,Kt.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Pa.physical={uniforms:Mi([Pa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};const nf={r:0,b:0,g:0},T2=new xn,vM=new Te;vM.set(-1,0,0,0,1,0,0,0,1);function A2(r,t,i,s,l,c){const h=new ye(0);let d=l===!0?0:1,p,m,v=null,g=0,_=null;function x(w){let L=w.isScene===!0?w.background:null;if(L&&L.isTexture){const D=w.backgroundBlurriness>0;L=t.get(L,D)}return L}function E(w){let L=!1;const D=x(w);D===null?y(h,d):D&&D.isColor&&(y(D,1),L=!0);const I=r.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,c):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(r.autoClear||L)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function T(w,L){const D=x(L);D&&D.isCubeTexture?(m===void 0&&(m=new oi(new oc(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Xo(Pa.backgroundCube.uniforms),vertexShader:Pa.backgroundCube.vertexShader,fragmentShader:Pa.backgroundCube.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(I,O,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=D,m.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(T2.makeRotationFromEuler(L.backgroundRotation)).transpose(),D.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(vM),m.material.toneMapped=ke.getTransfer(D.colorSpace)!==tn,(v!==D||g!==D.version||_!==r.toneMapping)&&(m.material.needsUpdate=!0,v=D,g=D.version,_=r.toneMapping),m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null)):D&&D.isTexture&&(p===void 0&&(p=new oi(new cs(2,2),new pn({name:"BackgroundMaterial",uniforms:Xo(Pa.background.uniforms),vertexShader:Pa.background.vertexShader,fragmentShader:Pa.background.fragmentShader,side:Ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=D,p.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,p.material.toneMapped=ke.getTransfer(D.colorSpace)!==tn,D.matrixAutoUpdate===!0&&D.updateMatrix(),p.material.uniforms.uvTransform.value.copy(D.matrix),(v!==D||g!==D.version||_!==r.toneMapping)&&(p.material.needsUpdate=!0,v=D,g=D.version,_=r.toneMapping),p.layers.enableAll(),w.unshift(p,p.geometry,p.material,0,0,null))}function y(w,L){w.getRGB(nf,hM(r)),i.buffers.color.setClear(nf.r,nf.g,nf.b,L,c)}function M(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(w,L=1){h.set(w),d=L,y(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(w){d=w,y(h,d)},render:E,addToRenderList:T,dispose:M}}function w2(r,t){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=_(null);let c=l,h=!1;function d(k,K,ct,F,st){let Z=!1;const V=g(k,F,ct,K);c!==V&&(c=V,m(c.object)),Z=x(k,F,ct,st),Z&&E(k,F,ct,st),st!==null&&t.update(st,r.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,D(k,K,ct,F),st!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(st).buffer))}function p(){return r.createVertexArray()}function m(k){return r.bindVertexArray(k)}function v(k){return r.deleteVertexArray(k)}function g(k,K,ct,F){const st=F.wireframe===!0;let Z=s[K.id];Z===void 0&&(Z={},s[K.id]=Z);const V=k.isInstancedMesh===!0?k.id:0;let at=Z[V];at===void 0&&(at={},Z[V]=at);let $=at[ct.id];$===void 0&&($={},at[ct.id]=$);let et=$[st];return et===void 0&&(et=_(p()),$[st]=et),et}function _(k){const K=[],ct=[],F=[];for(let st=0;st<i;st++)K[st]=0,ct[st]=0,F[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:ct,attributeDivisors:F,object:k,attributes:{},index:null}}function x(k,K,ct,F){const st=c.attributes,Z=K.attributes;let V=0;const at=ct.getAttributes();for(const $ in at)if(at[$].location>=0){const Mt=st[$];let bt=Z[$];if(bt===void 0&&($==="instanceMatrix"&&k.instanceMatrix&&(bt=k.instanceMatrix),$==="instanceColor"&&k.instanceColor&&(bt=k.instanceColor)),Mt===void 0||Mt.attribute!==bt||bt&&Mt.data!==bt.data)return!0;V++}return c.attributesNum!==V||c.index!==F}function E(k,K,ct,F){const st={},Z=K.attributes;let V=0;const at=ct.getAttributes();for(const $ in at)if(at[$].location>=0){let Mt=Z[$];Mt===void 0&&($==="instanceMatrix"&&k.instanceMatrix&&(Mt=k.instanceMatrix),$==="instanceColor"&&k.instanceColor&&(Mt=k.instanceColor));const bt={};bt.attribute=Mt,Mt&&Mt.data&&(bt.data=Mt.data),st[$]=bt,V++}c.attributes=st,c.attributesNum=V,c.index=F}function T(){const k=c.newAttributes;for(let K=0,ct=k.length;K<ct;K++)k[K]=0}function y(k){M(k,0)}function M(k,K){const ct=c.newAttributes,F=c.enabledAttributes,st=c.attributeDivisors;ct[k]=1,F[k]===0&&(r.enableVertexAttribArray(k),F[k]=1),st[k]!==K&&(r.vertexAttribDivisor(k,K),st[k]=K)}function w(){const k=c.newAttributes,K=c.enabledAttributes;for(let ct=0,F=K.length;ct<F;ct++)K[ct]!==k[ct]&&(r.disableVertexAttribArray(ct),K[ct]=0)}function L(k,K,ct,F,st,Z,V){V===!0?r.vertexAttribIPointer(k,K,ct,st,Z):r.vertexAttribPointer(k,K,ct,F,st,Z)}function D(k,K,ct,F){T();const st=F.attributes,Z=ct.getAttributes(),V=K.defaultAttributeValues;for(const at in Z){const $=Z[at];if($.location>=0){let et=st[at];if(et===void 0&&(at==="instanceMatrix"&&k.instanceMatrix&&(et=k.instanceMatrix),at==="instanceColor"&&k.instanceColor&&(et=k.instanceColor)),et!==void 0){const Mt=et.normalized,bt=et.itemSize,Vt=t.get(et);if(Vt===void 0)continue;const N=Vt.buffer,j=Vt.type,W=Vt.bytesPerElement,_t=j===r.INT||j===r.UNSIGNED_INT||et.gpuType===Hm;if(et.isInterleavedBufferAttribute){const vt=et.data,wt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,jt=et.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let St=0;St<$.locationSize;St++)M($.location+St,vt.meshPerAttribute);k.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let St=0;St<$.locationSize;St++)y($.location+St);r.bindBuffer(r.ARRAY_BUFFER,N);for(let St=0;St<$.locationSize;St++)L($.location+St,bt/$.locationSize,j,Mt,wt*W,(jt+bt/$.locationSize*St)*W,_t)}else{if(et.isInstancedBufferAttribute){for(let vt=0;vt<$.locationSize;vt++)M($.location+vt,et.meshPerAttribute);k.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let vt=0;vt<$.locationSize;vt++)y($.location+vt);r.bindBuffer(r.ARRAY_BUFFER,N);for(let vt=0;vt<$.locationSize;vt++)L($.location+vt,bt/$.locationSize,j,Mt,bt*W,bt/$.locationSize*vt*W,_t)}}else if(V!==void 0){const Mt=V[at];if(Mt!==void 0)switch(Mt.length){case 2:r.vertexAttrib2fv($.location,Mt);break;case 3:r.vertexAttrib3fv($.location,Mt);break;case 4:r.vertexAttrib4fv($.location,Mt);break;default:r.vertexAttrib1fv($.location,Mt)}}}}w()}function I(){X();for(const k in s){const K=s[k];for(const ct in K){const F=K[ct];for(const st in F){const Z=F[st];for(const V in Z)v(Z[V].object),delete Z[V];delete F[st]}}delete s[k]}}function O(k){if(s[k.id]===void 0)return;const K=s[k.id];for(const ct in K){const F=K[ct];for(const st in F){const Z=F[st];for(const V in Z)v(Z[V].object),delete Z[V];delete F[st]}}delete s[k.id]}function b(k){for(const K in s){const ct=s[K];for(const F in ct){const st=ct[F];if(st[k.id]===void 0)continue;const Z=st[k.id];for(const V in Z)v(Z[V].object),delete Z[V];delete st[k.id]}}}function U(k){for(const K in s){const ct=s[K],F=k.isInstancedMesh===!0?k.id:0,st=ct[F];if(st!==void 0){for(const Z in st){const V=st[Z];for(const at in V)v(V[at].object),delete V[at];delete st[Z]}delete ct[F],Object.keys(ct).length===0&&delete s[K]}}}function X(){B(),h=!0,c!==l&&(c=l,m(c.object))}function B(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:X,resetDefaultState:B,dispose:I,releaseStatesOfGeometry:O,releaseStatesOfObject:U,releaseStatesOfProgram:b,initAttributes:T,enableAttribute:y,disableUnusedAttributes:w}}function R2(r,t,i){let s;function l(p){s=p}function c(p,m){r.drawArrays(s,p,m),i.update(m,s,1)}function h(p,m,v){v!==0&&(r.drawArraysInstanced(s,p,m,v),i.update(m,s,v))}function d(p,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,v);let _=0;for(let x=0;x<v;x++)_+=m[x];i.update(_,s,1)}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function C2(r,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");l=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(b){return!(b!==Fa&&s.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(b){const U=b===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==ra&&b!==za&&!U&&s.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function p(b){if(b==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=p(m);v!==m&&(Se("WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const g=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&Se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&Se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const x=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),M=r.getParameter(r.MAX_VERTEX_ATTRIBS),w=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),L=r.getParameter(r.MAX_VARYING_VECTORS),D=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),I=r.getParameter(r.MAX_SAMPLES),O=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:y,maxAttributes:M,maxVertexUniforms:w,maxVaryings:L,maxFragmentUniforms:D,maxSamples:I,samples:O}}function D2(r){const t=this;let i=null,s=0,l=!1,c=!1;const h=new Oa,d=new Te,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const x=g.length!==0||_||s!==0||l;return l=_,s=g.length,x},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,_){i=v(g,_,0)},this.setState=function(g,_,x){const E=g.clippingPlanes,T=g.clipIntersection,y=g.clipShadows,M=r.get(g);if(!l||E===null||E.length===0||c&&!y)c?v(null):m();else{const w=c?0:s,L=w*4;let D=M.clippingState||null;p.value=D,D=v(E,_,L,x);for(let I=0;I!==L;++I)D[I]=i[I];M.clippingState=D,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=w}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function v(g,_,x,E){const T=g!==null?g.length:0;let y=null;if(T!==0){if(y=p.value,E!==!0||y===null){const M=x+T*4,w=_.matrixWorldInverse;d.getNormalMatrix(w),(y===null||y.length<M)&&(y=new Float32Array(M));for(let L=0,D=x;L!==T;++L,D+=4)h.copy(g[L]).applyMatrix4(w,d),h.normal.toArray(y,D),y[D+3]=h.constant}p.value=y,p.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,y}}class Qm extends Li{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new cM(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new oc(5,5,5),c=new pn({name:"CubemapFromEquirect",uniforms:Xo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Ni,blending:br});c.uniforms.tEquirect.value=i;const h=new oi(l,c),d=i.minFilter;return i.minFilter===Ia&&(i.minFilter=Hn),new Rm(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(c)}}const nS=256,N2=3,U2=20,_M=256,xM=16,L2=3,O2=new J,P2=new ye;class Cf{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rm(1,10,null),this._boxMesh=new oi(new oc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,c={}){const{size:h=256,position:d=O2}=c,p=this._renderer;this._setSize(h);const m=this._allocateTarget(),v=this._getSourceTarget(!0);i>0&&(v.texture.mipmapsAutoUpdate=!1);const g=p.autoClear,_=p.autoClearColor,x=p.autoClearDepth,E=p.autoClearStencil,T=t.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,T===null&&(t.background=p.getClearColor(P2));const y=new Rm(s,l,v);return y.position.copy(d),y.update(p,t),p.autoClear=g,p.autoClearColor=_,p.autoClearDepth=x,p.autoClearStencil=E,t.background=T,i>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=aS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(nS,sE(t))}_fromTexture(t,i){t.mapping===Ho||t.mapping===$l?this._setSize(t.image.length===0?nS:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=iS(t,!1,!1),s=Math.log2(t)-N2;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=iS(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,s){const l=this._boxMesh,c=this._cubeCamera;l.material=s,c.renderTarget=t,c.activeMipmapLevel=i;const h=t.width>>i;t.viewport.set(0,0,h,h),c.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===Ho||t.mapping===$l?(this._cubemapMaterial===null&&(this._cubemapMaterial=sS()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=aS()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=I2(),this._integrationMaterial=z2());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(i/xM);for(let h=0;h<=s;h++){const d=Cf.lodToRoughness(h,s);if(h>s-L2)c.roughness.value=d,this._renderCube(t,h,this._integrationMaterial);else{const p=d>0?Math.log2(i)+.5*Math.log2(6/(_M*Math.pow(d,4)))+.5:0;l.roughness.value=d,l.lodBias.value=p,this._renderCube(t,h,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=F2());const s=this._blurMaterial,l=s.uniforms,c=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=c.texture,this._renderCube(t,0,s),l.envMap.value=t.texture,this._renderCube(c,0,s)}}function iS(r,t,i){return new Qm(r,{minFilter:Ia,generateMipmaps:t,type:Ui,colorSpace:Sf,depthBuffer:i})}function lc(r,t,i){return new pn({name:r,uniforms:t,vertexShader:Ne.cube_vert,fragmentShader:i,side:Ni,blending:br,depthTest:!1,depthWrite:!1})}function I2(){return lc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_M}u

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
	`)}function z2(){return lc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xM}},`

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
	`)}function F2(){return lc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U2}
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
	`)}function aS(){return lc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sS(){return lc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function B2(r){let t=new WeakMap,i=new WeakMap,s=null;function l(_,x=!1){return _==null?null:x?h(_):c(_)}function c(_){if(_&&_.isTexture){const x=_.mapping;if(x===fp||x===hp)if(t.has(_)){const E=t.get(_).texture;return d(E,_.mapping)}else{const E=_.image;if(E&&E.height>0){const T=new Qm(E.height);return T.fromEquirectangularTexture(r,_),t.set(_,T),_.addEventListener("dispose",m),d(T.texture,_.mapping)}else return null}}return _}function h(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const x=_.mapping,E=x===fp||x===hp,T=x===Ho||x===$l;if(E||T){let y=i.get(_);const M=y!==void 0?y.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==M)return s===null&&(s=new Cf(r)),y=E?s.fromEquirectangular(_,y):s.fromCubemap(_,y),y.texture.pmremVersion=_.pmremVersion,i.set(_,y),y.texture;if(y!==void 0)return y.texture;{const w=_.image;return E&&w&&w.height>0||T&&w&&p(w)?(s===null&&(s=new Cf(r)),y=E?s.fromEquirectangular(_):s.fromCubemap(_),y.texture.pmremVersion=_.pmremVersion,i.set(_,y),_.addEventListener("dispose",v),y.texture):null}}}return _}function d(_,x){return x===fp?_.mapping=Ho:x===hp&&(_.mapping=$l),_}function p(_){let x=0;const E=6;for(let T=0;T<E;T++)_[T]!==void 0&&x++;return x===E}function m(_){const x=_.target;x.removeEventListener("dispose",m);const E=t.get(x);E!==void 0&&(t.delete(x),E.dispose())}function v(_){const x=_.target;x.removeEventListener("dispose",v);const E=i.get(x);E!==void 0&&(i.delete(x),E.dispose())}function g(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function H2(r){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=r.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&df("WebGLRenderer: "+s+" extension not supported."),l}}}function G2(r,t,i,s){const l={},c=new WeakMap,h=new FinalizationRegistry(E=>delete l[E]);function d(E){p(E.target)}function p(E){E.index!==null&&t.remove(E.index);for(const y in E.attributes)t.remove(E.attributes[y]);E.removeEventListener("dispose",d),delete l[E.id],h.unregister(E);const T=c.get(E);T&&(t.remove(T),c.delete(E)),s.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,i.memory.geometries--}function m(E,T){return l[T.id]!==void 0||(T.addEventListener("dispose",d),l[T.id]=new WeakRef(T),h.register(T,T.id,T),i.memory.geometries++),T}function v(E){const T=E.attributes;for(const y in T)t.update(T[y],r.ARRAY_BUFFER)}function g(E){const T=E.index,y=E.attributes.position;let M=0;if(y===void 0)return;const w=T!==null?T.array.length:y.array.length/3-1,L=y.count>=65535?oM:rM,D=new L(Math.ceil(w/3)*6,1),I=D.array;if(T!==null){const b=T.array;M=T.version;for(let U=0,X=0;U<w;U+=3){const B=b[U+0],k=b[U+1],K=b[U+2];I[X++]=B,I[X++]=k,I[X++]=k,I[X++]=K,I[X++]=K,I[X++]=B}}else{M=y.version;for(let b=0,U=0;b<w;b+=3){const X=b+0,B=b+1,k=b+2;I[U++]=X,I[U++]=B,I[U++]=B,I[U++]=k,I[U++]=k,I[U++]=X}}D.version=M;const O=c.get(E);O&&t.remove(O),c.set(E,D)}function _(E){const T=c.get(E);if(T){const y=E.index;y!==null&&T.version<y.version&&g(E)}else g(E);return c.get(E)}function x(){for(const E in l){const T=l[E].deref();T!==void 0&&p(T)}}return{get:m,update:v,getWireframeAttribute:_,dispose:x}}function V2(r,t,i){let s;function l(g){s=g}let c,h;function d(g){c=g.type,h=g.bytesPerElement}function p(g,_){r.drawElements(s,_,c,g*h),i.update(_,s,1)}function m(g,_,x){x!==0&&(r.drawElementsInstanced(s,_,c,g*h,x),i.update(_,s,x))}function v(g,_,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,_,0,c,g,0,x);let T=0;for(let y=0;y<x;y++)T+=_[y];i.update(T,s,1)}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=v}function k2(r){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case r.TRIANGLES:i.triangles+=d*(c/3);break;case r.LINES:i.lines+=d*(c/2);break;case r.LINE_STRIP:i.lines+=d*(c-1);break;case r.LINE_LOOP:i.lines+=d*c;break;case r.POINTS:i.points+=d*c;break;default:Ze("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function X2(r,t,i){const s=new WeakMap,l=new Nn;function c(h,d,p){const m=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=v!==void 0?v.length:0;let _=s.get(d);if(_===void 0||_.count!==g){let X=function(){b.dispose(),s.delete(d),d.removeEventListener("dispose",X)};_!==void 0&&_.texture.dispose();const x=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,T=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],M=d.morphAttributes.normal||[],w=d.morphAttributes.color||[];let L=0;x===!0&&(L=1),E===!0&&(L=2),T===!0&&(L=3);let D=d.attributes.position.count*L,I=1;D>t.maxTextureSize&&(I=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const O=new Float32Array(D*I*4*g),b=new iM(O,D,I,g);b.type=za,b.needsUpdate=!0;const U=L*4;for(let B=0;B<g;B++){const k=y[B],K=M[B],ct=w[B],F=D*I*4*B;for(let st=0;st<k.count;st++){const Z=st*U;x===!0&&(l.fromBufferAttribute(k,st),O[F+Z+0]=l.x,O[F+Z+1]=l.y,O[F+Z+2]=l.z,O[F+Z+3]=0),E===!0&&(l.fromBufferAttribute(K,st),O[F+Z+4]=l.x,O[F+Z+5]=l.y,O[F+Z+6]=l.z,O[F+Z+7]=0),T===!0&&(l.fromBufferAttribute(ct,st),O[F+Z+8]=l.x,O[F+Z+9]=l.y,O[F+Z+10]=l.z,O[F+Z+11]=ct.itemSize===4?l.w:1)}}_={count:g,texture:b,size:new oe(D,I)},s.set(d,_),d.addEventListener("dispose",X)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",h.morphTexture,i);else{let x=0;for(let T=0;T<m.length;T++)x+=m[T];const E=d.morphTargetsRelative?1:1-x;p.getUniforms().setValue(r,"morphTargetBaseInfluence",E),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",_.texture,i),p.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}return{update:c}}function W2(r,t,i,s,l){let c=new WeakMap;function h(m){const v=l.render.frame,g=m.geometry,_=t.get(m,g);if(c.get(_)!==v&&(t.update(_),c.set(_,v)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),c.get(m)!==v&&(i.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,r.ARRAY_BUFFER),c.set(m,v))),m.isSkinnedMesh){const x=m.skeleton;c.get(x)!==v&&(x.update(),c.set(x,v))}return _}function d(){c=new WeakMap}function p(m){const v=m.target;v.removeEventListener("dispose",p),s.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:h,dispose:d}}const Y2={[Om]:"LINEAR_TONE_MAPPING",[Pm]:"REINHARD_TONE_MAPPING",[Im]:"CINEON_TONE_MAPPING",[Uf]:"ACES_FILMIC_TONE_MAPPING",[Fm]:"AGX_TONE_MAPPING",[Bm]:"NEUTRAL_TONE_MAPPING",[zm]:"CUSTOM_TONE_MAPPING"};function q2(r,t,i,s,l,c){const h=new Li(t,i,{type:r,depthBuffer:l,stencilBuffer:c,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,p=null,m=null;const v=new En;v.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new on([0,2,0,0,2,0],2));const g=new dM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new oi(v,g),x=new mM(-1,1,1,-1,0,1);let E=null,T=null,y=!1,M,w=null,L=[],D=!1;this.setSize=function(I,O){h.setSize(I,O),d!==null&&d.setSize(I,O),p!==null&&p.setSize(I,O);for(let b=0;b<L.length;b++){const U=L[b];U.setSize&&U.setSize(I,O)}},this.setEffects=function(I){L=I,D=L.length>0&&L[0].isRenderPass===!0;const O=h.width,b=h.height;L.length>0&&d===null&&(d=new Li(O,b,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),p=new Li(O,b,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));const U=l===!0&&L.some(X=>X.needsDepthTexture===!0);U!==(h.depthTexture!==null)&&(U===!0&&m===null&&(m=new ko(O,b),c===!0&&(m.format=ks,m.type=Go)),h.dispose(),h.depthTexture=U?m:null,h.resolveDepthBuffer=U,h.storeMultisampledDepthBuffer=U);for(let X=0;X<L.length;X++){const B=L[X];B.setSize&&B.setSize(O,b),U&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(m)}},this.begin=function(I,O){if(y||I.toneMapping===os&&L.length===0)return!1;if(w=O,O!==null){const b=O.width,U=O.height;(h.width!==b||h.height!==U)&&this.setSize(b,U)}return D===!1&&I.setRenderTarget(h),M=I.toneMapping,I.toneMapping=os,!0},this.hasRenderPass=function(){return D},this.end=function(I,O){I.toneMapping=M,y=!0;let b=h,U=d;for(let X=0;X<L.length;X++){const B=L[X];B.enabled!==!1&&(B.render(I,U,b,O),B.needsSwap!==!1&&(b=U,U=U===d?p:d))}if(E!==I.outputColorSpace||T!==I.toneMapping){E=I.outputColorSpace,T=I.toneMapping,g.defines={},ke.getTransfer(E)===tn&&(g.defines.SRGB_TRANSFER="");const X=Y2[T];X&&(g.defines[X]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=b.texture,I.setRenderTarget(w),I.render(_,x),w=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),v.dispose(),g.dispose()}}const SM=new Jn,MM=new ko(1,1),yM=new uM(1),bM=new iM,EM=new hE,TM=new cM,rS=[],oS=[],lS=new Float32Array(16),cS=new Float32Array(9),uS=new Float32Array(4);function qo(r,t,i){const s=r[0];if(s<=0||s>0)return r;const l=t*i;let c=rS[l];if(c===void 0&&(c=new Float32Array(l),rS[l]=c),t!==0){s.toArray(c,0);for(let h=1,d=0;h!==t;++h)d+=i,r[h].toArray(c,d)}return c}function Xn(r,t){if(r.length!==t.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==t[i])return!1;return!0}function Wn(r,t){for(let i=0,s=t.length;i<s;i++)r[i]=t[i]}function Of(r,t){let i=oS[t];i===void 0&&(i=new Int32Array(t),oS[t]=i);for(let s=0;s!==t;++s)i[s]=r.allocateTextureUnit();return i}function Z2(r,t){const i=this.cache;i[0]!==t&&(r.uniform1f(this.addr,t),i[0]=t)}function j2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Xn(i,t))return;r.uniform2fv(this.addr,t),Wn(i,t)}}function K2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Xn(i,t))return;r.uniform3fv(this.addr,t),Wn(i,t)}}function Q2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Xn(i,t))return;r.uniform4fv(this.addr,t),Wn(i,t)}}function J2(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Xn(i,t))return;r.uniformMatrix2fv(this.addr,!1,t),Wn(i,t)}else{if(Xn(i,s))return;uS.set(s),r.uniformMatrix2fv(this.addr,!1,uS),Wn(i,s)}}function $2(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Xn(i,t))return;r.uniformMatrix3fv(this.addr,!1,t),Wn(i,t)}else{if(Xn(i,s))return;cS.set(s),r.uniformMatrix3fv(this.addr,!1,cS),Wn(i,s)}}function tw(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Xn(i,t))return;r.uniformMatrix4fv(this.addr,!1,t),Wn(i,t)}else{if(Xn(i,s))return;lS.set(s),r.uniformMatrix4fv(this.addr,!1,lS),Wn(i,s)}}function ew(r,t){const i=this.cache;i[0]!==t&&(r.uniform1i(this.addr,t),i[0]=t)}function nw(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Xn(i,t))return;r.uniform2iv(this.addr,t),Wn(i,t)}}function iw(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Xn(i,t))return;r.uniform3iv(this.addr,t),Wn(i,t)}}function aw(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Xn(i,t))return;r.uniform4iv(this.addr,t),Wn(i,t)}}function sw(r,t){const i=this.cache;i[0]!==t&&(r.uniform1ui(this.addr,t),i[0]=t)}function rw(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Xn(i,t))return;r.uniform2uiv(this.addr,t),Wn(i,t)}}function ow(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Xn(i,t))return;r.uniform3uiv(this.addr,t),Wn(i,t)}}function lw(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Xn(i,t))return;r.uniform4uiv(this.addr,t),Wn(i,t)}}function Pf(r){return r.version===0&&(r.compareFunction=JS,r.needsUpdate=!0),r}function cw(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?c=Pf(MM):c=SM,i.setTexture2D(t||c,l)}function uw(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||EM,l)}function fw(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_CUBE_SHADOW?c=Pf(yM):c=TM,i.setTextureCube(t||c,l)}function hw(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||bM,l)}function dw(r){switch(r){case 5126:return Z2;case 35664:return j2;case 35665:return K2;case 35666:return Q2;case 35674:return J2;case 35675:return $2;case 35676:return tw;case 5124:case 35670:return ew;case 35667:case 35671:return nw;case 35668:case 35672:return iw;case 35669:case 35673:return aw;case 5125:return sw;case 36294:return rw;case 36295:return ow;case 36296:return lw;case 35678:case 36198:case 36298:case 36306:case 35682:return cw;case 35679:case 36299:case 36307:return uw;case 35680:case 36300:case 36308:case 36293:return fw;case 36289:case 36303:case 36311:case 36292:return hw}}function pw(r,t){r.uniform1fv(this.addr,t)}function mw(r,t){const i=qo(t,this.size,2);r.uniform2fv(this.addr,i)}function gw(r,t){const i=qo(t,this.size,3);r.uniform3fv(this.addr,i)}function vw(r,t){const i=qo(t,this.size,4);r.uniform4fv(this.addr,i)}function _w(r,t){const i=qo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function xw(r,t){const i=qo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function Sw(r,t){const i=qo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function Mw(r,t){r.uniform1iv(this.addr,t)}function yw(r,t){r.uniform2iv(this.addr,t)}function bw(r,t){r.uniform3iv(this.addr,t)}function Ew(r,t){r.uniform4iv(this.addr,t)}function Tw(r,t){r.uniform1uiv(this.addr,t)}function Aw(r,t){r.uniform2uiv(this.addr,t)}function ww(r,t){r.uniform3uiv(this.addr,t)}function Rw(r,t){r.uniform4uiv(this.addr,t)}function Cw(r,t,i){const s=this.cache,l=t.length,c=Of(i,l);Xn(s,c)||(r.uniform1iv(this.addr,c),Wn(s,c));let h;this.type===r.SAMPLER_2D_SHADOW?h=Pf(MM):h=SM;for(let d=0;d!==l;++d)i.setTexture2D(t[d]||h,c[d])}function Dw(r,t,i){const s=this.cache,l=t.length,c=Of(i,l);Xn(s,c)||(r.uniform1iv(this.addr,c),Wn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||EM,c[h])}function Nw(r,t,i){const s=this.cache,l=t.length,c=Of(i,l);Xn(s,c)||(r.uniform1iv(this.addr,c),Wn(s,c));let h;this.type===r.SAMPLER_CUBE_SHADOW?h=Pf(yM):h=TM;for(let d=0;d!==l;++d)i.setTextureCube(t[d]||h,c[d])}function Uw(r,t,i){const s=this.cache,l=t.length,c=Of(i,l);Xn(s,c)||(r.uniform1iv(this.addr,c),Wn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||bM,c[h])}function Lw(r){switch(r){case 5126:return pw;case 35664:return mw;case 35665:return gw;case 35666:return vw;case 35674:return _w;case 35675:return xw;case 35676:return Sw;case 5124:case 35670:return Mw;case 35667:case 35671:return yw;case 35668:case 35672:return bw;case 35669:case 35673:return Ew;case 5125:return Tw;case 36294:return Aw;case 36295:return ww;case 36296:return Rw;case 35678:case 36198:case 36298:case 36306:case 35682:return Cw;case 35679:case 36299:case 36307:return Dw;case 35680:case 36300:case 36308:case 36293:return Nw;case 36289:case 36303:case 36311:case 36292:return Uw}}class Ow{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=dw(i.type)}}class Pw{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Lw(i.type)}}class Iw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(t,i[d.id],s)}}}const Fp=/(\w+)(\])?(\[|\.)?/g;function fS(r,t){r.seq.push(t),r.map[t.id]=t}function zw(r,t,i){const s=r.name,l=s.length;for(Fp.lastIndex=0;;){const c=Fp.exec(s),h=Fp.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){fS(i,m===void 0?new Ow(d,r,t):new Pw(d,r,t));break}else{let g=i.map[d];g===void 0&&(g=new Iw(d),fS(i,g)),i=g}}}class mf{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=t.getActiveUniform(i,h),p=t.getUniformLocation(i,d.name);zw(d,p,this)}const l=[],c=[];for(const h of this.seq)h.type===t.SAMPLER_2D_SHADOW||h.type===t.SAMPLER_CUBE_SHADOW||h.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(h):c.push(h);l.length>0&&(this.seq=l.concat(c))}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=s[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function hS(r,t,i){const s=r.createShader(t);return r.shaderSource(s,i),r.compileShader(s),s}const Fw=37297;let Bw=0;function Hw(r,t){const i=r.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const dS=new Te;function Gw(r){ke._getMatrix(dS,ke.workingColorSpace,r);const t=`mat3( ${dS.elements.map(i=>i.toFixed(4))} )`;switch(ke.getTransfer(r)){case Mf:return[t,"LinearTransferOETF"];case tn:return[t,"sRGBTransferOETF"];default:return Se("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function pS(r,t,i){const s=r.getShaderParameter(t,r.COMPILE_STATUS),c=(r.getShaderInfoLog(t)||"").trim();if(s&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+Hw(r.getShaderSource(t),d)}else return c}function Vw(r,t){const i=Gw(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const kw={[Om]:"Linear",[Pm]:"Reinhard",[Im]:"Cineon",[Uf]:"ACESFilmic",[Fm]:"AgX",[Bm]:"Neutral",[zm]:"Custom"};function Xw(r,t){const i=kw[t];return i===void 0?(Se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const af=new J;function Ww(){ke.getLuminanceCoefficients(af);const r=af.x.toFixed(4),t=af.y.toFixed(4),i=af.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ql).join(`
`)}function qw(r){const t=[];for(const i in r){const s=r[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function Zw(r,t){const i={},s=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=r.getActiveAttrib(t,l),h=c.name;let d=1;c.type===r.FLOAT_MAT2&&(d=2),c.type===r.FLOAT_MAT3&&(d=3),c.type===r.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:r.getAttribLocation(t,h),locationSize:d}}return i}function Ql(r){return r!==""}function mS(r,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gS(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const jw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dm(r){return r.replace(jw,Kw)}function Kw(r,t){const i=Ne[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dm(i)}const Qw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vS(r){return r.replace(Qw,Jw)}function Jw(r,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function _S(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}const $w={[lf]:"SHADOWMAP_TYPE_PCF",[Kl]:"SHADOWMAP_TYPE_VSM"};function tR(r){return $w[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const eR={[$l]:"ENVMAP_MODE_REFRACTION"};function nR(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":eR[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const iR={[GS]:"ENVMAP_BLENDING_MULTIPLY",[k1]:"ENVMAP_BLENDING_MIX",[X1]:"ENVMAP_BLENDING_ADD"};function aR(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":iR[r.combine]||"ENVMAP_BLENDING_NONE"}function sR(r,t,i,s){const l=r.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=tR(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=nR(i),g=aR(i),_=Yw(i),x=qw(c),E=l.createProgram();let T,y,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(T=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x].filter(Ql).join(`
`),T.length>0&&(T+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x].filter(Ql).join(`
`),y.length>0&&(y+=`
`)):(T=[_S(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ql).join(`
`),y=[_S(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==os?"#define TONE_MAPPING":"",i.toneMapping!==os?Ne.tonemapping_pars_fragment:"",i.toneMapping!==os?Xw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,Vw("linearToOutputTexel",i.outputColorSpace),Ww(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ql).join(`
`)),h=Dm(h),h=mS(h,i),h=gS(h,i),d=Dm(d),d=mS(d,i),d=gS(d,i),h=vS(h),d=vS(d),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,T=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,y=["#define varying in",i.glslVersion===Tx?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Tx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const w=M+T+h,L=M+y+d,D=hS(l,l.VERTEX_SHADER,w),I=hS(l,l.FRAGMENT_SHADER,L);l.attachShader(E,D),l.attachShader(E,I),i.index0AttributeName!==void 0?l.bindAttribLocation(E,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(E,0,"position"),l.linkProgram(E);function O(B){if(r.debug.checkShaderErrors){const k=l.getProgramInfoLog(E)||"",K=l.getShaderInfoLog(D)||"",ct=l.getShaderInfoLog(I)||"",F=k.trim(),st=K.trim(),Z=ct.trim();let V=!0,at=!0;if(l.getProgramParameter(E,l.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,E,D,I);else{const $=pS(l,D,"vertex"),et=pS(l,I,"fragment");Ze("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(E,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+F+`
`+$+`
`+et)}else F!==""?Se("WebGLProgram: Program Info Log:",F):(st===""||Z==="")&&(at=!1);at&&(B.diagnostics={runnable:V,programLog:F,vertexShader:{log:st,prefix:T},fragmentShader:{log:Z,prefix:y}})}l.deleteShader(D),l.deleteShader(I),b=new mf(l,E),U=Zw(l,E)}let b;this.getUniforms=function(){return b===void 0&&O(this),b};let U;this.getAttributes=function(){return U===void 0&&O(this),U};let X=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=l.getProgramParameter(E,Fw)),X},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(E),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Bw++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=D,this.fragmentShader=I,this}let rR=0;class oR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new lR(t),i.set(t,s)),s}}class lR{constructor(t){this.id=rR++,this.code=t,this.usedTimes=0}}function cR(r){return r===wr||r===_f||r===xf}function uR(r,t,i,s,l,c){const h=new aM,d=new oR,p=new Set,m=[],v=new Map,g=s.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return p.add(b),b===0?"uv":`uv${b}`}function E(b,U,X,B,k,K){const ct=B.fog,F=k.geometry,st=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,Z=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,V=t.get(b.envMap||st,Z),at=_[b.type];let $=s.precision;b.precision!==null&&($=s.getMaxPrecision(b.precision),$!==b.precision&&Se("WebGLProgram.getParameters:",b.precision,"not supported, using",$,"instead."));const et=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Mt=et!==void 0?et.length:0;let bt=0;F.morphAttributes.position!==void 0&&(bt=1),F.morphAttributes.normal!==void 0&&(bt=2),F.morphAttributes.color!==void 0&&(bt=3);let Vt,N,j,W;if(at){const Zt=Pa[at];Vt=Zt.vertexShader,N=Zt.fragmentShader}else{Vt=b.vertexShader,N=b.fragmentShader;const Zt=d.getVertexShaderStage(b),ee=d.getFragmentShaderStage(b);d.update(b,Zt,ee),j=Zt.id,W=ee.id}const _t=r.getRenderTarget(),vt=r.state.buffers.depth.getReversed(),wt=k.isInstancedMesh===!0,jt=k.isBatchedMesh===!0,St=!!b.map,Nt=!!b.matcap,ie=!!V,Ut=ie&&V.isPMREMTexture===!0,pe=!!b.aoMap,ce=!!b.lightMap,Me=!!b.bumpMap&&b.wireframe===!1,$t=!!b.normalMap,ge=!!b.displacementMap,Be=!!b.emissiveMap,qe=!!b.metalnessMap,ln=!!b.roughnessMap,Sn=b.anisotropy>0,G=b.clearcoat>0,Tn=b.diffuseRoughness>0,Ue=b.dispersion>0,Pe=b.retroreflectivity>0,kt=b.iridescence>0,He=b.sheen>0,ue=b.transmission>0,me=Sn&&!!b.anisotropyMap,P=G&&!!b.clearcoatMap,A=G&&!!b.clearcoatNormalMap,rt=G&&!!b.clearcoatRoughnessMap,Rt=Tn&&!!b.diffuseRoughnessMap,Tt=kt&&!!b.iridescenceMap,Pt=kt&&!!b.iridescenceThicknessMap,Xt=He&&!!b.sheenColorMap,pt=He&&!!b.sheenRoughnessMap,yt=!!b.specularMap,zt=!!b.specularColorMap,H=!!b.specularIntensityMap,mt=ue&&!!b.transmissionMap,xt=ue&&!!b.thicknessMap,It=!!b.gradientMap,Lt=!!b.alphaMap,Ft=b.alphaTest>0,ae=!!b.alphaHash,he=!!b.extensions;let Dt=os;b.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(Dt=r.toneMapping);const Qt=Ut?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ee={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:Vt,fragmentShader:N,defines:b.defines,customVertexShaderID:j,customFragmentShaderID:W,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:$,batching:jt,batchingColor:jt&&k._colorsTexture!==null,instancing:wt,instancingColor:wt&&k.instanceColor!==null,instancingMorph:wt&&k.morphTexture!==null,outputColorSpace:_t===null?r.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:St,matcap:Nt,envMap:ie,envMapMode:ie&&V.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?Qt.length-1:null,envMapSize:Ut?Qt[0].width:null,aoMap:pe,lightMap:ce,bumpMap:Me,normalMap:$t,displacementMap:ge,emissiveMap:Be,normalMapObjectSpace:$t&&b.normalMapType===q1,normalMapTangentSpace:$t&&b.normalMapType===Ex,packedNormalMap:$t&&b.normalMapType===Ex&&cR(b.normalMap.format),metalnessMap:qe,roughnessMap:ln,anisotropy:Sn,anisotropyMap:me,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:rt,diffuseRoughness:Tn,diffuseRoughnessMap:Rt,dispersion:Ue,retroreflection:Pe,iridescence:kt,iridescenceMap:Tt,iridescenceThicknessMap:Pt,sheen:He,sheenColorMap:Xt,sheenRoughnessMap:pt,specularMap:yt,specularColorMap:zt,specularIntensityMap:H,transmission:ue,transmissionMap:mt,thicknessMap:xt,gradientMap:It,opaque:b.transparent===!1&&b.blending===Er&&b.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Ft,alphaHash:ae,combine:b.combine,mapUv:St&&x(b.map.channel),aoMapUv:pe&&x(b.aoMap.channel),lightMapUv:ce&&x(b.lightMap.channel),bumpMapUv:Me&&x(b.bumpMap.channel),normalMapUv:$t&&x(b.normalMap.channel),displacementMapUv:ge&&x(b.displacementMap.channel),emissiveMapUv:Be&&x(b.emissiveMap.channel),metalnessMapUv:qe&&x(b.metalnessMap.channel),roughnessMapUv:ln&&x(b.roughnessMap.channel),anisotropyMapUv:me&&x(b.anisotropyMap.channel),clearcoatMapUv:P&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:A&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Rt&&x(b.diffuseRoughnessMap.channel),iridescenceMapUv:Tt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:pt&&x(b.sheenRoughnessMap.channel),specularMapUv:yt&&x(b.specularMap.channel),specularColorMapUv:zt&&x(b.specularColorMap.channel),specularIntensityMapUv:H&&x(b.specularIntensityMap.channel),transmissionMapUv:mt&&x(b.transmissionMap.channel),thicknessMapUv:xt&&x(b.thicknessMap.channel),alphaMapUv:Lt&&x(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&($t||Sn),vertexNormals:!!F.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!F.attributes.uv&&(St||Lt),fog:!!ct,useFog:b.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||F.attributes.normal===void 0&&$t===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:vt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:bt,numSunLights:U.sun.length,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numSunLightShadows:U.sunShadowMap.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numLightProbeGrids:K.filter(Zt=>Zt.texture!==null).length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&X.length>0,shadowMapType:r.shadowMap.type,toneMapping:Dt,decodeVideoTexture:St&&b.map.isVideoTexture===!0&&ke.getTransfer(b.map.colorSpace)===tn,decodeVideoTextureEmissive:Be&&b.emissiveMap.isVideoTexture===!0&&ke.getTransfer(b.emissiveMap.colorSpace)===tn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===di,flipSided:b.side===Ni,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:he&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&b.extensions.multiDraw===!0||jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ee.vertexUv1s=p.has(1),Ee.vertexUv2s=p.has(2),Ee.vertexUv3s=p.has(3),p.clear(),Ee}function T(b){const U=[];if(b.shaderID?U.push(b.shaderID):(U.push(b.customVertexShaderID),U.push(b.customFragmentShaderID)),b.defines!==void 0)for(const X in b.defines)U.push(X),U.push(b.defines[X]);return b.isRawShaderMaterial===!1&&(y(U,b),M(U,b),U.push(r.outputColorSpace)),U.push(b.customProgramCacheKey),U.join()}function y(b,U){b.push(U.precision),b.push(U.outputColorSpace),b.push(U.envMapMode),b.push(U.envMapPMREM),b.push(U.envMapMaxLod),b.push(U.envMapSize),b.push(U.mapUv),b.push(U.alphaMapUv),b.push(U.lightMapUv),b.push(U.aoMapUv),b.push(U.bumpMapUv),b.push(U.normalMapUv),b.push(U.displacementMapUv),b.push(U.emissiveMapUv),b.push(U.metalnessMapUv),b.push(U.roughnessMapUv),b.push(U.anisotropyMapUv),b.push(U.clearcoatMapUv),b.push(U.clearcoatNormalMapUv),b.push(U.clearcoatRoughnessMapUv),b.push(U.diffuseRoughnessMapUv),b.push(U.iridescenceMapUv),b.push(U.iridescenceThicknessMapUv),b.push(U.sheenColorMapUv),b.push(U.sheenRoughnessMapUv),b.push(U.specularMapUv),b.push(U.specularColorMapUv),b.push(U.specularIntensityMapUv),b.push(U.transmissionMapUv),b.push(U.thicknessMapUv),b.push(U.combine),b.push(U.fogExp2),b.push(U.sizeAttenuation),b.push(U.morphTargetsCount),b.push(U.numSunLights),b.push(U.numDirLights),b.push(U.numPointLights),b.push(U.numSpotLights),b.push(U.numSpotLightMaps),b.push(U.numHemiLights),b.push(U.numRectAreaLights),b.push(U.numSunLightShadows),b.push(U.numDirLightShadows),b.push(U.numPointLightShadows),b.push(U.numSpotLightShadows),b.push(U.numSpotLightShadowsWithMaps),b.push(U.numLightProbes),b.push(U.numLightProbeGrids),b.push(U.shadowMapType),b.push(U.toneMapping),b.push(U.numClippingPlanes),b.push(U.numClipIntersection),b.push(U.depthPacking)}function M(b,U){h.disableAll(),U.instancing&&h.enable(0),U.instancingColor&&h.enable(1),U.instancingMorph&&h.enable(2),U.matcap&&h.enable(3),U.envMap&&h.enable(4),U.normalMapObjectSpace&&h.enable(5),U.normalMapTangentSpace&&h.enable(6),U.clearcoat&&h.enable(7),U.iridescence&&h.enable(8),U.alphaTest&&h.enable(9),U.vertexColors&&h.enable(10),U.vertexAlphas&&h.enable(11),U.vertexUv1s&&h.enable(12),U.vertexUv2s&&h.enable(13),U.vertexUv3s&&h.enable(14),U.vertexTangents&&h.enable(15),U.anisotropy&&h.enable(16),U.alphaHash&&h.enable(17),U.batching&&h.enable(18),U.dispersion&&h.enable(19),U.retroreflection&&h.enable(24),U.diffuseRoughness&&h.enable(25),U.batchingColor&&h.enable(20),U.gradientMap&&h.enable(21),U.packedNormalMap&&h.enable(22),U.vertexNormals&&h.enable(23),b.push(h.mask),h.disableAll(),U.fog&&h.enable(0),U.useFog&&h.enable(1),U.flatShading&&h.enable(2),U.logarithmicDepthBuffer&&h.enable(3),U.reversedDepthBuffer&&h.enable(4),U.skinning&&h.enable(5),U.morphTargets&&h.enable(6),U.morphNormals&&h.enable(7),U.morphColors&&h.enable(8),U.premultipliedAlpha&&h.enable(9),U.shadowMapEnabled&&h.enable(10),U.doubleSided&&h.enable(11),U.flipSided&&h.enable(12),U.useDepthPacking&&h.enable(13),U.dithering&&h.enable(14),U.transmission&&h.enable(15),U.sheen&&h.enable(16),U.opaque&&h.enable(17),U.pointsUvs&&h.enable(18),U.decodeVideoTexture&&h.enable(19),U.decodeVideoTextureEmissive&&h.enable(20),U.alphaToCoverage&&h.enable(21),U.numLightProbeGrids>0&&h.enable(22),U.hasPositionAttribute&&h.enable(23),b.push(h.mask)}function w(b){const U=_[b.type];let X;if(U){const B=Pa[U];X=ec.clone(B.uniforms)}else X=b.uniforms;return X}function L(b,U){let X=v.get(U);return X!==void 0?++X.usedTimes:(X=new sR(r,U,b,l),m.push(X),v.set(U,X)),X}function D(b){if(--b.usedTimes===0){const U=m.indexOf(b);m[U]=m[m.length-1],m.pop(),v.delete(b.cacheKey),b.destroy()}}function I(b){d.remove(b)}function O(){d.dispose()}return{getParameters:E,getProgramCacheKey:T,getUniforms:w,acquireProgram:L,releaseProgram:D,releaseShaderCache:I,programs:m,dispose:O}}function fR(){let r=new WeakMap;function t(h){return r.has(h)}function i(h){let d=r.get(h);return d===void 0&&(d={},r.set(h,d)),d}function s(h){r.delete(h)}function l(h,d,p){r.get(h)[d]=p}function c(){r=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function hR(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function xS(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function SS(){const r=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function h(_){let x=0;return _.isInstancedMesh&&(x+=2),_.isSkinnedMesh&&(x+=1),x}function d(_,x,E,T,y,M){let w=r[t];return w===void 0?(w={id:_.id,object:_,geometry:x,material:E,materialVariant:h(_),groupOrder:T,renderOrder:_.renderOrder,z:y,group:M},r[t]=w):(w.id=_.id,w.object=_,w.geometry=x,w.material=E,w.materialVariant=h(_),w.groupOrder=T,w.renderOrder=_.renderOrder,w.z=y,w.group=M),t++,w}function p(_,x,E,T,y,M,w){w.reversedDepth===!0&&(y=-y);const L=d(_,x,E,T,y,M);E.transmission>0?s.push(L):E.transparent===!0?l.push(L):i.push(L)}function m(_,x,E,T,y,M){const w=d(_,x,E,T,y,M);E.transmission>0?s.unshift(w):E.transparent===!0?l.unshift(w):i.unshift(w)}function v(_,x){i.length>1&&i.sort(_||hR),s.length>1&&s.sort(x||xS),l.length>1&&l.sort(x||xS)}function g(){for(let _=t,x=r.length;_<x;_++){const E=r[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:p,unshift:m,finish:g,sort:v}}function dR(){let r=new WeakMap;function t(s,l){const c=r.get(s);let h;return c===void 0?(h=new SS,r.set(s,[h])):l>=c.length?(h=new SS,c.push(h)):h=c[l],h}function i(){r=new WeakMap}return{get:t,dispose:i}}function pR(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new J,color:new ye};break;case"SpotLight":i={position:new J,direction:new J,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new J,color:new ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new J,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":i={color:new ye,position:new J,halfWidth:new J,halfHeight:new J};break}return r[t.id]=i,i}}}function mR(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=i,i}}}let gR=0;function vR(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function _R(r){const t=new pR,i=mR(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new J);const l=new J,c=new xn,h=new xn;function d(m){let v=0,g=0,_=0;for(let K=0;K<9;K++)s.probe[K].set(0,0,0);let x=0,E=0,T=0,y=0,M=0,w=0,L=0,D=0,I=0,O=0,b=0,U=0,X=0,B=0;m.sort(vR);for(let K=0,ct=m.length;K<ct;K++){const F=m[K],st=F.color,Z=F.intensity,V=F.distance;let at=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===wr?at=F.shadow.map.texture:at=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)v+=st.r*Z,g+=st.g*Z,_+=st.b*Z;else if(F.isLightProbe){for(let $=0;$<9;$++)s.probe[$].addScaledVector(F.sh.coefficients[$],Z);B++}else if(F.isSunLight){const $=t.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const et=F.shadow,Mt=i.get(F);Mt.shadowIntensity=et.intensity,Mt.shadowBias=et.bias,Mt.shadowNormalBias=et.normalBias,Mt.shadowRadius=et.radius,Mt.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),s.sunShadow[E]=Mt,s.sunShadowMap[E]=at;const bt=et.getViewportCount();for(let Vt=0;Vt<bt;Vt++)s.sunShadowMatrix[T+Vt]=et.getMatrix(Vt),s.sunShadowCascade[T+Vt]=et._cascadeData[Vt];T+=bt,E++}s.sun[x]=$,x++}else if(F.isDirectionalLight){const $=t.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const et=F.shadow,Mt=i.get(F);Mt.shadowIntensity=et.intensity,Mt.shadowBias=et.bias,Mt.shadowNormalBias=et.normalBias,Mt.shadowRadius=et.radius,Mt.shadowMapSize=et.mapSize,s.directionalShadow[y]=Mt,s.directionalShadowMap[y]=at,s.directionalShadowMatrix[y]=F.shadow.matrix,I++}s.directional[y]=$,y++}else if(F.isSpotLight){const $=t.get(F);$.position.setFromMatrixPosition(F.matrixWorld),$.color.copy(st).multiplyScalar(Z),$.distance=V,$.coneCos=Math.cos(F.angle),$.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),$.decay=F.decay,s.spot[w]=$;const et=F.shadow;if(F.map&&(s.spotLightMap[U]=F.map,U++,et.updateMatrices(F),F.castShadow&&X++),s.spotLightMatrix[w]=et.matrix,F.castShadow){const Mt=i.get(F);Mt.shadowIntensity=et.intensity,Mt.shadowBias=et.bias,Mt.shadowNormalBias=et.normalBias,Mt.shadowRadius=et.radius,Mt.shadowMapSize=et.mapSize,s.spotShadow[w]=Mt,s.spotShadowMap[w]=at,b++}w++}else if(F.isRectAreaLight){const $=t.get(F);$.color.copy(st).multiplyScalar(Z),$.halfWidth.set(F.width*.5,0,0),$.halfHeight.set(0,F.height*.5,0),s.rectArea[L]=$,L++}else if(F.isPointLight){const $=t.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity),$.distance=F.distance,$.decay=F.decay,F.castShadow){const et=F.shadow,Mt=i.get(F);Mt.shadowIntensity=et.intensity,Mt.shadowBias=et.bias,Mt.shadowNormalBias=et.normalBias,Mt.shadowRadius=et.radius,Mt.shadowMapSize=et.mapSize,Mt.shadowCameraNear=et.camera.near,Mt.shadowCameraFar=et.camera.far,s.pointShadow[M]=Mt,s.pointShadowMap[M]=at,s.pointShadowMatrix[M]=F.shadow.matrix,O++}s.point[M]=$,M++}else if(F.isHemisphereLight){const $=t.get(F);$.skyColor.copy(F.color).multiplyScalar(Z),$.groundColor.copy(F.groundColor).multiplyScalar(Z),s.hemi[D]=$,D++}}L>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Kt.LTC_FLOAT_1,s.rectAreaLTC2=Kt.LTC_FLOAT_2):(s.rectAreaLTC1=Kt.LTC_HALF_1,s.rectAreaLTC2=Kt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=g,s.ambient[2]=_;const k=s.hash;(k.sunLength!==x||k.directionalLength!==y||k.pointLength!==M||k.spotLength!==w||k.rectAreaLength!==L||k.hemiLength!==D||k.numSunShadows!==E||k.numDirectionalShadows!==I||k.numPointShadows!==O||k.numSpotShadows!==b||k.numSpotMaps!==U||k.numLightProbes!==B)&&(s.sun.length=x,s.directional.length=y,s.spot.length=w,s.rectArea.length=L,s.point.length=M,s.hemi.length=D,s.sunShadow.length=E,s.sunShadowMap.length=E,s.sunShadowMatrix.length=T,s.sunShadowCascade.length=T,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.directionalShadowMatrix.length=I,s.pointShadow.length=O,s.pointShadowMap.length=O,s.pointShadowMatrix.length=O,s.spotShadow.length=b,s.spotShadowMap.length=b,s.spotLightMatrix.length=b+U-X,s.spotLightMap.length=U,s.numSpotLightShadowsWithMaps=X,s.numLightProbes=B,k.sunLength=x,k.directionalLength=y,k.pointLength=M,k.spotLength=w,k.rectAreaLength=L,k.hemiLength=D,k.numSunShadows=E,k.numDirectionalShadows=I,k.numPointShadows=O,k.numSpotShadows=b,k.numSpotMaps=U,k.numLightProbes=B,s.version=gR++)}function p(m,v){let g=0,_=0,x=0,E=0,T=0,y=0;const M=v.matrixWorldInverse;for(let w=0,L=m.length;w<L;w++){const D=m[w];if(D.isSunLight){const I=s.sun[g];I.direction.setFromMatrixPosition(D.matrixWorld),I.direction.transformDirection(M),g++}else if(D.isDirectionalLight){const I=s.directional[_];I.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(M),_++}else if(D.isSpotLight){const I=s.spot[E];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(M),I.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(M),E++}else if(D.isRectAreaLight){const I=s.rectArea[T];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(M),h.identity(),c.copy(D.matrixWorld),c.premultiply(M),h.extractRotation(c),I.halfWidth.set(D.width*.5,0,0),I.halfHeight.set(0,D.height*.5,0),I.halfWidth.applyMatrix4(h),I.halfHeight.applyMatrix4(h),T++}else if(D.isPointLight){const I=s.point[x];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(M),x++}else if(D.isHemisphereLight){const I=s.hemi[y];I.direction.setFromMatrixPosition(D.matrixWorld),I.direction.transformDirection(M),y++}}}return{setup:d,setupView:p,state:s}}function MS(r){const t=new _R(r),i=[],s=[],l=[];function c(g){v.camera=g,i.length=0,s.length=0,l.length=0}function h(g){g.isLightProbeGrid?l.push(g):i.push(g)}function d(g){s.push(g)}function p(){t.setup(i),l.sort((g,_)=>g.priority-_.priority||g.id-_.id)}function m(g){t.setupView(i,g)}const v={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:v,setupLights:p,setupLightsView:m,pushLight:h,pushShadow:d}}function xR(r){let t=new WeakMap;function i(l,c=0){const h=t.get(l);let d;return h===void 0?(d=new MS(r),t.set(l,[d])):c>=h.length?(d=new MS(r),h.push(d)):d=h[c],d}function s(){t=new WeakMap}return{get:i,dispose:s}}const SR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MR=`uniform sampler2D shadow_pass;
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
}`,yR=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],bR=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],yS=new xn,ql=new J,Bp=new J;function ER(r,t,i){let s=new Af;const l=new oe,c=new oe,h=new Nn,d=new zE,p=new FE,m={},v=i.maxTextureSize,g={[Ar]:Ni,[Ni]:Ar,[di]:di},_=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:SR,fragmentShader:MR}),x=_.clone();x.defines.HORIZONTAL_PASS=1;const E=new En;E.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new oi(E,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lf;let M=this.type;this.render=function(O,b,U){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||O.length===0)return;this.type===E1&&(Se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lf);const X=r.getRenderTarget(),B=r.getActiveCubeFace(),k=r.getActiveMipmapLevel(),K=r.state;K.setBlending(br),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const ct=M!==this.type;ct&&b.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(st=>st.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,st=O.length;F<st;F++){const Z=O[F],V=Z.shadow;if(V===void 0){Se("WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;l.copy(V.mapSize);const at=V.getFrameExtents();l.multiply(at),c.copy(V.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/at.x),l.x=c.x*at.x,V.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/at.y),l.y=c.y*at.y,V.mapSize.y=c.y));const $=r.state.buffers.depth.getReversed();if(V.camera._reversedDepth=$,V.map===null||ct===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Kl){if(Z.isPointLight){Se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Li(l.x,l.y,{format:wr,type:Ui,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),V.map.texture.name=Z.name+".shadowMap",V.map.depthTexture=new ko(l.x,l.y,za),V.map.depthTexture.name=Z.name+".shadowMapDepth",V.map.depthTexture.format=Ws,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ri,V.map.depthTexture.magFilter=ri}else Z.isPointLight?(V.map=new Qm(l.x),V.map.depthTexture=new uM(l.x,Ba)):(V.map=new Li(l.x,l.y),V.map.depthTexture=new ko(l.x,l.y,Ba)),V.map.depthTexture.name=Z.name+".shadowMap",V.map.depthTexture.format=Ws,this.type===lf?(V.map.depthTexture.compareFunction=$?QS:KS,V.map.depthTexture.minFilter=Hn,V.map.depthTexture.magFilter=Hn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ri,V.map.depthTexture.magFilter=ri);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==l.x||V.map.height!==l.y)&&V.map.setSize(l.x,l.y);const et=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Z.isPointLight!==!0&&V.updateMatrices(Z,U);const Mt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:U.layers;for(let bt=0;bt<et;bt++){const Vt=V.getCamera(bt);if(Z.isPointLight){const N=V.camera,j=V.matrix,W=Z.distance||N.far;W!==N.far&&(N.far=W,N.updateProjectionMatrix()),ql.setFromMatrixPosition(Z.matrixWorld),N.position.copy(ql),Bp.copy(N.position),Bp.add(yR[bt]),N.up.copy(bR[bt]),N.lookAt(Bp),N.updateMatrixWorld(),j.makeTranslation(-ql.x,-ql.y,-ql.z),yS.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),V._frustum.setFromProjectionMatrix(yS,N.coordinateSystem,N.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)r.setRenderTarget(V.map,bt),r.clear();else{bt===0&&(r.setRenderTarget(V.map),r.clear());const N=V.getViewport(bt);h.set(c.x*N.x,c.y*N.y,c.x*N.z,c.y*N.w),K.viewport(h)}s=V.getFrustum(bt),D(b,U,Vt,Z,Mt,this.type)}V.isPointLightShadow!==!0&&this.type===Kl&&w(V,U),V.needsUpdate=!1}M=this.type,y.needsUpdate=!1,r.setRenderTarget(X,B,k)};function w(O,b){const U=t.update(T);_.defines.VSM_SAMPLES!==O.blurSamples&&(_.defines.VSM_SAMPLES=O.blurSamples,x.defines.VSM_SAMPLES=O.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),O.mapPass===null?O.mapPass=new Li(l.x,l.y,{format:wr,type:Ui}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),_.uniforms.shadow_pass.value=O.map.depthTexture,_.uniforms.resolution.value.set(O.map.width,O.map.height),_.uniforms.radius.value=O.radius,r.setRenderTarget(O.mapPass),r.clear(),r.renderBufferDirect(b,null,U,_,T,null),x.uniforms.shadow_pass.value=O.mapPass.texture,x.uniforms.resolution.value.set(O.map.width,O.map.height),x.uniforms.radius.value=O.radius,r.setRenderTarget(O.map),r.clear(),r.renderBufferDirect(b,null,U,x,T,null)}function L(O,b,U,X){let B=null;const k=U.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(k!==void 0)B=k;else if(B=U.isPointLight===!0?p:d,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const K=B.uuid,ct=b.uuid;let F=m[K];F===void 0&&(F={},m[K]=F);let st=F[ct];st===void 0&&(st=B.clone(),F[ct]=st,b.addEventListener("dispose",I)),B=st}if(B.visible=b.visible,B.wireframe=b.wireframe,X===Kl?B.side=b.shadowSide!==null?b.shadowSide:b.side:B.side=b.shadowSide!==null?b.shadowSide:g[b.side],B.alphaMap=b.alphaMap,B.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,B.map=b.map,B.clipShadows=b.clipShadows,B.clippingPlanes=b.clippingPlanes,B.clipIntersection=b.clipIntersection,B.displacementMap=b.displacementMap,B.displacementScale=b.displacementScale,B.displacementBias=b.displacementBias,B.wireframeLinewidth=b.wireframeLinewidth,B.linewidth=b.linewidth,U.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const K=r.properties.get(B);K.light=U}return B}function D(O,b,U,X,B,k){if(O.visible===!1)return;if(O.layers.test(B)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&k===Kl)&&(!O.frustumCulled||O.intersectsFrustum(s))){O.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,O.matrixWorld);const F=t.update(O),st=O.material;if(Array.isArray(st)){const Z=F.groups;for(let V=0,at=Z.length;V<at;V++){const $=Z[V],et=st[$.materialIndex];if(et&&et.visible){const Mt=L(O,et,X,k);O.onBeforeShadow(r,O,b,U,F,Mt,$),r.renderBufferDirect(U,null,F,Mt,O,$),O.onAfterShadow(r,O,b,U,F,Mt,$)}}}else if(st.visible){const Z=L(O,st,X,k);O.onBeforeShadow(r,O,b,U,F,Z,null),r.renderBufferDirect(U,null,F,Z,O,null),O.onAfterShadow(r,O,b,U,F,Z,null)}}const ct=O.children;for(let F=0,st=ct.length;F<st;F++)D(ct[F],b,U,X,B,k)}function I(O){O.target.removeEventListener("dispose",I);for(const U in m){const X=m[U],B=O.target.uuid;B in X&&(X[B].dispose(),delete X[B])}}}function TR(r,t){function i(){let H=!1;const mt=new Nn;let xt=null;const It=new Nn(0,0,0,0);return{setMask:function(Lt){xt!==Lt&&!H&&(r.colorMask(Lt,Lt,Lt,Lt),xt=Lt)},setLocked:function(Lt){H=Lt},setClear:function(Lt,Ft,ae,he,Dt){Dt===!0&&(Lt*=he,Ft*=he,ae*=he),mt.set(Lt,Ft,ae,he),It.equals(mt)===!1&&(r.clearColor(Lt,Ft,ae,he),It.copy(mt))},reset:function(){H=!1,xt=null,It.set(-1,0,0,0)}}}function s(){let H=!1,mt=!1,xt=null,It=null,Lt=null;return{setReversed:function(Ft){if(mt!==Ft){const ae=t.get("EXT_clip_control");Ft?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),mt=Ft;const he=Lt;Lt=null,this.setClear(he)}},getReversed:function(){return mt},setTest:function(Ft){Ft?vt(r.DEPTH_TEST):wt(r.DEPTH_TEST)},setMask:function(Ft){xt!==Ft&&!H&&(r.depthMask(Ft),xt=Ft)},setFunc:function(Ft){if(mt&&(Ft=iE[Ft]),It!==Ft){switch(Ft){case Gp:r.depthFunc(r.NEVER);break;case Vp:r.depthFunc(r.ALWAYS);break;case kp:r.depthFunc(r.LESS);break;case Jl:r.depthFunc(r.LEQUAL);break;case Xp:r.depthFunc(r.EQUAL);break;case Wp:r.depthFunc(r.GEQUAL);break;case Yp:r.depthFunc(r.GREATER);break;case qp:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}It=Ft}},setLocked:function(Ft){H=Ft},setClear:function(Ft){Lt!==Ft&&(Lt=Ft,mt&&(Ft=1-Ft),r.clearDepth(Ft))},reset:function(){H=!1,xt=null,It=null,Lt=null,mt=!1}}}function l(){let H=!1,mt=null,xt=null,It=null,Lt=null,Ft=null,ae=null,he=null,Dt=null;return{setTest:function(Qt){H||(Qt?vt(r.STENCIL_TEST):wt(r.STENCIL_TEST))},setMask:function(Qt){mt!==Qt&&!H&&(r.stencilMask(Qt),mt=Qt)},setFunc:function(Qt,Ee,Zt){(xt!==Qt||It!==Ee||Lt!==Zt)&&(r.stencilFunc(Qt,Ee,Zt),xt=Qt,It=Ee,Lt=Zt)},setOp:function(Qt,Ee,Zt){(Ft!==Qt||ae!==Ee||he!==Zt)&&(r.stencilOp(Qt,Ee,Zt),Ft=Qt,ae=Ee,he=Zt)},setLocked:function(Qt){H=Qt},setClear:function(Qt){Dt!==Qt&&(r.clearStencil(Qt),Dt=Qt)},reset:function(){H=!1,mt=null,xt=null,It=null,Lt=null,Ft=null,ae=null,he=null,Dt=null}}}const c=new i,h=new s,d=new l;let p={};const m=new WeakMap;let v={},g={},_={},x=new WeakMap,E=[],T=null,y=!1,M=null,w=null,L=null,D=null,I=null,O=null,b=null,U=new ye(0,0,0),X=0,B=!1,k=null,K=null,ct=null,F=null,st=null;const Z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,at=0;const $=r.getParameter(r.VERSION);$.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec($)[1]),V=at>=1):$.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),V=at>=2);let et=null,Mt={};const bt=r.getParameter(r.SCISSOR_BOX),Vt=r.getParameter(r.VIEWPORT),N=new Nn().fromArray(bt),j=new Nn().fromArray(Vt);function W(H,mt,xt,It){const Lt=new Uint8Array(4),Ft=r.createTexture();r.bindTexture(H,Ft),r.texParameteri(H,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(H,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ae=0;ae<xt;ae++)H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?r.texImage3D(mt,0,r.RGBA,1,1,It,0,r.RGBA,r.UNSIGNED_BYTE,Lt):r.texImage2D(mt+ae,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Lt);return Ft}const _t={};_t[r.TEXTURE_2D]=W(r.TEXTURE_2D,r.TEXTURE_2D,1),_t[r.TEXTURE_CUBE_MAP]=W(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[r.TEXTURE_2D_ARRAY]=W(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),_t[r.TEXTURE_3D]=W(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),vt(r.DEPTH_TEST),h.setFunc(Jl),Me(!1),$t(Mx),vt(r.CULL_FACE),pe(br);function vt(H){v[H]!==!0&&(r.enable(H),v[H]=!0)}function wt(H){v[H]!==!1&&(r.disable(H),v[H]=!1)}function jt(H,mt){return _[H]!==mt?(r.bindFramebuffer(H,mt),_[H]=mt,H===r.DRAW_FRAMEBUFFER&&(_[r.FRAMEBUFFER]=mt),H===r.FRAMEBUFFER&&(_[r.DRAW_FRAMEBUFFER]=mt),!0):!1}function St(H,mt){let xt=E,It=!1;if(H){xt=x.get(mt),xt===void 0&&(xt=[],x.set(mt,xt));const Lt=H.textures;if(xt.length!==Lt.length||xt[0]!==r.COLOR_ATTACHMENT0){for(let Ft=0,ae=Lt.length;Ft<ae;Ft++)xt[Ft]=r.COLOR_ATTACHMENT0+Ft;xt.length=Lt.length,It=!0}}else xt[0]!==r.BACK&&(xt[0]=r.BACK,It=!0);It&&r.drawBuffers(xt)}function Nt(H){return T!==H?(r.useProgram(H),T=H,!0):!1}const ie={[Lo]:r.FUNC_ADD,[A1]:r.FUNC_SUBTRACT,[w1]:r.FUNC_REVERSE_SUBTRACT};ie[R1]=r.MIN,ie[C1]=r.MAX;const Ut={[D1]:r.ZERO,[N1]:r.ONE,[U1]:r.SRC_COLOR,[BS]:r.SRC_ALPHA,[F1]:r.SRC_ALPHA_SATURATE,[I1]:r.DST_COLOR,[O1]:r.DST_ALPHA,[L1]:r.ONE_MINUS_SRC_COLOR,[HS]:r.ONE_MINUS_SRC_ALPHA,[z1]:r.ONE_MINUS_DST_COLOR,[P1]:r.ONE_MINUS_DST_ALPHA,[B1]:r.CONSTANT_COLOR,[H1]:r.ONE_MINUS_CONSTANT_COLOR,[G1]:r.CONSTANT_ALPHA,[V1]:r.ONE_MINUS_CONSTANT_ALPHA};function pe(H,mt,xt,It,Lt,Ft,ae,he,Dt,Qt){if(H===br){y===!0&&(wt(r.BLEND),y=!1);return}if(y===!1&&(vt(r.BLEND),y=!0),H!==T1){if(H!==M||Qt!==B){if((w!==Lo||I!==Lo)&&(r.blendEquation(r.FUNC_ADD),w=Lo,I=Lo),Qt)switch(H){case Er:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case kn:r.blendFunc(r.ONE,r.ONE);break;case yx:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case bx:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Ze("WebGLState: Invalid blending: ",H);break}else switch(H){case Er:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case kn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case yx:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bx:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",H);break}L=null,D=null,O=null,b=null,U.set(0,0,0),X=0,M=H,B=Qt}return}Lt=Lt||mt,Ft=Ft||xt,ae=ae||It,(mt!==w||Lt!==I)&&(r.blendEquationSeparate(ie[mt],ie[Lt]),w=mt,I=Lt),(xt!==L||It!==D||Ft!==O||ae!==b)&&(r.blendFuncSeparate(Ut[xt],Ut[It],Ut[Ft],Ut[ae]),L=xt,D=It,O=Ft,b=ae),(he.equals(U)===!1||Dt!==X)&&(r.blendColor(he.r,he.g,he.b,Dt),U.copy(he),X=Dt),M=H,B=!1}function ce(H,mt){H.side===di?wt(r.CULL_FACE):vt(r.CULL_FACE);let xt=H.side===Ni;mt&&(xt=!xt),Me(xt),H.blending===Er&&H.transparent===!1?pe(br):pe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),h.setFunc(H.depthFunc),h.setTest(H.depthTest),h.setMask(H.depthWrite),c.setMask(H.colorWrite);const It=H.stencilWrite;d.setTest(It),It&&(d.setMask(H.stencilWriteMask),d.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),d.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Be(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?vt(r.SAMPLE_ALPHA_TO_COVERAGE):wt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Me(H){k!==H&&(H?r.frontFace(r.CW):r.frontFace(r.CCW),k=H)}function $t(H){H!==y1?(vt(r.CULL_FACE),H!==K&&(H===Mx?r.cullFace(r.BACK):H===b1?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):wt(r.CULL_FACE),K=H}function ge(H){H!==ct&&(V&&r.lineWidth(H),ct=H)}function Be(H,mt,xt){H?(vt(r.POLYGON_OFFSET_FILL),(F!==mt||st!==xt)&&(F=mt,st=xt,h.getReversed()&&(mt=-mt,xt=-xt),r.polygonOffset(mt,xt))):wt(r.POLYGON_OFFSET_FILL)}function qe(H){H?vt(r.SCISSOR_TEST):wt(r.SCISSOR_TEST)}function ln(H){H===void 0&&(H=r.TEXTURE0+Z-1),et!==H&&(r.activeTexture(H),et=H)}function Sn(H,mt,xt){xt===void 0&&(et===null?xt=r.TEXTURE0+Z-1:xt=et);let It=Mt[xt];It===void 0&&(It={type:void 0,texture:void 0},Mt[xt]=It),(It.type!==H||It.texture!==mt)&&(et!==xt&&(r.activeTexture(xt),et=xt),r.bindTexture(H,mt||_t[H]),It.type=H,It.texture=mt)}function G(){const H=Mt[et];H!==void 0&&H.type!==void 0&&(r.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Tn(){try{r.compressedTexImage2D(...arguments)}catch(H){Ze("WebGLState:",H)}}function Ue(){try{r.compressedTexImage3D(...arguments)}catch(H){Ze("WebGLState:",H)}}function Pe(){try{r.texSubImage2D(...arguments)}catch(H){Ze("WebGLState:",H)}}function kt(){try{r.texSubImage3D(...arguments)}catch(H){Ze("WebGLState:",H)}}function He(){try{r.compressedTexSubImage2D(...arguments)}catch(H){Ze("WebGLState:",H)}}function ue(){try{r.compressedTexSubImage3D(...arguments)}catch(H){Ze("WebGLState:",H)}}function me(){try{r.texStorage2D(...arguments)}catch(H){Ze("WebGLState:",H)}}function P(){try{r.texStorage3D(...arguments)}catch(H){Ze("WebGLState:",H)}}function A(){try{r.texImage2D(...arguments)}catch(H){Ze("WebGLState:",H)}}function rt(){try{r.texImage3D(...arguments)}catch(H){Ze("WebGLState:",H)}}function Rt(H){return g[H]!==void 0?g[H]:r.getParameter(H)}function Tt(H,mt){g[H]!==mt&&(r.pixelStorei(H,mt),g[H]=mt)}function Pt(H){N.equals(H)===!1&&(r.scissor(H.x,H.y,H.z,H.w),N.copy(H))}function Xt(H){j.equals(H)===!1&&(r.viewport(H.x,H.y,H.z,H.w),j.copy(H))}function pt(H,mt){let xt=m.get(mt);xt===void 0&&(xt=new WeakMap,m.set(mt,xt));let It=xt.get(H);It===void 0&&(It=r.getUniformBlockIndex(mt,H.name),r.uniformBlockBinding(mt,It,It),xt.set(H,It))}function yt(H,mt,xt){const Lt=m.get(mt).get(H);p[Lt]!==xt&&(r.bindBufferBase(r.UNIFORM_BUFFER,Lt,xt),p[Lt]=xt)}function zt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),h.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),v={},g={},et=null,Mt={},_={},p={},x=new WeakMap,E=[],T=null,y=!1,M=null,w=null,L=null,D=null,I=null,O=null,b=null,U=new ye(0,0,0),X=0,B=!1,k=null,K=null,ct=null,F=null,st=null,N.set(0,0,r.canvas.width,r.canvas.height),j.set(0,0,r.canvas.width,r.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:vt,disable:wt,bindFramebuffer:jt,drawBuffers:St,useProgram:Nt,setBlending:pe,setMaterial:ce,setFlipSided:Me,setCullFace:$t,setLineWidth:ge,setPolygonOffset:Be,setScissorTest:qe,activeTexture:ln,bindTexture:Sn,unbindTexture:G,compressedTexImage2D:Tn,compressedTexImage3D:Ue,texImage2D:A,texImage3D:rt,pixelStorei:Tt,getParameter:Rt,updateUBOMapping:pt,uniformBlockBinding:yt,texStorage2D:me,texStorage3D:P,texSubImage2D:Pe,texSubImage3D:kt,compressedTexSubImage2D:He,compressedTexSubImage3D:ue,scissor:Pt,viewport:Xt,reset:zt}}function AR(r,t,i,s,l,c,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new oe,v=new WeakMap,g=new Set;let _;const x=new WeakMap,E=new Set,T=new FinalizationRegistry(P=>E.delete(P));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(P,A){return y?new OffscreenCanvas(P,A):bf("canvas")}function w(P,A,rt){let Rt=1;const Tt=me(P);if((Tt.width>rt||Tt.height>rt)&&(Rt=rt/Math.max(Tt.width,Tt.height)),Rt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Pt=Math.floor(Rt*Tt.width),Xt=Math.floor(Rt*Tt.height);_===void 0&&(_=M(Pt,Xt));const pt=A?M(Pt,Xt):_;return pt.width=Pt,pt.height=Xt,pt.getContext("2d").drawImage(P,0,0,Pt,Xt),Se("WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+Pt+"x"+Xt+")."),pt}else return"data"in P&&Se("WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),P;return P}function L(P){return P.generateMipmaps}function D(P){r.generateMipmap(P)}function I(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function O(P,A,rt,Rt,Tt,Pt=!1){if(P!==null){if(r[P]!==void 0)return r[P];Se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Xt;Rt&&(Xt=t.get("EXT_texture_norm16"),Xt||Se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=A;if(A===r.RED&&(rt===r.FLOAT&&(pt=r.R32F),rt===r.HALF_FLOAT&&(pt=r.R16F),rt===r.UNSIGNED_BYTE&&(pt=r.R8),rt===r.UNSIGNED_SHORT&&Xt&&(pt=Xt.R16_EXT),rt===r.SHORT&&Xt&&(pt=Xt.R16_SNORM_EXT)),A===r.RED_INTEGER&&(rt===r.UNSIGNED_BYTE&&(pt=r.R8UI),rt===r.UNSIGNED_SHORT&&(pt=r.R16UI),rt===r.UNSIGNED_INT&&(pt=r.R32UI),rt===r.BYTE&&(pt=r.R8I),rt===r.SHORT&&(pt=r.R16I),rt===r.INT&&(pt=r.R32I)),A===r.RG&&(rt===r.FLOAT&&(pt=r.RG32F),rt===r.HALF_FLOAT&&(pt=r.RG16F),rt===r.UNSIGNED_BYTE&&(pt=r.RG8),rt===r.UNSIGNED_SHORT&&Xt&&(pt=Xt.RG16_EXT),rt===r.SHORT&&Xt&&(pt=Xt.RG16_SNORM_EXT)),A===r.RG_INTEGER&&(rt===r.UNSIGNED_BYTE&&(pt=r.RG8UI),rt===r.UNSIGNED_SHORT&&(pt=r.RG16UI),rt===r.UNSIGNED_INT&&(pt=r.RG32UI),rt===r.BYTE&&(pt=r.RG8I),rt===r.SHORT&&(pt=r.RG16I),rt===r.INT&&(pt=r.RG32I)),A===r.RGB_INTEGER&&(rt===r.UNSIGNED_BYTE&&(pt=r.RGB8UI),rt===r.UNSIGNED_SHORT&&(pt=r.RGB16UI),rt===r.UNSIGNED_INT&&(pt=r.RGB32UI),rt===r.BYTE&&(pt=r.RGB8I),rt===r.SHORT&&(pt=r.RGB16I),rt===r.INT&&(pt=r.RGB32I)),A===r.RGBA_INTEGER&&(rt===r.UNSIGNED_BYTE&&(pt=r.RGBA8UI),rt===r.UNSIGNED_SHORT&&(pt=r.RGBA16UI),rt===r.UNSIGNED_INT&&(pt=r.RGBA32UI),rt===r.BYTE&&(pt=r.RGBA8I),rt===r.SHORT&&(pt=r.RGBA16I),rt===r.INT&&(pt=r.RGBA32I)),A===r.RGB&&(rt===r.UNSIGNED_SHORT&&Xt&&(pt=Xt.RGB16_EXT),rt===r.SHORT&&Xt&&(pt=Xt.RGB16_SNORM_EXT),rt===r.UNSIGNED_INT_5_9_9_9_REV&&(pt=r.RGB9_E5),rt===r.UNSIGNED_INT_10F_11F_11F_REV&&(pt=r.R11F_G11F_B10F)),A===r.RGBA){const yt=Pt?Mf:ke.getTransfer(Tt);rt===r.FLOAT&&(pt=r.RGBA32F),rt===r.HALF_FLOAT&&(pt=r.RGBA16F),rt===r.UNSIGNED_BYTE&&(pt=yt===tn?r.SRGB8_ALPHA8:r.RGBA8),rt===r.UNSIGNED_SHORT&&Xt&&(pt=Xt.RGBA16_EXT),rt===r.SHORT&&Xt&&(pt=Xt.RGBA16_SNORM_EXT),rt===r.UNSIGNED_SHORT_4_4_4_4&&(pt=r.RGBA4),rt===r.UNSIGNED_SHORT_5_5_5_1&&(pt=r.RGB5_A1)}return(pt===r.R16F||pt===r.R32F||pt===r.RG16F||pt===r.RG32F||pt===r.RGBA16F||pt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function b(P,A){let rt;return P?A===null||A===Ba||A===Go?rt=r.DEPTH24_STENCIL8:A===za?rt=r.DEPTH32F_STENCIL8:A===tc&&(rt=r.DEPTH24_STENCIL8,Se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ba||A===Go?rt=r.DEPTH_COMPONENT24:A===za?rt=r.DEPTH_COMPONENT32F:A===tc&&(rt=r.DEPTH_COMPONENT16),rt}function U(P,A){return L(P)===!0||P.isFramebufferTexture&&P.minFilter!==ri&&P.minFilter!==Hn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function X(P){const A=new WeakRef(P);s.get(P).__ref=A,E.add(A),T.register(P,A,A)}function B(P){const A=s.get(P).__ref;A!==void 0&&(E.delete(A),T.unregister(A))}function k(P){ct(P.target)}function K(P){F(P.target)}function ct(P){P.removeEventListener("dispose",k),B(P),Z(P),P.isVideoTexture&&v.delete(P),P.isHTMLTexture&&g.delete(P)}function F(P){P.removeEventListener("dispose",K),B(P),at(P)}function st(){for(const P of E){const A=P.deref();A!==void 0&&(A.isRenderTarget===!0?F(A):ct(A))}E.clear(),g.clear()}function Z(P){const A=s.get(P);if(A.__webglInit===void 0)return;const rt=P.source,Rt=x.get(rt);if(Rt){const Tt=Rt[A.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&V(P),Object.keys(Rt).length===0&&x.delete(rt)}s.remove(P)}function V(P){const A=s.get(P);r.deleteTexture(A.__webglTexture);const rt=P.source,Rt=x.get(rt);delete Rt[A.__cacheKey],h.memory.textures--}function at(P){const A=s.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();const rt=P.depthTexture;if(rt&&rt.renderTarget===P&&ct(rt),P.isWebGLCubeRenderTarget)for(let Tt=0;Tt<6;Tt++){if(Array.isArray(A.__webglFramebuffer[Tt]))for(let Pt=0;Pt<A.__webglFramebuffer[Tt].length;Pt++)r.deleteFramebuffer(A.__webglFramebuffer[Tt][Pt]);else r.deleteFramebuffer(A.__webglFramebuffer[Tt]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[Tt])}else{if(Array.isArray(A.__webglFramebuffer))for(let Tt=0;Tt<A.__webglFramebuffer.length;Tt++)r.deleteFramebuffer(A.__webglFramebuffer[Tt]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Tt=0;Tt<A.__webglColorRenderbuffer.length;Tt++)A.__webglColorRenderbuffer[Tt]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[Tt]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Rt=P.textures;for(let Tt=0,Pt=Rt.length;Tt<Pt;Tt++){const Xt=s.get(Rt[Tt]);Xt.__webglTexture&&(r.deleteTexture(Xt.__webglTexture),h.memory.textures--),s.remove(Rt[Tt])}s.remove(P)}let $=0;function et(){$=0}function Mt(){return $}function bt(P){$=P}function Vt(){const P=$;return P>=l.maxTextures&&Se("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+l.maxTextures),$+=1,P}function N(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function j(P,A){const rt=s.get(P);if(P.isVideoTexture&&He(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&rt.__version!==P.version){const Rt=P.image;if(Rt===null)Se("WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)Se("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(rt,P,A);return}}else P.isExternalTexture&&(rt.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(r.TEXTURE_2D,rt.__webglTexture,r.TEXTURE0+A)}function W(P,A){const rt=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&rt.__version!==P.version){ce(rt,P,A);return}else P.isExternalTexture&&(rt.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(r.TEXTURE_2D_ARRAY,rt.__webglTexture,r.TEXTURE0+A)}function _t(P,A){const rt=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&rt.__version!==P.version){ce(rt,P,A);return}i.bindTexture(r.TEXTURE_3D,rt.__webglTexture,r.TEXTURE0+A)}function vt(P,A){const rt=s.get(P);if(P.version>0&&rt.__version!==P.version){Me(rt,P,A);return}i.bindTexture(r.TEXTURE_CUBE_MAP,rt.__webglTexture,r.TEXTURE0+A)}const wt={[Zp]:r.REPEAT,[ss]:r.CLAMP_TO_EDGE,[jp]:r.MIRRORED_REPEAT},jt={[ri]:r.NEAREST,[W1]:r.NEAREST_MIPMAP_NEAREST,[Cu]:r.NEAREST_MIPMAP_LINEAR,[Hn]:r.LINEAR,[dp]:r.LINEAR_MIPMAP_NEAREST,[Ia]:r.LINEAR_MIPMAP_LINEAR},St={[j1]:r.NEVER,[JS]:r.ALWAYS,[K1]:r.LESS,[KS]:r.LEQUAL,[Q1]:r.EQUAL,[QS]:r.GEQUAL,[J1]:r.GREATER,[$1]:r.NOTEQUAL};function Nt(P,A){if(A.type===za&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Hn||A.magFilter===dp||A.magFilter===Cu||A.magFilter===Ia||A.minFilter===Hn||A.minFilter===dp||A.minFilter===Cu||A.minFilter===Ia)&&Se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,wt[A.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,wt[A.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,wt[A.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,jt[A.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,jt[A.minFilter]),A.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,St[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ri||A.minFilter!==Cu&&A.minFilter!==Ia||A.type===za&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const rt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function ie(P,A){let rt=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",k),X(A));const Rt=A.source;let Tt=x.get(Rt);Tt===void 0&&(Tt={},x.set(Rt,Tt));const Pt=N(A);if(Pt!==P.__cacheKey){Tt[Pt]===void 0&&(Tt[Pt]={texture:r.createTexture(),usedTimes:0},h.memory.textures++,rt=!0),Tt[Pt].usedTimes++;const Xt=Tt[P.__cacheKey];Xt!==void 0&&(Tt[P.__cacheKey].usedTimes--,Xt.usedTimes===0&&V(A)),P.__cacheKey=Pt,P.__webglTexture=Tt[Pt].texture}return rt}function Ut(P,A,rt){return Math.floor(Math.floor(P/rt)/A)}function pe(P,A,rt,Rt){const Pt=P.updateRanges;if(Pt.length===0)i.texSubImage2D(r.TEXTURE_2D,0,0,0,A.width,A.height,rt,Rt,A.data);else{Pt.sort((H,mt)=>H.start-mt.start);let Xt=0;for(let H=1;H<Pt.length;H++){const mt=Pt[Xt],xt=Pt[H],It=mt.start+mt.count,Lt=Ut(xt.start,A.width,4),Ft=Ut(mt.start,A.width,4);xt.start<=It+1&&Lt===Ft&&Ut(xt.start+xt.count-1,A.width,4)===Lt?mt.count=Math.max(mt.count,xt.start+xt.count-mt.start):(++Xt,Pt[Xt]=xt)}Pt.length=Xt+1;const pt=i.getParameter(r.UNPACK_ROW_LENGTH),yt=i.getParameter(r.UNPACK_SKIP_PIXELS),zt=i.getParameter(r.UNPACK_SKIP_ROWS);i.pixelStorei(r.UNPACK_ROW_LENGTH,A.width);for(let H=0,mt=Pt.length;H<mt;H++){const xt=Pt[H],It=Math.floor(xt.start/4),Lt=Math.ceil(xt.count/4),Ft=It%A.width,ae=Math.floor(It/A.width),he=Lt,Dt=1;i.pixelStorei(r.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(r.UNPACK_SKIP_ROWS,ae),i.texSubImage2D(r.TEXTURE_2D,0,Ft,ae,he,Dt,rt,Rt,A.data)}P.clearUpdateRanges(),i.pixelStorei(r.UNPACK_ROW_LENGTH,pt),i.pixelStorei(r.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(r.UNPACK_SKIP_ROWS,zt)}}function ce(P,A,rt){let Rt=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Rt=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Rt=r.TEXTURE_3D);const Tt=ie(P,A),Pt=A.source;i.bindTexture(Rt,P.__webglTexture,r.TEXTURE0+rt);const Xt=s.get(Pt);if(Pt.version!==Xt.__version||Tt===!0){if(i.activeTexture(r.TEXTURE0+rt),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Dt=ke.getPrimaries(ke.workingColorSpace),Qt=A.colorSpace===Vs?null:ke.getPrimaries(A.colorSpace),Ee=A.colorSpace===Vs||Dt===Qt?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}i.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment);let yt=w(A.image,!1,l.maxTextureSize);yt=ue(A,yt);const zt=c.convert(A.format,A.colorSpace),H=c.convert(A.type);let mt=O(A.internalFormat,zt,H,A.normalized,A.colorSpace,A.isVideoTexture);Nt(Rt,A);let xt;const It=A.mipmaps,Lt=A.isVideoTexture!==!0,Ft=Xt.__version===void 0||Tt===!0,ae=Pt.dataReady,he=U(A,yt);if(A.isDepthTexture)mt=b(A.format===ks,A.type),Ft&&(Lt?i.texStorage2D(r.TEXTURE_2D,1,mt,yt.width,yt.height):i.texImage2D(r.TEXTURE_2D,0,mt,yt.width,yt.height,0,zt,H,null));else if(A.isDataTexture)if(It.length>0){Lt&&Ft&&i.texStorage2D(r.TEXTURE_2D,he,mt,It[0].width,It[0].height);for(let Dt=0,Qt=It.length;Dt<Qt;Dt++)xt=It[Dt],Lt?ae&&i.texSubImage2D(r.TEXTURE_2D,Dt,0,0,xt.width,xt.height,zt,H,xt.data):i.texImage2D(r.TEXTURE_2D,Dt,mt,xt.width,xt.height,0,zt,H,xt.data);A.generateMipmaps=!1}else Lt?(Ft&&i.texStorage2D(r.TEXTURE_2D,he,mt,yt.width,yt.height),ae&&pe(A,yt,zt,H)):i.texImage2D(r.TEXTURE_2D,0,mt,yt.width,yt.height,0,zt,H,yt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Lt&&Ft&&i.texStorage3D(r.TEXTURE_2D_ARRAY,he,mt,It[0].width,It[0].height,yt.depth);for(let Dt=0,Qt=It.length;Dt<Qt;Dt++)if(xt=It[Dt],A.format!==Fa)if(zt!==null)if(Lt){if(ae)if(A.layerUpdates.size>0){const Ee=eS(xt.width,xt.height,A.format,A.type);for(const Zt of A.layerUpdates){const ee=xt.data.subarray(Zt*Ee/xt.data.BYTES_PER_ELEMENT,(Zt+1)*Ee/xt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Dt,0,0,Zt,xt.width,xt.height,1,zt,ee)}}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Dt,0,0,0,xt.width,xt.height,yt.depth,zt,xt.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Dt,mt,xt.width,xt.height,yt.depth,0,xt.data,0,0);else Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?ae&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,Dt,0,0,0,xt.width,xt.height,yt.depth,zt,H,xt.data):i.texImage3D(r.TEXTURE_2D_ARRAY,Dt,mt,xt.width,xt.height,yt.depth,0,zt,H,xt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Lt&&Ft&&i.texStorage2D(r.TEXTURE_2D,he,mt,It[0].width,It[0].height);for(let Dt=0,Qt=It.length;Dt<Qt;Dt++)xt=It[Dt],A.format!==Fa?zt!==null?Lt?ae&&i.compressedTexSubImage2D(r.TEXTURE_2D,Dt,0,0,xt.width,xt.height,zt,xt.data):i.compressedTexImage2D(r.TEXTURE_2D,Dt,mt,xt.width,xt.height,0,xt.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?ae&&i.texSubImage2D(r.TEXTURE_2D,Dt,0,0,xt.width,xt.height,zt,H,xt.data):i.texImage2D(r.TEXTURE_2D,Dt,mt,xt.width,xt.height,0,zt,H,xt.data)}else if(A.isDataArrayTexture)if(Lt){if(Ft&&i.texStorage3D(r.TEXTURE_2D_ARRAY,he,mt,yt.width,yt.height,yt.depth),ae)if(A.layerUpdates.size>0){const Dt=eS(yt.width,yt.height,A.format,A.type);for(const Qt of A.layerUpdates){const Ee=yt.data.subarray(Qt*Dt/yt.data.BYTES_PER_ELEMENT,(Qt+1)*Dt/yt.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Qt,yt.width,yt.height,1,zt,H,Ee)}A.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,zt,H,yt.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,mt,yt.width,yt.height,yt.depth,0,zt,H,yt.data);else if(A.isData3DTexture)Lt?(Ft&&i.texStorage3D(r.TEXTURE_3D,he,mt,yt.width,yt.height,yt.depth),ae&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,zt,H,yt.data)):i.texImage3D(r.TEXTURE_3D,0,mt,yt.width,yt.height,yt.depth,0,zt,H,yt.data);else if(A.isFramebufferTexture){if(Ft)if(Lt)i.texStorage2D(r.TEXTURE_2D,he,mt,yt.width,yt.height);else{let Dt=yt.width,Qt=yt.height;for(let Ee=0;Ee<he;Ee++)i.texImage2D(r.TEXTURE_2D,Ee,mt,Dt,Qt,0,zt,H,null),Dt>>=1,Qt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in r){const Dt=r.canvas;if(Dt.hasAttribute("layoutsubtree")||Dt.setAttribute("layoutsubtree","true"),yt.parentNode!==Dt){Dt.appendChild(yt),g.add(A),Dt.onpaint=Qt=>{const Ee=Qt.changedElements;for(const Zt of g)Ee.includes(Zt.image)&&(Zt.needsUpdate=!0)},Dt.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,yt);else{const Ee=r.RGBA,Zt=r.RGBA,ee=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Ee,Zt,ee,yt)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(It.length>0){if(Lt&&Ft){const Dt=me(It[0]);i.texStorage2D(r.TEXTURE_2D,he,mt,Dt.width,Dt.height)}for(let Dt=0,Qt=It.length;Dt<Qt;Dt++)xt=It[Dt],Lt?ae&&i.texSubImage2D(r.TEXTURE_2D,Dt,0,0,zt,H,xt):i.texImage2D(r.TEXTURE_2D,Dt,mt,zt,H,xt);A.generateMipmaps=!1}else if(Lt){if(Ft){const Dt=me(yt);i.texStorage2D(r.TEXTURE_2D,he,mt,Dt.width,Dt.height)}ae&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,zt,H,yt)}else i.texImage2D(r.TEXTURE_2D,0,mt,zt,H,yt);L(A)&&A.mipmapsAutoUpdate===!0&&D(Rt),Xt.__version=Pt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Me(P,A,rt){if(A.image.length!==6)return;const Rt=ie(P,A),Tt=A.source;i.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+rt);const Pt=s.get(Tt);if(Tt.version!==Pt.__version||Rt===!0){i.activeTexture(r.TEXTURE0+rt);const Xt=ke.getPrimaries(ke.workingColorSpace),pt=A.colorSpace===Vs?null:ke.getPrimaries(A.colorSpace),yt=A.colorSpace===Vs||Xt===pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const zt=A.isCompressedTexture||A.image[0].isCompressedTexture,H=A.image[0]&&A.image[0].isDataTexture,mt=[];for(let Zt=0;Zt<6;Zt++)!zt&&!H?mt[Zt]=w(A.image[Zt],!0,l.maxCubemapSize):mt[Zt]=H?A.image[Zt].image:A.image[Zt],mt[Zt]=ue(A,mt[Zt]);const xt=mt[0],It=c.convert(A.format,A.colorSpace),Lt=c.convert(A.type);let Ft=O(A.internalFormat,It,Lt,A.normalized,A.colorSpace);const ae=A.isVideoTexture!==!0,he=Pt.__version===void 0||Rt===!0,Dt=Tt.dataReady;let Qt=U(A,xt);Nt(r.TEXTURE_CUBE_MAP,A);let Ee;if(A.isDepthTexture){if(Ft=b(A.format===ks,A.type),he)if(ae)i.texStorage2D(r.TEXTURE_CUBE_MAP,1,Ft,xt.width,xt.height);else for(let Zt=0;Zt<6;Zt++)i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Ft,xt.width,xt.height,0,It,Lt,null)}else if(zt){ae&&he&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Qt,Ft,xt.width,xt.height);for(let Zt=0;Zt<6;Zt++){Ee=mt[Zt].mipmaps;for(let ee=0;ee<Ee.length;ee++){const mn=Ee[ee];A.format!==Fa?It!==null?ae?Dt&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,ee,0,0,mn.width,mn.height,It,mn.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,ee,Ft,mn.width,mn.height,0,mn.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?Dt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,ee,0,0,mn.width,mn.height,It,Lt,mn.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,ee,Ft,mn.width,mn.height,0,It,Lt,mn.data)}}}else{if(Ee=A.mipmaps,ae&&he){Ee.length>0&&Qt++;const Zt=me(mt[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Qt,Ft,Zt.width,Zt.height)}for(let Zt=0;Zt<6;Zt++)if(H){ae?Dt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,mt[Zt].width,mt[Zt].height,It,Lt,mt[Zt].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Ft,mt[Zt].width,mt[Zt].height,0,It,Lt,mt[Zt].data);for(let ee=0;ee<Ee.length;ee++){const mi=Ee[ee].image[Zt].image;ae?Dt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,ee+1,0,0,mi.width,mi.height,It,Lt,mi.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,ee+1,Ft,mi.width,mi.height,0,It,Lt,mi.data)}}else{ae?Dt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,It,Lt,mt[Zt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Ft,It,Lt,mt[Zt]);for(let ee=0;ee<Ee.length;ee++){const mn=Ee[ee];ae?Dt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,ee+1,0,0,It,Lt,mn.image[Zt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,ee+1,Ft,It,Lt,mn.image[Zt])}}}L(A)&&A.mipmapsAutoUpdate===!0&&D(r.TEXTURE_CUBE_MAP),Pt.__version=Tt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function $t(P,A,rt,Rt,Tt,Pt){const Xt=c.convert(rt.format,rt.colorSpace),pt=c.convert(rt.type),yt=O(rt.internalFormat,Xt,pt,rt.normalized,rt.colorSpace),zt=s.get(A),H=s.get(rt);if(H.__renderTarget=A,!zt.__hasExternalTextures){const mt=Math.max(1,A.width>>Pt),xt=Math.max(1,A.height>>Pt);Tt===r.TEXTURE_3D||Tt===r.TEXTURE_2D_ARRAY?i.texImage3D(Tt,Pt,yt,mt,xt,A.depth,0,Xt,pt,null):i.texImage2D(Tt,Pt,yt,mt,xt,0,Xt,pt,null)}i.bindFramebuffer(r.FRAMEBUFFER,P),kt(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Rt,Tt,H.__webglTexture,0,Pe(A)):(Tt===r.TEXTURE_2D||Tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Rt,Tt,H.__webglTexture,Pt),i.bindFramebuffer(r.FRAMEBUFFER,null)}function ge(P,A,rt){if(r.bindRenderbuffer(r.RENDERBUFFER,P),A.depthBuffer){const Rt=A.depthTexture,Tt=Rt&&Rt.isDepthTexture?Rt.type:null,Pt=b(A.stencilBuffer,Tt),Xt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;kt(A)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Pe(A),Pt,A.width,A.height):rt?r.renderbufferStorageMultisample(r.RENDERBUFFER,Pe(A),Pt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Pt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Xt,r.RENDERBUFFER,P)}else{const Rt=A.textures;for(let Tt=0;Tt<Rt.length;Tt++){const Pt=Rt[Tt],Xt=c.convert(Pt.format,Pt.colorSpace),pt=c.convert(Pt.type),yt=O(Pt.internalFormat,Xt,pt,Pt.normalized,Pt.colorSpace);kt(A)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Pe(A),yt,A.width,A.height):rt?r.renderbufferStorageMultisample(r.RENDERBUFFER,Pe(A),yt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,yt,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Be(P,A,rt){const Rt=A.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(r.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Tt=s.get(A.depthTexture);Tt.__renderTarget=A;const Pt=Rt?A.depthTexture.image[0]:A.depthTexture.image;(!Tt.__webglTexture||Pt.width!==A.width||Pt.height!==A.height)&&(Pt.width=A.width,Pt.height=A.height,A.depthTexture.needsUpdate=!0),Rt?vt(A.depthTexture,0):j(A.depthTexture,0);const Xt=Tt.__webglTexture,pt=Pe(A),yt=Rt?r.TEXTURE_CUBE_MAP_POSITIVE_X+rt:r.TEXTURE_2D,zt=A.depthTexture.format===ks?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ws)kt(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,zt,yt,Xt,0,pt):r.framebufferTexture2D(r.FRAMEBUFFER,zt,yt,Xt,0);else if(A.depthTexture.format===ks)kt(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,zt,yt,Xt,0,pt):r.framebufferTexture2D(r.FRAMEBUFFER,zt,yt,Xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(P){const A=s.get(P),rt=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const Rt=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Rt){const Tt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Rt.removeEventListener("dispose",Tt)};Rt.addEventListener("dispose",Tt),A.__depthDisposeCallback=Tt}A.__boundDepthTexture=Rt}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(rt)for(let Rt=0;Rt<6;Rt++)Be(A.__webglFramebuffer[Rt],P,Rt);else P.texture.mipmaps.length>0?Be(A.__webglFramebuffer[0],P,0):Be(A.__webglFramebuffer,P,0);else if(rt){A.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(i.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[Rt]),A.__webglDepthbuffer[Rt]===void 0)A.__webglDepthbuffer[Rt]=r.createRenderbuffer(),ge(A.__webglDepthbuffer[Rt],P,!1);else{const Tt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Pt=A.__webglDepthbuffer[Rt];r.bindRenderbuffer(r.RENDERBUFFER,Pt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Tt,r.RENDERBUFFER,Pt)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[0]):i.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),ge(A.__webglDepthbuffer,P,!1);else{const Tt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Pt=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Pt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Tt,r.RENDERBUFFER,Pt)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function ln(P,A,rt){const Rt=s.get(P);A!==void 0&&$t(Rt.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),rt!==void 0&&qe(P)}function Sn(P){const A=P.texture,rt=s.get(P),Rt=s.get(A);P.addEventListener("dispose",K),X(P);const Tt=P.textures,Pt=P.isWebGLCubeRenderTarget===!0,Xt=Tt.length>1;if(Xt||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=r.createTexture()),Rt.__version=A.version,h.memory.textures++),Pt){rt.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(A.mipmaps.length>0){rt.__webglFramebuffer[pt]=[];for(let yt=0;yt<A.mipmaps.length;yt++)rt.__webglFramebuffer[pt][yt]=r.createFramebuffer()}else rt.__webglFramebuffer[pt]=r.createFramebuffer()}else{if(A.mipmaps.length>0){rt.__webglFramebuffer=[];for(let pt=0;pt<A.mipmaps.length;pt++)rt.__webglFramebuffer[pt]=r.createFramebuffer()}else rt.__webglFramebuffer=r.createFramebuffer();if(Xt)for(let pt=0,yt=Tt.length;pt<yt;pt++){const zt=s.get(Tt[pt]);zt.__webglTexture===void 0&&(zt.__webglTexture=r.createTexture(),h.memory.textures++)}if(P.samples>0&&kt(P)===!1){rt.__webglMultisampledFramebuffer=r.createFramebuffer(),rt.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let pt=0;pt<Tt.length;pt++){const yt=Tt[pt];rt.__webglColorRenderbuffer[pt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,rt.__webglColorRenderbuffer[pt]);const zt=c.convert(yt.format,yt.colorSpace),H=c.convert(yt.type),mt=O(yt.internalFormat,zt,H,yt.normalized,yt.colorSpace,P.isXRRenderTarget===!0),xt=Pe(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,xt,mt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,rt.__webglColorRenderbuffer[pt])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(rt.__webglDepthRenderbuffer=r.createRenderbuffer(),ge(rt.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Pt){i.bindTexture(r.TEXTURE_CUBE_MAP,Rt.__webglTexture),Nt(r.TEXTURE_CUBE_MAP,A);for(let pt=0;pt<6;pt++)if(A.mipmaps.length>0)for(let yt=0;yt<A.mipmaps.length;yt++)$t(rt.__webglFramebuffer[pt][yt],P,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,yt);else $t(rt.__webglFramebuffer[pt],P,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);L(A)?D(r.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}else if(Xt){for(let pt=0,yt=Tt.length;pt<yt;pt++){const zt=Tt[pt],H=s.get(zt);let mt=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(mt,H.__webglTexture),Nt(mt,zt),$t(rt.__webglFramebuffer,P,zt,r.COLOR_ATTACHMENT0+pt,mt,0),L(zt)&&D(mt)}i.unbindTexture()}else{let pt=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(pt,Rt.__webglTexture),Nt(pt,A),A.mipmaps.length>0)for(let yt=0;yt<A.mipmaps.length;yt++)$t(rt.__webglFramebuffer[yt],P,A,r.COLOR_ATTACHMENT0,pt,yt);else $t(rt.__webglFramebuffer,P,A,r.COLOR_ATTACHMENT0,pt,0);L(A)?D(pt):A.mipmaps.length>0&&r.texParameteri(pt,r.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&qe(P)}function G(P){const A=P.textures;for(let rt=0,Rt=A.length;rt<Rt;rt++){const Tt=A[rt];if(L(Tt)&&Tt.mipmapsAutoUpdate===!0){const Pt=I(P),Xt=s.get(Tt).__webglTexture;i.bindTexture(Pt,Xt),D(Pt),i.unbindTexture()}}}const Tn=[];function Ue(P){if(P.samples>0){if(kt(P)===!1){const A=P.textures,rt=P.width,Rt=P.height;let Tt=r.COLOR_BUFFER_BIT;const Pt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Xt=s.get(P),pt=A.length>1;if(pt)for(let zt=0;zt<A.length;zt++)i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let zt=0;zt<A.length;zt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Tt|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Tt|=r.STENCIL_BUFFER_BIT)),pt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Xt.__webglColorRenderbuffer[zt]);const H=s.get(A[zt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,H,0)}r.blitFramebuffer(0,0,rt,Rt,0,0,rt,Rt,Tt,r.NEAREST),p===!0&&(Tn.length=0,Tn.push(r.COLOR_ATTACHMENT0+zt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Tn.push(Pt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Tn))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),pt)for(let zt=0;zt<A.length;zt++){i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.RENDERBUFFER,Xt.__webglColorRenderbuffer[zt]);const H=s.get(A[zt]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.TEXTURE_2D,H,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&p){const A=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function Pe(P){return Math.min(l.maxSamples,P.samples)}function kt(P){const A=s.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function He(P){const A=h.render.frame;v.get(P)!==A&&(v.set(P,A),P.update())}function ue(P,A){const rt=P.colorSpace,Rt=P.format,Tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||rt!==Sf&&rt!==Vs&&(ke.getTransfer(rt)===tn?(Rt!==Fa||Tt!==ra)&&Se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",rt)),A}function me(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(m.width=P.naturalWidth||P.width,m.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(m.width=P.displayWidth,m.height=P.displayHeight):(m.width=P.width,m.height=P.height),m}this.allocateTextureUnit=Vt,this.resetTextureUnits=et,this.getTextureUnits=Mt,this.setTextureUnits=bt,this.setTexture2D=j,this.setTexture2DArray=W,this.setTexture3D=_t,this.setTextureCube=vt,this.rebindTextures=ln,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=$t,this.useMultisampledRTT=kt,this.dispose=st}function wR(r,t){function i(s,l=Vs){let c;const h=ke.getTransfer(l);if(s===ra)return r.UNSIGNED_BYTE;if(s===Gm)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Vm)return r.UNSIGNED_SHORT_5_5_5_1;if(s===WS)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===YS)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===kS)return r.BYTE;if(s===XS)return r.SHORT;if(s===tc)return r.UNSIGNED_SHORT;if(s===Hm)return r.INT;if(s===Ba)return r.UNSIGNED_INT;if(s===za)return r.FLOAT;if(s===Ui)return r.HALF_FLOAT;if(s===qS)return r.ALPHA;if(s===ZS)return r.RGB;if(s===Fa)return r.RGBA;if(s===Ws)return r.DEPTH_COMPONENT;if(s===ks)return r.DEPTH_STENCIL;if(s===jS)return r.RED;if(s===km)return r.RED_INTEGER;if(s===wr)return r.RG;if(s===Xm)return r.RG_INTEGER;if(s===Wm)return r.RGBA_INTEGER;if(s===cf||s===uf||s===ff||s===hf)if(h===tn)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===cf)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===uf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===ff)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===hf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===cf)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===uf)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===ff)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===hf)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Kp||s===Qp||s===Jp||s===$p)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Kp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Qp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Jp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===$p)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===tm||s===em||s===nm||s===im||s===am||s===_f||s===sm)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===tm||s===em)return h===tn?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===nm)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===im)return c.COMPRESSED_R11_EAC;if(s===am)return c.COMPRESSED_SIGNED_R11_EAC;if(s===_f)return c.COMPRESSED_RG11_EAC;if(s===sm)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===rm||s===om||s===lm||s===cm||s===um||s===fm||s===hm||s===dm||s===pm||s===mm||s===gm||s===vm||s===_m||s===xm)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===rm)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===om)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===lm)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===cm)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===um)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===fm)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===hm)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===dm)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===pm)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===mm)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===gm)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===vm)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===_m)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===xm)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Sm||s===Mm||s===ym)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===Sm)return h===tn?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Mm)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===ym)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===bm||s===Em||s===xf||s===Tm)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===bm)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Em)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===xf)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Tm)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Go?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}const RR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CR=`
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

}`;class DR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new fM(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new pn({vertexShader:RR,fragmentShader:CR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new oi(new cs(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class NR extends js{constructor(t,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",p=1,m=null,v=null,g=null,_=null,x=null,E=null;const T=typeof XRWebGLBinding<"u",y=new DR,M={},w=i.getContextAttributes();let L=null,D=null;const I=[],O=[],b=new oe;let U=null,X=null;const B=new _a;B.viewport=new Nn;const k=new _a;k.viewport=new Nn;const K=[B,k],ct=new BE;let F=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let j=I[N];return j===void 0&&(j=new Mp,I[N]=j),j.getTargetRaySpace()},this.getControllerGrip=function(N){let j=I[N];return j===void 0&&(j=new Mp,I[N]=j),j.getGripSpace()},this.getHand=function(N){let j=I[N];return j===void 0&&(j=new Mp,I[N]=j),j.getHandSpace()};function Z(N){const j=O.indexOf(N.inputSource);if(j===-1)return;const W=I[j];W!==void 0&&(W.update(N.inputSource,N.frame,m||h),W.dispatchEvent({type:N.type,data:N.inputSource}))}function V(){l.removeEventListener("select",Z),l.removeEventListener("selectstart",Z),l.removeEventListener("selectend",Z),l.removeEventListener("squeeze",Z),l.removeEventListener("squeezestart",Z),l.removeEventListener("squeezeend",Z),l.removeEventListener("end",V),l.removeEventListener("inputsourceschange",at);for(let N=0;N<I.length;N++){const j=O[N];j!==null&&(O[N]=null,I[N].disconnect(j))}F=null,st=null,y.reset();for(const N in M)delete M[N];if(t.setRenderTarget(L),x=null,_=null,g=null,l=null,D=null,Vt.stop(),s.isPresenting=!1,t.setPixelRatio(U),t.setSize(b.width,b.height,!1),X!==null){const N=X.camera;N.fov=X.fov,N.zoom=X.zoom,N.updateProjectionMatrix(),X=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){c=N,s.isPresenting===!0&&Se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){d=N,s.isPresenting===!0&&Se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(N){m=N},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return g===null&&T&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(N){if(l=N,l!==null){if(L=t.getRenderTarget(),l.addEventListener("select",Z),l.addEventListener("selectstart",Z),l.addEventListener("selectend",Z),l.addEventListener("squeeze",Z),l.addEventListener("squeezestart",Z),l.addEventListener("squeezeend",Z),l.addEventListener("end",V),l.addEventListener("inputsourceschange",at),w.xrCompatible!==!0&&await i.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(b),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,_t=null,vt=null;w.depth&&(vt=w.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,W=w.stencil?ks:Ws,_t=w.stencil?Go:Ba);const wt={colorFormat:i.RGBA8,depthFormat:vt,scaleFactor:c};g=this.getBinding(),_=g.createProjectionLayer(wt),l.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),D=new Li(_.textureWidth,_.textureHeight,{format:Fa,type:ra,depthTexture:new ko(_.textureWidth,_.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const W={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:c};x=new XRWebGLLayer(l,i,W),l.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),D=new Li(x.framebufferWidth,x.framebufferHeight,{format:Fa,type:ra,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),Vt.setContext(l),Vt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function at(N){for(let j=0;j<N.removed.length;j++){const W=N.removed[j],_t=O.indexOf(W);_t>=0&&(O[_t]=null,I[_t].disconnect(W))}for(let j=0;j<N.added.length;j++){const W=N.added[j];let _t=O.indexOf(W);if(_t===-1){for(let wt=0;wt<I.length;wt++)if(wt>=O.length){O.push(W),_t=wt;break}else if(O[wt]===null){O[wt]=W,_t=wt;break}if(_t===-1)break}const vt=I[_t];vt&&vt.connect(W)}}function $(N,j){j===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(j.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(l===null)return;let j=N.near,W=N.far;y.texture!==null&&(y.depthNear>0&&(j=y.depthNear),y.depthFar>0&&(W=y.depthFar)),ct.near=k.near=B.near=j,ct.far=k.far=B.far=W,(F!==ct.near||st!==ct.far)&&(l.updateRenderState({depthNear:ct.near,depthFar:ct.far}),F=ct.near,st=ct.far),ct.layers.mask=N.layers.mask|6,B.layers.mask=ct.layers.mask&-5,k.layers.mask=ct.layers.mask&-3;const _t=N.parent,vt=ct.cameras;$(ct,_t);for(let wt=0;wt<vt.length;wt++)$(vt[wt],_t);ct.projectionMatrix.copy(B.projectionMatrix),ct.projectionMatrixInverse.copy(B.projectionMatrixInverse),X===null&&N.isPerspectiveCamera&&(X={camera:N,fov:N.fov,zoom:N.zoom}),et(N,ct,_t)};function et(N,j,W){W===null?N.matrix.copy(j.matrixWorld):(N.matrix.copy(W.matrixWorld),N.matrix.invert(),N.matrix.multiply(j.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Am*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return ct},this.getFoveation=function(){if(!(_===null&&x===null))return p},this.setFoveation=function(N){p=N,_!==null&&(_.fixedFoveation=N),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=N)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(ct)},this.getCameraTexture=function(N){return M[N]};let Mt=null;function bt(N,j){if(v=j.getViewerPose(m||h),E=j,v!==null){const W=v.views;x!==null&&(t.setRenderTargetFramebuffer(D,x.framebuffer),t.setRenderTarget(D));let _t=!1;W.length!==ct.cameras.length&&(ct.cameras.length=0,_t=!0);for(let St=0;St<W.length;St++){const Nt=W[St];let ie=null;if(x!==null)ie=x.getViewport(Nt);else{const pe=g.getViewSubImage(_,Nt);ie=pe.viewport,St===0&&(t.setRenderTargetTextures(D,pe.colorTexture,pe.depthStencilTexture),t.setRenderTarget(D))}let Ut=K[St];Ut===void 0&&(Ut=new _a,Ut.layers.enable(St),Ut.viewport=new Nn,K[St]=Ut),Ut.matrix.fromArray(Nt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(Nt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(ie.x,ie.y,ie.width,ie.height),St===0&&(ct.matrix.copy(Ut.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale)),_t===!0&&ct.cameras.push(Ut)}const vt=l.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&T){g=s.getBinding();const St=g.getDepthInformation(W[0]);St&&St.isValid&&St.texture&&y.init(St,l.renderState)}if(vt&&vt.includes("camera-access")&&T){t.state.unbindTexture(),g=s.getBinding();for(let St=0;St<W.length;St++){const Nt=W[St].camera;if(Nt){let ie=M[Nt];ie||(ie=new fM,M[Nt]=ie);const Ut=g.getCameraImage(Nt);ie.sourceTexture=Ut}}}}for(let W=0;W<I.length;W++){const _t=O[W],vt=I[W];_t!==null&&vt!==void 0&&vt.update(_t,j,m||h)}Mt&&Mt(N,j),j.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:j}),E=null}const Vt=new gM;Vt.setAnimationLoop(bt),this.setAnimationLoop=function(N){Mt=N},this.dispose=function(){}}}const UR=new xn,AM=new Te;AM.set(-1,0,0,0,1,0,0,0,1);function LR(r,t){function i(y,M){y.matrixAutoUpdate===!0&&y.updateMatrix(),M.value.copy(y.matrix)}function s(y,M){M.color.getRGB(y.fogColor.value,hM(r)),M.isFog?(y.fogNear.value=M.near,y.fogFar.value=M.far):M.isFogExp2&&(y.fogDensity.value=M.density)}function l(y,M,w,L,D){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?c(y,M):M.isMeshLambertMaterial?(c(y,M),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(c(y,M),g(y,M)):M.isMeshPhongMaterial?(c(y,M),v(y,M),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(c(y,M),_(y,M),M.isMeshPhysicalMaterial&&x(y,M,D)):M.isMeshMatcapMaterial?(c(y,M),E(y,M)):M.isMeshDepthMaterial?c(y,M):M.isMeshDistanceMaterial?(c(y,M),T(y,M)):M.isMeshNormalMaterial?c(y,M):M.isLineBasicMaterial?(h(y,M),M.isLineDashedMaterial&&d(y,M)):M.isPointsMaterial?p(y,M,w,L):M.isSpriteMaterial?m(y,M):M.isShadowMaterial?(y.color.value.copy(M.color),y.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function c(y,M){y.opacity.value=M.opacity,M.color&&y.diffuse.value.copy(M.color),M.emissive&&y.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(y.map.value=M.map,i(M.map,y.mapTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,i(M.alphaMap,y.alphaMapTransform)),M.bumpMap&&(y.bumpMap.value=M.bumpMap,i(M.bumpMap,y.bumpMapTransform),y.bumpScale.value=M.bumpScale,M.side===Ni&&(y.bumpScale.value*=-1)),M.normalMap&&(y.normalMap.value=M.normalMap,i(M.normalMap,y.normalMapTransform),y.normalScale.value.copy(M.normalScale),M.side===Ni&&y.normalScale.value.negate()),M.displacementMap&&(y.displacementMap.value=M.displacementMap,i(M.displacementMap,y.displacementMapTransform),y.displacementScale.value=M.displacementScale,y.displacementBias.value=M.displacementBias),M.emissiveMap&&(y.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,y.emissiveMapTransform)),M.specularMap&&(y.specularMap.value=M.specularMap,i(M.specularMap,y.specularMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest);const w=t.get(M),L=w.envMap,D=w.envMapRotation;L&&(y.envMap.value=L,y.envMapRotation.value.setFromMatrix4(UR.makeRotationFromEuler(D)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(AM),y.reflectivity.value=M.reflectivity,y.ior.value=M.ior,y.refractionRatio.value=M.refractionRatio),M.lightMap&&(y.lightMap.value=M.lightMap,y.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,y.lightMapTransform)),M.aoMap&&(y.aoMap.value=M.aoMap,y.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,y.aoMapTransform))}function h(y,M){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,M.map&&(y.map.value=M.map,i(M.map,y.mapTransform))}function d(y,M){y.dashSize.value=M.dashSize,y.totalSize.value=M.dashSize+M.gapSize,y.scale.value=M.scale}function p(y,M,w,L){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,y.size.value=M.size*w,y.scale.value=L*.5,M.map&&(y.map.value=M.map,i(M.map,y.uvTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,i(M.alphaMap,y.alphaMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest)}function m(y,M){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,y.rotation.value=M.rotation,M.map&&(y.map.value=M.map,i(M.map,y.mapTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,i(M.alphaMap,y.alphaMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest)}function v(y,M){y.specular.value.copy(M.specular),y.shininess.value=Math.max(M.shininess,1e-4)}function g(y,M){M.gradientMap&&(y.gradientMap.value=M.gradientMap)}function _(y,M){y.metalness.value=M.metalness,M.metalnessMap&&(y.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,y.metalnessMapTransform)),y.roughness.value=M.roughness,M.roughnessMap&&(y.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,y.roughnessMapTransform)),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)}function x(y,M,w){y.ior.value=M.ior,M.diffuseRoughness>0&&(y.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),M.sheen>0&&(y.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),y.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(y.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,y.sheenColorMapTransform)),M.sheenRoughnessMap&&(y.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,y.sheenRoughnessMapTransform))),M.clearcoat>0&&(y.clearcoat.value=M.clearcoat,y.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(y.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,y.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(y.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===Ni&&y.clearcoatNormalScale.value.negate())),M.dispersion>0&&(y.dispersion.value=M.dispersion),M.retroreflectivity>0&&(y.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(y.iridescence.value=M.iridescence,y.iridescenceIOR.value=M.iridescenceIOR,y.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(y.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,y.iridescenceMapTransform)),M.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),M.transmission>0&&(y.transmission.value=M.transmission,y.transmissionSamplerMap.value=w.texture,y.transmissionSamplerSize.value.set(w.width,w.height),M.transmissionMap&&(y.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,y.transmissionMapTransform)),y.thickness.value=M.thickness,M.thicknessMap&&(y.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=M.attenuationDistance,y.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(y.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(y.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=M.specularIntensity,y.specularColor.value.copy(M.specularColor),M.specularColorMap&&(y.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,y.specularColorMapTransform)),M.specularIntensityMap&&(y.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,M){M.matcap&&(y.matcap.value=M.matcap)}function T(y,M){const w=t.get(M).light;y.referencePosition.value.setFromMatrixPosition(w.matrixWorld),y.nearDistance.value=w.shadow.camera.near,y.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function OR(r,t,i,s){let l={},c={};function h(w,L){const D=L.program;s.uniformBlockBinding(w,D,l[w.id])}function d(w,L){let D=l[w.id];D===void 0&&(E(w),D=p(w),l[w.id]=D,w.addEventListener("dispose",y));const I=L.program;s.updateUBOMapping(w,I);const O=t.render.frame;c[w.id]!==O&&(m(w),c[w.id]=O)}function p(w){const L=r.createBuffer(),D=w.__size,I=w.usage;return r.bindBuffer(r.UNIFORM_BUFFER,L),r.bufferData(r.UNIFORM_BUFFER,D,I),r.bindBuffer(r.UNIFORM_BUFFER,null),L}function m(w){const L=l[w.id],D=w.uniforms,I=w.__cache;r.bindBuffer(r.UNIFORM_BUFFER,L);for(let O=0,b=D.length;O<b;O++){const U=D[O];if(Array.isArray(U))for(let X=0,B=U.length;X<B;X++)v(U[X],O,X,I);else v(U,O,0,I)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function v(w,L,D,I){if(_(w,L,D,I)===!0){const O=w.__offset,b=w.value;if(Array.isArray(b)){let U=0;for(let X=0;X<b.length;X++){const B=b[X],k=T(B,!0);g(B,w.__data,U),U+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else g(b,w.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,O,w.__data)}}function g(w,L,D){typeof w=="number"||typeof w=="boolean"?L[D]=w:w.isMatrix3?(L[D]=w.elements[0],L[D+1]=w.elements[1],L[D+2]=w.elements[2],L[D+3]=0,L[D+4]=w.elements[3],L[D+5]=w.elements[4],L[D+6]=w.elements[5],L[D+7]=0,L[D+8]=w.elements[6],L[D+9]=w.elements[7],L[D+10]=w.elements[8],L[D+11]=0):ArrayBuffer.isView(w)?L.set(w.subarray(0,L.length-D),D):w.toArray(L,D)}function _(w,L,D,I){const O=w.value,b=L+"_"+D;if(Array.isArray(O)){I[b]===void 0&&(I[b]=[]);const U=I[b];let X=!1;for(let B=0;B<O.length;B++)x(O[B],U,B)===!0&&(X=!0);return X}return x(O,I,b)}function x(w,L,D){if(L[D]===void 0)return typeof w=="number"||typeof w=="boolean"?L[D]=w:ArrayBuffer.isView(w)?L[D]=w.slice():L[D]=w.clone(),!0;{const I=L[D];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return L[D]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(I.equals(w)===!1)return I.copy(w),!0}}return!1}function E(w){const L=w.uniforms;let D=0;const I=16;for(let b=0,U=L.length;b<U;b++){const X=Array.isArray(L[b])?L[b]:[L[b]];for(let B=0,k=X.length;B<k;B++){const K=X[B],ct=Array.isArray(K.value)?K.value:[K.value],F=Array.isArray(L[b])||Array.isArray(K.value);let st=D;for(let V=0,at=ct.length;V<at;V++){const $=ct[V],et=T($,F),Mt=D%I,bt=Mt%et.boundary,Vt=Mt+bt;D+=bt,Vt!==0&&I-Vt<et.storage&&(D+=I-Vt),V===0&&(st=D),D+=et.storage}const Z=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new Z((D-st)/Float32Array.BYTES_PER_ELEMENT),K.__offset=st}}const O=D%I;return O>0&&(D+=I-O),w.__size=D,w.__cache={},this}function T(w,L){const D={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(D.boundary=4,D.storage=4):w.isVector2?(D.boundary=8,D.storage=8):w.isVector3||w.isColor?(D.boundary=16,D.storage=12):w.isVector4?(D.boundary=16,D.storage=16):w.isMatrix3?(D.boundary=16,D.storage=48):w.isMatrix4?(D.boundary=16,D.storage=64):w.isTexture?Se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(D.boundary=16,D.storage=w.byteLength):Se("WebGLRenderer: Unsupported uniform value type.",w),L===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function y(w){const L=w.target;L.removeEventListener("dispose",y),r.deleteBuffer(l[L.id]),delete l[L.id],delete c[L.id]}function M(){for(const w in l)r.deleteBuffer(l[w]);l={},c={}}return{bind:h,update:d,dispose:M}}const PR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let La=null;function IR(){return La===null&&(La=new RE(PR,16,16,wr,Ui),La.name="DFG_LUT",La.minFilter=Hn,La.magFilter=Hn,La.wrapS=ss,La.wrapT=ss,La.generateMipmaps=!1,La.needsUpdate=!0),La}class zR{constructor(t={}){const{canvas:i=eE(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:x=ra}=t;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=h;const T=x,y=new Set([Wm,Xm,km]),M=new Set([ra,Ba,tc,Go,Gm,Vm]),w=new Uint32Array(4),L=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]};let I=null,O=null;const b=[],U=[];let X=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let k=!1,K=null,ct=null,F=null,st=null;this._outputColorSpace=Bn;let Z=0,V=0,at=null,$=-1,et=null;const Mt=new Nn,bt=new Nn;let Vt=null;const N=new ye(0);let j=0,W=i.width,_t=i.height,vt=1,wt=null,jt=null;const St=new Nn(0,0,W,_t),Nt=new Nn(0,0,W,_t);let ie=!1;const Ut=new Af,pe=new qm;let ce=!1,Me=!1;const $t=new xn,ge=new J,Be=new Nn,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ln=!1;function Sn(){return at===null?vt:1}let G=s;function Tn(C,Y){return i.getContext(C,Y)}let Ue,Pe,kt,He,ue,me,P,A,rt,Rt,Tt,Pt,Xt,pt,yt,zt,H,mt,xt,It,Lt,Ft,ae;try{const C={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Lm}`),i.addEventListener("webglcontextlost",Qt,!1),i.addEventListener("webglcontextrestored",Ee,!1),i.addEventListener("webglcontextcreationerror",Zt,!1),G===null){const Y="webgl2";if(G=Tn(Y,C),G===null)throw Tn(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(C){throw i.removeEventListener("webglcontextlost",Qt,!1),i.removeEventListener("webglcontextrestored",Ee,!1),i.removeEventListener("webglcontextcreationerror",Zt,!1),Ze("WebGLRenderer: "+C.message),C}function he(){Ue=new H2(G),Ue.init(),Lt=new wR(G,Ue),Pe=new C2(G,Ue,t,Lt),kt=new TR(G,Ue),Pe.reversedDepthBuffer&&_&&kt.buffers.depth.setReversed(!0),ct=G.createFramebuffer(),F=G.createFramebuffer(),st=G.createFramebuffer(),He=new k2(G),ue=new fR,me=new AR(G,Ue,kt,ue,Pe,Lt,He),P=new B2(B),A=new WE(G),Ft=new w2(G,A),rt=new G2(G,A,He,Ft),Rt=new W2(G,rt,A,Ft,He),mt=new X2(G,Pe,me),yt=new D2(ue),Tt=new uR(B,P,Ue,Pe,Ft,yt),Pt=new LR(B,ue),Xt=new dR,pt=new xR(Ue),H=new A2(B,P,kt,Rt,E,p),zt=new ER(B,Rt,Pe),ae=new OR(G,He,Pe,kt),xt=new R2(G,Ue,He),It=new V2(G,Ue,He),He.programs=Tt.programs,B.capabilities=Pe,B.extensions=Ue,B.properties=ue,B.renderLists=Xt,B.shadowMap=zt,B.state=kt,B.info=He}T!==ra&&(X=new q2(T,i.width,i.height,d,l,c));const Dt=new NR(B,G);this.xr=Dt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const C=Ue.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ue.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(C){C!==void 0&&(vt=C,this.setSize(W,_t,!1))},this.getSize=function(C){return C.set(W,_t)},this.setSize=function(C,Y,gt=!0){if(Dt.isPresenting){Se("WebGLRenderer: Can't change size while VR device is presenting.");return}W=C,_t=Y,i.width=Math.floor(C*vt),i.height=Math.floor(Y*vt),gt===!0&&(i.style.width=C+"px",i.style.height=Y+"px"),X!==null&&X.setSize(i.width,i.height),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(W*vt,_t*vt).floor()},this.setDrawingBufferSize=function(C,Y,gt){W=C,_t=Y,vt=gt,i.width=Math.floor(C*gt),i.height=Math.floor(Y*gt),this.setViewport(0,0,C,Y)},this.setEffects=function(C){if(T===ra){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Y=0;Y<C.length;Y++)if(C[Y].isOutputPass===!0){Se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Mt)},this.getViewport=function(C){return C.copy(St)},this.setViewport=function(C,Y,gt,ut){C.isVector4?St.set(C.x,C.y,C.z,C.w):St.set(C,Y,gt,ut),kt.viewport(Mt.copy(St).multiplyScalar(Sn()).round())},this.getScissor=function(C){return C.copy(Nt)},this.setScissor=function(C,Y,gt,ut){C.isVector4?Nt.set(C.x,C.y,C.z,C.w):Nt.set(C,Y,gt,ut),kt.scissor(bt.copy(Nt).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(C){kt.setScissorTest(ie=C)},this.setOpaqueSort=function(C){wt=C},this.setTransparentSort=function(C){jt=C},this.getClearColor=function(C){return C.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,gt=!0){let ut=0;if(C){let ft=!1;if(at!==null){const Ht=at.texture.format;ft=y.has(Ht)}if(ft){const Ht=at.texture.type,Jt=M.has(Ht),Gt=H.getClearColor(),Yt=H.getClearAlpha(),ne=Gt.r,ve=Gt.g,Ae=Gt.b;Jt?(w[0]=ne,w[1]=ve,w[2]=Ae,w[3]=Yt,G.clearBufferuiv(G.COLOR,0,w)):(L[0]=ne,L[1]=ve,L[2]=Ae,L[3]=Yt,G.clearBufferiv(G.COLOR,0,L))}else ut|=G.COLOR_BUFFER_BIT}Y&&(ut|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(ut|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ut!==0&&G.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),K=C},this.dispose=function(){i.removeEventListener("webglcontextlost",Qt,!1),i.removeEventListener("webglcontextrestored",Ee,!1),i.removeEventListener("webglcontextcreationerror",Zt,!1),H.dispose(),Xt.dispose(),pt.dispose(),me.dispose(),ue.dispose(),P.dispose(),Rt.dispose(),rt.dispose(),Ft.dispose(),ae.dispose(),Tt.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",ot),Dt.removeEventListener("sessionend",Bt),Ot.stop()};function Qt(C){C.preventDefault(),Ef("WebGLRenderer: Context Lost."),k=!0}function Ee(){Ef("WebGLRenderer: Context Restored."),k=!1;const C=He.autoReset,Y=zt.enabled,gt=zt.autoUpdate,ut=zt.needsUpdate,ft=zt.type;he(),He.autoReset=C,zt.enabled=Y,zt.autoUpdate=gt,zt.needsUpdate=ut,zt.type=ft}function Zt(C){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ee(C){const Y=C.target;Y.removeEventListener("dispose",ee),mn(Y)}function mn(C){mi(C),ue.remove(C)}function mi(C){const Y=ue.get(C).programs;Y!==void 0&&(Y.forEach(function(gt){Tt.releaseProgram(gt)}),C.isShaderMaterial&&Tt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,gt,ut,ft,Ht){Y===null&&(Y=qe);const Jt=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,Gt=Ks(C,Y,gt,ut,ft);kt.setMaterial(ut,Jt);let Yt=gt.index,ne=1;if(ut.wireframe===!0){if(Yt=rt.getWireframeAttribute(gt),Yt===void 0)return;ne=2}const ve=gt.drawRange,Ae=gt.attributes.position;let Wt=ve.start*ne,Le=(ve.start+ve.count)*ne;Ht!==null&&(Wt=Math.max(Wt,Ht.start*ne),Le=Math.min(Le,(Ht.start+Ht.count)*ne)),Yt!==null?(Wt=Math.max(Wt,0),Le=Math.min(Le,Yt.count)):Ae!=null&&(Wt=Math.max(Wt,0),Le=Math.min(Le,Ae.count));const Mn=Le-Wt;if(Mn<0||Mn===1/0)return;Ft.setup(ft,ut,Gt,gt,Yt);let nn,Xe=xt;if(Yt!==null&&(nn=A.get(Yt),Xe=It,Xe.setIndex(nn)),ft.isMesh)ut.wireframe===!0?(kt.setLineWidth(ut.wireframeLinewidth*Sn()),Xe.setMode(G.LINES)):Xe.setMode(G.TRIANGLES);else if(ft.isLine){let yn=ut.linewidth;yn===void 0&&(yn=1),kt.setLineWidth(yn*Sn()),ft.isLineSegments?Xe.setMode(G.LINES):ft.isLineLoop?Xe.setMode(G.LINE_LOOP):Xe.setMode(G.LINE_STRIP)}else ft.isPoints?Xe.setMode(G.POINTS):ft.isSprite&&Xe.setMode(G.TRIANGLES);if(ft.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))Xe.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{const yn=ft._multiDrawStarts,se=ft._multiDrawCounts,Yn=ft._multiDrawCount,We=Yt?A.get(Yt).bytesPerElement:1,Ha=ue.get(ut).currentProgram.getUniforms();for(let xe=0;xe<Yn;xe++)Ha.setValue(G,"_gl_DrawID",xe),Xe.render(yn[xe]/We,se[xe])}else if(ft.isInstancedMesh)Xe.renderInstances(Wt,Mn,ft.count);else if(gt.isInstancedBufferGeometry){const yn=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,se=Math.min(gt.instanceCount,yn);Xe.renderInstances(Wt,Mn,se)}else Xe.render(Wt,Mn)};function Oi(C,Y,gt,ut){K!==null&&C.isNodeMaterial&&K.setObject(ut,C),ce===!0&&yt.setState(C,gt,!1),C.transparent===!0&&C.side===di&&C.forceSinglePass===!1?(C.side=Ni,C.needsUpdate=!0,Je(C,Y,ut),C.side=Ar,C.needsUpdate=!0,Je(C,Y,ut),C.side=di):Je(C,Y,ut)}this.compile=function(C,Y,gt=null){gt===null&&(gt=C),K!==null&&K.renderStart(C,Y,gt),O=pt.get(gt),O.init(Y),U.push(O),gt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(Y.layers)&&(O.pushLight(ft),ft.castShadow&&O.pushShadow(ft))}),C!==gt&&C.traverseVisible(function(ft){ft.isLight&&ft.layers.test(Y.layers)&&(O.pushLight(ft),ft.castShadow&&O.pushShadow(ft))}),O.setupLights(),K!==null&&K.updateLights(O.state.lightsArray),Me=this.localClippingEnabled,ce=yt.init(this.clippingPlanes,Me),ce===!0&&yt.setGlobalState(this.clippingPlanes,Y),K!==null&&zt.render(O.state.shadowsArray,gt,Y);const ut=new Set;return C.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;const Ht=ft.material;if(Ht)if(Array.isArray(Ht))for(let Jt=0;Jt<Ht.length;Jt++){const Gt=Ht[Jt];Oi(Gt,gt,Y,ft),ut.add(Gt)}else Oi(Ht,gt,Y,ft),ut.add(Ht)}),O=U.pop(),K!==null&&K.renderEnd(),ut},this.compileAsync=function(C,Y,gt=null){const ut=this.compile(C,Y,gt);return new Promise(ft=>{function Ht(){if(ut.forEach(function(Jt){const Yt=ue.get(Jt).currentProgram;(Yt===void 0||Yt.isReady())&&ut.delete(Jt)}),ut.size===0){ft(C);return}setTimeout(Ht,10)}Ue.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let li=null;function Pi(C){li&&li(C)}function ot(){Ot.stop()}function Bt(){Ot.start()}const Ot=new gM;Ot.setAnimationLoop(Pi),typeof self<"u"&&Ot.setContext(self),this.setAnimationLoop=function(C){li=C,Dt.setAnimationLoop(C),C===null?Ot.stop():Ot.start()},Dt.addEventListener("sessionstart",ot),Dt.addEventListener("sessionend",Bt),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;K!==null&&K.renderStart(C,Y);const gt=Dt.enabled===!0&&Dt.isPresenting===!0,ut=X!==null&&(at===null||gt)&&X.begin(B,at);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(Y),Y=Dt.getCamera()),C.isScene===!0&&C.onBeforeRender(B,C,Y,at),O=pt.get(C,U.length),O.init(Y),O.state.textureUnits=me.getTextureUnits(),U.push(O),$t.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?pe.setFromArrayCamera(Y):Ut.setFromProjectionMatrix($t,xa,Y.reversedDepth),Me=this.localClippingEnabled,ce=yt.init(this.clippingPlanes,Me),I=Xt.get(C,b.length),I.init(),b.push(I),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){const Jt=B.xr.getDepthSensingMesh();Jt!==null&&le(Jt,Y,-1/0,B.sortObjects)}le(C,Y,0,B.sortObjects),I.finish(),K!==null&&K.updateLights(O.state.lightsArray),B.sortObjects===!0&&I.sort(wt,jt),ln=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,ln&&H.addToRenderList(I,C),this.info.autoReset===!0&&this.info.reset(),ce===!0&&yt.beginShadows();const ft=O.state.shadowsArray;if(zt.render(ft,C,Y),ce===!0&&yt.endShadows(),(ut&&X.hasRenderPass())===!1){const Jt=I.opaque,Gt=I.transmissive;if(O.setupLights(),Y.isArrayCamera){const Yt=Y.cameras;if(Gt.length>0)for(let ne=0,ve=Yt.length;ne<ve;ne++){const Ae=Yt[ne];cn(Jt,Gt,C,Ae)}ln&&H.render(C);for(let ne=0,ve=Yt.length;ne<ve;ne++){const Ae=Yt[ne];de(I,C,Ae,Ae.viewport)}}else Gt.length>0&&cn(Jt,Gt,C,Y),ln&&H.render(C),de(I,C,Y)}at!==null&&V===0&&(me.updateMultisampleRenderTarget(at),me.updateRenderTargetMipmap(at)),ut&&X.end(B),C.isScene===!0&&C.onAfterRender(B,C,Y),Ft.resetDefaultState(),$=-1,et=null,U.pop(),U.length>0?(O=U[U.length-1],me.setTextureUnits(O.state.textureUnits),ce===!0&&yt.setGlobalState(B.clippingPlanes,O.state.camera)):O=null,b.pop(),b.length>0?I=b[b.length-1]:I=null,K!==null&&K.renderEnd()};function le(C,Y,gt,ut){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)gt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)O.pushLight(C),C.castShadow&&O.pushShadow(C);else if(C.isSprite){const Jt=Y.isArrayCamera?pe:Ut;if(!C.frustumCulled||C.intersectsFrustum(Jt)){ut&&Be.setFromMatrixPosition(C.matrixWorld).applyMatrix4($t);const Gt=Rt.update(C),Yt=C.material;Yt.visible&&I.push(C,Gt,Yt,gt,Be.z,null,Y)}}else if(C.isMesh||C.isLine||C.isPoints){const Jt=Y.isArrayCamera?pe:Ut;if(!C.frustumCulled||C.intersectsFrustum(Jt)){const Gt=Rt.update(C),Yt=C.material;if(ut&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Be.copy(C.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),Be.copy(Gt.boundingSphere.center)),Be.applyMatrix4(C.matrixWorld).applyMatrix4($t)),Array.isArray(Yt)){const ne=Gt.groups;for(let ve=0,Ae=ne.length;ve<Ae;ve++){const Wt=ne[ve],Le=Yt[Wt.materialIndex];Le&&Le.visible&&I.push(C,Gt,Le,gt,Be.z,Wt,Y)}}else Yt.visible&&I.push(C,Gt,Yt,gt,Be.z,null,Y)}}}const Ht=C.children;for(let Jt=0,Gt=Ht.length;Jt<Gt;Jt++)le(Ht[Jt],Y,gt,ut)}function de(C,Y,gt,ut){const{opaque:ft,transmissive:Ht,transparent:Jt}=C;O.setupLightsView(gt),ce===!0&&yt.setGlobalState(B.clippingPlanes,gt),ut&&kt.viewport(Mt.copy(ut)),ft.length>0&&An(ft,Y,gt),Ht.length>0&&An(Ht,Y,gt),Jt.length>0&&An(Jt,Y,gt),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function cn(C,Y,gt,ut){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[ut.id]===void 0){const Wt=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[ut.id]=new Li(1,1,{generateMipmaps:!0,type:Wt?Ui:ra,minFilter:Ia,samples:Math.max(4,Pe.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ke.workingColorSpace})}const Ht=O.state.transmissionRenderTarget[ut.id],Jt=ut.viewport||Mt;Ht.setSize(Jt.z*B.transmissionResolutionScale,Jt.w*B.transmissionResolutionScale);const Gt=B.getRenderTarget(),Yt=B.getActiveCubeFace(),ne=B.getActiveMipmapLevel();B.setRenderTarget(Ht),B.getClearColor(N),j=B.getClearAlpha(),j<1&&B.setClearColor(16777215,.5),B.clear(),ln&&H.render(gt);const ve=B.toneMapping;B.toneMapping=os;const Ae=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),O.setupLightsView(ut),ce===!0&&yt.setGlobalState(B.clippingPlanes,ut),An(C,gt,ut),me.updateMultisampleRenderTarget(Ht),me.updateRenderTargetMipmap(Ht),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Le=0,Mn=Y.length;Le<Mn;Le++){const nn=Y[Le],{object:Xe,geometry:yn,material:se,group:Yn}=nn;if(se.side===di&&Xe.layers.test(ut.layers)){const We=se.side;se.side=Ni,se.needsUpdate=!0,en(Xe,gt,ut,yn,se,Yn),se.side=We,se.needsUpdate=!0,Wt=!0}}Wt===!0&&(me.updateMultisampleRenderTarget(Ht),me.updateRenderTargetMipmap(Ht))}B.setRenderTarget(Gt,Yt,ne),B.setClearColor(N,j),Ae!==void 0&&(ut.viewport=Ae),B.toneMapping=ve}function An(C,Y,gt){const ut=Y.isScene===!0?Y.overrideMaterial:null;for(let ft=0,Ht=C.length;ft<Ht;ft++){const Jt=C[ft],{object:Gt,geometry:Yt,group:ne}=Jt;let ve=Jt.material;ve.allowOverride===!0&&ut!==null&&(ve=ut),Gt.layers.test(gt.layers)&&en(Gt,Y,gt,Yt,ve,ne)}}function en(C,Y,gt,ut,ft,Ht){K!==null&&ft.isNodeMaterial&&K.setObject(C,ft),C.onBeforeRender(B,Y,gt,ut,ft,Ht),C.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ft.onBeforeRender(B,Y,gt,ut,C,Ht),ft.transparent===!0&&ft.side===di&&ft.forceSinglePass===!1?(ft.side=Ni,ft.needsUpdate=!0,B.renderBufferDirect(gt,Y,ut,ft,C,Ht),ft.side=Ar,ft.needsUpdate=!0,B.renderBufferDirect(gt,Y,ut,ft,C,Ht),ft.side=di):B.renderBufferDirect(gt,Y,ut,ft,C,Ht),C.onAfterRender(B,Y,gt,ut,ft,Ht)}function Ln(C){let Y=0;for(const gt of C)gt.texture!==null&&Y++;return Y}function Je(C,Y,gt){Y.isScene!==!0&&(Y=qe);const ut=ue.get(C),ft=O.state.lights,Ht=O.state.shadowsArray,Jt=ft.state.version,Gt=Tt.getParameters(C,ft.state,Ht,Y,gt,O.state.lightProbeGridArray),Yt=Tt.getProgramCacheKey(Gt);let ne=ut.programs;ut.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Y.environment:null,ut.fog=Y.fog;const ve=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ut.envMap=P.get(C.envMap||ut.environment,ve),ut.envMapRotation=ut.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,ne===void 0&&(C.addEventListener("dispose",ee),ne=new Map,ut.programs=ne,ut.programVariants=new Map);let Ae=ne.get(Yt);if(Ae!==void 0){if(ut.currentProgram===Ae&&ut.lightsStateVersion===Jt)return la(C,Gt),Ae}else Gt.uniforms=Tt.getUniforms(C),K!==null&&C.isNodeMaterial&&K.build(C,gt,Gt),C.onBeforeCompile(Gt,B),Ae=Tt.acquireProgram(Gt,Yt),ne.set(Yt,Ae),ut.uniforms=Gt.uniforms;const Wt=ut.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Wt.clippingPlanes=yt.uniform),la(C,Gt),ut.needsLights=wn(C),ut.lightsStateVersion=Jt,ut.needsLights&&(Wt.ambientLightColor.value=ft.state.ambient,Wt.lightProbe.value=ft.state.probe,Wt.sunLights.value=ft.state.sun,Wt.sunLightShadows.value=ft.state.sunShadow,Wt.directionalLights.value=ft.state.directional,Wt.directionalLightShadows.value=ft.state.directionalShadow,Wt.spotLights.value=ft.state.spot,Wt.spotLightShadows.value=ft.state.spotShadow,Wt.rectAreaLights.value=ft.state.rectArea,Wt.ltc_1.value=ft.state.rectAreaLTC1,Wt.ltc_2.value=ft.state.rectAreaLTC2,Wt.pointLights.value=ft.state.point,Wt.pointLightShadows.value=ft.state.pointShadow,Wt.hemisphereLights.value=ft.state.hemi,Wt.sunShadowMatrix.value=ft.state.sunShadowMatrix,Wt.sunShadowCascade.value=ft.state.sunShadowCascade,Wt.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,Wt.spotLightMatrix.value=ft.state.spotLightMatrix,Wt.spotLightMap.value=ft.state.spotLightMap,Wt.pointShadowMatrix.value=ft.state.pointShadowMatrix),ut.numLightProbeGrids=Ln(O.state.lightProbeGridArray),ut.currentProgram=Ae,ut.uniformsList=null,Ae}function gn(C,Y,gt,ut,ft){const Ht=ue.get(C),Jt=Ht.currentProgram.id+","+ut+","+ft;let Gt=Ht.programVariants.get(Jt);return Gt===void 0?(Gt=Je(C,Y,gt),Ht.programVariants.set(Jt,Gt)):(Ht.currentProgram=Gt,Ht.uniformsList=null,Ht.outputColorSpace=ut,Ht.toneMapping=ft),Gt}function yi(C){if(C.uniformsList===null){const Y=C.currentProgram.getUniforms();C.uniformsList=mf.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function la(C,Y){const gt=ue.get(C);gt.outputColorSpace=Y.outputColorSpace,gt.batching=Y.batching,gt.batchingColor=Y.batchingColor,gt.instancing=Y.instancing,gt.instancingColor=Y.instancingColor,gt.instancingMorph=Y.instancingMorph,gt.skinning=Y.skinning,gt.morphTargets=Y.morphTargets,gt.morphNormals=Y.morphNormals,gt.morphColors=Y.morphColors,gt.morphTargetsCount=Y.morphTargetsCount,gt.numClippingPlanes=Y.numClippingPlanes,gt.numIntersection=Y.numClipIntersection,gt.vertexAlphas=Y.vertexAlphas,gt.vertexTangents=Y.vertexTangents,gt.toneMapping=Y.toneMapping}function Ks(C,Y,gt,ut,ft){Y.isScene!==!0&&(Y=qe),me.resetTextureUnits();const Ht=Y.fog,Jt=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial?Y.environment:null,Gt=at===null?B.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ke.workingColorSpace,Yt=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial&&!ut.envMap||ut.isMeshPhongMaterial&&!ut.envMap,ne=P.get(ut.envMap||Jt,Yt),ve=ut.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,Ae=!!gt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Wt=!!gt.morphAttributes.position,Le=!!gt.morphAttributes.normal,Mn=!!gt.morphAttributes.color;let nn=os;ut.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(nn=B.toneMapping);const Xe=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,yn=Xe!==void 0?Xe.length:0,se=ue.get(ut),Yn=O.state.lights;if(ce===!0&&(Me===!0||C!==et)){const vn=C===et&&ut.id===$;yt.setState(ut,C,vn)}let We=!1,Ha=!1;ut.version===se.__version?se.needsLights&&se.lightsStateVersion!==Yn.state.version||ft.isBatchedMesh&&se.batching===!1||!ft.isBatchedMesh&&se.batching===!0||ft.isBatchedMesh&&se.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&se.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&se.instancing===!1||!ft.isInstancedMesh&&se.instancing===!0||ft.isSkinnedMesh&&se.skinning===!1||!ft.isSkinnedMesh&&se.skinning===!0||ft.isInstancedMesh&&se.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&se.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&se.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&se.instancingMorph===!1&&ft.morphTexture!==null||se.envMap!==ne||ut.fog===!0&&se.fog!==Ht||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==yt.numPlanes||se.numIntersection!==yt.numIntersection)||se.vertexAlphas!==ve||se.vertexTangents!==Ae||se.morphTargets!==Wt||se.morphNormals!==Le||se.morphColors!==Mn||se.morphTargetsCount!==yn||se.numLightProbeGrids!==Ln(O.state.lightProbeGridArray)?We=!0:(se.outputColorSpace!==Gt||se.toneMapping!==nn)&&(Ha=!0):(We=!0,se.__version=ut.version);let xe=se.currentProgram;(We===!0||Ha===!0)&&(xe=Ha===!0?gn(ut,Y,ft,Gt,nn):Je(ut,Y,ft),K&&ut.isNodeMaterial&&K.onUpdateProgram(ut,xe,se));let Qs=!1,Ii=!1,Zi=!1;const we=xe.getUniforms(),je=se.uniforms;if(kt.useProgram(xe.program)&&(Qs=!0,Ii=!0,Zi=!0),ut.id!==$&&($=ut.id,Ii=!0),Qs||et!==C){kt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),we.setValue(G,"projectionMatrix",C.projectionMatrix),we.setValue(G,"viewMatrix",C.matrixWorldInverse);const Rn=we.map.cameraPosition;Rn!==void 0&&Rn.setValue(G,ge.setFromMatrixPosition(C.matrixWorld)),Pe.logarithmicDepthBuffer&&we.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&we.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),et!==C&&(et=C,Ii=!0,Zi=!0)}if(se.needsLights&&(Yn.state.sunShadowMap.length>0&&we.setValue(G,"sunShadowMap",Yn.state.sunShadowMap,me),Yn.state.directionalShadowMap.length>0&&we.setValue(G,"directionalShadowMap",Yn.state.directionalShadowMap,me),Yn.state.spotShadowMap.length>0&&we.setValue(G,"spotShadowMap",Yn.state.spotShadowMap,me),Yn.state.pointShadowMap.length>0&&we.setValue(G,"pointShadowMap",Yn.state.pointShadowMap,me)),ft.isSkinnedMesh){we.setOptional(G,ft,"bindMatrix"),we.setOptional(G,ft,"bindMatrixInverse");const vn=ft.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),we.setValue(G,"boneTexture",vn.boneTexture,me))}ft.isBatchedMesh&&(we.setOptional(G,ft,"batchingTexture"),we.setValue(G,"batchingTexture",ft._matricesTexture,me),we.setOptional(G,ft,"batchingIdTexture"),we.setValue(G,"batchingIdTexture",ft._indirectTexture,me),we.setOptional(G,ft,"batchingColorTexture"),ft._colorsTexture!==null&&we.setValue(G,"batchingColorTexture",ft._colorsTexture,me));const Ei=gt.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&mt.update(ft,gt,xe),(Ii||se.receiveShadow!==ft.receiveShadow)&&(se.receiveShadow=ft.receiveShadow,we.setValue(G,"receiveShadow",ft.receiveShadow)),(ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial)&&ut.envMap===null&&Y.environment!==null&&(je.envMapIntensity.value=Y.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=IR()),Ii){if(we.setValue(G,"toneMappingExposure",B.toneMappingExposure),se.needsLights&&bi(je,Zi),Ht&&ut.fog===!0&&Pt.refreshFogUniforms(je,Ht),Pt.refreshMaterialUniforms(je,ut,vt,_t,O.state.transmissionRenderTarget[C.id]),se.needsLights&&se.numLightProbeGrids>0){const vn=D;let Rn=0;for(const ji of O.state.lightProbeGridArray)ji.texture!==null&&(vn.textures[Rn]=ji.texture,vn.min[Rn]=ji.boundingBox.min,vn.max[Rn]=ji.boundingBox.max,vn.resolution[Rn]=ji.resolution,Rn++);for(const ji in vn)vn[ji].length=Rn;je.probesSH.value=vn.textures,je.probesMin.value=vn.min,je.probesMax.value=vn.max,je.probesResolution.value=vn.resolution}mf.upload(G,yi(se),je,me)}if(ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(mf.upload(G,yi(se),je,me),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&we.setValue(G,"center",ft.center),we.setValue(G,"modelViewMatrix",ft.modelViewMatrix),we.setValue(G,"normalMatrix",ft.normalMatrix),we.setValue(G,"modelMatrix",ft.matrixWorld),ut.uniformsGroups!==void 0){const vn=ut.uniformsGroups;for(let Rn=0,ji=vn.length;Rn<ji;Rn++){const uc=vn[Rn];ae.update(uc,xe),ae.bind(uc,xe)}}return xe}function bi(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.sunLights.needsUpdate=Y,C.sunLightShadows.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function wn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(C,Y,gt){const ut=ue.get(C);ut.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),ue.get(C.texture).__webglTexture=Y,ue.get(C.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:gt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){const gt=ue.get(C);gt.__webglFramebuffer=Y,gt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,gt=0){at=C,Z=Y,V=gt;let ut=null,ft=!1,Ht=!1;if(C){const Gt=ue.get(C);if(Gt.__useDefaultFramebuffer!==void 0){kt.bindFramebuffer(G.FRAMEBUFFER,Gt.__webglFramebuffer),Mt.copy(C.viewport),bt.copy(C.scissor),Vt=C.scissorTest,kt.viewport(Mt),kt.scissor(bt),kt.setScissorTest(Vt),$=-1;return}else if(Gt.__webglFramebuffer===void 0)me.setupRenderTarget(C);else if(Gt.__hasExternalTextures)me.rebindTextures(C,ue.get(C.texture).__webglTexture,ue.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ve=C.depthTexture;if(Gt.__boundDepthTexture!==ve){if(ve!==null&&ue.has(ve)&&(C.width!==ve.image.width||C.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(C)}}const Yt=C.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Ht=!0);const ne=ue.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ne[Y])?ut=ne[Y][gt]:ut=ne[Y],ft=!0):C.samples>0&&me.useMultisampledRTT(C)===!1?ut=ue.get(C).__webglMultisampledFramebuffer:Array.isArray(ne)?ut=ne[gt]:ut=ne,Mt.copy(C.viewport),bt.copy(C.scissor),Vt=C.scissorTest}else Mt.copy(St).multiplyScalar(vt).floor(),bt.copy(Nt).multiplyScalar(vt).floor(),Vt=ie;if(gt!==0&&(ut=ct),kt.bindFramebuffer(G.FRAMEBUFFER,ut)&&kt.drawBuffers(C,ut),kt.viewport(Mt),kt.scissor(bt),kt.setScissorTest(Vt),ft){const Gt=ue.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Gt.__webglTexture,gt)}else if(Ht){const Gt=Y;for(let Yt=0;Yt<C.textures.length;Yt++){const ne=ue.get(C.textures[Yt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Yt,ne.__webglTexture,gt,Gt)}}else if(C!==null&&gt!==0){const Gt=ue.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Gt.__webglTexture,gt)}$=-1};function $n(C){const Y=ue.get(C);return(Y.__readFormat!==C.format||Y.__readType!==C.type)&&(Y.__readFormat=C.format,Y.__readType=C.type,Y.__formatReadable=Pe.textureFormatReadable(C.format),Y.__typeReadable=Pe.textureTypeReadable(C.type)),Y}this.readRenderTargetPixels=function(C,Y,gt,ut,ft,Ht,Jt,Gt=0){if(!(C&&C.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Jt!==void 0&&(Yt=Yt[Jt],Array.isArray(Yt)&&(Yt=Yt[0])),Yt){kt.bindFramebuffer(G.FRAMEBUFFER,Yt);try{const ne=C.textures[Gt],ve=ne.format,Ae=ne.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Gt);const Wt=$n(ne);if(Wt.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-ut&&gt>=0&&gt<=C.height-ft&&G.readPixels(Y,gt,ut,ft,Lt.convert(ve),Lt.convert(Ae),Ht)}finally{const ne=at!==null?ue.get(at).__webglFramebuffer:null;kt.bindFramebuffer(G.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(C,Y,gt,ut,ft,Ht,Jt,Gt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Jt!==void 0&&(Yt=Yt[Jt],Array.isArray(Yt)&&(Yt=Yt[0])),Yt)if(Y>=0&&Y<=C.width-ut&&gt>=0&&gt<=C.height-ft){kt.bindFramebuffer(G.FRAMEBUFFER,Yt);const ne=C.textures[Gt],ve=ne.format,Ae=ne.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Gt);const Wt=$n(ne);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Le=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Le),G.bufferData(G.PIXEL_PACK_BUFFER,Ht.byteLength,G.STREAM_READ),G.readPixels(Y,gt,ut,ft,Lt.convert(ve),Lt.convert(Ae),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const Mn=at!==null?ue.get(at).__webglFramebuffer:null;kt.bindFramebuffer(G.FRAMEBUFFER,Mn);const nn=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await nE(G,nn,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Le),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ht),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Le),G.deleteSync(nn),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,gt=0){const ut=Math.pow(2,-gt),ft=Math.floor(C.image.width*ut),Ht=Math.floor(C.image.height*ut),Jt=Y!==null?Y.x:0,Gt=Y!==null?Y.y:0;me.setTexture2D(C,0),G.copyTexSubImage2D(G.TEXTURE_2D,gt,0,0,Jt,Gt,ft,Ht),kt.unbindTexture()},this.copyTextureToTexture=function(C,Y,gt=null,ut=null,ft=0,Ht=0){let Jt,Gt,Yt,ne,ve,Ae,Wt,Le,Mn;const nn=C.isCompressedTexture?C.mipmaps[Ht]:C.image;if(gt!==null)Jt=gt.max.x-gt.min.x,Gt=gt.max.y-gt.min.y,Yt=gt.isBox3?gt.max.z-gt.min.z:1,ne=gt.min.x,ve=gt.min.y,Ae=gt.isBox3?gt.min.z:0;else{const we=Math.pow(2,-ft);Jt=Math.floor(nn.width*we),Gt=Math.floor(nn.height*we),C.isDataArrayTexture?Yt=nn.depth:C.isData3DTexture?Yt=Math.floor(nn.depth*we):Yt=1,ne=0,ve=0,Ae=0}ut!==null?(Wt=ut.x,Le=ut.y,Mn=ut.z):(Wt=0,Le=0,Mn=0);const Xe=Lt.convert(Y.format),yn=Lt.convert(Y.type);let se;Y.isData3DTexture?(me.setTexture3D(Y,0),se=G.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(me.setTexture2DArray(Y,0),se=G.TEXTURE_2D_ARRAY):(me.setTexture2D(Y,0),se=G.TEXTURE_2D),kt.activeTexture(G.TEXTURE0),kt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Y.flipY),kt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),kt.pixelStorei(G.UNPACK_ALIGNMENT,Y.unpackAlignment);const Yn=kt.getParameter(G.UNPACK_ROW_LENGTH),We=kt.getParameter(G.UNPACK_IMAGE_HEIGHT),Ha=kt.getParameter(G.UNPACK_SKIP_PIXELS),xe=kt.getParameter(G.UNPACK_SKIP_ROWS),Qs=kt.getParameter(G.UNPACK_SKIP_IMAGES);kt.pixelStorei(G.UNPACK_ROW_LENGTH,nn.width),kt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,nn.height),kt.pixelStorei(G.UNPACK_SKIP_PIXELS,ne),kt.pixelStorei(G.UNPACK_SKIP_ROWS,ve),kt.pixelStorei(G.UNPACK_SKIP_IMAGES,Ae);const Ii=C.isDataArrayTexture||C.isData3DTexture,Zi=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){const we=ue.get(C),je=ue.get(Y),Ei=ue.get(we.__renderTarget),vn=ue.get(je.__renderTarget);kt.bindFramebuffer(G.READ_FRAMEBUFFER,Ei.__webglFramebuffer),kt.bindFramebuffer(G.DRAW_FRAMEBUFFER,vn.__webglFramebuffer);for(let Rn=0;Rn<Yt;Rn++)Ii&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ue.get(C).__webglTexture,ft,Ae+Rn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ue.get(Y).__webglTexture,Ht,Mn+Rn)),G.blitFramebuffer(ne,ve,ne+Jt,ve+Gt,Wt,Le,Wt+Jt,Le+Gt,G.DEPTH_BUFFER_BIT,G.NEAREST);kt.bindFramebuffer(G.READ_FRAMEBUFFER,null),kt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ft!==0||C.isRenderTargetTexture||ue.has(C)){const we=ue.get(C),je=ue.get(Y);kt.bindFramebuffer(G.READ_FRAMEBUFFER,F),kt.bindFramebuffer(G.DRAW_FRAMEBUFFER,st);for(let Ei=0;Ei<Yt;Ei++)Ii?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,we.__webglTexture,ft,Ae+Ei):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,we.__webglTexture,ft),Zi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,je.__webglTexture,Ht,Mn+Ei):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,je.__webglTexture,Ht),ft!==0?G.blitFramebuffer(ne,ve,ne+Jt,ve+Gt,Wt,Le,Wt+Jt,Le+Gt,G.COLOR_BUFFER_BIT,G.NEAREST):Zi?G.copyTexSubImage3D(se,Ht,Wt,Le,Mn+Ei,ne,ve,Jt,Gt):G.copyTexSubImage2D(se,Ht,Wt,Le,ne,ve,Jt,Gt);kt.bindFramebuffer(G.READ_FRAMEBUFFER,null),kt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Zi?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(se,Ht,Wt,Le,Mn,Jt,Gt,Yt,Xe,yn,nn.data):Y.isCompressedArrayTexture?G.compressedTexSubImage3D(se,Ht,Wt,Le,Mn,Jt,Gt,Yt,Xe,nn.data):G.texSubImage3D(se,Ht,Wt,Le,Mn,Jt,Gt,Yt,Xe,yn,nn):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ht,Wt,Le,Jt,Gt,Xe,yn,nn.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ht,Wt,Le,nn.width,nn.height,Xe,nn.data):G.texSubImage2D(G.TEXTURE_2D,Ht,Wt,Le,Jt,Gt,Xe,yn,nn);kt.pixelStorei(G.UNPACK_ROW_LENGTH,Yn),kt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,We),kt.pixelStorei(G.UNPACK_SKIP_PIXELS,Ha),kt.pixelStorei(G.UNPACK_SKIP_ROWS,xe),kt.pixelStorei(G.UNPACK_SKIP_IMAGES,Qs),Ht===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&G.generateMipmap(se),kt.unbindTexture()},this.initRenderTarget=function(C){ue.get(C).__webglFramebuffer===void 0&&me.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?me.setTextureCube(C,0):C.isData3DTexture?me.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?me.setTexture2DArray(C,0):me.setTexture2D(C,0),kt.unbindTexture()},this.resetState=function(){Z=0,V=0,at=null,kt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),i.unpackColorSpace=ke._getUnpackColorSpace()}}const bS={type:"change"},Jm={type:"start"},wM={type:"end"},sf=new sc,ES=new Oa,FR=Math.cos(70*rE.DEG2RAD),Vn=new J,Di=2*Math.PI,Qe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Hp=1e-6;class BR extends kE{constructor(t,i=null){super(t,i),this.state=Qe.NONE,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fo.ROTATE,MIDDLE:Fo.DOLLY,RIGHT:Fo.PAN},this.touches={ONE:Po.ROTATE,TWO:Po.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new Ys,this._lastTargetPosition=new J,this._quat=new Ys().setFromUnitVectors(t.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cm,this._sphericalDelta=new Cm,this._scale=1,this._panOffset=new J,this._rotateStart=new oe,this._rotateEnd=new oe,this._rotateDelta=new oe,this._panStart=new oe,this._panEnd=new oe,this._panDelta=new oe,this._dollyStart=new oe,this._dollyEnd=new oe,this._dollyDelta=new oe,this._dollyDirection=new J,this._mouse=new oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=GR.bind(this),this._onPointerDown=HR.bind(this),this._onPointerUp=VR.bind(this),this._onContextMenu=jR.bind(this),this._onMouseWheel=WR.bind(this),this._onKeyDown=YR.bind(this),this._onTouchStart=qR.bind(this),this._onTouchMove=ZR.bind(this),this._onMouseDown=kR.bind(this),this._onMouseMove=XR.bind(this),this._interceptControlDown=KR.bind(this),this._interceptControlUp=QR.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Qe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bS),this.update(),this.state=Qe.NONE}pan(t,i){this._pan(t,i),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const i=this.object.position;Vn.copy(i).sub(this.target),Vn.applyQuaternion(this._quat),this._spherical.setFromVector3(Vn),this.autoRotate&&this.state===Qe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=Di:s>Math.PI&&(s-=Di),l<-Math.PI?l+=Di:l>Math.PI&&(l-=Di),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=h!=this._spherical.radius}if(Vn.setFromSpherical(this._spherical),Vn.applyQuaternion(this._quatInverse),i.copy(this.target).add(Vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=Vn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),c=!!p}else if(this.object.isOrthographicCamera){const d=new J(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=p!==this.object.zoom;const m=new J(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),h=Vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(sf.origin.copy(this.object.position),sf.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sf.direction))<FR?this.object.lookAt(this.target):(ES.setFromNormalAndCoplanarPoint(this.object.up,this.target),sf.intersectPlane(ES,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>Hp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Hp||this._lastTargetPosition.distanceToSquared(this.target)>Hp?(this.dispatchEvent(bS),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Di/60*this.autoRotateSpeed*t:Di/60/60*this.autoRotateSpeed}_getZoomScale(t){const i=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,i){Vn.setFromMatrixColumn(i,0),Vn.multiplyScalar(-t),this._panOffset.add(Vn)}_panUp(t,i){this.screenSpacePanning===!0?Vn.setFromMatrixColumn(i,1):(Vn.setFromMatrixColumn(i,0),Vn.crossVectors(this.object.up,Vn)),Vn.multiplyScalar(t),this._panOffset.add(Vn)}_pan(t,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;Vn.copy(l).sub(this.target);let c=Vn.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*c/s.clientHeight,this.object.matrix),this._panUp(2*i*c/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=t-s.left,c=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(c/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Di*this._rotateDelta.x/i.clientHeight),this._rotateUp(Di*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let i=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),l=.5*(t.pageX+s.x),c=.5*(t.pageY+s.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Di*this._rotateDelta.x/i.clientHeight),this._rotateUp(Di*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(t.pageX+i.x)*.5,d=(t.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(t){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId)return!0;return!1}_trackPointer(t){let i=this._pointerPositions[t.pointerId];i===void 0&&(i=new oe,this._pointerPositions[t.pointerId]=i),i.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const i=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(t){const i=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function HR(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function GR(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function VR(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(wM),this.state=Qe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],i=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:i.x,pageY:i.y});break}}function kR(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Fo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=Qe.DOLLY;break;case Fo.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=Qe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=Qe.ROTATE}break;case Fo.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=Qe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=Qe.PAN}break;default:this.state=Qe.NONE}this.state!==Qe.NONE&&this.dispatchEvent(Jm)}function XR(r){switch(this.state){case Qe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case Qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case Qe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function WR(r){this.enabled===!1||this.enableZoom===!1||this.state!==Qe.NONE||(r.preventDefault(),this.dispatchEvent(Jm),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(wM))}function YR(r){this.enabled!==!1&&this._handleKeyDown(r)}function qR(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case Po.ROTATE:if(this.enableRotate===!1){this.state=Qe.NONE;break}this._handleTouchStartRotate(r),this.state=Qe.TOUCH_ROTATE;break;case Po.PAN:if(this.enablePan===!1){this.state=Qe.NONE;break}this._handleTouchStartPan(r),this.state=Qe.TOUCH_PAN;break;default:this.state=Qe.NONE}break;case 2:switch(this.touches.TWO){case Po.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=Qe.TOUCH_DOLLY_PAN;break;case Po.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=Qe.TOUCH_DOLLY_ROTATE;break;default:this.state=Qe.NONE}break;default:this.state=Qe.NONE}this.state!==Qe.NONE&&this.dispatchEvent(Jm)}function ZR(r){switch(this._trackPointer(r),this.state){case Qe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case Qe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case Qe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case Qe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=Qe.NONE}}function jR(r){this.enabled!==!1&&r.preventDefault()}function KR(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function QR(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const gf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Zo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const JR=new mM(-1,1,1,-1,0,1);class $R extends En{constructor(){super(),this.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new on([0,2,0,0,2,0],2))}}const t3=new $R;class $m{constructor(t){this._mesh=new oi(t3,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,JR)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class e3 extends Zo{constructor(t,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,t instanceof pn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ec.clone(t.uniforms),this.material=new pn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new $m(this.material)}render(t,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class TS extends Zo{constructor(t,i){super(),this.scene=t,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,i,s){const l=t.getContext(),c=t.state;c.buffers.color.setMask(!1),c.buffers.depth.setMask(!1),c.buffers.color.setLocked(!0),c.buffers.depth.setLocked(!0);let h,d;this.inverse?(h=0,d=1):(h=1,d=0),c.buffers.stencil.setTest(!0),c.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),c.buffers.stencil.setFunc(l.ALWAYS,h,4294967295),c.buffers.stencil.setClear(d),c.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),c.buffers.color.setLocked(!1),c.buffers.depth.setLocked(!1),c.buffers.color.setMask(!0),c.buffers.depth.setMask(!0),c.buffers.stencil.setLocked(!1),c.buffers.stencil.setFunc(l.EQUAL,1,4294967295),c.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),c.buffers.stencil.setLocked(!0)}}class n3 extends Zo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class i3{constructor(t,i){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),i===void 0){const s=t.getSize(new oe);this._width=s.width,this._height=s.height,i=new Li(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ui}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new e3(gf),this.copyPass.material.blending=br,this.timer=new HE}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,i){this.passes.splice(i,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const i=this.passes.indexOf(t);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(t){for(let i=t+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let l=0,c=this.passes.length;l<c;l++){const h=this.passes[l];if(h.enabled!==!1){if(h.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),h.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),h.needsSwap){if(s){const d=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),p.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}TS!==void 0&&(h instanceof TS?s=!0:h instanceof n3&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(t){if(t===void 0){const i=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,i){this._width=t,this._height=i;const s=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(s,l),this.renderTarget2.setSize(s,l);for(let c=0;c<this.passes.length;c++)this.passes[c].setSize(s,l)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class a3 extends Zo{constructor(t,i,s=null,l=null,c=null){super(),this.scene=t,this.camera=i,this.overrideMaterial=s,this.clearColor=l,this.clearAlpha=c,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ye}render(t,i,s){const l=t.autoClear;t.autoClear=!1;let c,h;this.overrideMaterial!==null&&(h=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(c=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(c),this.overrideMaterial!==null&&(this.scene.overrideMaterial=h),t.autoClear=l}}const s3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Wo extends Zo{constructor(t,i=1,s,l){super(),this.strength=i,this.radius=s,this.threshold=l,this.resolution=t!==void 0?new oe(t.x,t.y):new oe(256,256),this.clearColor=new ye(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let c=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);this.renderTargetBright=new Li(c,h,{type:Ui,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){const g=new Li(c,h,{type:Ui,depthBuffer:!1});g.texture.name="UnrealBloomPass.h"+v,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);const _=new Li(c,h,{type:Ui,depthBuffer:!1});_.texture.name="UnrealBloomPass.v"+v,_.texture.generateMipmaps=!1,this.renderTargetsVertical.push(_),c=Math.round(c/2),h=Math.round(h/2)}const d=s3;this.highPassUniforms=ec.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pn({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const p=[6,10,14,18,22];c=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(p[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new oe(1/c,1/h),c=Math.round(c/2),h=Math.round(h/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ec.clone(gf.uniforms),this.blendMaterial=new pn({uniforms:this.copyUniforms,vertexShader:gf.vertexShader,fragmentShader:gf.fragmentShader,premultipliedAlpha:!0,blending:kn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ye,this._oldClearAlpha=1,this._basic=new Vo,this._fsQuad=new $m(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,i){let s=Math.round(t/2),l=Math.round(i/2);this.renderTargetBright.setSize(s,l);for(let c=0;c<this.nMips;c++)this.renderTargetsHorizontal[c].setSize(s,l),this.renderTargetsVertical[c].setSize(s,l),this.separableBlurMaterials[c].uniforms.invSize.value=new oe(1/s,1/l),s=Math.round(s/2),l=Math.round(l/2)}render(t,i,s,l,c){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const h=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),c&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let d=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this._fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[p].uniforms.direction.value=Wo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[p]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=Wo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[p]),t.clear(),this._fsQuad.render(t),d=this.renderTargetsVertical[p];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,c&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(s),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=h}_getSeparableBlurMaterial(t){const i=[],s=t/3;for(let h=0;h<t;h++)i.push(.39894*Math.exp(-.5*h*h/(s*s))/s);const l=[],c=[];for(let h=1;h<t;h+=2){const d=i[h],p=h+1<t?i[h+1]:0,m=d+p;l.push((h*d+(h+1)*p)/m),c.push(m)}return new pn({defines:{KERNEL_PAIRS:l.length},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:l},gaussianWeights:{value:c}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new pn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Wo.BlurDirectionX=new oe(1,0);Wo.BlurDirectionY=new oe(0,1);const rf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class r3 extends Zo{constructor(){super(),this.isOutputPass=!0,this.uniforms=ec.clone(rf.uniforms),this.material=new dM({name:rf.name,uniforms:this.uniforms,vertexShader:rf.vertexShader,fragmentShader:rf.fragmentShader}),this._fsQuad=new $m(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,i,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ke.getTransfer(this._outputColorSpace)===tn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Om?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Pm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Im?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Uf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===zm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Io=8.6;function Yo(r){return r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2}function AS(r){return r===1?1:1-Math.pow(2,-10*r)}const o3=`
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
`,l3=`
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
`;class c3{object;mesh;material;planeWidth;mixValue=0;mixFrom=0;mixTo=0;mixStart=0;mixDur=0;mixEase=Yo;turbulence=.32;yaw=0;pitch=0;curveR=0;dir;spin;sourceUrl;cord;ring;cordGeo;cordMat;ringGeo;ringMat;constructor(t,i,s={}){const l=s.planeHeight??Io,c=l*(i||1);this.planeWidth=c,this.sourceUrl=s.sourceUrl;const h=new cs(c,l,48,1);this.material=new pn({uniforms:{uMap:{value:t},uOpacity:{value:1},uSoft:{value:.22},uTime:{value:0},uSeed:{value:Math.random()},uGlow:{value:1.08},uCurveR:{value:0},uDust:{value:new oe(230,290)},uFuse:{value:1},uHole:{value:new J(999,999,999)},uHoleR:{value:1.15},uHoleOn:{value:0},uFrame:{value:0}},vertexShader:o3,fragmentShader:l3,transparent:!0,depthWrite:!1,depthTest:!0,side:di}),this.mesh=new oi(h,this.material),this.mesh.frustumCulled=!1,this.object=new Sa,this.object.add(this.mesh),this.cordGeo=new Zm(.03,.03,1.5,6),this.cordMat=new Vo({color:15122810}),this.cord=new oi(this.cordGeo,this.cordMat),this.cord.position.set(0,l*.5+.75,0),this.mesh.add(this.cord),this.ringGeo=new Km(.13,.03,6,14),this.ringMat=new Vo({color:15122810}),this.ring=new oi(this.ringGeo,this.ringMat),this.ring.position.set(0,l*.5+1.5,0),this.mesh.add(this.ring);const d=Math.random()*Math.PI*2,p=Math.acos(2*Math.random()-1);this.dir=new J(Math.sin(p)*Math.cos(d)*1.35,Math.cos(p)*.8,Math.sin(p)*Math.sin(d)*.95),this.spin=new J((Math.random()-.5)*.9,(Math.random()-.5)*1.1,(Math.random()-.5)*.7)}get mix(){return this.mixValue}get opacity(){return this.material.uniforms.uOpacity.value}animateMix(t,i=1.2,s=Yo){this.mixFrom=this.mixValue,this.mixTo=t,this.mixStart=performance.now()/1e3,this.mixDur=i,this.mixEase=s}setMixImmediate(t){this.mixValue=t,this.mixDur=0,this.applyTransform(0)}setTurbulence(t){this.turbulence=t}setOpacity(t){this.material.uniforms.uOpacity.value=t}setCurve(t){this.material.uniforms.uCurveR.value=Math.max(0,t)}setFuse(t){this.material.uniforms.uFuse.value=t}setFrame(t){this.material.uniforms.uFrame.value=Math.max(0,Math.min(1,t))}setHole(t,i=1.15){const s=this.material.uniforms.uHole.value;t?(s.copy(t),this.material.uniforms.uHoleOn.value=1):(s.set(999,999,999),this.material.uniforms.uHoleOn.value=0),this.material.uniforms.uHoleR.value=i}applyTransform(t){const i=(1-this.mixValue)*this.turbulence,s=Math.sin(t*.7+this.material.uniforms.uSeed.value*6.28)*.05;this.mesh.position.set(this.dir.x*i*3.2,this.dir.y*i*3.2+s,this.dir.z*i*2.4),this.mesh.rotation.set(this.spin.x*i,this.spin.y*i,this.spin.z*i);const l=1-i*.22;this.mesh.scale.setScalar(l)}update(t){if(this.mixDur>0){const i=Math.min(1,(performance.now()/1e3-this.mixStart)/this.mixDur);this.mixValue=this.mixFrom+(this.mixTo-this.mixFrom)*this.mixEase(i),i>=1&&(this.mixDur=0)}this.material.uniforms.uTime.value=t,this.applyTransform(t)}dispose(){this.mesh.geometry.dispose(),this.cordGeo.dispose(),this.cordMat.dispose(),this.ringGeo.dispose(),this.ringMat.dispose(),this.material.uniforms.uMap.value?.dispose(),this.material.dispose(),this.sourceUrl&&URL.revokeObjectURL(this.sourceUrl)}}const u3=`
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
`,f3=`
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
`,Uo=r=>r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4);class h3{object;material;planeWidth;count;card;points;cleanMesh;cleanGeo;cleanMat;yaw=0;pitch=0;curveR=0;mixValue=0;mixFrom=0;mixTo=0;mixElapsed=0;mixDur=0;mixEase=Yo;opacityValue=1;turbulence=.35;sourceUrl;pointerOn=!1;holeLocal=new J;style="original";constructor(t,i,s={}){this.sourceUrl=s.sourceUrl;const l=Math.max(2e3,Math.min(26e3,Math.round(s.budget??2e4)));this.planeWidth=Io*(Number.isFinite(i)&&i>0?i:1);const c=Math.max(24,Math.round(Math.sqrt(l*(this.planeWidth/Io)))),h=Math.max(24,Math.round(l/c)),d=document.createElement("canvas");d.width=c,d.height=h;const p=d.getContext("2d",{willReadFrequently:!0});if(!p)throw new Error("无法创建 2D 上下文");p.drawImage(t,0,0,c,h);const m=p.getImageData(0,0,c,h).data;let v=0;for(let D=0;D<m.length;D+=4)v+=Uo(m[D]/255)*.299+Uo(m[D+1]/255)*.587+Uo(m[D+2]/255)*.114;const g=v/Math.max(1,m.length/4),_=Math.min(1.9,Math.max(.85,.14/Math.max(.02,g))),x=[],E=[],T=[],y=[],M=[];this.planeWidth/2;for(let D=0;D<h;D++)for(let I=0;I<c;I++){const O=(D*c+I)*4;if(m[O+3]/255<.12)continue;const U=m[O]/255,X=m[O+1]/255,B=m[O+2]/255,k=U*.299+X*.587+B*.114;if(k<.02&&Math.random()>.5)continue;const K=(I+Math.random())/c,ct=(D+Math.random())/h;x.push((K-.5)*this.planeWidth,(.5-ct)*Io,0);const F=k>.5?1-.35*Math.min(1,(k-.5)/.5):1,st=_*F;E.push(Uo(U)*st,Uo(X)*st,Uo(B)*st),T.push(.7+k*.95+Math.random()*.25),y.push(Math.random()),M.push(.2+.8*Math.pow(k,.55))}x.length===0&&(x.push(0,0,0),E.push(.5,.5,.5),T.push(1),y.push(Math.random()),M.push(1));const w=new En;w.setAttribute("position",new on(x,3)),w.setAttribute("color",new on(E,3)),w.setAttribute("aSize",new on(T,1)),w.setAttribute("aRand",new on(y,1)),w.setAttribute("aAlpha",new on(M,1)),this.count=y.length,this.material=new pn({uniforms:{uCurveR:{value:0},uTime:{value:0},uMix:{value:0},uTurb:{value:this.turbulence},uSize:{value:13},uPixelRatio:{value:Math.min(2,window.devicePixelRatio||1)},uPointer:{value:new J(999,999,999)},uPush:{value:.85},uRadius:{value:1.15},uFuse:{value:.9},uOpacity:{value:1},uHoleOn:{value:0}},vertexShader:u3,fragmentShader:f3,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0}),this.object=new Sa,this.points=new Tr(w,this.material),this.points.frustumCulled=!1;const L=new Jn(t);L.colorSpace=Bn,L.minFilter=Ia,L.magFilter=Hn,L.generateMipmaps=!0,L.anisotropy=8,L.needsUpdate=!0,this.card=new c3(L,Number.isFinite(i)&&i>0?i:1,{sourceUrl:s.sourceUrl}),this.object.add(this.card.object),this.object.add(this.points),this.cleanGeo=new cs(this.planeWidth,Io),this.cleanMat=new Vo({map:L,transparent:!0,opacity:1,depthTest:!0,depthWrite:!0,side:di,toneMapped:!1}),this.cleanMesh=new oi(this.cleanGeo,this.cleanMat),this.cleanMesh.visible=!1,this.cleanMesh.frustumCulled=!1}get mix(){return this.mixValue}get opacity(){return this.opacityValue}get particles(){return this.count}get photoStyle(){return this.style}setStyle(t){this.style=t;const i=t==="particle";this.points.visible=i,this.card.object.visible=!1,this.material.uniforms.uHoleOn.value=0,this.card.setHole(null)}setPointer(t){const i=this.material.uniforms.uPointer.value;t?(this.object.updateWorldMatrix(!0,!1),this.holeLocal.copy(t),this.object.worldToLocal(this.holeLocal),i.copy(this.holeLocal),this.pointerOn=!0):(i.set(999,999,999),this.pointerOn=!1),this.material.uniforms.uHoleOn.value=0,this.card.setHole(null)}setPointerStrength(t){this.material.uniforms.uPush.value=t}setTurbulence(t){this.turbulence=t,this.material.uniforms.uTurb.value=t}setOpacity(t){this.opacityValue=t,this.material.uniforms.uOpacity.value=t}setCurve(t){this.curveR=t,this.material.uniforms.uCurveR.value=t,this.card.setCurve(t)}setFuse(t){const i=Math.max(0,Math.min(1,t));this.material.uniforms.uFuse.value=i,this.card.setFuse(i)}setFrame(t){this.card.setFrame(t)}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t}setSize(t){this.material.uniforms.uSize.value=t}animateMix(t,i=1,s){this.mixFrom=this.mixValue,this.mixTo=t,this.mixElapsed=0,this.mixDur=Math.max(1e-4,i),this.mixEase=s??Yo}setMixImmediate(t){this.mixValue=t,this.mixFrom=t,this.mixTo=t,this.mixDur=0,this.material.uniforms.uMix.value=t}update(t){if(this.material.uniforms.uTime.value=t,this.mixDur>0){this.mixElapsed+=1/60;const i=Math.min(1,this.mixElapsed/this.mixDur);this.mixValue=this.mixFrom+(this.mixTo-this.mixFrom)*this.mixEase(i),i>=1&&(this.mixDur=0),this.material.uniforms.uMix.value=this.mixValue}this.style==="particle"?(this.card.object.visible=!1,this.points.visible=!0,this.material.uniforms.uHoleOn.value=0):(this.card.object.visible=!1,this.points.visible=!1,this.card.update(t))}dispose(){this.points.geometry.dispose(),this.material.dispose(),this.cleanGeo.dispose(),this.cleanMat.dispose(),this.card.dispose()}}const d3=`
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
`,p3=`
  varying vec3 vColor;
  varying float vA;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, a * vA * 0.9);
  }
`,m3=`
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
    gl_PointSize = clamp(aSize * uPixelRatio * 30.0 / max(1.0, -mv.z), 1.0, 6.0 * uPixelRatio);
  }
`,g3=`
  uniform float uFade;
  varying vec3 vColor;
  varying float vA;
  void main(){
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    // 锐利亮点 + 柔和外晕：核心更 crisp，叠加后仍然能看到一颗颗星点而不是糊成白雾
    float core = exp(-d * d * 16.0);
    float halo = exp(-d * d * 3.2);
    float a = core * 1.15 + halo * 0.24;
    gl_FragColor = vec4(vColor * (0.28 + 0.42 * core), a * vA * uFade);
  }
`,v3=`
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
`,_3=`
  varying float vA;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(0.86, 0.93, 1.0, a * vA);
  }
`,x3=[{id:"tree",name:"圣诞树",hint:"照片挂在树上，围成一圈",camera:19},{id:"planet",name:"照片星球",hint:"照片铺满星球表面",camera:22},{id:"galaxy",name:"星空回忆",hint:"照片沿着星旋臂散开",camera:24},{id:"gift",name:"礼物盒",hint:"照片贴着礼盒的六个面",camera:20},{id:"free",name:"自由空间",hint:"照片排成一条弧线，随手排列",camera:15.5}],Yi=Math.PI*2;function RM(r){return r==="galaxy"?.46:r==="planet"?.28:0}function CM(r,t,i,s){if(!r)return[t,i,s];const l=Math.cos(r),c=Math.sin(r);return[t,i*l-s*c,i*c+s*l]}function qi(r,t){return r+Math.random()*(t-r)}function S3(r,t,i){const s=Math.max(1,i);switch(r){case"tree":{const d=s<=5?1:Math.min(6,Math.ceil(s/4)),p=Math.ceil(s/d),m=Math.floor(t/p),v=t%p,g=m===d-1?s-m*p:p,_=d===1?.42:.2+m/(d-1)*.58,x=(v+.5)/g*Math.PI*2+m*.7,E=3.78*Math.pow(1-_,.92),T=Math.max(1.35,E*.94+.72),y=-3.72+_*7.95,M=Math.sin(x)*T,w=Math.cos(x)*T,L=x;return{x:M,y,z:w,scale:s===1?.26:s<=3?.2:s<=6?.16:.13,yaw:L,pitch:0,curveR:0}}case"planet":{const c=2+qi(-.8,1.2)+(s>1?t%2?-.7:.7:0),h=Math.sqrt(Math.max(.4,(7.8*.6)**2-c*c)),d=(t+.5)/s*Math.PI*.68-Math.PI*.34,p=Math.sin(d)*h,m=Math.cos(d)*h;return{x:p,y:c*.6,z:m,scale:.42,yaw:Math.atan2(p,m),pitch:0,curveR:7.8*.9}}case"galaxy":{const l=t%2===0?0:Math.PI,c=3.6+t/s*6,h=l+c*.62+qi(-.12,.12);return{x:Math.cos(h)*c,y:1.1+qi(0,.8),z:Math.sin(h)*c*.86,scale:.4,yaw:Math.atan2(Math.cos(h)*c,Math.sin(h)*c*.86),pitch:-Math.PI/2+.18,curveR:0}}case"gift":{const l=t%6,c=6.4,h=qi(-.36,.36)*c,d=qi(-.36,.36)*c,p=c*.5,m=[{x:h,y:d,z:p,yaw:0},{x:h,y:d,z:-p,yaw:Math.PI},{x:p,y:d,z:h,yaw:Math.PI/2},{x:-p,y:d,z:h,yaw:-Math.PI/2},{x:h,y:p,z:d,yaw:0},{x:h,y:-p,z:d,yaw:0}][l];return{...m,scale:.42,yaw:m.yaw,pitch:0,curveR:0}}default:{const l=s<=3?s:3,c=Math.ceil(s/l),h=t%l,d=Math.floor(t/l),p=4.9,m=Math.min(4,7.6/Math.max(1,c)),v=(h-(l-1)/2)*p,g=2.6+(t%2?-.45:.45);return{x:v,y:((c-1)/2-d)*m+.2,z:g,scale:s===1?.62:s<=4?.42:.34,yaw:Math.atan2(v,g),pitch:0,curveR:0}}}}function M3(r,t,i){const s=S3(r,t,i),[l,c,h]=CM(RM(r),s.x,s.y,s.z);return{...s,x:l,y:c,z:h}}function hi(r,t,i,s,l,c,h,d,p){r.p.push(t,i,s),r.c.push(l,c,h),r.s.push(d),r.z.push(p)}function cc(r){return{positions:new Float32Array(r.p),colors:new Float32Array(r.c),sizes:new Float32Array(r.s),seeds:new Float32Array(r.z)}}function y3(){const r={p:[],c:[],s:[],z:[]},t=7,i=-3.72,s=7.95,l=3.85,c=s/t,h=2800;for(let g=0;g<t;g++){const _=g/t,x=i+_*s,E=l*Math.pow(1-_*.92,.92),T=c*1.26;for(let y=0;y<h;y++){const M=Math.pow(Math.random(),.9),w=Math.random()*Yi,L=E*(1-.84*M)*(.96+.06*Math.sin(w*12+g*1.7)),D=Math.max(0,1-M/.36),I=x+M*T-.28*D*D,O=Math.cos(w)*L,b=Math.sin(w)*L,U=L>.001?.58+.42*(b/L*.5+.5):.8;if(M<.22&&Math.random()<.72){const X=(.72+.28*Math.random())*U;hi(r,O,I,b,.85*X,.95*X,1*X,1.4+Math.random()*1.7,Math.random())}else{const X=Math.random();let B=.62,k=.84,K=1;X<.45?(B=.82,k=.92,K=1):X<.72?(B=.5,k=.78,K=1):X<.86?(B=.38,k=.92,K=.72):X<.95?(B=1,k=.82,K=.5):(B=1,k=.68,K=.78);const ct=(.35+.45*M)*U+.12;hi(r,O,I,b,B*ct,k*ct,K*ct,.85+Math.random()*1.2,Math.random())}}for(let y=0;y<220;y++){const M=Math.random()*Yi,w=E*(.98+Math.random()*.06),L=x-.26+Math.random()*.14,D=.62+Math.random()*.38;hi(r,Math.cos(M)*w,L,Math.sin(M)*w,.82*D,.94*D,1*D,1.2+Math.random()*1.6,Math.random())}}for(let g=0;g<2e3;g++){const _=Math.pow(Math.random(),.8),x=i+_*s,E=l*Math.pow(1-_*.92,.92),T=Math.random()*Yi,y=E*Math.random()*.62,M=.26+Math.random()*.26;hi(r,Math.cos(T)*y,x,Math.sin(T)*y,.18*M,.52*M,.62*M,.8+Math.random()*1,Math.random())}const d=1500;for(let g=0;g<d;g++){const _=(g+.5)/d,x=_,E=i+.25+x*(s-.55),T=l*Math.pow(1-x*.92,.92)*1.02,y=_*Yi*5.5+.4;hi(r,Math.cos(y)*T,E+(Math.random()-.5)*.12,Math.sin(y)*T,1,.74+Math.random()*.18,.36+Math.random()*.2,2+Math.random()*1.5,Math.random())}const p=420,m=[[1,.3,.36],[1,.8,.38],[.36,.68,1],[1,.52,.82],[.55,1,.72]];for(let g=0;g<p;g++){const _=Math.pow(Math.random(),.8)*.9,x=i+.35+_*(s-.8),E=l*Math.pow(1-_*.92,.92)*1.03,T=Math.random()*Yi,y=m[Math.random()*m.length|0];hi(r,Math.cos(T)*E,x,Math.sin(T)*E,y[0],y[1],y[2],2.6+Math.random()*1.8,Math.random())}const v=[[.82,.94,1],[.55,.8,1],[1,.86,.6],[1,.62,.74]];for(let g=0;g<3500;g++){const _=Math.random()*Yi,x=2.4+Math.pow(Math.random(),.72)*8.6,E=-4.4+Math.random()*10,T=v[Math.random()*v.length|0];hi(r,Math.cos(_)*x,E,Math.sin(_)*x*.72-.8,T[0],T[1],T[2],1.1+Math.random()*2.3,Math.random())}for(let g=0;g<300;g++){const _=Math.random()*Yi,x=Math.pow(Math.random(),.6)*.62;hi(r,Math.cos(_)*x,4.32+Math.sin(_)*x*.8,Math.sin(_)*x,1,.86,.58,1.4+Math.random()*2,Math.random())}return cc(r)}function b3(){const r={p:[],c:[],s:[],z:[]},t=6.1,i=4800;for(let s=0;s<i;s++){const l=Math.acos(1-2*Math.random()),c=Math.random()*Yi,h=t*(1+qi(-.012,.012)),d=Math.sin(l)*Math.cos(c)*h,p=Math.cos(l)*h*.92,m=Math.sin(l)*Math.sin(c)*h,v=.5+.5*Math.sin(p*1.6+c*.4);hi(r,d,p,m,.16+.28*v,.34+.4*v,.62+.3*v,1.2+Math.random()*1.1,Math.random())}for(let s=0;s<2600;s++){const l=Math.random()*Yi,c=8.2+qi(-.75,.75);hi(r,Math.cos(l)*c,qi(-.28,.28),Math.sin(l)*c,.72,.62,.5,1.1+Math.random()*.9,Math.random())}return cc(r)}function E3(){const r={p:[],c:[],s:[],z:[]},t=2,i=6200;for(let s=0;s<i;s++){const l=Math.random()*t|0,c=1.2+Math.pow(Math.random(),.6)*10.5,h=l/t*Yi+c*.62+qi(-.16,.16),d=.18+c*.055,p=Math.cos(h)*c+qi(-d,d),m=Math.sin(h)*c+qi(-d,d),v=qi(-.42,.42)*(1-Math.min(1,c/12))+qi(-.1,.1),g=Math.max(0,1-c/5.2);hi(r,p,v,m,.32+.62*g,.36+.42*g,.72-.18*g,.9+Math.random()*1.3,Math.random())}for(let s=0;s<1400;s++){const l=Math.pow(Math.random(),2)*1.5,c=Math.random()*Yi,h=Math.acos(1-2*Math.random());hi(r,Math.sin(h)*Math.cos(c)*l,Math.cos(h)*l*.5,Math.sin(h)*Math.sin(c)*l,1,.86,.6,1.4+Math.random()*1.4,Math.random())}return cc(r)}function T3(){const r={p:[],c:[],s:[],z:[]},i=6.4*.5,s=5200;for(let l=0;l<s;l++){const c=l%12,h=Math.random()*2-1,d=Math.random()<.5?-1:1;let p=0,m=0,v=0;if(c<4?(p=h*i,m=d*i,v=c%2===0?i:-i):c<8?(m=h*i,p=d*i,v=c%2===0?i:-i):(v=h*i,p=d*i,m=c%2===0?i:-i),Math.abs(p)<.55||Math.abs(v)<.55)hi(r,p,m,v,1,.3,.34,1.5+Math.random(),Math.random());else{const _=.3+Math.random()*.28;hi(r,p,m,v,_,.72*_+.16,.42*_,1.1+Math.random()*1.1,Math.random())}}for(let l=0;l<900;l++){const c=Math.random()*Yi,h=Math.pow(Math.random(),.7)*1.5;hi(r,Math.cos(c)*h*1.4,i+.4+Math.sin(c)*h*.6,Math.sin(c)*h*1.4,1,.72,.4,1.3+Math.random()*1.3,Math.random())}return cc(r)}function A3(){const r={p:[],c:[],s:[],z:[]};for(let t=0;t<2200;t++){const i=Math.acos(1-2*Math.random()),s=Math.random()*Yi,l=8+Math.random()*16;hi(r,Math.sin(i)*Math.cos(s)*l,Math.cos(i)*l*.7,Math.sin(i)*Math.sin(s)*l,.3,.42,.72,.8+Math.random(),Math.random())}return cc(r)}function w3(r){let t;switch(r){case"tree":t=y3();break;case"planet":t=b3();break;case"galaxy":t=E3();break;case"gift":t=T3();break;default:t=A3()}const i=RM(r);if(i){const s=t.positions;for(let l=0;l<s.length;l+=3){const[c,h,d]=CM(i,s[l],s[l+1],s[l+2]);s[l]=c,s[l+1]=h,s[l+2]=d}}return t}const nc=256;function t0(){const r=document.createElement("canvas");r.width=nc,r.height=nc;const t=r.getContext("2d");if(!t)throw new Error("2d context 不可用");return{cv:r,ctx:t}}function e0(r,t,i,s,l){const c=r.createRadialGradient(t,i,0,t,i,s);c.addColorStop(0,l),c.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=c,r.beginPath(),r.arc(t,i,s,0,Math.PI*2),r.fill()}function R3(r,t){const{cv:i,ctx:s}=t0(),l=nc,c=l*.2,h=l*.36,d=l*.6,p=l*.46;s.fillStyle=r,s.beginPath(),s.roundRect(c,h,d,p,l*.05),s.fill();const m=s.createLinearGradient(c,h,c+d,h+p);return m.addColorStop(0,"rgba(255,255,255,0.22)"),m.addColorStop(.45,"rgba(255,255,255,0)"),m.addColorStop(1,"rgba(0,0,0,0.35)"),s.fillStyle=m,s.beginPath(),s.roundRect(c,h,d,p,l*.05),s.fill(),s.fillStyle=r,s.beginPath(),s.roundRect(c-l*.03,h-l*.09,d+l*.06,l*.13,l*.03),s.fill(),s.fillStyle=t,s.fillRect(l*.46,h-l*.09,l*.08,p+l*.09),s.fillRect(c,h+l*.02,d,l*.06),s.fillStyle="rgba(255,255,255,0.38)",s.fillRect(l*.47,h-l*.09,l*.02,p+l*.09),s.strokeStyle=t,s.lineWidth=l*.045,s.beginPath(),s.ellipse(l*.39,h-l*.12,l*.1,l*.06,-.5,0,Math.PI*2),s.stroke(),s.beginPath(),s.ellipse(l*.61,h-l*.12,l*.1,l*.06,.5,0,Math.PI*2),s.stroke(),e0(s,l*.5,l*.55,l*.4,"rgba(255,214,150,0.16)"),i}function C3(r,t){const{cv:i,ctx:s}=t0(),l=nc,c=l*.5,h=l*.54,d=l*.3;e0(s,c,h,Math.min(d*1.45,l*.44),"rgba(255,220,170,0.14)");const p=s.createRadialGradient(c-d*.35,h-d*.42,d*.1,c,h,d);return p.addColorStop(0,"#ffffff"),p.addColorStop(.18,r),p.addColorStop(1,t),s.fillStyle=p,s.beginPath(),s.arc(c,h,d,0,Math.PI*2),s.fill(),s.fillStyle="rgba(255,255,255,0.75)",s.beginPath(),s.ellipse(c-d*.34,h-d*.4,d*.22,d*.14,-.6,0,Math.PI*2),s.fill(),s.fillStyle="#e8c580",s.fillRect(c-l*.05,h-d-l*.05,l*.1,l*.07),s.strokeStyle="rgba(232,197,128,0.7)",s.lineWidth=l*.012,s.beginPath(),s.arc(c,h-d-l*.06,l*.045,Math.PI,0),s.stroke(),i}function D3(){const{cv:r,ctx:t}=t0(),i=nc,s=i*.5,l=i*.3,c=i*.74;e0(t,s,i*.55,i*.4,"rgba(255,226,160,0.18)");const h=t.createLinearGradient(s-i*.22,l,s+i*.22,c);return h.addColorStop(0,"#fff3cf"),h.addColorStop(.45,"#f0c169"),h.addColorStop(1,"#a5762c"),t.fillStyle=h,t.beginPath(),t.moveTo(s-i*.07,l),t.bezierCurveTo(s-i*.3,l+i*.1,s-i*.26,c-i*.06,s-i*.3,c),t.lineTo(s+i*.3,c),t.bezierCurveTo(s+i*.26,c-i*.06,s+i*.3,l+i*.1,s+i*.07,l),t.closePath(),t.fill(),t.fillStyle="#7a5420",t.beginPath(),t.ellipse(s,c,i*.3,i*.055,0,0,Math.PI*2),t.fill(),t.strokeStyle="#e8c580",t.lineWidth=i*.035,t.beginPath(),t.arc(s,l-i*.02,i*.055,Math.PI,0),t.stroke(),t.fillStyle="rgba(255,255,255,0.5)",t.beginPath(),t.ellipse(s-i*.12,l+i*.16,i*.035,i*.11,-.2,0,Math.PI*2),t.fill(),r}const wS=new Map;function N3(r,t){const i=`${r}:${t}`,s=wS.get(i);if(s)return s;let l;if(r==="gift"){const h=["#d8434a","#3f74d8","#2f9a6a","#b64bd0"],d=["#ffd88a","#ffe1ea","#ffd88a","#f6e7ff"];l=R3(h[t%h.length],d[t%d.length])}else if(r==="bauble"){const h=["#ffd98a","#ff9ec4","#8fd6ff","#c2a4ff"][t%4],d=["#8a5a1f","#8e2f55","#1f4a78","#4a2a7a"][t%4];l=C3(h,d)}else l=D3();const c=new Jn(l);return c.colorSpace=Bn,c.needsUpdate=!0,c.minFilter=Ia,c.magFilter=Hn,c.generateMipmaps=!0,c.anisotropy=4,wS.set(i,c),c}function U3(r=18){const t=[],i=["gift","bauble","bell","bauble"];for(let s=0;s<r;s++){const l=i[s%i.length],c=new rs({map:N3(l,s),transparent:!0,depthWrite:!1,blending:Er}),h=new Xs(c),d=s/r*Math.PI*2+s%3*.19,p=7+s*1.9%3.2,m=-2.8+s*2.7%5.8,v=.3+s*.21%.26;h.position.set(Math.cos(d)*p,m,Math.sin(d)*p*.62-1.2),h.scale.set(v,v,1),t.push({sprite:h,baseY:m,phase:s*.77,spin:(s%5-2)*.06})}return t}function L3(r,t,i){for(const s of r)s.sprite.position.y=s.baseY+Math.sin(t*.55+s.phase)*.14,s.sprite.material.rotation+=s.spin*.004,s.sprite.material.opacity=Math.max(0,Math.min(1,i)),s.sprite.visible=i>.01}const O3=`
  varying vec2 vUv;
  void main(){
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,P3=`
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
    // 窗帘轻微左右摆动
    uv.x += sin(uv.y * 5.0 + t * 2.2) * 0.028;

    // 帘幕走向：低频波浪决定"哪里亮"，高频正弦拉出一条条竖直光丝
    float n1 = fbm(vec2(uv.x * 5.2 + t * 1.3, uv.y * 1.15 - t * 0.7));
    float n2 = fbm(vec2(uv.x * 13.0 - t * 1.9, uv.y * 2.1 + t * 0.5));
    float rayPhase = fbm(vec2(uv.x * 6.0 + t * 0.6, uv.y * 1.4 + t * 0.3)) * 7.0;
    float rays = 0.5 + 0.5 * sin(uv.x * 86.0 + rayPhase + sin(uv.y * 5.0 + t * 2.0) * 1.4);
    rays = pow(rays, 1.7);

    float streak = pow(clamp(n1 * 0.78 + n2 * 0.46, 0.0, 1.0), 2.5);
    float main = smoothstep(0.44, 0.86, n1 + n2 * 0.22);
    // 上亮下淡：像从夜空垂下来的光帘
    float curtain = smoothstep(0.02, 0.7, uv.y) * (1.0 - smoothstep(0.86, 1.0, uv.y));
    // 面片边缘宽一点淡出，避免看到矩形边
    float edge = smoothstep(0.0, 0.26, uv.x) * smoothstep(1.0, 0.74, uv.x)
               * smoothstep(0.0, 0.22, uv.y) * smoothstep(1.0, 0.78, uv.y);
    float a = (streak * 0.42 + main * 0.74) * (0.42 + 0.58 * rays) * curtain * edge;

    vec3 col = mix(uColorA, uColorB, smoothstep(0.1, 0.9, uv.y + 0.06 * sin(uv.x * 6.0 + t * 3.0)));
    col += vec3(0.28, 0.82, 0.72) * pow(rays, 2.0) * main * 0.34;
    gl_FragColor = vec4(col * (0.82 + 0.5 * streak), a * uIntensity * uReady);
  }
`;function I3(){const r=new Sa,t={uTime:{value:0},uReady:{value:1}},i=[{x:-13,y:8.8,z:-24,w:32,h:11,rotY:.5,rotZ:-.04,inten:.54,a:"#4fe3b8",b:"#7a5cff"},{x:12.5,y:8.3,z:-27,w:34,h:12,rotY:-.42,rotZ:.04,inten:.5,a:"#52d7c0",b:"#c46cff"},{x:-2,y:9.8,z:-35,w:46,h:10,rotY:.08,rotZ:-.015,inten:.24,a:"#3fb7a0",b:"#6a5fd0"}];for(const s of i){const l=new cs(s.w,s.h,1,1),c=new pn({uniforms:{uTime:t.uTime,uReady:t.uReady,uIntensity:{value:s.inten},uColorA:{value:new ye(s.a)},uColorB:{value:new ye(s.b)}},vertexShader:O3,fragmentShader:P3,transparent:!0,depthWrite:!1,side:di,blending:kn}),h=new oi(l,c);h.position.set(s.x,s.y,s.z),h.rotation.set(0,s.rotY,s.rotZ),r.add(h)}return{group:r,uniforms:t}}const z3=`
  attribute float aTop;
  varying float vTop;
  varying vec3 vPos;
  void main(){
    vTop = aTop;
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,F3=`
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
  float fbm(vec2 p){
    return noise(p) * 0.55 + noise(p * 2.1) * 0.3 + noise(p * 4.3) * 0.15;
  }

  void main(){
    // 平滑分形噪声：不再是块状像素，雪线像真实的雪坡蜿蜒
    float n = fbm(vec2(vPos.x * 0.22, vPos.y * 0.42));
    // 山体：底部融入夜雾，往上过渡到深蓝岩石
    vec3 body = mix(uHaze, uBody, smoothstep(0.0, 0.62, vTop));
    // 雪线随山脊起伏，雪顶亮、雪脚暗
    float line = 0.78 + (n - 0.5) * 0.24 + sin(vPos.x * 0.17 + 1.3) * 0.04;
    float snow = smoothstep(line - 0.08, line + 0.12, vTop);
    vec3 snowCol = mix(uSnow * 0.38, uSnow, smoothstep(line, 1.0, vTop));
    // 朝上的脊线一点冷色轮廓光
    float rim = smoothstep(0.975, 1.0, vTop) * (0.45 + 0.55 * n);
    // 山体受光面：左侧略亮，右侧更暗，增加体积
    float facing = 0.55 + 0.45 * smoothstep(-18.0, 18.0, -vPos.x);
    vec3 col = mix(body * (0.72 + 0.5 * facing), snowCol, snow * 0.74);
    col += uRim * rim * 0.3;
    // 轻微细颗粒，避免大面积纯色
    col += (noise(vPos.xy * 18.0) - 0.5) * 0.016;
    // 山脚再压一点雾
    col = mix(col, uHaze, smoothstep(0.22, 0.0, vTop) * 0.35);
    gl_FragColor = vec4(col * uFade, 1.0);
  }
`;function B3(){const r=new Sa,t={uFade:{value:1}},i=-4.1,s=[{z:-20,height:4.2,color:"#1c2c48",rim:"#9ac8f2",snow:"#b8c9e2",haze:"#0c1628",jag:1,span:34},{z:-26,height:5.2,color:"#13203a",rim:"#7fb2e8",snow:"#8fa5c8",haze:"#080f1f",jag:1.25,span:46},{z:-33,height:6.2,color:"#0b1629",rim:"#5a8fc9",snow:"#6a7fa4",haze:"#050a15",jag:1.5,span:60}];for(const l of s){const h=-l.span,d=l.span,p=[],m=[],v=E=>{const T=(E-h)/(d-h),y=E*l.jag,M=l.z*.37,w=.34+.32*Math.abs(Math.sin(y*.1+M))+.17*Math.abs(Math.sin(y*.27+M*1.3+1.1))+.09*Math.abs(Math.sin(y*.62+M*.7+2.3))+.04*Math.abs(Math.sin(y*1.45+M)),L=.55+.45*Math.sin(Math.PI*Math.min(1,Math.max(0,T)));return i+l.height*Math.min(1.12,w)*L};for(let E=0;E<640;E++){const T=h+(d-h)*E/640,y=h+(d-h)*(E+1)/640,M=v(T),w=v(y);p.push(T,i,0,T,M,0,y,w,0),m.push(0,1,1),p.push(T,i,0,y,w,0,y,i,0),m.push(0,1,0)}const g=new En;g.setAttribute("position",new on(p,3)),g.setAttribute("aTop",new on(m,1));const _=new pn({uniforms:{uBody:{value:new ye(l.color)},uRim:{value:new ye(l.rim)},uSnow:{value:new ye(l.snow)},uHaze:{value:new ye(l.haze)},uFade:t.uFade},vertexShader:z3,fragmentShader:F3,transparent:!1,side:di}),x=new oi(g,_);x.position.z=l.z,x.frustumCulled=!1,r.add(x)}return{group:r,uniforms:t}}const H3=`
  varying vec3 vWorld;
  void main(){
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,G3=`
  uniform float uTime;
  uniform vec3 uHorizon;
  varying vec3 vWorld;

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
    return noise(p) * 0.55 + noise(p * 2.1) * 0.3 + noise(p * 4.3) * 0.15;
  }

  void main(){
    vec2 p = vWorld.xz;
    float t = uTime;
    float r = length(vec2(p.x, p.y + 1.8));

    // 冰面下方的缓慢波纹，被拉成横向的细长光丝
    float wave = sin(p.y * 0.52 + sin(p.x * 0.3 + t * 0.22) * 1.4 + t * 0.5) * 0.5 + 0.5;
    float wave2 = fbm(vec2(p.x * 0.16, p.y * 0.34 + t * 0.07));
    float shimmer = smoothstep(0.52, 0.96, wave * 0.62 + wave2 * 0.48);

    // 远处映着极光的冷暖光带
    float far = smoothstep(2.0, 46.0, -p.y);
    float band = sin(p.x * 0.2 + wave * 1.8 + t * 0.28) * 0.5 + 0.5;
    vec3 aur = mix(vec3(0.16, 0.56, 0.52), vec3(0.38, 0.28, 0.76), smoothstep(0.3, 0.82, band));

    vec3 col = vec3(0.014, 0.030, 0.065);
    col += vec3(0.07, 0.15, 0.27) * shimmer * (0.35 + 0.65 * far);
    col += aur * pow(band, 3.0) * far * 0.95 * (0.55 + 0.45 * wave);

    // 树底映下来的蓝白光池 + 一圈暖金反光
    float glow = exp(-dot(p * vec2(0.52, 0.36), p * vec2(0.52, 0.36)) * 0.45);
    col += vec3(0.32, 0.58, 0.95) * glow * 0.55;
    col += vec3(0.92, 0.68, 0.34) * exp(-length(vec2(p.x, p.y - 0.4)) * 0.55) * 0.10;

    // 树与极光在冰面上的竖向倒影光柱
    float refl = exp(-abs(p.x) * 0.22) * smoothstep(-48.0, -4.0, p.y) * (0.45 + 0.55 * wave2);
    col += vec3(0.22, 0.42, 0.78) * refl * 0.55;

    // 以树为圆心的一圈圈冰面涟漪
    float rings = 0.5 + 0.5 * sin(r * 4.6 - t * 1.5);
    col += vec3(0.5, 0.78, 1.0) * smoothstep(0.45, 0.95, rings) * exp(-r * 0.22) * 0.3;

    // 冰面细碎星点反光
    vec2 cell = floor(p * 24.0);
    float sp = step(0.9945, hash(cell));
    float tw = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(t * 2.1 + hash(cell + 3.0) * 26.0), 2.0);
    col += vec3(0.7, 0.86, 1.0) * sp * tw * 1.0;

    // 远处融入地平线夜色
    float hz = smoothstep(40.0, 88.0, -p.y);
    col = mix(col, uHorizon, hz * 0.92);
    // 远处一点点水汽亮线
    col += vec3(0.08, 0.14, 0.22) * exp(-abs(p.y + 40.0) * 0.06) * 0.35;
    col += vec3(0.12, 0.2, 0.32) * exp(-abs(p.y + 33.0) * 0.09) * 0.45;

    gl_FragColor = vec4(col, 1.0);
  }
`;function V3(){const r={uTime:{value:0}},t=new cs(220,150,1,1),i=new pn({uniforms:{uTime:r.uTime,uHorizon:{value:new ye("#070d1c")}},vertexShader:H3,fragmentShader:G3,transparent:!1,depthWrite:!0,side:di}),s=new oi(t,i);return s.rotation.x=-Math.PI/2,s.position.set(0,-3.95,-45),s.frustumCulled=!1,{mesh:s,uniforms:r}}const k3=`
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

    gl_PointSize = clamp(aSize * uPixelRatio * (1.0 + headGlow * 0.9) * 32.0 / max(1.0, -mv.z), 1.0, 5.5 * uPixelRatio);
  }
`,X3=`
  varying float vAlpha;
  varying vec3 vColor;
  void main(){
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    float a = exp(-d * d * 12.0);
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`;function W3(r=8e3){const t=new En,i=new Float32Array(r),s=new Float32Array(r),l=new Float32Array(r),c=new Float32Array(r*3);for(let p=0;p<r;p++){const m=(p+Math.random()*.8)/r;i[p]=Math.min(1,Math.max(0,m)),s[p]=Math.random(),l[p]=.8+Math.random()*1.4}t.setAttribute("position",new Re(c,3)),t.setAttribute("aT",new Re(i,1)),t.setAttribute("aSeed",new Re(s,1)),t.setAttribute("aSize",new Re(l,1));const h=new pn({uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uUnroll:{value:0},uSpin:{value:0},uAlpha:{value:0}},vertexShader:k3,fragmentShader:X3,transparent:!0,depthWrite:!1,blending:kn}),d=new Tr(t,h);return d.frustumCulled=!1,{points:d,mat:h,dispose:()=>{t.dispose(),h.dispose()}}}function Y3(){const t=document.createElement("canvas");t.width=t.height=256;const i=t.getContext("2d"),s=256/2,l=i.createRadialGradient(s,s,0,s,s,s);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.16,"rgba(255,250,238,0.78)"),l.addColorStop(.42,"rgba(255,228,170,0.16)"),l.addColorStop(1,"rgba(255,220,160,0)"),i.fillStyle=l,i.fillRect(0,0,256,256),i.globalCompositeOperation="lighter";for(const d of[0,Math.PI/2]){i.save(),i.translate(s,s),i.rotate(d);const p=i.createLinearGradient(-s,0,s,0);p.addColorStop(0,"rgba(255,255,255,0)"),p.addColorStop(.45,"rgba(255,250,235,0.42)"),p.addColorStop(.5,"rgba(255,255,255,1)"),p.addColorStop(.55,"rgba(255,250,235,0.42)"),p.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=p,i.fillRect(-s,-1.3,256,2.6),i.restore()}i.globalCompositeOperation="source-over";const c=(d,p,m)=>{i.beginPath();for(let v=0;v<10;v++){const g=v%2===0?d:p,_=m+v*Math.PI/5-Math.PI/2,x=s+Math.cos(_)*g,E=s+Math.sin(_)*g;v===0?i.moveTo(x,E):i.lineTo(x,E)}i.closePath()};i.save(),i.shadowColor="rgba(190, 225, 255, 0.95)",i.shadowBlur=22,c(256*.27,256*.115,0),i.fillStyle="rgba(255, 252, 244, 0.98)",i.fill(),i.restore(),i.save(),i.globalCompositeOperation="lighter",c(256*.19,256*.075,0),i.fillStyle="rgba(255, 255, 255, 0.95)",i.fill(),i.restore();const h=new rc(t);return h.colorSpace=Bn,h.needsUpdate=!0,h}function q3(){const t=document.createElement("canvas");t.width=t.height=512;const i=t.getContext("2d"),s=512/2;i.translate(s,s);const l=i.createRadialGradient(0,0,0,0,0,s);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.18,"rgba(220,242,255,0.55)"),l.addColorStop(.5,"rgba(140,200,255,0.12)"),l.addColorStop(1,"rgba(100,160,255,0)"),i.fillStyle=l,i.fillRect(-s,-s,512,512),i.strokeStyle="rgba(238, 250, 255, 0.96)",i.lineCap="round",i.shadowColor="rgba(160, 220, 255, 0.9)",i.shadowBlur=18;const c=(d,p,m)=>{i.lineWidth=p,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-d),i.stroke();const v=[.34,.55,.76];for(const g of v){const _=-d*g,x=d*(.34-g*.18);i.lineWidth=Math.max(2,p*(1-g*.55));for(const E of[-1,1])i.beginPath(),i.moveTo(0,_),i.lineTo(E*x,_-x*.72),i.stroke()}i.beginPath(),i.arc(0,-d,m,0,Math.PI*2),i.fillStyle="rgba(255,255,255,0.9)",i.fill()};for(let d=0;d<6;d++)i.save(),i.rotate(Math.PI*2*d/6),c(210,13,5),i.restore();i.shadowBlur=10;for(let d=0;d<6;d++)i.save(),i.rotate(Math.PI*2*d/6+Math.PI/6),i.strokeStyle="rgba(210, 235, 255, 0.7)",c(120,6,3),i.restore();i.setTransform(1,0,0,1,0,0);const h=new rc(t);return h.colorSpace=Bn,h.minFilter=Hn,h.magFilter=Hn,h.generateMipmaps=!1,h.needsUpdate=!0,h}function Z3(){const t=document.createElement("canvas");t.width=t.height=512;const i=t.getContext("2d"),s=[[.35,.42,.36,"rgba(92, 72, 220, 0.42)"],[.62,.36,.3,"rgba(60, 130, 235, 0.36)"],[.55,.62,.34,"rgba(150, 70, 220, 0.30)"],[.24,.62,.26,"rgba(60, 190, 220, 0.24)"],[.78,.58,.24,"rgba(120, 90, 240, 0.24)"]];for(const[c,h,d,p]of s){const m=i.createRadialGradient(c*512,h*512,0,c*512,h*512,d*512);m.addColorStop(0,p),m.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=m,i.fillRect(0,0,512,512)}const l=new rc(t);return l.colorSpace=Bn,l.minFilter=Hn,l.magFilter=Hn,l.generateMipmaps=!1,l.needsUpdate=!0,l}const j3=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,K3=`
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
`,Q3=`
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
`,J3=`
  varying vec3 vColor;
  varying float vA;
  void main() {
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    float a = exp(-d * d * 7.0);
    gl_FragColor = vec4(vColor, a * vA * 0.9);
  }
`,$3=`
  uniform float uTime;
  uniform float uStart;
  uniform float uLife;
  attribute vec3 aDir;
  attribute float aSpeed;
  attribute float aDelay;
  attribute float aEnd;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vA;
  void main() {
    float age = clamp((uTime - uStart - aDelay) / uLife, 0.0, 1.0);
    float ease = 1.0 - pow(1.0 - age, 3.0);
    float tail = mix(0.35, 1.0, aEnd);
    vec3 p = aDir * aSpeed * ease * tail;
    p.y -= age * age * 0.5;
    vec4 mv = modelViewMatrix * vec4(p + vec3(0.0, 1.5, 1.4), 1.0);
    gl_Position = projectionMatrix * mv;
    vColor = aColor;
    vA = smoothstep(0.0, 0.06, age) * (1.0 - smoothstep(0.5, 1.0, age));
  }
`,tC=`
  varying vec3 vColor;
  varying float vA;
  void main() {
    gl_FragColor = vec4(vColor, vA * 0.85);
  }
`;function eC(){const r=new Sa,t=W=>Math.min(1,Math.max(0,W)),i=W=>1-Math.pow(1-W,3),s=(W,_t,vt)=>{const wt=t((vt-W)/(_t-W));return wt*wt*(3-2*wt)},l=Z3(),c=[],h=[],d=[[-3,4.5,-15,38,22],[5,1,-18,28,17]];for(const[W,_t,vt,wt,jt]of d){const St=new rs({map:l,transparent:!0,depthWrite:!1,blending:kn,opacity:0}),Nt=new Xs(St);Nt.position.set(W,_t,vt),Nt.scale.set(wt,jt,1),r.add(Nt),h.push(Nt),c.push(St)}const p=q3(),m=new rs({map:p,color:16777215,transparent:!0,depthWrite:!1,blending:kn,opacity:0}),v=new Xs(m);v.position.set(0,1.6,1.6),v.scale.setScalar(.2),r.add(v);const g=[],_=64;for(let W=0;W<_;W++){const _t=new rs({map:p,transparent:!0,depthWrite:!1,blending:kn,opacity:0}),vt=new Xs(_t);vt.position.set(0,0,-4),r.add(vt),g.push({sprite:vt,mat:_t,angle:W/_*Math.PI*2+Math.random()*.5,radius:3.6+Math.random()*7.6,baseY:-2.2+Math.random()*8.2,speed:.1+Math.random()*.3,phase:Math.random()*Math.PI*2,size:.36+Math.random()*1})}const x=2600,E=new Float32Array(x*3),T=new Float32Array(x*3),y=new Float32Array(x),M=new Float32Array(x),w=new Float32Array(x),L=new Float32Array(x*3);for(let W=0;W<x;W++){const _t=Math.random()*Math.PI*2,vt=(Math.random()-.35)*Math.PI*.9,wt=Math.cos(_t)*Math.cos(vt),jt=Math.sin(vt),St=Math.sin(_t)*Math.cos(vt)*.55;T[W*3]=wt,T[W*3+1]=jt,T[W*3+2]=St,y[W]=1.5+Math.random()*4.2,M[W]=Math.random()*.65,w[W]=1.3+Math.random()*2.6;const Nt=Math.random();L[W*3]=1,L[W*3+1]=.86+.14*Nt,L[W*3+2]=.55+.45*Nt}const D=new En;D.setAttribute("position",new Re(E,3)),D.setAttribute("aDir",new Re(T,3)),D.setAttribute("aSpeed",new Re(y,1)),D.setAttribute("aDelay",new Re(M,1)),D.setAttribute("aSize",new Re(w,1)),D.setAttribute("aColor",new Re(L,3));const I=new pn({uniforms:{uTime:{value:0},uPixelRatio:{value:window.devicePixelRatio||1},uStart:{value:5.3}},vertexShader:Q3,fragmentShader:J3,transparent:!0,depthWrite:!1,blending:kn}),O=new Tr(D,I);O.frustumCulled=!1,r.add(O);const b=260,U=new Float32Array(b*2*3),X=new Float32Array(b*2*3),B=new Float32Array(b*2),k=new Float32Array(b*2),K=new Float32Array(b*2),ct=new Float32Array(b*2*3);for(let W=0;W<b;W++){const _t=Math.random()*Math.PI*2,vt=(Math.random()-.5)*1.15,wt=Math.cos(_t)*Math.cos(vt),jt=Math.sin(vt),St=Math.sin(_t)*Math.cos(vt)*.55,Nt=1.3+Math.random()*3.8,ie=Math.random()*.55,Ut=Math.random(),pe=.72+.28*Ut,ce=.22+.42*Ut,Me=1;for(let $t=0;$t<2;$t++){const ge=W*2+$t;X[ge*3]=wt,X[ge*3+1]=jt,X[ge*3+2]=St,B[ge]=Nt,k[ge]=ie,K[ge]=$t,ct[ge*3]=pe,ct[ge*3+1]=ce,ct[ge*3+2]=Me}}const F=new En;F.setAttribute("position",new Re(U,3)),F.setAttribute("aDir",new Re(X,3)),F.setAttribute("aSpeed",new Re(B,1)),F.setAttribute("aDelay",new Re(k,1)),F.setAttribute("aEnd",new Re(K,1)),F.setAttribute("aColor",new Re(ct,3));const st=new pn({uniforms:{uTime:{value:0},uStart:{value:6.05},uLife:{value:2.7}},vertexShader:$3,fragmentShader:tC,transparent:!0,depthWrite:!1,blending:kn}),Z=new UE(F,st);Z.frustumCulled=!1,r.add(Z);const V=new rs({map:l,color:new ye(.86,.36,1),transparent:!0,depthWrite:!1,blending:kn,opacity:0}),at=new Xs(V);at.position.set(0,1.5,.8),at.scale.set(15,11,1),r.add(at);const $=new cs(17,17,1,1),et=new pn({uniforms:{uTime:{value:0},uAlpha:{value:.8},uRipple:{value:0}},vertexShader:j3,fragmentShader:K3,transparent:!0,depthWrite:!1,side:di,blending:kn}),Mt=new oi($,et);Mt.rotation.x=-Math.PI/2,Mt.position.set(0,-3.86,.2),r.add(Mt);const bt=new jm(.94,1,84),Vt=[],N=[];for(let W=0;W<7;W++){const _t=new Vo({color:W%2===0?12577023:16769184,transparent:!0,opacity:0,depthWrite:!1,side:di,blending:kn}),vt=new oi(bt,_t);vt.rotation.x=-Math.PI/2,vt.position.set(0,-3.83,.3),vt.visible=!1,r.add(vt),Vt.push(vt),N.push(_t)}return{group:r,update:(W,_t)=>{if(et.uniforms.uTime.value=W,I.uniforms.uTime.value=W,I.uniforms.uPixelRatio.value=window.devicePixelRatio||1,st.uniforms.uTime.value=W,!(_t&&W<16.5)){v.visible=!1;for(const Ut of Vt)Ut.visible=!1;O.visible=!1,Z.visible=!1,at.visible=!1,V.opacity=0;for(const Ut of h)Ut.visible=!1;for(const Ut of g)Ut.sprite.visible=!1;et.uniforms.uRipple.value=0,et.uniforms.uAlpha.value=.5;return}const wt=s(0,2.2,W)*(1-s(9,12.5,W));for(let Ut=0;Ut<h.length;Ut++)h[Ut].visible=wt>.003,c[Ut].opacity=wt*(Ut===0?.8:.55),c[Ut].rotation=W*(Ut===0?.02:-.015);const jt=t(W/.8)*(1-t((W-5.1)/.8));if(v.visible=jt>.002,v.visible){const Ut=i(t(W/3.2)),pe=1+.045*Math.sin(W*3.6);v.scale.setScalar((.25+5.2*Ut)*pe),m.opacity=jt,m.rotation=W*.32;const ce=t((W-3.8)/1.6);m.color.setRGB(1,1-.1*ce,1-.38*ce)}const St=s(.3,1.6,W)*(1-s(13.4,16.2,W));for(const Ut of g){if(Ut.sprite.visible=St>.003,!Ut.sprite.visible)continue;const pe=Ut.angle+W*Ut.speed;Ut.sprite.position.set(Math.cos(pe)*Ut.radius,Ut.baseY+Math.sin(W*.5+Ut.phase)*.7,Math.sin(pe)*Ut.radius*.45-2.5),Ut.sprite.scale.setScalar(Ut.size*(.8+.2*Math.sin(W+Ut.phase))),Ut.mat.opacity=St*(.42+.26*Math.sin(W*1.7+Ut.phase)),Ut.mat.rotation=W*.25*(Ut.phase%2===0?1:-1)}O.visible=W>5.25&&W<9.8,Z.visible=W>5.95&&W<9.15;const Nt=s(5.9,6.6,W)*(1-s(8.1,9.2,W));at.visible=Nt>.003,V.opacity=Nt*.72,V.rotation=W*.12;const ie=s(5.4,6.4,W)*(1-s(10.2,11.6,W));et.uniforms.uRipple.value=ie,et.uniforms.uAlpha.value=.6+.5*ie;for(let Ut=0;Ut<Vt.length;Ut++){const pe=W-5.5-Ut*.28,ce=2.1;if(pe<0||W>11.6){Vt[Ut].visible=!1;continue}const Me=pe%ce/ce,$t=t((11.6-W)/1.1),ge=Math.pow(1-Me,2)*.72*$t;if(ge<=.003){Vt[Ut].visible=!1;continue}Vt[Ut].visible=!0,Vt[Ut].scale.setScalar(.8+Me*8.4),N[Ut].opacity=ge}},dispose:()=>{p.dispose(),l.dispose(),m.dispose();for(const W of c)W.dispose();for(const W of g)W.mat.dispose();D.dispose(),I.dispose(),F.dispose(),st.dispose(),V.dispose(),$.dispose(),et.dispose(),bt.dispose();for(const W of N)W.dispose()}}}const nC=`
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
`,iC=`
  varying vec3 vColor;
  varying float vA;
  void main() {
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    float a = exp(-d * d * 8.0);
    gl_FragColor = vec4(vColor * 1.55, a * vA);
  }
`;function aC(){const r=new Sa,t=[{origin:[-7.8,3.3,-2.5],start:.2,color:[1,.8,.42],speed:3.5,count:180},{origin:[7.8,2.9,-2.8],start:.8,color:[1,.5,.66],speed:3.1,count:180},{origin:[-4.8,5.8,-4.5],start:1.4,color:[.55,.88,1],speed:3.3,count:170},{origin:[5.4,5.2,-4.5],start:2,color:[1,.9,.72],speed:3.4,count:170},{origin:[.2,6.6,-5.5],start:2.6,color:[.72,.66,1],speed:3.1,count:170},{origin:[-6.2,1.6,-3.5],start:3.2,color:[1,.66,.36],speed:2.9,count:160},{origin:[6.4,1.6,-3.5],start:3.8,color:[.6,1,.84],speed:2.9,count:160},{origin:[-2.4,7.2,-6.5],start:4.4,color:[.82,.72,1],speed:3.2,count:160},{origin:[2.4,7.2,-6.5],start:5,color:[1,.68,.8],speed:3.2,count:160}],i=t.reduce((T,y)=>T+y.count,0),s=new Float32Array(i*3),l=new Float32Array(i*3),c=new Float32Array(i*3),h=new Float32Array(i*3),d=new Float32Array(i),p=new Float32Array(i),m=new Float32Array(i),v=new Float32Array(i);let g=0;for(const T of t)for(let y=0;y<T.count;y++){l[g*3]=T.origin[0],l[g*3+1]=T.origin[1],l[g*3+2]=T.origin[2];const M=Math.random()*Math.PI*2,w=Math.acos(2*Math.random()-1);c[g*3]=Math.sin(w)*Math.cos(M),c[g*3+1]=Math.cos(w)*.85,c[g*3+2]=Math.sin(w)*Math.sin(M)*.6;const L=.75+Math.random()*.45;h[g*3]=T.color[0]*L,h[g*3+1]=T.color[1]*L,h[g*3+2]=T.color[2]*L,d[g]=T.speed*(.75+Math.random()*.5),p[g]=T.start,m[g]=2.2+Math.random()*2.8,v[g]=Math.random(),g++}const _=new En;_.setAttribute("position",new Re(s,3)),_.setAttribute("aOrigin",new Re(l,3)),_.setAttribute("aDir",new Re(c,3)),_.setAttribute("aColor",new Re(h,3)),_.setAttribute("aSpeed",new Re(d,1)),_.setAttribute("aStart",new Re(p,1)),_.setAttribute("aSize",new Re(m,1)),_.setAttribute("aSeed",new Re(v,1));const x=new pn({uniforms:{uTime:{value:0},uPixelRatio:{value:window.devicePixelRatio||1}},vertexShader:nC,fragmentShader:iC,transparent:!0,depthWrite:!1,blending:kn}),E=new Tr(_,x);return E.frustumCulled=!1,r.add(E),{group:r,update:(T,y)=>{x.uniforms.uTime.value=T,x.uniforms.uPixelRatio.value=y},dispose:()=>{_.dispose(),x.dispose()}}}const RS=256;function sC(r){const t=document.createElement("canvas");t.width=t.height=RS;const i=t.getContext("2d"),s=RS,l=s*.5,c=s*.52,h=s*.36,d=i.createRadialGradient(l,c,0,l,c,s*.44);d.addColorStop(0,"rgba(255,210,130,0.26)"),d.addColorStop(.5,"rgba(255,180,90,0.1)"),d.addColorStop(1,"rgba(255,180,90,0)"),i.fillStyle=d,i.fillRect(0,0,s,s);const p=["#b8323f","#2f6fb8","#2f8a5f","#8b47b5"],m=p[r%p.length],v=s*.2,g=s*.38,_=s*.6,x=s*.42,E=i.createLinearGradient(v,g,v+_,g+x);return E.addColorStop(0,"rgba(255,255,255,0.28)"),E.addColorStop(.4,m),E.addColorStop(1,"rgba(0,0,0,0.35)"),i.fillStyle=E,i.beginPath(),i.roundRect(v,g,_,x,s*.05),i.fill(),i.fillStyle=m,i.beginPath(),i.roundRect(v-s*.03,g-s*.1,_+s*.06,s*.14,s*.03),i.fill(),i.fillStyle="#ffd98a",i.fillRect(s*.46,g-s*.1,s*.08,x+s*.1),i.fillRect(v,g+s*.02,_,s*.06),i.strokeStyle="#ffd98a",i.lineWidth=s*.045,i.beginPath(),i.ellipse(s*.39,g-s*.13,s*.1,s*.06,-.5,0,Math.PI*2),i.stroke(),i.beginPath(),i.ellipse(s*.61,g-s*.13,s*.1,s*.06,.5,0,Math.PI*2),i.stroke(),i.fillStyle="rgba(10,16,36,0.78)",i.beginPath(),i.arc(l,c+s*.02,h*.36,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255,220,150,0.9)",i.lineWidth=s*.025,i.stroke(),i.fillStyle="#ffe6ad",i.font=`bold ${Math.round(s*.26)}px Georgia, serif`,i.textAlign="center",i.textBaseline="middle",i.fillText("?",l,c+s*.03),t}function rC(){const r=[],t=[];for(let l=0;l<4;l++){const c=new rc(sC(l));c.colorSpace=Bn,c.needsUpdate=!0,t.push(c)}const i=16,s=Math.PI*.95;for(let l=0;l<i;l++){const c=-s/2+l/(i-1)*s+.15,h=6+l%3*.6,d=Math.sin(c)*h,p=Math.cos(c)*h*.84,m=-1.3+l*.6180339%1*4,v=.3+l%3*.03,g=new rs({map:t[l%t.length],transparent:!0,depthWrite:!1,blending:Er}),_=new Xs(g);_.position.set(d,m,p),_.scale.setScalar(v),r.push({id:l,sprite:_,material:g,baseY:m,baseScale:v,phase:l*1.31,opened:!1,pulse:0})}return r}function oC(r,t,i,s=1){for(const l of r){l.sprite.position.y=l.baseY+Math.sin(t*1.1+l.phase)*.08,l.pulse=Math.max(0,l.pulse-i*2.2);const c=l.baseScale*(1+l.pulse*.35)*(l.opened?1.08:1);l.sprite.scale.setScalar(c),l.material.opacity=(.76+.08*Math.sin(t*1.6+l.phase))*s,l.sprite.visible=s>.01}}function lC(r){for(const t of r){const i=t.material.map;t.material.dispose(),i?.dispose()}}const cC=new J(0,.4,15.5);class zo{renderer;scene;camera;controls;composer;bloom;clock=new VE;slots=[];raf=0;starsMat;starsObj=null;snowMat;halo;focusedId=null;fpsCb;disposed=!1;handZoom=null;camTarget=null;sceneId="free";decor=null;props=[];propsFade=1;blindBoxes=[];worldscape=null;ribbon=null;introFx=null;fireworks=null;star=null;introT=0;introEnabled=!new URLSearchParams(window.location.search).get("intro")?.includes("0");introOn=!1;stage=new Sa;cleanScene=new zx;swayNx=0;swayNy=0;embed=.55;worldPos=new J;pointerNdc=null;pointerLocal=new J;pointerWorld=new J;pointerRay=new sc;pointerPlane=new Oa;camDir=new J;slotWorld=new J;boxScreen=new J;origin=new J(0,0,0);constructor(t,i={}){this.fpsCb=i.onFps,this.renderer=new zR({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Uf,this.renderer.toneMappingExposure=.92,this.renderer.outputColorSpace=Bn,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setClearColor(0,0),this.scene=new zx,this.scene.add(this.stage),this.camera=new _a(45,window.innerWidth/window.innerHeight,.1,240),this.camera.position.copy(cC),this.controls=new BR(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.rotateSpeed=.55,this.controls.zoomSpeed=.7,this.controls.panSpeed=.5,this.controls.minDistance=6,this.controls.maxDistance=60,this.controls.autoRotateSpeed=.12,this.controls.addEventListener("start",this.onInteractStart),this.controls.addEventListener("end",this.onInteractEnd),this.controls.saveState(),this.onInteractEnd(),this.composer=new i3(this.renderer),this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.composer.setSize(window.innerWidth,window.innerHeight),this.composer.addPass(new a3(this.scene,this.camera)),this.bloom=new Wo(new oe(window.innerWidth,window.innerHeight),zo.isMobile()?.22:.3,.52,1),this.composer.addPass(this.bloom),this.composer.addPass(new r3),this.halo=this.makeHalo(),this.scene.add(this.halo);const s=this.makeStars();this.starsMat=s.mat,this.starsObj=s.points,this.scene.add(s.points);const l=this.makeSnow();this.snowMat=l.mat,this.scene.add(l.points),window.addEventListener("resize",this.onResize),this.setScene("free"),this.tick()}get currentScene(){return this.sceneId}startIntro(){!this.introEnabled||this.introOn||!this.ribbon||(this.introOn=!0,this.introT=0)}setScene(t){this.sceneId=t,this.buildDecor(t),this.layout();const i=x3.find(s=>s.id===t)?.camera;i&&(this.camTarget=i,window.setTimeout(()=>{this.camTarget=null},1600))}buildDecor(t){for(const h of this.blindBoxes)this.stage.remove(h.sprite),h.material.dispose(),h.material.map?.dispose();if(this.blindBoxes=[],t==="tree"){this.blindBoxes=rC();for(const h of this.blindBoxes)this.stage.add(h.sprite)}for(const h of this.props)this.stage.remove(h.sprite),h.sprite.material.dispose();if(this.props=[],t==="tree"){this.props=U3(zo.isMobile()?18:32);for(const h of this.props)this.stage.add(h.sprite);this.propsFade=this.introOn?0:1}if(this.introFx&&(this.stage.remove(this.introFx.group),this.introFx.dispose(),this.introFx=null),this.ribbon&&(this.stage.remove(this.ribbon.points),this.ribbon.dispose(),this.ribbon=null),this.star&&(this.stage.remove(this.star),this.star.material.map?.dispose(),this.star.material.dispose(),this.star=null),t==="tree"){const h=W3(zo.isMobile()?3e3:6e3);this.stage.add(h.points),this.ribbon=h;const d=Y3(),p=new rs({map:d,color:16777215,transparent:!0,depthWrite:!1,blending:kn}),m=new Xs(p);m.position.set(0,.55,0),m.scale.setScalar(1.5),this.stage.add(m),this.star=m,this.introT=0,this.introFx=eC(),this.stage.add(this.introFx.group)}if(this.worldscape){this.stage.remove(this.worldscape.aurora.group),this.stage.remove(this.worldscape.mountains.group),this.stage.remove(this.worldscape.ground.mesh);const h=d=>{d.traverse(p=>{const m=p;m.geometry?.dispose(),m.material&&m.material.dispose()})};h(this.worldscape.aurora.group),h(this.worldscape.mountains.group),this.worldscape.ground.mesh.geometry.dispose(),this.worldscape.ground.mesh.material.dispose(),this.worldscape=null}if(this.fireworks&&(this.stage.remove(this.fireworks.group),this.fireworks.dispose(),this.fireworks=null),t==="tree"){const h=I3(),d=B3(),p=V3();this.stage.add(p.mesh),this.stage.add(d.group),this.stage.add(h.group),this.worldscape={aurora:h,mountains:d,ground:p},this.fireworks=aC(),this.stage.add(this.fireworks.group)}this.decor&&(this.stage.remove(this.decor.points),this.decor.points.geometry.dispose(),this.decor.mat.dispose(),this.decor=null);const i=w3(t),s=new En;s.setAttribute("position",new Re(i.positions,3)),s.setAttribute("aColor",new Re(i.colors,3)),s.setAttribute("aSize",new Re(i.sizes,1)),s.setAttribute("aRand",new Re(i.seeds,1));const l=new pn({uniforms:{uTime:{value:0},uPixelRatio:{value:this.renderer.getPixelRatio()},uFade:{value:t==="tree"&&this.introOn?0:1},uPointer:{value:new J(999,999,999)},uPointerOn:{value:0},uPush:{value:.95},uBuild:{value:1}},vertexShader:m3,fragmentShader:g3,transparent:!0,depthWrite:!1,blending:kn}),c=new Tr(s,l);c.frustumCulled=!1,this.stage.add(c),this.decor={points:c,mat:l}}sync(t){const i=new Map(t.map(l=>[l.id,l.photo]));for(const l of[...this.slots])i.has(l.id)&&i.get(l.id)===l.photo||(this.stage.remove(l.photo.object),this.cleanScene.remove(l.photo.cleanMesh),l.photo.dispose(),this.slots=this.slots.filter(h=>h!==l));for(const l of t)this.slots.some(c=>c.id===l.id&&c.photo===l.photo)||(this.stage.add(l.photo.object),this.cleanScene.add(l.photo.cleanMesh),l.photo.mix<=.001&&l.photo.animateMix(1,1.6,Yo),this.slots.push({id:l.id,photo:l.photo,pos:new J(0,0,0),targetPos:new J(0,0,0),scale:.6,targetScale:1,targetOpacity:1,yaw:0,targetYaw:0,pitch:0,targetPitch:0,curveR:0,targetCurveR:0}));const s=new Map(t.map((l,c)=>[l.id,c]));this.slots.sort((l,c)=>(s.get(l.id)??0)-(s.get(c.id)??0)),this.layout()}layout(){const t=this.slots.length;if(!t)return;const i=this.focusedId?this.slots.findIndex(s=>s.id===this.focusedId):-1;if(i>=0){this.slots.forEach((s,l)=>{l===i?(s.targetPos.copy(s.pos),s.targetPos.z+=1.1,s.targetScale=Math.max(.85,s.scale*1.7),s.targetOpacity=1,s.targetCurveR=0,s.targetYaw=0,s.targetPitch=0):(s.targetPos.copy(s.pos),s.targetPos.multiplyScalar(1.12),s.targetScale=s.scale*.92,s.targetOpacity=.22)});return}this.slots.forEach((s,l)=>{const c=M3(this.sceneId,l,t),d=this.sceneId==="tree"||this.sceneId==="planet"?1.05-this.embed*.5:1;s.targetPos.set(c.x*d,c.y,c.z*d),s.targetScale=c.scale,s.targetOpacity=1,s.targetYaw=c.yaw,s.targetPitch=c.pitch,s.targetCurveR=c.curveR})}setEmbed(t){this.embed=Math.max(0,Math.min(1,t)),this.layout()}setHandSway(t,i){this.swayNx=Math.max(-1,Math.min(1,t)),this.swayNy=Math.max(-1,Math.min(1,i))}rotateBy(t){if(!Number.isFinite(t)||Math.abs(t)<1e-5)return;this.controls.autoRotate=!1;const i=new J().subVectors(this.camera.position,this.controls.target),s=new Cm().setFromVector3(i);s.theta-=t,i.setFromSpherical(s),this.camera.position.copy(this.controls.target).add(i),this.camera.lookAt(this.controls.target),this.controls.update()}setPointerNdc(t,i=0){if(t===null||!Number.isFinite(t)||!Number.isFinite(i)){this.pointerNdc=null;return}this.pointerNdc||(this.pointerNdc=new oe),this.pointerNdc.set(t,i)}focus(t){this.focusedId=t,this.layout(),this.slots.forEach(i=>{const s=t?i.id===t:!0;i.photo.animateMix(s?1:0,1.2)}),t?this.controls.autoRotate=!1:this.onInteractEnd()}gatherAll(){this.slots.forEach(t=>{t.photo.setTurbulence(.28),t.photo.animateMix(1,1.15)})}scatterAll(){this.slots.forEach(t=>{t.photo.setTurbulence(.95),t.photo.animateMix(0,1.1,AS)})}reformAll(){this.slots.forEach((t,i)=>{t.photo.setTurbulence(1.15),t.photo.animateMix(0,.42,AS),window.setTimeout(()=>{t.photo.setTurbulence(.28),t.photo.animateMix(1,1.3,Yo)},360+i*40)})}resetView(){this.controls.reset()}setHandZoom(t){this.handZoom=t}nearestSlot(t,i,s=.22){const l=new J;let c=null,h=s;for(const d of this.slots){if(d.photo.object.getWorldPosition(this.worldPos),l.copy(this.worldPos).project(this.camera),l.z>1)continue;const p=l.x*.5+.5,m=-l.y*.5+.5,v=Math.hypot(t-p,i-m);v<h&&(h=v,c=d.id)}return c}pickAt(t,i,s=1.25){const l=new J,c=this.camera.fov*Math.PI/180,h=Math.tan(c/2),d=this.camera.aspect||1;let p=null,m=1/0;for(const v of this.slots){v.photo.object.getWorldPosition(this.worldPos);const _=-l.copy(this.worldPos).applyMatrix4(this.camera.matrixWorldInverse).z;if(_<=.1)continue;l.copy(this.worldPos).project(this.camera);const x=l.x*.5+.5,E=-l.y*.5+.5,T=Io*v.scale/2/(_*h),y=v.photo.planeWidth*v.scale/2/(_*h*d),M=Math.abs(t-x),w=Math.abs(i-E);M<=y*s&&w<=T*s&&_<m&&(m=_,p=v.id)}return p}pickBox(t,i,s=1){if(this.sceneId!=="tree")return null;let l=null,c=1/0;const h=42*s;for(const d of this.blindBoxes){if(d.sprite.getWorldPosition(this.worldPos),this.boxScreen.copy(this.worldPos).project(this.camera),this.boxScreen.z>1)continue;const p=(this.boxScreen.x*.5+.5)*window.innerWidth,m=(-this.boxScreen.y*.5+.5)*window.innerHeight,v=Math.hypot(p-t*window.innerWidth,m-i*window.innerHeight);v<h&&v<c&&(c=v,l=d.id)}return l}openBox(t){const i=this.blindBoxes.find(s=>s.id===t);i&&(i.opened=!0,i.pulse=1)}async capture(){const t=this.scene.background;this.scene.background=new ye(395796),this.composer.render(),this.renderCleanPhotos();const i=this.renderer.domElement,s=await new Promise(l=>{if(typeof i.toBlob!="function"){l(null);return}i.toBlob(c=>l(c),"image/png")});return this.scene.background=t,s}get decorParticles(){return this.decor?this.decor.points.geometry.getAttribute("position").count:0}get slotCount(){return this.slots.length}get slotDebug(){const t=new J;return this.slots.map(i=>(i.photo.object.getWorldPosition(this.worldPos),t.copy(this.worldPos).project(this.camera),{id:i.id.slice(0,4),x:+this.worldPos.x.toFixed(2),y:+this.worldPos.y.toFixed(2),z:+this.worldPos.z.toFixed(2),scale:+i.scale.toFixed(2),op:+i.photo.opacity.toFixed(2),sx:Math.round((t.x*.5+.5)*window.innerWidth),sy:Math.round((-t.y*.5+.5)*window.innerHeight)}))}makeHalo(){const t=document.createElement("canvas");t.width=t.height=256;const i=t.getContext("2d"),s=i.createRadialGradient(128,128,0,128,128,128);s.addColorStop(0,"rgba(190, 210, 255, .55)"),s.addColorStop(.38,"rgba(130, 160, 255, .18)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=s,i.fillRect(0,0,256,256);const l=new rc(t);l.colorSpace=Bn;const c=new Xs(new rs({map:l,transparent:!0,depthWrite:!1,blending:kn,opacity:.5}));return c.scale.set(16,16,1),c.position.z=-1.6,c}makeStars(){const i=new Float32Array(7200),s=new Float32Array(2400*3),l=new Float32Array(2400),c=new Float32Array(2400),h=new ye;for(let v=0;v<2400;v++){const g=26+Math.random()*46,_=Math.random()*Math.PI*2,x=Math.acos(2*Math.random()-1);i[v*3]=g*Math.sin(x)*Math.cos(_),i[v*3+1]=g*Math.cos(x)*.8,i[v*3+2]=g*Math.sin(x)*Math.sin(_)-12;const E=Math.random()<.14;h.setHSL(E?.09:.6,E?.55:.35,.75+Math.random()*.2),s[v*3]=h.r,s[v*3+1]=h.g,s[v*3+2]=h.b,l[v]=.6+Math.random()*1.5,c[v]=Math.random()}const d=new En;d.setAttribute("position",new Re(i,3)),d.setAttribute("aColor",new Re(s,3)),d.setAttribute("aSize",new Re(l,1)),d.setAttribute("aRand",new Re(c,1));const p=new pn({uniforms:{uTime:{value:0},uPixelRatio:{value:this.renderer.getPixelRatio()}},vertexShader:d3,fragmentShader:p3,transparent:!0,depthWrite:!1,blending:kn}),m=new Tr(d,p);return m.frustumCulled=!1,{points:m,mat:p}}makeSnow(){const i=new Float32Array(4200),s=new Float32Array(1400),l=new Float32Array(1400);for(let p=0;p<1400;p++)i[p*3]=(Math.random()-.5)*34,i[p*3+1]=(Math.random()-.5)*22,i[p*3+2]=(Math.random()-.5)*20+2,s[p]=Math.random(),l[p]=.7+Math.random()*1.6;const c=new En;c.setAttribute("position",new Re(i,3)),c.setAttribute("aSeed",new Re(s,1)),c.setAttribute("aSize",new Re(l,1));const h=new pn({uniforms:{uTime:{value:0},uPixelRatio:{value:this.renderer.getPixelRatio()}},vertexShader:v3,fragmentShader:_3,transparent:!0,depthWrite:!1,blending:kn}),d=new Tr(c,h);return d.frustumCulled=!1,{points:d,mat:h}}targetPixelRatio(){const t=window.devicePixelRatio||1,i=zo.isMobile()?1.5:2;return this.quality>=2?Math.min(t,i):this.quality===1?Math.min(t,Math.min(i,1.5)):Math.min(t,1.25)}onResize=()=>{const t=window.innerWidth,i=window.innerHeight;this.camera.aspect=t/i,this.camera.updateProjectionMatrix();const s=this.targetPixelRatio();this.renderer.setPixelRatio(s),this.renderer.setSize(t,i),this.composer.setPixelRatio(s),this.composer.setSize(t,i);const l=this.renderer.getPixelRatio();this.starsMat.uniforms.uPixelRatio.value=l,this.snowMat.uniforms.uPixelRatio.value=l,this.decor&&(this.decor.mat.uniforms.uPixelRatio.value=l)};tick=()=>{if(this.disposed)return;this.raf=requestAnimationFrame(this.tick);const t=Math.min(this.clock.getDelta(),.05),i=this.clock.elapsedTime;this.starsMat.uniforms.uTime.value=i,this.snowMat.uniforms.uTime.value=i,this.worldscape&&(this.worldscape.aurora.uniforms.uTime.value=i,this.worldscape.ground.uniforms.uTime.value=i),this.fireworks&&this.fireworks.update(i,this.renderer.getPixelRatio()),this.ribbon&&this.introOn&&(this.introT+=t);const s=this.introT,l=this.ribbon&&this.introOn?Math.min(1,Math.max(0,(s-13.8)/1.6)):1,c=Math.min(1,Math.max(0,(s-11)/3.6)),h=this.ribbon&&this.introOn?c*c*(3-2*c):1;if(this.introFx&&this.introFx.update(s,this.introOn),this.ribbon){const x=s,E=this.ribbon.mat.uniforms;E.uTime.value=i;const T=x>15.8?.78:1;if(!this.introOn)E.uUnroll.value=1,E.uAlpha.value=.72;else{const y=Math.min(1,Math.max(0,(x-9)/3.4));E.uUnroll.value=y*y*(3-2*y),E.uAlpha.value=Math.min(1,Math.max(0,(x-8.6)/.9))*T}if(E.uSpin.value=x*.12,this.star)if(!this.introOn)this.star.position.y=4.7,this.star.scale.setScalar(2.4),this.star.material.opacity=1;else{const y=Math.min(1,Math.max(0,(x-10.8)/.9)),M=Math.min(1,Math.max(0,(x-11.4)/2.4)),w=M*M*(3-2*M);this.star.position.y=.55+(4.7-.55)*w;const L=1+.08*Math.sin(x*3.4);this.star.scale.setScalar((1.7+.7*(1-w))*y*L),this.star.material.opacity=y}}if(this.decor){this.decor.mat.uniforms.uTime.value=i,this.decor.mat.uniforms.uBuild.value=h;const x=this.focusedId?.15:1,E=this.decor.mat.uniforms.uFade;E.value+=(x-E.value)*Math.min(1,t*3),this.decor.points.visible=h>.005&&E.value>.005}if(this.props.length){let x=this.focusedId?.35:1;this.ribbon&&this.introOn&&s<14.2&&(x*=Math.min(1,Math.max(0,(s-12.4)/1.8))),this.ribbon&&this.introOn&&s<12.4?this.propsFade=0:this.propsFade+=(x-this.propsFade)*Math.min(1,t*3.2),L3(this.props,i,this.propsFade)}this.blindBoxes.length&&oC(this.blindBoxes,i,t,l);const d=Math.min(1,t*3.2);this.stage.rotation.y+=(this.swayNx*.26-this.stage.rotation.y)*d,this.stage.rotation.x+=(-this.swayNy*.16-this.stage.rotation.x)*d;const p=Math.min(1,t*3.4),m=new qs(0,0,0,"YXZ");let v=!1;this.pointerNdc&&(this.camera.getWorldDirection(this.camDir).normalize(),this.pointerRay.origin.copy(this.camera.position),this.pointerRay.direction.set(this.pointerNdc.x,this.pointerNdc.y,.5).unproject(this.camera).sub(this.camera.position).normalize(),v=!0);let g=!1;if(v){this.pointerPlane.setFromNormalAndCoplanarPoint(this.camDir,this.origin);const x=this.pointerRay.intersectPlane(this.pointerPlane,this.pointerWorld);x&&(this.pointerLocal.copy(x),this.stage.worldToLocal(this.pointerLocal),g=!0)}this.decor&&(this.decor.mat.uniforms.uPointer.value.copy(this.pointerLocal),this.decor.mat.uniforms.uPointerOn.value=g?1:0);for(const x of this.slots){x.photo.update(i),x.pos.lerp(x.targetPos,p),x.scale+=(x.targetScale-x.scale)*p;const E=x.photo.opacity+(x.targetOpacity-x.photo.opacity)*p;if(x.photo.setOpacity(E*l),x.photo.object.visible=l>.005,x.photo.yaw+=(x.targetYaw-x.photo.yaw)*p,x.photo.pitch+=(x.targetPitch-x.photo.pitch)*p,x.photo.curveR+=(x.targetCurveR-x.photo.curveR)*p,x.photo.setCurve(x.photo.curveR),x.photo.object.position.copy(x.pos),x.photo.object.scale.setScalar(x.scale),x.id===this.focusedId?(x.photo.object.quaternion.copy(this.camera.quaternion),x.photo.setFuse(0),x.photo.setFrame(1)):(this.sceneId==="tree"?x.photo.object.quaternion.copy(this.camera.quaternion):(m.set(x.photo.pitch,x.photo.yaw,0),x.photo.object.quaternion.setFromEuler(m)),x.photo.setFuse(.9),x.photo.setFrame(1)),v){x.photo.object.getWorldPosition(this.slotWorld),this.pointerPlane.setFromNormalAndCoplanarPoint(this.camDir,this.slotWorld);const T=this.pointerRay.intersectPlane(this.pointerPlane,this.pointerWorld);x.photo.setPointer(T)}else x.photo.setPointer(null)}this.halo.material.opacity=.42+.24*(this.slots[0]?.photo.mix??0);const _=this.camTarget??this.handZoom;if(_!==null){const x=this.camera.position.clone().sub(this.controls.target),E=x.length(),T=E+(_-E)*.09;this.camera.position.copy(this.controls.target).addScaledVector(x.normalize(),T)}if(this.controls.update(),this.composer.render(),this.renderCleanPhotos(),this.fpsCb){this.frames++;const x=performance.now();if(x-this.lastFpsAt>500){const E=Math.round(this.frames*1e3/(x-this.lastFpsAt));this.fpsCb(E),this.adaptQuality(E),this.frames=0,this.lastFpsAt=x}}};renderCleanPhotos(){let t=!1;for(const s of this.slots){const l=s.photo.cleanMesh,c=s.photo.photoStyle==="original"&&s.photo.object.visible&&s.photo.opacity>.005;if(l.visible=c,!c)continue;t=!0,s.photo.card.object.updateWorldMatrix(!0,!0),l.matrix.copy(s.photo.card.mesh.matrixWorld),l.matrixAutoUpdate=!1,l.matrixWorldNeedsUpdate=!1,l.matrixWorld.copy(l.matrix);const h=l.material;h.opacity=Math.min(1,Math.max(0,s.photo.opacity)),h.transparent=h.opacity<.999,h.depthWrite=!0}if(!t)return;this.cleanScene.updateMatrixWorld();const i=this.renderer.autoClear;this.renderer.autoClear=!1,this.renderer.clearDepth(),this.renderer.render(this.cleanScene,this.camera),this.renderer.autoClear=i}adaptQuality(t){if(t>=34){this.slowRounds=0;return}this.slowRounds++,!(this.slowRounds<2)&&(this.slowRounds=0,this.quality>0&&(this.quality--,this.bloom.strength=this.quality===1?.22:.16,this.onResize()))}frames=0;lastFpsAt=0;slowRounds=0;quality=2;static isMobile(){return typeof window>"u"?!1:(window.matchMedia?.("(pointer: coarse)").matches??!1)||window.innerWidth<820}idleTimer=0;drift=new URLSearchParams(window.location.search).get("drift")==="1";onInteractStart=()=>{this.controls.autoRotate=!1,window.clearTimeout(this.idleTimer)};onInteractEnd=()=>{window.clearTimeout(this.idleTimer),this.drift&&(this.idleTimer=window.setTimeout(()=>{!this.disposed&&!this.focusedId&&(this.controls.autoRotate=!0)},5e3))};dispose(){this.disposed=!0,cancelAnimationFrame(this.raf),window.removeEventListener("resize",this.onResize),window.clearTimeout(this.idleTimer),this.controls.removeEventListener("start",this.onInteractStart),this.controls.removeEventListener("end",this.onInteractEnd),this.controls.dispose(),this.decor&&(this.decor.points.geometry.dispose(),this.decor.mat.dispose(),this.decor=null),this.introFx&&(this.introFx.dispose(),this.introFx=null),this.fireworks&&(this.fireworks.dispose(),this.fireworks=null),this.worldscape&&(this.stage.remove(this.worldscape.aurora.group),this.stage.remove(this.worldscape.mountains.group),this.stage.remove(this.worldscape.ground.mesh),this.worldscape.aurora.group.traverse(t=>{const i=t;i.geometry?.dispose(),i.material&&i.material.dispose()}),this.worldscape.mountains.group.traverse(t=>{const i=t;i.geometry?.dispose(),i.material&&i.material.dispose()}),this.worldscape.ground.mesh.geometry.dispose(),this.worldscape.ground.mesh.material.dispose(),this.worldscape=null),lC(this.blindBoxes),this.blindBoxes=[],this.cleanScene.clear();for(const t of this.slots)t.photo.dispose();this.slots=[],this.composer.dispose(),this.renderer.dispose()}}const Oo=Math.PI*2;function Gs(r,t,i,s,l,c){const h=r.createRadialGradient(t,i,0,t,i,s);h.addColorStop(0,`rgba(${l},${c})`),h.addColorStop(.35,`rgba(${l},${c*.55})`),h.addColorStop(1,`rgba(${l},0)`),r.fillStyle=h,r.beginPath(),r.arc(t,i,s,0,Oo),r.fill()}function uC(r=640,t=860){const i=document.createElement("canvas");i.width=r,i.height=t;const s=i.getContext("2d");if(!s)throw new Error("无法创建画布");const l=r*.5,c=t*.865,h=t*.155,d=c+t*.01,p=r*.315,m=d-h,v=s.createLinearGradient(0,0,0,c);v.addColorStop(0,"#050a18"),v.addColorStop(.42,"#0b1430"),v.addColorStop(.78,"#16224c"),v.addColorStop(1,"#243566"),s.fillStyle=v,s.fillRect(0,0,r,c+2),s.globalCompositeOperation="lighter";for(let M=0;M<44;M++){const w=Math.random()*r,L=Math.random()*c*.96,D=8+Math.random()*46,I=Math.random(),O=I<.5?"255,196,126":I<.8?"150,192,255":"255,146,158";Gs(s,w,L,D,O,.1+Math.random()*.14)}for(let M=0;M<240;M++){const w=Math.random()*r,L=Math.random()*c*.92;s.globalAlpha=.1+Math.random()*.55,s.fillStyle=Math.random()<.22?"#ffe4ac":"#d7e4ff",s.beginPath(),s.arc(w,L,.3+Math.random()*1.5,0,Oo),s.fill()}s.globalAlpha=1;const g=s.createRadialGradient(l,t*.46,0,l,t*.46,r*.62);g.addColorStop(0,"rgba(255,206,140,.26)"),g.addColorStop(.42,"rgba(255,164,92,.1)"),g.addColorStop(1,"rgba(255,150,80,0)"),s.fillStyle=g,s.fillRect(0,0,r,c),s.globalCompositeOperation="source-over";const _=s.createLinearGradient(0,c-24,0,t);_.addColorStop(0,"#42618f"),_.addColorStop(.35,"#2b3c66"),_.addColorStop(1,"#111a30"),s.fillStyle=_,s.fillRect(0,c-24,r,t-c+24);for(let M=0;M<7;M++){const w=c+10+M*22,L=s.createLinearGradient(0,w-26,0,w+26);L.addColorStop(0,`rgba(150,180,235,${.05+M*.008})`),L.addColorStop(1,"rgba(120,150,210,0)"),s.fillStyle=L,s.beginPath(),s.ellipse(r*(.15+M*.13),w,r*.26,24,0,0,Oo),s.fill()}const x=s.createLinearGradient(0,h,0,d);x.addColorStop(0,"#2f9c6c"),x.addColorStop(.45,"#1c6e4e"),x.addColorStop(1,"#0b3326"),s.fillStyle=x,s.beginPath(),s.moveTo(l,h),s.quadraticCurveTo(l-p*.42,h+m*.46,l-p,d),s.lineTo(l+p,d),s.quadraticCurveTo(l+p*.42,h+m*.46,l,h),s.closePath(),s.fill(),s.fillStyle="#1a1108",s.fillRect(l-r*.035,d-8,r*.07,t*.055),s.globalCompositeOperation="lighter";for(let M=0;M<2600;M++){const w=Math.pow(Math.random(),.72),L=h+m*w,D=p*w*(.55+.45*Math.sqrt(w)),I=Math.random()*2-1,O=l+I*D,b=1-Math.min(1,Math.abs(I)*.85),X=Math.random()<.28?"150,225,196":"206,236,168";Gs(s,O,L,2.2+Math.random()*3.4,X,.12+b*.34+Math.random()*.1)}const E=3;for(let M=0;M<E;M++){const w=M/E*Oo,L=3.1;for(let D=0;D<=420;D++){const I=D/420;if(I<.035)continue;const O=I*L*Oo+w,b=h+m*I,U=p*I*.96,X=Math.cos(O);if(X<-.2)continue;const B=l+Math.sin(O)*U,k=(X+1)/2,K=D%9===0,ct=K?"255,248,220":"255,206,138";Gs(s,B,b,K?4.2+k*4.2:2.6,ct,(K?.85:.4)*(.4+k*.6))}}const T=["255,86,96","255,198,92","126,196,255","255,132,196","168,255,206"];for(let M=0;M<46;M++){const w=.12+Math.random()*.85,L=h+m*w,D=p*w*.82,I=l+(Math.random()*2-1)*D,O=T[Math.random()*T.length|0],b=(M%7===0?9:5)+Math.random()*4;Gs(s,I,L,b*2.6,O,.3),Gs(s,I,L,b,O,.95)}{const M=h-t*.045,w=r*.072;Gs(s,l,M,w*3.6,"255,214,150",.42),Gs(s,l,M,w*1.5,"255,248,224",.85);const L=s.createLinearGradient(l-w,M-w,l+w,M+w);L.addColorStop(0,"rgba(255,252,236,1)"),L.addColorStop(.5,"rgba(255,226,168,.96)"),L.addColorStop(1,"rgba(255,182,96,.9)"),s.fillStyle=L,s.beginPath();for(let D=0;D<10;D++){const I=-Math.PI/2+D*Math.PI/5,O=D%2===0?w:w*.42,b=l+Math.cos(I)*O,U=M+Math.sin(I)*O;D===0?s.moveTo(b,U):s.lineTo(b,U)}s.closePath(),s.fill()}for(let M=0;M<130;M++){const w=l+(Math.random()*2-1)*p*1.05,L=c+Math.random()*(t-c),D=1-(L-c)/(t-c);Gs(s,w,L,2+Math.random()*5,"255,192,124",.06*D+Math.random()*.05*D)}for(let M=0;M<340;M++){const w=Math.random()*r,L=c+Math.random()*(t-c)*.85;s.globalAlpha=.12+Math.random()*.5,s.fillStyle=Math.random()<.3?"#ffe9c4":"#cfe2ff",s.beginPath(),s.arc(w,L,.4+Math.random()*1.3,0,Oo),s.fill()}s.globalAlpha=1;const y=s.createRadialGradient(l,t*.42,0,l,t*.42,r*.75);return y.addColorStop(0,"rgba(255,224,178,.10)"),y.addColorStop(.55,"rgba(180,170,255,.03)"),y.addColorStop(1,"rgba(120,140,220,0)"),s.fillStyle=y,s.fillRect(0,0,r,t),s.globalCompositeOperation="source-over",i}const fC="christmas-particle-world",Zs="photos",hC=1;let of=null;function n0(){return of||(of=new Promise((r,t)=>{const i=indexedDB.open(fC,hC);i.onupgradeneeded=()=>{const s=i.result;s.objectStoreNames.contains(Zs)||s.createObjectStore(Zs,{keyPath:"id"}).createIndex("createdAt","createdAt")},i.onsuccess=()=>r(i.result),i.onerror=()=>t(i.error??new Error("IndexedDB 打开失败"))}),of)}async function dC(){const r=await n0();return new Promise((t,i)=>{const l=r.transaction(Zs,"readonly").objectStore(Zs).getAll();l.onsuccess=()=>{const c=l.result??[];c.sort((h,d)=>h.createdAt-d.createdAt),t(c)},l.onerror=()=>i(l.error??new Error("读取照片失败"))})}async function CS(r){const t=await n0();return new Promise((i,s)=>{const l=t.transaction(Zs,"readwrite");l.objectStore(Zs).put(r),l.oncomplete=()=>i(),l.onerror=()=>s(l.error??new Error("保存照片失败"))})}async function pC(r){const t=await n0();return new Promise((i,s)=>{const l=t.transaction(Zs,"readwrite");l.objectStore(Zs).delete(r),l.oncomplete=()=>i(),l.onerror=()=>s(l.error??new Error("删除照片失败"))})}const mC="modulepreload",gC=function(r,t){return new URL(r,t).href},DS={},vC=function(t,i,s){let l=Promise.resolve();if(i&&i.length>0){let m=function(v){return Promise.all(v.map(g=>Promise.resolve(g).then(_=>({status:"fulfilled",value:_}),_=>({status:"rejected",reason:_}))))};const h=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),p=d?.nonce||d?.getAttribute("nonce");l=m(i.map(v=>{if(v=gC(v,s),v in DS)return;DS[v]=!0;const g=v.endsWith(".css"),_=g?'[rel="stylesheet"]':"";if(s)for(let E=h.length-1;E>=0;E--){const T=h[E];if(T.href===v&&(!g||T.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${v}"]${_}`))return;const x=document.createElement("link");if(x.rel=g?"stylesheet":mC,g||(x.as="script"),x.crossOrigin="",x.href=v,p&&x.setAttribute("nonce",p),document.head.appendChild(x),g)return new Promise((E,T)=>{x.addEventListener("load",E),x.addEventListener("error",()=>T(new Error(`Unable to preload CSS for ${v}`)))})}))}function c(h){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=h,window.dispatchEvent(d),!d.defaultPrevented)throw h}return l.then(h=>{for(const d of h||[])d.status==="rejected"&&c(d.reason);return t().catch(c)})},vf={pinchOn:.5,pinchOff:.66,pinchDwellMs:70,pinchCooldownMs:260,lostResetMs:420,openEnter:.8,openExit:.58,fistEnter:.16,fistExit:.3,modeDwellMs:200,smoothAlpha:.58,pointerSide:"right",useSpell:!1,swipeSpeed:1.15,swipeTravel:.16,swipeCooldownMs:700},NS=[8,12,16,20];function i0(r,t){return Math.hypot(r.x-t.x,r.y-t.y)}function Nm(r){return Math.min(1,Math.max(0,r))}function DM(r){return Math.max(.04,i0(r[0],r[9]))}function _C(r){return i0(r[4],r[8])/DM(r)}function US(r){let t=0;for(const s of NS)t+=i0(r[0],r[s]);const i=t/NS.length/DM(r);return Nm((i-1)/.75)}const a0="cpw.gesture.overrides.v2";function yr(){try{const r=localStorage.getItem(a0);if(!r)return{};const t=JSON.parse(r);if(!t||typeof t!="object")return{};const i={},s=["pinchOn","pinchOff","openEnter","openExit","fistEnter","fistExit","smoothAlpha"];for(const l of s){const c=t[l];typeof c=="number"&&Number.isFinite(c)&&(i[l]=c)}return i}catch{return{}}}function xC(r){try{localStorage.setItem(a0,JSON.stringify(r))}catch{}}function SC(){try{localStorage.removeItem(a0)}catch{}}function Zl(r){return{cfg:{...vf,...r},pinchRatio:1,pinchSmooth:1,pinched:!1,pinchDwell:0,pinchCooldown:0,spellMode:"none",spellDwell:0,lostFor:0,pointerX:.5,pointerY:.5,hasPointer:!1,handCount:0,spellOpenness:0,hasSpell:!1,pointerOpenness:0,pointerFist:!1,pointerFistDwell:0,pointerFistCooldown:0,vy:0,pvx:0,pvy:0,pointerFrames:0,pointerSpeed:0,pinchOffsetX:0,pinchOffsetY:0,rawY:0,swipeCooldown:0,swipeTravel:0}}function LS(r,t,i,s=3.2,l=.55){const c=i>0?Math.abs(t-r)/i:0,h=s+l*c,d=1/(2*Math.PI*h),p=d/(d+Math.max(1e-4,i));return r+(t-r)*Math.min(1,Math.max(0,p))}function jl(r,t,i){return r+(t-r)*i}function MC(r,t){if(r.length===0)return{pointer:null,spell:null};if(r.length===1)return(t==="right"?r[0].landmarks[8].x>=.5:r[0].landmarks[8].x<=.5)?{pointer:r[0],spell:null}:{pointer:null,spell:r[0]};const i=[...r].sort((c,h)=>c.landmarks[8].x-h.landmarks[8].x),s=i[i.length-1],l=i[0];if(Math.abs(s.landmarks[8].x-l.landmarks[8].x)<.12){const c=t==="right"?"Right":"Left",h=r.find(d=>d.handedness===c);if(h)return{pointer:h,spell:r.find(d=>d!==h)??null}}return t==="right"?{pointer:s,spell:l}:{pointer:l,spell:s}}function yC(r,t,i){const s=[],l=r.cfg,c=Math.max(0,Math.min(200,i));r.handCount=t.length;const{pointer:h,spell:d}=MC(t,l.pointerSide);if(r.pinchCooldown>0&&(r.pinchCooldown=Math.max(0,r.pinchCooldown-c)),r.pointerFistCooldown>0&&(r.pointerFistCooldown=Math.max(0,r.pointerFistCooldown-c)),h){r.lostFor=0,r.hasPointer=!0;const p=_C(h.landmarks);r.pinchRatio=p,r.pinchSmooth=jl(r.pinchSmooth,p,l.smoothAlpha),r.pointerOpenness=jl(r.pointerOpenness,US(h.landmarks),l.smoothAlpha);const m=r.pinched;r.pinched?r.pinchSmooth>l.pinchOff?(r.pinchDwell+=c,r.pinchDwell>=l.pinchDwellMs&&(r.pinched=!1,r.pinchDwell=0,s.push("release"))):r.pinchDwell=Math.max(0,r.pinchDwell-c*1.5):r.pinchSmooth<l.pinchOn?(r.pinchDwell+=c,r.pinchDwell>=l.pinchDwellMs&&(r.pinched=!0,r.pinchDwell=0,r.pinchCooldown<=0&&(s.push("pinch"),r.pinchCooldown=l.pinchCooldownMs))):r.pinchDwell=Math.max(0,r.pinchDwell-c*1.5);const v=m&&!r.pinched;r.pointerFist?r.pointerOpenness>l.fistExit?(r.pointerFistDwell+=c,r.pointerFistDwell>=l.pinchDwellMs&&(r.pointerFist=!1,r.pointerFistDwell=0)):r.pointerFistDwell=Math.max(0,r.pointerFistDwell-c*1.5):r.pointerOpenness<l.fistEnter?(r.pointerFistDwell+=c,r.pointerFistDwell>=l.pinchDwellMs&&(r.pointerFist=!0,r.pointerFistDwell=0,r.pointerFistCooldown<=0&&(s.push("select"),r.pointerFistCooldown=l.pinchCooldownMs))):r.pointerFistDwell=Math.max(0,r.pointerFistDwell-c*1.5);const g=h.landmarks[8],_=c/1e3,x=r.pointerFrames===0||v?g.y:r.rawY;r.rawY=g.y;const E=Nm(.5+(g.x-.5)*1.22),T=Nm(.5+(g.y-.5)*1.22);if(r.pinched&&!m&&(Number.isFinite(r.pointerX)&&r.pointerFrames>0?(r.pinchOffsetX=r.pointerX-E,r.pinchOffsetY=r.pointerY-T):(r.pinchOffsetX=0,r.pinchOffsetY=0)),!r.pinched){const w=Math.exp(-_/.12);r.pinchOffsetX*=w,r.pinchOffsetY*=w,Math.abs(r.pinchOffsetX)<8e-4&&(r.pinchOffsetX=0),Math.abs(r.pinchOffsetY)<8e-4&&(r.pinchOffsetY=0)}const y=E+r.pinchOffsetX,M=T+r.pinchOffsetY;if(!Number.isFinite(r.pointerX)||r.pointerFrames===0)r.pointerX=y,r.pointerY=M,r.pvx=0,r.pvy=0,r.vy=0,r.swipeTravel=0,r.pointerFrames=1,r.pointerSpeed=0;else{r.pointerFrames++;const w=LS(r.pointerX,y,_,3.6,.6),L=LS(r.pointerY,M,_,3.6,.6),D=Math.min(1,c/120);r.pvx=r.pvx*(1-D)+(w-r.pointerX)/Math.max(.001,_)*D,r.pvy=r.pvy*(1-D)+(L-r.pointerY)/Math.max(.001,_)*D,r.pointerX=w+r.pvx*_*.28,r.pointerY=L+r.pvy*_*.28,r.pointerSpeed=Math.hypot(r.pvx,r.pvy)}if(r.pinched)r.vy=0,r.swipeTravel=0;else{const w=g.y-x;c>0&&(r.vy=r.vy*.6+w/_*.4),r.swipeTravel+=w,r.swipeCooldown>0&&(r.swipeCooldown=Math.max(0,r.swipeCooldown-c)),r.pointerFrames>3&&r.swipeCooldown<=0&&(r.vy>l.swipeSpeed&&r.swipeTravel>l.swipeTravel?(s.push("swipeDown"),r.swipeCooldown=l.swipeCooldownMs,r.swipeTravel=0,r.vy=0):r.vy<-l.swipeSpeed&&r.swipeTravel<-l.swipeTravel&&(s.push("swipeUp"),r.swipeCooldown=l.swipeCooldownMs,r.swipeTravel=0,r.vy=0)),Math.abs(r.vy)<l.swipeSpeed*.35&&(r.swipeTravel*=.82)}}else r.hasPointer=!1,r.lostFor+=c,r.pointerFrames=0,r.pvx=0,r.pvy=0,r.vy=0,r.swipeTravel=0,r.pointerSpeed=0,r.pinchRatio=1,r.pinchSmooth=jl(r.pinchSmooth,1,Math.min(1,l.smoothAlpha*.6)),r.lostFor>l.lostResetMs&&(r.pinched=!1,r.pinchDwell=0,r.pointerFist=!1,r.pointerFistDwell=0);if(r.hasSpell=!!d,d){const p=US(d.landmarks);if(r.spellOpenness=jl(r.spellOpenness,p,l.smoothAlpha),!l.useSpell)r.spellMode="none",r.spellDwell=0;else if(r.spellMode==="none"){const m=r.spellOpenness>l.openEnter,v=r.spellOpenness<l.fistEnter;m||v?(r.spellDwell+=c,r.spellDwell>=l.modeDwellMs&&(r.spellMode=m?"open":"fist",r.spellDwell=0,s.push(m?"spread":"fist"))):r.spellDwell=Math.max(0,r.spellDwell-c*1.2)}else r.spellMode==="open"?r.spellOpenness<l.openExit&&(r.spellMode="none",r.spellDwell=0):r.spellMode==="fist"&&r.spellOpenness>l.fistExit&&(r.spellMode="none",r.spellDwell=0)}else r.spellMode="none",r.spellDwell=0,r.spellOpenness=jl(r.spellOpenness,0,.2);return s}const bC="./hand-sample.jpg";function EC(r={}){const{onFrame:t,onGesture:i,demo:s=!1,pointerSide:l="right",debug:c=!1,source:h="local"}=r,[d,p]=Ct.useState("off"),[m,v]=Ct.useState(""),[g,_]=Ct.useState(null),x=Ct.useRef(null),E=Ct.useRef(null),T=Ct.useRef(null),y=Ct.useRef(null),M=Ct.useRef(null),w=Ct.useRef(null),L=Ct.useRef(0),D=Ct.useRef(!1),I=Ct.useRef(0),O=Ct.useRef(Zl({pointerSide:l,...yr()})),b=Ct.useRef(c),U=Ct.useRef(0),X=Ct.useRef({detectMs:0,fps:0,lastAt:0,emaMs:0}),B=Ct.useRef(t),k=Ct.useRef(i);B.current=t,k.current=i,b.current=c;const K=Ct.useCallback(()=>{I.current++,D.current=!1,cancelAnimationFrame(L.current),L.current=0,M.current?.abort(),M.current=null,y.current?.getTracks().forEach($=>$.stop()),y.current=null;const V=x.current;V&&(V.srcObject=null);const at=E.current;at&&at.getContext("2d")?.clearRect(0,0,at.width,at.height),T.current?.close(),T.current=null,O.current=Zl({pointerSide:l,...yr()}),p("off"),v(""),_(null)},[l]),ct=Ct.useCallback((V,at)=>{const $=V.hands.map(j=>({handedness:j.handedness,score:j.score,landmarks:j.landmarks})),et=O.current,Mt=yC(et,$,at),bt=X.current,Vt=performance.now();if(bt.lastAt>0){const j=1e3/Math.max(1,at);bt.fps=bt.fps*.85+j*.15}bt.lastAt=Vt;const N={pointer:et.hasPointer?{x:et.pointerX,y:et.pointerY}:null,pinchRatio:et.pinchSmooth,pinched:et.pinched,spellMode:et.spellMode,openness:et.spellOpenness,spellPresent:et.hasSpell,pointerOpenness:et.pointerOpenness,pointerSpeed:et.pointerSpeed,handCount:et.handCount,detectMs:Math.round(bt.emaMs),detectFps:Math.round(bt.fps)};for(const j of Mt)k.current?.({type:j,hand:V.hands[0]});if(B.current?.(V,at,N),b.current){const j=performance.now();j-U.current>120&&(U.current=j,_(N))}},[]),F=Ct.useCallback(async()=>{const V=x.current,at=T.current;if(!V||!at)return;let $=performance.now();const et=Vt=>{if(!D.current||V.readyState<2||V.videoWidth===0)return;const N=Math.max(1,Vt-$);$=Vt;try{const j=performance.now(),W=at.detectVideo(V,Vt),_t=performance.now()-j,vt=X.current;vt.emaMs=vt.emaMs>0?vt.emaMs*.8+_t*.2:_t,ct(W,N)}catch{}},Mt=V;if(typeof Mt.requestVideoFrameCallback=="function"){const Vt=N=>{D.current&&(et(typeof N=="number"&&N>0?N:performance.now()),Mt.requestVideoFrameCallback(Vt))};Mt.requestVideoFrameCallback(Vt);return}const bt=()=>{D.current&&(L.current=requestAnimationFrame(bt),et(performance.now()))};L.current=requestAnimationFrame(bt)},[ct]),st=Ct.useCallback(async(V,at)=>{const $=T.current;if(!$)return;w.current||(w.current=document.createElement("canvas"));const et=w.current;et.width=320,et.height=240;const Mt=et.getContext("2d");if(!Mt)return;let bt=new Uint8Array(0),Vt=performance.now();const N=(wt,jt,St,Nt)=>{for(let ie=Nt;ie<wt.length-1;ie++)if(wt[ie]===jt&&wt[ie+1]===St)return ie;return-1},j=async wt=>{if(!D.current)return;let jt=null;try{const ie=new Uint8Array(wt.byteLength);ie.set(wt);const Ut=new Blob([ie],{type:"image/jpeg"});if(typeof createImageBitmap=="function")jt=await createImageBitmap(Ut),Mt.drawImage(jt,0,0,et.width,et.height);else{const ce=URL.createObjectURL(Ut);try{const Me=new Image;Me.src=ce,await Me.decode(),Mt.drawImage(Me,0,0,et.width,et.height)}finally{URL.revokeObjectURL(ce)}}const pe=E.current;if(pe){const ce=pe.getContext("2d");ce&&(ce.save(),ce.translate(pe.width,0),ce.scale(-1,1),ce.drawImage(et,0,0,pe.width,pe.height),ce.restore())}}finally{jt?.close()}if(!D.current)return;const St=performance.now(),Nt=Math.max(1,St-Vt);Vt=St;try{const ie=performance.now(),Ut=$.detectVideo(et,St),pe=performance.now()-ie,ce=X.current;ce.emaMs=ce.emaMs>0?ce.emaMs*.8+pe*.2:pe,ct(Ut,Nt)}catch{}};let W=null,_t=!1;const vt=async()=>{if(!_t){_t=!0;try{for(;D.current&&W;){const wt=W;W=null,await j(wt)}}finally{_t=!1}}};try{for(;D.current;){const{value:wt,done:jt}=await V.read();if(jt)break;if(!wt||wt.length===0)continue;const St=new Uint8Array(bt.length+wt.length);St.set(bt),St.set(wt,bt.length),bt=St;let Nt=N(bt,255,216,0);if(Nt<0){bt.length>1&&(bt=bt.slice(bt.length-1));continue}for(Nt>0&&(bt=bt.slice(Nt));D.current;){const ie=N(bt,255,217,2);if(ie<0)break;const Ut=bt.slice(0,ie+2);bt=bt.slice(ie+2),W=Ut,vt();const pe=N(bt,255,216,0);if(pe<0){bt.length>1&&(bt=bt.slice(bt.length-1));break}pe>0&&(bt=bt.slice(pe))}}}catch(wt){if(!at.aborted&&D.current){const jt=wt;v(`远程摄像头连接中断：${jt.message||jt.name}`)}}},[ct]),Z=Ct.useCallback(async()=>{if(D.current)return;const V=++I.current;p("loading"),v(h==="remote"?"正在连接电脑摄像头…":"正在加载手势模型…");try{const{HandTracker:at}=await vC(async()=>{const{HandTracker:bt}=await import("./hands-CeDU4Zdb.js");return{HandTracker:bt}},[],import.meta.url);if(V!==I.current)return;if(s){const bt=new URLSearchParams(window.location.search).get("hands")==="demo2",Vt=await at.create({mode:"IMAGE",numHands:2,mirror:!0});if(V!==I.current){Vt.close();return}T.current=Vt;const N=new Image;N.src=bC,await N.decode();const j=Vt.detectImage(N);if(!j.has)throw new Error("示例照片里没有识别到手");D.current=!0,O.current=Zl({pointerSide:l,...yr()}),p("running"),v(bt?"演示模式：合成双手，验证扩散 / 聚合":"演示模式：用静态照片驱动手势管线");const W=performance.now();let _t=W;const vt=j.hands[0].palm.x,wt=j.hands[0].palm.y,jt=()=>{if(!D.current)return;L.current=requestAnimationFrame(jt);const St=performance.now();if(St-_t<40)return;const Nt=St-_t;_t=St;const ie=(St-W)/1e3,Ut=.5+.3*Math.sin(ie*.55),pe=.52+.06*Math.sin(ie*.4),ce=bt?1.8:.5+.5*Math.sin(ie*1.1),Me=j.hands.map($t=>{const ge=$t.landmarks.map(ln=>({...ln,x:ln.x-vt+Ut,y:ln.y-wt+pe})),Be=ge[4],qe=ge[8];return ge[4]={x:Be.x+(qe.x-Be.x)*ce,y:Be.y+(qe.y-Be.y)*ce,z:Be.z+(qe.z-Be.z)*ce},{...$t,landmarks:ge,palm:ge[9],indexTip:ge[8]}});if(bt&&j.hands[0]){const $t=j.hands[0],ge=$t.landmarks[9],qe=.3+1.8*(.5+.5*Math.sin(ie*.45)),ln=1-ge.x-.26,Sn=.54,G=new Set([3,4,7,8,11,12,15,16,19,20]),Tn=$t.landmarks.map((Ue,Pe)=>{const kt=ln+(1-Ue.x-(1-ge.x)),He=Sn+(Ue.y-ge.y);return G.has(Pe)?{...Ue,x:ln+(kt-ln)*qe,y:Sn+(He-Sn)*qe}:{...Ue,x:kt,y:He}});Me.push({...$t,handedness:"Left",landmarks:Tn,palm:Tn[9],indexTip:Tn[8]})}ct({hands:Me,has:Me.length>0},Nt)};L.current=requestAnimationFrame(jt);return}if(h==="remote"){v("正在加载手势模型…");const bt=await at.create({mode:"VIDEO",numHands:2,mirror:!0});if(V!==I.current){bt.close();return}T.current=bt,v("正在连接电脑摄像头…");for(let j=0;j<12&&!E.current;j++)await new Promise(W=>requestAnimationFrame(()=>W()));const Vt=new AbortController;M.current=Vt;let N;try{N=await fetch("/cam/stream",{signal:Vt.signal,cache:"no-store"})}catch{throw new Error("连接不到电脑摄像头：请确认电脑端运行着 scripts/serve_remote.py，并用同一个地址打开本页")}if(V!==I.current)return;if(!N.ok||!N.body){let j=`电脑摄像头不可用（HTTP ${N.status}）`;try{const W=N.headers.get("content-type")||"",_t=await N.text();if(W.includes("application/json")){const vt=JSON.parse(_t);vt?.error&&(j=`电脑摄像头不可用：${vt.error}`)}else W.includes("text/html")||/^\s*<!doctype|^\s*<html/i.test(_t)?j=`电脑摄像头不可用（HTTP ${N.status}）：摄像头服务未就绪。请确认电脑端运行着 scripts/serve_remote.py，且 8092 端口没有被静态服务器占用`:_t.trim()&&(j=`电脑摄像头不可用：${_t.trim().slice(0,100)}`)}catch{}throw new Error(j)}D.current=!0,O.current=Zl({pointerSide:l,...yr()}),p("running"),v("识别中 · 电脑摄像头"),st(N.body.getReader(),Vt.signal);return}if(!navigator.mediaDevices?.getUserMedia){const bt=window.isSecureContext?"浏览器不支持摄像头":"当前页面不是安全连接：电脑请用 http://localhost:5175 ；手机用手机摄像头请用 https://IP:8443";throw Object.assign(new Error(bt),{name:"NoMediaDevices"})}let $;try{$=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:480},height:{ideal:360},frameRate:{ideal:30,max:60},facingMode:"user"},audio:!1})}catch(bt){if(bt.name==="OverconstrainedError")$=await navigator.mediaDevices.getUserMedia({video:!0,audio:!1});else throw bt}if(V!==I.current){$.getTracks().forEach(bt=>bt.stop());return}y.current=$;const et=x.current;if(!et)throw new Error("缺少视频元素");if(et.srcObject=$,await et.play(),V!==I.current)return;v("正在加载手势模型…");const Mt=await at.create({mode:"VIDEO",numHands:2,mirror:!0});if(V!==I.current){Mt.close();return}T.current=Mt,O.current=Zl({pointerSide:l,...yr()}),D.current=!0,p("running"),v("识别中 · 右手选照片（停一下或捏合），左手左右转动场景"),F()}catch(at){if(V!==I.current)return;const $=at;D.current=!1,y.current?.getTracks().forEach(et=>et.stop()),y.current=null,$.name==="NotAllowedError"||$.name==="SecurityError"?(p("denied"),v("摄像头权限被拒绝：请在地址栏左侧允许摄像头后重试")):$.name==="NotFoundError"?(p("error"),v("没有找到可用摄像头")):$.name==="NotReadableError"?(p("error"),v("摄像头被其它程序占用或无法启动（关闭占用摄像头的应用后重试）")):$.name==="NoMediaDevices"?(p("error"),v($.message||"浏览器不支持摄像头")):(p("error"),v($.message||"手势识别启动失败"))}},[s,l,ct,F,st,h]);return Ct.useEffect(()=>()=>K(),[K]),{status:d,message:m,videoRef:x,previewRef:E,start:Z,stop:K,debugInfo:g}}const TC=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],Df=.42,AC=64,OS=r=>440*Math.pow(2,(r-69)/12),wC=[[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1],[62,1],[64,4],[65,1],[65,1],[65,1],[65,1],[65,1],[64,1],[64,1],[64,1],[64,1],[62,1],[62,1],[64,1],[62,2],[67,2],[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1],[62,1],[64,4],[65,1],[65,1],[65,1],[65,1],[65,1],[64,1],[64,1],[64,1],[67,1],[67,1],[65,1],[62,1],[60,4]],PS=[[60,64,67],[60,64,67],[60,64,67],[60,64,67],[65,69,72],[60,64,67],[62,66,69],[67,71,74],[60,64,67],[60,64,67],[60,64,67],[60,64,67],[65,69,72],[60,64,67],[62,66,69],[60,64,67]];function RC(){const r=[];let t=0;for(const[i,s]of wC)r.push({beat:t,notes:[i],kind:"melody",dur:s*Df*.92,vol:.15}),t+=s;for(let i=0;i<PS.length;i++)r.push({beat:i*4,notes:PS[i],kind:"chord",dur:4*Df*.96,vol:.036});return r.sort((i,s)=>i.beat-s.beat||(i.kind==="chord"?1:-1)),r}const IS=RC();class CC{ctx=null;master=null;windGain=null;musicBus=null;started=!1;musicTimer=0;musicIdx=0;musicStart=0;get running(){return this.started}async start(){if(this.started)return;const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const i=new t;await i.resume().catch(()=>{});const s=i.createGain();s.gain.value=0,s.connect(i.destination);const l=i.sampleRate*4,c=i.createBuffer(1,l,i.sampleRate),h=c.getChannelData(0);let d=0;for(let M=0;M<l;M++){const w=Math.random()*2-1;d=(d+.02*w)/1.02,h[M]=d*3.2}const p=i.createBufferSource();p.buffer=c,p.loop=!0;const m=i.createBiquadFilter();m.type="bandpass",m.frequency.value=520,m.Q.value=.7;const v=i.createGain();v.gain.value=.32,p.connect(m).connect(v).connect(s);const g=i.createOscillator();g.frequency.value=.05;const _=i.createGain();_.gain.value=.12,g.connect(_).connect(v.gain),g.start(),p.start();const x=i.createGain();x.gain.value=.72,x.connect(s);const E=i.createDelay(.6);E.delayTime.value=.27;const T=i.createGain();T.gain.value=.22;const y=i.createGain();y.gain.value=.2,x.connect(E),E.connect(T).connect(E),E.connect(y).connect(s),this.ctx=i,this.master=s,this.windGain=v,this.musicBus=x,this.started=!0,s.gain.linearRampToValueAtTime(.2,i.currentTime+1.6),this.musicIdx=0,this.musicStart=i.currentTime+.25,this.scheduleMusic(),this.musicTimer=window.setInterval(()=>this.scheduleMusic(),120)}async stop(){if(!this.ctx||!this.master)return;window.clearInterval(this.musicTimer),this.musicTimer=0;const t=this.ctx;this.master.gain.cancelScheduledValues(t.currentTime),this.master.gain.linearRampToValueAtTime(0,t.currentTime+.6),this.started=!1,window.setTimeout(()=>{t.close().catch(()=>{})},700),this.ctx=null,this.master=null,this.musicBus=null,this.windGain=null}scheduleMusic(){const t=this.ctx,i=this.musicBus;if(!t||!i)return;const s=t.currentTime+.65;let l=0;for(;l++<32;){const c=IS[this.musicIdx];if(!c)break;const h=this.musicStart+c.beat*Df;if(h>s)break;if(h>=t.currentTime-.05)if(c.kind==="melody")this.playBell(t,i,OS(c.notes[0]),h,c.dur,c.vol);else for(const d of c.notes)this.playPad(t,i,OS(d),h,c.dur,c.vol);this.musicIdx++,this.musicIdx>=IS.length&&(this.musicIdx=0,this.musicStart+=AC*Df)}}playBell(t,i,s,l,c,h){const d=[[1,1],[2.01,.32],[3,.14]];for(const[p,m]of d){const v=t.createOscillator(),g=t.createGain();v.type="sine",v.frequency.value=s*p;const _=h*m;g.gain.setValueAtTime(1e-4,l),g.gain.linearRampToValueAtTime(_,l+.012),g.gain.exponentialRampToValueAtTime(1e-4,l+Math.max(.5,c)),v.connect(g).connect(i),v.start(l),v.stop(l+Math.max(.6,c)+.25)}}playPad(t,i,s,l,c,h){const d=t.createOscillator(),p=t.createGain();d.type="triangle",d.frequency.value=s;const m=t.createBiquadFilter();m.type="lowpass",m.frequency.value=1400,p.gain.setValueAtTime(1e-4,l),p.gain.linearRampToValueAtTime(h,l+.35),p.gain.setValueAtTime(h,l+Math.max(.4,c-.4)),p.gain.linearRampToValueAtTime(1e-4,l+c),d.connect(m).connect(p).connect(i),d.start(l),d.stop(l+c+.1)}chime(t=784){const i=this.ctx,s=this.master;if(!i||!s)return;const l=i.currentTime;[t,t*1.5,t*2.02].forEach((h,d)=>{const p=i.createOscillator(),m=i.createGain();p.type="sine",p.frequency.value=h,m.gain.setValueAtTime(0,l),m.gain.linearRampToValueAtTime(.16/(d+1),l+.012),m.gain.exponentialRampToValueAtTime(1e-4,l+1.5+d*.35),p.connect(m).connect(s),p.start(l),p.stop(l+2.2+d*.35)})}whoosh(t=!0,i=1.1){const s=this.ctx,l=this.master;if(!s||!l)return;const c=s.currentTime,h=Math.floor(s.sampleRate*i),d=s.createBuffer(1,h,s.sampleRate),p=d.getChannelData(0);for(let _=0;_<h;_++)p[_]=(Math.random()*2-1)*(1-_/h);const m=s.createBufferSource();m.buffer=d;const v=s.createBiquadFilter();v.type="bandpass",v.Q.value=1.1,v.frequency.setValueAtTime(t?320:1400,c),v.frequency.exponentialRampToValueAtTime(t?2200:260,c+i);const g=s.createGain();g.gain.setValueAtTime(.14,c),g.gain.exponentialRampToValueAtTime(1e-4,c+i),m.connect(v).connect(g).connect(l),m.start(c),m.stop(c+i)}}const Qn=new CC,zS=[{title:"平安喜乐",text:"愿你这一整个冬天，都被温柔和星光包围。"},{title:"圣诞快乐",text:"愿所有美好都像雪花一样，悄悄落在你身边。"},{title:"心想事成",text:"今年许下的愿望，来年都会一一实现。"},{title:"万事胜意",text:"愿你所念皆如愿，所行皆坦途。"},{title:"岁岁欢愉",text:"愿你眼里有光，心中有爱，四季都暖。"},{title:"好运常伴",text:"愿好运像星星一样，每晚都陪着你。"}],DC=["愿你被这个世界温柔以待","平安喜乐 万事胜意","星光不问赶路人","岁岁常欢愉 年年皆胜意","愿所求皆如愿","所有美好如约而至","Merry Christmas","愿你眼里有光 心中有爱","好运像星星一样常伴"];function FS(){return typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`p_${Date.now()}_${Math.random().toString(36).slice(2,9)}`}const NM="cpw.photo.notes.v1";function NC(){try{const r=localStorage.getItem(NM);if(!r)return{};const t=JSON.parse(r);if(!t||typeof t!="object")return{};const i={};for(const[s,l]of Object.entries(t))typeof l=="string"&&(i[s]=l);return i}catch{return{}}}function UC(r){try{localStorage.setItem(NM,JSON.stringify(r))}catch{}}const UM="cpw.photo.style.v1";function LC(){try{return localStorage.getItem(UM)==="particle"?"particle":"original"}catch{return"original"}}function OC(r){try{localStorage.setItem(UM,r)}catch{}}function PC(){const r=Ct.useRef(null),t=Ct.useRef(null),i=Ct.useRef(new Map),s=Ct.useRef(null),l=Ct.useRef(0),c=Ct.useRef([]),h=Ct.useRef("original"),[d,p]=Ct.useState([]),[m,v]=Ct.useState(()=>LC()),[g,_]=Ct.useState(null),[x,E]=Ct.useState(""),[T,y]=Ct.useState(0),[M,w]=Ct.useState(0),[L,D]=Ct.useState(!1),[I,O]=Ct.useState(!1),[b,U]=Ct.useState(null),[X,B]=Ct.useState(!1),k=Ct.useMemo(()=>!new URLSearchParams(window.location.search).get("intro")?.includes("0"),[]),[K,ct]=Ct.useState(()=>!k),[F,st]=Ct.useState(!1),[Z,V]=Ct.useState(null),[at,$]=Ct.useState(0),[et,Mt]=Ct.useState(!1),[bt,Vt]=Ct.useState(()=>new URLSearchParams(window.location.search).get("help")==="1"),N=Ct.useRef(null),j=Ct.useRef(null),W=Ct.useRef(null),_t=Ct.useRef({id:null,ms:0,out:0}),vt=Ct.useRef(null),wt=Ct.useRef(null),jt=Ct.useRef(0),St=Ct.useRef(0),[Nt,ie]=Ct.useState([]),[Ut,pe]=Ct.useState(""),ce=Ct.useRef(()=>{}),Me=Ct.useRef(()=>{}),[$t,ge]=Ct.useState(null),[Be,qe]=Ct.useState(null),[ln,Sn]=Ct.useState(()=>NC());c.current=d,h.current=m;const G=Ct.useCallback(ot=>{U(ot),window.clearTimeout(l.current),l.current=window.setTimeout(()=>U(null),2200)},[]),Tn=Ct.useCallback(()=>{const ot=h.current==="particle"?"original":"particle";h.current=ot,v(ot),OC(ot),i.current.forEach(Bt=>Bt.setStyle(ot)),G(ot==="particle"?"已切换为粒子画":"已切换为原图")},[G]),Ue=Ct.useCallback(()=>{const ot=t.current;if(!ot)return;const Bt=c.current.filter(Ot=>i.current.has(Ot.stored.id)).map(Ot=>({id:Ot.stored.id,photo:i.current.get(Ot.stored.id)}));ot.sync(Bt),w(ot.decorParticles)},[]),Pe=Ct.useCallback(async(ot,Bt=!0)=>{if(i.current.has(ot.id))return!0;try{const Ot=new Image,le=URL.createObjectURL(ot.blob);Ot.src=le,await Ot.decode();const de=Ot.naturalWidth&&Ot.naturalHeight?Ot.naturalWidth/Ot.naturalHeight:1,cn=i.current.size,An=Math.round(Math.min(9e3,Math.max(4500,18e3/(cn+1)))),en=new h3(Ot,de,{budget:An,sourceUrl:le});return en.setStyle(h.current),i.current.set(ot.id,en),p(Ln=>{const Je=Ln.some(gn=>gn.stored.id===ot.id)?Ln:[...Ln,{stored:ot,url:URL.createObjectURL(ot.blob)}];return c.current=Je,Je}),!0}catch(Ot){return Bt&&G(`照片读取失败：${Ot.message}`),!1}},[G]);Ct.useEffect(()=>{const ot=r.current;if(!ot)return;const Bt=new zo(ot,{onFps:y});t.current=Bt,Bt.setScene("tree"),Bt.setEmbed(jt.current);let Ot=!1,le=null;const de=Je=>{const gn=ot.getBoundingClientRect();return{nx:(Je.clientX-gn.left)/Math.max(1,gn.width),ny:(Je.clientY-gn.top)/Math.max(1,gn.height)}},cn=Je=>{le={x:Je.clientX,y:Je.clientY,t:performance.now()}},An=Je=>{const gn=le;if(le=null,!gn||Math.hypot(Je.clientX-gn.x,Je.clientY-gn.y)>9||performance.now()-gn.t>700)return;const{nx:la,ny:Ks}=de(Je),bi=Bt.pickBox(la,Ks);if(bi!==null){Me.current(bi);return}const wn=Bt.pickAt(la,Ks,1);wn&&ce.current(wn)},en=Je=>{if(le)return;const{nx:gn,ny:yi}=de(Je);Bt.setPointerNdc(gn*2-1,-(yi*2-1)),ot.style.cursor=Bt.pickBox(gn,yi)!==null||Bt.pickAt(gn,yi,1)?"pointer":"grab"},Ln=()=>Bt.setPointerNdc(null);return ot.addEventListener("pointerdown",cn),ot.addEventListener("pointerup",An),ot.addEventListener("pointermove",en),ot.addEventListener("pointerleave",Ln),(async()=>{try{const Je=await dC();for(const gn of Je){if(Ot)return;await Pe(gn,!1)}}catch{}Ot||(Ue(),B(!0),ot.dataset.ready="1",document.documentElement.classList.add("booted"))})(),()=>{Ot=!0,ot.removeEventListener("pointerdown",cn),ot.removeEventListener("pointerup",An),ot.removeEventListener("pointermove",en),ot.removeEventListener("pointerleave",Ln),Bt.dispose(),t.current=null,i.current.clear()}},[Pe,Ue]),Ct.useEffect(()=>{X&&Ue()},[d,X,Ue]),Ct.useEffect(()=>{document.documentElement.classList.toggle("entered",K)},[K]),Ct.useEffect(()=>{if(!K||!k){st(!1);return}st(!0);const ot=window.setTimeout(()=>st(!1),16500);return()=>window.clearTimeout(ot)},[K,k]),Ct.useEffect(()=>{document.documentElement.classList.toggle("intro-running",F)},[F]);const kt=Ct.useCallback(()=>{t.current?.startIntro(),ct(!0),Qn.running||Qn.start().then(()=>Mt(Qn.running))},[]);Ct.useEffect(()=>{if(K||k)return;const ot=()=>{Qn.running||Qn.start().then(()=>Mt(Qn.running))};return window.addEventListener("pointerdown",ot,{once:!0}),window.addEventListener("keydown",ot,{once:!0}),()=>{window.removeEventListener("pointerdown",ot),window.removeEventListener("keydown",ot)}},[K,k]),Ct.useEffect(()=>{jt.current=at,t.current?.setEmbed(at)},[at,X]);const He=Ct.useCallback(async ot=>{const Bt=ot.filter(le=>le.type.startsWith("image/"));if(!Bt.length){G("请选择图片文件");return}D(!0);let Ot=0;for(const le of Bt)try{const de=await createImageBitmap(le),cn={id:FS(),name:le.name,blob:le,createdAt:Date.now()+Ot,width:de.width,height:de.height};de.close?.(),await CS(cn),await Pe(cn)&&(Ot+=1)}catch(de){G(`「${le.name}」导入失败：${de.message}`)}D(!1),Ot&&G(Ot===1?"照片已加入":`已加入 ${Ot} 张照片`)},[G,Pe]),ue=Ct.useCallback(async()=>{D(!0);try{const ot=uC(),Bt=await new Promise(le=>ot.toBlob(de=>le(de),"image/jpeg",.94));if(!Bt)throw new Error("示例图生成失败");const Ot={id:FS(),name:"示例 · 圣诞粒子树",blob:Bt,createdAt:Date.now(),width:ot.width,height:ot.height};await CS(Ot),await Pe(Ot),G("示例照片已载入")}catch(ot){G(ot.message)}finally{D(!1)}},[G,Pe]);Ct.useRef(!1),Ct.useEffect(()=>{},[X,He,G]);const me=Ct.useCallback(ot=>{const Bt=wt.current===ot?null:ot;wt.current=Bt,_(Bt),t.current?.focus(Bt),Bt&&Qn.chime()},[]);ce.current=me;const P=Ct.useCallback(ot=>{t.current?.openBox(ot);const Bt=d[ot];if(Bt){qe({boxId:ot,photoId:Bt.stored.id}),ge(null),Qn.chime(),G("拆开了一个装满回忆的礼物盒");return}const Ot=zS[ot%zS.length];ge(Ot),Qn.chime(),G("拆开了一个圣诞盲盒")},[G,d]);Me.current=P;const A=Ct.useCallback(async()=>{const ot=t.current;if(!ot)return;const Bt=await ot.capture();if(!Bt){G("导出失败：当前浏览器不支持");return}const Ot=URL.createObjectURL(Bt),le=document.createElement("a"),de=new Date,cn=`${de.getFullYear()}${String(de.getMonth()+1).padStart(2,"0")}${String(de.getDate()).padStart(2,"0")}-${String(de.getHours()).padStart(2,"0")}${String(de.getMinutes()).padStart(2,"0")}`;le.href=Ot,le.download=`particle-world-${cn}.png`,le.click(),window.setTimeout(()=>URL.revokeObjectURL(Ot),4e3),G("已导出当前画面")},[G]),rt=Ct.useCallback(()=>{wt.current=null,_(null),t.current?.focus(null),_t.current.ms=0},[]),Rt=Ct.useMemo(()=>(new URLSearchParams(window.location.search).get("hands")||"").startsWith("demo"),[]),Tt=Ct.useMemo(()=>new URLSearchParams(window.location.search).get("pointer")==="left"?"left":"right",[]),Pt=Ct.useMemo(()=>new URLSearchParams(window.location.search).get("debug")==="1",[]),Xt=Ct.useMemo(()=>{const ot=new URLSearchParams(window.location.search).get("cam");return ot==="remote"||ot==="local"?ot:/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)?"remote":"local"},[]),[pt,yt]=Ct.useState(Xt),[zt,H]=Ct.useState(()=>({...vf,...yr()})),[mt,xt]=Ct.useState({pMin:1/0,pMax:-1/0,oMin:1/0,oMax:-1/0}),It=mt.pMax-mt.pMin,Lt=mt.oMax-mt.oMin,Ft=Number.isFinite(mt.pMax)&&It>.25||Number.isFinite(mt.oMax)&&Lt>.15,ae=(ot,Bt)=>Number.isFinite(ot)&&Number.isFinite(Bt)?`${ot.toFixed(2)} – ${Bt.toFixed(2)}`:"—",he=Ct.useCallback(()=>{const ot={...yr()};It>.25&&(ot.pinchOn=+(mt.pMin+It*.3).toFixed(3),ot.pinchOff=+(mt.pMin+It*.62).toFixed(3)),Lt>.15&&(ot.openEnter=+(mt.oMax-Lt*.18).toFixed(3),ot.openExit=+(mt.oMax-Lt*.42).toFixed(3),ot.fistEnter=+(mt.oMin+Lt*.22).toFixed(3),ot.fistExit=+(mt.oMin+Lt*.45).toFixed(3)),xC(ot),H({...vf,...ot}),G("已按本机数值校准，重新开启手势后生效")},[mt.oMax,mt.oMin,mt.pMin,Lt,It,G]),Dt=Ct.useCallback(()=>{SC(),H({...vf}),xt({pMin:1/0,pMax:-1/0,oMin:1/0,oMax:-1/0}),G("已恢复默认手势阈值")},[G]),Qt=Ct.useCallback(ot=>{wt.current=ot,_(ot),t.current?.focus(ot),ot&&Qn.chime()},[]),Ee=Ct.useCallback((ot,Bt,Ot)=>{const le=N.current,de=t.current;le&&(Ot.pointer?(le.style.opacity="1",le.style.transform=`translate3d(${Ot.pointer.x*window.innerWidth}px, ${Ot.pointer.y*window.innerHeight}px, 0)`,le.classList.toggle("pinching",Ot.pinched)):le.style.opacity="0");const cn=Ot.pointer&&de?de.pickAt(Ot.pointer.x,Ot.pointer.y,1.5)??de.nearestSlot(Ot.pointer.x,Ot.pointer.y,.36):null;if(le&&cn?le.classList.add("target"):le&&le.classList.remove("target"),cn!==W.current&&(W.current=cn,V(cn)),le&&le.style.setProperty("--hold","0"),de){if(Ot.spellPresent){const en=26-Ot.openness*19;de.setHandZoom(Math.min(26,Math.max(7,en)))}else de.setHandZoom(null);if(Ot.pointer){const en=vt.current;if(en!==null){const Ln=Ot.pointer.x-en;Math.abs(Ln)>.0015&&de.rotateBy(-Ln*2.4)}vt.current=Ot.pointer.x}else vt.current=null;Ot.pointer&&de.setHandSway(Ot.pointer.x*2-1,Ot.pointer.y*2-1),de.setPointerNdc(Ot.pointer?Ot.pointer.x*2-1:null,Ot.pointer?-(Ot.pointer.y*2-1):0)}const An=j.current;if(An){const en=An.getContext("2d");if(en){en.clearRect(0,0,An.width,An.height);for(const Ln of ot.hands){en.strokeStyle=Ln.handedness==="Right"?"rgba(232,197,128,.9)":"rgba(140,200,255,.9)",en.lineWidth=2,en.beginPath();for(const[Je,gn]of TC){const yi=Ln.landmarks[Je],la=Ln.landmarks[gn];en.moveTo(yi.x*An.width,yi.y*An.height),en.lineTo(la.x*An.width,la.y*An.height)}en.stroke(),en.fillStyle="rgba(255,255,255,.9)";for(const Je of Ln.landmarks)en.beginPath(),en.arc(Je.x*An.width,Je.y*An.height,1.6,0,Math.PI*2),en.fill()}}}},[]),Zt=Ct.useCallback(ot=>{if(ot.type==="select"){const Bt=W.current;Bt&&wt.current===Bt?rt():Bt&&Qt(Bt)}else ot.type==="swipeDown"||ot.type==="spread"?(t.current?.scatterAll(),Qn.whoosh(!0)):(ot.type==="swipeUp"||ot.type==="fist")&&(t.current?.gatherAll(),Qn.whoosh(!1))},[Qt,rt]),ee=EC({onFrame:Ee,onGesture:Zt,demo:Rt,pointerSide:Tt,debug:Pt,source:pt});Ct.useEffect(()=>{const ot=()=>{const Ot=new Date,le=de=>String(de).padStart(2,"0");E(`${Ot.getMonth()+1}月${Ot.getDate()}日 ${le(Ot.getHours())}:${le(Ot.getMinutes())}`)};ot();const Bt=window.setInterval(ot,15e3);return()=>window.clearInterval(Bt)},[]),Ct.useEffect(()=>{Rt&&ee.start()},[Rt]),Ct.useEffect(()=>{const ot=ee.debugInfo;!Pt||!ot||xt(Bt=>({pMin:Math.min(Bt.pMin,ot.pinchRatio),pMax:Math.max(Bt.pMax,ot.pinchRatio),oMin:Math.min(Bt.oMin,ot.pointerOpenness),oMax:Math.max(Bt.oMax,ot.pointerOpenness)}))},[Pt,ee.debugInfo]);const mn=Ct.useCallback(async ot=>{const Bt=c.current.find(le=>le.stored.id===ot);await pC(ot),i.current.delete(ot),Bt&&URL.revokeObjectURL(Bt.url);const Ot=c.current.filter(le=>le.stored.id!==ot);c.current=Ot,p(Ot),g===ot&&(_(null),t.current?.focus(null)),G("已移除")},[G,g]);Ct.useEffect(()=>{const ot=Bt=>{if(!(Bt.target instanceof HTMLInputElement))if(Bt.code==="Space"){Bt.preventDefault();const Ot=t.current;if(!Ot)return;const le=i.current.values().next().value;if(!le)return;le.mix>.5?Ot.scatterAll():Ot.gatherAll()}else Bt.key==="Escape"?bt?Vt(!1):rt():Bt.key.toLowerCase()==="r"?t.current?.resetView():Bt.key==="?"||Bt.shiftKey&&Bt.key==="/"?Vt(Ot=>!Ot):Bt.key.toLowerCase()==="e"&&A()};return window.addEventListener("keydown",ot),()=>window.removeEventListener("keydown",ot)},[rt,A,bt]);const mi=Ct.useCallback(()=>{const ot=Ut.trim().slice(0,40);if(!ot){G("先写一句祝福再发送吧");return}const Bt=["#ffe8b6","#c9e7ff","#ffd3e0","#d6ffe8"],Ot=++St.current,le=7+Math.random()*4;ie(de=>[...de.slice(-7),{id:Ot,text:ot,top:16+Math.random()*62,dur:le,color:Bt[Ot%Bt.length]}]),pe(""),Qn.chime(),window.setTimeout(()=>{ie(de=>de.filter(cn=>cn.id!==Ot))},le*1e3+400)},[Ut,G]),Oi=Ct.useRef(0);Ct.useEffect(()=>{const ot=de=>{de.dataTransfer?.types.includes("Files")&&(de.preventDefault(),Oi.current+=1,O(!0))},Bt=de=>{de.dataTransfer?.types.includes("Files")&&(de.preventDefault(),de.dataTransfer.dropEffect="copy")},Ot=de=>{de.dataTransfer?.types.includes("Files")&&(de.preventDefault(),Oi.current=Math.max(0,Oi.current-1),Oi.current===0&&O(!1))},le=de=>{if(!de.dataTransfer)return;de.preventDefault(),Oi.current=0,O(!1);const cn=Array.from(de.dataTransfer.files);cn.length&&He(cn)};return window.addEventListener("dragenter",ot),window.addEventListener("dragover",Bt),window.addEventListener("dragleave",Ot),window.addEventListener("drop",le),()=>{window.removeEventListener("dragenter",ot),window.removeEventListener("dragover",Bt),window.removeEventListener("dragleave",Ot),window.removeEventListener("drop",le)}},[He]);const li=d.length>0,Pi=Be?d.find(ot=>ot.stored.id===Be.photoId)??null:null;return Q.jsxs(Q.Fragment,{children:[Q.jsx("canvas",{id:"scene",ref:r}),Q.jsx("div",{className:"vignette"}),Q.jsx("div",{className:"grain"}),Q.jsxs("div",{className:"shooting-stars","aria-hidden":"true",children:[Q.jsx("i",{}),Q.jsx("i",{}),Q.jsx("i",{}),Q.jsx("i",{})]}),F&&Q.jsx("div",{className:"rising-wishes","aria-hidden":"true",children:DC.map((ot,Bt)=>{const Ot=["shoot-l","shoot-r","swirl"][Bt%3],le=Ot==="shoot-l"?58+Bt*13%26:Ot==="shoot-r"?8+Bt*11%22:26+Bt*17%44;return Q.jsx("span",{className:`wish ${Ot}`,style:{left:`${le}%`,animationDelay:`${7.2+Bt*.55}s`},children:ot},Bt)})}),Q.jsx("div",{className:"danmaku-layer","aria-hidden":"true",children:Nt.map(ot=>Q.jsxs("span",{className:"danmaku",style:{top:`${ot.top}vh`,color:ot.color,animationDuration:`${ot.dur}s`},onAnimationEnd:()=>ie(Bt=>Bt.filter(Ot=>Ot.id!==ot.id)),children:["✨ ",ot.text]},ot.id))}),Q.jsxs("header",{className:"brand",children:[Q.jsx("div",{className:"kicker",children:"Christmas"}),Q.jsxs("h1",{children:["PARTICLE ",Q.jsx("em",{children:"WORLD"})]}),Q.jsx("div",{className:"sub",children:"圣诞粒子奇境 · V0.1"}),Q.jsxs("div",{className:"greeting",children:[Q.jsx("span",{className:"to",children:"朋友，圣诞快乐！"}),Q.jsx("span",{className:"now",children:x})]})]}),Q.jsxs("div",{id:"hud",children:[Q.jsxs("div",{className:"pill",children:[Q.jsx("span",{className:`dot${T&&T<32?" warn":""}`}),Q.jsxs("span",{children:[T," FPS"]})]}),Q.jsx("div",{className:"pill",children:Q.jsxs("span",{children:[M.toLocaleString("en-US")," 装饰粒子"]})}),Q.jsx("button",{className:"pill help-open","aria-label":"使用说明",onClick:()=>Vt(!0),children:"?"})]}),bt&&Q.jsx("div",{className:"help",onClick:()=>Vt(!1),children:Q.jsxs("div",{className:"help-card",onClick:ot=>ot.stopPropagation(),children:[Q.jsx("h2",{children:"怎么玩"}),Q.jsxs("div",{className:"help-grid",children:[Q.jsxs("div",{children:[Q.jsx("h3",{children:"鼠标 / 触屏"}),Q.jsxs("ul",{children:[Q.jsx("li",{children:"点照片 → 聚焦；再点一次退出"}),Q.jsx("li",{children:"点树周围漂浮的「?」礼物盒 → 拆开一句圣诞祝福"}),Q.jsx("li",{children:"拖拽旋转、滚轮或双指缩放"}),Q.jsx("li",{children:"空格 散开 / 归位，R 复位，Esc 退出聚焦"}),Q.jsx("li",{children:"底部输入框发一条弹幕祝福，缩略图可单张删除"})]})]}),Q.jsxs("div",{children:[Q.jsx("h3",{children:"摄像头手势"}),Q.jsxs("ul",{children:[Q.jsxs("li",{children:["右手左右拨动 → 整个画面左右转动，光标对准照片；",Q.jsx("b",{children:"右手握拳"})," → 选取 / 放大照片（再握拳退出）"]}),Q.jsxs("li",{children:["左手",Q.jsx("b",{children:"张开 / 并拢"})," → 整体画面放大 / 缩小"]}),Q.jsx("li",{children:"快速下挥 → 散开，上挥 → 归位（慢慢移动不会误触发）"})]})]})]}),Q.jsx("p",{className:"help-note",children:"照片只在浏览器里处理：采样在内存里完成，原图存在 IndexedDB，摄像头画面只供本页识别，不会上传到公网。"}),Q.jsx("button",{className:"primary",onClick:()=>Vt(!1),children:"开始玩"})]})}),!K&&Q.jsx("div",{className:"enter-cover",role:"dialog","aria-label":"进入圣诞夜",children:Q.jsxs("div",{className:"enter-card",children:[Q.jsx("div",{className:"enter-kicker",children:"✦ AURORA NOEL ✦"}),Q.jsxs("h1",{children:["Merry ",Q.jsx("em",{children:"Christmas"})]}),Q.jsx("p",{children:"今夜，星光落满枝头"}),Q.jsx("button",{className:"enter-btn",onClick:kt,children:"点击进入圣诞夜"})]})}),!li&&X&&Q.jsxs("div",{className:"empty-hint",children:[Q.jsx("h2",{children:"把你的照片挂进这个星夜"}),Q.jsx("p",{children:"拖入照片 · 或点下面的「上传照片」/「示例照片」"})]}),g&&Q.jsxs("button",{className:"focus-exit",onClick:()=>rt(),children:[Q.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:Q.jsx("path",{d:"M14 6l-6 6 6 6"})}),"退出聚焦"]}),K&&!F&&Q.jsx("div",{className:"merry-script","aria-hidden":"true",children:"Merry Christmas"}),Q.jsxs("div",{id:"hint",children:[Q.jsxs("div",{className:"hint-desktop",children:[Q.jsx("b",{children:"拖拽"})," 旋转 · ",Q.jsx("b",{children:"滚轮"})," 缩放 · ",Q.jsx("b",{children:"空格"})," 散开 / 归位 · ",Q.jsx("b",{children:"R"})," 复位"]}),Q.jsxs("div",{className:"hint-desktop",children:[Q.jsx("b",{children:"点击缩略图"})," 聚焦 · ",Q.jsx("b",{children:"Esc"})," 退出聚焦"]}),Q.jsxs("div",{className:"hint-touch",children:[Q.jsx("b",{children:"单指"})," 旋转 · ",Q.jsx("b",{children:"双指"})," 缩放 · ",Q.jsx("b",{children:"轻点照片"})," 聚焦"]})]}),Q.jsxs("div",{className:"dock",children:[Q.jsxs("form",{className:"danmaku-bar",onSubmit:ot=>{ot.preventDefault(),mi()},children:[Q.jsx("input",{value:Ut,onChange:ot=>pe(ot.target.value),placeholder:"写一句圣诞祝福，发送成弹幕…","aria-label":"输入弹幕祝福",maxLength:40,autoComplete:"off"}),Q.jsx("button",{type:"submit",children:"发送"})]}),Q.jsxs("div",{className:"tray",children:[d.length===0&&Q.jsx("span",{className:"tray-empty",children:"还没有照片"}),d.map(ot=>Q.jsxs("div",{className:"thumb-wrap",children:[Q.jsx("button",{className:`thumb${g===ot.stored.id?" active":""}`,title:`${ot.stored.name}（点击聚焦）`,onClick:()=>me(ot.stored.id),children:Q.jsx("img",{src:ot.url,alt:ot.stored.name})}),Q.jsx("button",{className:"x","aria-label":"移除照片",onClick:()=>{mn(ot.stored.id)},children:"✕"})]},ot.stored.id))]}),Q.jsxs("div",{className:"controls",children:[Q.jsxs("button",{className:"primary",disabled:L,onClick:()=>s.current?.click(),children:[Q.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[Q.jsx("path",{d:"M12 16V4m0 0L7 9m5-5 5 5"}),Q.jsx("path",{d:"M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"})]}),"上传照片"]}),Q.jsxs("button",{disabled:L,onClick:()=>{ue()},children:[Q.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:Q.jsx("path",{d:"m12 3 2.4 5.2 5.6.7-4.2 3.9 1.1 5.6L12 15.8 7.1 18.4l1.1-5.6L4 8.9l5.6-.7Z"})}),"示例照片"]}),Q.jsxs("button",{disabled:!li,onClick:()=>{t.current?.gatherAll(),Qn.whoosh(!1)},children:[Q.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[Q.jsx("path",{d:"M12 3v6m0 6v6M3 12h6m6 0h6"}),Q.jsx("circle",{cx:"12",cy:"12",r:"2.2"})]}),"归位"]}),Q.jsxs("button",{disabled:!li,onClick:()=>{t.current?.scatterAll(),Qn.whoosh(!0)},children:[Q.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:Q.jsx("path",{d:"M6 6l4 4m8-4-4 4M6 18l4-4m8 4-4-4"})}),"散开"]}),Q.jsxs("button",{disabled:!li,onClick:()=>{t.current?.reformAll(),Qn.whoosh(!0,.8)},children:[Q.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[Q.jsx("path",{d:"M20 12a8 8 0 1 1-3.2-6.4"}),Q.jsx("path",{d:"M20 4v5h-5"})]}),"重组"]}),Q.jsxs("button",{onClick:()=>t.current?.resetView(),children:[Q.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[Q.jsx("circle",{cx:"12",cy:"12",r:"7"}),Q.jsx("path",{d:"M12 5V2m0 20v-3M5 12H2m20 0h-3"})]}),"重置视角"]}),Q.jsxs("button",{className:m==="particle"?"on":"",title:"切换全部照片为原图 / 粒子画",onClick:Tn,children:[Q.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[Q.jsx("circle",{cx:"8",cy:"8",r:"1.4"}),Q.jsx("circle",{cx:"15",cy:"7",r:"1.2"}),Q.jsx("circle",{cx:"12",cy:"13",r:"1.5"}),Q.jsx("circle",{cx:"17",cy:"15",r:"1.2"}),Q.jsx("circle",{cx:"7",cy:"16",r:"1.2"})]}),"照片：",m==="particle"?"粒子画":"原图"]}),Q.jsxs("label",{className:"embed",title:"照片是贴在形状表面，还是沉进形状内部",children:[Q.jsx("span",{children:"融合"}),Q.jsx("input",{type:"range",min:0,max:1,step:.05,value:at,onChange:ot=>$(Number(ot.target.value))})]}),Q.jsxs("button",{title:"把当前画面存成 PNG",onClick:()=>{A()},children:[Q.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[Q.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),Q.jsx("circle",{cx:"12",cy:"12",r:"3.2"})]}),"导出画面"]}),Q.jsxs("button",{className:ee.status==="running"?"on":"",onClick:()=>{ee.status==="running"||ee.status==="loading"?ee.stop():ee.start()},children:[Q.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:Q.jsx("path",{d:"M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v5.5a5.5 5.5 0 0 1-5.5 5.5h-1A4.5 4.5 0 0 1 7 16.5V14"})}),ee.status==="running"?"关闭手势":ee.status==="loading"?"加载中…":"手势识别"]}),!Rt&&Q.jsxs("button",{title:"手机访问时选「电脑」：由电脑上的摄像头采集并推流到本页",className:pt==="remote"?"on":"",onClick:()=>{(ee.status==="running"||ee.status==="loading")&&ee.stop(),yt(ot=>ot==="local"?"remote":"local"),G(pt==="local"?"已切换到电脑摄像头，点「手势识别」开始":"已切换到本机摄像头，点「手势识别」开始")},children:["摄像头：",pt==="remote"?"电脑":"本机"]}),Q.jsxs("button",{className:et?"on":"",title:"圣诞音乐与风声（程序化合成）",onClick:()=>{et?(Qn.stop(),Mt(!1)):Qn.start().then(()=>Mt(!0))},children:[Q.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[Q.jsx("path",{d:"M4 9v6h3l5 4V5L7 9H4Z"}),et?Q.jsx("path",{d:"M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"}):Q.jsx("path",{d:"m16 9 5 6m0-6-5 6"})]}),et?"静音":"音乐"]})]})]}),Pt&&Q.jsxs("div",{className:"gesture-debug slots",children:[Q.jsxs("div",{className:"row",children:[Q.jsx("span",{children:"照片槽位"}),Q.jsx("b",{children:t.current?.slotCount??0})]}),(t.current?.slotDebug??[]).map(ot=>Q.jsxs("div",{className:"row",children:[Q.jsx("span",{children:ot.id}),Q.jsxs("b",{children:[ot.x," / ",ot.y," / ",ot.z]}),Q.jsxs("i",{children:[ot.scale," · ",ot.op," · ",ot.sx,",",ot.sy]})]},ot.id))]}),Pt&&ee.debugInfo&&Q.jsxs("div",{className:"gesture-debug",children:[Q.jsxs("div",{className:"row",children:[Q.jsx("span",{children:"手"}),Q.jsx("b",{children:ee.debugInfo.handCount})]}),Q.jsxs("div",{className:"row",children:[Q.jsx("span",{children:"识别"}),Q.jsxs("b",{children:[ee.debugInfo.detectFps,"fps"]}),Q.jsxs("i",{children:[ee.debugInfo.detectMs,"ms/帧"]})]}),Q.jsxs("div",{className:"row",children:[Q.jsx("span",{children:"捏合比"}),Q.jsx("b",{children:ee.debugInfo.pinchRatio.toFixed(2)}),Q.jsx("i",{className:ee.debugInfo.pinched?"on":"",children:ee.debugInfo.pinched?"捏住":"松开"})]}),Q.jsxs("div",{className:"row",children:[Q.jsx("span",{children:"指针手张开"}),Q.jsx("b",{children:ee.debugInfo.pointerOpenness.toFixed(2)})]}),Q.jsxs("div",{className:"row",children:[Q.jsx("span",{children:"法术手张开"}),Q.jsx("b",{children:ee.debugInfo.spellPresent?ee.debugInfo.openness.toFixed(2):"—"}),Q.jsx("i",{children:ee.debugInfo.spellMode})]}),Q.jsxs("div",{className:"bar",children:[Q.jsx("div",{style:{width:`${Math.min(100,ee.debugInfo.pinchRatio*100)}%`}}),Q.jsx("s",{style:{left:`${zt.pinchOn*100}%`}}),Q.jsx("s",{style:{left:`${zt.pinchOff*100}%`}})]}),Q.jsxs("div",{className:"range",children:["捏合区间 ",ae(mt.pMin,mt.pMax)," · 张开区间 ",ae(mt.oMin,mt.oMax)]}),Q.jsxs("div",{className:"actions",children:[Q.jsx("button",{onClick:he,disabled:!Ft,children:"应用校准"}),Q.jsx("button",{onClick:Dt,children:"恢复默认"})]})]}),(ee.status==="running"||ee.status==="loading")&&Q.jsxs("div",{className:`hand-panel${ee.status==="running"?" live":""}`,children:[pt==="remote"&&!Rt?Q.jsx("canvas",{ref:ee.previewRef,className:"hand-preview",width:150,height:112}):Q.jsx("video",{ref:ee.videoRef,muted:!0,playsInline:!0}),Q.jsx("canvas",{ref:j,width:150,height:112}),Q.jsx("div",{className:"hand-tip",children:ee.message})]}),ee.status!=="running"&&ee.status!=="loading"&&ee.status!=="off"&&Q.jsx("div",{className:"hand-note",children:ee.message}),Q.jsx("div",{id:"hand-cursor",ref:N}),I&&Q.jsx("div",{className:"dropzone",children:Q.jsxs("div",{className:"box",children:[Q.jsx("h2",{children:"松手即可加入"}),Q.jsx("p",{children:"照片会在本地载入 · 数据只留在这台电脑"})]})}),$t&&Q.jsx("div",{className:"blessing-backdrop",onClick:()=>ge(null),children:Q.jsxs("div",{className:"blessing-card",onClick:ot=>ot.stopPropagation(),children:[Q.jsx("div",{className:"blessing-kicker",children:"🎁 圣诞盲盒 · 已拆开"}),Q.jsx("h2",{children:$t.title}),Q.jsx("p",{children:$t.text}),Q.jsx("button",{onClick:()=>ge(null),children:"收下这份祝福"})]})}),Be&&Pi&&Q.jsx("div",{className:"blessing-backdrop",onClick:()=>qe(null),children:Q.jsxs("div",{className:"blessing-card photo-modal",onClick:ot=>ot.stopPropagation(),children:[Q.jsx("div",{className:"blessing-kicker",children:"🎁 圣诞礼物盒 · 已拆开"}),Q.jsxs("div",{className:"photo-frame",children:[Q.jsx("img",{src:Pi.url,alt:ln[Pi.stored.id]||Pi.stored.name||"圣诞照片"}),Q.jsx("input",{className:"photo-note",value:ln[Pi.stored.id]??"",placeholder:"写一句备注…",maxLength:80,onChange:ot=>{const Bt=ot.target.value;Sn(Ot=>{const le={...Ot,[Pi.stored.id]:Bt};return UC(le),le})}})]}),Q.jsx("button",{onClick:()=>qe(null),children:"收好这份回忆"})]})}),Q.jsx("div",{id:"toast",className:b?"on":"",children:b}),Q.jsx("input",{ref:s,type:"file",accept:"image/*",multiple:!0,hidden:!0,onChange:ot=>{const Bt=Array.from(ot.target.files??[]);ot.target.value="",Bt.length&&He(Bt)}})]})}const LM=document.getElementById("root");if(!LM)throw new Error("找不到 #root 容器");M1.createRoot(LM).render(Q.jsx(Ct.StrictMode,{children:Q.jsx(PC,{})}));export{TC as H};
