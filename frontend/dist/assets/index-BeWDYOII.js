(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))c(f);new MutationObserver(f=>{for(const m of f)if(m.type==="childList")for(const g of m.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&c(g)}).observe(document,{childList:!0,subtree:!0});function s(f){const m={};return f.integrity&&(m.integrity=f.integrity),f.referrerPolicy&&(m.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?m.credentials="include":f.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function c(f){if(f.ep)return;f.ep=!0;const m=s(f);fetch(f.href,m)}})();function tp(l){return l&&l.__esModule&&Object.prototype.hasOwnProperty.call(l,"default")?l.default:l}var xu={exports:{}},Ii={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var u0;function g1(){if(u0)return Ii;u0=1;var l=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function s(c,f,m){var g=null;if(m!==void 0&&(g=""+m),f.key!==void 0&&(g=""+f.key),"key"in f){m={};for(var x in f)x!=="key"&&(m[x]=f[x])}else m=f;return f=m.ref,{$$typeof:l,type:c,key:g,ref:f!==void 0?f:null,props:m}}return Ii.Fragment=r,Ii.jsx=s,Ii.jsxs=s,Ii}var f0;function y1(){return f0||(f0=1,xu.exports=g1()),xu.exports}var u=y1(),bu={exports:{}},Re={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var d0;function v1(){if(d0)return Re;d0=1;var l=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),m=Symbol.for("react.consumer"),g=Symbol.for("react.context"),x=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),C=Symbol.iterator;function z(w){return w===null||typeof w!="object"?null:(w=C&&w[C]||w["@@iterator"],typeof w=="function"?w:null)}var Y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},B=Object.assign,D={};function H(w,k,J){this.props=w,this.context=k,this.refs=D,this.updater=J||Y}H.prototype.isReactComponent={},H.prototype.setState=function(w,k){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,k,"setState")},H.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function N(){}N.prototype=H.prototype;function K(w,k,J){this.props=w,this.context=k,this.refs=D,this.updater=J||Y}var Q=K.prototype=new N;Q.constructor=K,B(Q,H.prototype),Q.isPureReactComponent=!0;var ae=Array.isArray,G={H:null,A:null,T:null,S:null,V:null},I=Object.prototype.hasOwnProperty;function X(w,k,J,P,se,xe){return J=xe.ref,{$$typeof:l,type:w,key:k,ref:J!==void 0?J:null,props:xe}}function Ee(w,k){return X(w.type,k,void 0,void 0,void 0,w.props)}function re(w){return typeof w=="object"&&w!==null&&w.$$typeof===l}function Te(w){var k={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(J){return k[J]})}var ce=/\/+/g;function fe(w,k){return typeof w=="object"&&w!==null&&w.key!=null?Te(""+w.key):k.toString(36)}function _e(){}function Se(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(_e,_e):(w.status="pending",w.then(function(k){w.status==="pending"&&(w.status="fulfilled",w.value=k)},function(k){w.status==="pending"&&(w.status="rejected",w.reason=k)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function He(w,k,J,P,se){var xe=typeof w;(xe==="undefined"||xe==="boolean")&&(w=null);var ue=!1;if(w===null)ue=!0;else switch(xe){case"bigint":case"string":case"number":ue=!0;break;case"object":switch(w.$$typeof){case l:case r:ue=!0;break;case y:return ue=w._init,He(ue(w._payload),k,J,P,se)}}if(ue)return se=se(w),ue=P===""?"."+fe(w,0):P,ae(se)?(J="",ue!=null&&(J=ue.replace(ce,"$&/")+"/"),He(se,k,J,"",function(et){return et})):se!=null&&(re(se)&&(se=Ee(se,J+(se.key==null||w&&w.key===se.key?"":(""+se.key).replace(ce,"$&/")+"/")+ue)),k.push(se)),1;ue=0;var Pe=P===""?".":P+":";if(ae(w))for(var we=0;we<w.length;we++)P=w[we],xe=Pe+fe(P,we),ue+=He(P,k,J,xe,se);else if(we=z(w),typeof we=="function")for(w=we.call(w),we=0;!(P=w.next()).done;)P=P.value,xe=Pe+fe(P,we++),ue+=He(P,k,J,xe,se);else if(xe==="object"){if(typeof w.then=="function")return He(Se(w),k,J,P,se);throw k=String(w),Error("Objects are not valid as a React child (found: "+(k==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":k)+"). If you meant to render a collection of children, use an array instead.")}return ue}function M(w,k,J){if(w==null)return w;var P=[],se=0;return He(w,P,"","",function(xe){return k.call(J,xe,se++)}),P}function Z(w){if(w._status===-1){var k=w._result;k=k(),k.then(function(J){(w._status===0||w._status===-1)&&(w._status=1,w._result=J)},function(J){(w._status===0||w._status===-1)&&(w._status=2,w._result=J)}),w._status===-1&&(w._status=0,w._result=k)}if(w._status===1)return w._result.default;throw w._result}var oe=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var k=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(k))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function ne(){}return Re.Children={map:M,forEach:function(w,k,J){M(w,function(){k.apply(this,arguments)},J)},count:function(w){var k=0;return M(w,function(){k++}),k},toArray:function(w){return M(w,function(k){return k})||[]},only:function(w){if(!re(w))throw Error("React.Children.only expected to receive a single React element child.");return w}},Re.Component=H,Re.Fragment=s,Re.Profiler=f,Re.PureComponent=K,Re.StrictMode=c,Re.Suspense=v,Re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=G,Re.__COMPILER_RUNTIME={__proto__:null,c:function(w){return G.H.useMemoCache(w)}},Re.cache=function(w){return function(){return w.apply(null,arguments)}},Re.cloneElement=function(w,k,J){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var P=B({},w.props),se=w.key,xe=void 0;if(k!=null)for(ue in k.ref!==void 0&&(xe=void 0),k.key!==void 0&&(se=""+k.key),k)!I.call(k,ue)||ue==="key"||ue==="__self"||ue==="__source"||ue==="ref"&&k.ref===void 0||(P[ue]=k[ue]);var ue=arguments.length-2;if(ue===1)P.children=J;else if(1<ue){for(var Pe=Array(ue),we=0;we<ue;we++)Pe[we]=arguments[we+2];P.children=Pe}return X(w.type,se,void 0,void 0,xe,P)},Re.createContext=function(w){return w={$$typeof:g,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:m,_context:w},w},Re.createElement=function(w,k,J){var P,se={},xe=null;if(k!=null)for(P in k.key!==void 0&&(xe=""+k.key),k)I.call(k,P)&&P!=="key"&&P!=="__self"&&P!=="__source"&&(se[P]=k[P]);var ue=arguments.length-2;if(ue===1)se.children=J;else if(1<ue){for(var Pe=Array(ue),we=0;we<ue;we++)Pe[we]=arguments[we+2];se.children=Pe}if(w&&w.defaultProps)for(P in ue=w.defaultProps,ue)se[P]===void 0&&(se[P]=ue[P]);return X(w,xe,void 0,void 0,null,se)},Re.createRef=function(){return{current:null}},Re.forwardRef=function(w){return{$$typeof:x,render:w}},Re.isValidElement=re,Re.lazy=function(w){return{$$typeof:y,_payload:{_status:-1,_result:w},_init:Z}},Re.memo=function(w,k){return{$$typeof:p,type:w,compare:k===void 0?null:k}},Re.startTransition=function(w){var k=G.T,J={};G.T=J;try{var P=w(),se=G.S;se!==null&&se(J,P),typeof P=="object"&&P!==null&&typeof P.then=="function"&&P.then(ne,oe)}catch(xe){oe(xe)}finally{G.T=k}},Re.unstable_useCacheRefresh=function(){return G.H.useCacheRefresh()},Re.use=function(w){return G.H.use(w)},Re.useActionState=function(w,k,J){return G.H.useActionState(w,k,J)},Re.useCallback=function(w,k){return G.H.useCallback(w,k)},Re.useContext=function(w){return G.H.useContext(w)},Re.useDebugValue=function(){},Re.useDeferredValue=function(w,k){return G.H.useDeferredValue(w,k)},Re.useEffect=function(w,k,J){var P=G.H;if(typeof J=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return P.useEffect(w,k)},Re.useId=function(){return G.H.useId()},Re.useImperativeHandle=function(w,k,J){return G.H.useImperativeHandle(w,k,J)},Re.useInsertionEffect=function(w,k){return G.H.useInsertionEffect(w,k)},Re.useLayoutEffect=function(w,k){return G.H.useLayoutEffect(w,k)},Re.useMemo=function(w,k){return G.H.useMemo(w,k)},Re.useOptimistic=function(w,k){return G.H.useOptimistic(w,k)},Re.useReducer=function(w,k,J){return G.H.useReducer(w,k,J)},Re.useRef=function(w){return G.H.useRef(w)},Re.useState=function(w){return G.H.useState(w)},Re.useSyncExternalStore=function(w,k,J){return G.H.useSyncExternalStore(w,k,J)},Re.useTransition=function(){return G.H.useTransition()},Re.version="19.1.1",Re}var m0;function ef(){return m0||(m0=1,bu.exports=v1()),bu.exports}var S=ef();const Gl=tp(S);var Su={exports:{}},Pi={},wu={exports:{}},_u={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h0;function x1(){return h0||(h0=1,function(l){function r(M,Z){var oe=M.length;M.push(Z);e:for(;0<oe;){var ne=oe-1>>>1,w=M[ne];if(0<f(w,Z))M[ne]=Z,M[oe]=w,oe=ne;else break e}}function s(M){return M.length===0?null:M[0]}function c(M){if(M.length===0)return null;var Z=M[0],oe=M.pop();if(oe!==Z){M[0]=oe;e:for(var ne=0,w=M.length,k=w>>>1;ne<k;){var J=2*(ne+1)-1,P=M[J],se=J+1,xe=M[se];if(0>f(P,oe))se<w&&0>f(xe,P)?(M[ne]=xe,M[se]=oe,ne=se):(M[ne]=P,M[J]=oe,ne=J);else if(se<w&&0>f(xe,oe))M[ne]=xe,M[se]=oe,ne=se;else break e}}return Z}function f(M,Z){var oe=M.sortIndex-Z.sortIndex;return oe!==0?oe:M.id-Z.id}if(l.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var m=performance;l.unstable_now=function(){return m.now()}}else{var g=Date,x=g.now();l.unstable_now=function(){return g.now()-x}}var v=[],p=[],y=1,C=null,z=3,Y=!1,B=!1,D=!1,H=!1,N=typeof setTimeout=="function"?setTimeout:null,K=typeof clearTimeout=="function"?clearTimeout:null,Q=typeof setImmediate<"u"?setImmediate:null;function ae(M){for(var Z=s(p);Z!==null;){if(Z.callback===null)c(p);else if(Z.startTime<=M)c(p),Z.sortIndex=Z.expirationTime,r(v,Z);else break;Z=s(p)}}function G(M){if(D=!1,ae(M),!B)if(s(v)!==null)B=!0,I||(I=!0,fe());else{var Z=s(p);Z!==null&&He(G,Z.startTime-M)}}var I=!1,X=-1,Ee=5,re=-1;function Te(){return H?!0:!(l.unstable_now()-re<Ee)}function ce(){if(H=!1,I){var M=l.unstable_now();re=M;var Z=!0;try{e:{B=!1,D&&(D=!1,K(X),X=-1),Y=!0;var oe=z;try{t:{for(ae(M),C=s(v);C!==null&&!(C.expirationTime>M&&Te());){var ne=C.callback;if(typeof ne=="function"){C.callback=null,z=C.priorityLevel;var w=ne(C.expirationTime<=M);if(M=l.unstable_now(),typeof w=="function"){C.callback=w,ae(M),Z=!0;break t}C===s(v)&&c(v),ae(M)}else c(v);C=s(v)}if(C!==null)Z=!0;else{var k=s(p);k!==null&&He(G,k.startTime-M),Z=!1}}break e}finally{C=null,z=oe,Y=!1}Z=void 0}}finally{Z?fe():I=!1}}}var fe;if(typeof Q=="function")fe=function(){Q(ce)};else if(typeof MessageChannel<"u"){var _e=new MessageChannel,Se=_e.port2;_e.port1.onmessage=ce,fe=function(){Se.postMessage(null)}}else fe=function(){N(ce,0)};function He(M,Z){X=N(function(){M(l.unstable_now())},Z)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(M){M.callback=null},l.unstable_forceFrameRate=function(M){0>M||125<M?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ee=0<M?Math.floor(1e3/M):5},l.unstable_getCurrentPriorityLevel=function(){return z},l.unstable_next=function(M){switch(z){case 1:case 2:case 3:var Z=3;break;default:Z=z}var oe=z;z=Z;try{return M()}finally{z=oe}},l.unstable_requestPaint=function(){H=!0},l.unstable_runWithPriority=function(M,Z){switch(M){case 1:case 2:case 3:case 4:case 5:break;default:M=3}var oe=z;z=M;try{return Z()}finally{z=oe}},l.unstable_scheduleCallback=function(M,Z,oe){var ne=l.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?ne+oe:ne):oe=ne,M){case 1:var w=-1;break;case 2:w=250;break;case 5:w=1073741823;break;case 4:w=1e4;break;default:w=5e3}return w=oe+w,M={id:y++,callback:Z,priorityLevel:M,startTime:oe,expirationTime:w,sortIndex:-1},oe>ne?(M.sortIndex=oe,r(p,M),s(v)===null&&M===s(p)&&(D?(K(X),X=-1):D=!0,He(G,oe-ne))):(M.sortIndex=w,r(v,M),B||Y||(B=!0,I||(I=!0,fe()))),M},l.unstable_shouldYield=Te,l.unstable_wrapCallback=function(M){var Z=z;return function(){var oe=z;z=Z;try{return M.apply(this,arguments)}finally{z=oe}}}}(_u)),_u}var p0;function b1(){return p0||(p0=1,wu.exports=x1()),wu.exports}var ju={exports:{}},Dt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g0;function S1(){if(g0)return Dt;g0=1;var l=ef();function r(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)p+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var c={d:{f:s,r:function(){throw Error(r(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},f=Symbol.for("react.portal");function m(v,p,y){var C=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:f,key:C==null?null:""+C,children:v,containerInfo:p,implementation:y}}var g=l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function x(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Dt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,Dt.createPortal=function(v,p){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(r(299));return m(v,p,null,y)},Dt.flushSync=function(v){var p=g.T,y=c.p;try{if(g.T=null,c.p=2,v)return v()}finally{g.T=p,c.p=y,c.d.f()}},Dt.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,c.d.C(v,p))},Dt.prefetchDNS=function(v){typeof v=="string"&&c.d.D(v)},Dt.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var y=p.as,C=x(y,p.crossOrigin),z=typeof p.integrity=="string"?p.integrity:void 0,Y=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;y==="style"?c.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:C,integrity:z,fetchPriority:Y}):y==="script"&&c.d.X(v,{crossOrigin:C,integrity:z,fetchPriority:Y,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Dt.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var y=x(p.as,p.crossOrigin);c.d.M(v,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&c.d.M(v)},Dt.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var y=p.as,C=x(y,p.crossOrigin);c.d.L(v,y,{crossOrigin:C,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Dt.preloadModule=function(v,p){if(typeof v=="string")if(p){var y=x(p.as,p.crossOrigin);c.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else c.d.m(v)},Dt.requestFormReset=function(v){c.d.r(v)},Dt.unstable_batchedUpdates=function(v,p){return v(p)},Dt.useFormState=function(v,p,y){return g.H.useFormState(v,p,y)},Dt.useFormStatus=function(){return g.H.useHostTransitionStatus()},Dt.version="19.1.1",Dt}var y0;function w1(){if(y0)return ju.exports;y0=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(r){console.error(r)}}return l(),ju.exports=S1(),ju.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v0;function _1(){if(v0)return Pi;v0=1;var l=b1(),r=ef(),s=w1();function c(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function m(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function g(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function x(e){if(m(e)!==e)throw Error(c(188))}function v(e){var t=e.alternate;if(!t){if(t=m(e),t===null)throw Error(c(188));return t!==e?null:e}for(var n=e,a=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return x(i),e;if(o===a)return x(i),t;o=o.sibling}throw Error(c(188))}if(n.return!==a.return)n=i,a=o;else{for(var d=!1,h=i.child;h;){if(h===n){d=!0,n=i,a=o;break}if(h===a){d=!0,a=i,n=o;break}h=h.sibling}if(!d){for(h=o.child;h;){if(h===n){d=!0,n=o,a=i;break}if(h===a){d=!0,a=o,n=i;break}h=h.sibling}if(!d)throw Error(c(189))}}if(n.alternate!==a)throw Error(c(190))}if(n.tag!==3)throw Error(c(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var y=Object.assign,C=Symbol.for("react.element"),z=Symbol.for("react.transitional.element"),Y=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),D=Symbol.for("react.strict_mode"),H=Symbol.for("react.profiler"),N=Symbol.for("react.provider"),K=Symbol.for("react.consumer"),Q=Symbol.for("react.context"),ae=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),I=Symbol.for("react.suspense_list"),X=Symbol.for("react.memo"),Ee=Symbol.for("react.lazy"),re=Symbol.for("react.activity"),Te=Symbol.for("react.memo_cache_sentinel"),ce=Symbol.iterator;function fe(e){return e===null||typeof e!="object"?null:(e=ce&&e[ce]||e["@@iterator"],typeof e=="function"?e:null)}var _e=Symbol.for("react.client.reference");function Se(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===_e?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case B:return"Fragment";case H:return"Profiler";case D:return"StrictMode";case G:return"Suspense";case I:return"SuspenseList";case re:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Y:return"Portal";case Q:return(e.displayName||"Context")+".Provider";case K:return(e._context.displayName||"Context")+".Consumer";case ae:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case X:return t=e.displayName||null,t!==null?t:Se(e.type)||"Memo";case Ee:t=e._payload,e=e._init;try{return Se(e(t))}catch{}}return null}var He=Array.isArray,M=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},ne=[],w=-1;function k(e){return{current:e}}function J(e){0>w||(e.current=ne[w],ne[w]=null,w--)}function P(e,t){w++,ne[w]=e.current,e.current=t}var se=k(null),xe=k(null),ue=k(null),Pe=k(null);function we(e,t){switch(P(ue,t),P(xe,e),P(se,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Bh(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Bh(t),e=Hh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}J(se),P(se,e)}function et(){J(se),J(xe),J(ue)}function Ut(e){e.memoizedState!==null&&P(Pe,e);var t=se.current,n=Hh(t,e.type);t!==n&&(P(xe,e),P(se,n))}function vt(e){xe.current===e&&(J(se),J(xe)),Pe.current===e&&(J(Pe),Qi._currentValue=oe)}var it=Object.prototype.hasOwnProperty,Jt=l.unstable_scheduleCallback,me=l.unstable_cancelCallback,ft=l.unstable_shouldYield,V=l.unstable_requestPaint,he=l.unstable_now,Ae=l.unstable_getCurrentPriorityLevel,Ge=l.unstable_ImmediatePriority,F=l.unstable_UserBlockingPriority,ee=l.unstable_NormalPriority,be=l.unstable_LowPriority,qe=l.unstable_IdlePriority,Le=l.log,Xe=l.unstable_setDisableYieldValue,W=null,$=null;function te(e){if(typeof Le=="function"&&Xe(e),$&&typeof $.setStrictMode=="function")try{$.setStrictMode(W,e)}catch{}}var je=Math.clz32?Math.clz32:Kt,Me=Math.log,le=Math.LN2;function Kt(e){return e>>>=0,e===0?32:31-(Me(e)/le|0)|0}var Ht=256,st=4194304;function ge(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Be(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var i=0,o=e.suspendedLanes,d=e.pingedLanes;e=e.warmLanes;var h=a&134217727;return h!==0?(a=h&~o,a!==0?i=ge(a):(d&=h,d!==0?i=ge(d):n||(n=h&~e,n!==0&&(i=ge(n))))):(h=a&~o,h!==0?i=ge(h):d!==0?i=ge(d):n||(n=a&~e,n!==0&&(i=ge(n)))),i===0?0:t!==0&&t!==i&&(t&o)===0&&(o=i&-i,n=t&-t,o>=n||o===32&&(n&4194048)!==0)?t:i}function xt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function It(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sn(){var e=Ht;return Ht<<=1,(Ht&4194048)===0&&(Ht=256),e}function ta(){var e=st;return st<<=1,(st&62914560)===0&&(st=4194304),e}function qt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Aa(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function gr(e,t,n,a,i,o){var d=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var h=e.entanglements,b=e.expirationTimes,A=e.hiddenUpdates;for(n=d&~n;0<n;){var U=31-je(n),q=1<<U;h[U]=0,b[U]=-1;var R=A[U];if(R!==null)for(A[U]=null,U=0;U<R.length;U++){var O=R[U];O!==null&&(O.lane&=-536870913)}n&=~q}a!==0&&wn(e,a,0),o!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=o&~(d&~t))}function wn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-je(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&4194090}function ei(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-je(n),i=1<<a;i&t|e[a]&t&&(e[a]|=t),n&=~i}}function ti(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function us(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ef(){var e=Z.p;return e!==0?e:(e=window.event,e===void 0?32:l0(e.type))}function ig(e,t){var n=Z.p;try{return Z.p=e,t()}finally{Z.p=n}}var na=Math.random().toString(36).slice(2),Mt="__reactFiber$"+na,Yt="__reactProps$"+na,Pa="__reactContainer$"+na,fs="__reactEvents$"+na,rg="__reactListeners$"+na,og="__reactHandles$"+na,Tf="__reactResources$"+na,ni="__reactMarker$"+na;function ds(e){delete e[Mt],delete e[Yt],delete e[fs],delete e[rg],delete e[og]}function Fa(e){var t=e[Mt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Pa]||n[Mt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=$h(e);e!==null;){if(n=e[Mt])return n;e=$h(e)}return t}e=n,n=e.parentNode}return null}function Wa(e){if(e=e[Mt]||e[Pa]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function ai(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(c(33))}function el(e){var t=e[Tf];return t||(t=e[Tf]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function wt(e){e[ni]=!0}var Af=new Set,Rf={};function Ra(e,t){tl(e,t),tl(e+"Capture",t)}function tl(e,t){for(Rf[e]=t,e=0;e<t.length;e++)Af.add(t[e])}var sg=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cf={},Of={};function cg(e){return it.call(Of,e)?!0:it.call(Cf,e)?!1:sg.test(e)?Of[e]=!0:(Cf[e]=!0,!1)}function yr(e,t,n){if(cg(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function vr(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function kn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+a)}}var ms,Nf;function nl(e){if(ms===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);ms=t&&t[1]||"",Nf=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ms+e+Nf}var hs=!1;function ps(e,t){if(!e||hs)return"";hs=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var q=function(){throw Error()};if(Object.defineProperty(q.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(q,[])}catch(O){var R=O}Reflect.construct(e,[],q)}else{try{q.call()}catch(O){R=O}e.call(q.prototype)}}else{try{throw Error()}catch(O){R=O}(q=e())&&typeof q.catch=="function"&&q.catch(function(){})}}catch(O){if(O&&R&&typeof O.stack=="string")return[O.stack,R.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=a.DetermineComponentFrameRoot(),d=o[0],h=o[1];if(d&&h){var b=d.split(`
`),A=h.split(`
`);for(i=a=0;a<b.length&&!b[a].includes("DetermineComponentFrameRoot");)a++;for(;i<A.length&&!A[i].includes("DetermineComponentFrameRoot");)i++;if(a===b.length||i===A.length)for(a=b.length-1,i=A.length-1;1<=a&&0<=i&&b[a]!==A[i];)i--;for(;1<=a&&0<=i;a--,i--)if(b[a]!==A[i]){if(a!==1||i!==1)do if(a--,i--,0>i||b[a]!==A[i]){var U=`
`+b[a].replace(" at new "," at ");return e.displayName&&U.includes("<anonymous>")&&(U=U.replace("<anonymous>",e.displayName)),U}while(1<=a&&0<=i);break}}}finally{hs=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?nl(n):""}function ug(e){switch(e.tag){case 26:case 27:case 5:return nl(e.type);case 16:return nl("Lazy");case 13:return nl("Suspense");case 19:return nl("SuspenseList");case 0:case 15:return ps(e.type,!1);case 11:return ps(e.type.render,!1);case 1:return ps(e.type,!0);case 31:return nl("Activity");default:return""}}function Mf(e){try{var t="";do t+=ug(e),e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function on(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function zf(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function fg(e){var t=zf(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),a=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(d){a=""+d,o.call(this,d)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(d){a=""+d},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function xr(e){e._valueTracker||(e._valueTracker=fg(e))}function Df(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=zf(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}function br(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var dg=/[\n"\\]/g;function sn(e){return e.replace(dg,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function gs(e,t,n,a,i,o,d,h){e.name="",d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"?e.type=d:e.removeAttribute("type"),t!=null?d==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+on(t)):e.value!==""+on(t)&&(e.value=""+on(t)):d!=="submit"&&d!=="reset"||e.removeAttribute("value"),t!=null?ys(e,d,on(t)):n!=null?ys(e,d,on(n)):a!=null&&e.removeAttribute("value"),i==null&&o!=null&&(e.defaultChecked=!!o),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"?e.name=""+on(h):e.removeAttribute("name")}function Uf(e,t,n,a,i,o,d,h){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||t!=null))return;n=n!=null?""+on(n):"",t=t!=null?""+on(t):n,h||t===e.value||(e.value=t),e.defaultValue=t}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=h?e.checked:!!a,e.defaultChecked=!!a,d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.name=d)}function ys(e,t,n){t==="number"&&br(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function al(e,t,n,a){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&a&&(e[n].defaultSelected=!0)}else{for(n=""+on(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function kf(e,t,n){if(t!=null&&(t=""+on(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+on(n):""}function Lf(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(c(92));if(He(a)){if(1<a.length)throw Error(c(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=on(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a)}function ll(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var mg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Bf(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||mg.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Hf(e,t,n){if(t!=null&&typeof t!="object")throw Error(c(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="");for(var i in t)a=t[i],t.hasOwnProperty(i)&&n[i]!==a&&Bf(e,i,a)}else for(var o in t)t.hasOwnProperty(o)&&Bf(e,o,t[o])}function vs(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),pg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Sr(e){return pg.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var xs=null;function bs(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var il=null,rl=null;function qf(e){var t=Wa(e);if(t&&(e=t.stateNode)){var n=e[Yt]||null;e:switch(e=t.stateNode,t.type){case"input":if(gs(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+sn(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var i=a[Yt]||null;if(!i)throw Error(c(90));gs(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&Df(a)}break e;case"textarea":kf(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&al(e,!!n.multiple,t,!1)}}}var Ss=!1;function Yf(e,t,n){if(Ss)return e(t,n);Ss=!0;try{var a=e(t);return a}finally{if(Ss=!1,(il!==null||rl!==null)&&(ro(),il&&(t=il,e=rl,rl=il=null,qf(t),e)))for(t=0;t<e.length;t++)qf(e[t])}}function li(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Yt]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(c(231,t,typeof n));return n}var Ln=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ws=!1;if(Ln)try{var ii={};Object.defineProperty(ii,"passive",{get:function(){ws=!0}}),window.addEventListener("test",ii,ii),window.removeEventListener("test",ii,ii)}catch{ws=!1}var aa=null,_s=null,wr=null;function Gf(){if(wr)return wr;var e,t=_s,n=t.length,a,i="value"in aa?aa.value:aa.textContent,o=i.length;for(e=0;e<n&&t[e]===i[e];e++);var d=n-e;for(a=1;a<=d&&t[n-a]===i[o-a];a++);return wr=i.slice(e,1<a?1-a:void 0)}function _r(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function jr(){return!0}function $f(){return!1}function Gt(e){function t(n,a,i,o,d){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=o,this.target=d,this.currentTarget=null;for(var h in e)e.hasOwnProperty(h)&&(n=e[h],this[h]=n?n(o):o[h]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?jr:$f,this.isPropagationStopped=$f,this}return y(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=jr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=jr)},persist:function(){},isPersistent:jr}),t}var Ca={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Er=Gt(Ca),ri=y({},Ca,{view:0,detail:0}),gg=Gt(ri),js,Es,oi,Tr=y({},ri,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:As,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==oi&&(oi&&e.type==="mousemove"?(js=e.screenX-oi.screenX,Es=e.screenY-oi.screenY):Es=js=0,oi=e),js)},movementY:function(e){return"movementY"in e?e.movementY:Es}}),Xf=Gt(Tr),yg=y({},Tr,{dataTransfer:0}),vg=Gt(yg),xg=y({},ri,{relatedTarget:0}),Ts=Gt(xg),bg=y({},Ca,{animationName:0,elapsedTime:0,pseudoElement:0}),Sg=Gt(bg),wg=y({},Ca,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),_g=Gt(wg),jg=y({},Ca,{data:0}),Qf=Gt(jg),Eg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Tg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ag={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Rg(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Ag[e])?!!t[e]:!1}function As(){return Rg}var Cg=y({},ri,{key:function(e){if(e.key){var t=Eg[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=_r(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Tg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:As,charCode:function(e){return e.type==="keypress"?_r(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?_r(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Og=Gt(Cg),Ng=y({},Tr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vf=Gt(Ng),Mg=y({},ri,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:As}),zg=Gt(Mg),Dg=y({},Ca,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ug=Gt(Dg),kg=y({},Tr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Lg=Gt(kg),Bg=y({},Ca,{newState:0,oldState:0}),Hg=Gt(Bg),qg=[9,13,27,32],Rs=Ln&&"CompositionEvent"in window,si=null;Ln&&"documentMode"in document&&(si=document.documentMode);var Yg=Ln&&"TextEvent"in window&&!si,Zf=Ln&&(!Rs||si&&8<si&&11>=si),Jf=" ",Kf=!1;function If(e,t){switch(e){case"keyup":return qg.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Pf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ol=!1;function Gg(e,t){switch(e){case"compositionend":return Pf(t);case"keypress":return t.which!==32?null:(Kf=!0,Jf);case"textInput":return e=t.data,e===Jf&&Kf?null:e;default:return null}}function $g(e,t){if(ol)return e==="compositionend"||!Rs&&If(e,t)?(e=Gf(),wr=_s=aa=null,ol=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Zf&&t.locale!=="ko"?null:t.data;default:return null}}var Xg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ff(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Xg[e.type]:t==="textarea"}function Wf(e,t,n,a){il?rl?rl.push(a):rl=[a]:il=a,t=mo(t,"onChange"),0<t.length&&(n=new Er("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var ci=null,ui=null;function Qg(e){zh(e,0)}function Ar(e){var t=ai(e);if(Df(t))return e}function ed(e,t){if(e==="change")return t}var td=!1;if(Ln){var Cs;if(Ln){var Os="oninput"in document;if(!Os){var nd=document.createElement("div");nd.setAttribute("oninput","return;"),Os=typeof nd.oninput=="function"}Cs=Os}else Cs=!1;td=Cs&&(!document.documentMode||9<document.documentMode)}function ad(){ci&&(ci.detachEvent("onpropertychange",ld),ui=ci=null)}function ld(e){if(e.propertyName==="value"&&Ar(ui)){var t=[];Wf(t,ui,e,bs(e)),Yf(Qg,t)}}function Vg(e,t,n){e==="focusin"?(ad(),ci=t,ui=n,ci.attachEvent("onpropertychange",ld)):e==="focusout"&&ad()}function Zg(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ar(ui)}function Jg(e,t){if(e==="click")return Ar(t)}function Kg(e,t){if(e==="input"||e==="change")return Ar(t)}function Ig(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Pt=typeof Object.is=="function"?Object.is:Ig;function fi(e,t){if(Pt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!it.call(t,i)||!Pt(e[i],t[i]))return!1}return!0}function id(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function rd(e,t){var n=id(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=id(n)}}function od(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?od(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function sd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=br(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=br(e.document)}return t}function Ns(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Pg=Ln&&"documentMode"in document&&11>=document.documentMode,sl=null,Ms=null,di=null,zs=!1;function cd(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;zs||sl==null||sl!==br(a)||(a=sl,"selectionStart"in a&&Ns(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),di&&fi(di,a)||(di=a,a=mo(Ms,"onSelect"),0<a.length&&(t=new Er("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=sl)))}function Oa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var cl={animationend:Oa("Animation","AnimationEnd"),animationiteration:Oa("Animation","AnimationIteration"),animationstart:Oa("Animation","AnimationStart"),transitionrun:Oa("Transition","TransitionRun"),transitionstart:Oa("Transition","TransitionStart"),transitioncancel:Oa("Transition","TransitionCancel"),transitionend:Oa("Transition","TransitionEnd")},Ds={},ud={};Ln&&(ud=document.createElement("div").style,"AnimationEvent"in window||(delete cl.animationend.animation,delete cl.animationiteration.animation,delete cl.animationstart.animation),"TransitionEvent"in window||delete cl.transitionend.transition);function Na(e){if(Ds[e])return Ds[e];if(!cl[e])return e;var t=cl[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ud)return Ds[e]=t[n];return e}var fd=Na("animationend"),dd=Na("animationiteration"),md=Na("animationstart"),Fg=Na("transitionrun"),Wg=Na("transitionstart"),ey=Na("transitioncancel"),hd=Na("transitionend"),pd=new Map,Us="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Us.push("scrollEnd");function _n(e,t){pd.set(e,t),Ra(t,[e])}var gd=new WeakMap;function cn(e,t){if(typeof e=="object"&&e!==null){var n=gd.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Mf(t)},gd.set(e,t),t)}return{value:e,source:t,stack:Mf(t)}}var un=[],ul=0,ks=0;function Rr(){for(var e=ul,t=ks=ul=0;t<e;){var n=un[t];un[t++]=null;var a=un[t];un[t++]=null;var i=un[t];un[t++]=null;var o=un[t];if(un[t++]=null,a!==null&&i!==null){var d=a.pending;d===null?i.next=i:(i.next=d.next,d.next=i),a.pending=i}o!==0&&yd(n,i,o)}}function Cr(e,t,n,a){un[ul++]=e,un[ul++]=t,un[ul++]=n,un[ul++]=a,ks|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Ls(e,t,n,a){return Cr(e,t,n,a),Or(e)}function fl(e,t){return Cr(e,null,null,t),Or(e)}function yd(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var i=!1,o=e.return;o!==null;)o.childLanes|=n,a=o.alternate,a!==null&&(a.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(i=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,i&&t!==null&&(i=31-je(n),e=o.hiddenUpdates,a=e[i],a===null?e[i]=[t]:a.push(t),t.lane=n|536870912),o):null}function Or(e){if(50<Li)throw Li=0,$c=null,Error(c(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var dl={};function ty(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ft(e,t,n,a){return new ty(e,t,n,a)}function Bs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Bn(e,t){var n=e.alternate;return n===null?(n=Ft(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function vd(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Nr(e,t,n,a,i,o){var d=0;if(a=e,typeof e=="function")Bs(e)&&(d=1);else if(typeof e=="string")d=a1(e,n,se.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case re:return e=Ft(31,n,t,i),e.elementType=re,e.lanes=o,e;case B:return Ma(n.children,i,o,t);case D:d=8,i|=24;break;case H:return e=Ft(12,n,t,i|2),e.elementType=H,e.lanes=o,e;case G:return e=Ft(13,n,t,i),e.elementType=G,e.lanes=o,e;case I:return e=Ft(19,n,t,i),e.elementType=I,e.lanes=o,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case N:case Q:d=10;break e;case K:d=9;break e;case ae:d=11;break e;case X:d=14;break e;case Ee:d=16,a=null;break e}d=29,n=Error(c(130,e===null?"null":typeof e,"")),a=null}return t=Ft(d,n,t,i),t.elementType=e,t.type=a,t.lanes=o,t}function Ma(e,t,n,a){return e=Ft(7,e,a,t),e.lanes=n,e}function Hs(e,t,n){return e=Ft(6,e,null,t),e.lanes=n,e}function qs(e,t,n){return t=Ft(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var ml=[],hl=0,Mr=null,zr=0,fn=[],dn=0,za=null,Hn=1,qn="";function Da(e,t){ml[hl++]=zr,ml[hl++]=Mr,Mr=e,zr=t}function xd(e,t,n){fn[dn++]=Hn,fn[dn++]=qn,fn[dn++]=za,za=e;var a=Hn;e=qn;var i=32-je(a)-1;a&=~(1<<i),n+=1;var o=32-je(t)+i;if(30<o){var d=i-i%5;o=(a&(1<<d)-1).toString(32),a>>=d,i-=d,Hn=1<<32-je(t)+i|n<<i|a,qn=o+e}else Hn=1<<o|n<<i|a,qn=e}function Ys(e){e.return!==null&&(Da(e,1),xd(e,1,0))}function Gs(e){for(;e===Mr;)Mr=ml[--hl],ml[hl]=null,zr=ml[--hl],ml[hl]=null;for(;e===za;)za=fn[--dn],fn[dn]=null,qn=fn[--dn],fn[dn]=null,Hn=fn[--dn],fn[dn]=null}var kt=null,ct=null,$e=!1,Ua=null,On=!1,$s=Error(c(519));function ka(e){var t=Error(c(418,""));throw pi(cn(t,e)),$s}function bd(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Mt]=e,t[Yt]=a,n){case"dialog":De("cancel",t),De("close",t);break;case"iframe":case"object":case"embed":De("load",t);break;case"video":case"audio":for(n=0;n<Hi.length;n++)De(Hi[n],t);break;case"source":De("error",t);break;case"img":case"image":case"link":De("error",t),De("load",t);break;case"details":De("toggle",t);break;case"input":De("invalid",t),Uf(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0),xr(t);break;case"select":De("invalid",t);break;case"textarea":De("invalid",t),Lf(t,a.value,a.defaultValue,a.children),xr(t)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||Lh(t.textContent,n)?(a.popover!=null&&(De("beforetoggle",t),De("toggle",t)),a.onScroll!=null&&De("scroll",t),a.onScrollEnd!=null&&De("scrollend",t),a.onClick!=null&&(t.onclick=ho),t=!0):t=!1,t||ka(e)}function Sd(e){for(kt=e.return;kt;)switch(kt.tag){case 5:case 13:On=!1;return;case 27:case 3:On=!0;return;default:kt=kt.return}}function mi(e){if(e!==kt)return!1;if(!$e)return Sd(e),$e=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||iu(e.type,e.memoizedProps)),n=!n),n&&ct&&ka(e),Sd(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(t===0){ct=En(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++;e=e.nextSibling}ct=null}}else t===27?(t=ct,xa(e.type)?(e=cu,cu=null,ct=e):ct=t):ct=kt?En(e.stateNode.nextSibling):null;return!0}function hi(){ct=kt=null,$e=!1}function wd(){var e=Ua;return e!==null&&(Qt===null?Qt=e:Qt.push.apply(Qt,e),Ua=null),e}function pi(e){Ua===null?Ua=[e]:Ua.push(e)}var Xs=k(null),La=null,Yn=null;function la(e,t,n){P(Xs,t._currentValue),t._currentValue=n}function Gn(e){e._currentValue=Xs.current,J(Xs)}function Qs(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function Vs(e,t,n,a){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var o=i.dependencies;if(o!==null){var d=i.child;o=o.firstContext;e:for(;o!==null;){var h=o;o=i;for(var b=0;b<t.length;b++)if(h.context===t[b]){o.lanes|=n,h=o.alternate,h!==null&&(h.lanes|=n),Qs(o.return,n,e),a||(d=null);break e}o=h.next}}else if(i.tag===18){if(d=i.return,d===null)throw Error(c(341));d.lanes|=n,o=d.alternate,o!==null&&(o.lanes|=n),Qs(d,n,e),d=null}else d=i.child;if(d!==null)d.return=i;else for(d=i;d!==null;){if(d===e){d=null;break}if(i=d.sibling,i!==null){i.return=d.return,d=i;break}d=d.return}i=d}}function gi(e,t,n,a){e=null;for(var i=t,o=!1;i!==null;){if(!o){if((i.flags&524288)!==0)o=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var d=i.alternate;if(d===null)throw Error(c(387));if(d=d.memoizedProps,d!==null){var h=i.type;Pt(i.pendingProps.value,d.value)||(e!==null?e.push(h):e=[h])}}else if(i===Pe.current){if(d=i.alternate,d===null)throw Error(c(387));d.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(Qi):e=[Qi])}i=i.return}e!==null&&Vs(t,e,n,a),t.flags|=262144}function Dr(e){for(e=e.firstContext;e!==null;){if(!Pt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ba(e){La=e,Yn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function zt(e){return _d(La,e)}function Ur(e,t){return La===null&&Ba(e),_d(e,t)}function _d(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Yn===null){if(e===null)throw Error(c(308));Yn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Yn=Yn.next=t;return n}var ny=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},ay=l.unstable_scheduleCallback,ly=l.unstable_NormalPriority,bt={$$typeof:Q,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Zs(){return{controller:new ny,data:new Map,refCount:0}}function yi(e){e.refCount--,e.refCount===0&&ay(ly,function(){e.controller.abort()})}var vi=null,Js=0,pl=0,gl=null;function iy(e,t){if(vi===null){var n=vi=[];Js=0,pl=Ic(),gl={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Js++,t.then(jd,jd),t}function jd(){if(--Js===0&&vi!==null){gl!==null&&(gl.status="fulfilled");var e=vi;vi=null,pl=0,gl=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ry(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var i=0;i<n.length;i++)(0,n[i])(t)},function(i){for(a.status="rejected",a.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var Ed=M.S;M.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&iy(e,t),Ed!==null&&Ed(e,t)};var Ha=k(null);function Ks(){var e=Ha.current;return e!==null?e:We.pooledCache}function kr(e,t){t===null?P(Ha,Ha.current):P(Ha,t.pool)}function Td(){var e=Ks();return e===null?null:{parent:bt._currentValue,pool:e}}var xi=Error(c(460)),Ad=Error(c(474)),Lr=Error(c(542)),Is={then:function(){}};function Rd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Br(){}function Cd(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Br,Br),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Nd(e),e;default:if(typeof t.status=="string")t.then(Br,Br);else{if(e=We,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=a}},function(a){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Nd(e),e}throw bi=t,xi}}var bi=null;function Od(){if(bi===null)throw Error(c(459));var e=bi;return bi=null,e}function Nd(e){if(e===xi||e===Lr)throw Error(c(483))}var ia=!1;function Ps(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Fs(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ra(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function oa(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Ve&2)!==0){var i=a.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),a.pending=t,t=Or(e),yd(e,null,n),t}return Cr(e,a,t,n),Or(e)}function Si(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,ei(e,n)}}function Ws(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var d={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?i=o=d:o=o.next=d,n=n.next}while(n!==null);o===null?i=o=t:o=o.next=t}else i=o=t;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ec=!1;function wi(){if(ec){var e=gl;if(e!==null)throw e}}function _i(e,t,n,a){ec=!1;var i=e.updateQueue;ia=!1;var o=i.firstBaseUpdate,d=i.lastBaseUpdate,h=i.shared.pending;if(h!==null){i.shared.pending=null;var b=h,A=b.next;b.next=null,d===null?o=A:d.next=A,d=b;var U=e.alternate;U!==null&&(U=U.updateQueue,h=U.lastBaseUpdate,h!==d&&(h===null?U.firstBaseUpdate=A:h.next=A,U.lastBaseUpdate=b))}if(o!==null){var q=i.baseState;d=0,U=A=b=null,h=o;do{var R=h.lane&-536870913,O=R!==h.lane;if(O?(ke&R)===R:(a&R)===R){R!==0&&R===pl&&(ec=!0),U!==null&&(U=U.next={lane:0,tag:h.tag,payload:h.payload,callback:null,next:null});e:{var ve=e,pe=h;R=t;var Ie=n;switch(pe.tag){case 1:if(ve=pe.payload,typeof ve=="function"){q=ve.call(Ie,q,R);break e}q=ve;break e;case 3:ve.flags=ve.flags&-65537|128;case 0:if(ve=pe.payload,R=typeof ve=="function"?ve.call(Ie,q,R):ve,R==null)break e;q=y({},q,R);break e;case 2:ia=!0}}R=h.callback,R!==null&&(e.flags|=64,O&&(e.flags|=8192),O=i.callbacks,O===null?i.callbacks=[R]:O.push(R))}else O={lane:R,tag:h.tag,payload:h.payload,callback:h.callback,next:null},U===null?(A=U=O,b=q):U=U.next=O,d|=R;if(h=h.next,h===null){if(h=i.shared.pending,h===null)break;O=h,h=O.next,O.next=null,i.lastBaseUpdate=O,i.shared.pending=null}}while(!0);U===null&&(b=q),i.baseState=b,i.firstBaseUpdate=A,i.lastBaseUpdate=U,o===null&&(i.shared.lanes=0),pa|=d,e.lanes=d,e.memoizedState=q}}function Md(e,t){if(typeof e!="function")throw Error(c(191,e));e.call(t)}function zd(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Md(n[e],t)}var yl=k(null),Hr=k(0);function Dd(e,t){e=Kn,P(Hr,e),P(yl,t),Kn=e|t.baseLanes}function tc(){P(Hr,Kn),P(yl,yl.current)}function nc(){Kn=Hr.current,J(yl),J(Hr)}var sa=0,Oe=null,Je=null,pt=null,qr=!1,vl=!1,qa=!1,Yr=0,ji=0,xl=null,oy=0;function dt(){throw Error(c(321))}function ac(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Pt(e[n],t[n]))return!1;return!0}function lc(e,t,n,a,i,o){return sa=o,Oe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,M.H=e===null||e.memoizedState===null?ym:vm,qa=!1,o=n(a,i),qa=!1,vl&&(o=kd(t,n,a,i)),Ud(e),o}function Ud(e){M.H=Zr;var t=Je!==null&&Je.next!==null;if(sa=0,pt=Je=Oe=null,qr=!1,ji=0,xl=null,t)throw Error(c(300));e===null||_t||(e=e.dependencies,e!==null&&Dr(e)&&(_t=!0))}function kd(e,t,n,a){Oe=e;var i=0;do{if(vl&&(xl=null),ji=0,vl=!1,25<=i)throw Error(c(301));if(i+=1,pt=Je=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}M.H=hy,o=t(n,a)}while(vl);return o}function sy(){var e=M.H,t=e.useState()[0];return t=typeof t.then=="function"?Ei(t):t,e=e.useState()[0],(Je!==null?Je.memoizedState:null)!==e&&(Oe.flags|=1024),t}function ic(){var e=Yr!==0;return Yr=0,e}function rc(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function oc(e){if(qr){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}qr=!1}sa=0,pt=Je=Oe=null,vl=!1,ji=Yr=0,xl=null}function $t(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pt===null?Oe.memoizedState=pt=e:pt=pt.next=e,pt}function gt(){if(Je===null){var e=Oe.alternate;e=e!==null?e.memoizedState:null}else e=Je.next;var t=pt===null?Oe.memoizedState:pt.next;if(t!==null)pt=t,Je=e;else{if(e===null)throw Oe.alternate===null?Error(c(467)):Error(c(310));Je=e,e={memoizedState:Je.memoizedState,baseState:Je.baseState,baseQueue:Je.baseQueue,queue:Je.queue,next:null},pt===null?Oe.memoizedState=pt=e:pt=pt.next=e}return pt}function sc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ei(e){var t=ji;return ji+=1,xl===null&&(xl=[]),e=Cd(xl,e,t),t=Oe,(pt===null?t.memoizedState:pt.next)===null&&(t=t.alternate,M.H=t===null||t.memoizedState===null?ym:vm),e}function Gr(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ei(e);if(e.$$typeof===Q)return zt(e)}throw Error(c(438,String(e)))}function cc(e){var t=null,n=Oe.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=Oe.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=sc(),Oe.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=Te;return t.index++,n}function $n(e,t){return typeof t=="function"?t(e):t}function $r(e){var t=gt();return uc(t,Je,e)}function uc(e,t,n){var a=e.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=n;var i=e.baseQueue,o=a.pending;if(o!==null){if(i!==null){var d=i.next;i.next=o.next,o.next=d}t.baseQueue=i=o,a.pending=null}if(o=e.baseState,i===null)e.memoizedState=o;else{t=i.next;var h=d=null,b=null,A=t,U=!1;do{var q=A.lane&-536870913;if(q!==A.lane?(ke&q)===q:(sa&q)===q){var R=A.revertLane;if(R===0)b!==null&&(b=b.next={lane:0,revertLane:0,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null}),q===pl&&(U=!0);else if((sa&R)===R){A=A.next,R===pl&&(U=!0);continue}else q={lane:0,revertLane:A.revertLane,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null},b===null?(h=b=q,d=o):b=b.next=q,Oe.lanes|=R,pa|=R;q=A.action,qa&&n(o,q),o=A.hasEagerState?A.eagerState:n(o,q)}else R={lane:q,revertLane:A.revertLane,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null},b===null?(h=b=R,d=o):b=b.next=R,Oe.lanes|=q,pa|=q;A=A.next}while(A!==null&&A!==t);if(b===null?d=o:b.next=h,!Pt(o,e.memoizedState)&&(_t=!0,U&&(n=gl,n!==null)))throw n;e.memoizedState=o,e.baseState=d,e.baseQueue=b,a.lastRenderedState=o}return i===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function fc(e){var t=gt(),n=t.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=e;var a=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var d=i=i.next;do o=e(o,d.action),d=d.next;while(d!==i);Pt(o,t.memoizedState)||(_t=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,a]}function Ld(e,t,n){var a=Oe,i=gt(),o=$e;if(o){if(n===void 0)throw Error(c(407));n=n()}else n=t();var d=!Pt((Je||i).memoizedState,n);d&&(i.memoizedState=n,_t=!0),i=i.queue;var h=qd.bind(null,a,i,e);if(Ti(2048,8,h,[e]),i.getSnapshot!==t||d||pt!==null&&pt.memoizedState.tag&1){if(a.flags|=2048,bl(9,Xr(),Hd.bind(null,a,i,n,t),null),We===null)throw Error(c(349));o||(sa&124)!==0||Bd(a,t,n)}return n}function Bd(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Oe.updateQueue,t===null?(t=sc(),Oe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Hd(e,t,n,a){t.value=n,t.getSnapshot=a,Yd(t)&&Gd(e)}function qd(e,t,n){return n(function(){Yd(t)&&Gd(e)})}function Yd(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Pt(e,n)}catch{return!0}}function Gd(e){var t=fl(e,2);t!==null&&an(t,e,2)}function dc(e){var t=$t();if(typeof e=="function"){var n=e;if(e=n(),qa){te(!0);try{n()}finally{te(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$n,lastRenderedState:e},t}function $d(e,t,n,a){return e.baseState=n,uc(e,Je,typeof a=="function"?a:$n)}function cy(e,t,n,a,i){if(Vr(e))throw Error(c(485));if(e=t.action,e!==null){var o={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(d){o.listeners.push(d)}};M.T!==null?n(!0):o.isTransition=!1,a(o),n=t.pending,n===null?(o.next=t.pending=o,Xd(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Xd(e,t){var n=t.action,a=t.payload,i=e.state;if(t.isTransition){var o=M.T,d={};M.T=d;try{var h=n(i,a),b=M.S;b!==null&&b(d,h),Qd(e,t,h)}catch(A){mc(e,t,A)}finally{M.T=o}}else try{o=n(i,a),Qd(e,t,o)}catch(A){mc(e,t,A)}}function Qd(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){Vd(e,t,a)},function(a){return mc(e,t,a)}):Vd(e,t,n)}function Vd(e,t,n){t.status="fulfilled",t.value=n,Zd(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Xd(e,n)))}function mc(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,Zd(t),t=t.next;while(t!==a)}e.action=null}function Zd(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Jd(e,t){return t}function Kd(e,t){if($e){var n=We.formState;if(n!==null){e:{var a=Oe;if($e){if(ct){t:{for(var i=ct,o=On;i.nodeType!==8;){if(!o){i=null;break t}if(i=En(i.nextSibling),i===null){i=null;break t}}o=i.data,i=o==="F!"||o==="F"?i:null}if(i){ct=En(i.nextSibling),a=i.data==="F!";break e}}ka(a)}a=!1}a&&(t=n[0])}}return n=$t(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jd,lastRenderedState:t},n.queue=a,n=hm.bind(null,Oe,a),a.dispatch=n,a=dc(!1),o=vc.bind(null,Oe,!1,a.queue),a=$t(),i={state:t,dispatch:null,action:e,pending:null},a.queue=i,n=cy.bind(null,Oe,i,o,n),i.dispatch=n,a.memoizedState=e,[t,n,!1]}function Id(e){var t=gt();return Pd(t,Je,e)}function Pd(e,t,n){if(t=uc(e,t,Jd)[0],e=$r($n)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Ei(t)}catch(d){throw d===xi?Lr:d}else a=t;t=gt();var i=t.queue,o=i.dispatch;return n!==t.memoizedState&&(Oe.flags|=2048,bl(9,Xr(),uy.bind(null,i,n),null)),[a,o,e]}function uy(e,t){e.action=t}function Fd(e){var t=gt(),n=Je;if(n!==null)return Pd(t,n,e);gt(),t=t.memoizedState,n=gt();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function bl(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=Oe.updateQueue,t===null&&(t=sc(),Oe.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function Xr(){return{destroy:void 0,resource:void 0}}function Wd(){return gt().memoizedState}function Qr(e,t,n,a){var i=$t();a=a===void 0?null:a,Oe.flags|=e,i.memoizedState=bl(1|t,Xr(),n,a)}function Ti(e,t,n,a){var i=gt();a=a===void 0?null:a;var o=i.memoizedState.inst;Je!==null&&a!==null&&ac(a,Je.memoizedState.deps)?i.memoizedState=bl(t,o,n,a):(Oe.flags|=e,i.memoizedState=bl(1|t,o,n,a))}function em(e,t){Qr(8390656,8,e,t)}function tm(e,t){Ti(2048,8,e,t)}function nm(e,t){return Ti(4,2,e,t)}function am(e,t){return Ti(4,4,e,t)}function lm(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function im(e,t,n){n=n!=null?n.concat([e]):null,Ti(4,4,lm.bind(null,t,e),n)}function hc(){}function rm(e,t){var n=gt();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&ac(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function om(e,t){var n=gt();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&ac(t,a[1]))return a[0];if(a=e(),qa){te(!0);try{e()}finally{te(!1)}}return n.memoizedState=[a,t],a}function pc(e,t,n){return n===void 0||(sa&1073741824)!==0?e.memoizedState=t:(e.memoizedState=n,e=uh(),Oe.lanes|=e,pa|=e,n)}function sm(e,t,n,a){return Pt(n,t)?n:yl.current!==null?(e=pc(e,n,a),Pt(e,t)||(_t=!0),e):(sa&42)===0?(_t=!0,e.memoizedState=n):(e=uh(),Oe.lanes|=e,pa|=e,t)}function cm(e,t,n,a,i){var o=Z.p;Z.p=o!==0&&8>o?o:8;var d=M.T,h={};M.T=h,vc(e,!1,t,n);try{var b=i(),A=M.S;if(A!==null&&A(h,b),b!==null&&typeof b=="object"&&typeof b.then=="function"){var U=ry(b,a);Ai(e,t,U,nn(e))}else Ai(e,t,a,nn(e))}catch(q){Ai(e,t,{then:function(){},status:"rejected",reason:q},nn())}finally{Z.p=o,M.T=d}}function fy(){}function gc(e,t,n,a){if(e.tag!==5)throw Error(c(476));var i=um(e).queue;cm(e,i,t,oe,n===null?fy:function(){return fm(e),n(a)})}function um(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$n,lastRenderedState:oe},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$n,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function fm(e){var t=um(e).next.queue;Ai(e,t,{},nn())}function yc(){return zt(Qi)}function dm(){return gt().memoizedState}function mm(){return gt().memoizedState}function dy(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=nn();e=ra(n);var a=oa(t,e,n);a!==null&&(an(a,t,n),Si(a,t,n)),t={cache:Zs()},e.payload=t;return}t=t.return}}function my(e,t,n){var a=nn();n={lane:a,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},Vr(e)?pm(t,n):(n=Ls(e,t,n,a),n!==null&&(an(n,e,a),gm(n,t,a)))}function hm(e,t,n){var a=nn();Ai(e,t,n,a)}function Ai(e,t,n,a){var i={lane:a,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(Vr(e))pm(t,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var d=t.lastRenderedState,h=o(d,n);if(i.hasEagerState=!0,i.eagerState=h,Pt(h,d))return Cr(e,t,i,0),We===null&&Rr(),!1}catch{}finally{}if(n=Ls(e,t,i,a),n!==null)return an(n,e,a),gm(n,t,a),!0}return!1}function vc(e,t,n,a){if(a={lane:2,revertLane:Ic(),action:a,hasEagerState:!1,eagerState:null,next:null},Vr(e)){if(t)throw Error(c(479))}else t=Ls(e,n,a,2),t!==null&&an(t,e,2)}function Vr(e){var t=e.alternate;return e===Oe||t!==null&&t===Oe}function pm(e,t){vl=qr=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function gm(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,ei(e,n)}}var Zr={readContext:zt,use:Gr,useCallback:dt,useContext:dt,useEffect:dt,useImperativeHandle:dt,useLayoutEffect:dt,useInsertionEffect:dt,useMemo:dt,useReducer:dt,useRef:dt,useState:dt,useDebugValue:dt,useDeferredValue:dt,useTransition:dt,useSyncExternalStore:dt,useId:dt,useHostTransitionStatus:dt,useFormState:dt,useActionState:dt,useOptimistic:dt,useMemoCache:dt,useCacheRefresh:dt},ym={readContext:zt,use:Gr,useCallback:function(e,t){return $t().memoizedState=[e,t===void 0?null:t],e},useContext:zt,useEffect:em,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Qr(4194308,4,lm.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Qr(4194308,4,e,t)},useInsertionEffect:function(e,t){Qr(4,2,e,t)},useMemo:function(e,t){var n=$t();t=t===void 0?null:t;var a=e();if(qa){te(!0);try{e()}finally{te(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=$t();if(n!==void 0){var i=n(t);if(qa){te(!0);try{n(t)}finally{te(!1)}}}else i=t;return a.memoizedState=a.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},a.queue=e,e=e.dispatch=my.bind(null,Oe,e),[a.memoizedState,e]},useRef:function(e){var t=$t();return e={current:e},t.memoizedState=e},useState:function(e){e=dc(e);var t=e.queue,n=hm.bind(null,Oe,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:hc,useDeferredValue:function(e,t){var n=$t();return pc(n,e,t)},useTransition:function(){var e=dc(!1);return e=cm.bind(null,Oe,e.queue,!0,!1),$t().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=Oe,i=$t();if($e){if(n===void 0)throw Error(c(407));n=n()}else{if(n=t(),We===null)throw Error(c(349));(ke&124)!==0||Bd(a,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,em(qd.bind(null,a,o,e),[e]),a.flags|=2048,bl(9,Xr(),Hd.bind(null,a,o,n,t),null),n},useId:function(){var e=$t(),t=We.identifierPrefix;if($e){var n=qn,a=Hn;n=(a&~(1<<32-je(a)-1)).toString(32)+n,t="«"+t+"R"+n,n=Yr++,0<n&&(t+="H"+n.toString(32)),t+="»"}else n=oy++,t="«"+t+"r"+n.toString(32)+"»";return e.memoizedState=t},useHostTransitionStatus:yc,useFormState:Kd,useActionState:Kd,useOptimistic:function(e){var t=$t();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=vc.bind(null,Oe,!0,n),n.dispatch=t,[e,t]},useMemoCache:cc,useCacheRefresh:function(){return $t().memoizedState=dy.bind(null,Oe)}},vm={readContext:zt,use:Gr,useCallback:rm,useContext:zt,useEffect:tm,useImperativeHandle:im,useInsertionEffect:nm,useLayoutEffect:am,useMemo:om,useReducer:$r,useRef:Wd,useState:function(){return $r($n)},useDebugValue:hc,useDeferredValue:function(e,t){var n=gt();return sm(n,Je.memoizedState,e,t)},useTransition:function(){var e=$r($n)[0],t=gt().memoizedState;return[typeof e=="boolean"?e:Ei(e),t]},useSyncExternalStore:Ld,useId:dm,useHostTransitionStatus:yc,useFormState:Id,useActionState:Id,useOptimistic:function(e,t){var n=gt();return $d(n,Je,e,t)},useMemoCache:cc,useCacheRefresh:mm},hy={readContext:zt,use:Gr,useCallback:rm,useContext:zt,useEffect:tm,useImperativeHandle:im,useInsertionEffect:nm,useLayoutEffect:am,useMemo:om,useReducer:fc,useRef:Wd,useState:function(){return fc($n)},useDebugValue:hc,useDeferredValue:function(e,t){var n=gt();return Je===null?pc(n,e,t):sm(n,Je.memoizedState,e,t)},useTransition:function(){var e=fc($n)[0],t=gt().memoizedState;return[typeof e=="boolean"?e:Ei(e),t]},useSyncExternalStore:Ld,useId:dm,useHostTransitionStatus:yc,useFormState:Fd,useActionState:Fd,useOptimistic:function(e,t){var n=gt();return Je!==null?$d(n,Je,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:cc,useCacheRefresh:mm},Sl=null,Ri=0;function Jr(e){var t=Ri;return Ri+=1,Sl===null&&(Sl=[]),Cd(Sl,e,t)}function Ci(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Kr(e,t){throw t.$$typeof===C?Error(c(525)):(e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function xm(e){var t=e._init;return t(e._payload)}function bm(e){function t(j,_){if(e){var T=j.deletions;T===null?(j.deletions=[_],j.flags|=16):T.push(_)}}function n(j,_){if(!e)return null;for(;_!==null;)t(j,_),_=_.sibling;return null}function a(j){for(var _=new Map;j!==null;)j.key!==null?_.set(j.key,j):_.set(j.index,j),j=j.sibling;return _}function i(j,_){return j=Bn(j,_),j.index=0,j.sibling=null,j}function o(j,_,T){return j.index=T,e?(T=j.alternate,T!==null?(T=T.index,T<_?(j.flags|=67108866,_):T):(j.flags|=67108866,_)):(j.flags|=1048576,_)}function d(j){return e&&j.alternate===null&&(j.flags|=67108866),j}function h(j,_,T,L){return _===null||_.tag!==6?(_=Hs(T,j.mode,L),_.return=j,_):(_=i(_,T),_.return=j,_)}function b(j,_,T,L){var ie=T.type;return ie===B?U(j,_,T.props.children,L,T.key):_!==null&&(_.elementType===ie||typeof ie=="object"&&ie!==null&&ie.$$typeof===Ee&&xm(ie)===_.type)?(_=i(_,T.props),Ci(_,T),_.return=j,_):(_=Nr(T.type,T.key,T.props,null,j.mode,L),Ci(_,T),_.return=j,_)}function A(j,_,T,L){return _===null||_.tag!==4||_.stateNode.containerInfo!==T.containerInfo||_.stateNode.implementation!==T.implementation?(_=qs(T,j.mode,L),_.return=j,_):(_=i(_,T.children||[]),_.return=j,_)}function U(j,_,T,L,ie){return _===null||_.tag!==7?(_=Ma(T,j.mode,L,ie),_.return=j,_):(_=i(_,T),_.return=j,_)}function q(j,_,T){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return _=Hs(""+_,j.mode,T),_.return=j,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case z:return T=Nr(_.type,_.key,_.props,null,j.mode,T),Ci(T,_),T.return=j,T;case Y:return _=qs(_,j.mode,T),_.return=j,_;case Ee:var L=_._init;return _=L(_._payload),q(j,_,T)}if(He(_)||fe(_))return _=Ma(_,j.mode,T,null),_.return=j,_;if(typeof _.then=="function")return q(j,Jr(_),T);if(_.$$typeof===Q)return q(j,Ur(j,_),T);Kr(j,_)}return null}function R(j,_,T,L){var ie=_!==null?_.key:null;if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return ie!==null?null:h(j,_,""+T,L);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case z:return T.key===ie?b(j,_,T,L):null;case Y:return T.key===ie?A(j,_,T,L):null;case Ee:return ie=T._init,T=ie(T._payload),R(j,_,T,L)}if(He(T)||fe(T))return ie!==null?null:U(j,_,T,L,null);if(typeof T.then=="function")return R(j,_,Jr(T),L);if(T.$$typeof===Q)return R(j,_,Ur(j,T),L);Kr(j,T)}return null}function O(j,_,T,L,ie){if(typeof L=="string"&&L!==""||typeof L=="number"||typeof L=="bigint")return j=j.get(T)||null,h(_,j,""+L,ie);if(typeof L=="object"&&L!==null){switch(L.$$typeof){case z:return j=j.get(L.key===null?T:L.key)||null,b(_,j,L,ie);case Y:return j=j.get(L.key===null?T:L.key)||null,A(_,j,L,ie);case Ee:var Ne=L._init;return L=Ne(L._payload),O(j,_,T,L,ie)}if(He(L)||fe(L))return j=j.get(T)||null,U(_,j,L,ie,null);if(typeof L.then=="function")return O(j,_,T,Jr(L),ie);if(L.$$typeof===Q)return O(j,_,T,Ur(_,L),ie);Kr(_,L)}return null}function ve(j,_,T,L){for(var ie=null,Ne=null,de=_,ye=_=0,Et=null;de!==null&&ye<T.length;ye++){de.index>ye?(Et=de,de=null):Et=de.sibling;var Ye=R(j,de,T[ye],L);if(Ye===null){de===null&&(de=Et);break}e&&de&&Ye.alternate===null&&t(j,de),_=o(Ye,_,ye),Ne===null?ie=Ye:Ne.sibling=Ye,Ne=Ye,de=Et}if(ye===T.length)return n(j,de),$e&&Da(j,ye),ie;if(de===null){for(;ye<T.length;ye++)de=q(j,T[ye],L),de!==null&&(_=o(de,_,ye),Ne===null?ie=de:Ne.sibling=de,Ne=de);return $e&&Da(j,ye),ie}for(de=a(de);ye<T.length;ye++)Et=O(de,j,ye,T[ye],L),Et!==null&&(e&&Et.alternate!==null&&de.delete(Et.key===null?ye:Et.key),_=o(Et,_,ye),Ne===null?ie=Et:Ne.sibling=Et,Ne=Et);return e&&de.forEach(function(ja){return t(j,ja)}),$e&&Da(j,ye),ie}function pe(j,_,T,L){if(T==null)throw Error(c(151));for(var ie=null,Ne=null,de=_,ye=_=0,Et=null,Ye=T.next();de!==null&&!Ye.done;ye++,Ye=T.next()){de.index>ye?(Et=de,de=null):Et=de.sibling;var ja=R(j,de,Ye.value,L);if(ja===null){de===null&&(de=Et);break}e&&de&&ja.alternate===null&&t(j,de),_=o(ja,_,ye),Ne===null?ie=ja:Ne.sibling=ja,Ne=ja,de=Et}if(Ye.done)return n(j,de),$e&&Da(j,ye),ie;if(de===null){for(;!Ye.done;ye++,Ye=T.next())Ye=q(j,Ye.value,L),Ye!==null&&(_=o(Ye,_,ye),Ne===null?ie=Ye:Ne.sibling=Ye,Ne=Ye);return $e&&Da(j,ye),ie}for(de=a(de);!Ye.done;ye++,Ye=T.next())Ye=O(de,j,ye,Ye.value,L),Ye!==null&&(e&&Ye.alternate!==null&&de.delete(Ye.key===null?ye:Ye.key),_=o(Ye,_,ye),Ne===null?ie=Ye:Ne.sibling=Ye,Ne=Ye);return e&&de.forEach(function(p1){return t(j,p1)}),$e&&Da(j,ye),ie}function Ie(j,_,T,L){if(typeof T=="object"&&T!==null&&T.type===B&&T.key===null&&(T=T.props.children),typeof T=="object"&&T!==null){switch(T.$$typeof){case z:e:{for(var ie=T.key;_!==null;){if(_.key===ie){if(ie=T.type,ie===B){if(_.tag===7){n(j,_.sibling),L=i(_,T.props.children),L.return=j,j=L;break e}}else if(_.elementType===ie||typeof ie=="object"&&ie!==null&&ie.$$typeof===Ee&&xm(ie)===_.type){n(j,_.sibling),L=i(_,T.props),Ci(L,T),L.return=j,j=L;break e}n(j,_);break}else t(j,_);_=_.sibling}T.type===B?(L=Ma(T.props.children,j.mode,L,T.key),L.return=j,j=L):(L=Nr(T.type,T.key,T.props,null,j.mode,L),Ci(L,T),L.return=j,j=L)}return d(j);case Y:e:{for(ie=T.key;_!==null;){if(_.key===ie)if(_.tag===4&&_.stateNode.containerInfo===T.containerInfo&&_.stateNode.implementation===T.implementation){n(j,_.sibling),L=i(_,T.children||[]),L.return=j,j=L;break e}else{n(j,_);break}else t(j,_);_=_.sibling}L=qs(T,j.mode,L),L.return=j,j=L}return d(j);case Ee:return ie=T._init,T=ie(T._payload),Ie(j,_,T,L)}if(He(T))return ve(j,_,T,L);if(fe(T)){if(ie=fe(T),typeof ie!="function")throw Error(c(150));return T=ie.call(T),pe(j,_,T,L)}if(typeof T.then=="function")return Ie(j,_,Jr(T),L);if(T.$$typeof===Q)return Ie(j,_,Ur(j,T),L);Kr(j,T)}return typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint"?(T=""+T,_!==null&&_.tag===6?(n(j,_.sibling),L=i(_,T),L.return=j,j=L):(n(j,_),L=Hs(T,j.mode,L),L.return=j,j=L),d(j)):n(j,_)}return function(j,_,T,L){try{Ri=0;var ie=Ie(j,_,T,L);return Sl=null,ie}catch(de){if(de===xi||de===Lr)throw de;var Ne=Ft(29,de,null,j.mode);return Ne.lanes=L,Ne.return=j,Ne}finally{}}}var wl=bm(!0),Sm=bm(!1),mn=k(null),Nn=null;function ca(e){var t=e.alternate;P(St,St.current&1),P(mn,e),Nn===null&&(t===null||yl.current!==null||t.memoizedState!==null)&&(Nn=e)}function wm(e){if(e.tag===22){if(P(St,St.current),P(mn,e),Nn===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Nn=e)}}else ua()}function ua(){P(St,St.current),P(mn,mn.current)}function Xn(e){J(mn),Nn===e&&(Nn=null),J(St)}var St=k(0);function Ir(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||su(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function xc(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:y({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var bc={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=nn(),i=ra(a);i.payload=t,n!=null&&(i.callback=n),t=oa(e,i,a),t!==null&&(an(t,e,a),Si(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=nn(),i=ra(a);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=oa(e,i,a),t!==null&&(an(t,e,a),Si(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=nn(),a=ra(n);a.tag=2,t!=null&&(a.callback=t),t=oa(e,a,n),t!==null&&(an(t,e,n),Si(t,e,n))}};function _m(e,t,n,a,i,o,d){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,o,d):t.prototype&&t.prototype.isPureReactComponent?!fi(n,a)||!fi(i,o):!0}function jm(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&bc.enqueueReplaceState(t,t.state,null)}function Ya(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=y({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}var Pr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Em(e){Pr(e)}function Tm(e){console.error(e)}function Am(e){Pr(e)}function Fr(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Rm(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Sc(e,t,n){return n=ra(n),n.tag=3,n.payload={element:null},n.callback=function(){Fr(e,t)},n}function Cm(e){return e=ra(e),e.tag=3,e}function Om(e,t,n,a){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var o=a.value;e.payload=function(){return i(o)},e.callback=function(){Rm(t,n,a)}}var d=n.stateNode;d!==null&&typeof d.componentDidCatch=="function"&&(e.callback=function(){Rm(t,n,a),typeof i!="function"&&(ga===null?ga=new Set([this]):ga.add(this));var h=a.stack;this.componentDidCatch(a.value,{componentStack:h!==null?h:""})})}function py(e,t,n,a,i){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&gi(t,n,i,!0),n=mn.current,n!==null){switch(n.tag){case 13:return Nn===null?Qc():n.alternate===null&&ut===0&&(ut=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===Is?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Zc(e,a,i)),!1;case 22:return n.flags|=65536,a===Is?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Zc(e,a,i)),!1}throw Error(c(435,n.tag))}return Zc(e,a,i),Qc(),!1}if($e)return t=mn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,a!==$s&&(e=Error(c(422),{cause:a}),pi(cn(e,n)))):(a!==$s&&(t=Error(c(423),{cause:a}),pi(cn(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,a=cn(a,n),i=Sc(e.stateNode,a,i),Ws(e,i),ut!==4&&(ut=2)),!1;var o=Error(c(520),{cause:a});if(o=cn(o,n),ki===null?ki=[o]:ki.push(o),ut!==4&&(ut=2),t===null)return!0;a=cn(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Sc(n.stateNode,a,e),Ws(n,e),!1;case 1:if(t=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(ga===null||!ga.has(o))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Cm(i),Om(i,e,n,a),Ws(n,i),!1}n=n.return}while(n!==null);return!1}var Nm=Error(c(461)),_t=!1;function Rt(e,t,n,a){t.child=e===null?Sm(t,null,n,a):wl(t,e.child,n,a)}function Mm(e,t,n,a,i){n=n.render;var o=t.ref;if("ref"in a){var d={};for(var h in a)h!=="ref"&&(d[h]=a[h])}else d=a;return Ba(t),a=lc(e,t,n,d,o,i),h=ic(),e!==null&&!_t?(rc(e,t,i),Qn(e,t,i)):($e&&h&&Ys(t),t.flags|=1,Rt(e,t,a,i),t.child)}function zm(e,t,n,a,i){if(e===null){var o=n.type;return typeof o=="function"&&!Bs(o)&&o.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=o,Dm(e,t,o,a,i)):(e=Nr(n.type,null,a,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!Cc(e,i)){var d=o.memoizedProps;if(n=n.compare,n=n!==null?n:fi,n(d,a)&&e.ref===t.ref)return Qn(e,t,i)}return t.flags|=1,e=Bn(o,a),e.ref=t.ref,e.return=t,t.child=e}function Dm(e,t,n,a,i){if(e!==null){var o=e.memoizedProps;if(fi(o,a)&&e.ref===t.ref)if(_t=!1,t.pendingProps=a=o,Cc(e,i))(e.flags&131072)!==0&&(_t=!0);else return t.lanes=e.lanes,Qn(e,t,i)}return wc(e,t,n,a,i)}function Um(e,t,n){var a=t.pendingProps,i=a.children,o=e!==null?e.memoizedState:null;if(a.mode==="hidden"){if((t.flags&128)!==0){if(a=o!==null?o.baseLanes|n:n,e!==null){for(i=t.child=e.child,o=0;i!==null;)o=o|i.lanes|i.childLanes,i=i.sibling;t.childLanes=o&~a}else t.childLanes=0,t.child=null;return km(e,t,a,n)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&kr(t,o!==null?o.cachePool:null),o!==null?Dd(t,o):tc(),wm(t);else return t.lanes=t.childLanes=536870912,km(e,t,o!==null?o.baseLanes|n:n,n)}else o!==null?(kr(t,o.cachePool),Dd(t,o),ua(),t.memoizedState=null):(e!==null&&kr(t,null),tc(),ua());return Rt(e,t,i,n),t.child}function km(e,t,n,a){var i=Ks();return i=i===null?null:{parent:bt._currentValue,pool:i},t.memoizedState={baseLanes:n,cachePool:i},e!==null&&kr(t,null),tc(),wm(t),e!==null&&gi(e,t,a,!0),null}function Wr(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(c(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function wc(e,t,n,a,i){return Ba(t),n=lc(e,t,n,a,void 0,i),a=ic(),e!==null&&!_t?(rc(e,t,i),Qn(e,t,i)):($e&&a&&Ys(t),t.flags|=1,Rt(e,t,n,i),t.child)}function Lm(e,t,n,a,i,o){return Ba(t),t.updateQueue=null,n=kd(t,a,n,i),Ud(e),a=ic(),e!==null&&!_t?(rc(e,t,o),Qn(e,t,o)):($e&&a&&Ys(t),t.flags|=1,Rt(e,t,n,o),t.child)}function Bm(e,t,n,a,i){if(Ba(t),t.stateNode===null){var o=dl,d=n.contextType;typeof d=="object"&&d!==null&&(o=zt(d)),o=new n(a,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=bc,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=a,o.state=t.memoizedState,o.refs={},Ps(t),d=n.contextType,o.context=typeof d=="object"&&d!==null?zt(d):dl,o.state=t.memoizedState,d=n.getDerivedStateFromProps,typeof d=="function"&&(xc(t,n,d,a),o.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(d=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),d!==o.state&&bc.enqueueReplaceState(o,o.state,null),_i(t,a,o,i),wi(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){o=t.stateNode;var h=t.memoizedProps,b=Ya(n,h);o.props=b;var A=o.context,U=n.contextType;d=dl,typeof U=="object"&&U!==null&&(d=zt(U));var q=n.getDerivedStateFromProps;U=typeof q=="function"||typeof o.getSnapshotBeforeUpdate=="function",h=t.pendingProps!==h,U||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(h||A!==d)&&jm(t,o,a,d),ia=!1;var R=t.memoizedState;o.state=R,_i(t,a,o,i),wi(),A=t.memoizedState,h||R!==A||ia?(typeof q=="function"&&(xc(t,n,q,a),A=t.memoizedState),(b=ia||_m(t,n,b,a,R,A,d))?(U||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=A),o.props=a,o.state=A,o.context=d,a=b):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{o=t.stateNode,Fs(e,t),d=t.memoizedProps,U=Ya(n,d),o.props=U,q=t.pendingProps,R=o.context,A=n.contextType,b=dl,typeof A=="object"&&A!==null&&(b=zt(A)),h=n.getDerivedStateFromProps,(A=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(d!==q||R!==b)&&jm(t,o,a,b),ia=!1,R=t.memoizedState,o.state=R,_i(t,a,o,i),wi();var O=t.memoizedState;d!==q||R!==O||ia||e!==null&&e.dependencies!==null&&Dr(e.dependencies)?(typeof h=="function"&&(xc(t,n,h,a),O=t.memoizedState),(U=ia||_m(t,n,U,a,R,O,b)||e!==null&&e.dependencies!==null&&Dr(e.dependencies))?(A||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(a,O,b),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(a,O,b)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||d===e.memoizedProps&&R===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&R===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=O),o.props=a,o.state=O,o.context=b,a=U):(typeof o.componentDidUpdate!="function"||d===e.memoizedProps&&R===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&R===e.memoizedState||(t.flags|=1024),a=!1)}return o=a,Wr(e,t),a=(t.flags&128)!==0,o||a?(o=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&a?(t.child=wl(t,e.child,null,i),t.child=wl(t,null,n,i)):Rt(e,t,n,i),t.memoizedState=o.state,e=t.child):e=Qn(e,t,i),e}function Hm(e,t,n,a){return hi(),t.flags|=256,Rt(e,t,n,a),t.child}var _c={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function jc(e){return{baseLanes:e,cachePool:Td()}}function Ec(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=hn),e}function qm(e,t,n){var a=t.pendingProps,i=!1,o=(t.flags&128)!==0,d;if((d=o)||(d=e!==null&&e.memoizedState===null?!1:(St.current&2)!==0),d&&(i=!0,t.flags&=-129),d=(t.flags&32)!==0,t.flags&=-33,e===null){if($e){if(i?ca(t):ua(),$e){var h=ct,b;if(b=h){e:{for(b=h,h=On;b.nodeType!==8;){if(!h){h=null;break e}if(b=En(b.nextSibling),b===null){h=null;break e}}h=b}h!==null?(t.memoizedState={dehydrated:h,treeContext:za!==null?{id:Hn,overflow:qn}:null,retryLane:536870912,hydrationErrors:null},b=Ft(18,null,null,0),b.stateNode=h,b.return=t,t.child=b,kt=t,ct=null,b=!0):b=!1}b||ka(t)}if(h=t.memoizedState,h!==null&&(h=h.dehydrated,h!==null))return su(h)?t.lanes=32:t.lanes=536870912,null;Xn(t)}return h=a.children,a=a.fallback,i?(ua(),i=t.mode,h=eo({mode:"hidden",children:h},i),a=Ma(a,i,n,null),h.return=t,a.return=t,h.sibling=a,t.child=h,i=t.child,i.memoizedState=jc(n),i.childLanes=Ec(e,d,n),t.memoizedState=_c,a):(ca(t),Tc(t,h))}if(b=e.memoizedState,b!==null&&(h=b.dehydrated,h!==null)){if(o)t.flags&256?(ca(t),t.flags&=-257,t=Ac(e,t,n)):t.memoizedState!==null?(ua(),t.child=e.child,t.flags|=128,t=null):(ua(),i=a.fallback,h=t.mode,a=eo({mode:"visible",children:a.children},h),i=Ma(i,h,n,null),i.flags|=2,a.return=t,i.return=t,a.sibling=i,t.child=a,wl(t,e.child,null,n),a=t.child,a.memoizedState=jc(n),a.childLanes=Ec(e,d,n),t.memoizedState=_c,t=i);else if(ca(t),su(h)){if(d=h.nextSibling&&h.nextSibling.dataset,d)var A=d.dgst;d=A,a=Error(c(419)),a.stack="",a.digest=d,pi({value:a,source:null,stack:null}),t=Ac(e,t,n)}else if(_t||gi(e,t,n,!1),d=(n&e.childLanes)!==0,_t||d){if(d=We,d!==null&&(a=n&-n,a=(a&42)!==0?1:ti(a),a=(a&(d.suspendedLanes|n))!==0?0:a,a!==0&&a!==b.retryLane))throw b.retryLane=a,fl(e,a),an(d,e,a),Nm;h.data==="$?"||Qc(),t=Ac(e,t,n)}else h.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=b.treeContext,ct=En(h.nextSibling),kt=t,$e=!0,Ua=null,On=!1,e!==null&&(fn[dn++]=Hn,fn[dn++]=qn,fn[dn++]=za,Hn=e.id,qn=e.overflow,za=t),t=Tc(t,a.children),t.flags|=4096);return t}return i?(ua(),i=a.fallback,h=t.mode,b=e.child,A=b.sibling,a=Bn(b,{mode:"hidden",children:a.children}),a.subtreeFlags=b.subtreeFlags&65011712,A!==null?i=Bn(A,i):(i=Ma(i,h,n,null),i.flags|=2),i.return=t,a.return=t,a.sibling=i,t.child=a,a=i,i=t.child,h=e.child.memoizedState,h===null?h=jc(n):(b=h.cachePool,b!==null?(A=bt._currentValue,b=b.parent!==A?{parent:A,pool:A}:b):b=Td(),h={baseLanes:h.baseLanes|n,cachePool:b}),i.memoizedState=h,i.childLanes=Ec(e,d,n),t.memoizedState=_c,a):(ca(t),n=e.child,e=n.sibling,n=Bn(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(d=t.deletions,d===null?(t.deletions=[e],t.flags|=16):d.push(e)),t.child=n,t.memoizedState=null,n)}function Tc(e,t){return t=eo({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function eo(e,t){return e=Ft(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function Ac(e,t,n){return wl(t,e.child,null,n),e=Tc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ym(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Qs(e.return,t,n)}function Rc(e,t,n,a,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=n,o.tailMode=i)}function Gm(e,t,n){var a=t.pendingProps,i=a.revealOrder,o=a.tail;if(Rt(e,t,a.children,n),a=St.current,(a&2)!==0)a=a&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ym(e,n,t);else if(e.tag===19)Ym(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}a&=1}switch(P(St,a),i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&Ir(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Rc(t,!1,i,n,o);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ir(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Rc(t,!0,n,null,o);break;case"together":Rc(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Qn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),pa|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(gi(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,n=Bn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Bn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Cc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Dr(e)))}function gy(e,t,n){switch(t.tag){case 3:we(t,t.stateNode.containerInfo),la(t,bt,e.memoizedState.cache),hi();break;case 27:case 5:Ut(t);break;case 4:we(t,t.stateNode.containerInfo);break;case 10:la(t,t.type,t.memoizedProps.value);break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(ca(t),t.flags|=128,null):(n&t.child.childLanes)!==0?qm(e,t,n):(ca(t),e=Qn(e,t,n),e!==null?e.sibling:null);ca(t);break;case 19:var i=(e.flags&128)!==0;if(a=(n&t.childLanes)!==0,a||(gi(e,t,n,!1),a=(n&t.childLanes)!==0),i){if(a)return Gm(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),P(St,St.current),a)break;return null;case 22:case 23:return t.lanes=0,Um(e,t,n);case 24:la(t,bt,e.memoizedState.cache)}return Qn(e,t,n)}function $m(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)_t=!0;else{if(!Cc(e,n)&&(t.flags&128)===0)return _t=!1,gy(e,t,n);_t=(e.flags&131072)!==0}else _t=!1,$e&&(t.flags&1048576)!==0&&xd(t,zr,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var a=t.elementType,i=a._init;if(a=i(a._payload),t.type=a,typeof a=="function")Bs(a)?(e=Ya(a,e),t.tag=1,t=Bm(null,t,a,e,n)):(t.tag=0,t=wc(null,t,a,e,n));else{if(a!=null){if(i=a.$$typeof,i===ae){t.tag=11,t=Mm(null,t,a,e,n);break e}else if(i===X){t.tag=14,t=zm(null,t,a,e,n);break e}}throw t=Se(a)||a,Error(c(306,t,""))}}return t;case 0:return wc(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,i=Ya(a,t.pendingProps),Bm(e,t,a,i,n);case 3:e:{if(we(t,t.stateNode.containerInfo),e===null)throw Error(c(387));a=t.pendingProps;var o=t.memoizedState;i=o.element,Fs(e,t),_i(t,a,null,n);var d=t.memoizedState;if(a=d.cache,la(t,bt,a),a!==o.cache&&Vs(t,[bt],n,!0),wi(),a=d.element,o.isDehydrated)if(o={element:a,isDehydrated:!1,cache:d.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Hm(e,t,a,n);break e}else if(a!==i){i=cn(Error(c(424)),t),pi(i),t=Hm(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(ct=En(e.firstChild),kt=t,$e=!0,Ua=null,On=!0,n=Sm(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(hi(),a===i){t=Qn(e,t,n);break e}Rt(e,t,a,n)}t=t.child}return t;case 26:return Wr(e,t),e===null?(n=Zh(t.type,null,t.pendingProps,null))?t.memoizedState=n:$e||(n=t.type,e=t.pendingProps,a=po(ue.current).createElement(n),a[Mt]=t,a[Yt]=e,Ot(a,n,e),wt(a),t.stateNode=a):t.memoizedState=Zh(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ut(t),e===null&&$e&&(a=t.stateNode=Xh(t.type,t.pendingProps,ue.current),kt=t,On=!0,i=ct,xa(t.type)?(cu=i,ct=En(a.firstChild)):ct=i),Rt(e,t,t.pendingProps.children,n),Wr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&$e&&((i=a=ct)&&(a=Xy(a,t.type,t.pendingProps,On),a!==null?(t.stateNode=a,kt=t,ct=En(a.firstChild),On=!1,i=!0):i=!1),i||ka(t)),Ut(t),i=t.type,o=t.pendingProps,d=e!==null?e.memoizedProps:null,a=o.children,iu(i,o)?a=null:d!==null&&iu(i,d)&&(t.flags|=32),t.memoizedState!==null&&(i=lc(e,t,sy,null,null,n),Qi._currentValue=i),Wr(e,t),Rt(e,t,a,n),t.child;case 6:return e===null&&$e&&((e=n=ct)&&(n=Qy(n,t.pendingProps,On),n!==null?(t.stateNode=n,kt=t,ct=null,e=!0):e=!1),e||ka(t)),null;case 13:return qm(e,t,n);case 4:return we(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=wl(t,null,a,n):Rt(e,t,a,n),t.child;case 11:return Mm(e,t,t.type,t.pendingProps,n);case 7:return Rt(e,t,t.pendingProps,n),t.child;case 8:return Rt(e,t,t.pendingProps.children,n),t.child;case 12:return Rt(e,t,t.pendingProps.children,n),t.child;case 10:return a=t.pendingProps,la(t,t.type,a.value),Rt(e,t,a.children,n),t.child;case 9:return i=t.type._context,a=t.pendingProps.children,Ba(t),i=zt(i),a=a(i),t.flags|=1,Rt(e,t,a,n),t.child;case 14:return zm(e,t,t.type,t.pendingProps,n);case 15:return Dm(e,t,t.type,t.pendingProps,n);case 19:return Gm(e,t,n);case 31:return a=t.pendingProps,n=t.mode,a={mode:a.mode,children:a.children},e===null?(n=eo(a,n),n.ref=t.ref,t.child=n,n.return=t,t=n):(n=Bn(e.child,a),n.ref=t.ref,t.child=n,n.return=t,t=n),t;case 22:return Um(e,t,n);case 24:return Ba(t),a=zt(bt),e===null?(i=Ks(),i===null&&(i=We,o=Zs(),i.pooledCache=o,o.refCount++,o!==null&&(i.pooledCacheLanes|=n),i=o),t.memoizedState={parent:a,cache:i},Ps(t),la(t,bt,i)):((e.lanes&n)!==0&&(Fs(e,t),_i(t,null,null,n),wi()),i=e.memoizedState,o=t.memoizedState,i.parent!==a?(i={parent:a,cache:a},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),la(t,bt,a)):(a=o.cache,la(t,bt,a),a!==i.cache&&Vs(t,[bt],n,!0))),Rt(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(c(156,t.tag))}function Vn(e){e.flags|=4}function Xm(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Fh(t)){if(t=mn.current,t!==null&&((ke&4194048)===ke?Nn!==null:(ke&62914560)!==ke&&(ke&536870912)===0||t!==Nn))throw bi=Is,Ad;e.flags|=8192}}function to(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?ta():536870912,e.lanes|=t,Tl|=t)}function Oi(e,t){if(!$e)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function rt(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&65011712,a|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function yy(e,t,n){var a=t.pendingProps;switch(Gs(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return rt(t),null;case 1:return rt(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Gn(bt),et(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(mi(t)?Vn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,wd())),rt(t),null;case 26:return n=t.memoizedState,e===null?(Vn(t),n!==null?(rt(t),Xm(t,n)):(rt(t),t.flags&=-16777217)):n?n!==e.memoizedState?(Vn(t),rt(t),Xm(t,n)):(rt(t),t.flags&=-16777217):(e.memoizedProps!==a&&Vn(t),rt(t),t.flags&=-16777217),null;case 27:vt(t),n=ue.current;var i=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Vn(t);else{if(!a){if(t.stateNode===null)throw Error(c(166));return rt(t),null}e=se.current,mi(t)?bd(t):(e=Xh(i,a,n),t.stateNode=e,Vn(t))}return rt(t),null;case 5:if(vt(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Vn(t);else{if(!a){if(t.stateNode===null)throw Error(c(166));return rt(t),null}if(e=se.current,mi(t))bd(t);else{switch(i=po(ue.current),e){case 1:e=i.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=i.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=i.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=i.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof a.is=="string"?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?e.multiple=!0:a.size&&(e.size=a.size);break;default:e=typeof a.is=="string"?i.createElement(n,{is:a.is}):i.createElement(n)}}e[Mt]=t,e[Yt]=a;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)e.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=e;e:switch(Ot(e,n,a),n){case"button":case"input":case"select":case"textarea":e=!!a.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&Vn(t)}}return rt(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Vn(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(c(166));if(e=ue.current,mi(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,i=kt,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}e[Mt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Lh(e.nodeValue,n)),e||ka(t)}else e=po(e).createTextNode(a),e[Mt]=t,t.stateNode=e}return rt(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=mi(t),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(c(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(c(317));i[Mt]=t}else hi(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;rt(t),i=!1}else i=wd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Xn(t),t):(Xn(t),null)}if(Xn(t),(t.flags&128)!==0)return t.lanes=n,t;if(n=a!==null,e=e!==null&&e.memoizedState!==null,n){a=t.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool);var o=null;a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(o=a.memoizedState.cachePool.pool),o!==i&&(a.flags|=2048)}return n!==e&&n&&(t.child.flags|=8192),to(t,t.updateQueue),rt(t),null;case 4:return et(),e===null&&eu(t.stateNode.containerInfo),rt(t),null;case 10:return Gn(t.type),rt(t),null;case 19:if(J(St),i=t.memoizedState,i===null)return rt(t),null;if(a=(t.flags&128)!==0,o=i.rendering,o===null)if(a)Oi(i,!1);else{if(ut!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Ir(e),o!==null){for(t.flags|=128,Oi(i,!1),e=o.updateQueue,t.updateQueue=e,to(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)vd(n,e),n=n.sibling;return P(St,St.current&1|2),t.child}e=e.sibling}i.tail!==null&&he()>lo&&(t.flags|=128,a=!0,Oi(i,!1),t.lanes=4194304)}else{if(!a)if(e=Ir(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,to(t,e),Oi(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!$e)return rt(t),null}else 2*he()-i.renderingStartTime>lo&&n!==536870912&&(t.flags|=128,a=!0,Oi(i,!1),t.lanes=4194304);i.isBackwards?(o.sibling=t.child,t.child=o):(e=i.last,e!==null?e.sibling=o:t.child=o,i.last=o)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=he(),t.sibling=null,e=St.current,P(St,a?e&1|2:e&1),t):(rt(t),null);case 22:case 23:return Xn(t),nc(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(rt(t),t.subtreeFlags&6&&(t.flags|=8192)):rt(t),n=t.updateQueue,n!==null&&to(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&J(Ha),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Gn(bt),rt(t),null;case 25:return null;case 30:return null}throw Error(c(156,t.tag))}function vy(e,t){switch(Gs(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Gn(bt),et(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return vt(t),null;case 13:if(Xn(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));hi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return J(St),null;case 4:return et(),null;case 10:return Gn(t.type),null;case 22:case 23:return Xn(t),nc(),e!==null&&J(Ha),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Gn(bt),null;case 25:return null;default:return null}}function Qm(e,t){switch(Gs(t),t.tag){case 3:Gn(bt),et();break;case 26:case 27:case 5:vt(t);break;case 4:et();break;case 13:Xn(t);break;case 19:J(St);break;case 10:Gn(t.type);break;case 22:case 23:Xn(t),nc(),e!==null&&J(Ha);break;case 24:Gn(bt)}}function Ni(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){a=void 0;var o=n.create,d=n.inst;a=o(),d.destroy=a}n=n.next}while(n!==i)}}catch(h){Fe(t,t.return,h)}}function fa(e,t,n){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var o=i.next;a=o;do{if((a.tag&e)===e){var d=a.inst,h=d.destroy;if(h!==void 0){d.destroy=void 0,i=t;var b=n,A=h;try{A()}catch(U){Fe(i,b,U)}}}a=a.next}while(a!==o)}}catch(U){Fe(t,t.return,U)}}function Vm(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{zd(t,n)}catch(a){Fe(e,e.return,a)}}}function Zm(e,t,n){n.props=Ya(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Fe(e,t,a)}}function Mi(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(i){Fe(e,t,i)}}function Mn(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(i){Fe(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){Fe(e,t,i)}else n.current=null}function Jm(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){Fe(e,e.return,i)}}function Oc(e,t,n){try{var a=e.stateNode;Hy(a,e.type,n,t),a[Yt]=t}catch(i){Fe(e,e.return,i)}}function Km(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&xa(e.type)||e.tag===4}function Nc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Km(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&xa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Mc(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ho));else if(a!==4&&(a===27&&xa(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Mc(e,t,n),e=e.sibling;e!==null;)Mc(e,t,n),e=e.sibling}function no(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(a!==4&&(a===27&&xa(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(no(e,t,n),e=e.sibling;e!==null;)no(e,t,n),e=e.sibling}function Im(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Ot(t,a,n),t[Mt]=e,t[Yt]=n}catch(o){Fe(e,e.return,o)}}var Zn=!1,mt=!1,zc=!1,Pm=typeof WeakSet=="function"?WeakSet:Set,jt=null;function xy(e,t){if(e=e.containerInfo,au=So,e=sd(e),Ns(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var i=a.anchorOffset,o=a.focusNode;a=a.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var d=0,h=-1,b=-1,A=0,U=0,q=e,R=null;t:for(;;){for(var O;q!==n||i!==0&&q.nodeType!==3||(h=d+i),q!==o||a!==0&&q.nodeType!==3||(b=d+a),q.nodeType===3&&(d+=q.nodeValue.length),(O=q.firstChild)!==null;)R=q,q=O;for(;;){if(q===e)break t;if(R===n&&++A===i&&(h=d),R===o&&++U===a&&(b=d),(O=q.nextSibling)!==null)break;q=R,R=q.parentNode}q=O}n=h===-1||b===-1?null:{start:h,end:b}}else n=null}n=n||{start:0,end:0}}else n=null;for(lu={focusedElem:e,selectionRange:n},So=!1,jt=t;jt!==null;)if(t=jt,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,jt=e;else for(;jt!==null;){switch(t=jt,o=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&o!==null){e=void 0,n=t,i=o.memoizedProps,o=o.memoizedState,a=n.stateNode;try{var ve=Ya(n.type,i,n.elementType===n.type);e=a.getSnapshotBeforeUpdate(ve,o),a.__reactInternalSnapshotBeforeUpdate=e}catch(pe){Fe(n,n.return,pe)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ou(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":ou(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(c(163))}if(e=t.sibling,e!==null){e.return=t.return,jt=e;break}jt=t.return}}function Fm(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:da(e,n),a&4&&Ni(5,n);break;case 1:if(da(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(d){Fe(n,n.return,d)}else{var i=Ya(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(d){Fe(n,n.return,d)}}a&64&&Vm(n),a&512&&Mi(n,n.return);break;case 3:if(da(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{zd(e,t)}catch(d){Fe(n,n.return,d)}}break;case 27:t===null&&a&4&&Im(n);case 26:case 5:da(e,n),t===null&&a&4&&Jm(n),a&512&&Mi(n,n.return);break;case 12:da(e,n);break;case 13:da(e,n),a&4&&th(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ry.bind(null,n),Vy(e,n))));break;case 22:if(a=n.memoizedState!==null||Zn,!a){t=t!==null&&t.memoizedState!==null||mt,i=Zn;var o=mt;Zn=a,(mt=t)&&!o?ma(e,n,(n.subtreeFlags&8772)!==0):da(e,n),Zn=i,mt=o}break;case 30:break;default:da(e,n)}}function Wm(e){var t=e.alternate;t!==null&&(e.alternate=null,Wm(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&ds(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var nt=null,Xt=!1;function Jn(e,t,n){for(n=n.child;n!==null;)eh(e,t,n),n=n.sibling}function eh(e,t,n){if($&&typeof $.onCommitFiberUnmount=="function")try{$.onCommitFiberUnmount(W,n)}catch{}switch(n.tag){case 26:mt||Mn(n,t),Jn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:mt||Mn(n,t);var a=nt,i=Xt;xa(n.type)&&(nt=n.stateNode,Xt=!1),Jn(e,t,n),Yi(n.stateNode),nt=a,Xt=i;break;case 5:mt||Mn(n,t);case 6:if(a=nt,i=Xt,nt=null,Jn(e,t,n),nt=a,Xt=i,nt!==null)if(Xt)try{(nt.nodeType===9?nt.body:nt.nodeName==="HTML"?nt.ownerDocument.body:nt).removeChild(n.stateNode)}catch(o){Fe(n,t,o)}else try{nt.removeChild(n.stateNode)}catch(o){Fe(n,t,o)}break;case 18:nt!==null&&(Xt?(e=nt,Gh(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Ki(e)):Gh(nt,n.stateNode));break;case 4:a=nt,i=Xt,nt=n.stateNode.containerInfo,Xt=!0,Jn(e,t,n),nt=a,Xt=i;break;case 0:case 11:case 14:case 15:mt||fa(2,n,t),mt||fa(4,n,t),Jn(e,t,n);break;case 1:mt||(Mn(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Zm(n,t,a)),Jn(e,t,n);break;case 21:Jn(e,t,n);break;case 22:mt=(a=mt)||n.memoizedState!==null,Jn(e,t,n),mt=a;break;default:Jn(e,t,n)}}function th(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ki(e)}catch(n){Fe(t,t.return,n)}}function by(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Pm),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Pm),t;default:throw Error(c(435,e.tag))}}function Dc(e,t){var n=by(e);t.forEach(function(a){var i=Cy.bind(null,e,a);n.has(a)||(n.add(a),a.then(i,i))})}function Wt(e,t){var n=t.deletions;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a],o=e,d=t,h=d;e:for(;h!==null;){switch(h.tag){case 27:if(xa(h.type)){nt=h.stateNode,Xt=!1;break e}break;case 5:nt=h.stateNode,Xt=!1;break e;case 3:case 4:nt=h.stateNode.containerInfo,Xt=!0;break e}h=h.return}if(nt===null)throw Error(c(160));eh(o,d,i),nt=null,Xt=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)nh(t,e),t=t.sibling}var jn=null;function nh(e,t){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Wt(t,e),en(e),a&4&&(fa(3,e,e.return),Ni(3,e),fa(5,e,e.return));break;case 1:Wt(t,e),en(e),a&512&&(mt||n===null||Mn(n,n.return)),a&64&&Zn&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var i=jn;if(Wt(t,e),en(e),a&512&&(mt||n===null||Mn(n,n.return)),a&4){var o=n!==null?n.memoizedState:null;if(a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null){e:{a=e.type,n=e.memoizedProps,i=i.ownerDocument||i;t:switch(a){case"title":o=i.getElementsByTagName("title")[0],(!o||o[ni]||o[Mt]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=i.createElement(a),i.head.insertBefore(o,i.querySelector("head > title"))),Ot(o,a,n),o[Mt]=e,wt(o),a=o;break e;case"link":var d=Ih("link","href",i).get(a+(n.href||""));if(d){for(var h=0;h<d.length;h++)if(o=d[h],o.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&o.getAttribute("rel")===(n.rel==null?null:n.rel)&&o.getAttribute("title")===(n.title==null?null:n.title)&&o.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){d.splice(h,1);break t}}o=i.createElement(a),Ot(o,a,n),i.head.appendChild(o);break;case"meta":if(d=Ih("meta","content",i).get(a+(n.content||""))){for(h=0;h<d.length;h++)if(o=d[h],o.getAttribute("content")===(n.content==null?null:""+n.content)&&o.getAttribute("name")===(n.name==null?null:n.name)&&o.getAttribute("property")===(n.property==null?null:n.property)&&o.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute("charset")===(n.charSet==null?null:n.charSet)){d.splice(h,1);break t}}o=i.createElement(a),Ot(o,a,n),i.head.appendChild(o);break;default:throw Error(c(468,a))}o[Mt]=e,wt(o),a=o}e.stateNode=a}else Ph(i,e.type,e.stateNode);else e.stateNode=Kh(i,a,e.memoizedProps);else o!==a?(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,a===null?Ph(i,e.type,e.stateNode):Kh(i,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Oc(e,e.memoizedProps,n.memoizedProps)}break;case 27:Wt(t,e),en(e),a&512&&(mt||n===null||Mn(n,n.return)),n!==null&&a&4&&Oc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Wt(t,e),en(e),a&512&&(mt||n===null||Mn(n,n.return)),e.flags&32){i=e.stateNode;try{ll(i,"")}catch(O){Fe(e,e.return,O)}}a&4&&e.stateNode!=null&&(i=e.memoizedProps,Oc(e,i,n!==null?n.memoizedProps:i)),a&1024&&(zc=!0);break;case 6:if(Wt(t,e),en(e),a&4){if(e.stateNode===null)throw Error(c(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a}catch(O){Fe(e,e.return,O)}}break;case 3:if(vo=null,i=jn,jn=go(t.containerInfo),Wt(t,e),jn=i,en(e),a&4&&n!==null&&n.memoizedState.isDehydrated)try{Ki(t.containerInfo)}catch(O){Fe(e,e.return,O)}zc&&(zc=!1,ah(e));break;case 4:a=jn,jn=go(e.stateNode.containerInfo),Wt(t,e),en(e),jn=a;break;case 12:Wt(t,e),en(e);break;case 13:Wt(t,e),en(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(qc=he()),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Dc(e,a)));break;case 22:i=e.memoizedState!==null;var b=n!==null&&n.memoizedState!==null,A=Zn,U=mt;if(Zn=A||i,mt=U||b,Wt(t,e),mt=U,Zn=A,en(e),a&8192)e:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(n===null||b||Zn||mt||Ga(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){b=n=t;try{if(o=b.stateNode,i)d=o.style,typeof d.setProperty=="function"?d.setProperty("display","none","important"):d.display="none";else{h=b.stateNode;var q=b.memoizedProps.style,R=q!=null&&q.hasOwnProperty("display")?q.display:null;h.style.display=R==null||typeof R=="boolean"?"":(""+R).trim()}}catch(O){Fe(b,b.return,O)}}}else if(t.tag===6){if(n===null){b=t;try{b.stateNode.nodeValue=i?"":b.memoizedProps}catch(O){Fe(b,b.return,O)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=e.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,Dc(e,n))));break;case 19:Wt(t,e),en(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Dc(e,a)));break;case 30:break;case 21:break;default:Wt(t,e),en(e)}}function en(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Km(a)){n=a;break}a=a.return}if(n==null)throw Error(c(160));switch(n.tag){case 27:var i=n.stateNode,o=Nc(e);no(e,o,i);break;case 5:var d=n.stateNode;n.flags&32&&(ll(d,""),n.flags&=-33);var h=Nc(e);no(e,h,d);break;case 3:case 4:var b=n.stateNode.containerInfo,A=Nc(e);Mc(e,A,b);break;default:throw Error(c(161))}}catch(U){Fe(e,e.return,U)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ah(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;ah(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function da(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Fm(e,t.alternate,t),t=t.sibling}function Ga(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:fa(4,t,t.return),Ga(t);break;case 1:Mn(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&Zm(t,t.return,n),Ga(t);break;case 27:Yi(t.stateNode);case 26:case 5:Mn(t,t.return),Ga(t);break;case 22:t.memoizedState===null&&Ga(t);break;case 30:Ga(t);break;default:Ga(t)}e=e.sibling}}function ma(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,i=e,o=t,d=o.flags;switch(o.tag){case 0:case 11:case 15:ma(i,o,n),Ni(4,o);break;case 1:if(ma(i,o,n),a=o,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(A){Fe(a,a.return,A)}if(a=o,i=a.updateQueue,i!==null){var h=a.stateNode;try{var b=i.shared.hiddenCallbacks;if(b!==null)for(i.shared.hiddenCallbacks=null,i=0;i<b.length;i++)Md(b[i],h)}catch(A){Fe(a,a.return,A)}}n&&d&64&&Vm(o),Mi(o,o.return);break;case 27:Im(o);case 26:case 5:ma(i,o,n),n&&a===null&&d&4&&Jm(o),Mi(o,o.return);break;case 12:ma(i,o,n);break;case 13:ma(i,o,n),n&&d&4&&th(i,o);break;case 22:o.memoizedState===null&&ma(i,o,n),Mi(o,o.return);break;case 30:break;default:ma(i,o,n)}t=t.sibling}}function Uc(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&yi(n))}function kc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&yi(e))}function zn(e,t,n,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)lh(e,t,n,a),t=t.sibling}function lh(e,t,n,a){var i=t.flags;switch(t.tag){case 0:case 11:case 15:zn(e,t,n,a),i&2048&&Ni(9,t);break;case 1:zn(e,t,n,a);break;case 3:zn(e,t,n,a),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&yi(e)));break;case 12:if(i&2048){zn(e,t,n,a),e=t.stateNode;try{var o=t.memoizedProps,d=o.id,h=o.onPostCommit;typeof h=="function"&&h(d,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(b){Fe(t,t.return,b)}}else zn(e,t,n,a);break;case 13:zn(e,t,n,a);break;case 23:break;case 22:o=t.stateNode,d=t.alternate,t.memoizedState!==null?o._visibility&2?zn(e,t,n,a):zi(e,t):o._visibility&2?zn(e,t,n,a):(o._visibility|=2,_l(e,t,n,a,(t.subtreeFlags&10256)!==0)),i&2048&&Uc(d,t);break;case 24:zn(e,t,n,a),i&2048&&kc(t.alternate,t);break;default:zn(e,t,n,a)}}function _l(e,t,n,a,i){for(i=i&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var o=e,d=t,h=n,b=a,A=d.flags;switch(d.tag){case 0:case 11:case 15:_l(o,d,h,b,i),Ni(8,d);break;case 23:break;case 22:var U=d.stateNode;d.memoizedState!==null?U._visibility&2?_l(o,d,h,b,i):zi(o,d):(U._visibility|=2,_l(o,d,h,b,i)),i&&A&2048&&Uc(d.alternate,d);break;case 24:_l(o,d,h,b,i),i&&A&2048&&kc(d.alternate,d);break;default:_l(o,d,h,b,i)}t=t.sibling}}function zi(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,i=a.flags;switch(a.tag){case 22:zi(n,a),i&2048&&Uc(a.alternate,a);break;case 24:zi(n,a),i&2048&&kc(a.alternate,a);break;default:zi(n,a)}t=t.sibling}}var Di=8192;function jl(e){if(e.subtreeFlags&Di)for(e=e.child;e!==null;)ih(e),e=e.sibling}function ih(e){switch(e.tag){case 26:jl(e),e.flags&Di&&e.memoizedState!==null&&i1(jn,e.memoizedState,e.memoizedProps);break;case 5:jl(e);break;case 3:case 4:var t=jn;jn=go(e.stateNode.containerInfo),jl(e),jn=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=Di,Di=16777216,jl(e),Di=t):jl(e));break;default:jl(e)}}function rh(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ui(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];jt=a,sh(a,e)}rh(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)oh(e),e=e.sibling}function oh(e){switch(e.tag){case 0:case 11:case 15:Ui(e),e.flags&2048&&fa(9,e,e.return);break;case 3:Ui(e);break;case 12:Ui(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ao(e)):Ui(e);break;default:Ui(e)}}function ao(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];jt=a,sh(a,e)}rh(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:fa(8,t,t.return),ao(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,ao(t));break;default:ao(t)}e=e.sibling}}function sh(e,t){for(;jt!==null;){var n=jt;switch(n.tag){case 0:case 11:case 15:fa(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:yi(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,jt=a;else e:for(n=e;jt!==null;){a=jt;var i=a.sibling,o=a.return;if(Wm(a),a===n){jt=null;break e}if(i!==null){i.return=o,jt=i;break e}jt=o}}}var Sy={getCacheForType:function(e){var t=zt(bt),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n}},wy=typeof WeakMap=="function"?WeakMap:Map,Ve=0,We=null,ze=null,ke=0,Ze=0,tn=null,ha=!1,El=!1,Lc=!1,Kn=0,ut=0,pa=0,$a=0,Bc=0,hn=0,Tl=0,ki=null,Qt=null,Hc=!1,qc=0,lo=1/0,io=null,ga=null,Ct=0,ya=null,Al=null,Rl=0,Yc=0,Gc=null,ch=null,Li=0,$c=null;function nn(){if((Ve&2)!==0&&ke!==0)return ke&-ke;if(M.T!==null){var e=pl;return e!==0?e:Ic()}return Ef()}function uh(){hn===0&&(hn=(ke&536870912)===0||$e?Sn():536870912);var e=mn.current;return e!==null&&(e.flags|=32),hn}function an(e,t,n){(e===We&&(Ze===2||Ze===9)||e.cancelPendingCommit!==null)&&(Cl(e,0),va(e,ke,hn,!1)),Aa(e,n),((Ve&2)===0||e!==We)&&(e===We&&((Ve&2)===0&&($a|=n),ut===4&&va(e,ke,hn,!1)),Dn(e))}function fh(e,t,n){if((Ve&6)!==0)throw Error(c(327));var a=!n&&(t&124)===0&&(t&e.expiredLanes)===0||xt(e,t),i=a?Ey(e,t):Vc(e,t,!0),o=a;do{if(i===0){El&&!a&&va(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!_y(n)){i=Vc(e,t,!1),o=!1;continue}if(i===2){if(o=t,e.errorRecoveryDisabledLanes&o)var d=0;else d=e.pendingLanes&-536870913,d=d!==0?d:d&536870912?536870912:0;if(d!==0){t=d;e:{var h=e;i=ki;var b=h.current.memoizedState.isDehydrated;if(b&&(Cl(h,d).flags|=256),d=Vc(h,d,!1),d!==2){if(Lc&&!b){h.errorRecoveryDisabledLanes|=o,$a|=o,i=4;break e}o=Qt,Qt=i,o!==null&&(Qt===null?Qt=o:Qt.push.apply(Qt,o))}i=d}if(o=!1,i!==2)continue}}if(i===1){Cl(e,0),va(e,t,0,!0);break}e:{switch(a=e,o=i,o){case 0:case 1:throw Error(c(345));case 4:if((t&4194048)!==t)break;case 6:va(a,t,hn,!ha);break e;case 2:Qt=null;break;case 3:case 5:break;default:throw Error(c(329))}if((t&62914560)===t&&(i=qc+300-he(),10<i)){if(va(a,t,hn,!ha),Be(a,0,!0)!==0)break e;a.timeoutHandle=qh(dh.bind(null,a,n,Qt,io,Hc,t,hn,$a,Tl,ha,o,2,-0,0),i);break e}dh(a,n,Qt,io,Hc,t,hn,$a,Tl,ha,o,0,-0,0)}}break}while(!0);Dn(e)}function dh(e,t,n,a,i,o,d,h,b,A,U,q,R,O){if(e.timeoutHandle=-1,q=t.subtreeFlags,(q&8192||(q&16785408)===16785408)&&(Xi={stylesheets:null,count:0,unsuspend:l1},ih(t),q=r1(),q!==null)){e.cancelPendingCommit=q(xh.bind(null,e,t,o,n,a,i,d,h,b,U,1,R,O)),va(e,o,d,!A);return}xh(e,t,o,n,a,i,d,h,b)}function _y(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],o=i.getSnapshot;i=i.value;try{if(!Pt(o(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function va(e,t,n,a){t&=~Bc,t&=~$a,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var i=t;0<i;){var o=31-je(i),d=1<<o;a[o]=-1,i&=~d}n!==0&&wn(e,n,t)}function ro(){return(Ve&6)===0?(Bi(0),!1):!0}function Xc(){if(ze!==null){if(Ze===0)var e=ze.return;else e=ze,Yn=La=null,oc(e),Sl=null,Ri=0,e=ze;for(;e!==null;)Qm(e.alternate,e),e=e.return;ze=null}}function Cl(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,Yy(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Xc(),We=e,ze=n=Bn(e.current,null),ke=t,Ze=0,tn=null,ha=!1,El=xt(e,t),Lc=!1,Tl=hn=Bc=$a=pa=ut=0,Qt=ki=null,Hc=!1,(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var i=31-je(a),o=1<<i;t|=e[i],a&=~o}return Kn=t,Rr(),n}function mh(e,t){Oe=null,M.H=Zr,t===xi||t===Lr?(t=Od(),Ze=3):t===Ad?(t=Od(),Ze=4):Ze=t===Nm?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,tn=t,ze===null&&(ut=1,Fr(e,cn(t,e.current)))}function hh(){var e=M.H;return M.H=Zr,e===null?Zr:e}function ph(){var e=M.A;return M.A=Sy,e}function Qc(){ut=4,ha||(ke&4194048)!==ke&&mn.current!==null||(El=!0),(pa&134217727)===0&&($a&134217727)===0||We===null||va(We,ke,hn,!1)}function Vc(e,t,n){var a=Ve;Ve|=2;var i=hh(),o=ph();(We!==e||ke!==t)&&(io=null,Cl(e,t)),t=!1;var d=ut;e:do try{if(Ze!==0&&ze!==null){var h=ze,b=tn;switch(Ze){case 8:Xc(),d=6;break e;case 3:case 2:case 9:case 6:mn.current===null&&(t=!0);var A=Ze;if(Ze=0,tn=null,Ol(e,h,b,A),n&&El){d=0;break e}break;default:A=Ze,Ze=0,tn=null,Ol(e,h,b,A)}}jy(),d=ut;break}catch(U){mh(e,U)}while(!0);return t&&e.shellSuspendCounter++,Yn=La=null,Ve=a,M.H=i,M.A=o,ze===null&&(We=null,ke=0,Rr()),d}function jy(){for(;ze!==null;)gh(ze)}function Ey(e,t){var n=Ve;Ve|=2;var a=hh(),i=ph();We!==e||ke!==t?(io=null,lo=he()+500,Cl(e,t)):El=xt(e,t);e:do try{if(Ze!==0&&ze!==null){t=ze;var o=tn;t:switch(Ze){case 1:Ze=0,tn=null,Ol(e,t,o,1);break;case 2:case 9:if(Rd(o)){Ze=0,tn=null,yh(t);break}t=function(){Ze!==2&&Ze!==9||We!==e||(Ze=7),Dn(e)},o.then(t,t);break e;case 3:Ze=7;break e;case 4:Ze=5;break e;case 7:Rd(o)?(Ze=0,tn=null,yh(t)):(Ze=0,tn=null,Ol(e,t,o,7));break;case 5:var d=null;switch(ze.tag){case 26:d=ze.memoizedState;case 5:case 27:var h=ze;if(!d||Fh(d)){Ze=0,tn=null;var b=h.sibling;if(b!==null)ze=b;else{var A=h.return;A!==null?(ze=A,oo(A)):ze=null}break t}}Ze=0,tn=null,Ol(e,t,o,5);break;case 6:Ze=0,tn=null,Ol(e,t,o,6);break;case 8:Xc(),ut=6;break e;default:throw Error(c(462))}}Ty();break}catch(U){mh(e,U)}while(!0);return Yn=La=null,M.H=a,M.A=i,Ve=n,ze!==null?0:(We=null,ke=0,Rr(),ut)}function Ty(){for(;ze!==null&&!ft();)gh(ze)}function gh(e){var t=$m(e.alternate,e,Kn);e.memoizedProps=e.pendingProps,t===null?oo(e):ze=t}function yh(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Lm(n,t,t.pendingProps,t.type,void 0,ke);break;case 11:t=Lm(n,t,t.pendingProps,t.type.render,t.ref,ke);break;case 5:oc(t);default:Qm(n,t),t=ze=vd(t,Kn),t=$m(n,t,Kn)}e.memoizedProps=e.pendingProps,t===null?oo(e):ze=t}function Ol(e,t,n,a){Yn=La=null,oc(t),Sl=null,Ri=0;var i=t.return;try{if(py(e,i,t,n,ke)){ut=1,Fr(e,cn(n,e.current)),ze=null;return}}catch(o){if(i!==null)throw ze=i,o;ut=1,Fr(e,cn(n,e.current)),ze=null;return}t.flags&32768?($e||a===1?e=!0:El||(ke&536870912)!==0?e=!1:(ha=e=!0,(a===2||a===9||a===3||a===6)&&(a=mn.current,a!==null&&a.tag===13&&(a.flags|=16384))),vh(t,e)):oo(t)}function oo(e){var t=e;do{if((t.flags&32768)!==0){vh(t,ha);return}e=t.return;var n=yy(t.alternate,t,Kn);if(n!==null){ze=n;return}if(t=t.sibling,t!==null){ze=t;return}ze=t=e}while(t!==null);ut===0&&(ut=5)}function vh(e,t){do{var n=vy(e.alternate,e);if(n!==null){n.flags&=32767,ze=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ze=e;return}ze=e=n}while(e!==null);ut=6,ze=null}function xh(e,t,n,a,i,o,d,h,b){e.cancelPendingCommit=null;do so();while(Ct!==0);if((Ve&6)!==0)throw Error(c(327));if(t!==null){if(t===e.current)throw Error(c(177));if(o=t.lanes|t.childLanes,o|=ks,gr(e,n,o,d,h,b),e===We&&(ze=We=null,ke=0),Al=t,ya=e,Rl=n,Yc=o,Gc=i,ch=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Oy(ee,function(){return jh(),null})):(e.callbackNode=null,e.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=M.T,M.T=null,i=Z.p,Z.p=2,d=Ve,Ve|=4;try{xy(e,t,n)}finally{Ve=d,Z.p=i,M.T=a}}Ct=1,bh(),Sh(),wh()}}function bh(){if(Ct===1){Ct=0;var e=ya,t=Al,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=M.T,M.T=null;var a=Z.p;Z.p=2;var i=Ve;Ve|=4;try{nh(t,e);var o=lu,d=sd(e.containerInfo),h=o.focusedElem,b=o.selectionRange;if(d!==h&&h&&h.ownerDocument&&od(h.ownerDocument.documentElement,h)){if(b!==null&&Ns(h)){var A=b.start,U=b.end;if(U===void 0&&(U=A),"selectionStart"in h)h.selectionStart=A,h.selectionEnd=Math.min(U,h.value.length);else{var q=h.ownerDocument||document,R=q&&q.defaultView||window;if(R.getSelection){var O=R.getSelection(),ve=h.textContent.length,pe=Math.min(b.start,ve),Ie=b.end===void 0?pe:Math.min(b.end,ve);!O.extend&&pe>Ie&&(d=Ie,Ie=pe,pe=d);var j=rd(h,pe),_=rd(h,Ie);if(j&&_&&(O.rangeCount!==1||O.anchorNode!==j.node||O.anchorOffset!==j.offset||O.focusNode!==_.node||O.focusOffset!==_.offset)){var T=q.createRange();T.setStart(j.node,j.offset),O.removeAllRanges(),pe>Ie?(O.addRange(T),O.extend(_.node,_.offset)):(T.setEnd(_.node,_.offset),O.addRange(T))}}}}for(q=[],O=h;O=O.parentNode;)O.nodeType===1&&q.push({element:O,left:O.scrollLeft,top:O.scrollTop});for(typeof h.focus=="function"&&h.focus(),h=0;h<q.length;h++){var L=q[h];L.element.scrollLeft=L.left,L.element.scrollTop=L.top}}So=!!au,lu=au=null}finally{Ve=i,Z.p=a,M.T=n}}e.current=t,Ct=2}}function Sh(){if(Ct===2){Ct=0;var e=ya,t=Al,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=M.T,M.T=null;var a=Z.p;Z.p=2;var i=Ve;Ve|=4;try{Fm(e,t.alternate,t)}finally{Ve=i,Z.p=a,M.T=n}}Ct=3}}function wh(){if(Ct===4||Ct===3){Ct=0,V();var e=ya,t=Al,n=Rl,a=ch;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ct=5:(Ct=0,Al=ya=null,_h(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ga=null),us(n),t=t.stateNode,$&&typeof $.onCommitFiberRoot=="function")try{$.onCommitFiberRoot(W,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=M.T,i=Z.p,Z.p=2,M.T=null;try{for(var o=e.onRecoverableError,d=0;d<a.length;d++){var h=a[d];o(h.value,{componentStack:h.stack})}}finally{M.T=t,Z.p=i}}(Rl&3)!==0&&so(),Dn(e),i=e.pendingLanes,(n&4194090)!==0&&(i&42)!==0?e===$c?Li++:(Li=0,$c=e):Li=0,Bi(0)}}function _h(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,yi(t)))}function so(e){return bh(),Sh(),wh(),jh()}function jh(){if(Ct!==5)return!1;var e=ya,t=Yc;Yc=0;var n=us(Rl),a=M.T,i=Z.p;try{Z.p=32>n?32:n,M.T=null,n=Gc,Gc=null;var o=ya,d=Rl;if(Ct=0,Al=ya=null,Rl=0,(Ve&6)!==0)throw Error(c(331));var h=Ve;if(Ve|=4,oh(o.current),lh(o,o.current,d,n),Ve=h,Bi(0,!1),$&&typeof $.onPostCommitFiberRoot=="function")try{$.onPostCommitFiberRoot(W,o)}catch{}return!0}finally{Z.p=i,M.T=a,_h(e,t)}}function Eh(e,t,n){t=cn(n,t),t=Sc(e.stateNode,t,2),e=oa(e,t,2),e!==null&&(Aa(e,2),Dn(e))}function Fe(e,t,n){if(e.tag===3)Eh(e,e,n);else for(;t!==null;){if(t.tag===3){Eh(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ga===null||!ga.has(a))){e=cn(n,e),n=Cm(2),a=oa(t,n,2),a!==null&&(Om(n,a,t,e),Aa(a,2),Dn(a));break}}t=t.return}}function Zc(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new wy;var i=new Set;a.set(t,i)}else i=a.get(t),i===void 0&&(i=new Set,a.set(t,i));i.has(n)||(Lc=!0,i.add(n),e=Ay.bind(null,e,t,n),t.then(e,e))}function Ay(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,We===e&&(ke&n)===n&&(ut===4||ut===3&&(ke&62914560)===ke&&300>he()-qc?(Ve&2)===0&&Cl(e,0):Bc|=n,Tl===ke&&(Tl=0)),Dn(e)}function Th(e,t){t===0&&(t=ta()),e=fl(e,t),e!==null&&(Aa(e,t),Dn(e))}function Ry(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Th(e,n)}function Cy(e,t){var n=0;switch(e.tag){case 13:var a=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(c(314))}a!==null&&a.delete(t),Th(e,n)}function Oy(e,t){return Jt(e,t)}var co=null,Nl=null,Jc=!1,uo=!1,Kc=!1,Xa=0;function Dn(e){e!==Nl&&e.next===null&&(Nl===null?co=Nl=e:Nl=Nl.next=e),uo=!0,Jc||(Jc=!0,My())}function Bi(e,t){if(!Kc&&uo){Kc=!0;do for(var n=!1,a=co;a!==null;){if(e!==0){var i=a.pendingLanes;if(i===0)var o=0;else{var d=a.suspendedLanes,h=a.pingedLanes;o=(1<<31-je(42|e)+1)-1,o&=i&~(d&~h),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,Oh(a,o))}else o=ke,o=Be(a,a===We?o:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(o&3)===0||xt(a,o)||(n=!0,Oh(a,o));a=a.next}while(n);Kc=!1}}function Ny(){Ah()}function Ah(){uo=Jc=!1;var e=0;Xa!==0&&(qy()&&(e=Xa),Xa=0);for(var t=he(),n=null,a=co;a!==null;){var i=a.next,o=Rh(a,t);o===0?(a.next=null,n===null?co=i:n.next=i,i===null&&(Nl=n)):(n=a,(e!==0||(o&3)!==0)&&(uo=!0)),a=i}Bi(e)}function Rh(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var d=31-je(o),h=1<<d,b=i[d];b===-1?((h&n)===0||(h&a)!==0)&&(i[d]=It(h,t)):b<=t&&(e.expiredLanes|=h),o&=~h}if(t=We,n=ke,n=Be(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Ze===2||Ze===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&me(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||xt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&me(a),us(n)){case 2:case 8:n=F;break;case 32:n=ee;break;case 268435456:n=qe;break;default:n=ee}return a=Ch.bind(null,e),n=Jt(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&me(a),e.callbackPriority=2,e.callbackNode=null,2}function Ch(e,t){if(Ct!==0&&Ct!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(so()&&e.callbackNode!==n)return null;var a=ke;return a=Be(e,e===We?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(fh(e,a,t),Rh(e,he()),e.callbackNode!=null&&e.callbackNode===n?Ch.bind(null,e):null)}function Oh(e,t){if(so())return null;fh(e,t,!0)}function My(){Gy(function(){(Ve&6)!==0?Jt(Ge,Ny):Ah()})}function Ic(){return Xa===0&&(Xa=Sn()),Xa}function Nh(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Sr(""+e)}function Mh(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function zy(e,t,n,a,i){if(t==="submit"&&n&&n.stateNode===i){var o=Nh((i[Yt]||null).action),d=a.submitter;d&&(t=(t=d[Yt]||null)?Nh(t.formAction):d.getAttribute("formAction"),t!==null&&(o=t,d=null));var h=new Er("action","action",null,a,i);e.push({event:h,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Xa!==0){var b=d?Mh(i,d):new FormData(i);gc(n,{pending:!0,data:b,method:i.method,action:o},null,b)}}else typeof o=="function"&&(h.preventDefault(),b=d?Mh(i,d):new FormData(i),gc(n,{pending:!0,data:b,method:i.method,action:o},o,b))},currentTarget:i}]})}}for(var Pc=0;Pc<Us.length;Pc++){var Fc=Us[Pc],Dy=Fc.toLowerCase(),Uy=Fc[0].toUpperCase()+Fc.slice(1);_n(Dy,"on"+Uy)}_n(fd,"onAnimationEnd"),_n(dd,"onAnimationIteration"),_n(md,"onAnimationStart"),_n("dblclick","onDoubleClick"),_n("focusin","onFocus"),_n("focusout","onBlur"),_n(Fg,"onTransitionRun"),_n(Wg,"onTransitionStart"),_n(ey,"onTransitionCancel"),_n(hd,"onTransitionEnd"),tl("onMouseEnter",["mouseout","mouseover"]),tl("onMouseLeave",["mouseout","mouseover"]),tl("onPointerEnter",["pointerout","pointerover"]),tl("onPointerLeave",["pointerout","pointerover"]),Ra("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ra("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ra("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ra("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ra("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ra("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Hi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ky=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Hi));function zh(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],i=a.event;a=a.listeners;e:{var o=void 0;if(t)for(var d=a.length-1;0<=d;d--){var h=a[d],b=h.instance,A=h.currentTarget;if(h=h.listener,b!==o&&i.isPropagationStopped())break e;o=h,i.currentTarget=A;try{o(i)}catch(U){Pr(U)}i.currentTarget=null,o=b}else for(d=0;d<a.length;d++){if(h=a[d],b=h.instance,A=h.currentTarget,h=h.listener,b!==o&&i.isPropagationStopped())break e;o=h,i.currentTarget=A;try{o(i)}catch(U){Pr(U)}i.currentTarget=null,o=b}}}}function De(e,t){var n=t[fs];n===void 0&&(n=t[fs]=new Set);var a=e+"__bubble";n.has(a)||(Dh(t,e,2,!1),n.add(a))}function Wc(e,t,n){var a=0;t&&(a|=4),Dh(n,e,a,t)}var fo="_reactListening"+Math.random().toString(36).slice(2);function eu(e){if(!e[fo]){e[fo]=!0,Af.forEach(function(n){n!=="selectionchange"&&(ky.has(n)||Wc(n,!1,e),Wc(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[fo]||(t[fo]=!0,Wc("selectionchange",!1,t))}}function Dh(e,t,n,a){switch(l0(t)){case 2:var i=c1;break;case 8:i=u1;break;default:i=hu}n=i.bind(null,t,n,e),i=void 0,!ws||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function tu(e,t,n,a,i){var o=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var d=a.tag;if(d===3||d===4){var h=a.stateNode.containerInfo;if(h===i)break;if(d===4)for(d=a.return;d!==null;){var b=d.tag;if((b===3||b===4)&&d.stateNode.containerInfo===i)return;d=d.return}for(;h!==null;){if(d=Fa(h),d===null)return;if(b=d.tag,b===5||b===6||b===26||b===27){a=o=d;continue e}h=h.parentNode}}a=a.return}Yf(function(){var A=o,U=bs(n),q=[];e:{var R=pd.get(e);if(R!==void 0){var O=Er,ve=e;switch(e){case"keypress":if(_r(n)===0)break e;case"keydown":case"keyup":O=Og;break;case"focusin":ve="focus",O=Ts;break;case"focusout":ve="blur",O=Ts;break;case"beforeblur":case"afterblur":O=Ts;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":O=Xf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":O=vg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":O=zg;break;case fd:case dd:case md:O=Sg;break;case hd:O=Ug;break;case"scroll":case"scrollend":O=gg;break;case"wheel":O=Lg;break;case"copy":case"cut":case"paste":O=_g;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":O=Vf;break;case"toggle":case"beforetoggle":O=Hg}var pe=(t&4)!==0,Ie=!pe&&(e==="scroll"||e==="scrollend"),j=pe?R!==null?R+"Capture":null:R;pe=[];for(var _=A,T;_!==null;){var L=_;if(T=L.stateNode,L=L.tag,L!==5&&L!==26&&L!==27||T===null||j===null||(L=li(_,j),L!=null&&pe.push(qi(_,L,T))),Ie)break;_=_.return}0<pe.length&&(R=new O(R,ve,null,n,U),q.push({event:R,listeners:pe}))}}if((t&7)===0){e:{if(R=e==="mouseover"||e==="pointerover",O=e==="mouseout"||e==="pointerout",R&&n!==xs&&(ve=n.relatedTarget||n.fromElement)&&(Fa(ve)||ve[Pa]))break e;if((O||R)&&(R=U.window===U?U:(R=U.ownerDocument)?R.defaultView||R.parentWindow:window,O?(ve=n.relatedTarget||n.toElement,O=A,ve=ve?Fa(ve):null,ve!==null&&(Ie=m(ve),pe=ve.tag,ve!==Ie||pe!==5&&pe!==27&&pe!==6)&&(ve=null)):(O=null,ve=A),O!==ve)){if(pe=Xf,L="onMouseLeave",j="onMouseEnter",_="mouse",(e==="pointerout"||e==="pointerover")&&(pe=Vf,L="onPointerLeave",j="onPointerEnter",_="pointer"),Ie=O==null?R:ai(O),T=ve==null?R:ai(ve),R=new pe(L,_+"leave",O,n,U),R.target=Ie,R.relatedTarget=T,L=null,Fa(U)===A&&(pe=new pe(j,_+"enter",ve,n,U),pe.target=T,pe.relatedTarget=Ie,L=pe),Ie=L,O&&ve)t:{for(pe=O,j=ve,_=0,T=pe;T;T=Ml(T))_++;for(T=0,L=j;L;L=Ml(L))T++;for(;0<_-T;)pe=Ml(pe),_--;for(;0<T-_;)j=Ml(j),T--;for(;_--;){if(pe===j||j!==null&&pe===j.alternate)break t;pe=Ml(pe),j=Ml(j)}pe=null}else pe=null;O!==null&&Uh(q,R,O,pe,!1),ve!==null&&Ie!==null&&Uh(q,Ie,ve,pe,!0)}}e:{if(R=A?ai(A):window,O=R.nodeName&&R.nodeName.toLowerCase(),O==="select"||O==="input"&&R.type==="file")var ie=ed;else if(Ff(R))if(td)ie=Kg;else{ie=Zg;var Ne=Vg}else O=R.nodeName,!O||O.toLowerCase()!=="input"||R.type!=="checkbox"&&R.type!=="radio"?A&&vs(A.elementType)&&(ie=ed):ie=Jg;if(ie&&(ie=ie(e,A))){Wf(q,ie,n,U);break e}Ne&&Ne(e,R,A),e==="focusout"&&A&&R.type==="number"&&A.memoizedProps.value!=null&&ys(R,"number",R.value)}switch(Ne=A?ai(A):window,e){case"focusin":(Ff(Ne)||Ne.contentEditable==="true")&&(sl=Ne,Ms=A,di=null);break;case"focusout":di=Ms=sl=null;break;case"mousedown":zs=!0;break;case"contextmenu":case"mouseup":case"dragend":zs=!1,cd(q,n,U);break;case"selectionchange":if(Pg)break;case"keydown":case"keyup":cd(q,n,U)}var de;if(Rs)e:{switch(e){case"compositionstart":var ye="onCompositionStart";break e;case"compositionend":ye="onCompositionEnd";break e;case"compositionupdate":ye="onCompositionUpdate";break e}ye=void 0}else ol?If(e,n)&&(ye="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(ye="onCompositionStart");ye&&(Zf&&n.locale!=="ko"&&(ol||ye!=="onCompositionStart"?ye==="onCompositionEnd"&&ol&&(de=Gf()):(aa=U,_s="value"in aa?aa.value:aa.textContent,ol=!0)),Ne=mo(A,ye),0<Ne.length&&(ye=new Qf(ye,e,null,n,U),q.push({event:ye,listeners:Ne}),de?ye.data=de:(de=Pf(n),de!==null&&(ye.data=de)))),(de=Yg?Gg(e,n):$g(e,n))&&(ye=mo(A,"onBeforeInput"),0<ye.length&&(Ne=new Qf("onBeforeInput","beforeinput",null,n,U),q.push({event:Ne,listeners:ye}),Ne.data=de)),zy(q,e,A,n,U)}zh(q,t)})}function qi(e,t,n){return{instance:e,listener:t,currentTarget:n}}function mo(e,t){for(var n=t+"Capture",a=[];e!==null;){var i=e,o=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||o===null||(i=li(e,n),i!=null&&a.unshift(qi(e,i,o)),i=li(e,t),i!=null&&a.push(qi(e,i,o))),e.tag===3)return a;e=e.return}return[]}function Ml(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Uh(e,t,n,a,i){for(var o=t._reactName,d=[];n!==null&&n!==a;){var h=n,b=h.alternate,A=h.stateNode;if(h=h.tag,b!==null&&b===a)break;h!==5&&h!==26&&h!==27||A===null||(b=A,i?(A=li(n,o),A!=null&&d.unshift(qi(n,A,b))):i||(A=li(n,o),A!=null&&d.push(qi(n,A,b)))),n=n.return}d.length!==0&&e.push({event:t,listeners:d})}var Ly=/\r\n?/g,By=/\u0000|\uFFFD/g;function kh(e){return(typeof e=="string"?e:""+e).replace(Ly,`
`).replace(By,"")}function Lh(e,t){return t=kh(t),kh(e)===t}function ho(){}function Ke(e,t,n,a,i,o){switch(n){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||ll(e,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&ll(e,""+a);break;case"className":vr(e,"class",a);break;case"tabIndex":vr(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":vr(e,n,a);break;case"style":Hf(e,a,o);break;case"data":if(t!=="object"){vr(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Sr(""+a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(t!=="input"&&Ke(e,t,"name",i.name,i,null),Ke(e,t,"formEncType",i.formEncType,i,null),Ke(e,t,"formMethod",i.formMethod,i,null),Ke(e,t,"formTarget",i.formTarget,i,null)):(Ke(e,t,"encType",i.encType,i,null),Ke(e,t,"method",i.method,i,null),Ke(e,t,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Sr(""+a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=ho);break;case"onScroll":a!=null&&De("scroll",e);break;case"onScrollEnd":a!=null&&De("scrollend",e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(c(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(c(60));e.innerHTML=n}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Sr(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""+a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":De("beforetoggle",e),De("toggle",e),yr(e,"popover",a);break;case"xlinkActuate":kn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":kn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":kn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":kn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":kn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":kn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":kn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":kn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":kn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":yr(e,"is",a);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=hg.get(n)||n,yr(e,n,a))}}function nu(e,t,n,a,i,o){switch(n){case"style":Hf(e,a,o);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(c(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(c(60));e.innerHTML=n}}break;case"children":typeof a=="string"?ll(e,a):(typeof a=="number"||typeof a=="bigint")&&ll(e,""+a);break;case"onScroll":a!=null&&De("scroll",e);break;case"onScrollEnd":a!=null&&De("scrollend",e);break;case"onClick":a!=null&&(e.onclick=ho);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Rf.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),t=n.slice(2,i?n.length-7:void 0),o=e[Yt]||null,o=o!=null?o[n]:null,typeof o=="function"&&e.removeEventListener(t,o,i),typeof a=="function")){typeof o!="function"&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,a,i);break e}n in e?e[n]=a:a===!0?e.setAttribute(n,""):yr(e,n,a)}}}function Ot(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":De("error",e),De("load",e);var a=!1,i=!1,o;for(o in n)if(n.hasOwnProperty(o)){var d=n[o];if(d!=null)switch(o){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:Ke(e,t,o,d,n,null)}}i&&Ke(e,t,"srcSet",n.srcSet,n,null),a&&Ke(e,t,"src",n.src,n,null);return;case"input":De("invalid",e);var h=o=d=i=null,b=null,A=null;for(a in n)if(n.hasOwnProperty(a)){var U=n[a];if(U!=null)switch(a){case"name":i=U;break;case"type":d=U;break;case"checked":b=U;break;case"defaultChecked":A=U;break;case"value":o=U;break;case"defaultValue":h=U;break;case"children":case"dangerouslySetInnerHTML":if(U!=null)throw Error(c(137,t));break;default:Ke(e,t,a,U,n,null)}}Uf(e,o,h,b,A,d,i,!1),xr(e);return;case"select":De("invalid",e),a=d=o=null;for(i in n)if(n.hasOwnProperty(i)&&(h=n[i],h!=null))switch(i){case"value":o=h;break;case"defaultValue":d=h;break;case"multiple":a=h;default:Ke(e,t,i,h,n,null)}t=o,n=d,e.multiple=!!a,t!=null?al(e,!!a,t,!1):n!=null&&al(e,!!a,n,!0);return;case"textarea":De("invalid",e),o=i=a=null;for(d in n)if(n.hasOwnProperty(d)&&(h=n[d],h!=null))switch(d){case"value":a=h;break;case"defaultValue":i=h;break;case"children":o=h;break;case"dangerouslySetInnerHTML":if(h!=null)throw Error(c(91));break;default:Ke(e,t,d,h,n,null)}Lf(e,a,i,o),xr(e);return;case"option":for(b in n)if(n.hasOwnProperty(b)&&(a=n[b],a!=null))switch(b){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Ke(e,t,b,a,n,null)}return;case"dialog":De("beforetoggle",e),De("toggle",e),De("cancel",e),De("close",e);break;case"iframe":case"object":De("load",e);break;case"video":case"audio":for(a=0;a<Hi.length;a++)De(Hi[a],e);break;case"image":De("error",e),De("load",e);break;case"details":De("toggle",e);break;case"embed":case"source":case"link":De("error",e),De("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(A in n)if(n.hasOwnProperty(A)&&(a=n[A],a!=null))switch(A){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:Ke(e,t,A,a,n,null)}return;default:if(vs(t)){for(U in n)n.hasOwnProperty(U)&&(a=n[U],a!==void 0&&nu(e,t,U,a,n,void 0));return}}for(h in n)n.hasOwnProperty(h)&&(a=n[h],a!=null&&Ke(e,t,h,a,n,null))}function Hy(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,o=null,d=null,h=null,b=null,A=null,U=null;for(O in n){var q=n[O];if(n.hasOwnProperty(O)&&q!=null)switch(O){case"checked":break;case"value":break;case"defaultValue":b=q;default:a.hasOwnProperty(O)||Ke(e,t,O,null,a,q)}}for(var R in a){var O=a[R];if(q=n[R],a.hasOwnProperty(R)&&(O!=null||q!=null))switch(R){case"type":o=O;break;case"name":i=O;break;case"checked":A=O;break;case"defaultChecked":U=O;break;case"value":d=O;break;case"defaultValue":h=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(c(137,t));break;default:O!==q&&Ke(e,t,R,O,a,q)}}gs(e,d,h,b,A,U,o,i);return;case"select":O=d=h=R=null;for(o in n)if(b=n[o],n.hasOwnProperty(o)&&b!=null)switch(o){case"value":break;case"multiple":O=b;default:a.hasOwnProperty(o)||Ke(e,t,o,null,a,b)}for(i in a)if(o=a[i],b=n[i],a.hasOwnProperty(i)&&(o!=null||b!=null))switch(i){case"value":R=o;break;case"defaultValue":h=o;break;case"multiple":d=o;default:o!==b&&Ke(e,t,i,o,a,b)}t=h,n=d,a=O,R!=null?al(e,!!n,R,!1):!!a!=!!n&&(t!=null?al(e,!!n,t,!0):al(e,!!n,n?[]:"",!1));return;case"textarea":O=R=null;for(h in n)if(i=n[h],n.hasOwnProperty(h)&&i!=null&&!a.hasOwnProperty(h))switch(h){case"value":break;case"children":break;default:Ke(e,t,h,null,a,i)}for(d in a)if(i=a[d],o=n[d],a.hasOwnProperty(d)&&(i!=null||o!=null))switch(d){case"value":R=i;break;case"defaultValue":O=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(c(91));break;default:i!==o&&Ke(e,t,d,i,a,o)}kf(e,R,O);return;case"option":for(var ve in n)if(R=n[ve],n.hasOwnProperty(ve)&&R!=null&&!a.hasOwnProperty(ve))switch(ve){case"selected":e.selected=!1;break;default:Ke(e,t,ve,null,a,R)}for(b in a)if(R=a[b],O=n[b],a.hasOwnProperty(b)&&R!==O&&(R!=null||O!=null))switch(b){case"selected":e.selected=R&&typeof R!="function"&&typeof R!="symbol";break;default:Ke(e,t,b,R,a,O)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var pe in n)R=n[pe],n.hasOwnProperty(pe)&&R!=null&&!a.hasOwnProperty(pe)&&Ke(e,t,pe,null,a,R);for(A in a)if(R=a[A],O=n[A],a.hasOwnProperty(A)&&R!==O&&(R!=null||O!=null))switch(A){case"children":case"dangerouslySetInnerHTML":if(R!=null)throw Error(c(137,t));break;default:Ke(e,t,A,R,a,O)}return;default:if(vs(t)){for(var Ie in n)R=n[Ie],n.hasOwnProperty(Ie)&&R!==void 0&&!a.hasOwnProperty(Ie)&&nu(e,t,Ie,void 0,a,R);for(U in a)R=a[U],O=n[U],!a.hasOwnProperty(U)||R===O||R===void 0&&O===void 0||nu(e,t,U,R,a,O);return}}for(var j in n)R=n[j],n.hasOwnProperty(j)&&R!=null&&!a.hasOwnProperty(j)&&Ke(e,t,j,null,a,R);for(q in a)R=a[q],O=n[q],!a.hasOwnProperty(q)||R===O||R==null&&O==null||Ke(e,t,q,R,a,O)}var au=null,lu=null;function po(e){return e.nodeType===9?e:e.ownerDocument}function Bh(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Hh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function iu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ru=null;function qy(){var e=window.event;return e&&e.type==="popstate"?e===ru?!1:(ru=e,!0):(ru=null,!1)}var qh=typeof setTimeout=="function"?setTimeout:void 0,Yy=typeof clearTimeout=="function"?clearTimeout:void 0,Yh=typeof Promise=="function"?Promise:void 0,Gy=typeof queueMicrotask=="function"?queueMicrotask:typeof Yh<"u"?function(e){return Yh.resolve(null).then(e).catch($y)}:qh;function $y(e){setTimeout(function(){throw e})}function xa(e){return e==="head"}function Gh(e,t){var n=t,a=0,i=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(0<a&&8>a){n=a;var d=e.ownerDocument;if(n&1&&Yi(d.documentElement),n&2&&Yi(d.body),n&4)for(n=d.head,Yi(n),d=n.firstChild;d;){var h=d.nextSibling,b=d.nodeName;d[ni]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&d.rel.toLowerCase()==="stylesheet"||n.removeChild(d),d=h}}if(i===0){e.removeChild(o),Ki(t);return}i--}else n==="$"||n==="$?"||n==="$!"?i++:a=n.charCodeAt(0)-48;else a=0;n=o}while(n);Ki(t)}function ou(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":ou(n),ds(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Xy(e,t,n,a){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[ni])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=En(e.nextSibling),e===null)break}return null}function Qy(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=En(e.nextSibling),e===null))return null;return e}function su(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function Vy(e,t){var n=e.ownerDocument;if(e.data!=="$?"||n.readyState==="complete")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function En(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var cu=null;function $h(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}function Xh(e,t,n){switch(t=po(n),e){case"html":if(e=t.documentElement,!e)throw Error(c(452));return e;case"head":if(e=t.head,!e)throw Error(c(453));return e;case"body":if(e=t.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function Yi(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ds(e)}var pn=new Map,Qh=new Set;function go(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var In=Z.d;Z.d={f:Zy,r:Jy,D:Ky,C:Iy,L:Py,m:Fy,X:e1,S:Wy,M:t1};function Zy(){var e=In.f(),t=ro();return e||t}function Jy(e){var t=Wa(e);t!==null&&t.tag===5&&t.type==="form"?fm(t):In.r(e)}var zl=typeof document>"u"?null:document;function Vh(e,t,n){var a=zl;if(a&&typeof t=="string"&&t){var i=sn(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),Qh.has(i)||(Qh.add(i),e={rel:e,crossOrigin:n,href:t},a.querySelector(i)===null&&(t=a.createElement("link"),Ot(t,"link",e),wt(t),a.head.appendChild(t)))}}function Ky(e){In.D(e),Vh("dns-prefetch",e,null)}function Iy(e,t){In.C(e,t),Vh("preconnect",e,t)}function Py(e,t,n){In.L(e,t,n);var a=zl;if(a&&e&&t){var i='link[rel="preload"][as="'+sn(t)+'"]';t==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+sn(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+sn(n.imageSizes)+'"]')):i+='[href="'+sn(e)+'"]';var o=i;switch(t){case"style":o=Dl(e);break;case"script":o=Ul(e)}pn.has(o)||(e=y({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),pn.set(o,e),a.querySelector(i)!==null||t==="style"&&a.querySelector(Gi(o))||t==="script"&&a.querySelector($i(o))||(t=a.createElement("link"),Ot(t,"link",e),wt(t),a.head.appendChild(t)))}}function Fy(e,t){In.m(e,t);var n=zl;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+sn(a)+'"][href="'+sn(e)+'"]',o=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Ul(e)}if(!pn.has(o)&&(e=y({rel:"modulepreload",href:e},t),pn.set(o,e),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector($i(o)))return}a=n.createElement("link"),Ot(a,"link",e),wt(a),n.head.appendChild(a)}}}function Wy(e,t,n){In.S(e,t,n);var a=zl;if(a&&e){var i=el(a).hoistableStyles,o=Dl(e);t=t||"default";var d=i.get(o);if(!d){var h={loading:0,preload:null};if(d=a.querySelector(Gi(o)))h.loading=5;else{e=y({rel:"stylesheet",href:e,"data-precedence":t},n),(n=pn.get(o))&&uu(e,n);var b=d=a.createElement("link");wt(b),Ot(b,"link",e),b._p=new Promise(function(A,U){b.onload=A,b.onerror=U}),b.addEventListener("load",function(){h.loading|=1}),b.addEventListener("error",function(){h.loading|=2}),h.loading|=4,yo(d,t,a)}d={type:"stylesheet",instance:d,count:1,state:h},i.set(o,d)}}}function e1(e,t){In.X(e,t);var n=zl;if(n&&e){var a=el(n).hoistableScripts,i=Ul(e),o=a.get(i);o||(o=n.querySelector($i(i)),o||(e=y({src:e,async:!0},t),(t=pn.get(i))&&fu(e,t),o=n.createElement("script"),wt(o),Ot(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(i,o))}}function t1(e,t){In.M(e,t);var n=zl;if(n&&e){var a=el(n).hoistableScripts,i=Ul(e),o=a.get(i);o||(o=n.querySelector($i(i)),o||(e=y({src:e,async:!0,type:"module"},t),(t=pn.get(i))&&fu(e,t),o=n.createElement("script"),wt(o),Ot(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(i,o))}}function Zh(e,t,n,a){var i=(i=ue.current)?go(i):null;if(!i)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=Dl(n.href),n=el(i).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Dl(n.href);var o=el(i).hoistableStyles,d=o.get(e);if(d||(i=i.ownerDocument||i,d={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,d),(o=i.querySelector(Gi(e)))&&!o._p&&(d.instance=o,d.state.loading=5),pn.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},pn.set(e,n),o||n1(i,e,n,d.state))),t&&a===null)throw Error(c(528,""));return d}if(t&&a!==null)throw Error(c(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Ul(n),n=el(i).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function Dl(e){return'href="'+sn(e)+'"'}function Gi(e){return'link[rel="stylesheet"]['+e+"]"}function Jh(e){return y({},e,{"data-precedence":e.precedence,precedence:null})}function n1(e,t,n,a){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=e.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),Ot(t,"link",n),wt(t),e.head.appendChild(t))}function Ul(e){return'[src="'+sn(e)+'"]'}function $i(e){return"script[async]"+e}function Kh(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+sn(n.href)+'"]');if(a)return t.instance=a,wt(a),a;var i=y({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),wt(a),Ot(a,"style",i),yo(a,n.precedence,e),t.instance=a;case"stylesheet":i=Dl(n.href);var o=e.querySelector(Gi(i));if(o)return t.state.loading|=4,t.instance=o,wt(o),o;a=Jh(n),(i=pn.get(i))&&uu(a,i),o=(e.ownerDocument||e).createElement("link"),wt(o);var d=o;return d._p=new Promise(function(h,b){d.onload=h,d.onerror=b}),Ot(o,"link",a),t.state.loading|=4,yo(o,n.precedence,e),t.instance=o;case"script":return o=Ul(n.src),(i=e.querySelector($i(o)))?(t.instance=i,wt(i),i):(a=n,(i=pn.get(o))&&(a=y({},n),fu(a,i)),e=e.ownerDocument||e,i=e.createElement("script"),wt(i),Ot(i,"link",a),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(c(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,yo(a,n.precedence,e));return t.instance}function yo(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,o=i,d=0;d<a.length;d++){var h=a[d];if(h.dataset.precedence===t)o=h;else if(o!==i)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function uu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function fu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var vo=null;function Ih(e,t,n){if(vo===null){var a=new Map,i=vo=new Map;i.set(n,a)}else i=vo,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var o=n[i];if(!(o[ni]||o[Mt]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var d=o.getAttribute(t)||"";d=e+d;var h=a.get(d);h?h.push(o):a.set(d,[o])}}return a}function Ph(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function a1(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Fh(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var Xi=null;function l1(){}function i1(e,t,n){if(Xi===null)throw Error(c(475));var a=Xi;if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var i=Dl(n.href),o=e.querySelector(Gi(i));if(o){e=o._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(a.count++,a=xo.bind(a),e.then(a,a)),t.state.loading|=4,t.instance=o,wt(o);return}o=e.ownerDocument||e,n=Jh(n),(i=pn.get(i))&&uu(n,i),o=o.createElement("link"),wt(o);var d=o;d._p=new Promise(function(h,b){d.onload=h,d.onerror=b}),Ot(o,"link",n),t.instance=o}a.stylesheets===null&&(a.stylesheets=new Map),a.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(a.count++,t=xo.bind(a),e.addEventListener("load",t),e.addEventListener("error",t))}}function r1(){if(Xi===null)throw Error(c(475));var e=Xi;return e.stylesheets&&e.count===0&&du(e,e.stylesheets),0<e.count?function(t){var n=setTimeout(function(){if(e.stylesheets&&du(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n)}}:null}function xo(){if(this.count--,this.count===0){if(this.stylesheets)du(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var bo=null;function du(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,bo=new Map,t.forEach(o1,e),bo=null,xo.call(e))}function o1(e,t){if(!(t.state.loading&4)){var n=bo.get(e);if(n)var a=n.get(null);else{n=new Map,bo.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<i.length;o++){var d=i[o];(d.nodeName==="LINK"||d.getAttribute("media")!=="not all")&&(n.set(d.dataset.precedence,d),a=d)}a&&n.set(null,a)}i=t.instance,d=i.getAttribute("data-precedence"),o=n.get(d)||a,o===a&&n.set(null,i),n.set(d,i),this.count++,a=xo.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),o?o.parentNode.insertBefore(i,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qi={$$typeof:Q,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function s1(e,t,n,a,i,o,d,h){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=qt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qt(0),this.hiddenUpdates=qt(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=o,this.onRecoverableError=d,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=h,this.incompleteTransitions=new Map}function Wh(e,t,n,a,i,o,d,h,b,A,U,q){return e=new s1(e,t,n,d,h,b,A,q),t=1,o===!0&&(t|=24),o=Ft(3,null,null,t),e.current=o,o.stateNode=e,t=Zs(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:a,isDehydrated:n,cache:t},Ps(o),e}function e0(e){return e?(e=dl,e):dl}function t0(e,t,n,a,i,o){i=e0(i),a.context===null?a.context=i:a.pendingContext=i,a=ra(t),a.payload={element:n},o=o===void 0?null:o,o!==null&&(a.callback=o),n=oa(e,a,t),n!==null&&(an(n,e,t),Si(n,e,t))}function n0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function mu(e,t){n0(e,t),(e=e.alternate)&&n0(e,t)}function a0(e){if(e.tag===13){var t=fl(e,67108864);t!==null&&an(t,e,67108864),mu(e,67108864)}}var So=!0;function c1(e,t,n,a){var i=M.T;M.T=null;var o=Z.p;try{Z.p=2,hu(e,t,n,a)}finally{Z.p=o,M.T=i}}function u1(e,t,n,a){var i=M.T;M.T=null;var o=Z.p;try{Z.p=8,hu(e,t,n,a)}finally{Z.p=o,M.T=i}}function hu(e,t,n,a){if(So){var i=pu(a);if(i===null)tu(e,t,a,wo,n),i0(e,a);else if(d1(i,e,t,n,a))a.stopPropagation();else if(i0(e,a),t&4&&-1<f1.indexOf(e)){for(;i!==null;){var o=Wa(i);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var d=ge(o.pendingLanes);if(d!==0){var h=o;for(h.pendingLanes|=2,h.entangledLanes|=2;d;){var b=1<<31-je(d);h.entanglements[1]|=b,d&=~b}Dn(o),(Ve&6)===0&&(lo=he()+500,Bi(0))}}break;case 13:h=fl(o,2),h!==null&&an(h,o,2),ro(),mu(o,2)}if(o=pu(a),o===null&&tu(e,t,a,wo,n),o===i)break;i=o}i!==null&&a.stopPropagation()}else tu(e,t,a,null,n)}}function pu(e){return e=bs(e),gu(e)}var wo=null;function gu(e){if(wo=null,e=Fa(e),e!==null){var t=m(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=g(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return wo=e,null}function l0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ae()){case Ge:return 2;case F:return 8;case ee:case be:return 32;case qe:return 268435456;default:return 32}default:return 32}}var yu=!1,ba=null,Sa=null,wa=null,Vi=new Map,Zi=new Map,_a=[],f1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function i0(e,t){switch(e){case"focusin":case"focusout":ba=null;break;case"dragenter":case"dragleave":Sa=null;break;case"mouseover":case"mouseout":wa=null;break;case"pointerover":case"pointerout":Vi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zi.delete(t.pointerId)}}function Ji(e,t,n,a,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:o,targetContainers:[i]},t!==null&&(t=Wa(t),t!==null&&a0(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function d1(e,t,n,a,i){switch(t){case"focusin":return ba=Ji(ba,e,t,n,a,i),!0;case"dragenter":return Sa=Ji(Sa,e,t,n,a,i),!0;case"mouseover":return wa=Ji(wa,e,t,n,a,i),!0;case"pointerover":var o=i.pointerId;return Vi.set(o,Ji(Vi.get(o)||null,e,t,n,a,i)),!0;case"gotpointercapture":return o=i.pointerId,Zi.set(o,Ji(Zi.get(o)||null,e,t,n,a,i)),!0}return!1}function r0(e){var t=Fa(e.target);if(t!==null){var n=m(t);if(n!==null){if(t=n.tag,t===13){if(t=g(n),t!==null){e.blockedOn=t,ig(e.priority,function(){if(n.tag===13){var a=nn();a=ti(a);var i=fl(n,a);i!==null&&an(i,n,a),mu(n,a)}});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function _o(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=pu(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);xs=a,n.target.dispatchEvent(a),xs=null}else return t=Wa(n),t!==null&&a0(t),e.blockedOn=n,!1;t.shift()}return!0}function o0(e,t,n){_o(e)&&n.delete(t)}function m1(){yu=!1,ba!==null&&_o(ba)&&(ba=null),Sa!==null&&_o(Sa)&&(Sa=null),wa!==null&&_o(wa)&&(wa=null),Vi.forEach(o0),Zi.forEach(o0)}function jo(e,t){e.blockedOn===t&&(e.blockedOn=null,yu||(yu=!0,l.unstable_scheduleCallback(l.unstable_NormalPriority,m1)))}var Eo=null;function s0(e){Eo!==e&&(Eo=e,l.unstable_scheduleCallback(l.unstable_NormalPriority,function(){Eo===e&&(Eo=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],i=e[t+2];if(typeof a!="function"){if(gu(a||n)===null)continue;break}var o=Wa(n);o!==null&&(e.splice(t,3),t-=3,gc(o,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function Ki(e){function t(b){return jo(b,e)}ba!==null&&jo(ba,e),Sa!==null&&jo(Sa,e),wa!==null&&jo(wa,e),Vi.forEach(t),Zi.forEach(t);for(var n=0;n<_a.length;n++){var a=_a[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<_a.length&&(n=_a[0],n.blockedOn===null);)r0(n),n.blockedOn===null&&_a.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],o=n[a+1],d=i[Yt]||null;if(typeof o=="function")d||s0(n);else if(d){var h=null;if(o&&o.hasAttribute("formAction")){if(i=o,d=o[Yt]||null)h=d.formAction;else if(gu(i)!==null)continue}else h=d.action;typeof h=="function"?n[a+1]=h:(n.splice(a,3),a-=3),s0(n)}}}function vu(e){this._internalRoot=e}To.prototype.render=vu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));var n=t.current,a=nn();t0(n,a,e,t,null,null)},To.prototype.unmount=vu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;t0(e.current,2,null,e,null,null),ro(),t[Pa]=null}};function To(e){this._internalRoot=e}To.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ef();e={blockedOn:null,target:e,priority:t};for(var n=0;n<_a.length&&t!==0&&t<_a[n].priority;n++);_a.splice(n,0,e),n===0&&r0(e)}};var c0=r.version;if(c0!=="19.1.1")throw Error(c(527,c0,"19.1.1"));Z.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=v(t),e=e!==null?p(e):null,e=e===null?null:e.stateNode,e};var h1={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:M,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ao=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ao.isDisabled&&Ao.supportsFiber)try{W=Ao.inject(h1),$=Ao}catch{}}return Pi.createRoot=function(e,t){if(!f(e))throw Error(c(299));var n=!1,a="",i=Em,o=Tm,d=Am,h=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(d=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(h=t.unstable_transitionCallbacks)),t=Wh(e,1,!1,null,null,n,a,i,o,d,h,null),e[Pa]=t.current,eu(e),new vu(t)},Pi.hydrateRoot=function(e,t,n){if(!f(e))throw Error(c(299));var a=!1,i="",o=Em,d=Tm,h=Am,b=null,A=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(h=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(b=n.unstable_transitionCallbacks),n.formState!==void 0&&(A=n.formState)),t=Wh(e,1,!0,t,n??null,a,i,o,d,h,b,A),t.context=e0(null),n=t.current,a=nn(),a=ti(a),i=ra(a),i.callback=null,oa(n,i,a),n=a,t.current.lanes=n,Aa(t,n),Dn(t),e[Pa]=t.current,eu(e),new To(t)},Pi.version="19.1.1",Pi}var x0;function j1(){if(x0)return Su.exports;x0=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(r){console.error(r)}}return l(),Su.exports=_1(),Su.exports}var E1=j1();const T1=tp(E1);/**
 * react-router v7.7.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var b0="popstate";function A1(l={}){function r(c,f){let{pathname:m,search:g,hash:x}=c.location;return Hu("",{pathname:m,search:g,hash:x},f.state&&f.state.usr||null,f.state&&f.state.key||"default")}function s(c,f){return typeof f=="string"?f:cr(f)}return C1(r,s,null,l)}function lt(l,r){if(l===!1||l===null||typeof l>"u")throw new Error(r)}function yn(l,r){if(!l){typeof console<"u"&&console.warn(r);try{throw new Error(r)}catch{}}}function R1(){return Math.random().toString(36).substring(2,10)}function S0(l,r){return{usr:l.state,key:l.key,idx:r}}function Hu(l,r,s=null,c){return{pathname:typeof l=="string"?l:l.pathname,search:"",hash:"",...typeof r=="string"?Jl(r):r,state:s,key:r&&r.key||c||R1()}}function cr({pathname:l="/",search:r="",hash:s=""}){return r&&r!=="?"&&(l+=r.charAt(0)==="?"?r:"?"+r),s&&s!=="#"&&(l+=s.charAt(0)==="#"?s:"#"+s),l}function Jl(l){let r={};if(l){let s=l.indexOf("#");s>=0&&(r.hash=l.substring(s),l=l.substring(0,s));let c=l.indexOf("?");c>=0&&(r.search=l.substring(c),l=l.substring(0,c)),l&&(r.pathname=l)}return r}function C1(l,r,s,c={}){let{window:f=document.defaultView,v5Compat:m=!1}=c,g=f.history,x="POP",v=null,p=y();p==null&&(p=0,g.replaceState({...g.state,idx:p},""));function y(){return(g.state||{idx:null}).idx}function C(){x="POP";let H=y(),N=H==null?null:H-p;p=H,v&&v({action:x,location:D.location,delta:N})}function z(H,N){x="PUSH";let K=Hu(D.location,H,N);p=y()+1;let Q=S0(K,p),ae=D.createHref(K);try{g.pushState(Q,"",ae)}catch(G){if(G instanceof DOMException&&G.name==="DataCloneError")throw G;f.location.assign(ae)}m&&v&&v({action:x,location:D.location,delta:1})}function Y(H,N){x="REPLACE";let K=Hu(D.location,H,N);p=y();let Q=S0(K,p),ae=D.createHref(K);g.replaceState(Q,"",ae),m&&v&&v({action:x,location:D.location,delta:0})}function B(H){return O1(H)}let D={get action(){return x},get location(){return l(f,g)},listen(H){if(v)throw new Error("A history only accepts one active listener");return f.addEventListener(b0,C),v=H,()=>{f.removeEventListener(b0,C),v=null}},createHref(H){return r(f,H)},createURL:B,encodeLocation(H){let N=B(H);return{pathname:N.pathname,search:N.search,hash:N.hash}},push:z,replace:Y,go(H){return g.go(H)}};return D}function O1(l,r=!1){let s="http://localhost";typeof window<"u"&&(s=window.location.origin!=="null"?window.location.origin:window.location.href),lt(s,"No window.location.(origin|href) available to create URL");let c=typeof l=="string"?l:cr(l);return c=c.replace(/ $/,"%20"),!r&&c.startsWith("//")&&(c=s+c),new URL(c,s)}function np(l,r,s="/"){return N1(l,r,s,!1)}function N1(l,r,s,c){let f=typeof r=="string"?Jl(r):r,m=ea(f.pathname||"/",s);if(m==null)return null;let g=ap(l);M1(g);let x=null;for(let v=0;x==null&&v<g.length;++v){let p=$1(m);x=Y1(g[v],p,c)}return x}function ap(l,r=[],s=[],c=""){let f=(m,g,x)=>{let v={relativePath:x===void 0?m.path||"":x,caseSensitive:m.caseSensitive===!0,childrenIndex:g,route:m};v.relativePath.startsWith("/")&&(lt(v.relativePath.startsWith(c),`Absolute route path "${v.relativePath}" nested under path "${c}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),v.relativePath=v.relativePath.slice(c.length));let p=Wn([c,v.relativePath]),y=s.concat(v);m.children&&m.children.length>0&&(lt(m.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${p}".`),ap(m.children,r,y,p)),!(m.path==null&&!m.index)&&r.push({path:p,score:H1(p,m.index),routesMeta:y})};return l.forEach((m,g)=>{if(m.path===""||!m.path?.includes("?"))f(m,g);else for(let x of lp(m.path))f(m,g,x)}),r}function lp(l){let r=l.split("/");if(r.length===0)return[];let[s,...c]=r,f=s.endsWith("?"),m=s.replace(/\?$/,"");if(c.length===0)return f?[m,""]:[m];let g=lp(c.join("/")),x=[];return x.push(...g.map(v=>v===""?m:[m,v].join("/"))),f&&x.push(...g),x.map(v=>l.startsWith("/")&&v===""?"/":v)}function M1(l){l.sort((r,s)=>r.score!==s.score?s.score-r.score:q1(r.routesMeta.map(c=>c.childrenIndex),s.routesMeta.map(c=>c.childrenIndex)))}var z1=/^:[\w-]+$/,D1=3,U1=2,k1=1,L1=10,B1=-2,w0=l=>l==="*";function H1(l,r){let s=l.split("/"),c=s.length;return s.some(w0)&&(c+=B1),r&&(c+=U1),s.filter(f=>!w0(f)).reduce((f,m)=>f+(z1.test(m)?D1:m===""?k1:L1),c)}function q1(l,r){return l.length===r.length&&l.slice(0,-1).every((c,f)=>c===r[f])?l[l.length-1]-r[r.length-1]:0}function Y1(l,r,s=!1){let{routesMeta:c}=l,f={},m="/",g=[];for(let x=0;x<c.length;++x){let v=c[x],p=x===c.length-1,y=m==="/"?r:r.slice(m.length)||"/",C=$o({path:v.relativePath,caseSensitive:v.caseSensitive,end:p},y),z=v.route;if(!C&&p&&s&&!c[c.length-1].route.index&&(C=$o({path:v.relativePath,caseSensitive:v.caseSensitive,end:!1},y)),!C)return null;Object.assign(f,C.params),g.push({params:f,pathname:Wn([m,C.pathname]),pathnameBase:Z1(Wn([m,C.pathnameBase])),route:z}),C.pathnameBase!=="/"&&(m=Wn([m,C.pathnameBase]))}return g}function $o(l,r){typeof l=="string"&&(l={path:l,caseSensitive:!1,end:!0});let[s,c]=G1(l.path,l.caseSensitive,l.end),f=r.match(s);if(!f)return null;let m=f[0],g=m.replace(/(.)\/+$/,"$1"),x=f.slice(1);return{params:c.reduce((p,{paramName:y,isOptional:C},z)=>{if(y==="*"){let B=x[z]||"";g=m.slice(0,m.length-B.length).replace(/(.)\/+$/,"$1")}const Y=x[z];return C&&!Y?p[y]=void 0:p[y]=(Y||"").replace(/%2F/g,"/"),p},{}),pathname:m,pathnameBase:g,pattern:l}}function G1(l,r=!1,s=!0){yn(l==="*"||!l.endsWith("*")||l.endsWith("/*"),`Route path "${l}" will be treated as if it were "${l.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${l.replace(/\*$/,"/*")}".`);let c=[],f="^"+l.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(g,x,v)=>(c.push({paramName:x,isOptional:v!=null}),v?"/?([^\\/]+)?":"/([^\\/]+)"));return l.endsWith("*")?(c.push({paramName:"*"}),f+=l==="*"||l==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):s?f+="\\/*$":l!==""&&l!=="/"&&(f+="(?:(?=\\/|$))"),[new RegExp(f,r?void 0:"i"),c]}function $1(l){try{return l.split("/").map(r=>decodeURIComponent(r).replace(/\//g,"%2F")).join("/")}catch(r){return yn(!1,`The URL path "${l}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${r}).`),l}}function ea(l,r){if(r==="/")return l;if(!l.toLowerCase().startsWith(r.toLowerCase()))return null;let s=r.endsWith("/")?r.length-1:r.length,c=l.charAt(s);return c&&c!=="/"?null:l.slice(s)||"/"}function X1(l,r="/"){let{pathname:s,search:c="",hash:f=""}=typeof l=="string"?Jl(l):l;return{pathname:s?s.startsWith("/")?s:Q1(s,r):r,search:J1(c),hash:K1(f)}}function Q1(l,r){let s=r.replace(/\/+$/,"").split("/");return l.split("/").forEach(f=>{f===".."?s.length>1&&s.pop():f!=="."&&s.push(f)}),s.length>1?s.join("/"):"/"}function Eu(l,r,s,c){return`Cannot include a '${l}' character in a manually specified \`to.${r}\` field [${JSON.stringify(c)}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function V1(l){return l.filter((r,s)=>s===0||r.route.path&&r.route.path.length>0)}function tf(l){let r=V1(l);return r.map((s,c)=>c===r.length-1?s.pathname:s.pathnameBase)}function nf(l,r,s,c=!1){let f;typeof l=="string"?f=Jl(l):(f={...l},lt(!f.pathname||!f.pathname.includes("?"),Eu("?","pathname","search",f)),lt(!f.pathname||!f.pathname.includes("#"),Eu("#","pathname","hash",f)),lt(!f.search||!f.search.includes("#"),Eu("#","search","hash",f)));let m=l===""||f.pathname==="",g=m?"/":f.pathname,x;if(g==null)x=s;else{let C=r.length-1;if(!c&&g.startsWith("..")){let z=g.split("/");for(;z[0]==="..";)z.shift(),C-=1;f.pathname=z.join("/")}x=C>=0?r[C]:"/"}let v=X1(f,x),p=g&&g!=="/"&&g.endsWith("/"),y=(m||g===".")&&s.endsWith("/");return!v.pathname.endsWith("/")&&(p||y)&&(v.pathname+="/"),v}var Wn=l=>l.join("/").replace(/\/\/+/g,"/"),Z1=l=>l.replace(/\/+$/,"").replace(/^\/*/,"/"),J1=l=>!l||l==="?"?"":l.startsWith("?")?l:"?"+l,K1=l=>!l||l==="#"?"":l.startsWith("#")?l:"#"+l;function I1(l){return l!=null&&typeof l.status=="number"&&typeof l.statusText=="string"&&typeof l.internal=="boolean"&&"data"in l}var ip=["POST","PUT","PATCH","DELETE"];new Set(ip);var P1=["GET",...ip];new Set(P1);var Kl=S.createContext(null);Kl.displayName="DataRouter";var Io=S.createContext(null);Io.displayName="DataRouterState";S.createContext(!1);var rp=S.createContext({isTransitioning:!1});rp.displayName="ViewTransition";var F1=S.createContext(new Map);F1.displayName="Fetchers";var W1=S.createContext(null);W1.displayName="Await";var Rn=S.createContext(null);Rn.displayName="Navigation";var dr=S.createContext(null);dr.displayName="Location";var xn=S.createContext({outlet:null,matches:[],isDataRoute:!1});xn.displayName="Route";var af=S.createContext(null);af.displayName="RouteError";function ev(l,{relative:r}={}){lt(Il(),"useHref() may be used only in the context of a <Router> component.");let{basename:s,navigator:c}=S.useContext(Rn),{hash:f,pathname:m,search:g}=mr(l,{relative:r}),x=m;return s!=="/"&&(x=m==="/"?s:Wn([s,m])),c.createHref({pathname:x,search:g,hash:f})}function Il(){return S.useContext(dr)!=null}function bn(){return lt(Il(),"useLocation() may be used only in the context of a <Router> component."),S.useContext(dr).location}var op="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function sp(l){S.useContext(Rn).static||S.useLayoutEffect(l)}function Ia(){let{isDataRoute:l}=S.useContext(xn);return l?gv():tv()}function tv(){lt(Il(),"useNavigate() may be used only in the context of a <Router> component.");let l=S.useContext(Kl),{basename:r,navigator:s}=S.useContext(Rn),{matches:c}=S.useContext(xn),{pathname:f}=bn(),m=JSON.stringify(tf(c)),g=S.useRef(!1);return sp(()=>{g.current=!0}),S.useCallback((v,p={})=>{if(yn(g.current,op),!g.current)return;if(typeof v=="number"){s.go(v);return}let y=nf(v,JSON.parse(m),f,p.relative==="path");l==null&&r!=="/"&&(y.pathname=y.pathname==="/"?r:Wn([r,y.pathname])),(p.replace?s.replace:s.push)(y,p.state,p)},[r,s,m,f,l])}var nv=S.createContext(null);function av(l){let r=S.useContext(xn).outlet;return r&&S.createElement(nv.Provider,{value:l},r)}function lv(){let{matches:l}=S.useContext(xn),r=l[l.length-1];return r?r.params:{}}function mr(l,{relative:r}={}){let{matches:s}=S.useContext(xn),{pathname:c}=bn(),f=JSON.stringify(tf(s));return S.useMemo(()=>nf(l,JSON.parse(f),c,r==="path"),[l,f,c,r])}function iv(l,r){return cp(l,r)}function cp(l,r,s,c){lt(Il(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:f}=S.useContext(Rn),{matches:m}=S.useContext(xn),g=m[m.length-1],x=g?g.params:{},v=g?g.pathname:"/",p=g?g.pathnameBase:"/",y=g&&g.route;{let N=y&&y.path||"";up(v,!y||N.endsWith("*")||N.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${v}" (under <Route path="${N}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${N}"> to <Route path="${N==="/"?"*":`${N}/*`}">.`)}let C=bn(),z;if(r){let N=typeof r=="string"?Jl(r):r;lt(p==="/"||N.pathname?.startsWith(p),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${p}" but pathname "${N.pathname}" was given in the \`location\` prop.`),z=N}else z=C;let Y=z.pathname||"/",B=Y;if(p!=="/"){let N=p.replace(/^\//,"").split("/");B="/"+Y.replace(/^\//,"").split("/").slice(N.length).join("/")}let D=np(l,{pathname:B});yn(y||D!=null,`No routes matched location "${z.pathname}${z.search}${z.hash}" `),yn(D==null||D[D.length-1].route.element!==void 0||D[D.length-1].route.Component!==void 0||D[D.length-1].route.lazy!==void 0,`Matched leaf route at location "${z.pathname}${z.search}${z.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let H=uv(D&&D.map(N=>Object.assign({},N,{params:Object.assign({},x,N.params),pathname:Wn([p,f.encodeLocation?f.encodeLocation(N.pathname).pathname:N.pathname]),pathnameBase:N.pathnameBase==="/"?p:Wn([p,f.encodeLocation?f.encodeLocation(N.pathnameBase).pathname:N.pathnameBase])})),m,s,c);return r&&H?S.createElement(dr.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...z},navigationType:"POP"}},H):H}function rv(){let l=pv(),r=I1(l)?`${l.status} ${l.statusText}`:l instanceof Error?l.message:JSON.stringify(l),s=l instanceof Error?l.stack:null,c="rgba(200,200,200, 0.5)",f={padding:"0.5rem",backgroundColor:c},m={padding:"2px 4px",backgroundColor:c},g=null;return console.error("Error handled by React Router default ErrorBoundary:",l),g=S.createElement(S.Fragment,null,S.createElement("p",null,"💿 Hey developer 👋"),S.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",S.createElement("code",{style:m},"ErrorBoundary")," or"," ",S.createElement("code",{style:m},"errorElement")," prop on your route.")),S.createElement(S.Fragment,null,S.createElement("h2",null,"Unexpected Application Error!"),S.createElement("h3",{style:{fontStyle:"italic"}},r),s?S.createElement("pre",{style:f},s):null,g)}var ov=S.createElement(rv,null),sv=class extends S.Component{constructor(l){super(l),this.state={location:l.location,revalidation:l.revalidation,error:l.error}}static getDerivedStateFromError(l){return{error:l}}static getDerivedStateFromProps(l,r){return r.location!==l.location||r.revalidation!=="idle"&&l.revalidation==="idle"?{error:l.error,location:l.location,revalidation:l.revalidation}:{error:l.error!==void 0?l.error:r.error,location:r.location,revalidation:l.revalidation||r.revalidation}}componentDidCatch(l,r){console.error("React Router caught the following error during render",l,r)}render(){return this.state.error!==void 0?S.createElement(xn.Provider,{value:this.props.routeContext},S.createElement(af.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function cv({routeContext:l,match:r,children:s}){let c=S.useContext(Kl);return c&&c.static&&c.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(c.staticContext._deepestRenderedBoundaryId=r.route.id),S.createElement(xn.Provider,{value:l},s)}function uv(l,r=[],s=null,c=null){if(l==null){if(!s)return null;if(s.errors)l=s.matches;else if(r.length===0&&!s.initialized&&s.matches.length>0)l=s.matches;else return null}let f=l,m=s?.errors;if(m!=null){let v=f.findIndex(p=>p.route.id&&m?.[p.route.id]!==void 0);lt(v>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(m).join(",")}`),f=f.slice(0,Math.min(f.length,v+1))}let g=!1,x=-1;if(s)for(let v=0;v<f.length;v++){let p=f[v];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(x=v),p.route.id){let{loaderData:y,errors:C}=s,z=p.route.loader&&!y.hasOwnProperty(p.route.id)&&(!C||C[p.route.id]===void 0);if(p.route.lazy||z){g=!0,x>=0?f=f.slice(0,x+1):f=[f[0]];break}}}return f.reduceRight((v,p,y)=>{let C,z=!1,Y=null,B=null;s&&(C=m&&p.route.id?m[p.route.id]:void 0,Y=p.route.errorElement||ov,g&&(x<0&&y===0?(up("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),z=!0,B=null):x===y&&(z=!0,B=p.route.hydrateFallbackElement||null)));let D=r.concat(f.slice(0,y+1)),H=()=>{let N;return C?N=Y:z?N=B:p.route.Component?N=S.createElement(p.route.Component,null):p.route.element?N=p.route.element:N=v,S.createElement(cv,{match:p,routeContext:{outlet:v,matches:D,isDataRoute:s!=null},children:N})};return s&&(p.route.ErrorBoundary||p.route.errorElement||y===0)?S.createElement(sv,{location:s.location,revalidation:s.revalidation,component:Y,error:C,children:H(),routeContext:{outlet:null,matches:D,isDataRoute:!0}}):H()},null)}function lf(l){return`${l} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function fv(l){let r=S.useContext(Kl);return lt(r,lf(l)),r}function dv(l){let r=S.useContext(Io);return lt(r,lf(l)),r}function mv(l){let r=S.useContext(xn);return lt(r,lf(l)),r}function rf(l){let r=mv(l),s=r.matches[r.matches.length-1];return lt(s.route.id,`${l} can only be used on routes that contain a unique "id"`),s.route.id}function hv(){return rf("useRouteId")}function pv(){let l=S.useContext(af),r=dv("useRouteError"),s=rf("useRouteError");return l!==void 0?l:r.errors?.[s]}function gv(){let{router:l}=fv("useNavigate"),r=rf("useNavigate"),s=S.useRef(!1);return sp(()=>{s.current=!0}),S.useCallback(async(f,m={})=>{yn(s.current,op),s.current&&(typeof f=="number"?l.navigate(f):await l.navigate(f,{fromRouteId:r,...m}))},[l,r])}var _0={};function up(l,r,s){!r&&!_0[l]&&(_0[l]=!0,yn(!1,s))}S.memo(yv);function yv({routes:l,future:r,state:s}){return cp(l,void 0,s,r)}function fp({to:l,replace:r,state:s,relative:c}){lt(Il(),"<Navigate> may be used only in the context of a <Router> component.");let{static:f}=S.useContext(Rn);yn(!f,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:m}=S.useContext(xn),{pathname:g}=bn(),x=Ia(),v=nf(l,tf(m),g,c==="path"),p=JSON.stringify(v);return S.useEffect(()=>{x(JSON.parse(p),{replace:r,state:s,relative:c})},[x,p,c,r,s]),null}function vv(l){return av(l.context)}function Vt(l){lt(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function xv({basename:l="/",children:r=null,location:s,navigationType:c="POP",navigator:f,static:m=!1}){lt(!Il(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let g=l.replace(/^\/*/,"/"),x=S.useMemo(()=>({basename:g,navigator:f,static:m,future:{}}),[g,f,m]);typeof s=="string"&&(s=Jl(s));let{pathname:v="/",search:p="",hash:y="",state:C=null,key:z="default"}=s,Y=S.useMemo(()=>{let B=ea(v,g);return B==null?null:{location:{pathname:B,search:p,hash:y,state:C,key:z},navigationType:c}},[g,v,p,y,C,z,c]);return yn(Y!=null,`<Router basename="${g}"> is not able to match the URL "${v}${p}${y}" because it does not start with the basename, so the <Router> won't render anything.`),Y==null?null:S.createElement(Rn.Provider,{value:x},S.createElement(dr.Provider,{children:r,value:Y}))}function bv({children:l,location:r}){return iv(qu(l),r)}function qu(l,r=[]){let s=[];return S.Children.forEach(l,(c,f)=>{if(!S.isValidElement(c))return;let m=[...r,f];if(c.type===S.Fragment){s.push.apply(s,qu(c.props.children,m));return}lt(c.type===Vt,`[${typeof c.type=="string"?c.type:c.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),lt(!c.props.index||!c.props.children,"An index route cannot have child routes.");let g={id:c.props.id||m.join("-"),caseSensitive:c.props.caseSensitive,element:c.props.element,Component:c.props.Component,index:c.props.index,path:c.props.path,loader:c.props.loader,action:c.props.action,hydrateFallbackElement:c.props.hydrateFallbackElement,HydrateFallback:c.props.HydrateFallback,errorElement:c.props.errorElement,ErrorBoundary:c.props.ErrorBoundary,hasErrorBoundary:c.props.hasErrorBoundary===!0||c.props.ErrorBoundary!=null||c.props.errorElement!=null,shouldRevalidate:c.props.shouldRevalidate,handle:c.props.handle,lazy:c.props.lazy};c.props.children&&(g.children=qu(c.props.children,m)),s.push(g)}),s}var Uo="get",ko="application/x-www-form-urlencoded";function Po(l){return l!=null&&typeof l.tagName=="string"}function Sv(l){return Po(l)&&l.tagName.toLowerCase()==="button"}function wv(l){return Po(l)&&l.tagName.toLowerCase()==="form"}function _v(l){return Po(l)&&l.tagName.toLowerCase()==="input"}function jv(l){return!!(l.metaKey||l.altKey||l.ctrlKey||l.shiftKey)}function Ev(l,r){return l.button===0&&(!r||r==="_self")&&!jv(l)}function Yu(l=""){return new URLSearchParams(typeof l=="string"||Array.isArray(l)||l instanceof URLSearchParams?l:Object.keys(l).reduce((r,s)=>{let c=l[s];return r.concat(Array.isArray(c)?c.map(f=>[s,f]):[[s,c]])},[]))}function Tv(l,r){let s=Yu(l);return r&&r.forEach((c,f)=>{s.has(f)||r.getAll(f).forEach(m=>{s.append(f,m)})}),s}var Ro=null;function Av(){if(Ro===null)try{new FormData(document.createElement("form"),0),Ro=!1}catch{Ro=!0}return Ro}var Rv=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Tu(l){return l!=null&&!Rv.has(l)?(yn(!1,`"${l}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${ko}"`),null):l}function Cv(l,r){let s,c,f,m,g;if(wv(l)){let x=l.getAttribute("action");c=x?ea(x,r):null,s=l.getAttribute("method")||Uo,f=Tu(l.getAttribute("enctype"))||ko,m=new FormData(l)}else if(Sv(l)||_v(l)&&(l.type==="submit"||l.type==="image")){let x=l.form;if(x==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let v=l.getAttribute("formaction")||x.getAttribute("action");if(c=v?ea(v,r):null,s=l.getAttribute("formmethod")||x.getAttribute("method")||Uo,f=Tu(l.getAttribute("formenctype"))||Tu(x.getAttribute("enctype"))||ko,m=new FormData(x,l),!Av()){let{name:p,type:y,value:C}=l;if(y==="image"){let z=p?`${p}.`:"";m.append(`${z}x`,"0"),m.append(`${z}y`,"0")}else p&&m.append(p,C)}}else{if(Po(l))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');s=Uo,c=null,f=ko,g=l}return m&&f==="text/plain"&&(g=m,m=void 0),{action:c,method:s.toLowerCase(),encType:f,formData:m,body:g}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function of(l,r){if(l===!1||l===null||typeof l>"u")throw new Error(r)}function Ov(l,r,s){let c=typeof l=="string"?new URL(l,typeof window>"u"?"server://singlefetch/":window.location.origin):l;return c.pathname==="/"?c.pathname=`_root.${s}`:r&&ea(c.pathname,r)==="/"?c.pathname=`${r.replace(/\/$/,"")}/_root.${s}`:c.pathname=`${c.pathname.replace(/\/$/,"")}.${s}`,c}async function Nv(l,r){if(l.id in r)return r[l.id];try{let s=await import(l.module);return r[l.id]=s,s}catch(s){return console.error(`Error loading route module \`${l.module}\`, reloading page...`),console.error(s),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function Mv(l){return l==null?!1:l.href==null?l.rel==="preload"&&typeof l.imageSrcSet=="string"&&typeof l.imageSizes=="string":typeof l.rel=="string"&&typeof l.href=="string"}async function zv(l,r,s){let c=await Promise.all(l.map(async f=>{let m=r.routes[f.route.id];if(m){let g=await Nv(m,s);return g.links?g.links():[]}return[]}));return Lv(c.flat(1).filter(Mv).filter(f=>f.rel==="stylesheet"||f.rel==="preload").map(f=>f.rel==="stylesheet"?{...f,rel:"prefetch",as:"style"}:{...f,rel:"prefetch"}))}function j0(l,r,s,c,f,m){let g=(v,p)=>s[p]?v.route.id!==s[p].route.id:!0,x=(v,p)=>s[p].pathname!==v.pathname||s[p].route.path?.endsWith("*")&&s[p].params["*"]!==v.params["*"];return m==="assets"?r.filter((v,p)=>g(v,p)||x(v,p)):m==="data"?r.filter((v,p)=>{let y=c.routes[v.route.id];if(!y||!y.hasLoader)return!1;if(g(v,p)||x(v,p))return!0;if(v.route.shouldRevalidate){let C=v.route.shouldRevalidate({currentUrl:new URL(f.pathname+f.search+f.hash,window.origin),currentParams:s[0]?.params||{},nextUrl:new URL(l,window.origin),nextParams:v.params,defaultShouldRevalidate:!0});if(typeof C=="boolean")return C}return!0}):[]}function Dv(l,r,{includeHydrateFallback:s}={}){return Uv(l.map(c=>{let f=r.routes[c.route.id];if(!f)return[];let m=[f.module];return f.clientActionModule&&(m=m.concat(f.clientActionModule)),f.clientLoaderModule&&(m=m.concat(f.clientLoaderModule)),s&&f.hydrateFallbackModule&&(m=m.concat(f.hydrateFallbackModule)),f.imports&&(m=m.concat(f.imports)),m}).flat(1))}function Uv(l){return[...new Set(l)]}function kv(l){let r={},s=Object.keys(l).sort();for(let c of s)r[c]=l[c];return r}function Lv(l,r){let s=new Set;return new Set(r),l.reduce((c,f)=>{let m=JSON.stringify(kv(f));return s.has(m)||(s.add(m),c.push({key:m,link:f})),c},[])}function dp(){let l=S.useContext(Kl);return of(l,"You must render this element inside a <DataRouterContext.Provider> element"),l}function Bv(){let l=S.useContext(Io);return of(l,"You must render this element inside a <DataRouterStateContext.Provider> element"),l}var sf=S.createContext(void 0);sf.displayName="FrameworkContext";function mp(){let l=S.useContext(sf);return of(l,"You must render this element inside a <HydratedRouter> element"),l}function Hv(l,r){let s=S.useContext(sf),[c,f]=S.useState(!1),[m,g]=S.useState(!1),{onFocus:x,onBlur:v,onMouseEnter:p,onMouseLeave:y,onTouchStart:C}=r,z=S.useRef(null);S.useEffect(()=>{if(l==="render"&&g(!0),l==="viewport"){let D=N=>{N.forEach(K=>{g(K.isIntersecting)})},H=new IntersectionObserver(D,{threshold:.5});return z.current&&H.observe(z.current),()=>{H.disconnect()}}},[l]),S.useEffect(()=>{if(c){let D=setTimeout(()=>{g(!0)},100);return()=>{clearTimeout(D)}}},[c]);let Y=()=>{f(!0)},B=()=>{f(!1),g(!1)};return s?l!=="intent"?[m,z,{}]:[m,z,{onFocus:Fi(x,Y),onBlur:Fi(v,B),onMouseEnter:Fi(p,Y),onMouseLeave:Fi(y,B),onTouchStart:Fi(C,Y)}]:[!1,z,{}]}function Fi(l,r){return s=>{l&&l(s),s.defaultPrevented||r(s)}}function qv({page:l,...r}){let{router:s}=dp(),c=S.useMemo(()=>np(s.routes,l,s.basename),[s.routes,l,s.basename]);return c?S.createElement(Gv,{page:l,matches:c,...r}):null}function Yv(l){let{manifest:r,routeModules:s}=mp(),[c,f]=S.useState([]);return S.useEffect(()=>{let m=!1;return zv(l,r,s).then(g=>{m||f(g)}),()=>{m=!0}},[l,r,s]),c}function Gv({page:l,matches:r,...s}){let c=bn(),{manifest:f,routeModules:m}=mp(),{basename:g}=dp(),{loaderData:x,matches:v}=Bv(),p=S.useMemo(()=>j0(l,r,v,f,c,"data"),[l,r,v,f,c]),y=S.useMemo(()=>j0(l,r,v,f,c,"assets"),[l,r,v,f,c]),C=S.useMemo(()=>{if(l===c.pathname+c.search+c.hash)return[];let B=new Set,D=!1;if(r.forEach(N=>{let K=f.routes[N.route.id];!K||!K.hasLoader||(!p.some(Q=>Q.route.id===N.route.id)&&N.route.id in x&&m[N.route.id]?.shouldRevalidate||K.hasClientLoader?D=!0:B.add(N.route.id))}),B.size===0)return[];let H=Ov(l,g,"data");return D&&B.size>0&&H.searchParams.set("_routes",r.filter(N=>B.has(N.route.id)).map(N=>N.route.id).join(",")),[H.pathname+H.search]},[g,x,c,f,p,r,l,m]),z=S.useMemo(()=>Dv(y,f),[y,f]),Y=Yv(y);return S.createElement(S.Fragment,null,C.map(B=>S.createElement("link",{key:B,rel:"prefetch",as:"fetch",href:B,...s})),z.map(B=>S.createElement("link",{key:B,rel:"modulepreload",href:B,...s})),Y.map(({key:B,link:D})=>S.createElement("link",{key:B,...D})))}function $v(...l){return r=>{l.forEach(s=>{typeof s=="function"?s(r):s!=null&&(s.current=r)})}}var hp=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{hp&&(window.__reactRouterVersion="7.7.1")}catch{}function Xv({basename:l,children:r,window:s}){let c=S.useRef();c.current==null&&(c.current=A1({window:s,v5Compat:!0}));let f=c.current,[m,g]=S.useState({action:f.action,location:f.location}),x=S.useCallback(v=>{S.startTransition(()=>g(v))},[g]);return S.useLayoutEffect(()=>f.listen(x),[f,x]),S.createElement(xv,{basename:l,children:r,location:m.location,navigationType:m.action,navigator:f})}var pp=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,at=S.forwardRef(function({onClick:r,discover:s="render",prefetch:c="none",relative:f,reloadDocument:m,replace:g,state:x,target:v,to:p,preventScrollReset:y,viewTransition:C,...z},Y){let{basename:B}=S.useContext(Rn),D=typeof p=="string"&&pp.test(p),H,N=!1;if(typeof p=="string"&&D&&(H=p,hp))try{let re=new URL(window.location.href),Te=p.startsWith("//")?new URL(re.protocol+p):new URL(p),ce=ea(Te.pathname,B);Te.origin===re.origin&&ce!=null?p=ce+Te.search+Te.hash:N=!0}catch{yn(!1,`<Link to="${p}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let K=ev(p,{relative:f}),[Q,ae,G]=Hv(c,z),I=Jv(p,{replace:g,state:x,target:v,preventScrollReset:y,relative:f,viewTransition:C});function X(re){r&&r(re),re.defaultPrevented||I(re)}let Ee=S.createElement("a",{...z,...G,href:H||K,onClick:N||m?r:X,ref:$v(Y,ae),target:v,"data-discover":!D&&s==="render"?"true":void 0});return Q&&!D?S.createElement(S.Fragment,null,Ee,S.createElement(qv,{page:K})):Ee});at.displayName="Link";var Qv=S.forwardRef(function({"aria-current":r="page",caseSensitive:s=!1,className:c="",end:f=!1,style:m,to:g,viewTransition:x,children:v,...p},y){let C=mr(g,{relative:p.relative}),z=bn(),Y=S.useContext(Io),{navigator:B,basename:D}=S.useContext(Rn),H=Y!=null&&ex(C)&&x===!0,N=B.encodeLocation?B.encodeLocation(C).pathname:C.pathname,K=z.pathname,Q=Y&&Y.navigation&&Y.navigation.location?Y.navigation.location.pathname:null;s||(K=K.toLowerCase(),Q=Q?Q.toLowerCase():null,N=N.toLowerCase()),Q&&D&&(Q=ea(Q,D)||Q);const ae=N!=="/"&&N.endsWith("/")?N.length-1:N.length;let G=K===N||!f&&K.startsWith(N)&&K.charAt(ae)==="/",I=Q!=null&&(Q===N||!f&&Q.startsWith(N)&&Q.charAt(N.length)==="/"),X={isActive:G,isPending:I,isTransitioning:H},Ee=G?r:void 0,re;typeof c=="function"?re=c(X):re=[c,G?"active":null,I?"pending":null,H?"transitioning":null].filter(Boolean).join(" ");let Te=typeof m=="function"?m(X):m;return S.createElement(at,{...p,"aria-current":Ee,className:re,ref:y,style:Te,to:g,viewTransition:x},typeof v=="function"?v(X):v)});Qv.displayName="NavLink";var Vv=S.forwardRef(({discover:l="render",fetcherKey:r,navigate:s,reloadDocument:c,replace:f,state:m,method:g=Uo,action:x,onSubmit:v,relative:p,preventScrollReset:y,viewTransition:C,...z},Y)=>{let B=Fv(),D=Wv(x,{relative:p}),H=g.toLowerCase()==="get"?"get":"post",N=typeof x=="string"&&pp.test(x),K=Q=>{if(v&&v(Q),Q.defaultPrevented)return;Q.preventDefault();let ae=Q.nativeEvent.submitter,G=ae?.getAttribute("formmethod")||g;B(ae||Q.currentTarget,{fetcherKey:r,method:G,navigate:s,replace:f,state:m,relative:p,preventScrollReset:y,viewTransition:C})};return S.createElement("form",{ref:Y,method:H,action:D,onSubmit:c?v:K,...z,"data-discover":!N&&l==="render"?"true":void 0})});Vv.displayName="Form";function Zv(l){return`${l} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function gp(l){let r=S.useContext(Kl);return lt(r,Zv(l)),r}function Jv(l,{target:r,replace:s,state:c,preventScrollReset:f,relative:m,viewTransition:g}={}){let x=Ia(),v=bn(),p=mr(l,{relative:m});return S.useCallback(y=>{if(Ev(y,r)){y.preventDefault();let C=s!==void 0?s:cr(v)===cr(p);x(l,{replace:C,state:c,preventScrollReset:f,relative:m,viewTransition:g})}},[v,x,p,s,c,r,l,f,m,g])}function Kv(l){yn(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let r=S.useRef(Yu(l)),s=S.useRef(!1),c=bn(),f=S.useMemo(()=>Tv(c.search,s.current?null:r.current),[c.search]),m=Ia(),g=S.useCallback((x,v)=>{const p=Yu(typeof x=="function"?x(new URLSearchParams(f)):x);s.current=!0,m("?"+p,v)},[m,f]);return[f,g]}var Iv=0,Pv=()=>`__${String(++Iv)}__`;function Fv(){let{router:l}=gp("useSubmit"),{basename:r}=S.useContext(Rn),s=hv();return S.useCallback(async(c,f={})=>{let{action:m,method:g,encType:x,formData:v,body:p}=Cv(c,r);if(f.navigate===!1){let y=f.fetcherKey||Pv();await l.fetch(y,s,f.action||m,{preventScrollReset:f.preventScrollReset,formData:v,body:p,formMethod:f.method||g,formEncType:f.encType||x,flushSync:f.flushSync})}else await l.navigate(f.action||m,{preventScrollReset:f.preventScrollReset,formData:v,body:p,formMethod:f.method||g,formEncType:f.encType||x,replace:f.replace,state:f.state,fromRouteId:s,flushSync:f.flushSync,viewTransition:f.viewTransition})},[l,r,s])}function Wv(l,{relative:r}={}){let{basename:s}=S.useContext(Rn),c=S.useContext(xn);lt(c,"useFormAction must be used inside a RouteContext");let[f]=c.matches.slice(-1),m={...mr(l||".",{relative:r})},g=bn();if(l==null){m.search=g.search;let x=new URLSearchParams(m.search),v=x.getAll("index");if(v.some(y=>y==="")){x.delete("index"),v.filter(C=>C).forEach(C=>x.append("index",C));let y=x.toString();m.search=y?`?${y}`:""}}return(!l||l===".")&&f.route.index&&(m.search=m.search?m.search.replace(/^\?/,"?index&"):"?index"),s!=="/"&&(m.pathname=m.pathname==="/"?s:Wn([s,m.pathname])),cr(m)}function ex(l,{relative:r}={}){let s=S.useContext(rp);lt(s!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:c}=gp("useViewTransitionState"),f=mr(l,{relative:r});if(!s.isTransitioning)return!1;let m=ea(s.currentLocation.pathname,c)||s.currentLocation.pathname,g=ea(s.nextLocation.pathname,c)||s.nextLocation.pathname;return $o(f.pathname,g)!=null||$o(f.pathname,m)!=null}const yp=S.createContext({user:null,token:null,isAuthenticated:!1,login:()=>{},logout:async()=>{}}),tx=({children:l})=>{const[r,s]=S.useState(()=>localStorage.getItem("token")),[c,f]=S.useState(null),m=!!r;S.useEffect(()=>{r?localStorage.setItem("token",r):localStorage.removeItem("token")},[r]);const g=(p,y)=>{s(p),f(y??null)},x=async()=>{try{r&&await fetch("/api/logout",{method:"POST",headers:{Authorization:`Bearer ${r}`}}).catch(()=>{})}finally{s(null),f(null),localStorage.removeItem("token")}},v=S.useMemo(()=>({user:c,token:r,isAuthenticated:m,login:g,logout:x}),[c,r,m]);return u.jsx(yp.Provider,{value:v,children:l})},Pl=()=>S.useContext(yp);var Zt=function(){return Zt=Object.assign||function(r){for(var s,c=1,f=arguments.length;c<f;c++){s=arguments[c];for(var m in s)Object.prototype.hasOwnProperty.call(s,m)&&(r[m]=s[m])}return r},Zt.apply(this,arguments)};function ur(l,r,s){if(s||arguments.length===2)for(var c=0,f=r.length,m;c<f;c++)(m||!(c in r))&&(m||(m=Array.prototype.slice.call(r,0,c)),m[c]=r[c]);return l.concat(m||Array.prototype.slice.call(r))}var tt="-ms-",lr="-moz-",Qe="-webkit-",vp="comm",Fo="rule",cf="decl",nx="@import",xp="@keyframes",ax="@layer",bp=Math.abs,uf=String.fromCharCode,Gu=Object.assign;function lx(l,r){return At(l,0)^45?(((r<<2^At(l,0))<<2^At(l,1))<<2^At(l,2))<<2^At(l,3):0}function Sp(l){return l.trim()}function Fn(l,r){return(l=r.exec(l))?l[0]:l}function Ce(l,r,s){return l.replace(r,s)}function Lo(l,r,s){return l.indexOf(r,s)}function At(l,r){return l.charCodeAt(r)|0}function $l(l,r,s){return l.slice(r,s)}function Un(l){return l.length}function wp(l){return l.length}function nr(l,r){return r.push(l),l}function ix(l,r){return l.map(r).join("")}function E0(l,r){return l.filter(function(s){return!Fn(s,r)})}var Wo=1,Xl=1,_p=0,vn=0,yt=0,Fl="";function es(l,r,s,c,f,m,g,x){return{value:l,root:r,parent:s,type:c,props:f,children:m,line:Wo,column:Xl,length:g,return:"",siblings:x}}function Ea(l,r){return Gu(es("",null,null,"",null,null,0,l.siblings),l,{length:-l.length},r)}function kl(l){for(;l.root;)l=Ea(l.root,{children:[l]});nr(l,l.siblings)}function rx(){return yt}function ox(){return yt=vn>0?At(Fl,--vn):0,Xl--,yt===10&&(Xl=1,Wo--),yt}function An(){return yt=vn<_p?At(Fl,vn++):0,Xl++,yt===10&&(Xl=1,Wo++),yt}function Ja(){return At(Fl,vn)}function Bo(){return vn}function ts(l,r){return $l(Fl,l,r)}function $u(l){switch(l){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function sx(l){return Wo=Xl=1,_p=Un(Fl=l),vn=0,[]}function cx(l){return Fl="",l}function Au(l){return Sp(ts(vn-1,Xu(l===91?l+2:l===40?l+1:l)))}function ux(l){for(;(yt=Ja())&&yt<33;)An();return $u(l)>2||$u(yt)>3?"":" "}function fx(l,r){for(;--r&&An()&&!(yt<48||yt>102||yt>57&&yt<65||yt>70&&yt<97););return ts(l,Bo()+(r<6&&Ja()==32&&An()==32))}function Xu(l){for(;An();)switch(yt){case l:return vn;case 34:case 39:l!==34&&l!==39&&Xu(yt);break;case 40:l===41&&Xu(l);break;case 92:An();break}return vn}function dx(l,r){for(;An()&&l+yt!==57;)if(l+yt===84&&Ja()===47)break;return"/*"+ts(r,vn-1)+"*"+uf(l===47?l:An())}function mx(l){for(;!$u(Ja());)An();return ts(l,vn)}function hx(l){return cx(Ho("",null,null,null,[""],l=sx(l),0,[0],l))}function Ho(l,r,s,c,f,m,g,x,v){for(var p=0,y=0,C=g,z=0,Y=0,B=0,D=1,H=1,N=1,K=0,Q="",ae=f,G=m,I=c,X=Q;H;)switch(B=K,K=An()){case 40:if(B!=108&&At(X,C-1)==58){Lo(X+=Ce(Au(K),"&","&\f"),"&\f",bp(p?x[p-1]:0))!=-1&&(N=-1);break}case 34:case 39:case 91:X+=Au(K);break;case 9:case 10:case 13:case 32:X+=ux(B);break;case 92:X+=fx(Bo()-1,7);continue;case 47:switch(Ja()){case 42:case 47:nr(px(dx(An(),Bo()),r,s,v),v);break;default:X+="/"}break;case 123*D:x[p++]=Un(X)*N;case 125*D:case 59:case 0:switch(K){case 0:case 125:H=0;case 59+y:N==-1&&(X=Ce(X,/\f/g,"")),Y>0&&Un(X)-C&&nr(Y>32?A0(X+";",c,s,C-1,v):A0(Ce(X," ","")+";",c,s,C-2,v),v);break;case 59:X+=";";default:if(nr(I=T0(X,r,s,p,y,f,x,Q,ae=[],G=[],C,m),m),K===123)if(y===0)Ho(X,r,I,I,ae,m,C,x,G);else switch(z===99&&At(X,3)===110?100:z){case 100:case 108:case 109:case 115:Ho(l,I,I,c&&nr(T0(l,I,I,0,0,f,x,Q,f,ae=[],C,G),G),f,G,C,x,c?ae:G);break;default:Ho(X,I,I,I,[""],G,0,x,G)}}p=y=Y=0,D=N=1,Q=X="",C=g;break;case 58:C=1+Un(X),Y=B;default:if(D<1){if(K==123)--D;else if(K==125&&D++==0&&ox()==125)continue}switch(X+=uf(K),K*D){case 38:N=y>0?1:(X+="\f",-1);break;case 44:x[p++]=(Un(X)-1)*N,N=1;break;case 64:Ja()===45&&(X+=Au(An())),z=Ja(),y=C=Un(Q=X+=mx(Bo())),K++;break;case 45:B===45&&Un(X)==2&&(D=0)}}return m}function T0(l,r,s,c,f,m,g,x,v,p,y,C){for(var z=f-1,Y=f===0?m:[""],B=wp(Y),D=0,H=0,N=0;D<c;++D)for(var K=0,Q=$l(l,z+1,z=bp(H=g[D])),ae=l;K<B;++K)(ae=Sp(H>0?Y[K]+" "+Q:Ce(Q,/&\f/g,Y[K])))&&(v[N++]=ae);return es(l,r,s,f===0?Fo:x,v,p,y,C)}function px(l,r,s,c){return es(l,r,s,vp,uf(rx()),$l(l,2,-2),0,c)}function A0(l,r,s,c,f){return es(l,r,s,cf,$l(l,0,c),$l(l,c+1,-1),c,f)}function jp(l,r,s){switch(lx(l,r)){case 5103:return Qe+"print-"+l+l;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return Qe+l+l;case 4789:return lr+l+l;case 5349:case 4246:case 4810:case 6968:case 2756:return Qe+l+lr+l+tt+l+l;case 5936:switch(At(l,r+11)){case 114:return Qe+l+tt+Ce(l,/[svh]\w+-[tblr]{2}/,"tb")+l;case 108:return Qe+l+tt+Ce(l,/[svh]\w+-[tblr]{2}/,"tb-rl")+l;case 45:return Qe+l+tt+Ce(l,/[svh]\w+-[tblr]{2}/,"lr")+l}case 6828:case 4268:case 2903:return Qe+l+tt+l+l;case 6165:return Qe+l+tt+"flex-"+l+l;case 5187:return Qe+l+Ce(l,/(\w+).+(:[^]+)/,Qe+"box-$1$2"+tt+"flex-$1$2")+l;case 5443:return Qe+l+tt+"flex-item-"+Ce(l,/flex-|-self/g,"")+(Fn(l,/flex-|baseline/)?"":tt+"grid-row-"+Ce(l,/flex-|-self/g,""))+l;case 4675:return Qe+l+tt+"flex-line-pack"+Ce(l,/align-content|flex-|-self/g,"")+l;case 5548:return Qe+l+tt+Ce(l,"shrink","negative")+l;case 5292:return Qe+l+tt+Ce(l,"basis","preferred-size")+l;case 6060:return Qe+"box-"+Ce(l,"-grow","")+Qe+l+tt+Ce(l,"grow","positive")+l;case 4554:return Qe+Ce(l,/([^-])(transform)/g,"$1"+Qe+"$2")+l;case 6187:return Ce(Ce(Ce(l,/(zoom-|grab)/,Qe+"$1"),/(image-set)/,Qe+"$1"),l,"")+l;case 5495:case 3959:return Ce(l,/(image-set\([^]*)/,Qe+"$1$`$1");case 4968:return Ce(Ce(l,/(.+:)(flex-)?(.*)/,Qe+"box-pack:$3"+tt+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+Qe+l+l;case 4200:if(!Fn(l,/flex-|baseline/))return tt+"grid-column-align"+$l(l,r)+l;break;case 2592:case 3360:return tt+Ce(l,"template-","")+l;case 4384:case 3616:return s&&s.some(function(c,f){return r=f,Fn(c.props,/grid-\w+-end/)})?~Lo(l+(s=s[r].value),"span",0)?l:tt+Ce(l,"-start","")+l+tt+"grid-row-span:"+(~Lo(s,"span",0)?Fn(s,/\d+/):+Fn(s,/\d+/)-+Fn(l,/\d+/))+";":tt+Ce(l,"-start","")+l;case 4896:case 4128:return s&&s.some(function(c){return Fn(c.props,/grid-\w+-start/)})?l:tt+Ce(Ce(l,"-end","-span"),"span ","")+l;case 4095:case 3583:case 4068:case 2532:return Ce(l,/(.+)-inline(.+)/,Qe+"$1$2")+l;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Un(l)-1-r>6)switch(At(l,r+1)){case 109:if(At(l,r+4)!==45)break;case 102:return Ce(l,/(.+:)(.+)-([^]+)/,"$1"+Qe+"$2-$3$1"+lr+(At(l,r+3)==108?"$3":"$2-$3"))+l;case 115:return~Lo(l,"stretch",0)?jp(Ce(l,"stretch","fill-available"),r,s)+l:l}break;case 5152:case 5920:return Ce(l,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(c,f,m,g,x,v,p){return tt+f+":"+m+p+(g?tt+f+"-span:"+(x?v:+v-+m)+p:"")+l});case 4949:if(At(l,r+6)===121)return Ce(l,":",":"+Qe)+l;break;case 6444:switch(At(l,At(l,14)===45?18:11)){case 120:return Ce(l,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Qe+(At(l,14)===45?"inline-":"")+"box$3$1"+Qe+"$2$3$1"+tt+"$2box$3")+l;case 100:return Ce(l,":",":"+tt)+l}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Ce(l,"scroll-","scroll-snap-")+l}return l}function Xo(l,r){for(var s="",c=0;c<l.length;c++)s+=r(l[c],c,l,r)||"";return s}function gx(l,r,s,c){switch(l.type){case ax:if(l.children.length)break;case nx:case cf:return l.return=l.return||l.value;case vp:return"";case xp:return l.return=l.value+"{"+Xo(l.children,c)+"}";case Fo:if(!Un(l.value=l.props.join(",")))return""}return Un(s=Xo(l.children,c))?l.return=l.value+"{"+s+"}":""}function yx(l){var r=wp(l);return function(s,c,f,m){for(var g="",x=0;x<r;x++)g+=l[x](s,c,f,m)||"";return g}}function vx(l){return function(r){r.root||(r=r.return)&&l(r)}}function xx(l,r,s,c){if(l.length>-1&&!l.return)switch(l.type){case cf:l.return=jp(l.value,l.length,s);return;case xp:return Xo([Ea(l,{value:Ce(l.value,"@","@"+Qe)})],c);case Fo:if(l.length)return ix(s=l.props,function(f){switch(Fn(f,c=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":kl(Ea(l,{props:[Ce(f,/:(read-\w+)/,":"+lr+"$1")]})),kl(Ea(l,{props:[f]})),Gu(l,{props:E0(s,c)});break;case"::placeholder":kl(Ea(l,{props:[Ce(f,/:(plac\w+)/,":"+Qe+"input-$1")]})),kl(Ea(l,{props:[Ce(f,/:(plac\w+)/,":"+lr+"$1")]})),kl(Ea(l,{props:[Ce(f,/:(plac\w+)/,tt+"input-$1")]})),kl(Ea(l,{props:[f]})),Gu(l,{props:E0(s,c)});break}return""})}}var bx={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},rn={},Ql=typeof process<"u"&&rn!==void 0&&(rn.REACT_APP_SC_ATTR||rn.SC_ATTR)||"data-styled",Ep="active",Tp="data-styled-version",ns="6.1.19",ff=`/*!sc*/
`,Qo=typeof window<"u"&&typeof document<"u",Sx=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&rn!==void 0&&rn.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&rn.REACT_APP_SC_DISABLE_SPEEDY!==""?rn.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&rn.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&rn!==void 0&&rn.SC_DISABLE_SPEEDY!==void 0&&rn.SC_DISABLE_SPEEDY!==""&&rn.SC_DISABLE_SPEEDY!=="false"&&rn.SC_DISABLE_SPEEDY),as=Object.freeze([]),Vl=Object.freeze({});function wx(l,r,s){return s===void 0&&(s=Vl),l.theme!==s.theme&&l.theme||r||s.theme}var Ap=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),_x=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,jx=/(^-|-$)/g;function R0(l){return l.replace(_x,"-").replace(jx,"")}var Ex=/(a)(d)/gi,Co=52,C0=function(l){return String.fromCharCode(l+(l>25?39:97))};function Qu(l){var r,s="";for(r=Math.abs(l);r>Co;r=r/Co|0)s=C0(r%Co)+s;return(C0(r%Co)+s).replace(Ex,"$1-$2")}var Ru,Rp=5381,ql=function(l,r){for(var s=r.length;s;)l=33*l^r.charCodeAt(--s);return l},Cp=function(l){return ql(Rp,l)};function Op(l){return Qu(Cp(l)>>>0)}function Tx(l){return l.displayName||l.name||"Component"}function Cu(l){return typeof l=="string"&&!0}var Np=typeof Symbol=="function"&&Symbol.for,Mp=Np?Symbol.for("react.memo"):60115,Ax=Np?Symbol.for("react.forward_ref"):60112,Rx={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},Cx={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},zp={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},Ox=((Ru={})[Ax]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},Ru[Mp]=zp,Ru);function O0(l){return("type"in(r=l)&&r.type.$$typeof)===Mp?zp:"$$typeof"in l?Ox[l.$$typeof]:Rx;var r}var Nx=Object.defineProperty,Mx=Object.getOwnPropertyNames,N0=Object.getOwnPropertySymbols,zx=Object.getOwnPropertyDescriptor,Dx=Object.getPrototypeOf,M0=Object.prototype;function Dp(l,r,s){if(typeof r!="string"){if(M0){var c=Dx(r);c&&c!==M0&&Dp(l,c,s)}var f=Mx(r);N0&&(f=f.concat(N0(r)));for(var m=O0(l),g=O0(r),x=0;x<f.length;++x){var v=f[x];if(!(v in Cx||s&&s[v]||g&&v in g||m&&v in m)){var p=zx(r,v);try{Nx(l,v,p)}catch{}}}}return l}function Zl(l){return typeof l=="function"}function df(l){return typeof l=="object"&&"styledComponentId"in l}function Za(l,r){return l&&r?"".concat(l," ").concat(r):l||r||""}function Vu(l,r){if(l.length===0)return"";for(var s=l[0],c=1;c<l.length;c++)s+=l[c];return s}function fr(l){return l!==null&&typeof l=="object"&&l.constructor.name===Object.name&&!("props"in l&&l.$$typeof)}function Zu(l,r,s){if(s===void 0&&(s=!1),!s&&!fr(l)&&!Array.isArray(l))return r;if(Array.isArray(r))for(var c=0;c<r.length;c++)l[c]=Zu(l[c],r[c]);else if(fr(r))for(var c in r)l[c]=Zu(l[c],r[c]);return l}function mf(l,r){Object.defineProperty(l,"toString",{value:r})}function hr(l){for(var r=[],s=1;s<arguments.length;s++)r[s-1]=arguments[s];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(l," for more information.").concat(r.length>0?" Args: ".concat(r.join(", ")):""))}var Ux=function(){function l(r){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=r}return l.prototype.indexOfGroup=function(r){for(var s=0,c=0;c<r;c++)s+=this.groupSizes[c];return s},l.prototype.insertRules=function(r,s){if(r>=this.groupSizes.length){for(var c=this.groupSizes,f=c.length,m=f;r>=m;)if((m<<=1)<0)throw hr(16,"".concat(r));this.groupSizes=new Uint32Array(m),this.groupSizes.set(c),this.length=m;for(var g=f;g<m;g++)this.groupSizes[g]=0}for(var x=this.indexOfGroup(r+1),v=(g=0,s.length);g<v;g++)this.tag.insertRule(x,s[g])&&(this.groupSizes[r]++,x++)},l.prototype.clearGroup=function(r){if(r<this.length){var s=this.groupSizes[r],c=this.indexOfGroup(r),f=c+s;this.groupSizes[r]=0;for(var m=c;m<f;m++)this.tag.deleteRule(c)}},l.prototype.getGroup=function(r){var s="";if(r>=this.length||this.groupSizes[r]===0)return s;for(var c=this.groupSizes[r],f=this.indexOfGroup(r),m=f+c,g=f;g<m;g++)s+="".concat(this.tag.getRule(g)).concat(ff);return s},l}(),qo=new Map,Vo=new Map,Yo=1,Oo=function(l){if(qo.has(l))return qo.get(l);for(;Vo.has(Yo);)Yo++;var r=Yo++;return qo.set(l,r),Vo.set(r,l),r},kx=function(l,r){Yo=r+1,qo.set(l,r),Vo.set(r,l)},Lx="style[".concat(Ql,"][").concat(Tp,'="').concat(ns,'"]'),Bx=new RegExp("^".concat(Ql,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),Hx=function(l,r,s){for(var c,f=s.split(","),m=0,g=f.length;m<g;m++)(c=f[m])&&l.registerName(r,c)},qx=function(l,r){for(var s,c=((s=r.textContent)!==null&&s!==void 0?s:"").split(ff),f=[],m=0,g=c.length;m<g;m++){var x=c[m].trim();if(x){var v=x.match(Bx);if(v){var p=0|parseInt(v[1],10),y=v[2];p!==0&&(kx(y,p),Hx(l,y,v[3]),l.getTag().insertRules(p,f)),f.length=0}else f.push(x)}}},z0=function(l){for(var r=document.querySelectorAll(Lx),s=0,c=r.length;s<c;s++){var f=r[s];f&&f.getAttribute(Ql)!==Ep&&(qx(l,f),f.parentNode&&f.parentNode.removeChild(f))}};function Yx(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var Up=function(l){var r=document.head,s=l||r,c=document.createElement("style"),f=function(x){var v=Array.from(x.querySelectorAll("style[".concat(Ql,"]")));return v[v.length-1]}(s),m=f!==void 0?f.nextSibling:null;c.setAttribute(Ql,Ep),c.setAttribute(Tp,ns);var g=Yx();return g&&c.setAttribute("nonce",g),s.insertBefore(c,m),c},Gx=function(){function l(r){this.element=Up(r),this.element.appendChild(document.createTextNode("")),this.sheet=function(s){if(s.sheet)return s.sheet;for(var c=document.styleSheets,f=0,m=c.length;f<m;f++){var g=c[f];if(g.ownerNode===s)return g}throw hr(17)}(this.element),this.length=0}return l.prototype.insertRule=function(r,s){try{return this.sheet.insertRule(s,r),this.length++,!0}catch{return!1}},l.prototype.deleteRule=function(r){this.sheet.deleteRule(r),this.length--},l.prototype.getRule=function(r){var s=this.sheet.cssRules[r];return s&&s.cssText?s.cssText:""},l}(),$x=function(){function l(r){this.element=Up(r),this.nodes=this.element.childNodes,this.length=0}return l.prototype.insertRule=function(r,s){if(r<=this.length&&r>=0){var c=document.createTextNode(s);return this.element.insertBefore(c,this.nodes[r]||null),this.length++,!0}return!1},l.prototype.deleteRule=function(r){this.element.removeChild(this.nodes[r]),this.length--},l.prototype.getRule=function(r){return r<this.length?this.nodes[r].textContent:""},l}(),Xx=function(){function l(r){this.rules=[],this.length=0}return l.prototype.insertRule=function(r,s){return r<=this.length&&(this.rules.splice(r,0,s),this.length++,!0)},l.prototype.deleteRule=function(r){this.rules.splice(r,1),this.length--},l.prototype.getRule=function(r){return r<this.length?this.rules[r]:""},l}(),D0=Qo,Qx={isServer:!Qo,useCSSOMInjection:!Sx},kp=function(){function l(r,s,c){r===void 0&&(r=Vl),s===void 0&&(s={});var f=this;this.options=Zt(Zt({},Qx),r),this.gs=s,this.names=new Map(c),this.server=!!r.isServer,!this.server&&Qo&&D0&&(D0=!1,z0(this)),mf(this,function(){return function(m){for(var g=m.getTag(),x=g.length,v="",p=function(C){var z=function(N){return Vo.get(N)}(C);if(z===void 0)return"continue";var Y=m.names.get(z),B=g.getGroup(C);if(Y===void 0||!Y.size||B.length===0)return"continue";var D="".concat(Ql,".g").concat(C,'[id="').concat(z,'"]'),H="";Y!==void 0&&Y.forEach(function(N){N.length>0&&(H+="".concat(N,","))}),v+="".concat(B).concat(D,'{content:"').concat(H,'"}').concat(ff)},y=0;y<x;y++)p(y);return v}(f)})}return l.registerId=function(r){return Oo(r)},l.prototype.rehydrate=function(){!this.server&&Qo&&z0(this)},l.prototype.reconstructWithOptions=function(r,s){return s===void 0&&(s=!0),new l(Zt(Zt({},this.options),r),this.gs,s&&this.names||void 0)},l.prototype.allocateGSInstance=function(r){return this.gs[r]=(this.gs[r]||0)+1},l.prototype.getTag=function(){return this.tag||(this.tag=(r=function(s){var c=s.useCSSOMInjection,f=s.target;return s.isServer?new Xx(f):c?new Gx(f):new $x(f)}(this.options),new Ux(r)));var r},l.prototype.hasNameForId=function(r,s){return this.names.has(r)&&this.names.get(r).has(s)},l.prototype.registerName=function(r,s){if(Oo(r),this.names.has(r))this.names.get(r).add(s);else{var c=new Set;c.add(s),this.names.set(r,c)}},l.prototype.insertRules=function(r,s,c){this.registerName(r,s),this.getTag().insertRules(Oo(r),c)},l.prototype.clearNames=function(r){this.names.has(r)&&this.names.get(r).clear()},l.prototype.clearRules=function(r){this.getTag().clearGroup(Oo(r)),this.clearNames(r)},l.prototype.clearTag=function(){this.tag=void 0},l}(),Vx=/&/g,Zx=/^\s*\/\/.*$/gm;function Lp(l,r){return l.map(function(s){return s.type==="rule"&&(s.value="".concat(r," ").concat(s.value),s.value=s.value.replaceAll(",",",".concat(r," ")),s.props=s.props.map(function(c){return"".concat(r," ").concat(c)})),Array.isArray(s.children)&&s.type!=="@keyframes"&&(s.children=Lp(s.children,r)),s})}function Jx(l){var r,s,c,f=Vl,m=f.options,g=m===void 0?Vl:m,x=f.plugins,v=x===void 0?as:x,p=function(z,Y,B){return B.startsWith(s)&&B.endsWith(s)&&B.replaceAll(s,"").length>0?".".concat(r):z},y=v.slice();y.push(function(z){z.type===Fo&&z.value.includes("&")&&(z.props[0]=z.props[0].replace(Vx,s).replace(c,p))}),g.prefix&&y.push(xx),y.push(gx);var C=function(z,Y,B,D){Y===void 0&&(Y=""),B===void 0&&(B=""),D===void 0&&(D="&"),r=D,s=Y,c=new RegExp("\\".concat(s,"\\b"),"g");var H=z.replace(Zx,""),N=hx(B||Y?"".concat(B," ").concat(Y," { ").concat(H," }"):H);g.namespace&&(N=Lp(N,g.namespace));var K=[];return Xo(N,yx(y.concat(vx(function(Q){return K.push(Q)})))),K};return C.hash=v.length?v.reduce(function(z,Y){return Y.name||hr(15),ql(z,Y.name)},Rp).toString():"",C}var Kx=new kp,Ju=Jx(),Bp=Gl.createContext({shouldForwardProp:void 0,styleSheet:Kx,stylis:Ju});Bp.Consumer;Gl.createContext(void 0);function U0(){return S.useContext(Bp)}var Hp=function(){function l(r,s){var c=this;this.inject=function(f,m){m===void 0&&(m=Ju);var g=c.name+m.hash;f.hasNameForId(c.id,g)||f.insertRules(c.id,g,m(c.rules,g,"@keyframes"))},this.name=r,this.id="sc-keyframes-".concat(r),this.rules=s,mf(this,function(){throw hr(12,String(c.name))})}return l.prototype.getName=function(r){return r===void 0&&(r=Ju),this.name+r.hash},l}(),Ix=function(l){return l>="A"&&l<="Z"};function k0(l){for(var r="",s=0;s<l.length;s++){var c=l[s];if(s===1&&c==="-"&&l[0]==="-")return l;Ix(c)?r+="-"+c.toLowerCase():r+=c}return r.startsWith("ms-")?"-"+r:r}var qp=function(l){return l==null||l===!1||l===""},Yp=function(l){var r,s,c=[];for(var f in l){var m=l[f];l.hasOwnProperty(f)&&!qp(m)&&(Array.isArray(m)&&m.isCss||Zl(m)?c.push("".concat(k0(f),":"),m,";"):fr(m)?c.push.apply(c,ur(ur(["".concat(f," {")],Yp(m),!1),["}"],!1)):c.push("".concat(k0(f),": ").concat((r=f,(s=m)==null||typeof s=="boolean"||s===""?"":typeof s!="number"||s===0||r in bx||r.startsWith("--")?String(s).trim():"".concat(s,"px")),";")))}return c};function Ka(l,r,s,c){if(qp(l))return[];if(df(l))return[".".concat(l.styledComponentId)];if(Zl(l)){if(!Zl(m=l)||m.prototype&&m.prototype.isReactComponent||!r)return[l];var f=l(r);return Ka(f,r,s,c)}var m;return l instanceof Hp?s?(l.inject(s,c),[l.getName(c)]):[l]:fr(l)?Yp(l):Array.isArray(l)?Array.prototype.concat.apply(as,l.map(function(g){return Ka(g,r,s,c)})):[l.toString()]}function Px(l){for(var r=0;r<l.length;r+=1){var s=l[r];if(Zl(s)&&!df(s))return!1}return!0}var Fx=Cp(ns),Wx=function(){function l(r,s,c){this.rules=r,this.staticRulesId="",this.isStatic=(c===void 0||c.isStatic)&&Px(r),this.componentId=s,this.baseHash=ql(Fx,s),this.baseStyle=c,kp.registerId(s)}return l.prototype.generateAndInjectStyles=function(r,s,c){var f=this.baseStyle?this.baseStyle.generateAndInjectStyles(r,s,c):"";if(this.isStatic&&!c.hash)if(this.staticRulesId&&s.hasNameForId(this.componentId,this.staticRulesId))f=Za(f,this.staticRulesId);else{var m=Vu(Ka(this.rules,r,s,c)),g=Qu(ql(this.baseHash,m)>>>0);if(!s.hasNameForId(this.componentId,g)){var x=c(m,".".concat(g),void 0,this.componentId);s.insertRules(this.componentId,g,x)}f=Za(f,g),this.staticRulesId=g}else{for(var v=ql(this.baseHash,c.hash),p="",y=0;y<this.rules.length;y++){var C=this.rules[y];if(typeof C=="string")p+=C;else if(C){var z=Vu(Ka(C,r,s,c));v=ql(v,z+y),p+=z}}if(p){var Y=Qu(v>>>0);s.hasNameForId(this.componentId,Y)||s.insertRules(this.componentId,Y,c(p,".".concat(Y),void 0,this.componentId)),f=Za(f,Y)}}return f},l}(),Gp=Gl.createContext(void 0);Gp.Consumer;var Ou={};function eb(l,r,s){var c=df(l),f=l,m=!Cu(l),g=r.attrs,x=g===void 0?as:g,v=r.componentId,p=v===void 0?function(ae,G){var I=typeof ae!="string"?"sc":R0(ae);Ou[I]=(Ou[I]||0)+1;var X="".concat(I,"-").concat(Op(ns+I+Ou[I]));return G?"".concat(G,"-").concat(X):X}(r.displayName,r.parentComponentId):v,y=r.displayName,C=y===void 0?function(ae){return Cu(ae)?"styled.".concat(ae):"Styled(".concat(Tx(ae),")")}(l):y,z=r.displayName&&r.componentId?"".concat(R0(r.displayName),"-").concat(r.componentId):r.componentId||p,Y=c&&f.attrs?f.attrs.concat(x).filter(Boolean):x,B=r.shouldForwardProp;if(c&&f.shouldForwardProp){var D=f.shouldForwardProp;if(r.shouldForwardProp){var H=r.shouldForwardProp;B=function(ae,G){return D(ae,G)&&H(ae,G)}}else B=D}var N=new Wx(s,z,c?f.componentStyle:void 0);function K(ae,G){return function(I,X,Ee){var re=I.attrs,Te=I.componentStyle,ce=I.defaultProps,fe=I.foldedComponentIds,_e=I.styledComponentId,Se=I.target,He=Gl.useContext(Gp),M=U0(),Z=I.shouldForwardProp||M.shouldForwardProp,oe=wx(X,He,ce)||Vl,ne=function(xe,ue,Pe){for(var we,et=Zt(Zt({},ue),{className:void 0,theme:Pe}),Ut=0;Ut<xe.length;Ut+=1){var vt=Zl(we=xe[Ut])?we(et):we;for(var it in vt)et[it]=it==="className"?Za(et[it],vt[it]):it==="style"?Zt(Zt({},et[it]),vt[it]):vt[it]}return ue.className&&(et.className=Za(et.className,ue.className)),et}(re,X,oe),w=ne.as||Se,k={};for(var J in ne)ne[J]===void 0||J[0]==="$"||J==="as"||J==="theme"&&ne.theme===oe||(J==="forwardedAs"?k.as=ne.forwardedAs:Z&&!Z(J,w)||(k[J]=ne[J]));var P=function(xe,ue){var Pe=U0(),we=xe.generateAndInjectStyles(ue,Pe.styleSheet,Pe.stylis);return we}(Te,ne),se=Za(fe,_e);return P&&(se+=" "+P),ne.className&&(se+=" "+ne.className),k[Cu(w)&&!Ap.has(w)?"class":"className"]=se,Ee&&(k.ref=Ee),S.createElement(w,k)}(Q,ae,G)}K.displayName=C;var Q=Gl.forwardRef(K);return Q.attrs=Y,Q.componentStyle=N,Q.displayName=C,Q.shouldForwardProp=B,Q.foldedComponentIds=c?Za(f.foldedComponentIds,f.styledComponentId):"",Q.styledComponentId=z,Q.target=c?f.target:l,Object.defineProperty(Q,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(ae){this._foldedDefaultProps=c?function(G){for(var I=[],X=1;X<arguments.length;X++)I[X-1]=arguments[X];for(var Ee=0,re=I;Ee<re.length;Ee++)Zu(G,re[Ee],!0);return G}({},f.defaultProps,ae):ae}}),mf(Q,function(){return".".concat(Q.styledComponentId)}),m&&Dp(Q,l,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),Q}function L0(l,r){for(var s=[l[0]],c=0,f=r.length;c<f;c+=1)s.push(r[c],l[c+1]);return s}var B0=function(l){return Object.assign(l,{isCss:!0})};function $p(l){for(var r=[],s=1;s<arguments.length;s++)r[s-1]=arguments[s];if(Zl(l)||fr(l))return B0(Ka(L0(as,ur([l],r,!0))));var c=l;return r.length===0&&c.length===1&&typeof c[0]=="string"?Ka(c):B0(Ka(L0(c,r)))}function Ku(l,r,s){if(s===void 0&&(s=Vl),!r)throw hr(1,r);var c=function(f){for(var m=[],g=1;g<arguments.length;g++)m[g-1]=arguments[g];return l(r,s,$p.apply(void 0,ur([f],m,!1)))};return c.attrs=function(f){return Ku(l,r,Zt(Zt({},s),{attrs:Array.prototype.concat(s.attrs,f).filter(Boolean)}))},c.withConfig=function(f){return Ku(l,r,Zt(Zt({},s),f))},c}var Xp=function(l){return Ku(eb,l)},E=Xp;Ap.forEach(function(l){E[l]=Xp(l)});function tb(l){for(var r=[],s=1;s<arguments.length;s++)r[s-1]=arguments[s];var c=Vu($p.apply(void 0,ur([l],r,!1))),f=Op(c);return new Hp(f,c)}const ht=({text:l})=>u.jsx(nb,{children:u.jsx("button",{className:"button",children:l})}),nb=E.div`
  .button {
    --font-color: #323232;
    --bg-color: #fff;
    --main-color: #323232;
    width: 120px;
    height: 40px;
    border-radius: 5px;
    border: 2px solid var(--main-color);
    background-color: var(--bg-color);
    box-shadow: 4px 4px var(--main-color);
    font-size: 17px;
    font-weight: 600;
    color: var(--font-color);
    cursor: pointer;
  }

  .button:active {
    box-shadow: 0px 0px var(--main-color);
    transform: translate(3px, 3px);
  }
`,ab=()=>{const{isAuthenticated:l}=Pl(),[r,s]=S.useState(!1),c=S.useRef(null),f=bn();return S.useEffect(()=>{s(!1)},[f.pathname]),S.useEffect(()=>{const m=g=>{g.key==="Escape"&&s(!1)};return r&&window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[r]),u.jsxs(u.Fragment,{children:[u.jsx(lb,{children:u.jsxs(ib,{children:[u.jsx(rb,{children:u.jsx(at,{to:"/",children:"CodeConnect"})}),u.jsxs(ob,{children:[u.jsx(at,{to:"/",children:u.jsx(ht,{text:"Main"})}),l?u.jsxs(u.Fragment,{children:[u.jsx(at,{to:"/explore",children:u.jsx(ht,{text:"Explore"})}),u.jsx(at,{to:"/chat",children:u.jsx(ht,{text:"Chat"})}),u.jsx(at,{to:"/dashboard",children:u.jsx(ht,{text:"Profile"})}),u.jsx(at,{to:"/logout",children:u.jsx(ht,{text:"Logout"})})]}):u.jsxs(u.Fragment,{children:[u.jsx(at,{to:"/login",children:u.jsx(ht,{text:"Login"})}),u.jsx(at,{to:"/register",children:u.jsx(ht,{text:"Register"})}),u.jsx(at,{to:"/about",children:u.jsx(ht,{text:"About"})})]})]}),u.jsx(sb,{"aria-label":r?"Close menu":"Open menu","aria-expanded":r,"aria-controls":"mobile-menu",onClick:()=>s(m=>!m),children:u.jsxs(cb,{$open:r,children:[u.jsx("span",{}),u.jsx("span",{}),u.jsx("span",{})]})})]})}),u.jsx(ub,{role:"button","aria-label":"Close menu",tabIndex:-1,$open:r,onClick:()=>s(!1)}),u.jsxs(fb,{id:"mobile-menu",ref:c,$open:r,children:[u.jsxs(db,{children:[u.jsx("span",{children:"Menu"}),u.jsx(mb,{onClick:()=>s(!1),"aria-label":"Close menu",children:"×"})]}),u.jsxs(hb,{children:[u.jsx(at,{to:"/",children:u.jsx(ht,{text:"Main"})}),l?u.jsxs(u.Fragment,{children:[u.jsx(at,{to:"/explore",children:u.jsx(ht,{text:"Explore"})}),u.jsx(at,{to:"/chat",children:u.jsx(ht,{text:"Chat"})}),u.jsx(at,{to:"/dashboard",children:u.jsx(ht,{text:"Profile"})}),u.jsx(at,{to:"/logout",children:u.jsx(ht,{text:"Logout"})})]}):u.jsxs(u.Fragment,{children:[u.jsx(at,{to:"/login",children:u.jsx(ht,{text:"Login"})}),u.jsx(at,{to:"/register",children:u.jsx(ht,{text:"Register"})}),u.jsx(at,{to:"/about",children:u.jsx(ht,{text:"About"})})]})]})]})]})},lb=E.header`
  position: sticky;
  top: 0;
  z-index: 40;
  background: #fff;
  border-bottom: 1px solid #ddd;
`,ib=E.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0.9rem 1.25rem;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 0.75rem;

  @media (min-width: 769px) {
    padding: 1rem 2rem;
  }
`,rb=E.div`
  font-size: 1.35rem;
  font-weight: 800;
  font-family: "Sora", sans-serif;
  letter-spacing: 0.2px;

  a {
    color: inherit;
    text-decoration: none;
  }

  @media (min-width: 769px) {
    font-size: 1.5rem;
  }
`,ob=E.nav`
  display: none;

  @media (min-width: 769px) {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 0.75rem;

    a {
      text-decoration: none;
    }
  }
`,sb=E.button`
  justify-self: end;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  width: 40px;
  border: 2px solid #222;
  border-radius: 10px;
  background: #fff;
  cursor: pointer;
  box-shadow: 3px 3px #000;

  @media (min-width: 769px) {
    display: none;
  }

  &:active {
    transform: translateY(1px);
  }
`,cb=E.span`
  position: relative;
  width: 18px;
  height: 14px;
  display: inline-block;

  span {
    position: absolute;
    left: 0;
    right: 0;
    height: 2px;
    background: #111;
    transition: transform 0.2s ease, opacity 0.2s ease, top 0.2s ease;
  }

  span:nth-child(1) {
    top: ${({$open:l})=>l?"6px":"0px"};
    transform: ${({$open:l})=>l?"rotate(45deg)":"none"};
  }
  span:nth-child(2) {
    top: 6px;
    opacity: ${({$open:l})=>l?0:1};
  }
  span:nth-child(3) {
    top: ${({$open:l})=>l?"6px":"12px"};
    transform: ${({$open:l})=>l?"rotate(-45deg)":"none"};
  }
`,ub=E.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: saturate(90%) blur(1px);
  transition: opacity 0.2s ease;
  opacity: ${({$open:l})=>l?1:0};
  pointer-events: ${({$open:l})=>l?"auto":"none"};
  z-index: 39; /* under panel (40+) and header (40) is fine since panel > header */
`,fb=E.div`
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  width: min(86vw, 340px);
  background: #fff;
  border-left: 1px solid #ddd;
  box-shadow: -8px 0 0 #000;
  transform: translateX(${({$open:l})=>l?"0%":"100%"});
  transition: transform 0.22s ease;
  z-index: 41;

  display: flex;
  flex-direction: column;

  @media (min-width: 769px) {
    display: none; /* never show on desktop */
  }
`,db=E.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.9rem 1rem;
  font-family: "Sora", sans-serif;
  border-bottom: 1px solid #eee;
  font-weight: 700;
`,mb=E.button`
  background: #fff;
  border: 2px solid #222;
  border-radius: 8px;
  height: 32px;
  width: 32px;
  line-height: 28px;
  font-size: 20px;
  cursor: pointer;
  box-shadow: 2px 2px #000;

  &:active {
    transform: translateY(1px);
  }
`,hb=E.nav`
  display: grid;
  grid-auto-rows: min-content;
  gap: 0.65rem;
  padding: 0.9rem 1rem 1.25rem;

  a {
    text-decoration: none;
  }
`,Qp=()=>u.jsx(pb,{children:"© 2025 Match-Me. Powered by kood/Sisu. Just code 👩🏻‍💻"}),pb=E.footer`
  text-align: center;
  padding: 1rem;
  background: #222;
  border-top: 1px solid #ddd;
  font-size: 0.9rem;
  font-family: "Sora", sans-serif;
  color: #bbb;
  margin-top: 3rem;

  @media (max-width: 768px) {
    font-size: 0.8rem;
    padding: 0.75rem;
  }
`,gb=()=>u.jsxs(u.Fragment,{children:[u.jsx(ab,{}),u.jsx("main",{children:u.jsx(vv,{})}),u.jsx(Qp,{})]}),yb=()=>u.jsx(vb,{children:u.jsxs("div",{className:"card",children:[u.jsx("div",{className:"card-pattern-grid"}),u.jsx("div",{className:"card-overlay-dots"}),u.jsx("div",{className:"bold-pattern",children:u.jsx("svg",{viewBox:"0 0 100 100",children:u.jsx("path",{strokeDasharray:"15 10",strokeWidth:10,stroke:"#000",fill:"none",d:"M0,0 L100,0 L100,100 L0,100 Z"})})}),u.jsx("div",{className:"card-title-area",children:u.jsx("span",{children:"CodeConnect"})}),u.jsxs("div",{className:"card-body",children:[u.jsx("div",{className:"card-description",children:"Work together on real-world projects, share knowledge, and build production-ready software in a collaborative environment"}),u.jsxs("div",{className:"feature-grid",children:[u.jsxs("div",{className:"feature-item",children:[u.jsx("div",{className:"feature-icon",children:u.jsxs("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[u.jsx("g",{id:"SVGRepo_bgCarrier","stroke-width":"0"}),u.jsx("g",{id:"SVGRepo_tracerCarrier","stroke-linecap":"round","stroke-linejoin":"round"}),u.jsxs("g",{id:"SVGRepo_iconCarrier",children:[" ",u.jsx("path",{d:"M8.01005 0.858582L6.01005 14.8586L7.98995 15.1414L9.98995 1.14142L8.01005 0.858582Z"})," ",u.jsx("path",{d:"M12.5 11.5L11.0858 10.0858L13.1716 8L11.0858 5.91422L12.5 4.5L16 8L12.5 11.5Z"})," ",u.jsx("path",{d:"M2.82843 8L4.91421 10.0858L3.5 11.5L0 8L3.5 4.5L4.91421 5.91422L2.82843 8Z"})," "]})]})}),u.jsx("span",{className:"feature-text",children:"Code reviews"})]}),u.jsxs("div",{className:"feature-item",children:[u.jsx("div",{className:"feature-icon",children:u.jsxs("svg",{viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",fill:"#000000",children:[u.jsx("g",{id:"SVGRepo_bgCarrier","stroke-width":"0"}),u.jsx("g",{id:"SVGRepo_tracerCarrier","stroke-linecap":"round","stroke-linejoin":"round"}),u.jsxs("g",{id:"SVGRepo_iconCarrier",children:[" ",u.jsx("title",{children:"react"})," ",u.jsx("rect",{width:"24",height:"24",fill:"none"})," ",u.jsx("path",{d:"M12,10.11A1.87,1.87,0,1,1,10.13,12,1.88,1.88,0,0,1,12,10.11M7.37,20c.63.38,2-.2,3.6-1.7a24.22,24.22,0,0,1-1.51-1.9A22.7,22.7,0,0,1,7.06,16c-.51,2.14-.32,3.61.31,4m.71-5.74-.29-.51a7.91,7.91,0,0,0-.29.86c.27.06.57.11.88.16l-.3-.51m6.54-.76.81-1.5-.81-1.5c-.3-.53-.62-1-.91-1.47C13.17,9,12.6,9,12,9s-1.17,0-1.71,0c-.29.47-.61.94-.91,1.47L8.57,12l.81,1.5c.3.53.62,1,.91,1.47.54,0,1.11,0,1.71,0s1.17,0,1.71,0c.29-.47.61-.94.91-1.47M12,6.78c-.19.22-.39.45-.59.72h1.18c-.2-.27-.4-.5-.59-.72m0,10.44c.19-.22.39-.45.59-.72H11.41c.2.27.4.5.59.72M16.62,4c-.62-.38-2,.2-3.59,1.7a24.22,24.22,0,0,1,1.51,1.9,22.7,22.7,0,0,1,2.4.36c.51-2.14.32-3.61-.32-4m-.7,5.74.29.51a7.91,7.91,0,0,0,.29-.86c-.27-.06-.57-.11-.88-.16l.3.51m1.45-7c1.47.84,1.63,3.05,1,5.63,2.54.75,4.37,2,4.37,3.68s-1.83,2.93-4.37,3.68c.62,2.58.46,4.79-1,5.63s-3.45-.12-5.37-1.95c-1.92,1.83-3.91,2.79-5.38,1.95s-1.62-3-1-5.63c-2.54-.75-4.37-2-4.37-3.68S3.08,9.07,5.62,8.32c-.62-2.58-.46-4.79,1-5.63s3.46.12,5.38,1.95c1.92-1.83,3.91-2.79,5.37-1.95M17.08,12A22.51,22.51,0,0,1,18,14.26c2.1-.63,3.28-1.53,3.28-2.26S20.07,10.37,18,9.74A22.51,22.51,0,0,1,17.08,12M6.92,12A22.51,22.51,0,0,1,6,9.74c-2.1.63-3.28,1.53-3.28,2.26S3.93,13.63,6,14.26A22.51,22.51,0,0,1,6.92,12m9,2.26-.3.51c.31,0,.61-.1.88-.16a7.91,7.91,0,0,0-.29-.86l-.29.51M13,18.3c1.59,1.5,3,2.08,3.59,1.7s.83-1.82.32-4a22.7,22.7,0,0,1-2.4.36A24.22,24.22,0,0,1,13,18.3M8.08,9.74l.3-.51c-.31,0-.61.1-.88.16a7.91,7.91,0,0,0,.29.86l.29-.51M11,5.7C9.38,4.2,8,3.62,7.37,4s-.82,1.82-.31,4a22.7,22.7,0,0,1,2.4-.36A24.22,24.22,0,0,1,11,5.7Z"})," "]})]})}),u.jsx("span",{className:"feature-text",children:"Development"})]}),u.jsxs("div",{className:"feature-item",children:[u.jsxs("div",{className:"feature-icon",children:[u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[u.jsx("g",{id:"SVGRepo_bgCarrier","stroke-width":"0"}),u.jsx("g",{id:"SVGRepo_tracerCarrier","stroke-linecap":"round","stroke-linejoin":"round"}),u.jsxs("g",{id:"SVGRepo_iconCarrier",children:[" ",u.jsx("path",{d:"M8 10.5H16M8 14.5H11M21.0039 12C21.0039 16.9706 16.9745 21 12.0039 21C9.9675 21 3.00463 21 3.00463 21C3.00463 21 4.56382 17.2561 3.93982 16.0008C3.34076 14.7956 3.00391 13.4372 3.00391 12C3.00391 7.02944 7.03334 3 12.0039 3C16.9745 3 21.0039 7.02944 21.0039 12Z",stroke:"#000000","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"})," "]})]})," "]}),u.jsx("span",{className:"feature-text",children:"Chat"})]}),u.jsxs("div",{className:"feature-item",children:[u.jsx("div",{className:"feature-icon",children:u.jsxs("svg",{fill:"#000000",viewBox:"0 0 1024 1024",xmlns:"http://www.w3.org/2000/svg",children:[u.jsx("g",{id:"SVGRepo_bgCarrier","stroke-width":"0"}),u.jsx("g",{id:"SVGRepo_tracerCarrier","stroke-linecap":"round","stroke-linejoin":"round"}),u.jsxs("g",{id:"SVGRepo_iconCarrier",children:[" ",u.jsx("path",{d:"M824.2 699.9a301.55 301.55 0 0 0-86.4-60.4C783.1 602.8 812 546.8 812 484c0-110.8-92.4-201.7-203.2-200-109.1 1.7-197 90.6-197 200 0 62.8 29 118.8 74.2 155.5a300.95 300.95 0 0 0-86.4 60.4C345 754.6 314 826.8 312 903.8a8 8 0 0 0 8 8.2h56c4.3 0 7.9-3.4 8-7.7 1.9-58 25.4-112.3 66.7-153.5A226.62 226.62 0 0 1 612 684c60.9 0 118.2 23.7 161.3 66.8C814.5 792 838 846.3 840 904.3c.1 4.3 3.7 7.7 8 7.7h56a8 8 0 0 0 8-8.2c-2-77-33-149.2-87.8-203.9zM612 612c-34.2 0-66.4-13.3-90.5-37.5a126.86 126.86 0 0 1-37.5-91.8c.3-32.8 13.4-64.5 36.3-88 24-24.6 56.1-38.3 90.4-38.7 33.9-.3 66.8 12.9 91 36.6 24.8 24.3 38.4 56.8 38.4 91.4 0 34.2-13.3 66.3-37.5 90.5A127.3 127.3 0 0 1 612 612zM361.5 510.4c-.9-8.7-1.4-17.5-1.4-26.4 0-15.9 1.5-31.4 4.3-46.5.7-3.6-1.2-7.3-4.5-8.8-13.6-6.1-26.1-14.5-36.9-25.1a127.54 127.54 0 0 1-38.7-95.4c.9-32.1 13.8-62.6 36.3-85.6 24.7-25.3 57.9-39.1 93.2-38.7 31.9.3 62.7 12.6 86 34.4 7.9 7.4 14.7 15.6 20.4 24.4 2 3.1 5.9 4.4 9.3 3.2 17.6-6.1 36.2-10.4 55.3-12.4 5.6-.6 8.8-6.6 6.3-11.6-32.5-64.3-98.9-108.7-175.7-109.9-110.9-1.7-203.3 89.2-203.3 199.9 0 62.8 28.9 118.8 74.2 155.5-31.8 14.7-61.1 35-86.5 60.4-54.8 54.7-85.8 126.9-87.8 204a8 8 0 0 0 8 8.2h56.1c4.3 0 7.9-3.4 8-7.7 1.9-58 25.4-112.3 66.7-153.5 29.4-29.4 65.4-49.8 104.7-59.7 3.9-1 6.5-4.7 6-8.7z"})," "]})]})}),u.jsx("span",{className:"feature-text",children:"Team Projects"})]})]}),u.jsx("div",{className:"card-actions",children:u.jsx("button",{className:"card-button",children:"Get Started"})})]}),u.jsx("div",{className:"dots-pattern",children:u.jsxs("svg",{viewBox:"0 0 80 40",children:[u.jsx("circle",{fill:"#000",r:3,cy:10,cx:10}),u.jsx("circle",{fill:"#000",r:3,cy:10,cx:30}),u.jsx("circle",{fill:"#000",r:3,cy:10,cx:50}),u.jsx("circle",{fill:"#000",r:3,cy:10,cx:70}),u.jsx("circle",{fill:"#000",r:3,cy:20,cx:20}),u.jsx("circle",{fill:"#000",r:3,cy:20,cx:40}),u.jsx("circle",{fill:"#000",r:3,cy:20,cx:60}),u.jsx("circle",{fill:"#000",r:3,cy:30,cx:10}),u.jsx("circle",{fill:"#000",r:3,cy:30,cx:30}),u.jsx("circle",{fill:"#000",r:3,cy:30,cx:50}),u.jsx("circle",{fill:"#000",r:3,cy:30,cx:70})]})}),u.jsx("div",{className:"accent-shape"}),u.jsx("div",{className:"corner-slice"}),u.jsx("div",{className:"stamp",children:u.jsx("span",{className:"stamp-text",children:"Approved"})})]})}),vb=E.div`
  .card {
    --primary: #ff3e00;
    --primary-hover: #ff6d43;
    --secondary: #4d61ff;
    --secondary-hover: #5e70ff;
    --accent: #00e0b0;
    --text: #050505;
    --bg: #ffffff;
    --shadow-color: #000000;
    --pattern-color: #cfcfcf;

    position: relative;
    width: 20em;
    background: var(--bg);
    border: 0.35em solid var(--text);
    border-radius: 0.6em;
    box-shadow: 0.7em 0.7em 0 var(--shadow-color),
      inset 0 0 0 0.15em rgba(0, 0, 0, 0.05);
    transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
    overflow: hidden;
    font-family: ui-sans-serif, system-ui, sans-serif;
    transform-origin: center;
  }

  .card:hover {
    transform: translate(-0.4em, -0.4em) scale(1.02);
    box-shadow: 1em 1em 0 var(--shadow-color);
  }

  .card:hover .card-pattern-grid,
  .card:hover .card-overlay-dots {
    opacity: 1;
  }

  .card:active {
    transform: translate(0.1em, 0.1em) scale(0.98);
    box-shadow: 0.5em 0.5em 0 var(--shadow-color);
  }

  .card::before {
    content: "";
    position: absolute;
    top: -1em;
    right: -1em;
    width: 4em;
    height: 4em;
    background: var(--accent);
    transform: rotate(45deg);
    z-index: 1;
  }

  .card::after {
    content: "★";
    position: absolute;
    top: 0.4em;
    right: 0.4em;
    color: var(--text);
    font-size: 1.2em;
    font-weight: bold;
    z-index: 2;
  }

  .card-pattern-grid {
    position: absolute;
    inset: 0;
    background-image: linear-gradient(
        to right,
        rgba(0, 0, 0, 0.05) 1px,
        transparent 1px
      ),
      linear-gradient(to bottom, rgba(0, 0, 0, 0.05) 1px, transparent 1px);
    background-size: 0.5em 0.5em;
    pointer-events: none;
    opacity: 0.5;
    transition: opacity 0.4s ease;
    z-index: 1;
  }

  .card-overlay-dots {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(
      var(--pattern-color) 1px,
      transparent 1px
    );
    background-size: 1em 1em;
    background-position: -0.5em -0.5em;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.4s ease;
    z-index: 1;
  }

  .bold-pattern {
    position: absolute;
    top: 0;
    right: 0;
    width: 6em;
    height: 6em;
    opacity: 0.15;
    pointer-events: none;
    z-index: 1;
  }

  .card-title-area {
    position: relative;
    padding: 1.4em;
    background: var(--primary);
    color: var(--bg);
    font-weight: 800;
    font-size: 1.2em;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 0.35em solid var(--text);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    z-index: 2;
    overflow: hidden;
  }

  .card-title-area::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: repeating-linear-gradient(
      45deg,
      rgba(0, 0, 0, 0.1),
      rgba(0, 0, 0, 0.1) 0.5em,
      transparent 0.5em,
      transparent 1em
    );
    pointer-events: none;
    opacity: 0.3;
  }

  .card-tag {
    background: var(--bg);
    color: var(--text);
    font-size: 0.6em;
    font-weight: 800;
    padding: 0.4em 0.8em;
    border: 0.15em solid var(--text);
    border-radius: 0.3em;
    box-shadow: 0.2em 0.2em 0 var(--shadow-color);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    transform: rotate(3deg);
    transition: all 0.3s ease;
  }

  .card:hover .card-tag {
    transform: rotate(-2deg) scale(1.1);
    box-shadow: 0.25em 0.25em 0 var(--shadow-color);
  }

  .card-body {
    position: relative;
    padding: 1.5em;
    z-index: 2;
  }

  .card-description {
    margin-bottom: 1.5em;
    color: var(--text);
    font-size: 0.95em;
    line-height: 1.4;
    font-weight: 500;
  }

  .feature-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1em;
    margin-bottom: 1.5em;
  }

  .feature-item {
    display: flex;
    align-items: center;
    gap: 0.6em;
    transition: transform 0.2s ease;
  }

  .feature-item:hover {
    transform: translateX(0.3em);
  }

  .feature-icon {
    width: 1.4em;
    height: 1.4em;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--secondary);
    border: 0.12em solid var(--text);
    border-radius: 0.3em;
    box-shadow: 0.2em 0.2em 0 rgba(0, 0, 0, 0.2);
    transition: all 0.2s ease;
  }

  .feature-item:hover .feature-icon {
    background: var(--secondary-hover);
    transform: rotate(-5deg);
  }

  .feature-icon svg {
    width: 0.9em;
    height: 0.9em;
    fill: var(--bg);
  }

  .feature-text {
    font-size: 0.85em;
    font-weight: 600;
    color: var(--text);
  }

  .card-actions {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 1.5em;
    padding-top: 1.2em;
    border-top: 0.15em dashed rgba(0, 0, 0, 0.15);
    position: relative;
  }

  .card-actions::before {
    content: "✂";
    position: absolute;
    top: -0.8em;
    left: 50%;
    transform: translateX(-50%) rotate(90deg);
    background: var(--bg);
    padding: 0 0.5em;
    font-size: 1em;
    color: rgba(0, 0, 0, 0.4);
  }

  .price {
    position: relative;
    font-size: 1.8em;
    font-weight: 800;
    color: var(--text);
    background: var(--bg);
  }

  .price::before {
    content: "";
    position: absolute;
    bottom: 0.15em;
    left: 0;
    width: 100%;
    height: 0.2em;
    background: var(--accent);
    z-index: -1;
    opacity: 0.5;
  }

  .price-currency {
    font-size: 0.6em;
    font-weight: 700;
    vertical-align: top;
    margin-right: 0.1em;
  }

  .price-period {
    display: block;
    font-size: 0.4em;
    font-weight: 600;
    color: rgba(0, 0, 0, 0.6);
    margin-top: 0.2em;
  }

  .card-button {
    position: relative;
    background: var(--secondary);
    color: var(--bg);
    font-size: 0.9em;
    font-weight: 700;
    padding: 0.7em 1.2em;
    border: 0.2em solid var(--text);
    border-radius: 0.4em;
    box-shadow: 0.3em 0.3em 0 var(--shadow-color);
    cursor: pointer;
    transition: all 0.2s ease;
    overflow: hidden;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .card-button::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(255, 255, 255, 0.2) 50%,
      transparent 100%
    );
    transition: left 0.6s ease;
  }

  .card-button:hover {
    background: var(--secondary-hover);
    transform: translate(-0.1em, -0.1em);
    box-shadow: 0.4em 0.4em 0 var(--shadow-color);
  }

  .card-button:hover::before {
    left: 100%;
  }

  .card-button:active {
    transform: translate(0.1em, 0.1em);
    box-shadow: 0.15em 0.15em 0 var(--shadow-color);
  }

  .dots-pattern {
    position: absolute;
    bottom: 2em;
    left: -2em;
    width: 8em;
    height: 4em;
    opacity: 0.3;
    transform: rotate(-10deg);
    pointer-events: none;
    z-index: 1;
  }

  .accent-shape {
    position: absolute;
    width: 2.5em;
    height: 2.5em;
    background: var(--secondary);
    border: 0.15em solid var(--text);
    border-radius: 0.3em;
    transform: rotate(45deg);
    bottom: -1.2em;
    right: 2em;
    z-index: 0;
    transition: transform 0.3s ease;
  }

  .card:hover .accent-shape {
    transform: rotate(55deg) scale(1.1);
  }

  .stamp {
    position: absolute;
    bottom: 1.5em;
    left: 1.5em;
    width: 4em;
    height: 4em;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 0.15em solid rgba(0, 0, 0, 0.3);
    border-radius: 50%;
    transform: rotate(-15deg);
    opacity: 0.2;
    z-index: 1;
  }

  .stamp-text {
    font-size: 0.6em;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .corner-slice {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 1.5em;
    height: 1.5em;
    background: var(--bg);
    border-right: 0.25em solid var(--text);
    border-top: 0.25em solid var(--text);
    border-radius: 0 0.5em 0 0;
    z-index: 1;
  }
`,xb=()=>u.jsx(bb,{children:u.jsxs(Sb,{children:[u.jsx("h1",{children:"Welcome to CodeConnect"}),u.jsxs(wb,{children:[u.jsx(_b,{children:u.jsx(yb,{})}),u.jsxs(jb,{children:[u.jsx("p",{children:"Find your perfect coding partner! CodeConnect helps developers connect based on their skills, interests, and collaboration goals."}),u.jsx("p",{children:"Start collaborating today and turn your ideas into reality with the power of teamwork."})]})]})]})}),bb=E.div`
  font-family: "Inter", sans-serif;
`,Sb=E.section`
  text-align: center;
  padding: 2rem;

  h1 {
    font-size: 2.5rem;
    margin-bottom: 2rem;
    font-family: "Sora", sans-serif;
  }
`,wb=E.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 3rem;
  max-width: 1200px;
  margin: 0 auto;
  text-align: left;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`,_b=E.div`
  flex: 1;
  display: flex;
  justify-content: center;
`,jb=E.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;

  p {
    max-width: 500px;
    font-family: "Sora", sans-serif;
    font-size: 1.2rem;
    color: #555;
    line-height: 1.6;
  }
`,H0=l=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(l),Eb=()=>{const l=Ia(),{login:r}=Pl(),[s,c]=S.useState(""),[f,m]=S.useState(""),[g,x]=S.useState(""),[v,p]=S.useState(!1),y=s.trim().toLowerCase(),C=S.useMemo(()=>y?H0(y)?f?"":"Password is required":"Email format looks invalid":"Email is required",[y,f]),z=(B,D)=>{const H=(D&&typeof D=="object"?D:null)||null,N=H?.error||H?.message||H?.detail||"";return B.status===401?"Invalid email or password":B.status===400||B.status===422?N||"Validation failed. Check your inputs.":B.status>=500?N||"Server error. Please try again.":N||`Login failed (${B.status})`},Y=async B=>{if(B.preventDefault(),x(""),C){x(C);return}p(!0);try{const D=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({email:y,password:f})});let H=null;try{H=await D.json()}catch{}if(!D.ok)throw new Error(z(D,H));const N=H;if(!N||typeof N.token!="string"||!N.user)throw new Error("Malformed server response");localStorage.setItem("token",N.token),localStorage.setItem("user",JSON.stringify(N.user)),r(N.token,{id:N.user.id,name:N.user.email,email:N.user.email}),l("/dashboard",{replace:!0})}catch(D){x(D?.message||"Login failed")}finally{p(!1)}};return u.jsx(Tb,{children:u.jsxs("div",{className:"card",children:[u.jsx("div",{className:"card-pattern-grid"}),u.jsx("div",{className:"card-overlay-dots"}),u.jsx("div",{className:"bold-pattern",children:u.jsx("svg",{viewBox:"0 0 100 100",children:u.jsx("path",{strokeDasharray:"15 10",strokeWidth:10,stroke:"#000",fill:"none",d:"M0,0 L100,0 L100,100 L0,100 Z"})})}),u.jsx("div",{className:"card-title-area",children:u.jsx("span",{children:"Login"})}),u.jsx("div",{className:"card-body",children:u.jsxs("form",{onSubmit:Y,className:"login-form",noValidate:!0,children:[u.jsx("input",{name:"email",type:"email",placeholder:"Email",className:"input",value:s,onChange:B=>c(B.target.value),autoComplete:"email",required:!0,"aria-invalid":!!C&&!H0(y),disabled:v}),u.jsx("input",{name:"password",type:"password",placeholder:"Password",className:"input",value:f,onChange:B=>m(B.target.value),autoComplete:"current-password",required:!0,"aria-invalid":!!C&&!f,disabled:v}),(g||C)&&u.jsx("p",{className:"error-message",role:"alert","aria-live":"assertive",children:g||C}),u.jsx("div",{className:"card-actions",children:u.jsx("button",{type:"submit",className:"card-button",disabled:v||!!C,"aria-busy":v,children:v?"Logging in…":"Login"})})]})}),u.jsx("div",{className:"dots-pattern",children:u.jsxs("svg",{viewBox:"0 0 80 40",children:[u.jsx("circle",{fill:"#000",r:3,cy:10,cx:10}),u.jsx("circle",{fill:"#000",r:3,cy:10,cx:30}),u.jsx("circle",{fill:"#000",r:3,cy:10,cx:50}),u.jsx("circle",{fill:"#000",r:3,cy:10,cx:70}),u.jsx("circle",{fill:"#000",r:3,cy:20,cx:20}),u.jsx("circle",{fill:"#000",r:3,cy:20,cx:40}),u.jsx("circle",{fill:"#000",r:3,cy:20,cx:60}),u.jsx("circle",{fill:"#000",r:3,cy:30,cx:10}),u.jsx("circle",{fill:"#000",r:3,cy:30,cx:30}),u.jsx("circle",{fill:"#000",r:3,cy:30,cx:50}),u.jsx("circle",{fill:"#000",r:3,cy:30,cx:70})]})}),u.jsx("div",{className:"accent-shape"}),u.jsx("div",{className:"corner-slice"}),u.jsx("div",{className:"stamp",children:u.jsx("span",{className:"stamp-text",children:"Approved"})})]})})},Tb=E.div`
  .card {
    --primary: #ff3e00;
    --primary-hover: #ff6d43;
    --secondary: #4d61ff;
    --secondary-hover: #5e70ff;
    --accent: #00e0b0;
    --text: #050505;
    --bg: #ffffff;
    --shadow-color: #000000;
    --pattern-color: #cfcfcf;

    position: relative;
    width: 20em;
    background: var(--bg);
    border: 0.35em solid var(--text);
    border-radius: 0.6em;
    box-shadow: 0.7em 0.7em 0 var(--shadow-color),
      inset 0 0 0 0.15em rgba(0, 0, 0, 0.05);
    transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
    overflow: hidden;
    font-family: ui-sans-serif, system-ui, sans-serif;
    transform-origin: center;
  }

  .card-pattern-grid {
    position: absolute;
    inset: 0;
    background-image: linear-gradient(
        to right,
        rgba(0, 0, 0, 0.05) 1px,
        transparent 1px
      ),
      linear-gradient(to bottom, rgba(0, 0, 0, 0.05) 1px, transparent 1px);
    background-size: 0.5em 0.5em;
    pointer-events: none;
    opacity: 0.5;
    transition: opacity 0.4s ease;
    z-index: 1;
  }

  .card-overlay-dots {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(
      var(--pattern-color) 1px,
      transparent 1px
    );
    background-size: 1em 1em;
    background-position: -0.5em -0.5em;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.4s ease;
    z-index: 1;
  }

  .bold-pattern {
    position: absolute;
    top: 0;
    right: 0;
    width: 6em;
    height: 6em;
    opacity: 0.15;
    pointer-events: none;
    z-index: 1;
  }

  .card-title-area {
    position: relative;
    padding: 1.4em;
    background: var(--primary);
    color: var(--bg);
    font-weight: 800;
    font-size: 1.2em;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 0.35em solid var(--text);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    z-index: 2;
    overflow: hidden;
  }

  .card-body {
    position: relative;
    padding: 1.5em;
    z-index: 2;
  }

  .login-form {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  .input {
    --input-focus: #2d8cf0;
    --font-color: #323232;
    --font-color-sub: #666;
    --bg-color: #fff;
    --main-color: #323232;
    width: 200px;
    height: 40px;
    border-radius: 5px;
    border: 2px solid var(--main-color);
    background-color: var(--bg-color);
    box-shadow: 4px 4px var(--main-color);
    font-size: 15px;
    font-weight: 600;
    color: var(--font-color);
    padding: 5px 10px;
    outline: none;
  }

  .input::placeholder {
    color: var(--font-color-sub);
    opacity: 0.8;
  }

  .input:focus {
    border: 2px solid var(--input-focus);
  }

  .input {
    width: 100%;
    max-width: 250px;
  }

  .card-actions {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 1.5em;
    padding-top: 1.2em;
    border-top: 0.15em dashed rgba(0, 0, 0, 0.15);
    position: relative;
  }

  .card-actions::before {
    content: "✂";
    position: absolute;
    top: -0.8em;
    left: 50%;
    transform: translateX(-50%) rotate(90deg);
    background: var(--bg);
    padding: 0 0.5em;
    font-size: 1em;
    color: rgba(0, 0, 0, 0.4);
  }

  .card-button {
    position: relative;
    background: var(--secondary);
    color: var(--bg);
    font-size: 0.9em;
    font-weight: 700;
    padding: 0.7em 1.2em;
    border: 0.2em solid var(--text);
    border-radius: 0.4em;
    box-shadow: 0.3em 0.3em 0 var(--shadow-color);
    cursor: pointer;
    transition: all 0.2s ease;
    overflow: hidden;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .card-button::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(255, 255, 255, 0.2) 50%,
      transparent 100%
    );
    transition: left 0.6s ease;
  }

  .card-button:hover:not(:disabled) {
    background: var(--secondary-hover);
    transform: translate(-0.1em, -0.1em);
    box-shadow: 0.4em 0.4em 0 var(--shadow-color);
  }

  .card-button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  .card-button:hover::before {
    left: 100%;
  }

  .card-button:active:not(:disabled) {
    transform: translate(0.1em, 0.1em);
    box-shadow: 0.15em 0.15em 0 var(--shadow-color);
  }

  .dots-pattern {
    position: absolute;
    bottom: 2em;
    left: -2em;
    width: 8em;
    height: 4em;
    opacity: 0.3;
    transform: rotate(-10deg);
    pointer-events: none;
    z-index: 1;
  }

  .accent-shape {
    position: absolute;
    width: 2.5em;
    height: 2.5em;
    background: var(--secondary);
    border: 0.15em solid var(--text);
    border-radius: 0.3em;
    transform: rotate(45deg);
    bottom: -1.2em;
    right: 2em;
    z-index: 0;
    transition: transform 0.3s ease;
  }

  .card:hover .accent-shape {
    transform: rotate(55deg) scale(1.1);
  }

  .stamp {
    position: absolute;
    bottom: 1.5em;
    left: 1.5em;
    width: 4em;
    height: 4em;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 0.15em solid rgba(0, 0, 0, 0.3);
    border-radius: 50%;
    transform: rotate(-15deg);
    opacity: 0.2;
    z-index: 1;
  }

  .stamp-text {
    font-size: 0.6em;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .corner-slice {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 1.5em;
    height: 1.5em;
    background: var(--bg);
    border-right: 0.25em solid var(--text);
    border-top: 0.25em solid var(--text);
    border-radius: 0 0.5em 0 0;
    z-index: 1;
  }

  .error-message {
    color: #d22;
    font-weight: 600;
    margin-top: 0.25rem;
  }
`,Ab=()=>u.jsx(Rb,{children:u.jsx(Cb,{children:u.jsx(Nb,{children:u.jsx(Ob,{children:u.jsx(Eb,{})})})})}),Rb=E.div`
  font-family: "Inter", sans-serif;
`,Cb=E.section`
  text-align: center;
  padding: 2rem;

  h1 {
    font-size: 2.5rem;
    margin-bottom: 2rem;
    font-family: "Sora", sans-serif;
  }
`,Ob=E.div`
  flex: 1;
  display: flex;
  justify-content: center;
`,Nb=E.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 3rem;
  max-width: 1200px;
  margin: 0 auto;
  text-align: left;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`,q0=l=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(l),Mb=()=>{const l=Ia(),{login:r}=Pl(),[s,c]=S.useState(""),[f,m]=S.useState(""),[g,x]=S.useState(""),[v,p]=S.useState(""),[y,C]=S.useState(""),[z,Y]=S.useState(""),[B,D]=S.useState(""),[H,N]=S.useState(!1),K=s.trim().toLowerCase(),Q=f.trim(),ae=g.trim(),G=v.trim(),I=S.useMemo(()=>K?q0(K)?G?y.length<6?"Password must be at least 6 characters":y!==z?"Passwords do not match":"":"Username is required":"Email format looks invalid":"Email is required",[K,G,y,z]),X=(re,Te)=>{const ce=(Te&&typeof Te=="object"?Te:null)||null,fe=ce?.error||ce?.message||ce?.detail||"",_e=(fe||JSON.stringify(ce||"")).toLowerCase();return re.status===409?_e.includes("username")?"Username already exists":_e.includes("email")?"Email already exists":"Account already exists":re.status===500&&(_e.includes("profile")||_e.includes("username")||_e.includes("duplicate")||_e.includes("unique")||_e.includes("constraint"))?"Username already exists":re.status===400||re.status===422?fe||"Validation failed. Please check your inputs.":fe||`Registration failed (${re.status})`},Ee=async re=>{if(re.preventDefault(),D(""),I){D(I);return}const Te={email:K,password:y,username:G};Q&&(Te.first_name=Q),ae&&(Te.last_name=ae),N(!0);try{const ce=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(Te)});let fe=null;try{fe=await ce.json()}catch{}if(!ce.ok)throw new Error(X(ce,fe));const _e=fe;if(!_e||typeof _e.token!="string"||!_e.user)throw new Error("Malformed server response");localStorage.setItem("token",_e.token),localStorage.setItem("user",JSON.stringify(_e.user)),r(_e.token,{id:_e.user.id,name:_e.user.email,email:_e.user.email}),l("/dashboard",{replace:!0})}catch(ce){const fe=ce?.message||"Registration failed";D(fe)}finally{N(!1)}};return u.jsx(zb,{children:u.jsxs("div",{className:"card",children:[u.jsx("div",{className:"card-pattern-grid"}),u.jsx("div",{className:"card-overlay-dots"}),u.jsx("div",{className:"bold-pattern",children:u.jsx("svg",{viewBox:"0 0 100 100",children:u.jsx("path",{strokeDasharray:"15 10",strokeWidth:10,stroke:"#000",fill:"none",d:"M0,0 L100,0 L100,100 L0,100 Z"})})}),u.jsx("div",{className:"card-title-area",children:u.jsx("span",{children:"Register"})}),u.jsx("div",{className:"card-body",children:u.jsxs("form",{onSubmit:Ee,className:"register-form",noValidate:!0,children:[u.jsx("input",{name:"email",type:"email",placeholder:"Email",className:"input",value:s,onChange:re=>{const Te=re.target.value;c(Te),v||p((Te.split("@")[0]||"").trim())},autoComplete:"email",required:!0,"aria-invalid":!!I&&!q0(K),disabled:H}),u.jsx("input",{name:"first_name",type:"text",placeholder:"First Name (optional)",className:"input",value:f,onChange:re=>m(re.target.value),autoComplete:"given-name",disabled:H}),u.jsx("input",{name:"last_name",type:"text",placeholder:"Last Name (optional)",className:"input",value:g,onChange:re=>x(re.target.value),autoComplete:"family-name",disabled:H}),u.jsx("input",{name:"username",type:"text",placeholder:"Username",className:"input",value:v,onChange:re=>p(re.target.value),autoComplete:"username",required:!0,"aria-invalid":!!I&&!G,disabled:H}),u.jsx("input",{name:"password",type:"password",placeholder:"Password (min 6 characters)",className:"input",value:y,onChange:re=>C(re.target.value),autoComplete:"new-password",required:!0,minLength:6,"aria-invalid":!!I&&y.length<6,disabled:H}),u.jsx("input",{name:"repeat_password",type:"password",placeholder:"Repeat Password",className:"input",value:z,onChange:re=>Y(re.target.value),autoComplete:"new-password",required:!0,minLength:6,"aria-invalid":!!I&&y!==z,disabled:H}),(B||I)&&u.jsx("p",{className:"error-message",role:"alert","aria-live":"assertive",children:B||I}),u.jsx("div",{className:"card-actions",children:u.jsx("button",{type:"submit",className:"card-button",disabled:H||!!I,"aria-busy":H,children:H?"Registering…":"Register"})})]})}),u.jsx("div",{className:"dots-pattern",children:u.jsxs("svg",{viewBox:"0 0 80 40",children:[u.jsx("circle",{fill:"#000",r:3,cy:10,cx:10}),u.jsx("circle",{fill:"#000",r:3,cy:10,cx:30}),u.jsx("circle",{fill:"#000",r:3,cy:10,cx:50}),u.jsx("circle",{fill:"#000",r:3,cy:10,cx:70}),u.jsx("circle",{fill:"#000",r:3,cy:20,cx:20}),u.jsx("circle",{fill:"#000",r:3,cy:20,cx:40}),u.jsx("circle",{fill:"#000",r:3,cy:20,cx:60}),u.jsx("circle",{fill:"#000",r:3,cy:30,cx:10}),u.jsx("circle",{fill:"#000",r:3,cy:30,cx:30}),u.jsx("circle",{fill:"#000",r:3,cy:30,cx:50}),u.jsx("circle",{fill:"#000",r:3,cy:30,cx:70})]})}),u.jsx("div",{className:"accent-shape"}),u.jsx("div",{className:"corner-slice"}),u.jsx("div",{className:"stamp",children:u.jsx("span",{className:"stamp-text",children:"Approved"})})]})})},zb=E.div`
  .card {
    --primary: #ff3e00;
    --primary-hover: #ff6d43;
    --secondary: #4d61ff;
    --secondary-hover: #5e70ff;
    --accent: #00e0b0;
    --text: #050505;
    --bg: #ffffff;
    --shadow-color: #000000;
    --pattern-color: #cfcfcf;

    position: relative;
    width: 20em;
    background: var(--bg);
    border: 0.35em solid var(--text);
    border-radius: 0.6em;
    box-shadow: 0.7em 0.7em 0 var(--shadow-color),
      inset 0 0 0 0.15em rgba(0, 0, 0, 0.05);
    transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
    overflow: hidden;
    font-family: ui-sans-serif, system-ui, sans-serif;
    transform-origin: center;
  }

  .card-pattern-grid {
    position: absolute;
    inset: 0;
    background-image: linear-gradient(
        to right,
        rgba(0, 0, 0, 0.05) 1px,
        transparent 1px
      ),
      linear-gradient(to bottom, rgba(0, 0, 0, 0.05) 1px, transparent 1px);
    background-size: 0.5em 0.5em;
    pointer-events: none;
    opacity: 0.5;
    transition: opacity 0.4s ease;
    z-index: 1;
  }

  .card-overlay-dots {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(
      var(--pattern-color) 1px,
      transparent 1px
    );
    background-size: 1em 1em;
    background-position: -0.5em -0.5em;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.4s ease;
    z-index: 1;
  }

  .bold-pattern {
    position: absolute;
    top: 0;
    right: 0;
    width: 6em;
    height: 6em;
    opacity: 0.15;
    pointer-events: none;
    z-index: 1;
  }

  .card-title-area {
    position: relative;
    padding: 1.4em;
    background: var(--primary);
    color: var(--bg);
    font-weight: 800;
    font-size: 1.2em;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 0.35em solid var(--text);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    z-index: 2;
    overflow: hidden;
  }

  .card-title-area::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: repeating-linear-gradient(
      45deg,
      rgba(0, 0, 0, 0.1),
      rgba(0, 0, 0, 0.1) 0.5em,
      transparent 0.5em,
      transparent 1em
    );
    pointer-events: none;
    opacity: 0.3;
  }

  .card-body {
    position: relative;
    padding: 1.5em;
    display: flex;
    justify-content: center;
    z-index: 2;
  }

  .register-form {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  .card-actions {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 1.5em;
    padding-top: 1.2em;
    border-top: 0.15em dashed rgba(0, 0, 0, 0.15);
    position: relative;
  }

  .card-actions::before {
    content: "✂";
    position: absolute;
    top: -0.8em;
    left: 50%;
    transform: translateX(-50%) rotate(90deg);
    background: var(--bg);
    padding: 0 0.5em;
    font-size: 1em;
    color: rgba(0, 0, 0, 0.4);
  }

  .card-button {
    position: relative;
    background: var(--secondary);
    color: var(--bg);
    font-size: 0.9em;
    font-weight: 700;
    padding: 0.7em 1.2em;
    border: 0.2em solid var(--text);
    border-radius: 0.4em;
    box-shadow: 0.3em 0.3em 0 var(--shadow-color);
    cursor: pointer;
    transition: all 0.2s ease;
    overflow: hidden;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .card-button::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(255, 255, 255, 0.2) 50%,
      transparent 100%
    );
    transition: left 0.6s ease;
  }

  .card-button:hover:not(:disabled) {
    background: var(--secondary-hover);
    transform: translate(-0.1em, -0.1em);
    box-shadow: 0.4em 0.4em 0 var(--shadow-color);
  }

  .card-button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  .card-button:hover::before {
    left: 100%;
  }

  .card-button:active:not(:disabled) {
    transform: translate(0.1em, 0.1em);
    box-shadow: 0.15em 0.15em 0 var(--shadow-color);
  }

  .dots-pattern {
    position: absolute;
    bottom: 2em;
    left: -2em;
    width: 8em;
    height: 4em;
    opacity: 0.3;
    transform: rotate(-10deg);
    pointer-events: none;
    z-index: 1;
  }

  .accent-shape {
    position: absolute;
    width: 2.5em;
    height: 2.5em;
    background: var(--secondary);
    border: 0.15em solid var(--text);
    border-radius: 0.3em;
    transform: rotate(45deg);
    bottom: -1.2em;
    right: 2em;
    z-index: 0;
    transition: transform 0.3s ease;
  }

  .card:hover .accent-shape {
    transform: rotate(55deg) scale(1.1);
  }

  .stamp {
    position: absolute;
    bottom: 1.5em;
    left: 1.5em;
    width: 4em;
    height: 4em;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 0.15em solid rgba(0, 0, 0, 0.3);
    border-radius: 50%;
    transform: rotate(-15deg);
    opacity: 0.2;
    z-index: 1;
  }

  .stamp-text {
    font-size: 0.6em;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .corner-slice {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 1.5em;
    height: 1.5em;
    background: var(--bg);
    border-right: 0.25em solid var(--text);
    border-top: 0.25em solid var(--text);
    border-radius: 0 0.5em 0 0;
    z-index: 1;
  }

  .input {
    --input-focus: #2d8cf0;
    --font-color: #323232;
    --font-color-sub: #666;
    --bg-color: #fff;
    --main-color: #323232;
    width: 200px;
    height: 40px;
    border-radius: 5px;
    border: 2px solid var(--main-color);
    background-color: var(--bg-color);
    box-shadow: 4px 4px var(--main-color);
    font-size: 15px;
    font-weight: 600;
    color: var(--font-color);
    padding: 5px 10px;
    outline: none;
  }

  .input::placeholder {
    color: var(--font-color-sub);
    opacity: 0.8;
  }

  .input:focus {
    border: 2px solid var(--input-focus);
  }

  .input {
    width: 100%;
    max-width: 250px;
  }

  .error-message {
    color: #d22;
    font-weight: 600;
    margin-top: 0.25rem;
  }
`,Db=()=>u.jsx(Ub,{children:u.jsx(kb,{children:u.jsx(Lb,{children:u.jsx(Bb,{children:u.jsx(Mb,{})})})})}),Ub=E.div`
  font-family: "Inter", sans-serif;
`,kb=E.section`
  text-align: center;
  padding: 2rem;

  h1 {
    font-size: 2.5rem;
    margin-bottom: 2rem;
    font-family: "Sora", sans-serif;
  }
`,Lb=E.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 3rem;
  max-width: 1200px;
  margin: 0 auto;
  text-align: left;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`,Bb=E.div`
  flex: 1;
  display: flex;
  justify-content: center;
`,Hb=()=>u.jsx(qb,{children:u.jsxs(Yb,{children:[u.jsx("h1",{children:"About CodeConnect"}),u.jsxs(Gb,{children:[u.jsx("p",{children:"CodeConnect is a platform built for developers who want to learn, build, and grow together. Whether you’re looking for a coding partner, a study buddy, or a full team to collaborate with, CodeConnect makes it easy to connect with like-minded programmers."}),u.jsxs("ul",{children:[u.jsx("li",{children:"Match with other developers based on skills and interests"}),u.jsx("li",{children:"Work on real-world projects together"}),u.jsx("li",{children:"Study and share knowledge"}),u.jsx("li",{children:"Chat in real-time and exchange ideas"})]}),u.jsx("p",{children:"Our mission is to create a space where collaboration and learning thrive, helping coders turn ideas into reality."})]})]})}),qb=E.div`
  font-family: "Inter", sans-serif;
`,Yb=E.section`
  text-align: center;
  padding: 2rem;

  h1 {
    font-size: 2.5rem;
    margin-bottom: 2rem;
    font-family: "Sora", sans-serif;
  }
`,Gb=E.div`
  max-width: 700px;
  margin: 0 auto;
  text-align: left;
  font-family: "Sora", sans-serif;

  p {
    font-size: 1.2rem;
    line-height: 1.6;
    margin-bottom: 1.5rem;
  }

  ul {
    margin: 1rem 0 2rem 1.5rem;
    padding: 0;
    list-style-type: disc;

    li {
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
    }
  }
`,Zo=!1,$b="https://nominatim.openstreetmap.org/reverse?format=json&zoom=10&addressdetails=1",Tt={me:"demo.me",profile:"demo.profile",bio:"demo.bio",weights:"demo.weights"},Xb=["Python","Go","JavaScript","TypeScript","C++","C#","SQL","Ruby","Java","Swift","PHP","Rust"],Qb=["Trainee","Junior","Mid","Senior","Lead"],Vb=["Web Development","AI","Game Development","Mobile Apps","Data Science","DevOps","UI/UX"],Zb=["Pair Programming","Project Building","Mentorship","Study Buddy","Code Reviews","Hackathons"],hf="40px",Tn=l=>l?.Valid?l.String:"",Y0=l=>l?.Valid?l.Float64:null,Nu=l=>{const r=s=>Array.from(new Set((s||[]).map(c=>c.trim()).filter(Boolean)));return Array.isArray(l)?r(l.map(String)):typeof l=="string"?r(l.split(",")):l==null?[]:r([String(l)])},Jb=l=>({id:l.id,name:l.name||"",profile_picture:Tn(l.profile_picture)}),Kb=l=>({id:l.id,first_name:Tn(l.first_name),last_name:Tn(l.last_name),username:l.username||"",about_me:Tn(l.about_me),profile_pic:Tn(l.profile_pic)}),Ib=l=>({id:l.id,tech_stacks:l.tech_stacks||[],prim_prog_lang:Tn(l.prim_prog_lang),experience_level:Tn(l.experience_level),interests:l.interests||[],looking_for:l.looking_for||[],location:Tn(l.location),latitude:Y0(l.latitude),longitude:Y0(l.longitude),max_radius:typeof l.max_radius=="number"&&l.max_radius>0?l.max_radius:50}),Pb=l=>({location_weight:Number(l.location_weight)||0,tech_weight:Number(l.tech_weight)||0,interest_weight:Number(l.interest_weight)||0,looking_for_weight:Number(l.looking_for_weight)||0,filter_by_primary_lang:!!l.filter_by_primary_lang}),Fb=l=>({id:Number(l?.id??0),tech_stacks:Nu(l?.tech_stacks),prim_prog_lang:typeof l?.prim_prog_lang=="string"?l.prim_prog_lang:Tn(l?.prim_prog_lang),experience_level:typeof l?.experience_level=="string"?l.experience_level:Tn(l?.experience_level),interests:Nu(l?.interests),looking_for:Nu(l?.looking_for),location:typeof l?.location=="string"?l.location:Tn(l?.location),latitude:typeof l?.latitude=="number"?l.latitude:l?.latitude?.Float64??(l?.latitude?.Valid?l?.latitude?.Float64:null),longitude:typeof l?.longitude=="number"?l.longitude:l?.longitude?.Float64??(l?.longitude?.Valid?l?.longitude?.Float64:null),max_radius:typeof l?.max_radius=="number"&&l.max_radius>0?l.max_radius:Number(l?.search_radius_km??50)}),Wb=l=>({location_weight:Number(l?.location_weight??0),tech_weight:Number(l?.tech_weight??0),interest_weight:Number(l?.interest_weight??0),looking_for_weight:Number(l?.looking_for_weight??0),filter_by_primary_lang:!!(l?.filter_by_primary_lang??!1)}),ar="token",Mu="auth.email",Qa=()=>{const l=localStorage.getItem(ar);if(!l)throw new Error("Token missing");return{Authorization:`Bearer ${l}`}},Pn={async register(l){const r=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(l)}),s=await r.json().catch(()=>null);if(!r.ok){const c=s&&(s.error||s.message)||`Register failed (${r.status})`;throw new Error(c)}return localStorage.setItem(ar,String(s.token||"")),localStorage.setItem(Mu,String(s.user?.email||l.email)),s},async login(l){const r=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(l)}),s=await r.json().catch(()=>null);if(!r.ok){const c=s&&(s.error||s.message)||`Login failed (${r.status})`;throw new Error(c)}return localStorage.setItem(ar,String(s.token||"")),localStorage.setItem(Mu,String(s.user?.email||l.email)),s},async logout(){const l=localStorage.getItem(ar);return localStorage.removeItem(ar),localStorage.removeItem(Mu),localStorage.removeItem("demo.auth.email"),l?await(await fetch("/api/logout",{method:"POST",headers:{Authorization:`Bearer ${l}`,Accept:"application/json"}})).json().catch(()=>({message:"Logged out"})):{message:"Logged out"}},async fetchAll(){const l={...Qa(),"Content-Type":"application/json",Accept:"application/json"},[r,s,c,f]=await Promise.all([fetch("/api/me",{headers:l}),fetch("/api/me/profile",{headers:l}),fetch("/api/me/bio",{headers:l}),fetch("/api/me/recommendation-weights",{headers:l})]);if(!r.ok||!s.ok||!c.ok||!f.ok)throw new Error("Failed to load dashboard data");const m=Jb(await r.json()),g=Kb(await s.json()),x=Ib(await c.json()),v=await f.json(),p=Pb(v);return{me:m,profile:g,bio:x,weights:p}},async updateProfile(l){const r=await fetch("/api/me/profile",{method:"PUT",headers:{...Qa(),"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(l)}),s=await(async()=>{try{return await r.json()}catch{return null}})();if(!r.ok){const c=s&&(s.error||s.message)||(r.status===409?"Username already taken":`Profile update failed (${r.status})`);throw new Error(c)}return s},async updateBio(l){const r={tech_stacks:Array.from(new Set(l.tech_stacks)),prim_prog_lang:l.prim_prog_lang||"",experience_level:l.experience_level||"",interests:Array.from(new Set(l.interests)),looking_for:Array.from(new Set(l.looking_for)),location:l.location||"",latitude:typeof l.latitude=="number"?l.latitude:0,longitude:typeof l.longitude=="number"?l.longitude:0,max_radius:typeof l.max_radius=="number"&&l.max_radius>0?l.max_radius:50},s=await fetch("/api/me/bio",{method:"PUT",headers:{...Qa(),"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(r)}),c=await(async()=>{try{return await s.json()}catch{return null}})();if(!s.ok){const f=c&&(c.error||c.message)||`Bio update failed (${s.status})`;throw new Error(f)}return c},async updateWeights(l){const r=await fetch("/api/me/recommendation-weights",{method:"PUT",headers:{...Qa(),"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({location_weight:l.location_weight,tech_weight:l.tech_weight,interest_weight:l.interest_weight,looking_for_weight:l.looking_for_weight,filter_by_primary_lang:l.filter_by_primary_lang})}),s=await(async()=>{try{return await r.json()}catch{return null}})();if(!r.ok){const c=s&&(s.error||s.message)||(r.status===400?"Invalid weights.":`Failed (${r.status})`);throw new Error(c)}return s},async updateSettings(l){const r=await fetch("/api/me/profile/settings",{method:"PUT",headers:{...Qa(),"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(l)}),s=await(async()=>{try{return await r.json()}catch{return null}})();if(!r.ok){const c=s&&(s.error||s.message)||(r.status===400?"Invalid request or current password incorrect.":`Failed (${r.status})`);throw new Error(c)}return s},async uploadProfilePic(l){const r=await fetch("/api/me/profile/pic",{method:"POST",headers:{...Qa(),Accept:"application/json"},body:(()=>{const f=new FormData;return f.append("profile_pic",l),f})()}),s=await(async()=>{try{return await r.json()}catch{return null}})();if(!r.ok){const f=s&&(s.error||s.message)||(r.status===400?"Invalid image or missing file.":r.status===413?"Image too large.":"Failed to upload profile picture");throw new Error(f)}const c=s&&(s.profile_pic_url||s.profile_pic)||"";return{url:String(c),message:s&&s.message||"Profile picture uploaded successfully."}},async persistLocation(l,r,s){const c=await fetch("/api/me/location",{method:"PUT",headers:{...Qa(),"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({latitude:r,longitude:s,location:l})});if(!c.ok){const f=await c.text().catch(()=>"");throw new Error(`PUT /api/me/location -> ${c.status} ${f}`)}}},zu="demo.auth.email",Ll={me:{id:1,name:"Maria Sazhina",profile_picture:""},profile:{id:1,first_name:"Maria",last_name:"Sazhina",username:"msazhina",about_me:"Love TypeScript and cats.",profile_pic:""},bio:{id:1,tech_stacks:["React","Go","PostgreSQL"],prim_prog_lang:"TypeScript",experience_level:"Junior",interests:["Web Development","AI","Game Development"],looking_for:["Pair Programming"],location:"Kuopio",latitude:null,longitude:null,max_radius:50},weights:{location_weight:.4,tech_weight:.3,interest_weight:.2,looking_for_weight:.1,filter_by_primary_lang:!1}},Iu={load(){const l=localStorage.getItem(Tt.me),r=localStorage.getItem(Tt.profile),s=localStorage.getItem(Tt.bio),c=localStorage.getItem(Tt.weights);if(localStorage.getItem(zu)||localStorage.setItem(zu,"maria@example.com"),l&&r&&s){const f={me:JSON.parse(l),profile:JSON.parse(r),bio:Fb(JSON.parse(s)),weights:c?Wb(JSON.parse(c)):Ll.weights};return localStorage.setItem(Tt.bio,JSON.stringify(f.bio)),localStorage.setItem(Tt.weights,JSON.stringify(f.weights)),f}return localStorage.setItem(Tt.me,JSON.stringify(Ll.me)),localStorage.setItem(Tt.profile,JSON.stringify(Ll.profile)),localStorage.setItem(Tt.bio,JSON.stringify(Ll.bio)),localStorage.setItem(Tt.weights,JSON.stringify(Ll.weights)),Ll},save(l){l.me&&localStorage.setItem(Tt.me,JSON.stringify(l.me)),l.profile&&localStorage.setItem(Tt.profile,JSON.stringify(l.profile)),l.bio&&localStorage.setItem(Tt.bio,JSON.stringify(l.bio)),l.weights&&localStorage.setItem(Tt.weights,JSON.stringify(l.weights))},reset(){return localStorage.removeItem(Tt.me),localStorage.removeItem(Tt.profile),localStorage.removeItem(Tt.bio),localStorage.removeItem(Tt.weights),localStorage.removeItem(zu),Iu.load()}},ln=l=>Math.round(l*100)/100,pf=l=>ln(l).toFixed(2),Vp=(l,r=1,s=1e-6)=>Math.abs(l-r)<=s,eS=l=>l?l.startsWith("data:")||l.startsWith("blob:")||l.startsWith("http://")||l.startsWith("https://")||l.startsWith("/")?l:`/api/uploads/${l}`:"/default-avatar.png",tS=()=>new Promise((l,r)=>{if(!navigator.geolocation){r(new Error("Geolocation is not supported by this browser."));return}navigator.geolocation.getCurrentPosition(s=>l({lat:s.coords.latitude,lon:s.coords.longitude}),s=>r(new Error(s.message||"Failed to get location")),{enableHighAccuracy:!0,maximumAge:1e4,timeout:2e4})}),nS=async(l,r)=>{try{const s=`${$b}&lat=${encodeURIComponent(l)}&lon=${encodeURIComponent(r)}`,c=await fetch(s,{headers:{"Accept-Language":"en"}});if(!c.ok)throw new Error(`Reverse geocode failed: ${c.status}`);const f=await c.json(),m=f?.address||{},g=m.city||m.town||m.village||m.municipality||m.state_district||m.state||f?.display_name;return String(g||"").trim()}catch{return`${l.toFixed(4)}, ${r.toFixed(4)}`}},aS=async l=>{try{const r=`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(l)}&limit=1&addressdetails=1`,s=await fetch(r,{headers:{"Accept-Language":"en"}});if(!s.ok)throw new Error(`Forward geocode failed: ${s.status}`);const c=await s.json();if(Array.isArray(c)&&c.length>0){const f=c[0];return{lat:parseFloat(f.lat),lon:parseFloat(f.lon)}}return null}catch{return null}},lS=l=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(l);async function iS(l,r=200,s="image/jpeg",c=.8){const f=await new Promise((B,D)=>{const H=URL.createObjectURL(l),N=new Image;N.onload=()=>{URL.revokeObjectURL(H),B(N)},N.onerror=K=>{URL.revokeObjectURL(H),D(K)},N.src=H}),{width:m,height:g}=f;if(m<=r&&g<=r)return l;const x=m/g;let v=m,p=g;x>1?(v=r,p=Math.round(r/x)):(p=r,v=Math.round(r*x));const y=document.createElement("canvas");y.width=v,y.height=p;const C=y.getContext("2d");if(!C)throw new Error("Canvas not supported");C.imageSmoothingEnabled=!0,C.imageSmoothingQuality="high",C.drawImage(f,0,0,v,p);const z=await new Promise(B=>y.toBlob(D=>B(D),s,c));return new File([z],l.name.replace(/\.[^.]+$/,"")+".jpg",{type:s})}function rS(){const[l,r]=S.useState(null),[s,c]=S.useState(null),[f,m]=S.useState(null),[g,x]=S.useState(null),[v,p]=S.useState(""),[y,C]=S.useState(!1),[z,Y]=S.useState(!1),[B,D]=S.useState(!1),[H,N]=S.useState(!1),[K,Q]=S.useState(""),[ae,G]=S.useState(""),[I,X]=S.useState(""),[Ee,re]=S.useState(!1),[Te,ce]=S.useState(""),[fe,_e]=S.useState({open:!1,message:"",kind:"info"}),Se=(W,$="info",te)=>_e({open:!0,message:W,kind:$,title:te}),He=()=>_e(W=>({...W,open:!1})),[M,Z]=S.useState(null),[oe,ne]=S.useState(null),[w,k]=S.useState(null),[J,P]=S.useState(!1),[se,xe]=S.useState(!1),ue="auth.email",[Pe,we]=S.useState(()=>localStorage.getItem(ue)||"");S.useEffect(()=>((async()=>{try{const $=await Pn.fetchAll();r($.me),c($.profile),m($.bio),x({...$.weights,location_weight:ln($.weights.location_weight),tech_weight:ln($.weights.tech_weight),interest_weight:ln($.weights.interest_weight),looking_for_weight:ln($.weights.looking_for_weight)}),we(localStorage.getItem("auth.email")||""),p("")}catch($){const te=$?.status??$?.response?.status;if(te===401||te===403){p("Unauthorized. Please log in."),Se("Please log in to access the dashboard.","error"),window.location.href="/login";return}p("Live data unavailable (check backend).");const je=Iu.load();r(je.me),c(je.profile),m(je.bio),x(je.weights);const Me=localStorage.getItem("demo.auth.email")||"maria@example.com";localStorage.setItem("demo.auth.email",Me),we(Me),Se("Live backend unreachable. Using demo data.","info")}})(),()=>{w&&URL.revokeObjectURL(w)}),[]);const et=()=>{const W=Iu.reset();r(W.me),c(W.profile),m(W.bio),x(W.weights),Q(""),G(""),X(""),C(!1),Y(!1),D(!1),N(!1),ce(""),p("");const $=localStorage.getItem("demo.auth.email")||"maria@example.com";localStorage.setItem("demo.auth.email",$),we($),Se("Demo reset to defaults.","success")},Ut=W=>{const $=(W.first_name||"").trim(),te=(W.last_name||"").trim();return[$,te].filter(Boolean).join(" ")||W.username||"Anonymous"},vt=async()=>{if(!(!s||!f))try{await Promise.all([Pn.updateProfile({first_name:s.first_name,last_name:s.last_name,username:s.username,about_me:s.about_me}),Pn.updateBio(f)]),C(!1),Se("Profile & Bio updated.","success")}catch(W){Se(W?.message||"Failed to save changes","error")}},it=async()=>{if(!s||!l)return;const W={...l,name:Ut(s)};try{await Pn.updateProfile({first_name:s.first_name,last_name:s.last_name,username:s.username,about_me:s.about_me}),r(W),Y(!1),Se("Personal info updated!","success")}catch($){Se($?.message||"Failed to save personal info","error")}},Jt=async()=>{if(!ae){Se("Current password is required.","error");return}if(!K&&!I){Se("Provide at least a new email or a new password.","error");return}if(K&&!lS(K.trim().toLowerCase())){Se("New email format looks invalid.","error");return}if(I&&I.length<6){Se("New password must be at least 6 characters.","error");return}try{const W={password:ae,...K?{new_email:K.trim().toLowerCase()}:{},...I?{new_password:I}:{}};if(await Pn.updateSettings(W),K){const $=K.trim().toLowerCase();localStorage.setItem("auth.email",$),we($)}Se("Account settings updated successfully.","success"),D(!1),Q(""),G(""),X("")}catch(W){Se(W?.message||"Failed to update account settings.","error")}},me=async()=>{if(!g)return;const W={...g,location_weight:ln(Math.max(0,Math.min(1,g.location_weight))),tech_weight:ln(Math.max(0,Math.min(1,g.tech_weight))),interest_weight:ln(Math.max(0,Math.min(1,g.interest_weight))),looking_for_weight:ln(Math.max(0,Math.min(1,g.looking_for_weight)))},$=W.location_weight+W.tech_weight+W.interest_weight+W.looking_for_weight;if(!Vp($,1,.001)){Se(`Weights must sum to 1.00. Current sum: ${pf($)}.
Use "Auto-balance" or adjust manually.`,"error","Invalid weights");return}try{const te=await Pn.updateWeights(W);x({...W,location_weight:ln(te.location_weight),tech_weight:ln(te.tech_weight),interest_weight:ln(te.interest_weight),looking_for_weight:ln(te.looking_for_weight)}),N(!1),Se("Recommendation weights updated.","success")}catch(te){Se(te?.message||"Failed to update recommendation weights.","error")}},ft=()=>{if(!g)return;const W=[Math.max(0,Number(g.location_weight)||0),Math.max(0,Number(g.tech_weight)||0),Math.max(0,Number(g.interest_weight)||0),Math.max(0,Number(g.looking_for_weight)||0)],$=W.reduce((ge,Be)=>ge+Be,0),je=($>0?W.map(ge=>ge/$):[.25,.25,.25,.25]).map(ge=>ge*100),Me=je.map(ge=>Math.floor(ge));let le=100-Me.reduce((ge,Be)=>ge+Be,0);const Kt=je.map((ge,Be)=>({i:Be,frac:ge-Math.floor(ge)})).sort((ge,Be)=>Be.frac-ge.frac).map(ge=>ge.i);for(let ge=0;ge<le;ge++)Me[Kt[ge%Kt.length]]+=1;const Ht=Me.map(ge=>ge/100),st={...g,location_weight:Ht[0],tech_weight:Ht[1],interest_weight:Ht[2],looking_for_weight:Ht[3]};x(st)},V=async()=>{if(f){re(!0),ce("Finding your location…");try{const W=await tS(),$=W.lat,te=W.lon;ce("Found coordinates. Resolving city name…");const je=await nS($,te),Me={...f,location:je||f.location,latitude:$,longitude:te};m(Me),Zo||(await Pn.persistLocation(Me.location,$,te),ce(`Saved: ${Me.location} (${$.toFixed(4)}, ${te.toFixed(4)})`),Se("Location updated.","success"))}catch(W){ce(W?.message||"Failed to get your location."),Se(W?.message||"Failed to get your location.","error")}finally{re(!1)}}},he=S.useMemo(()=>f?.latitude==null||f?.longitude==null?"":`${f.latitude.toFixed(4)}, ${f.longitude.toFixed(4)}`,[f?.latitude,f?.longitude]),Ae=async W=>{const $=W.target.files?.[0];if($)try{if(!/^image\/(png|jpe?g|webp|gif)$/i.test($.type)){p("Please select a valid image file.");return}const te=await iS($,200,$.type==="image/png"?"image/png":"image/jpeg",.85);Z(te),ne(te.name||$.name);const je=URL.createObjectURL(te);k(je),p("")}catch{p("Failed to process image")}};S.useEffect(()=>()=>{w&&URL.revokeObjectURL(w)},[w]);const Ge=()=>{Z(null),ne(null),w&&URL.revokeObjectURL(w),k(null);const W=document.getElementById("profilePicInput");W&&(W.value="")},F=async W=>{if(W.preventDefault(),!(!M||!s))try{P(!0);const{url:$,message:te}=await Pn.uploadProfilePic(M),je={...s,profile_pic:String($)};c(je),Se(te,"success"),Ge()}catch($){p($.message),Se($.message||"Upload failed.","error")}finally{P(!1)}},ee=async()=>{if(!s)return;const W=localStorage.getItem("token");if(!W){Se("Not authenticated. Please log in again.","error"),window.location.href="/login";return}try{xe(!0);const $=await fetch("/api/me/profile/pic",{method:"DELETE",headers:{Authorization:`Bearer ${W}`,Accept:"application/json"}}),te=await(async()=>{try{return await $.json()}catch{return{}}})();if(!$.ok){const Me=te.error||te.message||`Failed to delete profile picture (${$.status}).`;throw new Error(Me)}const je={...s,profile_pic:""};c(je),Ge(),Se(te.message||"Profile picture deleted.","success")}catch($){Se($?.message||"Failed to delete profile picture.","error")}finally{xe(!1)}},be=eS(s?.profile_pic),qe=!!w,Le=S.useMemo(()=>!!(s?.profile_pic&&String(s.profile_pic).trim()),[s?.profile_pic]),Xe=(g?.location_weight||0)+(g?.tech_weight||0)+(g?.interest_weight||0)+(g?.looking_for_weight||0);return{state:{me:l,profile:s,bio:f,weights:g,error:v,isEditingMain:y,isEditingPersonal:z,isEditingCreds:B,isEditingWeights:H,credEmail:K,credCurrentPwd:ae,credNewPwd:I,geoBusy:Ee,geoMsg:Te,coordsText:he,notice:fe,selectedFileName:oe,previewUrl:w,isUploading:J,isDeletingPic:se,canDeletePic:Le,profilePicSrc:be,twoPics:qe,weightSum:Xe,TECHS:Xb,LEVELS:Qb,INTERESTS_PRESET:Vb,LOOKING_FOR_PRESET:Zb,DEMO_MODE:Zo,authEmail:Pe},actions:{setProfile:W=>c(W),setBio:W=>m(W),setWeights:W=>x(W),setIsEditingMain:C,setIsEditingPersonal:Y,setIsEditingCreds:D,setIsEditingWeights:N,setCredEmail:Q,setCredCurrentPwd:G,setCredNewPwd:X,setGeoMsg:ce,show:Se,hide:He,resetDemo:et,handleSaveMain:vt,handleSavePersonal:it,handleSaveCreds:Jt,handleSaveWeights:me,handleAutoBalance:ft,handleFindMyLocation:V,handleFileChange:Ae,clearSelection:Ge,handleProfilePicUpload:F,handleDeleteProfilePic:ee}}}const G0=E.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`,$0=E.section`
  flex: 1;
  padding: 2rem;
  font-family: "Sora", sans-serif;
  text-align: center;
`,oS=E.div`
  display: flex;
  justify-content: center;
  gap: 3rem;
  margin-top: 2rem;
  @media (max-width: 900px) {
    flex-direction: column;
    align-items: center;
  }
`,sS=E.div`
  background: #fff;
  border: 2px solid #222;
  border-radius: 12px;
  padding: 2rem;
  width: 95%;
  max-width: 520px;
  box-shadow: 8px 8px #000;
  text-align: left;
  label:not(.btn) {
    font-weight: bold;
    margin-top: 1rem;
    display: block;
  }
  h2 {
    margin: 0.5rem 0 1rem 0;
  }
`;E.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  h2 {
    margin: 0;
  }
`;const ls=E.div`
  display: flex;
  align-items: center;
  button {
    background: #000;
    color: #fff;
    padding: 0.4rem 0.9rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    &:hover {
      background: #333;
    }
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }
`,cS=E.div`
  margin-top: 1rem;
  button {
    background: #000;
    color: #fff;
    padding: 0.6rem 1.2rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    &:hover {
      background: #333;
    }
  }
`,uS=E.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 95%;
  max-width: 420px;
`,gf=E.section`
  background: #fff;
  border: 2px solid #444;
  border-radius: 12px;
  padding: 1.5rem 1.5rem 1.75rem;
  width: 100%;
  box-shadow: 8px 8px #000;
  text-align: left;
  label {
    font-weight: bold;
    display: block;
    margin-top: 1rem;
  }
  input {
    width: 95%;
    margin: 0.4rem 0 1rem;
    padding: 0.5rem;
    border-radius: 5px;
    border: 1px solid #aaa;
  }
`,is=E.div`
  margin-bottom: 0.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  h3,
  h2 {
    margin: 0;
  }
`,fS=E.div`
  display: grid;
  grid-template-columns: ${({$cols:l})=>l===2?"repeat(2,minmax(0,120px))":"minmax(0,120px)"};
  gap: 1rem;
  justify-content: center;
  justify-items: center;
  align-items: end;
  margin-bottom: 0.75rem;
`,X0=E.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  .profile-pic {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid #222;
  }
`,Q0=E.span`
  margin-top: 0.35rem;
  font-size: 0.8rem;
  font-family: "Sora", sans-serif;
  color: #444;
`,Ta=E.input`
  width: 95%;
  margin: 0.4rem 0 1rem;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 5px;
`,Zp=E.input`
  width: 160px;
  margin: 0.4rem 0 0.25rem;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 8px;
`,No=E(Zp)`
  width: 100px;
  margin: 0;
`,Jp=E.span`
  display: inline-block;
  width: 0.5rem;
`,dS=E.div`
  color: red;
  margin-top: 1rem;
`,Wi=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.5rem 0 1.5rem;
`,er=E.div`
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.9rem;
  cursor: ${({$editable:l})=>l?"pointer":"default"};
  border: 2px solid ${({$selected:l})=>l?"#000":"#ccc"};
  background: ${({$selected:l})=>l?"#000":"#fff"};
  color: ${({$selected:l})=>l?"#fff":"#333"};
  transition: all 0.2s ease;
  &:hover {
    opacity: ${({$editable:l})=>l?.8:1};
  }
`,mS=E.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  button {
    background: #000;
    color: #fff;
    padding: 0.5rem 0.9rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    &:hover:not(:disabled) {
      background: #333;
    }
  }
`,V0=E.span`
  font-size: 0.85rem;
  font-family: "Sora", sans-serif;
  color: #555;
`,hS=E.div`
  margin-top: 0.4rem;
  font-size: 0.9rem;
  color: #333;
`,pS=E.div`
  --action-w: 120px;
  margin: 1rem 0 1.5rem;
  border: 2px solid #222;
  border-radius: 12px;
  padding: 1rem;
  background: #fff;
  box-shadow: 6px 6px #000;
`,gS=E.div`
  --h: ${hf};
  display: flex;
  align-items: center;
  justify-content: space-between;

  h3 {
    margin: 0 0 0.75rem 0;
  }

  .btn {
    appearance: none;
    font-weight: 600;
    font-size: 0.9rem;
    padding: 0 0.9rem;
    border-radius: 8px;
    cursor: pointer;
    border: none;
    height: var(--h);
    min-width: var(--action-w);
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
  }

  .danger {
    background: #ffecec;
    color: #b00000;
    border: 1px solid #e5b3b3;
  }
  .danger:hover:enabled {
    background: #ffd9d9;
  }
  .danger:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`,yS=E.input`
  display: none;
`,vS=E.div`
  --h: ${hf};
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: nowrap;
  & > * {
    height: var(--h);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
  }
  label.btn,
  button.btn {
    appearance: none;
    font-weight: 600;
    font-size: 0.9rem;
    padding: 0 0.9rem;
    border-radius: 8px;
    cursor: pointer;
    border: none;
    min-width: 120px;
    white-space: nowrap;
  }
  .primary {
    background: #000;
    color: #fff;
  }
  .primary:not(:disabled):hover {
    background: #333;
  }
  .primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  .subtle {
    background: #f4f4f4;
    color: #222;
    border: 1px solid #ccc;
    min-width: 80px;
  }
  .subtle:hover:enabled {
    background: #ececec;
  }
`,xS=E.span`
  height: ${hf};
  padding: 0 0.75rem;
  border-radius: 8px;
  border: 2px dashed #aaa;
  font-size: 0.9rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: ${({"data-empty":l})=>l?"#888":"#222"};
  background: #fff;
`;E.div`
  margin-top: 1rem;
  font-weight: bold;
`;const bS=E.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.5rem 0.5rem;
  align-items: center;
  margin-top: 0.75rem;
`,Mo=E.div`
  display: contents;
  label {
    margin: 0;
    font-weight: 600;
  }
`,SS=E.div`
  margin-top: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.6rem;
`,wS=E.span`
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 700;
  border: 2px solid ${({"data-ok":l})=>l?"#0a0":"#b00"};
  color: ${({"data-ok":l})=>l?"#0a0":"#b00"};
  background: #fff;
`,Kp=E.button`
  background: #000;
  color: #fff;
  padding: 0.4rem 0.9rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  &:hover {
    background: #333;
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`,_S=E.hr`
  margin: 0.9rem 0;
  border: none;
  border-top: 1px dashed #bbb;
`,jS=E.div`
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 0.6rem;
  margin-top: 0.5rem;
  label {
    margin: 0;
    font-weight: 600;
    line-height: 1.2;
    word-break: break-word;
  }
`,ES=E.div`
  display: inline-grid;
  grid-template-columns: 1fr 1fr;
  width: 112px;
  height: 32px;
  border: 2px solid #222;
  border-radius: 999px;
  overflow: hidden;
  background: #fff;
`,Z0=E.button`
  appearance: none;
  border: none;
  margin: 0;
  padding: 0;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  background: #fff;
  color: #222;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s ease, color 0.15s ease;
  &[data-active="true"] {
    background: #000;
    color: #fff;
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  &:focus-visible {
    outline: 3px solid rgba(0, 0, 0, 0.12);
    outline-offset: 2px;
  }
`,TS=E.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  display: grid;
  place-items: center;
  z-index: 1000;
`,AS=E.div`
  width: min(92vw, 480px);
  background: #fff;
  border: 2px solid #222;
  border-radius: 12px;
  box-shadow: 12px 12px #000;
  padding: 1rem 1rem 0.9rem;
  position: relative;
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 6px;
    border-radius: 10px 10px 0 0;
    background: ${({$kind:l})=>l==="success"?"#22aa22":l==="error"?"#cc2222":"#222"};
  }
`,RS=E.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 800;
  font-family: "Sora", sans-serif;
  font-size: 1.05rem;
  margin-bottom: 0.25rem;
`,CS=E.button`
  appearance: none;
  background: #000;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.25rem 0.6rem;
  font-weight: 700;
  cursor: pointer;
  &:hover {
    background: #333;
  }
`,OS=E.div`
  white-space: pre-wrap;
  font-size: 0.95rem;
  font-family: "Sora", sans-serif;
  line-height: 1.35;
  margin: 0.25rem 0 0.9rem 0;
`,NS=E.div`
  display: flex;
  justify-content: flex-end;
`,MS=({profilePicSrc:l,twoPics:r,previewUrl:s,selectedFileName:c,isUploading:f,canDelete:m,isDeleting:g,onDelete:x,onFileChange:v,onClear:p,onSubmit:y})=>u.jsxs(u.Fragment,{children:[u.jsxs(fS,{$cols:r?2:1,children:[u.jsxs(X0,{title:"Current profile picture",children:[u.jsx("img",{src:l,alt:"Current profile",className:"profile-pic"}),u.jsx(Q0,{children:"Current"})]}),r&&u.jsxs(X0,{title:"New picture preview",children:[u.jsx("img",{src:s,alt:"New preview",className:"profile-pic"}),u.jsx(Q0,{children:"Preview"})]})]}),u.jsxs(pS,{children:[u.jsxs(gS,{children:[u.jsx("h3",{children:"Upload New Profile Picture"}),u.jsx("div",{children:u.jsx("button",{type:"button",className:"btn subtle",title:"Delete current picture",onClick:x,disabled:!m||f||g,"aria-disabled":!m||f||g,children:g?"Deleting…":"Delete current"})})]}),u.jsxs("form",{id:"profilePicForm",onSubmit:y,children:[u.jsx(yS,{id:"profilePicInput",type:"file",accept:"image/*",onChange:v}),u.jsxs(vS,{children:[u.jsx("label",{htmlFor:"profilePicInput",className:"btn primary",children:"Choose Image"}),u.jsx(xS,{className:"chip",title:c||"No file","data-empty":!c,children:c||"No file :("}),u.jsx("button",{type:"button",className:"btn subtle",onClick:p,disabled:!c,children:"Clear"}),u.jsx("button",{type:"submit",className:"btn primary",disabled:!c||f,children:f?"Uploading…":"Upload"})]})]})]})]}),zS=({id:l,value:r,onChange:s,disabled:c})=>u.jsxs(ES,{role:"group","aria-label":"Yes or No",id:l,children:[u.jsx(Z0,{type:"button","data-active":!r,"aria-pressed":!r,onClick:()=>s(!1),disabled:c,children:"No"}),u.jsx(Z0,{type:"button","data-active":r,"aria-pressed":r,onClick:()=>s(!0),disabled:c,children:"Yes"})]}),Pu=l=>Math.max(0,Math.min(1,l)),J0=l=>Math.round(l*100)/100,DS=/^[0-9]*[.,]?[0-9]*$/,US=/^[0-9]+(?:\.[0-9]+)?$/,K0=l=>l.replace(",","."),Nt=l=>pf(Pu(l)),kS=({weights:l,setWeights:r,isEditing:s,onEdit:c,onSave:f,onCancel:m,onAutoBalance:g})=>{const x=l.location_weight+l.tech_weight+l.interest_weight+l.looking_for_weight,[v,p]=S.useState(Nt(l.location_weight)),[y,C]=S.useState(Nt(l.tech_weight)),[z,Y]=S.useState(Nt(l.interest_weight)),[B,D]=S.useState(Nt(l.looking_for_weight));S.useEffect(()=>{s?(p(G=>G??Nt(l.location_weight)),C(G=>G??Nt(l.tech_weight)),Y(G=>G??Nt(l.interest_weight)),D(G=>G??Nt(l.looking_for_weight))):(p(Nt(l.location_weight)),C(Nt(l.tech_weight)),Y(Nt(l.interest_weight)),D(Nt(l.looking_for_weight)))},[s,l.location_weight,l.tech_weight,l.interest_weight,l.looking_for_weight]);const H=S.useCallback((G,I,X)=>({onChange:Te=>{if(!s)return;const ce=Te.target.value;if(ce===""||DS.test(ce)){X(ce);const fe=K0(ce);if(US.test(fe)){const _e=Pu(parseFloat(fe)),Se=J0(_e);r({...l,[G]:Se})}}},onBlur:()=>{const Te=K0(I||"0"),ce=parseFloat(Te),fe=Number.isFinite(ce)?Pu(ce):0,_e=J0(fe);r({...l,[G]:_e}),X(Nt(_e))}}),[s,r,l]),N=H("location_weight",v,p),K=H("tech_weight",y,C),Q=H("interest_weight",z,Y),ae=H("looking_for_weight",B,D);return u.jsxs(gf,{children:[u.jsxs(is,{children:[u.jsx("h2",{children:"Recommendation Weights"}),u.jsx(ls,{children:s?u.jsxs(u.Fragment,{children:[u.jsx("button",{onClick:f,children:"Save"}),u.jsx("span",{style:{width:8}}),u.jsx("button",{onClick:m,children:"Cancel"})]}):u.jsx("button",{onClick:c,children:"Edit"})})]}),u.jsxs(bS,{children:[u.jsxs(Mo,{children:[u.jsx("label",{title:"Weight for distance / location proximity",children:"Location"}),u.jsx(No,{type:"text",inputMode:"decimal",placeholder:"0.00",value:s?v:Nt(l.location_weight),onChange:N.onChange,onBlur:N.onBlur,disabled:!s})]}),u.jsxs(Mo,{children:[u.jsx("label",{title:"Weight for matching tech stacks",children:"Tech Stack"}),u.jsx(No,{type:"text",inputMode:"decimal",placeholder:"0.00",value:s?y:Nt(l.tech_weight),onChange:K.onChange,onBlur:K.onBlur,disabled:!s})]}),u.jsxs(Mo,{children:[u.jsx("label",{title:"Weight for overlapping interests",children:"Interests"}),u.jsx(No,{type:"text",inputMode:"decimal",placeholder:"0.00",value:s?z:Nt(l.interest_weight),onChange:Q.onChange,onBlur:Q.onBlur,disabled:!s})]}),u.jsxs(Mo,{children:[u.jsx("label",{title:"Weight for what people are looking for",children:"Looking For"}),u.jsx(No,{type:"text",inputMode:"decimal",placeholder:"0.00",value:s?B:Nt(l.looking_for_weight),onChange:ae.onChange,onBlur:ae.onBlur,disabled:!s})]})]}),u.jsxs(SS,{children:[u.jsxs(wS,{"data-ok":Vp(x,1,.001),children:["Sum: ",pf(x)]}),u.jsx(Kp,{type:"button",onClick:g,disabled:!s,title:"Normalize weights so they sum to 1.00",children:"Auto-balance"})]}),u.jsx(_S,{}),u.jsxs(jS,{children:[u.jsx(zS,{id:"filter_prim",value:l.filter_by_primary_lang,onChange:G=>r({...l,filter_by_primary_lang:G}),disabled:!s}),u.jsx("label",{htmlFor:"filter_prim",children:"Filter by my Primary Programming Language"})]})]})},LS=({profile:l,setProfile:r,isEditing:s,onEdit:c,onSave:f,onCancel:m})=>u.jsxs(gf,{children:[u.jsxs(is,{children:[u.jsx("h2",{children:"Edit Personal Information"}),u.jsx(ls,{children:s?u.jsxs(u.Fragment,{children:[u.jsx("button",{onClick:f,children:"Save"}),u.jsx("span",{style:{width:8}}),u.jsx("button",{onClick:m,children:"Cancel"})]}):u.jsx("button",{onClick:c,children:"Edit"})})]}),u.jsxs("form",{onSubmit:g=>{g.preventDefault(),f()},children:[u.jsx("label",{children:"First name:"}),u.jsx(Ta,{value:l.first_name,onChange:g=>r({...l,first_name:g.target.value}),disabled:!s}),u.jsx("label",{children:"Last name:"}),u.jsx(Ta,{value:l.last_name,onChange:g=>r({...l,last_name:g.target.value}),disabled:!s}),u.jsx("label",{children:"Username:"}),u.jsx(Ta,{value:l.username,onChange:g=>r({...l,username:g.target.value}),disabled:!s})]})]}),BS=({credEmail:l,credCurrentPwd:r,credNewPwd:s,setCredEmail:c,setCredCurrentPwd:f,setCredNewPwd:m,isEditing:g,onEdit:x,onSave:v,onCancel:p})=>u.jsxs(gf,{children:[u.jsxs(is,{children:[u.jsx("h2",{children:"Edit Email or Password"}),u.jsx(ls,{children:g?u.jsxs(u.Fragment,{children:[u.jsx("button",{onClick:v,children:"Save"}),u.jsx(Jp,{}),u.jsx("button",{onClick:p,children:"Cancel"})]}):u.jsx("button",{onClick:x,children:"Edit"})})]}),u.jsxs("form",{onSubmit:y=>{y.preventDefault(),v()},children:[u.jsx("label",{children:"Email:"}),u.jsx(Ta,{type:"email",placeholder:"New Email",value:l,onChange:y=>c(y.target.value),disabled:!g}),u.jsx("label",{children:"Current Password:"}),u.jsx(Ta,{type:"password",placeholder:"Current (old) Password",value:r,onChange:y=>f(y.target.value),disabled:!g}),u.jsx("label",{children:"New Password:"}),u.jsx(Ta,{type:"password",placeholder:"New Password",value:s,onChange:y=>m(y.target.value),disabled:!g})]})]}),HS=({state:l,onClose:r})=>l.open?(S.useEffect(()=>{const s=c=>{c.key==="Escape"&&r()};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[r]),u.jsx(TS,{role:"dialog","aria-modal":"true",onClick:r,children:u.jsxs(AS,{$kind:l.kind,onClick:s=>s.stopPropagation(),children:[u.jsxs(RS,{children:[u.jsx("strong",{children:l.title??(l.kind==="success"?"Success":l.kind==="error"?"Something went wrong":"Notice")}),u.jsx(CS,{onClick:r,"aria-label":"Close notice",children:"✕"})]}),u.jsx(OS,{children:l.message}),u.jsx(NS,{children:u.jsx(Kp,{onClick:r,children:"OK"})})]})})):null,qS=()=>{const{state:l,actions:r}=rS(),{me:s,profile:c,bio:f,weights:m,error:g,isEditingMain:x,isEditingPersonal:v,isEditingCreds:p,isEditingWeights:y,credEmail:C,credCurrentPwd:z,credNewPwd:Y,geoBusy:B,geoMsg:D,coordsText:H,notice:N,selectedFileName:K,previewUrl:Q,isUploading:ae,profilePicSrc:G,twoPics:I,TECHS:X,LEVELS:Ee,INTERESTS_PRESET:re,LOOKING_FOR_PRESET:Te}=l,{setProfile:ce,setBio:fe,setWeights:_e,setIsEditingMain:Se,setIsEditingPersonal:He,setIsEditingCreds:M,setIsEditingWeights:Z,setCredEmail:oe,setCredCurrentPwd:ne,setCredNewPwd:w,resetDemo:k,handleSaveMain:J,handleSavePersonal:P,handleSaveCreds:se,handleSaveWeights:xe,handleAutoBalance:ue,handleFindMyLocation:Pe,handleFileChange:we,clearSelection:et,handleProfilePicUpload:Ut,setGeoMsg:vt,show:it,hide:Jt}=r;return!s||!c||!f||!m?u.jsxs(G0,{children:[u.jsxs($0,{children:[u.jsx("h1",{children:"Welcome to your Dashboard"}),u.jsx("p",{children:"Loading…"})]}),u.jsx(Qp,{})]}):u.jsxs(G0,{children:[u.jsxs($0,{children:[u.jsx("h1",{children:"Welcome to your Dashboard"}),u.jsxs(V0,{style:{marginTop:"-0.5rem",marginBottom:"1rem"},children:["Logged in as"," ",u.jsx("strong",{children:l.authEmail||l.credEmail||"unknown"})]}),g&&u.jsx(dS,{children:g}),u.jsxs(oS,{children:[u.jsxs(sS,{children:[u.jsxs(is,{children:[u.jsx("h2",{children:"Profile & Bio"}),u.jsx(ls,{children:x?u.jsxs(u.Fragment,{children:[u.jsx("button",{onClick:J,children:"Save"}),u.jsx(Jp,{}),u.jsx("button",{onClick:()=>Se(!1),children:"Cancel"})]}):u.jsx("button",{onClick:()=>Se(!0),children:"Edit"})})]}),u.jsx(MS,{profilePicSrc:G,twoPics:I,previewUrl:Q,selectedFileName:K,isUploading:ae,canDelete:l.canDeletePic,isDeleting:l.isDeletingPic,onDelete:r.handleDeleteProfilePic,onFileChange:we,onClear:et,onSubmit:Ut}),u.jsx("h2",{style:{textAlign:"center",marginTop:".5rem"},children:s.name}),u.jsx("label",{children:"About:"}),u.jsx(Ta,{value:c.about_me,onChange:me=>ce({...c,about_me:me.target.value}),disabled:!x}),u.jsx("label",{children:"Tech Stack:"}),u.jsx(Wi,{children:X.map(me=>u.jsx(er,{$selected:f.tech_stacks.includes(me),$editable:x,onClick:()=>{if(!x)return;const V=f.tech_stacks.includes(me)?f.tech_stacks.filter(Ae=>Ae!==me):[...f.tech_stacks,me],he={...f,tech_stacks:V};fe(he)},children:me},me))}),u.jsx("label",{children:"Primary Programming Language:"}),u.jsx(Wi,{children:X.map(me=>u.jsx(er,{$selected:f.prim_prog_lang===me,$editable:x,onClick:()=>{if(!x)return;const ft={...f,prim_prog_lang:me};fe(ft)},children:me},`${me}_prim`))}),u.jsx("label",{children:"Experience Level:"}),u.jsx(Wi,{children:Ee.map(me=>u.jsx(er,{$selected:f.experience_level===me,$editable:x,onClick:()=>{if(!x)return;const ft={...f,experience_level:me};fe(ft)},children:me},me))}),u.jsx("label",{children:"Interests:"}),u.jsx(Wi,{children:re.map(me=>u.jsx(er,{$selected:f.interests.includes(me),$editable:x,onClick:()=>{if(!x)return;const V=f.interests.includes(me)?f.interests.filter(Ae=>Ae!==me):[...f.interests,me],he={...f,interests:Array.from(new Set(V))};fe(he)},children:me},me))}),u.jsx("label",{children:"Looking For:"}),u.jsx(Wi,{children:Te.map(me=>u.jsx(er,{$selected:f.looking_for.includes(me),$editable:x,onClick:()=>{if(!x)return;const V=f.looking_for.includes(me)?f.looking_for.filter(Ae=>Ae!==me):[...f.looking_for,me],he={...f,looking_for:Array.from(new Set(V))};fe(he)},children:me},me))}),u.jsx("label",{children:"Location:"}),u.jsx(Ta,{value:f.location,onChange:me=>fe({...f,location:me.target.value}),disabled:!x,onBlur:async()=>{if(f.location&&x)try{let me=f.latitude||0,ft=f.longitude||0;try{const V=await aS(f.location);if(V){me=V.lat,ft=V.lon;const he={...f,latitude:me,longitude:ft};fe(he),Zo||(await Pn.persistLocation(f.location,me,ft),vt(`Saved: ${f.location} (${me.toFixed(4)}, ${ft.toFixed(4)})`),it("Location updated.","success"))}else vt(`Location "${f.location}" not found. Please check spelling or try a different location.`),it("Location not found. Please check spelling.","error")}catch(V){console.warn("Geocoding failed:",V),vt(`Location "${f.location}" not found. Please check spelling or try a different location.`),it("Location not found. Please check spelling.","error")}}catch(me){it(me?.message||"Failed to save location.","error")}}}),u.jsxs(mS,{children:[u.jsx("button",{type:"button",onClick:Pe,disabled:B,children:B?"Finding…":"Find my location"}),H&&u.jsxs(V0,{children:["Coords: ",H]})]}),D&&u.jsx(hS,{children:D}),u.jsx("div",{style:{marginTop:"1rem",fontWeight:700},children:"Search radius (km):"}),u.jsx(Zp,{type:"number",min:1,max:1e3,value:f.max_radius||50,onChange:me=>{const ft=Number(me.target.value||0),V={...f,max_radius:ft};fe(V)},disabled:!x}),u.jsx(cS,{children:u.jsx("button",{type:"button",onClick:k,children:"Reset demo"})})]}),u.jsxs(uS,{children:[u.jsx(kS,{weights:m,setWeights:_e,isEditing:y,onEdit:()=>Z(!0),onSave:xe,onCancel:()=>Z(!1),onAutoBalance:ue}),u.jsx(LS,{profile:c,setProfile:ce,isEditing:v,onEdit:()=>He(!0),onSave:P,onCancel:()=>He(!1)}),u.jsx(BS,{credEmail:C,credCurrentPwd:z,credNewPwd:Y,setCredEmail:oe,setCredCurrentPwd:ne,setCredNewPwd:w,isEditing:p,onEdit:()=>M(!0),onSave:se,onCancel:()=>M(!1)})]})]})]}),u.jsx(HS,{state:N,onClose:Jt})]})},ir=!1,Ue={people:"explore.people",connections:"explore.connections",pendingIncoming:"explore.pendingIncoming",pendingOutgoing:"explore.pendingOutgoing",me:"explore.me",seq:"explore.seq",dismissed:"explore.dismissed"},Yl="explore.liveDismissed",YS=["Trainee","Junior","Mid","Senior","Lead"],Va=l=>l==null?"":typeof l=="string"?l:l.Valid?l.String:"",Du=l=>Array.isArray(l)?l:[],GS=l=>YS.find(s=>s.toLowerCase()===l.toLowerCase())??"Junior",$S=(l,r,s)=>{const c=Va(r?.profile_pic);return{id:l,first_name:Va(r?.first_name),last_name:Va(r?.last_name),username:String(r?.username||""),about_me:Va(r?.about_me),profile_pic:c?`/api/uploads/${c}`:"/default-avatar.svg",tech_stacks:Du(s?.tech_stacks),experience_level:GS(Va(s?.experience_level)),interests:Du(s?.interests),looking_for:Du(s?.looking_for),location:Va(s?.location)}},XS=()=>{const l=localStorage.getItem("token");if(!l)throw new Error("Token missing");return l},Lt=()=>({Authorization:`Bearer ${XS()}`,"Content-Type":"application/json"}),gn={async me(){const l=await fetch("/api/me",{headers:Lt()});if(!l.ok)throw new Error("Failed to load /api/me");return l.json()},async myBio(){try{const l=await fetch("/api/me/bio",{headers:Lt()});return l.ok?l.json():{}}catch{return{}}},async recommendations(l=10){const r=await fetch(`/api/recommendations?limit=${l}`,{headers:Lt()});if(!r.ok)return[];const s=await r.json();return Array.isArray(s?.recommendations)?s.recommendations:[]},async dismissRecommendation(l){const r=await fetch(`/api/recommendations/${l}/dismiss`,{method:"POST",headers:Lt()});if(!r.ok){const s=await r.json().catch(()=>({}));throw new Error(s?.error||"Failed to dismiss recommendation")}},async nearbyUsers(){const l=await fetch("/api/users/nearby",{headers:Lt()});if(!l.ok)throw new Error("Failed to load nearby users");const r=await l.json();return(Array.isArray(r?.users)?r.users:[]).map(c=>Number(c?.user_id??c?.id)).filter(c=>Number.isFinite(c))},async distance(l){try{const r=await fetch(`/api/users/${l}/distance`,{headers:Lt()});if(!r.ok)return;const s=await r.json(),c=Number(s?.distance_km);return Number.isFinite(c)?c:void 0}catch{return}},async profile(l){try{const[r,s]=await Promise.all([fetch(`/api/users/${l}/profile`,{headers:Lt()}),fetch(`/api/users/${l}/bio`,{headers:Lt()})]),c=r.ok?await r.json():{},f=s.ok?await s.json():{};return $S(l,c,f)}catch{return null}},async connections(){const l=await fetch("/api/connections",{headers:Lt()}),r=l.ok?await l.json():{},s=Array.isArray(r?.connections)?r.connections:[],c=[],f={};for(const m of s){const g=Number(m?.id),x=Number(m?.connection_id);Number.isFinite(g)&&(c.push(g),Number.isFinite(x)&&(f[g]=x))}return{userIds:c,connIdByUser:f}},async pendingIncoming(){const l=await fetch("/api/connections/pending",{headers:Lt()}),r=l.ok?await l.json():{};return Array.isArray(r?.connections)?r.connections.map(c=>({connectionId:Number(c?.id),userId:Number.isFinite(Number(c?.user_id))?Number(c?.user_id):void 0})).filter(c=>Number.isFinite(c.connectionId)):[]},async postConnection(l){const r=await fetch(`/api/connections/${l}`,{method:"POST",headers:Lt(),body:JSON.stringify({target_user_id:l,message:""})});if(!r.ok){const s=await r.json().catch(()=>({}));throw new Error(s?.error||"Failed to send request")}},async accept(l){const r=await fetch(`/api/connections/${l}`,{method:"PUT",headers:Lt(),body:JSON.stringify({status:"accepted"})});if(!r.ok){const s=await r.json().catch(()=>({}));throw new Error(s?.error||"Failed to accept request")}return r.json().catch(()=>({}))},async reject(l){const r=await fetch(`/api/connections/${l}`,{method:"PUT",headers:Lt(),body:JSON.stringify({status:"rejected"})});if(!r.ok){const s=await r.json().catch(()=>({}));throw new Error(s?.error||"Failed to reject request")}},async disconnect(l){const r=await fetch(`/api/connections/${l}`,{method:"DELETE",headers:Lt()});if(!r.ok){const s=await r.json().catch(()=>({}));throw new Error(s?.error||"Failed to disconnect")}},async profileAndBioLocation(){const l=await this.myBio();return Va(l?.location)}},QS=[{id:101,first_name:"Ben",last_name:"Kallio",username:"bkallio",about_me:"Backend-leaning generalist who likes clean APIs.",profile_pic:"",tech_stacks:["Go","TypeScript","SQL"],experience_level:"Mid",interests:["Web Development","DevOps"],looking_for:["Project Building","Code Reviews"],location:"Helsinki"},{id:102,first_name:"Maeve",last_name:"Virtanen",username:"maevev",about_me:"Frontend & micro-interactions; performance matters.",profile_pic:"",tech_stacks:["JavaScript","TypeScript","Rust"],experience_level:"Senior",interests:["UI/UX","Web Development"],looking_for:["Mentorship","Hackathons"],location:"Espoo"},{id:103,first_name:"Edmond",last_name:"Saar",username:"ed_saar",about_me:"Pipelines and CI/CD automation enjoyer.",profile_pic:"",tech_stacks:["Python","Go","SQL"],experience_level:"Senior",interests:["DevOps","Data Science"],looking_for:["Pair Programming","Project Building"],location:"Tampere"},{id:104,first_name:"Aino",last_name:"Lehto",username:"aino.art",about_me:"Tech-art curious coder; shaders on weekends.",profile_pic:"",tech_stacks:["C++","C#","Rust"],experience_level:"Mid",interests:["Game Development","UI/UX"],looking_for:["Study Buddy","Hackathons"],location:"Kuopio"},{id:105,first_name:"Sami",last_name:"Korhonen",username:"samicode",about_me:"Distributed systems, security, and bikes.",profile_pic:"",tech_stacks:["Go","Java","SQL"],experience_level:"Senior",interests:["Web Development","AI"],looking_for:["Project Building","Pair Programming"],location:"Oulu"}],VS={id:1,first_name:"Maria",last_name:"Sazhina",username:"msazhina",location:"Helsinki"},ZS=()=>{const l=localStorage.getItem(Ue.seq),s=(l?Number(JSON.parse(l)):10)+1;return localStorage.setItem(Ue.seq,JSON.stringify(s)),s};function JS(){if(localStorage.getItem(Ue.people)||localStorage.setItem(Ue.people,JSON.stringify(QS)),localStorage.getItem(Ue.connections)||localStorage.setItem(Ue.connections,JSON.stringify([105])),!localStorage.getItem(Ue.pendingIncoming)){const l=[{connectionId:1,fromUserId:103}];localStorage.setItem(Ue.pendingIncoming,JSON.stringify(l))}if(!localStorage.getItem(Ue.pendingOutgoing)){const l=[{connectionId:2,toUserId:102}];localStorage.setItem(Ue.pendingOutgoing,JSON.stringify(l))}localStorage.getItem(Ue.me)||localStorage.setItem(Ue.me,JSON.stringify(VS)),localStorage.getItem(Ue.seq)||localStorage.setItem(Ue.seq,JSON.stringify(10)),localStorage.getItem(Ue.dismissed)||localStorage.setItem(Ue.dismissed,JSON.stringify([])),sessionStorage.getItem(Yl)||sessionStorage.setItem(Yl,JSON.stringify([]))}const Bl={async getPeoplePool(){return JSON.parse(localStorage.getItem(Ue.people)||"[]")},async getConnections(){return{connections:JSON.parse(localStorage.getItem(Ue.connections)||"[]").map(r=>({id:r}))}},async getPendingIncoming(){return{connections:JSON.parse(localStorage.getItem(Ue.pendingIncoming)||"[]").map(r=>({id:r.connectionId,user_id:r.fromUserId}))}},async getPendingOutgoing(){return{connections:JSON.parse(localStorage.getItem(Ue.pendingOutgoing)||"[]").map(r=>({id:r.toUserId}))}},async postConnection(l){const r=JSON.parse(localStorage.getItem(Ue.pendingOutgoing)||"[]");return r.find(s=>s.toUserId===l)||(r.push({connectionId:ZS(),toUserId:l}),localStorage.setItem(Ue.pendingOutgoing,JSON.stringify(r))),{status:"pending"}},async acceptIncoming(l,r){const s=JSON.parse(localStorage.getItem(Ue.pendingIncoming)||"[]"),c=JSON.parse(localStorage.getItem(Ue.connections)||"[]"),f=s.findIndex(m=>m.connectionId===l||m.fromUserId===r);if(f!==-1){const m=s[f];s.splice(f,1),localStorage.setItem(Ue.pendingIncoming,JSON.stringify(s)),c.includes(m.fromUserId)||(c.push(m.fromUserId),localStorage.setItem(Ue.connections,JSON.stringify(c)))}},async rejectIncoming(l,r){const s=JSON.parse(localStorage.getItem(Ue.pendingIncoming)||"[]"),c=s.findIndex(f=>f.connectionId===l||f.fromUserId===r);c!==-1&&(s.splice(c,1),localStorage.setItem(Ue.pendingIncoming,JSON.stringify(s)))},async disconnectUser(l){const s=JSON.parse(localStorage.getItem(Ue.connections)||"[]").filter(c=>c!==l);localStorage.setItem(Ue.connections,JSON.stringify(s))},async getRecommendations(l=10){const r=await this.getPeoplePool(),s=await this.getConnections(),c=new Set(s.connections.map(p=>p.id)),f=await this.getPendingOutgoing(),m=new Set(f.connections.map(p=>p.id)),g=JSON.parse(localStorage.getItem(Ue.dismissed)||"[]");return r.filter(p=>!c.has(p.id)).filter(p=>!m.has(p.id)).filter(p=>!g.includes(p.id)).slice(0,l).map((p,y)=>({user_id:p.id,score:.9-y*.05,reasons:["Similar techs","Common interests"],distance_km:5+y*7}))},async dismissRecommendation(l){const r=JSON.parse(localStorage.getItem(Ue.dismissed)||"[]");return r.includes(l)||(r.push(l),localStorage.setItem(Ue.dismissed,JSON.stringify(r))),{message:"Recommendation dismissed successfully"}},demoMeLocation(){return(JSON.parse(localStorage.getItem(Ue.me)||"null")||{location:"Helsinki"})?.location||"Helsinki"}},KS=l=>typeof l=="number"?l.toFixed(l<10?1:0):"",Ip=(l,r)=>l?l.length<=r?l:l.slice(0,r-1)+"…":"";function IS(){const[l,r]=S.useState([]),[s,c]=S.useState({}),[f,m]=S.useState(!1),[g,x]=S.useState(""),[v,p]=S.useState({}),[y,C]=S.useState([]),[z,Y]=S.useState({}),[B,D]=S.useState([]),[H,N]=S.useState([]),[K,Q]=S.useState([]),[ae,G]=S.useState(0),[I,X]=S.useState(""),[Ee,re]=S.useState(null),[Te,ce]=S.useState({}),fe=S.useCallback(V=>{V?.length&&ce(he=>({...he,...Object.fromEntries(V.map(Ae=>[Ae.id,Ae]))}))},[]),_e=S.useCallback(async()=>{JS();const V=Bl.demoMeLocation();x(V);const he=await Bl.getRecommendations(10),Ae=await Bl.getPeoplePool(),F=he.map(le=>Ae.find(Kt=>Kt.id===le.user_id)).filter(Boolean).slice(0,10);r(F),fe(F),c(Object.fromEntries(he.map(le=>[le.user_id,le]))),p(Object.fromEntries(he.filter(le=>typeof le.distance_km=="number").map(le=>[le.user_id,Number(le.distance_km)]))),m(!0);const be=(await Bl.getConnections()).connections.map(le=>le.id);C(be),Y({});const Le=((await Bl.getPendingIncoming()).connections||[]).map(le=>({connectionId:Number(le?.id),userId:Number.isFinite(Number(le?.user_id))?Number(le?.user_id):void 0})).filter(le=>Number.isFinite(le.connectionId));D(Le);const W=(await Bl.getPendingOutgoing()).connections.map(le=>le.id);N(W);const $=JSON.parse(localStorage.getItem(Ue.dismissed)||"[]");Q($);const te=Object.fromEntries(Ae.map(le=>[le.id,le])),je=new Set([...be,...Le.map(le=>le.userId).filter(Boolean),...W]),Me=Array.from(je).map(le=>te[le]).filter(Boolean);fe(Me),X("Demo mode: local dummy data."),G(0)},[fe]),Se=S.useCallback(async()=>{try{const V=await gn.me(),he=Number(V?.id??-1),Ae=await gn.profileAndBioLocation();x(Ae);let Ge=[],F=!1;try{Ge=await gn.recommendations(10),F=Ge.length>0}catch{F=!1}const ee=async te=>gn.profile(te);if(F){const te=Ge.map(le=>Number(le.user_id)).filter(le=>Number.isFinite(le)&&le!==he),Me=(await Promise.all(te.map(le=>ee(le)))).filter(Boolean).slice(0,10);r(Me),fe(Me),c(Object.fromEntries(Ge.map(le=>[le.user_id,le]))),p(Object.fromEntries(Ge.filter(le=>typeof le.distance_km=="number").map(le=>[le.user_id,Number(le.distance_km)]))),m(!0)}else r([]),c({}),p({}),m(!1),X("No compatible users found. Try adjusting your preferences or location.");const be=await gn.connections();C(be.userIds),Y(be.connIdByUser);const qe=await gn.pendingIncoming();D(qe);const Le=await fetch("/api/connections/outgoing",{headers:Lt()});if(Le.ok){const te=await Le.json(),je=Array.isArray(te?.connections)?te.connections.map(Me=>Number(Me?.target_id||Me?.id)):[];N(je)}else N([]);const Xe=new Set([...be.userIds,...qe.map(te=>te.userId).filter(Boolean)]),W=Array.from(Xe).filter(te=>!Te[te]);if(W.length){const te=(await Promise.all(W.map(je=>gn.profile(je)))).filter(Boolean);fe(te)}const $=JSON.parse(sessionStorage.getItem(Yl)||"[]");Q(Array.isArray($)?$:[]),X(""),G(0)}catch(V){console.warn("loadLive error:",V),console.warn("Error details:",V?.message,V?.status,V?.response),X(V?.message||"Live data unavailable; demo mode loaded."),await _e()}},[Te,_e,fe]);S.useEffect(()=>{Se()},[]);const He=S.useMemo(()=>new Set(B.map(V=>V.userId).filter(V=>Number.isFinite(V))),[B]),M=S.useCallback(V=>y.includes(V)?"connected":H.includes(V)||He.has(V)?"pending":l.some(he=>he.id===V)?"recommended":"none",[y,H,He,l]),Z=S.useMemo(()=>l.filter(V=>!y.includes(V.id)&&!He.has(V.id)&&!H.includes(V.id)&&!K.includes(V.id)),[l,y,He,H,K]),oe=S.useMemo(()=>{const V=[...Z];let he;return f?he=V.sort((Ae,Ge)=>(s[Ge.id]?.score??-1/0)-(s[Ae.id]?.score??-1/0)):he=V.sort((Ae,Ge)=>(v[Ae.id]??Number.POSITIVE_INFINITY)-(v[Ge.id]??Number.POSITIVE_INFINITY)),he.slice(0,10)},[Z,f,s,v]),ne=oe[ae]||null,w=ne?s[ne.id]:void 0,k=ne?M(ne.id):"none",J=()=>{oe.length!==0&&G(V=>V+1>=oe.length?0:V+1)},P=async()=>{if(ne){if(f){try{await gn.dismissRecommendation(ne.id)}catch(V){console.warn(V),X(V?.message||"Could not dismiss recommendation.")}Q(V=>V.includes(ne.id)?V:[...V,ne.id])}else{const V=new Set(JSON.parse(sessionStorage.getItem(Yl)||"[]"));V.add(ne.id),sessionStorage.setItem(Yl,JSON.stringify([...V])),Q(he=>he.includes(ne.id)?he:[...he,ne.id])}J()}},se=async()=>{if(ne)try{await gn.postConnection(ne.id),N(V=>V.includes(ne.id)?V:[...V,ne.id]),J()}catch(V){console.warn(V),X(V?.message||"Could not send request.")}},xe=async(V,he)=>{try{const Ae=await gn.accept(V),Ge=he??(Number.isFinite(Number(Ae?.connection?.user_id))?Number(Ae?.connection?.user_id):void 0);D(F=>F.filter(ee=>ee.connectionId!==V)),typeof Ge=="number"&&(C(F=>F.includes(Ge)?F:[...F,Ge]),Y(F=>({...F,[Ge]:V})))}catch(Ae){console.warn(Ae),X(Ae?.message||"Could not accept request.")}},ue=async(V,he)=>{try{await gn.reject(V),D(Ae=>Ae.filter(Ge=>Ge.connectionId!==V))}catch(Ae){console.warn(Ae),X(Ae?.message||"Could not reject request.")}},Pe=async V=>{try{const he=z[V];if(!he){X("Cannot disconnect: missing connection id from backend.");return}await gn.disconnect(he),C(Ae=>Ae.filter(Ge=>Ge!==V)),Y(Ae=>{const Ge={...Ae};return delete Ge[V],Ge}),re(Ae=>Ae===V?null:Ae)}catch(he){console.warn(he),X(he?.message||"Could not disconnect.")}},we=async()=>{Object.values(Ue).forEach(V=>localStorage.removeItem(V)),sessionStorage.removeItem(Yl),await _e(),X("Demo reset. Fresh seed loaded.")},et=V=>Te[V]||l.find(he=>he.id===V),Ut=V=>re(V),vt=()=>re(null),it=V=>{try{sessionStorage.setItem("chat.selectedId",String(V))}catch{}window.location.href="/chat"},Jt=Ee!=null?et(Ee):void 0,me=Jt&&Ee!=null?M(Ee):"none",ft=ne?f?w?.distance_km:v[ne.id]:void 0;return{DEMO_MODE:ir,state:{myLocation:g,usingRecs:f,sortedVisible:oe,current:ne,currentRec:w,currentTier:k,currentDistance:ft,errMsg:I,pendingIncoming:B,pendingOutgoingIds:H,connections:y,connIdByUser:z,directory:Te,fmtKm:KS},actions:{onDismiss:P,onConnect:se,acceptIncomingReq:xe,rejectIncomingReq:ue,disconnectUser:Pe,resetDemo:we,openProfile:Ut,closeProfile:vt,goToChat:it},modal:{modalPerson:Jt,modalTier:me},helpers:{getPerson:et}}}const PS=E.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`,FS=E.main`
  flex: 1;
  padding: 2rem;
  font-family: "Sora", sans-serif;
`,WS=E.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  h1 {
    margin: 0;
    text-align: left;
  }
`,e2=E.div`
  color: red;
  margin-left: auto;
`;E.button`
  background: #fff;
  color: #000;
  border: 2px solid #222;
  padding: 0.45rem 0.9rem;
  border-radius: 10px;
  cursor: pointer;
  font-family: "Sora", sans-serif;

  &:hover {
    background: #f7f7f7;
  }
`;const t2=E.div`
  display: grid;
  gap: 2rem;
  margin-top: 1.5rem;
  grid-template-columns: minmax(360px, 1.2fr) minmax(280px, 0.8fr);

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
`,Pp=E.section`
  background: #fff;
  border: 2px solid #222;
  border-radius: 12px;
  box-shadow: 8px 8px #000;
  padding: 1.5rem;
`,n2=E(Pp)``,yf=E(Pp)``,a2=E.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`,rs=E.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  h2,
  h3 {
    margin: 0;
  }
`,l2=E.div`
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 1.25rem;
  margin-top: 0.5rem;
  align-items: center;

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`,i2=E.div`
  width: 180px;
  height: 180px;
  border: 3px solid #222;
  border-radius: 16px;
  overflow: hidden;
  background: #fafafa;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`,r2=E.div`
  text-align: left;

  h3 {
    margin: 0 0 0.25rem 0;
  }
`,Fp=E.span`
  font-weight: 500;
  color: #666;
  font-size: 0.9rem;
`,Wp=E.div`
  color: #444;
  margin-bottom: 0.25rem;
`,rr=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-bottom: 0.35rem;
`,or=E.span`
  border: 1px solid #ccc;
  border-radius: 999px;
  padding: 0.15rem 0.5rem;
  font-size: 0.8rem;
`,tr=E.div`
  margin-top: 0.35rem;
  font-size: 0.8rem;
  color: #666;
`,Fu=E.p`
  margin: 0.35rem 0 0.25rem 0;
  color: #333;
`,Jo=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: 0.25rem;
`,o2=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: 0.25rem;
`,s2=E.span`
  background: #eef6ff;
  border: 1px solid #c9defb;
  border-radius: 999px;
  padding: 0.15rem 0.5rem;
  font-size: 0.75rem;
  color: #2a5ea8;
`,Ko=E.span`
  background: #f2f2f2;
  border: 1px solid #ddd;
  border-radius: 999px;
  padding: 0.15rem 0.5rem;
  font-size: 0.8rem;
`,sr=E.span`
  font-size: 0.8rem;
  color: #777;
`,I0=E.span`
  font-size: 0.85rem;
  color: #777;
  font-weight: 500;
`,c2=E.div`
  margin-top: 0.5rem;
  font-size: 0.85rem;
  color: #555;
  background: #fafafa;
  border: 1px dashed #ccc;
  padding: 0.4rem 0.6rem;
  border-radius: 8px;
`,u2=E.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
`,f2=E.button`
  background: #000;
  color: #fff;
  border: 2px solid #000;
  padding: 0.85rem 1.25rem;
  border-radius: 999px;
  cursor: pointer;
  font-family: "Sora", sans-serif;
  min-width: 140px;
  font-weight: 600;

  &:hover {
    background: #333;
  }
`,d2=E.button`
  background: #fff;
  color: #000;
  border: 2px solid #222;
  padding: 0.85rem 1.25rem;
  border-radius: 999px;
  cursor: pointer;
  font-family: "Sora", sans-serif;
  min-width: 140px;
  font-weight: 600;

  &:hover {
    background: #f7f7f7;
  }
`,os=E.div`
  margin: 1rem 0;
  color: #666;
  text-align: center;
`,vf=E.ul`
  list-style: none;
  padding: 0;
  margin: 0.25rem 0 0 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`,xf=E.li`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  border: 1px solid ${({$active:l})=>l?"#000":"#ddd"};
  border-radius: 12px;
  padding: 0.5rem 0.6rem;
  background: ${({$active:l})=>l?"#f2f2f2":"#fff"};
`,ss=E.div`
  width: ${({small:l,large:r})=>l?"40px":r?"80px":"64px"};
  height: ${({small:l,large:r})=>l?"40px":r?"80px":"64px"};
  border: 2px solid #222;
  border-radius: 999px;
  overflow: hidden;
  background: #eee;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`,bf=E.div`
  display: flex;
  flex-direction: column;

  strong {
    line-height: 1.1;
  }
  small {
    color: #666;
  }
`,Sf=E.div`
  flex: 1;
`,eg=E.button`
  background: ${({disabled:l})=>l?"#aaa":"#000"};
  color: #fff;
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 10px;
  cursor: ${({disabled:l})=>l?"not-allowed":"pointer"};
  font-family: "Sora", sans-serif;

  &:hover {
    background: ${({disabled:l})=>l?"#aaa":"#333"};
  }
`,wf=E.button`
  background: #fff;
  color: #000;
  border: 2px solid #222;
  padding: 0.35rem 0.75rem;
  border-radius: 10px;
  cursor: ${({disabled:l})=>l?"not-allowed":"pointer"};
  opacity: ${({disabled:l})=>l?.6:1};
  font-family: "Sora", sans-serif;

  &:hover {
    background: ${({disabled:l})=>l?"#fff":"#f7f7f7"};
  }
`,m2=E.button`
  background: ${({disabled:l})=>l?"#e0a3a3":"#b00020"};
  color: #fff;
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 10px;
  cursor: ${({disabled:l})=>l?"not-allowed":"pointer"};
  font-family: "Sora", sans-serif;

  &:hover {
    background: ${({disabled:l})=>l?"#e0a3a3":"#cf2f2f"};
  }
`,h2=E.span`
  border: 1px solid #bbb;
  border-radius: 999px;
  padding: 0.15rem 0.5rem;
  font-size: 0.75rem;
  color: #444;
`,p2=E.div`
  margin-top: 0.25rem;
  display: grid;
  gap: 0.25rem;
  font-size: 0.85rem;
  color: #444;
`,g2=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;

  .chip {
    border: 1px solid #ddd;
    border-radius: 999px;
    padding: 0.05rem 0.4rem;
  }
  .muted {
    color: #777;
  }
`,y2=E.div`
  color: #555;
`,v2=E.div`
  position: fixed;
  inset: 0;
  background: rgba(20, 20, 20, 0.5);
`,x2=E.div`
  position: fixed;
  left: 50%;
  top: 50%;
  width: min(720px, calc(100vw - 40px));
  transform: translate(-50%, -50%);
  background: #fff;
  border: 2px solid #222;
  border-radius: 14px;
  box-shadow: 14px 14px #000;
  overflow: hidden;
`,b2=E.div`
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #ddd;
  display: flex;
  font-family: "Sora", sans-serif;
  align-items: center;
  justify-content: space-between;
`,S2=E.div`
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 1rem;
  font-family: "Sora", sans-serif;
  padding: 1rem;
  align-items: start;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,w2=E.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.75rem;
`,_2=E.button`
  all: unset;
  cursor: pointer;
  font-size: 1.25rem;
  line-height: 1;
`,j2=({person:l,tier:r,usingRecs:s,rec:c,distanceKm:f,onDismiss:m,onConnect:g})=>u.jsxs(u.Fragment,{children:[u.jsxs(l2,{children:[u.jsx(i2,{children:u.jsx("img",{src:l.profile_pic||"/default-avatar.svg",alt:`${l.first_name} ${l.last_name}`})}),u.jsxs(r2,{children:[u.jsxs("h3",{children:[l.first_name," ",l.last_name," ",u.jsxs(Fp,{children:["@",l.username]})]}),u.jsxs(Wp,{children:[u.jsx("b",{children:l.location})," • ",l.experience_level||"N/A",typeof f=="number"?u.jsxs(u.Fragment,{children:[" • ",f," km"]}):null,s&&c?.score!=null?u.jsxs(u.Fragment,{children:[" • Score ",c.score.toFixed(2)]}):null]}),l.tech_stacks?.length>0&&u.jsxs(u.Fragment,{children:[r==="connected"&&u.jsx(rr,{children:l.tech_stacks.map(x=>u.jsx(or,{children:x},x))}),r==="pending"&&u.jsxs(rr,{children:[l.tech_stacks.slice(0,3).map(x=>u.jsx(or,{children:x},x)),l.tech_stacks.length>3&&u.jsxs(sr,{children:["+",l.tech_stacks.length-3," more"]})]}),r==="recommended"&&u.jsxs(rr,{children:[l.tech_stacks.slice(0,2).map(x=>u.jsx(or,{children:x},x)),l.tech_stacks.length>2&&u.jsx(sr,{children:"+ more"})]})]}),l.about_me&&u.jsxs(u.Fragment,{children:[r==="connected"&&u.jsx(Fu,{children:l.about_me}),r!=="connected"&&u.jsxs(Fu,{children:[(l.about_me||"").slice(0,119),"…"]})]}),r==="connected"&&l.interests?.length>0&&u.jsx(Jo,{children:l.interests.map(x=>u.jsx(Ko,{children:x},x))}),r==="pending"&&l.interests?.length>0&&u.jsxs(Jo,{children:[l.interests.slice(0,3).map(x=>u.jsx(Ko,{children:x},x)),l.interests.length>3&&u.jsxs(sr,{children:["+",l.interests.length-3," more"]})]}),s&&c?.reasons?.length?u.jsx(o2,{children:c.reasons.map(x=>u.jsx(s2,{children:x},x))}):null]})]}),u.jsxs(u2,{children:[u.jsx(d2,{type:"button",onClick:m,"aria-label":"Dismiss",children:"Dismiss"}),u.jsx(f2,{type:"button",onClick:g,"aria-label":"Send Request",children:"Connect"})]})]}),_f=({person:l,tier:r})=>{if(!l)return null;const s=r??"recommended",c=s==="connected"?l.tech_stacks:l.tech_stacks.slice(0,2);return u.jsxs(p2,{children:[u.jsxs("span",{children:[u.jsx("b",{children:l.location||"Unknown"})," • ",l.experience_level||"N/A"]}),!!c.length&&u.jsxs(g2,{children:[c.map(f=>u.jsx("small",{className:"chip",children:f},f)),s!=="connected"&&l.tech_stacks.length>c.length&&u.jsx("small",{className:"muted",children:"+ more"})]}),!!l.about_me&&u.jsx(y2,{children:s==="connected"?l.about_me:Ip(l.about_me,90)})]})},E2=({pendingIncoming:l,getPerson:r,accept:s,reject:c})=>u.jsxs(yf,{children:[u.jsx(rs,{children:u.jsx("h3",{children:"Incoming Requests"})}),l.length===0?u.jsx(os,{children:"None right now."}):u.jsx(vf,{children:l.map(({connectionId:f,userId:m})=>{const g=m?r(m):void 0,x=g?`${g.first_name} ${g.last_name}`:m?`User #${m}`:`Request #${f}`;return u.jsxs(xf,{children:[u.jsx(ss,{small:!0,children:u.jsx("img",{src:g?.profile_pic||"/default-avatar.svg",alt:""})}),u.jsxs(bf,{children:[u.jsx("strong",{children:x}),u.jsx("small",{children:g?`@${g.username}`:"Incoming request"}),u.jsx(_f,{person:g,tier:"pending"})]}),u.jsx(Sf,{}),u.jsx(wf,{onClick:()=>c(f,m),children:"Reject"}),u.jsx(eg,{onClick:()=>s(f,m),children:"Accept"})]},f)})})]}),T2=({pendingOutgoingIds:l,getPerson:r,demoMode:s})=>u.jsxs(yf,{children:[u.jsx(rs,{children:u.jsx("h3",{children:"Sent Requests"})}),l.length===0?u.jsx(os,{children:"None."}):u.jsx(vf,{children:l.map(c=>{const f=r(c);return u.jsxs(xf,{children:[u.jsx(ss,{small:!0,children:u.jsx("img",{src:f?.profile_pic||"/default-avatar.svg",alt:""})}),u.jsxs(bf,{children:[u.jsx("strong",{children:f?`${f.first_name} ${f.last_name}`:`User #${c}`}),u.jsx("small",{children:f?`@${f.username}`:"Pending approval"}),u.jsx(_f,{person:f,tier:"pending"})]}),u.jsx(Sf,{}),u.jsx(h2,{children:"Pending"})]},c)})})]}),A2=({connections:l,getPerson:r,openProfile:s,disconnectUser:c,connIdByUser:f,demoMode:m})=>u.jsxs(yf,{children:[u.jsx(rs,{children:u.jsx("h3",{children:"Your Connections"})}),l.length===0?u.jsx(os,{children:"No connections yet."}):u.jsx(vf,{children:l.map(g=>{const x=r(g),v=!!f[g];return u.jsxs(xf,{children:[u.jsx(ss,{small:!0,children:u.jsx("img",{src:x?.profile_pic||"/default-avatar.svg",alt:""})}),u.jsxs(bf,{children:[u.jsx("strong",{children:x?`${x.first_name} ${x.last_name}`:`User #${g}`}),u.jsx("small",{children:x?`@${x.username}`:"Connected"}),u.jsx(_f,{person:x,tier:"connected"})]}),u.jsx(Sf,{}),!!x&&u.jsx(wf,{onClick:()=>s(g),children:"View Profile"}),u.jsx(m2,{onClick:()=>c(g),disabled:!m&&!v,title:!m&&!v?"Missing connection id from backend":"",children:"Disconnect"})]},g)})})]}),R2=({person:l,tier:r,onClose:s,onGoToChat:c})=>{const f=u.jsxs(w2,{children:[r==="connected"&&u.jsx(eg,{onClick:c,children:"Go to Chat"}),u.jsx(wf,{onClick:s,children:"Close"})]});return u.jsxs(u.Fragment,{children:[u.jsx(v2,{onClick:s}),u.jsxs(x2,{role:"dialog","aria-modal":"true",children:[u.jsxs(b2,{children:[u.jsx("strong",{children:"Profile"}),u.jsx(_2,{onClick:s,"aria-label":"Close",children:"×"})]}),u.jsxs(S2,{children:[u.jsx(ss,{large:!0,style:{borderRadius:16,width:80,height:80},children:u.jsx("img",{src:l.profile_pic||"/default-avatar.svg",alt:""})}),u.jsxs("div",{children:[u.jsxs("h3",{children:[l.first_name," ",l.last_name," ",u.jsxs(Fp,{children:["@",l.username]})]}),u.jsxs(Wp,{children:[u.jsx("b",{children:l.location})," • ",l.experience_level||"N/A"]}),r==="connected"&&l.tech_stacks?.length>0&&u.jsxs(u.Fragment,{children:[u.jsx(tr,{children:"Tech stacks"}),u.jsx(rr,{children:l.tech_stacks.map(m=>u.jsx(or,{children:m},m))})]}),r!=="connected"&&l.tech_stacks?.length>0&&u.jsxs(u.Fragment,{children:[u.jsx(tr,{children:"Tech stacks (preview)"}),u.jsxs(rr,{children:[l.tech_stacks.slice(0,3).map(m=>u.jsx(or,{children:m},m)),l.tech_stacks.length>3&&u.jsxs(sr,{children:["+",l.tech_stacks.length-3," more"]})]})]}),!!l.about_me&&u.jsxs(u.Fragment,{children:[u.jsxs(tr,{children:["About ",r==="connected"?"":"(preview)"]}),u.jsx(Fu,{children:r==="connected"?l.about_me:Ip(l.about_me,140)})]}),r==="connected"&&l.interests?.length>0&&u.jsxs(u.Fragment,{children:[u.jsx(tr,{children:"Interests"}),u.jsx(Jo,{children:l.interests.map(m=>u.jsx(Ko,{children:m},m))})]}),r!=="connected"&&l.interests?.length>0&&u.jsxs(u.Fragment,{children:[u.jsx(tr,{children:"Interests (preview)"}),u.jsxs(Jo,{children:[l.interests.slice(0,3).map(m=>u.jsx(Ko,{children:m},m)),l.interests.length>3&&u.jsxs(sr,{children:["+",l.interests.length-3," more"]})]})]}),r!=="connected"&&u.jsx(c2,{children:"Connect to view full profile details."}),f]})]})]})]})},C2=()=>{const{state:{myLocation:l,usingRecs:r,sortedVisible:s,current:c,currentRec:f,currentTier:m,currentDistance:g,errMsg:x,pendingIncoming:v,pendingOutgoingIds:p,connections:y,connIdByUser:C,fmtKm:z},actions:{onDismiss:Y,onConnect:B,acceptIncomingReq:D,rejectIncomingReq:H,disconnectUser:N,openProfile:K,closeProfile:Q,goToChat:ae},modal:{modalPerson:G,modalTier:I},helpers:{getPerson:X}}=IS();return u.jsxs(PS,{children:[u.jsxs(FS,{children:[u.jsxs(WS,{children:[u.jsx("h1",{children:"Explore"}),ir,x&&u.jsx(e2,{children:x})]}),u.jsxs(t2,{children:[u.jsxs(n2,{children:[u.jsxs(rs,{children:[u.jsxs("h2",{children:["For You",l?u.jsxs(I0,{children:[" • ",l]}):null]}),u.jsxs(I0,{children:[s.length," shown • best first"]})]}),c?u.jsx(j2,{person:c,tier:m,usingRecs:r,rec:f,distanceKm:typeof g=="number"?Number(z(g)):void 0,onDismiss:Y,onConnect:B}):u.jsxs(os,{children:["No candidates in your location right now.",u.jsx("br",{}),"Check back later."]})]}),u.jsxs(a2,{children:[u.jsx(E2,{pendingIncoming:v,getPerson:X,accept:D,reject:H}),u.jsx(T2,{pendingOutgoingIds:p,getPerson:X,demoMode:ir}),u.jsx(A2,{connections:y,getPerson:X,openProfile:K,disconnectUser:N,connIdByUser:C,demoMode:ir})]})]})]}),G&&u.jsx(R2,{person:G,tier:I,onClose:Q,onGoToChat:()=>ae(G.id)})]})},O2=()=>{const{logout:l}=Pl(),r=Ia(),s=S.useRef(!1);return S.useEffect(()=>{if(s.current)return;s.current=!0;const c=new AbortController;return(async()=>{const f=localStorage.getItem("token");try{f&&(await fetch("/api/logout",{method:"POST",headers:{Accept:"application/json",Authorization:`Bearer ${f}`},signal:c.signal})).ok}catch{}finally{try{localStorage.removeItem("token"),localStorage.removeItem("user"),await l()}finally{r("/login",{replace:!0})}}})(),()=>{c.abort()}},[l,r]),u.jsx("div",{style:{padding:"2rem",textAlign:"center"},children:"Logging out…"})},Cn="#222",cs="#111",Bt="#000",pr="#fff",N2="#fafafa",jf="#666",tg="#000",ng="#e74c3c",Wl="12px",M2=E.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`,z2=E.main`
  flex: 1;
  padding: 2rem;
  font-family: "Sora", sans-serif;
  color: ${cs};

  @media (max-width: 640px) {
    padding: 1rem;
  }
`,D2=E.div`
  display: flex;
  align-items: baseline;
  gap: 1rem;

  h1 {
    margin: 0;
    text-align: left;
  }

  @media (max-width: 640px) {
    gap: 0.6rem;
  }
`,U2=E.div`
  color: ${ng};
`,k2=E.div`
  display: grid;
  gap: 2rem;
  margin-top: 1.5rem;
  grid-template-columns: minmax(260px, 0.7fr) minmax(360px, 1.3fr);

  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`,ag=E.section`
  background: ${pr};
  border: 2px solid ${Cn};
  border-radius: ${Wl};
  box-shadow: 8px 8px ${Bt};
  padding: 1.5rem;
  text-align: left;

  @media (max-width: 640px) {
    padding: 1rem;
    box-shadow: 6px 6px ${Bt};
  }
`,L2=E(ag)``,B2=E(ag)``,P0=E.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  justify-content: space-between;

  h2 {
    margin: 0;
  }
`,H2=E.ul`
  list-style: none;
  padding: 0;
  margin: 0.25rem 0 0 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`,q2=E.li`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  border: 2px solid ${Cn};
  border-radius: ${Wl};
  padding: 0.55rem 0.7rem;
  cursor: pointer;
  background: ${({$active:l})=>l?"#f2f2f2":pr};
  box-shadow: 3px 3px ${Bt};
  transition: transform 0.04s ease, background 0.12s ease;

  &:hover {
    background: #f7f7f7;
    transform: translate(-1px, -1px);
  }

  @media (max-width: 640px) {
    gap: 0.6rem;
    padding: 0.5rem 0.6rem;
    box-shadow: 2px 2px ${Bt};
  }
`,Y2=E.div`
  width: ${({small:l})=>l?"40px":"64px"};
  height: ${({small:l})=>l?"40px":"64px"};
  border: 2px solid ${Cn};
  border-radius: 999px;
  overflow: hidden;
  background: #eee;
  flex: 0 0 auto;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 640px) {
    width: ${({small:l})=>l?"36px":"56px"};
    height: ${({small:l})=>l?"36px":"56px"};
  }
`,G2=E.div`
  display: flex;
  flex: 1; /* allow unread badge to sit at the right */
  min-width: 0; /* enable ellipsis */
  flex-direction: column;

  strong {
    line-height: 1.1;
  }
  small {
    color: ${jf};
  }
`,$2=E.div`
  font-size: 0.85rem;
  color: #444;
  margin-top: 0.1rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 220px;

  @media (max-width: 640px) {
    max-width: 160px;
    font-size: 0.8rem;
  }
`,X2=E.span`
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  background: ${ng};
  color: #fff;
  font-size: 12px;
  line-height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 2px solid ${Cn};
  box-shadow: 2px 2px ${Bt};
  margin-left: 8px;

  @media (max-width: 640px) {
    min-width: 18px;
    height: 18px;
    font-size: 11px;
    line-height: 18px;
    margin-left: 6px;
  }
`,Q2=E.div`
  border: 2px solid ${Cn};
  border-radius: ${Wl};
  height: 460px;
  padding: 0.75rem;
  overflow-y: auto;
  background: ${N2};
  margin-top: 0.75rem;
  box-shadow: 4px 4px ${Bt};

  /* On small screens, try to use more vertical space */
  @media (max-width: 900px) {
    height: 55vh;
  }
  @media (max-width: 640px) {
    /* Use most of the viewport minus headers + input */
    height: calc(100vh - 300px);
    max-height: 70vh;
    box-shadow: 3px 3px ${Bt};
  }
`,V2=E.div`
  max-width: 80%;
  margin: 0.45rem 0;
  padding: 0.55rem 0.7rem;
  border-radius: ${Wl};
  background: ${({$me:l})=>l?tg:pr};
  color: ${({$me:l})=>l?"#fff":cs};
  border: 2px solid ${Cn};
  box-shadow: 4px 4px ${Bt};
  margin-left: ${({$me:l})=>l?"auto":"0"};

  p {
    margin: 0 0 0.18rem 0;
    word-wrap: break-word;
    overflow-wrap: anywhere;
  }

  time {
    font-size: 0.75rem;
    color: ${({$me:l})=>l?"#ddd":jf};
  }

  @media (max-width: 640px) {
    max-width: 88%;
    padding: 0.5rem 0.6rem;
    box-shadow: 3px 3px ${Bt};
  }
`,Z2=E.form`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.75rem;

  @media (max-width: 640px) {
    gap: 0.4rem;
  }
`,J2=E.input`
  flex: 1;
  padding: 0.65rem 0.8rem;
  border-radius: ${Wl};
  border: 2px solid ${Cn};
  font-family: "Sora", sans-serif;
  background: ${pr};
  box-shadow: 3px 3px ${Bt};
  transition: transform 0.04s ease;

  &:focus {
    outline: none;
    transform: translate(-1px, -1px);
  }

  @media (max-width: 640px) {
    padding: 0.6rem 0.7rem;
    font-size: 0.95rem;
  }
`,F0=E.button`
  background: ${({disabled:l})=>l?"#777":tg};
  color: #fff;
  border: 2px solid ${Cn};
  padding: 0.65rem 1.2rem;
  border-radius: ${Wl};
  cursor: ${({disabled:l})=>l?"not-allowed":"pointer"};
  font-family: "Sora", sans-serif;
  box-shadow: 4px 4px ${Bt};
  transition: transform 0.04s ease, background 0.12s ease;

  &:hover {
    background: ${({disabled:l})=>l?"#777":"#333"};
    transform: ${({disabled:l})=>l?"none":"translate(-1px, -1px)"};
  }

  &:active {
    transform: translate(0, 0);
  }

  @media (max-width: 640px) {
    padding: 0.6rem 0.9rem;
    box-shadow: 3px 3px ${Bt};
  }
`,Uu=E.div`
  margin: 1rem 0;
  color: ${jf};
`,lg=E.span`
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-left: 6px;
  border-radius: 999px;
  background: ${({$on:l})=>l?"#2ecc71":"#bbb"};
  border: 2px solid ${Cn};
  box-shadow: 2px 2px ${Bt};

  @media (max-width: 640px) {
    width: 7px;
    height: 7px;
    margin-left: 5px;
  }
`,K2=E.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: ${cs};

  span {
    white-space: nowrap;
    max-width: 420px;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @media (max-width: 640px) {
    gap: 6px;

    span {
      max-width: 60vw;
    }
  }
`,I2=E.div`
  min-height: 24px;
  display: flex;
  align-items: center;
  padding: 4px 2px 0 2px;
`,P2=E.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 10px;
  border: 2px solid ${Cn};
  border-radius: 999px;
  background: ${pr};
  color: #555;
  font-size: 0.9rem;
  box-shadow: 2px 2px ${Bt};

  @media (max-width: 640px) {
    font-size: 0.85rem;
    padding: 3px 9px;
  }
`,F2=E.span`
  display: inline-flex;
  gap: 4px;
`,ku=E.span`
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #999;
  display: inline-block;
  animation: blink 1.2s infinite ease-in-out;

  &:nth-child(2) {
    animation-delay: 0.2s;
  }
  &:nth-child(3) {
    animation-delay: 0.4s;
  }

  @keyframes blink {
    0%,
    80%,
    100% {
      opacity: 0.2;
      transform: translateY(0);
    }
    40% {
      opacity: 1;
      transform: translateY(-1px);
    }
  }
`;E.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 6px 0 2px;
  flex-wrap: wrap;

  @media (max-width: 480px) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
  }
`;E.button`
  background: #f4f4f4;
  border: 2px dashed ${Cn};
  color: ${cs};
  padding: 4px 8px;
  border-radius: 8px;
  cursor: pointer;
  box-shadow: 2px 2px ${Bt};
  transition: transform 0.04s ease;

  &:hover {
    background: #eee;
    transform: translate(-1px, -1px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }

  @media (max-width: 640px) {
    padding: 4px 6px;
    font-size: 0.9rem;
  }
`;E.span`
  color: #777;
  font-size: 0.85rem;

  code {
    background: #f6f6f6;
    border: 1px solid #eee;
    border-radius: 6px;
    padding: 1px 6px;
  }

  @media (max-width: 640px) {
    font-size: 0.8rem;
  }
`;const W2=({ids:l,findPerson:r,lastPreview:s,onlineUsers:c,selectedId:f,onSelect:m,unreadById:g})=>u.jsx(H2,{children:l.map(x=>{const v=r(x),p=f===x,y=s[x],C=c.has(x),z=g[x]??0;return u.jsxs(q2,{$active:p,onClick:()=>m(x),title:C?"Online":"Offline",children:[u.jsx(Y2,{small:!0,children:u.jsx("img",{src:v?.profile_pic||"/default-avatar.png",alt:""})}),u.jsxs(G2,{children:[u.jsxs("strong",{children:[v?`${v.first_name} ${v.last_name}`:`User #${x}`," ",u.jsx(lg,{$on:C})]}),u.jsxs("small",{children:["@",v?.username??x]}),y?.text?u.jsx($2,{children:y.text}):null]}),z>0&&u.jsx(X2,{"aria-label":`${z} unread`,children:z>9?"9+":z})]},x)})}),ew=l=>new Date(l).toLocaleString([],{year:"numeric",month:"short",day:"2-digit",hour:"2-digit",minute:"2-digit"}),tw=({messages:l})=>u.jsx(u.Fragment,{children:l.map((r,s)=>u.jsxs(V2,{$me:r.from==="me",children:[u.jsx("p",{children:r.text}),u.jsx("time",{title:new Date(r.ts).toISOString(),children:ew(r.ts)})]},s))}),nw=({show:l,name:r})=>u.jsx(I2,{"aria-live":"polite","aria-atomic":"true",children:l&&u.jsxs(P2,{children:[u.jsxs("span",{children:[r," is typing"]}),u.jsxs(F2,{children:[u.jsx(ku,{}),u.jsx(ku,{}),u.jsx(ku,{})]})]})}),Go=!1,aw=!1,ot={people:"explore.people",connections:"explore.connections",chats:"explore.chats",me:"explore.me",seq:"explore.seq",unread:"explore.unread"},zo=l=>l==null?"":typeof l=="string"?l:l.Valid?l.String:"",lw=(l,r)=>({id:l,first_name:zo(r?.first_name),last_name:zo(r?.last_name),username:String(r?.username||""),about_me:zo(r?.about_me),profile_pic:zo(r?.profile_pic),tech_stacks:[],experience_level:"junior",interests:[],location:""}),Do=()=>{const l=localStorage.getItem("token");if(!l)throw new Error("Token missing");return{token:l,headers:{Authorization:`Bearer ${l}`,"Content-Type":"application/json"}}},iw=async(l,r)=>{try{const s=await fetch(`/api/users/${l}/profile`,{headers:r});if(!s.ok)return null;const c=await s.json();return lw(l,c)}catch{return null}},rw={async getPeople(){return JSON.parse(localStorage.getItem(ot.people)||"[]")},async getConnections(){return{connections:JSON.parse(localStorage.getItem(ot.connections)||"[]").map(r=>({id:r}))}},async getChats(){return JSON.parse(localStorage.getItem(ot.chats)||"{}")},async putChat(l,r){const s=JSON.parse(localStorage.getItem(ot.chats)||"{}");s[String(l)]=r,localStorage.setItem(ot.chats,JSON.stringify(s))},async getUnread(){return JSON.parse(localStorage.getItem(ot.unread)||"{}")},async putUnread(l){localStorage.setItem(ot.unread,JSON.stringify(l))},async clearUnread(l){const r=await this.getUnread();r[String(l)]&&(r[String(l)]=0,await this.putUnread(r))},async incUnread(l,r=1){const s=await this.getUnread();s[String(l)]=(s[String(l)]||0)+r,await this.putUnread(s)}},ow=[{id:101,first_name:"Ben",last_name:"Kallio",username:"bkallio",about_me:"Backend-leaning generalist who likes clean APIs.",profile_pic:"",tech_stacks:["Go","TypeScript","SQL"],experience_level:"Mid",interests:["Web Development","AI"],location:"Helsinki"},{id:102,first_name:"Maeve",last_name:"Virtanen",username:"maevev",about_me:"Frontend & micro-interactions; performance matters.",profile_pic:"",tech_stacks:["JavaScript","TypeScript","Rust"],experience_level:"Senior",interests:["UI/UX","Web Development"],location:"Espoo"},{id:103,first_name:"Edmond",last_name:"Saar",username:"ed_saar",about_me:"Pipelines and CI/CD automation enjoyer.",profile_pic:"",tech_stacks:["Python","Go","SQL"],experience_level:"Senior",interests:["DevOps","Data Science"],location:"Tampere"},{id:105,first_name:"Sami",last_name:"Korhonen",username:"samicode",about_me:"Distributed systems, security, and bikes.",profile_pic:"",tech_stacks:["Go","Java","SQL"],experience_level:"Senior",interests:["Web Development","AI"],location:"Oulu"},{id:110,first_name:"Helmi",last_name:"Laine",username:"helmi",about_me:"Type-safe design systems nerd.",profile_pic:"",tech_stacks:["TypeScript","Java","PHP"],experience_level:"Mid",interests:["UI/UX","Mobile Apps"],location:"Helsinki"},{id:111,first_name:"Roope",last_name:"Järvi",username:"rjarvi",about_me:"Gameplay networking tinkerer.",profile_pic:"",tech_stacks:["C++","Swift","Rust"],experience_level:"Senior",interests:["Game Development","DevOps"],location:"Turku"},{id:112,first_name:"Anni",last_name:"Miettinen",username:"anni",about_me:"Data viz and dashboards.",profile_pic:"",tech_stacks:["Python","TypeSscript","Ruby"],experience_level:"Mid",interests:["Mobile Apps","Data Science"],location:"Vantaa"}];function Hl(l,r,s,c){const f=[];for(let m=0;m<l;m++){const g=m%2===0?"them":"me",x=r-(l-1-m)*s,v=g==="them"?`(${c}) Ping #${m+1}`:`(${c}) Pong #${m+1}`;f.push({from:g,text:v,ts:x})}return f}function sw(){if(localStorage.getItem(ot.people)||localStorage.setItem(ot.people,JSON.stringify(ow)),localStorage.getItem(ot.connections)||localStorage.setItem(ot.connections,JSON.stringify([105,101,102,110,111,103])),!localStorage.getItem(ot.chats)){const l=Date.now(),r={105:Hl(140,l-5*6e4,3e4,"Sami"),110:Hl(53,l-10*6e4,45e3,"Helmi"),101:Hl(12,l-60*6e4,12e4,"Ben"),102:Hl(7,l-90*6e4,15e4,"Maeve"),103:Hl(2,l-120*6e4,3e5,"Edmond"),111:Hl(1,l-15*6e4,6e4,"Roope")};localStorage.setItem(ot.chats,JSON.stringify(r))}localStorage.getItem(ot.unread)||localStorage.setItem(ot.unread,JSON.stringify({105:2,110:5,101:1})),localStorage.getItem(ot.me)||localStorage.setItem(ot.me,JSON.stringify({id:1,first_name:"Maria",last_name:"Sazhina",username:"msazhina"})),localStorage.getItem(ot.seq)||localStorage.setItem(ot.seq,JSON.stringify(10))}const cw={};function uw(){const[l,r]=S.useState(null),[s,c]=S.useState({}),[f,m]=S.useState([]),[g,x]=S.useState({}),[v,p]=S.useState({}),[y,C]=S.useState(null),[z,Y]=S.useState(new Set),[B,D]=S.useState(""),[H,N]=S.useState({}),[K,Q]=S.useState(""),[ae,G]=S.useState({}),I=S.useRef(null),X=S.useRef(null),Ee=S.useRef(null),re=S.useRef(!1),Te=S.useRef(null),ce=S.useRef({}),fe=S.useRef(null);S.useEffect(()=>{fe.current=l},[l]);const _e=S.useRef(null);S.useEffect(()=>{_e.current=y},[y]);const Se=50,[He,M]=S.useState({}),Z=S.useRef(!1),oe=F=>{const ee=cw?.VITE_WS_BASE;if(ee)return`${ee.replace(/\/$/,"")}/api/ws?token=${encodeURIComponent(F)}`;const be=window.location.protocol==="https:"?"wss":"ws",qe=window.location.host;return`${be}://${qe}/api/ws?token=${encodeURIComponent(F)}`},ne=(F,ee,be)=>{p(qe=>{const Le=qe[F];return!Le||be>=Le.ts?{...qe,[F]:{text:ee,ts:be}}:qe})},w=F=>{const ee=I.current;if(!(!ee||ee.readyState!==WebSocket.OPEN))try{ee.send(JSON.stringify(F))}catch{}},k=()=>{y&&(re.current||(re.current=!0,w({type:"typing",target_id:y})),Ee.current&&window.clearTimeout(Ee.current),Ee.current=window.setTimeout(()=>{re.current=!1,w({type:"stop_typing",target_id:y})},2500))},J=F=>{const ee=F??y;Ee.current&&window.clearTimeout(Ee.current),re.current&&ee&&w({type:"stop_typing",target_id:ee}),re.current=!1};S.useEffect(()=>{X.current&&(Z.current||(X.current.scrollTop=X.current.scrollHeight))},[y,g[y??-1]?.length]),S.useEffect(()=>{const F=Te.current;F&&F!==y&&J(F),Te.current=y,Q("")},[y]),S.useEffect(()=>(sw(),(async()=>{try{const{headers:ee,token:be}=Do(),qe=await fetch("/api/me",{headers:ee});if(qe.status===401){D("Unauthorized. Please log in."),window.location.href="/login";return}if(!qe.ok)throw new Error("Failed to load /api/me");const Le=await qe.json(),Xe=Number(Le?.id??-1);if(!Number.isFinite(Xe)||Xe<=0)throw new Error("Invalid /api/me");r(Xe),fe.current=Xe;const W=await fetch("/api/connections",{headers:ee});if(W.status===401){D("Unauthorized. Please log in."),window.location.href="/login";return}if(!W.ok)throw new Error("Failed to load connections");const $=await W.json(),te=Array.isArray($?.connections)?$.connections.map(st=>Number(st?.id)).filter(Number.isFinite):[];m(te);const je=await Promise.all(te.map(st=>iw(st,ee))),Me={};je.forEach(st=>{st&&(Me[st.id]=st)}),c(Me);const le=await fetch("/api/chats",{headers:ee});if(le.ok){const st=await le.json(),ge=Array.isArray(st?.chats)?st.chats:[],Be={};ge.forEach(xt=>{const It=xt.user_id===Xe?xt.target_id:xt.user_id,Sn=new Date(xt.created_at).getTime();(!Be[It]||Sn>=Be[It].ts)&&(Be[It]={text:xt.message,ts:Sn})}),p(Be)}const Kt=await fetch("/api/online-users",{headers:ee});if(Kt.ok){const st=await Kt.json(),ge=Array.isArray(st?.online_users)?st.online_users:[];Y(new Set(ge))}I.current&&(I.current.close(),I.current=null);const Ht=new WebSocket(oe(be));I.current=Ht,Ht.onmessage=st=>{try{const ge=JSON.parse(st.data);if(ge?.type==="chat"){const Be=Number(ge.user_id),xt=Number(ge.target_id),It=String(ge.content??ge.message??""),Sn=new Date(String(ge.timestamp??new Date().toISOString())).getTime(),ta=fe.current??-9999,qt=Be===ta?xt:Be;if(Be===ta)return;x(wn=>{const ti=[...wn[qt]??[],{from:"them",text:It,ts:Sn}];return{...wn,[qt]:ti}}),ne(qt,It,Sn);const Aa=_e.current;N(wn=>{if(Aa===qt)return wn;const ei=(wn[qt]??0)+1;return{...wn,[qt]:ei}}),G(wn=>({...wn,[Be]:!1}));const gr=ce.current[Be];gr&&(window.clearTimeout(gr),delete ce.current[Be]);return}if(ge?.type==="join"||ge?.type==="leave"){Y(Be=>{const xt=new Set(Be),It=Number(ge.user_id);return ge.type==="join"?xt.add(It):xt.delete(It),xt});return}if(ge?.type==="typing"||ge?.type==="stop_typing"){const Be=Number(ge.user_id),xt=Number(ge.target_id),It=fe.current??-9999;if(xt!==It)return;const Sn=ge.type==="typing";G(qt=>({...qt,[Be]:Sn}));const ta=ce.current[Be];ta&&window.clearTimeout(ta),Sn?ce.current[Be]=window.setTimeout(()=>{G(qt=>({...qt,[Be]:!1})),delete ce.current[Be]},5e3):delete ce.current[Be];return}}catch{}},Ht.onerror=()=>{},Ht.onclose=()=>{I.current=null},!y&&te.length>0&&C(te[0]),D("")}catch(ee){console.warn(ee),D(ee?.message||"Unable to load chat. Please log in again.")}})(),()=>{J(),I.current&&(I.current.close(),I.current=null),Object.values(ce.current).forEach(ee=>window.clearTimeout(ee)),ce.current={}}),[Go]),S.useEffect(()=>{(async()=>{if(!(!y||!l)&&!g[y]){M(ee=>({...ee,[y]:{offset:0,limit:Se,total:0,hasMore:!1,loading:!0}}));try{const{headers:ee}=Do(),be=await fetch(`/api/chats/${y}?limit=1&offset=0`,{headers:ee});if(be.status===401){D("Unauthorized. Please log in."),window.location.href="/login";return}if(be.status===403){D("No connection with this user.");return}if(!be.ok)throw new Error("Failed to load chat meta");const qe=await be.json(),Le=Number(qe?.total_count??0),Xe=Se,W=Math.max(Le-Xe,0),$=await fetch(`/api/chats/${y}?limit=${Xe}&offset=${W}`,{headers:ee});if(!$.ok)throw new Error("Failed to load chat messages");const te=await $.json(),Me=(Array.isArray(te?.messages)?te.messages:[]).slice().sort((le,Kt)=>new Date(le.created_at).getTime()-new Date(Kt.created_at).getTime()).map(le=>({from:le.user_id===l?"me":"them",text:le.message,ts:new Date(le.created_at).getTime()}));x(le=>({...le,[y]:Me})),Me.length&&ne(y,Me[Me.length-1].text,Me[Me.length-1].ts),M(le=>({...le,[y]:{offset:W,limit:Xe,total:Le,hasMore:W>0,loading:!1}}))}catch(ee){console.warn(ee),D(ee?.message||"Unable to load messages"),M(be=>({...be,[y]:{...be[y]||{offset:0,limit:Se,total:0,hasMore:!1},loading:!1}}))}}})()},[y,l,Go,g]);const P=async()=>{if(!y||!l)return;const F=He[y];if(!F||F.loading||!F.hasMore)return;const ee=Math.max(0,F.offset-F.limit);try{M($=>({...$,[y]:{...F,loading:!0}}));const be=X.current,qe=be?be.scrollHeight-be.scrollTop:0;Z.current=!0;let Le=[];if(!Go){const{headers:$}=Do(),te=await fetch(`/api/chats/${y}?limit=${F.limit}&offset=${ee}`,{headers:$});if(!te.ok)throw new Error("Failed to load older messages");const je=await te.json();Le=(Array.isArray(je?.messages)?je.messages:[]).slice().sort((le,Kt)=>new Date(le.created_at).getTime()-new Date(Kt.created_at).getTime()).map(le=>({from:le.user_id===l?"me":"them",text:le.message,ts:new Date(le.created_at).getTime()}))}x($=>{const te=$[y]??[];return{...$,[y]:[...Le,...te]}}),setTimeout(()=>{const $=X.current;$&&($.scrollTop=$.scrollHeight-qe),Z.current=!1},0);const Xe=ee,W=Xe>0;M($=>({...$,[y]:{...F,offset:Xe,hasMore:W,loading:!1}}))}catch(be){console.warn(be),D(be?.message||"Unable to load older messages"),M(qe=>({...qe,[y]:{...F||{offset:0,limit:Se,total:0,hasMore:!1},loading:!1}})),Z.current=!1}},se=S.useMemo(()=>{const F=f.map(ee=>({id:ee,ts:v[ee]?.ts??0}));return F.sort((ee,be)=>be.ts-ee.ts),F.map(ee=>ee.id)},[f,v]),xe=S.useMemo(()=>y?g[y]||[]:[],[g,y]),ue=async F=>{if(!(!y||!F.trim())){J(y);try{const{headers:ee}=Do(),be=Date.now(),qe=[...xe,{from:"me",text:F,ts:be}];x($=>({...$,[y]:qe})),ne(y,F,be),N($=>({...$,[y]:0}));const Le=await fetch(`/api/chats/${y}`,{method:"POST",headers:ee,body:JSON.stringify({message:F})});if(Le.status===401){D("Unauthorized. Please log in."),window.location.href="/login";return}if(!Le.ok){const $=await Le.json().catch(()=>({}));throw new Error($?.error||"Failed to send message")}const W=(await Le.json().catch(()=>null))?.data??null;if(W){const $=new Date(W.created_at).getTime();x(te=>{const Me=[...te[y]||qe];return Me[Me.length-1]={from:"me",text:F,ts:$},{...te,[y]:Me}}),ne(y,F,$)}}catch(ee){console.warn(ee),D(ee?.message||"Could not send message.")}}},Pe=F=>s[F],we=y?Pe(y):void 0,et=we?`${we.first_name} ${we.last_name} (@${we.username})`:"Select a connection…",Ut=y?z.has(y):!1,vt=y!=null?!!ae[y]:!1,it=async F=>{C(F),N(ee=>({...ee,[F]:0}))},Jt=(F,ee)=>{const be=JSON.parse(localStorage.getItem(ot.chats)||"{}");be[String(F)]=ee,localStorage.setItem(ot.chats,JSON.stringify(be))},me=()=>{if(!y)return;G(ee=>({...ee,[y]:!0}));const F=ce.current[y];F&&window.clearTimeout(F),ce.current[y]=window.setTimeout(()=>{G(ee=>({...ee,[y]:!1})),delete ce.current[y]},3e3)},ft=()=>{if(!y)return;G(ee=>({...ee,[y]:!1}));const F=ce.current[y];F&&(window.clearTimeout(F),delete ce.current[y])},V=async()=>{if(!y)return;const F="Test message from partner ✨",ee=Date.now();x(Le=>{const Xe=Le[y]??[];return{...Le,[y]:[...Xe,{from:"them",text:F,ts:ee}]}}),ne(y,F,ee),N(Le=>({...Le,[y]:0}));const be=JSON.parse(localStorage.getItem(ot.chats)||"{}"),qe=Array.isArray(be[String(y)])?be[String(y)]:[];Jt(y,[...qe,{from:"them",text:F,ts:ee}]),await rw.clearUnread(y)},he=async()=>{const F=f.find(Xe=>Xe!==y);if(!F)return;const ee="New message (demo) 💬",be=Date.now();x(Xe=>{const W=Xe[F]??[];return{...Xe,[F]:[...W,{from:"them",text:ee,ts:be}]}}),ne(F,ee,be),N(Xe=>{const W=(Xe[F]??0)+1;return{...Xe,[F]:W}});const qe=JSON.parse(localStorage.getItem(ot.chats)||"{}"),Le=Array.isArray(qe[String(F)])?qe[String(F)]:[];Jt(F,[...Le,{from:"them",text:ee,ts:be}])},Ae=y?!!He[y]?.hasMore:!1,Ge=y?!!He[y]?.loading:!1;return{error:B,sortedConnections:se,findPerson:Pe,selectedChatId:y,selectChat:it,lastPreview:v,onlineUsers:z,unreadById:H,currentChatMessages:xe,chatBoxRef:X,partner:we,partnerLabel:et,partnerOnline:Ut,partnerIsTyping:vt,draft:K,setDraft:Q,sendChat:ue,signalTypingKeystroke:k,stopTypingNow:J,hasMoreMessages:Ae,loadingPage:Ge,loadMore:P,simulateTyping:me,simulateStopTyping:ft,simulateIncomingMessage:V,simulateIncomingToOther:he}}const fw=()=>{const{error:l,sortedConnections:r,findPerson:s,selectedChatId:c,selectChat:f,lastPreview:m,onlineUsers:g,unreadById:x,currentChatMessages:v,chatBoxRef:p,draft:y,setDraft:C,sendChat:z,partner:Y,partnerLabel:B,partnerOnline:D,partnerIsTyping:H,signalTypingKeystroke:N,stopTypingNow:K,hasMoreMessages:Q,loadingPage:ae,loadMore:G}=uw();return u.jsx(M2,{children:u.jsxs(z2,{children:[u.jsxs(D2,{children:[u.jsx("h1",{children:"Chat"}),l&&u.jsx(U2,{children:l})]}),u.jsxs(k2,{children:[u.jsxs(L2,{children:[u.jsx(P0,{children:u.jsx("h2",{children:"Connections"})}),r.length===0?u.jsx(Uu,{children:"No connections yet."}):u.jsx(W2,{ids:r,findPerson:s,lastPreview:m,onlineUsers:g,selectedId:c,onSelect:f,unreadById:x})]}),u.jsxs(B2,{children:[u.jsxs(P0,{children:[u.jsx("h2",{children:"Conversation"}),u.jsxs(K2,{title:Y?D?"Online":"Offline":"",children:[u.jsx(lg,{$on:D}),u.jsx("span",{children:B})]})]}),u.jsx(Q2,{ref:p,children:c?u.jsxs(u.Fragment,{children:[Q&&u.jsx("div",{style:{display:"flex",justifyContent:"center",margin:"6px 0 10px"},children:u.jsx(F0,{type:"button",onClick:G,disabled:ae,children:ae?"Loading…":"Load earlier messages"})}),v.length>0?u.jsx(tw,{messages:v}):u.jsx(Uu,{children:"Say hi 👋"})]}):u.jsx(Uu,{children:"Select a connection to start chatting"})}),u.jsx(nw,{show:H,name:Y?.first_name||"Partner"}),aw,u.jsxs(Z2,{onSubmit:I=>{I.preventDefault();const X=y.trim();X&&(z(X),C(""))},children:[u.jsx(J2,{name:"msg",placeholder:"Type a message…",disabled:!c,value:y,onChange:I=>{C(I.target.value),N()},onBlur:()=>K()}),u.jsx(F0,{type:"submit",disabled:!c,children:"Send"})]})]})]})]})})},Wu={400:{title:"Bad request",subtitle:"The request was malformed or invalid."},401:{title:"Unauthorized",subtitle:"You need to log in to view this page."},403:{title:"Forbidden",subtitle:"You don’t have permission to view this."},404:{title:"Page not found",subtitle:"The link might be broken, or the page may have moved. Let’s get you back on track."},408:{title:"Request timeout",subtitle:"The server took too long to respond."},409:{title:"Conflict",subtitle:"The request conflicts with the server’s state."},422:{title:"Unprocessable entity",subtitle:"The server couldn’t process that request."},429:{title:"Too many requests",subtitle:"You’ve made too many requests. Try again later."},500:{title:"Server error",subtitle:"That’s on us. The server hiccuped. Retry or head somewhere safe."},502:{title:"Bad gateway",subtitle:"An upstream service failed to respond."},503:{title:"Service unavailable",subtitle:"The service is temporarily unavailable."},504:{title:"Gateway timeout",subtitle:"Upstream didn’t respond in time."}},dw=l=>{const r=Math.trunc(l);return Number.isFinite(r)&&Wu[r]?r:r>=400&&r<500?404:(r>=500&&r<600,500)},Lu=()=>{const{isAuthenticated:l}=Pl(),r=Ia(),s=lv(),[c]=Kv(),f=bn(),m=s.code??c.get("code")??(f?.state&&typeof f.state.code=="number"?String(f.state.code):void 0),g=S.useMemo(()=>{if(m==null)return 404;const p=Number(m);return Number.isFinite(p)?dw(p):404},[m]),x=Wu[g]??Wu[500],v=f?.state&&f.state.message||c.get("message")||"";return u.jsx(hw,{children:u.jsxs(pw,{role:"alert","aria-live":"assertive",children:[u.jsx(gw,{"aria-hidden":"true",children:g}),u.jsx(yw,{children:x.title}),u.jsxs(vw,{children:[x.subtitle,v?u.jsxs(u.Fragment,{children:[" ",u.jsxs(xw,{children:["Details: ",String(v)]})]}):null]}),u.jsxs(bw,{children:[u.jsx(W0,{onClick:()=>window.location.reload(),children:"Retry"}),u.jsx(W0,{onClick:()=>r(-1),children:"Go Back"}),u.jsx(at,{to:"/",children:u.jsx(ht,{text:"Home"})}),l?u.jsxs(u.Fragment,{children:[u.jsx(at,{to:"/explore",children:u.jsx(ht,{text:"Explore"})}),u.jsx(at,{to:"/dashboard",children:u.jsx(ht,{text:"Profile"})})]}):u.jsxs(u.Fragment,{children:[u.jsx(at,{to:"/login",children:u.jsx(ht,{text:"Login"})}),u.jsx(at,{to:"/register",children:u.jsx(ht,{text:"Register"})})]})]}),u.jsx(Sw,{children:"Tip: check the URL spelling, then try one of the destinations above."})]})})},mw=tb`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-3px); }
  100% { transform: translateY(0px); }
`,hw=E.section`
  display: grid;
  place-items: center;
  padding: 3rem 1.25rem;
`,pw=E.div`
  width: 100%;
  max-width: 780px;
  background: #fff;
  border: 2px solid #222;
  border-radius: 16px;
  box-shadow: 8px 8px #000;
  padding: 2.25rem 2rem;
  text-align: center;
  font-family: "Sora", sans-serif;
`,gw=E.div`
  font-size: clamp(72px, 18vw, 140px);
  font-weight: 800;
  letter-spacing: 2px;
  line-height: 0.9;
  margin-bottom: 0.25rem;
  background: linear-gradient(135deg, #111, #777);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-shadow: 0 0 0 #000;
  animation: ${mw} 6s ease-in-out infinite;
`,yw=E.h1`
  margin: 0.25rem 0 0.5rem 0;
  font-size: clamp(22px, 3.5vw, 32px);
`,vw=E.p`
  margin: 0 auto 1.25rem;
  max-width: 640px;
  color: #555;
  line-height: 1.6;
  font-size: 1.05rem;
`,xw=E.span`
  color: #666;
`,bw=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: center;
  margin: 1rem 0 0.25rem;

  a {
    text-decoration: none;
  }
`,W0=E.button`
  border: 1px dashed #bbb;
  background: #fafafa;
  color: #333;
  padding: 0.55rem 0.9rem;
  border-radius: 10px;
  cursor: pointer;

  &:hover {
    background: #f2f2f2;
  }
`,Sw=E.p`
  margin-top: 0.75rem;
  color: #777;
  font-size: 0.95rem;
`;function Bu({children:l,allowWhenDemo:r}){const s=bn(),{isAuthenticated:c}=Pl();return r||c?l:u.jsx(fp,{to:"/login",replace:!0,state:{from:s}})}const ww=()=>u.jsx(Xv,{children:u.jsx(tx,{children:u.jsx(bv,{children:u.jsxs(Vt,{element:u.jsx(gb,{}),children:[u.jsx(Vt,{path:"/",element:u.jsx(xb,{})}),u.jsx(Vt,{path:"/about",element:u.jsx(Hb,{})}),u.jsx(Vt,{path:"/login",element:u.jsx(Ab,{})}),u.jsx(Vt,{path:"/register",element:u.jsx(Db,{})}),u.jsx(Vt,{path:"/logout",element:u.jsx(O2,{})}),u.jsx(Vt,{path:"/dashboard",element:u.jsx(Bu,{allowWhenDemo:Zo,children:u.jsx(qS,{})})}),u.jsx(Vt,{path:"/explore",element:u.jsx(Bu,{allowWhenDemo:ir,children:u.jsx(C2,{})})}),u.jsx(Vt,{path:"/chat",element:u.jsx(Bu,{allowWhenDemo:Go,children:u.jsx(fw,{})})}),u.jsx(Vt,{path:"/error",element:u.jsx(Lu,{})}),u.jsx(Vt,{path:"/error/:code",element:u.jsx(Lu,{})}),u.jsx(Vt,{path:"/home",element:u.jsx(fp,{to:"/",replace:!0})}),u.jsx(Vt,{path:"*",element:u.jsx(Lu,{})})]})})})}),ep=document.getElementById("root");if(ep)T1.createRoot(ep).render(u.jsx(Gl.StrictMode,{children:u.jsx(ww,{})}));else{const l=document.createElement("pre");l.textContent='[boot] Missing <div id="root"></div> in index.html',document.body.appendChild(l)}
