var ZM=Object.defineProperty;var KM=(r,t,i)=>t in r?ZM(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var vt=(r,t,i)=>KM(r,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&s(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var sp={exports:{}},sc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var K_;function QM(){if(K_)return sc;K_=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:r,type:s,key:f,ref:l!==void 0?l:null,props:c}}return sc.Fragment=t,sc.jsx=i,sc.jsxs=i,sc}var Q_;function JM(){return Q_||(Q_=1,sp.exports=QM()),sp.exports}var Ot=JM(),rp={exports:{}},Te={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var J_;function $M(){if(J_)return Te;J_=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),y=Symbol.iterator;function T(U){return U===null||typeof U!="object"?null:(U=y&&U[y]||U["@@iterator"],typeof U=="function"?U:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function P(U,Y,ht){this.props=U,this.context=Y,this.refs=x,this.updater=ht||E}P.prototype.isReactComponent={},P.prototype.setState=function(U,Y){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,Y,"setState")},P.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function w(){}w.prototype=P.prototype;function b(U,Y,ht){this.props=U,this.context=Y,this.refs=x,this.updater=ht||E}var W=b.prototype=new w;W.constructor=b,M(W,P.prototype),W.isPureReactComponent=!0;var B=Array.isArray;function L(){}var z={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function C(U,Y,ht){var ct=ht.ref;return{$$typeof:r,type:U,key:Y,ref:ct!==void 0?ct:null,props:ht}}function H(U,Y){return C(U.type,Y,U.props)}function st(U){return typeof U=="object"&&U!==null&&U.$$typeof===r}function rt(U){var Y={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(ht){return Y[ht]})}var pt=/\/+/g;function ft(U,Y){return typeof U=="object"&&U!==null&&U.key!=null?rt(""+U.key):Y.toString(36)}function X(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(L,L):(U.status="pending",U.then(function(Y){U.status==="pending"&&(U.status="fulfilled",U.value=Y)},function(Y){U.status==="pending"&&(U.status="rejected",U.reason=Y)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function nt(U,Y,ht,ct,yt){var Rt=typeof U;(Rt==="undefined"||Rt==="boolean")&&(U=null);var dt=!1;if(U===null)dt=!0;else switch(Rt){case"bigint":case"string":case"number":dt=!0;break;case"object":switch(U.$$typeof){case r:case t:dt=!0;break;case v:return dt=U._init,nt(dt(U._payload),Y,ht,ct,yt)}}if(dt)return yt=yt(U),dt=ct===""?"."+ft(U,0):ct,B(yt)?(ht="",dt!=null&&(ht=dt.replace(pt,"$&/")+"/"),nt(yt,Y,ht,"",function(pe){return pe})):yt!=null&&(st(yt)&&(yt=H(yt,ht+(yt.key==null||U&&U.key===yt.key?"":(""+yt.key).replace(pt,"$&/")+"/")+dt)),Y.push(yt)),1;dt=0;var gt=ct===""?".":ct+":";if(B(U))for(var Nt=0;Nt<U.length;Nt++)ct=U[Nt],Rt=gt+ft(ct,Nt),dt+=nt(ct,Y,ht,Rt,yt);else if(Nt=T(U),typeof Nt=="function")for(U=Nt.call(U),Nt=0;!(ct=U.next()).done;)ct=ct.value,Rt=gt+ft(ct,Nt++),dt+=nt(ct,Y,ht,Rt,yt);else if(Rt==="object"){if(typeof U.then=="function")return nt(X(U),Y,ht,ct,yt);throw Y=String(U),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.")}return dt}function Z(U,Y,ht){if(U==null)return U;var ct=[],yt=0;return nt(U,ct,"","",function(Rt){return Y.call(ht,Rt,yt++)}),ct}function G(U){if(U._status===-1){var Y=U._result,ht=Y();ht.then(function(ct){(U._status===0||U._status===-1)&&(U._status=1,U._result=ct,ht.status===void 0&&(ht.status="fulfilled",ht.value=ct))},function(ct){(U._status===0||U._status===-1)&&(U._status=2,U._result=ct,ht.status===void 0&&(ht.status="rejected",ht.reason=ct))}),U._status===-1&&(U._status=0,U._result=ht)}if(U._status===1)return U._result.default;throw U._result}var $=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Y=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(Y))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function _t(U){var Y=z.T,ht={};ht.types=Y!==null?Y.types:null,z.T=ht;try{var ct=U(),yt=z.S;yt!==null&&yt(ht,ct),typeof ct=="object"&&ct!==null&&typeof ct.then=="function"&&ct.then(L,$)}catch(Rt){$(Rt)}finally{Y!==null&&ht.types!==null&&(Y.types=ht.types),z.T=Y}}function wt(U){var Y=z.T;if(Y!==null){var ht=Y.types;ht===null?Y.types=[U]:ht.indexOf(U)===-1&&ht.push(U)}else _t(wt.bind(null,U))}var It={map:Z,forEach:function(U,Y,ht){Z(U,function(){Y.apply(this,arguments)},ht)},count:function(U){var Y=0;return Z(U,function(){Y++}),Y},toArray:function(U){return Z(U,function(Y){return Y})||[]},only:function(U){if(!st(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return Te.Activity=g,Te.Children=It,Te.Component=P,Te.Fragment=i,Te.Profiler=l,Te.PureComponent=b,Te.StrictMode=s,Te.Suspense=p,Te.ViewTransition=_,Te.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,Te.__COMPILER_RUNTIME={__proto__:null,c:function(U){return z.H.useMemoCache(U)}},Te.addTransitionType=wt,Te.cache=function(U){return function(){return U.apply(null,arguments)}},Te.cacheSignal=function(){return null},Te.cloneElement=function(U,Y,ht){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var ct=M({},U.props),yt=U.key;if(Y!=null)for(Rt in Y.key!==void 0&&(yt=""+Y.key),Y)!D.call(Y,Rt)||Rt==="key"||Rt==="__self"||Rt==="__source"||Rt==="ref"&&Y.ref===void 0||(ct[Rt]=Y[Rt]);var Rt=arguments.length-2;if(Rt===1)ct.children=ht;else if(1<Rt){for(var dt=Array(Rt),gt=0;gt<Rt;gt++)dt[gt]=arguments[gt+2];ct.children=dt}return C(U.type,yt,ct)},Te.createContext=function(U){return U={$$typeof:f,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:c,_context:U},U},Te.createElement=function(U,Y,ht){var ct,yt={},Rt=null;if(Y!=null)for(ct in Y.key!==void 0&&(Rt=""+Y.key),Y)D.call(Y,ct)&&ct!=="key"&&ct!=="__self"&&ct!=="__source"&&(yt[ct]=Y[ct]);var dt=arguments.length-2;if(dt===1)yt.children=ht;else if(1<dt){for(var gt=Array(dt),Nt=0;Nt<dt;Nt++)gt[Nt]=arguments[Nt+2];yt.children=gt}if(U&&U.defaultProps)for(ct in dt=U.defaultProps,dt)yt[ct]===void 0&&(yt[ct]=dt[ct]);return C(U,Rt,yt)},Te.createRef=function(){return{current:null}},Te.forwardRef=function(U){return{$$typeof:d,render:U}},Te.isValidElement=st,Te.lazy=function(U){return{$$typeof:v,_payload:{_status:-1,_result:U},_init:G}},Te.memo=function(U,Y){return{$$typeof:m,type:U,compare:Y===void 0?null:Y}},Te.startTransition=_t,Te.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},Te.use=function(U){return z.H.use(U)},Te.useActionState=function(U,Y,ht){return z.H.useActionState(U,Y,ht)},Te.useCallback=function(U,Y){return z.H.useCallback(U,Y)},Te.useContext=function(U){return z.H.useContext(U)},Te.useDebugValue=function(){},Te.useDeferredValue=function(U,Y){return z.H.useDeferredValue(U,Y)},Te.useEffect=function(U,Y){return z.H.useEffect(U,Y)},Te.useEffectEvent=function(U){return z.H.useEffectEvent(U)},Te.useId=function(){return z.H.useId()},Te.useImperativeHandle=function(U,Y,ht){return z.H.useImperativeHandle(U,Y,ht)},Te.useInsertionEffect=function(U,Y){return z.H.useInsertionEffect(U,Y)},Te.useLayoutEffect=function(U,Y){return z.H.useLayoutEffect(U,Y)},Te.useMemo=function(U,Y){return z.H.useMemo(U,Y)},Te.useOptimistic=function(U,Y){return z.H.useOptimistic(U,Y)},Te.useReducer=function(U,Y,ht){return z.H.useReducer(U,Y,ht)},Te.useRef=function(U){return z.H.useRef(U)},Te.useState=function(U){return z.H.useState(U)},Te.useSyncExternalStore=function(U,Y,ht){return z.H.useSyncExternalStore(U,Y,ht)},Te.useTransition=function(){return z.H.useTransition()},Te.version="19.3.1",Te}var $_;function Lm(){return $_||($_=1,rp.exports=$M()),rp.exports}var dn=Lm(),op={exports:{}},rc={},lp={exports:{}},cp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ty;function tT(){return ty||(ty=1,(function(r){function t(X,nt){var Z=X.length;X.push(nt);t:for(;0<Z;){var G=Z-1>>>1,$=X[G];if(0<l($,nt))X[G]=nt,X[Z]=$,Z=G;else break t}}function i(X){return X.length===0?null:X[0]}function s(X){if(X.length===0)return null;var nt=X[0],Z=X.pop();if(Z!==nt){X[0]=Z;t:for(var G=0,$=X.length,_t=$>>>1;G<_t;){var wt=2*(G+1)-1,It=X[wt],U=wt+1,Y=X[U];if(0>l(It,Z))U<$&&0>l(Y,It)?(X[G]=Y,X[U]=Z,G=U):(X[G]=It,X[wt]=Z,G=wt);else if(U<$&&0>l(Y,Z))X[G]=Y,X[U]=Z,G=U;else break t}}return nt}function l(X,nt){var Z=X.sortIndex-nt.sortIndex;return Z!==0?Z:X.id-nt.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var f=Date,d=f.now();r.unstable_now=function(){return f.now()-d}}var p=[],m=[],v=1,g=null,_=3,y=!1,T=!1,E=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,w=typeof setImmediate<"u"?setImmediate:null;function b(X){for(var nt=i(m);nt!==null;){if(nt.callback===null)s(m);else if(nt.startTime<=X)s(m),nt.sortIndex=nt.expirationTime,t(p,nt);else break;nt=i(m)}}function W(X){if(E=!1,b(X),!T)if(i(p)!==null)T=!0,B||(B=!0,st());else{var nt=i(m);nt!==null&&ft(W,nt.startTime-X)}}var B=!1,L=-1,z=5,D=-1;function C(){return M?!0:!(r.unstable_now()-D<z)}function H(){if(M=!1,B){var X=r.unstable_now();D=X;var nt=!0;try{t:{T=!1,E&&(E=!1,P(L),L=-1),y=!0;var Z=_;try{e:{for(b(X),g=i(p);g!==null&&!(g.expirationTime>X&&C());){var G=g.callback;if(typeof G=="function"){g.callback=null,_=g.priorityLevel;var $=G(g.expirationTime<=X);if(X=r.unstable_now(),typeof $=="function"){g.callback=$,b(X),nt=!0;break e}g===i(p)&&s(p),b(X)}else s(p);g=i(p)}if(g!==null)nt=!0;else{var _t=i(m);_t!==null&&ft(W,_t.startTime-X),nt=!1}}break t}finally{g=null,_=Z,y=!1}nt=void 0}}finally{nt?st():B=!1}}}var st;if(typeof w=="function")st=function(){w(H)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,pt=rt.port2;rt.port1.onmessage=H,st=function(){pt.postMessage(null)}}else st=function(){x(H,0)};function ft(X,nt){L=x(function(){X(r.unstable_now())},nt)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(X){X.callback=null},r.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<X?Math.floor(1e3/X):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_next=function(X){switch(_){case 1:case 2:case 3:var nt=3;break;default:nt=_}var Z=_;_=nt;try{return X()}finally{_=Z}},r.unstable_requestPaint=function(){M=!0},r.unstable_runWithPriority=function(X,nt){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var Z=_;_=X;try{return nt()}finally{_=Z}},r.unstable_scheduleCallback=function(X,nt,Z){var G=r.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?G+Z:G):Z=G,X){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=Z+$,X={id:v++,callback:nt,priorityLevel:X,startTime:Z,expirationTime:$,sortIndex:-1},Z>G?(X.sortIndex=Z,t(m,X),i(p)===null&&X===i(m)&&(E?(P(L),L=-1):E=!0,ft(W,Z-G))):(X.sortIndex=$,t(p,X),T||y||(T=!0,B||(B=!0,st()))),X},r.unstable_shouldYield=C,r.unstable_wrapCallback=function(X){var nt=_;return function(){var Z=_;_=nt;try{return X.apply(this,arguments)}finally{_=Z}}}})(cp)),cp}var ey;function eT(){return ey||(ey=1,lp.exports=tT()),lp.exports}var up={exports:{}},$n={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ny;function nT(){if(ny)return $n;ny=1;var r=Lm();function t(v){var g="https://react.dev/errors/"+v;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)g+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),f=Symbol.for("react.optimistic_key");function d(v,g,_){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===f?f:""+y,children:v,containerInfo:g,implementation:_}}var p=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,g){if(v==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return $n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,$n.browser=function(v){return{$$typeof:c,_reason:v}},$n.createPortal=function(v,g){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return d(v,g,null,_)},$n.flushSync=function(v){var g=p.T,_=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=g,s.p=_,s.d.f()}},$n.preconnect=function(v,g){typeof v=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(v,g))},$n.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},$n.preinit=function(v,g){if(typeof v=="string"&&g&&typeof g.as=="string"){var _=g.as,y=m(_,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,E=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;_==="style"?s.d.S(v,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:y,integrity:T,fetchPriority:E}):_==="script"&&s.d.X(v,{crossOrigin:y,integrity:T,fetchPriority:E,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},$n.preinitModule=function(v,g){if(typeof v=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var _=m(g.as,g.crossOrigin);s.d.M(v,{crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(v)},$n.preload=function(v,g){if(typeof v=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var _=g.as,y=m(_,g.crossOrigin);s.d.L(v,_,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},$n.preloadModule=function(v,g){if(typeof v=="string")if(g){var _=m(g.as,g.crossOrigin);s.d.m(v,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(v)},$n.requestFormReset=function(v){s.d.r(v)},$n.unstable_batchedUpdates=function(v,g){return v(g)},$n.useFormState=function(v,g,_){return p.H.useFormState(v,g,_)},$n.useFormStatus=function(){return p.H.useHostTransitionStatus()},$n.version="19.3.1",$n}var iy;function iT(){if(iy)return up.exports;iy=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),up.exports=nT(),up.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ay;function aT(){if(ay)return rc;ay=1;var r=eT(),t=Lm(),i=iT();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function f(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,o=n;;){var u=a.return;if(u===null)break;var h=u.alternate;if(h===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===h.child){for(h=u.child;h;){if(h===a)return p(u),e;if(h===o)return p(u),n;h=h.sibling}throw Error(s(188))}if(a.return!==o.return)a=u,o=h;else{for(var S=!1,R=u.child;R;){if(R===a){S=!0,a=u,o=h;break}if(R===o){S=!0,o=u,a=h;break}R=R.sibling}if(!S){for(R=h.child;R;){if(R===a){S=!0,a=h,o=u;break}if(R===o){S=!0,o=h,a=u;break}R=R.sibling}if(!S)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function v(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=v(e),n!==null)return n;e=e.sibling}return null}function g(e,n,a,o,u,h){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,o,u,h)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,a,o,u,h))return!0;e=e.sibling}return!1}function _(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function y(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function T(e){var n=[null,null],a=_(e);return a===null||E(n,e,a.child,{foundSelf:!1}),n}function E(e,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&E(e,n,a.child,o))return!0;a=a.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,P=null;function w(e,n,a){return e===a?!0:e===n?(x=e,!0):!1}function b(e,n,a){return e===a?(P=e,!1):e===n?(P!==null&&(x=e),!0):!1}function W(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function B(e,n,a){for(var o=0,u=e;u;u=a(u))o++;u=0;for(var h=n;h;h=a(h))u++;for(;0<o-u;)e=a(e),o--;for(;0<u-o;)n=a(n),u--;for(;o--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var L=Object.assign,z=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),st=Symbol.for("react.strict_mode"),rt=Symbol.for("react.profiler"),pt=Symbol.for("react.consumer"),ft=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),nt=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),G=Symbol.for("react.memo"),$=Symbol.for("react.lazy"),_t=Symbol.for("react.activity"),wt=Symbol.for("react.legacy_hidden"),It=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),Y=Symbol.for("react.recoverable"),ht=Symbol.iterator;function ct(e){return e===null||typeof e!="object"?null:(e=ht&&e[ht]||e["@@iterator"],typeof e=="function"?e:null)}var yt=Symbol.for("react.client.reference");function Rt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===yt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case H:return"Fragment";case rt:return"Profiler";case st:return"StrictMode";case nt:return"Suspense";case Z:return"SuspenseList";case _t:return"Activity";case U:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case C:return"Portal";case ft:return e.displayName||"Context";case pt:return(e._context.displayName||"Context")+".Consumer";case X:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case G:return n=e.displayName||null,n!==null?n:Rt(e.type)||"Memo";case $:n=e._payload,e=e._init;try{return Rt(e(n))}catch{}}return null}var dt=Array.isArray,gt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Nt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,pe={pending:!1,data:null,method:null,action:null},Q=[],Bt=-1;function Gt(e){return{current:e}}function re(e){0>Bt||(e.current=Q[Bt],Q[Bt]=null,Bt--)}function zt(e,n){Bt++,Q[Bt]=e.current,e.current=n}var ve=Gt(null),ee=Gt(null),O=Gt(null),N=Gt(null);function V(e,n){switch(zt(O,n),zt(ee,e),zt(ve,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?s_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=s_(n),e=r_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}re(ve),zt(ve,e)}function Et(){re(ve),re(ee),re(O)}function Ct(e){var n=e.memoizedState;n!==null&&(bo._currentValue=n.memoizedState,zt(N,e)),n=ve.current;var a=r_(n,e.type);n!==a&&(zt(ee,e),zt(ve,a))}function Mt(e){ee.current===e&&(re(ve),re(ee)),N.current===e&&(re(N),bo._currentValue=pe)}var ie,Vt;function Yt(e){if(ie===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ie=n&&n[1]||"",Vt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ie+e+Vt}var Ne=!1;function Pt(e,n){if(!e||Ne)return"";Ne=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var St=function(){throw Error()};if(Object.defineProperty(St.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(St,[])}catch(Ft){var J=Ft}Reflect.construct(e,[],St)}else{try{St.call()}catch(Ft){J=Ft}St=!1;try{var lt=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),St=!0,new e}finally{St&&(lt!==void 0?Object.defineProperty(e.prototype,"props",lt):delete e.prototype.props)}}}else{try{throw Error()}catch(Ft){J=Ft}(St=e())&&typeof St.catch=="function"&&St.catch(function(){})}}catch(Ft){if(Ft&&J&&typeof Ft.stack=="string")return[Ft.stack,J.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=o.DetermineComponentFrameRoot(),S=h[0],R=h[1];if(S&&R){var F=S.split(`
`),et=R.split(`
`);for(u=o=0;o<F.length&&!F[o].includes("DetermineComponentFrameRoot");)o++;for(;u<et.length&&!et[u].includes("DetermineComponentFrameRoot");)u++;if(o===F.length||u===et.length)for(o=F.length-1,u=et.length-1;1<=o&&0<=u&&F[o]!==et[u];)u--;for(;1<=o&&0<=u;o--,u--)if(F[o]!==et[u]){if(o!==1||u!==1)do if(o--,u--,0>u||F[o]!==et[u]){var ut=`
`+F[o].replace(" at new "," at ");return e.displayName&&ut.includes("<anonymous>")&&(ut=ut.replace("<anonymous>",e.displayName)),ut}while(1<=o&&0<=u);break}}}finally{Ne=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Yt(a):""}function Jt(e,n){switch(e.tag){case 26:case 27:case 5:return Yt(e.type);case 16:return Yt("Lazy");case 13:return e.child!==n&&n!==null?Yt("Suspense Fallback"):Yt("Suspense");case 19:return Yt("SuspenseList");case 0:case 15:return Pt(e.type,!1);case 11:return Pt(e.type.render,!1);case 1:return Pt(e.type,!0);case 31:return Yt("Activity");case 30:return Yt("ViewTransition");default:return""}}function le(e){try{var n="",a=null;do n+=Jt(e,a),a=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var fe=Object.prototype.hasOwnProperty,ne=r.unstable_scheduleCallback,Re=r.unstable_cancelCallback,Se=r.unstable_shouldYield,je=r.unstable_requestPaint,K=r.unstable_now,kt=r.unstable_getCurrentPriorityLevel,mt=r.unstable_ImmediatePriority,bt=r.unstable_UserBlockingPriority,Ht=r.unstable_NormalPriority,qt=r.unstable_LowPriority,_e=r.unstable_IdlePriority,ze=r.log,vn=r.unstable_setDisableYieldValue,Ee=null,Qe=null;function An(e){if(typeof ze=="function"&&vn(e),Qe&&typeof Qe.setStrictMode=="function")try{Qe.setStrictMode(Ee,e)}catch{}}var In=Math.clz32?Math.clz32:Qs,Vr=Math.log,$i=Math.LN2;function Qs(e){return e>>>=0,e===0?32:31-(Vr(e)/$i|0)|0}var Pa=256,La=262144,ta=4194304;function Bi(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ii(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var u=0,h=e.suspendedLanes,S=e.pingedLanes;e=e.warmLanes;var R=o&134217727;return R!==0?(o=R&~h,o!==0?u=Bi(o):(S&=R,S!==0?u=Bi(S):a||(a=R&~e,a!==0&&(u=Bi(a))))):(R=o&~h,R!==0?u=Bi(R):S!==0?u=Bi(S):a||(a=o&~e,a!==0&&(u=Bi(a)))),u===0?0:n!==0&&n!==u&&(n&h)===0&&(h=u&-u,a=n&-n,h>=a||h===32&&(a&4194048)!==0)?n:u}function va(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function cs(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var o=31-In(a),u=1<<o;n|=e[o],a&=~u}return n}function Ac(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pl(){var e=ta;return ta<<=1,(ta&62914560)===0&&(ta=4194304),e}function Tt(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function A(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function k(e,n,a,o,u,h){var S=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var R=e.entanglements,F=e.expirationTimes,et=e.hiddenUpdates;for(a=S&~a;0<a;){var ut=31-In(a),St=1<<ut;R[ut]=0,F[ut]=-1;var J=et[ut];if(J!==null)for(et[ut]=null,ut=0;ut<J.length;ut++){var lt=J[ut];lt!==null&&(lt.lane&=-536870913)}a&=~St}o!==0&&at(e,o,0),h!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=h&~(S&~n))}function at(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-In(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function it(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-In(a),u=1<<o;u&n|e[o]&n&&(e[o]|=n),a&=~u}}function j(e,n){var a=n&-n;return a=(a&42)!==0?1:Dt(a),(a&(e.suspendedLanes|n))!==0?0:a}function Dt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function At(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Zt(){var e=Nt.p;return e!==0?e:(e=window.event,e===void 0?32:k_(e.type))}function $t(e,n){var a=Nt.p;try{return Nt.p=e,n()}finally{Nt.p=a}}var ce=Math.random().toString(36).slice(2),Kt="__reactFiber$"+ce,Lt="__reactProps$"+ce,ye="__reactContainer$"+ce,Ue="__reactEvents$"+ce,xe="__reactListeners$"+ce,ke="__reactHandles$"+ce,Ut="__reactResources$"+ce,te="__reactMarker$"+ce,_n="__reactLoad$"+ce;function Me(e){delete e[Kt],delete e[Lt],delete e[xe],delete e[ke]}function En(e){var n;if(n=e[Kt])return n;for(var a=e.parentNode;a;){if(n=a[ye]||a[Kt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=T_(e);e!==null;){if(a=e[Kt])return a;e=T_(e)}return n}e=a,a=e.parentNode}return null}function Yn(e){if(e=e[Kt]||e[ye]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function ue(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function Qt(e){var n=e[Ut];return n||(n=e[Ut]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function se(e){e[te]=!0}function an(e){e[_n]=void 0}var xn=new Set,He={};function de(e,n){pn(e,n),pn(e+"Capture",n)}function pn(e,n){for(He[e]=n,e=0;e<n.length;e++)xn.add(n[e])}var Fn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),sn={},Un={};function _a(e){return fe.call(Un,e)?!0:fe.call(sn,e)?!1:Fn.test(e)?Un[e]=!0:(sn[e]=!0,!1)}var Oe=!1;function Js(){var e=Oe;return Oe=!1,e}function ya(e,n,a){if(_a(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function us(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function Si(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,o)}}function qn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Mi(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Fi(e,n,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,h=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(S){a=""+S,h.call(this,S)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function $s(e){if(!e._valueTracker){var n=Mi(e)?"checked":"value";e._valueTracker=Fi(e,n,""+e[n])}}function wc(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=Mi(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}var Fh=/[\n"\\]/g;function di(e){return e.replace(Fh,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function tr(e,n,a,o,u,h,S,R){e.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?e.type=S:e.removeAttribute("type"),n!=null?S==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+qn(n)):e.value!==""+qn(n)&&(e.value=""+qn(n)):S!=="submit"&&S!=="reset"||e.removeAttribute("value"),n!=null?S==="number"&&e.value==n?Xr(e,qn(e.value)):Xr(e,qn(n)):a!=null?Xr(e,qn(a)):o!=null&&e.removeAttribute("value"),u==null&&h!=null&&(e.defaultChecked=!!h),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?e.name=""+qn(R):e.removeAttribute("name")}function kr(e,n,a,o,u,h,S,R){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.type=h),n!=null||a!=null){if(!(h!=="submit"&&h!=="reset"||n!=null)){$s(e);return}a=a!=null?""+qn(a):"",n=n!=null?""+qn(n):a,R||n===e.value||(e.value=n),e.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=R?e.checked:!!o,e.defaultChecked=!!o,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(e.name=S),$s(e)}function Xr(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Oa(e,n,a,o){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&o&&(e[a].defaultSelected=!0)}else{for(a=""+qn(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,o&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function ml(e,n,a){if(n!=null&&(n=""+qn(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+qn(a):""}function Rc(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(dt(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=qn(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),$s(e)}function hs(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var Hh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Cc(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||Hh.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Dc(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="",Oe=!0);for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&(Cc(e,u,o),Oe=!0)}else for(var h in n)n.hasOwnProperty(h)&&Cc(e,h,n[h])}function gl(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),pi=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function er(e){return pi.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Hi(){}var fs=null;function xa(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ds=null,ps=null;function vl(e){var n=Yn(e);if(n&&(e=n.stateNode)){var a=e[Lt]||null;t:switch(e=n.stateNode,n.type){case"input":if(tr(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+di(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var u=o[Lt]||null;if(!u)throw Error(s(90));tr(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&wc(o)}break t;case"textarea":ml(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Oa(e,!!a.multiple,n,!1)}}}var Wr=!1;function Nc(e,n,a){if(Wr)return e(n,a);Wr=!0;try{var o=e(n);return o}finally{if(Wr=!1,(ds!==null||ps!==null)&&(Nu(),ds&&(n=ds,e=ps,ps=ds=null,vl(n),e)))for(n=0;n<e.length;n++)vl(e[n])}}function nr(e,n){var a=e.stateNode;if(a===null)return null;var o=a[Lt]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_l=!1;if(ea)try{var ir={};Object.defineProperty(ir,"passive",{get:function(){_l=!0}}),window.addEventListener("test",ir,ir),window.removeEventListener("test",ir,ir)}catch{_l=!1}var ms=null,Vh=null,Uc=null;function e0(){if(Uc)return Uc;var e,n=Vh,a=n.length,o,u="value"in ms?ms.value:ms.textContent,h=u.length;for(e=0;e<a&&n[e]===u[e];e++);var S=a-e;for(o=1;o<=S&&n[a-o]===u[h-o];o++);return Uc=u.slice(e,1<o?1-o:void 0)}function Pc(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Lc(){return!0}function n0(){return!1}function si(e){function n(a,o,u,h,S){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=h,this.target=S,this.currentTarget=null;for(var R in e)e.hasOwnProperty(R)&&(a=e[R],this[R]=a?a(h):h[R]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Lc:n0,this.isPropagationStopped=n0,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Lc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Lc)},persist:function(){},isPersistent:Lc}),n}var gs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Oc=si(gs),yl=L({},gs,{view:0,detail:0}),xS=si(yl),kh,Xh,xl,zc=L({},yl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yh,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==xl&&(xl&&e.type==="mousemove"?(kh=e.screenX-xl.screenX,Xh=e.screenY-xl.screenY):Xh=kh=0,xl=e),kh)},movementY:function(e){return"movementY"in e?e.movementY:Xh}}),i0=si(zc),SS=L({},zc,{dataTransfer:0}),MS=si(SS),TS=L({},yl,{relatedTarget:0}),Wh=si(TS),ES=L({},gs,{animationName:0,elapsedTime:0,pseudoElement:0}),bS=si(ES),AS=L({},gs,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),wS=si(AS),RS=L({},gs,{data:0}),a0=si(RS),CS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},DS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},NS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function US(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=NS[e])?!!n[e]:!1}function Yh(){return US}var PS=L({},yl,{key:function(e){if(e.key){var n=CS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Pc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?DS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yh,charCode:function(e){return e.type==="keypress"?Pc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Pc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),LS=si(PS),OS=L({},zc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),s0=si(OS),zS=L({},gs,{submitter:0}),BS=si(zS),IS=L({},yl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yh}),FS=si(IS),HS=L({},gs,{propertyName:0,elapsedTime:0,pseudoElement:0}),GS=si(HS),VS=L({},zc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),kS=si(VS),XS=L({},gs,{newState:0,oldState:0,source:0}),WS=si(XS),YS=[9,13,27,32],qh=ea&&"CompositionEvent"in window,Sl=null;ea&&"documentMode"in document&&(Sl=document.documentMode);var qS=ea&&"TextEvent"in window&&!Sl,r0=ea&&(!qh||Sl&&8<Sl&&11>=Sl),o0=" ",l0=!1;function c0(e,n){switch(e){case"keyup":return YS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function u0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Yr=!1;function jS(e,n){switch(e){case"compositionend":return u0(n);case"keypress":return n.which!==32?null:(l0=!0,o0);case"textInput":return e=n.data,e===o0&&l0?null:e;default:return null}}function ZS(e,n){if(Yr)return e==="compositionend"||!qh&&c0(e,n)?(e=e0(),Uc=Vh=ms=null,Yr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return r0&&n.locale!=="ko"?null:n.data;default:return null}}var KS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function h0(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!KS[e.type]:n==="textarea"}function f0(e,n,a,o){ds?ps?ps.push(o):ps=[o]:ds=o,n=Bu(n,"onChange"),0<n.length&&(a=new Oc("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var Ml=null,Tl=null;function QS(e){$v(e,0)}function Bc(e){var n=ue(e);if(wc(n))return e}function d0(e,n){if(e==="change")return n}var p0=!1;if(ea){var jh;if(ea){var Zh="oninput"in document;if(!Zh){var m0=document.createElement("div");m0.setAttribute("oninput","return;"),Zh=typeof m0.oninput=="function"}jh=Zh}else jh=!1;p0=jh&&(!document.documentMode||9<document.documentMode)}function g0(){Ml&&(Ml.detachEvent("onpropertychange",v0),Tl=Ml=null)}function v0(e){if(e.propertyName==="value"&&Bc(Tl)){var n=[];f0(n,Tl,e,xa(e)),Nc(QS,n)}}function JS(e,n,a){e==="focusin"?(g0(),Ml=n,Tl=a,Ml.attachEvent("onpropertychange",v0)):e==="focusout"&&g0()}function $S(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Bc(Tl)}function t1(e,n){if(e==="click")return Bc(n)}function e1(e,n){if(e==="input"||e==="change")return Bc(n)}function n1(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Ti=typeof Object.is=="function"?Object.is:n1;function El(e,n){if(Ti(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!fe.call(n,u)||!Ti(e[u],n[u]))return!1}return!0}function Kh(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function _0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function y0(e,n){var a=_0(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=_0(a)}}function x0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?x0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function S0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Kh(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Kh(e.document)}return n}function Qh(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var i1=ea&&"documentMode"in document&&11>=document.documentMode,qr=null,Jh=null,bl=null,$h=!1;function M0(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;$h||qr==null||qr!==Kh(o)||(o=qr,"selectionStart"in o&&Qh(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),bl&&El(bl,o)||(bl=o,o=Bu(Jh,"onSelect"),0<o.length&&(n=new Oc("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=qr)))}function ar(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var jr={animationend:ar("Animation","AnimationEnd"),animationiteration:ar("Animation","AnimationIteration"),animationstart:ar("Animation","AnimationStart"),transitionrun:ar("Transition","TransitionRun"),transitionstart:ar("Transition","TransitionStart"),transitioncancel:ar("Transition","TransitionCancel"),transitionend:ar("Transition","TransitionEnd")},tf={},T0={};ea&&(T0=document.createElement("div").style,"AnimationEvent"in window||(delete jr.animationend.animation,delete jr.animationiteration.animation,delete jr.animationstart.animation),"TransitionEvent"in window||delete jr.transitionend.transition);function sr(e){if(tf[e])return tf[e];if(!jr[e])return e;var n=jr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in T0)return tf[e]=n[a];return e}var E0=sr("animationend"),b0=sr("animationiteration"),A0=sr("animationstart"),a1=sr("transitionrun"),s1=sr("transitionstart"),r1=sr("transitioncancel"),w0=sr("transitionend"),R0=new Map,ef="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ef.push("scrollEnd");function na(e,n){R0.set(e,n),de(n,[e])}var o1=0;function za(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=ra.identifierPrefix;var a=o1++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function C0(e){if(e==null||typeof e=="string")return e;var n=null,a=mo;if(a!==null)for(var o=0;o<a.length;o++){var u=e[a[o]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??e.default}function Ba(e,n){return e=C0(e),n=C0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Ic=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Gi=[],Zr=0,nf=0;function Fc(){for(var e=Zr,n=nf=Zr=0;n<e;){var a=Gi[n];Gi[n++]=null;var o=Gi[n];Gi[n++]=null;var u=Gi[n];Gi[n++]=null;var h=Gi[n];if(Gi[n++]=null,o!==null&&u!==null){var S=o.pending;S===null?u.next=u:(u.next=S.next,S.next=u),o.pending=u}h!==0&&D0(a,u,h)}}function Hc(e,n,a,o){Gi[Zr++]=e,Gi[Zr++]=n,Gi[Zr++]=a,Gi[Zr++]=o,nf|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function af(e,n,a,o){return Hc(e,n,a,o),Gc(e)}function rr(e,n){return Hc(e,null,null,n),Gc(e)}function D0(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var u=!1,h=e.return;h!==null;)h.childLanes|=a,o=h.alternate,o!==null&&(o.childLanes|=a),h.tag===22&&(e=h.stateNode,e===null||e._visibility&1||(u=!0)),e=h,h=h.return;return e.tag===3?(h=e.stateNode,u&&n!==null&&(u=31-In(a),e=h.hiddenUpdates,o=e[u],o===null?e[u]=[n]:o.push(n),n.lane=a|536870912),h):null}function Gc(e){if(50<ql)throw ql=0,Du=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Kr={};function l1(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mi(e,n,a,o){return new l1(e,n,a,o)}function sf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ia(e,n){var a=e.alternate;return a===null?(a=mi(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function N0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Vc(e,n,a,o,u,h){var S=0;if(o=e,typeof o=="function")sf(o)&&(S=1);else if(typeof o=="string")S=zM(e,a,ve.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(o){case _t:return e=mi(31,a,n,u),e.elementType=_t,e.lanes=h,e;case H:return or(a.children,u,h,n);case st:S=8,u|=24;break;case rt:return e=mi(12,a,n,u|2),e.elementType=rt,e.lanes=h,e;case nt:return e=mi(13,a,n,u),e.elementType=nt,e.lanes=h,e;case Z:return e=mi(19,a,n,u),e.elementType=Z,e.lanes=h,e;case wt:case U:return e=u|32,e=mi(30,a,n,e),e.elementType=U,e.lanes=h,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case ft:S=10;break t;case pt:S=9;break t;case X:S=11;break t;case G:S=14;break t;case $:S=16,o=null;break t}S=29,a=Error(s(130,e===null?"null":typeof e,"")),o=null}return n=mi(S,a,n,u),n.elementType=e,n.type=o,n.lanes=h,n}function or(e,n,a,o){return e=mi(7,e,o,n),e.lanes=a,e}function rf(e,n,a){return e=mi(6,e,null,n),e.lanes=a,e}function U0(e){var n=mi(18,null,null,0);return n.stateNode=e,n}function of(e,n,a){return n=mi(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var P0=new WeakMap;function Vi(e,n){if(typeof e=="object"&&e!==null){var a=P0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:le(n)},P0.set(e,n),n)}return{value:e,source:n,stack:le(n)}}var Qr=[],Jr=0,kc=null,Al=0,ki=[],Xi=0,vs=null,Sa=1,Ma="";function Fa(e,n){Qr[Jr++]=Al,Qr[Jr++]=kc,kc=e,Al=n}function L0(e,n,a){ki[Xi++]=Sa,ki[Xi++]=Ma,ki[Xi++]=vs,vs=e;var o=Sa;e=Ma;var u=32-In(o)-1;o&=~(1<<u),a+=1;var h=32-In(n)+u;if(30<h){var S=u-u%5;h=(o&(1<<S)-1).toString(32),o>>=S,u-=S,Sa=1<<32-In(n)+u|a<<u|o,Ma=h+e}else Sa=1<<h|a<<u|o,Ma=e}function Xc(e){e.return!==null&&(Fa(e,1),L0(e,1,0))}function lf(e){for(;e===kc;)kc=Qr[--Jr],Qr[Jr]=null,Al=Qr[--Jr],Qr[Jr]=null;for(;e===vs;)vs=ki[--Xi],ki[Xi]=null,Ma=ki[--Xi],ki[Xi]=null,Sa=ki[--Xi],ki[Xi]=null}function O0(e,n){ki[Xi++]=Sa,ki[Xi++]=Ma,ki[Xi++]=vs,Sa=n.id,Ma=n.overflow,vs=e}var Hn=null,hn=null,Le=!1,_s=null,Wi=!1,cf=Error(s(519));function ys(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw wl(Vi(n,e)),cf}function z0(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[Kt]=e,n[Lt]=o,a){case"dialog":Ie("cancel",n),Ie("close",n);break;case"iframe":case"object":case"embed":Ie("load",n);break;case"video":case"audio":for(a=0;a<Zl.length;a++)Ie(Zl[a],n);break;case"source":Ie("error",n);break;case"img":case"image":case"link":Ie("error",n),Ie("load",n);break;case"details":Ie("toggle",n);break;case"input":Ie("invalid",n),kr(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Ie("invalid",n);break;case"textarea":Ie("invalid",n),Rc(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||i_(n.textContent,a)?(o.popover!=null&&(Ie("beforetoggle",n),Ie("toggle",n)),o.onScroll!=null&&Ie("scroll",n),o.onScrollEnd!=null&&Ie("scrollend",n),o.onClick!=null&&(n.onclick=Hi),n=!0):n=!1,n||ys(e,!0)}function Wc(e){for(Hn=e.return;Hn;)switch(Hn.tag){case 5:case 31:case 13:Wi=!1;return;case 27:case 3:Wi=!0;return;default:Hn=Hn.return}}function $r(e){if(e!==Hn)return!1;if(!Le)return Wc(e),Le=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Fd(e.type,e.memoizedProps)),a=!a),a&&hn&&ys(e),Wc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));hn=M_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));hn=M_(e)}else n===27?(n=hn,Os(e.type)?(e=jd,jd=null,hn=e):hn=n):hn=Hn?qi(e.stateNode.nextSibling):null;return!0}function lr(){hn=Hn=null,Le=!1}function uf(){var e=_s;return e!==null&&(_i===null?_i=e:_i.push.apply(_i,e),_s=null),e}function wl(e){_s===null?_s=[e]:_s.push(e)}var hf=Gt(null),cr=null,Ha=null;function xs(e,n,a){zt(hf,n._currentValue),n._currentValue=a}function Ga(e){e._currentValue=hf.current,re(hf)}function Yc(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function ff(e,n,a,o){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var h=u.dependencies;if(h!==null){var S=u.child;h=h.firstContext;t:for(;h!==null;){var R=h;h=u;for(var F=0;F<n.length;F++)if(R.context===n[F]){h.lanes|=a,R=h.alternate,R!==null&&(R.lanes|=a),Yc(h.return,a,e),o||(S=null);break t}h=R.next}}else if(u.tag===18){if(S=u.return,S===null)throw Error(s(341));S.lanes|=a,h=S.alternate,h!==null&&(h.lanes|=a),Yc(S,a,e),S=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,S=u.alternate,S!==null&&(S.lanes|=a),Yc(u.return,a,e),S=u.child,S=S!==null?S.sibling:null):S=u.child;if(S!==null)S.return=u;else for(S=u;S!==null;){if(S===e){S=null;break}if(u=S.sibling,u!==null){u.return=S.return,S=u;break}S=S.return}u=S}}function ur(e,n,a,o){e=null;for(var u=n,h=!1;u!==null;){if(!h){if((u.flags&524288)!==0)h=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var S=u.alternate;if(S===null)throw Error(s(387));if(S=S.memoizedProps,S!==null){var R=u.type;Ti(u.pendingProps.value,S.value)||(e!==null?e.push(R):e=[R])}}else if(u===N.current){if(S=u.alternate,S===null)throw Error(s(387));S.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(bo):e=[bo])}u=u.return}return e!==null&&ff(n,e,a,o),n.flags|=262144,e!==null}function qc(e){for(e=e.firstContext;e!==null;){if(!Ti(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function hr(e){cr=e,Ha=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function jn(e){return B0(cr,e)}function jc(e,n){return cr===null&&hr(e),B0(e,n)}function B0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ha===null){if(e===null)throw Error(s(308));Ha=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ha=Ha.next=n;return a}var c1=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},u1=r.unstable_scheduleCallback,h1=r.unstable_NormalPriority,wn={$$typeof:ft,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function df(){return{controller:new c1,data:new Map,refCount:0}}function Rl(e){e.refCount--,e.refCount===0&&u1(h1,function(){e.controller.abort()})}function I0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var o=n[e];a.indexOf(o)===-1&&a.push(o)}}}var Cl=null;function f1(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Dl=null,pf=0,fr=0,to=null;function d1(e,n){if(Dl===null){var a=Dl=[];pf=0,fr=Dd(),to={status:"pending",value:void 0,then:function(o){a.push(o)}}}return pf++,n.then(F0,F0),n}function F0(){if(--pf===0&&(Cl=null,Dl!==null)){to!==null&&(to.status="fulfilled");var e=Dl;Dl=null,fr=0,to=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function p1(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var H0=gt.S;gt.S=function(e,n){if(Uv=K(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&d1(e,n),Cl!==null)for(var a=yo;a!==null;)I0(a,Cl),a=a.next;if(a=e.types,a!==null){for(var o=yo;o!==null;)I0(o,a),o=o.next;if(fr!==0){o=Cl,o===null&&(o=Cl=[]);for(var u=0;u<a.length;u++){var h=a[u];o.indexOf(h)===-1&&o.push(h)}}}H0!==null&&H0(e,n)};var dr=Gt(null);function mf(){var e=dr.current;return e!==null?e:un.pooledCache}function Zc(e,n){n===null?zt(dr,dr.current):zt(dr,n.pool)}function G0(){var e=mf();return e===null?null:{parent:wn._currentValue,pool:e}}var eo=Error(s(460)),gf=Error(s(474)),Kc=Error(s(542)),Qc={then:function(){}};function V0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function k0(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Hi,Hi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,W0(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(Hi,Hi);else{if(e=un,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,W0(e),e}throw mr=n,eo}}function pr(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(mr=a,eo):a}}var mr=null;function X0(){if(mr===null)throw Error(s(459));var e=mr;return mr=null,e}function W0(e){if(e===eo||e===Kc)throw Error(s(483))}var no=null,Nl=0;function Jc(e){var n=Nl;return Nl+=1,no===null&&(no=[]),k0(no,e,n)}function Ss(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function $c(e,n){throw n.$$typeof===z?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Y0(e){function n(tt,q){if(e){var ot=tt.deletions;ot===null?(tt.deletions=[q],tt.flags|=16):ot.push(q)}}function a(tt,q){if(!e)return null;for(;q!==null;)n(tt,q),q=q.sibling;return null}function o(tt){for(var q=new Map;tt!==null;)tt.key===null?q.set(tt.index,tt):q.set(tt.key,tt),tt=tt.sibling;return q}function u(tt,q){return tt=Ia(tt,q),tt.index=0,tt.sibling=null,tt}function h(tt,q,ot){return tt.index=ot,e?(ot=tt.alternate,ot!==null?(ot=ot.index,ot<q?(tt.flags|=2,q):ot):(tt.flags|=134217730,q)):(tt.flags|=1048576,q)}function S(tt){return e&&tt.alternate===null&&(tt.flags|=134217730),tt}function R(tt,q,ot,xt){return q===null||q.tag!==6?(q=rf(ot,tt.mode,xt),q.return=tt,q):(q=u(q,ot),q.return=tt,q)}function F(tt,q,ot,xt){var ae=ot.type;return ae===H?(tt=ut(tt,q,ot.props.children,xt,ot.key),Ss(tt,ot),tt):q!==null&&(q.elementType===ae||typeof ae=="object"&&ae!==null&&ae.$$typeof===$&&pr(ae)===q.type)?(q=u(q,ot.props),Ss(q,ot),q.return=tt,q):(q=Vc(ot.type,ot.key,ot.props,null,tt.mode,xt),Ss(q,ot),q.return=tt,q)}function et(tt,q,ot,xt){return q===null||q.tag!==4||q.stateNode.containerInfo!==ot.containerInfo||q.stateNode.implementation!==ot.implementation?(q=of(ot,tt.mode,xt),q.return=tt,q):(q=u(q,ot.children||[]),q.return=tt,q)}function ut(tt,q,ot,xt,ae){return q===null||q.tag!==7?(q=or(ot,tt.mode,xt,ae),q.return=tt,q):(q=u(q,ot),q.return=tt,q)}function St(tt,q,ot){if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint")return q=rf(""+q,tt.mode,ot),q.return=tt,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case D:return ot=Vc(q.type,q.key,q.props,null,tt.mode,ot),Ss(ot,q),ot.return=tt,ot;case C:return q=of(q,tt.mode,ot),q.return=tt,q;case $:return q=pr(q),St(tt,q,ot)}if(dt(q)||ct(q))return q=or(q,tt.mode,ot,null),q.return=tt,q;if(typeof q.then=="function")return St(tt,Jc(q),ot);if(q.$$typeof===ft)return St(tt,jc(tt,q),ot);$c(tt,q)}return null}function J(tt,q,ot,xt){var ae=q!==null?q.key:null;if(typeof ot=="string"&&ot!==""||typeof ot=="number"||typeof ot=="bigint")return ae!==null?null:R(tt,q,""+ot,xt);if(typeof ot=="object"&&ot!==null){switch(ot.$$typeof){case D:return ot.key===ae?F(tt,q,ot,xt):null;case C:return ot.key===ae?et(tt,q,ot,xt):null;case $:return ot=pr(ot),J(tt,q,ot,xt)}if(dt(ot)||ct(ot))return ae!==null?null:ut(tt,q,ot,xt,null);if(typeof ot.then=="function")return J(tt,q,Jc(ot),xt);if(ot.$$typeof===ft)return J(tt,q,jc(tt,ot),xt);$c(tt,ot)}return null}function lt(tt,q,ot,xt,ae){if(typeof xt=="string"&&xt!==""||typeof xt=="number"||typeof xt=="bigint")return tt=tt.get(ot)||null,R(q,tt,""+xt,ae);if(typeof xt=="object"&&xt!==null){switch(xt.$$typeof){case D:return tt=tt.get(xt.key===null?ot:xt.key)||null,F(q,tt,xt,ae);case C:return tt=tt.get(xt.key===null?ot:xt.key)||null,et(q,tt,xt,ae);case $:return xt=pr(xt),lt(tt,q,ot,xt,ae)}if(dt(xt)||ct(xt))return tt=tt.get(ot)||null,ut(q,tt,xt,ae,null);if(typeof xt.then=="function")return lt(tt,q,ot,Jc(xt),ae);if(xt.$$typeof===ft)return lt(tt,q,ot,jc(q,xt),ae);$c(q,xt)}return null}function Ft(tt,q,ot,xt){for(var ae=null,Ve=null,he=q,me=q=0,Dn=null;he!==null&&me<ot.length;me++){he.index>me?(Dn=he,he=null):Dn=he.sibling;var Xe=J(tt,he,ot[me],xt);if(Xe===null){he===null&&(he=Dn);break}e&&he&&Xe.alternate===null&&n(tt,he),q=h(Xe,q,me),Ve===null?ae=Xe:Ve.sibling=Xe,Ve=Xe,he=Dn}if(me===ot.length)return a(tt,he),Le&&Fa(tt,me),ae;if(he===null){for(;me<ot.length;me++)he=St(tt,ot[me],xt),he!==null&&(q=h(he,q,me),Ve===null?ae=he:Ve.sibling=he,Ve=he);return Le&&Fa(tt,me),ae}for(he=o(he);me<ot.length;me++)Dn=lt(he,tt,me,ot[me],xt),Dn!==null&&(e&&(Xe=Dn.alternate,Xe!==null&&he.delete(Xe.key===null?me:Xe.key)),q=h(Dn,q,me),Ve===null?ae=Dn:Ve.sibling=Dn,Ve=Dn);return e&&he.forEach(function(Hs){return n(tt,Hs)}),Le&&Fa(tt,me),ae}function oe(tt,q,ot,xt){if(ot==null)throw Error(s(151));for(var ae=null,Ve=null,he=q,me=q=0,Dn=null,Xe=ot.next();he!==null&&!Xe.done;me++,Xe=ot.next()){he.index>me?(Dn=he,he=null):Dn=he.sibling;var Hs=J(tt,he,Xe.value,xt);if(Hs===null){he===null&&(he=Dn);break}e&&he&&Hs.alternate===null&&n(tt,he),q=h(Hs,q,me),Ve===null?ae=Hs:Ve.sibling=Hs,Ve=Hs,he=Dn}if(Xe.done)return a(tt,he),Le&&Fa(tt,me),ae;if(he===null){for(;!Xe.done;me++,Xe=ot.next())Xe=St(tt,Xe.value,xt),Xe!==null&&(q=h(Xe,q,me),Ve===null?ae=Xe:Ve.sibling=Xe,Ve=Xe);return Le&&Fa(tt,me),ae}for(he=o(he);!Xe.done;me++,Xe=ot.next())Xe=lt(he,tt,me,Xe.value,xt),Xe!==null&&(e&&(Dn=Xe.alternate,Dn!==null&&he.delete(Dn.key===null?me:Dn.key)),q=h(Xe,q,me),Ve===null?ae=Xe:Ve.sibling=Xe,Ve=Xe);return e&&he.forEach(function(jM){return n(tt,jM)}),Le&&Fa(tt,me),ae}function we(tt,q,ot,xt){if(typeof ot=="object"&&ot!==null&&ot.type===H&&ot.key===null&&ot.props.ref===void 0&&(ot=ot.props.children),typeof ot=="object"&&ot!==null){switch(ot.$$typeof){case D:t:{for(var ae=ot.key;q!==null;){if(q.key===ae){if(ae=ot.type,ae===H){if(q.tag===7){a(tt,q.sibling),xt=u(q,ot.props.children),Ss(xt,ot),xt.return=tt,tt=xt;break t}}else if(q.elementType===ae||typeof ae=="object"&&ae!==null&&ae.$$typeof===$&&pr(ae)===q.type){a(tt,q.sibling),xt=u(q,ot.props),Ss(xt,ot),xt.return=tt,tt=xt;break t}a(tt,q);break}else n(tt,q);q=q.sibling}ot.type===H?(xt=or(ot.props.children,tt.mode,xt,ot.key),Ss(xt,ot),xt.return=tt,tt=xt):(xt=Vc(ot.type,ot.key,ot.props,null,tt.mode,xt),Ss(xt,ot),xt.return=tt,tt=xt)}return S(tt);case C:t:{for(ae=ot.key;q!==null;){if(q.key===ae)if(q.tag===4&&q.stateNode.containerInfo===ot.containerInfo&&q.stateNode.implementation===ot.implementation){a(tt,q.sibling),xt=u(q,ot.children||[]),xt.return=tt,tt=xt;break t}else{a(tt,q);break}else n(tt,q);q=q.sibling}xt=of(ot,tt.mode,xt),xt.return=tt,tt=xt}return S(tt);case $:return ot=pr(ot),we(tt,q,ot,xt)}if(dt(ot))return Ft(tt,q,ot,xt);if(ct(ot)){if(ae=ct(ot),typeof ae!="function")throw Error(s(150));return ot=ae.call(ot),oe(tt,q,ot,xt)}if(typeof ot.then=="function")return we(tt,q,Jc(ot),xt);if(ot.$$typeof===ft)return we(tt,q,jc(tt,ot),xt);$c(tt,ot)}return typeof ot=="string"&&ot!==""||typeof ot=="number"||typeof ot=="bigint"?(ot=""+ot,q!==null&&q.tag===6?(a(tt,q.sibling),xt=u(q,ot),xt.return=tt,tt=xt):(a(tt,q),xt=rf(ot,tt.mode,xt),xt.return=tt,tt=xt),S(tt)):a(tt,q)}return function(tt,q,ot,xt){try{Nl=0;var ae=we(tt,q,ot,xt);return no=null,ae}catch(he){if(he===eo||he===Kc)throw he;var Ve=mi(29,he,null,tt.mode);return Ve.lanes=xt,Ve.return=tt,Ve}finally{}}}var gr=Y0(!0),q0=Y0(!1),Ms=!1;function vf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _f(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ts(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Es(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Ze&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Gc(e),D0(e,null,a),n}return Hc(e,o,n,a),Gc(e)}function Ul(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,it(e,a)}}function yf(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,h=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};h===null?u=h=S:h=h.next=S,a=a.next}while(a!==null);h===null?u=h=n:h=h.next=n}else u=h=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:h,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var xf=!1;function Pl(){if(xf){var e=to;if(e!==null)throw e}}function Ll(e,n,a,o){xf=!1;var u=e.updateQueue;Ms=!1;var h=u.firstBaseUpdate,S=u.lastBaseUpdate,R=u.shared.pending;if(R!==null){u.shared.pending=null;var F=R,et=F.next;F.next=null,S===null?h=et:S.next=et,S=F;var ut=e.alternate;ut!==null&&(ut=ut.updateQueue,R=ut.lastBaseUpdate,R!==S&&(R===null?ut.firstBaseUpdate=et:R.next=et,ut.lastBaseUpdate=F))}if(h!==null){var St=u.baseState;S=0,ut=et=F=null,R=h;do{var J=R.lane&-536870913,lt=J!==R.lane;if(lt?(Ge&J)===J:(o&J)===J){J!==0&&J===fr&&(xf=!0),ut!==null&&(ut=ut.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});t:{var Ft=e,oe=R;J=n;var we=a;switch(oe.tag){case 1:if(Ft=oe.payload,typeof Ft=="function"){St=Ft.call(we,St,J);break t}St=Ft;break t;case 3:Ft.flags=Ft.flags&-65537|128;case 0:if(Ft=oe.payload,J=typeof Ft=="function"?Ft.call(we,St,J):Ft,J==null)break t;St=L({},St,J);break t;case 2:Ms=!0}}J=R.callback,J!==null&&(e.flags|=64,lt&&(e.flags|=8192),lt=u.callbacks,lt===null?u.callbacks=[J]:lt.push(J))}else lt={lane:J,tag:R.tag,payload:R.payload,callback:R.callback,next:null},ut===null?(et=ut=lt,F=St):ut=ut.next=lt,S|=J;if(R=R.next,R===null){if(R=u.shared.pending,R===null)break;lt=R,R=lt.next,lt.next=null,u.lastBaseUpdate=lt,u.shared.pending=null}}while(!0);ut===null&&(F=St),u.baseState=F,u.firstBaseUpdate=et,u.lastBaseUpdate=ut,h===null&&(u.shared.lanes=0),Ns|=S,e.lanes=S,e.memoizedState=St}}function j0(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function Z0(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)j0(a[e],n)}var bs=Gt(null),tu=Gt(0);function K0(e,n){e=Ya,zt(tu,e),zt(bs,n),Ya=e|n.baseLanes}function Sf(){zt(tu,Ya),zt(bs,bs.current)}function Mf(){Ya=tu.current,re(bs),re(tu)}var Zn=Gt(null),ti=null;function As(e){var n=e.alternate;zt(Kn,Kn.current&1),zt(Zn,e),ti===null&&(n===null||bs.current!==null||n.memoizedState!==null)&&(ti=e)}function Tf(e){zt(Kn,Kn.current),zt(Zn,e),ti===null&&(ti=e)}function Q0(e){e.tag===22?(zt(Kn,Kn.current),zt(Zn,e),ti===null&&(ti=e)):ws()}function ws(){zt(Kn,Kn.current),zt(Zn,Zn.current)}function Ei(e){re(Zn),ti===e&&(ti=null),re(Kn)}var Kn=Gt(0);function Ol(e,n){zt(Zn,Zn.current),zt(Kn,n)}function Ef(e){re(Kn),re(Zn),ti===e&&(ti=null)}function eu(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Yd(a)||qd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Va=0,Ae=null,rn=null,Rn=null,nu=!1,io=!1,vr=!1,iu=0,zl=0,ao=null,m1=0;function Sn(){throw Error(s(321))}function bf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!Ti(e[a],n[a]))return!1;return!0}function Af(e,n,a,o,u,h){return Va=h,Ae=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,gt.H=e===null||e.memoizedState===null?Lg:Og,vr=!1,h=a(o,u),vr=!1,io&&(h=$0(n,a,o,u)),J0(e),h}function J0(e){gt.H=uu;var n=rn!==null&&rn.next!==null;if(Va=0,Rn=rn=Ae=null,nu=!1,zl=0,ao=null,n)throw Error(s(300));e===null||Cn||(e=e.dependencies,e!==null&&qc(e)&&(Cn=!0))}function $0(e,n,a,o){Ae=e;var u=0;do{if(io&&(ao=null),zl=0,io=!1,25<=u)throw Error(s(301));if(u+=1,Rn=rn=null,e.updateQueue!=null){var h=e.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}gt.H=T1,h=n(a,o)}while(io);return h}function g1(){var e=gt.H,n=e.useState()[0];return n=typeof n.then=="function"?Bl(n):n,e=e.useState()[0],(rn!==null?rn.memoizedState:null)!==e&&(Ae.flags|=1024),n}function wf(){var e=iu!==0;return iu=0,e}function Rf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Cf(e){if(nu){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}nu=!1}Va=0,Rn=rn=Ae=null,io=!1,zl=iu=0,ao=null}function ri(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Rn===null?Ae.memoizedState=Rn=e:Rn=Rn.next=e,Rn}function bn(){if(rn===null){var e=Ae.alternate;e=e!==null?e.memoizedState:null}else e=rn.next;var n=Rn===null?Ae.memoizedState:Rn.next;if(n!==null)Rn=n,rn=e;else{if(e===null)throw Ae.alternate===null?Error(s(467)):Error(s(310));rn=e,e={memoizedState:rn.memoizedState,baseState:rn.baseState,baseQueue:rn.baseQueue,queue:rn.queue,next:null},Rn===null?Ae.memoizedState=Rn=e:Rn=Rn.next=e}return Rn}function au(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Bl(e){var n=zl;return zl+=1,ao===null&&(ao=[]),e=k0(ao,e,n),n=Ae,(Rn===null?n.memoizedState:Rn.next)===null&&(n=n.alternate,gt.H=n===null||n.memoizedState===null?Lg:Og),e}function su(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Bl(e);if(e.$$typeof===Y)return;if(e.$$typeof===ft)return jn(e)}throw Error(s(438,String(e)))}function Df(e){var n=null,a=Ae.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=Ae.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=au(),Ae.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=It;return n.index++,a}function ka(e,n){return typeof n=="function"?n(e):n}function ru(e){var n=bn();return Nf(n,rn,e)}function Nf(e,n,a){var o=e.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var u=e.baseQueue,h=o.pending;if(h!==null){if(u!==null){var S=u.next;u.next=h.next,h.next=S}n.baseQueue=u=h,o.pending=null}if(h=e.baseState,u===null)e.memoizedState=h;else{n=u.next;var R=S=null,F=null,et=n,ut=!1;do{var St=et.lane&-536870913;if(St!==et.lane?(Ge&St)===St:(Va&St)===St){var J=et.revertLane;if(J===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null}),St===fr&&(ut=!0);else if((Va&J)===J){et=et.next,J===fr&&(ut=!0);continue}else St={lane:0,revertLane:et.revertLane,gesture:null,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null},F===null?(R=F=St,S=h):F=F.next=St,Ae.lanes|=J,Ns|=J;St=et.action,vr&&a(h,St),h=et.hasEagerState?et.eagerState:a(h,St)}else J={lane:St,revertLane:et.revertLane,gesture:et.gesture,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null},F===null?(R=F=J,S=h):F=F.next=J,Ae.lanes|=St,Ns|=St;et=et.next}while(et!==null&&et!==n);if(F===null?S=h:F.next=R,!Ti(h,e.memoizedState)&&(Cn=!0,ut&&(a=to,a!==null)))throw a;e.memoizedState=h,e.baseState=S,e.baseQueue=F,o.lastRenderedState=h}return u===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function Uf(e){var n=bn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var o=a.dispatch,u=a.pending,h=n.memoizedState;if(u!==null){a.pending=null;var S=u=u.next;do h=e(h,S.action),S=S.next;while(S!==u);Ti(h,n.memoizedState)||(Cn=!0),n.memoizedState=h,n.baseQueue===null&&(n.baseState=h),a.lastRenderedState=h}return[h,o]}function tg(e,n,a){var o=Ae,u=bn(),h=Le;if(h){if(a===void 0)throw Error(s(407));a=a()}else a=n();var S=!Ti((rn||u).memoizedState,a);if(S&&(u.memoizedState=a,Cn=!0),u=u.queue,Of(ig.bind(null,o,u,e),[e]),e=u.getSnapshot!==n||S||Rn!==null&&(Rn.memoizedState.tag&1)!==0,so(e?9:8,{destroy:void 0},ng.bind(null,o,u,a,n),null),e){if(o.flags|=2048,un===null)throw Error(s(349));h||(Va&127)!==0||eg(o,n,a)}return a}function eg(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=Ae.updateQueue,n===null?(n=au(),Ae.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function ng(e,n,a,o){n.value=a,n.getSnapshot=o,ag(n)&&sg(e)}function ig(e,n,a){return a(function(){ag(n)&&sg(e)})}function ag(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!Ti(e,a)}catch{return!0}}function sg(e){var n=rr(e,2);n!==null&&yi(n,e,2)}function Pf(e){var n=ri();if(typeof e=="function"){var a=e;if(e=a(),vr){An(!0);try{a()}finally{An(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ka,lastRenderedState:e},n}function rg(e,n,a,o){return e.baseState=a,Nf(e,rn,typeof o=="function"?o:ka)}function v1(e,n,a,o,u){if(cu(e))throw Error(s(485));if(e=n.action,e!==null){var h={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){h.listeners.push(S)}};gt.T!==null?a(!0):h.isTransition=!1,o(h),a=n.pending,a===null?(h.next=n.pending=h,og(n,h)):(h.next=a.next,n.pending=a.next=h)}}function og(e,n){var a=n.action,o=n.payload,u=e.state;if(n.isTransition){var h=gt.T,S={};S.types=h!==null?h.types:null,gt.T=S;try{var R=a(u,o),F=gt.S;F!==null&&F(S,R),lg(e,n,R)}catch(et){Lf(e,n,et)}finally{h!==null&&S.types!==null&&(h.types=S.types),gt.T=h}}else try{h=a(u,o),lg(e,n,h)}catch(et){Lf(e,n,et)}}function lg(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){cg(e,n,o)},function(o){return Lf(e,n,o)}):cg(e,n,a)}function cg(e,n,a){n.status="fulfilled",n.value=a,ug(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,og(e,a)))}function Lf(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,ug(n),n=n.next;while(n!==o)}e.action=null}function ug(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function hg(e,n){return n}function fg(e,n){if(Le){var a=un.formState;if(a!==null){t:{var o=Ae;if(Le){if(hn){e:{for(var u=hn,h=Wi;u.nodeType!==8;){if(!h){u=null;break e}if(u=qi(u.nextSibling),u===null){u=null;break e}}h=u.data,u=h==="F!"||h==="F"?u:null}if(u){hn=qi(u.nextSibling),o=u.data==="F!";break t}}ys(o)}o=!1}o&&(n=a[0])}}return a=ri(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hg,lastRenderedState:n},a.queue=o,a=Ng.bind(null,Ae,o),o.dispatch=a,o=Pf(!1),h=Hf.bind(null,Ae,!1,o.queue),o=ri(),u={state:n,dispatch:null,action:e,pending:null},o.queue=u,a=v1.bind(null,Ae,u,h,a),u.dispatch=a,o.memoizedState=e,[n,a,!1]}function dg(e){var n=bn();return pg(n,rn,e)}function pg(e,n,a){if(n=Nf(e,n,hg)[0],e=ru(ka)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Bl(n)}catch(S){throw S===eo?Kc:S}else o=n;n=bn();var u=n.queue,h=u.dispatch;return a!==n.memoizedState&&(Ae.flags|=2048,so(9,{destroy:void 0},_1.bind(null,u,a),null)),[o,h,e]}function _1(e,n){e.action=n}function mg(e){var n=bn(),a=rn;if(a!==null)return pg(n,a,e);bn(),n=n.memoizedState,a=bn();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function so(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=Ae.updateQueue,n===null&&(n=au(),Ae.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function gg(){return bn().memoizedState}function ou(e,n,a,o){var u=ri();Ae.flags|=e,u.memoizedState=so(1|n,{destroy:void 0},a,o===void 0?null:o)}function lu(e,n,a,o){var u=bn();o=o===void 0?null:o;var h=u.memoizedState.inst;rn!==null&&o!==null&&bf(o,rn.memoizedState.deps)?u.memoizedState=so(n,h,a,o):(Ae.flags|=e,u.memoizedState=so(1|n,h,a,o))}function vg(e,n){ou(8390656,8,e,n)}function Of(e,n){lu(2048,8,e,n)}function y1(e){Ae.flags|=4;var n=Ae.updateQueue;if(n===null)n=au(),Ae.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function _g(e){var n=bn().memoizedState;return y1({ref:n,nextImpl:e}),function(){if((Ze&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function yg(e,n){return lu(4,2,e,n)}function xg(e,n){return lu(4,4,e,n)}function Sg(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Mg(e,n,a){a=a!=null?a.concat([e]):null,lu(4,4,Sg.bind(null,n,e),a)}function zf(){}function Tg(e,n){var a=bn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&bf(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function Eg(e,n){var a=bn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&bf(n,o[1]))return o[0];if(o=e(),vr){An(!0);try{e()}finally{An(!1)}}return a.memoizedState=[o,n],o}function Bf(e,n,a){return a===void 0||(Va&1073741824)!==0&&(Ge&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=Lv(),Ae.lanes|=e,Ns|=e,a)}function bg(e,n,a,o){return Ti(a,n)?a:bs.current!==null?(e=Bf(e,a,o),Ti(e,n)||(Cn=!0),e):(Va&106)===0||(Va&1073741824)!==0&&(Ge&261930)===0?(Cn=!0,e.memoizedState=a):(e=Lv(),Ae.lanes|=e,Ns|=e,n)}function Ag(e,n,a,o,u){var h=Nt.p;Nt.p=h!==0&&8>h?h:8;var S=gt.T,R={};R.types=S!==null?S.types:null,gt.T=R,Hf(e,!1,n,a);try{var F=u(),et=gt.S;if(et!==null&&et(R,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var ut=p1(F,o);Il(e,n,ut,Ri(e))}else Il(e,n,o,Ri(e))}catch(St){Il(e,n,{then:function(){},status:"rejected",reason:St},Ri())}finally{Nt.p=h,S!==null&&R.types!==null&&(S.types=R.types),gt.T=S}}function x1(){}function If(e,n,a,o){if(e.tag!==5)throw Error(s(476));var u=wg(e).queue;Ag(e,u,n,pe,a===null?x1:function(){return Rg(e),a(o)})}function wg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:pe,baseState:pe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ka,lastRenderedState:pe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ka,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Rg(e){var n=wg(e);n.next===null&&(n=e.alternate.memoizedState),Il(e,n.next.queue,{},Ri())}function Ff(){return jn(bo)}function Cg(){return bn().memoizedState}function Dg(){return bn().memoizedState}function S1(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Ri();e=Ts(a);var o=Es(n,e,a);o!==null&&(yi(o,n,a),Ul(o,n,a)),n={cache:df()},e.payload=n;return}n=n.return}}function M1(e,n,a){var o=Ri();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},cu(e)?Ug(n,a):(a=af(e,n,a,o),a!==null&&(yi(a,e,o),Pg(a,n,o)))}function Ng(e,n,a){var o=Ri();Il(e,n,a,o)}function Il(e,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(cu(e))Ug(n,u);else{var h=e.alternate;if(e.lanes===0&&(h===null||h.lanes===0)&&(h=n.lastRenderedReducer,h!==null))try{var S=n.lastRenderedState,R=h(S,a);if(u.hasEagerState=!0,u.eagerState=R,Ti(R,S))return Hc(e,n,u,0),un===null&&Fc(),!1}catch{}finally{}if(a=af(e,n,u,o),a!==null)return yi(a,e,o),Pg(a,n,o),!0}return!1}function Hf(e,n,a,o){if(o={lane:2,revertLane:Dd(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},cu(e)){if(n)throw Error(s(479))}else n=af(e,a,o,2),n!==null&&yi(n,e,2)}function cu(e){var n=e.alternate;return e===Ae||n!==null&&n===Ae}function Ug(e,n){io=nu=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Pg(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,it(e,a)}}var uu={readContext:jn,use:su,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useLayoutEffect:Sn,useInsertionEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useSyncExternalStore:Sn,useId:Sn,useHostTransitionStatus:Sn,useFormState:Sn,useActionState:Sn,useOptimistic:Sn,useMemoCache:Sn,useCacheRefresh:Sn,useEffectEvent:Sn},Lg={readContext:jn,use:su,useCallback:function(e,n){return ri().memoizedState=[e,n===void 0?null:n],e},useContext:jn,useEffect:vg,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,ou(4194308,4,Sg.bind(null,n,e),a)},useLayoutEffect:function(e,n){return ou(4194308,4,e,n)},useInsertionEffect:function(e,n){ou(4,2,e,n)},useMemo:function(e,n){var a=ri();n=n===void 0?null:n;var o=e();if(vr){An(!0);try{e()}finally{An(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=ri();if(a!==void 0){var u=a(n);if(vr){An(!0);try{a(n)}finally{An(!1)}}}else u=n;return o.memoizedState=o.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},o.queue=e,e=e.dispatch=M1.bind(null,Ae,e),[o.memoizedState,e]},useRef:function(e){var n=ri();return e={current:e},n.memoizedState=e},useState:function(e){e=Pf(e);var n=e.queue,a=Ng.bind(null,Ae,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:zf,useDeferredValue:function(e,n){var a=ri();return Bf(a,e,n)},useTransition:function(){var e=Pf(!1);return e=Ag.bind(null,Ae,e.queue,!0,!1),ri().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=Ae,u=ri();if(Le){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),un===null)throw Error(s(349));(Ge&127)!==0||eg(o,n,a)}u.memoizedState=a;var h={value:a,getSnapshot:n};return u.queue=h,vg(ig.bind(null,o,h,e),[e]),o.flags|=2048,so(9,{destroy:void 0},ng.bind(null,o,h,a,n),null),a},useId:function(){var e=ri(),n=un.identifierPrefix;if(Le){var a=Ma,o=Sa;a=(o&~(1<<32-In(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=iu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=m1++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Ff,useFormState:fg,useActionState:fg,useOptimistic:function(e){var n=ri();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Hf.bind(null,Ae,!0,a),a.dispatch=n,[e,n]},useMemoCache:Df,useCacheRefresh:function(){return ri().memoizedState=S1.bind(null,Ae)},useEffectEvent:function(e){var n=ri(),a={impl:e};return n.memoizedState=a,function(){if((Ze&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Og={readContext:jn,use:su,useCallback:Tg,useContext:jn,useEffect:Of,useImperativeHandle:Mg,useInsertionEffect:yg,useLayoutEffect:xg,useMemo:Eg,useReducer:ru,useRef:gg,useState:function(){return ru(ka)},useDebugValue:zf,useDeferredValue:function(e,n){var a=bn();return bg(a,rn.memoizedState,e,n)},useTransition:function(){var e=ru(ka)[0],n=bn().memoizedState;return[typeof e=="boolean"?e:Bl(e),n]},useSyncExternalStore:tg,useId:Cg,useHostTransitionStatus:Ff,useFormState:dg,useActionState:dg,useOptimistic:function(e,n){var a=bn();return rg(a,rn,e,n)},useMemoCache:Df,useCacheRefresh:Dg,useEffectEvent:_g},T1={readContext:jn,use:su,useCallback:Tg,useContext:jn,useEffect:Of,useImperativeHandle:Mg,useInsertionEffect:yg,useLayoutEffect:xg,useMemo:Eg,useReducer:Uf,useRef:gg,useState:function(){return Uf(ka)},useDebugValue:zf,useDeferredValue:function(e,n){var a=bn();return rn===null?Bf(a,e,n):bg(a,rn.memoizedState,e,n)},useTransition:function(){var e=Uf(ka)[0],n=bn().memoizedState;return[typeof e=="boolean"?e:Bl(e),n]},useSyncExternalStore:tg,useId:Cg,useHostTransitionStatus:Ff,useFormState:mg,useActionState:mg,useOptimistic:function(e,n){var a=bn();return rn!==null?rg(a,rn,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Df,useCacheRefresh:Dg,useEffectEvent:_g};function Gf(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:L({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Vf={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=Ri(),u=Ts(o);u.payload=n,a!=null&&(u.callback=a),n=Es(e,u,o),n!==null&&(yi(n,e,o),Ul(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=Ri(),u=Ts(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Es(e,u,o),n!==null&&(yi(n,e,o),Ul(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Ri(),o=Ts(a);o.tag=2,n!=null&&(o.callback=n),n=Es(e,o,a),n!==null&&(yi(n,e,a),Ul(n,e,a))}};function zg(e,n,a,o,u,h,S){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,h,S):n.prototype&&n.prototype.isPureReactComponent?!El(a,o)||!El(u,h):!0}function Bg(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&Vf.enqueueReplaceState(n,n.state,null)}function _r(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=L({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function Ig(e){Ic(e)}function Fg(e){console.error(e)}function Hg(e){Ic(e)}function hu(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Gg(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function kf(e,n,a){return a=Ts(a),a.tag=3,a.payload={element:null},a.callback=function(){hu(e,n)},a}function Vg(e){return e=Ts(e),e.tag=3,e}function kg(e,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var h=o.value;e.payload=function(){return u(h)},e.callback=function(){Gg(n,a,o)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(e.callback=function(){Gg(n,a,o),typeof u!="function"&&(Us===null?Us=new Set([this]):Us.add(this));var R=o.stack;this.componentDidCatch(o.value,{componentStack:R!==null?R:""})})}function E1(e,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&ur(n,a,u,!0),a=Zn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ti===null?Uu():a.alternate===null&&Mn===0&&(Mn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===Qc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),wd(e,o,u)),!1;case 22:return a.flags|=65536,o===Qc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),wd(e,o,u)),!1}throw Error(s(435,a.tag))}return wd(e,o,u),Uu(),!1}if(Le)return n=Zn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==cf&&(e=Error(s(422),{cause:o}),wl(Vi(e,a)))):(o!==cf&&(n=Error(s(423),{cause:o}),wl(Vi(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,o=Vi(o,a),u=kf(e.stateNode,o,u),yf(e,u),Mn!==4&&(Mn=2)),!1;var h=Error(s(520),{cause:o});if(h=Vi(h,a),Yl===null?Yl=[h]:Yl.push(h),Mn!==4&&(Mn=2),n===null)return!0;o=Vi(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=kf(a.stateNode,o,e),yf(a,e),!1;case 1:if(n=a.type,h=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Us===null||!Us.has(h))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Vg(u),kg(u,e,a,o),yf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Xf=Error(s(461)),Cn=!1;function Pn(e,n,a,o){n.child=e===null?q0(n,null,a,o):gr(n,e.child,a,o)}function Xg(e,n,a,o,u){a=a.render;var h=n.ref;if("ref"in o){var S={};for(var R in o)R!=="ref"&&(S[R]=o[R])}else S=o;return hr(n),o=Af(e,n,a,S,h,u),R=wf(),e!==null&&!Cn?(Rf(e,n,u),Xa(e,n,u)):(Le&&R&&Xc(n),n.flags|=1,Pn(e,n,o,u),n.child)}function Wg(e,n,a,o,u){if(e===null){var h=a.type;return typeof h=="function"&&!sf(h)&&h.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=h,Yg(e,n,h,o,u)):(e=Vc(a.type,null,o,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(h=e.child,!Jf(e,u)){var S=h.memoizedProps;if(a=a.compare,a=a!==null?a:El,a(S,o)&&e.ref===n.ref)return Xa(e,n,u)}return n.flags|=1,e=Ia(h,o),e.ref=n.ref,e.return=n,n.child=e}function Yg(e,n,a,o,u){if(e!==null){var h=e.memoizedProps;if(El(h,o)&&e.ref===n.ref)if(Cn=!1,n.pendingProps=o=h,Jf(e,u))(e.flags&131072)!==0&&(Cn=!0);else return n.lanes=e.lanes,Xa(e,n,u)}return Wf(e,n,a,o,u)}function qg(e,n,a,o){var u=o.children,h=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(h=h!==null?h.baseLanes|a:a,e!==null){for(o=n.child=e.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~h}else o=0,n.child=null;return jg(e,n,h,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Zc(n,h!==null?h.cachePool:null),h!==null?K0(n,h):Sf(),Q0(n);else return o=n.lanes=536870912,jg(e,n,h!==null?h.baseLanes|a:a,a,o)}else h!==null?(Zc(n,h.cachePool),K0(n,h),ws(),n.memoizedState=null):(e!==null&&Zc(n,null),Sf(),ws());return Pn(e,n,u,a),n.child}function Fl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function jg(e,n,a,o,u){var h=mf();return h=h===null?null:{parent:wn._currentValue,pool:h},n.memoizedState={baseLanes:a,cachePool:h},e!==null&&Zc(n,null),Sf(),Q0(n),e!==null&&ur(e,n,o,!0),n.childLanes=u,null}function fu(e,n){return n=du({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Zg(e,n,a){return gr(n,e.child,null,a),e=fu(n,n.pendingProps),e.flags|=2,Ei(n),n.memoizedState=null,e}function b1(e,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Le){if(o.mode==="hidden")return e=fu(n,o),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Fl(null,e);if(Tf(n),(e=hn)?(e=S_(e,Wi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:vs!==null?{id:Sa,overflow:Ma}:null,retryLane:536870912,hydrationErrors:null},a=U0(e),a.return=n,n.child=a,Hn=n,hn=null)):e=null,e===null)throw ys(n);return n.lanes=536870912,null}return fu(n,o)}var h=e.memoizedState;if(h!==null){var S=h.dehydrated;if(Tf(n),u)if(n.flags&256)n.flags&=-257,n=Zg(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(Cn||ur(e,n,a,!1),u=(a&e.childLanes)!==0,Cn||u){if(bs.current===null){if(o=un,o!==null&&(S=j(o,a),S!==0&&S!==h.retryLane))throw h.retryLane=S,rr(e,S),yi(o,e,S),Xf;Uu()}n=Zg(e,n,a)}else e=h.treeContext,hn=qi(S.nextSibling),Hn=n,Le=!0,_s=null,Wi=!1,e!==null&&O0(n,e),n=fu(n,o),n.flags|=134221824;return n}return e=Ia(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function ro(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Wf(e,n,a,o,u){return hr(n),a=Af(e,n,a,o,void 0,u),o=wf(),e!==null&&!Cn?(Rf(e,n,u),Xa(e,n,u)):(Le&&o&&Xc(n),n.flags|=1,Pn(e,n,a,u),n.child)}function Kg(e,n,a,o,u,h){return hr(n),n.updateQueue=null,a=$0(n,o,a,u),J0(e),o=wf(),e!==null&&!Cn?(Rf(e,n,h),Xa(e,n,h)):(Le&&o&&Xc(n),n.flags|=1,Pn(e,n,a,h),n.child)}function Qg(e,n,a,o,u){if(hr(n),n.stateNode===null){var h=Kr,S=a.contextType;typeof S=="object"&&S!==null&&(h=jn(S)),h=new a(o,h),n.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=Vf,n.stateNode=h,h._reactInternals=n,h=n.stateNode,h.props=o,h.state=n.memoizedState,h.refs={},vf(n),S=a.contextType,h.context=typeof S=="object"&&S!==null?jn(S):Kr,h.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(Gf(n,a,S,o),h.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(S=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),S!==h.state&&Vf.enqueueReplaceState(h,h.state,null),Ll(n,o,h,u),Pl(),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){h=n.stateNode;var R=n.memoizedProps,F=_r(a,R);h.props=F;var et=h.context,ut=a.contextType;S=Kr,typeof ut=="object"&&ut!==null&&(S=jn(ut));var St=a.getDerivedStateFromProps;ut=typeof St=="function"||typeof h.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,ut||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(R||et!==S)&&Bg(n,h,o,S),Ms=!1;var J=n.memoizedState;h.state=J,Ll(n,o,h,u),Pl(),et=n.memoizedState,R||J!==et||Ms?(typeof St=="function"&&(Gf(n,a,St,o),et=n.memoizedState),(F=Ms||zg(n,a,F,o,J,et,S))?(ut||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(n.flags|=4194308)):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=et),h.props=o,h.state=et,h.context=S,o=F):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{h=n.stateNode,_f(e,n),S=n.memoizedProps,ut=_r(a,S),h.props=ut,St=n.pendingProps,J=h.context,et=a.contextType,F=Kr,typeof et=="object"&&et!==null&&(F=jn(et)),R=a.getDerivedStateFromProps,(et=typeof R=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(S!==St||J!==F)&&Bg(n,h,o,F),Ms=!1,J=n.memoizedState,h.state=J,Ll(n,o,h,u),Pl();var lt=n.memoizedState;S!==St||J!==lt||Ms||e!==null&&e.dependencies!==null&&qc(e.dependencies)?(typeof R=="function"&&(Gf(n,a,R,o),lt=n.memoizedState),(ut=Ms||zg(n,a,ut,o,J,lt,F)||e!==null&&e.dependencies!==null&&qc(e.dependencies))?(et||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(o,lt,F),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(o,lt,F)),typeof h.componentDidUpdate=="function"&&(n.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof h.componentDidUpdate!="function"||S===e.memoizedProps&&J===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&J===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=lt),h.props=o,h.state=lt,h.context=F,o=ut):(typeof h.componentDidUpdate!="function"||S===e.memoizedProps&&J===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&J===e.memoizedState||(n.flags|=1024),o=!1)}return h=o,ro(e,n),o=(n.flags&128)!==0,h||o?(h=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:h.render(),n.flags|=1,e!==null&&o?(n.child=gr(n,e.child,null,u),n.child=gr(n,null,a,u)):Pn(e,n,a,u),n.memoizedState=h.state,e=n.child):e=Xa(e,n,u),e}function Jg(e,n,a,o){return lr(),n.flags|=256,Pn(e,n,a,o),n.child}var Yf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function qf(e){return{baseLanes:e,cachePool:G0()}}function jf(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=wi),e}function $g(e,n,a){var o=n.pendingProps,u=!1,h=(n.flags&128)!==0,S;if((S=h)||(S=e!==null&&e.memoizedState===null?!1:(Kn.current&2)!==0),S&&(u=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,e===null){if(Le){if(u?As(n):ws(),(e=hn)?(e=S_(e,Wi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:vs!==null?{id:Sa,overflow:Ma}:null,retryLane:536870912,hydrationErrors:null},a=U0(e),a.return=n,n.child=a,Hn=n,hn=null)):e=null,e===null)throw ys(n);return qd(e)?n.lanes=32:n.lanes=536870912,null}return h=o.children,o=o.fallback,u?(ws(),u=n.mode,h=du({mode:"hidden",children:h},u),o=or(o,u,a,null),h.return=n,o.return=n,h.sibling=o,n.child=h,o=n.child,o.memoizedState=qf(a),o.childLanes=jf(e,S,a),n.memoizedState=Yf,Fl(null,o)):(As(n),Zf(n,h))}var R=e.memoizedState;if(R!==null){var F=R.dehydrated;if(F!==null)return A1(e,n,h,S,o,F,R,a)}return u?(ws(),u=o.fallback,h=n.mode,R=e.child,F=R.sibling,o=Ia(R,{mode:"hidden",children:o.children}),o.subtreeFlags=R.subtreeFlags&1206910976,F!==null?u=Ia(F,u):(u=or(u,h,a,null),u.flags|=2),u.return=n,o.return=n,o.sibling=u,n.child=o,Fl(null,o),o=n.child,u=e.child.memoizedState,u===null?u=qf(a):(h=u.cachePool,h!==null?(R=wn._currentValue,h=h.parent!==R?{parent:R,pool:R}:h):h=G0(),u={baseLanes:u.baseLanes|a,cachePool:h}),o.memoizedState=u,o.childLanes=jf(e,S,a),n.memoizedState=Yf,Fl(e.child,o)):(As(n),a=e.child,e=a.sibling,a=Ia(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(S=n.deletions,S===null?(n.deletions=[e],n.flags|=16):S.push(e)),n.child=a,n.memoizedState=null,a)}function Zf(e,n){return n=du({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function du(e,n){return e=mi(22,e,null,n),e.lanes=0,e}function pu(e,n,a){return gr(n,e.child,null,a),e=Zf(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function A1(e,n,a,o,u,h,S,R){if(a)return n.flags&256?(As(n),n.flags&=-257,pu(e,n,R)):n.memoizedState!==null?(ws(),n.child=e.child,n.flags|=128,null):(ws(),h=u.fallback,S=n.mode,u=du({mode:"visible",children:u.children},S),h=or(h,S,R,null),h.flags|=2,u.return=n,h.return=n,u.sibling=h,n.child=u,gr(n,e.child,null,R),u=n.child,u.memoizedState=qf(R),u.childLanes=jf(e,o,R),n.memoizedState=Yf,Fl(null,u));if(As(n),qd(h)){if(o=h.nextSibling&&h.nextSibling.dataset,o)var F=o.dgst;return o=F,o!==""&&(u=Error(s(419)),u.stack="",u.digest=o,wl({value:u,source:null,stack:null})),pu(e,n,R)}if(Cn||ur(e,n,R,!1),o=(R&e.childLanes)!==0,Cn||o){if(bs.current!==null)return pu(e,n,R);if(o=un,o!==null&&(u=j(o,R),u!==0&&u!==S.retryLane))throw S.retryLane=u,rr(e,u),yi(o,e,u),Xf;return Yd(h)||Uu(),pu(e,n,R)}return Yd(h)?(n.flags|=192,n.child=e.child,null):(e=S.treeContext,hn=qi(h.nextSibling),Hn=n,Le=!0,_s=null,Wi=!1,e!==null&&O0(n,e),n=Zf(n,u.children),n.flags|=134221824,n)}function tv(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),Yc(e.return,n,a)}function ev(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&eu(a)===null&&(n=e),e=e.sibling}return n}function mu(e,n,a,o,u,h){var S=e.memoizedState;S===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:h}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=o,S.tail=a,S.tailMode=u,S.treeForkCount=h)}function Kf(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function Qf(e,n,a){var o=n.pendingProps,u=o.revealOrder,h=o.tail;o=o.children;var S=Kn.current;if(n.flags&128)return Ol(n,S),null;var R=(S&2)!==0;if(R?(S=S&1|2,n.flags|=128):S&=1,Ol(n,S),u==="backwards"&&e!==null?(Kf(e),Pn(e,n,o,a),Kf(e)):Pn(e,n,o,a),o=Le?Al:0,!R&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&tv(e,a,n);else if(e.tag===19)tv(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":a=ev(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Kf(n)),mu(n,!0,u,null,h,o);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&eu(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}mu(n,!0,a,null,h,o);break;case"together":mu(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=ev(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),mu(n,!1,u,a,h,o)}return n.child}function nv(e,n,a){var o=n.pendingProps;return xs(n,n.type,o.value),Pn(e,n,o.children,a),n.child}function Xa(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Ns|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(ur(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Ia(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Ia(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Jf(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&qc(e)))}function w1(e,n,a){switch(n.tag){case 3:V(n,n.stateNode.containerInfo),xs(n,wn,e.memoizedState.cache),lr();break;case 27:case 5:Ct(n);break;case 4:V(n,n.stateNode.containerInfo);break;case 10:xs(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Tf(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return As(n),n.flags|=128,null;o=ur(e,n,a,!1);var u=n.child.childLanes;return o||(a&u)!==0?$g(e,n,a):(As(n),e=Xa(e,n,a),e!==null?e.sibling:null)}As(n);break;case 19:if(n.flags&128)return Qf(e,n,a);if(u=(e.flags&128)!==0,o=(a&n.childLanes)!==0,o||(ur(e,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return Qf(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Ol(n,Kn.current),o)break;return null;case 22:return n.lanes=0,qg(e,n,a,n.pendingProps);case 24:xs(n,wn,e.memoizedState.cache)}return Xa(e,n,a)}function iv(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)Cn=!0;else{if(!Jf(e,a)&&(n.flags&128)===0)return Cn=!1,w1(e,n,a);Cn=(e.flags&131072)!==0}else Cn=!1,Le&&(n.flags&1048576)!==0&&L0(n,Al,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=pr(n.elementType),n.type=e,typeof e=="function")sf(e)?(o=_r(e,o),n.tag=1,n=Qg(null,n,e,o,a)):(n.tag=0,n=Wf(null,n,e,o,a));else{if(e!=null){var u=e.$$typeof;if(u===X){n.tag=11,n=Xg(null,n,e,o,a);break t}else if(u===G){n.tag=14,n=Wg(null,n,e,o,a);break t}else if(u===ft){n.tag=10,n.type=e,n=nv(null,n,a);break t}}throw n=Rt(e)||e,Error(s(306,n,""))}}return n;case 0:return Wf(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=_r(o,n.pendingProps),Qg(e,n,o,u,a);case 3:t:{if(V(n,n.stateNode.containerInfo),e===null)throw Error(s(387));o=n.pendingProps;var h=n.memoizedState;u=h.element,_f(e,n),Ll(n,o,null,a);var S=n.memoizedState;if(o=S.cache,xs(n,wn,o),o!==h.cache&&ff(n,[wn],a,!0),Pl(),o=S.element,h.isDehydrated)if(h={element:o,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=h,n.memoizedState=h,n.flags&256){n=Jg(e,n,o,a);break t}else if(o!==u){u=Vi(Error(s(424)),n),wl(u),n=Jg(e,n,o,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(hn=qi(e.firstChild),Hn=n,Le=!0,_s=null,Wi=!0,a=q0(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(lr(),o===u){n=Xa(e,n,a);break t}Pn(e,n,o,a)}n=n.child}return n;case 26:return ro(e,n),e===null?(a=R_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Le||(n.stateNode=o_(n.type,n.pendingProps,O.current,n)):n.memoizedState=R_(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Ct(n),e===null&&Le&&(o=n.stateNode=E_(n.type,n.pendingProps,O.current),Hn=n,Wi=!0,u=hn,Os(n.type)?(jd=u,hn=qi(o.firstChild)):hn=u),Pn(e,n,n.pendingProps.children,a),ro(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Le&&((u=o=hn)&&(o=SM(o,n.type,n.pendingProps,Wi),o!==null?(n.stateNode=o,Hn=n,hn=qi(o.firstChild),Wi=!1,u=!0):u=!1),u||ys(n)),Ct(n),u=n.type,h=n.pendingProps,S=e!==null?e.memoizedProps:null,o=h.children,Fd(u,h)?o=null:S!==null&&Fd(u,S)&&(n.flags|=32),n.memoizedState!==null&&(u=Af(e,n,g1,null,null,a),bo._currentValue=u),ro(e,n),Pn(e,n,o,a),n.child;case 6:return e===null&&Le&&((e=a=hn)&&(a=MM(a,n.pendingProps,Wi),a!==null?(n.stateNode=a,Hn=n,hn=null,e=!0):e=!1),e||ys(n)),null;case 13:return $g(e,n,a);case 4:return V(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=gr(n,null,o,a):Pn(e,n,o,a),n.child;case 11:return Xg(e,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,ro(e,n),Pn(e,n,o,a),n.child;case 8:return Pn(e,n,n.pendingProps.children,a),n.child;case 12:return Pn(e,n,n.pendingProps.children,a),n.child;case 10:return nv(e,n,a);case 9:return u=n.type._context,o=n.pendingProps.children,hr(n),u=jn(u),o=o(u),n.flags|=1,Pn(e,n,o,a),n.child;case 14:return Wg(e,n,n.type,n.pendingProps,a);case 15:return Yg(e,n,n.type,n.pendingProps,a);case 19:return Qf(e,n,a);case 31:return b1(e,n,a);case 22:return qg(e,n,a,n.pendingProps);case 24:return hr(n),o=jn(wn),e===null?(u=mf(),u===null&&(u=un,h=df(),u.pooledCache=h,h.refCount++,h!==null&&(u.pooledCacheLanes|=a),u=h),n.memoizedState={parent:o,cache:u},vf(n),xs(n,wn,u)):((e.lanes&a)!==0&&(_f(e,n),Ll(n,null,null,a),Pl()),u=e.memoizedState,h=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),xs(n,wn,o)):(o=h.cache,xs(n,wn,o),o!==u.cache&&ff(n,[wn],a,!0))),Pn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=e===null?18882560:18874368:Le&&Xc(n),e!==null&&e.memoizedProps.name!==o.name?n.flags|=4194816:ro(e,n),Pn(e,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Wa(e){e.flags|=4}function $f(e,n,a,o,u){var h;if((h=(e.mode&32)!==0)&&(h=a===null?U_(n,o):U_(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),h){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Iv())e.flags|=8192;else throw mr=Qc,gf}else e.flags&=-16777217}function av(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!P_(n))if(Iv())e.flags|=8192;else throw mr=Qc,gf}function gu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?pl():536870912,e.lanes|=n,ho|=n)}function Hl(e,n){if(!Le)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function fn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&1206910976,o|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function R1(e,n,a){var o=n.pendingProps;switch(lf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fn(n),null;case 1:return fn(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Ga(wn),Et(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&($r(n)?Wa(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,uf())),fn(n),null;case 26:var u=n.type,h=n.memoizedState;return e===null?(Wa(n),h!==null?(fn(n),av(n,h)):(fn(n),$f(n,u,null,o,a))):h?h!==e.memoizedState?(Wa(n),fn(n),av(n,h)):(fn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&Wa(n),fn(n),$f(n,u,e,o,a)),null;case 27:if(Mt(n),a=O.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Wa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return fn(n),n.subtreeFlags&=-33554433,null}e=ve.current,$r(n)?z0(n):(e=E_(u,o,a),n.stateNode=e,Wa(n))}return fn(n),n.subtreeFlags&=-33554433,null;case 5:if(Mt(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Wa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return fn(n),n.subtreeFlags&=-33554433,null}if(h=ve.current,$r(n))z0(n);else{var S=Ql(O.current);switch(h){case 1:h=S.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:h=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":h=S.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":h=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":h=S.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof o.is=="string"?S.createElement("select",{is:o.is}):S.createElement("select"),o.multiple?h.multiple=!0:o.size&&(h.size=o.size);break;default:h=typeof o.is=="string"?S.createElement(u,{is:o.is}):S.createElement(u)}}h[Kt]=n,h[Lt]=o;t:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)h.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break t;for(;S.sibling===null;){if(S.return===null||S.return===n)break t;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=h;t:switch(Jn(h,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&Wa(n)}}return fn(n),n.subtreeFlags&=-33554433,$f(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&Wa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(e=O.current,$r(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,u=Hn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}e[Kt]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||i_(e.nodeValue,a)),e||ys(n,!0)}else e=Ql(e).createTextNode(o),e[Kt]=n,n.stateNode=e}return fn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(o=$r(n),a!==null){if(e===null){if(!o)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Kt]=n}else lr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;fn(n),e=!1}else a=uf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Ei(n),n):(Ei(n),null);if((n.flags&128)!==0)throw Error(s(558))}return fn(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=$r(n),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Kt]=n}else lr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;fn(n),u=!1}else u=uf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Ei(n),n):(Ei(n),null)}return Ei(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),h=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(h=o.memoizedState.cachePool.pool),h!==u&&(o.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),gu(n,n.updateQueue),fn(n),null);case 4:return Et(),e===null&&Ld(n.stateNode.containerInfo),n.flags|=67108864,fn(n),null;case 10:return Ga(n.type),fn(n),null;case 19:if(Ef(n),o=n.memoizedState,o===null)return fn(n),null;if(u=(n.flags&128)!==0,h=o.rendering,h===null)if(u)Hl(o,!1);else{if(Mn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(h=eu(e),h!==null){for(n.flags|=128,Hl(o,!1),e=h.updateQueue,n.updateQueue=e,gu(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)N0(a,e),a=a.sibling;return Ol(n,Kn.current&1|2),Le&&Fa(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&K()>Ru&&(n.flags|=128,u=!0,Hl(o,!1),n.lanes=4194304)}else{if(!u)if(e=eu(h),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,gu(n,e),Hl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!h.alternate&&!Le)return fn(n),null}else 2*K()-o.renderingStartTime>Ru&&a!==536870912&&(n.flags|=128,u=!0,Hl(o,!1),n.lanes=4194304);o.isBackwards?(h.sibling=n.child,n.child=h):(e=o.last,e!==null?e.sibling=h:n.child=h,o.last=h)}if(o.tail!==null){e=o.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return o.rendering=e,o.tail=e.sibling,o.renderingStartTime=K(),e.sibling=null,h=Kn.current,h=u?h&1|2:h&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||Le?Ol(n,h):(a=h,zt(Zn,n),zt(Kn,a),ti===null&&(ti=n)),Le&&Fa(n,o.treeForkCount),e}return fn(n),null;case 22:case 23:return Ei(n),Mf(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(fn(n),n.subtreeFlags&6&&(n.flags|=8192)):fn(n),a=n.updateQueue,a!==null&&gu(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&re(dr),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ga(wn),fn(n),null;case 25:return null;case 30:return n.flags|=33554432,fn(n),null}throw Error(s(156,n.tag))}function C1(e,n){switch(lf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ga(wn),Et(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Mt(n),null;case 31:if(n.memoizedState!==null){if(Ei(n),n.alternate===null)throw Error(s(340));lr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Ei(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));lr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Ef(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Et(),null;case 10:return Ga(n.type),null;case 22:case 23:return Ei(n),Mf(),e!==null&&re(dr),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ga(wn),null;case 25:return null;default:return null}}function sv(e,n){switch(lf(n),n.tag){case 3:Ga(wn),Et();break;case 26:case 27:case 5:Mt(n);break;case 4:Et();break;case 31:n.memoizedState!==null&&Ei(n);break;case 13:Ei(n);break;case 19:Ef(n);break;case 10:Ga(n.type);break;case 22:case 23:Ei(n),Mf(),e!==null&&re(dr);break;case 24:Ga(wn)}}function Gl(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&e)===e){o=void 0;var h=a.create,S=a.inst;o=h(),S.destroy=o}a=a.next}while(a!==u)}}catch(R){tn(n,n.return,R)}}function Rs(e,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var h=u.next;o=h;do{if((o.tag&e)===e){var S=o.inst,R=S.destroy;if(R!==void 0){S.destroy=void 0,u=n;var F=a,et=R;try{et()}catch(ut){tn(u,F,ut)}}}o=o.next}while(o!==h)}}catch(ut){tn(n,n.return,ut)}}function rv(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{Z0(n,a)}catch(o){tn(e,e.return,o)}}}function ov(e,n,a){a.props=_r(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){tn(e,n,o)}}function Ta(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:var u=e.stateNode,h=za(e.memoizedProps,u);(u.ref===null||u.ref.name!==h)&&(u.ref=p_(h)),o=u.ref;break;case 7:if(e.stateNode===null){var S=new Ci(e);g(e.child,!1,yM,S,void 0,void 0),e.stateNode=S}o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(R){tn(e,n,R)}}function Qn(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){tn(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){tn(e,n,u)}else a.current=null}function vu(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)x_(e.stateNode,n[a])}function lv(e){for(var n=e.return;n!==null&&(ed(n)&&x_(e.stateNode,n.stateNode),!td(n));)n=n.return}function Vl(e){for(var n=e.return;n!==null&&(ed(n)&&xM(e.stateNode,n.stateNode),!td(n));)n=n.return}function td(e){return e.tag===5||e.tag===3||e.tag===27}function ed(e){return e&&e.tag===7&&e.stateNode!==null}function nd(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){tn(e,e.return,u)}}function id(e,n,a){try{var o=e.stateNode;eM(o,e.type,a,n),o[Lt]=n}catch(u){tn(e,e.return,u)}}function cv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Os(e.type)||e.tag===4}function ad(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||cv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Os(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function sd(e,n,a,o){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Hi)),vu(e,o),Oe=!0;else if(u!==4&&(u===27&&(vu(e,o),o=null,Os(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(sd(e,n,a,o),e=e.sibling;e!==null;)sd(e,n,a,o),e=e.sibling}function _u(e,n,a,o){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?a.insertBefore(u,n):a.appendChild(u),vu(e,o),Oe=!0;else if(u!==4&&(u===27&&(vu(e,o),o=null,Os(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(_u(e,n,a,o),e=e.sibling;e!==null;)_u(e,n,a,o),e=e.sibling}function uv(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Jn(n,o,a),n[Kt]=e,n[Lt]=a}catch(h){tn(e,e.return,h)}}var yu=!1,bi=null;function hv(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(yu=!0)}var Ea=null;function fv(){var e=Ea;return Ea=null,e}var gi=0;function oo(e,n,a,o,u){return gi=0,dv(e.child,n,a,o,u)}function dv(e,n,a,o,u){for(var h=!1;e!==null;){if(e.tag===5){var S=e.stateNode;if(o!==null){var R=Vd(S);o.push(R),R.view&&(h=!0)}else h||Vd(S).view&&(h=!0);yu=!0,f_(S,gi===0?n:n+"_"+gi,a),gi++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||dv(e.child,n,a,o,u)&&(h=!0));e=e.sibling}return h}function ba(e,n){for(;e!==null;)e.tag===5?d_(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||ba(e.child,n)),e=e.sibling}function xu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(xu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Ba(n.default,n.share),n!=="none"&&(oo(e,a,n,null,!1)||ba(e.child,!1))}e=e.sibling}}function rd(e,n){if(e.tag===30){var a=e.stateNode,o=e.memoizedProps,u=za(o,a),h=Ba(o.default,a.paired?o.share:o.enter);h!=="none"?oo(e,u,h,null,!1)?(xu(e),a.paired||n||go(e,o.onEnter)):ba(e.child,!1):xu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)rd(e,n),e=e.sibling;else xu(e)}function od(e){if(bi!==null&&bi.size!==0){var n=bi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var u=n.get(o);if(u!==void 0){var h=Ba(a.default,a.share);if(h!=="none"&&(oo(e,o,h,null,!1)?(h=e.stateNode,u.paired=h,h.paired=u,go(e,a.onShare)):ba(e.child,!1)),n.delete(o),n.size===0)break}}}od(e)}e=e.sibling}}}function ld(e){if(e.tag===30){var n=e.memoizedProps,a=za(n,e.stateNode),o=bi!==null?bi.get(a):void 0,u=Ba(n.default,o!==void 0?n.share:n.exit);u!=="none"&&(oo(e,a,u,null,!1)?o!==void 0?(u=e.stateNode,o.paired=u,u.paired=o,bi.delete(a),go(e,n.onShare)):go(e,n.onExit):ba(e.child,!1)),bi!==null&&od(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ld(e),e=e.sibling;else bi!==null&&od(e)}function pv(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=za(n,e.stateNode);n=Ba(n.default,n.update),e.flags&=-5,n!=="none"&&oo(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&pv(e);e=e.sibling}}function cd(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,ba(e.child,!1))}cd(e)}e=e.sibling}}function Su(e){if(e.tag===30)e.stateNode.paired=null,ba(e.child,!1),cd(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Su(e),e=e.sibling;else cd(e)}function mv(e){for(e=e.child;e!==null;)e.tag===30?ba(e.child,!1):(e.subtreeFlags&33554432)!==0&&mv(e),e=e.sibling}function ud(e,n,a,o,u,h,S){for(var R=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(h!==null&&gi<h.length){var et=h[gi],ut=Vd(F);(et.view||ut.view)&&(R=!0);var St;if(St=(e.flags&4)===0)if(ut.clip)St=!0;else{St=et.rect;var J=ut.rect;St=St.y!==J.y||St.x!==J.x||St.height!==J.height||St.width!==J.width}St&&(e.flags|=4),ut.abs?ut=!et.abs:(et=et.rect,ut=ut.rect,ut=et.height!==ut.height||et.width!==ut.width),ut&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&f_(F,gi===0?a:a+"_"+gi,u),R&&(e.flags&4)!==0||(Ea===null&&(Ea=[]),Ea.push(F,gi===0?o:o+"_"+gi,n.memoizedProps)),gi++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&S?e.flags|=n.flags&32:ud(e,n.child,a,o,u,h,S)&&(R=!0));n=n.sibling}return R}function gv(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,o=e.stateNode,u=za(a,o),h=Ba(a.default,a.update),S;S=e.memoizedState,e.memoizedState=null,o=e;var R=e.child;gi=0,u=ud(o,R,u,u,h,S,!1),(e.flags&4)!==0&&u&&go(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&gv(e);e=e.sibling}}var Gn=!1,Je=!1,Aa=!1,hd=!1,vv=typeof WeakSet=="function"?WeakSet:Set,Vn=null,wa=!1,kl=!1,Mu=!1,fd=!1;function D1(e,n,a){if(e=e.containerInfo,Bd=Ao,e=S0(e),Qh(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else t:{o=(o=e.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var h=u.anchorOffset,S=u.focusNode;u=u.focusOffset;try{o.nodeType,S.nodeType}catch{o=null;break t}var R=0,F=-1,et=-1,ut=0,St=0,J=e,lt=null;e:for(;;){for(var Ft;J!==o||h!==0&&J.nodeType!==3||(F=R+h),J!==S||u!==0&&J.nodeType!==3||(et=R+u),J.nodeType===3&&(R+=J.nodeValue.length),(Ft=J.firstChild)!==null;)lt=J,J=Ft;for(;;){if(J===e)break e;if(lt===o&&++ut===h&&(F=R),lt===S&&++St===u&&(et=R),(Ft=J.nextSibling)!==null)break;J=lt,lt=J.parentNode}J=Ft}o=F===-1||et===-1?null:{start:F,end:et}}else o=null}o=o||{start:0,end:0}}else o=null;for(Id={focusedElem:e,selectionRange:o},Ao=!1,a=(a&335544064)===a,Vn=n,n=a?9270:1024;Vn!==null;){if(e=Vn,a&&(o=e.deletions,o!==null))for(h=0;h<o.length;h++)a&&ld(o[h]);if(e.alternate===null&&(e.flags&2)!==0)a&&hv(e),Tu(a);else{if(e.tag===22){if(o=e.alternate,e.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&ld(o),Tu(a);continue}else if(o!==null&&o.memoizedState!==null){a&&hv(e),Tu(a);continue}}o=e.child,(e.subtreeFlags&n)!==0&&o!==null?(o.return=e,Vn=o):(a&&pv(e),Tu(a))}}bi=null}function Tu(e){for(;Vn!==null;){var n=Vn,a=e,o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&o!==null){a=void 0,u=o.memoizedProps,o=o.memoizedState;var h=n.stateNode;try{var S=_r(n.type,u);a=h.getSnapshotBeforeUpdate(S,o),h.__reactInternalSnapshotBeforeUpdate=a}catch(R){tn(n,n.return,R)}}break;case 3:if((u&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)Wd(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":Wd(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=za(o.memoizedProps,o.stateNode),u=n.memoizedProps,u=Ba(u.default,u.update),u!=="none"&&oo(o,a,u,o.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(o=n.sibling,o!==null){o.return=n.return,Vn=o;break}Vn=n.return}}function _v(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:Ra(e,a),o&4&&Gl(5,a);break;case 1:if(Ra(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(S){tn(a,a.return,S)}else{var u=_r(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(S){tn(a,a.return,S)}}o&64&&rv(a),o&512&&Ta(a,a.return);break;case 3:if(Ra(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Z0(e,n)}catch(S){tn(a,a.return,S)}}break;case 27:n===null&&o&4&&uv(a);case 26:case 5:Ra(e,a),n===null&&o&4&&nd(a),o&512&&Ta(a,a.return);break;case 12:Ra(e,a);break;case 31:Ra(e,a),o&4&&Mv(e,a);break;case 13:Ra(e,a),o&4&&Tv(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=V1.bind(null,a),TM(e,a))));break;case 22:if(o=a.memoizedState!==null||Gn,!o){var h=n!==null&&n.memoizedState!==null||Je;n=Gn,u=Je,Gn=o,(Je=h)&&!u?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),sa(e,a,o)):Ra(e,a),Gn=n,Je=u}break;case 30:Ra(e,a),o&512&&Ta(a,a.return);break;case 7:o&512&&Ta(a,a.return);default:Ra(e,a)}}function dd(e,n){for(e=e.child;e!==null;)yv(e,n),e=e.sibling}function yv(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var u=e.stateNode,h=e.memoizedProps.style,S=h!=null&&h.hasOwnProperty("display")?h.display:null;u.style.display=S==null||typeof S=="boolean"?"":(""+S).trim()}}catch(F){tn(e,e.return,F)}pd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Oe=!0}catch(F){tn(e,e.return,F)}break;case 18:try{var R=e.stateNode;n?h_(R,!0):h_(e.stateNode,!1)}catch(F){tn(e,e.return,F)}break;case 22:case 23:e.memoizedState===null&&dd(e,n);break;default:dd(e,n)}}function pd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,o=n;switch(a.tag){case 4:yv(a,o);break t;case 22:a.memoizedState===null&&pd(a,o);break t;default:pd(a,o)}}e=e.sibling}}function xv(e){var n=e.alternate;n!==null&&(e.alternate=null,xv(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Me(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var mn=null,vi=!1;function ia(e,n,a){for(a=a.child;a!==null;)Sv(e,n,a),a=a.sibling}function Sv(e,n,a){if(Qe&&typeof Qe.onCommitFiberUnmount=="function")try{Qe.onCommitFiberUnmount(Ee,a)}catch{}switch(a.tag){case 26:Je||Qn(a,n),ia(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Je&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Je||Qn(a,n),Vl(a);var o=mn,u=vi;Os(a.type)&&(mn=a.stateNode,vi=!1),ia(e,n,a),b_(a.stateNode,a.type,a.memoizedProps),mn=o,vi=u;break;case 5:Je||Qn(a,n),Vl(a);case 6:if(a.tag===6&&Vl(a),o=mn,u=vi,mn=null,ia(e,n,a),mn=o,vi=u,mn!==null)if(vi)try{(mn.nodeType===9?mn.body:mn.nodeName==="HTML"?mn.ownerDocument.body:mn).removeChild(a.stateNode),Oe=!0}catch(h){tn(a,n,h)}else try{mn.removeChild(a.stateNode),Oe=!0}catch(h){tn(a,n,h)}break;case 18:mn!==null&&(vi?(e=mn,u_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),wo(e)):u_(mn,a.stateNode));break;case 4:o=mn,u=vi,mn=a.stateNode.containerInfo,vi=!0,ia(e,n,a),mn=o,vi=u;break;case 0:case 11:case 14:case 15:Rs(2,a,n),Je||Rs(4,a,n),ia(e,n,a);break;case 1:Je||(Qn(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&ov(a,n,o)),ia(e,n,a);break;case 21:ia(e,n,a);break;case 22:Je=(o=Je)||a.memoizedState!==null,ia(e,n,a),Je=o;break;case 30:Qn(a,n),ia(e,n,a);break;case 7:Je||Qn(a,n),ia(e,n,a);break;default:ia(e,n,a)}}function Mv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{wo(e)}catch(a){tn(n,n.return,a)}}}function Tv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{wo(e)}catch(a){tn(n,n.return,a)}}function N1(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new vv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new vv),n;default:throw Error(s(435,e.tag))}}function Eu(e,n){var a=N1(e);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=k1.bind(null,e,o);o.then(u,u)}})}function oi(e,n,a){var o=n.deletions;if(o!==null)for(var u=0;u<o.length;u++){var h=o[u],S=e,R=n,F=R;t:for(;F!==null;){switch(F.tag){case 27:if(Os(F.type)){mn=F.stateNode,vi=!1;break t}break;case 5:mn=F.stateNode,vi=!1;break t;case 3:case 4:mn=F.stateNode.containerInfo,vi=!0;break t}F=F.return}if(mn===null)throw Error(s(160));Sv(S,R,h),mn=null,vi=!1,S=h.alternate,S!==null&&(S.return=null),h.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Ev(n,e,a),n=n.sibling}var aa=null;function Ev(e,n,a){var o=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(o=e.updateQueue,o=o!==null?o.events:null,o!==null))for(var h=0;h<o.length;h++){var S=o[h];S.ref.impl=S.nextImpl}oi(n,e,a),li(e),u&4&&(Rs(3,e,e.return),Gl(3,e),Rs(5,e,e.return));break;case 1:oi(n,e,a),li(e),u&512&&(Je||o===null||Qn(o,o.return)),u&64&&Gn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(h=aa,oi(n,e,a),li(e),u&512&&(Je||o===null||Qn(o,o.return)),u&4)if(u=o!==null?o.memoizedState:null,a=e.memoizedState,o===null)if(a===null)if(e.stateNode===null)if(Gn)e.stateNode=o_(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,u=h.ownerDocument||h;e:switch(n){case"title":o=u.getElementsByTagName("title")[0],(!o||o[te]||o[Kt]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=u.createElement(n),u.head.insertBefore(o,u.querySelector("head > title"))),Jn(o,n,a),o[Kt]=e,se(o),n=o;break t;case"link":if(h=N_("link","href",u).get(n+(a.href||""))){for(S=0;S<h.length;S++)if(o=h[S],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){h.splice(S,1);break e}}o=u.createElement(n),Jn(o,n,a),u.head.appendChild(o);break;case"meta":if(h=N_("meta","content",u).get(n+(a.content||""))){for(S=0;S<h.length;S++)if(o=h[S],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){h.splice(S,1);break e}}o=u.createElement(n),Jn(o,n,a),u.head.appendChild(o);break;default:throw Error(s(468,n))}o[Kt]=e,se(o),n=o}e.stateNode=n}else Gn||Jd(h,e.type,e.stateNode);else e.stateNode=D_(h,a,e.memoizedProps);else u!==a?(u===null?(n=o.stateNode,n===null||Je||n.parentNode.removeChild(n)):u.count--,a===null?Gn||Jd(h,e.type,e.stateNode):D_(h,a,e.memoizedProps)):a===null&&e.stateNode!==null&&id(e,e.memoizedProps,o.memoizedProps);break;case 27:oi(n,e,a),li(e),u&512&&(Je||o===null||Qn(o,o.return)),o!==null&&u&4&&id(e,e.memoizedProps,o.memoizedProps);break;case 5:if(h=Aa,Aa=!1,oi(n,e,a),Aa=h,li(e),u&512&&(Je||o===null||Qn(o,o.return)),e.flags&32){n=e.stateNode;try{hs(n,""),Oe=!0}catch(ut){tn(e,e.return,ut)}}u&4&&e.stateNode!=null&&(n=e.memoizedProps,id(e,n,o!==null?o.memoizedProps:n)),u&1024&&(hd=!0);break;case 6:if(oi(n,e,a),li(e),u&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,Oe=!0}catch(ut){tn(e,e.return,ut)}}break;case 3:if(Oe=!1,Fu=null,h=aa,aa=Jl(n.containerInfo),oi(n,e,a),aa=h,li(e),u&4&&o!==null&&o.memoizedState.isDehydrated)try{wo(n.containerInfo)}catch(ut){tn(e,e.return,ut)}hd&&(hd=!1,bv(e)),Oe=!1;break;case 4:u=Aa,Aa=Gn,o=Js(),h=aa,aa=Jl(e.stateNode.containerInfo),oi(n,e,a),li(e),aa=h,Oe&&kl&&(Mu=!0),Oe=o,Aa=u;break;case 12:oi(n,e,a),li(e);break;case 31:oi(n,e,a),li(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Eu(e,n)));break;case 13:oi(n,e,a),li(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(wu=K()),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Eu(e,n)));break;case 22:h=e.memoizedState!==null,S=o!==null&&o.memoizedState!==null;var R=Gn,F=Je,et=Aa;Gn=R||h,Aa=et||h,Je=F||S,oi(n,e,a),Je=F,Aa=et,Gn=R,li(e),u&8192&&(n=e.stateNode,n._visibility=h?n._visibility&-2:n._visibility|1,!h||o===null||S||Gn||Je||(n=S||Je,a=Gn,o=Je,Gn=h||Gn,Je=n,Cs(e,2),Gn=a,Je=o),!h&&Aa||dd(e,h)),u&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Eu(e,a))));break;case 19:oi(n,e,a),li(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Eu(e,n)));break;case 30:u&512&&(Je||o===null||Qn(o,o.return)),u=Js(),h=kl,S=(a&335544064)===a,R=e.memoizedProps,kl=S&&Ba(R.default,R.update)!=="none",oi(n,e,a),li(e),S&&o!==null&&Oe&&(e.flags|=4),kl=h,Oe=u;break;case 21:break;case 7:u&512&&(Je||o===null||Qn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=e);default:oi(n,e,a),li(e)}}function li(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if(cv(o)){a=o;break}o=o.return}o=null;for(var u=e.return;u!==null;){if(ed(u)){var h=u.stateNode;o===null?o=[h]:o.push(h)}if(td(u))break;u=u.return}var S=o;if(a==null)throw Error(s(160));switch(a.tag){case 27:var R=a.stateNode,F=ad(e);_u(e,F,R,S);break;case 5:var et=a.stateNode;a.flags&32&&(hs(et,""),a.flags&=-33);var ut=ad(e);_u(e,ut,et,S);break;case 3:case 4:var St=a.stateNode.containerInfo,J=ad(e);sd(e,J,St,S);break;default:throw Error(s(161))}}catch(lt){tn(e,e.return,lt)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function bv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;bv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ao=!0,n.reset(),Ao=!1),e=e.sibling}}function lo(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Av(n,e),n=n.sibling;else gv(n)}function Av(e,n){var a=e.alternate;if(a===null)rd(e,!1);else switch(e.tag){case 3:if(fd=wa=!1,fv(),lo(n,e),!wa&&!Mu){if(e=Ea,e!==null)for(var o=0;o<e.length;o+=3){a=e[o];var u=e[o+1];d_(a,e[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),fd=!0}Ea=null;break;case 5:lo(n,e);break;case 4:o=wa,wa=!1,lo(n,e),wa&&(Mu=!0),wa=o;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?rd(e,!1):lo(n,e));break;case 30:o=wa,u=fv(),wa=!1,lo(n,e),wa&&(e.flags|=4);var h=e.memoizedProps,S=e.stateNode;n=za(h,S),S=za(a.memoizedProps,S);var R=Ba(h.default,h.update);R==="none"?n=!1:(h=a.memoizedState,a.memoizedState=null,a=e.child,gi=0,n=ud(e,a,n,S,R,h,!0),gi!==(h===null?0:h.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(go(e,e.memoizedProps.onUpdate),Ea=u):u!==null&&(u.push.apply(u,Ea),Ea=u),wa=(e.flags&32)!==0?!0:o;break;default:lo(n,e)}}function Ra(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)_v(e,n.alternate,n),n=n.sibling}function Cs(e,n){for(e=e.child;e!==null;){var a=e,o=n;switch(a.tag){case 0:case 11:case 14:case 15:Rs(4,a,a.return),Cs(a,o);break;case 1:Qn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&ov(a,a.return,u),Cs(a,o);break;case 27:(o&2)!==0&&b_(a.stateNode,a.type,a.memoizedProps);case 5:Qn(a,a.return),a.tag!==5&&a.tag!==27||Vl(a),Cs(a,o);break;case 6:Vl(a);break;case 26:Qn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Je||u.parentNode.removeChild(u),Cs(a,o);break;case 22:a.memoizedState===null&&Cs(a,o);break;case 30:Qn(a,a.return),Cs(a,o);break;case 7:Qn(a,a.return);default:Cs(a,o)}e=e.sibling}}function sa(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,u=e,h=n,S=h.flags,R=(a&1)!==0;switch(h.tag){case 0:case 11:case 15:sa(u,h,a),Gl(4,h);break;case 1:if(sa(u,h,a),o=h,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ut){tn(o,o.return,ut)}if(o=h,u=o.updateQueue,u!==null){var F=o.stateNode;try{var et=u.shared.hiddenCallbacks;if(et!==null)for(u.shared.hiddenCallbacks=null,u=0;u<et.length;u++)j0(et[u],F)}catch(ut){tn(o,o.return,ut)}}R&&S&64&&rv(h),Ta(h,h.return);break;case 27:(a&2)!==0&&uv(h);case 5:h.tag!==5&&h.tag!==27||lv(h),sa(u,h,a),R&&o===null&&S&4&&nd(h),Ta(h,h.return);break;case 6:lv(h);break;case 26:F=h.stateNode,h.memoizedState!==null||F===null||Gn||Jd(Jl(F.ownerDocument),h.type,F),sa(u,h,a),R&&o===null&&S&4&&nd(h),Ta(h,h.return);break;case 12:sa(u,h,a);break;case 31:sa(u,h,a),R&&S&4&&Mv(u,h);break;case 13:sa(u,h,a),R&&S&4&&Tv(u,h);break;case 22:h.memoizedState===null&&sa(u,h,a),Ta(h,h.return);break;case 30:sa(u,h,a),Ta(h,h.return);break;case 7:Ta(h,h.return);default:sa(u,h,a)}n=n.sibling}}function md(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Rl(a))}function gd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Rl(e))}function Yi(e,n,a,o){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)wv(e,n,a,o),n=n.sibling;else u&&mv(n)}function wv(e,n,a,o){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Su(n);var h=n.flags;switch(n.tag){case 0:case 11:case 15:Yi(e,n,a,o),h&2048&&Gl(9,n);break;case 1:Yi(e,n,a,o);break;case 3:Yi(e,n,a,o),u&&fd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),h&2048&&(h=null,n.alternate!==null&&(h=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==h&&(n.refCount++,h!=null&&Rl(h)));break;case 12:if(h&2048){Yi(e,n,a,o),h=n.stateNode;try{var S=n.memoizedProps,R=S.id,F=S.onPostCommit;typeof F=="function"&&F(R,n.alternate===null?"mount":"update",h.passiveEffectDuration,-0)}catch(et){tn(n,n.return,et)}}else Yi(e,n,a,o);break;case 31:Yi(e,n,a,o);break;case 13:Yi(e,n,a,o);break;case 23:break;case 22:S=n.stateNode,R=n.alternate,n.memoizedState!==null?(u&&R!==null&&R.memoizedState===null&&Su(R),S._visibility&2?Yi(e,n,a,o):Xl(e,n)):(u&&R!==null&&R.memoizedState!==null&&Su(n),S._visibility&2?Yi(e,n,a,o):(S._visibility|=2,co(e,n,a,o,(n.subtreeFlags&10256)!==0||!1))),h&2048&&md(R,n);break;case 24:Yi(e,n,a,o),h&2048&&gd(n.alternate,n);break;case 30:u&&(h=n.alternate,h!==null&&(ba(h.child,!0),ba(n.child,!0))),Yi(e,n,a,o);break;default:Yi(e,n,a,o)}}function co(e,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var h=e,S=n,R=a,F=o,et=S.flags;switch(S.tag){case 0:case 11:case 15:co(h,S,R,F,u),Gl(8,S);break;case 23:break;case 22:var ut=S.stateNode;S.memoizedState!==null?ut._visibility&2?co(h,S,R,F,u):Xl(h,S):(ut._visibility|=2,co(h,S,R,F,u)),u&&et&2048&&md(S.alternate,S);break;case 24:co(h,S,R,F,u),u&&et&2048&&gd(S.alternate,S);break;default:co(h,S,R,F,u)}n=n.sibling}}function Xl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,u=o.flags;switch(o.tag){case 22:Xl(a,o),u&2048&&md(o.alternate,o);break;case 24:Xl(a,o),u&2048&&gd(o.alternate,o);break;default:Xl(a,o)}n=n.sibling}}var yr=8192;function xr(e,n,a){if(e.subtreeFlags&yr)for(e=e.child;e!==null;)Rv(e,n,a),e=e.sibling}function Rv(e,n,a){switch(e.tag){case 26:xr(e,n,a),e.flags&yr&&(e.memoizedState!==null?BM(a,aa,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&O_(a,e)));break;case 5:xr(e,n,a),e.flags&yr&&(e=e.stateNode,(n&335544128)===n&&O_(a,e));break;case 3:case 4:var o=aa;aa=Jl(e.stateNode.containerInfo),xr(e,n,a),aa=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=yr,yr=16777216,xr(e,n,a),yr=o):xr(e,n,a));break;case 30:if((e.flags&yr)!==0&&(o=e.memoizedProps.name,o!=null&&o!=="auto")){var u=e.stateNode;u.paired=null,bi===null&&(bi=new Map),bi.set(o,u)}xr(e,n,a);break;default:xr(e,n,a)}}function Cv(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Wl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Vn=o,Nv(o,e)}Cv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Dv(e),e=e.sibling}function Dv(e){switch(e.tag){case 0:case 11:case 15:Wl(e),e.flags&2048&&Rs(9,e,e.return);break;case 3:Wl(e);break;case 12:Wl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,bu(e)):Wl(e);break;default:Wl(e)}}function bu(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Vn=o,Nv(o,e)}Cv(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Rs(8,n,n.return),bu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,bu(n));break;default:bu(n)}e=e.sibling}}function Nv(e,n){for(;Vn!==null;){var a=Vn;switch(a.tag){case 0:case 11:case 15:Rs(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Rl(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,Vn=o;else t:for(a=e;Vn!==null;){o=Vn;var u=o.sibling,h=o.return;if(xv(o),o===a){Vn=null;break t}if(u!==null){u.return=h,Vn=u;break t}Vn=h}}}var U1={getCacheForType:function(e){var n=jn(wn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return jn(wn).controller.signal}},P1=typeof WeakMap=="function"?WeakMap:Map,Ze=0,un=null,Be=null,Ge=0,$e=0,Ai=null,Ds=!1,uo=!1,vd=!1,Ya=0,Mn=0,Ns=0,Sr=0,Au=0,wi=0,ho=0,Yl=null,_i=null,_d=!1,wu=0,Uv=0,Ru=1/0,Cu=null,Us=null,yn=0,ra=null,Mr=null,Ca=0,yd=0,xd=null,Pv=null,fo=null,po=null,mo=null,ql=0,Du=null;function Ri(){return(Ze&2)!==0&&Ge!==0?Ge&-Ge:gt.T!==null?Dd():Zt()}function Lv(){if(wi===0)if((Ge&536870912)===0||Le){var e=La;La<<=1,(La&3932160)===0&&(La=262144),wi=e}else wi=536870912;return e=Zn.current,e!==null&&(e.flags|=32),wi}function go(e,n){if(n!=null){var a=e.stateNode,o=a.ref;o===null&&(o=a.ref=p_(za(e.memoizedProps,a))),po===null&&(po=[]),po.push(n.bind(null,o))}}function yi(e,n,a){(e===un&&($e===2||$e===9)||e.cancelPendingCommit!==null)&&(vo(e,0),Ps(e,Ge,wi,!1)),A(e,a),((Ze&2)===0||e!==un)&&(e===un&&((Ze&2)===0&&(Sr|=a),Mn===4&&Ps(e,Ge,wi,!1)),Da(e))}function Ov(e,n,a){if((Ze&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&e.expiredLanes)===0||va(e,n),u=o?z1(e,n):Md(e,n,!0),h=o;do{if(u===0){uo&&!o&&Ps(e,n,0,!1);break}else{if(a=e.current.alternate,h&&!L1(a)){u=Md(e,n,!1),h=!1;continue}if(u===2){if(h=n,e.errorRecoveryDisabledLanes&h)var S=0;else S=e.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;t:{var R=e;u=Yl;var F=R.current.memoizedState.isDehydrated;if(F&&(vo(R,S).flags|=256),S=Md(R,S,!1),S!==2&&S!==6){if(vd&&!F){R.errorRecoveryDisabledLanes|=h,Sr|=h,u=4;break t}h=_i,_i=u,h!==null&&(_i===null?_i=h:_i.push.apply(_i,h))}u=S}if(h=!1,u!==2)continue}}if(u===1){vo(e,0),Ps(e,n,0,!0);break}t:{switch(o=e,h=u,h){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ps(o,n,wi,!Ds);break t;case 2:_i=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=wu+300-K(),10<u)){if(Ps(o,n,wi,!Ds),Ii(o,0,!0)!==0)break t;Ca=n,o.timeoutHandle=Gd(zv.bind(null,o,a,_i,Cu,_d,n,wi,Sr,ho,Ds,h,"Throttled",-0,0),u);break t}zv(o,a,_i,Cu,_d,n,wi,Sr,ho,Ds,h,null,-0,0)}}break}while(!0);Da(e)}function zv(e,n,a,o,u,h,S,R,F,et,ut,St,J,lt){e.timeoutHandle=-1;var Ft=n.subtreeFlags,oe=(h&335544064)===h;if(St=null,(oe||Ft&8192||(Ft&16785408)===16785408)&&(St={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Hi},bi=null,Rv(n,h,St),oe&&(Ft=St,oe=e.containerInfo,oe=(oe.nodeType===9?oe:oe.ownerDocument).__reactViewTransition,oe!=null&&(Ft.count++,Ft.waitingForViewTransition=!0,Ft=ec.bind(Ft),oe.finished.then(Ft,Ft))),Ft=(h&62914560)===h?wu-K():(h&4194048)===h?Uv-K():0,Ft=IM(St,Ft),Ft!==null)){Ca=h,e.cancelPendingCommit=Ft(Xv.bind(null,e,n,h,a,o,u,S,R,F,et,ut,St,null,J,lt)),Ps(e,h,S,!et);return}Xv(e,n,h,a,o,u,S,R,F,et,ut,St)}function L1(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],h=u.getSnapshot;u=u.value;try{if(!Ti(h(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ps(e,n,a,o){n=cs(e,n),n&=~Au,n&=~Sr,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var u=n;0<u;){var h=31-In(u),S=1<<h;o[h]=-1,u&=~S}a!==0&&at(e,a,n)}function Nu(){return(Ze&6)===0?(jl(0),!1):!0}function Sd(){if(Be!==null){if($e===0)var e=Be.return;else e=Be,Ha=cr=null,Cf(e),no=null,Nl=0,e=Be;for(;e!==null;)sv(e.alternate,e),e=e.return;Be=null}}function vo(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,aM(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ca=0,Sd(),un=e,Be=a=Ia(e.current,null),Ge=n,$e=0,Ai=null,Ds=!1,uo=va(e,n),vd=!1,ho=wi=Au=Sr=Ns=Mn=0,_i=Yl=null,_d=!1,Ya=cs(e,n),Fc(),a}function Bv(e,n){Ae=null,gt.H=uu,n===eo||n===Kc?(n=X0(),$e=3):n===gf?(n=X0(),$e=4):$e=n===Xf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Ai=n,Be===null&&(Mn=1,hu(e,Vi(n,e.current)))}function Iv(){var e=Zn.current;return e===null?!0:(Ge&4194048)===Ge?ti===null:(Ge&62914560)===Ge||(Ge&536870912)!==0?e===ti:!1}function Fv(){var e=gt.H;return gt.H=uu,e===null?uu:e}function Hv(){var e=gt.A;return gt.A=U1,e}function Uu(){Mn=4,Ds||(Ge&4194048)!==Ge&&Zn.current!==null||(uo=!0),(Ns&134217727)===0&&(Sr&134217727)===0||un===null||Ps(un,Ge,wi,!1)}function Md(e,n,a){var o=Ze;Ze|=2;var u=Fv(),h=Hv();(un!==e||Ge!==n)&&(Cu=null,vo(e,n)),n=!1;var S=Mn;t:do try{if($e!==0&&Be!==null){var R=Be,F=Ai;switch($e){case 8:Sd(),S=6;break t;case 3:case 2:case 9:case 6:Zn.current===null&&(n=!0);var et=$e;if($e=0,Ai=null,_o(e,R,F,et),a&&uo){S=0;break t}break;default:et=$e,$e=0,Ai=null,_o(e,R,F,et)}}O1(),S=Mn;break}catch(ut){Bv(e,ut)}while(!0);return n&&e.shellSuspendCounter++,Ha=cr=null,Ze=o,gt.H=u,gt.A=h,Be===null&&(un=null,Ge=0,Fc()),S}function O1(){for(;Be!==null;)Gv(Be)}function z1(e,n){var a=Ze;Ze|=2;var o=Fv(),u=Hv();un!==e||Ge!==n?(Cu=null,Ru=K()+500,vo(e,n)):uo=va(e,n);t:do try{if($e!==0&&Be!==null){n=Be;var h=Ai;e:switch($e){case 1:$e=0,Ai=null,_o(e,n,h,1);break;case 2:case 9:if(V0(h)){$e=0,Ai=null,Vv(n);break}n=function(){$e!==2&&$e!==9||un!==e||($e=7),Da(e)},h.then(n,n);break t;case 3:$e=7;break t;case 4:$e=5;break t;case 7:V0(h)?($e=0,Ai=null,Vv(n)):($e=0,Ai=null,_o(e,n,h,7));break;case 5:var S=null;switch(Be.tag){case 26:S=Be.memoizedState;case 5:case 27:var R=Be;if(S?P_(S):R.stateNode.complete){$e=0,Ai=null;var F=R.sibling;if(F!==null)Be=F;else{var et=R.return;et!==null?(Be=et,Pu(et)):Be=null}break e}}$e=0,Ai=null,_o(e,n,h,5);break;case 6:$e=0,Ai=null,_o(e,n,h,6);break;case 8:Sd(),Mn=6;break t;default:throw Error(s(462))}}B1();break}catch(ut){Bv(e,ut)}while(!0);return Ha=cr=null,gt.H=o,gt.A=u,Ze=a,Be!==null?0:(un=null,Ge=0,Fc(),Mn)}function B1(){for(;Be!==null&&!Se();)Gv(Be)}function Gv(e){var n=iv(e.alternate,e,Ya);e.memoizedProps=e.pendingProps,n===null?Pu(e):Be=n}function Vv(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Kg(a,n,n.pendingProps,n.type,void 0,Ge);break;case 11:n=Kg(a,n,n.pendingProps,n.type.render,n.ref,Ge);break;case 5:Cf(n);var o=n;o===Hn&&(Le?(Wc(o),o.tag===5&&o.stateNode!=null&&(hn=o.stateNode)):(Wc(o),Le=!0));default:sv(a,n),n=Be=N0(n,Ya),n=iv(a,n,Ya)}e.memoizedProps=e.pendingProps,n===null?Pu(e):Be=n}function _o(e,n,a,o){Ha=cr=null,Cf(n),no=null,Nl=0;var u=n.return;try{if(E1(e,u,n,a,Ge)){Mn=1,hu(e,Vi(a,e.current)),Be=null;return}}catch(h){if(u!==null)throw Be=u,h;Mn=1,hu(e,Vi(a,e.current)),Be=null;return}n.flags&32768?(Le||o===1?e=!0:uo||(Ge&536870912)!==0?e=!1:(Ds=e=!0,(o===2||o===9||o===3||o===6)&&(o=Zn.current,o!==null&&o.tag===13&&(o.flags|=16384))),kv(n,e)):Pu(n)}function Pu(e){var n=e;do{if((n.flags&32768)!==0){kv(n,Ds);return}e=n.return;var a=R1(n.alternate,n,Ya);if(a!==null){Be=a;return}if(n=n.sibling,n!==null){Be=n;return}Be=n=e}while(n!==null);Mn===0&&(Mn=5)}function kv(e,n){do{var a=C1(e.alternate,e);if(a!==null){a.flags&=32767,Be=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Be=e;return}Be=e=a}while(e!==null);Mn=6,Be=null}function Xv(e,n,a,o,u,h,S,R,F,et,ut,St){e.cancelPendingCommit=null;do Lu();while(yn!==0);if((Ze&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===un&&(Be=un=null,Ge=0),Mr=n,ra=e,Ca=a,xd=u,Pv=o,I1(e,n,a,S,R,F,St)}}function I1(e,n,a,o,u,h,S){var R=n.lanes|n.childLanes;if(yd=R,R|=nf,k(e,a,R,o,u,h),po=null,(a&335544064)===a?(mo=f1(e),o=10262):(mo=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(e.callbackNode=null,e.callbackPriority=0,X1(Ht,function(){return Ad(),null})):(e.callbackNode=null,e.callbackPriority=0),yu=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=gt.T,gt.T=null,u=Nt.p,Nt.p=2,h=Ze,Ze|=4;try{D1(e,n,a)}finally{Ze=h,Nt.p=u,gt.T=o}}yn=1,yu?fo=uM(S,e.containerInfo,mo,Td,Ed,H1,bd,Ad,F1):(Td(),Ed(),bd())}function F1(e){if(yn!==0){var n=ra.onRecoverableError;n(e,{componentStack:null})}}function H1(){yn===3&&(yn=0,Av(Mr,ra),yn=4)}function Td(){if(yn===1){yn=0;var e=ra,n=Mr,a=Ca,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=gt.T,gt.T=null;var u=Nt.p;Nt.p=2;var h=Ze;Ze|=4;try{kl=Mu=!1,Ev(n,e,a),a=Id;var S=S0(e.containerInfo),R=a.focusedElem,F=a.selectionRange;if(S!==R&&R&&R.ownerDocument&&x0(R.ownerDocument.documentElement,R)){if(F!==null&&Qh(R)){var et=F.start,ut=F.end;if(ut===void 0&&(ut=et),"selectionStart"in R)R.selectionStart=et,R.selectionEnd=Math.min(ut,R.value.length);else{var St=R.ownerDocument||document,J=St&&St.defaultView||window;if(J.getSelection){var lt=J.getSelection(),Ft=R.textContent.length,oe=Math.min(F.start,Ft),we=F.end===void 0?oe:Math.min(F.end,Ft);!lt.extend&&oe>we&&(S=we,we=oe,oe=S);var tt=y0(R,oe),q=y0(R,we);if(tt&&q&&(lt.rangeCount!==1||lt.anchorNode!==tt.node||lt.anchorOffset!==tt.offset||lt.focusNode!==q.node||lt.focusOffset!==q.offset)){var ot=St.createRange();ot.setStart(tt.node,tt.offset),lt.removeAllRanges(),oe>we?(lt.addRange(ot),lt.extend(q.node,q.offset)):(ot.setEnd(q.node,q.offset),lt.addRange(ot))}}}}for(St=[],lt=R;lt=lt.parentNode;)lt.nodeType===1&&St.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<St.length;R++){var xt=St[R];xt.element.scrollLeft=xt.left,xt.element.scrollTop=xt.top}}Ao=!!Bd,Id=Bd=null}finally{Ze=h,Nt.p=u,gt.T=o}}e.current=n,yn=2}}function Ed(){if(yn===2){yn=0;var e=ra,n=Mr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=gt.T,gt.T=null;var o=Nt.p;Nt.p=2;var u=Ze;Ze|=4;try{_v(e,n.alternate,n)}finally{Ze=u,Nt.p=o,gt.T=a}}yn=3}}function bd(){if(yn===4||yn===3){yn=0;var e=fo;fo=null,je();var n=ra,a=Mr,o=Ca,u=Pv,h=(o&335544064)===o?10262:10256;if((a.subtreeFlags&h)!==0||(a.flags&h)!==0?yn=5:(yn=0,Mr=ra=null,Wv(n,n.pendingLanes)),h=n.pendingLanes,h===0&&(Us=null),At(o),a=a.stateNode,Qe&&typeof Qe.onCommitFiberRoot=="function")try{Qe.onCommitFiberRoot(Ee,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=gt.T,h=Nt.p,Nt.p=2,gt.T=null;try{for(var S=n.onRecoverableError,R=0;R<u.length;R++){var F=u[R];S(F.value,{componentStack:F.stack})}}finally{gt.T=a,Nt.p=h}}if(u=po,S=mo,mo=null,u!==null&&(po=null,S===null&&(S=[]),e!==null))for(F=0;F<u.length;F++)a=(0,u[F])(S),a!==void 0&&e.finished.finally(a);(Ca&3)!==0&&Lu(),Da(n),h=n.pendingLanes,(o&261930)!==0&&(h&42)!==0?n===Du?ql++:(ql=0,Du=n):(ql=0,Du=null),jl(0)}}function Wv(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Rl(n)))}function Lu(){return fo!==null&&(fo.skipTransition(),fo=null),Td(),Ed(),bd(),Ad()}function Ad(){if(yn!==5)return!1;var e=ra,n=yd;yd=0;var a=At(Ca),o=gt.T,u=Nt.p;try{Nt.p=32>a?32:a,gt.T=null,a=xd,xd=null;var h=ra,S=Ca;if(yn=0,Mr=ra=null,Ca=0,(Ze&6)!==0)throw Error(s(331));var R=Ze;if(Ze|=4,Dv(h.current),wv(h,h.current,S,a),Ze=R,jl(0,!1),Qe&&typeof Qe.onPostCommitFiberRoot=="function")try{Qe.onPostCommitFiberRoot(Ee,h)}catch{}return!0}finally{Nt.p=u,gt.T=o,Wv(e,n)}}function Yv(e,n,a){n=Vi(a,n),n=kf(e.stateNode,n,2),e=Es(e,n,2),e!==null&&(A(e,2),Da(e))}function tn(e,n,a){if(e.tag===3)Yv(e,e,a);else for(;n!==null;){if(n.tag===3){Yv(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Us===null||!Us.has(o))){e=Vi(a,e),a=Vg(2),o=Es(n,a,2),o!==null&&(kg(a,o,n,e),A(o,2),Da(o));break}}n=n.return}}function wd(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new P1;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(vd=!0,u.add(a),e=G1.bind(null,e,n,a),n.then(e,e))}function G1(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,un===e&&(Ge&a)===a&&((Mn===4||Mn===3&&(Ge&62914560)===Ge&&300>K()-wu)&&(Ze&2)===0?vo(e,0):Au|=a,ho===Ge&&(ho=0)),Da(e)}function qv(e,n){n===0&&(n=pl()),e=rr(e,n),e!==null&&(A(e,n),Da(e))}function V1(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),qv(e,a)}function k1(e,n){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),qv(e,a)}function X1(e,n){return ne(e,n)}var yo=null,xo=null,Rd=!1,Ou=!1,Cd=!1,Ls=0;function Da(e){e!==xo&&e.next===null&&(xo===null?yo=xo=e:xo=xo.next=e),Ou=!0,Rd||(Rd=!0,Y1())}function jl(e,n){if(!Cd&&Ou){Cd=!0;do for(var a=!1,o=yo;o!==null;){if(e!==0){var u=o.pendingLanes;if(u===0)var h=0;else{var S=o.suspendedLanes,R=o.pingedLanes;h=(1<<31-In(42|e)+1)-1,h&=u&~(S&~R),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(a=!0,Qv(o,h))}else h=Ge,h=Ii(o,o===un?h:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(h&3)===0||va(o,h)||(a=!0,Qv(o,h));o=o.next}while(a);Cd=!1}}function W1(){jv()}function jv(){Ou=Rd=!1;var e=0;Ls!==0&&iM()&&(e=Ls);for(var n=K(),a=null,o=yo;o!==null;){var u=o.next,h=Zv(o,n);h===0?(o.next=null,a===null?yo=u:a.next=u,u===null&&(xo=a)):(a=o,(e!==0||(h&3)!==0)&&(Ou=!0)),o=u}yn!==0&&yn!==5||jl(e),Ls!==0&&(Ls=0)}function Zv(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,u=e.expirationTimes,h=e.pendingLanes&-62914561;0<h;){var S=31-In(h),R=1<<S,F=u[S];F===-1?((R&a)===0||(R&o)!==0)&&(u[S]=Ac(R,n)):F<=n&&(e.expiredLanes|=R),h&=~R}if(n=un,a=Ge,a=Ii(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&($e===2||$e===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&Re(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||va(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&Re(o),At(a)){case 2:case 8:a=bt;break;case 32:a=Ht;break;case 268435456:a=_e;break;default:a=Ht}return o=Kv.bind(null,e),a=ne(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&Re(o),e.callbackPriority=2,e.callbackNode=null,2}function Kv(e,n){if(yn!==0&&yn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Lu()&&e.callbackNode!==a)return null;var o=Ge;return o=Ii(e,e===un?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(Ov(e,o,n),Zv(e,K()),e.callbackNode!=null&&e.callbackNode===a?Kv.bind(null,e):null)}function Qv(e,n){if(Lu())return null;Ov(e,n,!0)}function Y1(){sM(function(){(Ze&6)!==0?ne(mt,W1):jv()})}function Dd(){if(Ls===0){var e=fr;e===0&&(e=Pa,Pa<<=1,(Pa&261888)===0&&(Pa=256)),Ls=e}return Ls}function Jv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:er(e)}function q1(e,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var h=Jv((u[Lt]||null).action),S=o.submitter;S&&(n=(n=S[Lt]||null)?Jv(n.formAction):S.getAttribute("formAction"),n!==null&&(h=n,S=null));var R=new Oc("action","action",null,o,u);e.push({event:R,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ls!==0){var F=new FormData(u,S);If(a,{pending:!0,data:F,method:u.method,action:h},null,F)}}else typeof h=="function"&&(R.preventDefault(),F=new FormData(u,S),If(a,{pending:!0,data:F,method:u.method,action:h},h,F))},currentTarget:u}]})}}for(var Nd=0;Nd<ef.length;Nd++){var Ud=ef[Nd],j1=Ud.toLowerCase(),Z1=Ud[0].toUpperCase()+Ud.slice(1);na(j1,"on"+Z1)}na(E0,"onAnimationEnd"),na(b0,"onAnimationIteration"),na(A0,"onAnimationStart"),na("dblclick","onDoubleClick"),na("focusin","onFocus"),na("focusout","onBlur"),na(a1,"onTransitionRun"),na(s1,"onTransitionStart"),na(r1,"onTransitionCancel"),na(w0,"onTransitionEnd"),pn("onMouseEnter",["mouseout","mouseover"]),pn("onMouseLeave",["mouseout","mouseover"]),pn("onPointerEnter",["pointerout","pointerover"]),pn("onPointerLeave",["pointerout","pointerover"]),de("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),de("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),de("onBeforeInput",["compositionend","keypress","textInput","paste"]),de("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),de("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),de("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),K1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Zl));function $v(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],u=o.event;o=o.listeners;t:{var h=void 0;if(n)for(var S=o.length-1;0<=S;S--){var R=o[S],F=R.instance,et=R.currentTarget;if(R=R.listener,F!==h&&u.isPropagationStopped())break t;h=R,u.currentTarget=et;try{h(u)}catch(ut){Ic(ut)}u.currentTarget=null,h=F}else for(S=0;S<o.length;S++){if(R=o[S],F=R.instance,et=R.currentTarget,R=R.listener,F!==h&&u.isPropagationStopped())break t;h=R,u.currentTarget=et;try{h(u)}catch(ut){Ic(ut)}u.currentTarget=null,h=F}}}}function Ie(e,n){var a=n[Ue];a===void 0&&(a=n[Ue]=new Set);var o=e+"__bubble";a.has(o)||(t_(n,e,2,!1),a.add(o))}function Pd(e,n,a){var o=0;n&&(o|=4),t_(a,e,o,n)}var zu="_reactListening"+Math.random().toString(36).slice(2);function Ld(e){if(!e[zu]){e[zu]=!0,xn.forEach(function(a){a!=="selectionchange"&&(K1.has(a)||Pd(a,!1,e),Pd(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[zu]||(n[zu]=!0,Pd("selectionchange",!1,n))}}function t_(e,n,a,o){switch(k_(n)){case 2:var u=VM;break;case 8:u=kM;break;default:u=tp}a=u.bind(null,n,a,e),u=void 0,!_l||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Od(e,n,a,o,u){var h=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var S=o.tag;if(S===3||S===4){var R=o.stateNode.containerInfo;if(R===u)break;if(S===4)for(S=o.return;S!==null;){var F=S.tag;if((F===3||F===4)&&S.stateNode.containerInfo===u)return;S=S.return}for(;R!==null;){if(S=En(R),S===null)return;if(F=S.tag,F===5||F===6||F===26||F===27){o=h=S;continue t}R=R.parentNode}}o=o.return}Nc(function(){var et=h,ut=xa(a),St=[];t:{var J=R0.get(e);if(J!==void 0){var lt=Oc,Ft=e;switch(e){case"keypress":if(Pc(a)===0)break t;case"keydown":case"keyup":lt=LS;break;case"focusin":Ft="focus",lt=Wh;break;case"focusout":Ft="blur",lt=Wh;break;case"beforeblur":case"afterblur":lt=Wh;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=i0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=MS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=FS;break;case E0:case b0:case A0:lt=bS;break;case w0:lt=GS;break;case"scroll":case"scrollend":lt=xS;break;case"wheel":lt=kS;break;case"copy":case"cut":case"paste":lt=wS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=s0;break;case"submit":lt=BS;break;case"toggle":case"beforetoggle":lt=WS}var oe=(n&4)!==0,we=!oe&&(e==="scroll"||e==="scrollend"),tt=oe?J!==null?J+"Capture":null:J;oe=[];for(var q=et,ot;q!==null;){var xt=q;if(ot=xt.stateNode,xt=xt.tag,xt!==5&&xt!==26&&xt!==27||ot===null||tt===null||(xt=nr(q,tt),xt!=null&&oe.push(Kl(q,xt,ot))),we)break;q=q.return}0<oe.length&&(J=new lt(J,Ft,null,a,ut),St.push({event:J,listeners:oe}))}}if((n&7)===0){t:{if(lt=e==="mouseover"||e==="pointerover",J=e==="mouseout"||e==="pointerout",lt&&a!==fs&&(Ft=a.relatedTarget||a.fromElement)&&(En(Ft)||Ft[ye]))break t;(J||lt)&&(Ft=ut.window===ut?ut:(lt=ut.ownerDocument)?lt.defaultView||lt.parentWindow:window,J?(lt=a.relatedTarget||a.toElement,J=et,lt=lt?En(lt):null,lt!==null&&(we=c(lt),oe=lt.tag,lt!==we||oe!==5&&oe!==27&&oe!==6)&&(lt=null)):(J=null,lt=et),J!==lt&&(oe=i0,xt="onMouseLeave",tt="onMouseEnter",q="mouse",(e==="pointerout"||e==="pointerover")&&(oe=s0,xt="onPointerLeave",tt="onPointerEnter",q="pointer"),we=J==null?Ft:ue(J),ot=lt==null?Ft:ue(lt),Ft=new oe(xt,q+"leave",J,a,ut),Ft.target=we,Ft.relatedTarget=ot,xt=null,En(ut)===et&&(oe=new oe(tt,q+"enter",lt,a,ut),oe.target=ot,oe.relatedTarget=we,xt=oe),we=xt,oe=J&&lt?B(J,lt,Q1):null,J!==null&&e_(St,Ft,J,oe,!1),lt!==null&&we!==null&&e_(St,we,lt,oe,!0)))}t:{if(J=et?ue(et):window,lt=J.nodeName&&J.nodeName.toLowerCase(),lt==="select"||lt==="input"&&J.type==="file")var ae=d0;else if(h0(J))if(p0)ae=e1;else{ae=$S;var Ve=JS}else lt=J.nodeName,!lt||lt.toLowerCase()!=="input"||J.type!=="checkbox"&&J.type!=="radio"?et&&gl(et.elementType)&&(ae=d0):ae=t1;if(ae&&(ae=ae(e,et))){f0(St,ae,a,ut);break t}Ve&&Ve(e,J,et)}switch(Ve=et?ue(et):window,e){case"focusin":(h0(Ve)||Ve.contentEditable==="true")&&(qr=Ve,Jh=et,bl=null);break;case"focusout":bl=Jh=qr=null;break;case"mousedown":$h=!0;break;case"contextmenu":case"mouseup":case"dragend":$h=!1,M0(St,a,ut);break;case"selectionchange":if(i1)break;case"keydown":case"keyup":M0(St,a,ut)}var he;if(qh)t:{switch(e){case"compositionstart":var me="onCompositionStart";break t;case"compositionend":me="onCompositionEnd";break t;case"compositionupdate":me="onCompositionUpdate";break t}me=void 0}else Yr?c0(e,a)&&(me="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(me="onCompositionStart");me&&(r0&&a.locale!=="ko"&&(Yr||me!=="onCompositionStart"?me==="onCompositionEnd"&&Yr&&(he=e0()):(ms=ut,Vh="value"in ms?ms.value:ms.textContent,Yr=!0)),Ve=Bu(et,me),0<Ve.length&&(me=new a0(me,e,null,a,ut),St.push({event:me,listeners:Ve}),he?me.data=he:(he=u0(a),he!==null&&(me.data=he)))),(he=qS?jS(e,a):ZS(e,a))&&(me=Bu(et,"onBeforeInput"),0<me.length&&(Ve=new a0("onBeforeInput","beforeinput",null,a,ut),St.push({event:Ve,listeners:me}),Ve.data=he)),q1(St,e,et,a,ut)}$v(St,n)})}function Kl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Bu(e,n){for(var a=n+"Capture",o=[];e!==null;){var u=e,h=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||h===null||(u=nr(e,a),u!=null&&o.unshift(Kl(e,u,h)),u=nr(e,n),u!=null&&o.push(Kl(e,u,h))),e.tag===3)return o;e=e.return}return[]}function Q1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function e_(e,n,a,o,u){for(var h=n._reactName,S=[];a!==null&&a!==o;){var R=a,F=R.alternate,et=R.stateNode;if(R=R.tag,F!==null&&F===o)break;R!==5&&R!==26&&R!==27||et===null||(F=et,u?(et=nr(a,h),et!=null&&S.unshift(Kl(a,et,F))):u||(et=nr(a,h),et!=null&&S.push(Kl(a,et,F)))),a=a.return}S.length!==0&&e.push({event:n,listeners:S})}var J1=/\r\n?/g,$1=/\u0000|\uFFFD/g;function n_(e){return(typeof e=="string"?e:""+e).replace(J1,`
`).replace($1,"")}function i_(e,n){return n=n_(n),n_(e)===n}function en(e,n,a,o,u,h){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||hs(e,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&hs(e,""+o);else return;break;case"className":us(e,"class",o);break;case"tabIndex":us(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":us(e,a,o);break;case"style":Dc(e,o,h);return;case"data":if(n!=="object"){us(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=er(o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(a==="formAction"?(n!=="input"&&en(e,n,"name",u.name,u,null),en(e,n,"formEncType",u.formEncType,u,null),en(e,n,"formMethod",u.formMethod,u,null),en(e,n,"formTarget",u.formTarget,u,null)):(en(e,n,"encType",u.encType,u,null),en(e,n,"method",u.method,u,null),en(e,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=er(o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=Hi);return;case"onScroll":o!=null&&Ie("scroll",e);return;case"onScrollEnd":o!=null&&Ie("scrollend",e);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));(h!=null?h.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=er(o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":Ie("beforetoggle",e),Ie("toggle",e),ya(e,"popover",o);break;case"xlinkActuate":Si(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Si(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Si(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Si(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Si(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Si(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Si(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Si(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Si(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":ya(e,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Gh.get(a)||a,ya(e,a,o);else return}Oe=!0}function zd(e,n,a,o,u,h){switch(a){case"style":Dc(e,o,h);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));(h!=null?h.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof o=="string")hs(e,o);else if(typeof o=="number"||typeof o=="bigint")hs(e,""+o);else return;break;case"onScroll":o!=null&&Ie("scroll",e);return;case"onScrollEnd":o!=null&&Ie("scrollend",e);return;case"onClick":o!=null&&(e.onclick=Hi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!He.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),h=a.slice(2,u?a.length-7:void 0),n=e[Lt]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(h,n,u),typeof o=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(h,o,u);break t}Oe=!0,a in e?e[a]=o:o===!0?e.setAttribute(a,""):ya(e,a,o)}return}Oe=!0}function Jn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ie("error",e),Ie("load",e);var o=!1,u=!1,h;for(h in a)if(a.hasOwnProperty(h)){var S=a[h];if(S!=null)switch(h){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:en(e,n,h,S,a,null)}}u&&en(e,n,"srcSet",a.srcSet,a,null),o&&en(e,n,"src",a.src,a,null);return;case"input":Ie("invalid",e);var R=h=S=u=null,F=null,et=null;for(o in a)if(a.hasOwnProperty(o)){var ut=a[o];if(ut!=null)switch(o){case"name":u=ut;break;case"type":S=ut;break;case"checked":F=ut;break;case"defaultChecked":et=ut;break;case"value":h=ut;break;case"defaultValue":R=ut;break;case"children":case"dangerouslySetInnerHTML":if(ut!=null)throw Error(s(137,n));break;default:en(e,n,o,ut,a,null)}}kr(e,h,R,F,et,S,u,!1);return;case"select":Ie("invalid",e),o=S=h=null;for(u in a)if(a.hasOwnProperty(u)&&(R=a[u],R!=null))switch(u){case"value":h=R;break;case"defaultValue":S=R;break;case"multiple":o=R;default:en(e,n,u,R,a,null)}n=h,a=S,e.multiple=!!o,n!=null?Oa(e,!!o,n,!1):a!=null&&Oa(e,!!o,a,!0);return;case"textarea":Ie("invalid",e),h=u=o=null;for(S in a)if(a.hasOwnProperty(S)&&(R=a[S],R!=null))switch(S){case"value":o=R;break;case"defaultValue":u=R;break;case"children":h=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(91));break;default:en(e,n,S,R,a,null)}Rc(e,o,u,h);return;case"option":for(F in a)if(a.hasOwnProperty(F)&&(o=a[F],o!=null))switch(F){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:en(e,n,F,o,a,null)}return;case"dialog":Ie("beforetoggle",e),Ie("toggle",e),Ie("cancel",e),Ie("close",e);break;case"iframe":case"object":Ie("load",e);break;case"video":case"audio":for(o=0;o<Zl.length;o++)Ie(Zl[o],e);break;case"image":Ie("error",e),Ie("load",e);break;case"details":Ie("toggle",e);break;case"embed":case"source":case"link":Ie("error",e),Ie("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(et in a)if(a.hasOwnProperty(et)&&(o=a[et],o!=null))switch(et){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:en(e,n,et,o,a,null)}return;default:if(gl(n)){for(ut in a)a.hasOwnProperty(ut)&&(o=a[ut],o!==void 0&&zd(e,n,ut,o,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(o=a[R],o!=null&&en(e,n,R,o,a,null))}var tM={};function eM(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,h=null,S=null,R=null,F=null,et=null,ut=null;for(lt in a){var St=a[lt];if(a.hasOwnProperty(lt)&&St!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":F=St;default:o.hasOwnProperty(lt)||en(e,n,lt,null,o,St)}}for(var J in o){var lt=o[J];if(St=a[J],o.hasOwnProperty(J)&&(lt!=null||St!=null))switch(J){case"type":lt!==St&&(Oe=!0),h=lt;break;case"name":lt!==St&&(Oe=!0),u=lt;break;case"checked":lt!==St&&(Oe=!0),et=lt;break;case"defaultChecked":lt!==St&&(Oe=!0),ut=lt;break;case"value":lt!==St&&(Oe=!0),S=lt;break;case"defaultValue":lt!==St&&(Oe=!0),R=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:lt!==St&&en(e,n,J,lt,o,St)}}tr(e,S,R,F,et,ut,h,u);return;case"select":lt=S=R=J=null;for(h in a)if(F=a[h],a.hasOwnProperty(h)&&F!=null)switch(h){case"value":break;case"multiple":lt=F;default:o.hasOwnProperty(h)||en(e,n,h,null,o,F)}for(u in o)if(h=o[u],F=a[u],o.hasOwnProperty(u)&&(h!=null||F!=null))switch(u){case"value":h!==F&&(Oe=!0),J=h;break;case"defaultValue":h!==F&&(Oe=!0),R=h;break;case"multiple":h!==F&&(Oe=!0),S=h;default:h!==F&&en(e,n,u,h,o,F)}n=R,a=S,o=lt,J!=null?Oa(e,!!a,J,!1):!!o!=!!a&&(n!=null?Oa(e,!!a,n,!0):Oa(e,!!a,a?[]:"",!1));return;case"textarea":lt=J=null;for(R in a)if(u=a[R],a.hasOwnProperty(R)&&u!=null&&!o.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:en(e,n,R,null,o,u)}for(S in o)if(u=o[S],h=a[S],o.hasOwnProperty(S)&&(u!=null||h!=null))switch(S){case"value":u!==h&&(Oe=!0),J=u;break;case"defaultValue":u!==h&&(Oe=!0),lt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==h&&en(e,n,S,u,o,h)}ml(e,J,lt);return;case"option":for(var Ft in a)if(J=a[Ft],a.hasOwnProperty(Ft)&&J!=null&&!o.hasOwnProperty(Ft))switch(Ft){case"selected":e.selected=!1;break;default:en(e,n,Ft,null,o,J)}for(F in o)if(J=o[F],lt=a[F],o.hasOwnProperty(F)&&J!==lt&&(J!=null||lt!=null))switch(F){case"selected":J!==lt&&(Oe=!0),e.selected=J&&typeof J!="function"&&typeof J!="symbol";break;default:en(e,n,F,J,o,lt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var oe in a)J=a[oe],a.hasOwnProperty(oe)&&J!=null&&!o.hasOwnProperty(oe)&&en(e,n,oe,null,o,J);for(et in o)if(J=o[et],lt=a[et],o.hasOwnProperty(et)&&J!==lt&&(J!=null||lt!=null))switch(et){case"children":case"dangerouslySetInnerHTML":if(J!=null)throw Error(s(137,n));break;default:en(e,n,et,J,o,lt)}return;default:if(gl(n)){for(var we in a)J=a[we],a.hasOwnProperty(we)&&J!==void 0&&!o.hasOwnProperty(we)&&zd(e,n,we,void 0,o,J);for(ut in o)J=o[ut],lt=a[ut],!o.hasOwnProperty(ut)||J===lt||J===void 0&&lt===void 0||zd(e,n,ut,J,o,lt);return}}for(var tt in a)J=a[tt],a.hasOwnProperty(tt)&&J!=null&&!o.hasOwnProperty(tt)&&en(e,n,tt,null,o,J);for(St in o)J=o[St],lt=a[St],!o.hasOwnProperty(St)||J===lt||J==null&&lt==null||en(e,n,St,J,o,lt)}function a_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function nM(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],h=u.transferSize,S=u.initiatorType,R=u.duration;if(h&&R&&a_(S)){for(S=0,R=u.responseEnd,o+=1;o<a.length;o++){var F=a[o],et=F.startTime;if(et>R)break;var ut=F.transferSize,St=F.initiatorType;ut&&a_(St)&&(F=F.responseEnd,S+=ut*(F<R?1:(R-et)/(F-et)))}if(--o,n+=8*(h+S)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Bd=null,Id=null;function Ql(e){return e.nodeType===9?e:e.ownerDocument}function s_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function r_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function o_(e,n,a,o){return a=Ql(a).createElement(e),a[Kt]=o,a[Lt]=n,Jn(a,e,n),se(a),a}function Fd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Hd=null;function iM(){var e=window.event;return e&&e.type==="popstate"?e===Hd?!1:(Hd=e,!0):(Hd=null,!1)}var Gd=typeof setTimeout=="function"?setTimeout:void 0,aM=typeof clearTimeout=="function"?clearTimeout:void 0,l_=typeof Promise=="function"?Promise:void 0,c_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Gd,sM=typeof queueMicrotask=="function"?queueMicrotask:typeof l_<"u"?function(e){return l_.resolve(null).then(e).catch(rM)}:Gd;function rM(e){setTimeout(function(){throw e})}function Os(e){return e==="head"}function u_(e,n){var a=n,o=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(u),wo(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Zd(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Zd(a);for(var h=a.firstChild;h;){var S=h.nextSibling,R=h.nodeName;h[te]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&h.rel.toLowerCase()==="stylesheet"||a.removeChild(h),h=S}}else a==="body"&&Zd(e.ownerDocument.body);a=u}while(a);wo(n)}function h_(e,n){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function f_(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var o=1;else for(var u=o=0;u<n.length;u++){var h=n[u];0<h.width&&0<h.height&&o++}o===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function d_(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function oM(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Vd(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return oM(n,a,e)}function lM(e){return e.documentElement.clientHeight}function cM(e){this.addEventListener("load",e),this.addEventListener("error",e)}function uM(e,n,a,o,u,h,S,R,F){var et=n.nodeType===9?n:n.ownerDocument;try{var ut=et.startViewTransition({update:function(){var J=et.defaultView,lt=J.navigation&&J.navigation.transition,Ft=et.fonts.status;o();var oe=[];if(Ft==="loaded"&&(lM(et),et.fonts.status==="loading"&&oe.push(et.fonts.ready)),Ft=oe.length,e!==null)for(var we=e.suspenseyImages,tt=0,q=0;q<we.length;q++){var ot=we[q];if(!ot.complete){var xt=ot.getBoundingClientRect();if(0<xt.bottom&&0<xt.right&&xt.top<J.innerHeight&&xt.left<J.innerWidth){if(tt+=L_(ot),tt>Hu){oe.length=Ft;break}ot=new Promise(cM.bind(ot)),oe.push(ot)}}}if(0<oe.length)return J=Promise.race([Promise.all(oe),new Promise(function(ae){return setTimeout(ae,500)})]).then(u,u),(lt?Promise.allSettled([lt.finished,J]):J).then(h,h);if(u(),lt)return lt.finished.then(h,h);h()},types:a});et.__reactViewTransition=ut;var St=[];return ut.ready.then(function(){for(var J=et.documentElement.getAnimations({subtree:!0}),lt=0;lt<J.length;lt++){var Ft=J[lt],oe=Ft.effect,we=oe.pseudoElement;if(we!=null&&we.startsWith("::view-transition")){St.push(Ft),Ft=oe.getKeyframes();for(var tt=we=void 0,q=!0,ot=0;ot<Ft.length;ot++){var xt=Ft[ot],ae=xt.width;if(we===void 0)we=ae;else if(we!==ae){q=!1;break}if(ae=xt.height,tt===void 0)tt=ae;else if(tt!==ae){q=!1;break}delete xt.width,delete xt.height,xt.transform==="none"&&delete xt.transform}q&&we!==void 0&&tt!==void 0&&(oe.setKeyframes(Ft),q=getComputedStyle(oe.target,oe.pseudoElement),q.width!==we||q.height!==tt)&&(q=Ft[0],q.width=we,q.height=tt,q=Ft[Ft.length-1],q.width=we,q.height=tt,oe.setKeyframes(Ft))}}S()},function(J){et.__reactViewTransition===ut&&(et.__reactViewTransition=null);try{if(typeof J=="object"&&J!==null)switch(J.name){case"InvalidStateError":(J.message==="View transition was skipped because document visibility state is hidden."||J.message==="Skipping view transition because document visibility state has become hidden."||J.message==="Skipping view transition because viewport size changed."||J.message==="Transition was aborted because of invalid state")&&(J=null)}J!==null&&F(J)}finally{o(),u(),S()}}),ut.finished.finally(function(){for(var J=0;J<St.length;J++)St[J].cancel();et.__reactViewTransition===ut&&(et.__reactViewTransition=null),R()}),ut}catch{return o(),u(),S(),null}}function Tr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Tr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Tr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),o=[],u=0;u<a.length;u++){var h=a[u].effect;h!==null&&h.target===e&&h.pseudoElement===n&&o.push(a[u])}return o},Tr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function p_(e){return{name:e,group:new Tr("group",e),imagePair:new Tr("image-pair",e),old:new Tr("old",e),new:new Tr("new",e)}}function Ci(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ci.prototype.addEventListener=function(e,n,a){var o=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var h=this._eventListeners;if(g_(h,e,n,a)===-1){var S=this,R=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(R=function(F){S.removeEventListener(e,n,a),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),o!==null&&(u=S.removeEventListener.bind(S,e,n,a),o.addEventListener("abort",u,{once:!0}),u=o.removeEventListener.bind(o,"abort",u)),o=So(a),h.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:R,cleanup:u}),g(this._fragmentFiber.child,!1,hM,e,R,o)}this._eventListeners=h}};function hM(e,n,a,o){return M(e).addEventListener(n,a,o),!1}Ci.prototype.removeEventListener=function(e,n,a){var o=this._eventListeners;if(o!==null&&(n=g_(o,e,n,a),n!==-1)){var u=o[n];a=u.attachedListener;var h=u.cleanup;u=So(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,fM,e,a,u),o.splice(n,1),h!==null&&h()}};function fM(e,n,a,o){return M(e).removeEventListener(n,a,o),!1}function So(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function m_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function g_(e,n,a,o){if(e.length===0)return-1;o=m_(o);for(var u=0;u<e.length;u++){var h=e[u];if(h.type===n&&h.listener===a&&m_(h.optionsOrUseCapture)===o)return u}return-1}Ci.prototype.dispatchEvent=function(e){var n=_(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var h=a[u];o.addEventListener(h.type,h.attachedListener,So(h.optionsOrUseCapture))}if(n.appendChild(o),e=o.dispatchEvent(e),a)for(u=0;u<a.length;u++)h=a[u],o.removeEventListener(h.type,h.attachedListener,So(h.optionsOrUseCapture));return n.removeChild(o),e}return n.dispatchEvent(e)},Ci.prototype.focus=function(e){g(this._fragmentFiber.child,!0,v_,e,void 0,void 0)};function v_(e,n){return e.tag===6?!1:(e=M(e),EM(e,n))}Ci.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,kd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!v_(n[a],e);a--);};function kd(e,n){return n.push(e),!1}Ci.prototype.blur=function(){var e=_(this._fragmentFiber);e!==null&&(e=M(e),e=Ql(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,dM,e,void 0,void 0))};function dM(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Ci.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,pM,e,void 0,void 0)};function pM(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}Ci.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,mM,e,void 0,void 0);for(var a=n=0;a<oa.length;a++){var o=oa[a];o.fragmentInstance===this&&o.observer===e?e.unobserve(o.instance):oa[n++]=o}oa.length=n}};function mM(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var oa=[],Xd=!1;function gM(e,n,a){oa.push({fragmentInstance:e,observer:n,instance:a}),Xd||(Xd=!0,bM(function(){Xd=!1;var o=oa;oa=[];for(var u=0;u<o.length;u++){var h=o[u];h.observer.unobserve(h.instance)}}))}Ci.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,vM,e,void 0,void 0),e};function vM(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}Ci.prototype.getRootNode=function(e){var n=_(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},Ci.prototype.compareDocumentPosition=function(e){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,kd,a,void 0,void 0);var o=M(n);if(a.length===0){if(a=o,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=o=a.compareDocumentPosition(e);return a===e?u=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=M(a).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var h=y(this._fragmentFiber)?n.parentElement:o;if(h==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=h.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,h=h.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var S=n.compareDocumentPosition(e),R=u.compareDocumentPosition(e),F=S&Node.DOCUMENT_POSITION_CONTAINED_BY||R&Node.DOCUMENT_POSITION_CONTAINED_BY;return R=o&&h&&S&Node.DOCUMENT_POSITION_FOLLOWING&&R&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===e||h&&u===e||F||R?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===e||!h&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:S,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||_M(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function _M(e,n,a,o,u){var h=En(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!h)t:{for(;h!==null;){if(h.tag===7&&(h===n||h.alternate===n)){a=!0;break t}h=h.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(h===null)return h=u.ownerDocument,u===h||u===h.documentElement||u===h.body;t:{for(h=n,n=_(n);h!==null;){if(!(h.tag!==5&&h.tag!==3&&h.tag!==27||h!==n&&h.alternate!==n)){h=!0;break t}h=h.return}h=!1}return h}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!h)&&!(n=h===a)&&(n=B(a,h,W),n===null?n=!1:(g(n,!0,w,h,a),h=x,x=null,n=h!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!h)&&!(n=h===o)&&(n=B(o,h,W),n===null?n=!1:(g(n,!0,b,h,o),h=x,P=x=null,n=h!==null)),n):!1}function __(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ci.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,kd,n,void 0,void 0);var a=e!==!1;if(n.length===0){var o=T(this._fragmentFiber);if(o=a?o[1]||o[0]||_(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){e=M(o),__(e,a);return}if(o=M(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(e);return}o.scrollIntoView(e)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var u=n[o];u.tag===6?(u=M(u),__(u,a)):M(u).scrollIntoView(e),o+=a?-1:1}};function yM(e,n){return e=M(e),y_(e,n),!1}function y_(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function x_(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o];e.addEventListener(u.type,u.attachedListener,So(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(h){for(var S=0,R=0;R<oa.length;R++){var F=oa[R];(F.fragmentInstance!==n||F.observer!==h||F.instance!==e)&&(oa[S++]=F)}oa.length=S,h.observe(e)}),y_(e,n))}function xM(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o];e.removeEventListener(u.type,u.attachedListener,So(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(h){typeof h.rootMargin=="string"?gM(n,h,e):h.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Wd(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Wd(a),Me(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function SM(e,n,a,o){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[te])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(h=e.getAttribute("rel"),h==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(h!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(h=e.getAttribute("src"),(h!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&h&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var h=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===h)return e}else return e;if(e=qi(e.nextSibling),e===null)break}return null}function MM(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=qi(e.nextSibling),e===null))return null;return e}function S_(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=qi(e.nextSibling),e===null))return null;return e}function Yd(e){return e.data==="$?"||e.data==="$~"}function qd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function TM(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function qi(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var jd=null;function M_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return qi(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function T_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function EM(e,n){function a(){o=!0}if(e.ownerDocument.activeElement===e)return!0;var o=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return o}function bM(e){c_(function(){c_(function(n){return e(n)})})}function E_(e,n,a){switch(n=Ql(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function b_(e,n,a){for(var o in a){var u=a[o];a.hasOwnProperty(o)&&u!=null&&en(e,n,o,null,tM,u)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Hi&&(e.onclick=null),Me(e)}function Zd(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Me(e)}var ji=new Map,A_=new Set;function Jl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var qa=Nt.d;Nt.d={f:AM,r:wM,D:RM,C:CM,L:DM,m:NM,X:PM,S:UM,M:LM};function AM(){var e=qa.f(),n=Nu();return e||n}function wM(e){var n=Yn(e);n!==null&&n.tag===5&&n.type==="form"?Rg(n):qa.r(e)}var Mo=typeof document>"u"?null:document;function w_(e,n,a){var o=Mo;if(o&&typeof n=="string"&&n){var u=di(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),A_.has(u)||(A_.add(u),e={rel:e,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Jn(n,"link",e),se(n),o.head.appendChild(n)))}}function RM(e){qa.D(e),w_("dns-prefetch",e,null)}function CM(e,n){qa.C(e,n),w_("preconnect",e,n)}function DM(e,n,a){qa.L(e,n,a);var o=Mo;if(o&&e&&n){var u='link[rel="preload"][as="'+di(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+di(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+di(a.imageSizes)+'"]')):u+='[href="'+di(e)+'"]';var h=u;switch(n){case"style":h=To(e);break;case"script":h=Eo(e)}if(!(ji.has(h)||(e=L({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),ji.set(h,e),o.querySelector(u)!==null||n==="style"&&o.querySelector($l(h))||n==="script"&&o.querySelector(tc(h))))){var S=o.createElement("link");Jn(S,"link",e),n==="style"&&(S[_n]=!0,S.onload=S.onerror=function(){an(S)}),se(S),o.head.appendChild(S)}}}function NM(e,n){qa.m(e,n);var a=Mo;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+di(o)+'"][href="'+di(e)+'"]',h=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=Eo(e)}if(!ji.has(h)&&(e=L({rel:"modulepreload",href:e},n),ji.set(h,e),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(tc(h)))return}o=a.createElement("link"),Jn(o,"link",e),se(o),a.head.appendChild(o)}}}function UM(e,n,a){qa.S(e,n,a);var o=Mo;if(o&&e){var u=Qt(o).hoistableStyles,h=To(e);n=n||"default";var S=u.get(h);if(!S){var R={loading:0,preload:null};if(S=o.querySelector($l(h)))R.loading=5;else{e=L({rel:"stylesheet",href:e,"data-precedence":n},a),(a=ji.get(h))&&Kd(e,a);var F=S=o.createElement("link");se(F),Jn(F,"link",e),F._p=new Promise(function(et,ut){F.onload=et,F.onerror=ut}),F.addEventListener("load",function(){R.loading|=1}),F.addEventListener("error",function(){R.loading|=2}),R.loading|=4,Iu(S,n,o)}S={type:"stylesheet",instance:S,count:1,state:R},u.set(h,S)}}}function PM(e,n){qa.X(e,n);var a=Mo;if(a&&e){var o=Qt(a).hoistableScripts,u=Eo(e),h=o.get(u);h||(h=a.querySelector(tc(u)),h||(e=L({src:e,async:!0},n),(n=ji.get(u))&&Qd(e,n),h=a.createElement("script"),se(h),Jn(h,"link",e),a.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},o.set(u,h))}}function LM(e,n){qa.M(e,n);var a=Mo;if(a&&e){var o=Qt(a).hoistableScripts,u=Eo(e),h=o.get(u);h||(h=a.querySelector(tc(u)),h||(e=L({src:e,async:!0,type:"module"},n),(n=ji.get(u))&&Qd(e,n),h=a.createElement("script"),se(h),Jn(h,"link",e),a.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},o.set(u,h))}}function R_(e,n,a,o){var u=(u=O.current)?Jl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=To(a.href),n=Qt(u).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=To(a.href);var h=Qt(u).hoistableStyles,S=h.get(e);if(S||(u=u.ownerDocument||u,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(e,S),(h=u.querySelector($l(e)))?h._p||(S.instance=h,S.state.loading=5):(h=ji.get(e),h||(h={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ji.set(e,h)),OM(u,e,h,S.state))),n&&o===null)throw Error(s(528,""));return S}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Eo(a),n=Qt(u).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function To(e){return'href="'+di(e)+'"'}function $l(e){return'link[rel="stylesheet"]['+e+"]"}function C_(e){return L({},e,{"data-precedence":e.precedence,precedence:null})}function OM(e,n,a,o){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[_n]!==!0){o.loading=1;return}}else n=e.createElement("link"),n[_n]=!0,n.onload=n.onerror=an.bind(null,n),Jn(n,"link",a),se(n),e.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function Eo(e){return'[src="'+di(e)+'"]'}function tc(e){return"script[async]"+e}function D_(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+di(a.href)+'"]');if(o)return n.instance=o,se(o),o;var u=L({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),se(o),Jn(o,"style",u),Iu(o,a.precedence,e),n.instance=o;case"stylesheet":u=To(a.href);var h=e.querySelector($l(u));if(h)return n.state.loading|=4,n.instance=h,se(h),h;o=C_(a),(u=ji.get(u))&&Kd(o,u),h=(e.ownerDocument||e).createElement("link"),se(h);var S=h;return S._p=new Promise(function(R,F){S.onload=R,S.onerror=F}),Jn(h,"link",o),n.state.loading|=4,Iu(h,a.precedence,e),n.instance=h;case"script":return h=Eo(a.src),(u=e.querySelector(tc(h)))?(n.instance=u,se(u),u):(o=a,(u=ji.get(h))&&(o=L({},a),Qd(o,u)),e=e.ownerDocument||e,u=e.createElement("script"),se(u),Jn(u,"link",o),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,Iu(o,a.precedence,e));return n.instance}function Iu(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,h=u,S=0;S<o.length;S++){var R=o[S];if(R.dataset.precedence===n)h=R;else if(h!==u)break}h?h.parentNode.insertBefore(e,h.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Kd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Qd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Fu=null;function N_(e,n,a){if(Fu===null){var o=new Map,u=Fu=new Map;u.set(a,o)}else u=Fu,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var h=a[u];if(!(h[te]||h[Kt]||e==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var S=h.getAttribute(n)||"";S=e+S;var R=o.get(S);R?R.push(h):o.set(S,[h])}}return o}function Jd(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function zM(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function U_(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function P_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function L_(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function O_(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=L_(n),e.suspenseyImages.push(n)),e=FM.bind(e),n.decode().then(e,e))}function BM(e,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=To(o.href),h=n.querySelector($l(u));if(h){n=h._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=ec.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=h,se(h);return}h=n.ownerDocument||n,o=C_(o),(u=ji.get(u))&&Kd(o,u),h=h.createElement("link"),se(h);var S=h;S._p=new Promise(function(R,F){S.onload=R,S.onerror=F}),Jn(h,"link",o),a.instance=h}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=ec.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Hu=0;function IM(e,n){return e.stylesheets&&e.count===0&&Vu(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&Vu(e,e.stylesheets),e.unsuspend){var h=e.unsuspend;e.unsuspend=null,h()}},6e4+n);0<e.imgBytes&&Hu===0&&(Hu=62500*nM());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Vu(e,e.stylesheets),e.unsuspend)){var h=e.unsuspend;e.unsuspend=null,h()}},(e.imgBytes>Hu?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function z_(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Vu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function ec(){this.count--,z_(this)}function FM(){this.imgCount--,z_(this)}var Gu=null;function Vu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Gu=new Map,n.forEach(HM,e),Gu=null,ec.call(e))}function HM(e,n){if(!(n.state.loading&4)){var a=Gu.get(e);if(a)var o=a.get(null);else{a=new Map,Gu.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<u.length;h++){var S=u[h];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),o=S)}o&&a.set(null,o)}u=n.instance,S=u.getAttribute("data-precedence"),h=a.get(S)||o,h===o&&a.set(null,u),a.set(S,u),this.count++,o=ec.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),h?h.parentNode.insertBefore(u,h.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var bo={$$typeof:ft,Provider:null,Consumer:null,_currentValue:pe,_currentValue2:pe,_threadCount:0};function GM(e,n,a,o,u,h,S,R,F){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Tt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Tt(0),this.hiddenUpdates=Tt(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=h,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function B_(e,n,a,o,u,h,S,R,F,et,ut,St){return e=new GM(e,n,a,S,F,et,ut,St,R),n=1,h===!0&&(n|=24),h=mi(3,null,null,n),e.current=h,h.stateNode=e,n=df(),n.refCount++,e.pooledCache=n,n.refCount++,h.memoizedState={element:o,isDehydrated:a,cache:n},vf(h),e}function I_(e){return e?(e=Kr,e):Kr}function F_(e,n,a,o,u,h){u=I_(u),o.context===null?o.context=u:o.pendingContext=u,o=Ts(n),o.payload={element:a},h=h===void 0?null:h,h!==null&&(o.callback=h),a=Es(e,o,n),a!==null&&(yi(a,e,n),Ul(a,e,n))}function H_(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function $d(e,n){H_(e,n),(e=e.alternate)&&H_(e,n)}function G_(e){if(e.tag===13||e.tag===31){var n=rr(e,67108864);n!==null&&yi(n,e,67108864),$d(e,67108864)}}function V_(e){if(e.tag===13||e.tag===31){var n=Ri();n=Dt(n);var a=rr(e,n);a!==null&&yi(a,e,n),$d(e,n)}}var Ao=!0;function VM(e,n,a,o){var u=gt.T;gt.T=null;var h=Nt.p;try{Nt.p=2,tp(e,n,a,o)}finally{Nt.p=h,gt.T=u}}function kM(e,n,a,o){var u=gt.T;gt.T=null;var h=Nt.p;try{Nt.p=8,tp(e,n,a,o)}finally{Nt.p=h,gt.T=u}}function tp(e,n,a,o){if(Ao){var u=ep(o);if(u===null)Od(e,n,o,ku,a),X_(e,o);else if(WM(u,e,n,a,o))o.stopPropagation();else if(X_(e,o),n&4&&-1<XM.indexOf(e)){for(;u!==null;){var h=Yn(u);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var S=Bi(h.pendingLanes);if(S!==0){var R=h;for(R.pendingLanes|=2,R.entangledLanes|=2;S;){var F=1<<31-In(S);R.entanglements[1]|=F,S&=~F}Da(h),(Ze&6)===0&&(Ru=K()+500,jl(0))}}break;case 31:case 13:R=rr(h,2),R!==null&&yi(R,h,2),Nu(),$d(h,2)}if(h=ep(o),h===null&&Od(e,n,o,ku,a),h===u)break;u=h}u!==null&&o.stopPropagation()}else Od(e,n,o,null,a)}}function ep(e){return e=xa(e),np(e)}var ku=null;function np(e){if(ku=null,e=En(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=f(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return ku=e,null}function k_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(kt()){case mt:return 2;case bt:return 8;case Ht:case qt:return 32;case _e:return 268435456;default:return 32}default:return 32}}var ip=!1,zs=null,Bs=null,Is=null,nc=new Map,ic=new Map,Fs=[],XM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function X_(e,n){switch(e){case"focusin":case"focusout":zs=null;break;case"dragenter":case"dragleave":Bs=null;break;case"mouseover":case"mouseout":Is=null;break;case"pointerover":case"pointerout":nc.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ic.delete(n.pointerId)}}function ac(e,n,a,o,u,h){return e===null||e.nativeEvent!==h?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:h,targetContainers:[u]},n!==null&&(n=Yn(n),n!==null&&G_(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function WM(e,n,a,o,u){switch(n){case"focusin":return zs=ac(zs,e,n,a,o,u),!0;case"dragenter":return Bs=ac(Bs,e,n,a,o,u),!0;case"mouseover":return Is=ac(Is,e,n,a,o,u),!0;case"pointerover":var h=u.pointerId;return nc.set(h,ac(nc.get(h)||null,e,n,a,o,u)),!0;case"gotpointercapture":return h=u.pointerId,ic.set(h,ac(ic.get(h)||null,e,n,a,o,u)),!0}return!1}function W_(e){var n=En(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){e.blockedOn=n,$t(e.priority,function(){V_(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,$t(e.priority,function(){V_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Xu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=ep(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);fs=o,a.target.dispatchEvent(o),fs=null}else return n=Yn(a),n!==null&&G_(n),e.blockedOn=a,!1;n.shift()}return!0}function Y_(e,n,a){Xu(e)&&a.delete(n)}function YM(){ip=!1,zs!==null&&Xu(zs)&&(zs=null),Bs!==null&&Xu(Bs)&&(Bs=null),Is!==null&&Xu(Is)&&(Is=null),nc.forEach(Y_),ic.forEach(Y_)}function Wu(e,n){e.blockedOn===n&&(e.blockedOn=null,ip||(ip=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,YM)))}var Yu=null;function q_(e){Yu!==e&&(Yu=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Yu===e&&(Yu=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],u=e[n+2];if(typeof o!="function"){if(np(o||a)===null)continue;break}var h=Yn(a);h!==null&&(e.splice(n,3),n-=3,If(h,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function wo(e){function n(F){return Wu(F,e)}zs!==null&&Wu(zs,e),Bs!==null&&Wu(Bs,e),Is!==null&&Wu(Is,e),nc.forEach(n),ic.forEach(n);for(var a=0;a<Fs.length;a++){var o=Fs[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Fs.length&&(a=Fs[0],a.blockedOn===null);)W_(a),a.blockedOn===null&&Fs.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],h=a[o+1],S=u[Lt]||null;if(typeof h=="function")S||q_(a);else if(S){var R=null;if(h&&h.hasAttribute("formAction")){if(u=h,S=h[Lt]||null)R=S.formAction;else if(np(u)!==null)continue}else R=S.action;typeof R=="function"?a[o+1]=R:(a.splice(o,3),o-=3),q_(a)}}}function j_(){function e(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(S){return u=S})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function ap(e){this._internalRoot=e}qu.prototype.render=ap.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=Ri();F_(a,o,e,n,null,null)},qu.prototype.unmount=ap.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;F_(e.current,2,null,e,null,null),Nu(),n[ye]=null}};function qu(e){this._internalRoot=e}qu.prototype.unstable_scheduleHydration=function(e){if(e){var n=Zt();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Fs.length&&n!==0&&n<Fs[a].priority;a++);Fs.splice(a,0,e),a===0&&W_(e)}};var Z_=t.version;if(Z_!=="19.3.1")throw Error(s(527,Z_,"19.3.1"));Nt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var qM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:gt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ju=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ju.isDisabled&&ju.supportsFiber)try{Ee=ju.inject(qM),Qe=ju}catch{}}return rc.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,o="",u=Ig,h=Fg,S=Hg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(h=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=B_(e,1,!1,null,null,a,o,null,u,h,S,j_),e[ye]=n.current,Ld(e),new ap(n)},rc.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var o=!1,u="",h=Ig,S=Fg,R=Hg,F=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(h=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=B_(e,1,!0,n,a??null,o,u,F,h,S,R,j_),n.context=I_(null),a=n.current,o=Ri(),o=Dt(o),u=Ts(o),u.callback=null,Es(a,u,o),a=o,n.current.lanes=a,A(n,a),Da(n),e[ye]=n.current,Ld(e),new qu(n)},rc.version="19.3.1",rc}var sy;function sT(){if(sy)return op.exports;sy=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),op.exports=aT(),op.exports}var rT=sT();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Om="170",Qo={ROTATE:0,DOLLY:1,PAN:2},Yo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},oT=0,ry=1,lT=2,bx=1,cT=2,$a=3,Ks=0,hi=1,ai=2,as=0,zr=1,Xn=2,oy=3,ly=4,uT=5,Nr=100,hT=101,fT=102,dT=103,pT=104,mT=200,gT=201,vT=202,_T=203,Wp=204,Yp=205,yT=206,xT=207,ST=208,MT=209,TT=210,ET=211,bT=212,AT=213,wT=214,qp=0,jp=1,Zp=2,tl=3,Kp=4,Qp=5,Jp=6,$p=7,Ax=0,RT=1,CT=2,Zs=0,wx=1,Rx=2,Cx=3,zm=4,DT=5,Dx=6,Nx=7,Ux=300,el=301,nl=302,tm=303,em=304,Uh=306,nm=1e3,Pr=1001,im=1002,Li=1003,NT=1004,Zu=1005,Ji=1006,hp=1007,Lr=1008,rs=1009,Px=1010,Lx=1011,Tc=1012,Bm=1013,Br=1014,Ua=1015,da=1016,Im=1017,Fm=1018,il=1020,Ox=35902,zx=1021,Bx=1022,fa=1023,Ix=1024,Fx=1025,Jo=1026,al=1027,Hm=1028,Gm=1029,Hx=1030,Vm=1031,km=1033,Sh=33776,Mh=33777,Th=33778,Eh=33779,am=35840,sm=35841,rm=35842,om=35843,lm=36196,cm=37492,um=37496,hm=37808,fm=37809,dm=37810,pm=37811,mm=37812,gm=37813,vm=37814,_m=37815,ym=37816,xm=37817,Sm=37818,Mm=37819,Tm=37820,Em=37821,bh=36492,bm=36494,Am=36495,Gx=36283,wm=36284,Rm=36285,Cm=36286,UT=3200,PT=3201,Vx=0,LT=1,qs="",Ui="srgb",ll="srgb-linear",Ph="linear",nn="srgb",Ro=7680,cy=519,OT=512,zT=513,BT=514,kx=515,IT=516,FT=517,HT=518,GT=519,uy=35044,qo=35048,hy="300 es",es=2e3,wh=2001;class Fr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const s=this._listeners[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,t);t.target=null}}}const ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fy=1234567;const vc=Math.PI/180,Ec=180/Math.PI;function cl(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(ei[r&255]+ei[r>>8&255]+ei[r>>16&255]+ei[r>>24&255]+"-"+ei[t&255]+ei[t>>8&255]+"-"+ei[t>>16&15|64]+ei[t>>24&255]+"-"+ei[i&63|128]+ei[i>>8&255]+"-"+ei[i>>16&255]+ei[i>>24&255]+ei[s&255]+ei[s>>8&255]+ei[s>>16&255]+ei[s>>24&255]).toLowerCase()}function On(r,t,i){return Math.max(t,Math.min(i,r))}function Xm(r,t){return(r%t+t)%t}function VT(r,t,i,s,l){return s+(r-t)*(l-s)/(i-t)}function kT(r,t,i){return r!==t?(i-r)/(t-r):0}function _c(r,t,i){return(1-i)*r+i*t}function XT(r,t,i,s){return _c(r,t,1-Math.exp(-i*s))}function WT(r,t=1){return t-Math.abs(Xm(r,t*2)-t)}function YT(r,t,i){return r<=t?0:r>=i?1:(r=(r-t)/(i-t),r*r*(3-2*r))}function qT(r,t,i){return r<=t?0:r>=i?1:(r=(r-t)/(i-t),r*r*r*(r*(r*6-15)+10))}function jT(r,t){return r+Math.floor(Math.random()*(t-r+1))}function ZT(r,t){return r+Math.random()*(t-r)}function KT(r){return r*(.5-Math.random())}function QT(r){r!==void 0&&(fy=r);let t=fy+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function JT(r){return r*vc}function $T(r){return r*Ec}function tE(r){return(r&r-1)===0&&r!==0}function eE(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function nE(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function iE(r,t,i,s,l){const c=Math.cos,f=Math.sin,d=c(i/2),p=f(i/2),m=c((t+s)/2),v=f((t+s)/2),g=c((t-s)/2),_=f((t-s)/2),y=c((s-t)/2),T=f((s-t)/2);switch(l){case"XYX":r.set(d*v,p*g,p*_,d*m);break;case"YZY":r.set(p*_,d*v,p*g,d*m);break;case"ZXZ":r.set(p*g,p*_,d*v,d*m);break;case"XZX":r.set(d*v,p*T,p*y,d*m);break;case"YXY":r.set(p*y,d*v,p*T,d*m);break;case"ZYZ":r.set(p*T,p*y,d*v,d*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Wo(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ci(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Ce={DEG2RAD:vc,RAD2DEG:Ec,generateUUID:cl,clamp:On,euclideanModulo:Xm,mapLinear:VT,inverseLerp:kT,lerp:_c,damp:XT,pingpong:WT,smoothstep:YT,smootherstep:qT,randInt:jT,randFloat:ZT,randFloatSpread:KT,seededRandom:QT,degToRad:JT,radToDeg:$T,isPowerOfTwo:tE,ceilPowerOfTwo:eE,floorPowerOfTwo:nE,setQuaternionFromProperEuler:iE,normalize:ci,denormalize:Wo};class Xt{constructor(t=0,i=0){Xt.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(On(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,f=this.y-t.y;return this.x=c*s-f*l+t.x,this.y=c*l+f*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class De{constructor(t,i,s,l,c,f,d,p,m){De.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,f,d,p,m)}set(t,i,s,l,c,f,d,p,m){const v=this.elements;return v[0]=t,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=p,v[6]=s,v[7]=f,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,f=s[0],d=s[3],p=s[6],m=s[1],v=s[4],g=s[7],_=s[2],y=s[5],T=s[8],E=l[0],M=l[3],x=l[6],P=l[1],w=l[4],b=l[7],W=l[2],B=l[5],L=l[8];return c[0]=f*E+d*P+p*W,c[3]=f*M+d*w+p*B,c[6]=f*x+d*b+p*L,c[1]=m*E+v*P+g*W,c[4]=m*M+v*w+g*B,c[7]=m*x+v*b+g*L,c[2]=_*E+y*P+T*W,c[5]=_*M+y*w+T*B,c[8]=_*x+y*b+T*L,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],f=t[4],d=t[5],p=t[6],m=t[7],v=t[8];return i*f*v-i*d*m-s*c*v+s*d*p+l*c*m-l*f*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],f=t[4],d=t[5],p=t[6],m=t[7],v=t[8],g=v*f-d*m,_=d*p-v*c,y=m*c-f*p,T=i*g+s*_+l*y;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=g*E,t[1]=(l*m-v*s)*E,t[2]=(d*s-l*f)*E,t[3]=_*E,t[4]=(v*i-l*p)*E,t[5]=(l*c-d*i)*E,t[6]=y*E,t[7]=(s*p-m*i)*E,t[8]=(f*i-s*c)*E,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,f,d){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*f+m*d)+f+t,-l*m,l*p,-l*(-m*f+p*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(fp.makeScale(t,i)),this}rotate(t){return this.premultiply(fp.makeRotation(-t)),this}translate(t,i){return this.premultiply(fp.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const fp=new De;function Xx(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Rh(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function aE(){const r=Rh("canvas");return r.style.display="block",r}const dy={};function mc(r){r in dy||(dy[r]=!0,console.warn(r))}function sE(r,t,i){return new Promise(function(s,l){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function rE(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function oE(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const We={enabled:!0,workingColorSpace:ll,spaces:{},convert:function(r,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===nn&&(r.r=ss(r.r),r.g=ss(r.g),r.b=ss(r.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===nn&&(r.r=$o(r.r),r.g=$o(r.g),r.b=$o(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===qs?Ph:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,i){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function ss(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function $o(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const py=[.64,.33,.3,.6,.15,.06],my=[.2126,.7152,.0722],gy=[.3127,.329],vy=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_y=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);We.define({[ll]:{primaries:py,whitePoint:gy,transfer:Ph,toXYZ:vy,fromXYZ:_y,luminanceCoefficients:my,workingColorSpaceConfig:{unpackColorSpace:Ui},outputColorSpaceConfig:{drawingBufferColorSpace:Ui}},[Ui]:{primaries:py,whitePoint:gy,transfer:nn,toXYZ:vy,fromXYZ:_y,luminanceCoefficients:my,outputColorSpaceConfig:{drawingBufferColorSpace:Ui}}});let Co;class lE{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Co===void 0&&(Co=Rh("canvas")),Co.width=t.width,Co.height=t.height;const s=Co.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Co}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Rh("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=ss(c[f]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ss(i[s]/255)*255):i[s]=ss(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cE=0;class Wx{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cE++}),this.uuid=cl(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,d=l.length;f<d;f++)l[f].isDataTexture?c.push(dp(l[f].image)):c.push(dp(l[f]))}else c=dp(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function dp(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?lE.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uE=0;class fi extends Fr{constructor(t=fi.DEFAULT_IMAGE,i=fi.DEFAULT_MAPPING,s=Pr,l=Pr,c=Ji,f=Lr,d=fa,p=rs,m=fi.DEFAULT_ANISOTROPY,v=qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uE++}),this.uuid=cl(),this.name="",this.source=new Wx(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ux)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nm:t.x=t.x-Math.floor(t.x);break;case Pr:t.x=t.x<0?0:1;break;case im:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nm:t.y=t.y-Math.floor(t.y);break;case Pr:t.y=t.y<0?0:1;break;case im:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=Ux;fi.DEFAULT_ANISOTROPY=1;class Tn{constructor(t=0,i=0,s=0,l=1){Tn.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,f=t.elements;return this.x=f[0]*i+f[4]*s+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*s+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*s+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*s+f[11]*l+f[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const p=t.elements,m=p[0],v=p[4],g=p[8],_=p[1],y=p[5],T=p[9],E=p[2],M=p[6],x=p[10];if(Math.abs(v-_)<.01&&Math.abs(g-E)<.01&&Math.abs(T-M)<.01){if(Math.abs(v+_)<.1&&Math.abs(g+E)<.1&&Math.abs(T+M)<.1&&Math.abs(m+y+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const w=(m+1)/2,b=(y+1)/2,W=(x+1)/2,B=(v+_)/4,L=(g+E)/4,z=(T+M)/4;return w>b&&w>W?w<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(w),l=B/s,c=L/s):b>W?b<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(b),s=B/l,c=z/l):W<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(W),s=L/c,l=z/c),this.set(s,l,c,i),this}let P=Math.sqrt((M-T)*(M-T)+(g-E)*(g-E)+(_-v)*(_-v));return Math.abs(P)<.001&&(P=1),this.x=(M-T)/P,this.y=(g-E)/P,this.z=(_-v)/P,this.w=Math.acos((m+y+x-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hE extends Fr{constructor(t=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Tn(0,0,t,i),this.scissorTest=!1,this.viewport=new Tn(0,0,t,i);const l={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ji,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new fi(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const f=s.count;for(let d=0;d<f;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,l=t.textures.length;s<l;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new Wx(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oi extends hE{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class Yx extends fi{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Li,this.minFilter=Li,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class fE extends fi{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Li,this.minFilter=Li,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pa{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,f,d){let p=s[l+0],m=s[l+1],v=s[l+2],g=s[l+3];const _=c[f+0],y=c[f+1],T=c[f+2],E=c[f+3];if(d===0){t[i+0]=p,t[i+1]=m,t[i+2]=v,t[i+3]=g;return}if(d===1){t[i+0]=_,t[i+1]=y,t[i+2]=T,t[i+3]=E;return}if(g!==E||p!==_||m!==y||v!==T){let M=1-d;const x=p*_+m*y+v*T+g*E,P=x>=0?1:-1,w=1-x*x;if(w>Number.EPSILON){const W=Math.sqrt(w),B=Math.atan2(W,x*P);M=Math.sin(M*B)/W,d=Math.sin(d*B)/W}const b=d*P;if(p=p*M+_*b,m=m*M+y*b,v=v*M+T*b,g=g*M+E*b,M===1-d){const W=1/Math.sqrt(p*p+m*m+v*v+g*g);p*=W,m*=W,v*=W,g*=W}}t[i]=p,t[i+1]=m,t[i+2]=v,t[i+3]=g}static multiplyQuaternionsFlat(t,i,s,l,c,f){const d=s[l],p=s[l+1],m=s[l+2],v=s[l+3],g=c[f],_=c[f+1],y=c[f+2],T=c[f+3];return t[i]=d*T+v*g+p*y-m*_,t[i+1]=p*T+v*_+m*g-d*y,t[i+2]=m*T+v*y+d*_-p*g,t[i+3]=v*T-d*g-p*_-m*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,f=t._order,d=Math.cos,p=Math.sin,m=d(s/2),v=d(l/2),g=d(c/2),_=p(s/2),y=p(l/2),T=p(c/2);switch(f){case"XYZ":this._x=_*v*g+m*y*T,this._y=m*y*g-_*v*T,this._z=m*v*T+_*y*g,this._w=m*v*g-_*y*T;break;case"YXZ":this._x=_*v*g+m*y*T,this._y=m*y*g-_*v*T,this._z=m*v*T-_*y*g,this._w=m*v*g+_*y*T;break;case"ZXY":this._x=_*v*g-m*y*T,this._y=m*y*g+_*v*T,this._z=m*v*T+_*y*g,this._w=m*v*g-_*y*T;break;case"ZYX":this._x=_*v*g-m*y*T,this._y=m*y*g+_*v*T,this._z=m*v*T-_*y*g,this._w=m*v*g+_*y*T;break;case"YZX":this._x=_*v*g+m*y*T,this._y=m*y*g+_*v*T,this._z=m*v*T-_*y*g,this._w=m*v*g-_*y*T;break;case"XZY":this._x=_*v*g-m*y*T,this._y=m*y*g-_*v*T,this._z=m*v*T+_*y*g,this._w=m*v*g+_*y*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],f=i[1],d=i[5],p=i[9],m=i[2],v=i[6],g=i[10],_=s+d+g;if(_>0){const y=.5/Math.sqrt(_+1);this._w=.25/y,this._x=(v-p)*y,this._y=(c-m)*y,this._z=(f-l)*y}else if(s>d&&s>g){const y=2*Math.sqrt(1+s-d-g);this._w=(v-p)/y,this._x=.25*y,this._y=(l+f)/y,this._z=(c+m)/y}else if(d>g){const y=2*Math.sqrt(1+d-s-g);this._w=(c-m)/y,this._x=(l+f)/y,this._y=.25*y,this._z=(p+v)/y}else{const y=2*Math.sqrt(1+g-s-d);this._w=(f-l)/y,this._x=(c+m)/y,this._y=(p+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(On(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,f=t._w,d=i._x,p=i._y,m=i._z,v=i._w;return this._x=s*v+f*d+l*m-c*p,this._y=l*v+f*p+c*d-s*m,this._z=c*v+f*m+s*p-l*d,this._w=f*v-s*d-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,l=this._y,c=this._z,f=this._w;let d=f*t._w+s*t._x+l*t._y+c*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=f,this._x=s,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const y=1-i;return this._w=y*f+i*this._w,this._x=y*s+i*this._x,this._y=y*l+i*this._y,this._z=y*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),v=Math.atan2(m,d),g=Math.sin((1-i)*v)/m,_=Math.sin(i*v)/m;return this._w=f*g+this._w*_,this._x=s*g+this._x*_,this._y=l*g+this._y*_,this._z=c*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,i=0,s=0){I.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(yy.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(yy.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,f=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*f,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,f=t.y,d=t.z,p=t.w,m=2*(f*l-d*s),v=2*(d*i-c*l),g=2*(c*s-f*i);return this.x=i+p*m+f*g-d*v,this.y=s+p*v+d*m-c*g,this.z=l+p*g+c*v-f*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,f=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*f-s*p,this.z=s*d-l*f,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return pp.copy(this).projectOnVector(t),this.sub(pp)}reflect(t){return this.sub(pp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(On(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pp=new I,yy=new pa;class Hr{constructor(t=new I(1/0,1/0,1/0),i=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(la.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(la.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=la.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let f=0,d=c.count;f<d;f++)t.isMesh===!0?t.getVertexPosition(f,la):la.fromBufferAttribute(c,f),la.applyMatrix4(t.matrixWorld),this.expandByPoint(la);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ku.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ku.copy(s.boundingBox)),Ku.applyMatrix4(t.matrixWorld),this.union(Ku)}const l=t.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,la),la.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oc),Qu.subVectors(this.max,oc),Do.subVectors(t.a,oc),No.subVectors(t.b,oc),Uo.subVectors(t.c,oc),Gs.subVectors(No,Do),Vs.subVectors(Uo,No),Er.subVectors(Do,Uo);let i=[0,-Gs.z,Gs.y,0,-Vs.z,Vs.y,0,-Er.z,Er.y,Gs.z,0,-Gs.x,Vs.z,0,-Vs.x,Er.z,0,-Er.x,-Gs.y,Gs.x,0,-Vs.y,Vs.x,0,-Er.y,Er.x,0];return!mp(i,Do,No,Uo,Qu)||(i=[1,0,0,0,1,0,0,0,1],!mp(i,Do,No,Uo,Qu))?!1:(Ju.crossVectors(Gs,Vs),i=[Ju.x,Ju.y,Ju.z],mp(i,Do,No,Uo,Qu))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,la).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(la).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ja[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ja[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ja[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ja[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ja[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ja[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ja[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ja[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ja),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ja=[new I,new I,new I,new I,new I,new I,new I,new I],la=new I,Ku=new Hr,Do=new I,No=new I,Uo=new I,Gs=new I,Vs=new I,Er=new I,oc=new I,Qu=new I,Ju=new I,br=new I;function mp(r,t,i,s,l){for(let c=0,f=r.length-3;c<=f;c+=3){br.fromArray(r,c);const d=l.x*Math.abs(br.x)+l.y*Math.abs(br.y)+l.z*Math.abs(br.z),p=t.dot(br),m=i.dot(br),v=s.dot(br);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>d)return!1}return!0}const dE=new Hr,lc=new I,gp=new I;class ul{constructor(t=new I,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):dE.setFromPoints(t).getCenter(s);let l=0;for(let c=0,f=t.length;c<f;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lc.subVectors(t,this.center);const i=lc.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(lc,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lc.copy(t.center).add(gp)),this.expandByPoint(lc.copy(t.center).sub(gp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Za=new I,vp=new I,$u=new I,ks=new I,_p=new I,th=new I,yp=new I;class Lh{constructor(t=new I,i=new I(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Za)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Za.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Za.copy(this.origin).addScaledVector(this.direction,i),Za.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){vp.copy(t).add(i).multiplyScalar(.5),$u.copy(i).sub(t).normalize(),ks.copy(this.origin).sub(vp);const c=t.distanceTo(i)*.5,f=-this.direction.dot($u),d=ks.dot(this.direction),p=-ks.dot($u),m=ks.lengthSq(),v=Math.abs(1-f*f);let g,_,y,T;if(v>0)if(g=f*p-d,_=f*d-p,T=c*v,g>=0)if(_>=-T)if(_<=T){const E=1/v;g*=E,_*=E,y=g*(g+f*_+2*d)+_*(f*g+_+2*p)+m}else _=c,g=Math.max(0,-(f*_+d)),y=-g*g+_*(_+2*p)+m;else _=-c,g=Math.max(0,-(f*_+d)),y=-g*g+_*(_+2*p)+m;else _<=-T?(g=Math.max(0,-(-f*c+d)),_=g>0?-c:Math.min(Math.max(-c,-p),c),y=-g*g+_*(_+2*p)+m):_<=T?(g=0,_=Math.min(Math.max(-c,-p),c),y=_*(_+2*p)+m):(g=Math.max(0,-(f*c+d)),_=g>0?c:Math.min(Math.max(-c,-p),c),y=-g*g+_*(_+2*p)+m);else _=f>0?-c:c,g=Math.max(0,-(f*_+d)),y=-g*g+_*(_+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(vp).addScaledVector($u,_),y}intersectSphere(t,i){Za.subVectors(t.center,this.origin);const s=Za.dot(this.direction),l=Za.dot(Za)-s*s,c=t.radius*t.radius;if(l>c)return null;const f=Math.sqrt(c-l),d=s-f,p=s+f;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,f,d,p;const m=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,_=this.origin;return m>=0?(s=(t.min.x-_.x)*m,l=(t.max.x-_.x)*m):(s=(t.max.x-_.x)*m,l=(t.min.x-_.x)*m),v>=0?(c=(t.min.y-_.y)*v,f=(t.max.y-_.y)*v):(c=(t.max.y-_.y)*v,f=(t.min.y-_.y)*v),s>f||c>l||((c>s||isNaN(s))&&(s=c),(f<l||isNaN(l))&&(l=f),g>=0?(d=(t.min.z-_.z)*g,p=(t.max.z-_.z)*g):(d=(t.max.z-_.z)*g,p=(t.min.z-_.z)*g),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Za)!==null}intersectTriangle(t,i,s,l,c){_p.subVectors(i,t),th.subVectors(s,t),yp.crossVectors(_p,th);let f=this.direction.dot(yp),d;if(f>0){if(l)return null;d=1}else if(f<0)d=-1,f=-f;else return null;ks.subVectors(this.origin,t);const p=d*this.direction.dot(th.crossVectors(ks,th));if(p<0)return null;const m=d*this.direction.dot(_p.cross(ks));if(m<0||p+m>f)return null;const v=-d*ks.dot(yp);return v<0?null:this.at(v/f,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ke{constructor(t,i,s,l,c,f,d,p,m,v,g,_,y,T,E,M){Ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,f,d,p,m,v,g,_,y,T,E,M)}set(t,i,s,l,c,f,d,p,m,v,g,_,y,T,E,M){const x=this.elements;return x[0]=t,x[4]=i,x[8]=s,x[12]=l,x[1]=c,x[5]=f,x[9]=d,x[13]=p,x[2]=m,x[6]=v,x[10]=g,x[14]=_,x[3]=y,x[7]=T,x[11]=E,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ke().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,l=1/Po.setFromMatrixColumn(t,0).length(),c=1/Po.setFromMatrixColumn(t,1).length(),f=1/Po.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*f,i[9]=s[9]*f,i[10]=s[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,f=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),v=Math.cos(c),g=Math.sin(c);if(t.order==="XYZ"){const _=f*v,y=f*g,T=d*v,E=d*g;i[0]=p*v,i[4]=-p*g,i[8]=m,i[1]=y+T*m,i[5]=_-E*m,i[9]=-d*p,i[2]=E-_*m,i[6]=T+y*m,i[10]=f*p}else if(t.order==="YXZ"){const _=p*v,y=p*g,T=m*v,E=m*g;i[0]=_+E*d,i[4]=T*d-y,i[8]=f*m,i[1]=f*g,i[5]=f*v,i[9]=-d,i[2]=y*d-T,i[6]=E+_*d,i[10]=f*p}else if(t.order==="ZXY"){const _=p*v,y=p*g,T=m*v,E=m*g;i[0]=_-E*d,i[4]=-f*g,i[8]=T+y*d,i[1]=y+T*d,i[5]=f*v,i[9]=E-_*d,i[2]=-f*m,i[6]=d,i[10]=f*p}else if(t.order==="ZYX"){const _=f*v,y=f*g,T=d*v,E=d*g;i[0]=p*v,i[4]=T*m-y,i[8]=_*m+E,i[1]=p*g,i[5]=E*m+_,i[9]=y*m-T,i[2]=-m,i[6]=d*p,i[10]=f*p}else if(t.order==="YZX"){const _=f*p,y=f*m,T=d*p,E=d*m;i[0]=p*v,i[4]=E-_*g,i[8]=T*g+y,i[1]=g,i[5]=f*v,i[9]=-d*v,i[2]=-m*v,i[6]=y*g+T,i[10]=_-E*g}else if(t.order==="XZY"){const _=f*p,y=f*m,T=d*p,E=d*m;i[0]=p*v,i[4]=-g,i[8]=m*v,i[1]=_*g+E,i[5]=f*v,i[9]=y*g-T,i[2]=T*g-y,i[6]=d*v,i[10]=E*g+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pE,t,mE)}lookAt(t,i,s){const l=this.elements;return Di.subVectors(t,i),Di.lengthSq()===0&&(Di.z=1),Di.normalize(),Xs.crossVectors(s,Di),Xs.lengthSq()===0&&(Math.abs(s.z)===1?Di.x+=1e-4:Di.z+=1e-4,Di.normalize(),Xs.crossVectors(s,Di)),Xs.normalize(),eh.crossVectors(Di,Xs),l[0]=Xs.x,l[4]=eh.x,l[8]=Di.x,l[1]=Xs.y,l[5]=eh.y,l[9]=Di.y,l[2]=Xs.z,l[6]=eh.z,l[10]=Di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,f=s[0],d=s[4],p=s[8],m=s[12],v=s[1],g=s[5],_=s[9],y=s[13],T=s[2],E=s[6],M=s[10],x=s[14],P=s[3],w=s[7],b=s[11],W=s[15],B=l[0],L=l[4],z=l[8],D=l[12],C=l[1],H=l[5],st=l[9],rt=l[13],pt=l[2],ft=l[6],X=l[10],nt=l[14],Z=l[3],G=l[7],$=l[11],_t=l[15];return c[0]=f*B+d*C+p*pt+m*Z,c[4]=f*L+d*H+p*ft+m*G,c[8]=f*z+d*st+p*X+m*$,c[12]=f*D+d*rt+p*nt+m*_t,c[1]=v*B+g*C+_*pt+y*Z,c[5]=v*L+g*H+_*ft+y*G,c[9]=v*z+g*st+_*X+y*$,c[13]=v*D+g*rt+_*nt+y*_t,c[2]=T*B+E*C+M*pt+x*Z,c[6]=T*L+E*H+M*ft+x*G,c[10]=T*z+E*st+M*X+x*$,c[14]=T*D+E*rt+M*nt+x*_t,c[3]=P*B+w*C+b*pt+W*Z,c[7]=P*L+w*H+b*ft+W*G,c[11]=P*z+w*st+b*X+W*$,c[15]=P*D+w*rt+b*nt+W*_t,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],f=t[1],d=t[5],p=t[9],m=t[13],v=t[2],g=t[6],_=t[10],y=t[14],T=t[3],E=t[7],M=t[11],x=t[15];return T*(+c*p*g-l*m*g-c*d*_+s*m*_+l*d*y-s*p*y)+E*(+i*p*y-i*m*_+c*f*_-l*f*y+l*m*v-c*p*v)+M*(+i*m*g-i*d*y-c*f*g+s*f*y+c*d*v-s*m*v)+x*(-l*d*v-i*p*g+i*d*_+l*f*g-s*f*_+s*p*v)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],f=t[4],d=t[5],p=t[6],m=t[7],v=t[8],g=t[9],_=t[10],y=t[11],T=t[12],E=t[13],M=t[14],x=t[15],P=g*M*m-E*_*m+E*p*y-d*M*y-g*p*x+d*_*x,w=T*_*m-v*M*m-T*p*y+f*M*y+v*p*x-f*_*x,b=v*E*m-T*g*m+T*d*y-f*E*y-v*d*x+f*g*x,W=T*g*p-v*E*p-T*d*_+f*E*_+v*d*M-f*g*M,B=i*P+s*w+l*b+c*W;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/B;return t[0]=P*L,t[1]=(E*_*c-g*M*c-E*l*y+s*M*y+g*l*x-s*_*x)*L,t[2]=(d*M*c-E*p*c+E*l*m-s*M*m-d*l*x+s*p*x)*L,t[3]=(g*p*c-d*_*c-g*l*m+s*_*m+d*l*y-s*p*y)*L,t[4]=w*L,t[5]=(v*M*c-T*_*c+T*l*y-i*M*y-v*l*x+i*_*x)*L,t[6]=(T*p*c-f*M*c-T*l*m+i*M*m+f*l*x-i*p*x)*L,t[7]=(f*_*c-v*p*c+v*l*m-i*_*m-f*l*y+i*p*y)*L,t[8]=b*L,t[9]=(T*g*c-v*E*c-T*s*y+i*E*y+v*s*x-i*g*x)*L,t[10]=(f*E*c-T*d*c+T*s*m-i*E*m-f*s*x+i*d*x)*L,t[11]=(v*d*c-f*g*c-v*s*m+i*g*m+f*s*y-i*d*y)*L,t[12]=W*L,t[13]=(v*E*l-T*g*l+T*s*_-i*E*_-v*s*M+i*g*M)*L,t[14]=(T*d*l-f*E*l-T*s*p+i*E*p+f*s*M-i*d*M)*L,t[15]=(f*g*l-v*d*l+v*s*p-i*g*p-f*s*_+i*d*_)*L,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,f=t.x,d=t.y,p=t.z,m=c*f,v=c*d;return this.set(m*f+s,m*d-l*p,m*p+l*d,0,m*d+l*p,v*d+s,v*p-l*f,0,m*p-l*d,v*p+l*f,c*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,f){return this.set(1,s,c,0,t,1,f,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,f=i._y,d=i._z,p=i._w,m=c+c,v=f+f,g=d+d,_=c*m,y=c*v,T=c*g,E=f*v,M=f*g,x=d*g,P=p*m,w=p*v,b=p*g,W=s.x,B=s.y,L=s.z;return l[0]=(1-(E+x))*W,l[1]=(y+b)*W,l[2]=(T-w)*W,l[3]=0,l[4]=(y-b)*B,l[5]=(1-(_+x))*B,l[6]=(M+P)*B,l[7]=0,l[8]=(T+w)*L,l[9]=(M-P)*L,l[10]=(1-(_+E))*L,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;let c=Po.set(l[0],l[1],l[2]).length();const f=Po.set(l[4],l[5],l[6]).length(),d=Po.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],ca.copy(this);const m=1/c,v=1/f,g=1/d;return ca.elements[0]*=m,ca.elements[1]*=m,ca.elements[2]*=m,ca.elements[4]*=v,ca.elements[5]*=v,ca.elements[6]*=v,ca.elements[8]*=g,ca.elements[9]*=g,ca.elements[10]*=g,i.setFromRotationMatrix(ca),s.x=c,s.y=f,s.z=d,this}makePerspective(t,i,s,l,c,f,d=es){const p=this.elements,m=2*c/(i-t),v=2*c/(s-l),g=(i+t)/(i-t),_=(s+l)/(s-l);let y,T;if(d===es)y=-(f+c)/(f-c),T=-2*f*c/(f-c);else if(d===wh)y=-f/(f-c),T=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=v,p[9]=_,p[13]=0,p[2]=0,p[6]=0,p[10]=y,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,l,c,f,d=es){const p=this.elements,m=1/(i-t),v=1/(s-l),g=1/(f-c),_=(i+t)*m,y=(s+l)*v;let T,E;if(d===es)T=(f+c)*g,E=-2*g;else if(d===wh)T=c*g,E=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-_,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-y,p[2]=0,p[6]=0,p[10]=E,p[14]=-T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const Po=new I,ca=new Ke,pE=new I(0,0,0),mE=new I(1,1,1),Xs=new I,eh=new I,Di=new I,xy=new Ke,Sy=new pa;class ma{constructor(t=0,i=0,s=0,l=ma.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],f=l[4],d=l[8],p=l[1],m=l[5],v=l[9],g=l[2],_=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(On(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(_,m),this._z=0);break;case"YXZ":this._x=Math.asin(-On(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(On(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-f,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-On(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,y),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-f,m));break;case"YZX":this._z=Math.asin(On(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-On(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(_,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return xy.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xy,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Sy.setFromEuler(this),this.setFromQuaternion(Sy,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ma.DEFAULT_ORDER="XYZ";class Wm{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gE=0;const My=new I,Lo=new pa,Ka=new Ke,nh=new I,cc=new I,vE=new I,_E=new pa,Ty=new I(1,0,0),Ey=new I(0,1,0),by=new I(0,0,1),Ay={type:"added"},yE={type:"removed"},Oo={type:"childadded",child:null},xp={type:"childremoved",child:null};class Wn extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gE++}),this.uuid=cl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wn.DEFAULT_UP.clone();const t=new I,i=new ma,s=new pa,l=new I(1,1,1);function c(){s.setFromEuler(i,!1)}function f(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Ke},normalMatrix:{value:new De}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=Wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Lo.setFromAxisAngle(t,i),this.quaternion.multiply(Lo),this}rotateOnWorldAxis(t,i){return Lo.setFromAxisAngle(t,i),this.quaternion.premultiply(Lo),this}rotateX(t){return this.rotateOnAxis(Ty,t)}rotateY(t){return this.rotateOnAxis(Ey,t)}rotateZ(t){return this.rotateOnAxis(by,t)}translateOnAxis(t,i){return My.copy(t).applyQuaternion(this.quaternion),this.position.add(My.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Ty,t)}translateY(t){return this.translateOnAxis(Ey,t)}translateZ(t){return this.translateOnAxis(by,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ka.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?nh.copy(t):nh.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),cc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ka.lookAt(cc,nh,this.up):Ka.lookAt(nh,cc,this.up),this.quaternion.setFromRotationMatrix(Ka),l&&(Ka.extractRotation(l.matrixWorld),Lo.setFromRotationMatrix(Ka),this.quaternion.premultiply(Lo.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ay),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(yE),xp.child=t,this.dispatchEvent(xp),xp.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ka.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ka.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ka),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ay),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const f=this.children[s].getObjectByProperty(t,i);if(f!==void 0)return f}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cc,t,vE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cc,_E,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const g=p[m];c(t.shapes,g)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(t.materials,this.material[p]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(t.animations,p))}}if(i){const d=f(t.geometries),p=f(t.materials),m=f(t.textures),v=f(t.images),g=f(t.shapes),_=f(t.skeletons),y=f(t.animations),T=f(t.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),g.length>0&&(s.shapes=g),_.length>0&&(s.skeletons=_),y.length>0&&(s.animations=y),T.length>0&&(s.nodes=T)}return s.object=l,s;function f(d){const p=[];for(const m in d){const v=d[m];delete v.metadata,p.push(v)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}Wn.DEFAULT_UP=new I(0,1,0);Wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ua=new I,Qa=new I,Sp=new I,Ja=new I,zo=new I,Bo=new I,wy=new I,Mp=new I,Tp=new I,Ep=new I,bp=new Tn,Ap=new Tn,wp=new Tn;class ha{constructor(t=new I,i=new I,s=new I){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),ua.subVectors(t,i),l.cross(ua);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){ua.subVectors(l,i),Qa.subVectors(s,i),Sp.subVectors(t,i);const f=ua.dot(ua),d=ua.dot(Qa),p=ua.dot(Sp),m=Qa.dot(Qa),v=Qa.dot(Sp),g=f*m-d*d;if(g===0)return c.set(0,0,0),null;const _=1/g,y=(m*p-d*v)*_,T=(f*v-d*p)*_;return c.set(1-y-T,T,y)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Ja)===null?!1:Ja.x>=0&&Ja.y>=0&&Ja.x+Ja.y<=1}static getInterpolation(t,i,s,l,c,f,d,p){return this.getBarycoord(t,i,s,l,Ja)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Ja.x),p.addScaledVector(f,Ja.y),p.addScaledVector(d,Ja.z),p)}static getInterpolatedAttribute(t,i,s,l,c,f){return bp.setScalar(0),Ap.setScalar(0),wp.setScalar(0),bp.fromBufferAttribute(t,i),Ap.fromBufferAttribute(t,s),wp.fromBufferAttribute(t,l),f.setScalar(0),f.addScaledVector(bp,c.x),f.addScaledVector(Ap,c.y),f.addScaledVector(wp,c.z),f}static isFrontFacing(t,i,s,l){return ua.subVectors(s,i),Qa.subVectors(t,i),ua.cross(Qa).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ua.subVectors(this.c,this.b),Qa.subVectors(this.a,this.b),ua.cross(Qa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ha.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ha.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return ha.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return ha.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ha.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let f,d;zo.subVectors(l,s),Bo.subVectors(c,s),Mp.subVectors(t,s);const p=zo.dot(Mp),m=Bo.dot(Mp);if(p<=0&&m<=0)return i.copy(s);Tp.subVectors(t,l);const v=zo.dot(Tp),g=Bo.dot(Tp);if(v>=0&&g<=v)return i.copy(l);const _=p*g-v*m;if(_<=0&&p>=0&&v<=0)return f=p/(p-v),i.copy(s).addScaledVector(zo,f);Ep.subVectors(t,c);const y=zo.dot(Ep),T=Bo.dot(Ep);if(T>=0&&y<=T)return i.copy(c);const E=y*m-p*T;if(E<=0&&m>=0&&T<=0)return d=m/(m-T),i.copy(s).addScaledVector(Bo,d);const M=v*T-y*g;if(M<=0&&g-v>=0&&y-T>=0)return wy.subVectors(c,l),d=(g-v)/(g-v+(y-T)),i.copy(l).addScaledVector(wy,d);const x=1/(M+E+_);return f=E*x,d=_*x,i.copy(s).addScaledVector(zo,f).addScaledVector(Bo,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const qx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ws={h:0,s:0,l:0},ih={h:0,s:0,l:0};function Rp(r,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(t-r)*6*i:i<1/2?t:i<2/3?r+(t-r)*6*(2/3-i):r}class ge{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Ui){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,We.toWorkingColorSpace(this,i),this}setRGB(t,i,s,l=We.workingColorSpace){return this.r=t,this.g=i,this.b=s,We.toWorkingColorSpace(this,l),this}setHSL(t,i,s,l=We.workingColorSpace){if(t=Xm(t,1),i=On(i,0,1),s=On(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,f=2*s-c;this.r=Rp(f,c,t+1/3),this.g=Rp(f,c,t),this.b=Rp(f,c,t-1/3)}return We.toWorkingColorSpace(this,l),this}setStyle(t,i=Ui){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const f=l[1],d=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Ui){const s=qx[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=$o(t.r),this.g=$o(t.g),this.b=$o(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ui){return We.fromWorkingColorSpace(ni.copy(this),t),Math.round(On(ni.r*255,0,255))*65536+Math.round(On(ni.g*255,0,255))*256+Math.round(On(ni.b*255,0,255))}getHexString(t=Ui){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=We.workingColorSpace){We.fromWorkingColorSpace(ni.copy(this),i);const s=ni.r,l=ni.g,c=ni.b,f=Math.max(s,l,c),d=Math.min(s,l,c);let p,m;const v=(d+f)/2;if(d===f)p=0,m=0;else{const g=f-d;switch(m=v<=.5?g/(f+d):g/(2-f-d),f){case s:p=(l-c)/g+(l<c?6:0);break;case l:p=(c-s)/g+2;break;case c:p=(s-l)/g+4;break}p/=6}return t.h=p,t.s=m,t.l=v,t}getRGB(t,i=We.workingColorSpace){return We.fromWorkingColorSpace(ni.copy(this),i),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=Ui){We.fromWorkingColorSpace(ni.copy(this),t);const i=ni.r,s=ni.g,l=ni.b;return t!==Ui?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Ws),this.setHSL(Ws.h+t,Ws.s+i,Ws.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Ws),t.getHSL(ih);const s=_c(Ws.h,ih.h,i),l=_c(Ws.s,ih.s,i),c=_c(Ws.l,ih.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ni=new ge;ge.NAMES=qx;let xE=0;class Gr extends Fr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xE++}),this.uuid=cl(),this.name="",this.blending=zr,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wp,this.blendDst=Yp,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=tl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==zr&&(s.blending=this.blending),this.side!==Ks&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Wp&&(s.blendSrc=this.blendSrc),this.blendDst!==Yp&&(s.blendDst=this.blendDst),this.blendEquation!==Nr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==tl&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cy&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ro&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ro&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ro&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const f=[];for(const d in c){const p=c[d];delete p.metadata,f.push(p)}return f}if(i){const c=l(t.textures),f=l(t.images);c.length>0&&(s.textures=c),f.length>0&&(s.images=f)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ns extends Gr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ma,this.combine=Ax,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Nn=new I,ah=new Xt;class Wt{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=uy,this.updateRanges=[],this.gpuType=Ua,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)ah.fromBufferAttribute(this,i),ah.applyMatrix3(t),this.setXY(i,ah.x,ah.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyMatrix3(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyMatrix4(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyNormalMatrix(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.transformDirection(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Wo(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=ci(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Wo(i,this.array)),i}setX(t,i){return this.normalized&&(i=ci(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Wo(i,this.array)),i}setY(t,i){return this.normalized&&(i=ci(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Wo(i,this.array)),i}setZ(t,i){return this.normalized&&(i=ci(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Wo(i,this.array)),i}setW(t,i){return this.normalized&&(i=ci(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=ci(i,this.array),s=ci(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=ci(i,this.array),s=ci(s,this.array),l=ci(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=ci(i,this.array),s=ci(s,this.array),l=ci(l,this.array),c=ci(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uy&&(t.usage=this.usage),t}}class jx extends Wt{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class Zx extends Wt{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class cn extends Wt{constructor(t,i,s){super(new Float32Array(t),i,s)}}let SE=0;const Zi=new Ke,Cp=new Wn,Io=new I,Ni=new Hr,uc=new Hr,kn=new I;class ln extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:SE++}),this.uuid=cl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xx(t)?Zx:jx)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new De().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zi.makeRotationFromQuaternion(t),this.applyMatrix4(Zi),this}rotateX(t){return Zi.makeRotationX(t),this.applyMatrix4(Zi),this}rotateY(t){return Zi.makeRotationY(t),this.applyMatrix4(Zi),this}rotateZ(t){return Zi.makeRotationZ(t),this.applyMatrix4(Zi),this}translate(t,i,s){return Zi.makeTranslation(t,i,s),this.applyMatrix4(Zi),this}scale(t,i,s){return Zi.makeScale(t,i,s),this.applyMatrix4(Zi),this}lookAt(t){return Cp.lookAt(t),Cp.updateMatrix(),this.applyMatrix4(Cp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Io).negate(),this.translate(Io.x,Io.y,Io.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const f=t[l];s.push(f.x,f.y,f.z||0)}this.setAttribute("position",new cn(s,3))}else{for(let s=0,l=i.count;s<l;s++){const c=t[s];i.setXYZ(s,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hr);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Ni.setFromBufferAttribute(c),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,Ni.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ul);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const s=this.boundingSphere.center;if(Ni.setFromBufferAttribute(t),i)for(let c=0,f=i.length;c<f;c++){const d=i[c];uc.setFromBufferAttribute(d),this.morphTargetsRelative?(kn.addVectors(Ni.min,uc.min),Ni.expandByPoint(kn),kn.addVectors(Ni.max,uc.max),Ni.expandByPoint(kn)):(Ni.expandByPoint(uc.min),Ni.expandByPoint(uc.max))}Ni.getCenter(s);let l=0;for(let c=0,f=t.count;c<f;c++)kn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(kn));if(i)for(let c=0,f=i.length;c<f;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,v=d.count;m<v;m++)kn.fromBufferAttribute(d,m),p&&(Io.fromBufferAttribute(t,m),kn.add(Io)),l=Math.max(l,s.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*s.count),4));const f=this.getAttribute("tangent"),d=[],p=[];for(let z=0;z<s.count;z++)d[z]=new I,p[z]=new I;const m=new I,v=new I,g=new I,_=new Xt,y=new Xt,T=new Xt,E=new I,M=new I;function x(z,D,C){m.fromBufferAttribute(s,z),v.fromBufferAttribute(s,D),g.fromBufferAttribute(s,C),_.fromBufferAttribute(c,z),y.fromBufferAttribute(c,D),T.fromBufferAttribute(c,C),v.sub(m),g.sub(m),y.sub(_),T.sub(_);const H=1/(y.x*T.y-T.x*y.y);isFinite(H)&&(E.copy(v).multiplyScalar(T.y).addScaledVector(g,-y.y).multiplyScalar(H),M.copy(g).multiplyScalar(y.x).addScaledVector(v,-T.x).multiplyScalar(H),d[z].add(E),d[D].add(E),d[C].add(E),p[z].add(M),p[D].add(M),p[C].add(M))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let z=0,D=P.length;z<D;++z){const C=P[z],H=C.start,st=C.count;for(let rt=H,pt=H+st;rt<pt;rt+=3)x(t.getX(rt+0),t.getX(rt+1),t.getX(rt+2))}const w=new I,b=new I,W=new I,B=new I;function L(z){W.fromBufferAttribute(l,z),B.copy(W);const D=d[z];w.copy(D),w.sub(W.multiplyScalar(W.dot(D))).normalize(),b.crossVectors(B,D);const H=b.dot(p[z])<0?-1:1;f.setXYZW(z,w.x,w.y,w.z,H)}for(let z=0,D=P.length;z<D;++z){const C=P[z],H=C.start,st=C.count;for(let rt=H,pt=H+st;rt<pt;rt+=3)L(t.getX(rt+0)),L(t.getX(rt+1)),L(t.getX(rt+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Wt(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,y=s.count;_<y;_++)s.setXYZ(_,0,0,0);const l=new I,c=new I,f=new I,d=new I,p=new I,m=new I,v=new I,g=new I;if(t)for(let _=0,y=t.count;_<y;_+=3){const T=t.getX(_+0),E=t.getX(_+1),M=t.getX(_+2);l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,E),f.fromBufferAttribute(i,M),v.subVectors(f,c),g.subVectors(l,c),v.cross(g),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,E),m.fromBufferAttribute(s,M),d.add(v),p.add(v),m.add(v),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(E,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let _=0,y=i.count;_<y;_+=3)l.fromBufferAttribute(i,_+0),c.fromBufferAttribute(i,_+1),f.fromBufferAttribute(i,_+2),v.subVectors(f,c),g.subVectors(l,c),v.cross(g),s.setXYZ(_+0,v.x,v.y,v.z),s.setXYZ(_+1,v.x,v.y,v.z),s.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)kn.fromBufferAttribute(t,i),kn.normalize(),t.setXYZ(i,kn.x,kn.y,kn.z)}toNonIndexed(){function t(d,p){const m=d.array,v=d.itemSize,g=d.normalized,_=new m.constructor(p.length*v);let y=0,T=0;for(let E=0,M=p.length;E<M;E++){d.isInterleavedBufferAttribute?y=p[E]*d.data.stride+d.offset:y=p[E]*v;for(let x=0;x<v;x++)_[T++]=m[y++]}return new Wt(_,v,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ln,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,s);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let v=0,g=m.length;v<g;v++){const _=m[v],y=t(_,s);p.push(y)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let d=0,p=f.length;d<p;d++){const m=f[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let g=0,_=m.length;g<_;g++){const y=m[g];v.push(y.toJSON(t.data))}v.length>0&&(l[p]=v,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(t.data.groups=JSON.parse(JSON.stringify(f)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(i));const l=t.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const c=t.morphAttributes;for(const m in c){const v=[],g=c[m];for(let _=0,y=g.length;_<y;_++)v.push(g[_].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=t.morphTargetsRelative;const f=t.groups;for(let m=0,v=f.length;m<v;m++){const g=f[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ry=new Ke,Ar=new Lh,sh=new ul,Cy=new I,rh=new I,oh=new I,lh=new I,Dp=new I,ch=new I,Dy=new I,uh=new I;class qe extends Wn{constructor(t=new ln,i=new ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,f=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){ch.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const v=d[p],g=c[p];v!==0&&(Dp.fromBufferAttribute(g,t),f?ch.addScaledVector(Dp,v):ch.addScaledVector(Dp.sub(i),v))}i.add(ch)}return i}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),sh.copy(s.boundingSphere),sh.applyMatrix4(c),Ar.copy(t.ray).recast(t.near),!(sh.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(sh,Cy)===null||Ar.origin.distanceToSquared(Cy)>(t.far-t.near)**2))&&(Ry.copy(c).invert(),Ar.copy(t.ray).applyMatrix4(Ry),!(s.boundingBox!==null&&Ar.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,Ar)))}_computeIntersections(t,i,s){let l;const c=this.geometry,f=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,v=c.attributes.uv1,g=c.attributes.normal,_=c.groups,y=c.drawRange;if(d!==null)if(Array.isArray(f))for(let T=0,E=_.length;T<E;T++){const M=_[T],x=f[M.materialIndex],P=Math.max(M.start,y.start),w=Math.min(d.count,Math.min(M.start+M.count,y.start+y.count));for(let b=P,W=w;b<W;b+=3){const B=d.getX(b),L=d.getX(b+1),z=d.getX(b+2);l=hh(this,x,t,s,m,v,g,B,L,z),l&&(l.faceIndex=Math.floor(b/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),E=Math.min(d.count,y.start+y.count);for(let M=T,x=E;M<x;M+=3){const P=d.getX(M),w=d.getX(M+1),b=d.getX(M+2);l=hh(this,f,t,s,m,v,g,P,w,b),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(f))for(let T=0,E=_.length;T<E;T++){const M=_[T],x=f[M.materialIndex],P=Math.max(M.start,y.start),w=Math.min(p.count,Math.min(M.start+M.count,y.start+y.count));for(let b=P,W=w;b<W;b+=3){const B=b,L=b+1,z=b+2;l=hh(this,x,t,s,m,v,g,B,L,z),l&&(l.faceIndex=Math.floor(b/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),E=Math.min(p.count,y.start+y.count);for(let M=T,x=E;M<x;M+=3){const P=M,w=M+1,b=M+2;l=hh(this,f,t,s,m,v,g,P,w,b),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function ME(r,t,i,s,l,c,f,d){let p;if(t.side===hi?p=s.intersectTriangle(f,c,l,!0,d):p=s.intersectTriangle(l,c,f,t.side===Ks,d),p===null)return null;uh.copy(d),uh.applyMatrix4(r.matrixWorld);const m=i.ray.origin.distanceTo(uh);return m<i.near||m>i.far?null:{distance:m,point:uh.clone(),object:r}}function hh(r,t,i,s,l,c,f,d,p,m){r.getVertexPosition(d,rh),r.getVertexPosition(p,oh),r.getVertexPosition(m,lh);const v=ME(r,t,i,s,rh,oh,lh,Dy);if(v){const g=new I;ha.getBarycoord(Dy,rh,oh,lh,g),l&&(v.uv=ha.getInterpolatedAttribute(l,d,p,m,g,new Xt)),c&&(v.uv1=ha.getInterpolatedAttribute(c,d,p,m,g,new Xt)),f&&(v.normal=ha.getInterpolatedAttribute(f,d,p,m,g,new I),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const _={a:d,b:p,c:m,normal:new I,materialIndex:0};ha.getNormal(rh,oh,lh,_.normal),v.face=_,v.barycoord=g}return v}class ga extends ln{constructor(t=1,i=1,s=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:f};const d=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const p=[],m=[],v=[],g=[];let _=0,y=0;T("z","y","x",-1,-1,s,i,t,f,c,0),T("z","y","x",1,-1,s,i,-t,f,c,1),T("x","z","y",1,1,t,s,i,l,f,2),T("x","z","y",1,-1,t,s,-i,l,f,3),T("x","y","z",1,-1,t,i,s,l,c,4),T("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new cn(m,3)),this.setAttribute("normal",new cn(v,3)),this.setAttribute("uv",new cn(g,2));function T(E,M,x,P,w,b,W,B,L,z,D){const C=b/L,H=W/z,st=b/2,rt=W/2,pt=B/2,ft=L+1,X=z+1;let nt=0,Z=0;const G=new I;for(let $=0;$<X;$++){const _t=$*H-rt;for(let wt=0;wt<ft;wt++){const It=wt*C-st;G[E]=It*P,G[M]=_t*w,G[x]=pt,m.push(G.x,G.y,G.z),G[E]=0,G[M]=0,G[x]=B>0?1:-1,v.push(G.x,G.y,G.z),g.push(wt/L),g.push(1-$/z),nt+=1}}for(let $=0;$<z;$++)for(let _t=0;_t<L;_t++){const wt=_+_t+ft*$,It=_+_t+ft*($+1),U=_+(_t+1)+ft*($+1),Y=_+(_t+1)+ft*$;p.push(wt,It,Y),p.push(It,U,Y),Z+=6}d.addGroup(y,Z,D),y+=Z,_+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ga(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function sl(r){const t={};for(const i in r){t[i]={};for(const s in r[i]){const l=r[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone():Array.isArray(l)?t[i][s]=l.slice():t[i][s]=l}}return t}function ui(r){const t={};for(let i=0;i<r.length;i++){const s=sl(r[i]);for(const l in s)t[l]=s[l]}return t}function TE(r){const t=[];for(let i=0;i<r.length;i++)t.push(r[i].clone());return t}function Kx(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:We.workingColorSpace}const bc={clone:sl,merge:ui};var EE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fe extends Gr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=EE,this.fragmentShader=bE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sl(t.uniforms),this.uniformsGroups=TE(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(t).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Qx extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=es}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ys=new I,Ny=new Xt,Uy=new Xt;class Pi extends Qx{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Ec*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ec*2*Math.atan(Math.tan(vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z)}getViewSize(t,i){return this.getViewBounds(t,Ny,Uy),i.subVectors(Uy,Ny)}setViewOffset(t,i,s,l,c,f){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(vc*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,m=f.fullHeight;c+=f.offsetX*l/p,i-=f.offsetY*s/m,l*=f.width/p,s*=f.height/m}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Fo=-90,Ho=1;class AE extends Wn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Pi(Fo,Ho,t,i);l.layers=this.layers,this.add(l);const c=new Pi(Fo,Ho,t,i);c.layers=this.layers,this.add(c);const f=new Pi(Fo,Ho,t,i);f.layers=this.layers,this.add(f);const d=new Pi(Fo,Ho,t,i);d.layers=this.layers,this.add(d);const p=new Pi(Fo,Ho,t,i);p.layers=this.layers,this.add(p);const m=new Pi(Fo,Ho,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,f,d,p]=i;for(const m of i)this.remove(m);if(t===es)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===wh)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,f,d,p,m,v]=this.children,g=t.getRenderTarget(),_=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const E=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,l),t.render(i,c),t.setRenderTarget(s,1,l),t.render(i,f),t.setRenderTarget(s,2,l),t.render(i,d),t.setRenderTarget(s,3,l),t.render(i,p),t.setRenderTarget(s,4,l),t.render(i,m),s.texture.generateMipmaps=E,t.setRenderTarget(s,5,l),t.render(i,v),t.setRenderTarget(g,_,y),t.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class Jx extends fi{constructor(t,i,s,l,c,f,d,p,m,v){t=t!==void 0?t:[],i=i!==void 0?i:el,super(t,i,s,l,c,f,d,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wE extends Oi{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new Jx(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ji}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new ga(5,5,5),c=new Fe({name:"CubemapFromEquirect",uniforms:sl(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:hi,blending:as});c.uniforms.tEquirect.value=i;const f=new qe(l,c),d=i.minFilter;return i.minFilter===Lr&&(i.minFilter=Ji),new AE(1,10,this).update(t,f),i.minFilter=d,f.geometry.dispose(),f.material.dispose(),this}clear(t,i,s,l){const c=t.getRenderTarget();for(let f=0;f<6;f++)t.setRenderTarget(this,f),t.clear(i,s,l);t.setRenderTarget(c)}}const Np=new I,RE=new I,CE=new De;class ts{constructor(t=new I(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Np.subVectors(s,i).cross(RE.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(Np),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(s,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||CE.getNormalMatrix(t),l=this.coplanarPoint(Np).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wr=new ul,fh=new I;class Ym{constructor(t=new ts,i=new ts,s=new ts,l=new ts,c=new ts,f=new ts){this.planes=[t,i,s,l,c,f]}set(t,i,s,l,c,f){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(f),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=es){const s=this.planes,l=t.elements,c=l[0],f=l[1],d=l[2],p=l[3],m=l[4],v=l[5],g=l[6],_=l[7],y=l[8],T=l[9],E=l[10],M=l[11],x=l[12],P=l[13],w=l[14],b=l[15];if(s[0].setComponents(p-c,_-m,M-y,b-x).normalize(),s[1].setComponents(p+c,_+m,M+y,b+x).normalize(),s[2].setComponents(p+f,_+v,M+T,b+P).normalize(),s[3].setComponents(p-f,_-v,M-T,b-P).normalize(),s[4].setComponents(p-d,_-g,M-E,b-w).normalize(),i===es)s[5].setComponents(p+d,_+g,M+E,b+w).normalize();else if(i===wh)s[5].setComponents(d,g,E,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(t){return wr.center.set(0,0,0),wr.radius=.7071067811865476,wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(fh.x=l.normal.x>0?t.max.x:t.min.x,fh.y=l.normal.y>0?t.max.y:t.min.y,fh.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(fh)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function $x(){let r=null,t=!1,i=null,s=null;function l(c,f){i(c,f),s=r.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(s=r.requestAnimationFrame(l),t=!0)},stop:function(){r.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function DE(r){const t=new WeakMap;function i(d,p){const m=d.array,v=d.usage,g=m.byteLength,_=r.createBuffer();r.bindBuffer(p,_),r.bufferData(p,m,v),d.onUploadCallback();let y;if(m instanceof Float32Array)y=r.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?y=r.HALF_FLOAT:y=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=r.SHORT;else if(m instanceof Uint32Array)y=r.UNSIGNED_INT;else if(m instanceof Int32Array)y=r.INT;else if(m instanceof Int8Array)y=r.BYTE;else if(m instanceof Uint8Array)y=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:_,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,m){const v=p.array,g=p.updateRanges;if(r.bindBuffer(m,d),g.length===0)r.bufferSubData(m,0,v);else{g.sort((y,T)=>y.start-T.start);let _=0;for(let y=1;y<g.length;y++){const T=g[_],E=g[y];E.start<=T.start+T.count+1?T.count=Math.max(T.count,E.start+E.count-T.start):(++_,g[_]=E)}g.length=_+1;for(let y=0,T=g.length;y<T;y++){const E=g[y];r.bufferSubData(m,E.start*v.BYTES_PER_ELEMENT,v,E.start,E.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(r.deleteBuffer(p.buffer),t.delete(d))}function f(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=t.get(d);(!v||v.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:f}}class zi extends ln{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,f=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,v=p+1,g=t/d,_=i/p,y=[],T=[],E=[],M=[];for(let x=0;x<v;x++){const P=x*_-f;for(let w=0;w<m;w++){const b=w*g-c;T.push(b,-P,0),E.push(0,0,1),M.push(w/d),M.push(1-x/p)}}for(let x=0;x<p;x++)for(let P=0;P<d;P++){const w=P+m*x,b=P+m*(x+1),W=P+1+m*(x+1),B=P+1+m*x;y.push(w,b,B),y.push(b,W,B)}this.setIndex(y),this.setAttribute("position",new cn(T,3)),this.setAttribute("normal",new cn(E,3)),this.setAttribute("uv",new cn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.width,t.height,t.widthSegments,t.heightSegments)}}var NE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,UE=`#ifdef USE_ALPHAHASH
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
#endif`,PE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,LE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,BE=`#ifdef USE_AOMAP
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
#endif`,IE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,FE=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,HE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,GE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,VE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,XE=`#ifdef USE_IRIDESCENCE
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
#endif`,WE=`#ifdef USE_BUMPMAP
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
#endif`,YE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ZE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,KE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,QE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,JE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$E=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,tb=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,eb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,nb=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ib=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ab=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ob="gl_FragColor = linearToOutputTexel( gl_FragColor );",lb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ub=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hb=`#ifdef USE_ENVMAP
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
#endif`,fb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,db=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_b=`#ifdef USE_GRADIENTMAP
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
}`,yb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mb=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Tb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Eb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ab=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Cb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Db=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Nb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ub=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ob=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ib=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hb=`#if defined( USE_POINTS_UV )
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
#endif`,Gb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yb=`#ifdef USE_MORPHTARGETS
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
#endif`,qb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$b=`#ifdef USE_NORMALMAP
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
#endif`,tA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,rA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,dA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,pA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,mA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,gA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vA=`#ifdef USE_SKINNING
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
#endif`,_A=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yA=`#ifdef USE_SKINNING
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
#endif`,xA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,SA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,MA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,TA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,EA=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bA=`#ifdef USE_TRANSMISSION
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
#endif`,AA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const DA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,NA=`uniform sampler2D t2D;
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
}`,UA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zA=`#include <common>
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
}`,BA=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,IA=`#define DISTANCE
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
}`,FA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,HA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VA=`uniform float scale;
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
}`,kA=`uniform vec3 diffuse;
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
}`,XA=`#include <common>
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
}`,WA=`uniform vec3 diffuse;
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
}`,YA=`#define LAMBERT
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
}`,qA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jA=`#define MATCAP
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
}`,ZA=`#define MATCAP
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
}`,KA=`#define NORMAL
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
}`,QA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,JA=`#define PHONG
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
}`,$A=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,t2=`#define STANDARD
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
}`,e2=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,n2=`#define TOON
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
}`,i2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,a2=`uniform float size;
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
}`,s2=`uniform vec3 diffuse;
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
}`,r2=`#include <common>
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
}`,o2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,l2=`uniform float rotation;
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
}`,c2=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:NE,alphahash_pars_fragment:UE,alphamap_fragment:PE,alphamap_pars_fragment:LE,alphatest_fragment:OE,alphatest_pars_fragment:zE,aomap_fragment:BE,aomap_pars_fragment:IE,batching_pars_vertex:FE,batching_vertex:HE,begin_vertex:GE,beginnormal_vertex:VE,bsdfs:kE,iridescence_fragment:XE,bumpmap_pars_fragment:WE,clipping_planes_fragment:YE,clipping_planes_pars_fragment:qE,clipping_planes_pars_vertex:jE,clipping_planes_vertex:ZE,color_fragment:KE,color_pars_fragment:QE,color_pars_vertex:JE,color_vertex:$E,common:tb,cube_uv_reflection_fragment:eb,defaultnormal_vertex:nb,displacementmap_pars_vertex:ib,displacementmap_vertex:ab,emissivemap_fragment:sb,emissivemap_pars_fragment:rb,colorspace_fragment:ob,colorspace_pars_fragment:lb,envmap_fragment:cb,envmap_common_pars_fragment:ub,envmap_pars_fragment:hb,envmap_pars_vertex:fb,envmap_physical_pars_fragment:Tb,envmap_vertex:db,fog_vertex:pb,fog_pars_vertex:mb,fog_fragment:gb,fog_pars_fragment:vb,gradientmap_pars_fragment:_b,lightmap_pars_fragment:yb,lights_lambert_fragment:xb,lights_lambert_pars_fragment:Sb,lights_pars_begin:Mb,lights_toon_fragment:Eb,lights_toon_pars_fragment:bb,lights_phong_fragment:Ab,lights_phong_pars_fragment:wb,lights_physical_fragment:Rb,lights_physical_pars_fragment:Cb,lights_fragment_begin:Db,lights_fragment_maps:Nb,lights_fragment_end:Ub,logdepthbuf_fragment:Pb,logdepthbuf_pars_fragment:Lb,logdepthbuf_pars_vertex:Ob,logdepthbuf_vertex:zb,map_fragment:Bb,map_pars_fragment:Ib,map_particle_fragment:Fb,map_particle_pars_fragment:Hb,metalnessmap_fragment:Gb,metalnessmap_pars_fragment:Vb,morphinstance_vertex:kb,morphcolor_vertex:Xb,morphnormal_vertex:Wb,morphtarget_pars_vertex:Yb,morphtarget_vertex:qb,normal_fragment_begin:jb,normal_fragment_maps:Zb,normal_pars_fragment:Kb,normal_pars_vertex:Qb,normal_vertex:Jb,normalmap_pars_fragment:$b,clearcoat_normal_fragment_begin:tA,clearcoat_normal_fragment_maps:eA,clearcoat_pars_fragment:nA,iridescence_pars_fragment:iA,opaque_fragment:aA,packing:sA,premultiplied_alpha_fragment:rA,project_vertex:oA,dithering_fragment:lA,dithering_pars_fragment:cA,roughnessmap_fragment:uA,roughnessmap_pars_fragment:hA,shadowmap_pars_fragment:fA,shadowmap_pars_vertex:dA,shadowmap_vertex:pA,shadowmask_pars_fragment:mA,skinbase_vertex:gA,skinning_pars_vertex:vA,skinning_vertex:_A,skinnormal_vertex:yA,specularmap_fragment:xA,specularmap_pars_fragment:SA,tonemapping_fragment:MA,tonemapping_pars_fragment:TA,transmission_fragment:EA,transmission_pars_fragment:bA,uv_pars_fragment:AA,uv_pars_vertex:wA,uv_vertex:RA,worldpos_vertex:CA,background_vert:DA,background_frag:NA,backgroundCube_vert:UA,backgroundCube_frag:PA,cube_vert:LA,cube_frag:OA,depth_vert:zA,depth_frag:BA,distanceRGBA_vert:IA,distanceRGBA_frag:FA,equirect_vert:HA,equirect_frag:GA,linedashed_vert:VA,linedashed_frag:kA,meshbasic_vert:XA,meshbasic_frag:WA,meshlambert_vert:YA,meshlambert_frag:qA,meshmatcap_vert:jA,meshmatcap_frag:ZA,meshnormal_vert:KA,meshnormal_frag:QA,meshphong_vert:JA,meshphong_frag:$A,meshphysical_vert:t2,meshphysical_frag:e2,meshtoon_vert:n2,meshtoon_frag:i2,points_vert:a2,points_frag:s2,shadow_vert:r2,shadow_frag:o2,sprite_vert:l2,sprite_frag:c2},jt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},Na={basic:{uniforms:ui([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:ui([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new ge(0)}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:ui([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:ui([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:ui([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new ge(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:ui([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:ui([jt.points,jt.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:ui([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:ui([jt.common,jt.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:ui([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:ui([jt.sprite,jt.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distanceRGBA:{uniforms:ui([jt.common,jt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distanceRGBA_vert,fragmentShader:Pe.distanceRGBA_frag},shadow:{uniforms:ui([jt.lights,jt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};Na.physical={uniforms:ui([Na.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};const dh={r:0,b:0,g:0},Rr=new ma,u2=new Ke;function h2(r,t,i,s,l,c,f){const d=new ge(0);let p=c===!0?0:1,m,v,g=null,_=0,y=null;function T(P){let w=P.isScene===!0?P.background:null;return w&&w.isTexture&&(w=(P.backgroundBlurriness>0?i:t).get(w)),w}function E(P){let w=!1;const b=T(P);b===null?x(d,p):b&&b.isColor&&(x(b,1),w=!0);const W=r.xr.getEnvironmentBlendMode();W==="additive"?s.buffers.color.setClear(0,0,0,1,f):W==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,f),(r.autoClear||w)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(P,w){const b=T(w);b&&(b.isCubeTexture||b.mapping===Uh)?(v===void 0&&(v=new qe(new ga(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:sl(Na.backgroundCube.uniforms),vertexShader:Na.backgroundCube.vertexShader,fragmentShader:Na.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(W,B,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Rr.copy(w.backgroundRotation),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),v.material.uniforms.envMap.value=b,v.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(u2.makeRotationFromEuler(Rr)),v.material.toneMapped=We.getTransfer(b.colorSpace)!==nn,(g!==b||_!==b.version||y!==r.toneMapping)&&(v.material.needsUpdate=!0,g=b,_=b.version,y=r.toneMapping),v.layers.enableAll(),P.unshift(v,v.geometry,v.material,0,0,null)):b&&b.isTexture&&(m===void 0&&(m=new qe(new zi(2,2),new Fe({name:"BackgroundMaterial",uniforms:sl(Na.background.uniforms),vertexShader:Na.background.vertexShader,fragmentShader:Na.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=b,m.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,m.material.toneMapped=We.getTransfer(b.colorSpace)!==nn,b.matrixAutoUpdate===!0&&b.updateMatrix(),m.material.uniforms.uvTransform.value.copy(b.matrix),(g!==b||_!==b.version||y!==r.toneMapping)&&(m.material.needsUpdate=!0,g=b,_=b.version,y=r.toneMapping),m.layers.enableAll(),P.unshift(m,m.geometry,m.material,0,0,null))}function x(P,w){P.getRGB(dh,Kx(r)),s.buffers.color.setClear(dh.r,dh.g,dh.b,w,f)}return{getClearColor:function(){return d},setClearColor:function(P,w=1){d.set(P),p=w,x(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(P){p=P,x(d,p)},render:E,addToRenderList:M}}function f2(r,t){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=_(null);let c=l,f=!1;function d(C,H,st,rt,pt){let ft=!1;const X=g(rt,st,H);c!==X&&(c=X,m(c.object)),ft=y(C,rt,st,pt),ft&&T(C,rt,st,pt),pt!==null&&t.update(pt,r.ELEMENT_ARRAY_BUFFER),(ft||f)&&(f=!1,b(C,H,st,rt),pt!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(pt).buffer))}function p(){return r.createVertexArray()}function m(C){return r.bindVertexArray(C)}function v(C){return r.deleteVertexArray(C)}function g(C,H,st){const rt=st.wireframe===!0;let pt=s[C.id];pt===void 0&&(pt={},s[C.id]=pt);let ft=pt[H.id];ft===void 0&&(ft={},pt[H.id]=ft);let X=ft[rt];return X===void 0&&(X=_(p()),ft[rt]=X),X}function _(C){const H=[],st=[],rt=[];for(let pt=0;pt<i;pt++)H[pt]=0,st[pt]=0,rt[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:st,attributeDivisors:rt,object:C,attributes:{},index:null}}function y(C,H,st,rt){const pt=c.attributes,ft=H.attributes;let X=0;const nt=st.getAttributes();for(const Z in nt)if(nt[Z].location>=0){const $=pt[Z];let _t=ft[Z];if(_t===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(_t=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(_t=C.instanceColor)),$===void 0||$.attribute!==_t||_t&&$.data!==_t.data)return!0;X++}return c.attributesNum!==X||c.index!==rt}function T(C,H,st,rt){const pt={},ft=H.attributes;let X=0;const nt=st.getAttributes();for(const Z in nt)if(nt[Z].location>=0){let $=ft[Z];$===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&($=C.instanceColor));const _t={};_t.attribute=$,$&&$.data&&(_t.data=$.data),pt[Z]=_t,X++}c.attributes=pt,c.attributesNum=X,c.index=rt}function E(){const C=c.newAttributes;for(let H=0,st=C.length;H<st;H++)C[H]=0}function M(C){x(C,0)}function x(C,H){const st=c.newAttributes,rt=c.enabledAttributes,pt=c.attributeDivisors;st[C]=1,rt[C]===0&&(r.enableVertexAttribArray(C),rt[C]=1),pt[C]!==H&&(r.vertexAttribDivisor(C,H),pt[C]=H)}function P(){const C=c.newAttributes,H=c.enabledAttributes;for(let st=0,rt=H.length;st<rt;st++)H[st]!==C[st]&&(r.disableVertexAttribArray(st),H[st]=0)}function w(C,H,st,rt,pt,ft,X){X===!0?r.vertexAttribIPointer(C,H,st,pt,ft):r.vertexAttribPointer(C,H,st,rt,pt,ft)}function b(C,H,st,rt){E();const pt=rt.attributes,ft=st.getAttributes(),X=H.defaultAttributeValues;for(const nt in ft){const Z=ft[nt];if(Z.location>=0){let G=pt[nt];if(G===void 0&&(nt==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),nt==="instanceColor"&&C.instanceColor&&(G=C.instanceColor)),G!==void 0){const $=G.normalized,_t=G.itemSize,wt=t.get(G);if(wt===void 0)continue;const It=wt.buffer,U=wt.type,Y=wt.bytesPerElement,ht=U===r.INT||U===r.UNSIGNED_INT||G.gpuType===Bm;if(G.isInterleavedBufferAttribute){const ct=G.data,yt=ct.stride,Rt=G.offset;if(ct.isInstancedInterleavedBuffer){for(let dt=0;dt<Z.locationSize;dt++)x(Z.location+dt,ct.meshPerAttribute);C.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let dt=0;dt<Z.locationSize;dt++)M(Z.location+dt);r.bindBuffer(r.ARRAY_BUFFER,It);for(let dt=0;dt<Z.locationSize;dt++)w(Z.location+dt,_t/Z.locationSize,U,$,yt*Y,(Rt+_t/Z.locationSize*dt)*Y,ht)}else{if(G.isInstancedBufferAttribute){for(let ct=0;ct<Z.locationSize;ct++)x(Z.location+ct,G.meshPerAttribute);C.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ct=0;ct<Z.locationSize;ct++)M(Z.location+ct);r.bindBuffer(r.ARRAY_BUFFER,It);for(let ct=0;ct<Z.locationSize;ct++)w(Z.location+ct,_t/Z.locationSize,U,$,_t*Y,_t/Z.locationSize*ct*Y,ht)}}else if(X!==void 0){const $=X[nt];if($!==void 0)switch($.length){case 2:r.vertexAttrib2fv(Z.location,$);break;case 3:r.vertexAttrib3fv(Z.location,$);break;case 4:r.vertexAttrib4fv(Z.location,$);break;default:r.vertexAttrib1fv(Z.location,$)}}}}P()}function W(){z();for(const C in s){const H=s[C];for(const st in H){const rt=H[st];for(const pt in rt)v(rt[pt].object),delete rt[pt];delete H[st]}delete s[C]}}function B(C){if(s[C.id]===void 0)return;const H=s[C.id];for(const st in H){const rt=H[st];for(const pt in rt)v(rt[pt].object),delete rt[pt];delete H[st]}delete s[C.id]}function L(C){for(const H in s){const st=s[H];if(st[C.id]===void 0)continue;const rt=st[C.id];for(const pt in rt)v(rt[pt].object),delete rt[pt];delete st[C.id]}}function z(){D(),f=!0,c!==l&&(c=l,m(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:z,resetDefaultState:D,dispose:W,releaseStatesOfGeometry:B,releaseStatesOfProgram:L,initAttributes:E,enableAttribute:M,disableUnusedAttributes:P}}function d2(r,t,i){let s;function l(m){s=m}function c(m,v){r.drawArrays(s,m,v),i.update(v,s,1)}function f(m,v,g){g!==0&&(r.drawArraysInstanced(s,m,v,g),i.update(v,s,g))}function d(m,v,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,v,0,g);let y=0;for(let T=0;T<g;T++)y+=v[T];i.update(y,s,1)}function p(m,v,g,_){if(g===0)return;const y=t.get("WEBGL_multi_draw");if(y===null)for(let T=0;T<m.length;T++)f(m[T],v[T],_[T]);else{y.multiDrawArraysInstancedWEBGL(s,m,0,v,0,_,0,g);let T=0;for(let E=0;E<g;E++)T+=v[E]*_[E];i.update(T,s,1)}}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function p2(r,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");l=r.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(L){return!(L!==fa&&s.convert(L)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(L){const z=L===da&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==rs&&s.convert(L)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ua&&!z)}function p(L){if(L==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=p(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const g=i.logarithmicDepthBuffer===!0,_=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),y=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_TEXTURE_SIZE),M=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),P=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),W=T>0,B=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:_,maxTextures:y,maxVertexTextures:T,maxTextureSize:E,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:P,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:W,maxSamples:B}}function m2(r){const t=this;let i=null,s=0,l=!1,c=!1;const f=new ts,d=new De,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const y=g.length!==0||_||s!==0||l;return l=_,s=g.length,y},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,_){i=v(g,_,0)},this.setState=function(g,_,y){const T=g.clippingPlanes,E=g.clipIntersection,M=g.clipShadows,x=r.get(g);if(!l||T===null||T.length===0||c&&!M)c?v(null):m();else{const P=c?0:s,w=P*4;let b=x.clippingState||null;p.value=b,b=v(T,_,w,y);for(let W=0;W!==w;++W)b[W]=i[W];x.clippingState=b,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=P}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function v(g,_,y,T){const E=g!==null?g.length:0;let M=null;if(E!==0){if(M=p.value,T!==!0||M===null){const x=y+E*4,P=_.matrixWorldInverse;d.getNormalMatrix(P),(M===null||M.length<x)&&(M=new Float32Array(x));for(let w=0,b=y;w!==E;++w,b+=4)f.copy(g[w]).applyMatrix4(P,d),f.normal.toArray(M,b),M[b+3]=f.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,M}}function g2(r){let t=new WeakMap;function i(f,d){return d===tm?f.mapping=el:d===em&&(f.mapping=nl),f}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===tm||d===em)if(t.has(f)){const p=t.get(f).texture;return i(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const m=new wE(p.height);return m.fromEquirectangularTexture(r,f),t.set(f,m),f.addEventListener("dispose",l),i(m.texture,f.mapping)}else return null}}return f}function l(f){const d=f.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(){t=new WeakMap}return{get:s,dispose:c}}class qm extends Qx{constructor(t=-1,i=1,s=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,f=s+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,f=c+m*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,f,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const jo=4,Py=[.125,.215,.35,.446,.526,.582],Ur=20,Up=new qm,Ly=new ge;let Pp=null,Lp=0,Op=0,zp=!1;const Dr=(1+Math.sqrt(5))/2,Go=1/Dr,Oy=[new I(-Dr,Go,0),new I(Dr,Go,0),new I(-Go,0,Dr),new I(Go,0,Dr),new I(0,Dr,-Go),new I(0,Dr,Go),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Dm{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,l=100){Pp=this._renderer.getRenderTarget(),Lp=this._renderer.getActiveCubeFace(),Op=this._renderer.getActiveMipmapLevel(),zp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,s,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=By(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pp,Lp,Op),this._renderer.xr.enabled=zp,t.scissorTest=!1,ph(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===el||t.mapping===nl?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pp=this._renderer.getRenderTarget(),Lp=this._renderer.getActiveCubeFace(),Op=this._renderer.getActiveMipmapLevel(),zp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ji,minFilter:Ji,generateMipmaps:!1,type:da,format:fa,colorSpace:ll,depthBuffer:!1},l=zy(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zy(t,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v2(c)),this._blurMaterial=_2(c,t,i)}return l}_compileMaterial(t){const i=new qe(this._lodPlanes[0],t);this._renderer.compile(i,Up)}_sceneToCubeUV(t,i,s,l){const d=new Pi(90,1,i,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,_=v.toneMapping;v.getClearColor(Ly),v.toneMapping=Zs,v.autoClear=!1;const y=new ns({name:"PMREM.Background",side:hi,depthWrite:!1,depthTest:!1}),T=new qe(new ga,y);let E=!1;const M=t.background;M?M.isColor&&(y.color.copy(M),t.background=null,E=!0):(y.color.copy(Ly),E=!0);for(let x=0;x<6;x++){const P=x%3;P===0?(d.up.set(0,p[x],0),d.lookAt(m[x],0,0)):P===1?(d.up.set(0,0,p[x]),d.lookAt(0,m[x],0)):(d.up.set(0,p[x],0),d.lookAt(0,0,m[x]));const w=this._cubeSize;ph(l,P*w,x>2?w:0,w,w),v.setRenderTarget(l),E&&v.render(T,d),v.render(t,d)}T.geometry.dispose(),T.material.dispose(),v.toneMapping=_,v.autoClear=g,t.background=M}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===el||t.mapping===nl;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iy()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=By());const c=l?this._cubemapMaterial:this._equirectMaterial,f=new qe(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=t;const p=this._cubeSize;ph(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(f,Up)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const f=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=Oy[(l-c-1)%Oy.length];this._blur(t,c-1,c,f,d)}i.autoClear=s}_blur(t,i,s,l,c){const f=this._pingPongRenderTarget;this._halfBlur(t,f,i,s,l,"latitudinal",c),this._halfBlur(f,t,s,s,l,"longitudinal",c)}_halfBlur(t,i,s,l,c,f,d){const p=this._renderer,m=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,g=new qe(this._lodPlanes[l],m),_=m.uniforms,y=this._sizeLods[s]-1,T=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*Ur-1),E=c/T,M=isFinite(c)?1+Math.floor(v*E):Ur;M>Ur&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Ur}`);const x=[];let P=0;for(let L=0;L<Ur;++L){const z=L/E,D=Math.exp(-z*z/2);x.push(D),L===0?P+=D:L<M&&(P+=2*D)}for(let L=0;L<x.length;L++)x[L]=x[L]/P;_.envMap.value=t.texture,_.samples.value=M,_.weights.value=x,_.latitudinal.value=f==="latitudinal",d&&(_.poleAxis.value=d);const{_lodMax:w}=this;_.dTheta.value=T,_.mipInt.value=w-s;const b=this._sizeLods[l],W=3*b*(l>w-jo?l-w+jo:0),B=4*(this._cubeSize-b);ph(i,W,B,3*b,2*b),p.setRenderTarget(i),p.render(g,Up)}}function v2(r){const t=[],i=[],s=[];let l=r;const c=r-jo+1+Py.length;for(let f=0;f<c;f++){const d=Math.pow(2,l);i.push(d);let p=1/d;f>r-jo?p=Py[f-r+jo-1]:f===0&&(p=0),s.push(p);const m=1/(d-2),v=-m,g=1+m,_=[v,v,g,v,g,g,v,v,g,g,v,g],y=6,T=6,E=3,M=2,x=1,P=new Float32Array(E*T*y),w=new Float32Array(M*T*y),b=new Float32Array(x*T*y);for(let B=0;B<y;B++){const L=B%3*2/3-1,z=B>2?0:-1,D=[L,z,0,L+2/3,z,0,L+2/3,z+1,0,L,z,0,L+2/3,z+1,0,L,z+1,0];P.set(D,E*T*B),w.set(_,M*T*B);const C=[B,B,B,B,B,B];b.set(C,x*T*B)}const W=new ln;W.setAttribute("position",new Wt(P,E)),W.setAttribute("uv",new Wt(w,M)),W.setAttribute("faceIndex",new Wt(b,x)),t.push(W),l>jo&&l--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function zy(r,t,i){const s=new Oi(r,t,i);return s.texture.mapping=Uh,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function ph(r,t,i,s,l){r.viewport.set(t,i,s,l),r.scissor.set(t,i,s,l)}function _2(r,t,i){const s=new Float32Array(Ur),l=new I(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:jm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function By(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Iy(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function jm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function y2(r){let t=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,m=p===tm||p===em,v=p===el||p===nl;if(m||v){let g=t.get(d);const _=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return i===null&&(i=new Dm(r)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const y=d.image;return m&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Dm(r)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function l(d){let p=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function x2(r){const t={};function i(s){if(t[s]!==void 0)return t[s];let l;switch(s){case"WEBGL_depth_texture":l=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=r.getExtension(s)}return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&mc("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function S2(r,t,i,s){const l={},c=new WeakMap;function f(g){const _=g.target;_.index!==null&&t.remove(_.index);for(const T in _.attributes)t.remove(_.attributes[T]);for(const T in _.morphAttributes){const E=_.morphAttributes[T];for(let M=0,x=E.length;M<x;M++)t.remove(E[M])}_.removeEventListener("dispose",f),delete l[_.id];const y=c.get(_);y&&(t.remove(y),c.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function d(g,_){return l[_.id]===!0||(_.addEventListener("dispose",f),l[_.id]=!0,i.memory.geometries++),_}function p(g){const _=g.attributes;for(const T in _)t.update(_[T],r.ARRAY_BUFFER);const y=g.morphAttributes;for(const T in y){const E=y[T];for(let M=0,x=E.length;M<x;M++)t.update(E[M],r.ARRAY_BUFFER)}}function m(g){const _=[],y=g.index,T=g.attributes.position;let E=0;if(y!==null){const P=y.array;E=y.version;for(let w=0,b=P.length;w<b;w+=3){const W=P[w+0],B=P[w+1],L=P[w+2];_.push(W,B,B,L,L,W)}}else if(T!==void 0){const P=T.array;E=T.version;for(let w=0,b=P.length/3-1;w<b;w+=3){const W=w+0,B=w+1,L=w+2;_.push(W,B,B,L,L,W)}}else return;const M=new(Xx(_)?Zx:jx)(_,1);M.version=E;const x=c.get(g);x&&t.remove(x),c.set(g,M)}function v(g){const _=c.get(g);if(_){const y=g.index;y!==null&&_.version<y.version&&m(g)}else m(g);return c.get(g)}return{get:d,update:p,getWireframeAttribute:v}}function M2(r,t,i){let s;function l(_){s=_}let c,f;function d(_){c=_.type,f=_.bytesPerElement}function p(_,y){r.drawElements(s,y,c,_*f),i.update(y,s,1)}function m(_,y,T){T!==0&&(r.drawElementsInstanced(s,y,c,_*f,T),i.update(y,s,T))}function v(_,y,T){if(T===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,y,0,c,_,0,T);let M=0;for(let x=0;x<T;x++)M+=y[x];i.update(M,s,1)}function g(_,y,T,E){if(T===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<_.length;x++)m(_[x]/f,y[x],E[x]);else{M.multiDrawElementsInstancedWEBGL(s,y,0,c,_,0,E,0,T);let x=0;for(let P=0;P<T;P++)x+=y[P]*E[P];i.update(x,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=g}function T2(r){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,f,d){switch(i.calls++,f){case r.TRIANGLES:i.triangles+=d*(c/3);break;case r.LINES:i.lines+=d*(c/2);break;case r.LINE_STRIP:i.lines+=d*(c-1);break;case r.LINE_LOOP:i.lines+=d*c;break;case r.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function E2(r,t,i){const s=new WeakMap,l=new Tn;function c(f,d,p){const m=f.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=v!==void 0?v.length:0;let _=s.get(d);if(_===void 0||_.count!==g){let C=function(){z.dispose(),s.delete(d),d.removeEventListener("dispose",C)};var y=C;_!==void 0&&_.texture.dispose();const T=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],w=d.morphAttributes.color||[];let b=0;T===!0&&(b=1),E===!0&&(b=2),M===!0&&(b=3);let W=d.attributes.position.count*b,B=1;W>t.maxTextureSize&&(B=Math.ceil(W/t.maxTextureSize),W=t.maxTextureSize);const L=new Float32Array(W*B*4*g),z=new Yx(L,W,B,g);z.type=Ua,z.needsUpdate=!0;const D=b*4;for(let H=0;H<g;H++){const st=x[H],rt=P[H],pt=w[H],ft=W*B*4*H;for(let X=0;X<st.count;X++){const nt=X*D;T===!0&&(l.fromBufferAttribute(st,X),L[ft+nt+0]=l.x,L[ft+nt+1]=l.y,L[ft+nt+2]=l.z,L[ft+nt+3]=0),E===!0&&(l.fromBufferAttribute(rt,X),L[ft+nt+4]=l.x,L[ft+nt+5]=l.y,L[ft+nt+6]=l.z,L[ft+nt+7]=0),M===!0&&(l.fromBufferAttribute(pt,X),L[ft+nt+8]=l.x,L[ft+nt+9]=l.y,L[ft+nt+10]=l.z,L[ft+nt+11]=pt.itemSize===4?l.w:1)}}_={count:g,texture:z,size:new Xt(W,B)},s.set(d,_),d.addEventListener("dispose",C)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",f.morphTexture,i);else{let T=0;for(let M=0;M<m.length;M++)T+=m[M];const E=d.morphTargetsRelative?1:1-T;p.getUniforms().setValue(r,"morphTargetBaseInfluence",E),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",_.texture,i),p.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}return{update:c}}function b2(r,t,i,s){let l=new WeakMap;function c(p){const m=s.render.frame,v=p.geometry,g=t.get(p,v);if(l.get(g)!==m&&(t.update(g),l.set(g,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,r.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const _=p.skeleton;l.get(_)!==m&&(_.update(),l.set(_,m))}return g}function f(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:f}}class tS extends fi{constructor(t,i,s,l,c,f,d,p,m,v=Jo){if(v!==Jo&&v!==al)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===Jo&&(s=Br),s===void 0&&v===al&&(s=il),super(null,l,c,f,d,p,v,s,m),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=d!==void 0?d:Li,this.minFilter=p!==void 0?p:Li,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const eS=new fi,Fy=new tS(1,1),nS=new Yx,iS=new fE,aS=new Jx,Hy=[],Gy=[],Vy=new Float32Array(16),ky=new Float32Array(9),Xy=new Float32Array(4);function hl(r,t,i){const s=r[0];if(s<=0||s>0)return r;const l=t*i;let c=Hy[l];if(c===void 0&&(c=new Float32Array(l),Hy[l]=c),t!==0){s.toArray(c,0);for(let f=1,d=0;f!==t;++f)d+=i,r[f].toArray(c,d)}return c}function zn(r,t){if(r.length!==t.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==t[i])return!1;return!0}function Bn(r,t){for(let i=0,s=t.length;i<s;i++)r[i]=t[i]}function Oh(r,t){let i=Gy[t];i===void 0&&(i=new Int32Array(t),Gy[t]=i);for(let s=0;s!==t;++s)i[s]=r.allocateTextureUnit();return i}function A2(r,t){const i=this.cache;i[0]!==t&&(r.uniform1f(this.addr,t),i[0]=t)}function w2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(zn(i,t))return;r.uniform2fv(this.addr,t),Bn(i,t)}}function R2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(zn(i,t))return;r.uniform3fv(this.addr,t),Bn(i,t)}}function C2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(zn(i,t))return;r.uniform4fv(this.addr,t),Bn(i,t)}}function D2(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(zn(i,t))return;r.uniformMatrix2fv(this.addr,!1,t),Bn(i,t)}else{if(zn(i,s))return;Xy.set(s),r.uniformMatrix2fv(this.addr,!1,Xy),Bn(i,s)}}function N2(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(zn(i,t))return;r.uniformMatrix3fv(this.addr,!1,t),Bn(i,t)}else{if(zn(i,s))return;ky.set(s),r.uniformMatrix3fv(this.addr,!1,ky),Bn(i,s)}}function U2(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(zn(i,t))return;r.uniformMatrix4fv(this.addr,!1,t),Bn(i,t)}else{if(zn(i,s))return;Vy.set(s),r.uniformMatrix4fv(this.addr,!1,Vy),Bn(i,s)}}function P2(r,t){const i=this.cache;i[0]!==t&&(r.uniform1i(this.addr,t),i[0]=t)}function L2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(zn(i,t))return;r.uniform2iv(this.addr,t),Bn(i,t)}}function O2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(zn(i,t))return;r.uniform3iv(this.addr,t),Bn(i,t)}}function z2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(zn(i,t))return;r.uniform4iv(this.addr,t),Bn(i,t)}}function B2(r,t){const i=this.cache;i[0]!==t&&(r.uniform1ui(this.addr,t),i[0]=t)}function I2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(zn(i,t))return;r.uniform2uiv(this.addr,t),Bn(i,t)}}function F2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(zn(i,t))return;r.uniform3uiv(this.addr,t),Bn(i,t)}}function H2(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(zn(i,t))return;r.uniform4uiv(this.addr,t),Bn(i,t)}}function G2(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?(Fy.compareFunction=kx,c=Fy):c=eS,i.setTexture2D(t||c,l)}function V2(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||iS,l)}function k2(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||aS,l)}function X2(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||nS,l)}function W2(r){switch(r){case 5126:return A2;case 35664:return w2;case 35665:return R2;case 35666:return C2;case 35674:return D2;case 35675:return N2;case 35676:return U2;case 5124:case 35670:return P2;case 35667:case 35671:return L2;case 35668:case 35672:return O2;case 35669:case 35673:return z2;case 5125:return B2;case 36294:return I2;case 36295:return F2;case 36296:return H2;case 35678:case 36198:case 36298:case 36306:case 35682:return G2;case 35679:case 36299:case 36307:return V2;case 35680:case 36300:case 36308:case 36293:return k2;case 36289:case 36303:case 36311:case 36292:return X2}}function Y2(r,t){r.uniform1fv(this.addr,t)}function q2(r,t){const i=hl(t,this.size,2);r.uniform2fv(this.addr,i)}function j2(r,t){const i=hl(t,this.size,3);r.uniform3fv(this.addr,i)}function Z2(r,t){const i=hl(t,this.size,4);r.uniform4fv(this.addr,i)}function K2(r,t){const i=hl(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function Q2(r,t){const i=hl(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function J2(r,t){const i=hl(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function $2(r,t){r.uniform1iv(this.addr,t)}function tw(r,t){r.uniform2iv(this.addr,t)}function ew(r,t){r.uniform3iv(this.addr,t)}function nw(r,t){r.uniform4iv(this.addr,t)}function iw(r,t){r.uniform1uiv(this.addr,t)}function aw(r,t){r.uniform2uiv(this.addr,t)}function sw(r,t){r.uniform3uiv(this.addr,t)}function rw(r,t){r.uniform4uiv(this.addr,t)}function ow(r,t,i){const s=this.cache,l=t.length,c=Oh(i,l);zn(s,c)||(r.uniform1iv(this.addr,c),Bn(s,c));for(let f=0;f!==l;++f)i.setTexture2D(t[f]||eS,c[f])}function lw(r,t,i){const s=this.cache,l=t.length,c=Oh(i,l);zn(s,c)||(r.uniform1iv(this.addr,c),Bn(s,c));for(let f=0;f!==l;++f)i.setTexture3D(t[f]||iS,c[f])}function cw(r,t,i){const s=this.cache,l=t.length,c=Oh(i,l);zn(s,c)||(r.uniform1iv(this.addr,c),Bn(s,c));for(let f=0;f!==l;++f)i.setTextureCube(t[f]||aS,c[f])}function uw(r,t,i){const s=this.cache,l=t.length,c=Oh(i,l);zn(s,c)||(r.uniform1iv(this.addr,c),Bn(s,c));for(let f=0;f!==l;++f)i.setTexture2DArray(t[f]||nS,c[f])}function hw(r){switch(r){case 5126:return Y2;case 35664:return q2;case 35665:return j2;case 35666:return Z2;case 35674:return K2;case 35675:return Q2;case 35676:return J2;case 5124:case 35670:return $2;case 35667:case 35671:return tw;case 35668:case 35672:return ew;case 35669:case 35673:return nw;case 5125:return iw;case 36294:return aw;case 36295:return sw;case 36296:return rw;case 35678:case 36198:case 36298:case 36306:case 35682:return ow;case 35679:case 36299:case 36307:return lw;case 35680:case 36300:case 36308:case 36293:return cw;case 36289:case 36303:case 36311:case 36292:return uw}}class fw{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=W2(i.type)}}class dw{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=hw(i.type)}}class pw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const d=l[c];d.setValue(t,i[d.id],s)}}}const Bp=/(\w+)(\])?(\[|\.)?/g;function Wy(r,t){r.seq.push(t),r.map[t.id]=t}function mw(r,t,i){const s=r.name,l=s.length;for(Bp.lastIndex=0;;){const c=Bp.exec(s),f=Bp.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&f+2===l){Wy(i,m===void 0?new fw(d,r,t):new dw(d,r,t));break}else{let g=i.map[d];g===void 0&&(g=new pw(d),Wy(i,g)),i=g}}}class Ah{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=t.getActiveUniform(i,l),f=t.getUniformLocation(i,c.name);mw(c,f,this)}}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,f=i.length;c!==f;++c){const d=i[c],p=s[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const f=t[l];f.id in i&&s.push(f)}return s}}function Yy(r,t,i){const s=r.createShader(t);return r.shaderSource(s,i),r.compileShader(s),s}const gw=37297;let vw=0;function _w(r,t){const i=r.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let f=l;f<c;f++){const d=f+1;s.push(`${d===t?">":" "} ${d}: ${i[f]}`)}return s.join(`
`)}const qy=new De;function yw(r){We._getMatrix(qy,We.workingColorSpace,r);const t=`mat3( ${qy.elements.map(i=>i.toFixed(4))} )`;switch(We.getTransfer(r)){case Ph:return[t,"LinearTransferOETF"];case nn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function jy(r,t,i){const s=r.getShaderParameter(t,r.COMPILE_STATUS),l=r.getShaderInfoLog(t).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const f=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+_w(r.getShaderSource(t),f)}else return l}function xw(r,t){const i=yw(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Sw(r,t){let i;switch(t){case wx:i="Linear";break;case Rx:i="Reinhard";break;case Cx:i="Cineon";break;case zm:i="ACESFilmic";break;case Dx:i="AgX";break;case Nx:i="Neutral";break;case DT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const mh=new I;function Mw(){We.getLuminanceCoefficients(mh);const r=mh.x.toFixed(4),t=mh.y.toFixed(4),i=mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gc).join(`
`)}function Ew(r){const t=[];for(const i in r){const s=r[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function bw(r,t){const i={},s=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=r.getActiveAttrib(t,l),f=c.name;let d=1;c.type===r.FLOAT_MAT2&&(d=2),c.type===r.FLOAT_MAT3&&(d=3),c.type===r.FLOAT_MAT4&&(d=4),i[f]={type:c.type,location:r.getAttribLocation(t,f),locationSize:d}}return i}function gc(r){return r!==""}function Zy(r,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ky(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Aw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nm(r){return r.replace(Aw,Rw)}const ww=new Map;function Rw(r,t){let i=Pe[t];if(i===void 0){const s=ww.get(t);if(s!==void 0)i=Pe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return Nm(i)}const Cw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qy(r){return r.replace(Cw,Dw)}function Dw(r,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Jy(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Nw(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===bx?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===cT?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===$a&&(t="SHADOWMAP_TYPE_VSM"),t}function Uw(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case el:case nl:t="ENVMAP_TYPE_CUBE";break;case Uh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pw(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case nl:t="ENVMAP_MODE_REFRACTION";break}return t}function Lw(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ax:t="ENVMAP_BLENDING_MULTIPLY";break;case RT:t="ENVMAP_BLENDING_MIX";break;case CT:t="ENVMAP_BLENDING_ADD";break}return t}function Ow(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function zw(r,t,i,s){const l=r.getContext(),c=i.defines;let f=i.vertexShader,d=i.fragmentShader;const p=Nw(i),m=Uw(i),v=Pw(i),g=Lw(i),_=Ow(i),y=Tw(i),T=Ew(c),E=l.createProgram();let M,x,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(gc).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(gc).join(`
`),x.length>0&&(x+=`
`)):(M=[Jy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gc).join(`
`),x=[Jy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Zs?"#define TONE_MAPPING":"",i.toneMapping!==Zs?Pe.tonemapping_pars_fragment:"",i.toneMapping!==Zs?Sw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,xw("linearToOutputTexel",i.outputColorSpace),Mw(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(gc).join(`
`)),f=Nm(f),f=Zy(f,i),f=Ky(f,i),d=Nm(d),d=Zy(d,i),d=Ky(d,i),f=Qy(f),d=Qy(d),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===hy?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===hy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const w=P+M+f,b=P+x+d,W=Yy(l,l.VERTEX_SHADER,w),B=Yy(l,l.FRAGMENT_SHADER,b);l.attachShader(E,W),l.attachShader(E,B),i.index0AttributeName!==void 0?l.bindAttribLocation(E,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(E,0,"position"),l.linkProgram(E);function L(H){if(r.debug.checkShaderErrors){const st=l.getProgramInfoLog(E).trim(),rt=l.getShaderInfoLog(W).trim(),pt=l.getShaderInfoLog(B).trim();let ft=!0,X=!0;if(l.getProgramParameter(E,l.LINK_STATUS)===!1)if(ft=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,E,W,B);else{const nt=jy(l,W,"vertex"),Z=jy(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(E,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+st+`
`+nt+`
`+Z)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(rt===""||pt==="")&&(X=!1);X&&(H.diagnostics={runnable:ft,programLog:st,vertexShader:{log:rt,prefix:M},fragmentShader:{log:pt,prefix:x}})}l.deleteShader(W),l.deleteShader(B),z=new Ah(l,E),D=bw(l,E)}let z;this.getUniforms=function(){return z===void 0&&L(this),z};let D;this.getAttributes=function(){return D===void 0&&L(this),D};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(E,gw)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(E),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=vw++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=W,this.fragmentShader=B,this}let Bw=0;class Iw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),f=this._getShaderCacheForMaterial(t);return f.has(l)===!1&&(f.add(l),l.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new Fw(t),i.set(t,s)),s}}class Fw{constructor(t){this.id=Bw++,this.code=t,this.usedTimes=0}}function Hw(r,t,i,s,l,c,f){const d=new Wm,p=new Iw,m=new Set,v=[],g=l.logarithmicDepthBuffer,_=l.vertexTextures;let y=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(D){return m.add(D),D===0?"uv":`uv${D}`}function M(D,C,H,st,rt){const pt=st.fog,ft=rt.geometry,X=D.isMeshStandardMaterial?st.environment:null,nt=(D.isMeshStandardMaterial?i:t).get(D.envMap||X),Z=nt&&nt.mapping===Uh?nt.image.height:null,G=T[D.type];D.precision!==null&&(y=l.getMaxPrecision(D.precision),y!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",y,"instead."));const $=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,_t=$!==void 0?$.length:0;let wt=0;ft.morphAttributes.position!==void 0&&(wt=1),ft.morphAttributes.normal!==void 0&&(wt=2),ft.morphAttributes.color!==void 0&&(wt=3);let It,U,Y,ht;if(G){const Ee=Na[G];It=Ee.vertexShader,U=Ee.fragmentShader}else It=D.vertexShader,U=D.fragmentShader,p.update(D),Y=p.getVertexShaderID(D),ht=p.getFragmentShaderID(D);const ct=r.getRenderTarget(),yt=r.state.buffers.depth.getReversed(),Rt=rt.isInstancedMesh===!0,dt=rt.isBatchedMesh===!0,gt=!!D.map,Nt=!!D.matcap,pe=!!nt,Q=!!D.aoMap,Bt=!!D.lightMap,Gt=!!D.bumpMap,re=!!D.normalMap,zt=!!D.displacementMap,ve=!!D.emissiveMap,ee=!!D.metalnessMap,O=!!D.roughnessMap,N=D.anisotropy>0,V=D.clearcoat>0,Et=D.dispersion>0,Ct=D.iridescence>0,Mt=D.sheen>0,ie=D.transmission>0,Vt=N&&!!D.anisotropyMap,Yt=V&&!!D.clearcoatMap,Ne=V&&!!D.clearcoatNormalMap,Pt=V&&!!D.clearcoatRoughnessMap,Jt=Ct&&!!D.iridescenceMap,le=Ct&&!!D.iridescenceThicknessMap,fe=Mt&&!!D.sheenColorMap,ne=Mt&&!!D.sheenRoughnessMap,Re=!!D.specularMap,Se=!!D.specularColorMap,je=!!D.specularIntensityMap,K=ie&&!!D.transmissionMap,kt=ie&&!!D.thicknessMap,mt=!!D.gradientMap,bt=!!D.alphaMap,Ht=D.alphaTest>0,qt=!!D.alphaHash,_e=!!D.extensions;let ze=Zs;D.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ze=r.toneMapping);const vn={shaderID:G,shaderType:D.type,shaderName:D.name,vertexShader:It,fragmentShader:U,defines:D.defines,customVertexShaderID:Y,customFragmentShaderID:ht,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:y,batching:dt,batchingColor:dt&&rt._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&rt.instanceColor!==null,instancingMorph:Rt&&rt.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ct===null?r.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ll,alphaToCoverage:!!D.alphaToCoverage,map:gt,matcap:Nt,envMap:pe,envMapMode:pe&&nt.mapping,envMapCubeUVHeight:Z,aoMap:Q,lightMap:Bt,bumpMap:Gt,normalMap:re,displacementMap:_&&zt,emissiveMap:ve,normalMapObjectSpace:re&&D.normalMapType===LT,normalMapTangentSpace:re&&D.normalMapType===Vx,metalnessMap:ee,roughnessMap:O,anisotropy:N,anisotropyMap:Vt,clearcoat:V,clearcoatMap:Yt,clearcoatNormalMap:Ne,clearcoatRoughnessMap:Pt,dispersion:Et,iridescence:Ct,iridescenceMap:Jt,iridescenceThicknessMap:le,sheen:Mt,sheenColorMap:fe,sheenRoughnessMap:ne,specularMap:Re,specularColorMap:Se,specularIntensityMap:je,transmission:ie,transmissionMap:K,thicknessMap:kt,gradientMap:mt,opaque:D.transparent===!1&&D.blending===zr&&D.alphaToCoverage===!1,alphaMap:bt,alphaTest:Ht,alphaHash:qt,combine:D.combine,mapUv:gt&&E(D.map.channel),aoMapUv:Q&&E(D.aoMap.channel),lightMapUv:Bt&&E(D.lightMap.channel),bumpMapUv:Gt&&E(D.bumpMap.channel),normalMapUv:re&&E(D.normalMap.channel),displacementMapUv:zt&&E(D.displacementMap.channel),emissiveMapUv:ve&&E(D.emissiveMap.channel),metalnessMapUv:ee&&E(D.metalnessMap.channel),roughnessMapUv:O&&E(D.roughnessMap.channel),anisotropyMapUv:Vt&&E(D.anisotropyMap.channel),clearcoatMapUv:Yt&&E(D.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&E(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&E(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&E(D.iridescenceMap.channel),iridescenceThicknessMapUv:le&&E(D.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&E(D.sheenColorMap.channel),sheenRoughnessMapUv:ne&&E(D.sheenRoughnessMap.channel),specularMapUv:Re&&E(D.specularMap.channel),specularColorMapUv:Se&&E(D.specularColorMap.channel),specularIntensityMapUv:je&&E(D.specularIntensityMap.channel),transmissionMapUv:K&&E(D.transmissionMap.channel),thicknessMapUv:kt&&E(D.thicknessMap.channel),alphaMapUv:bt&&E(D.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(re||N),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:rt.isPoints===!0&&!!ft.attributes.uv&&(gt||bt),fog:!!pt,useFog:D.fog===!0,fogExp2:!!pt&&pt.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:yt,skinning:rt.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:wt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:D.dithering,shadowMapEnabled:r.shadowMap.enabled&&H.length>0,shadowMapType:r.shadowMap.type,toneMapping:ze,decodeVideoTexture:gt&&D.map.isVideoTexture===!0&&We.getTransfer(D.map.colorSpace)===nn,decodeVideoTextureEmissive:ve&&D.emissiveMap.isVideoTexture===!0&&We.getTransfer(D.emissiveMap.colorSpace)===nn,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===ai,flipSided:D.side===hi,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:_e&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&D.extensions.multiDraw===!0||dt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return vn.vertexUv1s=m.has(1),vn.vertexUv2s=m.has(2),vn.vertexUv3s=m.has(3),m.clear(),vn}function x(D){const C=[];if(D.shaderID?C.push(D.shaderID):(C.push(D.customVertexShaderID),C.push(D.customFragmentShaderID)),D.defines!==void 0)for(const H in D.defines)C.push(H),C.push(D.defines[H]);return D.isRawShaderMaterial===!1&&(P(C,D),w(C,D),C.push(r.outputColorSpace)),C.push(D.customProgramCacheKey),C.join()}function P(D,C){D.push(C.precision),D.push(C.outputColorSpace),D.push(C.envMapMode),D.push(C.envMapCubeUVHeight),D.push(C.mapUv),D.push(C.alphaMapUv),D.push(C.lightMapUv),D.push(C.aoMapUv),D.push(C.bumpMapUv),D.push(C.normalMapUv),D.push(C.displacementMapUv),D.push(C.emissiveMapUv),D.push(C.metalnessMapUv),D.push(C.roughnessMapUv),D.push(C.anisotropyMapUv),D.push(C.clearcoatMapUv),D.push(C.clearcoatNormalMapUv),D.push(C.clearcoatRoughnessMapUv),D.push(C.iridescenceMapUv),D.push(C.iridescenceThicknessMapUv),D.push(C.sheenColorMapUv),D.push(C.sheenRoughnessMapUv),D.push(C.specularMapUv),D.push(C.specularColorMapUv),D.push(C.specularIntensityMapUv),D.push(C.transmissionMapUv),D.push(C.thicknessMapUv),D.push(C.combine),D.push(C.fogExp2),D.push(C.sizeAttenuation),D.push(C.morphTargetsCount),D.push(C.morphAttributeCount),D.push(C.numDirLights),D.push(C.numPointLights),D.push(C.numSpotLights),D.push(C.numSpotLightMaps),D.push(C.numHemiLights),D.push(C.numRectAreaLights),D.push(C.numDirLightShadows),D.push(C.numPointLightShadows),D.push(C.numSpotLightShadows),D.push(C.numSpotLightShadowsWithMaps),D.push(C.numLightProbes),D.push(C.shadowMapType),D.push(C.toneMapping),D.push(C.numClippingPlanes),D.push(C.numClipIntersection),D.push(C.depthPacking)}function w(D,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),D.push(d.mask)}function b(D){const C=T[D.type];let H;if(C){const st=Na[C];H=bc.clone(st.uniforms)}else H=D.uniforms;return H}function W(D,C){let H;for(let st=0,rt=v.length;st<rt;st++){const pt=v[st];if(pt.cacheKey===C){H=pt,++H.usedTimes;break}}return H===void 0&&(H=new zw(r,C,D,c),v.push(H)),H}function B(D){if(--D.usedTimes===0){const C=v.indexOf(D);v[C]=v[v.length-1],v.pop(),D.destroy()}}function L(D){p.remove(D)}function z(){p.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:b,acquireProgram:W,releaseProgram:B,releaseShaderCache:L,programs:v,dispose:z}}function Gw(){let r=new WeakMap;function t(f){return r.has(f)}function i(f){let d=r.get(f);return d===void 0&&(d={},r.set(f,d)),d}function s(f){r.delete(f)}function l(f,d,p){r.get(f)[d]=p}function c(){r=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function Vw(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function $y(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function tx(){const r=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function f(g,_,y,T,E,M){let x=r[t];return x===void 0?(x={id:g.id,object:g,geometry:_,material:y,groupOrder:T,renderOrder:g.renderOrder,z:E,group:M},r[t]=x):(x.id=g.id,x.object=g,x.geometry=_,x.material=y,x.groupOrder=T,x.renderOrder=g.renderOrder,x.z=E,x.group=M),t++,x}function d(g,_,y,T,E,M){const x=f(g,_,y,T,E,M);y.transmission>0?s.push(x):y.transparent===!0?l.push(x):i.push(x)}function p(g,_,y,T,E,M){const x=f(g,_,y,T,E,M);y.transmission>0?s.unshift(x):y.transparent===!0?l.unshift(x):i.unshift(x)}function m(g,_){i.length>1&&i.sort(g||Vw),s.length>1&&s.sort(_||$y),l.length>1&&l.sort(_||$y)}function v(){for(let g=t,_=r.length;g<_;g++){const y=r[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:p,finish:v,sort:m}}function kw(){let r=new WeakMap;function t(s,l){const c=r.get(s);let f;return c===void 0?(f=new tx,r.set(s,[f])):l>=c.length?(f=new tx,c.push(f)):f=c[l],f}function i(){r=new WeakMap}return{get:t,dispose:i}}function Xw(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new I,color:new ge};break;case"SpotLight":i={position:new I,direction:new I,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new I,color:new ge,distance:0,decay:0};break;case"HemisphereLight":i={direction:new I,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":i={color:new ge,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=i,i}}}function Ww(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=i,i}}}let Yw=0;function qw(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function jw(r){const t=new Xw,i=Ww(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new I);const l=new I,c=new Ke,f=new Ke;function d(m){let v=0,g=0,_=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let y=0,T=0,E=0,M=0,x=0,P=0,w=0,b=0,W=0,B=0,L=0;m.sort(qw);for(let D=0,C=m.length;D<C;D++){const H=m[D],st=H.color,rt=H.intensity,pt=H.distance,ft=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)v+=st.r*rt,g+=st.g*rt,_+=st.b*rt;else if(H.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(H.sh.coefficients[X],rt);L++}else if(H.isDirectionalLight){const X=t.get(H);if(X.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const nt=H.shadow,Z=i.get(H);Z.shadowIntensity=nt.intensity,Z.shadowBias=nt.bias,Z.shadowNormalBias=nt.normalBias,Z.shadowRadius=nt.radius,Z.shadowMapSize=nt.mapSize,s.directionalShadow[y]=Z,s.directionalShadowMap[y]=ft,s.directionalShadowMatrix[y]=H.shadow.matrix,P++}s.directional[y]=X,y++}else if(H.isSpotLight){const X=t.get(H);X.position.setFromMatrixPosition(H.matrixWorld),X.color.copy(st).multiplyScalar(rt),X.distance=pt,X.coneCos=Math.cos(H.angle),X.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),X.decay=H.decay,s.spot[E]=X;const nt=H.shadow;if(H.map&&(s.spotLightMap[W]=H.map,W++,nt.updateMatrices(H),H.castShadow&&B++),s.spotLightMatrix[E]=nt.matrix,H.castShadow){const Z=i.get(H);Z.shadowIntensity=nt.intensity,Z.shadowBias=nt.bias,Z.shadowNormalBias=nt.normalBias,Z.shadowRadius=nt.radius,Z.shadowMapSize=nt.mapSize,s.spotShadow[E]=Z,s.spotShadowMap[E]=ft,b++}E++}else if(H.isRectAreaLight){const X=t.get(H);X.color.copy(st).multiplyScalar(rt),X.halfWidth.set(H.width*.5,0,0),X.halfHeight.set(0,H.height*.5,0),s.rectArea[M]=X,M++}else if(H.isPointLight){const X=t.get(H);if(X.color.copy(H.color).multiplyScalar(H.intensity),X.distance=H.distance,X.decay=H.decay,H.castShadow){const nt=H.shadow,Z=i.get(H);Z.shadowIntensity=nt.intensity,Z.shadowBias=nt.bias,Z.shadowNormalBias=nt.normalBias,Z.shadowRadius=nt.radius,Z.shadowMapSize=nt.mapSize,Z.shadowCameraNear=nt.camera.near,Z.shadowCameraFar=nt.camera.far,s.pointShadow[T]=Z,s.pointShadowMap[T]=ft,s.pointShadowMatrix[T]=H.shadow.matrix,w++}s.point[T]=X,T++}else if(H.isHemisphereLight){const X=t.get(H);X.skyColor.copy(H.color).multiplyScalar(rt),X.groundColor.copy(H.groundColor).multiplyScalar(rt),s.hemi[x]=X,x++}}M>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=jt.LTC_FLOAT_1,s.rectAreaLTC2=jt.LTC_FLOAT_2):(s.rectAreaLTC1=jt.LTC_HALF_1,s.rectAreaLTC2=jt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=g,s.ambient[2]=_;const z=s.hash;(z.directionalLength!==y||z.pointLength!==T||z.spotLength!==E||z.rectAreaLength!==M||z.hemiLength!==x||z.numDirectionalShadows!==P||z.numPointShadows!==w||z.numSpotShadows!==b||z.numSpotMaps!==W||z.numLightProbes!==L)&&(s.directional.length=y,s.spot.length=E,s.rectArea.length=M,s.point.length=T,s.hemi.length=x,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=w,s.pointShadowMap.length=w,s.spotShadow.length=b,s.spotShadowMap.length=b,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=w,s.spotLightMatrix.length=b+W-B,s.spotLightMap.length=W,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=L,z.directionalLength=y,z.pointLength=T,z.spotLength=E,z.rectAreaLength=M,z.hemiLength=x,z.numDirectionalShadows=P,z.numPointShadows=w,z.numSpotShadows=b,z.numSpotMaps=W,z.numLightProbes=L,s.version=Yw++)}function p(m,v){let g=0,_=0,y=0,T=0,E=0;const M=v.matrixWorldInverse;for(let x=0,P=m.length;x<P;x++){const w=m[x];if(w.isDirectionalLight){const b=s.directional[g];b.direction.setFromMatrixPosition(w.matrixWorld),l.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(l),b.direction.transformDirection(M),g++}else if(w.isSpotLight){const b=s.spot[y];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(M),b.direction.setFromMatrixPosition(w.matrixWorld),l.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(l),b.direction.transformDirection(M),y++}else if(w.isRectAreaLight){const b=s.rectArea[T];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(M),f.identity(),c.copy(w.matrixWorld),c.premultiply(M),f.extractRotation(c),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(f),b.halfHeight.applyMatrix4(f),T++}else if(w.isPointLight){const b=s.point[_];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(M),_++}else if(w.isHemisphereLight){const b=s.hemi[E];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(M),E++}}}return{setup:d,setupView:p,state:s}}function ex(r){const t=new jw(r),i=[],s=[];function l(v){m.camera=v,i.length=0,s.length=0}function c(v){i.push(v)}function f(v){s.push(v)}function d(){t.setup(i)}function p(v){t.setupView(i,v)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:f}}function Zw(r){let t=new WeakMap;function i(l,c=0){const f=t.get(l);let d;return f===void 0?(d=new ex(r),t.set(l,[d])):c>=f.length?(d=new ex(r),f.push(d)):d=f[c],d}function s(){t=new WeakMap}return{get:i,dispose:s}}class Kw extends Gr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=UT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qw extends Gr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Jw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$w=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function tR(r,t,i){let s=new Ym;const l=new Xt,c=new Xt,f=new Tn,d=new Kw({depthPacking:PT}),p=new Qw,m={},v=i.maxTextureSize,g={[Ks]:hi,[hi]:Ks,[ai]:ai},_=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Jw,fragmentShader:$w}),y=_.clone();y.defines.HORIZONTAL_PASS=1;const T=new ln;T.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new qe(T,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bx;let x=this.type;this.render=function(B,L,z){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||B.length===0)return;const D=r.getRenderTarget(),C=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),st=r.state;st.setBlending(as),st.buffers.color.setClear(1,1,1,1),st.buffers.depth.setTest(!0),st.setScissorTest(!1);const rt=x!==$a&&this.type===$a,pt=x===$a&&this.type!==$a;for(let ft=0,X=B.length;ft<X;ft++){const nt=B[ft],Z=nt.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const G=Z.getFrameExtents();if(l.multiply(G),c.copy(Z.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/G.x),l.x=c.x*G.x,Z.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/G.y),l.y=c.y*G.y,Z.mapSize.y=c.y)),Z.map===null||rt===!0||pt===!0){const _t=this.type!==$a?{minFilter:Li,magFilter:Li}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Oi(l.x,l.y,_t),Z.map.texture.name=nt.name+".shadowMap",Z.camera.updateProjectionMatrix()}r.setRenderTarget(Z.map),r.clear();const $=Z.getViewportCount();for(let _t=0;_t<$;_t++){const wt=Z.getViewport(_t);f.set(c.x*wt.x,c.y*wt.y,c.x*wt.z,c.y*wt.w),st.viewport(f),Z.updateMatrices(nt,_t),s=Z.getFrustum(),b(L,z,Z.camera,nt,this.type)}Z.isPointLightShadow!==!0&&this.type===$a&&P(Z,z),Z.needsUpdate=!1}x=this.type,M.needsUpdate=!1,r.setRenderTarget(D,C,H)};function P(B,L){const z=t.update(E);_.defines.VSM_SAMPLES!==B.blurSamples&&(_.defines.VSM_SAMPLES=B.blurSamples,y.defines.VSM_SAMPLES=B.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Oi(l.x,l.y)),_.uniforms.shadow_pass.value=B.map.texture,_.uniforms.resolution.value=B.mapSize,_.uniforms.radius.value=B.radius,r.setRenderTarget(B.mapPass),r.clear(),r.renderBufferDirect(L,null,z,_,E,null),y.uniforms.shadow_pass.value=B.mapPass.texture,y.uniforms.resolution.value=B.mapSize,y.uniforms.radius.value=B.radius,r.setRenderTarget(B.map),r.clear(),r.renderBufferDirect(L,null,z,y,E,null)}function w(B,L,z,D){let C=null;const H=z.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(H!==void 0)C=H;else if(C=z.isPointLight===!0?p:d,r.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const st=C.uuid,rt=L.uuid;let pt=m[st];pt===void 0&&(pt={},m[st]=pt);let ft=pt[rt];ft===void 0&&(ft=C.clone(),pt[rt]=ft,L.addEventListener("dispose",W)),C=ft}if(C.visible=L.visible,C.wireframe=L.wireframe,D===$a?C.side=L.shadowSide!==null?L.shadowSide:L.side:C.side=L.shadowSide!==null?L.shadowSide:g[L.side],C.alphaMap=L.alphaMap,C.alphaTest=L.alphaTest,C.map=L.map,C.clipShadows=L.clipShadows,C.clippingPlanes=L.clippingPlanes,C.clipIntersection=L.clipIntersection,C.displacementMap=L.displacementMap,C.displacementScale=L.displacementScale,C.displacementBias=L.displacementBias,C.wireframeLinewidth=L.wireframeLinewidth,C.linewidth=L.linewidth,z.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const st=r.properties.get(C);st.light=z}return C}function b(B,L,z,D,C){if(B.visible===!1)return;if(B.layers.test(L.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&C===$a)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,B.matrixWorld);const rt=t.update(B),pt=B.material;if(Array.isArray(pt)){const ft=rt.groups;for(let X=0,nt=ft.length;X<nt;X++){const Z=ft[X],G=pt[Z.materialIndex];if(G&&G.visible){const $=w(B,G,D,C);B.onBeforeShadow(r,B,L,z,rt,$,Z),r.renderBufferDirect(z,null,rt,$,B,Z),B.onAfterShadow(r,B,L,z,rt,$,Z)}}}else if(pt.visible){const ft=w(B,pt,D,C);B.onBeforeShadow(r,B,L,z,rt,ft,null),r.renderBufferDirect(z,null,rt,ft,B,null),B.onAfterShadow(r,B,L,z,rt,ft,null)}}const st=B.children;for(let rt=0,pt=st.length;rt<pt;rt++)b(st[rt],L,z,D,C)}function W(B){B.target.removeEventListener("dispose",W);for(const z in m){const D=m[z],C=B.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}const eR={[qp]:jp,[Zp]:Jp,[Kp]:$p,[tl]:Qp,[jp]:qp,[Jp]:Zp,[$p]:Kp,[Qp]:tl};function nR(r,t){function i(){let K=!1;const kt=new Tn;let mt=null;const bt=new Tn(0,0,0,0);return{setMask:function(Ht){mt!==Ht&&!K&&(r.colorMask(Ht,Ht,Ht,Ht),mt=Ht)},setLocked:function(Ht){K=Ht},setClear:function(Ht,qt,_e,ze,vn){vn===!0&&(Ht*=ze,qt*=ze,_e*=ze),kt.set(Ht,qt,_e,ze),bt.equals(kt)===!1&&(r.clearColor(Ht,qt,_e,ze),bt.copy(kt))},reset:function(){K=!1,mt=null,bt.set(-1,0,0,0)}}}function s(){let K=!1,kt=!1,mt=null,bt=null,Ht=null;return{setReversed:function(qt){if(kt!==qt){const _e=t.get("EXT_clip_control");kt?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT);const ze=Ht;Ht=null,this.setClear(ze)}kt=qt},getReversed:function(){return kt},setTest:function(qt){qt?ct(r.DEPTH_TEST):yt(r.DEPTH_TEST)},setMask:function(qt){mt!==qt&&!K&&(r.depthMask(qt),mt=qt)},setFunc:function(qt){if(kt&&(qt=eR[qt]),bt!==qt){switch(qt){case qp:r.depthFunc(r.NEVER);break;case jp:r.depthFunc(r.ALWAYS);break;case Zp:r.depthFunc(r.LESS);break;case tl:r.depthFunc(r.LEQUAL);break;case Kp:r.depthFunc(r.EQUAL);break;case Qp:r.depthFunc(r.GEQUAL);break;case Jp:r.depthFunc(r.GREATER);break;case $p:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}bt=qt}},setLocked:function(qt){K=qt},setClear:function(qt){Ht!==qt&&(kt&&(qt=1-qt),r.clearDepth(qt),Ht=qt)},reset:function(){K=!1,mt=null,bt=null,Ht=null,kt=!1}}}function l(){let K=!1,kt=null,mt=null,bt=null,Ht=null,qt=null,_e=null,ze=null,vn=null;return{setTest:function(Ee){K||(Ee?ct(r.STENCIL_TEST):yt(r.STENCIL_TEST))},setMask:function(Ee){kt!==Ee&&!K&&(r.stencilMask(Ee),kt=Ee)},setFunc:function(Ee,Qe,An){(mt!==Ee||bt!==Qe||Ht!==An)&&(r.stencilFunc(Ee,Qe,An),mt=Ee,bt=Qe,Ht=An)},setOp:function(Ee,Qe,An){(qt!==Ee||_e!==Qe||ze!==An)&&(r.stencilOp(Ee,Qe,An),qt=Ee,_e=Qe,ze=An)},setLocked:function(Ee){K=Ee},setClear:function(Ee){vn!==Ee&&(r.clearStencil(Ee),vn=Ee)},reset:function(){K=!1,kt=null,mt=null,bt=null,Ht=null,qt=null,_e=null,ze=null,vn=null}}}const c=new i,f=new s,d=new l,p=new WeakMap,m=new WeakMap;let v={},g={},_=new WeakMap,y=[],T=null,E=!1,M=null,x=null,P=null,w=null,b=null,W=null,B=null,L=new ge(0,0,0),z=0,D=!1,C=null,H=null,st=null,rt=null,pt=null;const ft=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,nt=0;const Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=nt>=1):Z.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=nt>=2);let G=null,$={};const _t=r.getParameter(r.SCISSOR_BOX),wt=r.getParameter(r.VIEWPORT),It=new Tn().fromArray(_t),U=new Tn().fromArray(wt);function Y(K,kt,mt,bt){const Ht=new Uint8Array(4),qt=r.createTexture();r.bindTexture(K,qt),r.texParameteri(K,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(K,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let _e=0;_e<mt;_e++)K===r.TEXTURE_3D||K===r.TEXTURE_2D_ARRAY?r.texImage3D(kt,0,r.RGBA,1,1,bt,0,r.RGBA,r.UNSIGNED_BYTE,Ht):r.texImage2D(kt+_e,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ht);return qt}const ht={};ht[r.TEXTURE_2D]=Y(r.TEXTURE_2D,r.TEXTURE_2D,1),ht[r.TEXTURE_CUBE_MAP]=Y(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[r.TEXTURE_2D_ARRAY]=Y(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ht[r.TEXTURE_3D]=Y(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),d.setClear(0),ct(r.DEPTH_TEST),f.setFunc(tl),Gt(!1),re(ry),ct(r.CULL_FACE),Q(as);function ct(K){v[K]!==!0&&(r.enable(K),v[K]=!0)}function yt(K){v[K]!==!1&&(r.disable(K),v[K]=!1)}function Rt(K,kt){return g[K]!==kt?(r.bindFramebuffer(K,kt),g[K]=kt,K===r.DRAW_FRAMEBUFFER&&(g[r.FRAMEBUFFER]=kt),K===r.FRAMEBUFFER&&(g[r.DRAW_FRAMEBUFFER]=kt),!0):!1}function dt(K,kt){let mt=y,bt=!1;if(K){mt=_.get(kt),mt===void 0&&(mt=[],_.set(kt,mt));const Ht=K.textures;if(mt.length!==Ht.length||mt[0]!==r.COLOR_ATTACHMENT0){for(let qt=0,_e=Ht.length;qt<_e;qt++)mt[qt]=r.COLOR_ATTACHMENT0+qt;mt.length=Ht.length,bt=!0}}else mt[0]!==r.BACK&&(mt[0]=r.BACK,bt=!0);bt&&r.drawBuffers(mt)}function gt(K){return T!==K?(r.useProgram(K),T=K,!0):!1}const Nt={[Nr]:r.FUNC_ADD,[hT]:r.FUNC_SUBTRACT,[fT]:r.FUNC_REVERSE_SUBTRACT};Nt[dT]=r.MIN,Nt[pT]=r.MAX;const pe={[mT]:r.ZERO,[gT]:r.ONE,[vT]:r.SRC_COLOR,[Wp]:r.SRC_ALPHA,[TT]:r.SRC_ALPHA_SATURATE,[ST]:r.DST_COLOR,[yT]:r.DST_ALPHA,[_T]:r.ONE_MINUS_SRC_COLOR,[Yp]:r.ONE_MINUS_SRC_ALPHA,[MT]:r.ONE_MINUS_DST_COLOR,[xT]:r.ONE_MINUS_DST_ALPHA,[ET]:r.CONSTANT_COLOR,[bT]:r.ONE_MINUS_CONSTANT_COLOR,[AT]:r.CONSTANT_ALPHA,[wT]:r.ONE_MINUS_CONSTANT_ALPHA};function Q(K,kt,mt,bt,Ht,qt,_e,ze,vn,Ee){if(K===as){E===!0&&(yt(r.BLEND),E=!1);return}if(E===!1&&(ct(r.BLEND),E=!0),K!==uT){if(K!==M||Ee!==D){if((x!==Nr||b!==Nr)&&(r.blendEquation(r.FUNC_ADD),x=Nr,b=Nr),Ee)switch(K){case zr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xn:r.blendFunc(r.ONE,r.ONE);break;case oy:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ly:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case zr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case oy:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ly:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}P=null,w=null,W=null,B=null,L.set(0,0,0),z=0,M=K,D=Ee}return}Ht=Ht||kt,qt=qt||mt,_e=_e||bt,(kt!==x||Ht!==b)&&(r.blendEquationSeparate(Nt[kt],Nt[Ht]),x=kt,b=Ht),(mt!==P||bt!==w||qt!==W||_e!==B)&&(r.blendFuncSeparate(pe[mt],pe[bt],pe[qt],pe[_e]),P=mt,w=bt,W=qt,B=_e),(ze.equals(L)===!1||vn!==z)&&(r.blendColor(ze.r,ze.g,ze.b,vn),L.copy(ze),z=vn),M=K,D=!1}function Bt(K,kt){K.side===ai?yt(r.CULL_FACE):ct(r.CULL_FACE);let mt=K.side===hi;kt&&(mt=!mt),Gt(mt),K.blending===zr&&K.transparent===!1?Q(as):Q(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),f.setFunc(K.depthFunc),f.setTest(K.depthTest),f.setMask(K.depthWrite),c.setMask(K.colorWrite);const bt=K.stencilWrite;d.setTest(bt),bt&&(d.setMask(K.stencilWriteMask),d.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),d.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),ve(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?ct(r.SAMPLE_ALPHA_TO_COVERAGE):yt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(K){C!==K&&(K?r.frontFace(r.CW):r.frontFace(r.CCW),C=K)}function re(K){K!==oT?(ct(r.CULL_FACE),K!==H&&(K===ry?r.cullFace(r.BACK):K===lT?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):yt(r.CULL_FACE),H=K}function zt(K){K!==st&&(X&&r.lineWidth(K),st=K)}function ve(K,kt,mt){K?(ct(r.POLYGON_OFFSET_FILL),(rt!==kt||pt!==mt)&&(r.polygonOffset(kt,mt),rt=kt,pt=mt)):yt(r.POLYGON_OFFSET_FILL)}function ee(K){K?ct(r.SCISSOR_TEST):yt(r.SCISSOR_TEST)}function O(K){K===void 0&&(K=r.TEXTURE0+ft-1),G!==K&&(r.activeTexture(K),G=K)}function N(K,kt,mt){mt===void 0&&(G===null?mt=r.TEXTURE0+ft-1:mt=G);let bt=$[mt];bt===void 0&&(bt={type:void 0,texture:void 0},$[mt]=bt),(bt.type!==K||bt.texture!==kt)&&(G!==mt&&(r.activeTexture(mt),G=mt),r.bindTexture(K,kt||ht[K]),bt.type=K,bt.texture=kt)}function V(){const K=$[G];K!==void 0&&K.type!==void 0&&(r.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Et(){try{r.compressedTexImage2D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ct(){try{r.compressedTexImage3D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Mt(){try{r.texSubImage2D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ie(){try{r.texSubImage3D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Vt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Yt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ne(){try{r.texStorage2D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Pt(){try{r.texStorage3D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Jt(){try{r.texImage2D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function le(){try{r.texImage3D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function fe(K){It.equals(K)===!1&&(r.scissor(K.x,K.y,K.z,K.w),It.copy(K))}function ne(K){U.equals(K)===!1&&(r.viewport(K.x,K.y,K.z,K.w),U.copy(K))}function Re(K,kt){let mt=m.get(kt);mt===void 0&&(mt=new WeakMap,m.set(kt,mt));let bt=mt.get(K);bt===void 0&&(bt=r.getUniformBlockIndex(kt,K.name),mt.set(K,bt))}function Se(K,kt){const bt=m.get(kt).get(K);p.get(kt)!==bt&&(r.uniformBlockBinding(kt,bt,K.__bindingPointIndex),p.set(kt,bt))}function je(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),f.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),v={},G=null,$={},g={},_=new WeakMap,y=[],T=null,E=!1,M=null,x=null,P=null,w=null,b=null,W=null,B=null,L=new ge(0,0,0),z=0,D=!1,C=null,H=null,st=null,rt=null,pt=null,It.set(0,0,r.canvas.width,r.canvas.height),U.set(0,0,r.canvas.width,r.canvas.height),c.reset(),f.reset(),d.reset()}return{buffers:{color:c,depth:f,stencil:d},enable:ct,disable:yt,bindFramebuffer:Rt,drawBuffers:dt,useProgram:gt,setBlending:Q,setMaterial:Bt,setFlipSided:Gt,setCullFace:re,setLineWidth:zt,setPolygonOffset:ve,setScissorTest:ee,activeTexture:O,bindTexture:N,unbindTexture:V,compressedTexImage2D:Et,compressedTexImage3D:Ct,texImage2D:Jt,texImage3D:le,updateUBOMapping:Re,uniformBlockBinding:Se,texStorage2D:Ne,texStorage3D:Pt,texSubImage2D:Mt,texSubImage3D:ie,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Yt,scissor:fe,viewport:ne,reset:je}}function nx(r,t,i,s){const l=iR(s);switch(i){case zx:return r*t;case Ix:return r*t;case Fx:return r*t*2;case Hm:return r*t/l.components*l.byteLength;case Gm:return r*t/l.components*l.byteLength;case Hx:return r*t*2/l.components*l.byteLength;case Vm:return r*t*2/l.components*l.byteLength;case Bx:return r*t*3/l.components*l.byteLength;case fa:return r*t*4/l.components*l.byteLength;case km:return r*t*4/l.components*l.byteLength;case Sh:case Mh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Th:case Eh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case sm:case om:return Math.max(r,16)*Math.max(t,8)/4;case am:case rm:return Math.max(r,8)*Math.max(t,8)/2;case lm:case cm:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case um:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case hm:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case fm:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case dm:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case pm:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case mm:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case gm:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case vm:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case _m:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ym:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case xm:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Sm:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Mm:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Tm:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Em:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case bh:case bm:case Am:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Gx:case wm:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Rm:case Cm:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function iR(r){switch(r){case rs:case Px:return{byteLength:1,components:1};case Tc:case Lx:case da:return{byteLength:2,components:1};case Im:case Fm:return{byteLength:2,components:4};case Br:case Bm:case Ua:return{byteLength:4,components:1};case Ox:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function aR(r,t,i,s,l,c,f){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Xt,v=new WeakMap;let g;const _=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(O,N){return y?new OffscreenCanvas(O,N):Rh("canvas")}function E(O,N,V){let Et=1;const Ct=ee(O);if((Ct.width>V||Ct.height>V)&&(Et=V/Math.max(Ct.width,Ct.height)),Et<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const Mt=Math.floor(Et*Ct.width),ie=Math.floor(Et*Ct.height);g===void 0&&(g=T(Mt,ie));const Vt=N?T(Mt,ie):g;return Vt.width=Mt,Vt.height=ie,Vt.getContext("2d").drawImage(O,0,0,Mt,ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ct.width+"x"+Ct.height+") to ("+Mt+"x"+ie+")."),Vt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ct.width+"x"+Ct.height+")."),O;return O}function M(O){return O.generateMipmaps}function x(O){r.generateMipmap(O)}function P(O){return O.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?r.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function w(O,N,V,Et,Ct=!1){if(O!==null){if(r[O]!==void 0)return r[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Mt=N;if(N===r.RED&&(V===r.FLOAT&&(Mt=r.R32F),V===r.HALF_FLOAT&&(Mt=r.R16F),V===r.UNSIGNED_BYTE&&(Mt=r.R8)),N===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(Mt=r.R8UI),V===r.UNSIGNED_SHORT&&(Mt=r.R16UI),V===r.UNSIGNED_INT&&(Mt=r.R32UI),V===r.BYTE&&(Mt=r.R8I),V===r.SHORT&&(Mt=r.R16I),V===r.INT&&(Mt=r.R32I)),N===r.RG&&(V===r.FLOAT&&(Mt=r.RG32F),V===r.HALF_FLOAT&&(Mt=r.RG16F),V===r.UNSIGNED_BYTE&&(Mt=r.RG8)),N===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(Mt=r.RG8UI),V===r.UNSIGNED_SHORT&&(Mt=r.RG16UI),V===r.UNSIGNED_INT&&(Mt=r.RG32UI),V===r.BYTE&&(Mt=r.RG8I),V===r.SHORT&&(Mt=r.RG16I),V===r.INT&&(Mt=r.RG32I)),N===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(Mt=r.RGB8UI),V===r.UNSIGNED_SHORT&&(Mt=r.RGB16UI),V===r.UNSIGNED_INT&&(Mt=r.RGB32UI),V===r.BYTE&&(Mt=r.RGB8I),V===r.SHORT&&(Mt=r.RGB16I),V===r.INT&&(Mt=r.RGB32I)),N===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(Mt=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(Mt=r.RGBA16UI),V===r.UNSIGNED_INT&&(Mt=r.RGBA32UI),V===r.BYTE&&(Mt=r.RGBA8I),V===r.SHORT&&(Mt=r.RGBA16I),V===r.INT&&(Mt=r.RGBA32I)),N===r.RGB&&V===r.UNSIGNED_INT_5_9_9_9_REV&&(Mt=r.RGB9_E5),N===r.RGBA){const ie=Ct?Ph:We.getTransfer(Et);V===r.FLOAT&&(Mt=r.RGBA32F),V===r.HALF_FLOAT&&(Mt=r.RGBA16F),V===r.UNSIGNED_BYTE&&(Mt=ie===nn?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(Mt=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(Mt=r.RGB5_A1)}return(Mt===r.R16F||Mt===r.R32F||Mt===r.RG16F||Mt===r.RG32F||Mt===r.RGBA16F||Mt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function b(O,N){let V;return O?N===null||N===Br||N===il?V=r.DEPTH24_STENCIL8:N===Ua?V=r.DEPTH32F_STENCIL8:N===Tc&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===Br||N===il?V=r.DEPTH_COMPONENT24:N===Ua?V=r.DEPTH_COMPONENT32F:N===Tc&&(V=r.DEPTH_COMPONENT16),V}function W(O,N){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==Li&&O.minFilter!==Ji?Math.log2(Math.max(N.width,N.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?N.mipmaps.length:1}function B(O){const N=O.target;N.removeEventListener("dispose",B),z(N),N.isVideoTexture&&v.delete(N)}function L(O){const N=O.target;N.removeEventListener("dispose",L),C(N)}function z(O){const N=s.get(O);if(N.__webglInit===void 0)return;const V=O.source,Et=_.get(V);if(Et){const Ct=Et[N.__cacheKey];Ct.usedTimes--,Ct.usedTimes===0&&D(O),Object.keys(Et).length===0&&_.delete(V)}s.remove(O)}function D(O){const N=s.get(O);r.deleteTexture(N.__webglTexture);const V=O.source,Et=_.get(V);delete Et[N.__cacheKey],f.memory.textures--}function C(O){const N=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let Et=0;Et<6;Et++){if(Array.isArray(N.__webglFramebuffer[Et]))for(let Ct=0;Ct<N.__webglFramebuffer[Et].length;Ct++)r.deleteFramebuffer(N.__webglFramebuffer[Et][Ct]);else r.deleteFramebuffer(N.__webglFramebuffer[Et]);N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer[Et])}else{if(Array.isArray(N.__webglFramebuffer))for(let Et=0;Et<N.__webglFramebuffer.length;Et++)r.deleteFramebuffer(N.__webglFramebuffer[Et]);else r.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&r.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let Et=0;Et<N.__webglColorRenderbuffer.length;Et++)N.__webglColorRenderbuffer[Et]&&r.deleteRenderbuffer(N.__webglColorRenderbuffer[Et]);N.__webglDepthRenderbuffer&&r.deleteRenderbuffer(N.__webglDepthRenderbuffer)}const V=O.textures;for(let Et=0,Ct=V.length;Et<Ct;Et++){const Mt=s.get(V[Et]);Mt.__webglTexture&&(r.deleteTexture(Mt.__webglTexture),f.memory.textures--),s.remove(V[Et])}s.remove(O)}let H=0;function st(){H=0}function rt(){const O=H;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),H+=1,O}function pt(O){const N=[];return N.push(O.wrapS),N.push(O.wrapT),N.push(O.wrapR||0),N.push(O.magFilter),N.push(O.minFilter),N.push(O.anisotropy),N.push(O.internalFormat),N.push(O.format),N.push(O.type),N.push(O.generateMipmaps),N.push(O.premultiplyAlpha),N.push(O.flipY),N.push(O.unpackAlignment),N.push(O.colorSpace),N.join()}function ft(O,N){const V=s.get(O);if(O.isVideoTexture&&zt(O),O.isRenderTargetTexture===!1&&O.version>0&&V.__version!==O.version){const Et=O.image;if(Et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(V,O,N);return}}i.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+N)}function X(O,N){const V=s.get(O);if(O.version>0&&V.__version!==O.version){U(V,O,N);return}i.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+N)}function nt(O,N){const V=s.get(O);if(O.version>0&&V.__version!==O.version){U(V,O,N);return}i.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+N)}function Z(O,N){const V=s.get(O);if(O.version>0&&V.__version!==O.version){Y(V,O,N);return}i.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+N)}const G={[nm]:r.REPEAT,[Pr]:r.CLAMP_TO_EDGE,[im]:r.MIRRORED_REPEAT},$={[Li]:r.NEAREST,[NT]:r.NEAREST_MIPMAP_NEAREST,[Zu]:r.NEAREST_MIPMAP_LINEAR,[Ji]:r.LINEAR,[hp]:r.LINEAR_MIPMAP_NEAREST,[Lr]:r.LINEAR_MIPMAP_LINEAR},_t={[OT]:r.NEVER,[GT]:r.ALWAYS,[zT]:r.LESS,[kx]:r.LEQUAL,[BT]:r.EQUAL,[HT]:r.GEQUAL,[IT]:r.GREATER,[FT]:r.NOTEQUAL};function wt(O,N){if(N.type===Ua&&t.has("OES_texture_float_linear")===!1&&(N.magFilter===Ji||N.magFilter===hp||N.magFilter===Zu||N.magFilter===Lr||N.minFilter===Ji||N.minFilter===hp||N.minFilter===Zu||N.minFilter===Lr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(O,r.TEXTURE_WRAP_S,G[N.wrapS]),r.texParameteri(O,r.TEXTURE_WRAP_T,G[N.wrapT]),(O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY)&&r.texParameteri(O,r.TEXTURE_WRAP_R,G[N.wrapR]),r.texParameteri(O,r.TEXTURE_MAG_FILTER,$[N.magFilter]),r.texParameteri(O,r.TEXTURE_MIN_FILTER,$[N.minFilter]),N.compareFunction&&(r.texParameteri(O,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(O,r.TEXTURE_COMPARE_FUNC,_t[N.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===Li||N.minFilter!==Zu&&N.minFilter!==Lr||N.type===Ua&&t.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||s.get(N).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(O,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,l.getMaxAnisotropy())),s.get(N).__currentAnisotropy=N.anisotropy}}}function It(O,N){let V=!1;O.__webglInit===void 0&&(O.__webglInit=!0,N.addEventListener("dispose",B));const Et=N.source;let Ct=_.get(Et);Ct===void 0&&(Ct={},_.set(Et,Ct));const Mt=pt(N);if(Mt!==O.__cacheKey){Ct[Mt]===void 0&&(Ct[Mt]={texture:r.createTexture(),usedTimes:0},f.memory.textures++,V=!0),Ct[Mt].usedTimes++;const ie=Ct[O.__cacheKey];ie!==void 0&&(Ct[O.__cacheKey].usedTimes--,ie.usedTimes===0&&D(N)),O.__cacheKey=Mt,O.__webglTexture=Ct[Mt].texture}return V}function U(O,N,V){let Et=r.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(Et=r.TEXTURE_2D_ARRAY),N.isData3DTexture&&(Et=r.TEXTURE_3D);const Ct=It(O,N),Mt=N.source;i.bindTexture(Et,O.__webglTexture,r.TEXTURE0+V);const ie=s.get(Mt);if(Mt.version!==ie.__version||Ct===!0){i.activeTexture(r.TEXTURE0+V);const Vt=We.getPrimaries(We.workingColorSpace),Yt=N.colorSpace===qs?null:We.getPrimaries(N.colorSpace),Ne=N.colorSpace===qs||Vt===Yt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,N.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,N.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Pt=E(N.image,!1,l.maxTextureSize);Pt=ve(N,Pt);const Jt=c.convert(N.format,N.colorSpace),le=c.convert(N.type);let fe=w(N.internalFormat,Jt,le,N.colorSpace,N.isVideoTexture);wt(Et,N);let ne;const Re=N.mipmaps,Se=N.isVideoTexture!==!0,je=ie.__version===void 0||Ct===!0,K=Mt.dataReady,kt=W(N,Pt);if(N.isDepthTexture)fe=b(N.format===al,N.type),je&&(Se?i.texStorage2D(r.TEXTURE_2D,1,fe,Pt.width,Pt.height):i.texImage2D(r.TEXTURE_2D,0,fe,Pt.width,Pt.height,0,Jt,le,null));else if(N.isDataTexture)if(Re.length>0){Se&&je&&i.texStorage2D(r.TEXTURE_2D,kt,fe,Re[0].width,Re[0].height);for(let mt=0,bt=Re.length;mt<bt;mt++)ne=Re[mt],Se?K&&i.texSubImage2D(r.TEXTURE_2D,mt,0,0,ne.width,ne.height,Jt,le,ne.data):i.texImage2D(r.TEXTURE_2D,mt,fe,ne.width,ne.height,0,Jt,le,ne.data);N.generateMipmaps=!1}else Se?(je&&i.texStorage2D(r.TEXTURE_2D,kt,fe,Pt.width,Pt.height),K&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Pt.width,Pt.height,Jt,le,Pt.data)):i.texImage2D(r.TEXTURE_2D,0,fe,Pt.width,Pt.height,0,Jt,le,Pt.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){Se&&je&&i.texStorage3D(r.TEXTURE_2D_ARRAY,kt,fe,Re[0].width,Re[0].height,Pt.depth);for(let mt=0,bt=Re.length;mt<bt;mt++)if(ne=Re[mt],N.format!==fa)if(Jt!==null)if(Se){if(K)if(N.layerUpdates.size>0){const Ht=nx(ne.width,ne.height,N.format,N.type);for(const qt of N.layerUpdates){const _e=ne.data.subarray(qt*Ht/ne.data.BYTES_PER_ELEMENT,(qt+1)*Ht/ne.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,mt,0,0,qt,ne.width,ne.height,1,Jt,_e)}N.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,mt,0,0,0,ne.width,ne.height,Pt.depth,Jt,ne.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,mt,fe,ne.width,ne.height,Pt.depth,0,ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?K&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,mt,0,0,0,ne.width,ne.height,Pt.depth,Jt,le,ne.data):i.texImage3D(r.TEXTURE_2D_ARRAY,mt,fe,ne.width,ne.height,Pt.depth,0,Jt,le,ne.data)}else{Se&&je&&i.texStorage2D(r.TEXTURE_2D,kt,fe,Re[0].width,Re[0].height);for(let mt=0,bt=Re.length;mt<bt;mt++)ne=Re[mt],N.format!==fa?Jt!==null?Se?K&&i.compressedTexSubImage2D(r.TEXTURE_2D,mt,0,0,ne.width,ne.height,Jt,ne.data):i.compressedTexImage2D(r.TEXTURE_2D,mt,fe,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?K&&i.texSubImage2D(r.TEXTURE_2D,mt,0,0,ne.width,ne.height,Jt,le,ne.data):i.texImage2D(r.TEXTURE_2D,mt,fe,ne.width,ne.height,0,Jt,le,ne.data)}else if(N.isDataArrayTexture)if(Se){if(je&&i.texStorage3D(r.TEXTURE_2D_ARRAY,kt,fe,Pt.width,Pt.height,Pt.depth),K)if(N.layerUpdates.size>0){const mt=nx(Pt.width,Pt.height,N.format,N.type);for(const bt of N.layerUpdates){const Ht=Pt.data.subarray(bt*mt/Pt.data.BYTES_PER_ELEMENT,(bt+1)*mt/Pt.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,bt,Pt.width,Pt.height,1,Jt,le,Ht)}N.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Pt.width,Pt.height,Pt.depth,Jt,le,Pt.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,fe,Pt.width,Pt.height,Pt.depth,0,Jt,le,Pt.data);else if(N.isData3DTexture)Se?(je&&i.texStorage3D(r.TEXTURE_3D,kt,fe,Pt.width,Pt.height,Pt.depth),K&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Pt.width,Pt.height,Pt.depth,Jt,le,Pt.data)):i.texImage3D(r.TEXTURE_3D,0,fe,Pt.width,Pt.height,Pt.depth,0,Jt,le,Pt.data);else if(N.isFramebufferTexture){if(je)if(Se)i.texStorage2D(r.TEXTURE_2D,kt,fe,Pt.width,Pt.height);else{let mt=Pt.width,bt=Pt.height;for(let Ht=0;Ht<kt;Ht++)i.texImage2D(r.TEXTURE_2D,Ht,fe,mt,bt,0,Jt,le,null),mt>>=1,bt>>=1}}else if(Re.length>0){if(Se&&je){const mt=ee(Re[0]);i.texStorage2D(r.TEXTURE_2D,kt,fe,mt.width,mt.height)}for(let mt=0,bt=Re.length;mt<bt;mt++)ne=Re[mt],Se?K&&i.texSubImage2D(r.TEXTURE_2D,mt,0,0,Jt,le,ne):i.texImage2D(r.TEXTURE_2D,mt,fe,Jt,le,ne);N.generateMipmaps=!1}else if(Se){if(je){const mt=ee(Pt);i.texStorage2D(r.TEXTURE_2D,kt,fe,mt.width,mt.height)}K&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Jt,le,Pt)}else i.texImage2D(r.TEXTURE_2D,0,fe,Jt,le,Pt);M(N)&&x(Et),ie.__version=Mt.version,N.onUpdate&&N.onUpdate(N)}O.__version=N.version}function Y(O,N,V){if(N.image.length!==6)return;const Et=It(O,N),Ct=N.source;i.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+V);const Mt=s.get(Ct);if(Ct.version!==Mt.__version||Et===!0){i.activeTexture(r.TEXTURE0+V);const ie=We.getPrimaries(We.workingColorSpace),Vt=N.colorSpace===qs?null:We.getPrimaries(N.colorSpace),Yt=N.colorSpace===qs||ie===Vt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,N.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,N.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);const Ne=N.isCompressedTexture||N.image[0].isCompressedTexture,Pt=N.image[0]&&N.image[0].isDataTexture,Jt=[];for(let bt=0;bt<6;bt++)!Ne&&!Pt?Jt[bt]=E(N.image[bt],!0,l.maxCubemapSize):Jt[bt]=Pt?N.image[bt].image:N.image[bt],Jt[bt]=ve(N,Jt[bt]);const le=Jt[0],fe=c.convert(N.format,N.colorSpace),ne=c.convert(N.type),Re=w(N.internalFormat,fe,ne,N.colorSpace),Se=N.isVideoTexture!==!0,je=Mt.__version===void 0||Et===!0,K=Ct.dataReady;let kt=W(N,le);wt(r.TEXTURE_CUBE_MAP,N);let mt;if(Ne){Se&&je&&i.texStorage2D(r.TEXTURE_CUBE_MAP,kt,Re,le.width,le.height);for(let bt=0;bt<6;bt++){mt=Jt[bt].mipmaps;for(let Ht=0;Ht<mt.length;Ht++){const qt=mt[Ht];N.format!==fa?fe!==null?Se?K&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht,0,0,qt.width,qt.height,fe,qt.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht,Re,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?K&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht,0,0,qt.width,qt.height,fe,ne,qt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht,Re,qt.width,qt.height,0,fe,ne,qt.data)}}}else{if(mt=N.mipmaps,Se&&je){mt.length>0&&kt++;const bt=ee(Jt[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,kt,Re,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Pt){Se?K&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Jt[bt].width,Jt[bt].height,fe,ne,Jt[bt].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Re,Jt[bt].width,Jt[bt].height,0,fe,ne,Jt[bt].data);for(let Ht=0;Ht<mt.length;Ht++){const _e=mt[Ht].image[bt].image;Se?K&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht+1,0,0,_e.width,_e.height,fe,ne,_e.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht+1,Re,_e.width,_e.height,0,fe,ne,_e.data)}}else{Se?K&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,fe,ne,Jt[bt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Re,fe,ne,Jt[bt]);for(let Ht=0;Ht<mt.length;Ht++){const qt=mt[Ht];Se?K&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht+1,0,0,fe,ne,qt.image[bt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht+1,Re,fe,ne,qt.image[bt])}}}M(N)&&x(r.TEXTURE_CUBE_MAP),Mt.__version=Ct.version,N.onUpdate&&N.onUpdate(N)}O.__version=N.version}function ht(O,N,V,Et,Ct,Mt){const ie=c.convert(V.format,V.colorSpace),Vt=c.convert(V.type),Yt=w(V.internalFormat,ie,Vt,V.colorSpace),Ne=s.get(N),Pt=s.get(V);if(Pt.__renderTarget=N,!Ne.__hasExternalTextures){const Jt=Math.max(1,N.width>>Mt),le=Math.max(1,N.height>>Mt);Ct===r.TEXTURE_3D||Ct===r.TEXTURE_2D_ARRAY?i.texImage3D(Ct,Mt,Yt,Jt,le,N.depth,0,ie,Vt,null):i.texImage2D(Ct,Mt,Yt,Jt,le,0,ie,Vt,null)}i.bindFramebuffer(r.FRAMEBUFFER,O),re(N)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Et,Ct,Pt.__webglTexture,0,Gt(N)):(Ct===r.TEXTURE_2D||Ct>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Ct<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Et,Ct,Pt.__webglTexture,Mt),i.bindFramebuffer(r.FRAMEBUFFER,null)}function ct(O,N,V){if(r.bindRenderbuffer(r.RENDERBUFFER,O),N.depthBuffer){const Et=N.depthTexture,Ct=Et&&Et.isDepthTexture?Et.type:null,Mt=b(N.stencilBuffer,Ct),ie=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Vt=Gt(N);re(N)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Vt,Mt,N.width,N.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,Vt,Mt,N.width,N.height):r.renderbufferStorage(r.RENDERBUFFER,Mt,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,O)}else{const Et=N.textures;for(let Ct=0;Ct<Et.length;Ct++){const Mt=Et[Ct],ie=c.convert(Mt.format,Mt.colorSpace),Vt=c.convert(Mt.type),Yt=w(Mt.internalFormat,ie,Vt,Mt.colorSpace),Ne=Gt(N);V&&re(N)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ne,Yt,N.width,N.height):re(N)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ne,Yt,N.width,N.height):r.renderbufferStorage(r.RENDERBUFFER,Yt,N.width,N.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function yt(O,N){if(N&&N.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(r.FRAMEBUFFER,O),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Et=s.get(N.depthTexture);Et.__renderTarget=N,(!Et.__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),ft(N.depthTexture,0);const Ct=Et.__webglTexture,Mt=Gt(N);if(N.depthTexture.format===Jo)re(N)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Ct,0,Mt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Ct,0);else if(N.depthTexture.format===al)re(N)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Ct,0,Mt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Ct,0);else throw new Error("Unknown depthTexture format")}function Rt(O){const N=s.get(O),V=O.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==O.depthTexture){const Et=O.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),Et){const Ct=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,Et.removeEventListener("dispose",Ct)};Et.addEventListener("dispose",Ct),N.__depthDisposeCallback=Ct}N.__boundDepthTexture=Et}if(O.depthTexture&&!N.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");yt(N.__webglFramebuffer,O)}else if(V){N.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(i.bindFramebuffer(r.FRAMEBUFFER,N.__webglFramebuffer[Et]),N.__webglDepthbuffer[Et]===void 0)N.__webglDepthbuffer[Et]=r.createRenderbuffer(),ct(N.__webglDepthbuffer[Et],O,!1);else{const Ct=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=N.__webglDepthbuffer[Et];r.bindRenderbuffer(r.RENDERBUFFER,Mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ct,r.RENDERBUFFER,Mt)}}else if(i.bindFramebuffer(r.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=r.createRenderbuffer(),ct(N.__webglDepthbuffer,O,!1);else{const Et=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ct=N.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Ct),r.framebufferRenderbuffer(r.FRAMEBUFFER,Et,r.RENDERBUFFER,Ct)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function dt(O,N,V){const Et=s.get(O);N!==void 0&&ht(Et.__webglFramebuffer,O,O.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Rt(O)}function gt(O){const N=O.texture,V=s.get(O),Et=s.get(N);O.addEventListener("dispose",L);const Ct=O.textures,Mt=O.isWebGLCubeRenderTarget===!0,ie=Ct.length>1;if(ie||(Et.__webglTexture===void 0&&(Et.__webglTexture=r.createTexture()),Et.__version=N.version,f.memory.textures++),Mt){V.__webglFramebuffer=[];for(let Vt=0;Vt<6;Vt++)if(N.mipmaps&&N.mipmaps.length>0){V.__webglFramebuffer[Vt]=[];for(let Yt=0;Yt<N.mipmaps.length;Yt++)V.__webglFramebuffer[Vt][Yt]=r.createFramebuffer()}else V.__webglFramebuffer[Vt]=r.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){V.__webglFramebuffer=[];for(let Vt=0;Vt<N.mipmaps.length;Vt++)V.__webglFramebuffer[Vt]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(ie)for(let Vt=0,Yt=Ct.length;Vt<Yt;Vt++){const Ne=s.get(Ct[Vt]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=r.createTexture(),f.memory.textures++)}if(O.samples>0&&re(O)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Vt=0;Vt<Ct.length;Vt++){const Yt=Ct[Vt];V.__webglColorRenderbuffer[Vt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[Vt]);const Ne=c.convert(Yt.format,Yt.colorSpace),Pt=c.convert(Yt.type),Jt=w(Yt.internalFormat,Ne,Pt,Yt.colorSpace,O.isXRRenderTarget===!0),le=Gt(O);r.renderbufferStorageMultisample(r.RENDERBUFFER,le,Jt,O.width,O.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Vt,r.RENDERBUFFER,V.__webglColorRenderbuffer[Vt])}r.bindRenderbuffer(r.RENDERBUFFER,null),O.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),ct(V.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Mt){i.bindTexture(r.TEXTURE_CUBE_MAP,Et.__webglTexture),wt(r.TEXTURE_CUBE_MAP,N);for(let Vt=0;Vt<6;Vt++)if(N.mipmaps&&N.mipmaps.length>0)for(let Yt=0;Yt<N.mipmaps.length;Yt++)ht(V.__webglFramebuffer[Vt][Yt],O,N,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Yt);else ht(V.__webglFramebuffer[Vt],O,N,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0);M(N)&&x(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(ie){for(let Vt=0,Yt=Ct.length;Vt<Yt;Vt++){const Ne=Ct[Vt],Pt=s.get(Ne);i.bindTexture(r.TEXTURE_2D,Pt.__webglTexture),wt(r.TEXTURE_2D,Ne),ht(V.__webglFramebuffer,O,Ne,r.COLOR_ATTACHMENT0+Vt,r.TEXTURE_2D,0),M(Ne)&&x(r.TEXTURE_2D)}i.unbindTexture()}else{let Vt=r.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Vt=O.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Vt,Et.__webglTexture),wt(Vt,N),N.mipmaps&&N.mipmaps.length>0)for(let Yt=0;Yt<N.mipmaps.length;Yt++)ht(V.__webglFramebuffer[Yt],O,N,r.COLOR_ATTACHMENT0,Vt,Yt);else ht(V.__webglFramebuffer,O,N,r.COLOR_ATTACHMENT0,Vt,0);M(N)&&x(Vt),i.unbindTexture()}O.depthBuffer&&Rt(O)}function Nt(O){const N=O.textures;for(let V=0,Et=N.length;V<Et;V++){const Ct=N[V];if(M(Ct)){const Mt=P(O),ie=s.get(Ct).__webglTexture;i.bindTexture(Mt,ie),x(Mt),i.unbindTexture()}}}const pe=[],Q=[];function Bt(O){if(O.samples>0){if(re(O)===!1){const N=O.textures,V=O.width,Et=O.height;let Ct=r.COLOR_BUFFER_BIT;const Mt=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ie=s.get(O),Vt=N.length>1;if(Vt)for(let Yt=0;Yt<N.length;Yt++)i.bindFramebuffer(r.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Yt,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,ie.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Yt,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let Yt=0;Yt<N.length;Yt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Ct|=r.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Ct|=r.STENCIL_BUFFER_BIT)),Vt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ie.__webglColorRenderbuffer[Yt]);const Ne=s.get(N[Yt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ne,0)}r.blitFramebuffer(0,0,V,Et,0,0,V,Et,Ct,r.NEAREST),p===!0&&(pe.length=0,Q.length=0,pe.push(r.COLOR_ATTACHMENT0+Yt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(pe.push(Mt),Q.push(Mt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Q)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,pe))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Vt)for(let Yt=0;Yt<N.length;Yt++){i.bindFramebuffer(r.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Yt,r.RENDERBUFFER,ie.__webglColorRenderbuffer[Yt]);const Ne=s.get(N[Yt]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,ie.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Yt,r.TEXTURE_2D,Ne,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&p){const N=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[N])}}}function Gt(O){return Math.min(l.maxSamples,O.samples)}function re(O){const N=s.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function zt(O){const N=f.render.frame;v.get(O)!==N&&(v.set(O,N),O.update())}function ve(O,N){const V=O.colorSpace,Et=O.format,Ct=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||V!==ll&&V!==qs&&(We.getTransfer(V)===nn?(Et!==fa||Ct!==rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),N}function ee(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=rt,this.resetTextureUnits=st,this.setTexture2D=ft,this.setTexture2DArray=X,this.setTexture3D=nt,this.setTextureCube=Z,this.rebindTextures=dt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=re}function sR(r,t){function i(s,l=qs){let c;const f=We.getTransfer(l);if(s===rs)return r.UNSIGNED_BYTE;if(s===Im)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Fm)return r.UNSIGNED_SHORT_5_5_5_1;if(s===Ox)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===Px)return r.BYTE;if(s===Lx)return r.SHORT;if(s===Tc)return r.UNSIGNED_SHORT;if(s===Bm)return r.INT;if(s===Br)return r.UNSIGNED_INT;if(s===Ua)return r.FLOAT;if(s===da)return r.HALF_FLOAT;if(s===zx)return r.ALPHA;if(s===Bx)return r.RGB;if(s===fa)return r.RGBA;if(s===Ix)return r.LUMINANCE;if(s===Fx)return r.LUMINANCE_ALPHA;if(s===Jo)return r.DEPTH_COMPONENT;if(s===al)return r.DEPTH_STENCIL;if(s===Hm)return r.RED;if(s===Gm)return r.RED_INTEGER;if(s===Hx)return r.RG;if(s===Vm)return r.RG_INTEGER;if(s===km)return r.RGBA_INTEGER;if(s===Sh||s===Mh||s===Th||s===Eh)if(f===nn)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Sh)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Mh)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Th)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Eh)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Sh)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Mh)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Th)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Eh)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===am||s===sm||s===rm||s===om)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===am)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===sm)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===rm)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===om)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===lm||s===cm||s===um)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===lm||s===cm)return f===nn?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===um)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===hm||s===fm||s===dm||s===pm||s===mm||s===gm||s===vm||s===_m||s===ym||s===xm||s===Sm||s===Mm||s===Tm||s===Em)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===hm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===fm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===dm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===pm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===mm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===gm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===vm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===_m)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===ym)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===xm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Sm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Mm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Tm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Em)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===bh||s===bm||s===Am)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===bh)return f===nn?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===bm)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Am)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Gx||s===wm||s===Rm||s===Cm)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===bh)return c.COMPRESSED_RED_RGTC1_EXT;if(s===wm)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Rm)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Cm)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===il?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}class rR extends Pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Or extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const oR={type:"move"};class Ip{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Or,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Or,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Or,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,f=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){f=!0;for(const E of t.hand.values()){const M=i.getJointPose(E,s),x=this._getHandJoint(m,E);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const v=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],_=v.position.distanceTo(g.position),y=.02,T=.005;m.inputState.pinching&&_>y+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&_<=y-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(oR)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=f!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new Or;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const lR=`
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

}`;class uR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){const l=new fi,c=t.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new Fe({vertexShader:lR,fragmentShader:cR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new qe(new zi(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hR extends Fr{constructor(t,i){super();const s=this;let l=null,c=1,f=null,d="local-floor",p=1,m=null,v=null,g=null,_=null,y=null,T=null;const E=new uR,M=i.getContextAttributes();let x=null,P=null;const w=[],b=[],W=new Xt;let B=null;const L=new Pi;L.viewport=new Tn;const z=new Pi;z.viewport=new Tn;const D=[L,z],C=new rR;let H=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let Y=w[U];return Y===void 0&&(Y=new Ip,w[U]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(U){let Y=w[U];return Y===void 0&&(Y=new Ip,w[U]=Y),Y.getGripSpace()},this.getHand=function(U){let Y=w[U];return Y===void 0&&(Y=new Ip,w[U]=Y),Y.getHandSpace()};function rt(U){const Y=b.indexOf(U.inputSource);if(Y===-1)return;const ht=w[Y];ht!==void 0&&(ht.update(U.inputSource,U.frame,m||f),ht.dispatchEvent({type:U.type,data:U.inputSource}))}function pt(){l.removeEventListener("select",rt),l.removeEventListener("selectstart",rt),l.removeEventListener("selectend",rt),l.removeEventListener("squeeze",rt),l.removeEventListener("squeezestart",rt),l.removeEventListener("squeezeend",rt),l.removeEventListener("end",pt),l.removeEventListener("inputsourceschange",ft);for(let U=0;U<w.length;U++){const Y=b[U];Y!==null&&(b[U]=null,w[U].disconnect(Y))}H=null,st=null,E.reset(),t.setRenderTarget(x),y=null,_=null,g=null,l=null,P=null,It.stop(),s.isPresenting=!1,t.setPixelRatio(B),t.setSize(W.width,W.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){c=U,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){d=U,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||f},this.setReferenceSpace=function(U){m=U},this.getBaseLayer=function(){return _!==null?_:y},this.getBinding=function(){return g},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(U){if(l=U,l!==null){if(x=t.getRenderTarget(),l.addEventListener("select",rt),l.addEventListener("selectstart",rt),l.addEventListener("selectend",rt),l.addEventListener("squeeze",rt),l.addEventListener("squeezestart",rt),l.addEventListener("squeezeend",rt),l.addEventListener("end",pt),l.addEventListener("inputsourceschange",ft),M.xrCompatible!==!0&&await i.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(W),l.renderState.layers===void 0){const Y={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,Y),l.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),P=new Oi(y.framebufferWidth,y.framebufferHeight,{format:fa,type:rs,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let Y=null,ht=null,ct=null;M.depth&&(ct=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Y=M.stencil?al:Jo,ht=M.stencil?il:Br);const yt={colorFormat:i.RGBA8,depthFormat:ct,scaleFactor:c};g=new XRWebGLBinding(l,i),_=g.createProjectionLayer(yt),l.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),P=new Oi(_.textureWidth,_.textureHeight,{format:fa,type:rs,depthTexture:new tS(_.textureWidth,_.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(p),m=null,f=await l.requestReferenceSpace(d),It.setContext(l),It.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function ft(U){for(let Y=0;Y<U.removed.length;Y++){const ht=U.removed[Y],ct=b.indexOf(ht);ct>=0&&(b[ct]=null,w[ct].disconnect(ht))}for(let Y=0;Y<U.added.length;Y++){const ht=U.added[Y];let ct=b.indexOf(ht);if(ct===-1){for(let Rt=0;Rt<w.length;Rt++)if(Rt>=b.length){b.push(ht),ct=Rt;break}else if(b[Rt]===null){b[Rt]=ht,ct=Rt;break}if(ct===-1)break}const yt=w[ct];yt&&yt.connect(ht)}}const X=new I,nt=new I;function Z(U,Y,ht){X.setFromMatrixPosition(Y.matrixWorld),nt.setFromMatrixPosition(ht.matrixWorld);const ct=X.distanceTo(nt),yt=Y.projectionMatrix.elements,Rt=ht.projectionMatrix.elements,dt=yt[14]/(yt[10]-1),gt=yt[14]/(yt[10]+1),Nt=(yt[9]+1)/yt[5],pe=(yt[9]-1)/yt[5],Q=(yt[8]-1)/yt[0],Bt=(Rt[8]+1)/Rt[0],Gt=dt*Q,re=dt*Bt,zt=ct/(-Q+Bt),ve=zt*-Q;if(Y.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(ve),U.translateZ(zt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),yt[10]===-1)U.projectionMatrix.copy(Y.projectionMatrix),U.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const ee=dt+zt,O=gt+zt,N=Gt-ve,V=re+(ct-ve),Et=Nt*gt/O*ee,Ct=pe*gt/O*ee;U.projectionMatrix.makePerspective(N,V,Et,Ct,ee,O),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function G(U,Y){Y===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(Y.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(l===null)return;let Y=U.near,ht=U.far;E.texture!==null&&(E.depthNear>0&&(Y=E.depthNear),E.depthFar>0&&(ht=E.depthFar)),C.near=z.near=L.near=Y,C.far=z.far=L.far=ht,(H!==C.near||st!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),H=C.near,st=C.far),L.layers.mask=U.layers.mask|2,z.layers.mask=U.layers.mask|4,C.layers.mask=L.layers.mask|z.layers.mask;const ct=U.parent,yt=C.cameras;G(C,ct);for(let Rt=0;Rt<yt.length;Rt++)G(yt[Rt],ct);yt.length===2?Z(C,L,z):C.projectionMatrix.copy(L.projectionMatrix),$(U,C,ct)};function $(U,Y,ht){ht===null?U.matrix.copy(Y.matrixWorld):(U.matrix.copy(ht.matrixWorld),U.matrix.invert(),U.matrix.multiply(Y.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(Y.projectionMatrix),U.projectionMatrixInverse.copy(Y.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Ec*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(_===null&&y===null))return p},this.setFoveation=function(U){p=U,_!==null&&(_.fixedFoveation=U),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=U)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(C)};let _t=null;function wt(U,Y){if(v=Y.getViewerPose(m||f),T=Y,v!==null){const ht=v.views;y!==null&&(t.setRenderTargetFramebuffer(P,y.framebuffer),t.setRenderTarget(P));let ct=!1;ht.length!==C.cameras.length&&(C.cameras.length=0,ct=!0);for(let Rt=0;Rt<ht.length;Rt++){const dt=ht[Rt];let gt=null;if(y!==null)gt=y.getViewport(dt);else{const pe=g.getViewSubImage(_,dt);gt=pe.viewport,Rt===0&&(t.setRenderTargetTextures(P,pe.colorTexture,_.ignoreDepthValues?void 0:pe.depthStencilTexture),t.setRenderTarget(P))}let Nt=D[Rt];Nt===void 0&&(Nt=new Pi,Nt.layers.enable(Rt),Nt.viewport=new Tn,D[Rt]=Nt),Nt.matrix.fromArray(dt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(dt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(gt.x,gt.y,gt.width,gt.height),Rt===0&&(C.matrix.copy(Nt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ct===!0&&C.cameras.push(Nt)}const yt=l.enabledFeatures;if(yt&&yt.includes("depth-sensing")){const Rt=g.getDepthInformation(ht[0]);Rt&&Rt.isValid&&Rt.texture&&E.init(t,Rt,l.renderState)}}for(let ht=0;ht<w.length;ht++){const ct=b[ht],yt=w[ht];ct!==null&&yt!==void 0&&yt.update(ct,Y,m||f)}_t&&_t(U,Y),Y.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Y}),T=null}const It=new $x;It.setAnimationLoop(wt),this.setAnimationLoop=function(U){_t=U},this.dispose=function(){}}}const Cr=new ma,fR=new Ke;function dR(r,t){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function s(M,x){x.color.getRGB(M.fogColor.value,Kx(r)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,P,w,b){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(M,x):x.isMeshToonMaterial?(c(M,x),g(M,x)):x.isMeshPhongMaterial?(c(M,x),v(M,x)):x.isMeshStandardMaterial?(c(M,x),_(M,x),x.isMeshPhysicalMaterial&&y(M,x,b)):x.isMeshMatcapMaterial?(c(M,x),T(M,x)):x.isMeshDepthMaterial?c(M,x):x.isMeshDistanceMaterial?(c(M,x),E(M,x)):x.isMeshNormalMaterial?c(M,x):x.isLineBasicMaterial?(f(M,x),x.isLineDashedMaterial&&d(M,x)):x.isPointsMaterial?p(M,x,P,w):x.isSpriteMaterial?m(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===hi&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===hi&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const P=t.get(x),w=P.envMap,b=P.envMapRotation;w&&(M.envMap.value=w,Cr.copy(b),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),M.envMapRotation.value.setFromMatrix4(fR.makeRotationFromEuler(Cr)),M.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function f(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function d(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function p(M,x,P,w){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*P,M.scale.value=w*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function m(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function v(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function g(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function _(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function y(M,x,P){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===hi&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=P.texture,M.transmissionSamplerSize.value.set(P.width,P.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function T(M,x){x.matcap&&(M.matcap.value=x.matcap)}function E(M,x){const P=t.get(x).light;M.referencePosition.value.setFromMatrixPosition(P.matrixWorld),M.nearDistance.value=P.shadow.camera.near,M.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function pR(r,t,i,s){let l={},c={},f=[];const d=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function p(P,w){const b=w.program;s.uniformBlockBinding(P,b)}function m(P,w){let b=l[P.id];b===void 0&&(T(P),b=v(P),l[P.id]=b,P.addEventListener("dispose",M));const W=w.program;s.updateUBOMapping(P,W);const B=t.render.frame;c[P.id]!==B&&(_(P),c[P.id]=B)}function v(P){const w=g();P.__bindingPointIndex=w;const b=r.createBuffer(),W=P.__size,B=P.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,W,B),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,w,b),b}function g(){for(let P=0;P<d;P++)if(f.indexOf(P)===-1)return f.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(P){const w=l[P.id],b=P.uniforms,W=P.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let B=0,L=b.length;B<L;B++){const z=Array.isArray(b[B])?b[B]:[b[B]];for(let D=0,C=z.length;D<C;D++){const H=z[D];if(y(H,B,D,W)===!0){const st=H.__offset,rt=Array.isArray(H.value)?H.value:[H.value];let pt=0;for(let ft=0;ft<rt.length;ft++){const X=rt[ft],nt=E(X);typeof X=="number"||typeof X=="boolean"?(H.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,st+pt,H.__data)):X.isMatrix3?(H.__data[0]=X.elements[0],H.__data[1]=X.elements[1],H.__data[2]=X.elements[2],H.__data[3]=0,H.__data[4]=X.elements[3],H.__data[5]=X.elements[4],H.__data[6]=X.elements[5],H.__data[7]=0,H.__data[8]=X.elements[6],H.__data[9]=X.elements[7],H.__data[10]=X.elements[8],H.__data[11]=0):(X.toArray(H.__data,pt),pt+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,st,H.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function y(P,w,b,W){const B=P.value,L=w+"_"+b;if(W[L]===void 0)return typeof B=="number"||typeof B=="boolean"?W[L]=B:W[L]=B.clone(),!0;{const z=W[L];if(typeof B=="number"||typeof B=="boolean"){if(z!==B)return W[L]=B,!0}else if(z.equals(B)===!1)return z.copy(B),!0}return!1}function T(P){const w=P.uniforms;let b=0;const W=16;for(let L=0,z=w.length;L<z;L++){const D=Array.isArray(w[L])?w[L]:[w[L]];for(let C=0,H=D.length;C<H;C++){const st=D[C],rt=Array.isArray(st.value)?st.value:[st.value];for(let pt=0,ft=rt.length;pt<ft;pt++){const X=rt[pt],nt=E(X),Z=b%W,G=Z%nt.boundary,$=Z+G;b+=G,$!==0&&W-$<nt.storage&&(b+=W-$),st.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),st.__offset=b,b+=nt.storage}}}const B=b%W;return B>0&&(b+=W-B),P.__size=b,P.__cache={},this}function E(P){const w={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(w.boundary=4,w.storage=4):P.isVector2?(w.boundary=8,w.storage=8):P.isVector3||P.isColor?(w.boundary=16,w.storage=12):P.isVector4?(w.boundary=16,w.storage=16):P.isMatrix3?(w.boundary=48,w.storage=48):P.isMatrix4?(w.boundary=64,w.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),w}function M(P){const w=P.target;w.removeEventListener("dispose",M);const b=f.indexOf(w.__bindingPointIndex);f.splice(b,1),r.deleteBuffer(l[w.id]),delete l[w.id],delete c[w.id]}function x(){for(const P in l)r.deleteBuffer(l[P]);f=[],l={},c={}}return{bind:p,update:m,dispose:x}}class mR{constructor(t={}){const{canvas:i=aE(),context:s=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:_=!1}=t;this.isWebGLRenderer=!0;let y;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=s.getContextAttributes().alpha}else y=f;const T=new Uint32Array(4),E=new Int32Array(4);let M=null,x=null;const P=[],w=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ui,this.toneMapping=Zs,this.toneMappingExposure=1;const b=this;let W=!1,B=0,L=0,z=null,D=-1,C=null;const H=new Tn,st=new Tn;let rt=null;const pt=new ge(0);let ft=0,X=i.width,nt=i.height,Z=1,G=null,$=null;const _t=new Tn(0,0,X,nt),wt=new Tn(0,0,X,nt);let It=!1;const U=new Ym;let Y=!1,ht=!1;const ct=new Ke,yt=new Ke,Rt=new I,dt=new Tn,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function pe(){return z===null?Z:1}let Q=s;function Bt(A,k){return i.getContext(A,k)}try{const A={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Om}`),i.addEventListener("webglcontextlost",bt,!1),i.addEventListener("webglcontextrestored",Ht,!1),i.addEventListener("webglcontextcreationerror",qt,!1),Q===null){const k="webgl2";if(Q=Bt(k,A),Q===null)throw Bt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Gt,re,zt,ve,ee,O,N,V,Et,Ct,Mt,ie,Vt,Yt,Ne,Pt,Jt,le,fe,ne,Re,Se,je,K;function kt(){Gt=new x2(Q),Gt.init(),Se=new sR(Q,Gt),re=new p2(Q,Gt,t,Se),zt=new nR(Q,Gt),re.reverseDepthBuffer&&_&&zt.buffers.depth.setReversed(!0),ve=new T2(Q),ee=new Gw,O=new aR(Q,Gt,zt,ee,re,Se,ve),N=new g2(b),V=new y2(b),Et=new DE(Q),je=new f2(Q,Et),Ct=new S2(Q,Et,ve,je),Mt=new b2(Q,Ct,Et,ve),fe=new E2(Q,re,O),Pt=new m2(ee),ie=new Hw(b,N,V,Gt,re,je,Pt),Vt=new dR(b,ee),Yt=new kw,Ne=new Zw(Gt),le=new h2(b,N,V,zt,Mt,y,p),Jt=new tR(b,Mt,re),K=new pR(Q,ve,re,zt),ne=new d2(Q,Gt,ve),Re=new M2(Q,Gt,ve),ve.programs=ie.programs,b.capabilities=re,b.extensions=Gt,b.properties=ee,b.renderLists=Yt,b.shadowMap=Jt,b.state=zt,b.info=ve}kt();const mt=new hR(b,Q);this.xr=mt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const A=Gt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Gt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A!==void 0&&(Z=A,this.setSize(X,nt,!1))},this.getSize=function(A){return A.set(X,nt)},this.setSize=function(A,k,at=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,nt=k,i.width=Math.floor(A*Z),i.height=Math.floor(k*Z),at===!0&&(i.style.width=A+"px",i.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(X*Z,nt*Z).floor()},this.setDrawingBufferSize=function(A,k,at){X=A,nt=k,Z=at,i.width=Math.floor(A*at),i.height=Math.floor(k*at),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(H)},this.getViewport=function(A){return A.copy(_t)},this.setViewport=function(A,k,at,it){A.isVector4?_t.set(A.x,A.y,A.z,A.w):_t.set(A,k,at,it),zt.viewport(H.copy(_t).multiplyScalar(Z).round())},this.getScissor=function(A){return A.copy(wt)},this.setScissor=function(A,k,at,it){A.isVector4?wt.set(A.x,A.y,A.z,A.w):wt.set(A,k,at,it),zt.scissor(st.copy(wt).multiplyScalar(Z).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(A){zt.setScissorTest(It=A)},this.setOpaqueSort=function(A){G=A},this.setTransparentSort=function(A){$=A},this.getClearColor=function(A){return A.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor.apply(le,arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha.apply(le,arguments)},this.clear=function(A=!0,k=!0,at=!0){let it=0;if(A){let j=!1;if(z!==null){const Dt=z.texture.format;j=Dt===km||Dt===Vm||Dt===Gm}if(j){const Dt=z.texture.type,At=Dt===rs||Dt===Br||Dt===Tc||Dt===il||Dt===Im||Dt===Fm,Zt=le.getClearColor(),$t=le.getClearAlpha(),ce=Zt.r,Kt=Zt.g,Lt=Zt.b;At?(T[0]=ce,T[1]=Kt,T[2]=Lt,T[3]=$t,Q.clearBufferuiv(Q.COLOR,0,T)):(E[0]=ce,E[1]=Kt,E[2]=Lt,E[3]=$t,Q.clearBufferiv(Q.COLOR,0,E))}else it|=Q.COLOR_BUFFER_BIT}k&&(it|=Q.DEPTH_BUFFER_BIT),at&&(it|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",bt,!1),i.removeEventListener("webglcontextrestored",Ht,!1),i.removeEventListener("webglcontextcreationerror",qt,!1),Yt.dispose(),Ne.dispose(),ee.dispose(),N.dispose(),V.dispose(),Mt.dispose(),je.dispose(),K.dispose(),ie.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",In),mt.removeEventListener("sessionend",Vr),$i.stop()};function bt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),W=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),W=!1;const A=ve.autoReset,k=Jt.enabled,at=Jt.autoUpdate,it=Jt.needsUpdate,j=Jt.type;kt(),ve.autoReset=A,Jt.enabled=k,Jt.autoUpdate=at,Jt.needsUpdate=it,Jt.type=j}function qt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function _e(A){const k=A.target;k.removeEventListener("dispose",_e),ze(k)}function ze(A){vn(A),ee.remove(A)}function vn(A){const k=ee.get(A).programs;k!==void 0&&(k.forEach(function(at){ie.releaseProgram(at)}),A.isShaderMaterial&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,at,it,j,Dt){k===null&&(k=gt);const At=j.isMesh&&j.matrixWorld.determinant()<0,Zt=Ac(A,k,at,it,j);zt.setMaterial(it,At);let $t=at.index,ce=1;if(it.wireframe===!0){if($t=Ct.getWireframeAttribute(at),$t===void 0)return;ce=2}const Kt=at.drawRange,Lt=at.attributes.position;let ye=Kt.start*ce,Ue=(Kt.start+Kt.count)*ce;Dt!==null&&(ye=Math.max(ye,Dt.start*ce),Ue=Math.min(Ue,(Dt.start+Dt.count)*ce)),$t!==null?(ye=Math.max(ye,0),Ue=Math.min(Ue,$t.count)):Lt!=null&&(ye=Math.max(ye,0),Ue=Math.min(Ue,Lt.count));const xe=Ue-ye;if(xe<0||xe===1/0)return;je.setup(j,it,Zt,at,$t);let ke,Ut=ne;if($t!==null&&(ke=Et.get($t),Ut=Re,Ut.setIndex(ke)),j.isMesh)it.wireframe===!0?(zt.setLineWidth(it.wireframeLinewidth*pe()),Ut.setMode(Q.LINES)):Ut.setMode(Q.TRIANGLES);else if(j.isLine){let te=it.linewidth;te===void 0&&(te=1),zt.setLineWidth(te*pe()),j.isLineSegments?Ut.setMode(Q.LINES):j.isLineLoop?Ut.setMode(Q.LINE_LOOP):Ut.setMode(Q.LINE_STRIP)}else j.isPoints?Ut.setMode(Q.POINTS):j.isSprite&&Ut.setMode(Q.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Ut.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))Ut.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const te=j._multiDrawStarts,_n=j._multiDrawCounts,Me=j._multiDrawCount,En=$t?Et.get($t).bytesPerElement:1,Yn=ee.get(it).currentProgram.getUniforms();for(let ue=0;ue<Me;ue++)Yn.setValue(Q,"_gl_DrawID",ue),Ut.render(te[ue]/En,_n[ue])}else if(j.isInstancedMesh)Ut.renderInstances(ye,xe,j.count);else if(at.isInstancedBufferGeometry){const te=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,_n=Math.min(at.instanceCount,te);Ut.renderInstances(ye,xe,_n)}else Ut.render(ye,xe)};function Ee(A,k,at){A.transparent===!0&&A.side===ai&&A.forceSinglePass===!1?(A.side=hi,A.needsUpdate=!0,Ii(A,k,at),A.side=Ks,A.needsUpdate=!0,Ii(A,k,at),A.side=ai):Ii(A,k,at)}this.compile=function(A,k,at=null){at===null&&(at=A),x=Ne.get(at),x.init(k),w.push(x),at.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(x.pushLight(j),j.castShadow&&x.pushShadow(j))}),A!==at&&A.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(x.pushLight(j),j.castShadow&&x.pushShadow(j))}),x.setupLights();const it=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Dt=j.material;if(Dt)if(Array.isArray(Dt))for(let At=0;At<Dt.length;At++){const Zt=Dt[At];Ee(Zt,at,j),it.add(Zt)}else Ee(Dt,at,j),it.add(Dt)}),w.pop(),x=null,it},this.compileAsync=function(A,k,at=null){const it=this.compile(A,k,at);return new Promise(j=>{function Dt(){if(it.forEach(function(At){ee.get(At).currentProgram.isReady()&&it.delete(At)}),it.size===0){j(A);return}setTimeout(Dt,10)}Gt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Qe=null;function An(A){Qe&&Qe(A)}function In(){$i.stop()}function Vr(){$i.start()}const $i=new $x;$i.setAnimationLoop(An),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(A){Qe=A,mt.setAnimationLoop(A),A===null?$i.stop():$i.start()},mt.addEventListener("sessionstart",In),mt.addEventListener("sessionend",Vr),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(k),k=mt.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,k,z),x=Ne.get(A,w.length),x.init(k),w.push(x),yt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),U.setFromProjectionMatrix(yt),ht=this.localClippingEnabled,Y=Pt.init(this.clippingPlanes,ht),M=Yt.get(A,P.length),M.init(),P.push(M),mt.enabled===!0&&mt.isPresenting===!0){const Dt=b.xr.getDepthSensingMesh();Dt!==null&&Qs(Dt,k,-1/0,b.sortObjects)}Qs(A,k,0,b.sortObjects),M.finish(),b.sortObjects===!0&&M.sort(G,$),Nt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Nt&&le.addToRenderList(M,A),this.info.render.frame++,Y===!0&&Pt.beginShadows();const at=x.state.shadowsArray;Jt.render(at,A,k),Y===!0&&Pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const it=M.opaque,j=M.transmissive;if(x.setupLights(),k.isArrayCamera){const Dt=k.cameras;if(j.length>0)for(let At=0,Zt=Dt.length;At<Zt;At++){const $t=Dt[At];La(it,j,A,$t)}Nt&&le.render(A);for(let At=0,Zt=Dt.length;At<Zt;At++){const $t=Dt[At];Pa(M,A,$t,$t.viewport)}}else j.length>0&&La(it,j,A,k),Nt&&le.render(A),Pa(M,A,k);z!==null&&(O.updateMultisampleRenderTarget(z),O.updateRenderTargetMipmap(z)),A.isScene===!0&&A.onAfterRender(b,A,k),je.resetDefaultState(),D=-1,C=null,w.pop(),w.length>0?(x=w[w.length-1],Y===!0&&Pt.setGlobalState(b.clippingPlanes,x.state.camera)):x=null,P.pop(),P.length>0?M=P[P.length-1]:M=null};function Qs(A,k,at,it){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)at=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)x.pushLight(A),A.castShadow&&x.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||U.intersectsSprite(A)){it&&dt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(yt);const At=Mt.update(A),Zt=A.material;Zt.visible&&M.push(A,At,Zt,at,dt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||U.intersectsObject(A))){const At=Mt.update(A),Zt=A.material;if(it&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),dt.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),dt.copy(At.boundingSphere.center)),dt.applyMatrix4(A.matrixWorld).applyMatrix4(yt)),Array.isArray(Zt)){const $t=At.groups;for(let ce=0,Kt=$t.length;ce<Kt;ce++){const Lt=$t[ce],ye=Zt[Lt.materialIndex];ye&&ye.visible&&M.push(A,At,ye,at,dt.z,Lt)}}else Zt.visible&&M.push(A,At,Zt,at,dt.z,null)}}const Dt=A.children;for(let At=0,Zt=Dt.length;At<Zt;At++)Qs(Dt[At],k,at,it)}function Pa(A,k,at,it){const j=A.opaque,Dt=A.transmissive,At=A.transparent;x.setupLightsView(at),Y===!0&&Pt.setGlobalState(b.clippingPlanes,at),it&&zt.viewport(H.copy(it)),j.length>0&&ta(j,k,at),Dt.length>0&&ta(Dt,k,at),At.length>0&&ta(At,k,at),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function La(A,k,at,it){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[it.id]===void 0&&(x.state.transmissionRenderTarget[it.id]=new Oi(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?da:rs,minFilter:Lr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));const Dt=x.state.transmissionRenderTarget[it.id],At=it.viewport||H;Dt.setSize(At.z,At.w);const Zt=b.getRenderTarget();b.setRenderTarget(Dt),b.getClearColor(pt),ft=b.getClearAlpha(),ft<1&&b.setClearColor(16777215,.5),b.clear(),Nt&&le.render(at);const $t=b.toneMapping;b.toneMapping=Zs;const ce=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),x.setupLightsView(it),Y===!0&&Pt.setGlobalState(b.clippingPlanes,it),ta(A,at,it),O.updateMultisampleRenderTarget(Dt),O.updateRenderTargetMipmap(Dt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Lt=0,ye=k.length;Lt<ye;Lt++){const Ue=k[Lt],xe=Ue.object,ke=Ue.geometry,Ut=Ue.material,te=Ue.group;if(Ut.side===ai&&xe.layers.test(it.layers)){const _n=Ut.side;Ut.side=hi,Ut.needsUpdate=!0,Bi(xe,at,it,ke,Ut,te),Ut.side=_n,Ut.needsUpdate=!0,Kt=!0}}Kt===!0&&(O.updateMultisampleRenderTarget(Dt),O.updateRenderTargetMipmap(Dt))}b.setRenderTarget(Zt),b.setClearColor(pt,ft),ce!==void 0&&(it.viewport=ce),b.toneMapping=$t}function ta(A,k,at){const it=k.isScene===!0?k.overrideMaterial:null;for(let j=0,Dt=A.length;j<Dt;j++){const At=A[j],Zt=At.object,$t=At.geometry,ce=it===null?At.material:it,Kt=At.group;Zt.layers.test(at.layers)&&Bi(Zt,k,at,$t,ce,Kt)}}function Bi(A,k,at,it,j,Dt){A.onBeforeRender(b,k,at,it,j,Dt),A.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(b,k,at,it,A,Dt),j.transparent===!0&&j.side===ai&&j.forceSinglePass===!1?(j.side=hi,j.needsUpdate=!0,b.renderBufferDirect(at,k,it,j,A,Dt),j.side=Ks,j.needsUpdate=!0,b.renderBufferDirect(at,k,it,j,A,Dt),j.side=ai):b.renderBufferDirect(at,k,it,j,A,Dt),A.onAfterRender(b,k,at,it,j,Dt)}function Ii(A,k,at){k.isScene!==!0&&(k=gt);const it=ee.get(A),j=x.state.lights,Dt=x.state.shadowsArray,At=j.state.version,Zt=ie.getParameters(A,j.state,Dt,k,at),$t=ie.getProgramCacheKey(Zt);let ce=it.programs;it.environment=A.isMeshStandardMaterial?k.environment:null,it.fog=k.fog,it.envMap=(A.isMeshStandardMaterial?V:N).get(A.envMap||it.environment),it.envMapRotation=it.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,ce===void 0&&(A.addEventListener("dispose",_e),ce=new Map,it.programs=ce);let Kt=ce.get($t);if(Kt!==void 0){if(it.currentProgram===Kt&&it.lightsStateVersion===At)return cs(A,Zt),Kt}else Zt.uniforms=ie.getUniforms(A),A.onBeforeCompile(Zt,b),Kt=ie.acquireProgram(Zt,$t),ce.set($t,Kt),it.uniforms=Zt.uniforms;const Lt=it.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Lt.clippingPlanes=Pt.uniform),cs(A,Zt),it.needsLights=Tt(A),it.lightsStateVersion=At,it.needsLights&&(Lt.ambientLightColor.value=j.state.ambient,Lt.lightProbe.value=j.state.probe,Lt.directionalLights.value=j.state.directional,Lt.directionalLightShadows.value=j.state.directionalShadow,Lt.spotLights.value=j.state.spot,Lt.spotLightShadows.value=j.state.spotShadow,Lt.rectAreaLights.value=j.state.rectArea,Lt.ltc_1.value=j.state.rectAreaLTC1,Lt.ltc_2.value=j.state.rectAreaLTC2,Lt.pointLights.value=j.state.point,Lt.pointLightShadows.value=j.state.pointShadow,Lt.hemisphereLights.value=j.state.hemi,Lt.directionalShadowMap.value=j.state.directionalShadowMap,Lt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Lt.spotShadowMap.value=j.state.spotShadowMap,Lt.spotLightMatrix.value=j.state.spotLightMatrix,Lt.spotLightMap.value=j.state.spotLightMap,Lt.pointShadowMap.value=j.state.pointShadowMap,Lt.pointShadowMatrix.value=j.state.pointShadowMatrix),it.currentProgram=Kt,it.uniformsList=null,Kt}function va(A){if(A.uniformsList===null){const k=A.currentProgram.getUniforms();A.uniformsList=Ah.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function cs(A,k){const at=ee.get(A);at.outputColorSpace=k.outputColorSpace,at.batching=k.batching,at.batchingColor=k.batchingColor,at.instancing=k.instancing,at.instancingColor=k.instancingColor,at.instancingMorph=k.instancingMorph,at.skinning=k.skinning,at.morphTargets=k.morphTargets,at.morphNormals=k.morphNormals,at.morphColors=k.morphColors,at.morphTargetsCount=k.morphTargetsCount,at.numClippingPlanes=k.numClippingPlanes,at.numIntersection=k.numClipIntersection,at.vertexAlphas=k.vertexAlphas,at.vertexTangents=k.vertexTangents,at.toneMapping=k.toneMapping}function Ac(A,k,at,it,j){k.isScene!==!0&&(k=gt),O.resetTextureUnits();const Dt=k.fog,At=it.isMeshStandardMaterial?k.environment:null,Zt=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ll,$t=(it.isMeshStandardMaterial?V:N).get(it.envMap||At),ce=it.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Kt=!!at.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Lt=!!at.morphAttributes.position,ye=!!at.morphAttributes.normal,Ue=!!at.morphAttributes.color;let xe=Zs;it.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(xe=b.toneMapping);const ke=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Ut=ke!==void 0?ke.length:0,te=ee.get(it),_n=x.state.lights;if(Y===!0&&(ht===!0||A!==C)){const He=A===C&&it.id===D;Pt.setState(it,A,He)}let Me=!1;it.version===te.__version?(te.needsLights&&te.lightsStateVersion!==_n.state.version||te.outputColorSpace!==Zt||j.isBatchedMesh&&te.batching===!1||!j.isBatchedMesh&&te.batching===!0||j.isBatchedMesh&&te.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&te.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&te.instancing===!1||!j.isInstancedMesh&&te.instancing===!0||j.isSkinnedMesh&&te.skinning===!1||!j.isSkinnedMesh&&te.skinning===!0||j.isInstancedMesh&&te.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&te.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&te.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&te.instancingMorph===!1&&j.morphTexture!==null||te.envMap!==$t||it.fog===!0&&te.fog!==Dt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==Pt.numPlanes||te.numIntersection!==Pt.numIntersection)||te.vertexAlphas!==ce||te.vertexTangents!==Kt||te.morphTargets!==Lt||te.morphNormals!==ye||te.morphColors!==Ue||te.toneMapping!==xe||te.morphTargetsCount!==Ut)&&(Me=!0):(Me=!0,te.__version=it.version);let En=te.currentProgram;Me===!0&&(En=Ii(it,k,j));let Yn=!1,ue=!1,Qt=!1;const se=En.getUniforms(),an=te.uniforms;if(zt.useProgram(En.program)&&(Yn=!0,ue=!0,Qt=!0),it.id!==D&&(D=it.id,ue=!0),Yn||C!==A){zt.buffers.depth.getReversed()?(ct.copy(A.projectionMatrix),rE(ct),oE(ct),se.setValue(Q,"projectionMatrix",ct)):se.setValue(Q,"projectionMatrix",A.projectionMatrix),se.setValue(Q,"viewMatrix",A.matrixWorldInverse);const de=se.map.cameraPosition;de!==void 0&&de.setValue(Q,Rt.setFromMatrixPosition(A.matrixWorld)),re.logarithmicDepthBuffer&&se.setValue(Q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&se.setValue(Q,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,ue=!0,Qt=!0)}if(j.isSkinnedMesh){se.setOptional(Q,j,"bindMatrix"),se.setOptional(Q,j,"bindMatrixInverse");const He=j.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),se.setValue(Q,"boneTexture",He.boneTexture,O))}j.isBatchedMesh&&(se.setOptional(Q,j,"batchingTexture"),se.setValue(Q,"batchingTexture",j._matricesTexture,O),se.setOptional(Q,j,"batchingIdTexture"),se.setValue(Q,"batchingIdTexture",j._indirectTexture,O),se.setOptional(Q,j,"batchingColorTexture"),j._colorsTexture!==null&&se.setValue(Q,"batchingColorTexture",j._colorsTexture,O));const xn=at.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&fe.update(j,at,En),(ue||te.receiveShadow!==j.receiveShadow)&&(te.receiveShadow=j.receiveShadow,se.setValue(Q,"receiveShadow",j.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(an.envMap.value=$t,an.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&k.environment!==null&&(an.envMapIntensity.value=k.environmentIntensity),ue&&(se.setValue(Q,"toneMappingExposure",b.toneMappingExposure),te.needsLights&&pl(an,Qt),Dt&&it.fog===!0&&Vt.refreshFogUniforms(an,Dt),Vt.refreshMaterialUniforms(an,it,Z,nt,x.state.transmissionRenderTarget[A.id]),Ah.upload(Q,va(te),an,O)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Ah.upload(Q,va(te),an,O),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&se.setValue(Q,"center",j.center),se.setValue(Q,"modelViewMatrix",j.modelViewMatrix),se.setValue(Q,"normalMatrix",j.normalMatrix),se.setValue(Q,"modelMatrix",j.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const He=it.uniformsGroups;for(let de=0,pn=He.length;de<pn;de++){const Fn=He[de];K.update(Fn,En),K.bind(Fn,En)}}return En}function pl(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Tt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,k,at){ee.get(A.texture).__webglTexture=k,ee.get(A.depthTexture).__webglTexture=at;const it=ee.get(A);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=at===void 0,it.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,k){const at=ee.get(A);at.__webglFramebuffer=k,at.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,at=0){z=A,B=k,L=at;let it=!0,j=null,Dt=!1,At=!1;if(A){const $t=ee.get(A);if($t.__useDefaultFramebuffer!==void 0)zt.bindFramebuffer(Q.FRAMEBUFFER,null),it=!1;else if($t.__webglFramebuffer===void 0)O.setupRenderTarget(A);else if($t.__hasExternalTextures)O.rebindTextures(A,ee.get(A.texture).__webglTexture,ee.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Lt=A.depthTexture;if($t.__boundDepthTexture!==Lt){if(Lt!==null&&ee.has(Lt)&&(A.width!==Lt.image.width||A.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(A)}}const ce=A.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(At=!0);const Kt=ee.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Kt[k])?j=Kt[k][at]:j=Kt[k],Dt=!0):A.samples>0&&O.useMultisampledRTT(A)===!1?j=ee.get(A).__webglMultisampledFramebuffer:Array.isArray(Kt)?j=Kt[at]:j=Kt,H.copy(A.viewport),st.copy(A.scissor),rt=A.scissorTest}else H.copy(_t).multiplyScalar(Z).floor(),st.copy(wt).multiplyScalar(Z).floor(),rt=It;if(zt.bindFramebuffer(Q.FRAMEBUFFER,j)&&it&&zt.drawBuffers(A,j),zt.viewport(H),zt.scissor(st),zt.setScissorTest(rt),Dt){const $t=ee.get(A.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+k,$t.__webglTexture,at)}else if(At){const $t=ee.get(A.texture),ce=k||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,$t.__webglTexture,at||0,ce)}D=-1},this.readRenderTargetPixels=function(A,k,at,it,j,Dt,At){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Zt=Zt[At]),Zt){zt.bindFramebuffer(Q.FRAMEBUFFER,Zt);try{const $t=A.texture,ce=$t.format,Kt=$t.type;if(!re.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-it&&at>=0&&at<=A.height-j&&Q.readPixels(k,at,it,j,Se.convert(ce),Se.convert(Kt),Dt)}finally{const $t=z!==null?ee.get(z).__webglFramebuffer:null;zt.bindFramebuffer(Q.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(A,k,at,it,j,Dt,At){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Zt=Zt[At]),Zt){const $t=A.texture,ce=$t.format,Kt=$t.type;if(!re.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=A.width-it&&at>=0&&at<=A.height-j){zt.bindFramebuffer(Q.FRAMEBUFFER,Zt);const Lt=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Lt),Q.bufferData(Q.PIXEL_PACK_BUFFER,Dt.byteLength,Q.STREAM_READ),Q.readPixels(k,at,it,j,Se.convert(ce),Se.convert(Kt),0);const ye=z!==null?ee.get(z).__webglFramebuffer:null;zt.bindFramebuffer(Q.FRAMEBUFFER,ye);const Ue=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await sE(Q,Ue,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Lt),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Dt),Q.deleteBuffer(Lt),Q.deleteSync(Ue),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,k=null,at=0){A.isTexture!==!0&&(mc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,A=arguments[1]);const it=Math.pow(2,-at),j=Math.floor(A.image.width*it),Dt=Math.floor(A.image.height*it),At=k!==null?k.x:0,Zt=k!==null?k.y:0;O.setTexture2D(A,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,at,0,0,At,Zt,j,Dt),zt.unbindTexture()},this.copyTextureToTexture=function(A,k,at=null,it=null,j=0){A.isTexture!==!0&&(mc("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,A=arguments[1],k=arguments[2],j=arguments[3]||0,at=null);let Dt,At,Zt,$t,ce,Kt,Lt,ye,Ue;const xe=A.isCompressedTexture?A.mipmaps[j]:A.image;at!==null?(Dt=at.max.x-at.min.x,At=at.max.y-at.min.y,Zt=at.isBox3?at.max.z-at.min.z:1,$t=at.min.x,ce=at.min.y,Kt=at.isBox3?at.min.z:0):(Dt=xe.width,At=xe.height,Zt=xe.depth||1,$t=0,ce=0,Kt=0),it!==null?(Lt=it.x,ye=it.y,Ue=it.z):(Lt=0,ye=0,Ue=0);const ke=Se.convert(k.format),Ut=Se.convert(k.type);let te;k.isData3DTexture?(O.setTexture3D(k,0),te=Q.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(O.setTexture2DArray(k,0),te=Q.TEXTURE_2D_ARRAY):(O.setTexture2D(k,0),te=Q.TEXTURE_2D),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,k.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,k.unpackAlignment);const _n=Q.getParameter(Q.UNPACK_ROW_LENGTH),Me=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),En=Q.getParameter(Q.UNPACK_SKIP_PIXELS),Yn=Q.getParameter(Q.UNPACK_SKIP_ROWS),ue=Q.getParameter(Q.UNPACK_SKIP_IMAGES);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,xe.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,xe.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,$t),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,ce),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,Kt);const Qt=A.isDataArrayTexture||A.isData3DTexture,se=k.isDataArrayTexture||k.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const an=ee.get(A),xn=ee.get(k),He=ee.get(an.__renderTarget),de=ee.get(xn.__renderTarget);zt.bindFramebuffer(Q.READ_FRAMEBUFFER,He.__webglFramebuffer),zt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let pn=0;pn<Zt;pn++)Qt&&Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ee.get(A).__webglTexture,j,Kt+pn),A.isDepthTexture?(se&&Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ee.get(k).__webglTexture,j,Ue+pn),Q.blitFramebuffer($t,ce,Dt,At,Lt,ye,Dt,At,Q.DEPTH_BUFFER_BIT,Q.NEAREST)):se?Q.copyTexSubImage3D(te,j,Lt,ye,Ue+pn,$t,ce,Dt,At):Q.copyTexSubImage2D(te,j,Lt,ye,Ue+pn,$t,ce,Dt,At);zt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),zt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else se?A.isDataTexture||A.isData3DTexture?Q.texSubImage3D(te,j,Lt,ye,Ue,Dt,At,Zt,ke,Ut,xe.data):k.isCompressedArrayTexture?Q.compressedTexSubImage3D(te,j,Lt,ye,Ue,Dt,At,Zt,ke,xe.data):Q.texSubImage3D(te,j,Lt,ye,Ue,Dt,At,Zt,ke,Ut,xe):A.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,j,Lt,ye,Dt,At,ke,Ut,xe.data):A.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,j,Lt,ye,xe.width,xe.height,ke,xe.data):Q.texSubImage2D(Q.TEXTURE_2D,j,Lt,ye,Dt,At,ke,Ut,xe);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,_n),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Me),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,En),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,Yn),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,ue),j===0&&k.generateMipmaps&&Q.generateMipmap(te),zt.unbindTexture()},this.copyTextureToTexture3D=function(A,k,at=null,it=null,j=0){return A.isTexture!==!0&&(mc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,it=arguments[1]||null,A=arguments[2],k=arguments[3],j=arguments[4]||0),mc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,k,at,it,j)},this.initRenderTarget=function(A){ee.get(A).__webglFramebuffer===void 0&&O.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?O.setTextureCube(A,0):A.isData3DTexture?O.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?O.setTexture2DArray(A,0):O.setTexture2D(A,0),zt.unbindTexture()},this.resetState=function(){B=0,L=0,z=null,zt.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=We._getDrawingBufferColorSpace(t),i.unpackColorSpace=We._getUnpackColorSpace()}}class sS extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ma,this.environmentIntensity=1,this.environmentRotation=new ma,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class gR extends fi{constructor(t=null,i=1,s=1,l,c,f,d,p,m=Li,v=Li,g,_){super(null,f,d,p,m,v,l,c,g,_),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ix extends Wt{constructor(t,i,s,l=1){super(t,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Vo=new Ke,ax=new Ke,gh=[],sx=new Hr,vR=new Ke,hc=new qe,fc=new ul;class ko extends qe{constructor(t,i,s){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new ix(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,vR)}computeBoundingBox(){const t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new Hr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Vo),sx.copy(t.boundingBox).applyMatrix4(Vo),this.boundingBox.union(sx)}computeBoundingSphere(){const t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new ul),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Vo),fc.copy(t.boundingSphere).applyMatrix4(Vo),this.boundingSphere.union(fc)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,i){i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=s.length+1,f=t*c+1;for(let d=0;d<s.length;d++)s[d]=l[f+d]}raycast(t,i){const s=this.matrixWorld,l=this.count;if(hc.geometry=this.geometry,hc.material=this.material,hc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fc.copy(this.boundingSphere),fc.applyMatrix4(s),t.ray.intersectsSphere(fc)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,Vo),ax.multiplyMatrices(s,Vo),hc.matrixWorld=ax,hc.raycast(t,gh);for(let f=0,d=gh.length;f<d;f++){const p=gh[f];p.instanceId=c,p.object=this,i.push(p)}gh.length=0}}setColorAt(t,i){this.instanceColor===null&&(this.instanceColor=new ix(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,i){i.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new gR(new Float32Array(l*this.count),l,this.count,Hm,Ua));const c=this.morphTexture.source.data.data;let f=0;for(let m=0;m<s.length;m++)f+=s[m];const d=this.geometry.morphTargetsRelative?1:1-f,p=l*t;c[p]=d,c.set(s,p+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class _R extends Gr{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const rx=new Ke,Um=new Lh,vh=new ul,_h=new I;class is extends Wn{constructor(t=new ln,i=new _R){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,f=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),vh.copy(s.boundingSphere),vh.applyMatrix4(l),vh.radius+=c,t.ray.intersectsSphere(vh)===!1)return;rx.copy(l).invert(),Um.copy(t.ray).applyMatrix4(rx);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=s.index,g=s.attributes.position;if(m!==null){const _=Math.max(0,f.start),y=Math.min(m.count,f.start+f.count);for(let T=_,E=y;T<E;T++){const M=m.getX(T);_h.fromBufferAttribute(g,M),ox(_h,M,p,l,t,i,this)}}else{const _=Math.max(0,f.start),y=Math.min(g.count,f.start+f.count);for(let T=_,E=y;T<E;T++)_h.fromBufferAttribute(g,T),ox(_h,T,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function ox(r,t,i,s,l,c,f){const d=Um.distanceSqToPoint(r);if(d<i){const p=new I;Um.closestPointToPoint(r,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:f})}}class ls{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,i){const s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),c=0;i.push(0);for(let f=1;f<=t;f++)s=this.getPoint(f/t),c+=s.distanceTo(l),i.push(c),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i){const s=this.getLengths();let l=0;const c=s.length;let f;i?f=i:f=t*s[c-1];let d=0,p=c-1,m;for(;d<=p;)if(l=Math.floor(d+(p-d)/2),m=s[l]-f,m<0)d=l+1;else if(m>0)p=l-1;else{p=l;break}if(l=p,s[l]===f)return l/(c-1);const v=s[l],_=s[l+1]-v,y=(f-v)/_;return(l+y)/(c-1)}getTangent(t,i){let l=t-1e-4,c=t+1e-4;l<0&&(l=0),c>1&&(c=1);const f=this.getPoint(l),d=this.getPoint(c),p=i||(f.isVector2?new Xt:new I);return p.copy(d).sub(f).normalize(),p}getTangentAt(t,i){const s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i){const s=new I,l=[],c=[],f=[],d=new I,p=new Ke;for(let y=0;y<=t;y++){const T=y/t;l[y]=this.getTangentAt(T,new I)}c[0]=new I,f[0]=new I;let m=Number.MAX_VALUE;const v=Math.abs(l[0].x),g=Math.abs(l[0].y),_=Math.abs(l[0].z);v<=m&&(m=v,s.set(1,0,0)),g<=m&&(m=g,s.set(0,1,0)),_<=m&&s.set(0,0,1),d.crossVectors(l[0],s).normalize(),c[0].crossVectors(l[0],d),f[0].crossVectors(l[0],c[0]);for(let y=1;y<=t;y++){if(c[y]=c[y-1].clone(),f[y]=f[y-1].clone(),d.crossVectors(l[y-1],l[y]),d.length()>Number.EPSILON){d.normalize();const T=Math.acos(On(l[y-1].dot(l[y]),-1,1));c[y].applyMatrix4(p.makeRotationAxis(d,T))}f[y].crossVectors(l[y],c[y])}if(i===!0){let y=Math.acos(On(c[0].dot(c[t]),-1,1));y/=t,l[0].dot(d.crossVectors(c[0],c[t]))>0&&(y=-y);for(let T=1;T<=t;T++)c[T].applyMatrix4(p.makeRotationAxis(l[T],y*T)),f[T].crossVectors(l[T],c[T])}return{tangents:l,normals:c,binormals:f}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class rS extends ls{constructor(t=0,i=0,s=1,l=1,c=0,f=Math.PI*2,d=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=i,this.xRadius=s,this.yRadius=l,this.aStartAngle=c,this.aEndAngle=f,this.aClockwise=d,this.aRotation=p}getPoint(t,i=new Xt){const s=i,l=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const f=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=l;for(;c>l;)c-=l;c<Number.EPSILON&&(f?c=0:c=l),this.aClockwise===!0&&!f&&(c===l?c=-l:c=c-l);const d=this.aStartAngle+t*c;let p=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const v=Math.cos(this.aRotation),g=Math.sin(this.aRotation),_=p-this.aX,y=m-this.aY;p=_*v-y*g+this.aX,m=_*g+y*v+this.aY}return s.set(p,m)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class yR extends rS{constructor(t,i,s,l,c,f){super(t,i,s,s,l,c,f),this.isArcCurve=!0,this.type="ArcCurve"}}function Zm(){let r=0,t=0,i=0,s=0;function l(c,f,d,p){r=c,t=d,i=-3*c+3*f-2*d-p,s=2*c-2*f+d+p}return{initCatmullRom:function(c,f,d,p,m){l(f,d,m*(d-c),m*(p-f))},initNonuniformCatmullRom:function(c,f,d,p,m,v,g){let _=(f-c)/m-(d-c)/(m+v)+(d-f)/v,y=(d-f)/v-(p-f)/(v+g)+(p-d)/g;_*=v,y*=v,l(f,d,_,y)},calc:function(c){const f=c*c,d=f*c;return r+t*c+i*f+s*d}}}const yh=new I,Fp=new Zm,Hp=new Zm,Gp=new Zm;class oS extends ls{constructor(t=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=s,this.tension=l}getPoint(t,i=new I){const s=i,l=this.points,c=l.length,f=(c-(this.closed?0:1))*t;let d=Math.floor(f),p=f-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c:p===0&&d===c-1&&(d=c-2,p=1);let m,v;this.closed||d>0?m=l[(d-1)%c]:(yh.subVectors(l[0],l[1]).add(l[0]),m=yh);const g=l[d%c],_=l[(d+1)%c];if(this.closed||d+2<c?v=l[(d+2)%c]:(yh.subVectors(l[c-1],l[c-2]).add(l[c-1]),v=yh),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let T=Math.pow(m.distanceToSquared(g),y),E=Math.pow(g.distanceToSquared(_),y),M=Math.pow(_.distanceToSquared(v),y);E<1e-4&&(E=1),T<1e-4&&(T=E),M<1e-4&&(M=E),Fp.initNonuniformCatmullRom(m.x,g.x,_.x,v.x,T,E,M),Hp.initNonuniformCatmullRom(m.y,g.y,_.y,v.y,T,E,M),Gp.initNonuniformCatmullRom(m.z,g.z,_.z,v.z,T,E,M)}else this.curveType==="catmullrom"&&(Fp.initCatmullRom(m.x,g.x,_.x,v.x,this.tension),Hp.initCatmullRom(m.y,g.y,_.y,v.y,this.tension),Gp.initCatmullRom(m.z,g.z,_.z,v.z,this.tension));return s.set(Fp.calc(p),Hp.calc(p),Gp.calc(p)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(l.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];t.points.push(l.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(new I().fromArray(l))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function lx(r,t,i,s,l){const c=(s-t)*.5,f=(l-i)*.5,d=r*r,p=r*d;return(2*i-2*s+c+f)*p+(-3*i+3*s-2*c-f)*d+c*r+i}function xR(r,t){const i=1-r;return i*i*t}function SR(r,t){return 2*(1-r)*r*t}function MR(r,t){return r*r*t}function yc(r,t,i,s){return xR(r,t)+SR(r,i)+MR(r,s)}function TR(r,t){const i=1-r;return i*i*i*t}function ER(r,t){const i=1-r;return 3*i*i*r*t}function bR(r,t){return 3*(1-r)*r*r*t}function AR(r,t){return r*r*r*t}function xc(r,t,i,s,l){return TR(r,t)+ER(r,i)+bR(r,s)+AR(r,l)}class wR extends ls{constructor(t=new Xt,i=new Xt,s=new Xt,l=new Xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=i,this.v2=s,this.v3=l}getPoint(t,i=new Xt){const s=i,l=this.v0,c=this.v1,f=this.v2,d=this.v3;return s.set(xc(t,l.x,c.x,f.x,d.x),xc(t,l.y,c.y,f.y,d.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class RR extends ls{constructor(t=new I,i=new I,s=new I,l=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=i,this.v2=s,this.v3=l}getPoint(t,i=new I){const s=i,l=this.v0,c=this.v1,f=this.v2,d=this.v3;return s.set(xc(t,l.x,c.x,f.x,d.x),xc(t,l.y,c.y,f.y,d.y),xc(t,l.z,c.z,f.z,d.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class CR extends ls{constructor(t=new Xt,i=new Xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=i}getPoint(t,i=new Xt){const s=i;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new Xt){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class DR extends ls{constructor(t=new I,i=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=i}getPoint(t,i=new I){const s=i;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new I){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class NR extends ls{constructor(t=new Xt,i=new Xt,s=new Xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new Xt){const s=i,l=this.v0,c=this.v1,f=this.v2;return s.set(yc(t,l.x,c.x,f.x),yc(t,l.y,c.y,f.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lS extends ls{constructor(t=new I,i=new I,s=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new I){const s=i,l=this.v0,c=this.v1,f=this.v2;return s.set(yc(t,l.x,c.x,f.x),yc(t,l.y,c.y,f.y),yc(t,l.z,c.z,f.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class UR extends ls{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,i=new Xt){const s=i,l=this.points,c=(l.length-1)*t,f=Math.floor(c),d=c-f,p=l[f===0?f:f-1],m=l[f],v=l[f>l.length-2?l.length-1:f+1],g=l[f>l.length-3?l.length-1:f+2];return s.set(lx(d,p.x,m.x,v.x,g.x),lx(d,p.y,m.y,v.y,g.y)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(l.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];t.points.push(l.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(new Xt().fromArray(l))}return this}}var PR=Object.freeze({__proto__:null,ArcCurve:yR,CatmullRomCurve3:oS,CubicBezierCurve:wR,CubicBezierCurve3:RR,EllipseCurve:rS,LineCurve:CR,LineCurve3:DR,QuadraticBezierCurve:NR,QuadraticBezierCurve3:lS,SplineCurve:UR});class Km extends ln{constructor(t=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const c=[],f=[],d=[],p=[],m=new I,v=new Xt;f.push(0,0,0),d.push(0,0,1),p.push(.5,.5);for(let g=0,_=3;g<=i;g++,_+=3){const y=s+g/i*l;m.x=t*Math.cos(y),m.y=t*Math.sin(y),f.push(m.x,m.y,m.z),d.push(0,0,1),v.x=(f[_]/t+1)/2,v.y=(f[_+1]/t+1)/2,p.push(v.x,v.y)}for(let g=1;g<=i;g++)c.push(g,g+1,0);this.setIndex(c),this.setAttribute("position",new cn(f,3)),this.setAttribute("normal",new cn(d,3)),this.setAttribute("uv",new cn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Km(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ir extends ln{constructor(t=1,i=1,s=1,l=32,c=1,f=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:f,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const v=[],g=[],_=[],y=[];let T=0;const E=[],M=s/2;let x=0;P(),f===!1&&(t>0&&w(!0),i>0&&w(!1)),this.setIndex(v),this.setAttribute("position",new cn(g,3)),this.setAttribute("normal",new cn(_,3)),this.setAttribute("uv",new cn(y,2));function P(){const b=new I,W=new I;let B=0;const L=(i-t)/s;for(let z=0;z<=c;z++){const D=[],C=z/c,H=C*(i-t)+t;for(let st=0;st<=l;st++){const rt=st/l,pt=rt*p+d,ft=Math.sin(pt),X=Math.cos(pt);W.x=H*ft,W.y=-C*s+M,W.z=H*X,g.push(W.x,W.y,W.z),b.set(ft,L,X).normalize(),_.push(b.x,b.y,b.z),y.push(rt,1-C),D.push(T++)}E.push(D)}for(let z=0;z<l;z++)for(let D=0;D<c;D++){const C=E[D][z],H=E[D+1][z],st=E[D+1][z+1],rt=E[D][z+1];(t>0||D!==0)&&(v.push(C,H,rt),B+=3),(i>0||D!==c-1)&&(v.push(H,st,rt),B+=3)}m.addGroup(x,B,0),x+=B}function w(b){const W=T,B=new Xt,L=new I;let z=0;const D=b===!0?t:i,C=b===!0?1:-1;for(let st=1;st<=l;st++)g.push(0,M*C,0),_.push(0,C,0),y.push(.5,.5),T++;const H=T;for(let st=0;st<=l;st++){const pt=st/l*p+d,ft=Math.cos(pt),X=Math.sin(pt);L.x=D*X,L.y=M*C,L.z=D*ft,g.push(L.x,L.y,L.z),_.push(0,C,0),B.x=ft*.5+.5,B.y=X*.5*C+.5,y.push(B.x,B.y),T++}for(let st=0;st<l;st++){const rt=W+st,pt=H+st;b===!0?v.push(pt,pt+1,rt):v.push(pt+1,pt,rt),z+=3}m.addGroup(x,z,b===!0?1:2),x+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ir(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qm extends ln{constructor(t=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:l};const c=[],f=[];d(l),m(s),v(),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(c.slice(),3)),this.setAttribute("uv",new cn(f,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(P){const w=new I,b=new I,W=new I;for(let B=0;B<i.length;B+=3)y(i[B+0],w),y(i[B+1],b),y(i[B+2],W),p(w,b,W,P)}function p(P,w,b,W){const B=W+1,L=[];for(let z=0;z<=B;z++){L[z]=[];const D=P.clone().lerp(b,z/B),C=w.clone().lerp(b,z/B),H=B-z;for(let st=0;st<=H;st++)st===0&&z===B?L[z][st]=D:L[z][st]=D.clone().lerp(C,st/H)}for(let z=0;z<B;z++)for(let D=0;D<2*(B-z)-1;D++){const C=Math.floor(D/2);D%2===0?(_(L[z][C+1]),_(L[z+1][C]),_(L[z][C])):(_(L[z][C+1]),_(L[z+1][C+1]),_(L[z+1][C]))}}function m(P){const w=new I;for(let b=0;b<c.length;b+=3)w.x=c[b+0],w.y=c[b+1],w.z=c[b+2],w.normalize().multiplyScalar(P),c[b+0]=w.x,c[b+1]=w.y,c[b+2]=w.z}function v(){const P=new I;for(let w=0;w<c.length;w+=3){P.x=c[w+0],P.y=c[w+1],P.z=c[w+2];const b=M(P)/2/Math.PI+.5,W=x(P)/Math.PI+.5;f.push(b,1-W)}T(),g()}function g(){for(let P=0;P<f.length;P+=6){const w=f[P+0],b=f[P+2],W=f[P+4],B=Math.max(w,b,W),L=Math.min(w,b,W);B>.9&&L<.1&&(w<.2&&(f[P+0]+=1),b<.2&&(f[P+2]+=1),W<.2&&(f[P+4]+=1))}}function _(P){c.push(P.x,P.y,P.z)}function y(P,w){const b=P*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function T(){const P=new I,w=new I,b=new I,W=new I,B=new Xt,L=new Xt,z=new Xt;for(let D=0,C=0;D<c.length;D+=9,C+=6){P.set(c[D+0],c[D+1],c[D+2]),w.set(c[D+3],c[D+4],c[D+5]),b.set(c[D+6],c[D+7],c[D+8]),B.set(f[C+0],f[C+1]),L.set(f[C+2],f[C+3]),z.set(f[C+4],f[C+5]),W.copy(P).add(w).add(b).divideScalar(3);const H=M(W);E(B,C+0,P,H),E(L,C+2,w,H),E(z,C+4,b,H)}}function E(P,w,b,W){W<0&&P.x===1&&(f[w]=P.x-1),b.x===0&&b.z===0&&(f[w]=W/2/Math.PI+.5)}function M(P){return Math.atan2(P.z,-P.x)}function x(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qm(t.vertices,t.indices,t.radius,t.details)}}class zh extends Qm{constructor(t=1,i=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,l,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new zh(t.radius,t.detail)}}class os extends ln{constructor(t=1,i=32,s=16,l=0,c=Math.PI*2,f=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:f,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(f+d,Math.PI);let m=0;const v=[],g=new I,_=new I,y=[],T=[],E=[],M=[];for(let x=0;x<=s;x++){const P=[],w=x/s;let b=0;x===0&&f===0?b=.5/i:x===s&&p===Math.PI&&(b=-.5/i);for(let W=0;W<=i;W++){const B=W/i;g.x=-t*Math.cos(l+B*c)*Math.sin(f+w*d),g.y=t*Math.cos(f+w*d),g.z=t*Math.sin(l+B*c)*Math.sin(f+w*d),T.push(g.x,g.y,g.z),_.copy(g).normalize(),E.push(_.x,_.y,_.z),M.push(B+b,1-w),P.push(m++)}v.push(P)}for(let x=0;x<s;x++)for(let P=0;P<i;P++){const w=v[x][P+1],b=v[x][P],W=v[x+1][P],B=v[x+1][P+1];(x!==0||f>0)&&y.push(w,b,B),(x!==s-1||p<Math.PI)&&y.push(b,W,B)}this.setIndex(y),this.setAttribute("position",new cn(T,3)),this.setAttribute("normal",new cn(E,3)),this.setAttribute("uv",new cn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new os(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class rl extends ln{constructor(t=1,i=.4,s=12,l=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:l,arc:c},s=Math.floor(s),l=Math.floor(l);const f=[],d=[],p=[],m=[],v=new I,g=new I,_=new I;for(let y=0;y<=s;y++)for(let T=0;T<=l;T++){const E=T/l*c,M=y/s*Math.PI*2;g.x=(t+i*Math.cos(M))*Math.cos(E),g.y=(t+i*Math.cos(M))*Math.sin(E),g.z=i*Math.sin(M),d.push(g.x,g.y,g.z),v.x=t*Math.cos(E),v.y=t*Math.sin(E),_.subVectors(g,v).normalize(),p.push(_.x,_.y,_.z),m.push(T/l),m.push(y/s)}for(let y=1;y<=s;y++)for(let T=1;T<=l;T++){const E=(l+1)*y+T-1,M=(l+1)*(y-1)+T-1,x=(l+1)*(y-1)+T,P=(l+1)*y+T;f.push(E,M,P),f.push(M,x,P)}this.setIndex(f),this.setAttribute("position",new cn(d,3)),this.setAttribute("normal",new cn(p,3)),this.setAttribute("uv",new cn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Jm extends ln{constructor(t=new lS(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),i=64,s=1,l=8,c=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:s,radialSegments:l,closed:c};const f=t.computeFrenetFrames(i,c);this.tangents=f.tangents,this.normals=f.normals,this.binormals=f.binormals;const d=new I,p=new I,m=new Xt;let v=new I;const g=[],_=[],y=[],T=[];E(),this.setIndex(T),this.setAttribute("position",new cn(g,3)),this.setAttribute("normal",new cn(_,3)),this.setAttribute("uv",new cn(y,2));function E(){for(let w=0;w<i;w++)M(w);M(c===!1?i:0),P(),x()}function M(w){v=t.getPointAt(w/i,v);const b=f.normals[w],W=f.binormals[w];for(let B=0;B<=l;B++){const L=B/l*Math.PI*2,z=Math.sin(L),D=-Math.cos(L);p.x=D*b.x+z*W.x,p.y=D*b.y+z*W.y,p.z=D*b.z+z*W.z,p.normalize(),_.push(p.x,p.y,p.z),d.x=v.x+s*p.x,d.y=v.y+s*p.y,d.z=v.z+s*p.z,g.push(d.x,d.y,d.z)}}function x(){for(let w=1;w<=i;w++)for(let b=1;b<=l;b++){const W=(l+1)*(w-1)+(b-1),B=(l+1)*w+(b-1),L=(l+1)*w+b,z=(l+1)*(w-1)+b;T.push(W,B,z),T.push(B,L,z)}}function P(){for(let w=0;w<=i;w++)for(let b=0;b<=l;b++)m.x=w/i,m.y=b/l,y.push(m.x,m.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Jm(new PR[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class LR extends Fe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class cS extends Gr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vx,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ma,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class uS extends cS{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return On(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class hS extends Wn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class OR extends hS{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}}const Vp=new Ke,cx=new I,ux=new I;class zR{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ym,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new Tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;cx.setFromMatrixPosition(t.matrixWorld),i.position.copy(cx),ux.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(ux),i.updateMatrixWorld(),Vp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vp),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Vp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class BR extends zR{constructor(){super(new qm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kp extends hS{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.target=new Wn,this.shadow=new BR}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fS{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=hx(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=hx();t=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=t}return t}}function hx(){return performance.now()}const fx=new Ke;class IR{constructor(t,i,s=0,l=1/0){this.ray=new Lh(t,i),this.near=s,this.far=l,this.camera=null,this.layers=new Wm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return fx.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fx),this}intersectObject(t,i=!0,s=[]){return Pm(t,this,s,i),s.sort(dx),s}intersectObjects(t,i=!0,s=[]){for(let l=0,c=t.length;l<c;l++)Pm(t[l],this,s,i);return s.sort(dx),s}}function dx(r,t){return r.distance-t.distance}function Pm(r,t,i,s){let l=!0;if(r.layers.test(t.layers)&&r.raycast(t,i)===!1&&(l=!1),l===!0&&s===!0){const c=r.children;for(let f=0,d=c.length;f<d;f++)Pm(c[f],t,i,!0)}}class px{constructor(t=1,i=0,s=0){return this.radius=t,this.phi=i,this.theta=s,this}set(t,i,s){return this.radius=t,this.phi=i,this.theta=s,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,i,s){return this.radius=Math.sqrt(t*t+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,s),this.phi=Math.acos(On(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class FR extends Fr{constructor(t,i=null){super(),this.object=t,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Om}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Om);const mx={type:"change"},$m={type:"start"},dS={type:"end"},xh=new Lh,gx=new ts,HR=Math.cos(70*Ce.DEG2RAD),Ln=new I,xi=2*Math.PI,on={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xp=1e-6;class GR extends FR{constructor(t,i=null){super(t,i),this.state=on.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qo.ROTATE,MIDDLE:Qo.DOLLY,RIGHT:Qo.PAN},this.touches={ONE:Yo.ROTATE,TWO:Yo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new pa,this._lastTargetPosition=new I,this._quat=new pa().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new px,this._sphericalDelta=new px,this._scale=1,this._panOffset=new I,this._rotateStart=new Xt,this._rotateEnd=new Xt,this._rotateDelta=new Xt,this._panStart=new Xt,this._panEnd=new Xt,this._panDelta=new Xt,this._dollyStart=new Xt,this._dollyEnd=new Xt,this._dollyDelta=new Xt,this._dollyDirection=new I,this._mouse=new Xt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=kR.bind(this),this._onPointerDown=VR.bind(this),this._onPointerUp=XR.bind(this),this._onContextMenu=QR.bind(this),this._onMouseWheel=qR.bind(this),this._onKeyDown=jR.bind(this),this._onTouchStart=ZR.bind(this),this._onTouchMove=KR.bind(this),this._onMouseDown=WR.bind(this),this._onMouseMove=YR.bind(this),this._interceptControlDown=JR.bind(this),this._interceptControlUp=$R.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(mx),this.update(),this.state=on.NONE}update(t=null){const i=this.object.position;Ln.copy(i).sub(this.target),Ln.applyQuaternion(this._quat),this._spherical.setFromVector3(Ln),this.autoRotate&&this.state===on.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=xi:s>Math.PI&&(s-=xi),l<-Math.PI?l+=xi:l>Math.PI&&(l-=xi),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const f=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=f!=this._spherical.radius}if(Ln.setFromSpherical(this._spherical),Ln.applyQuaternion(this._quatInverse),i.copy(this.target).add(Ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let f=null;if(this.object.isPerspectiveCamera){const d=Ln.length();f=this._clampDistance(d*this._scale);const p=d-f;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),c=!!p}else if(this.object.isOrthographicCamera){const d=new I(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=p!==this.object.zoom;const m=new I(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),f=Ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;f!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(f).add(this.object.position):(xh.origin.copy(this.object.position),xh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xh.direction))<HR?this.object.lookAt(this.target):(gx.setFromNormalAndCoplanarPoint(this.object.up,this.target),xh.intersectPlane(gx,this.target))))}else if(this.object.isOrthographicCamera){const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),f!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>Xp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xp||this._lastTargetPosition.distanceToSquared(this.target)>Xp?(this.dispatchEvent(mx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?xi/60*this.autoRotateSpeed*t:xi/60/60*this.autoRotateSpeed}_getZoomScale(t){const i=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,i){Ln.setFromMatrixColumn(i,0),Ln.multiplyScalar(-t),this._panOffset.add(Ln)}_panUp(t,i){this.screenSpacePanning===!0?Ln.setFromMatrixColumn(i,1):(Ln.setFromMatrixColumn(i,0),Ln.crossVectors(this.object.up,Ln)),Ln.multiplyScalar(t),this._panOffset.add(Ln)}_pan(t,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;Ln.copy(l).sub(this.target);let c=Ln.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*c/s.clientHeight,this.object.matrix),this._panUp(2*i*c/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=t-s.left,c=i-s.top,f=s.width,d=s.height;this._mouse.x=l/f*2-1,this._mouse.y=-(c/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(xi*this._rotateDelta.x/i.clientHeight),this._rotateUp(xi*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let i=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(xi*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-xi*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(xi*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-xi*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),l=.5*(t.pageX+s.x),c=.5*(t.pageY+s.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(xi*this._rotateDelta.x/i.clientHeight),this._rotateUp(xi*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const f=(t.pageX+i.x)*.5,d=(t.pageY+i.y)*.5;this._updateZoomParameters(f,d)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(t){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId)return!0;return!1}_trackPointer(t){let i=this._pointerPositions[t.pointerId];i===void 0&&(i=new Xt,this._pointerPositions[t.pointerId]=i),i.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const i=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(t){const i=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function VR(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function kR(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function XR(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(dS),this.state=on.NONE;break;case 1:const t=this._pointers[0],i=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:i.x,pageY:i.y});break}}function WR(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Qo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=on.DOLLY;break;case Qo.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=on.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=on.ROTATE}break;case Qo.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=on.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=on.PAN}break;default:this.state=on.NONE}this.state!==on.NONE&&this.dispatchEvent($m)}function YR(r){switch(this.state){case on.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case on.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case on.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function qR(r){this.enabled===!1||this.enableZoom===!1||this.state!==on.NONE||(r.preventDefault(),this.dispatchEvent($m),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(dS))}function jR(r){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(r)}function ZR(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case Yo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=on.TOUCH_ROTATE;break;case Yo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=on.TOUCH_PAN;break;default:this.state=on.NONE}break;case 2:switch(this.touches.TWO){case Yo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=on.TOUCH_DOLLY_PAN;break;case Yo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=on.TOUCH_DOLLY_ROTATE;break;default:this.state=on.NONE}break;default:this.state=on.NONE}this.state!==on.NONE&&this.dispatchEvent($m)}function KR(r){switch(this._trackPointer(r),this.state){case on.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case on.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case on.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case on.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=on.NONE}}function QR(r){this.enabled!==!1&&r.preventDefault()}function JR(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $R(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const pS={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class fl{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const tC=new qm(-1,1,1,-1,0,1);class eC extends ln{constructor(){super(),this.setAttribute("position",new cn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new cn([0,2,0,0,2,0],2))}}const nC=new eC;class t0{constructor(t){this._mesh=new qe(nC,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,tC)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class iC extends fl{constructor(t,i){super(),this.textureID=i!==void 0?i:"tDiffuse",t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=bc.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new t0(this.material)}render(t,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class vx extends fl{constructor(t,i){super(),this.scene=t,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,i,s){const l=t.getContext(),c=t.state;c.buffers.color.setMask(!1),c.buffers.depth.setMask(!1),c.buffers.color.setLocked(!0),c.buffers.depth.setLocked(!0);let f,d;this.inverse?(f=0,d=1):(f=1,d=0),c.buffers.stencil.setTest(!0),c.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),c.buffers.stencil.setFunc(l.ALWAYS,f,4294967295),c.buffers.stencil.setClear(d),c.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),c.buffers.color.setLocked(!1),c.buffers.depth.setLocked(!1),c.buffers.color.setMask(!0),c.buffers.depth.setMask(!0),c.buffers.stencil.setLocked(!1),c.buffers.stencil.setFunc(l.EQUAL,1,4294967295),c.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),c.buffers.stencil.setLocked(!0)}}class aC extends fl{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class sC{constructor(t,i){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),i===void 0){const s=t.getSize(new Xt);this._width=s.width,this._height=s.height,i=new Oi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:da}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new iC(pS),this.copyPass.material.blending=as,this.clock=new fS}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,i){this.passes.splice(i,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const i=this.passes.indexOf(t);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(t){for(let i=t+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let l=0,c=this.passes.length;l<c;l++){const f=this.passes[l];if(f.enabled!==!1){if(f.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),f.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),f.needsSwap){if(s){const d=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),p.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}vx!==void 0&&(f instanceof vx?s=!0:f instanceof aC&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(t){if(t===void 0){const i=this.renderer.getSize(new Xt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,i){this._width=t,this._height=i;const s=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(s,l),this.renderTarget2.setSize(s,l);for(let c=0;c<this.passes.length;c++)this.passes[c].setSize(s,l)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class rC extends fl{constructor(t,i,s=null,l=null,c=null){super(),this.scene=t,this.camera=i,this.overrideMaterial=s,this.clearColor=l,this.clearAlpha=c,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ge}render(t,i,s){const l=t.autoClear;t.autoClear=!1;let c,f;this.overrideMaterial!==null&&(f=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(c=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(c),this.overrideMaterial!==null&&(this.scene.overrideMaterial=f),t.autoClear=l}}const oC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ol extends fl{constructor(t,i,s,l){super(),this.strength=i!==void 0?i:1,this.radius=s,this.threshold=l,this.resolution=t!==void 0?new Xt(t.x,t.y):new Xt(256,256),this.clearColor=new ge(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let c=Math.round(this.resolution.x/2),f=Math.round(this.resolution.y/2);this.renderTargetBright=new Oi(c,f,{type:da}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){const _=new Oi(c,f,{type:da});_.texture.name="UnrealBloomPass.h"+g,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);const y=new Oi(c,f,{type:da});y.texture.name="UnrealBloomPass.v"+g,y.texture.generateMipmaps=!1,this.renderTargetsVertical.push(y),c=Math.round(c/2),f=Math.round(f/2)}const d=oC;this.highPassUniforms=bc.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const p=[3,5,7,9,11];c=Math.round(this.resolution.x/2),f=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(p[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new Xt(1/c,1/f),c=Math.round(c/2),f=Math.round(f/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const v=pS;this.copyUniforms=bc.clone(v.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:v.vertexShader,fragmentShader:v.fragmentShader,blending:Xn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ge,this.oldClearAlpha=1,this.basic=new ns,this.fsQuad=new t0(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,i){let s=Math.round(t/2),l=Math.round(i/2);this.renderTargetBright.setSize(s,l);for(let c=0;c<this.nMips;c++)this.renderTargetsHorizontal[c].setSize(s,l),this.renderTargetsVertical[c].setSize(s,l),this.separableBlurMaterials[c].uniforms.invSize.value=new Xt(1/s,1/l),s=Math.round(s/2),l=Math.round(l/2)}render(t,i,s,l,c){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const f=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),c&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let d=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this.fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[p].uniforms.direction.value=ol.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[p]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=ol.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[p]),t.clear(),this.fsQuad.render(t),d=this.renderTargetsVertical[p];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,c&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=f}getSeperableBlurMaterial(t){const i=[];for(let s=0;s<t;s++)i.push(.39894*Math.exp(-.5*s*s/(t*t))/t);return new Fe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Xt(.5,.5)},direction:{value:new Xt(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ol.BlurDirectionX=new Xt(1,0);ol.BlurDirectionY=new Xt(0,1);const lC={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class cC extends fl{constructor(){super();const t=lC;this.uniforms=bc.clone(t.uniforms),this.material=new LR({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new t0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,i,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},We.getTransfer(this._outputColorSpace)===nn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wx?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Rx?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Cx?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zm?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dx?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Nx&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const be={RING_SWEEP_START:.08,RING_SWEEP_END:.62,STAR_BIRTH_START:.44,STAR_BIRTH_END:.68,ASCENT_START:.65,ASCENT_END:3.25,TURN_TIMES:[.65,1.18,1.66,2.11,2.52,2.9,3.25],STAR_LOCK_END:3.38,RAY_BLOOM_START:3.32,RAY_BLOOM_END:3.78,ECHO_WAVE_START:3.5,ECHO_WAVE_END:4.18,BELL_START:3.85,BELL_END:4.3,SNOWFLAKE_START:4.15,SNOWFLAKE_END:4.62,BAUBLE_START:4.45,BAUBLE_END:4.95,GOLDSTAR_START:4.8,GOLDSTAR_END:5.18,GREETING_START:4.35,SHOW_COMPLETE:5.45};function _x(r){const t=be.TURN_TIMES;if(r<=t[0])return 0;if(r>=t[6])return 1;for(let i=0;i<6;i++){const s=t[i],l=t[i+1];if(r<=l){const c=(r-s)/(l-s),f=c*c*(3-2*c),d=i===0?.55*c+.45*f:i===5?.65*c+.35*f:c;return(i+d)/6}}return 1}const Ch=6,ii=12,Ki=5.15,gn=.3,Dh=12.8,Sc=.12;function Bh(r){let t=r>>>0;return()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function Xo(r){const t=Math.max(1e-6,r()),i=r();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*i)}function mS(r,t,i){const s=Math.max(0,Math.min(1,(i-r)/(t-r)));return s*s*(3-2*s)}function Zo(r,t){const i=Math.max(0,Math.min(1,r)),s=Math.PI*2*Ch*i+Sc,l=1-mS(.955,1,i),c=5.72*Math.pow(Math.max(.002,1-i),.94)*l,f=gn+.04+(Dh-gn-.04)*i;return t.set(c*Math.cos(s),f,c*Math.sin(s))}function dc(r,t,i,s,l){const c=2*i()-1,f=2*Math.PI*i(),d=Math.sqrt(Math.max(0,1-c*c)),p=d*Math.cos(f),m=c,v=d*Math.sin(f);let g=0;if(i()<.025)g=l*(.94+i()*.24);else for(let _=0;_<10;_++){g=l*Math.cbrt(i());const y=1-mS(.72,1,g/l)*.88;if(i()<=y)break}r[t*3]=p*g,r[t*3+1]=Math.max(.55,s+m*g),r[t*3+2]=v*g}const uC=[{rgb:[1.06,.175,.34],threshold:.25},{rgb:[1.42,.335,.56],threshold:.62},{rgb:[1.56,.535,.78],threshold:.85},{rgb:[1.78,.98,1.18],threshold:.95},{rgb:[1.95,1.24,.78],threshold:.975},{rgb:[2.4,1.92,2.12],threshold:1}];function pc(r,t=0){const i=Math.min(.999,Math.max(0,r()+t));for(const s of uC)if(i<=s.threshold){const l=.94+r()*.12;return[s.rgb[0]*l,s.rgb[1]*l,s.rgb[2]*l]}return[1.65,.95,1.2]}function yx(r,t,i,s){const l=Math.max(0,Math.min(.995,(t-gn)/ii)),f=((Math.atan2(i,r)-Sc)/(Math.PI*2)%1+1)%1,p=(Math.round(Ch*l-f)+f)/Ch,m=l*.3+p*.7+(s()-.5)*.018;return Math.max(0,Math.min(.978,m))}function hC(){const r=Bh(20261231),t=6.7,i=6.05,s=30360,l=15840,c=9900,f=5280,d=3960,p=660,m=s+l+c+f+d+p,v={count:m,treePositions:new Float32Array(m*3),spherePositions:new Float32Array(m*3),colors:new Float32Array(m*3),sizes:new Float32Array(m),energies:new Float32Array(m),births:new Float32Array(m),driftDirs:new Float32Array(m*2),sparkleMask:new Float32Array(m),heightNorm:new Float32Array(m),inertia:new Float32Array(m),seeds:new Float32Array(m)},g=[];let _=0;for(let G=0;G<210;G++){const $=Math.pow(r(),.78)*.96,wt=Ki*Math.pow(1-$,.92)*(.76+r()*.28),It=r()*Math.PI*2,U=Math.pow(wt,1.05);g.push({y0:gn+$*ii,h:$,theta:It,length:wt,weight:U}),_+=U}const y=new Float32Array(g.length);let T=0;for(let G=0;G<g.length;G++)T+=g[G].weight,y[G]=T;const E=()=>{const G=r()*_;let $=0,_t=g.length-1;for(;$<_t;){const wt=$+_t>>>1;y[wt]<G?$=wt+1:_t=wt}return g[$]},M=(G,$,_t,wt,It,U,Y,ht,ct)=>{v.treePositions[G*3]=$,v.treePositions[G*3+1]=_t,v.treePositions[G*3+2]=wt,dc(v.spherePositions,G,r,t,i),v.colors[G*3]=It[0],v.colors[G*3+1]=It[1],v.colors[G*3+2]=It[2],v.sizes[G]=U,v.energies[G]=Y,v.births[G]=ct!==void 0?ct:yx($,_t,wt,r);const yt=Math.atan2(wt,$)+(r()-.5)*.9;v.driftDirs[G*2]=Math.cos(yt),v.driftDirs[G*2+1]=Math.sin(yt),v.sparkleMask[G]=ht,v.heightNorm[G]=Math.max(0,Math.min(1,(_t-gn)/ii)),v.inertia[G]=.32+r()*.58,v.seeds[G]=r()};let x=0;for(let G=0;G<s;G++){const $=1-Math.sqrt(1-r()*.992),_t=Ki*Math.pow(1-$,.92),wt=r()*Math.PI*2,It=1+.052*Math.sin($*41+wt*2)+.026*Math.sin($*83-wt*5),U=.16+.84*Math.pow(r(),.52),Y=_t*U*It,ht=Y*Math.cos(wt),ct=Y*Math.sin(wt),yt=gn+$*ii-.18*U*U+.075*Math.sin(wt*5+$*31),Rt=pc(r,U>.82?.08:-.05),dt=1.55+Math.pow(r(),1.5)*1.15,gt=(.16+r()*.16)*(.75+.35*U);M(x++,ht,Math.max(gn,yt),ct,Rt,dt,gt,0)}for(let G=0;G<l;G++){const $=E(),_t=Math.pow(r(),.72),wt=$.length*_t,It=$.y0-.34*_t*_t+.11*Math.pow(_t,4),U=.03+.16*_t,Y=Math.cos($.theta),ht=Math.sin($.theta),ct=-ht,yt=Y,Rt=Xo(r)*U,dt=Xo(r)*U*.62,gt=Y*wt+ct*Rt,Nt=ht*wt+yt*Rt,pe=Math.max(gn,It+dt),Q=pc(r,_t>.7?.1:0),Bt=1.7+Math.pow(r(),1.4)*1.3,Gt=.22+r()*.2;M(x++,gt,pe,Nt,Q,Bt,Gt,0)}for(let G=0;G<c;G++){const $=Math.pow(r(),.84)*.985,_t=5.45*Math.pow(1-$,.93),wt=Math.PI*2*Ch*$+Sc+Xo(r)*.22,It=_t*(.76+.23*Math.pow(r(),.65)),U=Math.abs(Xo(r))*.22,Y=It*Math.cos(wt),ht=It*Math.sin(wt),ct=Math.max(gn,gn+$*ii-U),yt=pc(r,.18),Rt=1.75+Math.pow(r(),1.35)*1.45,dt=.3+r()*.26,gt=Math.max(0,Math.min(.982,$+(r()-.3)*.014));M(x++,Y,ct,ht,yt,Rt,dt,0,gt)}for(let G=0;G<f;G++){const $=1-Math.sqrt(1-r()*.99),_t=Ki*Math.pow(1-$,.92),wt=r()*Math.PI*2,It=_t*(.94+r()*.2),U=It*Math.cos(wt),Y=It*Math.sin(wt),ht=Math.max(gn,gn+$*ii+(r()-.5)*.35),ct=pc(r,-.08),yt=1.35+r()*.95,Rt=.09+r()*.11;M(x++,U,ht,Y,ct,yt,Rt,0)}for(let G=0;G<d;G++){const $=1-Math.sqrt(1-r()*.985),_t=Ki*Math.pow(1-$,.92),wt=r()*Math.PI*2,It=.42+.58*Math.sqrt(r()),U=_t*It,Y=U*Math.cos(wt),ht=U*Math.sin(wt),ct=Math.max(gn,gn+$*ii-.14*It),Rt=r()<.32?[2.35,1.85,2.12]:[1.68,.96,1.24],dt=2.1+Math.pow(r(),1.4)*1.65,gt=.52+r()*.45;M(x++,Y,ct,ht,Rt,dt,gt,0)}for(let G=0;G<p;G++){const $=Math.pow(r(),.72)*.96,_t=Ki*Math.pow(1-$,.92),wt=r()*Math.PI*2,It=_t*(.58+.44*r()),U=It*Math.cos(wt),Y=It*Math.sin(wt),ht=Math.max(gn,gn+$*ii),ct=r()<.65?[2.45,1.95,2.2]:[1.95,1.38,.92],yt=3+r()*2.4,Rt=.25+r()*.25;M(x++,U,ht,Y,ct,yt,Rt,1)}const P=4e3,w={count:P,positions:new Float32Array(P*3),spherePositions:new Float32Array(P*3),colors:new Float32Array(P*3),sizes:new Float32Array(P),energies:new Float32Array(P),angles:new Float32Array(P),seeds:new Float32Array(P)};for(let G=0;G<P;G++){const $=G>=2800,_t=r(),wt=Sc+_t*Math.PI*2,U=($?6.18:5.66)+Xo(r)*($?.24:.11),Y=.04+Math.abs(Xo(r))*($?.07:.05);w.positions[G*3]=Math.cos(wt)*U,w.positions[G*3+1]=Y,w.positions[G*3+2]=Math.sin(wt)*U,dc(w.spherePositions,G,r,t,i);const ht=pc(r,$?0:.22);w.colors[G*3]=ht[0],w.colors[G*3+1]=ht[1],w.colors[G*3+2]=ht[2];const ct=.65+.35*Math.sin(wt*7+Math.cos(wt*3));w.sizes[G]=$?1.4+r()*1:1.7+r()*1.4,w.energies[G]=($?.14:.3)*ct*(.7+r()*.6),w.angles[G]=_t,w.seeds[G]=r()}const b=1200,W={count:b,treePositions:new Float32Array(b*3),spherePositions:new Float32Array(b*3),pathT:new Float32Array(b),sizes:new Float32Array(b),seeds:new Float32Array(b)},B=new I;for(let G=0;G<b;G++){const $=(G+r()*.9)/b;Zo($,B),W.treePositions[G*3]=B.x+(r()-.5)*.08,W.treePositions[G*3+1]=B.y+(r()-.5)*.08,W.treePositions[G*3+2]=B.z+(r()-.5)*.08,dc(W.spherePositions,G,r,t,i),W.pathT[G]=$,W.sizes[G]=1.6+r()*1.6,W.seeds[G]=r()}const L=[],z=[],D=new Float32Array(3),C=(G,$,_t,wt,It,U)=>{for(let Rt=0;Rt<80;Rt++){const dt=G+r()*($-G),Nt=Ki*Math.pow(1-dt,.92)*(_t+r()*(wt-_t));let pe=r()*Math.PI*2;U&&Rt<25&&r()<.55&&(pe=Math.PI*.5+(r()-.5)*Math.PI*.85);const Q=new I(Math.cos(pe)*Nt,gn+dt*ii,Math.sin(pe)*Nt);let Bt=!0;for(const Gt of z)if(Gt.distanceTo(Q)<It){Bt=!1;break}if(Bt)return z.push(Q),Q}const Y=G+r()*($-G),ht=Ki*Math.pow(1-Y,.92)*.84,ct=r()*Math.PI*2,yt=new I(Math.cos(ct)*ht,gn+Y*ii,Math.sin(ct)*ht);return z.push(yt),yt},H=()=>(dc(D,0,r,t,i*.86),new I(D[0],D[1],D[2])),st=[.24,.36,.48,.59,.69,.78,.52],rt=[2.05,.96,.72,2.28,1.96,1.18,4.55];for(let G=0;G<7;G++){const $=st[G],_t=rt[G],wt=Ki*Math.pow(1-$,.92)*(.85+G%2*.08),It=new I(Math.cos(_t)*wt,gn+$*ii,Math.sin(_t)*wt);z.push(It),L.push({kind:"bell",treePos:It,spherePos:H(),scale:.46+(1-$)*.14,yaw:_t,startTime:be.BELL_START+G/6*(be.BELL_END-be.BELL_START-.16),swayPhase:r()*Math.PI*2,inertia:.3+r()*.35})}for(let G=0;G<11;G++){const $=C(.18,.85,.76,.98,1.55,G<7);L.push({kind:"snowflake",treePos:$,spherePos:H(),scale:.52+r()*.18,yaw:Math.atan2($.x,$.z),startTime:be.SNOWFLAKE_START+G/10*(be.SNOWFLAKE_END-be.SNOWFLAKE_START-.16),swayPhase:r()*Math.PI*2,inertia:.42+r()*.35})}const pt=["#ff8ec4","#ff8ec4","#ff9ec8","#ff9ec8","#ff9ec8","#ffb0d8","#ffb0d8","#e6356f","#e6356f","#d42c62","#f0487e","#f6cb78","#f6cb78","#f0bc62","#fae0a0","#fff4f9","#fff4f9","#fcebf3","#ffffff","#7ad9b5","#8ad6ff","#a8e4ff"];for(let G=0;G<22;G++){const $=C(.1,.86,.72,.98,1.15,G<13);L.push({kind:"bauble",treePos:$,spherePos:H(),scale:.135+r()*.05,yaw:r()*Math.PI*2,startTime:be.BAUBLE_START+G/21*(be.BAUBLE_END-be.BAUBLE_START-.2),swayPhase:r()*Math.PI*2,inertia:.25+r()*.35,colorHex:pt[G]})}for(let G=0;G<5;G++){const $=C(.22,.78,.82,.98,1.85,!0);L.push({kind:"goldStar",treePos:$,spherePos:H(),scale:.72+r()*.18,yaw:Math.atan2($.x,$.z),startTime:be.GOLDSTAR_START+G/4*(be.GOLDSTAR_END-be.GOLDSTAR_START-.16),swayPhase:r()*Math.PI*2,inertia:.36+r()*.3})}const ft=1800,X={count:ft,positions:new Float32Array(ft*3),colors:new Float32Array(ft*3),sizes:new Float32Array(ft),alphas:new Float32Array(ft),births:new Float32Array(ft),seeds:new Float32Array(ft)};for(let G=0;G<ft;G++){let $=Math.floor(r()*m);for(let Y=0;Y<4&&!(v.heightNorm[$]<.55);Y++)$=Math.floor(r()*m);const _t=v.treePositions[$*3],wt=v.treePositions[$*3+1],It=v.treePositions[$*3+2],U=.04+wt*.015;X.positions[G*3]=_t+(r()-.5)*U*2,X.positions[G*3+1]=-wt*.32-.04,X.positions[G*3+2]=It+(r()-.5)*U*2,X.colors[G*3]=v.colors[$*3],X.colors[G*3+1]=v.colors[$*3+1],X.colors[G*3+2]=v.colors[$*3+2],X.sizes[G]=2.6+wt*.35+r()*1.4,X.alphas[G]=.045+r()*.045,X.births[G]=v.births[$],X.seeds[G]=r()}const nt=1400,Z={count:nt,treePositions:new Float32Array(nt*3),spherePositions:new Float32Array(nt*3),colors:new Float32Array(nt*3),sizes:new Float32Array(nt),births:new Float32Array(nt),phases:new Float32Array(nt),periods:new Float32Array(nt),heightNorm:new Float32Array(nt),inertia:new Float32Array(nt),seeds:new Float32Array(nt)};for(let G=0;G<nt;G++){const $=1-Math.sqrt(1-r()*.985),_t=Ki*Math.pow(1-$,.92),wt=r()*Math.PI*2,It=.45+.55*Math.pow(r(),.62),U=_t*It,Y=U*Math.cos(wt),ht=U*Math.sin(wt),ct=Math.max(gn+.08,gn+$*ii-.14*It);Z.treePositions[G*3]=Y,Z.treePositions[G*3+1]=ct,Z.treePositions[G*3+2]=ht,dc(Z.spherePositions,G,r,t,i);const yt=r()<.72,Rt=.94+r()*.12;Z.colors[G*3]=(yt?2.25:2.38)*Rt,Z.colors[G*3+1]=(yt?1.56:1.88)*Rt,Z.colors[G*3+2]=(yt?.88:1.42)*Rt,Z.sizes[G]=2.6+Math.pow(r(),1.5)*2.2,Z.births[G]=yx(Y,ct,ht,r),Z.phases[G]=r()*Math.PI*2,Z.periods[G]=3+r()*3,Z.heightNorm[G]=$,Z.inertia[G]=.3+r()*.55,Z.seeds[G]=r()}return{treeHeight:ii,baseRadius:Ki,baseY:gn,starApexY:Dh,helixInitialPhase:Sc,sphereCenterY:t,sphereRadius:i,stardust:v,fairyLights:Z,baseRing:w,trackSparks:W,ornaments:L,reflection:X}}const gS=`
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = mat2(0.80, -0.60, 0.60, 0.80) * p * 2.04 + vec2(11.3, 5.7);
    a *= 0.5;
  }
  return v;
}

// 高对比丝绸极光垂幕：深暗缝隙与纤亮绸带并存，不再铺满灰白亮雾！
vec3 sampleAuroraCurtain(
  vec2 skyUv,
  float elev,
  float time,
  float seed,
  float baseElev,
  float heightDecay,
  vec3 lowCol,
  vec3 midCol,
  vec3 highCol
) {
  float slowT = time * 0.56;
  float wave1 = sin(skyUv.x * 1.38 + slowT * 0.20 + seed);
  float wave2 = sin(skyUv.x * 2.75 - slowT * 0.14 + seed * 2.3);
  float warp = fbm(vec2(skyUv.x * 1.10 + seed, slowT * 0.08)) - 0.5;
  float bend = 0.17 * wave1 + 0.09 * wave2 + 0.14 * warp;

  float dy = elev - (baseElev + bend * 0.40);
  float lowerEdge = smoothstep(-0.042, 0.022, dy);
  float upperPlume = exp(-max(dy, 0.0) * heightDecay);
  float curtain = lowerEdge * upperPlume;

  float shearX = skyUv.x + elev * 0.36;
  float foldPhase = shearX * 3.8 + sin(skyUv.x * 1.60 + slowT * 0.15 + seed) * 1.35 + fbm(vec2(shearX * 1.35 + seed, elev * 1.3 + slowT * 0.07)) * 1.8;
  // 提高明暗褶皱对比度（pow 2.1），让极光呈立体绸带而非平板薄雾
  float mainFolds = 0.24 + 0.76 * pow(0.5 + 0.5 * sin(foldPhase * 1.48 + slowT * 0.28), 2.1);
  float finePillars = 0.65 + 0.35 * fbm(vec2(shearX * 3.2 + slowT * 0.09, elev * 2.4 - slowT * 0.05));
  float rimBright = 1.0 + 0.55 * exp(-max(dy, 0.0) * 20.0) * smoothstep(-0.018, 0.012, dy);

  vec3 tint = mix(lowCol, midCol, smoothstep(0.0, 0.10, dy));
  tint = mix(tint, highCol, smoothstep(0.09, 0.25, dy));

  return tint * curtain * mainFolds * finePillars * rimBright;
}

vec3 evaluateAuroraSky(vec3 dir, float time) {
  vec3 d = normalize(dir);
  float elev = clamp(d.y, -0.35, 1.0);

  // 真正深邃的黑曜石午夜苍穹（线性空间严控，显示态约 #05091D → #101A38），让烟花与星尘彻底炸裂出璀璨对比！
  vec3 zenith  = vec3(0.0009, 0.0020, 0.0085);
  vec3 midSky  = vec3(0.0032, 0.0064, 0.0205);
  vec3 horizon = vec3(0.0075, 0.0125, 0.0320);

  vec3 col = mix(horizon, midSky, smoothstep(-0.02, 0.24, elev));
  col = mix(col, zenith, smoothstep(0.20, 0.78, elev));

  vec2 skyUv = vec2(d.x / sqrt(d.z * d.z + 0.44), d.z);

  // 1) 克制而深邃的斜贯银河星尘带（增添宇宙尺度而不发灰！）
  float mwCoord = elev * 1.15 - skyUv.x * 0.34 - 0.16;
  float mwBand = exp(-mwCoord * mwCoord * 15.0) * smoothstep(0.03, 0.20, elev);
  float mwDust = fbm(vec2(skyUv.x * 2.8 + 4.1, elev * 4.4 - 1.5));
  float mwRift = smoothstep(0.38, 0.80, mwDust);
  vec3 mwCol = mix(vec3(0.018, 0.026, 0.062), vec3(0.048, 0.026, 0.072), smoothstep(-0.4, 0.5, -d.x));
  col += mwCol * mwBand * (0.35 + 0.65 * mwRift) * 0.52;

  // 2) 高对比双层丝绸极光（整体视觉亮度按 GPT 建议下调约 48%，收窄高亮光带，衬出深邃夜空！）
  float skyBand = smoothstep(0.03, 0.16, elev) * (1.0 - smoothstep(0.56, 0.88, elev));
  float centerAbs = abs(d.x);
  // 树冠与树顶/终章巨幅英文区下方温柔压暗，确保圣诞树与巨幅文字烟花绝对称王！
  float treeConicalPocket = mix(0.34, 1.0, smoothstep(0.05, 0.34, centerAbs));
  float starRadius = length(vec2(d.x, elev - 0.34));
  float starPocket = mix(0.30, 1.0, smoothstep(0.06, 0.22, starRadius));
  float pocket = min(treeConicalPocket, starPocket);

  float leftWeight = 0.58 + 0.42 * smoothstep(0.36, -0.24, d.x);
  vec3 mainAurora = sampleAuroraCurtain(
    skyUv * 0.90 - vec2(0.28, 0.0),
    elev,
    time,
    2.4,
    0.15,
    4.6,
    vec3(0.21, 0.068, 0.32),
    vec3(0.32, 0.088, 0.28),
    vec3(0.20, 0.052, 0.18)
  );
  col += mainAurora * leftWeight * skyBand * pocket * 0.78;

  float rightWeight = smoothstep(-0.20, 0.36, d.x);
  vec3 tealAurora = sampleAuroraCurtain(
    skyUv * 1.04 + vec2(0.50, 0.0),
    elev,
    time * 0.90,
    5.1,
    0.12,
    4.9,
    vec3(0.024, 0.26, 0.32),
    vec3(0.078, 0.16, 0.34),
    vec3(0.18, 0.072, 0.27)
  );
  col += tealAurora * rightWeight * skyBand * pocket * 0.82;

  // 3) 极远处一条极暗柔和的冰原远山分界轮廓（建立真实世界尺度参照，不具象不卡通！）
  float mWave = 0.014 + 0.024 * fbm(vec2(d.x * 2.4 + 1.8, d.z * 2.4 - 0.9));
  float mValley = 1.0 - 0.45 * exp(-d.x * d.x * 6.0);
  float ridgeH = mWave * mValley;
  float ridgeMask = (1.0 - smoothstep(ridgeH - 0.008, ridgeH + 0.012, elev)) * smoothstep(-0.02, 0.003, elev);
  col = mix(col, vec3(0.0020, 0.0042, 0.0125), ridgeMask * 0.72);

  // 地平线极细微冷银雾气分界线（衬托远山剪影与无垠冰湖）
  float horizonRim = exp(-pow((elev - 0.018) * 20.0, 2.0));
  vec3 mistCol = mix(vec3(0.032, 0.020, 0.062), vec3(0.016, 0.044, 0.068), smoothstep(-0.45, 0.55, d.x));
  col += mistCol * horizonRim * 0.48;

  return col;
}
`,fC=`
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,dC=`
uniform float uTime;
uniform vec3 uFlashPos;
uniform vec3 uFlashColor;
uniform float uFlashIntensity;

varying vec3 vWorldPos;

${gS}

void main() {
  vec3 dir = normalize(vWorldPos);
  vec3 col = evaluateAuroraSky(dir, uTime);

  // 盛大烟花绽放瞬间仅在爆点附近极局部温柔映亮云层，严守深邃黑曜石夜空大光比绝不泛白洗淡整片天幕！
  if (uFlashIntensity > 0.004) {
    vec3 flashDir = normalize(uFlashPos - cameraPosition);
    float align = max(dot(dir, flashDir), 0.0);
    float localGlow = pow(align, 46.0) * 0.068 + pow(align, 16.0) * 0.012;
    col += uFlashColor * localGlow * uFlashIntensity;
  }

  float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(max(col + dither, vec3(0.0)), 1.0);
}
`,pC=`
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,mC=`
uniform float uTime;
uniform float uTreeLight;
uniform float uRingLit;
uniform float uMorph;
uniform sampler2D uReflTex;
uniform mat4 uReflViewProj;
uniform float uReflStrength;
uniform float uRippleAge;
uniform float uRippleActive;
uniform vec3 uFlashPos;
uniform vec3 uFlashColor;
uniform float uFlashIntensity;

varying vec3 vWorldPos;

${gS}

void main() {
  float r = length(vWorldPos.xz);
  float edgeFade = 1.0 - smoothstep(18.0, 56.0, r);
  if (edgeFade <= 0.002) discard;

  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 N = vec3(0.0, 1.0, 0.0);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.5);

  float rippleN1 = vnoise(vec2(vWorldPos.x * 1.15, vWorldPos.z * 3.4 + uTime * 0.18)) - 0.5;
  float rippleN2 = vnoise(vec2(vWorldPos.x * 2.4 - uTime * 0.12, vWorldPos.z * 5.8)) - 0.5;
  float frostMicro = vnoise(vec2(vWorldPos.x * 4.8, vWorldPos.z * 4.8));

  vec4 reflClip = uReflViewProj * vec4(vWorldPos, 1.0);
  vec3 planarRefl = vec3(0.0);
  if (reflClip.w > 0.05) {
    vec2 baseUv = (reflClip.xy / reflClip.w) * 0.5 + 0.5;
    float distFactor = clamp(r / 16.0, 0.10, 1.0);
    vec2 distort = vec2(rippleN1 * 0.0068 + rippleN2 * 0.0028, rippleN2 * 0.0040) * (0.50 + distFactor * 0.88);
    vec2 uv = clamp(baseUv + distort, vec2(0.003), vec2(0.997));

    float blurX = 0.0026 + distFactor * 0.0034;
    float blurY = 0.0018 + distFactor * 0.0022;
    vec3 s0 = texture2D(uReflTex, uv).rgb;
    vec3 s1 = texture2D(uReflTex, clamp(uv + vec2(blurX, 0.0), vec2(0.003), vec2(0.997))).rgb;
    vec3 s2 = texture2D(uReflTex, clamp(uv - vec2(blurX, 0.0), vec2(0.003), vec2(0.997))).rgb;
    vec3 s3 = texture2D(uReflTex, clamp(uv + vec2(0.0, blurY), vec2(0.003), vec2(0.997))).rgb;
    vec3 s4 = texture2D(uReflTex, clamp(uv - vec2(0.0, blurY), vec2(0.003), vec2(0.997))).rgb;
    planarRefl = s0 * 0.34 + (s1 + s2) * 0.21 + (s3 + s4) * 0.12;
  }

  vec3 reflDir = reflect(-V, N);
  reflDir.xz += vec2(rippleN1, rippleN2) * 0.036;
  vec3 skyRefl = evaluateAuroraSky(normalize(reflDir), uTime);

  // 压深午夜冰湖底色，让树体、烟花与巨幕英文的倒影锐利高级！
  vec3 baseIce = vec3(0.0045, 0.0085, 0.0235);
  float nearBaseMask = exp(-(r * r) / 210.0);
  float frontTextGuard = 1.0 - 0.34 * smoothstep(7.8, 18.0, vWorldPos.z);
  float reflWeight = (0.24 + 0.17 * fresnel) * (0.50 + 0.50 * nearBaseMask) * frontTextGuard * uReflStrength;

  vec3 col = baseIce + skyRefl * (0.20 + 0.22 * fresnel) + planarRefl * reflWeight;

  // 树底微暗接触投影（采纳 GPT 建议压暗树心下方 28%，彻底告别“树飘在发白雾团上”的轻浮感，瞬间拥有建筑级落地重量！）
  float treeOnly = smoothstep(0.50, 0.98, uMorph);
  float contactShadow = 1.0 - 0.30 * exp(-(r * r) / 14.0) * treeOnly;
  col *= contactShadow;

  float innerPool = exp(-(r * r) / 24.0) * treeOnly * uTreeLight;
  float drRing = r - 5.66;
  float ringGlow = exp(-(drRing * drRing) * 1.75) * treeOnly * uRingLit;

  float iceStreak = vnoise(vec2(vWorldPos.x * 0.72, vWorldPos.z * 2.8 + uTime * 0.22));
  float brokenGlint = smoothstep(0.56, 0.95, iceStreak) * exp(-(r * r) / 40.0) * frontTextGuard;
  float frostSpark = pow(smoothstep(0.76, 0.98, frostMicro), 3.2) * (0.6 + 0.4 * sin(uTime * 2.6 + r * 3.0)) * exp(-r * 0.14);

  col += vec3(0.072, 0.022, 0.044) * innerPool;
  col += vec3(0.078, 0.036, 0.062) * ringGlow;
  col += vec3(0.105, 0.046, 0.074) * brokenGlint * treeOnly * uTreeLight * 0.58;
  col += vec3(0.38, 0.30, 0.36) * frostSpark * (0.35 + 0.65 * uTreeLight);

  // 盛大烟花绽放时的湖面对应水平位置纵拉、横碎动态反光！
  if (uFlashIntensity > 0.004) {
    float fx = vWorldPos.x - uFlashPos.x * 0.88;
    float fz = vWorldPos.z - 2.0;
    float streakX = exp(-(fx * fx) / 26.0);
    float streakZ = exp(-(fz * fz) / 155.0);
    float brokenWave = 0.45 + 0.55 * smoothstep(0.35, 0.85, iceStreak);
    col += uFlashColor * streakX * streakZ * brokenWave * uFlashIntensity * 0.16;
  }

  if (uRippleActive > 0.005) {
    float ripR = 1.2 + uRippleAge * 16.0;
    float dr1 = r - ripR;
    float dr2 = r - max(0.0, ripR - 1.8);
    float env = sin(clamp(uRippleAge, 0.0, 1.0) * 3.14159265) * exp(-r * 0.09);
    float ring1 = exp(-(dr1 * dr1) * 4.2);
    float ring2 = exp(-(dr2 * dr2) * 3.2) * 0.45;
    col += vec3(0.42, 0.22, 0.30) * (ring1 + ring2) * env * uRippleActive * treeOnly;
  }

  float spherePool = exp(-(r * r) / 46.0) * (1.0 - treeOnly) * 0.42;
  col += vec3(0.062, 0.024, 0.056) * spherePool;

  gl_FragColor = vec4(col, edgeFade * 0.98);
}
`,gC=`
attribute float aSpeed;
attribute float aPhase;
attribute float aAmp;
attribute float aSize;
attribute float aAlpha;
attribute float aLayer;
attribute float aSpan;

uniform float uTime;
uniform float uDpr;
uniform float uTreeLight;
uniform float uBottom;
uniform float uHeight;

varying float vAlpha;
varying float vLayer;
varying vec3 vColor;
varying float vPhase;

void main() {
  vec3 pos = position;
  float t = uTime;

  pos.y = uBottom + mod(position.y - uBottom - t * aSpeed, uHeight);
  float halfSpan = aSpan * 0.5;
  float windVel = 0.22 + aLayer * 0.12;
  pos.x = mod(position.x + t * windVel + halfSpan, aSpan) - halfSpan;
  pos.x += sin(t * (0.72 + aLayer * 0.18) + aPhase) * aAmp;
  pos.z += cos(t * 0.50 + aPhase * 1.4) * (aAmp * 0.65);

  float yNorm = clamp((pos.y - uBottom) / max(0.01, uHeight), 0.0, 1.0);
  float yFade = smoothstep(0.0, 0.10, yNorm) * (1.0 - smoothstep(0.88, 1.0, yNorm));
  float xEdgeFade = 1.0 - smoothstep(halfSpan * 0.80, halfSpan, abs(pos.x));
  float edgeFade = yFade * xEdgeFade;

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  float z = max(-mv.z, 0.9);
  vec4 clip = projectionMatrix * mv;

  float alpha = aAlpha * edgeFade;
  if (aLayer > 1.5) {
    vec2 ndc = clip.xy / max(0.0001, clip.w);
    float sideMask = smoothstep(0.36, 0.82, abs(ndc.x));
    alpha *= sideMask;
  }

  vec3 farCol  = vec3(0.68, 0.78, 0.98);
  vec3 midCol  = vec3(0.96, 0.95, 1.02);
  vec3 nearCol = vec3(1.04, 0.90, 0.96);
  vec3 col = aLayer < 0.5 ? farCol : (aLayer < 1.5 ? midCol : nearCol);

  if (aLayer > 0.5 && aLayer < 1.5) {
    float prox = exp(-dot(pos.xz, pos.xz) / 32.0) * smoothstep(0.0, 13.0, pos.y);
    col = mix(col, vec3(1.20, 0.82, 0.95), prox * 0.62 * uTreeLight);
    alpha *= 1.0 + prox * 0.10 * uTreeLight;
  }

  float tw = 0.82 + 0.18 * sin(t * 2.4 + aPhase * 7.0);
  vAlpha = alpha * tw;
  vLayer = aLayer;
  vColor = col;
  vPhase = aPhase + t * 0.6;

  float refDepth = aLayer > 1.5 ? 11.5 : 25.0;
  float maxPx = aLayer > 1.5 ? 34.0 : (aLayer > 0.5 ? 5.6 : 2.6);
  gl_PointSize = vAlpha > 0.004 ? clamp(aSize * uDpr * (refDepth / z), 1.2, maxPx) : 0.0;
  gl_Position = clip;
}
`,vC=`
varying float vAlpha;
varying float vLayer;
varying vec3 vColor;
varying float vPhase;

void main() {
  if (vAlpha <= 0.004) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float mask = 0.0;
  if (vLayer > 1.5) {
    float disk = 1.0 - smoothstep(0.45, 1.0, r);
    float d = r - 0.72;
    float ring = exp(-d * d * 48.0) * 0.22;
    mask = (0.72 * disk + ring) * (1.0 - smoothstep(0.86, 1.0, r));
  } else if (vLayer > 0.5) {
    float ang = atan(p.y, p.x) + vPhase;
    float hex = 0.82 + 0.18 * cos(ang * 6.0);
    float core = exp(-(r * r) * 6.2);
    float soft = (1.0 - smoothstep(0.32, 1.0, r)) * 0.52 * hex;
    mask = (core * 0.78 + soft) * (1.0 - smoothstep(0.80, 1.0, r));
  } else {
    mask = exp(-(r * r) * 5.8) * (1.0 - smoothstep(0.76, 1.0, r));
  }

  gl_FragColor = vec4(vColor, mask * vAlpha);
}
`,_C=`
attribute float aSize;
attribute float aSeed;
uniform float uTime;
uniform float uDpr;
varying float vAlpha;
varying vec3 vColor;

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float tw = 0.50 + 0.50 * sin(uTime * (1.1 + aSeed * 2.4) + aSeed * 67.0);
  vAlpha = (0.28 + 0.62 * pow(tw, 2.2));
  vColor = mix(
    mix(vec3(0.82, 0.90, 1.18), vec3(1.14, 0.88, 1.04), step(0.55, aSeed)),
    vec3(1.20, 1.04, 0.80),
    step(0.84, aSeed)
  );
  gl_PointSize = clamp(aSize * uDpr, 1.0, 3.8);
  gl_Position = projectionMatrix * mv;
}
`,yC=`
varying float vAlpha;
varying vec3 vColor;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float mask = exp(-r2 * 8.5) * (1.0 - smoothstep(0.7, 1.0, sqrt(r2)));
  gl_FragColor = vec4(vColor, mask * vAlpha);
}
`;function xC(r,t,i){const s=Bh(20260214),l={uTime:{value:0},uFlashPos:{value:new I(0,14,-10)},uFlashColor:{value:new I(1,.8,.6)},uFlashIntensity:{value:0}},c=new qe(new os(128,96,48),new Fe({vertexShader:fC,fragmentShader:dC,uniforms:l,side:hi,depthWrite:!1}));c.renderOrder=0,r.add(c);const f=620,d=new Float32Array(f*3),p=new Float32Array(f),m=new Float32Array(f);for(let w=0;w<f;w++){const b=84+s()*32,W=s()*Math.PI*2;let B=.05+s()*Math.PI*.45;if(w<260){const L=Math.max(.08,Math.min(.88,.22+Math.cos(W)*.24+(s()-.5)*.22));B=Math.acos(L)}d[w*3]=b*Math.sin(B)*Math.cos(W),d[w*3+1]=b*Math.cos(B),d[w*3+2]=b*Math.sin(B)*Math.sin(W),p[w]=1+Math.pow(s(),2.2)*2.8,m[w]=s()}const v={uTime:{value:0},uDpr:{value:t}},g=new ln;g.setAttribute("position",new Wt(d,3)),g.setAttribute("aSize",new Wt(p,1)),g.setAttribute("aSeed",new Wt(m,1));const _=new is(g,new Fe({vertexShader:_C,fragmentShader:yC,uniforms:v,transparent:!0,depthWrite:!1}));_.renderOrder=0,r.add(_);const y={uTime:{value:0},uTreeLight:{value:0},uRingLit:{value:0},uMorph:{value:1},uReflTex:{value:i},uReflViewProj:{value:new Ke},uReflStrength:{value:1},uRippleAge:{value:0},uRippleActive:{value:0},uFlashPos:{value:new I(0,14,-10)},uFlashColor:{value:new I(1,.8,.6)},uFlashIntensity:{value:0}},T=new Km(60,72);T.rotateX(-Math.PI/2);const E=new qe(T,new Fe({vertexShader:pC,fragmentShader:mC,uniforms:y,transparent:!0,depthWrite:!1}));E.position.y=0,E.renderOrder=1,r.add(E);const M={uTime:{value:0},uDpr:{value:t},uTreeLight:{value:.2},uBottom:{value:-.6},uHeight:{value:26}},x=[],P=(w,b,W,B,L)=>{const z=new Float32Array(w*3),D=new Float32Array(w),C=new Float32Array(w),H=new Float32Array(w),st=new Float32Array(w),rt=new Float32Array(w),pt=new Float32Array(w),ft=new Float32Array(w);pt.fill(b),ft.fill(W);for(let Z=0;Z<w;Z++)B(Z,z,D,C,H,st,rt);const X=new ln;X.setAttribute("position",new Wt(z,3)),X.setAttribute("aSpeed",new Wt(D,1)),X.setAttribute("aPhase",new Wt(C,1)),X.setAttribute("aAmp",new Wt(H,1)),X.setAttribute("aSize",new Wt(st,1)),X.setAttribute("aAlpha",new Wt(rt,1)),X.setAttribute("aLayer",new Wt(pt,1)),X.setAttribute("aSpan",new Wt(ft,1));const nt=new is(X,new Fe({vertexShader:gC,fragmentShader:vC,uniforms:M,transparent:!0,depthTest:b<2,depthWrite:!1,blending:zr}));nt.frustumCulled=!1,nt.renderOrder=L,r.add(nt),x.push(nt)};return P(1550,0,50,(w,b,W,B,L,z,D)=>{b[w*3]=(s()-.5)*50,b[w*3+1]=-.6+s()*26,b[w*3+2]=(s()-.5)*42-6,W[w]=.42+s()*.42,B[w]=s()*Math.PI*2,L[w]=.24+s()*.34,z[w]=1.35+s()*1.35,D[w]=.2+s()*.24},1),P(1250,1,40,(w,b,W,B,L,z,D)=>{b[w*3]=(s()-.5)*40,b[w*3+1]=-.6+s()*26,b[w*3+2]=(s()-.5)*32,W[w]=.85+s()*.72,B[w]=s()*Math.PI*2,L[w]=.38+s()*.52,z[w]=2.2+s()*2.5,D[w]=.38+s()*.36},2),P(42,2,34,(w,b,W,B,L,z,D)=>{b[w*3]=(s()-.5)*34,b[w*3+1]=-.6+s()*26,b[w*3+2]=9+s()*13,W[w]=.9+s()*.65,B[w]=s()*Math.PI*2,L[w]=.5+s()*.65,z[w]=14+s()*16,D[w]=.042+s()*.036},10),{skyUniforms:l,floorUniforms:y,snowUniforms:M,starUniforms:v,floorMesh:E,snowPoints:x,particleCount:f+1550+1250+42}}const SC=`
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 mvCenter = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  mvCenter.xy += position.xy;
  gl_Position = projectionMatrix * mvCenter;
}
`,MC=`
uniform float uTime;
uniform float uTreeLight;
uniform float uMorph;
uniform float uPreOpenGlow;

varying vec2 vUv;

void main() {
  float morphVis = smoothstep(0.60, 0.98, uMorph);
  float activeLight = max(uTreeLight, uPreOpenGlow * 0.32);
  if (morphVis <= 0.004 || activeLight <= 0.01) discard;

  float h = vUv.y;
  float xNorm = (vUv.x - 0.5) * 2.0;

  float coneW = mix(0.95, 0.16, pow(h, 0.86));
  float nx = xNorm / max(0.08, coneW);
  float radialGlow = exp(-2.5 * nx * nx);

  float heightMask = smoothstep(0.01, 0.22, h) * (1.0 - smoothstep(0.66, 0.98, h));
  float breath = 1.0 + 0.07 * sin(uTime * 0.785);

  // 按 GPT 大光比诊断下调树后玫瑰空气光雾 50%，让深邃午夜与树内针尖星尘形成刀锋般的高级层次！
  vec3 warmRose = mix(vec3(0.048, 0.012, 0.024), vec3(0.038, 0.014, 0.028), h);
  vec3 champagneCore = vec3(0.034, 0.020, 0.010) * exp(-5.0 * nx * nx) * smoothstep(0.15, 0.55, h);
  vec3 rgb = (warmRose * radialGlow + champagneCore) * heightMask * breath * activeLight * morphVis;

  gl_FragColor = vec4(rgb, 1.0);
}
`,TC=`
attribute float aBirthRadius;
attribute float aAngle;
attribute float aRiseH;
attribute float aLife;
attribute float aPhase;
attribute float aSize;
attribute vec3 aColor;

uniform float uTime;
uniform float uTreeLight;
uniform float uMorph;
uniform float uDpr;

varying vec3 vColor;
varying float vEnergy;

void main() {
  float vis = smoothstep(0.75, 0.98, uMorph) * smoothstep(0.45, 0.95, uTreeLight);
  if (vis <= 0.005) {
    gl_PointSize = 0.0;
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vColor = vec3(0.0);
    vEnergy = 0.0;
    return;
  }

  float age = fract((uTime + aPhase * aLife) / aLife);
  float lifeFade = smoothstep(0.0, 0.16, age) * (1.0 - smoothstep(0.58, 1.0, age));

  float y = ${gn.toFixed(2)} + age * aRiseH;
  float driftAng = aAngle + sin(uTime * 0.35 + aPhase * 12.0) * 0.24 + age * 0.24;
  float r = aBirthRadius * (1.0 - age * 0.22) + sin(uTime * 0.55 + aPhase * 19.0) * 0.28;

  vec3 pos = vec3(cos(driftAng) * r, y, sin(driftAng) * r);
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  float z = max(-mv.z, 1.0);

  float tw = 0.72 + 0.28 * sin(uTime * (1.8 + aPhase * 1.6) + aPhase * 43.0);
  vColor = aColor;
  vEnergy = lifeFade * tw * vis * 0.85;

  float px = aSize * uDpr * (25.0 / z);
  gl_PointSize = vEnergy > 0.01 ? clamp(px, 1.5, 4.8) : 0.0;
  gl_Position = projectionMatrix * mv;
}
`,EC=`
varying vec3 vColor;
varying float vEnergy;

void main() {
  if (vEnergy <= 0.01) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float core = exp(-r2 * 7.8);
  float halo = 0.16 * exp(-r2 * 2.5);
  float mask = (core + halo) * (1.0 - smoothstep(0.75, 1.0, sqrt(r2)));
  gl_FragColor = vec4(vColor * vEnergy * mask, 1.0);
}
`,bC=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,AC=`
uniform float uProgress;
uniform float uActive;

varying vec2 vUv;

void main() {
  if (uActive <= 0.005) discard;
  float across = abs(vUv.y * 2.0 - 1.0);
  float coreThin = exp(-across * across * 32.0);
  float distBehind = uProgress - vUv.x;
  float tailMask = step(0.0, distBehind) * exp(-distBehind * 6.5);
  float headGlow = exp(-distBehind * distBehind * 280.0);
  float lifeEnv = smoothstep(0.0, 0.16, uProgress) * (1.0 - smoothstep(0.76, 1.0, uProgress));
  float mask = (tailMask * 0.78 + headGlow * 1.45) * coreThin * lifeEnv * uActive;
  if (mask <= 0.004) discard;

  vec3 headCol = vec3(1.95, 1.88, 2.15);
  vec3 tailCol = vec3(1.45, 0.76, 1.08);
  vec3 col = mix(tailCol, headCol, clamp(headGlow * 1.2 + exp(-max(distBehind, 0.0) * 18.0), 0.0, 1.0));
  gl_FragColor = vec4(col * mask * 0.85, 1.0);
}
`,wC=`
attribute float aSize;
attribute float aAlpha;
attribute vec3 aColor;

uniform float uDpr;

varying float vAlpha;
varying vec3 vColor;

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float z = max(-mv.z, 1.0);
  vAlpha = aAlpha;
  vColor = aColor;
  gl_PointSize = aAlpha > 0.005 ? clamp(aSize * uDpr * (24.0 / z), 1.8, 16.0) : 0.0;
  gl_Position = projectionMatrix * mv;
}
`,RC=`
varying float vAlpha;
varying vec3 vColor;

void main() {
  if (vAlpha <= 0.005) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float r = sqrt(r2);
  vec2 q = abs(p);
  float core = exp(-r2 * 8.0);
  float crossRay = (exp(-q.y * 28.0 - q.x * 3.2) + exp(-q.x * 28.0 - q.y * 3.2)) * 0.55;
  float halo = 0.24 * exp(-r2 * 2.6);
  float mask = (core + crossRay + halo) * (1.0 - smoothstep(0.75, 1.0, r));
  gl_FragColor = vec4(vColor * vAlpha * mask, 1.0);
}
`;function CC(r,t){const i=Bh(20260520),s={uTime:{value:0},uTreeLight:{value:0},uMorph:{value:1},uPreOpenGlow:{value:0}},l=new qe(new zi(Ki*2.75,ii*1.12),new Fe({vertexShader:SC,fragmentShader:MC,uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,blending:Xn}));l.position.set(0,gn+ii*.52,0),l.renderOrder=3,r.add(l);const c=120,f=new Float32Array(c*3),d=new Float32Array(c),p=new Float32Array(c),m=new Float32Array(c),v=new Float32Array(c),g=new Float32Array(c),_=new Float32Array(c),y=new Float32Array(c*3);for(let dt=0;dt<c;dt++){d[dt]=Ki*(.6+i()*.48),p[dt]=i()*Math.PI*2,m[dt]=ii*(.16+i()*.28),v[dt]=5.4+i()*3.8,g[dt]=i(),_[dt]=i()<.16?2.5+i()*.9:1.4+i()*1;const gt=i()<.72;y[dt*3]=gt?1.68:1.54,y[dt*3+1]=gt?1.22:.68,y[dt*3+2]=gt?.78:.92}const T={uTime:{value:0},uTreeLight:{value:0},uMorph:{value:1},uDpr:{value:t}},E=new ln;E.setAttribute("position",new Wt(f,3)),E.setAttribute("aBirthRadius",new Wt(d,1)),E.setAttribute("aAngle",new Wt(p,1)),E.setAttribute("aRiseH",new Wt(m,1)),E.setAttribute("aLife",new Wt(v,1)),E.setAttribute("aPhase",new Wt(g,1)),E.setAttribute("aSize",new Wt(_,1)),E.setAttribute("aColor",new Wt(y,3));const M=new is(E,new Fe({vertexShader:TC,fragmentShader:EC,uniforms:T,transparent:!0,depthTest:!0,depthWrite:!1,blending:Xn}));M.frustumCulled=!1,M.renderOrder=5,r.add(M);const x={uProgress:{value:0},uActive:{value:0}},P=new qe(new zi(8.8,.24),new Fe({vertexShader:bC,fragmentShader:AC,uniforms:x,transparent:!0,depthTest:!1,depthWrite:!1,side:ai,blending:Xn}));P.visible=!1,P.renderOrder=2,r.add(P);const w=25,b=new Float32Array(w*3),W=new Float32Array(w),B=new Float32Array(w),L=new Float32Array(w*3);for(let dt=0;dt<w;dt++){const gt=dt/(w-1);W[dt]=dt===0?13.5:5.2*(1-gt*.72),B[dt]=0,L[dt*3]=dt===0?2.5:2-gt*.4,L[dt*3+1]=dt===0?2.1:1.45-gt*.55,L[dt*3+2]=dt===0?1.75:1.15+gt*.25}const z={uDpr:{value:t}},D=new ln,C=new Wt(b,3),H=new Wt(B,1);C.setUsage(qo),H.setUsage(qo),D.setAttribute("position",C),D.setAttribute("aSize",new Wt(W,1)),D.setAttribute("aAlpha",H),D.setAttribute("aColor",new Wt(L,3));const st=new is(D,new Fe({vertexShader:wC,fragmentShader:RC,uniforms:z,transparent:!0,depthTest:!1,depthWrite:!1,blending:Xn}));st.frustumCulled=!1,st.visible=!1,st.renderOrder=11,r.add(st);let rt=16.5,pt=-1,ft=1.1,X=-1,nt=!1,Z=0;const G=1.45;let $=-10,_t=0;const wt=new I,It=new I(0,Dh,0),U=new I,Y=(dt,gt)=>{const Nt=Math.max(0,Math.min(1,dt)),pe=Nt*Nt*(3-2*Nt);gt.lerpVectors(wt,It,pe);const Q=Math.sin(Nt*Math.PI),Bt=Nt*Math.PI*1.7,Gt=Q*2.15;return gt.x+=Math.cos(Bt)*Gt,gt.z+=Math.sin(Bt)*Gt,gt.y+=Q*1.1,gt},ht=()=>{nt=!1,Z=0,st.visible=!1,B.fill(0),H.needsUpdate=!0},ct=dt=>nt||_t-$<1.6?!1:(wt.copy(dt),wt.y=Ce.clamp(wt.y,.8,Dh-1.5),nt=!0,Z=0,$=_t,st.visible=!0,!0),yt=()=>{const dt=-6+i()*19,gt=14.2+i()*4.2,Nt=-22-i()*10,pe=.42+(i()-.5)*.08;P.position.set(dt,gt,Nt),P.rotation.set(0,0,pe),P.scale.set(-1,1,1),ft=.98+i()*.28,pt=0,P.visible=!0};return{haloUniforms:s,motesUniforms:T,wishTrailUniforms:z,launchWishStar:ct,clearWishStar:ht,update:(dt,gt,Nt,pe,Q,Bt)=>{_t=dt,s.uTime.value=dt,s.uTreeLight.value=Q,s.uMorph.value=pe,s.uPreOpenGlow.value=Bt,T.uTime.value=dt,T.uTreeLight.value=Q,T.uMorph.value=pe;let Gt=!1,re=0;if(nt)if(pe<.9)ht();else{Z+=gt;const ve=Z/G;if(ve>=1)ht(),Gt=!0,X=.55;else{for(let ee=0;ee<w;ee++){const O=ve-ee*.014;if(O<0){B[ee]=0;continue}Y(O,U),b[ee*3]=U.x,b[ee*3+1]=U.y,b[ee*3+2]=U.z;const N=Math.pow(1-ee/w,1.8)*Math.sin(Math.min(1,ve*4.5)*Math.PI*.5);B[ee]=ee===0?1.15*N:.72*N}C.needsUpdate=!0,H.needsUpdate=!0}}if(!(pe>.98&&Nt>5.4&&Bt<.05))pt>=0&&(pt=-1,P.visible=!1,x.uActive.value=0),rt<dt+2.5&&(rt=dt+5);else if(pt<0&&dt>=rt&&(yt(),rt=dt+20+i()*11),pt>=0){pt+=gt;const ve=pt/ft;ve>=1?(pt=-1,P.visible=!1,x.uActive.value=0,X=.45):(x.uProgress.value=ve,x.uActive.value=1)}if(X>=0){X-=gt;const ve=.55-X;ve>0&&ve<.6&&(re=Math.sin(ve/.6*Math.PI)*.22),X<-.6&&(X=-1)}return{starEchoBoost:re,wishJustArrived:Gt}}}}function dl(r,t=!1){const i=r[0].index!==null,s=new Set(Object.keys(r[0].attributes)),l=new Set(Object.keys(r[0].morphAttributes)),c={},f={},d=r[0].morphTargetsRelative,p=new ln;let m=0;for(let v=0;v<r.length;++v){const g=r[v];let _=0;if(i!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const y in g.attributes){if(!s.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+'. All geometries must have compatible attributes; make sure "'+y+'" attribute exists among all geometries, or in none of them.'),null;c[y]===void 0&&(c[y]=[]),c[y].push(g.attributes[y]),_++}if(_!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". Make sure all geometries have the same number of attributes."),null;if(d!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const y in g.morphAttributes){if(!l.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+".  .morphAttributes must be consistent throughout all geometries."),null;f[y]===void 0&&(f[y]=[]),f[y].push(g.morphAttributes[y])}if(t){let y;if(i)y=g.index.count;else if(g.attributes.position!==void 0)y=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". The geometry must have either an index or a position attribute"),null;p.addGroup(m,y,v),m+=y}}if(i){let v=0;const g=[];for(let _=0;_<r.length;++_){const y=r[_].index;for(let T=0;T<y.count;++T)g.push(y.getX(T)+v);v+=r[_].attributes.position.count}p.setIndex(g)}for(const v in c){const g=xx(c[v]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+v+" attribute."),null;p.setAttribute(v,g)}for(const v in f){const g=f[v][0].length;if(g===0)break;p.morphAttributes=p.morphAttributes||{},p.morphAttributes[v]=[];for(let _=0;_<g;++_){const y=[];for(let E=0;E<f[v].length;++E)y.push(f[v][E][_]);const T=xx(y);if(!T)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+v+" morphAttribute."),null;p.morphAttributes[v].push(T)}}return p}function xx(r){let t,i,s,l=-1,c=0;for(let m=0;m<r.length;++m){const v=r[m];if(t===void 0&&(t=v.array.constructor),t!==v.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=v.itemSize),i!==v.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=v.normalized),s!==v.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(l===-1&&(l=v.gpuType),l!==v.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;c+=v.count*i}const f=new t(c),d=new Wt(f,i,s);let p=0;for(let m=0;m<r.length;++m){const v=r[m];if(v.isInterleavedBufferAttribute){const g=p/i;for(let _=0,y=v.count;_<y;_++)for(let T=0;T<i;T++){const E=v.getComponent(_,T);d.setComponent(_+g,T,E)}}else f.set(v.array,p);p+=v.count*i}return l!==void 0&&(d.gpuType=l),d}function Ko(r){const t=r.index?r.toNonIndexed():r.clone();t.attributes.normal||t.computeVertexNormals();for(const i of Object.keys(t.attributes))i!=="position"&&i!=="normal"&&t.deleteAttribute(i);return t}function Sx(r,t,i){const s=[];try{const l=t?840:1440,c=t?290:240,f=document.createElement("canvas");f.width=l,f.height=c;const d=f.getContext("2d");if(!d)return s;d.clearRect(0,0,l,c),d.fillStyle="#ffffff",d.textAlign="center",d.textBaseline="middle",t?(d.font='italic 600 108px "Georgia", "Times New Roman", serif',d.fillText("Merry",l*.5,c*.28),d.font='italic 600 100px "Georgia", "Times New Roman", serif',d.fillText("Christmas",l*.5,c*.72)):(d.font='italic 600 138px "Georgia", "Times New Roman", serif',d.fillText("Merry Christmas",l*.5,c*.52));const p=d.getImageData(0,0,l,c).data,m=[],v=3;for(let y=2;y<c-2;y+=v)for(let T=2;T<l-2;T+=v)if(p[(y*l+T)*4+3]>120){const E=(T/l-.5)*2,M=(.5-y/c)*(c/l)*2,x=t?y<c*.5?0:1:T<l*.415?0:1;m.push({x:E,y:M,wordIdx:x})}if(m.length===0)return s;for(let y=m.length-1;y>0;y--){const T=Math.floor(i()*(y+1)),E=m[y];m[y]=m[T],m[T]=E}const g=[],_=t?.013*.013:.0105*.0105;for(let y=0;y<m.length&&g.length<r;y++){const T=m[y];let E=!1;for(let M=0;M<g.length;M++){const x=T.x-g[M].x,P=T.y-g[M].y;if(x*x+P*P<_){E=!0;break}}E||g.push(T)}for(let y=0;y<m.length&&g.length<r;y++)g.push(m[y]);return g}catch{return s}}const Mx=`
varying vec3 vNormalWorld;
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,DC=`
uniform float uTime;
uniform float uHover;
uniform float uOpenProgress;

varying vec3 vNormalWorld;
varying vec3 vWorldPos;

void main() {
  vec3 N = normalize(vNormalWorld);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(vec3(-0.45, 0.80, 0.60));
  vec3 H = normalize(L + V);

  float ndv = abs(dot(N, V));
  float fresnel = pow(1.0 - ndv, 2.4);
  float spec = pow(max(dot(N, H), 0.0), 48.0);
  float breath = 0.88 + 0.12 * sin(uTime * 2.4);

  // 克制晶透玫瑰石英玻璃切面，彻底避免发白过曝！
  vec3 glassTint = vec3(0.56, 0.28, 0.48) * (0.28 + 0.24 * (1.0 - ndv));
  vec3 rimCol = mix(vec3(1.18, 0.68, 0.96), vec3(1.65, 1.24, 0.82), 0.36 + 0.45 * uHover) * fresnel;
  vec3 specCol = vec3(1.95, 1.70, 1.56) * spec * (0.90 + 0.4 * uHover);
  vec3 openGlow = vec3(1.15, 0.80, 0.52) * uOpenProgress * 0.42;

  vec3 col = (glassTint + rimCol + specCol + openGlow) * breath;
  float alpha = clamp(0.24 + 0.48 * fresnel + 0.22 * spec + 0.12 * uHover, 0.22, 0.84);
  gl_FragColor = vec4(col, alpha);
}
`,NC=`
uniform float uTime;
uniform float uHover;

varying vec3 vNormalWorld;
varying vec3 vWorldPos;

void main() {
  vec3 N = normalize(vNormalWorld);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(vec3(-0.5, 0.78, 0.65));
  vec3 H = normalize(L + V);

  float ndl = max(dot(N, L), 0.0);
  float fresnel = pow(1.0 - abs(dot(N, V)), 2.2);
  float spec = pow(max(dot(N, H), 0.0), 40.0);
  float shimmer = 0.90 + 0.10 * sin(uTime * 3.0 + vWorldPos.x * 4.0);

  vec3 gold = vec3(1.18, 0.82, 0.42) * (0.46 + 0.54 * ndl);
  vec3 rim = vec3(1.68, 1.26, 0.78) * fresnel * (0.72 + 0.45 * uHover);
  vec3 sp = vec3(2.10, 1.80, 1.40) * spec * (0.85 + 0.4 * uHover);

  vec3 col = (gold + rim + sp) * shimmer;
  float alpha = clamp(0.74 + 0.18 * fresnel + 0.10 * uHover, 0.68, 0.96);
  gl_FragColor = vec4(col, alpha);
}
`,UC=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,PC=`
uniform float uTime;
uniform float uHover;
uniform float uVis;

varying vec2 vUv;

void main() {
  if (uVis <= 0.01) discard;
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float pulse = 0.5 + 0.5 * sin(uTime * 2.2);
  float inner = exp(-r * r * 5.8) * (0.18 + 0.12 * pulse + 0.22 * uHover);
  float dRing = r - (0.66 + 0.06 * pulse);
  float ring = exp(-dRing * dRing * 68.0) * (0.28 + 0.20 * pulse + 0.32 * uHover);
  float edge = 1.0 - smoothstep(0.84, 1.0, r);

  vec3 col = mix(vec3(1.25, 0.68, 0.95), vec3(1.75, 1.26, 0.76), 0.55 + 0.3 * uHover);
  gl_FragColor = vec4(col * (inner + ring) * edge * uVis, 1.0);
}
`,LC=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,OC=`
uniform float uProgress;
uniform float uActive;
uniform float uOpacity;
uniform vec3 uTailTint;

varying vec2 vUv;

void main() {
  if (uActive <= 0.005) discard;
  float across = abs(vUv.y * 2.0 - 1.0);
  float hairline = exp(-across * across * 80.0);
  float whisperHalo = 0.12 * exp(-across * across * 16.0);

  float distBehind = uProgress - vUv.x;
  float taper = mix(1.0, 0.30, clamp(distBehind * 2.4, 0.0, 1.0));
  float tailMask = step(0.0, distBehind) * exp(-distBehind * 3.8);

  float dx = (vUv.x - uProgress) * 46.0;
  float dy = (vUv.y - 0.5) * 4.8;
  float pinHead = exp(-(dx * dx + dy * dy) * 2.6);
  float microCross =
    (exp(-abs(dy) * 28.0 - abs(dx) * 3.5) +
     exp(-abs(dx) * 28.0 - abs(dy) * 3.5)) * 0.32;

  float sparkle = 0.84 + 0.16 * sin(vUv.x * 110.0 - uProgress * 52.0);
  float lifeEnv = smoothstep(0.0, 0.14, uProgress) * (1.0 - smoothstep(0.74, 1.0, uProgress));

  float body = tailMask * (hairline * taper + whisperHalo * taper) * sparkle * 0.92;
  float head = (pinHead * 1.28 + microCross) * smoothstep(0.14, 0.0, abs(vUv.x - uProgress));
  float mask = (body + head) * lifeEnv * uActive * uOpacity;
  if (mask <= 0.004) discard;

  vec3 headCol = vec3(2.40, 2.34, 2.50);
  vec3 col = mix(uTailTint, headCol, clamp(head * 0.9 + exp(-max(distBehind, 0.0) * 18.0), 0.0, 1.0));
  gl_FragColor = vec4(col * mask * 0.95, 1.0);
}
`,zC=`
attribute float aSize;
attribute float aAlpha;
attribute vec3 aColor;

uniform float uDpr;

varying float vAlpha;
varying vec3 vColor;

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float z = max(-mv.z, 1.0);
  vAlpha = aAlpha;
  vColor = aColor;
  gl_PointSize = aAlpha > 0.005 ? clamp(aSize * uDpr * (35.0 / z), 1.6, 11.0) : 0.0;
  gl_Position = projectionMatrix * mv;
}
`,BC=`
varying float vAlpha;
varying vec3 vColor;

void main() {
  if (vAlpha <= 0.005) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float r = sqrt(r2);
  float core = exp(-r2 * 8.2);
  float halo = 0.25 * exp(-r2 * 2.2);
  float edge = 1.0 - smoothstep(0.76, 1.0, r);
  gl_FragColor = vec4(vColor * vAlpha * (core + halo) * edge, 1.0);
}
`,IC=`
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 mvCenter = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  mvCenter.xy += position.xy;
  gl_Position = projectionMatrix * mvCenter;
}
`,FC=`
uniform float uAlpha;
uniform vec3 uColor;
varying vec2 vUv;
void main() {
  if (uAlpha <= 0.004) discard;
  vec2 p = vUv * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  vec2 q = abs(p);
  float starRays = exp(-q.y * 32.0 - q.x * 3.2) + exp(-q.x * 32.0 - q.y * 3.2);
  float core = exp(-r2 * 26.0) * 0.88;
  float edge = 1.0 - smoothstep(0.75, 1.0, sqrt(r2));
  gl_FragColor = vec4(uColor * (starRays * 0.78 + core) * edge * uAlpha, 1.0);
}
`;function HC(r){const t=[],i=r*.14,s=r*.24,l=r*1.07;t.push(Ko(new ga(l+.015,s+.014,i))),t.push(Ko(new ga(i,s+.014,l+.015)));const c=s*.5+.04;for(let p=0;p<4;p++){const m=p*Math.PI/2+Math.PI/4,v=new rl(r*.18,r*.032,8,22);v.scale(1.18,.72,.82),v.rotateX(Math.PI*.18),v.rotateY(m),v.translate(Math.cos(m)*r*.14,c+r*.09,Math.sin(m)*r*.14),t.push(Ko(v))}const f=new os(r*.075,12,10);f.translate(0,c+r*.03,0),t.push(Ko(f));const d=dl(t,!1);return t.forEach(p=>p.dispose()),d}function GC(r){const t=[],i=r*.14,s=r*.86,l=r*1.015;t.push(Ko(new ga(l,s,i))),t.push(Ko(new ga(i,s,l)));const c=dl(t,!1);return t.forEach(f=>f.dispose()),c}const Ye={champagne:[2.62,1.76,.7],sakuraRose:[2.68,.72,1.5],peachCoral:[2.72,1.18,.8],tiffanyCyan:[.38,2.48,2.34],iceSapphire:[.62,1.48,2.75],auroraViolet:[1.84,.76,2.75],pearlWhite:[2.52,2.38,2.58]};function VC(r,t,i=!1){const s=Bh(20261225),l=1020,c=3,f=Sx(l,!1,s),d=Sx(l,!0,s);let p=i;const m=new Float32Array(l),v=new Float32Array(l),g=new Float32Array(l),_=new Float32Array(l),y=new Float32Array(l),T=new Float32Array(l);for(let Tt=0;Tt<l;Tt++)m[Tt]=s()*Math.PI*2,v[Tt]=(s()-.5)*.45,g[Tt]=s()*1.15,_[Tt]=1.65+s()*1.85,y[Tt]=.24+s()*.44,T[Tt]=(s()-.56)*.42;const E=new I(3.65,.02,4.35),M=.88,x=new Or;x.position.copy(E),x.rotation.y=-.46,r.add(x);const P={uTime:{value:0},uHover:{value:0},uOpenProgress:{value:0}},w=new Fe({vertexShader:Mx,fragmentShader:DC,uniforms:P,transparent:!0,depthWrite:!1,side:ai}),b=new Fe({vertexShader:Mx,fragmentShader:NC,uniforms:P,transparent:!0,depthWrite:!1}),W=new qe(new ga(M,M*.86,M),w);W.position.y=M*.43,W.renderOrder=7,x.add(W);const B=new qe(GC(M),b);B.position.y=M*.43,B.renderOrder=8,x.add(B);const L=new ns({color:new ge(1.75,1.18,.86),transparent:!0,opacity:.65,blending:Xn,depthWrite:!1}),z=new qe(new zh(M*.22,0),L);z.position.y=M*.44,z.renderOrder=7,x.add(z);const D=new Or;D.position.set(0,M*.86,0),x.add(D);const C=new qe(new ga(M*1.07,M*.24,M*1.07),w);C.position.y=M*.12,C.renderOrder=8,D.add(C);const H=new qe(HC(M),b);H.position.y=M*.12,H.renderOrder=8,D.add(H);const st=new qe(new os(M*1.15,12,10),new ns({visible:!1}));st.position.y=M*.56,x.add(st);const rt={uTime:{value:0},uHover:{value:0},uVis:{value:0}},pt=new zi(M*2.8,M*2.8);pt.rotateX(-Math.PI/2);const ft=new qe(pt,new Fe({vertexShader:UC,fragmentShader:PC,uniforms:rt,transparent:!0,depthWrite:!1,blending:Xn}));ft.position.y=.01,ft.renderOrder=2,x.add(ft);const X=10,nt=[],Z=new zi(17.5,.22),G=[new I(2.1,1.06,1.56),new I(2.3,1.68,1.02),new I(.95,1.92,2.34),new I(1.94,1.24,2.34)];for(let Tt=0;Tt<X;Tt++){const A={uProgress:{value:0},uActive:{value:0},uOpacity:{value:1},uTailTint:{value:G[Tt%G.length]}},k=new qe(Z,new Fe({vertexShader:LC,fragmentShader:OC,uniforms:A,transparent:!0,depthTest:!1,depthWrite:!1,side:ai,blending:Xn}));k.visible=!1,k.renderOrder=3,r.add(k),nt.push({mesh:k,uniforms:A,active:!1,age:0,delay:0,duration:1.1})}const $=6,_t=104,wt=7,It=7,U=$*(_t*wt+It),Y=l*c+It,ht=140,ct=U+Y+ht,yt=new Float32Array(ct*3),Rt=new Float32Array(ct),dt=new Float32Array(ct),gt=new Float32Array(ct*3),Nt=new ln,pe=new Wt(yt,3),Q=new Wt(Rt,1),Bt=new Wt(dt,1),Gt=new Wt(gt,3);pe.setUsage(qo),Q.setUsage(qo),Bt.setUsage(qo),Gt.setUsage(qo),Nt.setAttribute("position",pe),Nt.setAttribute("aSize",Q),Nt.setAttribute("aAlpha",Bt),Nt.setAttribute("aColor",Gt);const re={uDpr:{value:t}},zt=new is(Nt,new Fe({vertexShader:zC,fragmentShader:BC,uniforms:re,transparent:!0,depthTest:!0,depthWrite:!1,blending:Xn}));zt.frustumCulled=!1,zt.renderOrder=3,r.add(zt);const ve=new zi(3.2,3.2),ee=()=>{const Tt={uAlpha:{value:0},uColor:{value:new I(2.4,1.9,1.4)}},A=new qe(ve,new Fe({vertexShader:IC,fragmentShader:FC,uniforms:Tt,transparent:!0,depthTest:!1,depthWrite:!1,blending:Xn}));return A.visible=!1,A.renderOrder=5,r.add(A),{glintMesh:A,glintUniforms:Tt}},O=Array.from({length:$},()=>{const{glintMesh:Tt,glintUniforms:A}=ee();return{active:!1,age:0,delay:0,launchDur:.85,originX:0,originY:13,originZ:-10,flashR:2.5,flashG:1.7,flashB:.9,flashFired:!1,glintMesh:Tt,glintUniforms:A,strands:Array.from({length:_t},()=>({originX:0,originY:0,originZ:0,vx:0,vy:0,vz:0,r0:2.5,g0:1.7,b0:.7,r1:2.6,g1:.7,b1:1.4,size:3.6,seed:0,life:3,gravityMul:1,dragK:1.5,crackle:1}))}}),N=ee(),V={active:!1,age:0,delay:0,launchDur:.9,originX:0,originY:17.4,originZ:-6,rightX:1,rightZ:0,scaleW:14.4,life:6.8,flashFired:!1,glintMesh:N.glintMesh,glintUniforms:N.glintUniforms},Et=Array.from({length:ht},()=>({x:0,y:-100,z:0,vx:0,vy:0,vz:0,age:99,life:1.8,r:2.4,g:1.85,b:1.2,size:3})),Ct=new I(0,14,-10),Mt=new I(2.4,1.7,.9);let ie=99;const Vt=.65,Yt=(Tt,A,k,at,it,j)=>{Ct.set(Tt,A,k),Mt.set(at,it,j),ie=0};let Ne=!1,Pt=0,Jt=0,le=-1,fe=0,ne=-10,Re=0,Se=0,je=0,K=0,kt=0,mt=14,bt=16.5,Ht=0;const qt=[{x:-12.6,y:12.2,z:-10.5,scale:1},{x:12.4,y:15,z:-11.6,scale:1.04},{x:-1.4,y:15.2,z:-14.2,scale:1.12},{x:9.2,y:10.6,z:-9.8,scale:.94},{x:-8,y:15.8,z:-12.4,scale:1.02},{x:5.4,y:14,z:-13.4,scale:1.06}],_e=(Tt,A,k,at,it,j,Dt,At,Zt,$t,ce,Kt,Lt,ye)=>{Tt.originX=A,Tt.originY=k,Tt.originZ=at,Tt.vx=it,Tt.vy=j,Tt.vz=Dt,Tt.r0=At[0],Tt.g0=At[1],Tt.b0=At[2],Tt.r1=Zt[0],Tt.g1=Zt[1],Tt.b1=Zt[2],Tt.size=$t,Tt.seed=s()*Math.PI*2,Tt.life=ce,Tt.dragK=Kt,Tt.gravityMul=Lt,Tt.crackle=ye},ze=(Tt,A,k,at,it,j=1,Dt=.82)=>{const At=O[Se%$];if(Se++,At.active=!0,At.age=0,At.delay=it,At.launchDur=Dt,At.originX=A,At.originY=k,At.originZ=at,At.flashFired=!1,At.glintMesh.position.set(A,k,at),At.glintMesh.visible=!1,At.glintUniforms.uAlpha.value=0,Tt==="peony"){const Kt=[{outer0:Ye.tiffanyCyan,outer1:Ye.iceSapphire,inner0:Ye.champagne,inner1:Ye.sakuraRose},{outer0:Ye.sakuraRose,outer1:Ye.auroraViolet,inner0:Ye.champagne,inner1:Ye.peachCoral},{outer0:Ye.peachCoral,outer1:Ye.auroraViolet,inner0:Ye.tiffanyCyan,inner1:Ye.pearlWhite},{outer0:Ye.auroraViolet,outer1:Ye.tiffanyCyan,inner0:Ye.champagne,inner1:Ye.pearlWhite}],Lt=Kt[K%Kt.length];K++,At.flashR=Lt.outer0[0],At.flashG=Lt.outer0[1],At.flashB=Lt.outer0[2],At.glintUniforms.uColor.value.set(At.flashR,At.flashG,At.flashB);const ye=Math.PI*(3-Math.sqrt(5)),Ue=70;for(let ke=0;ke<Ue;ke++){const Ut=1-ke/(Ue-1)*2,te=Math.sqrt(Math.max(0,1-Ut*Ut)),_n=ye*ke+(s()-.5)*.14,Me=(11.6+s()*1.8)*j;_e(At.strands[ke],A,k,at,Math.cos(_n)*te*Me,Ut*Me*.94+1.1,Math.sin(_n)*te*Me*.52,Lt.outer0,Lt.outer1,3.9+s()*1.4,2.95+s()*.55,1.62,.9,1)}const xe=_t-Ue;for(let ke=0;ke<xe;ke++){const Ut=1-ke/(xe-1)*2,te=Math.sqrt(Math.max(0,1-Ut*Ut)),_n=ye*ke*1.3,Me=(6+s()*.9)*j;_e(At.strands[Ue+ke],A,k,at,Math.cos(_n)*te*Me,Ut*Me*.94+1.1,Math.sin(_n)*te*Me*.52,Lt.inner0,Lt.inner1,3.4+s()*1.1,2.4+s()*.45,1.82,.64,1)}return}const Zt=[Ye.sakuraRose,Ye.tiffanyCyan,Ye.auroraViolet],$t=Zt[Se%Zt.length];At.flashR=Ye.champagne[0],At.flashG=Ye.champagne[1],At.flashB=Ye.champagne[2],At.glintUniforms.uColor.value.set(At.flashR,At.flashG,At.flashB);const ce=Math.PI*(3-Math.sqrt(5));for(let Kt=0;Kt<_t;Kt++){const Lt=1-Kt/(_t-1)*2,ye=Math.sqrt(Math.max(0,1-Lt*Lt)),Ue=ce*Kt+(s()-.5)*.22,xe=(11+s()*3.6)*j*(.92+.14*Math.abs(Lt));_e(At.strands[Kt],A,k,at,Math.cos(Ue)*ye*xe,Lt*xe*.88+1.6,Math.sin(Ue)*ye*xe*.48,Ye.champagne,Kt%3===0?Ye.peachCoral:$t,3.7+s()*1.6,3.4+s()*.75,1.48,1.32,1)}},vn=(Tt=0,A=.85,k=6.8)=>{V.active=!0,V.age=0,V.delay=Tt,V.launchDur=A,V.originX=0,V.originY=p?16.55:17.45,V.originZ=-6,V.rightX=1,V.rightZ=0,V.scaleW=p?6.95:14.4,V.life=k,V.flashFired=!1,V.glintMesh.position.set(V.originX,V.originY,V.originZ),V.glintMesh.visible=!1,V.glintUniforms.uAlpha.value=0,V.glintUniforms.uColor.value.set(2.65,1.92,1.05)},Ee=(Tt,A,k,at=0)=>{const it=nt[Re%X];Re++;const j=.41+(s()-.5)*.08,Dt=k===0?-12.5-s()*2.5:k===1?-18.5-s()*3.5:-26-s()*5,At=k===0?1.15:k===1?.92:.72,Zt=k===0?1:k===1?.8:.58,$t=k===0?.92+s()*.18:k===1?1.12+s()*.22:1.32+s()*.28;it.mesh.position.set(Tt,A,Dt),it.mesh.rotation.set(0,0,j),it.mesh.scale.set(-At,At,1),it.age=0,it.delay=at,it.duration=$t,it.active=!0,it.mesh.visible=at<=0,it.uniforms.uProgress.value=0,it.uniforms.uActive.value=at<=0?1:0,it.uniforms.uOpacity.value=Zt},Qe=(Tt,A=0)=>{for(let k=0;k<Tt;k++){const at=k%3,it=-8.5+s()*24,j=13+s()*6.5,Dt=A+k*(.2+s()*.16);Ee(it,j,at,Dt)}},An=()=>{const Tt=[Ye.champagne,Ye.sakuraRose,Ye.tiffanyCyan,Ye.pearlWhite];for(let A=0;A<ht;A++){const k=Et[A],at=s()*Math.PI*2,it=.85+s()*2.1;k.x=E.x+(s()-.5)*.42,k.y=E.y+M*.72,k.z=E.z+(s()-.5)*.42,k.vx=Math.cos(at)*it,k.vy=2.8+s()*3.2,k.vz=Math.sin(at)*it,k.age=-s()*.3,k.life=1.65+s()*.95;const j=Tt[A%Tt.length];k.r=j[0],k.g=j[1],k.b=j[2],k.size=2.6+s()*2.2}},In=()=>Jt>.75,Vr=Tt=>{Ne=Tt},$i=Tt=>{p=Tt},Qs=()=>{const Tt=p?5.8:11.8,A=p?.82:1.04;K=0,ze("peony",-Tt,12.6,-10.4,0,A,.8),ze("peony",Tt*.96,14.6,-11.2,.95,A*1.02,.82),ze("willow",-.4,15,-13.6,2.05,A*1.08,.88),Qe(5,0),Qe(3,1.95),vn(4.45,.85,6.8),mt=fe+13.5,bt=fe+15},Pa=()=>{cs();const Tt=p?5.6:11.4,A=p?.78:1.02;K=0,ze("peony",-Tt,12.8,-10.5,5.2,A,.8),ze("peony",Tt*.94,14.4,-11,7.18,A*1.02,.82),ze("willow",-.2,15,-13.6,9.1,A*1.08,.9),Ee(4.8,17.5,0,5.25),Ee(-1.2,16.2,1,5.85),Ee(6.5,15.4,0,7.35),Ee(2,18.2,1,8.2),Ee(5.2,16.8,0,9.45),vn(11.15,.85,5.2),mt=9999,bt=9999},La=()=>{le=0,An();const Tt=p?5.6:11.6,A=p?.8:1.02;ze("peony",-Tt,12.6,-10.6,0,A,.62),ze("willow",.4,15,-13.8,.5,A*1.08,.7),ze("peony",Tt,13.8,-11.2,1,A*1.02,.66),Qe(4,.05),bt=fe+11.5},ta=Tt=>{if(fe-ne<.4)return!1;ne=fe;let A=Ce.clamp(Tt.x*1.14,-13.2,13.2);Math.abs(A)<3.8&&Tt.y<12.5&&(A=(A>=0?1:-1)*7.4);const k=Ce.clamp(Tt.y,9.8,16.4),at=-9.6-s()*3.8,it=je%4;if(je++,it===0||it===2?ze("peony",A,k,at,0,1.04,.5):it===1?ze("willow",A*.88,Math.max(k,12.2),at-1.5,0,1.08,.55):vn(0,.62),it!==3){const j=Ce.clamp(Tt.x+2.5,-9.5,13.5),Dt=Ce.clamp(Math.max(Tt.y+2.4,13.4),13.4,19.2);Ee(j,Dt,0,0),Ee(j-4+s()*6,Dt+1,1,.22)}return!0},Bi=(Tt,A=0)=>{const k=Ce.clamp(Tt.x+2,-9.5,13.5),at=Ce.clamp(Tt.y,12.6,19);return Ee(k,at,0,A),!0},Ii=Tt=>{const A=qt[kt%qt.length];kt++;const k=Tt?Tt.x:A.x+(s()-.5)*2.4,at=Tt?Tt.y:A.y+(s()-.5)*1.6,it=Tt?Tt.z:A.z+(s()-.5)*1.4,j=kt%2===0?"willow":"peony";return ze(j,k,at,it,.04,A.scale,.8),!0},va=()=>{vn(0,.45)},cs=()=>{le=-1,ie=99,Ht=0;for(const Tt of nt)Tt.active=!1,Tt.mesh.visible=!1,Tt.uniforms.uActive.value=0;for(const Tt of O)Tt.active=!1,Tt.glintMesh.visible=!1,Tt.glintUniforms.uAlpha.value=0;V.active=!1,V.glintMesh.visible=!1,V.glintUniforms.uAlpha.value=0;for(const Tt of Et)Tt.age=99;dt.fill(0),Bt.needsUpdate=!0};return{giftHitMesh:st,isGiftBoxInteractive:In,setGiftBoxHover:Vr,setPortraitMode:$i,triggerGrandCelebration:Qs,triggerRecordStoryboard:Pa,triggerGiftBoxSurprise:La,triggerEmptySpaceMagic:ta,launchInteractiveMeteor:Bi,triggerSingleWillowFirework:Ii,triggerGiantSkyTextDemo:va,resetTransientEffects:cs,setDpr:Tt=>{re.uDpr.value=Tt},update:(Tt,A,k,at,it,j)=>{fe=Tt;const Dt=Math.hypot(j.x,j.z),At=Dt>1e-4?-j.x/Dt:0,Zt=Dt>1e-4?-j.z/Dt:-1,$t=-Zt,ce=At,Kt=V.active&&V.age>=V.delay-.55,Lt=V.active&&V.age>=V.delay+V.launchDur-.35;if(Ht+=((Kt?1:0)-Ht)*(1-Math.exp(-A*2.4)),it&&at>.96&&k>7.5&&!Kt){if(Tt>=mt){const ue=s()<.6?3:2;Qe(ue,0),mt=Tt+4.4+s()*2.4}Tt>=bt&&(Ii(),bt=Tt+11+s()*3.5)}else mt<Tt+2.5&&(mt=Tt+4.5,bt=Tt+7.5);const Ue=it&&at>.9&&k>4.1?1:0;Jt+=(Ue-Jt)*(1-Math.exp(-A*4.2)),Pt+=((Ne&&Ue>.5?1:0)-Pt)*(1-Math.exp(-A*9));let xe=0;if(le>=0)if(le+=A,le<.72){const ue=le/.72;xe=ue*ue*(3-2*ue)}else if(le<3.4)xe=1;else if(le<4.5){const ue=(le-3.4)/1.1;xe=1-ue*ue*(3-2*ue)}else le=-1,xe=0;if(x.visible=Jt>.01,x.visible){const ue=Math.max(.001,Jt*(1+.06*Pt));x.scale.setScalar(ue);const Qt=Math.sin(Tt*1.9)*.032+Pt*.07+xe*.26;x.position.set(E.x,E.y+Qt,E.z),x.rotation.y=-.46+Math.sin(Tt*.75)*.08+xe*.42,D.position.set(0,M*.86+xe*.46,-xe*.16),D.rotation.x=-xe*.65,z.rotation.y=Tt*1.3,z.rotation.x=Tt*.8,z.scale.setScalar(.88+.16*Math.sin(Tt*3.1)+xe*.4),L.opacity=.52+.18*Math.sin(Tt*2.6)+xe*.22,P.uTime.value=Tt,P.uHover.value=Pt,P.uOpenProgress.value=xe,rt.uTime.value=Tt,rt.uHover.value=Pt,rt.uVis.value=Jt}for(const ue of nt){if(!ue.active)continue;ue.age+=A;const Qt=ue.age-ue.delay;if(Qt<0)continue;const se=Qt/ue.duration;se>=1?(ue.active=!1,ue.mesh.visible=!1,ue.uniforms.uActive.value=0):(ue.mesh.visible=!0,ue.uniforms.uProgress.value=se,ue.uniforms.uActive.value=1)}let ke=!1,Ut=0,te=!1,_n=0,Me=!1;const En=1.3;for(let ue=0;ue<$;ue++){const Qt=O[ue];if(Qt.active){ke=!0,Qt.age+=A;const se=Qt.age-Qt.delay;if(se<0){for(let He=0;He<It+_t*wt;He++)dt[Ut++]=0;continue}const an=se-Qt.launchDur;if(an<0){const He=se/Math.max(.05,Qt.launchDur);for(let de=0;de<It;de++){const pn=Math.max(0,He-de*.042),Fn=1-Math.pow(1-pn,1.85),sn=Qt.originX+Math.sin(pn*Math.PI)*.35,Un=.25+(Qt.originY-.25)*Fn,_a=Qt.originZ,Oe=Math.pow(1-de/It,1.4);yt[Ut*3]=sn,yt[Ut*3+1]=Un,yt[Ut*3+2]=_a,Rt[Ut]=de===0?4.4:2.6*Oe+1,dt[Ut]=Oe*1.15,gt[Ut*3]=2.65,gt[Ut*3+1]=1.98,gt[Ut*3+2]=1.05,Ut++}for(let de=0;de<_t*wt;de++)dt[Ut++]=0;continue}for(let He=0;He<It;He++)dt[Ut++]=0;if(!Qt.flashFired){Qt.flashFired=!0,Yt(Qt.originX,Qt.originY,Qt.originZ,Qt.flashR,Qt.flashG,Qt.flashB),te=!0;const He=(Qt.originX-j.x)*$t+(Qt.originZ-j.z)*ce;_n=Ce.clamp(He/15,-.62,.62)}if(an<.26){Qt.glintMesh.visible=!0;const He=an/.26;Qt.glintUniforms.uAlpha.value=Math.sin(He*Math.PI)*.92,Qt.glintMesh.scale.setScalar(.65+He*1.05)}else Qt.glintMesh.visible=!1,Qt.glintUniforms.uAlpha.value=0;let xn=!1;for(let He=0;He<_t;He++){const de=Qt.strands[He],pn=En*de.gravityMul;for(let Fn=0;Fn<wt;Fn++){const sn=an-Fn*.032;if(sn<=0||sn>=de.life){dt[Ut++]=0;continue}xn=!0;const Un=(1-Math.exp(-de.dragK*sn))/de.dragK,_a=de.originX+de.vx*Un,Oe=de.originY+de.vy*Un-.5*pn*sn*sn,Js=de.originZ+de.vz*Un,ya=sn/de.life,us=Math.min(1,sn/.06),Si=Math.pow(Math.max(0,1-ya),1.42),qn=de.crackle>.5&&ya>.42?.56+.44*Math.sin(Tt*14.5+de.seed+Fn*1.7):.84+.16*Math.sin(Tt*9+de.seed),Mi=Math.pow(1-Fn/wt,1.18),Fi=Ce.clamp((ya-.12)/.54,0,1);yt[Ut*3]=_a,yt[Ut*3+1]=Oe,yt[Ut*3+2]=Js,Rt[Ut]=de.size*(Fn===0?1.2:.78*Mi+.24),dt[Ut]=us*Si*qn*Mi*1.18,gt[Ut*3]=de.r0+(de.r1-de.r0)*Fi,gt[Ut*3+1]=de.g0+(de.g1-de.g0)*Fi,gt[Ut*3+2]=de.b0+(de.b1-de.b0)*Fi,Ut++}}!xn&&an>.35&&(Qt.active=!1,Qt.glintMesh.visible=!1)}else Ut+=It+_t*wt}if(V.active){ke=!0,V.age+=A;const ue=V.age-V.delay,Qt=p?d:f;if(ue<0){V.originX=At*6,V.originZ=Zt*6,V.rightX=$t,V.rightZ=ce,V.glintMesh.position.set(V.originX,V.originY,V.originZ);for(let se=0;se<Y;se++)dt[Ut++]=0}else{const se=ue-V.launchDur;if(se<0){V.originX=At*6,V.originZ=Zt*6,V.rightX=$t,V.rightZ=ce,V.glintMesh.position.set(V.originX,V.originY,V.originZ);const an=ue/Math.max(.05,V.launchDur);for(let xn=0;xn<It;xn++){const He=Math.max(0,an-xn*.042),de=1-Math.pow(1-He,1.85),pn=.4+(V.originY-.4)*de,Fn=Math.pow(1-xn/It,1.35);yt[Ut*3]=V.originX,yt[Ut*3+1]=pn,yt[Ut*3+2]=V.originZ,Rt[Ut]=xn===0?5:2.8*Fn+1.1,dt[Ut]=Fn*1.25,gt[Ut*3]=2.75,gt[Ut*3+1]=2.1,gt[Ut*3+2]=1.15,Ut++}for(let xn=0;xn<l*c;xn++)dt[Ut++]=0}else if(se>=V.life){V.active=!1,V.glintMesh.visible=!1;for(let an=0;an<Y;an++)dt[Ut++]=0}else{for(let sn=0;sn<It;sn++)dt[Ut++]=0;if(V.flashFired||(V.flashFired=!0,Me=!0,Yt(V.originX,V.originY,V.originZ,2.65,1.85,1.15)),se<.3){V.glintMesh.visible=!0;const sn=se/.3;V.glintUniforms.uAlpha.value=Math.sin(sn*Math.PI)*.95,V.glintMesh.scale.setScalar(.8+sn*1.4)}else V.glintMesh.visible=!1;const an=1.48,xn=.68,He=.3,de=1.38,pn=.38,Fn=.68;for(let sn=0;sn<l;sn++){const Un=Qt[sn];if(!Un){for(let pi=0;pi<c;pi++)dt[Ut++]=0;continue}const _a=m[sn],Js=Math.min(2.85,V.life*.36)+g[sn]*(V.life/6.8),ya=_[sn]*(V.life/6.8),us=y[sn],Si=T[sn],qn=Math.max(0,se-Js),Mi=Math.min(1,qn/ya);if(Mi>=1){for(let pi=0;pi<c;pi++)dt[Ut++]=0;continue}const Fi=Un.wordIdx===0?Ye.champagne:Ye.sakuraRose,$s=Un.wordIdx===0?Ye.pearlWhite:Ye.peachCoral,wc=Un.wordIdx===0?an:de,Fh=Un.wordIdx===0?xn:pn,di=Un.wordIdx===0?He:Fn,tr=Ce.clamp((se-.8)/1.8,0,1),kr=Mi*Mi*(3-2*Mi),Xr=Fi[0]+($s[0]-Fi[0])*tr,Oa=Fi[1]+($s[1]-Fi[1])*tr,ml=Fi[2]+($s[2]-Fi[2])*tr,Rc=Xr+(wc-Xr)*kr,hs=Oa+(Fh-Oa)*kr,Hh=ml+(di-ml)*kr,Cc=Math.min(1,se/.18),Dc=Math.pow(1-Mi,2.05),gl=.8+.2*Math.sin(Tt*9.5+_a),Gh=Mi>.35?.42+.58*Math.pow(.5+.5*Math.sin(Tt*15.5+_a*3.7),2.2):1;for(let pi=0;pi<c;pi++){const er=Math.max(0,se-pi*.052),Hi=Math.min(1,er/.88),fs=1-Math.pow(1-Hi,3),xa=Math.max(0,er-Js),ds=(1-Un.x*Un.x)*(p?.32:.72)*fs,ps=Si*xa+Math.sin(Tt*1.6+_a)*.12*xa,vl=Un.x*V.scaleW*fs+ps,Wr=v[sn]*fs+Math.cos(_a*2.1)*.14*xa,Nc=V.originX+V.rightX*vl-V.rightZ*Wr,nr=V.originY+Un.y*V.scaleW*fs+ds-.5*us*xa*xa,ea=V.originZ+V.rightZ*vl+V.rightX*Wr,_l=pi===0?1:(.34+.42*Math.min(1,xa*1.2))*(pi===1?.62:.28),ir=1-Mi*.52;yt[Ut*3]=Nc,yt[Ut*3+1]=nr,yt[Ut*3+2]=ea,Rt[Ut]=(pi===0?4.25:2.35)*ir,dt[Ut]=Cc*Dc*gl*Gh*_l*1.26,gt[Ut*3]=Rc,gt[Ut*3+1]=hs,gt[Ut*3+2]=Hh,Ut++}}}}}else Ut+=Y;for(let ue=0;ue<ht;ue++){const Qt=Et[ue];if(Qt.age<Qt.life)if(ke=!0,Qt.age+=A,Qt.age>0&&Qt.age<Qt.life){Qt.vy-=2.1*A,Qt.vx*=1-A*.75,Qt.vz*=1-A*.75,Qt.x+=Qt.vx*A,Qt.y=Math.max(.06,Qt.y+Qt.vy*A),Qt.z+=Qt.vz*A;const se=Qt.age/Qt.life,an=Math.sin(Math.min(1,se*5)*Math.PI*.5)*Math.pow(1-se,1.45);yt[Ut*3]=Qt.x,yt[Ut*3+1]=Qt.y,yt[Ut*3+2]=Qt.z,Rt[Ut]=Qt.size*(1-se*.32),dt[Ut]=an*1.12,gt[Ut*3]=Qt.r,gt[Ut*3+1]=Qt.g,gt[Ut*3+2]=Qt.b}else dt[Ut]=0;else dt[Ut]>0&&(ke=!0,dt[Ut]=0);Ut++}ke&&(pe.needsUpdate=!0,Q.needsUpdate=!0,Bt.needsUpdate=!0,Gt.needsUpdate=!0);let Yn=0;if(ie<Vt){if(ie+=A,ie<.08)Yn=ie/.08;else if(ie<Vt){const ue=(ie-.08)/(Vt-.08);Yn=Math.pow(1-ue,2)}}return{skyTextActive:Lt,skyTextCameraWeight:Ht,flashPos:Ct,flashColor:Mt,flashIntensity:Yn,burstFired:te,burstPan:_n,textBurstFired:Me}}}}const kC=`
attribute vec3 aNext;
attribute float aSide;
attribute float aPathT;

uniform vec2 uResolution;
uniform float uHalfWidthPx;

varying float vAcross;
varying float vPathT;
varying vec3 vWorldPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;

  vec4 clip = projectionMatrix * viewMatrix * wp;
  vec4 nextClip = projectionMatrix * modelViewMatrix * vec4(aNext, 1.0);

  vec2 currNdc = clip.xy / max(0.0001, clip.w);
  vec2 nextNdc = nextClip.xy / max(0.0001, nextClip.w);
  vec2 delta = (nextNdc - currNdc) * uResolution;
  float len = length(delta);
  vec2 dir = len > 0.0001 ? delta / len : vec2(1.0, 0.0);
  vec2 normal = vec2(-dir.y, dir.x);

  // 屏幕空间精确扩展：无论远近始终保持参考视频那种 1.6px 极细凌厉光轨，永不变粗面条！
  clip.xy += normal * aSide * uHalfWidthPx * (2.0 / uResolution) * clip.w;

  vAcross = aSide;
  vPathT = aPathT;
  gl_Position = clip;
}
`,XC=`
uniform float uTime;
uniform float uHead;          // 0..1 水晶五角星飞升同步进度
uniform float uHeadGlow;      // 飞升期间彗星头局部高光强度，抵达顶星后淡出为 0
uniform float uAmbientFlow;   // 常驻态每 ~10s 游动一颗微亮流星
uniform float uMorphVis;      // 散开前 20% 渐隐，交棒给 1,200 颗独立微金粉
uniform float uHalfWidthPx;
uniform float uDpr;

varying float vAcross;
varying float vPathT;
varying vec3 vWorldPos;

void main() {
  if (uMorphVis <= 0.004 || uHead <= 0.0005) discard;

  float d = vPathT - uHead;
  float revealed = 1.0 - smoothstep(-0.004, 0.001, d);
  if (revealed <= 0.004) discard;

  // 精修为高定珠宝细丝：略收细核心至 0.72px、柔边 0.10、背面 0.075，把最高亮度舞台让给暖粉树与三颗游动珍珠！
  float xCss = abs(vAcross) * (uHalfWidthPx / max(1.0, uDpr));
  float aa = max(fwidth(xCss), 0.42);
  float core = 1.0 - smoothstep(0.72 - aa * 0.5, 0.72 + aa * 0.5, xCss);
  float halo = exp(-xCss * xCss * 0.58) * 0.10;

  // 前侧晶莹、背侧极淡隐入粉雾
  vec3 radial = normalize(vec3(vWorldPos.x, 0.0001, vWorldPos.z));
  vec3 V = normalize(cameraPosition - vWorldPos);
  float facing = dot(radial, V);
  float depthFacing = mix(0.075, 1.0, smoothstep(-0.52, 0.36, facing));

  // 飞升彗星头高光 + 极细拖尾 + 常驻态 3 颗灵动珍珠流星持续沿 6 圈光轨接力流淌
  float headSpark = exp(-(d * d) / 0.000045) * uHeadGlow;
  float tailSpark = exp(-max(-d, 0.0) * 65.0) * revealed * uHeadGlow;

  float ambReady = (1.0 - uHeadGlow) * smoothstep(0.95, 1.0, uHead);
  float d1 = fract(vPathT - uAmbientFlow + 0.5) - 0.5;
  float d2 = fract(vPathT - fract(uAmbientFlow + 0.333) + 0.5) - 0.5;
  float d3 = fract(vPathT - fract(uAmbientFlow + 0.667) + 0.5) - 0.5;
  float ambPulse = (
    exp(-(d1 * d1) / 0.00032) +
    0.88 * exp(-(d2 * d2) / 0.00032) +
    0.88 * exp(-(d3 * d3) / 0.00032)
  ) * ambReady;
  float lineShimmer = 0.90 + 0.10 * sin(vPathT * 42.0 - uTime * 3.6);

  float endFeather = 1.0 - smoothstep(0.982, 1.0, vPathT);
  // 采纳 GPT 细修：略收敛静态细轨亮度至 0.44，增强前后景遮挡感，保留三颗游动珍珠的高贵流光！
  float energy = (revealed * 0.44 * lineShimmer + headSpark * 1.32 + tailSpark * 0.40 + ambPulse * 1.15) * depthFacing * endFeather * uMorphVis;

  // 温润浅香槟珍珠金丝（与暖樱粉树形成高定珠宝和谐层次！）
  vec3 pearlCore = vec3(1.98, 1.66, 1.48);
  vec3 champagneEdge = vec3(1.56, 1.06, 0.64);
  vec3 rgb = (pearlCore * core + champagneEdge * halo) * energy;

  gl_FragColor = vec4(rgb, 1.0);
}
`;function WC(r,t,i){const c=new Float32Array(10806),f=new Float32Array(3602*3),d=new Float32Array(3602),p=new Float32Array(3602),m=new Uint32Array(1800*6),v=[];for(let T=0;T<=1800;T++)v.push(Zo(T/1800,new I));for(let T=0;T<=1800;T++){const E=T/1800,M=v[T],x=T<1800?v[T+1]:v[T].clone().add(v[T].clone().sub(v[T-1])),P=T*2,w=P+1;if(c[P*3]=M.x,c[P*3+1]=M.y,c[P*3+2]=M.z,c[w*3]=M.x,c[w*3+1]=M.y,c[w*3+2]=M.z,f[P*3]=x.x,f[P*3+1]=x.y,f[P*3+2]=x.z,f[w*3]=x.x,f[w*3+1]=x.y,f[w*3+2]=x.z,d[P]=-1,d[w]=1,p[P]=E,p[w]=E,T<1800){const b=T*6;m[b]=P,m[b+1]=w,m[b+2]=P+2,m[b+3]=w,m[b+4]=w+2,m[b+5]=P+2}}const g=new ln;g.setAttribute("position",new Wt(c,3)),g.setAttribute("aNext",new Wt(f,3)),g.setAttribute("aSide",new Wt(d,1)),g.setAttribute("aPathT",new Wt(p,1)),g.setIndex(new Wt(m,1));const _={uResolution:{value:new Xt(r*i,t*i)},uHalfWidthPx:{value:2.6*i},uDpr:{value:i},uTime:{value:0},uHead:{value:0},uHeadGlow:{value:0},uAmbientFlow:{value:0},uMorphVis:{value:1}},y=new qe(g,new Fe({vertexShader:kC,fragmentShader:XC,uniforms:_,transparent:!0,depthTest:!0,depthWrite:!1,side:ai,blending:Xn}));return y.frustumCulled=!1,y.renderOrder=6,{mesh:y,uniforms:_}}const Tx=13.965521;class YC{constructor(t){vt(this,"ctx",null);vt(this,"bgmGain",null);vt(this,"sfxMasterGain",null);vt(this,"reverbNode",null);vt(this,"noiseBuffer",null);vt(this,"bgmBuffer",null);vt(this,"bgmSource",null);vt(this,"bgmRawPromise",null);vt(this,"bgmDecodePromise",null);vt(this,"bgmStartCtxTime",0);vt(this,"bgmOffsetSec",0);vt(this,"bgmPlayToken",0);vt(this,"fallbackAudio",null);vt(this,"usingFallback",!1);vt(this,"playing",!1);vt(this,"pausedByVisibility",!1);vt(this,"skyTapIdx",0);vt(this,"wishTapIdx",0);vt(this,"snowTapIdx",0);vt(this,"burstVoiceIdx",0);vt(this,"lastSfxTimeMs",0);vt(this,"onStateChange");vt(this,"onVisibilityChangeBound");vt(this,"skyMotifs",[[1174.66,1567.98],[1318.51,1760],[1567.98,1975.53],[1174.66,1318.51,1975.53],[987.77,1567.98],[1760,2349.32]]);vt(this,"burstChimes",[[1567.98,1975.53],[1760,2349.32],[1975.53,2349.32,3135.96]]);vt(this,"wishArps",[[587.33,783.99,987.77,1174.66],[659.25,783.99,1174.66,1567.98],[783.99,880,1174.66,1567.98]]);vt(this,"snowDrops",[1174.66,1318.51,1567.98,1760,1975.53,1567.98]);this.onStateChange=t,this.onVisibilityChangeBound=()=>this._handleVisibilityChange(),typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisibilityChangeBound),this._prefetchBgmBytes()}_getBgmUrl(){return new URL("./audio/we-wish-you-a-merry-christmas.mp3",window.location.href).toString()}_prefetchBgmBytes(){if(!(typeof window>"u"||typeof fetch!="function")){if(window.location.protocol==="file:"){this._ensureFallbackAudio();return}this.bgmRawPromise||(this.bgmRawPromise=fetch(this._getBgmUrl()).then(t=>t.ok?t.arrayBuffer():null).catch(()=>null))}}_ensureFallbackAudio(){if(this.fallbackAudio)return this.fallbackAudio;if(typeof window>"u"||typeof Audio>"u")return null;try{const t=new Audio;return t.src=this._getBgmUrl(),t.loop=!0,t.preload="auto",t.volume=.8,t.setAttribute("playsinline","true"),t.setAttribute("webkit-playsinline","true"),this.fallbackAudio=t,t}catch{return null}}_ensureAudioContext(){if(this.ctx)return this.ctx.state==="suspended"&&this.ctx.resume(),!0;const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;const i=new t,s=i.createGain();s.gain.value=1e-4,s.connect(i.destination);const l=i.createGain();l.gain.value=.72,l.connect(i.destination);const c=i.sampleRate,f=Math.floor(c*2.5),d=i.createBuffer(2,f,c);for(let y=0;y<2;y++){const T=d.getChannelData(y);let E=0;for(let M=0;M<f;M++){const x=Math.pow(1-M/f,2.85),P=Math.random()*2-1;E=E*.68+P*.32,T[M]=E*x*.5}}const p=i.createConvolver();p.buffer=d;const m=i.createGain();m.gain.value=.52,p.connect(m),m.connect(l);const v=Math.floor(c*1.5),g=i.createBuffer(1,v,c),_=g.getChannelData(0);for(let y=0;y<v;y++)_[y]=Math.random()*2-1;return this.ctx=i,this.bgmGain=s,this.sfxMasterGain=l,this.reverbNode=p,this.noiseBuffer=g,!0}async _loadDecodedBgm(){return this.bgmBuffer?this.bgmBuffer:this.ctx?this.bgmDecodePromise?this.bgmDecodePromise:(this.bgmDecodePromise=(async()=>{try{this._prefetchBgmBytes();const t=this.bgmRawPromise?await this.bgmRawPromise:null;if(!t||!this.ctx)return null;const i=await this.ctx.decodeAudioData(t.slice(0));return this.bgmBuffer=i,i}catch{return null}})(),this.bgmDecodePromise):null}_stopBufferSource(t){if(this.bgmSource&&this.ctx){if(t){const i=this._getEffectiveLoopDur(),s=Math.max(0,this.ctx.currentTime-this.bgmStartCtxTime);this.bgmOffsetSec=(this.bgmOffsetSec+s)%i}try{this.bgmSource.stop(),this.bgmSource.disconnect()}catch{}this.bgmSource=null}}_getEffectiveLoopDur(){return this.bgmBuffer?Math.min(Tx,this.bgmBuffer.duration):Tx}_launchWebAudioLoop(t){if(!this.ctx||!this.bgmGain||!this.bgmBuffer||!this.playing)return;this._stopBufferSource(!1);const i=this._getEffectiveLoopDur(),s=(t%i+i)%i,l=this.ctx.createBufferSource();l.buffer=this.bgmBuffer,l.loop=!0,l.loopStart=0,l.loopEnd=i,l.connect(this.bgmGain);const c=this.ctx.currentTime;this.bgmGain.gain.cancelScheduledValues(c),this.bgmGain.gain.setValueAtTime(1e-4,c),this.bgmGain.gain.linearRampToValueAtTime(.84,c+.08),l.start(c,s),this.bgmSource=l,this.bgmStartCtxTime=c,this.bgmOffsetSec=s,this.usingFallback=!1}_startFallbackAudio(t){var l;const i=this._ensureFallbackAudio();if(!i){this.playing=!1,(l=this.onStateChange)==null||l.call(this,!1);return}if(this.usingFallback=!0,t)try{i.currentTime=0}catch{}const s=i.play();s&&typeof s.catch=="function"&&s.catch(()=>{var c;this.playing=!1,(c=this.onStateChange)==null||c.call(this,!1)})}_createOutputNode(t){if(!this.ctx||!this.sfxMasterGain)throw new Error("AudioContext not ready");const i=Math.max(-.65,Math.min(.65,t));if(typeof this.ctx.createStereoPanner=="function"){const s=this.ctx.createStereoPanner();return s.pan.value=i,s.connect(this.sfxMasterGain),this.reverbNode&&s.connect(this.reverbNode),s}return this.sfxMasterGain}_playCrystalTone(t,i,s,l=0,c=0,f="celesta"){if(!this.ctx||!this.sfxMasterGain)return;const d=this.ctx.currentTime+Math.max(.006,l),p=this._createOutputNode(c),m=this.ctx.createGain(),v=f==="harp"?.014:.016;m.gain.setValueAtTime(1e-4,d),m.gain.linearRampToValueAtTime(i,d+v),m.gain.exponentialRampToValueAtTime(1e-4,d+s),m.connect(p);const g=this.ctx.createOscillator();g.type="sine",g.frequency.setValueAtTime(t,d),g.connect(m);const _=this.ctx.createOscillator();_.type="sine";const y=f==="bell"?2.995:2,T=f==="harp"?.16:f==="bell"?.14:.11;_.frequency.setValueAtTime(t*y,d);const E=this.ctx.createGain();E.gain.setValueAtTime(i*T,d),E.gain.exponentialRampToValueAtTime(1e-4,d+s*.38),_.connect(E),E.connect(p),g.start(d),_.start(d),g.stop(d+s+.06),_.stop(d+s*.42+.06)}_playAirSweep(t,i,s,l,c=0,f=0,d=2.6){if(!this.ctx||!this.noiseBuffer)return;const p=this.ctx.currentTime+Math.max(.006,c),m=this._createOutputNode(f),v=this.ctx.createBufferSource();v.buffer=this.noiseBuffer;const g=this.ctx.createBiquadFilter();g.type="bandpass",g.Q.value=d,g.frequency.setValueAtTime(t,p),g.frequency.exponentialRampToValueAtTime(Math.max(120,i),p+s);const _=this.ctx.createGain();_.gain.setValueAtTime(1e-4,p),_.gain.linearRampToValueAtTime(l,p+s*.22),_.gain.exponentialRampToValueAtTime(1e-4,p+s),v.connect(g),g.connect(_),_.connect(m),v.start(p),v.stop(p+s+.05)}_canTriggerSfx(t=110){if(!this.playing)return!1;const i=performance.now();return i-this.lastSfxTimeMs<t?!1:(this.lastSfxTimeMs=i,this._ensureAudioContext())}_handleVisibilityChange(){document.hidden?this.playing&&(this.pausedByVisibility=!0,this.usingFallback&&this.fallbackAudio?this.fallbackAudio.pause():this._stopBufferSource(!0)):this.pausedByVisibility&&this.playing&&(this.pausedByVisibility=!1,this.usingFallback&&this.fallbackAudio?this.fallbackAudio.play().catch(()=>{var t;this.playing=!1,(t=this.onStateChange)==null||t.call(this,!1)}):this._ensureAudioContext()&&this.bgmBuffer&&this._launchWebAudioLoop(this.bgmOffsetSec))}_startBgm(t){var s,l;if(!this._ensureAudioContext())return this.playing=!0,this.pausedByVisibility=!1,(s=this.onStateChange)==null||s.call(this,!0),this._startFallbackAudio(t),!0;const i=++this.bgmPlayToken;return t&&(this.bgmOffsetSec=0,this.burstVoiceIdx=0),this.playing=!0,this.pausedByVisibility=!1,(l=this.onStateChange)==null||l.call(this,!0),this.bgmBuffer?(this._launchWebAudioLoop(this.bgmOffsetSec),!0):(this._loadDecodedBgm().then(c=>{!this.playing||i!==this.bgmPlayToken||(c?this._launchWebAudioLoop(this.bgmOffsetSec):this._startFallbackAudio(t))}),!0)}isPlaying(){return this.playing}playApexStarBloomSfx(){if(!(!this.playing||!this._ensureAudioContext()))try{this._playAirSweep(1500,4200,.55,.028,0,0,2.2),this._playCrystalTone(1174.66,.068,2.1,0,-.1,"bell"),this._playCrystalTone(1567.98,.08,2.5,.08,.06,"bell"),this._playCrystalTone(2349.32,.055,2.6,.16,.14,"bell")}catch{}}playFireworkBurstSfx(t=0){if(!(!this.playing||!this._ensureAudioContext())&&!(!this.ctx||!this.noiseBuffer))try{const i=Math.max(-.62,Math.min(.62,t)),s=this.ctx.currentTime+.008,l=this._createOutputNode(i),c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(124,s),c.frequency.exponentialRampToValueAtTime(50,s+.3);const f=this.ctx.createGain();f.gain.setValueAtTime(1e-4,s),f.gain.linearRampToValueAtTime(.115,s+.018),f.gain.exponentialRampToValueAtTime(1e-4,s+.38),c.connect(f),f.connect(l),c.start(s),c.stop(s+.42),this._playAirSweep(5200,1750,.85,.044,.015,i,1.35);const d=this.burstChimes[this.burstVoiceIdx%this.burstChimes.length];this.burstVoiceIdx++,d.forEach((p,m)=>{this._playCrystalTone(p,.072-m*.012,2.2,.01+m*.065,i+(m-.5)*.14,"bell")})}catch{}}playGrandTextFireworkSfx(){if(!(!this.playing||!this._ensureAudioContext())&&this.ctx)try{const t=this.ctx.currentTime+.008,i=this._createOutputNode(0),s=this.ctx.createOscillator();s.type="sine",s.frequency.setValueAtTime(110,t),s.frequency.exponentialRampToValueAtTime(48,t+.42);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.125,t+.025),l.gain.exponentialRampToValueAtTime(1e-4,t+.52),s.connect(l),l.connect(i),s.start(t),s.stop(t+.56),this._playAirSweep(5800,1900,1.25,.048,.02,0,1.25),[783.99,987.77,1174.66,1567.98,1975.53,2349.32].forEach((f,d)=>{this._playCrystalTone(f,.068-d*.005,2.6,.02+d*.068,-.42+d*.17,d>=3?"bell":"harp")})}catch{}}playSkyMagicSfx(t=0){if(this._canTriggerSfx(120))try{const i=Math.max(-.55,Math.min(.55,t*.55));this._playAirSweep(3400,1150,.44,.032,0,i,2.9);const s=this.skyMotifs[this.skyTapIdx%this.skyMotifs.length];this.skyTapIdx++,s.forEach((l,c)=>{this._playCrystalTone(l,.072-c*.01,1.75,c*.07,i+(c-.5)*.12,"celesta")})}catch{}}playWishLaunchSfx(t=0){if(this._canTriggerSfx(120))try{const i=Math.max(-.4,Math.min(.4,t*.4)),s=this.wishArps[this.wishTapIdx%this.wishArps.length];this.wishTapIdx++,this._playAirSweep(950,2600,.46,.024,0,i,2.4),s.forEach((l,c)=>{this._playCrystalTone(l,.064+c*.004,1.65,c*.056,i*.6+(c-1.5)*.08,"harp")})}catch{}}playWishArriveSfx(){if(!(!this.playing||!this._ensureAudioContext()))try{this._playCrystalTone(1567.98,.082,2.4,0,-.06,"bell"),this._playCrystalTone(2349.32,.058,2.7,.09,.08,"bell")}catch{}}playGiftBoxOpenSfx(){if(this._canTriggerSfx(150))try{[392,493.88,587.33,739.99,880,1174.66,1567.98].forEach((i,s)=>{this._playCrystalTone(i,.066,2.4,s*.066,-.28+s*.09,s>=4?"celesta":"harp")}),this._playAirSweep(1400,4200,.55,.028,.06,0,2)}catch{}}playSoftSnowTouchSfx(t=0){if(this._canTriggerSfx(130))try{const i=Math.max(-.5,Math.min(.5,t*.5)),s=this.snowDrops[this.snowTapIdx%this.snowDrops.length];this.snowTapIdx++,this._playCrystalTone(s,.062,1.85,0,i,"celesta"),this._playCrystalTone(s*.5,.032,1.9,.03,i*.5,"harp")}catch{}}playScatterSfx(){if(this._canTriggerSfx(130))try{const t=[1174.66,987.77,783.99,587.33];this._playAirSweep(2800,900,.6,.024,0,0,2),t.forEach((i,s)=>{this._playCrystalTone(i,.048,1.8,s*.08,.18-s*.12,"celesta")})}catch{}}playAssembleSfx(){if(this._canTriggerSfx(130))try{const t=[392,587.33,783.99,1174.66];this._playAirSweep(900,2600,.58,.022,0,0,2),t.forEach((i,s)=>{this._playCrystalTone(i,.05,1.8,s*.075,-.18+s*.12,"harp")})}catch{}}startIfStopped(){if(this.playing)return!0;const t=this._startBgm(!0);return t&&this._playAirSweep(1200,3200,.5,.022,0,0,2.2),t}restartIfPlaying(){if(this.burstVoiceIdx=0,!!this.playing){if(this.usingFallback&&this.fallbackAudio){try{this.fallbackAudio.currentTime=0,this.fallbackAudio.paused&&this.fallbackAudio.play()}catch{}return}this.bgmBuffer&&this._ensureAudioContext()?this._launchWebAudioLoop(0):this.bgmOffsetSec=0}}stopAndReset(){var t;if(this.bgmPlayToken++,this.playing=!1,this.pausedByVisibility=!1,this.bgmOffsetSec=0,this.burstVoiceIdx=0,this._stopBufferSource(!1),this.fallbackAudio){this.fallbackAudio.pause();try{this.fallbackAudio.currentTime=0}catch{}}(t=this.onStateChange)==null||t.call(this,!1)}toggle(){var t;return this.playing?(this.bgmPlayToken++,this.playing=!1,this.pausedByVisibility=!1,this.usingFallback&&this.fallbackAudio?this.fallbackAudio.pause():this._stopBufferSource(!0),(t=this.onStateChange)==null||t.call(this,!1),!1):this._startBgm(!1)}dispose(){this.bgmPlayToken++,this.playing=!1,this.pausedByVisibility=!1,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisibilityChangeBound),this._stopBufferSource(!1),this.fallbackAudio&&(this.fallbackAudio.pause(),this.fallbackAudio.removeAttribute("src"),this.fallbackAudio.load(),this.fallbackAudio=null),this.ctx&&(this.ctx.close(),this.ctx=null),this.bgmGain=null,this.sfxMasterGain=null,this.reverbNode=null,this.noiseBuffer=null,this.bgmBuffer=null}}function qC(r){const t=new Dm(r),i=new sS;i.background=new ge("#040714");const s=new qe(new zi(3.4,11.5),new ns({color:new ge(7,6.6,7.2),side:ai}));s.position.set(-7.5,8.5,7.2),s.lookAt(0,0,0),i.add(s);const l=new qe(new zi(1.8,9.5),new ns({color:new ge(2.4,4,6),side:ai}));l.position.set(8.5,4.5,-5.5),l.lookAt(0,0,0),i.add(l);const c=new qe(new os(1.6,12,10),new ns({color:new ge(5.8,4,2.4)}));c.position.set(5.5,7.5,8),i.add(c);const f=new qe(new zi(14,14),new ns({color:new ge(1.6,.5,.85),side:ai}));f.position.set(0,-8.5,0),f.rotation.x=-Math.PI/2,i.add(f);const d=t.fromScene(i,.03);return t.dispose(),d}function Qi(r){const t=r.index?r.toNonIndexed():r.clone();t.attributes.normal||t.computeVertexNormals();for(const i of Object.keys(t.attributes))i!=="position"&&i!=="normal"&&t.deleteAttribute(i);return t}function jC(){const r=[],s=v=>.4*(.14+.72*Math.sin(v*Math.PI*.5)+.16*Math.pow(v,6));for(let v=0;v<10;v++){const g=v/10*Math.PI*2,_=[];for(let T=0;T<=12;T++){const E=T/12,M=s(E),x=1*(.5-E);_.push(new I(Math.cos(g)*M,x,Math.sin(g)*M))}const y=new oS(_);r.push(Qi(new Jm(y,14,.012,5,!1)))}const l=[.18,.46,.75,.94,1];for(let v=0;v<l.length;v++){const g=l[v],_=s(g)*(v===4?1.04:1),y=v>=3?.016:.011,T=new rl(_,y,6,28);T.rotateX(Math.PI/2),T.translate(0,1*(.5-g),0),r.push(Qi(T))}const c=new os(.056,10,8);c.translate(0,1*.52,0),r.push(Qi(c));const f=new rl(.072,.013,6,16);f.translate(0,1*.62,0),r.push(Qi(f));const d=new Ir(.008,.008,1*.66,5);d.translate(0,1*.08,0),r.push(Qi(d));const p=new os(.056,10,8);p.translate(0,-1*.29,0),r.push(Qi(p));const m=dl(r,!1);return r.forEach(v=>v.dispose()),m}function ZC(){const r=[],i=(l,c,f)=>{const d=new I().subVectors(c,l),p=d.length();if(p<1e-4)return;const m=new Ir(f*.85,f,p,5),v=new I().addVectors(l,c).multiplyScalar(.5),g=new pa().setFromUnitVectors(new I(0,1,0),d.normalize());m.applyQuaternion(g),m.translate(v.x,v.y,v.z),r.push(Qi(m))};for(let l=0;l<6;l++){const c=l*Math.PI/3,f=Math.cos(c),d=Math.sin(c);i(new I(f*.08,d*.08,0),new I(f*.5,d*.5,0),.015);const p=[{t:.34,len:.15},{t:.58,len:.17},{t:.78,len:.11}];for(const g of p){const _=new I(f*.5*g.t,d*.5*g.t,0);for(const y of[-1,1]){const T=c+y*(Math.PI/4),E=new I(_.x+Math.cos(T)*g.len,_.y+Math.sin(T)*g.len,0);i(_,E,.011)}}const m=(l+1)*Math.PI/3;i(new I(f*.15,d*.15,0),new I(Math.cos(m)*.15,Math.sin(m)*.15,0),.011);const v=new zh(.034,0);v.scale(1,1,.45),v.translate(f*(.5+.014),d*(.5+.014),0),r.push(Qi(v))}const s=dl(r,!1);return r.forEach(l=>l.dispose()),s}function KC(r=.24,t=.1){const i=[],s=[];for(let c=0;c<10;c++){const f=c*Math.PI/5+Math.PI/2,d=c%2===0?r:t;s.push(new I(Math.cos(f)*d,Math.sin(f)*d,0))}for(let c=0;c<10;c++){const f=s[c],d=s[(c+1)%10],p=new I().subVectors(d,f),m=new Ir(.012,.012,p.length(),6),v=new I().addVectors(f,d).multiplyScalar(.5),g=new pa().setFromUnitVectors(new I(0,1,0),p.normalize());m.applyQuaternion(g),m.translate(v.x,v.y,v.z),i.push(Qi(m))}for(let c=0;c<5;c++){const f=new I(0,0,.02),d=s[c*2],p=new I().subVectors(d,f),m=new Ir(.006,.006,p.length(),5),v=new I().addVectors(f,d).multiplyScalar(.5),g=new pa().setFromUnitVectors(new I(0,1,0),p.normalize());m.applyQuaternion(g),m.translate(v.x,v.y,v.z),i.push(Qi(m))}const l=dl(i,!1);return i.forEach(c=>c.dispose()),l}function QC(){const r=[],t=new Ir(.22,.28,.22,12);t.translate(0,1.04,0),r.push(Qi(t));const i=new rl(.16,.036,6,14);i.translate(0,1.24,0),r.push(Qi(i));const s=dl(r,!1);return r.forEach(l=>l.dispose()),s}function JC(r=.72,t=.3,i=.26,s=-.22){const l=[],c=[],f=[];for(let _=0;_<10;_++){const y=_*Math.PI/5+Math.PI/2,T=_%2===0?r:t,E=Math.cos(y)*T,M=Math.sin(y)*T;l.push([E,M,0]),c.push([E*.44,M*.44,i*.62]),f.push([E*.44,M*.44,s*.62])}const d=[0,0,i],p=[0,0,s],m=[],v=(_,y,T)=>{m.push(_[0],_[1],_[2],y[0],y[1],y[2],T[0],T[1],T[2])};for(let _=0;_<10;_++){const y=(_+1)%10;v(l[_],l[y],c[y]),v(l[_],c[y],c[_]),v(c[_],c[y],d),v(l[y],l[_],f[_]),v(l[y],f[_],f[y]),v(f[y],f[_],p)}const g=new ln;return g.setAttribute("position",new cn(m,3)),g.computeVertexNormals(),g}const $C=`
uniform float uStarScale;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 mvCenter = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  // 严格跟随父级水晶五角星缩放，避免诞生或球形散开时星芒尺寸脱节突兀消失！
  mvCenter.xy += position.xy * uStarScale;
  gl_Position = projectionMatrix * mvCenter;
}
`,t3=`
uniform float uTime;
uniform float uCoreGlow;
uniform float uRaySpread;

varying vec2 vUv;

float needleBeam(vec2 p, float len, float width) {
  float along = abs(p.x);
  float across = abs(p.y);
  float aa = max(width, fwidth(across) * 1.1);
  float beam = exp(-(across * across) / (aa * aa));
  return beam * exp(-along / len) * (1.0 - smoothstep(0.76, 1.0, along));
}

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  // 轻柔的动态呼吸星芒
  float ang = sin(uTime * 0.65) * 0.04;
  float ca = cos(ang);
  float sa = sin(ang);
  vec2 rp = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);

  float shimmer = 0.90 + 0.10 * sin(uTime * 2.8);
  mat2 rot45 = mat2(0.70710678, -0.70710678, 0.70710678, 0.70710678);
  vec2 q = rot45 * rp;

  float reach = mix(0.28, 1.0, uRaySpread);
  float rays =
      needleBeam(rp,    0.45 * reach, 0.0052)
    + needleBeam(rp.yx, 0.37 * reach, 0.0052)
    + needleBeam(q,     0.26 * reach, 0.0040) * 0.65
    + needleBeam(q.yx,  0.26 * reach, 0.0040) * 0.65;

  float softCenter = exp(-r * r * 30.0) * 0.22 * uCoreGlow;
  float outerHalo = exp(-r * r * 6.5) * 0.12 * uRaySpread;

  vec3 rayCol = vec3(2.35, 1.95, 2.22);
  vec3 pinkAura = vec3(1.45, 0.68, 1.08);
  // 略微收敛针芒峰值至 1.18，让 3D 水晶五角星切面更晶莹高级
  vec3 rgb = rayCol * (rays * 1.18 * uRaySpread * shimmer + softCenter) + pinkAura * outerHalo;

  gl_FragColor = vec4(rgb, 1.0);
}
`;function e3(){const r=new Or,t=JC(.72,.3,.26,-.22),i=new uS({color:new ge("#fff0f7"),emissive:new ge("#ffd0e4"),emissiveIntensity:.36,metalness:.26,roughness:.08,clearcoat:1,clearcoatRoughness:.04,flatShading:!0,envMapIntensity:1.65}),s=new qe(t,i);s.renderOrder=8,r.add(s);const l={uTime:{value:0},uCoreGlow:{value:.5},uRaySpread:{value:0},uStarScale:{value:1}},c=new qe(new zi(3.5,3.5),new Fe({vertexShader:$C,fragmentShader:t3,uniforms:l,transparent:!0,depthTest:!0,depthWrite:!1,blending:Xn}));return c.renderOrder=9,r.add(c),{group:r,starMesh:s,starMat:i,rayUniforms:l}}function n3(){return new Fe({uniforms:{uTime:{value:0},uComet0:{value:new I(0,-100,0)},uComet1:{value:new I(0,-100,0)},uComet2:{value:new I(0,-100,0)},uCometActive:{value:0}},vertexShader:`
      varying vec3 vNormalWorld;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalWorld = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uComet0;
      uniform vec3 uComet1;
      uniform vec3 uComet2;
      uniform float uCometActive;

      varying vec3 vNormalWorld;
      varying vec3 vWorldPos;
      void main() {
        vec3 N = normalize(vNormalWorld);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(vec3(-0.55, 0.75, 0.65));
        vec3 H = normalize(L + V);

        float ndl = max(dot(N, L), 0.0);
        float spec = pow(max(dot(N, H), 0.0), 32.0);
        float fresnel = pow(1.0 - abs(dot(N, V)), 2.2);
        float shimmer = 0.88 + 0.12 * sin(uTime * 2.2 + vWorldPos.y * 1.4 + vWorldPos.x);

        // 「珍珠掠过，宝石回应」：三颗游动珍珠经过附近时，金丝边缘泛起一道温柔香槟借光！
        float d0 = length(vWorldPos - uComet0);
        float d1 = length(vWorldPos - uComet1);
        float d2 = length(vWorldPos - uComet2);
        float minD = min(d0, min(d1, d2));
        float kiss = exp(-(minD * minD) / 1.45) * uCometActive;

        vec3 goldBody = vec3(1.18, 0.82, 0.42) * (0.42 + 0.58 * ndl);
        vec3 rimGlow  = vec3(1.65, 1.24, 0.86) * fresnel * (0.72 + 0.65 * kiss);
        vec3 specSpark = vec3(2.15, 1.78, 1.38) * (spec * 0.75 + kiss * 0.34);

        vec3 col = (goldBody + rimGlow + specSpark) * shimmer;
        float alpha = clamp(0.46 + 0.24 * fresnel + 0.16 * spec + 0.14 * kiss, 0.42, 0.82);
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1})}function i3(){return new Fe({uniforms:{uTime:{value:0},uComet0:{value:new I(0,-100,0)},uComet1:{value:new I(0,-100,0)},uComet2:{value:new I(0,-100,0)},uCometActive:{value:0}},vertexShader:`
      varying vec3 vNormalWorld;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalWorld = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uComet0;
      uniform vec3 uComet1;
      uniform vec3 uComet2;
      uniform float uCometActive;

      varying vec3 vNormalWorld;
      varying vec3 vWorldPos;
      void main() {
        vec3 N = normalize(vNormalWorld);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(vec3(-0.55, 0.72, 0.65));
        float ndl = max(dot(N, L), 0.0);
        float fresnel = pow(1.0 - abs(dot(N, V)), 2.4);
        float glint = 0.88 + 0.12 * sin(uTime * 2.5 + vWorldPos.x * 2.0 + vWorldPos.y);

        float minD = min(length(vWorldPos - uComet0), min(length(vWorldPos - uComet1), length(vWorldPos - uComet2)));
        float kiss = exp(-(minD * minD) / 1.45) * uCometActive;

        vec3 iceBase = vec3(0.95, 1.12, 1.38) * (0.48 + 0.52 * ndl);
        vec3 pinkRim = vec3(1.42, 0.88, 1.18) * fresnel + vec3(1.85, 1.35, 1.25) * kiss * (0.32 + 0.55 * fresnel);
        float alpha = clamp(0.52 + 0.26 * fresnel + 0.14 * kiss, 0.48, 0.82);
        gl_FragColor = vec4((iceBase + pinkRim) * glint, alpha);
      }
    `,transparent:!0,depthWrite:!1})}const Ih=`
// 纯粹自然的 3D 球形漫浮呼吸（绝无旋臂、绝无空壳！）
vec3 evalSphereDrift(vec3 sp, float time, float seed, float centerY) {
  vec3 rel = sp - vec3(0.0, centerY, 0.0);
  rel *= 1.0 + 0.018 * sin(time * 0.45 + seed * 5.0);
  float ang = time * (0.018 + 0.012 * seed);
  float c = cos(ang);
  float s = sin(ang);
  rel.xz = mat2(c, -s, s, c) * rel.xz;
  rel += vec3(
    sin(time * 0.36 + seed * 31.0),
    sin(time * 0.42 + seed * 17.0),
    cos(time * 0.31 + seed * 27.0)
  ) * 0.08;
  return vec3(0.0, centerY, 0.0) + rel;
}

vec3 evalMorphPos(vec3 spherePos, vec3 treePos, float morph, float inertia, float seed, out float kOut) {
  float delay = clamp(0.12 * seed + 0.10 * (1.0 - inertia), 0.0, 0.24);
  float t = clamp((morph - delay) / max(0.001, 1.0 - delay), 0.0, 1.0);
  float k = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  kOut = k;

  vec3 pos = mix(spherePos, treePos, k);
  float arc = 4.0 * k * (1.0 - k);
  float ang = arc * (1.15 + seed * 1.25);
  float cs = cos(ang);
  float sn = sin(ang);
  pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;
  pos.y += arc * 0.20 * sin(seed * 6.28318);
  return pos;
}
`,a3=`
attribute vec3 aSpherePos;
attribute vec3 aColor;
attribute float aSize;
attribute float aEnergy;
attribute float aBirth;
attribute vec2 aDriftDir;
attribute float aSparkleMask;
attribute float aHeight;
attribute float aInertia;
attribute float aSeed;

uniform float uTime;
uniform float uMorph;
uniform float uHead;          // 0..1 五角星沿 6 圈光轨飞升同步进度
uniform float uShowTime;
uniform float uEchoProg;      // 第三幕顶星点亮后自顶向下的珍珠粉流光波
uniform float uEchoActive;
uniform float uWishProg;      // 轻触许愿抵达顶星后自顶向下的暖香槟星光波
uniform float uWishActive;
uniform float uPreOpenGlow;   // 开礼前在极光冰湖上若隐若现的朦胧树影呼吸度 (0..1)
uniform float uDpr;
uniform float uFocusDepth;
uniform float uSphereCenterY;

varying vec3 vColor;
varying float vEnergy;
varying float vReveal;
varying float vIsSparkle;

${Ih}

void main() {
  // === 第二幕：随五角星飞升沿螺旋角相位诞生，新生瞬间微亮并轻柔飘落归位！===
  float age = uHead - aBirth;
  float reveal = smoothstep(0.0, 0.026, age);
  float fresh = exp(-max(age, 0.0) * 52.0) * step(0.0, age);

  vec3 treePos = position;
  treePos.y += (1.0 - reveal) * (0.12 + aSeed * 0.24);
  treePos.xz += aDriftDir * (1.0 - reveal) * 0.16;
  // 增强常驻动态生命力：微粒轻盈旋浮呼吸 + 缓慢摇曳微澜，宛如鲜活流动的粉晶瀑布！
  float swirlPhase = uTime * (1.25 + aSeed * 0.75) + aHeight * 5.2 + aSeed * 6.28;
  treePos.x += sin(swirlPhase) * 0.036 * reveal;
  treePos.z += cos(swirlPhase * 0.85) * 0.036 * reveal;
  treePos.y += sin(uTime * 1.1 + aSeed * 19.0) * 0.028 * reveal;

  vec3 sPos = evalSphereDrift(aSpherePos, uTime, aSeed, uSphereCenterY);
  float k = 1.0;
  vec3 pos = evalMorphPos(sPos, treePos, uMorph, aInertia, aSeed, k);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  float z = max(-mv.z, 1.0);

  // 轻微立体透视：前景微尘清透锐利，背面稍柔略收，保证 3D 透明纵深
  vec3 radial = normalize(vec3(pos.x, 0.0001, pos.z));
  vec3 viewDir = normalize(cameraPosition - pos);
  float frontBias = mix(0.54, 1.08, smoothstep(-0.65, 0.55, dot(radial, viewDir)));

  // 灵动异步碎钻微闪 + 每 5.2 秒自底向上轻柔荡漾的常驻粉珠流光波！
  float phase = uTime * (1.85 + aSeed * 2.2) + aSeed * 97.0;
  float wave = 0.5 + 0.5 * sin(phase);
  float shimmer = 0.84 + 0.16 * wave;
  float sparkle = pow(wave, 26.0) * aSparkleMask;

  float ambWaveProg = fract(uTime * 0.19);
  float dAmb = aHeight - ambWaveProg;
  float ambWave = exp(-(dAmb * dAmb) / 0.012) * smoothstep(8.2, 9.5, uShowTime) * 0.34;

  // 第三幕：顶星点亮后一道温柔珍珠粉白波纹自顶向下轻拂全树（用 d*d 替代 pow 避免负底数未定义！）
  float dEcho = (1.0 - aHeight) - uEchoProg;
  float echoWave = exp(-(dEcho * dEcho) / 0.014) * uEchoActive;

  // 轻触许愿星抵达顶星后，一道温润香槟玫瑰暖光自顶星优雅拂过整树
  float dWish = (1.0 - aHeight) - uWishProg;
  float wishWave = exp(-(dWish * dWish) / 0.018) * uWishActive;

  float treeEnergy = (aEnergy * shimmer * (1.0 + fresh * 0.85 + echoWave * 0.72 + wishWave * 0.95 + ambWave) + sparkle * 1.55) * frontBias;
  // 开礼等待态保持约 18% 朦胧呼吸树影，让收礼人打开瞬间就看到极光冰湖与星光树影！
  float preOpenBreath = uPreOpenGlow * (0.16 + 0.04 * sin(uTime * 1.3 + aHeight * 3.0));
  // 聚合途中若尚未开始第二幕，保留极淡的星尘轮廓过渡避免“突然黑屏”
  float preDrawTrace = smoothstep(0.0, 0.65, uMorph) * (1.0 - smoothstep(0.88, 1.0, uMorph)) * 0.35;
  float finalReveal = mix(1.0, max(reveal, max(preDrawTrace, preOpenBreath)), smoothstep(0.25, 0.96, k));

  // 散开球状空间内按景深赋予柔和远近亮度差异，绝不成扁平圆盘
  float depthShade = mix(0.55, 1.20, clamp((32.0 - z) / 16.0, 0.0, 1.0));
  float sphereEnergy = (aEnergy * 1.15 * shimmer + sparkle * 1.20) * depthShade;

  vec3 litCol = mix(aColor, vec3(2.35, 1.85, 2.15), clamp(fresh * 0.45 + echoWave * 0.55, 0.0, 1.0));
  vColor = mix(litCol, vec3(2.45, 1.98, 1.48), clamp(wishWave * 0.78, 0.0, 1.0));
  vEnergy = mix(sphereEnergy, treeEnergy, k);
  vReveal = finalReveal;
  vIsSparkle = step(0.5, aSparkleMask) * smoothstep(0.18, 0.75, sparkle);

  // 克制景深（最大仅 1.15 倍，严守针尖微粒清晰度红线！）
  float coc = smoothstep(3.0, 8.5, abs(z - uFocusDepth));
  float blurScale = 1.0 + 0.15 * coc;
  float px = aSize * (1.0 + sparkle * 0.75) * uDpr * (25.0 / z) * blurScale;
  float maxPx = aSparkleMask > 0.5 ? 9.5 : 5.2;
  gl_PointSize = (vReveal * vEnergy) > 0.008 ? clamp(px, 2.0, maxPx) : 0.0;
  gl_Position = projectionMatrix * mv;
}
`,s3=`
varying vec3 vColor;
varying float vEnergy;
varying float vReveal;
varying float vIsSparkle;

void main() {
  if (vReveal <= 0.005 || vEnergy <= 0.005) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float r = sqrt(r2);

  // GPT + 参考视频防坑校准：极锐利针尖亮芯 + 极低 Halo(0.045)，彻底告别粉色毛毡与雾团！
  float core = exp(-r2 * 7.2);
  float halo = 0.045 * exp(-r2 * 2.3);
  float edge = 1.0 - smoothstep(0.76, 1.0, r);
  float mask = (core + halo) * edge;

  // 极少数碎钻候选点在闪烁瞬间绽放微型十字星芒
  if (vIsSparkle > 0.05) {
    vec2 q = abs(p);
    float crossRay = (exp(-q.y * 42.0 - q.x * 3.8) + exp(-q.x * 42.0 - q.y * 3.8)) * 0.55 * vIsSparkle;
    mask += crossRay * edge;
  }

  gl_FragColor = vec4(vColor * vEnergy * vReveal * mask, 1.0);
}
`,r3=`
attribute vec3 aSpherePos;
attribute vec3 aColor;
attribute float aSize;
attribute float aEnergy;
attribute float aAngle;
attribute float aSeed;

uniform float uTime;
uniform float uMorph;
uniform float uRingProg;      // 第一幕 0.45–1.45s 圆周扫光进度 0..1
uniform float uDpr;
uniform float uSphereCenterY;

varying vec3 vColor;
varying float vEnergy;

${Ih}

void main() {
  vec3 sPos = evalSphereDrift(aSpherePos, uTime, aSeed, uSphereCenterY);
  float k = 1.0;
  // 树底星尘光环持续柔和旋流 + 双光点绕环游动，增强底部灵动感！
  float rotAng = uTime * 0.12 * k;
  float rc = cos(rotAng);
  float rs = sin(rotAng);
  vec3 rotRingPos = position;
  rotRingPos.xz = mat2(rc, -rs, rs, rc) * rotRingPos.xz;
  vec3 pos = evalMorphPos(sPos, rotRingPos, uMorph, 0.55, aSeed, k);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  float z = max(-mv.z, 1.0);

  float revealed = smoothstep(aAngle - 0.06, aAngle + 0.01, uRingProg);
  float dSweep = aAngle - uRingProg;
  float sweepHead = exp(-(dSweep * dSweep) / 0.0025) * step(0.005, uRingProg) * (1.0 - smoothstep(0.95, 1.0, uRingProg));
  float dOrbit = fract(aAngle - fract(uTime * 0.16) + 0.5) - 0.5;
  float orbitPulse = exp(-(dOrbit * dOrbit) / 0.006) * smoothstep(0.95, 1.0, uRingProg);
  float tw = 0.80 + 0.20 * sin(uTime * (2.2 + aSeed * 2.4) + aSeed * 41.0);

  float treeE = aEnergy * (revealed * (tw + orbitPulse * 0.85) + sweepHead * 2.2);
  float sphereE = aEnergy * 0.9 * tw;

  vColor = mix(aColor, vec3(2.25, 1.85, 2.05), clamp(sweepHead, 0.0, 1.0));
  vEnergy = mix(sphereE, treeE, k);

  float px = aSize * (1.0 + sweepHead * 0.6) * uDpr * (25.0 / z);
  gl_PointSize = vEnergy > 0.006 ? clamp(px, 1.8, 5.2) : 0.0;
  gl_Position = projectionMatrix * mv;
}
`,o3=`
varying vec3 vColor;
varying float vEnergy;

void main() {
  if (vEnergy <= 0.006) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float mask = (exp(-r2 * 7.2) + 0.045 * exp(-r2 * 2.4)) * (1.0 - smoothstep(0.75, 1.0, sqrt(r2)));
  gl_FragColor = vec4(vColor * vEnergy * mask, 1.0);
}
`,l3=`
attribute vec3 aSpherePos;
attribute float aPathT;
attribute float aSize;
attribute float aSeed;

uniform float uTime;
uniform float uMorph;
uniform float uHead;
uniform float uDpr;
uniform float uSphereCenterY;

varying vec3 vColor;
varying float vEnergy;

${Ih}

void main() {
  vec3 sPos = evalSphereDrift(aSpherePos, uTime, aSeed, uSphereCenterY);
  float k = 1.0;
  vec3 pos = evalMorphPos(sPos, position, uMorph, 0.50, aSeed, k);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  float z = max(-mv.z, 1.0);

  float revealed = smoothstep(aPathT - 0.015, aPathT + 0.005, uHead);
  float tw = 0.72 + 0.28 * sin(uTime * (2.1 + aSeed * 2.2) + aSeed * 53.0);

  // 聚合态微弱轻缀细轨，散开态全量接替光轨化作漂浮香槟金星尘！
  float energy = mix(0.68 * tw, 0.22 * revealed * tw, smoothstep(0.25, 0.92, k));
  vColor = mix(vec3(1.65, 1.18, 0.78), vec3(2.15, 1.80, 1.62), aSeed);
  vEnergy = energy;

  gl_PointSize = energy > 0.008 ? clamp(aSize * uDpr * (25.0 / z), 1.8, 5.0) : 0.0;
  gl_Position = projectionMatrix * mv;
}
`,c3=`
varying vec3 vColor;
varying float vEnergy;

void main() {
  if (vEnergy <= 0.008) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float mask = exp(-r2 * 7.5) * (1.0 - smoothstep(0.75, 1.0, sqrt(r2)));
  gl_FragColor = vec4(vColor * vEnergy * mask, 1.0);
}
`,u3=`
attribute vec3 aSpherePos;
attribute vec3 aColor;
attribute float aSize;
attribute float aBirth;
attribute float aPhase;
attribute float aPeriod;
attribute float aHeight;
attribute float aInertia;
attribute float aSeed;

uniform float uTime;
uniform float uMorph;
uniform float uHead;
uniform float uWishProg;
uniform float uWishActive;
uniform float uPreOpenGlow;
uniform float uDpr;
uniform float uSphereCenterY;

varying vec3 vColor;
varying float vEnergy;

${Ih}

void main() {
  float age = uHead - aBirth;
  float reveal = smoothstep(0.0, 0.04, age);
  float preOpen = uPreOpenGlow * 0.14;
  float finalReveal = max(reveal, preOpen);

  vec3 treePos = position;
  treePos.y += sin(uTime * 1.0 + aPhase) * 0.025 * finalReveal;

  vec3 sPos = evalSphereDrift(aSpherePos, uTime, aSeed, uSphereCenterY);
  float k = 1.0;
  vec3 pos = evalMorphPos(sPos, treePos, uMorph, aInertia, aSeed, k);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  float z = max(-mv.z, 1.0);

  // 3–6 秒独立异步柔和呼吸（正弦平方曲线，绝不刺眼频闪！）
  float breathWave = 0.5 + 0.5 * sin(uTime * (6.2831853 / max(1.0, aPeriod)) + aPhase);
  float breath = 0.38 + 0.62 * breathWave * breathWave;

  float dWish = (1.0 - aHeight) - uWishProg;
  float wishBoost = exp(-(dWish * dWish) / 0.022) * uWishActive * 1.15;

  vec3 radial = normalize(vec3(pos.x, 0.0001, pos.z));
  vec3 viewDir = normalize(cameraPosition - pos);
  float frontBias = mix(0.45, 1.08, smoothstep(-0.6, 0.55, dot(radial, viewDir)));

  float treeE = (0.58 * breath + wishBoost) * finalReveal * frontBias;
  float sphereE = 0.52 * breath;

  vColor = aColor;
  vEnergy = mix(sphereE, treeE, k);

  float px = aSize * (0.88 + 0.28 * breath + wishBoost * 0.3) * uDpr * (25.0 / z);
  gl_PointSize = vEnergy > 0.01 ? clamp(px, 2.2, 8.8) : 0.0;
  gl_Position = projectionMatrix * mv;
}
`,h3=`
varying vec3 vColor;
varying float vEnergy;

void main() {
  if (vEnergy <= 0.01) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float r = sqrt(r2);

  // 温润香槟烛光核心 + 柔和暖晕
  float core = exp(-r2 * 8.5);
  float warmHalo = 0.24 * exp(-r2 * 2.4);
  float edge = 1.0 - smoothstep(0.75, 1.0, r);
  float mask = (core + warmHalo) * edge;

  gl_FragColor = vec4(vColor * vEnergy * mask, 1.0);
}
`;class f3{constructor(t,i={},s=!1,l=!1){vt(this,"container");vt(this,"callbacks");vt(this,"data");vt(this,"scene");vt(this,"camera");vt(this,"reflectionCamera");vt(this,"reflectionRT");vt(this,"renderer");vt(this,"controls");vt(this,"composer");vt(this,"bloomPass");vt(this,"envRT");vt(this,"backdrop");vt(this,"atmosphere");vt(this,"surprise");vt(this,"trackRig");vt(this,"topStarRig");vt(this,"musicBox");vt(this,"giftCardTimerId",null);vt(this,"bellMesh");vt(this,"snowflakeMesh");vt(this,"baubleMesh");vt(this,"baubleCapMesh");vt(this,"goldStarMesh");vt(this,"goldFiligreeMat");vt(this,"snowflakeMat");vt(this,"greetingVisible",!1);vt(this,"bellItems",[]);vt(this,"snowflakeItems",[]);vt(this,"baubleItems",[]);vt(this,"goldStarItems",[]);vt(this,"stardustUniforms");vt(this,"fairyUniforms");vt(this,"ringUniforms");vt(this,"trackSparkUniforms");vt(this,"clock",new fS);vt(this,"envTime",0);vt(this,"showTime",0);vt(this,"giftOpened",!1);vt(this,"preOpenGlow",1);vt(this,"showRunning",!1);vt(this,"autoShowTriggered",!1);vt(this,"replayPendingOnAssemble",!1);vt(this,"morphState","TREE_SHAPE");vt(this,"morphProgress",1);vt(this,"interactionsPaused",!1);vt(this,"reducedMotion",!1);vt(this,"recordMode",!1);vt(this,"recordStarted",!1);vt(this,"baseCamDist",34.5);vt(this,"dollyScale",1.08);vt(this,"skyTextCamWeight",0);vt(this,"openRippleFired",!1);vt(this,"grandFinaleFired",!1);vt(this,"rippleActive",!1);vt(this,"rippleAge",0);vt(this,"rippleDuration",2.45);vt(this,"wishWaveActive",!1);vt(this,"wishWaveAge",0);vt(this,"wishWaveDuration",1.35);vt(this,"rafId",0);vt(this,"dpr");vt(this,"viewW",1024);vt(this,"viewH",768);vt(this,"isUserDragging",!1);vt(this,"userInteracted",!1);vt(this,"idleSinceDrag",10);vt(this,"parallaxTargetX",0);vt(this,"parallaxTargetY",0);vt(this,"parallaxX",0);vt(this,"parallaxY",0);vt(this,"baseTargetY",4.35);vt(this,"starEchoBoost",0);vt(this,"tapDownX",0);vt(this,"tapDownY",0);vt(this,"tapDownTime",0);vt(this,"raycaster",new IR);vt(this,"tapNdc",new Xt);vt(this,"tapPlane",new ts);vt(this,"tapPlaneNormal",new I);vt(this,"tapHit",new I);vt(this,"tmpPos",new I);vt(this,"tmpSphere",new I);vt(this,"tmpScale",new I);vt(this,"tmpEuler",new ma);vt(this,"tmpQuat",new pa);vt(this,"tmpMat",new Ke);vt(this,"tmpVecB",new I);vt(this,"reflViewProj",new Ke);vt(this,"cometPos0",new I);vt(this,"cometPos1",new I);vt(this,"cometPos2",new I);vt(this,"starSpherePos",new I(.4,7.6,1.2));vt(this,"onResizeBound");vt(this,"animateBound");vt(this,"onDragStartBound");vt(this,"onDragEndBound");vt(this,"onPointerMoveBound");vt(this,"onPointerLeaveBound");vt(this,"onCanvasDownBound");vt(this,"onCanvasUpBound");var y,T;this.container=t,this.callbacks=i,this.musicBox=new YC(E=>{var M,x;(x=(M=this.callbacks).onMusicStateChange)==null||x.call(M,E)}),this.recordMode=l,this.giftOpened=l?!0:s,this.preOpenGlow=this.giftOpened?0:1,this.dollyScale=this.giftOpened?1:1.08,this.showRunning=this.giftOpened,this.autoShowTriggered=this.giftOpened,this.reducedMotion=l?!1:((T=(y=window.matchMedia)==null?void 0:y.call(window,"(prefers-reduced-motion: reduce)"))==null?void 0:T.matches)??!1,this.data=hC();const c=t.clientWidth||window.innerWidth,f=t.clientHeight||window.innerHeight;this.viewW=c,this.viewH=f;const d=Math.min(c,f)<768;this.dpr=l?1:Math.min(window.devicePixelRatio||1,d?1.35:1.65),this.scene=new sS,this.scene.background=new ge("#040715"),this.camera=new Pi(38,c/f,.1,240),this.reflectionCamera=new Pi(38,c/f,.1,240),this.renderer=new mR({antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setSize(c,f),this.renderer.setPixelRatio(this.dpr),this.renderer.toneMapping=zm,this.renderer.toneMappingExposure=.9,this.renderer.outputColorSpace=Ui,t.appendChild(this.renderer.domElement);const p=Math.max(256,Math.round(c*this.dpr*.5)),m=Math.max(256,Math.round(f*this.dpr*.5));this.reflectionRT=new Oi(p,m,{type:da,minFilter:Ji,magFilter:Ji,depthBuffer:!0,stencilBuffer:!1}),this.envRT=qC(this.renderer),this.scene.environment=this.envRT.texture,this.controls=new GR(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.enablePan=!1,this.controls.autoRotate=!1,this.controls.autoRotateSpeed=this.reducedMotion?.25:.72,this.controls.minDistance=15,this.controls.maxDistance=58,this.controls.minPolarAngle=.36,this.controls.maxPolarAngle=Math.PI*.545,this.onDragStartBound=()=>{this.isUserDragging=!0,this.userInteracted=!0,this.idleSinceDrag=0,this.controls.autoRotate=!1},this.onDragEndBound=()=>{this.isUserDragging=!1,this.idleSinceDrag=0},this.controls.addEventListener("start",this.onDragStartBound),this.controls.addEventListener("end",this.onDragEndBound),this._fitCameraToReferenceComposition(c,f),this._setupJewelryLighting();const v=this.recordMode?c<f?1.78:1.38:this.dpr;this.backdrop=xC(this.scene,v,this.reflectionRT.texture),this.atmosphere=CC(this.scene,v),this.surprise=VC(this.scene,v,c<f*.85),this._buildStardustAndRings(),this.trackRig=WC(c,f,this.dpr),this.scene.add(this.trackRig.mesh),this._buildJewelryOrnaments(),this.topStarRig=e3(),this.scene.add(this.topStarRig.group);const g=new Oi(c,f,{type:da,samples:0});this.composer=new sC(this.renderer,g),this.composer.setPixelRatio(this.dpr),this.composer.setSize(c,f),this.composer.addPass(new rC(this.scene,this.camera)),this.bloomPass=new ol(new Xt(c,f),.28,.15,1.08);const _=this.bloomPass.highPassUniforms;_!=null&&_.smoothWidth&&(_.smoothWidth.value=.12),this.composer.addPass(this.bloomPass),this.composer.addPass(new cC),this.onResizeBound=()=>this.resize(),this.animateBound=()=>this._animate(),this.onPointerMoveBound=E=>{if(!(E.pointerType!=="mouse"||this.isUserDragging)){if(!this.reducedMotion){const M=E.clientX/Math.max(1,window.innerWidth)*2-1,x=E.clientY/Math.max(1,window.innerHeight)*2-1;this.parallaxTargetX=Ce.clamp(M,-1,1),this.parallaxTargetY=Ce.clamp(x,-1,1)}this._updateGiftBoxHover(E.clientX,E.clientY)}},this.onPointerLeaveBound=()=>{this.parallaxTargetX=0,this.parallaxTargetY=0,this.surprise.setGiftBoxHover(!1),this.renderer.domElement.style.cursor=""},this.onCanvasDownBound=E=>{E.button===0&&(this.tapDownX=E.clientX,this.tapDownY=E.clientY,this.tapDownTime=performance.now())},this.onCanvasUpBound=E=>{if(E.button!==0)return;const M=E.clientX-this.tapDownX,x=E.clientY-this.tapDownY,P=performance.now()-this.tapDownTime;M*M+x*x<=36&&P<=320&&this._handleSceneTapWish(E.clientX,E.clientY)},window.addEventListener("resize",this.onResizeBound),window.addEventListener("pointermove",this.onPointerMoveBound,{passive:!0}),window.addEventListener("pointerleave",this.onPointerLeaveBound,{passive:!0}),this.renderer.domElement.addEventListener("pointerdown",this.onCanvasDownBound,{passive:!0}),this.renderer.domElement.addEventListener("pointerup",this.onCanvasUpBound,{passive:!0}),this._registerDebugHook(),this._updateOrnamentsAndStar(),this.recordMode?(this.dollyScale=1.08,this._fitCameraToReferenceComposition(c,f),this.surprise.triggerRecordStoryboard(),this.recordStarted=!0,window.__RECORD_STEP__=E=>{this._tickFrame(E)},this._tickFrame(1e-4)):this._animate()}_fitCameraToReferenceComposition(t,i){const s=t/Math.max(1,i),l=this.data.starApexY,c=Ce.degToRad(this.camera.fov),f=Math.tan(c/2),d=i<580?.52:s<.72?.44:.57;let p=l/(2*f*d);const m=(s<.72?15.8:14.5)/(2*f*s);p=Math.max(p,m),this.baseCamDist=p,this.baseTargetY=l*(s<.72?.44:.4);const v=p*this.dollyScale;this.camera.position.set(0,s<.72?3.8:3.35,v),this.controls.target.set(0,this.baseTargetY,0),this.controls.update()}_setupJewelryLighting(){const t=new OR("#d6e6ff","#1b0f26",.55);this.scene.add(t);const i=new kp("#fff6fa",1.65);i.position.set(-7,14,12),this.scene.add(i);const s=new kp("#ffd8a8",1.05);s.position.set(8,9,10),this.scene.add(s);const l=new kp("#9ecbff",1.05);l.position.set(9,11,-10),this.scene.add(l)}_buildStardustAndRings(){const t=this.data.stardust,i=new ln;i.setAttribute("position",new Wt(t.treePositions,3)),i.setAttribute("aSpherePos",new Wt(t.spherePositions,3)),i.setAttribute("aColor",new Wt(t.colors,3)),i.setAttribute("aSize",new Wt(t.sizes,1)),i.setAttribute("aEnergy",new Wt(t.energies,1)),i.setAttribute("aBirth",new Wt(t.births,1)),i.setAttribute("aDriftDir",new Wt(t.driftDirs,2)),i.setAttribute("aSparkleMask",new Wt(t.sparkleMask,1)),i.setAttribute("aHeight",new Wt(t.heightNorm,1)),i.setAttribute("aInertia",new Wt(t.inertia,1)),i.setAttribute("aSeed",new Wt(t.seeds,1));const s=this.recordMode?this.viewW<this.viewH?1.78:1.38:this.dpr;this.stardustUniforms={uTime:{value:0},uMorph:{value:1},uHead:{value:0},uShowTime:{value:0},uEchoProg:{value:0},uEchoActive:{value:0},uWishProg:{value:0},uWishActive:{value:0},uPreOpenGlow:{value:this.preOpenGlow},uDpr:{value:s},uFocusDepth:{value:34},uSphereCenterY:{value:this.data.sphereCenterY}};const l=new is(i,new Fe({vertexShader:a3,fragmentShader:s3,uniforms:this.stardustUniforms,transparent:!0,depthTest:!0,depthWrite:!1,blending:Xn}));l.frustumCulled=!1,l.renderOrder=4,this.scene.add(l);const c=this.data.fairyLights,f=new ln;f.setAttribute("position",new Wt(c.treePositions,3)),f.setAttribute("aSpherePos",new Wt(c.spherePositions,3)),f.setAttribute("aColor",new Wt(c.colors,3)),f.setAttribute("aSize",new Wt(c.sizes,1)),f.setAttribute("aBirth",new Wt(c.births,1)),f.setAttribute("aPhase",new Wt(c.phases,1)),f.setAttribute("aPeriod",new Wt(c.periods,1)),f.setAttribute("aHeight",new Wt(c.heightNorm,1)),f.setAttribute("aInertia",new Wt(c.inertia,1)),f.setAttribute("aSeed",new Wt(c.seeds,1)),this.fairyUniforms={uTime:{value:0},uMorph:{value:1},uHead:{value:0},uWishProg:{value:0},uWishActive:{value:0},uPreOpenGlow:{value:this.preOpenGlow},uDpr:{value:s},uSphereCenterY:{value:this.data.sphereCenterY}};const d=new is(f,new Fe({vertexShader:u3,fragmentShader:h3,uniforms:this.fairyUniforms,transparent:!0,depthTest:!0,depthWrite:!1,blending:Xn}));d.frustumCulled=!1,d.renderOrder=5,this.scene.add(d);const p=this.data.baseRing,m=new ln;m.setAttribute("position",new Wt(p.positions,3)),m.setAttribute("aSpherePos",new Wt(p.spherePositions,3)),m.setAttribute("aColor",new Wt(p.colors,3)),m.setAttribute("aSize",new Wt(p.sizes,1)),m.setAttribute("aEnergy",new Wt(p.energies,1)),m.setAttribute("aAngle",new Wt(p.angles,1)),m.setAttribute("aSeed",new Wt(p.seeds,1)),this.ringUniforms={uTime:{value:0},uMorph:{value:1},uRingProg:{value:0},uDpr:{value:s},uSphereCenterY:{value:this.data.sphereCenterY}};const v=new is(m,new Fe({vertexShader:r3,fragmentShader:o3,uniforms:this.ringUniforms,transparent:!0,depthTest:!0,depthWrite:!1,blending:Xn}));v.frustumCulled=!1,v.renderOrder=3,this.scene.add(v);const g=this.data.trackSparks,_=new ln;_.setAttribute("position",new Wt(g.treePositions,3)),_.setAttribute("aSpherePos",new Wt(g.spherePositions,3)),_.setAttribute("aPathT",new Wt(g.pathT,1)),_.setAttribute("aSize",new Wt(g.sizes,1)),_.setAttribute("aSeed",new Wt(g.seeds,1)),this.trackSparkUniforms={uTime:{value:0},uMorph:{value:1},uHead:{value:0},uDpr:{value:s},uSphereCenterY:{value:this.data.sphereCenterY}};const y=new is(_,new Fe({vertexShader:l3,fragmentShader:c3,uniforms:this.trackSparkUniforms,transparent:!0,depthTest:!0,depthWrite:!1,blending:Xn}));y.frustumCulled=!1,y.renderOrder=5,this.scene.add(y)}_buildJewelryOrnaments(){this.bellItems=this.data.ornaments.filter(m=>m.kind==="bell"),this.snowflakeItems=this.data.ornaments.filter(m=>m.kind==="snowflake"),this.baubleItems=this.data.ornaments.filter(m=>m.kind==="bauble"),this.goldStarItems=this.data.ornaments.filter(m=>m.kind==="goldStar");const t=jC();this.goldFiligreeMat=n3(),this.bellMesh=new ko(t,this.goldFiligreeMat,this.bellItems.length),this.bellMesh.frustumCulled=!1,this.bellMesh.renderOrder=7,this.scene.add(this.bellMesh);const i=ZC();this.snowflakeMat=i3(),this.snowflakeMesh=new ko(i,this.snowflakeMat,this.snowflakeItems.length),this.snowflakeMesh.frustumCulled=!1,this.snowflakeMesh.renderOrder=7,this.scene.add(this.snowflakeMesh);const s=new os(1,20,14),l=new uS({color:16777215,emissive:"#381a28",emissiveIntensity:.24,metalness:.44,roughness:.12,clearcoat:1,clearcoatRoughness:.05,ior:1.48,envMapIntensity:1.55});this.baubleMesh=new ko(s,l,this.baubleItems.length),this.baubleMesh.frustumCulled=!1;const c=new ge;for(let m=0;m<this.baubleItems.length;m++)c.set(this.baubleItems[m].colorHex??"#ff9ec8"),this.baubleMesh.setColorAt(m,c);this.baubleMesh.instanceColor&&(this.baubleMesh.instanceColor.needsUpdate=!0),this.baubleMesh.renderOrder=7,this.scene.add(this.baubleMesh);const f=QC(),d=new cS({color:"#ecd09b",metalness:.92,roughness:.2,envMapIntensity:1.3});this.baubleCapMesh=new ko(f,d,this.baubleItems.length),this.baubleCapMesh.frustumCulled=!1,this.baubleCapMesh.renderOrder=7,this.scene.add(this.baubleCapMesh);const p=KC();this.goldStarMesh=new ko(p,this.goldFiligreeMat,this.goldStarItems.length),this.goldStarMesh.frustumCulled=!1,this.goldStarMesh.renderOrder=7,this.scene.add(this.goldStarMesh)}_updateGiftBoxHover(t,i){if(this.interactionsPaused||!this.giftOpened||!this.surprise.isGiftBoxInteractive()){this.surprise.setGiftBoxHover(!1),this.renderer.domElement.style.cursor="";return}const s=this.renderer.domElement.getBoundingClientRect();if(s.width<=0||s.height<=0)return;this.tapNdc.set((t-s.left)/s.width*2-1,-((i-s.top)/s.height)*2+1),this.raycaster.setFromCamera(this.tapNdc,this.camera);const c=this.raycaster.intersectObject(this.surprise.giftHitMesh,!1).length>0;this.surprise.setGiftBoxHover(c),this.renderer.domElement.style.cursor=c?"pointer":""}_openCrystalGiftBox(){this.surprise.triggerGiftBoxSurprise(),this._triggerLakeRipple(),this.musicBox.playGiftBoxOpenSfx(),this.giftCardTimerId!==null&&window.clearTimeout(this.giftCardTimerId),this.giftCardTimerId=window.setTimeout(()=>{var t,i;this.giftCardTimerId=null,(i=(t=this.callbacks).onGiftBoxOpened)==null||i.call(t)},950)}_handleSceneTapWish(t,i){var m,v,g,_;if(this.interactionsPaused||!this.giftOpened)return;const s=this.renderer.domElement.getBoundingClientRect();if(s.width<=0||s.height<=0)return;const l=(t-s.left)/s.width*2-1,c=-((i-s.top)/s.height)*2+1;if(this.morphState!=="TREE_SHAPE"||this.morphProgress<.96||this.showTime<be.GREETING_START){this.musicBox.playSoftSnowTouchSfx(l);return}if(this.tapNdc.set(l,c),this.raycaster.setFromCamera(this.tapNdc,this.camera),this.surprise.isGiftBoxInteractive()&&this.raycaster.intersectObject(this.surprise.giftHitMesh,!1).length>0){this._openCrystalGiftBox();return}if(this.camera.getWorldDirection(this.tapPlaneNormal).negate(),this.tapPlaneNormal.y=0,this.tapPlaneNormal.lengthSq()<1e-4&&this.tapPlaneNormal.set(0,0,1),this.tapPlaneNormal.normalize(),this.tapPlane.setFromNormalAndCoplanarPoint(this.tapPlaneNormal,this.tmpVecB.set(0,6,0)),!this.raycaster.ray.intersectPlane(this.tapPlane,this.tapHit))return;const f=(this.tapHit.y-this.data.baseY)/this.data.treeHeight,d=f>=-.05&&f<=1.04?this.data.baseRadius*Math.pow(Math.max(.05,1-Math.max(0,f)),.9)*1.08:0;if(d>0&&Math.abs(this.tapHit.x)<=d){this.tapHit.x=Ce.clamp(this.tapHit.x,-5.5,5.5),this.tapHit.y=Ce.clamp(this.tapHit.y,1,this.data.starApexY-1.4),this.tapHit.z=Ce.clamp(this.tapHit.z,-5,5),this.atmosphere.launchWishStar(this.tapHit)?(this.musicBox.playWishLaunchSfx(l),(v=(m=this.callbacks).onWishLaunched)==null||v.call(m)):this.musicBox.playSoftSnowTouchSfx(l);return}this.surprise.triggerEmptySpaceMagic(this.tapHit)?(this.musicBox.playSkyMagicSfx(l),(_=(g=this.callbacks).onMeteorLaunched)==null||_.call(g)):this.musicBox.playSoftSnowTouchSfx(l)}_triggerLakeRipple(){this.rippleActive=!0,this.rippleAge=0}_updateOrnamentsAndStar(){const t=this.morphProgress,i=this.showTime,s=_x(i),l=Ce.smoothstep(i,be.STAR_BIRTH_START,be.STAR_BIRTH_END),c=.25+.75*l,f=Ce.smoothstep(t,.28,.78),d=c*f;Zo(s,this.tmpPos);const p=this.envTime*.03,m=Math.cos(p),v=Math.sin(p);this.tmpSphere.set(this.starSpherePos.x*m-this.starSpherePos.z*v,this.starSpherePos.y+Math.sin(this.envTime*.55)*.25,this.starSpherePos.x*v+this.starSpherePos.z*m);const g=t*t*t*(t*(t*6-15)+10);this.topStarRig.group.position.lerpVectors(this.tmpSphere,this.tmpPos,g),this.topStarRig.group.scale.setScalar(Math.max(.001,d)),this.topStarRig.group.visible=d>.01&&l>.01;const _=Ce.smoothstep(i,be.ASCENT_START,be.ASCENT_START+.16)*(1-Ce.smoothstep(i,be.ASCENT_END-.12,be.STAR_LOCK_END)),y=Math.sin(this.envTime*.45)*.55*(1-g);this.topStarRig.starMesh.rotation.set(Math.sin(this.envTime*1.6)*.08*_,Math.sin(this.envTime*2.1)*.34*_+y,Math.sin(this.envTime*1.4)*.1*_);const T=Ce.smoothstep(i,be.RAY_BLOOM_START,be.RAY_BLOOM_END),E=.55+.45*Ce.smoothstep(i,be.ASCENT_END,be.RAY_BLOOM_START+.14)-.18*Ce.smoothstep(i,be.RAY_BLOOM_END,be.ECHO_WAVE_END);this.topStarRig.starMat.emissiveIntensity=(.38+.36*E+this.starEchoBoost*1.2)*f,this.topStarRig.rayUniforms.uTime.value=this.envTime,this.topStarRig.rayUniforms.uStarScale.value=Math.max(.001,d),this.topStarRig.rayUniforms.uCoreGlow.value=(l*E+this.starEchoBoost)*f,this.topStarRig.rayUniforms.uRaySpread.value=(T+this.starEchoBoost*.5)*f,this._updateOrnamentBatch(this.bellMesh,this.bellItems,t,i,!0),this._updateOrnamentBatch(this.snowflakeMesh,this.snowflakeItems,t,i,!1),this._updateOrnamentBatch(this.baubleMesh,this.baubleItems,t,i,!0,this.baubleCapMesh),this._updateOrnamentBatch(this.goldStarMesh,this.goldStarItems,t,i,!1)}_updateOrnamentBatch(t,i,s,l,c,f){const d=this.envTime;for(let p=0;p<i.length;p++){const m=i[p],v=Math.min(.24,.12*(1-m.inertia)+m.swayPhase/(Math.PI*2)*.1),g=Ce.clamp((s-v)/Math.max(.001,1-v),0,1),_=g*g*g*(g*(g*6-15)+10),y=Ce.clamp((l-m.startTime)/.24,0,1),T=y*y*(3-2*y),E=Math.pow(T,.78),M=m.scale*E,x=m.scale*.78,P=Ce.lerp(x,M,_);if(P<=.001){this.tmpScale.set(0,0,0),this.tmpPos.set(0,-100,0),this.tmpQuat.identity(),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),t.setMatrixAt(p,this.tmpMat),f&&f.setMatrixAt(p,this.tmpMat);continue}const w=d*(.02+m.inertia*.015),b=Math.cos(w),W=Math.sin(w);this.tmpSphere.set(m.spherePos.x*b-m.spherePos.z*W,m.spherePos.y+Math.sin(d*.45+m.swayPhase)*.14,m.spherePos.x*W+m.spherePos.z*b),this.tmpPos.lerpVectors(this.tmpSphere,m.treePos,_);const B=4*_*(1-_);if(B>.001){const D=B*(1.1+m.inertia),C=Math.cos(D),H=Math.sin(D),st=this.tmpPos.x*C-this.tmpPos.z*H,rt=this.tmpPos.x*H+this.tmpPos.z*C;this.tmpPos.x=st,this.tmpPos.z=rt}this.tmpPos.y+=(1-T)*.14*_+Math.sin(d*1.4+m.swayPhase)*.032*_;const L=Math.sin(d*1.65+m.swayPhase)*.082*_,z=Math.sin(d*.38+m.swayPhase)*.65*(1-_);c?this.tmpEuler.set(L*.65,m.yaw+Math.sin(d*.65+m.swayPhase)*.22*_+z,L):this.tmpEuler.set(L*.45,m.yaw+Math.sin(d*.95+m.swayPhase)*.45*_+z,L*.55),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.setScalar(P),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),t.setMatrixAt(p,this.tmpMat),f&&f.setMatrixAt(p,this.tmpMat)}t.instanceMatrix.needsUpdate=!0,f&&(f.instanceMatrix.needsUpdate=!0)}_renderPlanarLakeReflection(){const t=this.camera,i=this.controls.target,s=this.reflectionCamera;s.fov=t.fov,s.aspect=t.aspect,s.near=t.near,s.far=t.far,s.position.set(t.position.x,-t.position.y,t.position.z),s.up.set(0,1,0),s.lookAt(i.x,-i.y,i.z),s.updateMatrixWorld(),s.updateProjectionMatrix(),this.reflViewProj.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this.backdrop.floorUniforms.uReflViewProj.value.copy(this.reflViewProj),this.backdrop.floorMesh.visible=!1;const l=this.backdrop.snowPoints[2];l&&(l.visible=!1);const c=this.dpr,f=c*.55;this.trackRig.uniforms.uResolution.value.set(this.reflectionRT.width,this.reflectionRT.height),this.trackRig.uniforms.uHalfWidthPx.value=2.6*f,this.stardustUniforms.uDpr.value=f,this.fairyUniforms.uDpr.value=f,this.ringUniforms.uDpr.value=f;const d=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.reflectionRT),this.renderer.clear(),this.renderer.render(this.scene,s),this.renderer.setRenderTarget(d);const p=this.recordMode?this.viewW<this.viewH?1.78:1.38:c;this.backdrop.floorMesh.visible=!0,l&&(l.visible=!0),this.trackRig.uniforms.uResolution.value.set(this.viewW*c,this.viewH*c),this.trackRig.uniforms.uHalfWidthPx.value=2.6*c,this.stardustUniforms.uDpr.value=p,this.fairyUniforms.uDpr.value=p,this.ringUniforms.uDpr.value=p}openGift(t=!0){var i,s;return this.giftOpened=!0,this.morphState="TREE_SHAPE",this.morphProgress=1,this.showTime=this.reducedMotion?be.SHOW_COMPLETE:0,this.showRunning=!0,this.autoShowTriggered=!0,this.openRippleFired=this.reducedMotion,this.grandFinaleFired=!1,this.atmosphere.clearWishStar(),(s=(i=this.callbacks).onMorphStateChange)==null||s.call(i,"TREE_SHAPE"),this.reducedMotion&&this._triggerLakeRipple(),t?this.musicBox.startIfStopped():this.musicBox.isPlaying()}resetToSealedGift(){var t,i,s,l;this.giftOpened=!1,this.preOpenGlow=1,this.dollyScale=1.065,this.morphState="TREE_SHAPE",this.morphProgress=1,this.showTime=0,this.showRunning=!1,this.autoShowTriggered=!1,this.openRippleFired=!1,this.grandFinaleFired=!1,this.wishWaveActive=!1,this.rippleActive=!1,this.controls.autoRotate=!1,this.userInteracted=!1,this.atmosphere.clearWishStar(),this.surprise.resetTransientEffects(),this.musicBox.stopAndReset(),this.giftCardTimerId!==null&&(window.clearTimeout(this.giftCardTimerId),this.giftCardTimerId=null),this._fitCameraToReferenceComposition(this.viewW,this.viewH),(i=(t=this.callbacks).onMorphStateChange)==null||i.call(t,"TREE_SHAPE"),(l=(s=this.callbacks).onGreetingVisibleChange)==null||l.call(s,!1)}setInteractionsPaused(t){this.interactionsPaused=t}setMorphState(t,i=!1){var s,l;if(!(this.morphState===t&&!i)){if(this.morphState=t,(l=(s=this.callbacks).onMorphStateChange)==null||l.call(s,t),this.atmosphere.clearWishStar(),this.surprise.resetTransientEffects(),this.giftCardTimerId!==null&&(window.clearTimeout(this.giftCardTimerId),this.giftCardTimerId=null),i){this.morphProgress=t==="TREE_SHAPE"?1:0,t==="TREE_SHAPE"?(this.showTime=0,this.showRunning=!0,this.autoShowTriggered=!0,this.openRippleFired=!1,this.grandFinaleFired=!1):(this.showRunning=!1,this.autoShowTriggered=!1);return}t==="SCATTERED"?(this.showRunning=!1,this.autoShowTriggered=!1,this.replayPendingOnAssemble=!1,this.musicBox.playScatterSfx()):(this.musicBox.playAssembleSfx(),this.morphProgress<.25?(this.autoShowTriggered=!1,this.replayPendingOnAssemble=!0,this.showRunning=!1):(this.autoShowTriggered=!0,this.replayPendingOnAssemble=!1,this.showRunning=!0))}}replayLightShow(){var t,i;if(this.giftOpened=!0,this.atmosphere.clearWishStar(),this.surprise.resetTransientEffects(),this.giftCardTimerId!==null&&(window.clearTimeout(this.giftCardTimerId),this.giftCardTimerId=null),this.wishWaveActive=!1,this.rippleActive=!1,this.openRippleFired=!1,this.grandFinaleFired=!1,this.morphState!=="TREE_SHAPE"){this.morphState="TREE_SHAPE",(i=(t=this.callbacks).onMorphStateChange)==null||i.call(t,"TREE_SHAPE"),this.autoShowTriggered=!1,this.replayPendingOnAssemble=!0,this.showRunning=!1;return}this.showTime=0,this.showRunning=!0,this.autoShowTriggered=!0,this.replayPendingOnAssemble=!1,this.musicBox.restartIfPlaying()}toggleMusic(){return this.musicBox.toggle()}captureCanvasDataUrl(){return this._renderPlanarLakeReflection(),this.composer.render(),this.renderer.domElement.toDataURL("image/png")}resize(){const t=this.container.clientWidth||window.innerWidth,i=this.container.clientHeight||window.innerHeight;this.viewW=t,this.viewH=i;const s=Math.min(t,i)<768;this.dpr=this.recordMode?1:Math.min(window.devicePixelRatio||1,s?1.35:1.65);const l=this.recordMode?t<i?1.78:1.38:this.dpr;this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(t,i),this.composer.setPixelRatio(this.dpr),this.composer.setSize(t,i),this.bloomPass.resolution.set(t,i);const c=Math.max(256,Math.round(t*this.dpr*.5)),f=Math.max(256,Math.round(i*this.dpr*.5));this.reflectionRT.setSize(c,f),this.trackRig.uniforms.uResolution.value.set(t*this.dpr,i*this.dpr),this.trackRig.uniforms.uHalfWidthPx.value=2.6*this.dpr,this.trackRig.uniforms.uDpr.value=this.dpr,this.stardustUniforms.uDpr.value=l,this.fairyUniforms.uDpr.value=l,this.ringUniforms.uDpr.value=l,this.trackSparkUniforms.uDpr.value=l,this.backdrop.snowUniforms.uDpr.value=l,this.backdrop.starUniforms.uDpr.value=l,this.atmosphere.motesUniforms.uDpr.value=l,this.atmosphere.wishTrailUniforms.uDpr.value=l,this.surprise.setDpr(l),this.surprise.setPortraitMode(t<i*.85),this._fitCameraToReferenceComposition(t,i)}_animate(){this.rafId=requestAnimationFrame(this.animateBound);const t=Math.min(this.clock.getDelta(),.05);this._tickFrame(t)}_tickFrame(t){var B,L;this.envTime+=t;const i=this.giftOpened?0:1;if(this.preOpenGlow+=(i-this.preOpenGlow)*(1-Math.exp(-t*3.8)),this.recordMode){const z=1.08-.08*Ce.smoothstep(this.envTime,0,5.2),D=this.skyTextCamWeight*.11,C=this.baseCamDist*(z+D),H=Math.sin(Ce.clamp(this.envTime/11.2,0,1)*Math.PI)*.095,st=this.skyTextCamWeight*(this.viewW<this.viewH?1.85:2.55),rt=(this.viewW<this.viewH?3.8:3.35)+this.skyTextCamWeight*.45;this.controls.target.set(0,this.baseTargetY+st,0),this.camera.position.set(Math.sin(H)*C,rt,Math.cos(H)*C),this.camera.lookAt(this.controls.target)}else if(this.giftOpened&&!this.userInteracted&&!this.reducedMotion){const z=1+this.skyTextCamWeight*.17;this.dollyScale+=(z-this.dollyScale)*(1-Math.exp(-t*2.1));const D=this.camera.position.distanceTo(this.controls.target),C=this.baseCamDist*this.dollyScale;D>.1&&Math.abs(D-C)>.01&&(this.tmpVecB.subVectors(this.camera.position,this.controls.target).multiplyScalar(C/D),this.camera.position.copy(this.controls.target).add(this.tmpVecB))}const s=this.skyTextCamWeight>.22;s&&this.controls.autoRotate?this.controls.autoRotate=!1:!this.isUserDragging&&this.giftOpened&&!s&&(this.userInteracted?(this.idleSinceDrag+=t,this.idleSinceDrag>2.8&&!this.controls.autoRotate&&(this.controls.autoRotate=!0)):this.showTime>be.SHOW_COMPLETE&&!this.controls.autoRotate&&(this.controls.autoRotate=!0));const l=this.morphState==="TREE_SHAPE"?1:0;if(Math.abs(this.morphProgress-l)>5e-4){const z=l>this.morphProgress?.4166666666666667:.4347826086956522,D=l>this.morphProgress?1:-1;this.morphProgress=Ce.clamp(this.morphProgress+D*t*z,0,1)}else this.morphProgress=l,this.morphState==="TREE_SHAPE"&&this.giftOpened&&!this.autoShowTriggered&&(this.autoShowTriggered=!0,this.showRunning=!0,this.replayPendingOnAssemble&&(this.showTime=0,this.openRippleFired=!1,this.grandFinaleFired=!1,this.replayPendingOnAssemble=!1,this.musicBox.restartIfPlaying()));if(this.giftOpened&&this.showRunning&&this.morphProgress>=.999&&(this.showTime+=t),this.giftOpened&&!this.openRippleFired&&this.showTime>=be.RAY_BLOOM_START&&(this.openRippleFired=!0,this._triggerLakeRipple(),this.musicBox.playApexStarBloomSfx()),!this.recordStarted&&this.giftOpened&&!this.grandFinaleFired&&this.morphState==="TREE_SHAPE"&&this.morphProgress>.96&&this.showTime>=be.GREETING_START&&(this.grandFinaleFired=!0,this.surprise.triggerGrandCelebration()),!this.recordMode){const z=1-Math.exp(-t*1.5);this.parallaxX+=((this.isUserDragging||this.interactionsPaused?0:this.parallaxTargetX)-this.parallaxX)*z,this.parallaxY+=((this.isUserDragging||this.interactionsPaused?0:this.parallaxTargetY)-this.parallaxY)*z;const D=this.reducedMotion?0:this.skyTextCamWeight*2.55;this.controls.target.set(this.parallaxX*.24,this.baseTargetY+D-this.parallaxY*.13,0),this.controls.update(t),this.camera.position.y<1.25&&(this.camera.position.y=1.25)}const c=this.showTime,f=this.morphProgress,d=this.giftOpened?_x(c):0,p=this.giftOpened?Ce.clamp((c-be.RING_SWEEP_START)/(be.RING_SWEEP_END-be.RING_SWEEP_START),0,1):0,m=this.giftOpened?Ce.smoothstep(c,be.ASCENT_START-.08,be.ASCENT_START+.15)*(1-Ce.smoothstep(c,be.ASCENT_END-.05,be.ASCENT_END+.35)):0,v=Ce.clamp((c-be.ECHO_WAVE_START)/(be.ECHO_WAVE_END-be.ECHO_WAVE_START),0,1),g=Ce.smoothstep(c,be.ECHO_WAVE_START-.04,be.ECHO_WAVE_START+.08)*(1-Ce.smoothstep(c,be.ECHO_WAVE_END-.12,be.ECHO_WAVE_END+.12));let _=0,y=0;this.wishWaveActive&&(this.wishWaveAge+=t,_=this.wishWaveAge/this.wishWaveDuration,_>=1?(this.wishWaveActive=!1,y=0):y=Math.sin(_*Math.PI));let T=0,E=0;this.rippleActive&&(this.rippleAge+=t,T=this.rippleAge/this.rippleDuration,T>=1?(this.rippleActive=!1,E=0):E=1),this.tmpVecB.set(0,this.data.sphereCenterY,0);const M=this.camera.position.distanceTo(this.tmpVecB);this.backdrop.skyUniforms.uTime.value=this.envTime,this.backdrop.starUniforms.uTime.value=this.envTime,this.backdrop.floorUniforms.uTime.value=this.envTime,this.backdrop.floorUniforms.uTreeLight.value=Math.max(d,this.preOpenGlow*.25),this.backdrop.floorUniforms.uRingLit.value=Math.max(p,this.preOpenGlow*.22),this.backdrop.floorUniforms.uMorph.value=f,this.backdrop.floorUniforms.uReflStrength.value=.85+.15*Math.max(d,this.preOpenGlow*.5),this.backdrop.floorUniforms.uRippleAge.value=T,this.backdrop.floorUniforms.uRippleActive.value=E,this.backdrop.snowUniforms.uTime.value=this.envTime,this.backdrop.snowUniforms.uTreeLight.value=Math.max(d,this.preOpenGlow*.25),this.goldFiligreeMat.uniforms.uTime.value=this.envTime,this.snowflakeMat.uniforms.uTime.value=this.envTime;const x=this.envTime*.165%1,P=(1-m)*Ce.smoothstep(d,.95,1)*Ce.smoothstep(f,.85,.98);Zo(x,this.cometPos0),Zo((x+.3333)%1,this.cometPos1),Zo((x+.6667)%1,this.cometPos2),this.goldFiligreeMat.uniforms.uComet0.value.copy(this.cometPos0),this.goldFiligreeMat.uniforms.uComet1.value.copy(this.cometPos1),this.goldFiligreeMat.uniforms.uComet2.value.copy(this.cometPos2),this.goldFiligreeMat.uniforms.uCometActive.value=P,this.snowflakeMat.uniforms.uComet0.value.copy(this.cometPos0),this.snowflakeMat.uniforms.uComet1.value.copy(this.cometPos1),this.snowflakeMat.uniforms.uComet2.value.copy(this.cometPos2),this.snowflakeMat.uniforms.uCometActive.value=P;const w=this.atmosphere.update(this.envTime,t,c,f,d,this.preOpenGlow);this.starEchoBoost=w.starEchoBoost,w.wishJustArrived&&(this.wishWaveActive=!0,this.wishWaveAge=0,this._triggerLakeRipple(),this.surprise.triggerSingleWillowFirework(),this.musicBox.playWishArriveSfx());const b=this.surprise.update(this.envTime,t,c,f,this.giftOpened,this.camera.position);this.skyTextCamWeight=b.skyTextCameraWeight,this.recordMode||(b.burstFired&&this.musicBox.playFireworkBurstSfx(b.burstPan),b.textBurstFired&&this.musicBox.playGrandTextFireworkSfx()),this.backdrop.skyUniforms.uFlashPos.value.copy(b.flashPos),this.backdrop.skyUniforms.uFlashColor.value.copy(b.flashColor),this.backdrop.skyUniforms.uFlashIntensity.value=b.flashIntensity,this.backdrop.floorUniforms.uFlashPos.value.copy(b.flashPos),this.backdrop.floorUniforms.uFlashColor.value.copy(b.flashColor),this.backdrop.floorUniforms.uFlashIntensity.value=b.flashIntensity;const W=this.giftOpened&&this.morphState==="TREE_SHAPE"&&f>.95&&c>=be.GREETING_START&&!b.skyTextActive;W!==this.greetingVisible&&(this.greetingVisible=W,(L=(B=this.callbacks).onGreetingVisibleChange)==null||L.call(B,W)),this.stardustUniforms.uTime.value=this.envTime,this.stardustUniforms.uMorph.value=f,this.stardustUniforms.uHead.value=d,this.stardustUniforms.uShowTime.value=c,this.stardustUniforms.uEchoProg.value=v,this.stardustUniforms.uEchoActive.value=g,this.stardustUniforms.uWishProg.value=_,this.stardustUniforms.uWishActive.value=y,this.stardustUniforms.uPreOpenGlow.value=this.preOpenGlow,this.stardustUniforms.uFocusDepth.value=Math.max(5,M-1.4),this.fairyUniforms.uTime.value=this.envTime,this.fairyUniforms.uMorph.value=f,this.fairyUniforms.uHead.value=d,this.fairyUniforms.uWishProg.value=_,this.fairyUniforms.uWishActive.value=y,this.fairyUniforms.uPreOpenGlow.value=this.preOpenGlow,this.ringUniforms.uTime.value=this.envTime,this.ringUniforms.uMorph.value=f,this.ringUniforms.uRingProg.value=Math.max(p,this.preOpenGlow*.25),this.trackSparkUniforms.uTime.value=this.envTime,this.trackSparkUniforms.uMorph.value=f,this.trackSparkUniforms.uHead.value=d,this.trackRig.uniforms.uTime.value=this.envTime,this.trackRig.uniforms.uHead.value=d,this.trackRig.uniforms.uHeadGlow.value=m,this.trackRig.uniforms.uAmbientFlow.value=x,this.trackRig.uniforms.uMorphVis.value=Ce.smoothstep(f,.78,.98)*(this.giftOpened?1:0),this._updateOrnamentsAndStar(),this._renderPlanarLakeReflection(),this.composer.render()}_registerDebugHook(){window.__ARIX_DEBUG__={openGiftInstant:(t=6.5)=>{var i,s;this.giftOpened=!0,this.preOpenGlow=0,this.dollyScale=1,this.morphState="TREE_SHAPE",this.morphProgress=1,this.showTime=t,this.showRunning=!0,this.autoShowTriggered=!0,this.openRippleFired=!0,this._fitCameraToReferenceComposition(this.viewW,this.viewH),(s=(i=this.callbacks).onMorphStateChange)==null||s.call(i,"TREE_SHAPE")},setShowTime:t=>{var i,s;this.giftOpened=!0,this.preOpenGlow=0,this.morphState="TREE_SHAPE",this.morphProgress=1,this.showTime=t,this.showRunning=!0,this.autoShowTriggered=!0,(s=(i=this.callbacks).onMorphStateChange)==null||s.call(i,"TREE_SHAPE")},setMorphState:(t,i=!1)=>{this.setMorphState(t,i)},setBloomEnabled:t=>{this.bloomPass.enabled=t},setCameraAngle:(t,i=82)=>{this.userInteracted=!0,this.controls.autoRotate=!1,this.idleSinceDrag=0;const s=this.controls.target,l=this.camera.position.distanceTo(s),c=Ce.degToRad(t),f=Ce.degToRad(i);this.camera.position.set(s.x+l*Math.sin(f)*Math.sin(c),s.y+l*Math.cos(f),s.z+l*Math.sin(f)*Math.cos(c)),this.controls.update()},triggerWishDemo:()=>this.atmosphere.launchWishStar(new I(-4.2,3.8,2)),triggerMeteorDemo:()=>this.surprise.launchInteractiveMeteor(new I(-8,14.8,0)),triggerGiftBoxDemo:()=>this._openCrystalGiftBox(),triggerGiantSkyTextDemo:()=>this.surprise.triggerGiantSkyTextDemo(),getInfo:()=>({giftOpened:this.giftOpened,morphState:this.morphState,morphProgress:this.morphProgress,showTime:this.showTime,totalParticles:this.data.stardust.count+this.data.fairyLights.count+this.data.baseRing.count+this.data.trackSparks.count+this.backdrop.particleCount+120,ornamentCount:this.data.ornaments.length})}}dispose(){cancelAnimationFrame(this.rafId),this.giftCardTimerId!==null&&(window.clearTimeout(this.giftCardTimerId),this.giftCardTimerId=null),window.removeEventListener("resize",this.onResizeBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerleave",this.onPointerLeaveBound),this.renderer.domElement.removeEventListener("pointerdown",this.onCanvasDownBound),this.renderer.domElement.removeEventListener("pointerup",this.onCanvasUpBound),this.musicBox.dispose(),this.controls.removeEventListener("start",this.onDragStartBound),this.controls.removeEventListener("end",this.onDragEndBound),this.controls.dispose();const t=new Set,i=new Set;this.scene.traverse(s=>{if(s instanceof ko&&s.dispose(),"geometry"in s&&s.geometry instanceof ln&&t.add(s.geometry),"material"in s&&s.material)if(Array.isArray(s.material))for(const l of s.material)i.add(l);else s.material instanceof Gr&&i.add(s.material)}),t.forEach(s=>s.dispose()),i.forEach(s=>s.dispose());for(const s of this.composer.passes)typeof s.dispose=="function"&&s.dispose();this.reflectionRT.dispose(),this.envRT.dispose(),this.composer.dispose(),this.renderer.dispose(),this.renderer.domElement.parentNode===this.container&&this.container.removeChild(this.renderer.domElement),delete window.__ARIX_DEBUG__,delete window.__RECORD_STEP__}}const Mc={to:"",message:`愿这个冬夜的每一片雪花，
都带着温柔的星光落向你。
平安喜乐，万事胜意。`,from:"",surprise:"",isCustom:!1},d3=`愿你在这个落雪的极光冬夜里，
被温柔的星光与爱意紧紧包围。
圣诞快乐，愿往后岁岁常欢愉，万事皆胜意。`,Nh=24,vS=240,_S=180;function js(r,t,i){if(typeof r!="string")return"";let s=r.replace(/\r\n?/g,`
`);return i?s=s.trim():s=s.replace(/\n+/g," ").trim(),Array.from(s).slice(0,t).join("")}function p3(r){let t="";for(let i=0;i<r.length;i++)t+=String.fromCharCode(r[i]);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function m3(r){const t=r.replace(/-/g,"+").replace(/_/g,"/")+"===".slice((r.length+3)%4),i=atob(t),s=new Uint8Array(i.length);for(let l=0;l<i.length;l++)s[l]=i.charCodeAt(l);return s}function yS(r){const t={t:js(r.to,Nh,!1),m:js(r.message,vS,!0),f:js(r.from,Nh,!1)},i=js(r.surprise??"",_S,!0);i&&(t.s=i);const s=JSON.stringify(t),l=new TextEncoder().encode(s);return`#gift=${p3(l)}`}function Ex(r=window.location.hash){try{const t=r.match(/gift=([A-Za-z0-9_-]+)/);if(!t)return{...Mc};const i=m3(t[1]),s=new TextDecoder().decode(i),l=JSON.parse(s),c=js(l.t,Nh,!1),f=js(l.m,vS,!0)||Mc.message,d=js(l.f,Nh,!1),p=js(l.s,_S,!0);return{to:c,message:f,from:d,surprise:p,isCustom:!!(c||d||l.m||p)}}catch{return{...Mc}}}function g3(r){return`${`${window.location.origin}${window.location.pathname}`}${yS(r)}`}function v3(){const r=window.location.hostname;return window.location.protocol==="file:"||r==="localhost"||r==="127.0.0.1"||r==="[::1]"}async function _3(r,t){return new Promise(i=>{const s=new Image;s.onload=()=>{try{const l=s.naturalWidth||1200,c=s.naturalHeight||900,f=document.createElement("canvas");f.width=l,f.height=c;const d=f.getContext("2d");if(!d){i(!1);return}d.drawImage(s,0,0,l,c);const p=d.createLinearGradient(0,c*.72,0,c);p.addColorStop(0,"rgba(5, 8, 24, 0)"),p.addColorStop(.55,"rgba(5, 8, 24, 0.36)"),p.addColorStop(1,"rgba(5, 8, 24, 0.72)"),d.fillStyle=p,d.fillRect(0,c*.72,l,c*.28);const m=Math.round(Math.min(l,c)*.028);d.strokeStyle="rgba(255, 222, 236, 0.24)",d.lineWidth=Math.max(1,Math.round(l/900)),d.strokeRect(m,m,l-m*2,c-m*2);const v=l*.5;d.textAlign="center",d.textBaseline="middle";const g=Math.round(Math.min(l*.056,c*.072)),_=c*.855;if(t.to){const b=Math.max(14,Math.round(g*.34));d.font=`400 ${b}px "Noto Serif SC", "Songti SC", "Georgia", serif`,d.fillStyle="rgba(255, 232, 214, 0.88)",d.fillText(`✦  For ${t.to}  ✦`,v,_-g*.76)}d.save(),d.font=`400 ${g}px "Great Vibes", "French Script MT", "Vivaldi", "Gabriola", "Georgia", serif`;const y=d.createLinearGradient(v-l*.22,_,v+l*.22,_);y.addColorStop(0,"#fff7fb"),y.addColorStop(.28,"#ffd2e7"),y.addColorStop(.52,"#fae2ba"),y.addColorStop(.76,"#ffc8e2"),y.addColorStop(1,"#fff7fb"),d.shadowColor="rgba(255, 174, 216, 0.45)",d.shadowBlur=Math.round(g*.34),d.fillStyle=y,d.fillText("Merry Christmas",v,_),d.restore();const T=t.message.split(`
`).map(b=>b.trim()).filter(Boolean).slice(0,2),E=Math.max(13,Math.round(g*.28));d.font=`400 ${E}px "Noto Serif SC", "PingFang SC", "Microsoft YaHei", sans-serif`,d.fillStyle="rgba(246, 236, 248, 0.84)";let M=_+g*.72;for(const b of T)d.fillText(b,v,M,l*.78),M+=E*1.48;t.from&&(d.font=`400 ${Math.max(12,Math.round(E*.92))}px "Noto Serif SC", "Georgia", serif`,d.fillStyle="rgba(255, 224, 200, 0.78)",d.fillText(`— ${t.from}`,v,Math.min(c-m-E*1.1,M+E*.2)));const x=f.toDataURL("image/png"),P=document.createElement("a"),w=t.to?`-${t.to.replace(/[\\/:*?"<>|]/g,"")}`:"";P.download=`Merry-Christmas${w}.png`,P.href=x,document.body.appendChild(P),P.click(),document.body.removeChild(P),i(!0)}catch{i(!1)}},s.onerror=()=>i(!1),s.src=r})}function y3(){const r=dn.useRef(null),t=dn.useRef(null),i=typeof window<"u"&&new URLSearchParams(window.location.search).get("record")==="1",[s,l]=dn.useState(()=>Ex()),[c,f]=dn.useState(i),[d,p]=dn.useState(!1),[m,v]=dn.useState("TREE_SHAPE"),[g,_]=dn.useState(!1),[y,T]=dn.useState(!1),[E,M]=dn.useState("none"),[x,P]=dn.useState(!1),[w,b]=dn.useState(""),[W,B]=dn.useState(""),[L,z]=dn.useState(""),[D,C]=dn.useState(""),[H,st]=dn.useState(""),[rt,pt]=dn.useState(""),[ft,X]=dn.useState(""),[nt,Z]=dn.useState(!1),G=dn.useRef(null),$=dn.useRef(null),_t=dn.useCallback((Bt,Gt=2300)=>{b(Bt),$.current!==null&&window.clearTimeout($.current),$.current=window.setTimeout(()=>b(""),Gt)},[]),wt=dn.useCallback(()=>{P(!1),G.current!==null&&window.clearTimeout(G.current),G.current=window.setTimeout(()=>{P(!0)},4500)},[]);dn.useEffect(()=>{const Bt=r.current;if(!Bt)return;const Gt=new f3(Bt,{onMorphStateChange:zt=>v(zt),onGreetingVisibleChange:zt=>_(zt),onMusicStateChange:zt=>T(zt),onWishLaunched:()=>_t("星愿已飞向树顶 ✦",2200),onMeteorLaunched:()=>_t("流星与香槟星雨已为你点亮 ✦",2100),onGiftBoxOpened:()=>{M("surprise")}},i,i);t.current=Gt;const re=()=>{const zt=Ex();l(zt)};return window.addEventListener("hashchange",re),()=>{window.removeEventListener("hashchange",re),G.current!==null&&window.clearTimeout(G.current),$.current!==null&&window.clearTimeout($.current),Gt.dispose(),t.current=null}},[_t]),dn.useEffect(()=>{var Bt;(Bt=t.current)==null||Bt.setInteractionsPaused(E!=="none"||!c)},[E,c]),dn.useEffect(()=>{if(!c)return;wt();const Bt=()=>wt();return window.addEventListener("pointermove",Bt,{passive:!0}),window.addEventListener("pointerdown",Bt,{passive:!0}),()=>{window.removeEventListener("pointermove",Bt),window.removeEventListener("pointerdown",Bt)}},[c,wt]);const It=()=>{var Gt;if(d||c)return;p(!0);const Bt=((Gt=t.current)==null?void 0:Gt.openGift(!0))??!1;T(Bt),window.setTimeout(()=>{f(!0),p(!1)},460)},U=()=>{var Bt;return(Bt=t.current)==null?void 0:Bt.setMorphState("TREE_SHAPE")},Y=()=>{var Bt;return(Bt=t.current)==null?void 0:Bt.setMorphState("SCATTERED")},ht=()=>{var Bt;return(Bt=t.current)==null?void 0:Bt.replayLightShow()},ct=()=>{var Gt;const Bt=((Gt=t.current)==null?void 0:Gt.toggleMusic())??!1;T(Bt)},yt=()=>{M("card")},Rt=()=>{B(""),z(""),C(""),st(""),pt(""),X(""),M("studio")},dt=()=>{var Gt,re;const Bt={to:W.trim(),message:L.trim()||Mc.message,from:D.trim(),surprise:H.trim(),isCustom:!!(W.trim()||L.trim()||D.trim()||H.trim())};l(Bt),Bt.isCustom&&window.history.replaceState(null,"",yS(Bt)),M("none"),f(!1),_(!1),(Gt=t.current)==null||Gt.resetToSealedGift(),(re=t.current)==null||re.setInteractionsPaused(!0)},gt=async()=>{const Bt={to:W.trim(),message:L.trim()||Mc.message,from:D.trim(),surprise:H.trim()},Gt=g3(Bt);pt(Gt);try{await navigator.clipboard.writeText(Gt),X("专属礼物链接已复制，可直接发给 TA ✦")}catch{X("已生成专属链接，请长按下方输入框手动复制")}},Nt=async()=>{if(!t.current||nt)return;Z(!0);const Bt=t.current.captureCanvasDataUrl(),Gt=await _3(Bt,s);Z(!1),_t(Gt?"无水印纪念明信片已保存 ✦":"明信片导出未完成，请重试",2600)},pe=v3(),Q=s.message.split(`
`).map(Bt=>Bt.trim()).filter(Boolean)[0]??"";return Ot.jsxs("div",{className:"stage-root",children:[Ot.jsx("div",{ref:r,className:"canvas-stage","aria-label":"Aurora Frozen Lake Sakura Pink Christmas Tree"}),!i&&!c&&Ot.jsx("div",{className:`gift-seal-overlay ${d?"bursting":""}`,role:"dialog","aria-modal":"true","aria-label":"拆开圣诞礼物",children:Ot.jsxs("div",{className:"seal-card",children:[Ot.jsx("div",{className:"seal-recipient",children:s.to?`For ${s.to}`:"A Winter Gift For You"}),Ot.jsxs("button",{type:"button",className:"seal-medallion",onClick:It,"aria-label":"轻触开启圣诞树礼物",children:[Ot.jsx("span",{className:"seal-ring seal-ring-outer","aria-hidden":"true"}),Ot.jsx("span",{className:"seal-ring seal-ring-inner","aria-hidden":"true"}),Ot.jsx("span",{className:"seal-diamond","aria-hidden":"true",children:"◇"}),Ot.jsx("span",{className:"seal-cta",children:"轻触开启"})]}),Ot.jsx("div",{className:"seal-subtext",children:"A little winter wish"})]})}),Ot.jsxs("div",{className:`holiday-greeting ${!i&&c&&g&&E==="none"?"visible":""}`,"aria-hidden":i||!c||!g||E!=="none",children:[s.to&&Ot.jsxs("div",{className:"greeting-for",children:[Ot.jsx("span",{className:"greeting-line"}),Ot.jsxs("span",{className:"greeting-for-name",children:["For ",s.to]}),Ot.jsx("span",{className:"greeting-line"})]}),!s.to&&Ot.jsxs("div",{className:"greeting-ornament",children:[Ot.jsx("span",{className:"greeting-line"}),Ot.jsx("span",{className:"greeting-star",children:"✦"}),Ot.jsx("span",{className:"greeting-line"})]}),Ot.jsx("div",{className:"greeting-script",children:"Merry Christmas"}),s.isCustom&&Q&&Ot.jsx("div",{className:"greeting-whisper",children:Q})]}),w&&Ot.jsx("div",{className:"wish-toast",role:"status","aria-live":"polite",children:w}),!i&&c&&Ot.jsxs("div",{className:`minimal-controls ${x&&E==="none"?"idle":""}`,role:"group","aria-label":"Tree Controls",onMouseEnter:wt,children:[Ot.jsx("button",{type:"button",className:`ctrl-btn ${m==="TREE_SHAPE"?"active":""}`,onClick:U,children:"聚合"}),Ot.jsx("button",{type:"button",className:`ctrl-btn ${m==="SCATTERED"?"active":""}`,onClick:Y,children:"散开"}),Ot.jsx("button",{type:"button",className:"ctrl-btn",onClick:ht,children:"重播"}),Ot.jsx("span",{className:"ctrl-divider","aria-hidden":"true"}),Ot.jsx("button",{type:"button",className:`ctrl-btn ctrl-icon ${E!=="none"?"active":""}`,onClick:yt,"aria-label":"打开圣诞贺卡与送礼定制",title:"圣诞贺卡 / 定制礼物",children:Ot.jsxs("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[Ot.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),Ot.jsx("path",{d:"M3 7l9 6 9-6"})]})}),Ot.jsxs("button",{type:"button",className:`ctrl-btn ctrl-icon ctrl-music ${y?"active":""}`,onClick:ct,"aria-label":y?"关闭圣诞音乐":"开启圣诞音乐",title:y?"圣诞音乐：已开启":"圣诞音乐：已静音",children:[Ot.jsxs("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[Ot.jsx("path",{d:"M9 18V5l12-2v13"}),Ot.jsx("circle",{cx:"6",cy:"18",r:"3"}),Ot.jsx("circle",{cx:"18",cy:"16",r:"3"}),!y&&Ot.jsx("line",{x1:"3",y1:"3",x2:"21",y2:"21",strokeOpacity:"0.65"})]}),Ot.jsx("span",{className:`music-dot ${y?"on":""}`,"aria-hidden":"true"})]})]}),E==="card"&&Ot.jsx("div",{className:"gift-modal-backdrop",onClick:()=>M("none"),role:"dialog","aria-modal":"true","aria-label":"冬夜圣诞贺卡",children:Ot.jsxs("div",{className:"gift-modal-card",onClick:Bt=>Bt.stopPropagation(),children:[Ot.jsx("button",{type:"button",className:"modal-close",onClick:()=>M("none"),"aria-label":"关闭贺卡",children:"✕"}),Ot.jsx("div",{className:"letter-eyebrow",children:"✦ WINTER KEEPSAKE ✦"}),Ot.jsx("h2",{className:"letter-to",children:s.to?`For ${s.to}`:"Merry Christmas"}),Ot.jsx("div",{className:"letter-body",children:s.message}),s.from&&Ot.jsxs("div",{className:"letter-from",children:["— ",s.from]}),Ot.jsx("div",{className:"letter-hint",children:"点击任意空白夜空绽放流星与香槟冷烟花 · 点树身放飞许愿星 · 点树下水晶礼盒拆惊喜"}),Ot.jsxs("div",{className:"letter-actions",children:[Ot.jsx("button",{type:"button",className:"luxury-btn primary",onClick:Nt,disabled:nt,children:nt?"正在合成明信片…":"保存纪念明信片"}),Ot.jsx("button",{type:"button",className:"luxury-btn ghost",onClick:()=>M("none"),children:"继续赏雪"})]}),Ot.jsx("button",{type:"button",className:"studio-entry-link",onClick:Rt,children:"我也想定制一份送给 TA →"})]})}),E==="studio"&&Ot.jsx("div",{className:"gift-modal-backdrop",onClick:()=>M("none"),role:"dialog","aria-modal":"true","aria-label":"定制专属圣诞树礼物",children:Ot.jsxs("div",{className:"gift-modal-card studio-card",onClick:Bt=>Bt.stopPropagation(),children:[Ot.jsx("button",{type:"button",className:"modal-close",onClick:()=>M("none"),"aria-label":"关闭定制窗口",children:"✕"}),Ot.jsx("div",{className:"letter-eyebrow",children:"✦ CREATE A GIFT ✦"}),Ot.jsx("h2",{className:"letter-to",children:"定制一份极光雪夜礼物"}),Ot.jsxs("div",{className:"studio-form",children:[Ot.jsxs("label",{className:"studio-field",children:[Ot.jsx("span",{children:"收礼人"}),Ot.jsx("input",{type:"text",maxLength:24,placeholder:"例如：小满",value:W,onChange:Bt=>B(Bt.target.value)})]}),Ot.jsxs("label",{className:"studio-field",children:[Ot.jsx("span",{children:"想对 TA 说的话"}),Ot.jsx("textarea",{rows:4,maxLength:240,placeholder:`愿你每一个平凡的冬夜，
都有喜欢的人和温暖的光。`,value:L,onChange:Bt=>z(Bt.target.value)})]}),Ot.jsxs("label",{className:"studio-field",children:[Ot.jsx("span",{children:"礼盒里的专属祝福（选填）"}),Ot.jsx("textarea",{rows:2,maxLength:180,placeholder:"点开树下冰湖水晶礼盒时会温柔展开的特别祝福语",value:H,onChange:Bt=>st(Bt.target.value)})]}),Ot.jsxs("label",{className:"studio-field",children:[Ot.jsx("span",{children:"署名"}),Ot.jsx("input",{type:"text",maxLength:24,placeholder:"例如：阿远（选填）",value:D,onChange:Bt=>C(Bt.target.value)})]})]}),Ot.jsxs("div",{className:"letter-actions",children:[Ot.jsx("button",{type:"button",className:"luxury-btn ghost",onClick:dt,children:"预览开礼效果"}),Ot.jsx("button",{type:"button",className:"luxury-btn primary",onClick:gt,children:"复制专属链接"})]}),rt&&Ot.jsxs("div",{className:"share-result",children:[Ot.jsx("div",{className:"share-status",children:ft}),Ot.jsx("input",{type:"text",readOnly:!0,className:"share-url-input",value:rt,onFocus:Bt=>Bt.currentTarget.select(),"aria-label":"专属礼物链接"}),Ot.jsxs("div",{className:"share-note",children:["祝福内容仅编码在链接片段中，获得链接的人均可查看。",pe?" 当前为本机预览地址，发给远方朋友前请先部署到公网静态页面。":""]})]}),Ot.jsx("button",{type:"button",className:"studio-entry-link",onClick:()=>M("card"),children:"← 返回当前贺卡"})]})}),E==="surprise"&&Ot.jsx("div",{className:"gift-modal-backdrop",onClick:()=>M("none"),role:"dialog","aria-modal":"true","aria-label":"圣诞礼盒祝福",children:Ot.jsxs("div",{className:"gift-modal-card surprise-card",onClick:Bt=>Bt.stopPropagation(),children:[Ot.jsx("button",{type:"button",className:"modal-close",onClick:()=>M("none"),"aria-label":"关闭祝福卡片",children:"✕"}),Ot.jsx("div",{className:"surprise-badge","aria-hidden":"true",children:"✦"}),Ot.jsx("div",{className:"letter-eyebrow",children:"✦ CHRISTMAS BLESSING ✦"}),Ot.jsx("h2",{className:"letter-to",children:s.to?`致 ${s.to} 的圣诞祝福`:"Merry Christmas"}),Ot.jsx("div",{className:"surprise-ticket",children:s.surprise||d3}),s.from&&Ot.jsxs("div",{className:"letter-from",children:["— ",s.from]}),Ot.jsxs("div",{className:"letter-actions",children:[Ot.jsx("button",{type:"button",className:"luxury-btn primary",onClick:()=>M("none"),children:"收下这份祝福"}),Ot.jsx("button",{type:"button",className:"luxury-btn ghost",onClick:yt,children:"查看完整贺卡"})]})]})})]})}rT.createRoot(document.getElementById("root")).render(Ot.jsx(dn.StrictMode,{children:Ot.jsx(y3,{})}));
