(function(){const z=document.createElement("link").relList;if(z&&z.supports&&z.supports("modulepreload"))return;for(const A of document.querySelectorAll('link[rel="modulepreload"]'))h(A);new MutationObserver(A=>{for(const M of A)if(M.type==="childList")for(const V of M.addedNodes)V.tagName==="LINK"&&V.rel==="modulepreload"&&h(V)}).observe(document,{childList:!0,subtree:!0});function _(A){const M={};return A.integrity&&(M.integrity=A.integrity),A.referrerPolicy&&(M.referrerPolicy=A.referrerPolicy),A.crossOrigin==="use-credentials"?M.credentials="include":A.crossOrigin==="anonymous"?M.credentials="omit":M.credentials="same-origin",M}function h(A){if(A.ep)return;A.ep=!0;const M=_(A);fetch(A.href,M)}})();function O0(y){return y&&y.__esModule&&Object.prototype.hasOwnProperty.call(y,"default")?y.default:y}var js={exports:{}},iu={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var r0;function zg(){if(r0)return iu;r0=1;var y=Symbol.for("react.transitional.element"),z=Symbol.for("react.fragment");function _(h,A,M){var V=null;if(M!==void 0&&(V=""+M),A.key!==void 0&&(V=""+A.key),"key"in A){M={};for(var P in A)P!=="key"&&(M[P]=A[P])}else M=A;return A=M.ref,{$$typeof:y,type:h,key:V,ref:A!==void 0?A:null,props:M}}return iu.Fragment=z,iu.jsx=_,iu.jsxs=_,iu}var d0;function Mg(){return d0||(d0=1,js.exports=zg()),js.exports}var f=Mg(),zs={exports:{}},$={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h0;function Cg(){if(h0)return $;h0=1;var y=Symbol.for("react.transitional.element"),z=Symbol.for("react.portal"),_=Symbol.for("react.fragment"),h=Symbol.for("react.strict_mode"),A=Symbol.for("react.profiler"),M=Symbol.for("react.consumer"),V=Symbol.for("react.context"),P=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),R=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),N=Symbol.for("react.activity"),H=Symbol.for("react.view_transition"),mt=Symbol.iterator;function Et(o){return o===null||typeof o!="object"?null:(o=mt&&o[mt]||o["@@iterator"],typeof o=="function"?o:null)}var zt={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,qt={};function Ut(o,T,B){this.props=o,this.context=T,this.refs=qt,this.updater=B||zt}Ut.prototype.isReactComponent={},Ut.prototype.setState=function(o,T){if(typeof o!="object"&&typeof o!="function"&&o!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,o,T,"setState")},Ut.prototype.forceUpdate=function(o){this.updater.enqueueForceUpdate(this,o,"forceUpdate")};function bl(){}bl.prototype=Ut.prototype;function Gt(o,T,B){this.props=o,this.context=T,this.refs=qt,this.updater=B||zt}var Kt=Gt.prototype=new bl;Kt.constructor=Gt,L(Kt,Ut.prototype),Kt.isPureReactComponent=!0;var Rt=Array.isArray;function k(){}var nt={H:null,A:null,T:null,S:null},il=Object.prototype.hasOwnProperty;function Ht(o,T,B){var G=B.ref;return{$$typeof:y,type:o,key:T,ref:G!==void 0?G:null,props:B}}function Vt(o,T){return Ht(o.type,T,o.props)}function E(o){return typeof o=="object"&&o!==null&&o.$$typeof===y}function F(o){var T={"=":"=0",":":"=2"};return"$"+o.replace(/[=:]/g,function(B){return T[B]})}var St=/\/+/g;function _t(o,T){return typeof o=="object"&&o!==null&&o.key!=null?F(""+o.key):T.toString(36)}function j(o){switch(o.status){case"fulfilled":return o.value;case"rejected":throw o.reason;default:switch(typeof o.status=="string"?o.then(k,k):(o.status="pending",o.then(function(T){o.status==="pending"&&(o.status="fulfilled",o.value=T)},function(T){o.status==="pending"&&(o.status="rejected",o.reason=T)})),o.status){case"fulfilled":return o.value;case"rejected":throw o.reason}}throw o}function Q(o,T,B,G,st){var ot=typeof o;(ot==="undefined"||ot==="boolean")&&(o=null);var dt=!1;if(o===null)dt=!0;else switch(ot){case"bigint":case"string":case"number":dt=!0;break;case"object":switch(o.$$typeof){case y:case z:dt=!0;break;case C:return dt=o._init,Q(dt(o._payload),T,B,G,st)}}if(dt)return st=st(o),dt=G===""?"."+_t(o,0):G,Rt(st)?(B="",dt!=null&&(B=dt.replace(St,"$&/")+"/"),Q(st,T,B,"",function(ie){return ie})):st!=null&&(E(st)&&(st=Vt(st,B+(st.key==null||o&&o.key===st.key?"":(""+st.key).replace(St,"$&/")+"/")+dt)),T.push(st)),1;dt=0;var w=G===""?".":G+":";if(Rt(o))for(var J=0;J<o.length;J++)G=o[J],ot=w+_t(G,J),dt+=Q(G,T,B,ot,st);else if(J=Et(o),typeof J=="function")for(o=J.call(o),J=0;!(G=o.next()).done;)G=G.value,ot=w+_t(G,J++),dt+=Q(G,T,B,ot,st);else if(ot==="object"){if(typeof o.then=="function")return Q(j(o),T,B,G,st);throw T=String(o),Error("Objects are not valid as a React child (found: "+(T==="[object Object]"?"object with keys {"+Object.keys(o).join(", ")+"}":T)+"). If you meant to render a collection of children, use an array instead.")}return dt}function Z(o,T,B){if(o==null)return o;var G=[],st=0;return Q(o,G,"","",function(ot){return T.call(B,ot,st++)}),G}function vt(o){if(o._status===-1){var T=o._result,B=T();B.then(function(G){(o._status===0||o._status===-1)&&(o._status=1,o._result=G,B.status===void 0&&(B.status="fulfilled",B.value=G))},function(G){(o._status===0||o._status===-1)&&(o._status=2,o._result=G,B.status===void 0&&(B.status="rejected",B.reason=G))}),o._status===-1&&(o._status=0,o._result=B)}if(o._status===1)return o._result.default;throw o._result}var ft=typeof reportError=="function"?reportError:function(o){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var T=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof o=="object"&&o!==null&&typeof o.message=="string"?String(o.message):String(o),error:o});if(!window.dispatchEvent(T))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",o);return}console.error(o)};function xl(o){var T=nt.T,B={};B.types=T!==null?T.types:null,nt.T=B;try{var G=o(),st=nt.S;st!==null&&st(B,G),typeof G=="object"&&G!==null&&typeof G.then=="function"&&G.then(k,ft)}catch(ot){ft(ot)}finally{T!==null&&B.types!==null&&(T.types=B.types),nt.T=T}}function Yl(o){var T=nt.T;if(T!==null){var B=T.types;B===null?T.types=[o]:B.indexOf(o)===-1&&B.push(o)}else xl(Yl.bind(null,o))}var Y={map:Z,forEach:function(o,T,B){Z(o,function(){T.apply(this,arguments)},B)},count:function(o){var T=0;return Z(o,function(){T++}),T},toArray:function(o){return Z(o,function(T){return T})||[]},only:function(o){if(!E(o))throw Error("React.Children.only expected to receive a single React element child.");return o}};return $.Activity=N,$.Children=Y,$.Component=Ut,$.Fragment=_,$.Profiler=A,$.PureComponent=Gt,$.StrictMode=h,$.Suspense=K,$.ViewTransition=H,$.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=nt,$.__COMPILER_RUNTIME={__proto__:null,c:function(o){return nt.H.useMemoCache(o)}},$.addTransitionType=Yl,$.cache=function(o){return function(){return o.apply(null,arguments)}},$.cacheSignal=function(){return null},$.cloneElement=function(o,T,B){if(o==null)throw Error("The argument must be a React element, but you passed "+o+".");var G=L({},o.props),st=o.key;if(T!=null)for(ot in T.key!==void 0&&(st=""+T.key),T)!il.call(T,ot)||ot==="key"||ot==="__self"||ot==="__source"||ot==="ref"&&T.ref===void 0||(G[ot]=T[ot]);var ot=arguments.length-2;if(ot===1)G.children=B;else if(1<ot){for(var dt=Array(ot),w=0;w<ot;w++)dt[w]=arguments[w+2];G.children=dt}return Ht(o.type,st,G)},$.createContext=function(o){return o={$$typeof:V,_currentValue:o,_currentValue2:o,_threadCount:0,Provider:null,Consumer:null},o.Provider=o,o.Consumer={$$typeof:M,_context:o},o},$.createElement=function(o,T,B){var G,st={},ot=null;if(T!=null)for(G in T.key!==void 0&&(ot=""+T.key),T)il.call(T,G)&&G!=="key"&&G!=="__self"&&G!=="__source"&&(st[G]=T[G]);var dt=arguments.length-2;if(dt===1)st.children=B;else if(1<dt){for(var w=Array(dt),J=0;J<dt;J++)w[J]=arguments[J+2];st.children=w}if(o&&o.defaultProps)for(G in dt=o.defaultProps,dt)st[G]===void 0&&(st[G]=dt[G]);return Ht(o,ot,st)},$.createRef=function(){return{current:null}},$.forwardRef=function(o){return{$$typeof:P,render:o}},$.isValidElement=E,$.lazy=function(o){return{$$typeof:C,_payload:{_status:-1,_result:o},_init:vt}},$.memo=function(o,T){return{$$typeof:R,type:o,compare:T===void 0?null:T}},$.startTransition=xl,$.unstable_useCacheRefresh=function(){return nt.H.useCacheRefresh()},$.use=function(o){return nt.H.use(o)},$.useActionState=function(o,T,B){return nt.H.useActionState(o,T,B)},$.useCallback=function(o,T){return nt.H.useCallback(o,T)},$.useContext=function(o){return nt.H.useContext(o)},$.useDebugValue=function(){},$.useDeferredValue=function(o,T){return nt.H.useDeferredValue(o,T)},$.useEffect=function(o,T){return nt.H.useEffect(o,T)},$.useEffectEvent=function(o){return nt.H.useEffectEvent(o)},$.useId=function(){return nt.H.useId()},$.useImperativeHandle=function(o,T,B){return nt.H.useImperativeHandle(o,T,B)},$.useInsertionEffect=function(o,T){return nt.H.useInsertionEffect(o,T)},$.useLayoutEffect=function(o,T){return nt.H.useLayoutEffect(o,T)},$.useMemo=function(o,T){return nt.H.useMemo(o,T)},$.useOptimistic=function(o,T){return nt.H.useOptimistic(o,T)},$.useReducer=function(o,T,B){return nt.H.useReducer(o,T,B)},$.useRef=function(o){return nt.H.useRef(o)},$.useState=function(o){return nt.H.useState(o)},$.useSyncExternalStore=function(o,T,B){return nt.H.useSyncExternalStore(o,T,B)},$.useTransition=function(){return nt.H.useTransition()},$.version="19.3.1",$}var m0;function qs(){return m0||(m0=1,zs.exports=Cg()),zs.exports}var tt=qs();const Dg=O0(tt);var Ms={exports:{}},cu={},Cs={exports:{}},Ds={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g0;function Ug(){return g0||(g0=1,(function(y){function z(j,Q){var Z=j.length;j.push(Q);t:for(;0<Z;){var vt=Z-1>>>1,ft=j[vt];if(0<A(ft,Q))j[vt]=Q,j[Z]=ft,Z=vt;else break t}}function _(j){return j.length===0?null:j[0]}function h(j){if(j.length===0)return null;var Q=j[0],Z=j.pop();if(Z!==Q){j[0]=Z;t:for(var vt=0,ft=j.length,xl=ft>>>1;vt<xl;){var Yl=2*(vt+1)-1,Y=j[Yl],o=Yl+1,T=j[o];if(0>A(Y,Z))o<ft&&0>A(T,Y)?(j[vt]=T,j[o]=Z,vt=o):(j[vt]=Y,j[Yl]=Z,vt=Yl);else if(o<ft&&0>A(T,Z))j[vt]=T,j[o]=Z,vt=o;else break t}}return Q}function A(j,Q){var Z=j.sortIndex-Q.sortIndex;return Z!==0?Z:j.id-Q.id}if(y.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var M=performance;y.unstable_now=function(){return M.now()}}else{var V=Date,P=V.now();y.unstable_now=function(){return V.now()-P}}var K=[],R=[],C=1,N=null,H=3,mt=!1,Et=!1,zt=!1,L=!1,qt=typeof setTimeout=="function"?setTimeout:null,Ut=typeof clearTimeout=="function"?clearTimeout:null,bl=typeof setImmediate!="undefined"?setImmediate:null;function Gt(j){for(var Q=_(R);Q!==null;){if(Q.callback===null)h(R);else if(Q.startTime<=j)h(R),Q.sortIndex=Q.expirationTime,z(K,Q);else break;Q=_(R)}}function Kt(j){if(zt=!1,Gt(j),!Et)if(_(K)!==null)Et=!0,Rt||(Rt=!0,E());else{var Q=_(R);Q!==null&&_t(Kt,Q.startTime-j)}}var Rt=!1,k=-1,nt=5,il=-1;function Ht(){return L?!0:!(y.unstable_now()-il<nt)}function Vt(){if(L=!1,Rt){var j=y.unstable_now();il=j;var Q=!0;try{t:{Et=!1,zt&&(zt=!1,Ut(k),k=-1),mt=!0;var Z=H;try{l:{for(Gt(j),N=_(K);N!==null&&!(N.expirationTime>j&&Ht());){var vt=N.callback;if(typeof vt=="function"){N.callback=null,H=N.priorityLevel;var ft=vt(N.expirationTime<=j);if(j=y.unstable_now(),typeof ft=="function"){N.callback=ft,Gt(j),Q=!0;break l}N===_(K)&&h(K),Gt(j)}else h(K);N=_(K)}if(N!==null)Q=!0;else{var xl=_(R);xl!==null&&_t(Kt,xl.startTime-j),Q=!1}}break t}finally{N=null,H=Z,mt=!1}Q=void 0}}finally{Q?E():Rt=!1}}}var E;if(typeof bl=="function")E=function(){bl(Vt)};else if(typeof MessageChannel!="undefined"){var F=new MessageChannel,St=F.port2;F.port1.onmessage=Vt,E=function(){St.postMessage(null)}}else E=function(){qt(Vt,0)};function _t(j,Q){k=qt(function(){j(y.unstable_now())},Q)}y.unstable_IdlePriority=5,y.unstable_ImmediatePriority=1,y.unstable_LowPriority=4,y.unstable_NormalPriority=3,y.unstable_Profiling=null,y.unstable_UserBlockingPriority=2,y.unstable_cancelCallback=function(j){j.callback=null},y.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):nt=0<j?Math.floor(1e3/j):5},y.unstable_getCurrentPriorityLevel=function(){return H},y.unstable_next=function(j){switch(H){case 1:case 2:case 3:var Q=3;break;default:Q=H}var Z=H;H=Q;try{return j()}finally{H=Z}},y.unstable_requestPaint=function(){L=!0},y.unstable_runWithPriority=function(j,Q){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var Z=H;H=j;try{return Q()}finally{H=Z}},y.unstable_scheduleCallback=function(j,Q,Z){var vt=y.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?vt+Z:vt):Z=vt,j){case 1:var ft=-1;break;case 2:ft=250;break;case 5:ft=1073741823;break;case 4:ft=1e4;break;default:ft=5e3}return ft=Z+ft,j={id:C++,callback:Q,priorityLevel:j,startTime:Z,expirationTime:ft,sortIndex:-1},Z>vt?(j.sortIndex=Z,z(R,j),_(K)===null&&j===_(R)&&(zt?(Ut(k),k=-1):zt=!0,_t(Kt,Z-vt))):(j.sortIndex=ft,z(K,j),Et||mt||(Et=!0,Rt||(Rt=!0,E()))),j},y.unstable_shouldYield=Ht,y.unstable_wrapCallback=function(j){var Q=H;return function(){var Z=H;H=Q;try{return j.apply(this,arguments)}finally{H=Z}}}})(Ds)),Ds}var v0;function Rg(){return v0||(v0=1,Cs.exports=Ug()),Cs.exports}var Us={exports:{}},ul={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y0;function Hg(){if(y0)return ul;y0=1;var y=qs();function z(C){var N="https://react.dev/errors/"+C;if(1<arguments.length){N+="?args[]="+encodeURIComponent(arguments[1]);for(var H=2;H<arguments.length;H++)N+="&args[]="+encodeURIComponent(arguments[H])}return"Minified React error #"+C+"; visit "+N+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function _(){}var h={d:{f:_,r:function(){throw Error(z(522))},D:_,C:_,L:_,m:_,X:_,S:_,M:_},p:0,findDOMNode:null},A=Symbol.for("react.portal"),M=Symbol.for("react.recoverable"),V=Symbol.for("react.optimistic_key");function P(C,N,H){var mt=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:A,key:mt==null?null:mt===V?V:""+mt,children:C,containerInfo:N,implementation:H}}var K=y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function R(C,N){if(C==="font")return"";if(typeof N=="string")return N==="use-credentials"?N:""}return ul.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=h,ul.browser=function(C){return{$$typeof:M,_reason:C}},ul.createPortal=function(C,N){var H=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!N||N.nodeType!==1&&N.nodeType!==9&&N.nodeType!==11)throw Error(z(299));return P(C,N,null,H)},ul.flushSync=function(C){var N=K.T,H=h.p;try{if(K.T=null,h.p=2,C)return C()}finally{K.T=N,h.p=H,h.d.f()}},ul.preconnect=function(C,N){typeof C=="string"&&(N?(N=N.crossOrigin,N=typeof N=="string"?N==="use-credentials"?N:"":void 0):N=null,h.d.C(C,N))},ul.prefetchDNS=function(C){typeof C=="string"&&h.d.D(C)},ul.preinit=function(C,N){if(typeof C=="string"&&N&&typeof N.as=="string"){var H=N.as,mt=R(H,N.crossOrigin),Et=typeof N.integrity=="string"?N.integrity:void 0,zt=typeof N.fetchPriority=="string"?N.fetchPriority:void 0;H==="style"?h.d.S(C,typeof N.precedence=="string"?N.precedence:void 0,{crossOrigin:mt,integrity:Et,fetchPriority:zt}):H==="script"&&h.d.X(C,{crossOrigin:mt,integrity:Et,fetchPriority:zt,nonce:typeof N.nonce=="string"?N.nonce:void 0})}},ul.preinitModule=function(C,N){if(typeof C=="string")if(typeof N=="object"&&N!==null){if(N.as==null||N.as==="script"){var H=R(N.as,N.crossOrigin);h.d.M(C,{crossOrigin:H,integrity:typeof N.integrity=="string"?N.integrity:void 0,nonce:typeof N.nonce=="string"?N.nonce:void 0,fetchPriority:typeof N.fetchPriority=="string"?N.fetchPriority:void 0})}}else N==null&&h.d.M(C)},ul.preload=function(C,N){if(typeof C=="string"&&typeof N=="object"&&N!==null&&typeof N.as=="string"){var H=N.as,mt=R(H,N.crossOrigin);h.d.L(C,H,{crossOrigin:mt,integrity:typeof N.integrity=="string"?N.integrity:void 0,nonce:typeof N.nonce=="string"?N.nonce:void 0,type:typeof N.type=="string"?N.type:void 0,fetchPriority:typeof N.fetchPriority=="string"?N.fetchPriority:void 0,referrerPolicy:typeof N.referrerPolicy=="string"?N.referrerPolicy:void 0,imageSrcSet:typeof N.imageSrcSet=="string"?N.imageSrcSet:void 0,imageSizes:typeof N.imageSizes=="string"?N.imageSizes:void 0,media:typeof N.media=="string"?N.media:void 0})}},ul.preloadModule=function(C,N){if(typeof C=="string")if(N){var H=R(N.as,N.crossOrigin);h.d.m(C,{as:typeof N.as=="string"&&N.as!=="script"?N.as:void 0,crossOrigin:H,integrity:typeof N.integrity=="string"?N.integrity:void 0,nonce:typeof N.nonce=="string"?N.nonce:void 0,fetchPriority:typeof N.fetchPriority=="string"?N.fetchPriority:void 0})}else h.d.m(C)},ul.requestFormReset=function(C){h.d.r(C)},ul.unstable_batchedUpdates=function(C,N){return C(N)},ul.useFormState=function(C,N,H){return K.H.useFormState(C,N,H)},ul.useFormStatus=function(){return K.H.useHostTransitionStatus()},ul.version="19.3.1",ul}var b0;function Bg(){if(b0)return Us.exports;b0=1;function y(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y)}catch(z){console.error(z)}}return y(),Us.exports=Hg(),Us.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x0;function wg(){if(x0)return cu;x0=1;var y=Rg(),z=qs(),_=Bg();function h(t){var l="https://react.dev/errors/"+t;if(1<arguments.length){l+="?args[]="+encodeURIComponent(arguments[1]);for(var e=2;e<arguments.length;e++)l+="&args[]="+encodeURIComponent(arguments[e])}return"Minified React error #"+t+"; visit "+l+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function A(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function M(t){for(var l=t,e=l;e&&!e.alternate;)l=e,(l.flags&4098)!==0&&(t=l.return),e=l.return;for(;l.return;)l=l.return;return l.tag===3?t:null}function V(t){if(t.tag===13){var l=t.memoizedState;if(l===null&&(t=t.alternate,t!==null&&(l=t.memoizedState)),l!==null)return l.dehydrated}return null}function P(t){if(t.tag===31){var l=t.memoizedState;if(l===null&&(t=t.alternate,t!==null&&(l=t.memoizedState)),l!==null)return l.dehydrated}return null}function K(t){if(M(t)!==t)throw Error(h(188))}function R(t){var l=t.alternate;if(!l){if(l=M(t),l===null)throw Error(h(188));return l!==t?null:t}for(var e=t,a=l;;){var n=e.return;if(n===null)break;var u=n.alternate;if(u===null){if(a=n.return,a!==null){e=a;continue}break}if(n.child===u.child){for(u=n.child;u;){if(u===e)return K(n),t;if(u===a)return K(n),l;u=u.sibling}throw Error(h(188))}if(e.return!==a.return)e=n,a=u;else{for(var i=!1,c=n.child;c;){if(c===e){i=!0,e=n,a=u;break}if(c===a){i=!0,a=n,e=u;break}c=c.sibling}if(!i){for(c=u.child;c;){if(c===e){i=!0,e=u,a=n;break}if(c===a){i=!0,a=u,e=n;break}c=c.sibling}if(!i)throw Error(h(189))}}if(e.alternate!==a)throw Error(h(190))}if(e.tag!==3)throw Error(h(188));return e.stateNode.current===e?t:l}function C(t){var l=t.tag;if(l===5||l===26||l===27||l===6)return t;for(t=t.child;t!==null;){if(l=C(t),l!==null)return l;t=t.sibling}return null}function N(t,l,e,a,n,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&e(t,a,n,u)||(t.tag!==22||t.memoizedState===null)&&(l||t.tag!==5&&t.tag!==27)&&N(t.child,l,e,a,n,u))return!0;t=t.sibling}return!1}function H(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function mt(t){var l=!1;for(t=t.return;t!==null&&(t.tag===4&&(l=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return l}function Et(t){var l=[null,null],e=H(t);return e===null||zt(l,t,e.child,{foundSelf:!1}),l}function zt(t,l,e,a){for(;e!==null;){if(e===l)a.foundSelf=!0;else if(e.tag===5||e.tag===27||e.tag===6){if(a.foundSelf)return t[1]=e,!0;t[0]=e}else if((e.tag!==22||e.memoizedState===null)&&zt(t,l,e.child,a))return!0;e=e.sibling}return!1}function L(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(h(559))}}var qt=null,Ut=null;function bl(t,l,e){return t===e?!0:t===l?(qt=t,!0):!1}function Gt(t,l,e){return t===e?(Ut=t,!1):t===l?(Ut!==null&&(qt=t),!0):!1}function Kt(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function Rt(t,l,e){for(var a=0,n=t;n;n=e(n))a++;n=0;for(var u=l;u;u=e(u))n++;for(;0<a-n;)t=e(t),a--;for(;0<n-a;)l=e(l),n--;for(;a--;){if(t===l||l!==null&&t===l.alternate)return t;t=e(t),l=e(l)}return null}var k=Object.assign,nt=Symbol.for("react.element"),il=Symbol.for("react.transitional.element"),Ht=Symbol.for("react.portal"),Vt=Symbol.for("react.fragment"),E=Symbol.for("react.strict_mode"),F=Symbol.for("react.profiler"),St=Symbol.for("react.consumer"),_t=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),vt=Symbol.for("react.memo"),ft=Symbol.for("react.lazy"),xl=Symbol.for("react.activity"),Yl=Symbol.for("react.legacy_hidden"),Y=Symbol.for("react.memo_cache_sentinel"),o=Symbol.for("react.view_transition"),T=Symbol.for("react.recoverable"),B=Symbol.iterator;function G(t){return t===null||typeof t!="object"?null:(t=B&&t[B]||t["@@iterator"],typeof t=="function"?t:null)}var st=Symbol.for("react.client.reference");function ot(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===st?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Vt:return"Fragment";case F:return"Profiler";case E:return"StrictMode";case Q:return"Suspense";case Z:return"SuspenseList";case xl:return"Activity";case o:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case Ht:return"Portal";case _t:return t.displayName||"Context";case St:return(t._context.displayName||"Context")+".Consumer";case j:var l=t.render;return t=t.displayName,t||(t=l.displayName||l.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case vt:return l=t.displayName||null,l!==null?l:ot(t.type)||"Memo";case ft:l=t._payload,t=t._init;try{return ot(t(l))}catch(e){}}return null}var dt=Array.isArray,w=z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,J=_.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ie={pending:!1,data:null,method:null,action:null},Ki=[],Na=-1;function Jl(t){return{current:t}}function It(t){0>Na||(t.current=Ki[Na],Ki[Na]=null,Na--)}function At(t,l){Na++,Ki[Na]=t.current,t.current=l}var $l=Jl(null),dn=Jl(null),pe=Jl(null),ru=Jl(null);function du(t,l){switch(At(pe,l),At(dn,t),At($l,null),l.nodeType){case 9:case 11:t=(t=l.documentElement)&&(t=t.namespaceURI)?Nh(t):0;break;default:if(t=l.tagName,l=l.namespaceURI)l=Nh(l),t=Sh(l,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}It($l),At($l,t)}function Sa(){It($l),It(dn),It(pe)}function Ji(t){var l=t.memoizedState;l!==null&&(sn._currentValue=l.memoizedState,At(ru,t)),l=$l.current;var e=Sh(l,t.type);l!==e&&(At(dn,t),At($l,e))}function hu(t){dn.current===t&&(It($l),It(dn)),ru.current===t&&(It(ru),sn._currentValue=ie)}var $i,Ys;function Te(t){if($i===void 0)try{throw Error()}catch(e){var l=e.stack.trim().match(/\n( *(at )?)/);$i=l&&l[1]||"",Ys=-1<e.stack.indexOf(`
    at`)?" (<anonymous>)":-1<e.stack.indexOf("@")?"@unknown:0:0":""}return`
`+$i+t+Ys}var Fi=!1;function ki(t,l){if(!t||Fi)return"";Fi=!0;var e=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(l){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(O){var d=O}Reflect.construct(t,[],p)}else{try{p.call()}catch(O){d=O}p=!1;try{var b=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new t}finally{p&&(b!==void 0?Object.defineProperty(t.prototype,"props",b):delete t.prototype.props)}}}else{try{throw Error()}catch(O){d=O}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(O){if(O&&d&&typeof O.stack=="string")return[O.stack,d.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=a.DetermineComponentFrameRoot(),i=u[0],c=u[1];if(i&&c){var s=i.split(`
`),g=c.split(`
`);for(n=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;n<g.length&&!g[n].includes("DetermineComponentFrameRoot");)n++;if(a===s.length||n===g.length)for(a=s.length-1,n=g.length-1;1<=a&&0<=n&&s[a]!==g[n];)n--;for(;1<=a&&0<=n;a--,n--)if(s[a]!==g[n]){if(a!==1||n!==1)do if(a--,n--,0>n||s[a]!==g[n]){var x=`
`+s[a].replace(" at new "," at ");return t.displayName&&x.includes("<anonymous>")&&(x=x.replace("<anonymous>",t.displayName)),x}while(1<=a&&0<=n);break}}}finally{Fi=!1,Error.prepareStackTrace=e}return(e=t?t.displayName||t.name:"")?Te(e):""}function U0(t,l){switch(t.tag){case 26:case 27:case 5:return Te(t.type);case 16:return Te("Lazy");case 13:return t.child!==l&&l!==null?Te("Suspense Fallback"):Te("Suspense");case 19:return Te("SuspenseList");case 0:case 15:return ki(t.type,!1);case 11:return ki(t.type.render,!1);case 1:return ki(t.type,!0);case 31:return Te("Activity");case 30:return Te("ViewTransition");default:return""}}function Vs(t){try{var l="",e=null;do l+=U0(t,e),e=t,t=t.return;while(t);return l}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Wi=Object.prototype.hasOwnProperty,Ii=y.unstable_scheduleCallback,Pi=y.unstable_cancelCallback,R0=y.unstable_shouldYield,H0=y.unstable_requestPaint,Nl=y.unstable_now,B0=y.unstable_getCurrentPriorityLevel,Ls=y.unstable_ImmediatePriority,Qs=y.unstable_UserBlockingPriority,mu=y.unstable_NormalPriority,w0=y.unstable_LowPriority,Xs=y.unstable_IdlePriority,q0=y.log,G0=y.unstable_setDisableYieldValue,hn=null,Sl=null;function Ee(t){if(typeof q0=="function"&&G0(t),Sl&&typeof Sl.setStrictMode=="function")try{Sl.setStrictMode(hn,t)}catch(l){}}var pl=Math.clz32?Math.clz32:L0,Y0=Math.log,V0=Math.LN2;function L0(t){return t>>>=0,t===0?32:31-(Y0(t)/V0|0)|0}var gu=256,vu=262144,yu=4194304;function We(t){var l=t&42;if(l!==0)return l;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function bu(t,l,e){var a=t.pendingLanes;if(a===0)return 0;var n=0,u=t.suspendedLanes,i=t.pingedLanes;t=t.warmLanes;var c=a&134217727;return c!==0?(a=c&~u,a!==0?n=We(a):(i&=c,i!==0?n=We(i):e||(e=c&~t,e!==0&&(n=We(e))))):(c=a&~u,c!==0?n=We(c):i!==0?n=We(i):e||(e=a&~t,e!==0&&(n=We(e)))),n===0?0:l!==0&&l!==n&&(l&u)===0&&(u=n&-n,e=l&-l,u>=e||u===32&&(e&4194048)!==0)?l:n}function mn(t,l){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&l)===0}function Zs(t,l){(l&8)!==0&&(l|=l&32);var e=t.entangledLanes;if(e!==0)for(t=t.entanglements,e&=l;0<e;){var a=31-pl(e),n=1<<a;l|=t[a],e&=~n}return l}function Q0(t,l){switch(t){case 1:case 2:case 4:case 8:case 64:return l+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return l+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ks(){var t=yu;return yu<<=1,(yu&62914560)===0&&(yu=4194304),t}function tc(t){for(var l=[],e=0;31>e;e++)l.push(t);return l}function gn(t,l){t.pendingLanes|=l,l!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function X0(t,l,e,a,n,u){var i=t.pendingLanes;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=e,t.entangledLanes&=e,t.errorRecoveryDisabledLanes&=e,t.shellSuspendCounter=0;var c=t.entanglements,s=t.expirationTimes,g=t.hiddenUpdates;for(e=i&~e;0<e;){var x=31-pl(e),p=1<<x;c[x]=0,s[x]=-1;var d=g[x];if(d!==null)for(g[x]=null,x=0;x<d.length;x++){var b=d[x];b!==null&&(b.lane&=-536870913)}e&=~p}a!==0&&Js(t,a,0),u!==0&&n===0&&t.tag!==0&&(t.suspendedLanes|=u&~(i&~l))}function Js(t,l,e){t.pendingLanes|=l,t.suspendedLanes&=~l;var a=31-pl(l);t.entangledLanes|=l,t.entanglements[a]=t.entanglements[a]|1073741824|e&261930}function $s(t,l){var e=t.entangledLanes|=l;for(t=t.entanglements;e;){var a=31-pl(e),n=1<<a;n&l|t[a]&l&&(t[a]|=l),e&=~n}}function Fs(t,l){var e=l&-l;return e=(e&42)!==0?1:lc(e),(e&(t.suspendedLanes|l))!==0?0:e}function lc(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ec(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function ks(){var t=J.p;return t!==0?t:(t=window.event,t===void 0?32:n0(t.type))}function Ws(t,l){var e=J.p;try{return J.p=t,l()}finally{J.p=e}}var ce=Math.random().toString(36).slice(2),Pt="__reactFiber$"+ce,dl="__reactProps$"+ce,pa="__reactContainer$"+ce,Is="__reactEvents$"+ce,Z0="__reactListeners$"+ce,K0="__reactHandles$"+ce,Ps="__reactResources$"+ce,vn="__reactMarker$"+ce,xu="__reactLoad$"+ce;function Nu(t){delete t[Pt],delete t[dl],delete t[Z0],delete t[K0]}function Ie(t){var l;if(l=t[Pt])return l;for(var e=t.parentNode;e;){if(l=e[pa]||e[Pt]){if(e=l.alternate,l.child!==null||e!==null&&e.child!==null)for(t=qh(t);t!==null;){if(e=t[Pt])return e;t=qh(t)}return l}t=e,e=t.parentNode}return null}function Ta(t){if(t=t[Pt]||t[pa]){var l=t.tag;if(l===5||l===6||l===13||l===31||l===26||l===27||l===3)return t}return null}function yn(t){var l=t.tag;if(l===5||l===26||l===27||l===6)return t.stateNode;throw Error(h(33))}function Ea(t){var l=t[Ps];return l||(l=t[Ps]={hoistableStyles:new Map,hoistableScripts:new Map}),l}function $t(t){t[vn]=!0}function to(t){t[xu]=void 0}var lo=new Set,eo={};function Pe(t,l){_a(t,l),_a(t+"Capture",l)}function _a(t,l){for(eo[t]=l,t=0;t<l.length;t++)lo.add(l[t])}var J0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ao={},no={};function $0(t){return Wi.call(no,t)?!0:Wi.call(ao,t)?!1:J0.test(t)?no[t]=!0:(ao[t]=!0,!1)}var rt=!1;function uo(){var t=rt;return rt=!1,t}function Su(t,l,e){if($0(l))if(e===null)t.removeAttribute(l);else{switch(typeof e){case"undefined":case"function":case"symbol":t.removeAttribute(l);return;case"boolean":var a=l.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){t.removeAttribute(l);return}}t.setAttribute(l,e)}}function pu(t,l,e){if(e===null)t.removeAttribute(l);else{switch(typeof e){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(l);return}t.setAttribute(l,e)}}function fe(t,l,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttributeNS(l,e,a)}}function Tl(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function io(t){var l=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(l==="checkbox"||l==="radio")}function F0(t,l,e){var a=Object.getOwnPropertyDescriptor(t.constructor.prototype,l);if(!t.hasOwnProperty(l)&&typeof a!="undefined"&&typeof a.get=="function"&&typeof a.set=="function"){var n=a.get,u=a.set;return Object.defineProperty(t,l,{configurable:!0,get:function(){return n.call(this)},set:function(i){e=""+i,u.call(this,i)}}),Object.defineProperty(t,l,{enumerable:a.enumerable}),{getValue:function(){return e},setValue:function(i){e=""+i},stopTracking:function(){t._valueTracker=null,delete t[l]}}}}function ac(t){if(!t._valueTracker){var l=io(t)?"checked":"value";t._valueTracker=F0(t,l,""+t[l])}}function co(t){if(!t)return!1;var l=t._valueTracker;if(!l)return!0;var e=l.getValue(),a="";return t&&(a=io(t)?t.checked?"true":"false":t.value),t=a,t!==e?(l.setValue(t),!0):!1}var k0=/[\n"\\]/g;function Cl(t){return t.replace(k0,function(l){return"\\"+l.charCodeAt(0).toString(16)+" "})}function nc(t,l,e,a,n,u,i,c){t.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?t.type=i:t.removeAttribute("type"),l!=null?i==="number"?(l===0&&t.value===""||t.value!=l)&&(t.value=""+Tl(l)):t.value!==""+Tl(l)&&(t.value=""+Tl(l)):i!=="submit"&&i!=="reset"||t.removeAttribute("value"),l!=null?i==="number"&&t.value==l?uc(t,Tl(t.value)):uc(t,Tl(l)):e!=null?uc(t,Tl(e)):a!=null&&t.removeAttribute("value"),n==null&&u!=null&&(t.defaultChecked=!!u),n!=null&&(t.checked=n&&typeof n!="function"&&typeof n!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.name=""+Tl(c):t.removeAttribute("name")}function fo(t,l,e,a,n,u,i,c){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),l!=null||e!=null){if(!(u!=="submit"&&u!=="reset"||l!=null)){ac(t);return}e=e!=null?""+Tl(e):"",l=l!=null?""+Tl(l):e,c||l===t.value||(t.value=l),t.defaultValue=l}a=a!=null?a:n,a=typeof a!="function"&&typeof a!="symbol"&&!!a,t.checked=c?t.checked:!!a,t.defaultChecked=!!a,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.name=i),ac(t)}function uc(t,l){t.defaultValue!==""+l&&(t.defaultValue=""+l)}function Aa(t,l,e,a){if(t=t.options,l){l={};for(var n=0;n<e.length;n++)l["$"+e[n]]=!0;for(e=0;e<t.length;e++)n=l.hasOwnProperty("$"+t[e].value),t[e].selected!==n&&(t[e].selected=n),n&&a&&(t[e].defaultSelected=!0)}else{for(e=""+Tl(e),l=null,n=0;n<t.length;n++){if(t[n].value===e){t[n].selected=!0,a&&(t[n].defaultSelected=!0);return}l!==null||t[n].disabled||(l=t[n])}l!==null&&(l.selected=!0)}}function so(t,l,e){if(l!=null&&(l=""+Tl(l),l!==t.value&&(t.value=l),e==null)){t.defaultValue!==l&&(t.defaultValue=l);return}t.defaultValue=e!=null?""+Tl(e):""}function oo(t,l,e,a){if(l==null){if(a!=null){if(e!=null)throw Error(h(92));if(dt(a)){if(1<a.length)throw Error(h(93));a=a[0]}e=a}e==null&&(e=""),l=e}e=Tl(l),t.defaultValue=e,a=t.textContent,a===e&&a!==""&&a!==null&&(t.value=a),ac(t)}function Oa(t,l){if(l){var e=t.firstChild;if(e&&e===t.lastChild&&e.nodeType===3){e.nodeValue=l;return}}t.textContent=l}var W0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ro(t,l,e){var a=l.indexOf("--")===0;e==null||typeof e=="boolean"||e===""?a?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="":a?t.setProperty(l,e):typeof e!="number"||e===0||W0.has(l)?l==="float"?t.cssFloat=e:t[l]=(""+e).trim():t[l]=e+"px"}function ho(t,l,e){if(l!=null&&typeof l!="object")throw Error(h(62));if(t=t.style,e!=null){for(var a in e)!e.hasOwnProperty(a)||l!=null&&l.hasOwnProperty(a)||(a.indexOf("--")===0?t.setProperty(a,""):a==="float"?t.cssFloat="":t[a]="",rt=!0);for(var n in l)a=l[n],l.hasOwnProperty(n)&&e[n]!==a&&(ro(t,n,a),rt=!0)}else for(var u in l)l.hasOwnProperty(u)&&ro(t,u,l[u])}function ic(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var I0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),P0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Tu(t){return P0.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fl(){}var cc=null;function fc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ja=null,za=null;function mo(t){var l=Ta(t);if(l&&(t=l.stateNode)){var e=t[dl]||null;t:switch(t=l.stateNode,l.type){case"input":if(nc(t,e.value,e.defaultValue,e.defaultValue,e.checked,e.defaultChecked,e.type,e.name),l=e.name,e.type==="radio"&&l!=null){for(e=t;e.parentNode;)e=e.parentNode;for(e=e.querySelectorAll('input[name="'+Cl(""+l)+'"][type="radio"]'),l=0;l<e.length;l++){var a=e[l];if(a!==t&&a.form===t.form){var n=a[dl]||null;if(!n)throw Error(h(90));nc(a,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(l=0;l<e.length;l++)a=e[l],a.form===t.form&&co(a)}break t;case"textarea":so(t,e.value,e.defaultValue);break t;case"select":l=e.value,l!=null&&Aa(t,!!e.multiple,l,!1)}}}var sc=!1;function go(t,l,e){if(sc)return t(l,e);sc=!0;try{var a=t(l);return a}finally{if(sc=!1,(ja!==null||za!==null)&&(Ti(),ja&&(l=ja,t=za,za=ja=null,mo(l),t)))for(l=0;l<t.length;l++)mo(t[l])}}function bn(t,l){var e=t.stateNode;if(e===null)return null;var a=e[dl]||null;if(a===null)return null;e=a[l];t:switch(l){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break t;default:t=!1}if(t)return null;if(e&&typeof e!="function")throw Error(h(231,l,typeof e));return e}var se=!(typeof window=="undefined"||typeof window.document=="undefined"||typeof window.document.createElement=="undefined"),oc=!1;if(se)try{var xn={};Object.defineProperty(xn,"passive",{get:function(){oc=!0}}),window.addEventListener("test",xn,xn),window.removeEventListener("test",xn,xn)}catch(t){oc=!1}var _e=null,rc=null,Eu=null;function vo(){if(Eu)return Eu;var t,l=rc,e=l.length,a,n="value"in _e?_e.value:_e.textContent,u=n.length;for(t=0;t<e&&l[t]===n[t];t++);var i=e-t;for(a=1;a<=i&&l[e-a]===n[u-a];a++);return Eu=n.slice(t,1<a?1-a:void 0)}function _u(t){var l=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&l===13&&(t=13)):t=l,t===10&&(t=13),32<=t||t===13?t:0}function Au(){return!0}function yo(){return!1}function fl(t){function l(e,a,n,u,i){this._reactName=e,this._targetInst=n,this.type=a,this.nativeEvent=u,this.target=i,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(e=t[c],this[c]=e?e(u):u[c]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Au:yo,this.isPropagationStopped=yo,this}return k(l.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!="unknown"&&(e.returnValue=!1),this.isDefaultPrevented=Au)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!="unknown"&&(e.cancelBubble=!0),this.isPropagationStopped=Au)},persist:function(){},isPersistent:Au}),l}var Ae={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ou=fl(Ae),Nn=k({},Ae,{view:0,detail:0}),tm=fl(Nn),dc,hc,Sn,ju=k({},Nn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Sn&&(Sn&&t.type==="mousemove"?(dc=t.screenX-Sn.screenX,hc=t.screenY-Sn.screenY):hc=dc=0,Sn=t),dc)},movementY:function(t){return"movementY"in t?t.movementY:hc}}),bo=fl(ju),lm=k({},ju,{dataTransfer:0}),em=fl(lm),am=k({},Nn,{relatedTarget:0}),mc=fl(am),nm=k({},Ae,{animationName:0,elapsedTime:0,pseudoElement:0}),um=fl(nm),im=k({},Ae,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),cm=fl(im),fm=k({},Ae,{data:0}),xo=fl(fm),sm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},om={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function dm(t){var l=this.nativeEvent;return l.getModifierState?l.getModifierState(t):(t=rm[t])?!!l[t]:!1}function gc(){return dm}var hm=k({},Nn,{key:function(t){if(t.key){var l=sm[t.key]||t.key;if(l!=="Unidentified")return l}return t.type==="keypress"?(t=_u(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?om[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gc,charCode:function(t){return t.type==="keypress"?_u(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?_u(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),mm=fl(hm),gm=k({},ju,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),No=fl(gm),vm=k({},Ae,{submitter:0}),ym=fl(vm),bm=k({},Nn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gc}),xm=fl(bm),Nm=k({},Ae,{propertyName:0,elapsedTime:0,pseudoElement:0}),Sm=fl(Nm),pm=k({},ju,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Tm=fl(pm),Em=k({},Ae,{newState:0,oldState:0,source:0}),_m=fl(Em),Am=[9,13,27,32],vc=se&&"CompositionEvent"in window,pn=null;se&&"documentMode"in document&&(pn=document.documentMode);var Om=se&&"TextEvent"in window&&!pn,So=se&&(!vc||pn&&8<pn&&11>=pn),po=" ",To=!1;function Eo(t,l){switch(t){case"keyup":return Am.indexOf(l.keyCode)!==-1;case"keydown":return l.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _o(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ma=!1;function jm(t,l){switch(t){case"compositionend":return _o(l);case"keypress":return l.which!==32?null:(To=!0,po);case"textInput":return t=l.data,t===po&&To?null:t;default:return null}}function zm(t,l){if(Ma)return t==="compositionend"||!vc&&Eo(t,l)?(t=vo(),Eu=rc=_e=null,Ma=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(l.ctrlKey||l.altKey||l.metaKey)||l.ctrlKey&&l.altKey){if(l.char&&1<l.char.length)return l.char;if(l.which)return String.fromCharCode(l.which)}return null;case"compositionend":return So&&l.locale!=="ko"?null:l.data;default:return null}}var Mm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ao(t){var l=t&&t.nodeName&&t.nodeName.toLowerCase();return l==="input"?!!Mm[t.type]:l==="textarea"}function Oo(t,l,e,a){ja?za?za.push(a):za=[a]:ja=a,l=zi(l,"onChange"),0<l.length&&(e=new Ou("onChange","change",null,e,a),t.push({event:e,listeners:l}))}var Tn=null,En=null;function Cm(t){mh(t,0)}function zu(t){var l=yn(t);if(co(l))return t}function jo(t,l){if(t==="change")return l}var zo=!1;if(se){var yc;if(se){var bc="oninput"in document;if(!bc){var Mo=document.createElement("div");Mo.setAttribute("oninput","return;"),bc=typeof Mo.oninput=="function"}yc=bc}else yc=!1;zo=yc&&(!document.documentMode||9<document.documentMode)}function Co(){Tn&&(Tn.detachEvent("onpropertychange",Do),En=Tn=null)}function Do(t){if(t.propertyName==="value"&&zu(En)){var l=[];Oo(l,En,t,fc(t)),go(Cm,l)}}function Dm(t,l,e){t==="focusin"?(Co(),Tn=l,En=e,Tn.attachEvent("onpropertychange",Do)):t==="focusout"&&Co()}function Um(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return zu(En)}function Rm(t,l){if(t==="click")return zu(l)}function Hm(t,l){if(t==="input"||t==="change")return zu(l)}function Bm(t,l){return t===l&&(t!==0||1/t===1/l)||t!==t&&l!==l}var El=typeof Object.is=="function"?Object.is:Bm;function _n(t,l){if(El(t,l))return!0;if(typeof t!="object"||t===null||typeof l!="object"||l===null)return!1;var e=Object.keys(t),a=Object.keys(l);if(e.length!==a.length)return!1;for(a=0;a<e.length;a++){var n=e[a];if(!Wi.call(l,n)||!El(t[n],l[n]))return!1}return!0}function xc(t){if(t=t||(typeof document!="undefined"?document:void 0),typeof t=="undefined")return null;try{return t.activeElement||t.body}catch(l){return t.body}}function Uo(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ro(t,l){var e=Uo(t);t=0;for(var a;e;){if(e.nodeType===3){if(a=t+e.textContent.length,t<=l&&a>=l)return{node:e,offset:l-t};t=a}t:{for(;e;){if(e.nextSibling){e=e.nextSibling;break t}e=e.parentNode}e=void 0}e=Uo(e)}}function Ho(t,l){return t&&l?t===l?!0:t&&t.nodeType===3?!1:l&&l.nodeType===3?Ho(t,l.parentNode):"contains"in t?t.contains(l):t.compareDocumentPosition?!!(t.compareDocumentPosition(l)&16):!1:!1}function Bo(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var l=xc(t.document);l instanceof t.HTMLIFrameElement;){try{var e=typeof l.contentWindow.location.href=="string"}catch(a){e=!1}if(e)t=l.contentWindow;else break;l=xc(t.document)}return l}function Nc(t){var l=t&&t.nodeName&&t.nodeName.toLowerCase();return l&&(l==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||l==="textarea"||t.contentEditable==="true")}var wm=se&&"documentMode"in document&&11>=document.documentMode,Ca=null,Sc=null,An=null,pc=!1;function wo(t,l,e){var a=e.window===e?e.document:e.nodeType===9?e:e.ownerDocument;pc||Ca==null||Ca!==xc(a)||(a=Ca,"selectionStart"in a&&Nc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),An&&_n(An,a)||(An=a,a=zi(Sc,"onSelect"),0<a.length&&(l=new Ou("onSelect","select",null,l,e),t.push({event:l,listeners:a}),l.target=Ca)))}function ta(t,l){var e={};return e[t.toLowerCase()]=l.toLowerCase(),e["Webkit"+t]="webkit"+l,e["Moz"+t]="moz"+l,e}var Da={animationend:ta("Animation","AnimationEnd"),animationiteration:ta("Animation","AnimationIteration"),animationstart:ta("Animation","AnimationStart"),transitionrun:ta("Transition","TransitionRun"),transitionstart:ta("Transition","TransitionStart"),transitioncancel:ta("Transition","TransitionCancel"),transitionend:ta("Transition","TransitionEnd")},Tc={},qo={};se&&(qo=document.createElement("div").style,"AnimationEvent"in window||(delete Da.animationend.animation,delete Da.animationiteration.animation,delete Da.animationstart.animation),"TransitionEvent"in window||delete Da.transitionend.transition);function la(t){if(Tc[t])return Tc[t];if(!Da[t])return t;var l=Da[t],e;for(e in l)if(l.hasOwnProperty(e)&&e in qo)return Tc[t]=l[e];return t}var Go=la("animationend"),Yo=la("animationiteration"),Vo=la("animationstart"),qm=la("transitionrun"),Gm=la("transitionstart"),Ym=la("transitioncancel"),Lo=la("transitionend"),Qo=new Map,Ec="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ec.push("scrollEnd");function Vl(t,l){Qo.set(t,l),Pe(l,[t])}var Vm=0;function oe(t,l){if(t.name!=null&&t.name!=="auto")return t.name;if(l.autoName!==null)return l.autoName;t=Zl.identifierPrefix;var e=Vm++;return t="_"+t+"t_"+e.toString(32)+"_",l.autoName=t}function Xo(t){if(t==null||typeof t=="string")return t;var l=null,e=Ia;if(e!==null)for(var a=0;a<e.length;a++){var n=t[e[a]];if(n!=null){if(n==="none")return"none";l=l==null?n:l+(" "+n)}}return l==null?t.default:l}function re(t,l){return t=Xo(t),l=Xo(l),l==null?t==="auto"?null:t:l==="auto"?null:l}var Mu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var l=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(l))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Dl=[],Ua=0,_c=0;function Cu(){for(var t=Ua,l=_c=Ua=0;l<t;){var e=Dl[l];Dl[l++]=null;var a=Dl[l];Dl[l++]=null;var n=Dl[l];Dl[l++]=null;var u=Dl[l];if(Dl[l++]=null,a!==null&&n!==null){var i=a.pending;i===null?n.next=n:(n.next=i.next,i.next=n),a.pending=n}u!==0&&Zo(e,n,u)}}function Du(t,l,e,a){Dl[Ua++]=t,Dl[Ua++]=l,Dl[Ua++]=e,Dl[Ua++]=a,_c|=a,t.lanes|=a,t=t.alternate,t!==null&&(t.lanes|=a)}function Ac(t,l,e,a){return Du(t,l,e,a),Uu(t)}function ea(t,l){return Du(t,null,null,l),Uu(t)}function Zo(t,l,e){t.lanes|=e;var a=t.alternate;a!==null&&(a.lanes|=e);for(var n=!1,u=t.return;u!==null;)u.childLanes|=e,a=u.alternate,a!==null&&(a.childLanes|=e),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(n=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,n&&l!==null&&(n=31-pl(e),t=u.hiddenUpdates,a=t[n],a===null?t[n]=[l]:a.push(l),l.lane=e|536870912),u):null}function Uu(t){if(50<$n)throw $n=0,pi=null,Error(h(185));for(var l=t.return;l!==null;)t=l,l=t.return;return t.tag===3?t.stateNode:null}var Ra={};function Lm(t,l,e,a){this.tag=t,this.key=e,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=l,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hl(t,l,e,a){return new Lm(t,l,e,a)}function Oc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function de(t,l){var e=t.alternate;return e===null?(e=hl(t.tag,l,t.key,t.mode),e.elementType=t.elementType,e.type=t.type,e.stateNode=t.stateNode,e.alternate=t,t.alternate=e):(e.pendingProps=l,e.type=t.type,e.flags=0,e.subtreeFlags=0,e.deletions=null),e.flags=t.flags&1206910976,e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,l=t.dependencies,e.dependencies=l===null?null:{lanes:l.lanes,firstContext:l.firstContext},e.sibling=t.sibling,e.index=t.index,e.ref=t.ref,e.refCleanup=t.refCleanup,e}function Ko(t,l){t.flags&=1206910978;var e=t.alternate;return e===null?(t.childLanes=0,t.lanes=l,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,t.type=e.type,l=e.dependencies,t.dependencies=l===null?null:{lanes:l.lanes,firstContext:l.firstContext}),t}function Ru(t,l,e,a,n,u){var i=0;if(a=t,typeof a=="function")Oc(a)&&(i=1);else if(typeof a=="string")i=vg(t,e,$l.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(a){case xl:return t=hl(31,e,l,n),t.elementType=xl,t.lanes=u,t;case Vt:return aa(e.children,n,u,l);case E:i=8,n|=24;break;case F:return t=hl(12,e,l,n|2),t.elementType=F,t.lanes=u,t;case Q:return t=hl(13,e,l,n),t.elementType=Q,t.lanes=u,t;case Z:return t=hl(19,e,l,n),t.elementType=Z,t.lanes=u,t;case Yl:case o:return t=n|32,t=hl(30,e,l,t),t.elementType=o,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case _t:i=10;break t;case St:i=9;break t;case j:i=11;break t;case vt:i=14;break t;case ft:i=16,a=null;break t}i=29,e=Error(h(130,t===null?"null":typeof t,"")),a=null}return l=hl(i,e,l,n),l.elementType=t,l.type=a,l.lanes=u,l}function aa(t,l,e,a){return t=hl(7,t,a,l),t.lanes=e,t}function jc(t,l,e){return t=hl(6,t,null,l),t.lanes=e,t}function Jo(t){var l=hl(18,null,null,0);return l.stateNode=t,l}function zc(t,l,e){return l=hl(4,t.children!==null?t.children:[],t.key,l),l.lanes=e,l.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},l}var $o=new WeakMap;function Ul(t,l){if(typeof t=="object"&&t!==null){var e=$o.get(t);return e!==void 0?e:(l={value:t,source:l,stack:Vs(l)},$o.set(t,l),l)}return{value:t,source:l,stack:Vs(l)}}var Ha=[],Ba=0,Hu=null,On=0,Rl=[],Hl=0,Oe=null,kl=1,Wl="";function he(t,l){Ha[Ba++]=On,Ha[Ba++]=Hu,Hu=t,On=l}function Fo(t,l,e){Rl[Hl++]=kl,Rl[Hl++]=Wl,Rl[Hl++]=Oe,Oe=t;var a=kl;t=Wl;var n=32-pl(a)-1;a&=~(1<<n),e+=1;var u=32-pl(l)+n;if(30<u){var i=n-n%5;u=(a&(1<<i)-1).toString(32),a>>=i,n-=i,kl=1<<32-pl(l)+n|e<<n|a,Wl=u+t}else kl=1<<u|e<<n|a,Wl=t}function Bu(t){t.return!==null&&(he(t,1),Fo(t,1,0))}function Mc(t){for(;t===Hu;)Hu=Ha[--Ba],Ha[Ba]=null,On=Ha[--Ba],Ha[Ba]=null;for(;t===Oe;)Oe=Rl[--Hl],Rl[Hl]=null,Wl=Rl[--Hl],Rl[Hl]=null,kl=Rl[--Hl],Rl[Hl]=null}function ko(t,l){Rl[Hl++]=kl,Rl[Hl++]=Wl,Rl[Hl++]=Oe,kl=l.id,Wl=l.overflow,Oe=t}var Ft=null,Ot=null,lt=!1,je=null,Bl=!1,Cc=Error(h(519));function ze(t){var l=Error(h(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw jn(Ul(l,t)),Cc}function Wo(t){var l=t.stateNode,e=t.type,a=t.memoizedProps;switch(l[Pt]=t,l[dl]=a,e){case"dialog":at("cancel",l),at("close",l);break;case"iframe":case"object":case"embed":at("load",l);break;case"video":case"audio":for(e=0;e<kn.length;e++)at(kn[e],l);break;case"source":at("error",l);break;case"img":case"image":case"link":at("error",l),at("load",l);break;case"details":at("toggle",l);break;case"input":at("invalid",l),fo(l,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":at("invalid",l);break;case"textarea":at("invalid",l),oo(l,a.value,a.defaultValue,a.children)}e=a.children,typeof e!="string"&&typeof e!="number"&&typeof e!="bigint"||l.textContent===""+e||a.suppressHydrationWarning===!0||bh(l.textContent,e)?(a.popover!=null&&(at("beforetoggle",l),at("toggle",l)),a.onScroll!=null&&at("scroll",l),a.onScrollEnd!=null&&at("scrollend",l),a.onClick!=null&&(l.onclick=Fl),l=!0):l=!1,l||ze(t,!0)}function wu(t){for(Ft=t.return;Ft;)switch(Ft.tag){case 5:case 31:case 13:Bl=!1;return;case 27:case 3:Bl=!0;return;default:Ft=Ft.return}}function wa(t){if(t!==Ft)return!1;if(!lt)return wu(t),lt=!0,!1;var l=t.tag,e;if((e=l!==3&&l!==27)&&((e=l===5)&&(e=t.type,e=!(e!=="form"&&e!=="button")||fs(t.type,t.memoizedProps)),e=!e),e&&Ot&&ze(t),wu(t),l===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(h(317));Ot=wh(t)}else if(l===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(h(317));Ot=wh(t)}else l===27?(l=Ot,Ze(t.type)?(t=ys,ys=null,Ot=t):Ot=l):Ot=Ft?ql(t.stateNode.nextSibling):null;return!0}function na(){Ot=Ft=null,lt=!1}function Dc(){var t=je;return t!==null&&(vl===null?vl=t:vl.push.apply(vl,t),je=null),t}function jn(t){je===null?je=[t]:je.push(t)}var Uc=Jl(null),ua=null,me=null;function Me(t,l,e){At(Uc,l._currentValue),l._currentValue=e}function ge(t){t._currentValue=Uc.current,It(Uc)}function qu(t,l,e){for(;t!==null;){var a=t.alternate;if((t.childLanes&l)!==l?(t.childLanes|=l,a!==null&&(a.childLanes|=l)):a!==null&&(a.childLanes&l)!==l&&(a.childLanes|=l),t===e)break;t=t.return}}function Rc(t,l,e,a){var n=t.child;for(n!==null&&(n.return=t);n!==null;){var u=n.dependencies;if(u!==null){var i=n.child;u=u.firstContext;t:for(;u!==null;){var c=u;u=n;for(var s=0;s<l.length;s++)if(c.context===l[s]){u.lanes|=e,c=u.alternate,c!==null&&(c.lanes|=e),qu(u.return,e,t),a||(i=null);break t}u=c.next}}else if(n.tag===18){if(i=n.return,i===null)throw Error(h(341));i.lanes|=e,u=i.alternate,u!==null&&(u.lanes|=e),qu(i,e,t),i=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=e,i=n.alternate,i!==null&&(i.lanes|=e),qu(n.return,e,t),i=n.child,i=i!==null?i.sibling:null):i=n.child;if(i!==null)i.return=n;else for(i=n;i!==null;){if(i===t){i=null;break}if(n=i.sibling,n!==null){n.return=i.return,i=n;break}i=i.return}n=i}}function ia(t,l,e,a){t=null;for(var n=l,u=!1;n!==null;){if(!u){if((n.flags&524288)!==0)u=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var i=n.alternate;if(i===null)throw Error(h(387));if(i=i.memoizedProps,i!==null){var c=n.type;El(n.pendingProps.value,i.value)||(t!==null?t.push(c):t=[c])}}else if(n===ru.current){if(i=n.alternate,i===null)throw Error(h(387));i.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(t!==null?t.push(sn):t=[sn])}n=n.return}return t!==null&&Rc(l,t,e,a),l.flags|=262144,t!==null}function Gu(t){for(t=t.firstContext;t!==null;){if(!El(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ca(t){ua=t,me=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function tl(t){return Io(ua,t)}function Yu(t,l){return ua===null&&ca(t),Io(t,l)}function Io(t,l){var e=l._currentValue;if(l={context:l,memoizedValue:e,next:null},me===null){if(t===null)throw Error(h(308));me=l,t.dependencies={lanes:0,firstContext:l},t.flags|=524288}else me=me.next=l;return e}var Qm=typeof AbortController!="undefined"?AbortController:function(){var t=[],l=this.signal={aborted:!1,addEventListener:function(e,a){t.push(a)}};this.abort=function(){l.aborted=!0,t.forEach(function(e){return e()})}},Xm=y.unstable_scheduleCallback,Zm=y.unstable_NormalPriority,Lt={$$typeof:_t,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Hc(){return{controller:new Qm,data:new Map,refCount:0}}function zn(t){t.refCount--,t.refCount===0&&Xm(Zm,function(){t.controller.abort()})}function Po(t,l){if((t.pendingLanes&4194048)!==0){var e=t.transitionTypes;for(e===null&&(e=t.transitionTypes=[]),t=0;t<l.length;t++){var a=l[t];e.indexOf(a)===-1&&e.push(a)}}}var Mn=null;function Km(t){var l=t.transitionTypes;return t.transitionTypes=null,l}var Cn=null,Bc=0,fa=0,qa=null;function Jm(t,l){if(Cn===null){var e=Cn=[];Bc=0,fa=Pf(),qa={status:"pending",value:void 0,then:function(a){e.push(a)}}}return Bc++,l.then(tr,tr),l}function tr(){if(--Bc===0&&(Mn=null,Cn!==null)){qa!==null&&(qa.status="fulfilled");var t=Cn;Cn=null,fa=0,qa=null;for(var l=0;l<t.length;l++)(0,t[l])()}}function $m(t,l){var e=[],a={status:"pending",value:null,reason:null,then:function(n){e.push(n)}};return t.then(function(){a.status="fulfilled",a.value=l;for(var n=0;n<e.length;n++)(0,e[n])(l)},function(n){for(a.status="rejected",a.reason=n,n=0;n<e.length;n++)(0,e[n])(void 0)}),a}var lr=w.S;w.S=function(t,l){if(Jd=Nl(),typeof l=="object"&&l!==null&&typeof l.then=="function"&&Jm(t,l),Mn!==null)for(var e=en;e!==null;)Po(e,Mn),e=e.next;if(e=t.types,e!==null){for(var a=en;a!==null;)Po(a,e),a=a.next;if(fa!==0){a=Mn,a===null&&(a=Mn=[]);for(var n=0;n<e.length;n++){var u=e[n];a.indexOf(u)===-1&&a.push(u)}}}lr!==null&&lr(t,l)};var sa=Jl(null);function wc(){var t=sa.current;return t!==null?t:Tt.pooledCache}function Vu(t,l){l===null?At(sa,sa.current):At(sa,l.pool)}function er(){var t=wc();return t===null?null:{parent:Lt._currentValue,pool:t}}var Ga=Error(h(460)),qc=Error(h(474)),Lu=Error(h(542)),Qu={then:function(){}};function ar(t){return t=t.status,t==="fulfilled"||t==="rejected"}function nr(t,l,e){switch(e=t[e],e===void 0?t.push(l):e!==l&&(l.then(Fl,Fl),l=e),l.status){case"fulfilled":return l.value;case"rejected":throw t=l.reason,ir(t),t===void 0&&!("reason"in l)?Error(h(600)):t;default:if(typeof l.status=="string")l.then(Fl,Fl);else{if(t=Tt,t!==null&&100<t.shellSuspendCounter)throw Error(h(482));t=l,t.status="pending",t.then(function(a){if(l.status==="pending"){var n=l;n.status="fulfilled",n.value=a}},function(a){if(l.status==="pending"){var n=l;n.status="rejected",n.reason=a}})}switch(l.status){case"fulfilled":return l.value;case"rejected":throw t=l.reason,ir(t),t}throw ra=l,Ga}}function oa(t){try{var l=t._init;return l(t._payload)}catch(e){throw e!==null&&typeof e=="object"&&typeof e.then=="function"?(ra=e,Ga):e}}var ra=null;function ur(){if(ra===null)throw Error(h(459));var t=ra;return ra=null,t}function ir(t){if(t===Ga||t===Lu)throw Error(h(483))}var Ya=null,Dn=0;function Xu(t){var l=Dn;return Dn+=1,Ya===null&&(Ya=[]),nr(Ya,t,l)}function Ce(t,l){l=l.props.ref,t.ref=l!==void 0?l:null}function Zu(t,l){throw l.$$typeof===nt?Error(h(525)):(t=Object.prototype.toString.call(l),Error(h(31,t==="[object Object]"?"object with keys {"+Object.keys(l).join(", ")+"}":t)))}function cr(t){function l(m,r){if(t){var v=m.deletions;v===null?(m.deletions=[r],m.flags|=16):v.push(r)}}function e(m,r){if(!t)return null;for(;r!==null;)l(m,r),r=r.sibling;return null}function a(m){for(var r=new Map;m!==null;)m.key===null?r.set(m.index,m):r.set(m.key,m),m=m.sibling;return r}function n(m,r){return m=de(m,r),m.index=0,m.sibling=null,m}function u(m,r,v){return m.index=v,t?(v=m.alternate,v!==null?(v=v.index,v<r?(m.flags|=2,r):v):(m.flags|=134217730,r)):(m.flags|=1048576,r)}function i(m){return t&&m.alternate===null&&(m.flags|=134217730),m}function c(m,r,v,S){return r===null||r.tag!==6?(r=jc(v,m.mode,S),r.return=m,r):(r=n(r,v),r.return=m,r)}function s(m,r,v,S){var D=v.type;return D===Vt?(m=x(m,r,v.props.children,S,v.key),Ce(m,v),m):r!==null&&(r.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===ft&&oa(D)===r.type)?(r=n(r,v.props),Ce(r,v),r.return=m,r):(r=Ru(v.type,v.key,v.props,null,m.mode,S),Ce(r,v),r.return=m,r)}function g(m,r,v,S){return r===null||r.tag!==4||r.stateNode.containerInfo!==v.containerInfo||r.stateNode.implementation!==v.implementation?(r=zc(v,m.mode,S),r.return=m,r):(r=n(r,v.children||[]),r.return=m,r)}function x(m,r,v,S,D){return r===null||r.tag!==7?(r=aa(v,m.mode,S,D),r.return=m,r):(r=n(r,v),r.return=m,r)}function p(m,r,v){if(typeof r=="string"&&r!==""||typeof r=="number"||typeof r=="bigint")return r=jc(""+r,m.mode,v),r.return=m,r;if(typeof r=="object"&&r!==null){switch(r.$$typeof){case il:return v=Ru(r.type,r.key,r.props,null,m.mode,v),Ce(v,r),v.return=m,v;case Ht:return r=zc(r,m.mode,v),r.return=m,r;case ft:return r=oa(r),p(m,r,v)}if(dt(r)||G(r))return r=aa(r,m.mode,v,null),r.return=m,r;if(typeof r.then=="function")return p(m,Xu(r),v);if(r.$$typeof===_t)return p(m,Yu(m,r),v);Zu(m,r)}return null}function d(m,r,v,S){var D=r!==null?r.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return D!==null?null:c(m,r,""+v,S);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case il:return v.key===D?s(m,r,v,S):null;case Ht:return v.key===D?g(m,r,v,S):null;case ft:return v=oa(v),d(m,r,v,S)}if(dt(v)||G(v))return D!==null?null:x(m,r,v,S,null);if(typeof v.then=="function")return d(m,r,Xu(v),S);if(v.$$typeof===_t)return d(m,r,Yu(m,v),S);Zu(m,v)}return null}function b(m,r,v,S,D){if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return m=m.get(v)||null,c(r,m,""+S,D);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case il:return m=m.get(S.key===null?v:S.key)||null,s(r,m,S,D);case Ht:return m=m.get(S.key===null?v:S.key)||null,g(r,m,S,D);case ft:return S=oa(S),b(m,r,v,S,D)}if(dt(S)||G(S))return m=m.get(v)||null,x(r,m,S,D,null);if(typeof S.then=="function")return b(m,r,v,Xu(S),D);if(S.$$typeof===_t)return b(m,r,v,Yu(r,S),D);Zu(r,S)}return null}function O(m,r,v,S){for(var D=null,it=null,q=r,X=r=0,Zt=null;q!==null&&X<v.length;X++){q.index>X?(Zt=q,q=null):Zt=q.sibling;var ct=d(m,q,v[X],S);if(ct===null){q===null&&(q=Zt);break}t&&q&&ct.alternate===null&&l(m,q),r=u(ct,r,X),it===null?D=ct:it.sibling=ct,it=ct,q=Zt}if(X===v.length)return e(m,q),lt&&he(m,X),D;if(q===null){for(;X<v.length;X++)q=p(m,v[X],S),q!==null&&(r=u(q,r,X),it===null?D=q:it.sibling=q,it=q);return lt&&he(m,X),D}for(q=a(q);X<v.length;X++)Zt=b(q,m,X,v[X],S),Zt!==null&&(t&&(ct=Zt.alternate,ct!==null&&q.delete(ct.key===null?X:ct.key)),r=u(Zt,r,X),it===null?D=Zt:it.sibling=Zt,it=Zt);return t&&q.forEach(function(ke){return l(m,ke)}),lt&&he(m,X),D}function U(m,r,v,S){if(v==null)throw Error(h(151));for(var D=null,it=null,q=r,X=r=0,Zt=null,ct=v.next();q!==null&&!ct.done;X++,ct=v.next()){q.index>X?(Zt=q,q=null):Zt=q.sibling;var ke=d(m,q,ct.value,S);if(ke===null){q===null&&(q=Zt);break}t&&q&&ke.alternate===null&&l(m,q),r=u(ke,r,X),it===null?D=ke:it.sibling=ke,it=ke,q=Zt}if(ct.done)return e(m,q),lt&&he(m,X),D;if(q===null){for(;!ct.done;X++,ct=v.next())ct=p(m,ct.value,S),ct!==null&&(r=u(ct,r,X),it===null?D=ct:it.sibling=ct,it=ct);return lt&&he(m,X),D}for(q=a(q);!ct.done;X++,ct=v.next())ct=b(q,m,X,ct.value,S),ct!==null&&(t&&(Zt=ct.alternate,Zt!==null&&q.delete(Zt.key===null?X:Zt.key)),r=u(ct,r,X),it===null?D=ct:it.sibling=ct,it=ct);return t&&q.forEach(function(jg){return l(m,jg)}),lt&&he(m,X),D}function I(m,r,v,S){if(typeof v=="object"&&v!==null&&v.type===Vt&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case il:t:{for(var D=v.key;r!==null;){if(r.key===D){if(D=v.type,D===Vt){if(r.tag===7){e(m,r.sibling),S=n(r,v.props.children),Ce(S,v),S.return=m,m=S;break t}}else if(r.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===ft&&oa(D)===r.type){e(m,r.sibling),S=n(r,v.props),Ce(S,v),S.return=m,m=S;break t}e(m,r);break}else l(m,r);r=r.sibling}v.type===Vt?(S=aa(v.props.children,m.mode,S,v.key),Ce(S,v),S.return=m,m=S):(S=Ru(v.type,v.key,v.props,null,m.mode,S),Ce(S,v),S.return=m,m=S)}return i(m);case Ht:t:{for(D=v.key;r!==null;){if(r.key===D)if(r.tag===4&&r.stateNode.containerInfo===v.containerInfo&&r.stateNode.implementation===v.implementation){e(m,r.sibling),S=n(r,v.children||[]),S.return=m,m=S;break t}else{e(m,r);break}else l(m,r);r=r.sibling}S=zc(v,m.mode,S),S.return=m,m=S}return i(m);case ft:return v=oa(v),I(m,r,v,S)}if(dt(v))return O(m,r,v,S);if(G(v)){if(D=G(v),typeof D!="function")throw Error(h(150));return v=D.call(v),U(m,r,v,S)}if(typeof v.then=="function")return I(m,r,Xu(v),S);if(v.$$typeof===_t)return I(m,r,Yu(m,v),S);Zu(m,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,r!==null&&r.tag===6?(e(m,r.sibling),S=n(r,v),S.return=m,m=S):(e(m,r),S=jc(v,m.mode,S),S.return=m,m=S),i(m)):e(m,r)}return function(m,r,v,S){try{Dn=0;var D=I(m,r,v,S);return Ya=null,D}catch(q){if(q===Ga||q===Lu)throw q;var it=hl(29,q,null,m.mode);return it.lanes=S,it.return=m,it}finally{}}}var da=cr(!0),fr=cr(!1),De=!1;function Gc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Yc(t,l){t=t.updateQueue,l.updateQueue===t&&(l.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ue(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Re(t,l,e){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(ht&2)!==0){var n=a.pending;return n===null?l.next=l:(l.next=n.next,n.next=l),a.pending=l,l=Uu(t),Zo(t,null,e),l}return Du(t,a,l,e),Uu(t)}function Un(t,l,e){if(l=l.updateQueue,l!==null&&(l=l.shared,(e&4194048)!==0)){var a=l.lanes;a&=t.pendingLanes,e|=a,l.lanes=e,$s(t,e)}}function Vc(t,l){var e=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,e===a)){var n=null,u=null;if(e=e.firstBaseUpdate,e!==null){do{var i={lane:e.lane,tag:e.tag,payload:e.payload,callback:null,next:null};u===null?n=u=i:u=u.next=i,e=e.next}while(e!==null);u===null?n=u=l:u=u.next=l}else n=u=l;e={baseState:a.baseState,firstBaseUpdate:n,lastBaseUpdate:u,shared:a.shared,callbacks:a.callbacks},t.updateQueue=e;return}t=e.lastBaseUpdate,t===null?e.firstBaseUpdate=l:t.next=l,e.lastBaseUpdate=l}var Lc=!1;function Rn(){if(Lc){var t=qa;if(t!==null)throw t}}function Hn(t,l,e,a){Lc=!1;var n=t.updateQueue;De=!1;var u=n.firstBaseUpdate,i=n.lastBaseUpdate,c=n.shared.pending;if(c!==null){n.shared.pending=null;var s=c,g=s.next;s.next=null,i===null?u=g:i.next=g,i=s;var x=t.alternate;x!==null&&(x=x.updateQueue,c=x.lastBaseUpdate,c!==i&&(c===null?x.firstBaseUpdate=g:c.next=g,x.lastBaseUpdate=s))}if(u!==null){var p=n.baseState;i=0,x=g=s=null,c=u;do{var d=c.lane&-536870913,b=d!==c.lane;if(b?(ut&d)===d:(a&d)===d){d!==0&&d===fa&&(Lc=!0),x!==null&&(x=x.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var O=t,U=c;d=l;var I=e;switch(U.tag){case 1:if(O=U.payload,typeof O=="function"){p=O.call(I,p,d);break t}p=O;break t;case 3:O.flags=O.flags&-65537|128;case 0:if(O=U.payload,d=typeof O=="function"?O.call(I,p,d):O,d==null)break t;p=k({},p,d);break t;case 2:De=!0}}d=c.callback,d!==null&&(t.flags|=64,b&&(t.flags|=8192),b=n.callbacks,b===null?n.callbacks=[d]:b.push(d))}else b={lane:d,tag:c.tag,payload:c.payload,callback:c.callback,next:null},x===null?(g=x=b,s=p):x=x.next=b,i|=d;if(c=c.next,c===null){if(c=n.shared.pending,c===null)break;b=c,c=b.next,b.next=null,n.lastBaseUpdate=b,n.shared.pending=null}}while(!0);x===null&&(s=p),n.baseState=s,n.firstBaseUpdate=g,n.lastBaseUpdate=x,u===null&&(n.shared.lanes=0),Ve|=i,t.lanes=i,t.memoizedState=p}}function sr(t,l){if(typeof t!="function")throw Error(h(191,t));t.call(l)}function or(t,l){var e=t.callbacks;if(e!==null)for(t.callbacks=null,t=0;t<e.length;t++)sr(e[t],l)}var He=Jl(null),Ku=Jl(0);function rr(t,l){t=Ne,At(Ku,t),At(He,l),Ne=t|l.baseLanes}function Qc(){At(Ku,Ne),At(He,He.current)}function Xc(){Ne=Ku.current,It(He),It(Ku)}var ll=Jl(null),cl=null;function Be(t){var l=t.alternate;At(el,el.current&1),At(ll,t),cl===null&&(l===null||He.current!==null||l.memoizedState!==null)&&(cl=t)}function Zc(t){At(el,el.current),At(ll,t),cl===null&&(cl=t)}function dr(t){t.tag===22?(At(el,el.current),At(ll,t),cl===null&&(cl=t)):we()}function we(){At(el,el.current),At(ll,ll.current)}function _l(t){It(ll),cl===t&&(cl=null),It(el)}var el=Jl(0);function Bn(t,l){At(ll,ll.current),At(el,l)}function Kc(t){It(el),It(ll),cl===t&&(cl=null)}function Ju(t){for(var l=t;l!==null;){if(l.tag===13){var e=l.memoizedState;if(e!==null&&(e=e.dehydrated,e===null||gs(e)||vs(e)))return l}else if(l.tag===19&&l.memoizedProps.revealOrder!=="independent"){if((l.flags&128)!==0)return l}else if(l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break;for(;l.sibling===null;){if(l.return===null||l.return===t)return null;l=l.return}l.sibling.return=l.return,l=l.sibling}return null}var ve=0,W=null,pt=null,Qt=null,$u=!1,Va=!1,ha=!1,Fu=0,wn=0,La=null,Fm=0;function Bt(){throw Error(h(321))}function Jc(t,l){if(l===null)return!1;for(var e=0;e<l.length&&e<t.length;e++)if(!El(t[e],l[e]))return!1;return!0}function $c(t,l,e,a,n,u){return ve=u,W=l,l.memoizedState=null,l.updateQueue=null,l.lanes=0,w.H=t===null||t.memoizedState===null?Fr:kr,ha=!1,u=e(a,n),ha=!1,Va&&(u=mr(l,e,a,n)),hr(t),u}function hr(t){w.H=ei;var l=pt!==null&&pt.next!==null;if(ve=0,Qt=pt=W=null,$u=!1,wn=0,La=null,l)throw Error(h(300));t===null||Xt||(t=t.dependencies,t!==null&&Gu(t)&&(Xt=!0))}function mr(t,l,e,a){W=t;var n=0;do{if(Va&&(La=null),wn=0,Va=!1,25<=n)throw Error(h(301));if(n+=1,Qt=pt=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}w.H=a1,u=l(e,a)}while(Va);return u}function km(){var t=w.H,l=t.useState()[0];return l=typeof l.then=="function"?qn(l):l,t=t.useState()[0],(pt!==null?pt.memoizedState:null)!==t&&(W.flags|=1024),l}function Fc(){var t=Fu!==0;return Fu=0,t}function kc(t,l,e){l.updateQueue=t.updateQueue,l.flags&=-2053,t.lanes&=~e}function Wc(t){if($u){for(t=t.memoizedState;t!==null;){var l=t.queue;l!==null&&(l.pending=null),t=t.next}$u=!1}ve=0,Qt=pt=W=null,Va=!1,wn=Fu=0,La=null}function sl(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qt===null?W.memoizedState=Qt=t:Qt=Qt.next=t,Qt}function Yt(){if(pt===null){var t=W.alternate;t=t!==null?t.memoizedState:null}else t=pt.next;var l=Qt===null?W.memoizedState:Qt.next;if(l!==null)Qt=l,pt=t;else{if(t===null)throw W.alternate===null?Error(h(467)):Error(h(310));pt=t,t={memoizedState:pt.memoizedState,baseState:pt.baseState,baseQueue:pt.baseQueue,queue:pt.queue,next:null},Qt===null?W.memoizedState=Qt=t:Qt=Qt.next=t}return Qt}function ku(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function qn(t){var l=wn;return wn+=1,La===null&&(La=[]),t=nr(La,t,l),l=W,(Qt===null?l.memoizedState:Qt.next)===null&&(l=l.alternate,w.H=l===null||l.memoizedState===null?Fr:kr),t}function Wu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return qn(t);if(t.$$typeof===T)return;if(t.$$typeof===_t)return tl(t)}throw Error(h(438,String(t)))}function Ic(t){var l=null,e=W.updateQueue;if(e!==null&&(l=e.memoCache),l==null){var a=W.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(l={data:a.data.map(function(n){return n.slice()}),index:0})))}if(l==null&&(l={data:[],index:0}),e===null&&(e=ku(),W.updateQueue=e),e.memoCache=l,e=l.data[l.index],e===void 0)for(e=l.data[l.index]=Array(t),a=0;a<t;a++)e[a]=Y;return l.index++,e}function ye(t,l){return typeof l=="function"?l(t):l}function Iu(t){var l=Yt();return Pc(l,pt,t)}function Pc(t,l,e){var a=t.queue;if(a===null)throw Error(h(311));a.lastRenderedReducer=e;var n=t.baseQueue,u=a.pending;if(u!==null){if(n!==null){var i=n.next;n.next=u.next,u.next=i}l.baseQueue=n=u,a.pending=null}if(u=t.baseState,n===null)t.memoizedState=u;else{l=n.next;var c=i=null,s=null,g=l,x=!1;do{var p=g.lane&-536870913;if(p!==g.lane?(ut&p)===p:(ve&p)===p){var d=g.revertLane;if(d===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),p===fa&&(x=!0);else if((ve&d)===d){g=g.next,d===fa&&(x=!0);continue}else p={lane:0,revertLane:g.revertLane,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},s===null?(c=s=p,i=u):s=s.next=p,W.lanes|=d,Ve|=d;p=g.action,ha&&e(u,p),u=g.hasEagerState?g.eagerState:e(u,p)}else d={lane:p,revertLane:g.revertLane,gesture:g.gesture,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},s===null?(c=s=d,i=u):s=s.next=d,W.lanes|=p,Ve|=p;g=g.next}while(g!==null&&g!==l);if(s===null?i=u:s.next=c,!El(u,t.memoizedState)&&(Xt=!0,x&&(e=qa,e!==null)))throw e;t.memoizedState=u,t.baseState=i,t.baseQueue=s,a.lastRenderedState=u}return n===null&&(a.lanes=0),[t.memoizedState,a.dispatch]}function tf(t){var l=Yt(),e=l.queue;if(e===null)throw Error(h(311));e.lastRenderedReducer=t;var a=e.dispatch,n=e.pending,u=l.memoizedState;if(n!==null){e.pending=null;var i=n=n.next;do u=t(u,i.action),i=i.next;while(i!==n);El(u,l.memoizedState)||(Xt=!0),l.memoizedState=u,l.baseQueue===null&&(l.baseState=u),e.lastRenderedState=u}return[u,a]}function gr(t,l,e){var a=W,n=Yt(),u=lt;if(u){if(e===void 0)throw Error(h(407));e=e()}else e=l();var i=!El((pt||n).memoizedState,e);if(i&&(n.memoizedState=e,Xt=!0),n=n.queue,af(br.bind(null,a,n,t),[t]),t=n.getSnapshot!==l||i||Qt!==null&&(Qt.memoizedState.tag&1)!==0,Qa(t?9:8,{destroy:void 0},yr.bind(null,a,n,e,l),null),t){if(a.flags|=2048,Tt===null)throw Error(h(349));u||(ve&127)!==0||vr(a,l,e)}return e}function vr(t,l,e){t.flags|=16384,t={getSnapshot:l,value:e},l=W.updateQueue,l===null?(l=ku(),W.updateQueue=l,l.stores=[t]):(e=l.stores,e===null?l.stores=[t]:e.push(t))}function yr(t,l,e,a){l.value=e,l.getSnapshot=a,xr(l)&&Nr(t)}function br(t,l,e){return e(function(){xr(l)&&Nr(t)})}function xr(t){var l=t.getSnapshot;t=t.value;try{var e=l();return!El(t,e)}catch(a){return!0}}function Nr(t){var l=ea(t,2);l!==null&&yl(l,t,2)}function lf(t){var l=sl();if(typeof t=="function"){var e=t;if(t=e(),ha){Ee(!0);try{e()}finally{Ee(!1)}}}return l.memoizedState=l.baseState=t,l.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ye,lastRenderedState:t},l}function Sr(t,l,e,a){return t.baseState=e,Pc(t,pt,typeof a=="function"?a:ye)}function Wm(t,l,e,a,n){if(li(t))throw Error(h(485));if(t=l.action,t!==null){var u={payload:n,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){u.listeners.push(i)}};w.T!==null?e(!0):u.isTransition=!1,a(u),e=l.pending,e===null?(u.next=l.pending=u,pr(l,u)):(u.next=e.next,l.pending=e.next=u)}}function pr(t,l){var e=l.action,a=l.payload,n=t.state;if(l.isTransition){var u=w.T,i={};i.types=u!==null?u.types:null,w.T=i;try{var c=e(n,a),s=w.S;s!==null&&s(i,c),Tr(t,l,c)}catch(g){ef(t,l,g)}finally{u!==null&&i.types!==null&&(u.types=i.types),w.T=u}}else try{u=e(n,a),Tr(t,l,u)}catch(g){ef(t,l,g)}}function Tr(t,l,e){e!==null&&typeof e=="object"&&typeof e.then=="function"?e.then(function(a){Er(t,l,a)},function(a){return ef(t,l,a)}):Er(t,l,e)}function Er(t,l,e){l.status="fulfilled",l.value=e,_r(l),t.state=e,l=t.pending,l!==null&&(e=l.next,e===l?t.pending=null:(e=e.next,l.next=e,pr(t,e)))}function ef(t,l,e){var a=t.pending;if(t.pending=null,a!==null){a=a.next;do l.status="rejected",l.reason=e,_r(l),l=l.next;while(l!==a)}t.action=null}function _r(t){t=t.listeners;for(var l=0;l<t.length;l++)(0,t[l])()}function Ar(t,l){return l}function Or(t,l){if(lt){var e=Tt.formState;if(e!==null){t:{var a=W;if(lt){if(Ot){l:{for(var n=Ot,u=Bl;n.nodeType!==8;){if(!u){n=null;break l}if(n=ql(n.nextSibling),n===null){n=null;break l}}u=n.data,n=u==="F!"||u==="F"?n:null}if(n){Ot=ql(n.nextSibling),a=n.data==="F!";break t}}ze(a)}a=!1}a&&(l=e[0])}}return e=sl(),e.memoizedState=e.baseState=l,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ar,lastRenderedState:l},e.queue=a,e=Kr.bind(null,W,a),a.dispatch=e,a=lf(!1),u=sf.bind(null,W,!1,a.queue),a=sl(),n={state:l,dispatch:null,action:t,pending:null},a.queue=n,e=Wm.bind(null,W,n,u,e),n.dispatch=e,a.memoizedState=t,[l,e,!1]}function jr(t){var l=Yt();return zr(l,pt,t)}function zr(t,l,e){if(l=Pc(t,l,Ar)[0],t=Iu(ye)[0],typeof l=="object"&&l!==null&&typeof l.then=="function")try{var a=qn(l)}catch(i){throw i===Ga?Lu:i}else a=l;l=Yt();var n=l.queue,u=n.dispatch;return e!==l.memoizedState&&(W.flags|=2048,Qa(9,{destroy:void 0},Im.bind(null,n,e),null)),[a,u,t]}function Im(t,l){t.action=l}function Mr(t){var l=Yt(),e=pt;if(e!==null)return zr(l,e,t);Yt(),l=l.memoizedState,e=Yt();var a=e.queue.dispatch;return e.memoizedState=t,[l,a,!1]}function Qa(t,l,e,a){return t={tag:t,create:e,deps:a,inst:l,next:null},l=W.updateQueue,l===null&&(l=ku(),W.updateQueue=l),e=l.lastEffect,e===null?l.lastEffect=t.next=t:(a=e.next,e.next=t,t.next=a,l.lastEffect=t),t}function Cr(){return Yt().memoizedState}function Pu(t,l,e,a){var n=sl();W.flags|=t,n.memoizedState=Qa(1|l,{destroy:void 0},e,a===void 0?null:a)}function ti(t,l,e,a){var n=Yt();a=a===void 0?null:a;var u=n.memoizedState.inst;pt!==null&&a!==null&&Jc(a,pt.memoizedState.deps)?n.memoizedState=Qa(l,u,e,a):(W.flags|=t,n.memoizedState=Qa(1|l,u,e,a))}function Dr(t,l){Pu(8390656,8,t,l)}function af(t,l){ti(2048,8,t,l)}function Pm(t){W.flags|=4;var l=W.updateQueue;if(l===null)l=ku(),W.updateQueue=l,l.events=[t];else{var e=l.events;e===null?l.events=[t]:e.push(t)}}function Ur(t){var l=Yt().memoizedState;return Pm({ref:l,nextImpl:t}),function(){if((ht&2)!==0)throw Error(h(440));return l.impl.apply(void 0,arguments)}}function Rr(t,l){return ti(4,2,t,l)}function Hr(t,l){return ti(4,4,t,l)}function Br(t,l){if(typeof l=="function"){t=t();var e=l(t);return function(){typeof e=="function"?e():l(null)}}if(l!=null)return t=t(),l.current=t,function(){l.current=null}}function wr(t,l,e){e=e!=null?e.concat([t]):null,ti(4,4,Br.bind(null,l,t),e)}function nf(){}function qr(t,l){var e=Yt();l=l===void 0?null:l;var a=e.memoizedState;return l!==null&&Jc(l,a[1])?a[0]:(e.memoizedState=[t,l],t)}function Gr(t,l){var e=Yt();l=l===void 0?null:l;var a=e.memoizedState;if(l!==null&&Jc(l,a[1]))return a[0];if(a=t(),ha){Ee(!0);try{t()}finally{Ee(!1)}}return e.memoizedState=[a,l],a}function uf(t,l,e){return e===void 0||(ve&1073741824)!==0&&(ut&261930)===0?t.memoizedState=l:(t.memoizedState=e,t=Fd(),W.lanes|=t,Ve|=t,e)}function Yr(t,l,e,a){return El(e,l)?e:He.current!==null?(t=uf(t,e,a),El(t,l)||(Xt=!0),t):(ve&106)===0||(ve&1073741824)!==0&&(ut&261930)===0?(Xt=!0,t.memoizedState=e):(t=Fd(),W.lanes|=t,Ve|=t,l)}function Vr(t,l,e,a,n){var u=J.p;J.p=u!==0&&8>u?u:8;var i=w.T,c={};c.types=i!==null?i.types:null,w.T=c,sf(t,!1,l,e);try{var s=n(),g=w.S;if(g!==null&&g(c,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var x=$m(s,a);Gn(t,l,x,zl(t))}else Gn(t,l,a,zl(t))}catch(p){Gn(t,l,{then:function(){},status:"rejected",reason:p},zl())}finally{J.p=u,i!==null&&c.types!==null&&(i.types=c.types),w.T=i}}function t1(){}function cf(t,l,e,a){if(t.tag!==5)throw Error(h(476));var n=Lr(t).queue;Vr(t,n,l,ie,e===null?t1:function(){return Qr(t),e(a)})}function Lr(t){var l=t.memoizedState;if(l!==null)return l;l={memoizedState:ie,baseState:ie,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ye,lastRenderedState:ie},next:null};var e={};return l.next={memoizedState:e,baseState:e,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ye,lastRenderedState:e},next:null},t.memoizedState=l,t=t.alternate,t!==null&&(t.memoizedState=l),l}function Qr(t){var l=Lr(t);l.next===null&&(l=t.alternate.memoizedState),Gn(t,l.next.queue,{},zl())}function ff(){return tl(sn)}function Xr(){return Yt().memoizedState}function Zr(){return Yt().memoizedState}function l1(t){for(var l=t.return;l!==null;){switch(l.tag){case 24:case 3:var e=zl();t=Ue(e);var a=Re(l,t,e);a!==null&&(yl(a,l,e),Un(a,l,e)),l={cache:Hc()},t.payload=l;return}l=l.return}}function e1(t,l,e){var a=zl();e={lane:a,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null},li(t)?Jr(l,e):(e=Ac(t,l,e,a),e!==null&&(yl(e,t,a),$r(e,l,a)))}function Kr(t,l,e){var a=zl();Gn(t,l,e,a)}function Gn(t,l,e,a){var n={lane:a,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null};if(li(t))Jr(l,n);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=l.lastRenderedReducer,u!==null))try{var i=l.lastRenderedState,c=u(i,e);if(n.hasEagerState=!0,n.eagerState=c,El(c,i))return Du(t,l,n,0),Tt===null&&Cu(),!1}catch(s){}finally{}if(e=Ac(t,l,n,a),e!==null)return yl(e,t,a),$r(e,l,a),!0}return!1}function sf(t,l,e,a){if(a={lane:2,revertLane:Pf(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},li(t)){if(l)throw Error(h(479))}else l=Ac(t,e,a,2),l!==null&&yl(l,t,2)}function li(t){var l=t.alternate;return t===W||l!==null&&l===W}function Jr(t,l){Va=$u=!0;var e=t.pending;e===null?l.next=l:(l.next=e.next,e.next=l),t.pending=l}function $r(t,l,e){if((e&4194048)!==0){var a=l.lanes;a&=t.pendingLanes,e|=a,l.lanes=e,$s(t,e)}}var ei={readContext:tl,use:Wu,useCallback:Bt,useContext:Bt,useEffect:Bt,useImperativeHandle:Bt,useLayoutEffect:Bt,useInsertionEffect:Bt,useMemo:Bt,useReducer:Bt,useRef:Bt,useState:Bt,useDebugValue:Bt,useDeferredValue:Bt,useTransition:Bt,useSyncExternalStore:Bt,useId:Bt,useHostTransitionStatus:Bt,useFormState:Bt,useActionState:Bt,useOptimistic:Bt,useMemoCache:Bt,useCacheRefresh:Bt,useEffectEvent:Bt},Fr={readContext:tl,use:Wu,useCallback:function(t,l){return sl().memoizedState=[t,l===void 0?null:l],t},useContext:tl,useEffect:Dr,useImperativeHandle:function(t,l,e){e=e!=null?e.concat([t]):null,Pu(4194308,4,Br.bind(null,l,t),e)},useLayoutEffect:function(t,l){return Pu(4194308,4,t,l)},useInsertionEffect:function(t,l){Pu(4,2,t,l)},useMemo:function(t,l){var e=sl();l=l===void 0?null:l;var a=t();if(ha){Ee(!0);try{t()}finally{Ee(!1)}}return e.memoizedState=[a,l],a},useReducer:function(t,l,e){var a=sl();if(e!==void 0){var n=e(l);if(ha){Ee(!0);try{e(l)}finally{Ee(!1)}}}else n=l;return a.memoizedState=a.baseState=n,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=e1.bind(null,W,t),[a.memoizedState,t]},useRef:function(t){var l=sl();return t={current:t},l.memoizedState=t},useState:function(t){t=lf(t);var l=t.queue,e=Kr.bind(null,W,l);return l.dispatch=e,[t.memoizedState,e]},useDebugValue:nf,useDeferredValue:function(t,l){var e=sl();return uf(e,t,l)},useTransition:function(){var t=lf(!1);return t=Vr.bind(null,W,t.queue,!0,!1),sl().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,l,e){var a=W,n=sl();if(lt){if(e===void 0)throw Error(h(407));e=e()}else{if(e=l(),Tt===null)throw Error(h(349));(ut&127)!==0||vr(a,l,e)}n.memoizedState=e;var u={value:e,getSnapshot:l};return n.queue=u,Dr(br.bind(null,a,u,t),[t]),a.flags|=2048,Qa(9,{destroy:void 0},yr.bind(null,a,u,e,l),null),e},useId:function(){var t=sl(),l=Tt.identifierPrefix;if(lt){var e=Wl,a=kl;e=(a&~(1<<32-pl(a)-1)).toString(32)+e,l="_"+l+"R_"+e,e=Fu++,0<e&&(l+="H"+e.toString(32)),l+="_"}else e=Fm++,l="_"+l+"r_"+e.toString(32)+"_";return t.memoizedState=l},useHostTransitionStatus:ff,useFormState:Or,useActionState:Or,useOptimistic:function(t){var l=sl();l.memoizedState=l.baseState=t;var e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return l.queue=e,l=sf.bind(null,W,!0,e),e.dispatch=l,[t,l]},useMemoCache:Ic,useCacheRefresh:function(){return sl().memoizedState=l1.bind(null,W)},useEffectEvent:function(t){var l=sl(),e={impl:t};return l.memoizedState=e,function(){if((ht&2)!==0)throw Error(h(440));return e.impl.apply(void 0,arguments)}}},kr={readContext:tl,use:Wu,useCallback:qr,useContext:tl,useEffect:af,useImperativeHandle:wr,useInsertionEffect:Rr,useLayoutEffect:Hr,useMemo:Gr,useReducer:Iu,useRef:Cr,useState:function(){return Iu(ye)},useDebugValue:nf,useDeferredValue:function(t,l){var e=Yt();return Yr(e,pt.memoizedState,t,l)},useTransition:function(){var t=Iu(ye)[0],l=Yt().memoizedState;return[typeof t=="boolean"?t:qn(t),l]},useSyncExternalStore:gr,useId:Xr,useHostTransitionStatus:ff,useFormState:jr,useActionState:jr,useOptimistic:function(t,l){var e=Yt();return Sr(e,pt,t,l)},useMemoCache:Ic,useCacheRefresh:Zr,useEffectEvent:Ur},a1={readContext:tl,use:Wu,useCallback:qr,useContext:tl,useEffect:af,useImperativeHandle:wr,useInsertionEffect:Rr,useLayoutEffect:Hr,useMemo:Gr,useReducer:tf,useRef:Cr,useState:function(){return tf(ye)},useDebugValue:nf,useDeferredValue:function(t,l){var e=Yt();return pt===null?uf(e,t,l):Yr(e,pt.memoizedState,t,l)},useTransition:function(){var t=tf(ye)[0],l=Yt().memoizedState;return[typeof t=="boolean"?t:qn(t),l]},useSyncExternalStore:gr,useId:Xr,useHostTransitionStatus:ff,useFormState:Mr,useActionState:Mr,useOptimistic:function(t,l){var e=Yt();return pt!==null?Sr(e,pt,t,l):(e.baseState=t,[t,e.queue.dispatch])},useMemoCache:Ic,useCacheRefresh:Zr,useEffectEvent:Ur};function of(t,l,e,a){l=t.memoizedState,e=e(a,l),e=e==null?l:k({},l,e),t.memoizedState=e,t.lanes===0&&(t.updateQueue.baseState=e)}var rf={enqueueSetState:function(t,l,e){t=t._reactInternals;var a=zl(),n=Ue(a);n.payload=l,e!=null&&(n.callback=e),l=Re(t,n,a),l!==null&&(yl(l,t,a),Un(l,t,a))},enqueueReplaceState:function(t,l,e){t=t._reactInternals;var a=zl(),n=Ue(a);n.tag=1,n.payload=l,e!=null&&(n.callback=e),l=Re(t,n,a),l!==null&&(yl(l,t,a),Un(l,t,a))},enqueueForceUpdate:function(t,l){t=t._reactInternals;var e=zl(),a=Ue(e);a.tag=2,l!=null&&(a.callback=l),l=Re(t,a,e),l!==null&&(yl(l,t,e),Un(l,t,e))}};function Wr(t,l,e,a,n,u,i){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,i):l.prototype&&l.prototype.isPureReactComponent?!_n(e,a)||!_n(n,u):!0}function Ir(t,l,e,a){t=l.state,typeof l.componentWillReceiveProps=="function"&&l.componentWillReceiveProps(e,a),typeof l.UNSAFE_componentWillReceiveProps=="function"&&l.UNSAFE_componentWillReceiveProps(e,a),l.state!==t&&rf.enqueueReplaceState(l,l.state,null)}function ma(t,l){var e=l;if("ref"in l){e={};for(var a in l)a!=="ref"&&(e[a]=l[a])}if(t=t.defaultProps){e===l&&(e=k({},e));for(var n in t)e[n]===void 0&&(e[n]=t[n])}return e}function Pr(t){Mu(t)}function td(t){console.error(t)}function ld(t){Mu(t)}function ai(t,l){try{var e=t.onUncaughtError;e(l.value,{componentStack:l.stack})}catch(a){setTimeout(function(){throw a})}}function ed(t,l,e){try{var a=t.onCaughtError;a(e.value,{componentStack:e.stack,errorBoundary:l.tag===1?l.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function df(t,l,e){return e=Ue(e),e.tag=3,e.payload={element:null},e.callback=function(){ai(t,l)},e}function ad(t){return t=Ue(t),t.tag=3,t}function nd(t,l,e,a){var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var u=a.value;t.payload=function(){return n(u)},t.callback=function(){ed(l,e,a)}}var i=e.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){ed(l,e,a),typeof n!="function"&&(Le===null?Le=new Set([this]):Le.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function n1(t,l,e,a,n){if(e.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(l=e.alternate,l!==null&&ia(l,e,n,!0),e=ll.current,e!==null){switch(e.tag){case 31:case 13:case 19:return cl===null?Ei():e.alternate===null&&wt===0&&(wt=3),e.flags&=-257,e.flags|=65536,e.lanes=n,a===Qu?e.flags|=16384:(l=e.updateQueue,l===null?e.updateQueue=new Set([a]):l.add(a),kf(t,a,n)),!1;case 22:return e.flags|=65536,a===Qu?e.flags|=16384:(l=e.updateQueue,l===null?(l={transitions:null,markerInstances:null,retryQueue:new Set([a])},e.updateQueue=l):(e=l.retryQueue,e===null?l.retryQueue=new Set([a]):e.add(a)),kf(t,a,n)),!1}throw Error(h(435,e.tag))}return kf(t,a,n),Ei(),!1}if(lt)return l=ll.current,l!==null?((l.flags&65536)===0&&(l.flags|=256),l.flags|=65536,l.lanes=n,a!==Cc&&(t=Error(h(422),{cause:a}),jn(Ul(t,e)))):(a!==Cc&&(l=Error(h(423),{cause:a}),jn(Ul(l,e))),t=t.current.alternate,t.flags|=65536,n&=-n,t.lanes|=n,a=Ul(a,e),n=df(t.stateNode,a,n),Vc(t,n),wt!==4&&(wt=2)),!1;var u=Error(h(520),{cause:a});if(u=Ul(u,e),Jn===null?Jn=[u]:Jn.push(u),wt!==4&&(wt=2),l===null)return!0;a=Ul(a,e),e=l;do{switch(e.tag){case 3:return e.flags|=65536,t=n&-n,e.lanes|=t,t=df(e.stateNode,a,t),Vc(e,t),!1;case 1:if(l=e.type,u=e.stateNode,(e.flags&128)===0&&(typeof l.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Le===null||!Le.has(u))))return e.flags|=65536,n&=-n,e.lanes|=n,n=ad(n),nd(n,t,e,a),Vc(e,n),!1;break;case 22:if(e.memoizedState!==null)return e.flags|=65536,!1}e=e.return}while(e!==null);return!1}var hf=Error(h(461)),Xt=!1;function Jt(t,l,e,a){l.child=t===null?fr(l,null,e,a):da(l,t.child,e,a)}function ud(t,l,e,a,n){e=e.render;var u=l.ref;if("ref"in a){var i={};for(var c in a)c!=="ref"&&(i[c]=a[c])}else i=a;return ca(l),a=$c(t,l,e,i,u,n),c=Fc(),t!==null&&!Xt?(kc(t,l,n),be(t,l,n)):(lt&&c&&Bu(l),l.flags|=1,Jt(t,l,a,n),l.child)}function id(t,l,e,a,n){if(t===null){var u=e.type;return typeof u=="function"&&!Oc(u)&&u.defaultProps===void 0&&e.compare===null?(l.tag=15,l.type=u,cd(t,l,u,a,n)):(t=Ru(e.type,null,a,l,l.mode,n),t.ref=l.ref,t.return=l,l.child=t)}if(u=t.child,!Sf(t,n)){var i=u.memoizedProps;if(e=e.compare,e=e!==null?e:_n,e(i,a)&&t.ref===l.ref)return be(t,l,n)}return l.flags|=1,t=de(u,a),t.ref=l.ref,t.return=l,l.child=t}function cd(t,l,e,a,n){if(t!==null){var u=t.memoizedProps;if(_n(u,a)&&t.ref===l.ref)if(Xt=!1,l.pendingProps=a=u,Sf(t,n))(t.flags&131072)!==0&&(Xt=!0);else return l.lanes=t.lanes,be(t,l,n)}return mf(t,l,e,a,n)}function fd(t,l,e,a){var n=a.children,u=t!==null?t.memoizedState:null;if(t===null&&l.stateNode===null&&(l.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((l.flags&128)!==0){if(u=u!==null?u.baseLanes|e:e,t!==null){for(a=l.child=t.child,n=0;a!==null;)n=n|a.lanes|a.childLanes,a=a.sibling;a=n&~u}else a=0,l.child=null;return sd(t,l,u,e,a)}if((e&536870912)!==0)l.memoizedState={baseLanes:0,cachePool:null},t!==null&&Vu(l,u!==null?u.cachePool:null),u!==null?rr(l,u):Qc(),dr(l);else return a=l.lanes=536870912,sd(t,l,u!==null?u.baseLanes|e:e,e,a)}else u!==null?(Vu(l,u.cachePool),rr(l,u),we(),l.memoizedState=null):(t!==null&&Vu(l,null),Qc(),we());return Jt(t,l,n,e),l.child}function Yn(t,l){return t!==null&&t.tag===22||l.stateNode!==null||(l.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.sibling}function sd(t,l,e,a,n){var u=wc();return u=u===null?null:{parent:Lt._currentValue,pool:u},l.memoizedState={baseLanes:e,cachePool:u},t!==null&&Vu(l,null),Qc(),dr(l),t!==null&&ia(t,l,a,!0),l.childLanes=n,null}function ni(t,l){return l=ui({mode:l.mode,children:l.children},t.mode),l.ref=t.ref,t.child=l,l.return=t,l}function od(t,l,e){return da(l,t.child,null,e),t=ni(l,l.pendingProps),t.flags|=2,_l(l),l.memoizedState=null,t}function u1(t,l,e){var a=l.pendingProps,n=(l.flags&128)!==0;if(l.flags&=-129,t===null){if(lt){if(a.mode==="hidden")return t=ni(l,a),l.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Yn(null,t);if(Zc(l),(t=Ot)?(t=Bh(t,Bl),t=t!==null&&t.data==="&"?t:null,t!==null&&(l.memoizedState={dehydrated:t,treeContext:Oe!==null?{id:kl,overflow:Wl}:null,retryLane:536870912,hydrationErrors:null},e=Jo(t),e.return=l,l.child=e,Ft=l,Ot=null)):t=null,t===null)throw ze(l);return l.lanes=536870912,null}return ni(l,a)}var u=t.memoizedState;if(u!==null){var i=u.dehydrated;if(Zc(l),n)if(l.flags&256)l.flags&=-257,l=od(t,l,e);else if(l.memoizedState!==null)l.child=t.child,l.flags|=128,l=null;else throw Error(h(558));else if(Xt||ia(t,l,e,!1),n=(e&t.childLanes)!==0,Xt||n){if(He.current===null){if(a=Tt,a!==null&&(i=Fs(a,e),i!==0&&i!==u.retryLane))throw u.retryLane=i,ea(t,i),yl(a,t,i),hf;Ei()}l=od(t,l,e)}else t=u.treeContext,Ot=ql(i.nextSibling),Ft=l,lt=!0,je=null,Bl=!1,t!==null&&ko(l,t),l=ni(l,a),l.flags|=134221824;return l}return t=de(t.child,{mode:a.mode,children:a.children}),t.ref=l.ref,l.child=t,t.return=l,t}function Xa(t,l){var e=l.ref;if(e===null)t!==null&&t.ref!==null&&(l.flags|=4194816);else{if(typeof e!="function"&&typeof e!="object")throw Error(h(284));(t===null||t.ref!==e)&&(l.flags|=4194816)}}function mf(t,l,e,a,n){return ca(l),e=$c(t,l,e,a,void 0,n),a=Fc(),t!==null&&!Xt?(kc(t,l,n),be(t,l,n)):(lt&&a&&Bu(l),l.flags|=1,Jt(t,l,e,n),l.child)}function rd(t,l,e,a,n,u){return ca(l),l.updateQueue=null,e=mr(l,a,e,n),hr(t),a=Fc(),t!==null&&!Xt?(kc(t,l,u),be(t,l,u)):(lt&&a&&Bu(l),l.flags|=1,Jt(t,l,e,u),l.child)}function dd(t,l,e,a,n){if(ca(l),l.stateNode===null){var u=Ra,i=e.contextType;typeof i=="object"&&i!==null&&(u=tl(i)),u=new e(a,u),l.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=rf,l.stateNode=u,u._reactInternals=l,u=l.stateNode,u.props=a,u.state=l.memoizedState,u.refs={},Gc(l),i=e.contextType,u.context=typeof i=="object"&&i!==null?tl(i):Ra,u.state=l.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(of(l,e,i,a),u.state=l.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(i=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),i!==u.state&&rf.enqueueReplaceState(u,u.state,null),Hn(l,a,u,n),Rn(),u.state=l.memoizedState),typeof u.componentDidMount=="function"&&(l.flags|=4194308),a=!0}else if(t===null){u=l.stateNode;var c=l.memoizedProps,s=ma(e,c);u.props=s;var g=u.context,x=e.contextType;i=Ra,typeof x=="object"&&x!==null&&(i=tl(x));var p=e.getDerivedStateFromProps;x=typeof p=="function"||typeof u.getSnapshotBeforeUpdate=="function",c=l.pendingProps!==c,x||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(c||g!==i)&&Ir(l,u,a,i),De=!1;var d=l.memoizedState;u.state=d,Hn(l,a,u,n),Rn(),g=l.memoizedState,c||d!==g||De?(typeof p=="function"&&(of(l,e,p,a),g=l.memoizedState),(s=De||Wr(l,e,s,a,d,g,i))?(x||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(l.flags|=4194308)):(typeof u.componentDidMount=="function"&&(l.flags|=4194308),l.memoizedProps=a,l.memoizedState=g),u.props=a,u.state=g,u.context=i,a=s):(typeof u.componentDidMount=="function"&&(l.flags|=4194308),a=!1)}else{u=l.stateNode,Yc(t,l),i=l.memoizedProps,x=ma(e,i),u.props=x,p=l.pendingProps,d=u.context,g=e.contextType,s=Ra,typeof g=="object"&&g!==null&&(s=tl(g)),c=e.getDerivedStateFromProps,(g=typeof c=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(i!==p||d!==s)&&Ir(l,u,a,s),De=!1,d=l.memoizedState,u.state=d,Hn(l,a,u,n),Rn();var b=l.memoizedState;i!==p||d!==b||De||t!==null&&t.dependencies!==null&&Gu(t.dependencies)?(typeof c=="function"&&(of(l,e,c,a),b=l.memoizedState),(x=De||Wr(l,e,x,a,d,b,s)||t!==null&&t.dependencies!==null&&Gu(t.dependencies))?(g||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(a,b,s),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(a,b,s)),typeof u.componentDidUpdate=="function"&&(l.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(l.flags|=1024)):(typeof u.componentDidUpdate!="function"||i===t.memoizedProps&&d===t.memoizedState||(l.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||i===t.memoizedProps&&d===t.memoizedState||(l.flags|=1024),l.memoizedProps=a,l.memoizedState=b),u.props=a,u.state=b,u.context=s,a=x):(typeof u.componentDidUpdate!="function"||i===t.memoizedProps&&d===t.memoizedState||(l.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||i===t.memoizedProps&&d===t.memoizedState||(l.flags|=1024),a=!1)}return u=a,Xa(t,l),a=(l.flags&128)!==0,u||a?(u=l.stateNode,e=a&&typeof e.getDerivedStateFromError!="function"?null:u.render(),l.flags|=1,t!==null&&a?(l.child=da(l,t.child,null,n),l.child=da(l,null,e,n)):Jt(t,l,e,n),l.memoizedState=u.state,t=l.child):t=be(t,l,n),t}function hd(t,l,e,a){return na(),l.flags|=256,Jt(t,l,e,a),l.child}var gf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function vf(t){return{baseLanes:t,cachePool:er()}}function yf(t,l,e){return t=t!==null?t.childLanes&~e:0,l&&(t|=jl),t}function md(t,l,e){var a=l.pendingProps,n=!1,u=(l.flags&128)!==0,i;if((i=u)||(i=t!==null&&t.memoizedState===null?!1:(el.current&2)!==0),i&&(n=!0,l.flags&=-129),i=(l.flags&32)!==0,l.flags&=-33,t===null){if(lt){if(n?Be(l):we(),(t=Ot)?(t=Bh(t,Bl),t=t!==null&&t.data!=="&"?t:null,t!==null&&(l.memoizedState={dehydrated:t,treeContext:Oe!==null?{id:kl,overflow:Wl}:null,retryLane:536870912,hydrationErrors:null},e=Jo(t),e.return=l,l.child=e,Ft=l,Ot=null)):t=null,t===null)throw ze(l);return vs(t)?l.lanes=32:l.lanes=536870912,null}return u=a.children,a=a.fallback,n?(we(),n=l.mode,u=ui({mode:"hidden",children:u},n),a=aa(a,n,e,null),u.return=l,a.return=l,u.sibling=a,l.child=u,a=l.child,a.memoizedState=vf(e),a.childLanes=yf(t,i,e),l.memoizedState=gf,Yn(null,a)):(Be(l),bf(l,u))}var c=t.memoizedState;if(c!==null){var s=c.dehydrated;if(s!==null)return i1(t,l,u,i,a,s,c,e)}return n?(we(),n=a.fallback,u=l.mode,c=t.child,s=c.sibling,a=de(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,s!==null?n=de(s,n):(n=aa(n,u,e,null),n.flags|=2),n.return=l,a.return=l,a.sibling=n,l.child=a,Yn(null,a),a=l.child,n=t.child.memoizedState,n===null?n=vf(e):(u=n.cachePool,u!==null?(c=Lt._currentValue,u=u.parent!==c?{parent:c,pool:c}:u):u=er(),n={baseLanes:n.baseLanes|e,cachePool:u}),a.memoizedState=n,a.childLanes=yf(t,i,e),l.memoizedState=gf,Yn(t.child,a)):(Be(l),e=t.child,t=e.sibling,e=de(e,{mode:"visible",children:a.children}),e.return=l,e.sibling=null,t!==null&&(i=l.deletions,i===null?(l.deletions=[t],l.flags|=16):i.push(t)),l.child=e,l.memoizedState=null,e)}function bf(t,l){return l=ui({mode:"visible",children:l},t.mode),l.return=t,t.child=l}function ui(t,l){return t=hl(22,t,null,l),t.lanes=0,t}function ii(t,l,e){return da(l,t.child,null,e),t=bf(l,l.pendingProps.children),t.flags|=2,l.memoizedState=null,t}function i1(t,l,e,a,n,u,i,c){if(e)return l.flags&256?(Be(l),l.flags&=-257,ii(t,l,c)):l.memoizedState!==null?(we(),l.child=t.child,l.flags|=128,null):(we(),u=n.fallback,i=l.mode,n=ui({mode:"visible",children:n.children},i),u=aa(u,i,c,null),u.flags|=2,n.return=l,u.return=l,n.sibling=u,l.child=n,da(l,t.child,null,c),n=l.child,n.memoizedState=vf(c),n.childLanes=yf(t,a,c),l.memoizedState=gf,Yn(null,n));if(Be(l),vs(u)){if(a=u.nextSibling&&u.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(n=Error(h(419)),n.stack="",n.digest=a,jn({value:n,source:null,stack:null})),ii(t,l,c)}if(Xt||ia(t,l,c,!1),a=(c&t.childLanes)!==0,Xt||a){if(He.current!==null)return ii(t,l,c);if(a=Tt,a!==null&&(n=Fs(a,c),n!==0&&n!==i.retryLane))throw i.retryLane=n,ea(t,n),yl(a,t,n),hf;return gs(u)||Ei(),ii(t,l,c)}return gs(u)?(l.flags|=192,l.child=t.child,null):(t=i.treeContext,Ot=ql(u.nextSibling),Ft=l,lt=!0,je=null,Bl=!1,t!==null&&ko(l,t),l=bf(l,n.children),l.flags|=134221824,l)}function gd(t,l,e){t.lanes|=l;var a=t.alternate;a!==null&&(a.lanes|=l),qu(t.return,l,e)}function vd(t){for(var l=null;t!==null;){var e=t.alternate;e!==null&&Ju(e)===null&&(l=t),t=t.sibling}return l}function ci(t,l,e,a,n,u){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:l,rendering:null,renderingStartTime:0,last:a,tail:e,tailMode:n,treeForkCount:u}:(i.isBackwards=l,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=e,i.tailMode=n,i.treeForkCount=u)}function xf(t){var l=t.child;for(t.child=null;l!==null;){var e=l.sibling;l.sibling=t.child,t.child=l,l=e}}function Nf(t,l,e){var a=l.pendingProps,n=a.revealOrder,u=a.tail;a=a.children;var i=el.current;if(l.flags&128)return Bn(l,i),null;var c=(i&2)!==0;if(c?(i=i&1|2,l.flags|=128):i&=1,Bn(l,i),n==="backwards"&&t!==null?(xf(t),Jt(t,l,a,e),xf(t)):Jt(t,l,a,e),a=lt?On:0,!c&&t!==null&&(t.flags&128)!==0)t:for(t=l.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&gd(t,e,l);else if(t.tag===19)gd(t,e,l);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===l)break t;for(;t.sibling===null;){if(t.return===null||t.return===l)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(n){case"backwards":e=vd(l.child),e===null?(n=l.child,l.child=null):(n=e.sibling,e.sibling=null,xf(l)),ci(l,!0,n,null,u,a);break;case"unstable_legacy-backwards":for(e=null,n=l.child,l.child=null;n!==null;){if(t=n.alternate,t!==null&&Ju(t)===null){l.child=n;break}t=n.sibling,n.sibling=e,e=n,n=t}ci(l,!0,e,null,u,a);break;case"together":ci(l,!1,null,null,void 0,a);break;case"independent":l.memoizedState=null;break;default:e=vd(l.child),e===null?(n=l.child,l.child=null):(n=e.sibling,e.sibling=null),ci(l,!1,n,e,u,a)}return l.child}function yd(t,l,e){var a=l.pendingProps;return Me(l,l.type,a.value),Jt(t,l,a.children,e),l.child}function be(t,l,e){if(t!==null&&(l.dependencies=t.dependencies),Ve|=l.lanes,(e&l.childLanes)===0)if(t!==null){if(ia(t,l,e,!1),(e&l.childLanes)===0)return null}else return null;if(t!==null&&l.child!==t.child)throw Error(h(153));if(l.child!==null){for(t=l.child,e=de(t,t.pendingProps),l.child=e,e.return=l;t.sibling!==null;)t=t.sibling,e=e.sibling=de(t,t.pendingProps),e.return=l;e.sibling=null}return l.child}function Sf(t,l){return(t.lanes&l)!==0?!0:(t=t.dependencies,!!(t!==null&&Gu(t)))}function c1(t,l,e){switch(l.tag){case 3:du(l,l.stateNode.containerInfo),Me(l,Lt,t.memoizedState.cache),na();break;case 27:case 5:Ji(l);break;case 4:du(l,l.stateNode.containerInfo);break;case 10:Me(l,l.type,l.memoizedProps.value);break;case 31:if(l.memoizedState!==null)return l.flags|=128,Zc(l),null;break;case 13:var a=l.memoizedState;if(a!==null){if(a.dehydrated!==null)return Be(l),l.flags|=128,null;a=ia(t,l,e,!1);var n=l.child.childLanes;return a||(e&n)!==0?md(t,l,e):(Be(l),t=be(t,l,e),t!==null?t.sibling:null)}Be(l);break;case 19:if(l.flags&128)return Nf(t,l,e);if(n=(t.flags&128)!==0,a=(e&l.childLanes)!==0,a||(ia(t,l,e,!1),a=(e&l.childLanes)!==0),n){if(a)return Nf(t,l,e);l.flags|=128}if(n=l.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),Bn(l,el.current),a)break;return null;case 22:return l.lanes=0,fd(t,l,e,l.pendingProps);case 24:Me(l,Lt,t.memoizedState.cache)}return be(t,l,e)}function bd(t,l,e){if(t!==null)if(t.memoizedProps!==l.pendingProps)Xt=!0;else{if(!Sf(t,e)&&(l.flags&128)===0)return Xt=!1,c1(t,l,e);Xt=(t.flags&131072)!==0}else Xt=!1,lt&&(l.flags&1048576)!==0&&Fo(l,On,l.index);switch(l.lanes=0,l.tag){case 16:t:{var a=l.pendingProps;if(t=oa(l.elementType),l.type=t,typeof t=="function")Oc(t)?(a=ma(t,a),l.tag=1,l=dd(null,l,t,a,e)):(l.tag=0,l=mf(null,l,t,a,e));else{if(t!=null){var n=t.$$typeof;if(n===j){l.tag=11,l=ud(null,l,t,a,e);break t}else if(n===vt){l.tag=14,l=id(null,l,t,a,e);break t}else if(n===_t){l.tag=10,l.type=t,l=yd(null,l,e);break t}}throw l=ot(t)||t,Error(h(306,l,""))}}return l;case 0:return mf(t,l,l.type,l.pendingProps,e);case 1:return a=l.type,n=ma(a,l.pendingProps),dd(t,l,a,n,e);case 3:t:{if(du(l,l.stateNode.containerInfo),t===null)throw Error(h(387));a=l.pendingProps;var u=l.memoizedState;n=u.element,Yc(t,l),Hn(l,a,null,e);var i=l.memoizedState;if(a=i.cache,Me(l,Lt,a),a!==u.cache&&Rc(l,[Lt],e,!0),Rn(),a=i.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:i.cache},l.updateQueue.baseState=u,l.memoizedState=u,l.flags&256){l=hd(t,l,a,e);break t}else if(a!==n){n=Ul(Error(h(424)),l),jn(n),l=hd(t,l,a,e);break t}else{switch(t=l.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ot=ql(t.firstChild),Ft=l,lt=!0,je=null,Bl=!0,e=fr(l,null,a,e),l.child=e;e;)e.flags=e.flags&-3|134221824,e=e.sibling}else{if(na(),a===n){l=be(t,l,e);break t}Jt(t,l,a,e)}l=l.child}return l;case 26:return Xa(t,l),t===null?(e=Qh(l.type,null,l.pendingProps,null))?l.memoizedState=e:lt||(l.stateNode=ph(l.type,l.pendingProps,pe.current,l)):l.memoizedState=Qh(l.type,t.memoizedProps,l.pendingProps,t.memoizedState),null;case 27:return Ji(l),t===null&&lt&&(a=l.stateNode=Gh(l.type,l.pendingProps,pe.current),Ft=l,Bl=!0,n=Ot,Ze(l.type)?(ys=n,Ot=ql(a.firstChild)):Ot=n),Jt(t,l,l.pendingProps.children,e),Xa(t,l),t===null&&(l.flags|=4194304),l.child;case 5:return t===null&&lt&&((n=a=Ot)&&(a=lg(a,l.type,l.pendingProps,Bl),a!==null?(l.stateNode=a,Ft=l,Ot=ql(a.firstChild),Bl=!1,n=!0):n=!1),n||ze(l)),Ji(l),n=l.type,u=l.pendingProps,i=t!==null?t.memoizedProps:null,a=u.children,fs(n,u)?a=null:i!==null&&fs(n,i)&&(l.flags|=32),l.memoizedState!==null&&(n=$c(t,l,km,null,null,e),sn._currentValue=n),Xa(t,l),Jt(t,l,a,e),l.child;case 6:return t===null&&lt&&((t=e=Ot)&&(e=eg(e,l.pendingProps,Bl),e!==null?(l.stateNode=e,Ft=l,Ot=null,t=!0):t=!1),t||ze(l)),null;case 13:return md(t,l,e);case 4:return du(l,l.stateNode.containerInfo),a=l.pendingProps,t===null?l.child=da(l,null,a,e):Jt(t,l,a,e),l.child;case 11:return ud(t,l,l.type,l.pendingProps,e);case 7:return a=l.pendingProps,Xa(t,l),Jt(t,l,a,e),l.child;case 8:return Jt(t,l,l.pendingProps.children,e),l.child;case 12:return Jt(t,l,l.pendingProps.children,e),l.child;case 10:return yd(t,l,e);case 9:return n=l.type._context,a=l.pendingProps.children,ca(l),n=tl(n),a=a(n),l.flags|=1,Jt(t,l,a,e),l.child;case 14:return id(t,l,l.type,l.pendingProps,e);case 15:return cd(t,l,l.type,l.pendingProps,e);case 19:return Nf(t,l,e);case 31:return u1(t,l,e);case 22:return fd(t,l,e,l.pendingProps);case 24:return ca(l),a=tl(Lt),t===null?(n=wc(),n===null&&(n=Tt,u=Hc(),n.pooledCache=u,u.refCount++,u!==null&&(n.pooledCacheLanes|=e),n=u),l.memoizedState={parent:a,cache:n},Gc(l),Me(l,Lt,n)):((t.lanes&e)!==0&&(Yc(t,l),Hn(l,null,null,e),Rn()),n=t.memoizedState,u=l.memoizedState,n.parent!==a?(n={parent:a,cache:a},l.memoizedState=n,l.lanes===0&&(l.memoizedState=l.updateQueue.baseState=n),Me(l,Lt,a)):(a=u.cache,Me(l,Lt,a),a!==n.cache&&Rc(l,[Lt],e,!0))),Jt(t,l,l.pendingProps.children,e),l.child;case 30:return l.stateNode===null&&(l.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=l.pendingProps,a.name!=null&&a.name!=="auto"?l.flags|=t===null?18882560:18874368:lt&&Bu(l),t!==null&&t.memoizedProps.name!==a.name?l.flags|=4194816:Xa(t,l),Jt(t,l,a.children,e),l.child;case 29:throw l.pendingProps}throw Error(h(156,l.tag))}function xe(t){t.flags|=4}function pf(t,l,e,a,n){var u;if((u=(t.mode&32)!==0)&&(u=e===null?Jh(l,a):Jh(l,a)&&(a.src!==e.src||a.srcSet!==e.srcSet)),u){if(t.flags|=16777216,(n&335544128)===n)if(t.stateNode.complete)t.flags|=8192;else if(Pd())t.flags|=8192;else throw ra=Qu,qc}else t.flags&=-16777217}function xd(t,l){if(l.type!=="stylesheet"||(l.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!$h(l))if(Pd())t.flags|=8192;else throw ra=Qu,qc}function fi(t,l){l!==null&&(t.flags|=4),t.flags&16384&&(l=t.tag!==22?Ks():536870912,t.lanes|=l,Fa|=l)}function Vn(t,l){if(!lt)switch(t.tailMode){case"visible":break;case"collapsed":for(var e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?l||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null;break;default:for(l=t.tail,e=null;l!==null;)l.alternate!==null&&(e=l),l=l.sibling;e===null?t.tail=null:e.sibling=null}}function jt(t){var l=t.alternate!==null&&t.alternate.child===t.child,e=0,a=0;if(l)for(var n=t.child;n!==null;)e|=n.lanes|n.childLanes,a|=n.subtreeFlags&1206910976,a|=n.flags&1206910976,n.return=t,n=n.sibling;else for(n=t.child;n!==null;)e|=n.lanes|n.childLanes,a|=n.subtreeFlags,a|=n.flags,n.return=t,n=n.sibling;return t.subtreeFlags|=a,t.childLanes=e,l}function f1(t,l,e){var a=l.pendingProps;switch(Mc(l),l.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return jt(l),null;case 1:return jt(l),null;case 3:return e=l.stateNode,a=null,t!==null&&(a=t.memoizedState.cache),l.memoizedState.cache!==a&&(l.flags|=2048),ge(Lt),Sa(),e.pendingContext&&(e.context=e.pendingContext,e.pendingContext=null),(t===null||t.child===null)&&(wa(l)?xe(l):t===null||t.memoizedState.isDehydrated&&(l.flags&256)===0||(l.flags|=1024,Dc())),jt(l),null;case 26:var n=l.type,u=l.memoizedState;return t===null?(xe(l),u!==null?(jt(l),xd(l,u)):(jt(l),pf(l,n,null,a,e))):u?u!==t.memoizedState?(xe(l),jt(l),xd(l,u)):(jt(l),l.flags&=-16777217):(t=t.memoizedProps,t!==a&&xe(l),jt(l),pf(l,n,t,a,e)),null;case 27:if(hu(l),e=pe.current,n=l.type,t!==null&&l.stateNode!=null)t.memoizedProps!==a&&xe(l);else{if(!a){if(l.stateNode===null)throw Error(h(166));return jt(l),l.subtreeFlags&=-33554433,null}t=$l.current,wa(l)?Wo(l):(t=Gh(n,a,e),l.stateNode=t,xe(l))}return jt(l),l.subtreeFlags&=-33554433,null;case 5:if(hu(l),n=l.type,t!==null&&l.stateNode!=null)t.memoizedProps!==a&&xe(l);else{if(!a){if(l.stateNode===null)throw Error(h(166));return jt(l),l.subtreeFlags&=-33554433,null}if(u=$l.current,wa(l))Wo(l);else{var i=In(pe.current);switch(u){case 1:u=i.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:u=i.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":u=i.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":u=i.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":u=i.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof a.is=="string"?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?u.multiple=!0:a.size&&(u.size=a.size);break;default:u=typeof a.is=="string"?i.createElement(n,{is:a.is}):i.createElement(n)}}u[Pt]=l,u[dl]=a;t:for(i=l.child;i!==null;){if(i.tag===5||i.tag===6)u.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===l)break t;for(;i.sibling===null;){if(i.return===null||i.return===l)break t;i=i.return}i.sibling.return=i.return,i=i.sibling}l.stateNode=u;t:switch(nl(u,n,a),n){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break t;case"img":a=!0;break t;default:a=!1}a&&xe(l)}}return jt(l),l.subtreeFlags&=-33554433,pf(l,l.type,t===null?null:t.memoizedProps,l.pendingProps,e),null;case 6:if(t&&l.stateNode!=null)t.memoizedProps!==a&&xe(l);else{if(typeof a!="string"&&l.stateNode===null)throw Error(h(166));if(t=pe.current,wa(l)){if(t=l.stateNode,e=l.memoizedProps,a=null,n=Ft,n!==null)switch(n.tag){case 27:case 5:a=n.memoizedProps}t[Pt]=l,t=!!(t.nodeValue===e||a!==null&&a.suppressHydrationWarning===!0||bh(t.nodeValue,e)),t||ze(l,!0)}else t=In(t).createTextNode(a),t[Pt]=l,l.stateNode=t}return jt(l),null;case 31:if(e=l.memoizedState,t===null||t.memoizedState!==null){if(a=wa(l),e!==null){if(t===null){if(!a)throw Error(h(318));if(t=l.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(h(557));t[Pt]=l}else na(),(l.flags&128)===0&&(l.memoizedState=null),l.flags|=4;jt(l),t=!1}else e=Dc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=e),t=!0;if(!t)return l.flags&256?(_l(l),l):(_l(l),null);if((l.flags&128)!==0)throw Error(h(558))}return jt(l),null;case 13:if(a=l.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(n=wa(l),a!==null&&a.dehydrated!==null){if(t===null){if(!n)throw Error(h(318));if(n=l.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(h(317));n[Pt]=l}else na(),(l.flags&128)===0&&(l.memoizedState=null),l.flags|=4;jt(l),n=!1}else n=Dc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),n=!0;if(!n)return l.flags&256?(_l(l),l):(_l(l),null)}return _l(l),(l.flags&128)!==0?(l.lanes=e,l):(e=a!==null,t=t!==null&&t.memoizedState!==null,e&&(a=l.child,n=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(n=a.alternate.memoizedState.cachePool.pool),u=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(u=a.memoizedState.cachePool.pool),u!==n&&(a.flags|=2048)),e!==t&&e&&(l.child.flags|=8192),fi(l,l.updateQueue),jt(l),null);case 4:return Sa(),t===null&&as(l.stateNode.containerInfo),l.flags|=67108864,jt(l),null;case 10:return ge(l.type),jt(l),null;case 19:if(Kc(l),a=l.memoizedState,a===null)return jt(l),null;if(n=(l.flags&128)!==0,u=a.rendering,u===null)if(n)Vn(a,!1);else{if(wt!==0||t!==null&&(t.flags&128)!==0)for(t=l.child;t!==null;){if(u=Ju(t),u!==null){for(l.flags|=128,Vn(a,!1),t=u.updateQueue,l.updateQueue=t,fi(l,t),l.subtreeFlags=0,t=e,e=l.child;e!==null;)Ko(e,t),e=e.sibling;return Bn(l,el.current&1|2),lt&&he(l,a.treeForkCount),l.child}t=t.sibling}a.tail!==null&&Nl()>Ni&&(l.flags|=128,n=!0,Vn(a,!1),l.lanes=4194304)}else{if(!n)if(t=Ju(u),t!==null){if(l.flags|=128,n=!0,t=t.updateQueue,l.updateQueue=t,fi(l,t),Vn(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!u.alternate&&!lt)return jt(l),null}else 2*Nl()-a.renderingStartTime>Ni&&e!==536870912&&(l.flags|=128,n=!0,Vn(a,!1),l.lanes=4194304);a.isBackwards?(u.sibling=l.child,l.child=u):(t=a.last,t!==null?t.sibling=u:l.child=u,a.last=u)}if(a.tail!==null){t=a.tail;t:{for(e=t;e!==null;){if(e.alternate!==null){e=!1;break t}e=e.sibling}e=!0}return a.rendering=t,a.tail=t.sibling,a.renderingStartTime=Nl(),t.sibling=null,u=el.current,u=n?u&1|2:u&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!e||lt?Bn(l,u):(e=u,At(ll,l),At(el,e),cl===null&&(cl=l)),lt&&he(l,a.treeForkCount),t}return jt(l),null;case 22:case 23:return _l(l),Xc(),a=l.memoizedState!==null,t!==null?t.memoizedState!==null!==a&&(l.flags|=8192):a&&(l.flags|=8192),a?(e&536870912)!==0&&(l.flags&128)===0&&(jt(l),l.subtreeFlags&6&&(l.flags|=8192)):jt(l),e=l.updateQueue,e!==null&&fi(l,e.retryQueue),e=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),a=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(a=l.memoizedState.cachePool.pool),a!==e&&(l.flags|=2048),t!==null&&It(sa),null;case 24:return e=null,t!==null&&(e=t.memoizedState.cache),l.memoizedState.cache!==e&&(l.flags|=2048),ge(Lt),jt(l),null;case 25:return null;case 30:return l.flags|=33554432,jt(l),null}throw Error(h(156,l.tag))}function s1(t,l){switch(Mc(l),l.tag){case 1:return t=l.flags,t&65536?(l.flags=t&-65537|128,l):null;case 3:return ge(Lt),Sa(),t=l.flags,(t&65536)!==0&&(t&128)===0?(l.flags=t&-65537|128,l):null;case 26:case 27:case 5:return hu(l),null;case 31:if(l.memoizedState!==null){if(_l(l),l.alternate===null)throw Error(h(340));na()}return t=l.flags,t&65536?(l.flags=t&-65537|128,l):null;case 13:if(_l(l),t=l.memoizedState,t!==null&&t.dehydrated!==null){if(l.alternate===null)throw Error(h(340));na()}return t=l.flags,t&65536?(l.flags=t&-65537|128,l):null;case 19:return Kc(l),t=l.flags,t&65536?(l.flags=t&-65537|128,t=l.memoizedState,t!==null&&(t.rendering=null,t.tail=null),l.flags|=4,l):null;case 4:return Sa(),null;case 10:return ge(l.type),null;case 22:case 23:return _l(l),Xc(),t!==null&&It(sa),t=l.flags,t&65536?(l.flags=t&-65537|128,l):null;case 24:return ge(Lt),null;case 25:return null;default:return null}}function Nd(t,l){switch(Mc(l),l.tag){case 3:ge(Lt),Sa();break;case 26:case 27:case 5:hu(l);break;case 4:Sa();break;case 31:l.memoizedState!==null&&_l(l);break;case 13:_l(l);break;case 19:Kc(l);break;case 10:ge(l.type);break;case 22:case 23:_l(l),Xc(),t!==null&&It(sa);break;case 24:ge(Lt)}}function Ln(t,l){try{var e=l.updateQueue,a=e!==null?e.lastEffect:null;if(a!==null){var n=a.next;e=n;do{if((e.tag&t)===t){a=void 0;var u=e.create,i=e.inst;a=u(),i.destroy=a}e=e.next}while(e!==n)}}catch(c){bt(l,l.return,c)}}function qe(t,l,e){try{var a=l.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var u=n.next;a=u;do{if((a.tag&t)===t){var i=a.inst,c=i.destroy;if(c!==void 0){i.destroy=void 0,n=l;var s=e,g=c;try{g()}catch(x){bt(n,s,x)}}}a=a.next}while(a!==u)}}catch(x){bt(l,l.return,x)}}function Sd(t){var l=t.updateQueue;if(l!==null){var e=t.stateNode;try{or(l,e)}catch(a){bt(t,t.return,a)}}}function pd(t,l,e){e.props=ma(t.type,t.memoizedProps),e.state=t.memoizedState;try{e.componentWillUnmount()}catch(a){bt(t,l,a)}}function Il(t,l){try{var e=t.ref;if(e!==null){switch(t.tag){case 26:case 27:case 5:var a=t.stateNode;break;case 30:var n=t.stateNode,u=oe(t.memoizedProps,n);(n.ref===null||n.ref.name!==u)&&(n.ref=zh(u)),a=n.ref;break;case 7:if(t.stateNode===null){var i=new Ml(t);N(t.child,!1,P1,i,void 0,void 0),t.stateNode=i}a=t.stateNode;break;default:a=t.stateNode}typeof e=="function"?t.refCleanup=e(a):e.current=a}}catch(c){bt(t,l,c)}}function al(t,l){var e=t.ref,a=t.refCleanup;if(e!==null)if(typeof a=="function")try{a()}catch(n){bt(t,l,n)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof e=="function")try{e(null)}catch(n){bt(t,l,n)}else e.current=null}function si(t,l){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&l!==null)for(var e=0;e<l.length;e++)Hh(t.stateNode,l[e])}function Td(t){for(var l=t.return;l!==null&&(Ef(l)&&Hh(t.stateNode,l.stateNode),!Tf(l));)l=l.return}function Qn(t){for(var l=t.return;l!==null&&(Ef(l)&&tg(t.stateNode,l.stateNode),!Tf(l));)l=l.return}function Tf(t){return t.tag===5||t.tag===3||t.tag===27}function Ef(t){return t&&t.tag===7&&t.stateNode!==null}function _f(t){var l=t.type,e=t.memoizedProps,a=t.stateNode;try{t:switch(l){case"button":case"input":case"select":case"textarea":e.autoFocus&&a.focus();break t;case"img":e.src?a.src=e.src:e.srcSet&&(a.srcset=e.srcSet)}}catch(n){bt(t,t.return,n)}}function Af(t,l,e){try{var a=t.stateNode;H1(a,t.type,e,l),a[dl]=l}catch(n){bt(t,t.return,n)}}function Ed(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ze(t.type)||t.tag===4}function Of(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Ed(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ze(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function jf(t,l,e,a){var n=t.tag;if(n===5||n===6)n=t.stateNode,l?(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e).insertBefore(n,l):(l=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,l.appendChild(n),e=e._reactRootContainer,e!=null||l.onclick!==null||(l.onclick=Fl)),si(t,a),rt=!0;else if(n!==4&&(n===27&&(si(t,a),a=null,Ze(t.type)&&(e=t.stateNode,l=null)),t=t.child,t!==null))for(jf(t,l,e,a),t=t.sibling;t!==null;)jf(t,l,e,a),t=t.sibling}function oi(t,l,e,a){var n=t.tag;if(n===5||n===6)n=t.stateNode,l?e.insertBefore(n,l):e.appendChild(n),si(t,a),rt=!0;else if(n!==4&&(n===27&&(si(t,a),a=null,Ze(t.type)&&(e=t.stateNode)),t=t.child,t!==null))for(oi(t,l,e,a),t=t.sibling;t!==null;)oi(t,l,e,a),t=t.sibling}function _d(t){var l=t.stateNode,e=t.memoizedProps;try{for(var a=t.type,n=l.attributes;n.length;)l.removeAttributeNode(n[0]);nl(l,a,e),l[Pt]=t,l[dl]=e}catch(u){bt(t,t.return,u)}}var ri=!1,Al=null;function Ad(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(ri=!0)}var Pl=null;function Od(){var t=Pl;return Pl=null,t}var ml=0;function Za(t,l,e,a,n){return ml=0,jd(t.child,l,e,a,n)}function jd(t,l,e,a,n){for(var u=!1;t!==null;){if(t.tag===5){var i=t.stateNode;if(a!==null){var c=rs(i);a.push(c),c.view&&(u=!0)}else u||rs(i).view&&(u=!0);ri=!0,Oh(i,ml===0?l:l+"_"+ml,e),ml++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||jd(t.child,l,e,a,n)&&(u=!0));t=t.sibling}return u}function te(t,l){for(;t!==null;)t.tag===5?jh(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||te(t.child,l)),t=t.sibling}function di(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(di(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var l=t.memoizedProps;if(l.name==null||l.name==="auto")throw Error(h(544));var e=l.name;l=re(l.default,l.share),l!=="none"&&(Za(t,e,l,null,!1)||te(t.child,!1))}t=t.sibling}}function zf(t,l){if(t.tag===30){var e=t.stateNode,a=t.memoizedProps,n=oe(a,e),u=re(a.default,e.paired?a.share:a.enter);u!=="none"?Za(t,n,u,null,!1)?(di(t),e.paired||l||Pa(t,a.onEnter)):te(t.child,!1):di(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)zf(t,l),t=t.sibling;else di(t)}function Mf(t){if(Al!==null&&Al.size!==0){var l=Al;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.memoizedProps,a=e.name;if(a!=null&&a!=="auto"){var n=l.get(a);if(n!==void 0){var u=re(e.default,e.share);if(u!=="none"&&(Za(t,a,u,null,!1)?(u=t.stateNode,n.paired=u,u.paired=n,Pa(t,e.onShare)):te(t.child,!1)),l.delete(a),l.size===0)break}}}Mf(t)}t=t.sibling}}}function Cf(t){if(t.tag===30){var l=t.memoizedProps,e=oe(l,t.stateNode),a=Al!==null?Al.get(e):void 0,n=re(l.default,a!==void 0?l.share:l.exit);n!=="none"&&(Za(t,e,n,null,!1)?a!==void 0?(n=t.stateNode,a.paired=n,n.paired=a,Al.delete(e),Pa(t,l.onShare)):Pa(t,l.onExit):te(t.child,!1)),Al!==null&&Mf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Cf(t),t=t.sibling;else Al!==null&&Mf(t)}function zd(t){for(t=t.child;t!==null;){if(t.tag===30){var l=t.memoizedProps,e=oe(l,t.stateNode);l=re(l.default,l.update),t.flags&=-5,l!=="none"&&Za(t,e,l,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&zd(t);t=t.sibling}}function Df(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var l=t.stateNode;l.paired!==null&&(l.paired=null,te(t.child,!1))}Df(t)}t=t.sibling}}function hi(t){if(t.tag===30)t.stateNode.paired=null,te(t.child,!1),Df(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)hi(t),t=t.sibling;else Df(t)}function Md(t){for(t=t.child;t!==null;)t.tag===30?te(t.child,!1):(t.subtreeFlags&33554432)!==0&&Md(t),t=t.sibling}function Uf(t,l,e,a,n,u,i){for(var c=!1;l!==null;){if(l.tag===5){var s=l.stateNode;if(u!==null&&ml<u.length){var g=u[ml],x=rs(s);(g.view||x.view)&&(c=!0);var p;if(p=(t.flags&4)===0)if(x.clip)p=!0;else{p=g.rect;var d=x.rect;p=p.y!==d.y||p.x!==d.x||p.height!==d.height||p.width!==d.width}p&&(t.flags|=4),x.abs?x=!g.abs:(g=g.rect,x=x.rect,x=g.height!==x.height||g.width!==x.width),x&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Oh(s,ml===0?e:e+"_"+ml,n),c&&(t.flags&4)!==0||(Pl===null&&(Pl=[]),Pl.push(s,ml===0?a:a+"_"+ml,l.memoizedProps)),ml++}else(l.tag!==22||l.memoizedState===null)&&(l.tag===30&&i?t.flags|=l.flags&32:Uf(t,l.child,e,a,n,u,i)&&(c=!0));l=l.sibling}return c}function Cd(t,l){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=t.stateNode,n=oe(e,a),u=re(e.default,e.update),i;i=t.memoizedState,t.memoizedState=null,a=t;var c=t.child;ml=0,n=Uf(a,c,n,n,u,i,!1),(t.flags&4)!==0&&n&&Pa(t,e.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Cd(t);t=t.sibling}}var kt=!1,gt=!1,le=!1,Rf=!1,Dd=typeof WeakSet=="function"?WeakSet:Set,Wt=null,ee=!1,Xn=!1,mi=!1,Hf=!1;function o1(t,l,e){if(t=t.containerInfo,is=on,t=Bo(t),Nc(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var u=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{a.nodeType,i.nodeType}catch(U){a=null;break t}var c=0,s=-1,g=-1,x=0,p=0,d=t,b=null;l:for(;;){for(var O;d!==a||u!==0&&d.nodeType!==3||(s=c+u),d!==i||n!==0&&d.nodeType!==3||(g=c+n),d.nodeType===3&&(c+=d.nodeValue.length),(O=d.firstChild)!==null;)b=d,d=O;for(;;){if(d===t)break l;if(b===a&&++x===u&&(s=c),b===i&&++p===n&&(g=c),(O=d.nextSibling)!==null)break;d=b,b=d.parentNode}d=O}a=s===-1||g===-1?null:{start:s,end:g}}else a=null}a=a||{start:0,end:0}}else a=null;for(cs={focusedElem:t,selectionRange:a},on=!1,e=(e&335544064)===e,Wt=l,l=e?9270:1024;Wt!==null;){if(t=Wt,e&&(a=t.deletions,a!==null))for(u=0;u<a.length;u++)e&&Cf(a[u]);if(t.alternate===null&&(t.flags&2)!==0)e&&Ad(t),gi(e);else{if(t.tag===22){if(a=t.alternate,t.memoizedState!==null){a!==null&&a.memoizedState===null&&e&&Cf(a),gi(e);continue}else if(a!==null&&a.memoizedState!==null){e&&Ad(t),gi(e);continue}}a=t.child,(t.subtreeFlags&l)!==0&&a!==null?(a.return=t,Wt=a):(e&&zd(t),gi(e))}}Al=null}function gi(t){for(;Wt!==null;){var l=Wt,e=t,a=l.alternate,n=l.flags;switch(l.tag){case 0:case 11:case 15:break;case 1:if((n&1024)!==0&&a!==null){e=void 0,n=a.memoizedProps,a=a.memoizedState;var u=l.stateNode;try{var i=ma(l.type,n);e=u.getSnapshotBeforeUpdate(i,a),u.__reactInternalSnapshotBeforeUpdate=e}catch(c){bt(l,l.return,c)}}break;case 3:if((n&1024)!==0){if(a=l.stateNode.containerInfo,e=a.nodeType,e===9)ms(a);else if(e===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":ms(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:e&&a!==null&&(e=oe(a.memoizedProps,a.stateNode),n=l.memoizedProps,n=re(n.default,n.update),n!=="none"&&Za(a,e,n,a.memoizedState=[],!0));break;default:if((n&1024)!==0)throw Error(h(163))}if(a=l.sibling,a!==null){a.return=l.return,Wt=a;break}Wt=l.return}}function Ud(t,l,e){var a=e.flags;switch(e.tag){case 0:case 11:case 15:ae(t,e),a&4&&Ln(5,e);break;case 1:if(ae(t,e),a&4)if(t=e.stateNode,l===null)try{t.componentDidMount()}catch(i){bt(e,e.return,i)}else{var n=ma(e.type,l.memoizedProps);l=l.memoizedState;try{t.componentDidUpdate(n,l,t.__reactInternalSnapshotBeforeUpdate)}catch(i){bt(e,e.return,i)}}a&64&&Sd(e),a&512&&Il(e,e.return);break;case 3:if(ae(t,e),a&64&&(t=e.updateQueue,t!==null)){if(l=null,e.child!==null)switch(e.child.tag){case 27:case 5:l=e.child.stateNode;break;case 1:l=e.child.stateNode}try{or(t,l)}catch(i){bt(e,e.return,i)}}break;case 27:l===null&&a&4&&_d(e);case 26:case 5:ae(t,e),l===null&&a&4&&_f(e),a&512&&Il(e,e.return);break;case 12:ae(t,e);break;case 31:ae(t,e),a&4&&wd(t,e);break;case 13:ae(t,e),a&4&&qd(t,e),a&64&&(t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(e=p1.bind(null,e),ag(t,e))));break;case 22:if(a=e.memoizedState!==null||kt,!a){var u=l!==null&&l.memoizedState!==null||gt;l=kt,n=gt,kt=a,(gt=u)&&!n?(a=2,(e.subtreeFlags&8772)!==0&&(a|=1),Xl(t,e,a)):ae(t,e),kt=l,gt=n}break;case 30:ae(t,e),a&512&&Il(e,e.return);break;case 7:a&512&&Il(e,e.return);default:ae(t,e)}}function Bf(t,l){for(t=t.child;t!==null;)Rd(t,l),t=t.sibling}function Rd(t,l){switch(t.tag){case 5:case 26:try{var e=t.stateNode;if(l){var a=e.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var n=t.stateNode,u=t.memoizedProps.style,i=u!=null&&u.hasOwnProperty("display")?u.display:null;n.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(s){bt(t,t.return,s)}wf(t,l);break;case 6:try{t.stateNode.nodeValue=l?"":t.memoizedProps,rt=!0}catch(s){bt(t,t.return,s)}break;case 18:try{var c=t.stateNode;l?Ah(c,!0):Ah(t.stateNode,!1)}catch(s){bt(t,t.return,s)}break;case 22:case 23:t.memoizedState===null&&Bf(t,l);break;default:Bf(t,l)}}function wf(t,l){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var e=t,a=l;switch(e.tag){case 4:Rd(e,a);break t;case 22:e.memoizedState===null&&wf(e,a);break t;default:wf(e,a)}}t=t.sibling}}function Hd(t){var l=t.alternate;l!==null&&(t.alternate=null,Hd(l)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(l=t.stateNode,l!==null&&Nu(l)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Mt=null,gl=!1;function Ll(t,l,e){for(e=e.child;e!==null;)Bd(t,l,e),e=e.sibling}function Bd(t,l,e){if(Sl&&typeof Sl.onCommitFiberUnmount=="function")try{Sl.onCommitFiberUnmount(hn,e)}catch(u){}switch(e.tag){case 26:gt||al(e,l),Ll(t,l,e),e.memoizedState?e.memoizedState.count--:e.stateNode&&!gt&&(e=e.stateNode,e.parentNode.removeChild(e));break;case 27:gt||al(e,l),Qn(e);var a=Mt,n=gl;Ze(e.type)&&(Mt=e.stateNode,gl=!1),Ll(t,l,e),Yh(e.stateNode,e.type,e.memoizedProps),Mt=a,gl=n;break;case 5:gt||al(e,l),Qn(e);case 6:if(e.tag===6&&Qn(e),a=Mt,n=gl,Mt=null,Ll(t,l,e),Mt=a,gl=n,Mt!==null)if(gl)try{(Mt.nodeType===9?Mt.body:Mt.nodeName==="HTML"?Mt.ownerDocument.body:Mt).removeChild(e.stateNode),rt=!0}catch(u){bt(e,l,u)}else try{Mt.removeChild(e.stateNode),rt=!0}catch(u){bt(e,l,u)}break;case 18:Mt!==null&&(gl?(t=Mt,_h(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.stateNode),rn(t)):_h(Mt,e.stateNode));break;case 4:a=Mt,n=gl,Mt=e.stateNode.containerInfo,gl=!0,Ll(t,l,e),Mt=a,gl=n;break;case 0:case 11:case 14:case 15:qe(2,e,l),gt||qe(4,e,l),Ll(t,l,e);break;case 1:gt||(al(e,l),a=e.stateNode,typeof a.componentWillUnmount=="function"&&pd(e,l,a)),Ll(t,l,e);break;case 21:Ll(t,l,e);break;case 22:gt=(a=gt)||e.memoizedState!==null,Ll(t,l,e),gt=a;break;case 30:al(e,l),Ll(t,l,e);break;case 7:gt||al(e,l),Ll(t,l,e);break;default:Ll(t,l,e)}}function wd(t,l){if(l.memoizedState===null&&(t=l.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{rn(t)}catch(e){bt(l,l.return,e)}}}function qd(t,l){if(l.memoizedState===null&&(t=l.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{rn(t)}catch(e){bt(l,l.return,e)}}function r1(t){switch(t.tag){case 31:case 13:case 19:var l=t.stateNode;return l===null&&(l=t.stateNode=new Dd),l;case 22:return t=t.stateNode,l=t._retryCache,l===null&&(l=t._retryCache=new Dd),l;default:throw Error(h(435,t.tag))}}function vi(t,l){var e=r1(t);l.forEach(function(a){if(!e.has(a)){e.add(a);var n=T1.bind(null,t,a);a.then(n,n)}})}function ol(t,l,e){var a=l.deletions;if(a!==null)for(var n=0;n<a.length;n++){var u=a[n],i=t,c=l,s=c;t:for(;s!==null;){switch(s.tag){case 27:if(Ze(s.type)){Mt=s.stateNode,gl=!1;break t}break;case 5:Mt=s.stateNode,gl=!1;break t;case 3:case 4:Mt=s.stateNode.containerInfo,gl=!0;break t}s=s.return}if(Mt===null)throw Error(h(160));Bd(i,c,u),Mt=null,gl=!1,i=u.alternate,i!==null&&(i.return=null),u.return=null}if(l.subtreeFlags&13886)for(l=l.child;l!==null;)Gd(l,t,e),l=l.sibling}var Ql=null;function Gd(t,l,e){var a=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(n&4&&(a=t.updateQueue,a=a!==null?a.events:null,a!==null))for(var u=0;u<a.length;u++){var i=a[u];i.ref.impl=i.nextImpl}ol(l,t,e),rl(t),n&4&&(qe(3,t,t.return),Ln(3,t),qe(5,t,t.return));break;case 1:ol(l,t,e),rl(t),n&512&&(gt||a===null||al(a,a.return)),n&64&&kt&&(t=t.updateQueue,t!==null&&(l=t.callbacks,l!==null&&(e=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=e===null?l:e.concat(l))));break;case 26:if(u=Ql,ol(l,t,e),rl(t),n&512&&(gt||a===null||al(a,a.return)),n&4)if(n=a!==null?a.memoizedState:null,e=t.memoizedState,a===null)if(e===null)if(t.stateNode===null)if(kt)t.stateNode=ph(t.type,t.memoizedProps,l.containerInfo,t);else{t:{l=t.type,e=t.memoizedProps,n=u.ownerDocument||u;l:switch(l){case"title":a=n.getElementsByTagName("title")[0],(!a||a[vn]||a[Pt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=n.createElement(l),n.head.insertBefore(a,n.querySelector("head > title"))),nl(a,l,e),a[Pt]=t,$t(a),l=a;break t;case"link":if(u=Kh("link","href",n).get(l+(e.href||""))){for(i=0;i<u.length;i++)if(a=u[i],a.getAttribute("href")===(e.href==null||e.href===""?null:e.href)&&a.getAttribute("rel")===(e.rel==null?null:e.rel)&&a.getAttribute("title")===(e.title==null?null:e.title)&&a.getAttribute("crossorigin")===(e.crossOrigin==null?null:e.crossOrigin)){u.splice(i,1);break l}}a=n.createElement(l),nl(a,l,e),n.head.appendChild(a);break;case"meta":if(u=Kh("meta","content",n).get(l+(e.content||""))){for(i=0;i<u.length;i++)if(a=u[i],a.getAttribute("content")===(e.content==null?null:""+e.content)&&a.getAttribute("name")===(e.name==null?null:e.name)&&a.getAttribute("property")===(e.property==null?null:e.property)&&a.getAttribute("http-equiv")===(e.httpEquiv==null?null:e.httpEquiv)&&a.getAttribute("charset")===(e.charSet==null?null:e.charSet)){u.splice(i,1);break l}}a=n.createElement(l),nl(a,l,e),n.head.appendChild(a);break;default:throw Error(h(468,l))}a[Pt]=t,$t(a),l=a}t.stateNode=l}else kt||Ss(u,t.type,t.stateNode);else t.stateNode=Zh(u,e,t.memoizedProps);else n!==e?(n===null?(l=a.stateNode,l===null||gt||l.parentNode.removeChild(l)):n.count--,e===null?kt||Ss(u,t.type,t.stateNode):Zh(u,e,t.memoizedProps)):e===null&&t.stateNode!==null&&Af(t,t.memoizedProps,a.memoizedProps);break;case 27:ol(l,t,e),rl(t),n&512&&(gt||a===null||al(a,a.return)),a!==null&&n&4&&Af(t,t.memoizedProps,a.memoizedProps);break;case 5:if(u=le,le=!1,ol(l,t,e),le=u,rl(t),n&512&&(gt||a===null||al(a,a.return)),t.flags&32){l=t.stateNode;try{Oa(l,""),rt=!0}catch(x){bt(t,t.return,x)}}n&4&&t.stateNode!=null&&(l=t.memoizedProps,Af(t,l,a!==null?a.memoizedProps:l)),n&1024&&(Rf=!0);break;case 6:if(ol(l,t,e),rl(t),n&4){if(t.stateNode===null)throw Error(h(162));l=t.memoizedProps,e=t.stateNode;try{e.nodeValue=l,rt=!0}catch(x){bt(t,t.return,x)}}break;case 3:if(rt=!1,Ci=null,u=Ql,Ql=Pn(l.containerInfo),ol(l,t,e),Ql=u,rl(t),n&4&&a!==null&&a.memoizedState.isDehydrated)try{rn(l.containerInfo)}catch(x){bt(t,t.return,x)}Rf&&(Rf=!1,Yd(t)),rt=!1;break;case 4:n=le,le=kt,a=uo(),u=Ql,Ql=Pn(t.stateNode.containerInfo),ol(l,t,e),rl(t),Ql=u,rt&&Xn&&(mi=!0),rt=a,le=n;break;case 12:ol(l,t,e),rl(t);break;case 31:ol(l,t,e),rl(t),n&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,vi(t,l)));break;case 13:ol(l,t,e),rl(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(xi=Nl()),n&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,vi(t,l)));break;case 22:u=t.memoizedState!==null,i=a!==null&&a.memoizedState!==null;var c=kt,s=gt,g=le;kt=c||u,le=g||u,gt=s||i,ol(l,t,e),gt=s,le=g,kt=c,rl(t),n&8192&&(l=t.stateNode,l._visibility=u?l._visibility&-2:l._visibility|1,!u||a===null||i||kt||gt||(l=i||gt,e=kt,a=gt,kt=u||kt,gt=l,Ge(t,2),kt=e,gt=a),!u&&le||Bf(t,u)),n&4&&(l=t.updateQueue,l!==null&&(e=l.retryQueue,e!==null&&(l.retryQueue=null,vi(t,e))));break;case 19:ol(l,t,e),rl(t),n&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,vi(t,l)));break;case 30:n&512&&(gt||a===null||al(a,a.return)),n=uo(),u=Xn,i=(e&335544064)===e,c=t.memoizedProps,Xn=i&&re(c.default,c.update)!=="none",ol(l,t,e),rl(t),i&&a!==null&&rt&&(t.flags|=4),Xn=u,rt=n;break;case 21:break;case 7:n&512&&(gt||a===null||al(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=t);default:ol(l,t,e),rl(t)}}function rl(t){var l=t.flags;if(l&2){try{for(var e,a=t.return;a!==null;){if(Ed(a)){e=a;break}a=a.return}a=null;for(var n=t.return;n!==null;){if(Ef(n)){var u=n.stateNode;a===null?a=[u]:a.push(u)}if(Tf(n))break;n=n.return}var i=a;if(e==null)throw Error(h(160));switch(e.tag){case 27:var c=e.stateNode,s=Of(t);oi(t,s,c,i);break;case 5:var g=e.stateNode;e.flags&32&&(Oa(g,""),e.flags&=-33);var x=Of(t);oi(t,x,g,i);break;case 3:case 4:var p=e.stateNode.containerInfo,d=Of(t);jf(t,d,p,i);break;default:throw Error(h(161))}}catch(b){bt(t,t.return,b)}t.flags&=-3}l&4096&&(t.flags&=-4097)}function Yd(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var l=t;Yd(l),l.tag===5&&l.flags&1024&&(l=l.stateNode,on=!0,l.reset(),on=!1),t=t.sibling}}function Ka(t,l){if(l.subtreeFlags&9270)for(l=l.child;l!==null;)Vd(l,t),l=l.sibling;else Cd(l)}function Vd(t,l){var e=t.alternate;if(e===null)zf(t,!1);else switch(t.tag){case 3:if(Hf=ee=!1,Od(),Ka(l,t),!ee&&!mi){if(t=Pl,t!==null)for(var a=0;a<t.length;a+=3){e=t[a];var n=t[a+1];jh(e,t[a+2]),e=e.ownerDocument.documentElement,e!==null&&e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}t=l.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Hf=!0}Pl=null;break;case 5:Ka(l,t);break;case 4:a=ee,ee=!1,Ka(l,t),ee&&(mi=!0),ee=a;break;case 22:t.memoizedState===null&&(e.memoizedState!==null?zf(t,!1):Ka(l,t));break;case 30:a=ee,n=Od(),ee=!1,Ka(l,t),ee&&(t.flags|=4);var u=t.memoizedProps,i=t.stateNode;l=oe(u,i),i=oe(e.memoizedProps,i);var c=re(u.default,u.update);c==="none"?l=!1:(u=e.memoizedState,e.memoizedState=null,e=t.child,ml=0,l=Uf(t,e,l,i,c,u,!0),ml!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&l?(Pa(t,t.memoizedProps.onUpdate),Pl=n):n!==null&&(n.push.apply(n,Pl),Pl=n),ee=(t.flags&32)!==0?!0:a;break;default:Ka(l,t)}}function ae(t,l){if(l.subtreeFlags&8772)for(l=l.child;l!==null;)Ud(t,l.alternate,l),l=l.sibling}function Ge(t,l){for(t=t.child;t!==null;){var e=t,a=l;switch(e.tag){case 0:case 11:case 14:case 15:qe(4,e,e.return),Ge(e,a);break;case 1:al(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&pd(e,e.return,n),Ge(e,a);break;case 27:(a&2)!==0&&Yh(e.stateNode,e.type,e.memoizedProps);case 5:al(e,e.return),e.tag!==5&&e.tag!==27||Qn(e),Ge(e,a);break;case 6:Qn(e);break;case 26:al(e,e.return),n=e.stateNode,e.memoizedState!==null||n===null||gt||n.parentNode.removeChild(n),Ge(e,a);break;case 22:e.memoizedState===null&&Ge(e,a);break;case 30:al(e,e.return),Ge(e,a);break;case 7:al(e,e.return);default:Ge(e,a)}t=t.sibling}}function Xl(t,l,e){for(e=(l.subtreeFlags&8772)!==0?e:e&-2,l=l.child;l!==null;){var a=l.alternate,n=t,u=l,i=u.flags,c=(e&1)!==0;switch(u.tag){case 0:case 11:case 15:Xl(n,u,e),Ln(4,u);break;case 1:if(Xl(n,u,e),a=u,n=a.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(x){bt(a,a.return,x)}if(a=u,n=a.updateQueue,n!==null){var s=a.stateNode;try{var g=n.shared.hiddenCallbacks;if(g!==null)for(n.shared.hiddenCallbacks=null,n=0;n<g.length;n++)sr(g[n],s)}catch(x){bt(a,a.return,x)}}c&&i&64&&Sd(u),Il(u,u.return);break;case 27:(e&2)!==0&&_d(u);case 5:u.tag!==5&&u.tag!==27||Td(u),Xl(n,u,e),c&&a===null&&i&4&&_f(u),Il(u,u.return);break;case 6:Td(u);break;case 26:s=u.stateNode,u.memoizedState!==null||s===null||kt||Ss(Pn(s.ownerDocument),u.type,s),Xl(n,u,e),c&&a===null&&i&4&&_f(u),Il(u,u.return);break;case 12:Xl(n,u,e);break;case 31:Xl(n,u,e),c&&i&4&&wd(n,u);break;case 13:Xl(n,u,e),c&&i&4&&qd(n,u);break;case 22:u.memoizedState===null&&Xl(n,u,e),Il(u,u.return);break;case 30:Xl(n,u,e),Il(u,u.return);break;case 7:Il(u,u.return);default:Xl(n,u,e)}l=l.sibling}}function qf(t,l){var e=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),t=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(t=l.memoizedState.cachePool.pool),t!==e&&(t!=null&&t.refCount++,e!=null&&zn(e))}function Gf(t,l){t=null,l.alternate!==null&&(t=l.alternate.memoizedState.cache),l=l.memoizedState.cache,l!==t&&(l.refCount++,t!=null&&zn(t))}function wl(t,l,e,a){var n=(e&335544064)===e;if(l.subtreeFlags&(n?10262:10256))for(l=l.child;l!==null;)Ld(t,l,e,a),l=l.sibling;else n&&Md(l)}function Ld(t,l,e,a){var n=(e&335544064)===e;n&&l.alternate===null&&l.return!==null&&l.return.alternate!==null&&hi(l);var u=l.flags;switch(l.tag){case 0:case 11:case 15:wl(t,l,e,a),u&2048&&Ln(9,l);break;case 1:wl(t,l,e,a);break;case 3:wl(t,l,e,a),n&&Hf&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,l.alternate!==null&&(u=l.alternate.memoizedState.cache),l=l.memoizedState.cache,l!==u&&(l.refCount++,u!=null&&zn(u)));break;case 12:if(u&2048){wl(t,l,e,a),u=l.stateNode;try{var i=l.memoizedProps,c=i.id,s=i.onPostCommit;typeof s=="function"&&s(c,l.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(g){bt(l,l.return,g)}}else wl(t,l,e,a);break;case 31:wl(t,l,e,a);break;case 13:wl(t,l,e,a);break;case 23:break;case 22:i=l.stateNode,c=l.alternate,l.memoizedState!==null?(n&&c!==null&&c.memoizedState===null&&hi(c),i._visibility&2?wl(t,l,e,a):Zn(t,l)):(n&&c!==null&&c.memoizedState!==null&&hi(l),i._visibility&2?wl(t,l,e,a):(i._visibility|=2,Ja(t,l,e,a,(l.subtreeFlags&10256)!==0||!1))),u&2048&&qf(c,l);break;case 24:wl(t,l,e,a),u&2048&&Gf(l.alternate,l);break;case 30:n&&(u=l.alternate,u!==null&&(te(u.child,!0),te(l.child,!0))),wl(t,l,e,a);break;default:wl(t,l,e,a)}}function Ja(t,l,e,a,n){for(n=n&&((l.subtreeFlags&10256)!==0||!1),l=l.child;l!==null;){var u=t,i=l,c=e,s=a,g=i.flags;switch(i.tag){case 0:case 11:case 15:Ja(u,i,c,s,n),Ln(8,i);break;case 23:break;case 22:var x=i.stateNode;i.memoizedState!==null?x._visibility&2?Ja(u,i,c,s,n):Zn(u,i):(x._visibility|=2,Ja(u,i,c,s,n)),n&&g&2048&&qf(i.alternate,i);break;case 24:Ja(u,i,c,s,n),n&&g&2048&&Gf(i.alternate,i);break;default:Ja(u,i,c,s,n)}l=l.sibling}}function Zn(t,l){if(l.subtreeFlags&10256)for(l=l.child;l!==null;){var e=t,a=l,n=a.flags;switch(a.tag){case 22:Zn(e,a),n&2048&&qf(a.alternate,a);break;case 24:Zn(e,a),n&2048&&Gf(a.alternate,a);break;default:Zn(e,a)}l=l.sibling}}var ga=8192;function va(t,l,e){if(t.subtreeFlags&ga)for(t=t.child;t!==null;)Qd(t,l,e),t=t.sibling}function Qd(t,l,e){switch(t.tag){case 26:va(t,l,e),t.flags&ga&&(t.memoizedState!==null?yg(e,Ql,t.memoizedState,t.memoizedProps):(t=t.stateNode,(l&335544128)===l&&kh(e,t)));break;case 5:va(t,l,e),t.flags&ga&&(t=t.stateNode,(l&335544128)===l&&kh(e,t));break;case 3:case 4:var a=Ql;Ql=Pn(t.stateNode.containerInfo),va(t,l,e),Ql=a;break;case 22:t.memoizedState===null&&(a=t.alternate,a!==null&&a.memoizedState!==null?(a=ga,ga=16777216,va(t,l,e),ga=a):va(t,l,e));break;case 30:if((t.flags&ga)!==0&&(a=t.memoizedProps.name,a!=null&&a!=="auto")){var n=t.stateNode;n.paired=null,Al===null&&(Al=new Map),Al.set(a,n)}va(t,l,e);break;default:va(t,l,e)}}function Xd(t){var l=t.alternate;if(l!==null&&(t=l.child,t!==null)){l.child=null;do l=t.sibling,t.sibling=null,t=l;while(t!==null)}}function Kn(t){var l=t.deletions;if((t.flags&16)!==0){if(l!==null)for(var e=0;e<l.length;e++){var a=l[e];Wt=a,Kd(a,t)}Xd(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Zd(t),t=t.sibling}function Zd(t){switch(t.tag){case 0:case 11:case 15:Kn(t),t.flags&2048&&qe(9,t,t.return);break;case 3:Kn(t);break;case 12:Kn(t);break;case 22:var l=t.stateNode;t.memoizedState!==null&&l._visibility&2&&(t.return===null||t.return.tag!==13)?(l._visibility&=-3,yi(t)):Kn(t);break;default:Kn(t)}}function yi(t){var l=t.deletions;if((t.flags&16)!==0){if(l!==null)for(var e=0;e<l.length;e++){var a=l[e];Wt=a,Kd(a,t)}Xd(t)}for(t=t.child;t!==null;){switch(l=t,l.tag){case 0:case 11:case 15:qe(8,l,l.return),yi(l);break;case 22:e=l.stateNode,e._visibility&2&&(e._visibility&=-3,yi(l));break;default:yi(l)}t=t.sibling}}function Kd(t,l){for(;Wt!==null;){var e=Wt;switch(e.tag){case 0:case 11:case 15:qe(8,e,l);break;case 23:case 22:if(e.memoizedState!==null&&e.memoizedState.cachePool!==null){var a=e.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:zn(e.memoizedState.cache)}if(a=e.child,a!==null)a.return=e,Wt=a;else t:for(e=t;Wt!==null;){a=Wt;var n=a.sibling,u=a.return;if(Hd(a),a===e){Wt=null;break t}if(n!==null){n.return=u,Wt=n;break t}Wt=u}}}var d1={getCacheForType:function(t){var l=tl(Lt),e=l.data.get(t);return e===void 0&&(e=t(),l.data.set(t,e)),e},cacheSignal:function(){return tl(Lt).controller.signal}},h1=typeof WeakMap=="function"?WeakMap:Map,ht=0,Tt=null,et=null,ut=0,yt=0,Ol=null,Ye=!1,$a=!1,Yf=!1,Ne=0,wt=0,Ve=0,ya=0,bi=0,jl=0,Fa=0,Jn=null,vl=null,Vf=!1,xi=0,Jd=0,Ni=1/0,Si=null,Le=null,Dt=0,Zl=null,ba=null,ne=0,Lf=0,Qf=null,$d=null,ka=null,Wa=null,Ia=null,$n=0,pi=null;function zl(){return(ht&2)!==0&&ut!==0?ut&-ut:w.T!==null?Pf():ks()}function Fd(){if(jl===0)if((ut&536870912)===0||lt){var t=vu;vu<<=1,(vu&3932160)===0&&(vu=262144),jl=t}else jl=536870912;return t=ll.current,t!==null&&(t.flags|=32),jl}function Pa(t,l){if(l!=null){var e=t.stateNode,a=e.ref;a===null&&(a=e.ref=zh(oe(t.memoizedProps,e))),Wa===null&&(Wa=[]),Wa.push(l.bind(null,a))}}function yl(t,l,e){(t===Tt&&(yt===2||yt===9)||t.cancelPendingCommit!==null)&&(tn(t,0),Qe(t,ut,jl,!1)),gn(t,e),((ht&2)===0||t!==Tt)&&(t===Tt&&((ht&2)===0&&(ya|=e),wt===4&&Qe(t,ut,jl,!1)),ue(t))}function kd(t,l,e){if((ht&6)!==0)throw Error(h(327));var a=!e&&(l&127)===0&&(l&t.expiredLanes)===0||mn(t,l),n=a?v1(t,l):Zf(t,l,!0),u=a;do{if(n===0){$a&&!a&&Qe(t,l,0,!1);break}else{if(e=t.current.alternate,u&&!m1(e)){n=Zf(t,l,!1),u=!1;continue}if(n===2){if(u=l,t.errorRecoveryDisabledLanes&u)var i=0;else i=t.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){l=i;t:{var c=t;n=Jn;var s=c.current.memoizedState.isDehydrated;if(s&&(tn(c,i).flags|=256),i=Zf(c,i,!1),i!==2&&i!==6){if(Yf&&!s){c.errorRecoveryDisabledLanes|=u,ya|=u,n=4;break t}u=vl,vl=n,u!==null&&(vl===null?vl=u:vl.push.apply(vl,u))}n=i}if(u=!1,n!==2)continue}}if(n===1){tn(t,0),Qe(t,l,0,!0);break}t:{switch(a=t,u=n,u){case 0:case 1:throw Error(h(345));case 4:if((l&4194048)!==l&&(l&62914560)!==l)break;case 6:Qe(a,l,jl,!Ye);break t;case 2:vl=null;break;case 3:case 5:break;default:throw Error(h(329))}if((l&62914560)===l&&(n=xi+300-Nl(),10<n)){if(Qe(a,l,jl,!Ye),bu(a,0,!0)!==0)break t;ne=l,a.timeoutHandle=os(Wd.bind(null,a,e,vl,Si,Vf,l,jl,ya,Fa,Ye,u,"Throttled",-0,0),n);break t}Wd(a,e,vl,Si,Vf,l,jl,ya,Fa,Ye,u,null,-0,0)}}break}while(!0);ue(t)}function Wd(t,l,e,a,n,u,i,c,s,g,x,p,d,b){t.timeoutHandle=-1;var O=l.subtreeFlags,U=(u&335544064)===u;if(p=null,(U||O&8192||(O&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fl},Al=null,Qd(l,u,p),U&&(O=p,U=t.containerInfo,U=(U.nodeType===9?U:U.ownerDocument).__reactViewTransition,U!=null&&(O.count++,O.waitingForViewTransition=!0,O=eu.bind(O),U.finished.then(O,O))),O=(u&62914560)===u?xi-Nl():(u&4194048)===u?Jd-Nl():0,O=bg(p,O),O!==null)){ne=u,t.cancelPendingCommit=O(uh.bind(null,t,l,u,e,a,n,i,c,s,g,x,p,null,d,b)),Qe(t,u,i,!g);return}uh(t,l,u,e,a,n,i,c,s,g,x,p)}function m1(t){for(var l=t;;){var e=l.tag;if((e===0||e===11||e===15)&&l.flags&16384&&(e=l.updateQueue,e!==null&&(e=e.stores,e!==null)))for(var a=0;a<e.length;a++){var n=e[a],u=n.getSnapshot;n=n.value;try{if(!El(u(),n))return!1}catch(i){return!1}}if(e=l.child,l.subtreeFlags&16384&&e!==null)e.return=l,l=e;else{if(l===t)break;for(;l.sibling===null;){if(l.return===null||l.return===t)return!0;l=l.return}l.sibling.return=l.return,l=l.sibling}}return!0}function Qe(t,l,e,a){l=Zs(t,l),l&=~bi,l&=~ya,t.suspendedLanes|=l,t.pingedLanes&=~l,a&&(t.warmLanes|=l),a=t.expirationTimes;for(var n=l;0<n;){var u=31-pl(n),i=1<<u;a[u]=-1,n&=~i}e!==0&&Js(t,e,l)}function Ti(){return(ht&6)===0?(Fn(0),!1):!0}function Xf(){if(et!==null){if(yt===0)var t=et.return;else t=et,me=ua=null,Wc(t),Ya=null,Dn=0,t=et;for(;t!==null;)Nd(t.alternate,t),t=t.return;et=null}}function tn(t,l){var e=t.timeoutHandle;return e!==-1&&(t.timeoutHandle=-1,q1(e)),e=t.cancelPendingCommit,e!==null&&(t.cancelPendingCommit=null,e()),ne=0,Xf(),Tt=t,et=e=de(t.current,null),ut=l,yt=0,Ol=null,Ye=!1,$a=mn(t,l),Yf=!1,Fa=jl=bi=ya=Ve=wt=0,vl=Jn=null,Vf=!1,Ne=Zs(t,l),Cu(),e}function Id(t,l){W=null,w.H=ei,l===Ga||l===Lu?(l=ur(),yt=3):l===qc?(l=ur(),yt=4):yt=l===hf?8:l!==null&&typeof l=="object"&&typeof l.then=="function"?6:1,Ol=l,et===null&&(wt=1,ai(t,Ul(l,t.current)))}function Pd(){var t=ll.current;return t===null?!0:(ut&4194048)===ut?cl===null:(ut&62914560)===ut||(ut&536870912)!==0?t===cl:!1}function th(){var t=w.H;return w.H=ei,t===null?ei:t}function lh(){var t=w.A;return w.A=d1,t}function Ei(){wt=4,Ye||(ut&4194048)!==ut&&ll.current!==null||($a=!0),(Ve&134217727)===0&&(ya&134217727)===0||Tt===null||Qe(Tt,ut,jl,!1)}function Zf(t,l,e){var a=ht;ht|=2;var n=th(),u=lh();(Tt!==t||ut!==l)&&(Si=null,tn(t,l)),l=!1;var i=wt;t:do try{if(yt!==0&&et!==null){var c=et,s=Ol;switch(yt){case 8:Xf(),i=6;break t;case 3:case 2:case 9:case 6:ll.current===null&&(l=!0);var g=yt;if(yt=0,Ol=null,ln(t,c,s,g),e&&$a){i=0;break t}break;default:g=yt,yt=0,Ol=null,ln(t,c,s,g)}}g1(),i=wt;break}catch(x){Id(t,x)}while(!0);return l&&t.shellSuspendCounter++,me=ua=null,ht=a,w.H=n,w.A=u,et===null&&(Tt=null,ut=0,Cu()),i}function g1(){for(;et!==null;)eh(et)}function v1(t,l){var e=ht;ht|=2;var a=th(),n=lh();Tt!==t||ut!==l?(Si=null,Ni=Nl()+500,tn(t,l)):$a=mn(t,l);t:do try{if(yt!==0&&et!==null){l=et;var u=Ol;l:switch(yt){case 1:yt=0,Ol=null,ln(t,l,u,1);break;case 2:case 9:if(ar(u)){yt=0,Ol=null,ah(l);break}l=function(){yt!==2&&yt!==9||Tt!==t||(yt=7),ue(t)},u.then(l,l);break t;case 3:yt=7;break t;case 4:yt=5;break t;case 7:ar(u)?(yt=0,Ol=null,ah(l)):(yt=0,Ol=null,ln(t,l,u,7));break;case 5:var i=null;switch(et.tag){case 26:i=et.memoizedState;case 5:case 27:var c=et;if(i?$h(i):c.stateNode.complete){yt=0,Ol=null;var s=c.sibling;if(s!==null)et=s;else{var g=c.return;g!==null?(et=g,_i(g)):et=null}break l}}yt=0,Ol=null,ln(t,l,u,5);break;case 6:yt=0,Ol=null,ln(t,l,u,6);break;case 8:Xf(),wt=6;break t;default:throw Error(h(462))}}y1();break}catch(x){Id(t,x)}while(!0);return me=ua=null,w.H=a,w.A=n,ht=e,et!==null?0:(Tt=null,ut=0,Cu(),wt)}function y1(){for(;et!==null&&!R0();)eh(et)}function eh(t){var l=bd(t.alternate,t,Ne);t.memoizedProps=t.pendingProps,l===null?_i(t):et=l}function ah(t){var l=t,e=l.alternate;switch(l.tag){case 15:case 0:l=rd(e,l,l.pendingProps,l.type,void 0,ut);break;case 11:l=rd(e,l,l.pendingProps,l.type.render,l.ref,ut);break;case 5:Wc(l);var a=l;a===Ft&&(lt?(wu(a),a.tag===5&&a.stateNode!=null&&(Ot=a.stateNode)):(wu(a),lt=!0));default:Nd(e,l),l=et=Ko(l,Ne),l=bd(e,l,Ne)}t.memoizedProps=t.pendingProps,l===null?_i(t):et=l}function ln(t,l,e,a){me=ua=null,Wc(l),Ya=null,Dn=0;var n=l.return;try{if(n1(t,n,l,e,ut)){wt=1,ai(t,Ul(e,t.current)),et=null;return}}catch(u){if(n!==null)throw et=n,u;wt=1,ai(t,Ul(e,t.current)),et=null;return}l.flags&32768?(lt||a===1?t=!0:$a||(ut&536870912)!==0?t=!1:(Ye=t=!0,(a===2||a===9||a===3||a===6)&&(a=ll.current,a!==null&&a.tag===13&&(a.flags|=16384))),nh(l,t)):_i(l)}function _i(t){var l=t;do{if((l.flags&32768)!==0){nh(l,Ye);return}t=l.return;var e=f1(l.alternate,l,Ne);if(e!==null){et=e;return}if(l=l.sibling,l!==null){et=l;return}et=l=t}while(l!==null);wt===0&&(wt=5)}function nh(t,l){do{var e=s1(t.alternate,t);if(e!==null){e.flags&=32767,et=e;return}if(e=t.return,e!==null&&(e.flags|=32768,e.subtreeFlags=0,e.deletions=null),!l&&(t=t.sibling,t!==null)){et=t;return}et=t=e}while(t!==null);wt=6,et=null}function uh(t,l,e,a,n,u,i,c,s,g,x,p){t.cancelPendingCommit=null;do Ai();while(Dt!==0);if((ht&6)!==0)throw Error(h(327));if(l!==null){if(l===t.current)throw Error(h(177));t===Tt&&(et=Tt=null,ut=0),ba=l,Zl=t,ne=e,Qf=n,$d=a,b1(t,l,e,i,c,s,p)}}function b1(t,l,e,a,n,u,i){var c=l.lanes|l.childLanes;if(Lf=c,c|=_c,X0(t,e,c,a,n,u),Wa=null,(e&335544064)===e?(Ia=Km(t),a=10262):(Ia=null,a=10256),(l.subtreeFlags&a)!==0||(l.flags&a)!==0?(t.callbackNode=null,t.callbackPriority=0,E1(mu,function(){return Ff(),null})):(t.callbackNode=null,t.callbackPriority=0),ri=!1,a=(l.flags&13878)!==0,(l.subtreeFlags&13878)!==0||a){a=w.T,w.T=null,n=J.p,J.p=2,u=ht,ht|=4;try{o1(t,l,e)}finally{ht=u,J.p=n,w.T=a}}Dt=1,ri?ka=X1(i,t.containerInfo,Ia,Kf,Jf,N1,$f,Ff,x1):(Kf(),Jf(),$f())}function x1(t){if(Dt!==0){var l=Zl.onRecoverableError;l(t,{componentStack:null})}}function N1(){Dt===3&&(Dt=0,Vd(ba,Zl),Dt=4)}function Kf(){if(Dt===1){Dt=0;var t=Zl,l=ba,e=ne,a=(l.flags&13878)!==0;if((l.subtreeFlags&13878)!==0||a){a=w.T,w.T=null;var n=J.p;J.p=2;var u=ht;ht|=4;try{Xn=mi=!1,Gd(l,t,e),e=cs;var i=Bo(t.containerInfo),c=e.focusedElem,s=e.selectionRange;if(i!==c&&c&&c.ownerDocument&&Ho(c.ownerDocument.documentElement,c)){if(s!==null&&Nc(c)){var g=s.start,x=s.end;if(x===void 0&&(x=g),"selectionStart"in c)c.selectionStart=g,c.selectionEnd=Math.min(x,c.value.length);else{var p=c.ownerDocument||document,d=p&&p.defaultView||window;if(d.getSelection){var b=d.getSelection(),O=c.textContent.length,U=Math.min(s.start,O),I=s.end===void 0?U:Math.min(s.end,O);!b.extend&&U>I&&(i=I,I=U,U=i);var m=Ro(c,U),r=Ro(c,I);if(m&&r&&(b.rangeCount!==1||b.anchorNode!==m.node||b.anchorOffset!==m.offset||b.focusNode!==r.node||b.focusOffset!==r.offset)){var v=p.createRange();v.setStart(m.node,m.offset),b.removeAllRanges(),U>I?(b.addRange(v),b.extend(r.node,r.offset)):(v.setEnd(r.node,r.offset),b.addRange(v))}}}}for(p=[],b=c;b=b.parentNode;)b.nodeType===1&&p.push({element:b,left:b.scrollLeft,top:b.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<p.length;c++){var S=p[c];S.element.scrollLeft=S.left,S.element.scrollTop=S.top}}on=!!is,cs=is=null}finally{ht=u,J.p=n,w.T=a}}t.current=l,Dt=2}}function Jf(){if(Dt===2){Dt=0;var t=Zl,l=ba,e=(l.flags&8772)!==0;if((l.subtreeFlags&8772)!==0||e){e=w.T,w.T=null;var a=J.p;J.p=2;var n=ht;ht|=4;try{Ud(t,l.alternate,l)}finally{ht=n,J.p=a,w.T=e}}Dt=3}}function $f(){if(Dt===4||Dt===3){Dt=0;var t=ka;ka=null,H0();var l=Zl,e=ba,a=ne,n=$d,u=(a&335544064)===a?10262:10256;if((e.subtreeFlags&u)!==0||(e.flags&u)!==0?Dt=5:(Dt=0,ba=Zl=null,ih(l,l.pendingLanes)),u=l.pendingLanes,u===0&&(Le=null),ec(a),e=e.stateNode,Sl&&typeof Sl.onCommitFiberRoot=="function")try{Sl.onCommitFiberRoot(hn,e,void 0,(e.current.flags&128)===128)}catch(g){}if(n!==null){e=w.T,u=J.p,J.p=2,w.T=null;try{for(var i=l.onRecoverableError,c=0;c<n.length;c++){var s=n[c];i(s.value,{componentStack:s.stack})}}finally{w.T=e,J.p=u}}if(n=Wa,i=Ia,Ia=null,n!==null&&(Wa=null,i===null&&(i=[]),t!==null))for(s=0;s<n.length;s++)e=(0,n[s])(i),e!==void 0&&t.finished.finally(e);(ne&3)!==0&&Ai(),ue(l),u=l.pendingLanes,(a&261930)!==0&&(u&42)!==0?l===pi?$n++:($n=0,pi=l):($n=0,pi=null),Fn(0)}}function ih(t,l){(t.pooledCacheLanes&=l)===0&&(l=t.pooledCache,l!=null&&(t.pooledCache=null,zn(l)))}function Ai(){return ka!==null&&(ka.skipTransition(),ka=null),Kf(),Jf(),$f(),Ff()}function Ff(){if(Dt!==5)return!1;var t=Zl,l=Lf;Lf=0;var e=ec(ne),a=w.T,n=J.p;try{J.p=32>e?32:e,w.T=null,e=Qf,Qf=null;var u=Zl,i=ne;if(Dt=0,ba=Zl=null,ne=0,(ht&6)!==0)throw Error(h(331));var c=ht;if(ht|=4,Zd(u.current),Ld(u,u.current,i,e),ht=c,Fn(0,!1),Sl&&typeof Sl.onPostCommitFiberRoot=="function")try{Sl.onPostCommitFiberRoot(hn,u)}catch(s){}return!0}finally{J.p=n,w.T=a,ih(t,l)}}function ch(t,l,e){l=Ul(e,l),l=df(t.stateNode,l,2),t=Re(t,l,2),t!==null&&(gn(t,2),ue(t))}function bt(t,l,e){if(t.tag===3)ch(t,t,e);else for(;l!==null;){if(l.tag===3){ch(l,t,e);break}else if(l.tag===1){var a=l.stateNode;if(typeof l.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Le===null||!Le.has(a))){t=Ul(e,t),e=ad(2),a=Re(l,e,2),a!==null&&(nd(e,a,l,t),gn(a,2),ue(a));break}}l=l.return}}function kf(t,l,e){var a=t.pingCache;if(a===null){a=t.pingCache=new h1;var n=new Set;a.set(l,n)}else n=a.get(l),n===void 0&&(n=new Set,a.set(l,n));n.has(e)||(Yf=!0,n.add(e),t=S1.bind(null,t,l,e),l.then(t,t))}function S1(t,l,e){var a=t.pingCache;a!==null&&a.delete(l),t.pingedLanes|=t.suspendedLanes&e,t.warmLanes&=~e,Tt===t&&(ut&e)===e&&((wt===4||wt===3&&(ut&62914560)===ut&&300>Nl()-xi)&&(ht&2)===0?tn(t,0):bi|=e,Fa===ut&&(Fa=0)),ue(t)}function fh(t,l){l===0&&(l=Ks()),t=ea(t,l),t!==null&&(gn(t,l),ue(t))}function p1(t){var l=t.memoizedState,e=0;l!==null&&(e=l.retryLane),fh(t,e)}function T1(t,l){var e=0;switch(t.tag){case 31:case 13:var a=t.stateNode,n=t.memoizedState;n!==null&&(e=n.retryLane);break;case 19:a=t.stateNode;break;case 22:a=t.stateNode._retryCache;break;default:throw Error(h(314))}a!==null&&a.delete(l),fh(t,e)}function E1(t,l){return Ii(t,l)}var en=null,an=null,Wf=!1,Oi=!1,If=!1,Xe=0;function ue(t){t!==an&&t.next===null&&(an===null?en=an=t:an=an.next=t),Oi=!0,Wf||(Wf=!0,A1())}function Fn(t,l){if(!If&&Oi){If=!0;do for(var e=!1,a=en;a!==null;){if(t!==0){var n=a.pendingLanes;if(n===0)var u=0;else{var i=a.suspendedLanes,c=a.pingedLanes;u=(1<<31-pl(42|t)+1)-1,u&=n&~(i&~c),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(e=!0,dh(a,u))}else u=ut,u=bu(a,a===Tt?u:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(u&3)===0||mn(a,u)||(e=!0,dh(a,u));a=a.next}while(e);If=!1}}function _1(){sh()}function sh(){Oi=Wf=!1;var t=0;Xe!==0&&w1()&&(t=Xe);for(var l=Nl(),e=null,a=en;a!==null;){var n=a.next,u=oh(a,l);u===0?(a.next=null,e===null?en=n:e.next=n,n===null&&(an=e)):(e=a,(t!==0||(u&3)!==0)&&(Oi=!0)),a=n}Dt!==0&&Dt!==5||Fn(t),Xe!==0&&(Xe=0)}function oh(t,l){for(var e=t.suspendedLanes,a=t.pingedLanes,n=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var i=31-pl(u),c=1<<i,s=n[i];s===-1?((c&e)===0||(c&a)!==0)&&(n[i]=Q0(c,l)):s<=l&&(t.expiredLanes|=c),u&=~c}if(l=Tt,e=ut,e=bu(t,t===l?e:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a=t.callbackNode,e===0||t===l&&(yt===2||yt===9)||t.cancelPendingCommit!==null)return a!==null&&a!==null&&Pi(a),t.callbackNode=null,t.callbackPriority=0;if((e&3)===0||mn(t,e)){if(l=e&-e,l===t.callbackPriority)return l;switch(a!==null&&Pi(a),ec(e)){case 2:case 8:e=Qs;break;case 32:e=mu;break;case 268435456:e=Xs;break;default:e=mu}return a=rh.bind(null,t),e=Ii(e,a),t.callbackPriority=l,t.callbackNode=e,l}return a!==null&&a!==null&&Pi(a),t.callbackPriority=2,t.callbackNode=null,2}function rh(t,l){if(Dt!==0&&Dt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var e=t.callbackNode;if(Ai()&&t.callbackNode!==e)return null;var a=ut;return a=bu(t,t===Tt?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a===0?null:(kd(t,a,l),oh(t,Nl()),t.callbackNode!=null&&t.callbackNode===e?rh.bind(null,t):null)}function dh(t,l){if(Ai())return null;kd(t,l,!0)}function A1(){G1(function(){(ht&6)!==0?Ii(Ls,_1):sh()})}function Pf(){if(Xe===0){var t=fa;t===0&&(t=gu,gu<<=1,(gu&261888)===0&&(gu=256)),Xe=t}return Xe}function hh(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Tu(t)}function O1(t,l,e,a,n){if(l==="submit"&&e&&e.stateNode===n){var u=hh((n[dl]||null).action),i=a.submitter;i&&(l=(l=i[dl]||null)?hh(l.formAction):i.getAttribute("formAction"),l!==null&&(u=l,i=null));var c=new Ou("action","action",null,a,n);t.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Xe!==0){var s=new FormData(n,i);cf(e,{pending:!0,data:s,method:n.method,action:u},null,s)}}else typeof u=="function"&&(c.preventDefault(),s=new FormData(n,i),cf(e,{pending:!0,data:s,method:n.method,action:u},u,s))},currentTarget:n}]})}}for(var ts=0;ts<Ec.length;ts++){var ls=Ec[ts],j1=ls.toLowerCase(),z1=ls[0].toUpperCase()+ls.slice(1);Vl(j1,"on"+z1)}Vl(Go,"onAnimationEnd"),Vl(Yo,"onAnimationIteration"),Vl(Vo,"onAnimationStart"),Vl("dblclick","onDoubleClick"),Vl("focusin","onFocus"),Vl("focusout","onBlur"),Vl(qm,"onTransitionRun"),Vl(Gm,"onTransitionStart"),Vl(Ym,"onTransitionCancel"),Vl(Lo,"onTransitionEnd"),_a("onMouseEnter",["mouseout","mouseover"]),_a("onMouseLeave",["mouseout","mouseover"]),_a("onPointerEnter",["pointerout","pointerover"]),_a("onPointerLeave",["pointerout","pointerover"]),Pe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Pe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Pe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Pe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Pe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Pe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var kn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),M1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(kn));function mh(t,l){l=(l&4)!==0;for(var e=0;e<t.length;e++){var a=t[e],n=a.event;a=a.listeners;t:{var u=void 0;if(l)for(var i=a.length-1;0<=i;i--){var c=a[i],s=c.instance,g=c.currentTarget;if(c=c.listener,s!==u&&n.isPropagationStopped())break t;u=c,n.currentTarget=g;try{u(n)}catch(x){Mu(x)}n.currentTarget=null,u=s}else for(i=0;i<a.length;i++){if(c=a[i],s=c.instance,g=c.currentTarget,c=c.listener,s!==u&&n.isPropagationStopped())break t;u=c,n.currentTarget=g;try{u(n)}catch(x){Mu(x)}n.currentTarget=null,u=s}}}}function at(t,l){var e=l[Is];e===void 0&&(e=l[Is]=new Set);var a=t+"__bubble";e.has(a)||(gh(l,t,2,!1),e.add(a))}function es(t,l,e){var a=0;l&&(a|=4),gh(e,t,a,l)}var ji="_reactListening"+Math.random().toString(36).slice(2);function as(t){if(!t[ji]){t[ji]=!0,lo.forEach(function(e){e!=="selectionchange"&&(M1.has(e)||es(e,!1,t),es(e,!0,t))});var l=t.nodeType===9?t:t.ownerDocument;l===null||l[ji]||(l[ji]=!0,es("selectionchange",!1,l))}}function gh(t,l,e,a){switch(n0(l)){case 2:var n=pg;break;case 8:n=Tg;break;default:n=Ts}e=n.bind(null,l,e,t),n=void 0,!oc||l!=="touchstart"&&l!=="touchmove"&&l!=="wheel"||(n=!0),a?n!==void 0?t.addEventListener(l,e,{capture:!0,passive:n}):t.addEventListener(l,e,!0):n!==void 0?t.addEventListener(l,e,{passive:n}):t.addEventListener(l,e,!1)}function ns(t,l,e,a,n){var u=a;if((l&1)===0&&(l&2)===0&&a!==null)t:for(;;){if(a===null)return;var i=a.tag;if(i===3||i===4){var c=a.stateNode.containerInfo;if(c===n)break;if(i===4)for(i=a.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===n)return;i=i.return}for(;c!==null;){if(i=Ie(c),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){a=u=i;continue t}c=c.parentNode}}a=a.return}go(function(){var g=u,x=fc(e),p=[];t:{var d=Qo.get(t);if(d!==void 0){var b=Ou,O=t;switch(t){case"keypress":if(_u(e)===0)break t;case"keydown":case"keyup":b=mm;break;case"focusin":O="focus",b=mc;break;case"focusout":O="blur",b=mc;break;case"beforeblur":case"afterblur":b=mc;break;case"click":if(e.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":b=bo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":b=em;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":b=xm;break;case Go:case Yo:case Vo:b=um;break;case Lo:b=Sm;break;case"scroll":case"scrollend":b=tm;break;case"wheel":b=Tm;break;case"copy":case"cut":case"paste":b=cm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":b=No;break;case"submit":b=ym;break;case"toggle":case"beforetoggle":b=_m}var U=(l&4)!==0,I=!U&&(t==="scroll"||t==="scrollend"),m=U?d!==null?d+"Capture":null:d;U=[];for(var r=g,v;r!==null;){var S=r;if(v=S.stateNode,S=S.tag,S!==5&&S!==26&&S!==27||v===null||m===null||(S=bn(r,m),S!=null&&U.push(Wn(r,S,v))),I)break;r=r.return}0<U.length&&(d=new b(d,O,null,e,x),p.push({event:d,listeners:U}))}}if((l&7)===0){t:{if(b=t==="mouseover"||t==="pointerover",d=t==="mouseout"||t==="pointerout",b&&e!==cc&&(O=e.relatedTarget||e.fromElement)&&(Ie(O)||O[pa]))break t;(d||b)&&(O=x.window===x?x:(b=x.ownerDocument)?b.defaultView||b.parentWindow:window,d?(b=e.relatedTarget||e.toElement,d=g,b=b?Ie(b):null,b!==null&&(I=M(b),U=b.tag,b!==I||U!==5&&U!==27&&U!==6)&&(b=null)):(d=null,b=g),d!==b&&(U=bo,S="onMouseLeave",m="onMouseEnter",r="mouse",(t==="pointerout"||t==="pointerover")&&(U=No,S="onPointerLeave",m="onPointerEnter",r="pointer"),I=d==null?O:yn(d),v=b==null?O:yn(b),O=new U(S,r+"leave",d,e,x),O.target=I,O.relatedTarget=v,S=null,Ie(x)===g&&(U=new U(m,r+"enter",b,e,x),U.target=v,U.relatedTarget=I,S=U),I=S,U=d&&b?Rt(d,b,C1):null,d!==null&&vh(p,O,d,U,!1),b!==null&&I!==null&&vh(p,I,b,U,!0)))}t:{if(d=g?yn(g):window,b=d.nodeName&&d.nodeName.toLowerCase(),b==="select"||b==="input"&&d.type==="file")var D=jo;else if(Ao(d))if(zo)D=Hm;else{D=Um;var it=Dm}else b=d.nodeName,!b||b.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?g&&ic(g.elementType)&&(D=jo):D=Rm;if(D&&(D=D(t,g))){Oo(p,D,e,x);break t}it&&it(t,d,g)}switch(it=g?yn(g):window,t){case"focusin":(Ao(it)||it.contentEditable==="true")&&(Ca=it,Sc=g,An=null);break;case"focusout":An=Sc=Ca=null;break;case"mousedown":pc=!0;break;case"contextmenu":case"mouseup":case"dragend":pc=!1,wo(p,e,x);break;case"selectionchange":if(wm)break;case"keydown":case"keyup":wo(p,e,x)}var q;if(vc)t:{switch(t){case"compositionstart":var X="onCompositionStart";break t;case"compositionend":X="onCompositionEnd";break t;case"compositionupdate":X="onCompositionUpdate";break t}X=void 0}else Ma?Eo(t,e)&&(X="onCompositionEnd"):t==="keydown"&&e.keyCode===229&&(X="onCompositionStart");X&&(So&&e.locale!=="ko"&&(Ma||X!=="onCompositionStart"?X==="onCompositionEnd"&&Ma&&(q=vo()):(_e=x,rc="value"in _e?_e.value:_e.textContent,Ma=!0)),it=zi(g,X),0<it.length&&(X=new xo(X,t,null,e,x),p.push({event:X,listeners:it}),q?X.data=q:(q=_o(e),q!==null&&(X.data=q)))),(q=Om?jm(t,e):zm(t,e))&&(X=zi(g,"onBeforeInput"),0<X.length&&(it=new xo("onBeforeInput","beforeinput",null,e,x),p.push({event:it,listeners:X}),it.data=q)),O1(p,t,g,e,x)}mh(p,l)})}function Wn(t,l,e){return{instance:t,listener:l,currentTarget:e}}function zi(t,l){for(var e=l+"Capture",a=[];t!==null;){var n=t,u=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||u===null||(n=bn(t,e),n!=null&&a.unshift(Wn(t,n,u)),n=bn(t,l),n!=null&&a.push(Wn(t,n,u))),t.tag===3)return a;t=t.return}return[]}function C1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function vh(t,l,e,a,n){for(var u=l._reactName,i=[];e!==null&&e!==a;){var c=e,s=c.alternate,g=c.stateNode;if(c=c.tag,s!==null&&s===a)break;c!==5&&c!==26&&c!==27||g===null||(s=g,n?(g=bn(e,u),g!=null&&i.unshift(Wn(e,g,s))):n||(g=bn(e,u),g!=null&&i.push(Wn(e,g,s)))),e=e.return}i.length!==0&&t.push({event:l,listeners:i})}var D1=/\r\n?/g,U1=/\u0000|\uFFFD/g;function yh(t){return(typeof t=="string"?t:""+t).replace(D1,`
`).replace(U1,"")}function bh(t,l){return l=yh(l),yh(t)===l}function xt(t,l,e,a,n,u){switch(e){case"children":if(typeof a=="string")l==="body"||l==="textarea"&&a===""||Oa(t,a);else if(typeof a=="number"||typeof a=="bigint")l!=="body"&&Oa(t,""+a);else return;break;case"className":pu(t,"class",a);break;case"tabIndex":pu(t,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":pu(t,e,a);break;case"style":ho(t,a,u);return;case"data":if(l!=="object"){pu(t,"data",a);break}case"src":case"href":if(a===""&&(l!=="a"||e!=="href")){t.removeAttribute(e);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(e);break}a=Tu(a),t.setAttribute(e,a);break;case"action":case"formAction":if(typeof a=="function"){t.setAttribute(e,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(e==="formAction"?(l!=="input"&&xt(t,l,"name",n.name,n,null),xt(t,l,"formEncType",n.formEncType,n,null),xt(t,l,"formMethod",n.formMethod,n,null),xt(t,l,"formTarget",n.formTarget,n,null)):(xt(t,l,"encType",n.encType,n,null),xt(t,l,"method",n.method,n,null),xt(t,l,"target",n.target,n,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(e);break}a=Tu(a),t.setAttribute(e,a);break;case"onClick":a!=null&&(t.onclick=Fl);return;case"onScroll":a!=null&&at("scroll",t);return;case"onScrollEnd":a!=null&&at("scrollend",t);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(h(61));if(e=a.__html,e!=null){if(n.children!=null)throw Error(h(60));(u!=null?u.__html:void 0)!==e&&(t.innerHTML=e)}}break;case"multiple":t.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":t.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){t.removeAttribute("xlink:href");break}e=Tu(a),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",e);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(e,a):t.removeAttribute(e);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(e,""):t.removeAttribute(e);break;case"capture":case"download":a===!0?t.setAttribute(e,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(e,a):t.removeAttribute(e);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?t.setAttribute(e,a):t.removeAttribute(e);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?t.removeAttribute(e):t.setAttribute(e,a);break;case"popover":at("beforetoggle",t),at("toggle",t),Su(t,"popover",a);break;case"xlinkActuate":fe(t,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":fe(t,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":fe(t,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":fe(t,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":fe(t,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":fe(t,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":fe(t,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":fe(t,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":fe(t,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Su(t,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")e=I0.get(e)||e,Su(t,e,a);else return}rt=!0}function us(t,l,e,a,n,u){switch(e){case"style":ho(t,a,u);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(h(61));if(e=a.__html,e!=null){if(n.children!=null)throw Error(h(60));(u!=null?u.__html:void 0)!==e&&(t.innerHTML=e)}}break;case"children":if(typeof a=="string")Oa(t,a);else if(typeof a=="number"||typeof a=="bigint")Oa(t,""+a);else return;break;case"onScroll":a!=null&&at("scroll",t);return;case"onScrollEnd":a!=null&&at("scrollend",t);return;case"onClick":a!=null&&(t.onclick=Fl);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!eo.hasOwnProperty(e))t:{if(e[0]==="o"&&e[1]==="n"&&(n=e.endsWith("Capture"),u=e.slice(2,n?e.length-7:void 0),l=t[dl]||null,l=l!=null?l[e]:null,typeof l=="function"&&t.removeEventListener(u,l,n),typeof a=="function")){typeof l!="function"&&l!==null&&(e in t?t[e]=null:t.hasAttribute(e)&&t.removeAttribute(e)),t.addEventListener(u,a,n);break t}rt=!0,e in t?t[e]=a:a===!0?t.setAttribute(e,""):Su(t,e,a)}return}rt=!0}function nl(t,l,e){switch(l){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":at("error",t),at("load",t);var a=!1,n=!1,u;for(u in e)if(e.hasOwnProperty(u)){var i=e[u];if(i!=null)switch(u){case"src":a=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(h(137,l));default:xt(t,l,u,i,e,null)}}n&&xt(t,l,"srcSet",e.srcSet,e,null),a&&xt(t,l,"src",e.src,e,null);return;case"input":at("invalid",t);var c=u=i=n=null,s=null,g=null;for(a in e)if(e.hasOwnProperty(a)){var x=e[a];if(x!=null)switch(a){case"name":n=x;break;case"type":i=x;break;case"checked":s=x;break;case"defaultChecked":g=x;break;case"value":u=x;break;case"defaultValue":c=x;break;case"children":case"dangerouslySetInnerHTML":if(x!=null)throw Error(h(137,l));break;default:xt(t,l,a,x,e,null)}}fo(t,u,c,s,g,i,n,!1);return;case"select":at("invalid",t),a=i=u=null;for(n in e)if(e.hasOwnProperty(n)&&(c=e[n],c!=null))switch(n){case"value":u=c;break;case"defaultValue":i=c;break;case"multiple":a=c;default:xt(t,l,n,c,e,null)}l=u,e=i,t.multiple=!!a,l!=null?Aa(t,!!a,l,!1):e!=null&&Aa(t,!!a,e,!0);return;case"textarea":at("invalid",t),u=n=a=null;for(i in e)if(e.hasOwnProperty(i)&&(c=e[i],c!=null))switch(i){case"value":a=c;break;case"defaultValue":n=c;break;case"children":u=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(h(91));break;default:xt(t,l,i,c,e,null)}oo(t,a,n,u);return;case"option":for(s in e)if(e.hasOwnProperty(s)&&(a=e[s],a!=null))switch(s){case"selected":t.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:xt(t,l,s,a,e,null)}return;case"dialog":at("beforetoggle",t),at("toggle",t),at("cancel",t),at("close",t);break;case"iframe":case"object":at("load",t);break;case"video":case"audio":for(a=0;a<kn.length;a++)at(kn[a],t);break;case"image":at("error",t),at("load",t);break;case"details":at("toggle",t);break;case"embed":case"source":case"link":at("error",t),at("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(g in e)if(e.hasOwnProperty(g)&&(a=e[g],a!=null))switch(g){case"children":case"dangerouslySetInnerHTML":throw Error(h(137,l));default:xt(t,l,g,a,e,null)}return;default:if(ic(l)){for(x in e)e.hasOwnProperty(x)&&(a=e[x],a!==void 0&&us(t,l,x,a,e,void 0));return}}for(c in e)e.hasOwnProperty(c)&&(a=e[c],a!=null&&xt(t,l,c,a,e,null))}var R1={};function H1(t,l,e,a){switch(l){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,u=null,i=null,c=null,s=null,g=null,x=null;for(b in e){var p=e[b];if(e.hasOwnProperty(b)&&p!=null)switch(b){case"checked":break;case"value":break;case"defaultValue":s=p;default:a.hasOwnProperty(b)||xt(t,l,b,null,a,p)}}for(var d in a){var b=a[d];if(p=e[d],a.hasOwnProperty(d)&&(b!=null||p!=null))switch(d){case"type":b!==p&&(rt=!0),u=b;break;case"name":b!==p&&(rt=!0),n=b;break;case"checked":b!==p&&(rt=!0),g=b;break;case"defaultChecked":b!==p&&(rt=!0),x=b;break;case"value":b!==p&&(rt=!0),i=b;break;case"defaultValue":b!==p&&(rt=!0),c=b;break;case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(h(137,l));break;default:b!==p&&xt(t,l,d,b,a,p)}}nc(t,i,c,s,g,x,u,n);return;case"select":b=i=c=d=null;for(u in e)if(s=e[u],e.hasOwnProperty(u)&&s!=null)switch(u){case"value":break;case"multiple":b=s;default:a.hasOwnProperty(u)||xt(t,l,u,null,a,s)}for(n in a)if(u=a[n],s=e[n],a.hasOwnProperty(n)&&(u!=null||s!=null))switch(n){case"value":u!==s&&(rt=!0),d=u;break;case"defaultValue":u!==s&&(rt=!0),c=u;break;case"multiple":u!==s&&(rt=!0),i=u;default:u!==s&&xt(t,l,n,u,a,s)}l=c,e=i,a=b,d!=null?Aa(t,!!e,d,!1):!!a!=!!e&&(l!=null?Aa(t,!!e,l,!0):Aa(t,!!e,e?[]:"",!1));return;case"textarea":b=d=null;for(c in e)if(n=e[c],e.hasOwnProperty(c)&&n!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:xt(t,l,c,null,a,n)}for(i in a)if(n=a[i],u=e[i],a.hasOwnProperty(i)&&(n!=null||u!=null))switch(i){case"value":n!==u&&(rt=!0),d=n;break;case"defaultValue":n!==u&&(rt=!0),b=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(h(91));break;default:n!==u&&xt(t,l,i,n,a,u)}so(t,d,b);return;case"option":for(var O in e)if(d=e[O],e.hasOwnProperty(O)&&d!=null&&!a.hasOwnProperty(O))switch(O){case"selected":t.selected=!1;break;default:xt(t,l,O,null,a,d)}for(s in a)if(d=a[s],b=e[s],a.hasOwnProperty(s)&&d!==b&&(d!=null||b!=null))switch(s){case"selected":d!==b&&(rt=!0),t.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:xt(t,l,s,d,a,b)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var U in e)d=e[U],e.hasOwnProperty(U)&&d!=null&&!a.hasOwnProperty(U)&&xt(t,l,U,null,a,d);for(g in a)if(d=a[g],b=e[g],a.hasOwnProperty(g)&&d!==b&&(d!=null||b!=null))switch(g){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(h(137,l));break;default:xt(t,l,g,d,a,b)}return;default:if(ic(l)){for(var I in e)d=e[I],e.hasOwnProperty(I)&&d!==void 0&&!a.hasOwnProperty(I)&&us(t,l,I,void 0,a,d);for(x in a)d=a[x],b=e[x],!a.hasOwnProperty(x)||d===b||d===void 0&&b===void 0||us(t,l,x,d,a,b);return}}for(var m in e)d=e[m],e.hasOwnProperty(m)&&d!=null&&!a.hasOwnProperty(m)&&xt(t,l,m,null,a,d);for(p in a)d=a[p],b=e[p],!a.hasOwnProperty(p)||d===b||d==null&&b==null||xt(t,l,p,d,a,b)}function xh(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function B1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,l=0,e=performance.getEntriesByType("resource"),a=0;a<e.length;a++){var n=e[a],u=n.transferSize,i=n.initiatorType,c=n.duration;if(u&&c&&xh(i)){for(i=0,c=n.responseEnd,a+=1;a<e.length;a++){var s=e[a],g=s.startTime;if(g>c)break;var x=s.transferSize,p=s.initiatorType;x&&xh(p)&&(s=s.responseEnd,i+=x*(s<c?1:(c-g)/(s-g)))}if(--a,l+=8*(u+i)/(n.duration/1e3),t++,10<t)break}}if(0<t)return l/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var is=null,cs=null;function In(t){return t.nodeType===9?t:t.ownerDocument}function Nh(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Sh(t,l){if(t===0)switch(l){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&l==="foreignObject"?0:t}function ph(t,l,e,a){return e=In(e).createElement(t),e[Pt]=a,e[dl]=l,nl(e,t,l),$t(e),e}function fs(t,l){return t==="textarea"||t==="noscript"||typeof l.children=="string"||typeof l.children=="number"||typeof l.children=="bigint"||typeof l.dangerouslySetInnerHTML=="object"&&l.dangerouslySetInnerHTML!==null&&l.dangerouslySetInnerHTML.__html!=null}var ss=null;function w1(){var t=window.event;return t&&t.type==="popstate"?t===ss?!1:(ss=t,!0):(ss=null,!1)}var os=typeof setTimeout=="function"?setTimeout:void 0,q1=typeof clearTimeout=="function"?clearTimeout:void 0,Th=typeof Promise=="function"?Promise:void 0,Eh=typeof requestAnimationFrame=="function"?requestAnimationFrame:os,G1=typeof queueMicrotask=="function"?queueMicrotask:typeof Th!="undefined"?function(t){return Th.resolve(null).then(t).catch(Y1)}:os;function Y1(t){setTimeout(function(){throw t})}function Ze(t){return t==="head"}function _h(t,l){var e=l,a=0;do{var n=e.nextSibling;if(t.removeChild(e),n&&n.nodeType===8)if(e=n.data,e==="/$"||e==="/&"){if(a===0){t.removeChild(n),rn(l);return}a--}else if(e==="$"||e==="$?"||e==="$~"||e==="$!"||e==="&")a++;else if(e==="html")bs(t.ownerDocument.documentElement);else if(e==="head"){e=t.ownerDocument.head,bs(e);for(var u=e.firstChild;u;){var i=u.nextSibling,c=u.nodeName;u[vn]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&u.rel.toLowerCase()==="stylesheet"||e.removeChild(u),u=i}}else e==="body"&&bs(t.ownerDocument.body);e=n}while(e);rn(l)}function Ah(t,l){var e=t;t=0;do{var a=e.nextSibling;if(e.nodeType===1?l?(e._stashedDisplay=e.style.display,e.style.display="none"):(e.style.display=e._stashedDisplay||"",e.getAttribute("style")===""&&e.removeAttribute("style")):e.nodeType===3&&(l?(e._stashedText=e.nodeValue,e.nodeValue=""):e.nodeValue=e._stashedText||""),a&&a.nodeType===8)if(e=a.data,e==="/$"){if(t===0)break;t--}else e!=="$"&&e!=="$?"&&e!=="$~"&&e!=="$!"||t++;e=a}while(e)}function Oh(t,l,e){if(l=CSS.escape(l)!==l?"r-"+btoa(l).replace(/=/g,""):l,t.style.viewTransitionName=l,e!=null&&(t.style.viewTransitionClass=e),e=getComputedStyle(t),e.display==="inline"){if(l=t.getClientRects(),l.length===1)var a=1;else for(var n=a=0;n<l.length;n++){var u=l[n];0<u.width&&0<u.height&&a++}a===1&&(t=t.style,t.display=l.length===1?"inline-block":"block",t.marginTop="-"+e.paddingTop,t.marginBottom="-"+e.paddingBottom)}}function jh(t,l){t=t.style,l=l.style;var e=l!=null?l.hasOwnProperty("viewTransitionName")?l.viewTransitionName:l.hasOwnProperty("view-transition-name")?l["view-transition-name"]:null:null;t.viewTransitionName=e==null||typeof e=="boolean"?"":(""+e).trim(),e=l!=null?l.hasOwnProperty("viewTransitionClass")?l.viewTransitionClass:l.hasOwnProperty("view-transition-class")?l["view-transition-class"]:null:null,t.viewTransitionClass=e==null||typeof e=="boolean"?"":(""+e).trim(),t.display==="inline-block"&&(l==null?t.display=t.margin="":(e=l.display,t.display=e==null||typeof e=="boolean"?"":e,e=l.margin,e!=null?t.margin=e:(e=l.hasOwnProperty("marginTop")?l.marginTop:l["margin-top"],t.marginTop=e==null||typeof e=="boolean"?"":e,l=l.hasOwnProperty("marginBottom")?l.marginBottom:l["margin-bottom"],t.marginBottom=l==null||typeof l=="boolean"?"":l)))}function V1(t,l,e){return e=e.ownerDocument.defaultView,{rect:t,abs:l.position==="absolute"||l.position==="fixed",clip:l.clipPath!=="none"||l.overflow!=="visible"||l.filter!=="none"||l.mask!=="none"||l.mask!=="none"||l.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=e.innerHeight&&t.left<=e.innerWidth}}function rs(t){var l=t.getBoundingClientRect(),e=getComputedStyle(t);return V1(l,e,t)}function L1(t){return t.documentElement.clientHeight}function Q1(t){this.addEventListener("load",t),this.addEventListener("error",t)}function X1(t,l,e,a,n,u,i,c,s){var g=l.nodeType===9?l:l.ownerDocument;try{var x=g.startViewTransition({update:function(){var d=g.defaultView,b=d.navigation&&d.navigation.transition,O=g.fonts.status;a();var U=[];if(O==="loaded"&&(L1(g),g.fonts.status==="loading"&&U.push(g.fonts.ready)),O=U.length,t!==null)for(var I=t.suspenseyImages,m=0,r=0;r<I.length;r++){var v=I[r];if(!v.complete){var S=v.getBoundingClientRect();if(0<S.bottom&&0<S.right&&S.top<d.innerHeight&&S.left<d.innerWidth){if(m+=Fh(v),m>Di){U.length=O;break}v=new Promise(Q1.bind(v)),U.push(v)}}}if(0<U.length)return d=Promise.race([Promise.all(U),new Promise(function(D){return setTimeout(D,500)})]).then(n,n),(b?Promise.allSettled([b.finished,d]):d).then(u,u);if(n(),b)return b.finished.then(u,u);u()},types:e});g.__reactViewTransition=x;var p=[];return x.ready.then(function(){for(var d=g.documentElement.getAnimations({subtree:!0}),b=0;b<d.length;b++){var O=d[b],U=O.effect,I=U.pseudoElement;if(I!=null&&I.startsWith("::view-transition")){p.push(O),O=U.getKeyframes();for(var m=I=void 0,r=!0,v=0;v<O.length;v++){var S=O[v],D=S.width;if(I===void 0)I=D;else if(I!==D){r=!1;break}if(D=S.height,m===void 0)m=D;else if(m!==D){r=!1;break}delete S.width,delete S.height,S.transform==="none"&&delete S.transform}r&&I!==void 0&&m!==void 0&&(U.setKeyframes(O),r=getComputedStyle(U.target,U.pseudoElement),r.width!==I||r.height!==m)&&(r=O[0],r.width=I,r.height=m,r=O[O.length-1],r.width=I,r.height=m,U.setKeyframes(O))}}i()},function(d){g.__reactViewTransition===x&&(g.__reactViewTransition=null);try{if(typeof d=="object"&&d!==null)switch(d.name){case"InvalidStateError":(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null)}d!==null&&s(d)}finally{a(),n(),i()}}),x.finished.finally(function(){for(var d=0;d<p.length;d++)p[d].cancel();g.__reactViewTransition===x&&(g.__reactViewTransition=null),c()}),x}catch(d){return a(),n(),i(),null}}function xa(t,l){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+l+")"}xa.prototype.animate=function(t,l){return l=typeof l=="number"?{duration:l}:k({},l),l.pseudoElement=this._selector,this._scope.animate(t,l)},xa.prototype.getAnimations=function(){for(var t=this._scope,l=this._selector,e=t.getAnimations({subtree:!0}),a=[],n=0;n<e.length;n++){var u=e[n].effect;u!==null&&u.target===t&&u.pseudoElement===l&&a.push(e[n])}return a},xa.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function zh(t){return{name:t,group:new xa("group",t),imagePair:new xa("image-pair",t),old:new xa("old",t),new:new xa("new",t)}}function Ml(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Ml.prototype.addEventListener=function(t,l,e){var a=null,n=null;if(!(e!=null&&typeof e!="boolean"&&(a=e.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Ch(u,t,l,e)===-1){var i=this,c=l;e!=null&&typeof e!="boolean"&&e.once===!0&&(c=function(s){i.removeEventListener(t,l,e),typeof l=="function"?l.call(this,s):l.handleEvent(s)}),a!==null&&(n=i.removeEventListener.bind(i,t,l,e),a.addEventListener("abort",n,{once:!0}),n=a.removeEventListener.bind(a,"abort",n)),a=nn(e),u.push({type:t,listener:l,optionsOrUseCapture:e,attachedListener:c,cleanup:n}),N(this._fragmentFiber.child,!1,Z1,t,c,a)}this._eventListeners=u}};function Z1(t,l,e,a){return L(t).addEventListener(l,e,a),!1}Ml.prototype.removeEventListener=function(t,l,e){var a=this._eventListeners;if(a!==null&&(l=Ch(a,t,l,e),l!==-1)){var n=a[l];e=n.attachedListener;var u=n.cleanup;n=nn(n.optionsOrUseCapture),N(this._fragmentFiber.child,!1,K1,t,e,n),a.splice(l,1),u!==null&&u()}};function K1(t,l,e,a){return L(t).removeEventListener(l,e,a),!1}function nn(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Mh(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Ch(t,l,e,a){if(t.length===0)return-1;a=Mh(a);for(var n=0;n<t.length;n++){var u=t[n];if(u.type===l&&u.listener===e&&Mh(u.optionsOrUseCapture)===a)return n}return-1}Ml.prototype.dispatchEvent=function(t){var l=H(this._fragmentFiber);if(l===null)return!0;l=L(l);var e=this._eventListeners;if(e!==null&&0<e.length||!t.bubbles){var a=l.nodeType===9?l.createComment(""):document.createTextNode("");if(e)for(var n=0;n<e.length;n++){var u=e[n];a.addEventListener(u.type,u.attachedListener,nn(u.optionsOrUseCapture))}if(l.appendChild(a),t=a.dispatchEvent(t),e)for(n=0;n<e.length;n++)u=e[n],a.removeEventListener(u.type,u.attachedListener,nn(u.optionsOrUseCapture));return l.removeChild(a),t}return l.dispatchEvent(t)},Ml.prototype.focus=function(t){N(this._fragmentFiber.child,!0,Dh,t,void 0,void 0)};function Dh(t,l){return t.tag===6?!1:(t=L(t),ng(t,l))}Ml.prototype.focusLast=function(t){var l=[];N(this._fragmentFiber.child,!0,ds,l,void 0,void 0);for(var e=l.length-1;0<=e&&!Dh(l[e],t);e--);};function ds(t,l){return l.push(t),!1}Ml.prototype.blur=function(){var t=H(this._fragmentFiber);t!==null&&(t=L(t),t=In(t).activeElement,t!==null&&N(this._fragmentFiber.child,!1,J1,t,void 0,void 0))};function J1(t,l){return t.tag===6?!1:(t=L(t),t===l||t.contains(l)?(l.blur(),!0):!1)}Ml.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),N(this._fragmentFiber.child,!1,$1,t,void 0,void 0)};function $1(t,l){return t.tag===6||(t=L(t),l.observe(t)),!1}Ml.prototype.unobserveUsing=function(t){var l=this._observers;if(l!==null&&l.has(t)){l.delete(t),N(this._fragmentFiber.child,!1,F1,t,void 0,void 0);for(var e=l=0;e<Kl.length;e++){var a=Kl[e];a.fragmentInstance===this&&a.observer===t?t.unobserve(a.instance):Kl[l++]=a}Kl.length=l}};function F1(t,l){return t.tag===6||(t=L(t),l.unobserve(t)),!1}var Kl=[],hs=!1;function k1(t,l,e){Kl.push({fragmentInstance:t,observer:l,instance:e}),hs||(hs=!0,ug(function(){hs=!1;var a=Kl;Kl=[];for(var n=0;n<a.length;n++){var u=a[n];u.observer.unobserve(u.instance)}}))}Ml.prototype.getClientRects=function(){var t=[];return N(this._fragmentFiber.child,!1,W1,t,void 0,void 0),t};function W1(t,l){if(t.tag===6){t=t.stateNode;var e=t.ownerDocument.createRange();e.selectNodeContents(t),l.push.apply(l,e.getClientRects())}else t=L(t),l.push.apply(l,t.getClientRects());return!1}Ml.prototype.getRootNode=function(t){var l=H(this._fragmentFiber);return l===null?this:L(l).getRootNode(t)},Ml.prototype.compareDocumentPosition=function(t){var l=H(this._fragmentFiber);if(l===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var e=[];N(this._fragmentFiber.child,!1,ds,e,void 0,void 0);var a=L(l);if(e.length===0){if(e=a,mt(this._fragmentFiber)){t:{for(l=this._fragmentFiber.return;l!==null;){if(l.tag===4){l=l.stateNode.containerInfo;break t}if(l.tag===3||l.tag===5||l.tag===27)break;l=l.return}l=null}l!=null&&(e=l)}l=this._fragmentFiber;var n=a=e.compareDocumentPosition(t);return e===t?n=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(e=Et(l)[1],e===null?n=Node.DOCUMENT_POSITION_PRECEDING:(t=L(e).compareDocumentPosition(t),n=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}l=L(e[0]),n=L(e[e.length-1]);var u=mt(this._fragmentFiber)?l.parentElement:a;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=l.compareDocumentPosition(t),c=n.compareDocumentPosition(t),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&u&&i&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,l=a&&l===t||u&&n===t||s||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&l===t||!u&&n===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,l&Node.DOCUMENT_POSITION_DISCONNECTED||l&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||I1(l,this._fragmentFiber,e[0],e[e.length-1],t)?l:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function I1(t,l,e,a,n){var u=Ie(n);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(e=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===l||u.alternate===l)){e=!0;break t}u=u.return}e=!1}return e}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=n.ownerDocument,n===u||n===u.documentElement||n===u.body;t:{for(u=l,l=H(l);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==l&&u.alternate!==l)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((l=!!u)&&!(l=u===e)&&(l=Rt(e,u,Kt),l===null?l=!1:(N(l,!0,bl,u,e),u=qt,qt=null,l=u!==null)),l):t&Node.DOCUMENT_POSITION_FOLLOWING?((l=!!u)&&!(l=u===a)&&(l=Rt(a,u,Kt),l===null?l=!1:(N(l,!0,Gt,u,a),u=qt,Ut=qt=null,l=u!==null)),l):!1}function Uh(t,l){var e=t.ownerDocument.createRange();e.selectNodeContents(t),t=e.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,l?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Ml.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(h(566));var l=[];N(this._fragmentFiber.child,!1,ds,l,void 0,void 0);var e=t!==!1;if(l.length===0){var a=Et(this._fragmentFiber);if(a=e?a[1]||a[0]||H(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){t=L(a),Uh(t,e);return}if(a=L(a),a.nodeType!==9){if(a.nodeType===11){e="host"in a?a.host:null,e!==null&&e.scrollIntoView(t);return}a.scrollIntoView(t)}}for(a=e?l.length-1:0;a!==(e?-1:l.length);){var n=l[a];n.tag===6?(n=L(n),Uh(n,e)):L(n).scrollIntoView(t),a+=e?-1:1}};function P1(t,l){return t=L(t),Rh(t,l),!1}function Rh(t,l){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(l)}function Hh(t,l){var e=l._eventListeners;if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];t.addEventListener(n.type,n.attachedListener,nn(n.optionsOrUseCapture))}t.nodeType!==3&&(e=l._observers,e!==null&&e.forEach(function(u){for(var i=0,c=0;c<Kl.length;c++){var s=Kl[c];(s.fragmentInstance!==l||s.observer!==u||s.instance!==t)&&(Kl[i++]=s)}Kl.length=i,u.observe(t)}),Rh(t,l))}function tg(t,l){var e=l._eventListeners;if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];t.removeEventListener(n.type,n.attachedListener,nn(n.optionsOrUseCapture))}t.nodeType!==3&&(e=l._observers,e!==null&&e.forEach(function(u){typeof u.rootMargin=="string"?k1(l,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(l))}function ms(t){var l=t.firstChild;for(l&&l.nodeType===10&&(l=l.nextSibling);l;){var e=l;switch(l=l.nextSibling,e.nodeName){case"HTML":case"HEAD":case"BODY":ms(e),Nu(e);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(e.rel.toLowerCase()==="stylesheet")continue}t.removeChild(e)}}function lg(t,l,e,a){for(;t.nodeType===1;){var n=e;if(t.nodeName.toLowerCase()!==l.toLowerCase()){if(!a&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(a){if(!t[vn])switch(l){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==n.rel||t.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||t.getAttribute("title")!==(n.title==null?null:n.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(n.src==null?null:n.src)||t.getAttribute("type")!==(n.type==null?null:n.type)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(l==="input"&&t.type==="hidden"){var u=n.name==null?null:""+n.name;if(n.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=ql(t.nextSibling),t===null)break}return null}function eg(t,l,e){if(l==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=ql(t.nextSibling),t===null))return null;return t}function Bh(t,l){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!l||(t=ql(t.nextSibling),t===null))return null;return t}function gs(t){return t.data==="$?"||t.data==="$~"}function vs(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function ag(t,l){var e=t.ownerDocument;if(t.data==="$~")t._reactRetry=l;else if(t.data!=="$?"||e.readyState!=="loading")l();else{var a=function(){l(),e.removeEventListener("DOMContentLoaded",a)};e.addEventListener("DOMContentLoaded",a),t._reactRetry=a}}function ql(t){for(;t!=null;t=t.nextSibling){var l=t.nodeType;if(l===1||l===3)break;if(l===8){if(l=t.data,l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"||l==="F!"||l==="F")break;if(l==="/$"||l==="/&")return null}}return t}var ys=null;function wh(t){t=t.nextSibling;for(var l=0;t;){if(t.nodeType===8){var e=t.data;if(e==="/$"||e==="/&"){if(l===0)return ql(t.nextSibling);l--}else e!=="$"&&e!=="$!"&&e!=="$?"&&e!=="$~"&&e!=="&"||l++}t=t.nextSibling}return null}function qh(t){t=t.previousSibling;for(var l=0;t;){if(t.nodeType===8){var e=t.data;if(e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"){if(l===0)return t;l--}else e!=="/$"&&e!=="/&"||l++}t=t.previousSibling}return null}function ng(t,l){function e(){a=!0}if(t.ownerDocument.activeElement===t)return!0;var a=!1;try{t.ownerDocument.addEventListener("focus",e,!0),(t.focus||HTMLElement.prototype.focus).call(t,l)}finally{t.ownerDocument.removeEventListener("focus",e,!0)}return a}function ug(t){Eh(function(){Eh(function(l){return t(l)})})}function Gh(t,l,e){switch(l=In(e),t){case"html":if(t=l.documentElement,!t)throw Error(h(452));return t;case"head":if(t=l.head,!t)throw Error(h(453));return t;case"body":if(t=l.body,!t)throw Error(h(454));return t;default:throw Error(h(451))}}function Yh(t,l,e){for(var a in e){var n=e[a];e.hasOwnProperty(a)&&n!=null&&xt(t,l,a,null,R1,n)}e.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Fl&&(t.onclick=null),Nu(t)}function bs(t){for(var l=t.attributes;l.length;)t.removeAttributeNode(l[0]);Nu(t)}var Gl=new Map,Vh=new Set;function Pn(t){if(typeof t.getRootNode=="function"){var l=t.getRootNode();if(l.nodeType===9||l.nodeType===11)return l}return t.nodeType===9?t:t.ownerDocument}var Se=J.d;J.d={f:ig,r:cg,D:fg,C:sg,L:og,m:rg,X:hg,S:dg,M:mg};function ig(){var t=Se.f(),l=Ti();return t||l}function cg(t){var l=Ta(t);l!==null&&l.tag===5&&l.type==="form"?Qr(l):Se.r(t)}var un=typeof document=="undefined"?null:document;function Lh(t,l,e){var a=un;if(a&&typeof l=="string"&&l){var n=Cl(l);n='link[rel="'+t+'"][href="'+n+'"]',typeof e=="string"&&(n+='[crossorigin="'+e+'"]'),Vh.has(n)||(Vh.add(n),t={rel:t,crossOrigin:e,href:l},a.querySelector(n)===null&&(l=a.createElement("link"),nl(l,"link",t),$t(l),a.head.appendChild(l)))}}function fg(t){Se.D(t),Lh("dns-prefetch",t,null)}function sg(t,l){Se.C(t,l),Lh("preconnect",t,l)}function og(t,l,e){Se.L(t,l,e);var a=un;if(a&&t&&l){var n='link[rel="preload"][as="'+Cl(l)+'"]';l==="image"&&e&&e.imageSrcSet?(n+='[imagesrcset="'+Cl(e.imageSrcSet)+'"]',typeof e.imageSizes=="string"&&(n+='[imagesizes="'+Cl(e.imageSizes)+'"]')):n+='[href="'+Cl(t)+'"]';var u=n;switch(l){case"style":u=cn(t);break;case"script":u=fn(t)}if(!(Gl.has(u)||(t=k({rel:"preload",href:l==="image"&&e&&e.imageSrcSet?void 0:t,as:l},e),Gl.set(u,t),a.querySelector(n)!==null||l==="style"&&a.querySelector(tu(u))||l==="script"&&a.querySelector(lu(u))))){var i=a.createElement("link");nl(i,"link",t),l==="style"&&(i[xu]=!0,i.onload=i.onerror=function(){to(i)}),$t(i),a.head.appendChild(i)}}}function rg(t,l){Se.m(t,l);var e=un;if(e&&t){var a=l&&typeof l.as=="string"?l.as:"script",n='link[rel="modulepreload"][as="'+Cl(a)+'"][href="'+Cl(t)+'"]',u=n;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=fn(t)}if(!Gl.has(u)&&(t=k({rel:"modulepreload",href:t},l),Gl.set(u,t),e.querySelector(n)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(e.querySelector(lu(u)))return}a=e.createElement("link"),nl(a,"link",t),$t(a),e.head.appendChild(a)}}}function dg(t,l,e){Se.S(t,l,e);var a=un;if(a&&t){var n=Ea(a).hoistableStyles,u=cn(t);l=l||"default";var i=n.get(u);if(!i){var c={loading:0,preload:null};if(i=a.querySelector(tu(u)))c.loading=5;else{t=k({rel:"stylesheet",href:t,"data-precedence":l},e),(e=Gl.get(u))&&xs(t,e);var s=i=a.createElement("link");$t(s),nl(s,"link",t),s._p=new Promise(function(g,x){s.onload=g,s.onerror=x}),s.addEventListener("load",function(){c.loading|=1}),s.addEventListener("error",function(){c.loading|=2}),c.loading|=4,Mi(i,l,a)}i={type:"stylesheet",instance:i,count:1,state:c},n.set(u,i)}}}function hg(t,l){Se.X(t,l);var e=un;if(e&&t){var a=Ea(e).hoistableScripts,n=fn(t),u=a.get(n);u||(u=e.querySelector(lu(n)),u||(t=k({src:t,async:!0},l),(l=Gl.get(n))&&Ns(t,l),u=e.createElement("script"),$t(u),nl(u,"link",t),e.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},a.set(n,u))}}function mg(t,l){Se.M(t,l);var e=un;if(e&&t){var a=Ea(e).hoistableScripts,n=fn(t),u=a.get(n);u||(u=e.querySelector(lu(n)),u||(t=k({src:t,async:!0,type:"module"},l),(l=Gl.get(n))&&Ns(t,l),u=e.createElement("script"),$t(u),nl(u,"link",t),e.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},a.set(n,u))}}function Qh(t,l,e,a){var n=(n=pe.current)?Pn(n):null;if(!n)throw Error(h(446));switch(t){case"meta":case"title":return null;case"style":return typeof e.precedence=="string"&&typeof e.href=="string"?(e=cn(e.href),l=Ea(n).hoistableStyles,a=l.get(e),a||(a={type:"style",instance:null,count:0,state:null},l.set(e,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(e.rel==="stylesheet"&&typeof e.href=="string"&&typeof e.precedence=="string"){t=cn(e.href);var u=Ea(n).hoistableStyles,i=u.get(t);if(i||(n=n.ownerDocument||n,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,i),(u=n.querySelector(tu(t)))?u._p||(i.instance=u,i.state.loading=5):(u=Gl.get(t),u||(u={rel:"preload",as:"style",href:e.href,crossOrigin:e.crossOrigin,integrity:e.integrity,media:e.media,hrefLang:e.hrefLang,referrerPolicy:e.referrerPolicy},Gl.set(t,u)),gg(n,t,u,i.state))),l&&a===null)throw Error(h(528,""));return i}if(l&&a!==null)throw Error(h(529,""));return null;case"script":return l=e.async,e=e.src,typeof e=="string"&&l&&typeof l!="function"&&typeof l!="symbol"?(e=fn(e),l=Ea(n).hoistableScripts,a=l.get(e),a||(a={type:"script",instance:null,count:0,state:null},l.set(e,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(h(444,t))}}function cn(t){return'href="'+Cl(t)+'"'}function tu(t){return'link[rel="stylesheet"]['+t+"]"}function Xh(t){return k({},t,{"data-precedence":t.precedence,precedence:null})}function gg(t,l,e,a){if(l=t.querySelector('link[rel="preload"][as="style"]['+l+"]")){if(l[xu]!==!0){a.loading=1;return}}else l=t.createElement("link"),l[xu]=!0,l.onload=l.onerror=to.bind(null,l),nl(l,"link",e),$t(l),t.head.appendChild(l);a.preload=l,l.addEventListener("load",function(){return a.loading|=1}),l.addEventListener("error",function(){return a.loading|=2})}function fn(t){return'[src="'+Cl(t)+'"]'}function lu(t){return"script[async]"+t}function Zh(t,l,e){if(l.count++,l.instance===null)switch(l.type){case"style":var a=t.querySelector('style[data-href~="'+Cl(e.href)+'"]');if(a)return l.instance=a,$t(a),a;var n=k({},e,{"data-href":e.href,"data-precedence":e.precedence,href:null,precedence:null});return a=(t.ownerDocument||t).createElement("style"),$t(a),nl(a,"style",n),Mi(a,e.precedence,t),l.instance=a;case"stylesheet":n=cn(e.href);var u=t.querySelector(tu(n));if(u)return l.state.loading|=4,l.instance=u,$t(u),u;a=Xh(e),(n=Gl.get(n))&&xs(a,n),u=(t.ownerDocument||t).createElement("link"),$t(u);var i=u;return i._p=new Promise(function(c,s){i.onload=c,i.onerror=s}),nl(u,"link",a),l.state.loading|=4,Mi(u,e.precedence,t),l.instance=u;case"script":return u=fn(e.src),(n=t.querySelector(lu(u)))?(l.instance=n,$t(n),n):(a=e,(n=Gl.get(u))&&(a=k({},e),Ns(a,n)),t=t.ownerDocument||t,n=t.createElement("script"),$t(n),nl(n,"link",a),t.head.appendChild(n),l.instance=n);case"void":return null;default:throw Error(h(443,l.type))}else l.type==="stylesheet"&&(l.state.loading&4)===0&&(a=l.instance,l.state.loading|=4,Mi(a,e.precedence,t));return l.instance}function Mi(t,l,e){for(var a=e.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=a.length?a[a.length-1]:null,u=n,i=0;i<a.length;i++){var c=a[i];if(c.dataset.precedence===l)u=c;else if(u!==n)break}u?u.parentNode.insertBefore(t,u.nextSibling):(l=e.nodeType===9?e.head:e,l.insertBefore(t,l.firstChild))}function xs(t,l){t.crossOrigin==null&&(t.crossOrigin=l.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=l.referrerPolicy),t.title==null&&(t.title=l.title)}function Ns(t,l){t.crossOrigin==null&&(t.crossOrigin=l.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=l.referrerPolicy),t.integrity==null&&(t.integrity=l.integrity)}var Ci=null;function Kh(t,l,e){if(Ci===null){var a=new Map,n=Ci=new Map;n.set(e,a)}else n=Ci,a=n.get(e),a||(a=new Map,n.set(e,a));if(a.has(t))return a;for(a.set(t,null),e=e.getElementsByTagName(t),n=0;n<e.length;n++){var u=e[n];if(!(u[vn]||u[Pt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var i=u.getAttribute(l)||"";i=t+i;var c=a.get(i);c?c.push(u):a.set(i,[u])}}return a}function Ss(t,l,e){t=t.ownerDocument||t,t.head.insertBefore(e,l==="title"?t.querySelector("head > title"):null)}function vg(t,l,e){if(e===1||l.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof l.precedence!="string"||typeof l.href!="string"||l.href==="")break;return!0;case"link":if(typeof l.rel!="string"||typeof l.href!="string"||l.href===""||l.onLoad||l.onError)break;switch(l.rel){case"stylesheet":return t=l.disabled,typeof l.precedence=="string"&&t==null;default:return!0}case"script":if(l.async&&typeof l.async!="function"&&typeof l.async!="symbol"&&!l.onLoad&&!l.onError&&l.src&&typeof l.src=="string")return!0}return!1}function Jh(t,l){return t==="img"&&l.src!=null&&l.src!==""&&l.onLoad==null&&l.loading!=="lazy"}function $h(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Fh(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function kh(t,l){typeof l.decode=="function"&&(t.imgCount++,l.complete||(t.imgBytes+=Fh(l),t.suspenseyImages.push(l)),t=xg.bind(t),l.decode().then(t,t))}function yg(t,l,e,a){if(e.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(e.state.loading&4)===0){if(e.instance===null){var n=cn(a.href),u=l.querySelector(tu(n));if(u){l=u._p,l!==null&&typeof l=="object"&&typeof l.then=="function"&&(t.count++,t=eu.bind(t),l.then(t,t)),e.state.loading|=4,e.instance=u,$t(u);return}u=l.ownerDocument||l,a=Xh(a),(n=Gl.get(n))&&xs(a,n),u=u.createElement("link"),$t(u);var i=u;i._p=new Promise(function(c,s){i.onload=c,i.onerror=s}),nl(u,"link",a),e.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(e,l),(l=e.state.preload)&&(e.state.loading&3)===0&&(t.count++,e=eu.bind(t),l.addEventListener("load",e),l.addEventListener("error",e))}}var Di=0;function bg(t,l){return t.stylesheets&&t.count===0&&Ri(t,t.stylesheets),0<t.count||0<t.imgCount?function(e){var a=setTimeout(function(){if(t.stylesheets&&Ri(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+l);0<t.imgBytes&&Di===0&&(Di=62500*B1());var n=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ri(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Di?50:800)+l);return t.unsuspend=e,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(n)}}:null}function Wh(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ri(t,t.stylesheets);else if(t.unsuspend){var l=t.unsuspend;t.unsuspend=null,l()}}}function eu(){this.count--,Wh(this)}function xg(){this.imgCount--,Wh(this)}var Ui=null;function Ri(t,l){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Ui=new Map,l.forEach(Ng,t),Ui=null,eu.call(t))}function Ng(t,l){if(!(l.state.loading&4)){var e=Ui.get(t);if(e)var a=e.get(null);else{e=new Map,Ui.set(t,e);for(var n=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<n.length;u++){var i=n[u];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(e.set(i.dataset.precedence,i),a=i)}a&&e.set(null,a)}n=l.instance,i=n.getAttribute("data-precedence"),u=e.get(i)||a,u===a&&e.set(null,n),e.set(i,n),this.count++,a=eu.bind(this),n.addEventListener("load",a),n.addEventListener("error",a),u?u.parentNode.insertBefore(n,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(n,t.firstChild)),l.state.loading|=4}}var sn={$$typeof:_t,Provider:null,Consumer:null,_currentValue:ie,_currentValue2:ie,_threadCount:0};function Sg(t,l,e,a,n,u,i,c,s){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=tc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=tc(0),this.hiddenUpdates=tc(null),this.identifierPrefix=a,this.onUncaughtError=n,this.onCaughtError=u,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function Ih(t,l,e,a,n,u,i,c,s,g,x,p){return t=new Sg(t,l,e,i,s,g,x,p,c),l=1,u===!0&&(l|=24),u=hl(3,null,null,l),t.current=u,u.stateNode=t,l=Hc(),l.refCount++,t.pooledCache=l,l.refCount++,u.memoizedState={element:a,isDehydrated:e,cache:l},Gc(u),t}function Ph(t){return t?(t=Ra,t):Ra}function t0(t,l,e,a,n,u){n=Ph(n),a.context===null?a.context=n:a.pendingContext=n,a=Ue(l),a.payload={element:e},u=u===void 0?null:u,u!==null&&(a.callback=u),e=Re(t,a,l),e!==null&&(yl(e,t,l),Un(e,t,l))}function l0(t,l){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var e=t.retryLane;t.retryLane=e!==0&&e<l?e:l}}function ps(t,l){l0(t,l),(t=t.alternate)&&l0(t,l)}function e0(t){if(t.tag===13||t.tag===31){var l=ea(t,67108864);l!==null&&yl(l,t,67108864),ps(t,67108864)}}function a0(t){if(t.tag===13||t.tag===31){var l=zl();l=lc(l);var e=ea(t,l);e!==null&&yl(e,t,l),ps(t,l)}}var on=!0;function pg(t,l,e,a){var n=w.T;w.T=null;var u=J.p;try{J.p=2,Ts(t,l,e,a)}finally{J.p=u,w.T=n}}function Tg(t,l,e,a){var n=w.T;w.T=null;var u=J.p;try{J.p=8,Ts(t,l,e,a)}finally{J.p=u,w.T=n}}function Ts(t,l,e,a){if(on){var n=Es(a);if(n===null)ns(t,l,a,Hi,e),u0(t,a);else if(_g(n,t,l,e,a))a.stopPropagation();else if(u0(t,a),l&4&&-1<Eg.indexOf(t)){for(;n!==null;){var u=Ta(n);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var i=We(u.pendingLanes);if(i!==0){var c=u;for(c.pendingLanes|=2,c.entangledLanes|=2;i;){var s=1<<31-pl(i);c.entanglements[1]|=s,i&=~s}ue(u),(ht&6)===0&&(Ni=Nl()+500,Fn(0))}}break;case 31:case 13:c=ea(u,2),c!==null&&yl(c,u,2),Ti(),ps(u,2)}if(u=Es(a),u===null&&ns(t,l,a,Hi,e),u===n)break;n=u}n!==null&&a.stopPropagation()}else ns(t,l,a,null,e)}}function Es(t){return t=fc(t),_s(t)}var Hi=null;function _s(t){if(Hi=null,t=Ie(t),t!==null){var l=M(t);if(l===null)t=null;else{var e=l.tag;if(e===13){if(t=V(l),t!==null)return t;t=null}else if(e===31){if(t=P(l),t!==null)return t;t=null}else if(e===3){if(l.stateNode.current.memoizedState.isDehydrated)return l.tag===3?l.stateNode.containerInfo:null;t=null}else l!==t&&(t=null)}}return Hi=t,null}function n0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(B0()){case Ls:return 2;case Qs:return 8;case mu:case w0:return 32;case Xs:return 268435456;default:return 32}default:return 32}}var As=!1,Ke=null,Je=null,$e=null,au=new Map,nu=new Map,Fe=[],Eg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function u0(t,l){switch(t){case"focusin":case"focusout":Ke=null;break;case"dragenter":case"dragleave":Je=null;break;case"mouseover":case"mouseout":$e=null;break;case"pointerover":case"pointerout":au.delete(l.pointerId);break;case"gotpointercapture":case"lostpointercapture":nu.delete(l.pointerId)}}function uu(t,l,e,a,n,u){return t===null||t.nativeEvent!==u?(t={blockedOn:l,domEventName:e,eventSystemFlags:a,nativeEvent:u,targetContainers:[n]},l!==null&&(l=Ta(l),l!==null&&e0(l)),t):(t.eventSystemFlags|=a,l=t.targetContainers,n!==null&&l.indexOf(n)===-1&&l.push(n),t)}function _g(t,l,e,a,n){switch(l){case"focusin":return Ke=uu(Ke,t,l,e,a,n),!0;case"dragenter":return Je=uu(Je,t,l,e,a,n),!0;case"mouseover":return $e=uu($e,t,l,e,a,n),!0;case"pointerover":var u=n.pointerId;return au.set(u,uu(au.get(u)||null,t,l,e,a,n)),!0;case"gotpointercapture":return u=n.pointerId,nu.set(u,uu(nu.get(u)||null,t,l,e,a,n)),!0}return!1}function i0(t){var l=Ie(t.target);if(l!==null){var e=M(l);if(e!==null){if(l=e.tag,l===13){if(l=V(e),l!==null){t.blockedOn=l,Ws(t.priority,function(){a0(e)});return}}else if(l===31){if(l=P(e),l!==null){t.blockedOn=l,Ws(t.priority,function(){a0(e)});return}}else if(l===3&&e.stateNode.current.memoizedState.isDehydrated){t.blockedOn=e.tag===3?e.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Bi(t){if(t.blockedOn!==null)return!1;for(var l=t.targetContainers;0<l.length;){var e=Es(t.nativeEvent);if(e===null){e=t.nativeEvent;var a=new e.constructor(e.type,e);cc=a,e.target.dispatchEvent(a),cc=null}else return l=Ta(e),l!==null&&e0(l),t.blockedOn=e,!1;l.shift()}return!0}function c0(t,l,e){Bi(t)&&e.delete(l)}function Ag(){As=!1,Ke!==null&&Bi(Ke)&&(Ke=null),Je!==null&&Bi(Je)&&(Je=null),$e!==null&&Bi($e)&&($e=null),au.forEach(c0),nu.forEach(c0)}function wi(t,l){t.blockedOn===l&&(t.blockedOn=null,As||(As=!0,y.unstable_scheduleCallback(y.unstable_NormalPriority,Ag)))}var qi=null;function f0(t){qi!==t&&(qi=t,y.unstable_scheduleCallback(y.unstable_NormalPriority,function(){qi===t&&(qi=null);for(var l=0;l<t.length;l+=3){var e=t[l],a=t[l+1],n=t[l+2];if(typeof a!="function"){if(_s(a||e)===null)continue;break}var u=Ta(e);u!==null&&(t.splice(l,3),l-=3,cf(u,{pending:!0,data:n,method:e.method,action:a},a,n))}}))}function rn(t){function l(s){return wi(s,t)}Ke!==null&&wi(Ke,t),Je!==null&&wi(Je,t),$e!==null&&wi($e,t),au.forEach(l),nu.forEach(l);for(var e=0;e<Fe.length;e++){var a=Fe[e];a.blockedOn===t&&(a.blockedOn=null)}for(;0<Fe.length&&(e=Fe[0],e.blockedOn===null);)i0(e),e.blockedOn===null&&Fe.shift();if(e=(t.ownerDocument||t).$$reactFormReplay,e!=null)for(a=0;a<e.length;a+=3){var n=e[a],u=e[a+1],i=n[dl]||null;if(typeof u=="function")i||f0(e);else if(i){var c=null;if(u&&u.hasAttribute("formAction")){if(n=u,i=u[dl]||null)c=i.formAction;else if(_s(n)!==null)continue}else c=i.action;typeof c=="function"?e[a+1]=c:(e.splice(a,3),a-=3),f0(e)}}}function s0(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(i){return n=i})},focusReset:"manual",scroll:"manual"})}function l(){n!==null&&(n(),n=null),a||setTimeout(e,20)}function e(){if(!a&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,n=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",l),navigation.addEventListener("navigateerror",l),setTimeout(e,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",l),navigation.removeEventListener("navigateerror",l),n!==null&&(n(),n=null)}}}function Os(t){this._internalRoot=t}Gi.prototype.render=Os.prototype.render=function(t){var l=this._internalRoot;if(l===null)throw Error(h(409));var e=l.current,a=zl();t0(e,a,t,l,null,null)},Gi.prototype.unmount=Os.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var l=t.containerInfo;t0(t.current,2,null,t,null,null),Ti(),l[pa]=null}};function Gi(t){this._internalRoot=t}Gi.prototype.unstable_scheduleHydration=function(t){if(t){var l=ks();t={blockedOn:null,target:t,priority:l};for(var e=0;e<Fe.length&&l!==0&&l<Fe[e].priority;e++);Fe.splice(e,0,t),e===0&&i0(t)}};var o0=z.version;if(o0!=="19.3.1")throw Error(h(527,o0,"19.3.1"));J.findDOMNode=function(t){var l=t._reactInternals;if(l===void 0)throw typeof t.render=="function"?Error(h(188)):(t=Object.keys(t).join(","),Error(h(268,t)));return t=R(l),t=t!==null?C(t):null,t=t===null?null:t.stateNode,t};var Og={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:w,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__!="undefined"){var Yi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Yi.isDisabled&&Yi.supportsFiber)try{hn=Yi.inject(Og),Sl=Yi}catch(t){}}return cu.createRoot=function(t,l){if(!A(t))throw Error(h(299));var e=!1,a="",n=Pr,u=td,i=ld;return l!=null&&(l.unstable_strictMode===!0&&(e=!0),l.identifierPrefix!==void 0&&(a=l.identifierPrefix),l.onUncaughtError!==void 0&&(n=l.onUncaughtError),l.onCaughtError!==void 0&&(u=l.onCaughtError),l.onRecoverableError!==void 0&&(i=l.onRecoverableError)),l=Ih(t,1,!1,null,null,e,a,null,n,u,i,s0),t[pa]=l.current,as(t),new Os(l)},cu.hydrateRoot=function(t,l,e){if(!A(t))throw Error(h(299));var a=!1,n="",u=Pr,i=td,c=ld,s=null;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(u=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(c=e.onRecoverableError),e.formState!==void 0&&(s=e.formState)),l=Ih(t,1,!0,l,e!=null?e:null,a,n,s,u,i,c,s0),l.context=Ph(null),e=l.current,a=zl(),a=lc(a),n=Ue(a),n.callback=null,Re(e,n,a),e=a,l.current.lanes=e,gn(l,e),ue(l),t[pa]=l.current,as(t),new Gi(l)},cu.version="19.3.1",cu}var N0;function qg(){if(N0)return Ms.exports;N0=1;function y(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y)}catch(z){console.error(z)}}return y(),Ms.exports=wg(),Ms.exports}var Gg=qg();const Yg=O0(Gg);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vg=y=>y.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Lg=y=>y.replace(/^([A-Z])|[\s-_]+(\w)/g,(z,_,h)=>h?h.toUpperCase():_.toLowerCase()),S0=y=>{const z=Lg(y);return z.charAt(0).toUpperCase()+z.slice(1)},j0=(...y)=>y.filter((z,_,h)=>!!z&&z.trim()!==""&&h.indexOf(z)===_).join(" ").trim(),Qg=y=>{for(const z in y)if(z.startsWith("aria-")||z==="role"||z==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Xg={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zg=tt.forwardRef(({color:y="currentColor",size:z=24,strokeWidth:_=2,absoluteStrokeWidth:h,className:A="",children:M,iconNode:V,...P},K)=>tt.createElement("svg",{ref:K,...Xg,width:z,height:z,stroke:y,strokeWidth:h?Number(_)*24/Number(z):_,className:j0("lucide",A),...!M&&!Qg(P)&&{"aria-hidden":"true"},...P},[...V.map(([R,C])=>tt.createElement(R,C)),...Array.isArray(M)?M:[M]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ct=(y,z)=>{const _=tt.forwardRef(({className:h,...A},M)=>tt.createElement(Zg,{ref:M,iconNode:z,className:j0(`lucide-${Vg(S0(y))}`,`lucide-${y}`,h),...A}));return _.displayName=S0(y),_};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kg=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],Jg=Ct("arrow-down",Kg);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $g=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],z0=Ct("arrow-left",$g);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fg=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],kg=Ct("arrow-right",Fg);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wg=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],Ig=Ct("arrow-up",Wg);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pg=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],tv=Ct("camera",Pg);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Rs=Ct("circle-check",lv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],av=Ct("download",ev);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Bs=Ct("external-link",nv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uv=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",key:"sc7q7i"}]],iv=Ct("funnel",uv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cv=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],fu=Ct("image",cv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fv=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],su=Ct("loader-circle",fv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],M0=Ct("lock",sv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],rv=Ct("log-out",ov);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],ws=Ct("map-pin",dv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]],mv=Ct("navigation",hv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],Li=Ct("phone",gv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vv=[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]],yv=Ct("radio",vv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bv=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],C0=Ct("refresh-cw",bv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xv=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],Nv=Ct("send",xv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],pv=Ct("shield-check",Sv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Ev=Ct("sparkles",Tv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],Av=Ct("trash-2",_v);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ov=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Qi=Ct("triangle-alert",Ov);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jv=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],zv=Ct("x",jv),IcArrowUpRight=Ct("arrow-up-right",[["path",{d:"M7 7h10v10",key:"1t1n9f"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]])
,IcArrowDownRight=Ct("arrow-down-right",[["path",{d:"m7 7 10 10",key:"1fmybs"}],["path",{d:"M17 7v10H7",key:"6fjiku"}]])
,IcArrowDownLeft=Ct("arrow-down-left",[["path",{d:"M17 7 7 17",key:"15tmo1"}],["path",{d:"M17 17H7V7",key:"1org7z"}]])
,IcArrowUpLeft=Ct("arrow-up-left",[["path",{d:"M7 17V7h10",key:"11bw93"}],["path",{d:"M7 7 17 17",key:"1fmybs"}]])
,IcUser=Ct("user",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]])
,IcUsers=Ct("users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]])
,IcUserPlus=Ct("user-plus",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]])
,IcKey=Ct("key-round",[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]])
,IcEye=Ct("eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]])
,IcEyeOff=Ct("eye-off",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]])
,IcEdit=Ct("pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]])
,Nt={
  TEN_DON_VI:"BAN CHỈ HUY QUÂN SỰ XÃ THÁI TÂN",
  LOGO_PATH:"./logo.png",
  SO_DIEN_THOAI_TRUC_BAN:"0965585808",
  SO_DIEN_THOAI_HIEN_THI:"0965.585.808",
  DANH_SACH_THON:[
    "Thôn 1 (Trung tâm)",
    "Thôn 2 (Đồng Bãi)",
    "Thôn 3 (Đồi Chè)",
    "Thôn 4 (Bến Đò)",
    "Thôn 5 (Tân Lập)",
    "Khu phố Chợ Mới",
    "Khu vực Giáp ranh / Ngoài đồng"
  ],
  GOOGLE_SCRIPT_URL:"https://script.google.com/macros/s/AKfycbyab3rf93APCHdKTUNNPdTJaGO1pZQqySQWlrBZJG2YqHGca3mwpLX06hcHjY_1RRV5QQ/exec",
  MA_PIN_TRUC_BAN:"123456",
  MEDIA:{
    IMAGE_MAX_WIDTH:1280,
    IMAGE_QUALITY:0.72,
    VIDEO_RECOMMENDED_SECONDS:10,
    VIDEO_MAX_MB:12
  }
},
Mv=[
  {id:"flycam_nho",label:"Flycam nhỏ",description:"4 cánh nhỏ, kích thước cỡ bàn tay đến nửa mét"},
  {id:"uav_co_lon",label:"UAV cỡ lớn",description:"Giống máy bay phun thuốc nông nghiệp, sải cánh rộng"},
  {id:"khong_ro",label:"Vật thể bay không rõ hình dáng",description:"Đèn nhấp nháy lạ, bay nhanh hoặc hình dạng bất thường"}
],
p0=[
  {id:"Bắc",label:"Hướng Bắc",short:"Bắc"},
  {id:"Đông Bắc",label:"Hướng Đông Bắc",short:"Đông Bắc"},
  {id:"Đông",label:"Hướng Đông",short:"Đông"},
  {id:"Đông Nam",label:"Hướng Đông Nam",short:"Đông Nam"},
  {id:"Nam",label:"Hướng Nam",short:"Nam"},
  {id:"Tây Nam",label:"Hướng Tây Nam",short:"Tây Nam"},
  {id:"Tây",label:"Hướng Tây",short:"Tây"},
  {id:"Tây Bắc",label:"Hướng Tây Bắc",short:"Tây Bắc"},
  {id:"Đang bay vòng / đứng yên",label:"Đang bay vòng / đứng yên",short:"Bay vòng / đứng yên"}
],
Cv=[
  {id:"Ngang mái nhà",label:"Ngang mái nhà",sub:"Bay rất thấp (dưới 15m)"},
  {id:"Cao hơn ngọn cây",label:"Cao hơn ngọn cây",sub:"Tầm trung (khoảng 15m – 50m)"},
  {id:"Rất cao",label:"Rất cao",sub:"Khó nhìn rõ chi tiết (trên 50m)"}
],
Hs=["Mới tiếp nhận","Đang xác minh","Đã xử lý","Báo nhầm"];

/* === ACCOUNT, HOTLINE & PERMISSION STORAGE === */
const ACCOUNTS_STORAGE_KEY="bchqs_uav_accounts_v1";
const HOTLINE_STORAGE_KEY="bchqs_uav_hotline_v1";
const DEFAULT_ADMIN_USERNAME="BCHQSThaitan";
const DEFAULT_ADMIN_PASSWORD="123456";

function formatVietnamesePhone(raw){
  const digits=String(raw||"").replace(/\D/g,"");
  if(digits.length===10)return `${digits.slice(0,4)}.${digits.slice(4,7)}.${digits.slice(7)}`;
  if(digits.length===11)return `${digits.slice(0,4)}.${digits.slice(4,7)}.${digits.slice(7)}`;
  return String(raw||"").trim();
}
function loadHotline(){
  try{
    const saved=localStorage.getItem(HOTLINE_STORAGE_KEY);
    if(saved){
      const parsed=JSON.parse(saved);
      if(parsed&&parsed.raw)return {raw:parsed.raw,display:parsed.display||formatVietnamesePhone(parsed.raw)};
    }
  }catch(e){}
  return {raw:Nt.SO_DIEN_THOAI_TRUC_BAN,display:Nt.SO_DIEN_THOAI_HIEN_THI};
}
function saveHotline(rawInput){
  const digits=String(rawInput||"").replace(/\D/g,"");
  const obj={raw:digits,display:formatVietnamesePhone(digits)};
  localStorage.setItem(HOTLINE_STORAGE_KEY,JSON.stringify(obj));
  return obj;
}

const PERMISSION_SECTIONS=[
  {
    key:"thongKe",
    label:"Thống kê tổng quan",
    desc:"Xem các thẻ số lượng tin báo (Tổng, Mới, Đang xác minh, Đã xử lý)",
    options:[
      {value:"none",label:"Không xem"},
      {value:"view",label:"Chỉ xem"}
    ]
  },
  {
    key:"tinBao",
    label:"Danh sách & Xử lý tin báo",
    desc:"Xem danh sách tin báo, bản đồ GPS, ảnh/video và cập nhật trạng thái xử lý",
    options:[
      {value:"none",label:"Không xem"},
      {value:"view",label:"Chỉ xem"},
      {value:"edit",label:"Xem & Sửa"}
    ]
  },
  {
    key:"lienHe",
    label:"Thông tin SĐT người báo",
    desc:"Xem số điện thoại liên hệ của người dân gửi tin báo",
    options:[
      {value:"none",label:"Ẩn SĐT"},
      {value:"view",label:"Chỉ xem"}
    ]
  },
  {
    key:"xuatBaoCao",
    label:"Xuất báo cáo Excel (CSV)",
    desc:"Tải xuống tệp Excel/CSV tổng hợp danh sách tin báo",
    options:[
      {value:"none",label:"Không phép"},
      {value:"view",label:"Cho phép"}
    ]
  }
];

function createFullPermissions(){
  return {thongKe:"view",tinBao:"edit",lienHe:"view",xuatBaoCao:"view"};
}
function createViewOnlyPermissions(){
  return {thongKe:"view",tinBao:"view",lienHe:"view",xuatBaoCao:"view"};
}
function createEmptyPermissions(){
  return {thongKe:"none",tinBao:"view",lienHe:"none",xuatBaoCao:"none"};
}

function getDefaultAdminAccount(){
  return {
    id:"admin-root",
    username:DEFAULT_ADMIN_USERNAME,
    password:DEFAULT_ADMIN_PASSWORD,
    fullName:"Quản trị viên (Admin)",
    unit:Nt.TEN_DON_VI,
    role:"admin",
    status:"approved",
    permissions:createFullPermissions(),
    createdAt:new Date().toISOString()
  };
}

function loadAccounts(){
  try{
    const raw=localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if(!raw){
      const init=[getDefaultAdminAccount()];
      localStorage.setItem(ACCOUNTS_STORAGE_KEY,JSON.stringify(init));
      return init;
    }
    const parsed=JSON.parse(raw);
    if(!Array.isArray(parsed)||!parsed.some(a=>a&&a.role==="admin")){
      const init=[getDefaultAdminAccount(),...(Array.isArray(parsed)?parsed:[])];
      localStorage.setItem(ACCOUNTS_STORAGE_KEY,JSON.stringify(init));
      return init;
    }
    return parsed;
  }catch(e){
    return [getDefaultAdminAccount()];
  }
}

function saveAccounts(list){
  localStorage.setItem(ACCOUNTS_STORAGE_KEY,JSON.stringify(list));
}

function getPermLabel(sectionKey,val){
  const sec=PERMISSION_SECTIONS.find(s=>s.key===sectionKey);
  if(!sec)return val;
  const opt=sec.options.find(o=>o.value===val);
  return opt?opt.label:val;
}

/* === MEDIA & REPORT HELPERS === */
function Vi(y){
  return !y||y===0?"0 KB":y<1024*1024?`${Math.max(1,Math.round(y/1024))} KB`:`${(y/(1024*1024)).toFixed(2)} MB`;
}
function Dv(y){
  return new Promise((z,_)=>{
    const h=new FileReader;
    h.onerror=()=>_(new Error("Không thể đọc tệp hình ảnh."));
    h.onload=A=>{
      const M=new Image;
      M.onerror=()=>_(new Error("Định dạng hình ảnh không hợp lệ."));
      M.onload=()=>{
        var L;
        const V=Nt.MEDIA.IMAGE_MAX_WIDTH,P=Nt.MEDIA.IMAGE_QUALITY;
        let{width:K,height:R}=M;
        K>V&&(R=Math.round(R*V/K),K=V);
        const C=document.createElement("canvas");
        C.width=K,C.height=R,C.getContext("2d").drawImage(M,0,0,K,R);
        const H=C.toDataURL("image/jpeg",P),mt=((L=H.split(",")[1])==null?void 0:L.length)||0,Et=Math.round(mt*3/4),zt=y.name.replace(/\.[^/.]+$/,"")||"uav-photo";
        z({kind:"image",fileName:`${zt}.jpg`,mimeType:"image/jpeg",dataUrl:H,originalSize:y.size,compressedSize:Et,warning:null});
      };
      M.src=A.target.result;
    };
    h.readAsDataURL(y);
  });
}
function Uv(y){
  return new Promise((z,_)=>{
    const h=Nt.MEDIA.VIDEO_MAX_MB*1024*1024;
    if(y.size>h){
      _(new Error(`Video quá lớn (${Vi(y.size)}). Vui lòng quay ngắn 5–10 giây (dưới ${Nt.MEDIA.VIDEO_MAX_MB} MB) để gửi nhanh qua 4G.`));
      return;
    }
    const A=URL.createObjectURL(y),M=document.createElement("video");
    M.preload="metadata";
    const V=P=>{
      URL.revokeObjectURL(A);
      const K=new FileReader;
      K.onerror=()=>_(new Error("Không thể đọc tệp video."));
      K.onload=R=>{
        let C=null;
        P&&P>Nt.MEDIA.VIDEO_RECOMMENDED_SECONDS+2&&(C=`Video dài ${Math.round(P)} giây (khuyến nghị 5–10 giây để tải nhanh hơn).`);
        z({kind:"video",fileName:y.name||"uav-video.mp4",mimeType:y.type||"video/mp4",dataUrl:R.target.result,originalSize:y.size,compressedSize:y.size,duration:P?Math.round(P):null,warning:C});
      };
      K.readAsDataURL(y);
    };
    M.onloadedmetadata=()=>V(M.duration);
    M.onerror=()=>V(null);
    M.src=A;
  });
}
async function Rv(y){
  if(!y)return null;
  if(y.type.startsWith("image/"))return Dv(y);
  if(y.type.startsWith("video/"))return Uv(y);
  throw new Error("Chỉ hỗ trợ định dạng hình ảnh hoặc video ngắn.");
}

const Xi="bchqs_uav_reports_demo_v1";
function ou(){return Nt.GOOGLE_SCRIPT_URL.trim()==="";}
function Hv(){
  const y=new Date,z=y.getFullYear(),_=String(y.getMonth()+1).padStart(2,"0"),h=String(y.getDate()).padStart(2,"0"),A=Math.floor(1e3+Math.random()*9e3);
  return `UAV-${z}${_}${h}-${A}`;
}
function Bv(){
  const y=Date.now();
  return [
    {id:"UAV-20261226-1042",timestamp:new Date(y-1500*1e3).toISOString(),thon:Nt.DANH_SACH_THON[0],lat:21.028511,lng:105.804817,mapsUrl:"https://maps.google.com/?q=21.028511,105.804817",loaiVatThe:"Flycam nhỏ",huongBay:"Đông Bắc",doCao:"Cao hơn ngọn cây",nghiNgoQuenThuoc:!1,soDienThoai:"0912345678",mediaUrl:"",mediaName:"",mediaKind:"",trangThai:"Mới tiếp nhận"},
    {id:"UAV-20261226-0915",timestamp:new Date(y-10800*1e3).toISOString(),thon:Nt.DANH_SACH_THON[2],lat:21.031205,lng:105.812432,mapsUrl:"https://maps.google.com/?q=21.031205,105.812432",loaiVatThe:"UAV cỡ lớn",huongBay:"Đang bay vòng / đứng yên",doCao:"Rất cao",nghiNgoQuenThuoc:!1,soDienThoai:"",mediaUrl:"",mediaName:"",mediaKind:"",trangThai:"Đang xác minh"},
    {id:"UAV-20261225-8821",timestamp:new Date(y-1560*60*1e3).toISOString(),thon:Nt.DANH_SACH_THON[3],lat:21.02491,lng:105.79912,mapsUrl:"https://maps.google.com/?q=21.02491,105.79912",loaiVatThe:"UAV cỡ lớn",huongBay:"Tây Nam",doCao:"Ngang mái nhà",nghiNgoQuenThuoc:!0,soDienThoai:"0978112233",mediaUrl:"",mediaName:"",mediaKind:"",trangThai:"Báo nhầm"}
  ];
}
function Gs(){
  try{
    const y=localStorage.getItem(Xi);
    if(!y){
      const _=Bv();
      return localStorage.setItem(Xi,JSON.stringify(_)),_;
    }
    const z=JSON.parse(y);
    return Array.isArray(z)?z:[];
  }catch(y){return [];}
}
function D0(y){
  try{localStorage.setItem(Xi,JSON.stringify(y));}
  catch(z){
    const _=y.map((h,A)=>{
      var M;
      return A>4?{...h,mediaUrl:(M=h.mediaUrl)!=null&&M.startsWith("data:")?"":h.mediaUrl}:h;
    });
    localStorage.setItem(Xi,JSON.stringify(_));
  }
}
async function wv(y){
  var P,K,R,C,N,H,mt,Et;
  const z=Hv(),_=new Date().toISOString(),h=y.lat&&y.lng?`https://maps.google.com/?q=${y.lat},${y.lng}`:"",A={
    id:z,timestamp:_,thon:y.thon||"Chưa chọn thôn",lat:(P=y.lat)!=null?P:"",lng:(K=y.lng)!=null?K:"",mapsUrl:h,loaiVatThe:y.loaiVatThe,huongBay:y.huongBay,doCao:y.doCao,nghiNgoQuenThuoc:!!y.nghiNgoQuenThuoc,soDienThoai:((R=y.soDienThoai)==null?void 0:R.trim())||"",mediaUrl:"",mediaName:((C=y.media)==null?void 0:C.fileName)||"",mediaKind:((N=y.media)==null?void 0:N.kind)||"",trangThai:"Mới tiếp nhận"
  };
  if(ou()){
    await new Promise(qt=>setTimeout(qt,450));
    const zt=Gs(),L={...A,mediaUrl:((H=y.media)==null?void 0:H.dataUrl)||""};
    return D0([L,...zt]),{ok:!0,id:z,mode:"demo",record:L};
  }
  const M=await fetch(Nt.GOOGLE_SCRIPT_URL,{
    method:"POST",
    headers:{"Content-Type":"text/plain;charset=utf-8"},
    body:JSON.stringify({action:"create",...A,mediaBase64:(mt=y.media)!=null&&mt.dataUrl?y.media.dataUrl.split(",")[1]:"",mediaMimeType:((Et=y.media)==null?void 0:Et.mimeType)||""})
  });
  if(!M.ok)throw new Error(`Máy chủ tiếp nhận phản hồi lỗi (${M.status}). Vui lòng gọi trực ban.`);
  const V=await M.json();
  if(!V.ok)throw new Error(V.error||"Không thể lưu tin báo. Vui lòng thử lại hoặc gọi trực ban.");
  return {ok:!0,id:V.id||z,mode:"live",record:{...A,mediaUrl:V.mediaUrl||""}};
}
async function T0(y){
  if(ou())return await new Promise(A=>setTimeout(A,200)),{ok:!0,mode:"demo",reports:Gs()};
  const z=`${Nt.GOOGLE_SCRIPT_URL}?action=list&pin=${encodeURIComponent(y)}`,_=await fetch(z,{method:"GET"});
  if(!_.ok)throw new Error(`Không thể tải dữ liệu từ Google Sheets (${_.status}).`);
  const h=await _.json();
  if(!h.ok)throw new Error(h.error||"Lỗi truy cập Google Sheets.");
  return {ok:!0,mode:"live",reports:Array.isArray(h.reports)?h.reports:[]};
}
async function qv(y,z,_){
  if(ou()){
    const M=Gs().map(V=>V.id===y?{...V,trangThai:z}:V);
    return D0(M),{ok:!0,mode:"demo"};
  }
  const h=await fetch(Nt.GOOGLE_SCRIPT_URL,{
    method:"POST",
    headers:{"Content-Type":"text/plain;charset=utf-8"},
    body:JSON.stringify({action:"updateStatus",pin:_,id:y,trangThai:z})
  });
  if(!h.ok)throw new Error(`Lỗi cập nhật trạng thái (${h.status}).`);
  const A=await h.json();
  if(!A.ok)throw new Error(A.error||"Không thể cập nhật trạng thái trên Google Sheets.");
  return {ok:!0,mode:"live"};
}
function Zi(y){
  if(!y)return"—";
  const z=new Date(y);
  return Number.isNaN(z.getTime())?y:z.toLocaleString("vi-VN",{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit",year:"numeric"});
}
function Gv(y,canViewPhone){
  const z=["Mã tin báo","Thời gian báo","Thôn / Khu phố","Vĩ độ (Lat)","Kinh độ (Lng)","Link Google Maps","Loại vật thể","Hướng bay","Độ cao ước lượng","Khả năng quen thuộc","SĐT người báo","Link ảnh / video","Trạng thái xử lý"];
  const _=R=>`"${String(R!=null?R:"").replace(/"/g,'""')}"`;
  const h=y.map(R=>[
    R.id,Zi(R.timestamp),R.thon,R.lat,R.lng,R.mapsUrl,R.loaiVatThe,R.huongBay,R.doCao,
    R.nghiNgoQuenThuoc?"Có (người dân tích xác nhận)":"Không",
    canViewPhone?(R.soDienThoai||"Ẩn danh"):"Đã ẩn",
    R.mediaUrl&&!R.mediaUrl.startsWith("data:")?R.mediaUrl:R.mediaName||"",
    R.trangThai
  ]);
  const A="\uFEFF"+[z,...h].map(R=>R.map(_).join(",")).join("\r\n");
  const M=new Blob([A],{type:"text/csv;charset=utf-8;"});
  const V=URL.createObjectURL(M),P=document.createElement("a"),K=new Date().toISOString().slice(0,10);
  P.href=V,P.download=`Bao-cao-UAV-${K}.csv`,document.body.appendChild(P),P.click(),document.body.removeChild(P),URL.revokeObjectURL(V);
}

/* === CITIZEN REPORT FORM === */
function Yv({id:y,active:z}){
  const _=z?"#E9C46A":"#1B4332";
  return y==="flycam_nho"?f.jsxs("svg",{
    className:"w-9 h-9 shrink-0",viewBox:"0 0 48 48",fill:"none","aria-hidden":"true",children:[
      f.jsx("circle",{cx:"11",cy:"11",r:"6",stroke:_,strokeWidth:"2.8"}),
      f.jsx("circle",{cx:"37",cy:"11",r:"6",stroke:_,strokeWidth:"2.8"}),
      f.jsx("circle",{cx:"11",cy:"37",r:"6",stroke:_,strokeWidth:"2.8"}),
      f.jsx("circle",{cx:"37",cy:"37",r:"6",stroke:_,strokeWidth:"2.8"}),
      f.jsx("path",{d:"M15.5 15.5L21 21M32.5 15.5L27 21M15.5 32.5L21 27M32.5 32.5L27 27",stroke:_,strokeWidth:"3",strokeLinecap:"round"}),
      f.jsx("rect",{x:"19",y:"19",width:"10",height:"10",rx:"2.5",fill:_})
    ]
  }):y==="uav_co_lon"?f.jsxs("svg",{
    className:"w-9 h-9 shrink-0",viewBox:"0 0 48 48",fill:"none","aria-hidden":"true",children:[
      f.jsx("path",{d:"M6 16H42",stroke:_,strokeWidth:"3.2",strokeLinecap:"round"}),
      f.jsx("circle",{cx:"9",cy:"12",r:"4",stroke:_,strokeWidth:"2.5"}),
      f.jsx("circle",{cx:"24",cy:"10",r:"4",stroke:_,strokeWidth:"2.5"}),
      f.jsx("circle",{cx:"39",cy:"12",r:"4",stroke:_,strokeWidth:"2.5"}),
      f.jsx("rect",{x:"17",y:"18",width:"14",height:"13",rx:"3",stroke:_,strokeWidth:"2.8",fill:z?"rgba(233,196,106,0.2)":"rgba(27,67,50,0.08)"}),
      f.jsx("path",{d:"M14 36H34M19 31L16 36M29 31L32 36",stroke:_,strokeWidth:"2.8",strokeLinecap:"round"})
    ]
  }):f.jsx(yv,{className:"w-9 h-9 shrink-0",style:{color:_}});
}

function E0({id:y}){
  switch(y){
    case"Bắc":return f.jsx(Ig,{className:"w-6 h-6 shrink-0"});
    case"Đông Bắc":return f.jsx(IcArrowUpRight,{className:"w-6 h-6 shrink-0"});
    case"Đông":return f.jsx(kg,{className:"w-6 h-6 shrink-0"});
    case"Đông Nam":return f.jsx(IcArrowDownRight,{className:"w-6 h-6 shrink-0"});
    case"Nam":return f.jsx(Jg,{className:"w-6 h-6 shrink-0"});
    case"Tây Nam":return f.jsx(IcArrowDownLeft,{className:"w-6 h-6 shrink-0"});
    case"Tây":return f.jsx(z0,{className:"w-6 h-6 shrink-0"});
    case"Tây Bắc":return f.jsx(IcArrowUpLeft,{className:"w-6 h-6 shrink-0"});
    default:return f.jsx(C0,{className:"w-5 h-5 shrink-0"});
  }
}

function Vv(){
  const[y,z]=tt.useState(""),[_,h]=tt.useState(!1),[A,M]=tt.useState(null),[V,P]=tt.useState(!1),[K,R]=tt.useState(""),[C,N]=tt.useState(""),[H,mt]=tt.useState(""),[Et,zt]=tt.useState(""),[L,qt]=tt.useState(null),[Ut,bl]=tt.useState(!1),[Gt,Kt]=tt.useState(""),[Rt,k]=tt.useState(!1),[nt,il]=tt.useState(""),[Ht,Vt]=tt.useState(!1),[E,F]=tt.useState(""),[St,_t]=tt.useState(null),j=tt.useRef(null),Q=tt.useRef(null),Z=ou();
  const[hotline,setHotline]=tt.useState(()=>loadHotline());
  tt.useEffect(()=>{
    const sync=()=>setHotline(loadHotline());
    window.addEventListener("storage",sync);
    return()=>window.removeEventListener("storage",sync);
  },[]);
  const vt=()=>{
    if(R(""),!navigator.geolocation){
      R("Thiết bị không hỗ trợ định vị GPS. Bà con vui lòng chọn Thôn / Khu phố bên dưới.");
      return;
    }
    P(!0);
    navigator.geolocation.getCurrentPosition(Y=>{
      M({lat:Number(Y.coords.latitude.toFixed(6)),lng:Number(Y.coords.longitude.toFixed(6)),accuracy:Math.round(Y.coords.accuracy||0)});
      P(!1);
    },Y=>{
      P(!1);
      Y.code===1?R('Chưa cấp quyền vị trí. Bà con hãy bấm "Cho phép" hoặc chọn Thôn / Khu phố bên dưới.'):R("Không lấy được tín hiệu GPS lúc này. Bà con vui lòng chọn Thôn / Khu phố bên dưới.");
    },{enableHighAccuracy:!0,timeout:12e3,maximumAge:3e4});
  };
  const ft=async Y=>{
    var T;
    const o=(T=Y.target.files)==null?void 0:T[0];
    if(Y.target.value="",!!o){
      Kt(""),bl(!0);
      try{
        const B=await Rv(o);
        qt(B);
      }catch(B){Kt(B.message||"Không thể xử lý tệp đã chọn.");}
      finally{bl(!1);}
    }
  };
  const xl=()=>{
    z(""),M(null),R(""),N(""),mt(""),zt(""),qt(null),Kt(""),k(!1),il(""),F(""),_t(null);
    window.scrollTo({top:0,behavior:"smooth"});
  };
  const Yl=async Y=>{
    var o,T;
    if(Y.preventDefault(),F(""),!y.trim()&&!A){F("Vui lòng lấy tọa độ GPS hoặc nhập Thôn / Khu phố / địa chỉ nơi phát hiện.");return;}
    if(!C){F("Vui lòng chọn Loại vật thể bay.");return;}
    if(!H){F("Vui lòng chọn Hướng bay của vật thể.");return;}
    if(!Et){F("Vui lòng chọn Độ cao ước lượng.");return;}
    Vt(!0);
    try{
      const B=await wv({
        thon:y.trim(),lat:(o=A==null?void 0:A.lat)!=null?o:"",lng:(T=A==null?void 0:A.lng)!=null?T:"",
        loaiVatThe:C,huongBay:H,doCao:Et,nghiNgoQuenThuoc:Rt,soDienThoai:nt,media:L
      });
      _t(B),window.scrollTo({top:0,behavior:"smooth"});
    }catch(B){
      F(B.message||"Gửi tin báo chưa thành công. Vui lòng thử lại hoặc gọi thẳng Trực ban Quân sự xã.");
    }finally{Vt(!1);}
  };
  return f.jsxs("div",{
    className:"min-h-screen bg-[#F8F9FA] flex flex-col",children:[
      f.jsx("header",{
        className:"bg-[#1B4332] text-white border-b-4 border-[#E9C46A] shadow-md",children:f.jsxs("div",{
          className:"max-w-xl mx-auto px-4 pt-4 pb-5",children:[
            f.jsxs("div",{
              className:"flex items-center gap-3",children:[
                f.jsx("div",{
                  className:"w-13 h-13 rounded-full bg-[#122D21] border-2 border-[#E9C46A] flex items-center justify-center shrink-0 shadow-sm overflow-hidden p-0.5",
                  children:_?f.jsx("svg",{className:"w-7 h-7",viewBox:"0 0 24 24",fill:"#E9C46A","aria-hidden":"true",children:f.jsx("path",{d:"M12 2.5l2.85 5.78 6.38.93-4.61 4.5 1.09 6.35L12 17.06l-5.71 3 1.09-6.35-4.61-4.5 6.38-.93L12 2.5z"})})
                  :f.jsx("img",{src:Nt.LOGO_PATH,alt:Nt.TEN_DON_VI,onError:()=>h(!0),className:"w-full h-full object-contain"})
                }),
                f.jsxs("div",{
                  className:"min-w-0",children:[
                    f.jsx("p",{className:"text-xs sm:text-sm font-semibold tracking-wide text-[#E9C46A] uppercase",children:Nt.TEN_DON_VI}),
                    f.jsx("h1",{className:"text-lg sm:text-xl font-extrabold leading-tight tracking-tight mt-0.5",children:"BÁO TIN NHANH VẬT THỂ BAY LẠ / UAV"})
                  ]
                })
              ]
            }),
            f.jsxs("div",{
              className:"mt-4",children:[
                f.jsxs("a",{
                  href:`tel:${hotline.raw}`,
                  className:"w-full flex items-center justify-center gap-3 bg-[#D62828] hover:bg-[#B01E1E] active:scale-[0.99] text-white font-extrabold text-base sm:text-lg py-3.5 px-4 rounded-xl shadow-md border-2 border-white/25 transition",
                  children:[f.jsx(Li,{className:"w-6 h-6 shrink-0"}),f.jsxs("span",{className:"text-center",children:["GỌI TRỰC BAN QUÂN SỰ XÃ (",hotline.display,")"]})]
                }),
                f.jsx("p",{className:"text-center text-xs sm:text-sm text-white/85 mt-1.5",children:"Bấm 1 chạm để gọi ngay nếu tình huống khẩn cấp hoặc ngại điền biểu mẫu"})
              ]
            })
          ]
        })
      }),
      f.jsxs("main",{
        className:"flex-1 max-w-xl w-full mx-auto px-4 py-5",children:[
          Z&&f.jsxs("div",{
            className:"mb-4 rounded-xl border border-[#C9A23F] bg-[#E9C46A]/20 px-4 py-2.5 text-sm text-[#1B4332] flex items-start gap-2.5",
            children:[f.jsx(Ev,{className:"w-5 h-5 shrink-0 mt-0.5 text-[#1B4332]"}),f.jsxs("div",{children:[f.jsx("span",{className:"font-bold",children:"Đang chạy Chế độ Demo:"})," Dữ liệu tạm lưu trên trình duyệt này."]})]
          }),
          St?f.jsxs("section",{
            className:"bg-white rounded-2xl shadow-sm border-2 border-[#1B4332] p-6 text-center space-y-5",children:[
              f.jsx("div",{className:"w-16 h-16 rounded-full bg-[#1B4332]/10 text-[#1B4332] flex items-center justify-center mx-auto",children:f.jsx(Rs,{className:"w-11 h-11"})}),
              f.jsxs("div",{children:[f.jsx("h2",{className:"text-2xl font-extrabold text-[#1B4332]",children:"ĐÃ TIẾP NHẬN TIN BÁO!"}),f.jsxs("p",{className:"text-base text-slate-700 mt-1.5",children:["Cảm ơn bà con đã kịp thời cung cấp thông tin cho ",Nt.TEN_DON_VI,"."]})]}),
              f.jsxs("div",{
                className:"bg-[#F8F9FA] border border-slate-200 rounded-xl p-4 text-left space-y-2 text-base",children:[
                  f.jsxs("div",{className:"flex justify-between gap-2 pb-2 border-b border-slate-200",children:[f.jsx("span",{className:"text-slate-600",children:"Mã tin báo:"}),f.jsx("span",{className:"font-mono font-extrabold text-[#1B4332] text-lg",children:St.id})]}),
                  f.jsxs("div",{className:"flex justify-between gap-2",children:[f.jsx("span",{className:"text-slate-600",children:"Thời gian:"}),f.jsx("span",{className:"font-semibold text-slate-900",children:Zi(St.record.timestamp)})]}),
                  f.jsxs("div",{className:"flex justify-between gap-2",children:[f.jsx("span",{className:"text-slate-600",children:"Khu vực:"}),f.jsx("span",{className:"font-semibold text-slate-900 text-right",children:St.record.thon})]}),
                  f.jsxs("div",{className:"flex justify-between gap-2",children:[f.jsx("span",{className:"text-slate-600",children:"Vật thể:"}),f.jsx("span",{className:"font-semibold text-slate-900 text-right",children:St.record.loaiVatThe})]}),
                  f.jsxs("div",{className:"flex justify-between gap-2",children:[f.jsx("span",{className:"text-slate-600",children:"Hướng / Độ cao:"}),f.jsxs("span",{className:"font-semibold text-slate-900 text-right",children:[St.record.huongBay," • ",St.record.doCao]})]})
                ]
              }),
              f.jsxs("div",{
                className:"space-y-3 pt-1",children:[
                  f.jsx("button",{type:"button",onClick:xl,className:"w-full py-4 px-5 rounded-xl bg-[#1B4332] hover:bg-[#122D21] text-white font-bold text-lg shadow-sm transition cursor-pointer",children:"Quay lại / Gửi tin báo mới"}),
                  f.jsxs("a",{href:`tel:${hotline.raw}`,className:"w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#D62828] hover:bg-[#B01E1E] text-white font-bold text-lg shadow-sm transition",children:[f.jsx(Li,{className:"w-5 h-5"}),"Gọi Trực ban khẩn cấp (",hotline.display,")"]})
                ]
              })
            ]
          }):f.jsxs("form",{
            onSubmit:Yl,className:"space-y-5",noValidate:!0,children:[
              f.jsxs("section",{
                className:"bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-5 space-y-4",children:[
                  f.jsxs("div",{className:"flex items-center gap-2.5",children:[f.jsx("span",{className:"w-8 h-8 rounded-lg bg-[#1B4332] text-[#E9C46A] font-extrabold text-base flex items-center justify-center shrink-0",children:"1"}),f.jsx("h2",{className:"text-lg font-bold text-[#1B4332]",children:"Vị trí phát hiện"})]}),
                  f.jsx("button",{
                    type:"button",onClick:vt,disabled:V,
                    className:"w-full flex items-center justify-center gap-2.5 py-4 px-4 rounded-xl bg-[#1B4332] hover:bg-[#122D21] active:scale-[0.99] disabled:opacity-70 text-white font-bold text-lg shadow-sm transition cursor-pointer",
                    children:V?f.jsxs(f.Fragment,{children:[f.jsx(su,{className:"w-6 h-6 animate-spin"}),"Đang lấy tọa độ GPS..."]}):f.jsxs(f.Fragment,{children:[f.jsx(ws,{className:"w-6 h-6 text-[#E9C46A]"}),A?"Cập nhật lại tọa độ GPS":"Lấy tọa độ GPS tự động"]})
                  }),
                  A&&f.jsxs("div",{
                    className:"rounded-xl bg-[#1B4332]/5 border border-[#1B4332]/25 p-3.5 text-base space-y-1.5",children:[
                      f.jsxs("div",{className:"flex items-center justify-between gap-2",children:[f.jsxs("span",{className:"font-bold text-[#1B4332] flex items-center gap-1.5",children:[f.jsx(mv,{className:"w-4 h-4"}),"Đã lấy được tọa độ GPS"]}),A.accuracy>0&&f.jsxs("span",{className:"text-xs font-medium text-slate-600 bg-white px-2 py-0.5 rounded-full border border-slate-200",children:["Sai số ~",A.accuracy,"m"]})]}),
                      f.jsxs("p",{className:"font-mono text-sm sm:text-base text-slate-800",children:["Vĩ độ: ",f.jsx("strong",{children:A.lat})," | Kinh độ: ",f.jsx("strong",{children:A.lng})]}),
                      f.jsxs("a",{href:`https://maps.google.com/?q=${A.lat},${A.lng}`,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-1.5 text-sm font-bold text-[#1B4332] underline underline-offset-2",children:["Xem vị trí trên Google Maps",f.jsx(Bs,{className:"w-4 h-4"})]})
                    ]
                  }),
                  K&&f.jsx("p",{className:"text-sm font-medium text-amber-900 bg-amber-50 border border-amber-300 rounded-xl px-3.5 py-2.5",children:K}),
                  f.jsxs("div",{
                    children:[
                      f.jsxs("label",{htmlFor:"thon-input",className:"block text-base font-semibold text-slate-800 mb-1.5",children:["Thôn / Khu phố / Địa chỉ phát hiện ",f.jsx("span",{className:"text-[#1B4332]",children:"*"})]}),
                      f.jsx("input",{id:"thon-input",type:"text",value:y,onChange:Y=>z(Y.target.value),placeholder:"Nhập tên thôn, khu phố hoặc địa chỉ cụ thể...",className:"w-full h-14 px-4 rounded-xl border-2 border-slate-300 focus:border-[#1B4332] focus:outline-none bg-white text-lg font-medium text-slate-900 placeholder:text-slate-400"})
                    ]
                  })
                ]
              }),
              f.jsxs("section",{
                className:"bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-5 space-y-3.5",children:[
                  f.jsxs("div",{className:"flex items-center gap-2.5",children:[f.jsx("span",{className:"w-8 h-8 rounded-lg bg-[#1B4332] text-[#E9C46A] font-extrabold text-base flex items-center justify-center shrink-0",children:"2"}),f.jsxs("h2",{className:"text-lg font-bold text-[#1B4332]",children:["Loại vật thể phát hiện ",f.jsx("span",{className:"text-slate-500 font-normal text-base",children:"(Chọn 1)"})]})]}),
                  f.jsx("div",{
                    className:"space-y-3",children:Mv.map(Y=>{
                      const o=C===Y.label;
                      return f.jsxs("button",{
                        type:"button",onClick:()=>N(Y.label),
                        className:`w-full text-left p-4 rounded-xl border-2 flex items-center gap-3.5 transition cursor-pointer ${o?"bg-[#1B4332] text-white border-[#E9C46A] shadow-sm":"bg-[#F8F9FA] text-slate-900 border-slate-300 hover:border-[#1B4332]"}`,
                        children:[
                          f.jsx(Yv,{id:Y.id,active:o}),
                          f.jsxs("div",{className:"flex-1 min-w-0",children:[f.jsx("div",{className:"text-lg font-bold leading-snug",children:Y.label}),f.jsx("div",{className:`text-sm mt-0.5 ${o?"text-white/85":"text-slate-600"}`,children:Y.description})]}),
                          o&&f.jsx(Rs,{className:"w-6 h-6 text-[#E9C46A] shrink-0"})
                        ]
                      },Y.id);
                    })
                  })
                ]
              }),
              f.jsxs("section",{
                className:"bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-5 space-y-3.5",children:[
                  f.jsxs("div",{className:"flex items-center gap-2.5",children:[f.jsx("span",{className:"w-8 h-8 rounded-lg bg-[#1B4332] text-[#E9C46A] font-extrabold text-base flex items-center justify-center shrink-0",children:"3"}),f.jsx("h2",{className:"text-lg font-bold text-[#1B4332]",children:"Hướng bay"})]}),
                  f.jsx("div",{
                    className:"grid grid-cols-2 gap-3",children:p0.slice(0,8).map(Y=>{
                      const o=H===Y.id;
                      return f.jsxs("button",{
                        type:"button",onClick:()=>mt(Y.id),
                        className:`min-h-[60px] px-3 py-3 rounded-xl border-2 flex items-center justify-center gap-2 text-base sm:text-lg font-bold transition cursor-pointer ${o?"bg-[#1B4332] text-white border-[#E9C46A] shadow-sm":"bg-[#F8F9FA] text-slate-900 border-slate-300 hover:border-[#1B4332]"}`,
                        children:[f.jsx(E0,{id:Y.id}),f.jsx("span",{children:Y.short})]
                      },Y.id);
                    })
                  }),
                  (()=>{
                    const Y=p0[8],o=H===Y.id;
                    return f.jsxs("button",{
                      type:"button",onClick:()=>mt(Y.id),
                      className:`w-full min-h-[58px] px-4 py-3 rounded-xl border-2 flex items-center justify-center gap-2.5 text-lg font-bold transition cursor-pointer ${o?"bg-[#1B4332] text-white border-[#E9C46A] shadow-sm":"bg-[#F8F9FA] text-slate-900 border-slate-300 hover:border-[#1B4332]"}`,
                      children:[f.jsx(E0,{id:Y.id}),f.jsx("span",{children:Y.label})]
                    });
                  })()
                ]
              }),
              f.jsxs("section",{
                className:"bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-5 space-y-3.5",children:[
                  f.jsxs("div",{className:"flex items-center gap-2.5",children:[f.jsx("span",{className:"w-8 h-8 rounded-lg bg-[#1B4332] text-[#E9C46A] font-extrabold text-base flex items-center justify-center shrink-0",children:"4"}),f.jsx("h2",{className:"text-lg font-bold text-[#1B4332]",children:"Độ cao ước lượng"})]}),
                  f.jsx("div",{
                    className:"space-y-2.5",children:Cv.map(Y=>{
                      const o=Et===Y.id;
                      return f.jsxs("button",{
                        type:"button",onClick:()=>zt(Y.id),
                        className:`w-full text-left px-4 py-3.5 rounded-xl border-2 flex items-center justify-between gap-3 transition cursor-pointer ${o?"bg-[#1B4332] text-white border-[#E9C46A] shadow-sm":"bg-[#F8F9FA] text-slate-900 border-slate-300 hover:border-[#1B4332]"}`,
                        children:[
                          f.jsxs("div",{children:[f.jsx("div",{className:"text-lg font-bold",children:Y.label}),f.jsx("div",{className:`text-sm ${o?"text-white/85":"text-slate-600"}`,children:Y.sub})]}),
                          o&&f.jsx(Rs,{className:"w-6 h-6 text-[#E9C46A] shrink-0"})
                        ]
                      },Y.id);
                    })
                  })
                ]
              }),
              f.jsxs("section",{
                className:"bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-5 space-y-3.5",children:[
                  f.jsxs("div",{className:"flex items-center gap-2.5",children:[f.jsx("span",{className:"w-8 h-8 rounded-lg bg-[#1B4332] text-[#E9C46A] font-extrabold text-base flex items-center justify-center shrink-0",children:"5"}),f.jsxs("h2",{className:"text-lg font-bold text-[#1B4332]",children:["Chụp ảnh / Quay video ",f.jsx("span",{className:"text-slate-500 font-normal text-base",children:"(Nếu kịp)"})]})]}),
                  f.jsx("input",{ref:j,type:"file",accept:"image/*,video/*",capture:"environment",onChange:ft,className:"hidden"}),
                  f.jsx("input",{ref:Q,type:"file",accept:"image/*,video/*",onChange:ft,className:"hidden"}),
                  L?f.jsxs("div",{
                    className:"rounded-xl border border-slate-200 bg-[#F8F9FA] p-3 space-y-2.5",children:[
                      L.kind==="image"?f.jsx("img",{src:L.dataUrl,alt:"Ảnh đính kèm",className:"w-full max-h-64 object-contain rounded-lg bg-black/5"}):f.jsx("video",{src:L.dataUrl,controls:!0,className:"w-full max-h-64 rounded-lg bg-black"}),
                      f.jsxs("div",{
                        className:"flex items-center justify-between gap-2 text-sm",children:[
                          f.jsx("div",{className:"text-slate-700",children:L.kind==="image"?f.jsxs("span",{children:["Đã nén ảnh: ",f.jsx("strong",{children:Vi(L.originalSize)})," → ",f.jsx("strong",{className:"text-[#1B4332]",children:Vi(L.compressedSize)})]}):f.jsxs("span",{children:["Video đính kèm (",Vi(L.compressedSize),L.duration?`, ~${L.duration}s`:"",")"]})}),
                          f.jsxs("button",{type:"button",onClick:()=>qt(null),className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold cursor-pointer",children:[f.jsx(Av,{className:"w-4 h-4"}),"Xóa"]})
                        ]
                      }),
                      L.warning&&f.jsx("p",{className:"text-sm text-amber-900 bg-amber-50 border border-amber-300 rounded-lg px-3 py-2",children:L.warning})
                    ]
                  }):f.jsxs("div",{
                    className:"space-y-2.5",children:[
                      f.jsx("button",{
                        type:"button",onClick:()=>{var Y;return(Y=j.current)==null?void 0:Y.click();},disabled:Ut,
                        className:"w-full py-5 px-4 rounded-xl border-2 border-dashed border-[#1B4332] bg-[#1B4332]/5 hover:bg-[#1B4332]/10 text-[#1B4332] font-bold text-lg flex flex-col items-center justify-center gap-2 transition cursor-pointer",
                        children:Ut?f.jsxs(f.Fragment,{children:[f.jsx(su,{className:"w-8 h-8 animate-spin"}),f.jsx("span",{children:"Đang nén ảnh / xử lý tệp..."})]}):f.jsxs(f.Fragment,{children:[f.jsx(tv,{className:"w-9 h-9"}),f.jsx("span",{children:"Bấm để mở Camera chụp ảnh / quay video"}),f.jsx("span",{className:"text-sm font-normal text-slate-600",children:"Ảnh tự động nén nhẹ cho 4G • Video khuyến nghị 5–10 giây"})]})
                      }),
                      f.jsxs("button",{
                        type:"button",onClick:()=>{var Y;return(Y=Q.current)==null?void 0:Y.click();},disabled:Ut,
                        className:"w-full py-3 px-4 rounded-xl border border-slate-300 bg-[#F8F9FA] hover:bg-slate-100 text-slate-700 font-semibold text-base flex items-center justify-center gap-2 transition cursor-pointer",
                        children:[f.jsx(fu,{className:"w-5 h-5"}),"Hoặc chọn ảnh / video có sẵn trong điện thoại"]
                      })
                    ]
                  }),
                  Gt&&f.jsx("p",{className:"text-sm font-medium text-amber-900 bg-amber-50 border border-amber-300 rounded-xl px-3.5 py-2.5",children:Gt})
                ]
              }),
              f.jsxs("section",{
                className:"bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-5 space-y-3",children:[
                  f.jsxs("div",{className:"flex items-center gap-2.5",children:[f.jsx("span",{className:"w-8 h-8 rounded-lg bg-[#1B4332] text-[#E9C46A] font-extrabold text-base flex items-center justify-center shrink-0",children:"6"}),f.jsx("h2",{className:"text-lg font-bold text-[#1B4332]",children:"Xác minh sơ bộ"})]}),
                  f.jsxs("label",{
                    className:"flex items-start gap-3.5 p-3.5 rounded-xl border-2 border-slate-200 bg-[#F8F9FA] cursor-pointer select-none",children:[
                      f.jsx("input",{type:"checkbox",checked:Rt,onChange:Y=>k(Y.target.checked),className:"w-6 h-6 mt-0.5 accent-[#1B4332] rounded shrink-0 cursor-pointer"}),
                      f.jsx("span",{className:"text-base font-semibold text-slate-800 leading-snug",children:"Có phải máy bay phun thuốc / flycam quay phim quen thuộc không?"})
                    ]
                  }),
                  Rt&&f.jsxs("div",{
                    className:"rounded-xl border-2 border-[#E9C46A] bg-[#E9C46A]/20 p-3.5 flex items-start gap-2.5 text-sm sm:text-base text-slate-900",children:[
                      f.jsx(Qi,{className:"w-6 h-6 text-[#9A6F08] shrink-0 mt-0.5"}),
                      f.jsxs("div",{children:[f.jsx("p",{className:"font-bold text-[#1B4332]",children:"Lưu ý tránh báo nhầm:"}),f.jsx("p",{className:"mt-0.5",children:"Nếu đây là máy bay phun thuốc nông nghiệp hoặc flycam quay phim quen thuộc của người dân địa phương đang hoạt động bình thường, bà con cân nhắc không cần gửi báo tin. Nếu vẫn thấy biểu hiện bất thường (bay ban đêm, bay vào khu vực cấm...), bà con cứ gửi để Trực ban kiểm tra."})]})
                    ]
                  })
                ]
              }),
              f.jsxs("section",{
                className:"bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-5 space-y-3",children:[
                  f.jsxs("div",{className:"flex items-center gap-2.5",children:[f.jsx("span",{className:"w-8 h-8 rounded-lg bg-[#1B4332] text-[#E9C46A] font-extrabold text-base flex items-center justify-center shrink-0",children:"7"}),f.jsxs("h2",{className:"text-lg font-bold text-[#1B4332]",children:["Số điện thoại liên hệ ",f.jsx("span",{className:"text-slate-500 font-normal text-base",children:"(Không bắt buộc)"})]})]}),
                  f.jsx("input",{type:"tel",inputMode:"tel",value:nt,onChange:Y=>il(Y.target.value),placeholder:"Nhập số điện thoại để Trực ban gọi xác minh nếu cần",className:"w-full h-14 px-4 rounded-xl border-2 border-slate-300 focus:border-[#1B4332] focus:outline-none bg-white text-lg text-slate-900 placeholder:text-slate-400"}),
                  f.jsxs("p",{className:"text-sm font-medium text-[#1B4332] flex items-center gap-2",children:[f.jsx(M0,{className:"w-4 h-4 shrink-0"}),"Thông tin người báo được bảo mật tuyệt đối."]})
                ]
              }),
              E&&f.jsxs("div",{role:"alert",className:"rounded-xl border-2 border-amber-500 bg-amber-50 px-4 py-3.5 text-base font-semibold text-amber-950 flex items-start gap-2.5",children:[f.jsx(Qi,{className:"w-6 h-6 shrink-0 text-amber-700 mt-0.5"}),f.jsx("span",{children:E})]}),
              f.jsx("div",{
                className:"pt-1 pb-4",children:f.jsx("button",{
                  type:"submit",disabled:Ht,
                  className:"w-full py-4.5 px-6 rounded-2xl bg-[#1B4332] hover:bg-[#122D21] active:scale-[0.99] disabled:opacity-70 text-white font-extrabold text-xl tracking-wide shadow-lg border-b-4 border-[#E9C46A] flex items-center justify-center gap-3 transition cursor-pointer",
                  children:Ht?f.jsxs(f.Fragment,{children:[f.jsx(su,{className:"w-6 h-6 animate-spin"}),"ĐANG GỬI TIN BÁO..."]}):f.jsxs(f.Fragment,{children:[f.jsx(Nv,{className:"w-6 h-6 text-[#E9C46A]"}),"GỬI BÁO TIN NGAY"]})
                })
              })
            ]
          })
        ]
      }),
      f.jsx("footer",{
        className:"bg-white border-t border-slate-200 py-4 px-4 mt-auto",children:f.jsxs("div",{
          className:"max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-slate-600",children:[
            f.jsxs("div",{className:"flex items-center gap-1.5 font-medium",children:[f.jsx(pv,{className:"w-4 h-4 text-[#1B4332]"}),f.jsx("span",{children:Nt.TEN_DON_VI})]}),
            f.jsx("a",{href:"#admin",className:"text-slate-500 hover:text-[#1B4332] underline underline-offset-2 font-medium",children:"Cán bộ Quản lý đăng nhập"})
          ]
        })
      })
    ]
  });
}

/* === PERMISSION EDITOR SUB-COMPONENT === */
function PermissionEditor({permissions,onChange}){
  const perms=permissions||createEmptyPermissions();
  return f.jsxs("div",{
    className:"space-y-2.5",children:[
      f.jsxs("div",{
        className:"flex flex-wrap items-center gap-2",children:[
          f.jsx("span",{className:"text-xs font-bold text-slate-600",children:"Chọn nhanh:"}),
          f.jsx("button",{
            type:"button",
            onClick:()=>onChange(createViewOnlyPermissions()),
            className:"uav-btn-secondary",
            children:"Chỉ xem tất cả"
          }),
          f.jsx("button",{
            type:"button",
            onClick:()=>onChange(createFullPermissions()),
            className:"uav-btn-secondary",
            children:"Xem & Sửa tất cả"
          })
        ]
      }),
      f.jsx("div",{
        className:"uav-perm-grid",children:PERMISSION_SECTIONS.map(sec=>{
          const cur=perms[sec.key]||"none";
          return f.jsxs("div",{
            className:"uav-perm-card",children:[
              f.jsx("div",{className:"text-xs font-bold text-[#1B4332]",children:sec.label}),
              f.jsx("div",{className:"text-[11px] text-slate-500 mt-0.5",children:sec.desc}),
              f.jsx("div",{
                className:"uav-perm-pills",children:sec.options.map(opt=>{
                  const active=cur===opt.value;
                  const cls=active?(opt.value==="edit"?"selected-edit":opt.value==="view"?"selected-view":"selected-none"):"";
                  return f.jsx("button",{
                    type:"button",
                    onClick:()=>onChange({...perms,[sec.key]:opt.value}),
                    className:`uav-perm-pill ${cls}`,
                    children:opt.label
                  },opt.value);
                })
              })
            ]
          },sec.key);
        })
      })
    ]
  });
}

/* === ADMIN ACCOUNT MANAGEMENT PANEL === */
function AccountManagementPanel({accounts,currentUser,onUpdateAccounts,onUpdateCurrentUser}){
  const[draftPerms,setDraftPerms]=tt.useState({});
  const[editingId,setEditingId]=tt.useState(null);
  const[editPerms,setEditPerms]=tt.useState(createEmptyPermissions());
  const[rejectId,setRejectId]=tt.useState(null);
  const[rejectReason,setRejectReason]=tt.useState("");
  const[feedback,setFeedback]=tt.useState("");

  // Hotline settings state
  const[currentHotline,setCurrentHotline]=tt.useState(()=>loadHotline());
  const[hotlineInput,setHotlineInput]=tt.useState(()=>loadHotline().raw);
  const[hotlineError,setHotlineError]=tt.useState("");
  const[hotlineSuccess,setHotlineSuccess]=tt.useState("");

  // Admin credential change form state
  const[oldUsername,setOldUsername]=tt.useState("");
  const[oldPassword,setOldPassword]=tt.useState("");
  const[newUsername,setNewUsername]=tt.useState("");
  const[newPassword,setNewPassword]=tt.useState("");
  const[confirmNewPassword,setConfirmNewPassword]=tt.useState("");
  const[credError,setCredError]=tt.useState("");
  const[credSuccess,setCredSuccess]=tt.useState("");

  const pendingAccounts=accounts.filter(a=>a.role!=="admin"&&a.status==="pending");
  const managedAccounts=accounts.filter(a=>a.role!=="admin"&&a.status!=="pending");

  const getDraft=(id)=>draftPerms[id]||createViewOnlyPermissions();
  const setDraft=(id,perms)=>setDraftPerms(prev=>({...prev,[id]:perms}));

  const handleApprove=(acc)=>{
    const chosenPerms=getDraft(acc.id);
    const updated=accounts.map(a=>a.id===acc.id?{...a,status:"approved",permissions:chosenPerms,rejectReason:"",approvedAt:new Date().toISOString()}:a);
    onUpdateAccounts(updated);
    setFeedback(`Đã phê duyệt tài khoản "${acc.username}" (${acc.fullName}).`);
  };

  const handleConfirmReject=(acc)=>{
    const updated=accounts.map(a=>a.id===acc.id?{...a,status:"rejected",rejectReason:rejectReason.trim()||"Quản trị viên từ chối yêu cầu đăng ký."}:a);
    onUpdateAccounts(updated);
    setRejectId(null);
    setRejectReason("");
    setFeedback(`Đã từ chối tài khoản "${acc.username}".`);
  };

  const handleStartEdit=(acc)=>{
    setEditingId(acc.id);
    setEditPerms({...createEmptyPermissions(),...(acc.permissions||{})});
  };

  const handleSaveEdit=(acc)=>{
    const updated=accounts.map(a=>a.id===acc.id?{...a,status:"approved",permissions:editPerms,rejectReason:""}:a);
    onUpdateAccounts(updated);
    setEditingId(null);
    setFeedback(`Đã cập nhật quyền cho tài khoản "${acc.username}".`);
  };

  const handleDelete=(acc)=>{
    if(!window.confirm(`Xác nhận xóa vĩnh viễn tài khoản "${acc.username}" (${acc.fullName})?`))return;
    const updated=accounts.filter(a=>a.id!==acc.id);
    onUpdateAccounts(updated);
    setFeedback(`Đã xóa tài khoản "${acc.username}".`);
  };

  const handleUpdateHotline=(e)=>{
    e.preventDefault();
    setHotlineError("");
    setHotlineSuccess("");
    const digits=hotlineInput.replace(/\D/g,"");
    if(digits.length<8||digits.length>12){
      setHotlineError("Vui lòng nhập số điện thoại hợp lệ (từ 8 đến 12 chữ số).");
      return;
    }
    const saved=saveHotline(digits);
    setCurrentHotline(saved);
    setHotlineInput(saved.raw);
    setHotlineSuccess(`Đã cập nhật số điện thoại Trực ban thành ${saved.display}!`);
  };

  const handleResetHotline=()=>{
    setHotlineError("");
    const saved=saveHotline(Nt.SO_DIEN_THOAI_TRUC_BAN);
    setCurrentHotline(saved);
    setHotlineInput(saved.raw);
    setHotlineSuccess(`Đã khôi phục số điện thoại mặc định (${saved.display}).`);
  };

  const handleChangeAdminCreds=(e)=>{
    e.preventDefault();
    setCredError("");
    setCredSuccess("");
    const adminAcc=accounts.find(a=>a.role==="admin");
    if(!adminAcc){
      setCredError("Không tìm thấy tài khoản Admin.");
      return;
    }
    if(oldUsername.trim()!==adminAcc.username||oldPassword!==adminAcc.password){
      setCredError("Tên đăng nhập cũ hoặc mật khẩu cũ không chính xác.");
      return;
    }
    const cleanNewUser=newUsername.trim();
    if(cleanNewUser.length<3||/\s/.test(cleanNewUser)){
      setCredError("Tên đăng nhập mới phải có ít nhất 3 ký tự và không chứa khoảng trắng.");
      return;
    }
    const conflict=accounts.some(a=>a.id!==adminAcc.id&&a.username.toLowerCase()===cleanNewUser.toLowerCase());
    if(conflict){
      setCredError("Tên đăng nhập mới đã trùng với một tài khoản khác.");
      return;
    }
    if(newPassword.length<6){
      setCredError("Mật khẩu mới phải có ít nhất 6 ký tự.");
      return;
    }
    if(newPassword!==confirmNewPassword){
      setCredError("Xác nhận mật khẩu mới không khớp.");
      return;
    }
    const updatedAdmin={...adminAcc,username:cleanNewUser,password:newPassword};
    const updatedList=accounts.map(a=>a.id===adminAcc.id?updatedAdmin:a);
    onUpdateAccounts(updatedList);
    if(currentUser&&currentUser.id===adminAcc.id){
      onUpdateCurrentUser(updatedAdmin);
    }
    setOldUsername("");
    setOldPassword("");
    setNewUsername("");
    setNewPassword("");
    setConfirmNewPassword("");
    setCredSuccess(`Đã đổi tên đăng nhập Admin thành "${cleanNewUser}" và cập nhật mật khẩu mới thành công!`);
  };

  return f.jsxs("div",{
    className:"space-y-5",children:[
      feedback&&f.jsxs("div",{
        className:"uav-alert-success flex items-center justify-between gap-2",children:[
          f.jsx("span",{children:feedback}),
          f.jsx("button",{type:"button",onClick:()=>setFeedback(""),className:"text-xs font-bold underline cursor-pointer",children:"Đóng"})
        ]
      }),
      /* 1. Pending Registrations */
      f.jsxs("section",{
        className:"bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4",children:[
          f.jsxs("div",{
            className:"flex items-center justify-between gap-2 flex-wrap border-b border-slate-100 pb-3",children:[
              f.jsxs("div",{
                className:"flex items-center gap-2",children:[
                  f.jsx(IcUserPlus,{className:"w-5 h-5 text-[#1B4332]"}),
                  f.jsx("h2",{className:"text-base font-extrabold text-[#1B4332]",children:"Yêu cầu đăng ký chờ phê duyệt"}),
                  pendingAccounts.length>0&&f.jsx("span",{className:"uav-badge-count",children:pendingAccounts.length})
                ]
              }),
              f.jsx("span",{className:"text-xs text-slate-500",children:"Chọn quyền cho từng phần rồi bấm Phê duyệt hoặc Từ chối"})
            ]
          }),
          pendingAccounts.length===0?f.jsx("p",{className:"text-sm text-slate-500 py-3 text-center",children:"Hiện không có yêu cầu đăng ký tài khoản nào đang chờ phê duyệt."}):f.jsx("div",{
            className:"space-y-4",children:pendingAccounts.map(acc=>f.jsxs("div",{
              className:"rounded-xl border-2 border-amber-300 bg-amber-50/40 p-4 space-y-3",children:[
                f.jsxs("div",{
                  className:"flex flex-wrap items-start justify-between gap-2",children:[
                    f.jsxs("div",{
                      children:[
                        f.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[
                          f.jsx("span",{className:"font-extrabold text-slate-900 text-base",children:acc.fullName}),
                          f.jsx("span",{className:"font-mono text-xs bg-white border border-slate-300 px-2 py-0.5 rounded font-bold text-[#1B4332]",children:`@${acc.username}`}),
                          f.jsx("span",{className:"uav-status-pill uav-status-pending",children:"Chờ phê duyệt"})
                        ]}),
                        f.jsxs("div",{className:"text-xs text-slate-600 mt-1",children:[acc.unit?`Đơn vị/Chức vụ: ${acc.unit} • `:"","Đăng ký lúc: ",Zi(acc.createdAt)]})
                      ]
                    })
                  ]
                }),
                f.jsxs("div",{
                  className:"bg-white rounded-xl border border-slate-200 p-3 space-y-2",children:[
                    f.jsx("div",{className:"text-xs font-extrabold uppercase text-slate-600",children:"Phân quyền chi tiết từng phần trước khi phê duyệt:"}),
                    f.jsx(PermissionEditor,{permissions:getDraft(acc.id),onChange:p=>setDraft(acc.id,p)})
                  ]
                }),
                rejectId===acc.id?f.jsxs("div",{
                  className:"bg-white rounded-xl border border-slate-300 p-3 space-y-2",children:[
                    f.jsx("label",{className:"block text-xs font-bold text-slate-700",children:"Lý do từ chối (không bắt buộc):"}),
                    f.jsx("input",{type:"text",value:rejectReason,onChange:e=>setRejectReason(e.target.value),placeholder:"VD: Không thuộc lực lượng trực ban xã...",className:"w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:border-[#1B4332] focus:outline-none"}),
                    f.jsxs("div",{className:"flex items-center gap-2",children:[
                      f.jsx("button",{type:"button",onClick:()=>handleConfirmReject(acc),className:"uav-btn-danger",children:"Xác nhận từ chối"}),
                      f.jsx("button",{type:"button",onClick:()=>{setRejectId(null);setRejectReason("");},className:"uav-btn-secondary",children:"Hủy"})
                    ]})
                  ]
                }):f.jsxs("div",{
                  className:"flex flex-wrap items-center gap-2 pt-1",children:[
                    f.jsxs("button",{type:"button",onClick:()=>handleApprove(acc),className:"uav-btn-approve",children:[f.jsx(mv,{className:"w-4 h-4"}),"Phê duyệt tài khoản"]}),
                    f.jsxs("button",{type:"button",onClick:()=>{setRejectId(acc.id);setRejectReason("");},className:"uav-btn-danger-outline",children:[f.jsx(zv,{className:"w-4 h-4"}),"Từ chối"]})
                  ]
                })
              ]
            },acc.id))
          })
        ]
      }),
      /* 2. Managed Sub-Accounts */
      f.jsxs("section",{
        className:"bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4",children:[
          f.jsxs("div",{
            className:"flex items-center justify-between gap-2 flex-wrap border-b border-slate-100 pb-3",children:[
              f.jsxs("div",{
                className:"flex items-center gap-2",children:[
                  f.jsx(IcUsers,{className:"w-5 h-5 text-[#1B4332]"}),
                  f.jsxs("h2",{className:"text-base font-extrabold text-[#1B4332]",children:["Danh sách tài khoản con (",managedAccounts.length,")"]})
                ]
              }),
              f.jsx("span",{className:"text-xs text-slate-500",children:"Tài khoản con không có mục Quản lý tài khoản"})
            ]
          }),
          managedAccounts.length===0?f.jsx("p",{className:"text-sm text-slate-500 py-3 text-center",children:"Chưa có tài khoản con nào được phê duyệt hoặc từ chối."}):f.jsx("div",{
            className:"space-y-3",children:managedAccounts.map(acc=>{
              const isEditing=editingId===acc.id;
              return f.jsxs("div",{
                className:"rounded-xl border border-slate-200 bg-[#F8F9FA] p-4 space-y-3",children:[
                  f.jsxs("div",{
                    className:"flex flex-wrap items-start justify-between gap-2",children:[
                      f.jsxs("div",{
                        children:[
                          f.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[
                            f.jsx("span",{className:"font-extrabold text-slate-900",children:acc.fullName}),
                            f.jsx("span",{className:"font-mono text-xs bg-white border border-slate-300 px-2 py-0.5 rounded font-bold text-[#1B4332]",children:`@${acc.username}`}),
                            acc.status==="approved"?f.jsx("span",{className:"uav-status-pill uav-status-approved",children:"Đã phê duyệt"}):f.jsx("span",{className:"uav-status-pill uav-status-rejected",children:"Đã từ chối"})
                          ]}),
                          f.jsxs("div",{className:"text-xs text-slate-600 mt-1",children:[acc.unit?`${acc.unit} • `:"","Tạo lúc: ",Zi(acc.createdAt)]}),
                          acc.status==="rejected"&&acc.rejectReason&&f.jsxs("div",{className:"text-xs text-amber-900 mt-1",children:["Lý do từ chối: ",acc.rejectReason]})
                        ]
                      }),
                      f.jsxs("div",{
                        className:"flex items-center gap-2 flex-wrap",children:[
                          !isEditing&&f.jsxs("button",{
                            type:"button",onClick:()=>handleStartEdit(acc),className:"uav-btn-secondary",
                            children:[f.jsx(IcEdit,{className:"w-3.5 h-3.5"}),acc.status==="rejected"?"Phê duyệt lại / Cấp quyền":"Sửa quyền"]
                          }),
                          f.jsxs("button",{
                            type:"button",onClick:()=>handleDelete(acc),className:"uav-btn-danger-outline",
                            children:[f.jsx(Av,{className:"w-3.5 h-3.5"}),"Xóa"]
                          })
                        ]
                      })
                    ]
                  }),
                  isEditing?f.jsxs("div",{
                    className:"bg-white rounded-xl border border-[#1B4332] p-3 space-y-3",children:[
                      f.jsx("div",{className:"text-xs font-extrabold uppercase text-[#1B4332]",children:"Chỉnh sửa quyền từng phần:"}),
                      f.jsx(PermissionEditor,{permissions:editPerms,onChange:setEditPerms}),
                      f.jsxs("div",{className:"flex items-center gap-2 pt-1",children:[
                        f.jsxs("button",{type:"button",onClick:()=>handleSaveEdit(acc),className:"uav-btn-approve",children:[f.jsx(mv,{className:"w-4 h-4"}),"Lưu phân quyền"]}),
                        f.jsx("button",{type:"button",onClick:()=>setEditingId(null),className:"uav-btn-secondary",children:"Hủy"})
                      ]})
                    ]
                  }):acc.status==="approved"&&f.jsx("div",{
                    className:"flex flex-wrap gap-2",children:PERMISSION_SECTIONS.map(sec=>{
                      const val=(acc.permissions&&acc.permissions[sec.key])||"none";
                      const badgeCls=val==="edit"?"bg-[#1B4332] text-white":val==="view"?"bg-blue-100 text-blue-950":"bg-slate-200 text-slate-700";
                      return f.jsxs("span",{
                        className:`text-xs font-semibold px-2.5 py-1 rounded-lg ${badgeCls}`,
                        children:[sec.label,": ",getPermLabel(sec.key,val)]
                      },sec.key);
                    })
                  })
                ]
              },acc.id);
            })
          })
        ]
      }),
      /* 3. Update Hotline Phone Number */
      f.jsxs("section",{
        className:"bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4",children:[
          f.jsxs("div",{
            className:"flex items-center gap-2 border-b border-slate-100 pb-3",children:[
              f.jsx(Li,{className:"w-5 h-5 text-[#1B4332]"}),
              f.jsxs("div",{children:[
                f.jsx("h2",{className:"text-base font-extrabold text-[#1B4332]",children:"Cập nhật số điện thoại Trực ban Quân sự xã"}),
                f.jsxs("p",{className:"text-xs text-slate-500",children:["Số hiện tại đang hiển thị trên nút gọi khẩn cấp: ",f.jsx("strong",{className:"text-[#D62828]",children:currentHotline.display})]})
              ]})
            ]
          }),
          f.jsxs("form",{
            onSubmit:handleUpdateHotline,className:"space-y-3 max-w-xl",children:[
              f.jsxs("div",{
                children:[
                  f.jsx("label",{htmlFor:"admin-hotline-input",className:"block text-xs font-bold text-slate-700 mb-1",children:"Số điện thoại Trực ban mới *"}),
                  f.jsx("input",{
                    id:"admin-hotline-input",type:"tel",inputMode:"tel",
                    value:hotlineInput,onChange:e=>setHotlineInput(e.target.value),
                    placeholder:"VD: 0965585808",
                    className:"w-full h-11 px-3 rounded-lg border border-slate-300 text-sm font-medium focus:border-[#1B4332] focus:outline-none"
                  }),
                  hotlineInput.replace(/\D/g,"").length>=8&&f.jsxs("p",{className:"text-xs text-slate-500 mt-1",children:["Hiển thị trên nút gọi: ",f.jsx("strong",{className:"text-[#1B4332]",children:formatVietnamesePhone(hotlineInput)})]})
                ]
              }),
              hotlineError&&f.jsx("div",{className:"uav-alert-error",children:hotlineError}),
              hotlineSuccess&&f.jsx("div",{className:"uav-alert-success",children:hotlineSuccess}),
              f.jsxs("div",{
                className:"flex flex-wrap items-center gap-2",children:[
                  f.jsx("button",{
                    type:"submit",
                    className:"px-5 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#122D21] text-white text-sm font-bold shadow-sm transition cursor-pointer",
                    children:"Lưu số điện thoại"
                  }),
                  f.jsx("button",{
                    type:"button",
                    onClick:handleResetHotline,
                    className:"uav-btn-secondary",
                    children:`Khôi phục mặc định (${Nt.SO_DIEN_THOAI_HIEN_THI})`
                  })
                ]
              })
            ]
          })
        ]
      }),
      /* 4. Change Admin Username & Password */
      f.jsxs("section",{
        className:"bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4",children:[
          f.jsxs("div",{
            className:"flex items-center gap-2 border-b border-slate-100 pb-3",children:[
              f.jsx(IcKey,{className:"w-5 h-5 text-[#1B4332]"}),
              f.jsxs("div",{children:[
                f.jsx("h2",{className:"text-base font-extrabold text-[#1B4332]",children:"Đổi tên đăng nhập & mật khẩu Admin"}),
                f.jsx("p",{className:"text-xs text-slate-500",children:"Yêu cầu xác nhận đúng tên đăng nhập và mật khẩu hiện tại trước khi thay đổi"})
              ]})
            ]
          }),
          f.jsxs("form",{
            onSubmit:handleChangeAdminCreds,className:"space-y-3 max-w-xl",children:[
              f.jsxs("div",{
                className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[
                  f.jsxs("div",{children:[
                    f.jsx("label",{htmlFor:"old-admin-user",className:"block text-xs font-bold text-slate-700 mb-1",children:"Tên đăng nhập cũ *"}),
                    f.jsx("input",{id:"old-admin-user",type:"text",value:oldUsername,onChange:e=>setOldUsername(e.target.value),placeholder:"Nhập tên đăng nhập hiện tại",className:"w-full h-11 px-3 rounded-lg border border-slate-300 text-sm font-medium focus:border-[#1B4332] focus:outline-none"})
                  ]}),
                  f.jsxs("div",{children:[
                    f.jsx("label",{htmlFor:"old-admin-pass",className:"block text-xs font-bold text-slate-700 mb-1",children:"Mật khẩu cũ *"}),
                    f.jsx("input",{id:"old-admin-pass",type:"password",value:oldPassword,onChange:e=>setOldPassword(e.target.value),placeholder:"Nhập mật khẩu hiện tại",className:"w-full h-11 px-3 rounded-lg border border-slate-300 text-sm font-medium focus:border-[#1B4332] focus:outline-none"})
                  ]})
                ]
              }),
              f.jsxs("div",{
                className:"grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1",children:[
                  f.jsxs("div",{children:[
                    f.jsx("label",{htmlFor:"new-admin-user",className:"block text-xs font-bold text-slate-700 mb-1",children:"Tên đăng nhập mới *"}),
                    f.jsx("input",{id:"new-admin-user",type:"text",value:newUsername,onChange:e=>setNewUsername(e.target.value),placeholder:"Nhập tên đăng nhập mới",className:"w-full h-11 px-3 rounded-lg border border-slate-300 text-sm font-medium focus:border-[#1B4332] focus:outline-none"})
                  ]}),
                  f.jsxs("div",{children:[
                    f.jsx("label",{htmlFor:"new-admin-pass",className:"block text-xs font-bold text-slate-700 mb-1",children:"Mật khẩu mới (≥ 6 ký tự) *"}),
                    f.jsx("input",{id:"new-admin-pass",type:"password",value:newPassword,onChange:e=>setNewPassword(e.target.value),placeholder:"Nhập mật khẩu mới",className:"w-full h-11 px-3 rounded-lg border border-slate-300 text-sm font-medium focus:border-[#1B4332] focus:outline-none"})
                  ]})
                ]
              }),
              f.jsxs("div",{
                className:"sm:w-1/2 sm:pr-1.5",children:[
                  f.jsx("label",{htmlFor:"confirm-admin-pass",className:"block text-xs font-bold text-slate-700 mb-1",children:"Xác nhận mật khẩu mới *"}),
                  f.jsx("input",{id:"confirm-admin-pass",type:"password",value:confirmNewPassword,onChange:e=>setConfirmNewPassword(e.target.value),placeholder:"Nhập lại mật khẩu mới",className:"w-full h-11 px-3 rounded-lg border border-slate-300 text-sm font-medium focus:border-[#1B4332] focus:outline-none"})
                ]
              }),
              credError&&f.jsx("div",{className:"uav-alert-error",children:credError}),
              credSuccess&&f.jsx("div",{className:"uav-alert-success",children:credSuccess}),
              f.jsx("button",{
                type:"submit",
                className:"px-5 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#122D21] text-white text-sm font-bold shadow-sm transition cursor-pointer",
                children:"Cập nhật tài khoản Admin"
              })
            ]
          })
        ]
      })
    ]
  });
}

/* === MANAGER PORTAL (LOGIN / REGISTER / DASHBOARD) === */
const _0={
  "Mới tiếp nhận":"bg-amber-100 text-amber-950 border-amber-400",
  "Đang xác minh":"bg-blue-100 text-blue-950 border-blue-400",
  "Đã xử lý":"bg-emerald-100 text-emerald-950 border-emerald-400",
  "Báo nhầm":"bg-slate-200 text-slate-800 border-slate-400"
};

function Lv(){
  // Accounts list persisted in localStorage
  const[accounts,setAccounts]=tt.useState(()=>loadAccounts());
  // Active logged-in user kept STRICTLY in memory (never in localStorage/sessionStorage)
  // Closing the tab/app (pressing X) automatically clears it so re-opening ALWAYS requires login.
  const[currentUser,setCurrentUser]=tt.useState(null);

  // Auth screen state
  const[authTab,setAuthTab]=tt.useState("login"); // "login" | "register"
  const[loginUser,setLoginUser]=tt.useState("");
  const[loginPass,setLoginPass]=tt.useState("");
  const[showLoginPass,setShowLoginPass]=tt.useState(!1);
  const[authError,setAuthError]=tt.useState("");
  const[authSuccess,setAuthSuccess]=tt.useState("");

  // Register form state
  const[regFullName,setRegFullName]=tt.useState("");
  const[regUnit,setRegUnit]=tt.useState("");
  const[regUser,setRegUser]=tt.useState("");
  const[regPass,setRegPass]=tt.useState("");
  const[regPassConfirm,setRegPassConfirm]=tt.useState("");

  // Dashboard state
  const[activeTab,setActiveTab]=tt.useState("reports"); // "reports" | "accounts" (admin only)
  const[V,P]=tt.useState([]);
  const[K,R]=tt.useState(!1);
  const[C,N]=tt.useState("");
  const[H,mt]=tt.useState("");
  const[Et,zt]=tt.useState("");
  const[L,qt]=tt.useState("");
  const[Ut,bl]=tt.useState("");
  const[Gt,Kt]=tt.useState(null);
  const Rt=ou();

  // Clear any in-memory session on window/tab close
  tt.useEffect(()=>{
    const handleUnload=()=>{setCurrentUser(null);};
    window.addEventListener("beforeunload",handleUnload);
    window.addEventListener("pagehide",handleUnload);
    return()=>{
      window.removeEventListener("beforeunload",handleUnload);
      window.removeEventListener("pagehide",handleUnload);
    };
  },[]);

  const updateAccounts=(nextList)=>{
    setAccounts(nextList);
    saveAccounts(nextList);
  };

  const k=async()=>{
    R(!0),N("");
    try{
      const F=await T0(Nt.MA_PIN_TRUC_BAN);
      P(F.reports||[]);
    }catch(F){
      N(F.message||"Không thể tải danh sách tin báo.");
    }finally{R(!1);}
  };

  tt.useEffect(()=>{
    if(currentUser){
      const canSeeReports=currentUser.role==="admin"||(currentUser.permissions&&currentUser.permissions.tinBao!=="none")||(currentUser.permissions&&currentUser.permissions.thongKe!=="none");
      if(canSeeReports)k();
    }
  },[currentUser]);

  const handleLogin=(e)=>{
    e.preventDefault();
    setAuthError("");
    setAuthSuccess("");
    const u=loginUser.trim();
    if(!u||!loginPass){
      setAuthError("Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu.");
      return;
    }
    const freshAccounts=loadAccounts();
    setAccounts(freshAccounts);
    const found=freshAccounts.find(a=>a.username===u&&a.password===loginPass);
    if(!found){
      setAuthError("Tên đăng nhập hoặc mật khẩu không chính xác.");
      return;
    }
    if(found.status==="pending"){
      setAuthError("Tài khoản của bạn đang chờ Quản trị viên (Admin) phê duyệt. Vui lòng thử lại sau khi được duyệt.");
      return;
    }
    if(found.status==="rejected"){
      setAuthError(found.rejectReason?`Tài khoản đã bị từ chối: ${found.rejectReason}`:"Yêu cầu đăng ký tài khoản này đã bị Quản trị viên từ chối.");
      return;
    }
    setActiveTab("reports");
    setCurrentUser(found);
    setLoginPass("");
  };

  const handleRegister=(e)=>{
    e.preventDefault();
    setAuthError("");
    setAuthSuccess("");
    const fn=regFullName.trim();
    const un=regUser.trim();
    if(!fn){
      setAuthError("Vui lòng nhập Họ và tên cán bộ.");
      return;
    }
    if(un.length<3||/\s/.test(un)){
      setAuthError("Tên đăng nhập phải có ít nhất 3 ký tự và không chứa khoảng trắng.");
      return;
    }
    if(regPass.length<6){
      setAuthError("Mật khẩu phải có ít nhất 6 ký tự.");
      return;
    }
    if(regPass!==regPassConfirm){
      setAuthError("Xác nhận mật khẩu không khớp.");
      return;
    }
    const freshAccounts=loadAccounts();
    if(freshAccounts.some(a=>a.username.toLowerCase()===un.toLowerCase())){
      setAuthError("Tên đăng nhập này đã tồn tại. Vui lòng chọn tên đăng nhập khác.");
      return;
    }
    const newAcc={
      id:`staff-${Date.now()}-${Math.floor(Math.random()*1000)}`,
      username:un,
      password:regPass,
      fullName:fn,
      unit:regUnit.trim(),
      role:"staff",
      status:"pending",
      permissions:createEmptyPermissions(),
      createdAt:new Date().toISOString()
    };
    updateAccounts([...freshAccounts,newAcc]);
    setRegFullName("");
    setRegUnit("");
    setRegUser("");
    setRegPass("");
    setRegPassConfirm("");
    setAuthSuccess(`Đăng ký tài khoản "${un}" thành công! Vui lòng chờ Quản trị viên (Admin) phê duyệt và cấp quyền truy cập.`);
    setAuthTab("login");
    setLoginUser(un);
  };

  const handleLogout=()=>{
    setCurrentUser(null);
    setActiveTab("reports");
    setLoginPass("");
    setAuthError("");
    setAuthSuccess("");
  };

  const isAdmin=currentUser&&currentUser.role==="admin";
  const perms=currentUser?(isAdmin?createFullPermissions():(currentUser.permissions||createEmptyPermissions())):createEmptyPermissions();
  const canViewStats=isAdmin||perms.thongKe!=="none";
  const canViewReports=isAdmin||perms.tinBao==="view"||perms.tinBao==="edit";
  const canEditReports=isAdmin||perms.tinBao==="edit";
  const canViewPhone=isAdmin||perms.lienHe!=="none";
  const canExport=isAdmin||perms.xuatBaoCao!=="none";
  const pendingCount=accounts.filter(a=>a.role!=="admin"&&a.status==="pending").length;

  const il=async(E,F)=>{
    if(!canEditReports)return;
    mt(E);
    try{
      await qv(E,F,Nt.MA_PIN_TRUC_BAN);
      P(St=>St.map(_t=>_t.id===E?{..._t,trangThai:F}:_t));
    }catch(St){
      alert(St.message||"Cập nhật trạng thái thất bại.");
    }finally{mt("");}
  };

  const Ht=tt.useMemo(()=>{
    const E=Et.trim().toLowerCase();
    return V.filter(F=>{
      if(E&&!String(F.thon||"").toLowerCase().includes(E)||Ut&&F.trangThai!==Ut)return !1;
      if(L){
        const St=new Date(F.timestamp);
        if(!Number.isNaN(St.getTime())&&`${St.getFullYear()}-${String(St.getMonth()+1).padStart(2,"0")}-${String(St.getDate()).padStart(2,"0")}`!==L)return !1;
      }
      return !0;
    });
  },[V,Et,Ut,L]);

  const Vt=tt.useMemo(()=>({
    total:V.length,
    moi:V.filter(E=>E.trangThai==="Mới tiếp nhận").length,
    xacMinh:V.filter(E=>E.trangThai==="Đang xác minh").length,
    daXuLy:V.filter(E=>E.trangThai==="Đã xử lý").length
  }),[V]);

  /* === AUTHENTICATED VIEW === */
  if(currentUser){
    return f.jsxs("div",{
      className:"min-h-screen bg-[#F8F9FA] flex flex-col",children:[
        f.jsx("header",{
          className:"bg-[#1B4332] text-white border-b-4 border-[#E9C46A] shadow-sm",children:f.jsxs("div",{
            className:"max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3",children:[
              f.jsxs("div",{
                className:"flex items-center gap-3",children:[
                  f.jsx("div",{
                    className:"w-11 h-11 rounded-full bg-[#122D21] border-2 border-[#E9C46A] flex items-center justify-center shrink-0 overflow-hidden p-0.5",
                    children:f.jsx("img",{src:Nt.LOGO_PATH,alt:Nt.TEN_DON_VI,className:"w-full h-full object-contain"})
                  }),
                  f.jsxs("div",{
                    children:[
                      f.jsxs("div",{
                        className:"flex items-center gap-2 flex-wrap",children:[
                          f.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#E9C46A]",children:Nt.TEN_DON_VI}),
                          f.jsx("span",{className:"text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/15 text-white",children:isAdmin?"ADMIN QUẢN TRỊ":`${currentUser.fullName} (@${currentUser.username})`})
                        ]
                      }),
                      f.jsx("h1",{className:"text-base sm:text-lg font-extrabold leading-tight",children:"SỔ TRỰC BAN TIẾP NHẬN TIN BÁO UAV"})
                    ]
                  })
                ]
              }),
              f.jsxs("div",{
                className:"flex items-center gap-2 flex-wrap",children:[
                  activeTab==="reports"&&canViewReports&&f.jsxs("button",{
                    type:"button",onClick:()=>k(),disabled:K,
                    className:"inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-sm font-semibold transition cursor-pointer",
                    children:[f.jsx(C0,{className:`w-4 h-4 ${K?"animate-spin":""}`}),"Làm mới"]
                  }),
                  activeTab==="reports"&&canExport&&canViewReports&&f.jsxs("button",{
                    type:"button",onClick:()=>Gv(Ht,canViewPhone),disabled:Ht.length===0,
                    className:"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E9C46A] hover:bg-[#C9A23F] disabled:opacity-50 text-[#122D21] text-sm font-extrabold transition cursor-pointer",
                    children:[f.jsx(av,{className:"w-4 h-4"}),"Xuất báo cáo Excel (CSV)"]
                  }),
                  f.jsxs("button",{
                    type:"button",onClick:handleLogout,
                    className:"inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#122D21] hover:bg-black/40 text-white/90 text-sm font-semibold transition cursor-pointer",
                    children:[f.jsx(rv,{className:"w-4 h-4"}),"Đăng xuất"]
                  })
                ]
              })
            ]
          })
        }),
        f.jsxs("main",{
          className:"flex-1 max-w-7xl w-full mx-auto px-4 py-5 space-y-5",children:[
            /* Admin-only Navigation Bar */
            isAdmin&&f.jsxs("div",{
              className:"uav-tab-bar",children:[
                f.jsxs("button",{
                  type:"button",onClick:()=>setActiveTab("reports"),
                  className:`uav-tab-btn ${activeTab==="reports"?"active":""}`,
                  children:[f.jsx(pv,{className:"w-4 h-4"}),"Sổ Trực Ban (Tin báo UAV)"]
                }),
                f.jsxs("button",{
                  type:"button",onClick:()=>setActiveTab("accounts"),
                  className:`uav-tab-btn ${activeTab==="accounts"?"active":""}`,
                  children:[
                    f.jsx(IcUsers,{className:"w-4 h-4"}),
                    "Quản lý tài khoản",
                    pendingCount>0&&f.jsx("span",{className:"uav-badge-count",children:pendingCount})
                  ]
                })
              ]
            }),

            /* Sub-account permission summary banner */
            !isAdmin&&f.jsxs("div",{
              className:"rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2",children:[
                f.jsxs("span",{children:["Đang đăng nhập: ",f.jsx("strong",{className:"text-slate-900",children:currentUser.fullName})," (",currentUser.username,")"]}),
                f.jsxs("span",{className:"font-semibold text-[#1B4332]",children:["Quyền xử lý tin báo: ",canEditReports?"Xem & Sửa trạng thái":canViewReports?"Chỉ xem":"Không có quyền"]})
              ]
            }),

            /* Tab 2: Account Management (Admin ONLY) */
            isAdmin&&activeTab==="accounts"?f.jsx(AccountManagementPanel,{
              accounts:accounts,
              currentUser:currentUser,
              onUpdateAccounts:updateAccounts,
              onUpdateCurrentUser:setCurrentUser
            }):f.jsxs(f.Fragment,{
              children:[
                /* Stats Section */
                canViewStats&&f.jsxs("section",{
                  className:"grid grid-cols-2 lg:grid-cols-4 gap-3",children:[
                    f.jsxs("div",{className:"bg-white rounded-xl border border-slate-200 p-4 shadow-xs",children:[f.jsx("p",{className:"text-xs font-bold uppercase text-slate-500",children:"Tổng số tin báo"}),f.jsx("p",{className:"text-3xl font-extrabold text-[#1B4332] mt-1",children:Vt.total})]}),
                    f.jsxs("div",{className:"bg-white rounded-xl border-l-4 border-l-amber-500 border border-slate-200 p-4 shadow-xs",children:[f.jsx("p",{className:"text-xs font-bold uppercase text-amber-800",children:"Mới tiếp nhận"}),f.jsx("p",{className:"text-3xl font-extrabold text-amber-700 mt-1",children:Vt.moi})]}),
                    f.jsxs("div",{className:"bg-white rounded-xl border-l-4 border-l-blue-600 border border-slate-200 p-4 shadow-xs",children:[f.jsx("p",{className:"text-xs font-bold uppercase text-blue-800",children:"Đang xác minh"}),f.jsx("p",{className:"text-3xl font-extrabold text-blue-700 mt-1",children:Vt.xacMinh})]}),
                    f.jsxs("div",{className:"bg-white rounded-xl border-l-4 border-l-emerald-600 border border-slate-200 p-4 shadow-xs",children:[f.jsx("p",{className:"text-xs font-bold uppercase text-emerald-800",children:"Đã xử lý"}),f.jsx("p",{className:"text-3xl font-extrabold text-emerald-700 mt-1",children:Vt.daXuLy})]})
                  ]
                }),
                /* Reports Section */
                !canViewReports?f.jsxs("div",{
                  className:"bg-white rounded-xl border border-slate-200 p-10 text-center space-y-2",children:[
                    f.jsx(M0,{className:"w-8 h-8 mx-auto text-slate-400"}),
                    f.jsx("p",{className:"font-bold text-slate-800",children:"Bạn chưa được cấp quyền xem Danh sách tin báo UAV"}),
                    f.jsx("p",{className:"text-sm text-slate-500",children:"Vui lòng liên hệ Quản trị viên (Admin) nếu cần bổ sung quyền truy cập."})
                  ]
                }):f.jsxs(f.Fragment,{
                  children:[
                    f.jsxs("section",{
                      className:"bg-white rounded-xl border border-slate-200 p-4 shadow-xs",children:[
                        f.jsxs("div",{className:"flex items-center gap-2 text-sm font-bold text-[#1B4332] mb-3",children:[f.jsx(iv,{className:"w-4 h-4"}),f.jsxs("span",{children:["Bộ lọc nhanh (",Ht.length," tin phù hợp)"]})]}),
                        f.jsxs("div",{
                          className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:[
                            f.jsx("input",{type:"text",value:Et,onChange:E=>zt(E.target.value),placeholder:"Tìm theo Thôn / Địa chỉ...",className:"h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm font-medium focus:border-[#1B4332] focus:outline-none"}),
                            f.jsx("input",{type:"date",value:L,onChange:E=>qt(E.target.value),className:"h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm font-medium focus:border-[#1B4332] focus:outline-none"}),
                            f.jsxs("select",{value:Ut,onChange:E=>bl(E.target.value),className:"h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm font-medium focus:border-[#1B4332] focus:outline-none",children:[f.jsx("option",{value:"",children:"Tất cả Trạng thái"}),Hs.map(E=>f.jsx("option",{value:E,children:E},E))]}),
                            f.jsx("button",{type:"button",onClick:()=>{zt(""),qt(""),bl("");},className:"h-11 px-4 rounded-lg border border-slate-300 bg-[#F8F9FA] hover:bg-slate-200 text-sm font-semibold text-slate-700 transition cursor-pointer",children:"Xóa bộ lọc"})
                          ]
                        })
                      ]
                    }),
                    C&&f.jsx("div",{className:"rounded-xl border border-amber-400 bg-amber-50 p-4 text-sm font-semibold text-amber-950",children:C}),
                    K&&V.length===0?f.jsxs("div",{className:"bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500",children:[f.jsx(su,{className:"w-8 h-8 animate-spin mx-auto text-[#1B4332] mb-2"}),"Đang tải danh sách tin báo..."]}):Ht.length===0?f.jsx("div",{className:"bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-600",children:"Chưa có tin báo nào khớp với bộ lọc hiện tại."}):f.jsxs(f.Fragment,{
                      children:[
                        f.jsx("div",{
                          className:"hidden lg:block bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden",children:f.jsx("div",{
                            className:"overflow-x-auto",children:f.jsxs("table",{
                              className:"w-full text-left border-collapse text-sm",children:[
                                f.jsx("thead",{children:f.jsxs("tr",{className:"bg-[#1B4332] text-white text-xs uppercase tracking-wider",children:[
                                  f.jsx("th",{className:"py-3.5 px-4",children:"Thời gian / Mã tin"}),
                                  f.jsx("th",{className:"py-3.5 px-4",children:"Thôn / Tọa độ GPS"}),
                                  f.jsx("th",{className:"py-3.5 px-4",children:"Loại vật thể"}),
                                  f.jsx("th",{className:"py-3.5 px-4",children:"Hướng bay & Độ cao"}),
                                  f.jsx("th",{className:"py-3.5 px-4",children:"Ảnh / Video"}),
                                  f.jsx("th",{className:"py-3.5 px-4",children:"Liên hệ"}),
                                  f.jsx("th",{className:"py-3.5 px-4",children:"Trạng thái xử lý"})
                                ]})}),
                                f.jsx("tbody",{
                                  className:"divide-y divide-slate-200",children:Ht.map(E=>f.jsxs("tr",{
                                    className:"hover:bg-slate-50 align-top",children:[
                                      f.jsxs("td",{className:"py-3.5 px-4 whitespace-nowrap",children:[f.jsx("div",{className:"font-bold text-slate-900",children:Zi(E.timestamp)}),f.jsx("div",{className:"font-mono text-xs text-slate-500 mt-0.5",children:E.id})]}),
                                      f.jsxs("td",{className:"py-3.5 px-4",children:[f.jsx("div",{className:"font-bold text-slate-900",children:E.thon}),E.mapsUrl?f.jsxs("a",{href:E.mapsUrl,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-1 text-xs font-bold text-[#1B4332] hover:underline mt-1",children:[f.jsx(ws,{className:"w-3.5 h-3.5"}),"Mở Google Maps",f.jsx(Bs,{className:"w-3 h-3"})]}):f.jsx("span",{className:"text-xs text-slate-400",children:"Không có GPS"})]}),
                                      f.jsxs("td",{className:"py-3.5 px-4",children:[f.jsx("div",{className:"font-semibold text-slate-900",children:E.loaiVatThe}),E.nghiNgoQuenThuoc&&f.jsxs("span",{className:"inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-xs font-semibold",children:[f.jsx(Qi,{className:"w-3 h-3"}),"Có thể quen thuộc"]})]}),
                                      f.jsxs("td",{className:"py-3.5 px-4",children:[f.jsxs("div",{className:"font-medium text-slate-900",children:["Hướng: ",E.huongBay]}),f.jsxs("div",{className:"text-xs text-slate-600 mt-0.5",children:["Độ cao: ",E.doCao]})]}),
                                      f.jsx("td",{className:"py-3.5 px-4",children:E.mediaUrl?E.mediaUrl.startsWith("data:")?f.jsxs("button",{type:"button",onClick:()=>Kt(E),className:"inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1B4332]/10 hover:bg-[#1B4332]/20 text-[#1B4332] text-xs font-bold cursor-pointer",children:[f.jsx(fu,{className:"w-4 h-4"}),"Xem tệp"]}):f.jsxs("a",{href:E.mediaUrl,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1B4332]/10 hover:bg-[#1B4332]/20 text-[#1B4332] text-xs font-bold",children:[f.jsx(fu,{className:"w-4 h-4"}),"Mở Drive",f.jsx(Bs,{className:"w-3 h-3"})]}):f.jsx("span",{className:"text-xs text-slate-400",children:"Không có"})}),
                                      f.jsx("td",{className:"py-3.5 px-4 whitespace-nowrap",children:!canViewPhone?f.jsx("span",{className:"text-xs text-slate-400 italic",children:"Đã ẩn"}):E.soDienThoai?f.jsxs("a",{href:`tel:${E.soDienThoai}`,className:"inline-flex items-center gap-1 font-semibold text-[#1B4332] hover:underline",children:[f.jsx(Li,{className:"w-3.5 h-3.5"}),E.soDienThoai]}):f.jsx("span",{className:"text-xs text-slate-400",children:"Ẩn danh"})}),
                                      f.jsx("td",{className:"py-3.5 px-4",children:canEditReports?f.jsx("select",{value:E.trangThai,disabled:H===E.id,onChange:F=>il(E.id,F.target.value),className:`px-2.5 py-1.5 rounded-lg border text-xs font-bold focus:outline-none cursor-pointer ${_0[E.trangThai]||"bg-slate-100 text-slate-800 border-slate-300"}`,children:Hs.map(F=>f.jsx("option",{value:F,children:F},F))}):f.jsx("span",{className:`inline-block px-2.5 py-1.5 rounded-lg border text-xs font-bold ${_0[E.trangThai]||"bg-slate-100 text-slate-800 border-slate-300"}`,children:E.trangThai})})
                                    ]
                                  },E.id))
                                })
                              ]
                            })
                          })
                        }),
                        f.jsx("div",{
                          className:"lg:hidden space-y-3",children:Ht.map(E=>f.jsxs("article",{
                            className:"bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-3",children:[
                              f.jsxs("div",{
                                className:"flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5",children:[
                                  f.jsxs("div",{children:[f.jsx("div",{className:"font-bold text-slate-900",children:Zi(E.timestamp)}),f.jsx("div",{className:"font-mono text-xs text-slate-500",children:E.id})]}),
                                  canEditReports?f.jsx("select",{value:E.trangThai,disabled:H===E.id,onChange:F=>il(E.id,F.target.value),className:`px-2.5 py-1.5 rounded-lg border text-xs font-bold focus:outline-none ${_0[E.trangThai]||"bg-slate-100 text-slate-800 border-slate-300"}`,children:Hs.map(F=>f.jsx("option",{value:F,children:F},F))}):f.jsx("span",{className:`inline-block px-2.5 py-1.5 rounded-lg border text-xs font-bold ${_0[E.trangThai]||"bg-slate-100 text-slate-800 border-slate-300"}`,children:E.trangThai})
                                ]
                              }),
                              f.jsxs("div",{
                                className:"grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm",children:[
                                  f.jsxs("div",{children:[f.jsx("span",{className:"text-slate-500",children:"Khu vực: "}),f.jsx("strong",{className:"text-slate-900",children:E.thon})]}),
                                  f.jsxs("div",{children:[f.jsx("span",{className:"text-slate-500",children:"Vật thể: "}),f.jsx("strong",{className:"text-slate-900",children:E.loaiVatThe})]}),
                                  f.jsxs("div",{children:[f.jsx("span",{className:"text-slate-500",children:"Hướng bay: "}),f.jsx("strong",{className:"text-slate-900",children:E.huongBay})]}),
                                  f.jsxs("div",{children:[f.jsx("span",{className:"text-slate-500",children:"Độ cao: "}),f.jsx("strong",{className:"text-slate-900",children:E.doCao})]})
                                ]
                              }),
                              E.nghiNgoQuenThuoc&&f.jsxs("div",{className:"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-100 text-amber-950 text-xs font-semibold",children:[f.jsx(Qi,{className:"w-3.5 h-3.5"}),"Người báo nghi có thể là máy bay quen thuộc"]}),
                              f.jsxs("div",{
                                className:"flex flex-wrap items-center gap-2 pt-1",children:[
                                  E.mapsUrl&&f.jsxs("a",{href:E.mapsUrl,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B4332] text-white text-xs font-bold",children:[f.jsx(ws,{className:"w-3.5 h-3.5 text-[#E9C46A]"}),"Mở Google Maps"]}),
                                  E.mediaUrl&&(E.mediaUrl.startsWith("data:")?f.jsxs("button",{type:"button",onClick:()=>Kt(E),className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B4332]/10 text-[#1B4332] text-xs font-bold cursor-pointer",children:[f.jsx(fu,{className:"w-3.5 h-3.5"}),"Xem ảnh / video"]}):f.jsxs("a",{href:E.mediaUrl,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B4332]/10 text-[#1B4332] text-xs font-bold",children:[f.jsx(fu,{className:"w-3.5 h-3.5"}),"Mở ảnh trên Drive"]})),
                                  canViewPhone&&E.soDienThoai&&f.jsxs("a",{href:`tel:${E.soDienThoai}`,className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-slate-800 text-xs font-bold",children:[f.jsx(Li,{className:"w-3.5 h-3.5 text-[#1B4332]"}),E.soDienThoai]})
                                ]
                              })
                            ]
                          },E.id))
                        })
                      ]
                    })
                  ]
                })
              ]
            })
          ]
        }),
        Gt&&f.jsx("div",{
          className:"fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4",onClick:()=>Kt(null),children:f.jsxs("div",{
            className:"bg-white rounded-2xl max-w-2xl w-full p-4 space-y-3 shadow-xl",onClick:E=>E.stopPropagation(),children:[
              f.jsxs("div",{className:"flex items-center justify-between gap-2",children:[f.jsxs("h3",{className:"font-bold text-[#1B4332]",children:["Tệp đính kèm — ",Gt.id]}),f.jsx("button",{type:"button",onClick:()=>Kt(null),className:"p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer",children:f.jsx(zv,{className:"w-5 h-5"})})]}),
              Gt.mediaUrl.startsWith("data:video")||Gt.mediaKind==="video"?f.jsx("video",{src:Gt.mediaUrl,controls:!0,className:"w-full max-h-[70vh] rounded-xl bg-black"}):f.jsx("img",{src:Gt.mediaUrl,alt:`Ảnh tin báo ${Gt.id}`,className:"w-full max-h-[70vh] object-contain rounded-xl bg-slate-100"})
            ]
          })
        })
      ]
    });
  }

  /* === LOGIN / REGISTER VIEW === */
  return f.jsx("div",{
    className:"min-h-screen bg-[#F8F9FA] flex flex-col justify-center items-center px-4 py-8",children:f.jsxs("div",{
      className:"w-full max-w-md bg-white rounded-2xl shadow-md border-t-4 border-[#1B4332] p-6 sm:p-7 space-y-5",children:[
        f.jsxs("div",{
          className:"text-center space-y-2",children:[
            f.jsx("div",{className:"w-16 h-16 rounded-full bg-[#1B4332] border-2 border-[#E9C46A] flex items-center justify-center mx-auto overflow-hidden p-1",children:f.jsx("img",{src:Nt.LOGO_PATH,alt:Nt.TEN_DON_VI,className:"w-full h-full object-contain"})}),
            f.jsx("p",{className:"text-xs font-bold tracking-wider uppercase text-[#1B4332]",children:Nt.TEN_DON_VI}),
            f.jsx("h1",{className:"text-xl font-extrabold text-slate-900",children:"CỔNG CÁN BỘ QUẢN LÝ"}),
            f.jsx("p",{className:"text-sm text-slate-600",children:"Khu vực nội bộ tiếp nhận & xử lý tin báo vật thể bay lạ / UAV"})
          ]
        }),
        f.jsxs("div",{
          className:"uav-auth-tabs",children:[
            f.jsx("button",{
              type:"button",
              onClick:()=>{setAuthTab("login");setAuthError("");},
              className:`uav-auth-tab ${authTab==="login"?"active":""}`,
              children:"Đăng nhập"
            }),
            f.jsx("button",{
              type:"button",
              onClick:()=>{setAuthTab("register");setAuthError("");setAuthSuccess("");},
              className:`uav-auth-tab ${authTab==="register"?"active":""}`,
              children:"Đăng ký tài khoản"
            })
          ]
        }),
        authSuccess&&f.jsx("div",{className:"uav-alert-success",children:authSuccess}),
        authError&&f.jsx("div",{className:"uav-alert-error",children:authError}),

        authTab==="login"?f.jsxs("form",{
          onSubmit:handleLogin,className:"space-y-4",children:[
            f.jsxs("div",{
              children:[
                f.jsx("label",{htmlFor:"login-username",className:"block text-sm font-bold text-slate-800 mb-1.5",children:"Tên đăng nhập"}),
                f.jsxs("div",{
                  className:"relative",children:[
                    f.jsx(IcUser,{className:"w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"}),
                    f.jsx("input",{
                      id:"login-username",type:"text",autoComplete:"username",autoFocus:!0,
                      value:loginUser,onChange:e=>setLoginUser(e.target.value),
                      placeholder:"Nhập tên đăng nhập",
                      className:"w-full h-12 pl-11 pr-4 rounded-xl border-2 border-slate-300 focus:border-[#1B4332] focus:outline-none text-base font-medium"
                    })
                  ]
                })
              ]
            }),
            f.jsxs("div",{
              children:[
                f.jsx("label",{htmlFor:"login-password",className:"block text-sm font-bold text-slate-800 mb-1.5",children:"Mật khẩu"}),
                f.jsxs("div",{
                  className:"relative",children:[
                    f.jsx(M0,{className:"w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"}),
                    f.jsx("input",{
                      id:"login-password",type:showLoginPass?"text":"password",autoComplete:"current-password",
                      value:loginPass,onChange:e=>setLoginPass(e.target.value),
                      placeholder:"Nhập mật khẩu",
                      className:"w-full h-12 pl-11 pr-11 rounded-xl border-2 border-slate-300 focus:border-[#1B4332] focus:outline-none text-base"
                    }),
                    f.jsx("button",{
                      type:"button",onClick:()=>setShowLoginPass(s=>!s),
                      className:"absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 cursor-pointer p-1",
                      "aria-label":"Hiện/ẩn mật khẩu",
                      children:showLoginPass?f.jsx(IcEyeOff,{className:"w-5 h-5"}):f.jsx(IcEye,{className:"w-5 h-5"})
                    })
                  ]
                })
              ]
            }),
            f.jsx("button",{
              type:"submit",
              className:"w-full py-3.5 rounded-xl bg-[#1B4332] hover:bg-[#122D21] text-white font-bold text-base shadow-sm flex items-center justify-center gap-2 transition cursor-pointer",
              children:"ĐĂNG NHẬP"
            })
          ]
        }):f.jsxs("form",{
          onSubmit:handleRegister,className:"space-y-3.5",children:[
            f.jsxs("div",{children:[
              f.jsx("label",{htmlFor:"reg-fullname",className:"block text-xs font-bold text-slate-800 mb-1",children:"Họ và tên cán bộ *"}),
              f.jsx("input",{id:"reg-fullname",type:"text",value:regFullName,onChange:e=>setRegFullName(e.target.value),placeholder:"VD: Nguyễn Văn A",className:"w-full h-11 px-3.5 rounded-xl border-2 border-slate-300 focus:border-[#1B4332] focus:outline-none text-sm font-medium"})
            ]}),
            f.jsxs("div",{children:[
              f.jsx("label",{htmlFor:"reg-unit",className:"block text-xs font-bold text-slate-800 mb-1",children:"Chức vụ / Thôn / Đơn vị"}),
              f.jsx("input",{id:"reg-unit",type:"text",value:regUnit,onChange:e=>setRegUnit(e.target.value),placeholder:"VD: Thôn đội trưởng Thôn 1",className:"w-full h-11 px-3.5 rounded-xl border-2 border-slate-300 focus:border-[#1B4332] focus:outline-none text-sm font-medium"})
            ]}),
            f.jsxs("div",{children:[
              f.jsx("label",{htmlFor:"reg-username",className:"block text-xs font-bold text-slate-800 mb-1",children:"Tên đăng nhập *"}),
              f.jsx("input",{id:"reg-username",type:"text",value:regUser,onChange:e=>setRegUser(e.target.value),placeholder:"Viết liền không dấu (VD: canbo01)",className:"w-full h-11 px-3.5 rounded-xl border-2 border-slate-300 focus:border-[#1B4332] focus:outline-none text-sm font-medium"})
            ]}),
            f.jsxs("div",{
              className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[
                f.jsxs("div",{children:[
                  f.jsx("label",{htmlFor:"reg-password",className:"block text-xs font-bold text-slate-800 mb-1",children:"Mật khẩu (≥ 6 ký tự) *"}),
                  f.jsx("input",{id:"reg-password",type:"password",value:regPass,onChange:e=>setRegPass(e.target.value),placeholder:"Nhập mật khẩu",className:"w-full h-11 px-3.5 rounded-xl border-2 border-slate-300 focus:border-[#1B4332] focus:outline-none text-sm"})
                ]}),
                f.jsxs("div",{children:[
                  f.jsx("label",{htmlFor:"reg-password-confirm",className:"block text-xs font-bold text-slate-800 mb-1",children:"Xác nhận mật khẩu *"}),
                  f.jsx("input",{id:"reg-password-confirm",type:"password",value:regPassConfirm,onChange:e=>setRegPassConfirm(e.target.value),placeholder:"Nhập lại mật khẩu",className:"w-full h-11 px-3.5 rounded-xl border-2 border-slate-300 focus:border-[#1B4332] focus:outline-none text-sm"})
                ]})
              ]
            }),
            f.jsx("p",{className:"text-xs text-slate-500",children:"Tài khoản đăng ký mới sẽ được gửi đến Admin để phê duyệt và phân quyền truy cập."}),
            f.jsx("button",{
              type:"submit",
              className:"w-full py-3.5 rounded-xl bg-[#1B4332] hover:bg-[#122D21] text-white font-bold text-base shadow-sm flex items-center justify-center gap-2 transition cursor-pointer",
              children:"GỬI YÊU CẦU ĐĂNG KÝ"
            })
          ]
        }),
        f.jsx("div",{
          className:"text-center pt-1",children:f.jsxs("a",{
            href:"#",className:"inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#1B4332]",
            children:[f.jsx(z0,{className:"w-4 h-4"}),"Quay về trang Báo tin Người dân"]
          })
        })
      ]
    })
  });
}

function A0(){return window.location.hash.toLowerCase().startsWith("#admin");}
function Qv(){
  const[y,z]=tt.useState(A0);
  return tt.useEffect(()=>{
    const _=()=>z(A0());
    return window.addEventListener("hashchange",_),()=>window.removeEventListener("hashchange",_);
  },[]),y?f.jsx(Lv,{}):f.jsx(Vv,{});
}
Yg.createRoot(document.getElementById("root")).render(f.jsx(Dg.StrictMode,{children:f.jsx(Qv,{})}));
