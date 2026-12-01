const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-C54-2V-O.js","assets/_commonjs-dynamic-modules-TDtrdbi3.js","assets/exceljs.min-Ci_O2Xh9.js"])))=>i.map(i=>d[i]);
function gc(a,r){for(var s=0;s<r.length;s++){const o=r[s];if(typeof o!="string"&&!Array.isArray(o)){for(const l in o)if(l!=="default"&&!(l in a)){const u=Object.getOwnPropertyDescriptor(o,l);u&&Object.defineProperty(a,l,u.get?u:{enumerable:!0,get:()=>o[l]})}}}return Object.freeze(Object.defineProperty(a,Symbol.toStringTag,{value:"Module"}))}(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const g of u.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&o(g)}).observe(document,{childList:!0,subtree:!0});function s(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function o(l){if(l.ep)return;l.ep=!0;const u=s(l);fetch(l.href,u)}})();var vD=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Li(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}function ub(a){if(Object.prototype.hasOwnProperty.call(a,"__esModule"))return a;var r=a.default;if(typeof r=="function"){var s=function o(){var l=!1;try{l=this instanceof o}catch{}return l?Reflect.construct(r,arguments,this.constructor):r.apply(this,arguments)};s.prototype=r.prototype}else s={};return Object.defineProperty(s,"__esModule",{value:!0}),Object.keys(a).forEach(function(o){var l=Object.getOwnPropertyDescriptor(a,o);Object.defineProperty(s,o,l.get?l:{enumerable:!0,get:function(){return a[o]}})}),s}var Ru={exports:{}},si={};var _m;function FE(){if(_m)return si;_m=1;var a=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function s(o,l,u){var g=null;if(u!==void 0&&(g=""+u),l.key!==void 0&&(g=""+l.key),"key"in l){u={};for(var f in l)f!=="key"&&(u[f]=l[f])}else u=l;return l=u.ref,{$$typeof:a,type:o,key:g,ref:l!==void 0?l:null,props:u}}return si.Fragment=r,si.jsx=s,si.jsxs=s,si}var Im;function UE(){return Im||(Im=1,Ru.exports=FE()),Ru.exports}var c=UE();const BE=Li(c),zE=gc({__proto__:null,default:BE},[c]);var _u={exports:{}},oi={},Iu={exports:{}},Lu={};var Lm;function YE(){return Lm||(Lm=1,(function(a){function r(F,K){var ce=F.length;F.push(K);e:for(;0<ce;){var we=ce-1>>>1,M=F[we];if(0<l(M,K))F[we]=K,F[ce]=M,ce=we;else break e}}function s(F){return F.length===0?null:F[0]}function o(F){if(F.length===0)return null;var K=F[0],ce=F.pop();if(ce!==K){F[0]=ce;e:for(var we=0,M=F.length,ee=M>>>1;we<ee;){var z=2*(we+1)-1,V=F[z],ie=z+1,ge=F[ie];if(0>l(V,ce))ie<M&&0>l(ge,V)?(F[we]=ge,F[ie]=ce,we=ie):(F[we]=V,F[z]=ce,we=z);else if(ie<M&&0>l(ge,ce))F[we]=ge,F[ie]=ce,we=ie;else break e}}return K}function l(F,K){var ce=F.sortIndex-K.sortIndex;return ce!==0?ce:F.id-K.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;a.unstable_now=function(){return u.now()}}else{var g=Date,f=g.now();a.unstable_now=function(){return g.now()-f}}var m=[],y=[],p=1,b=null,v=3,E=!1,_=!1,A=!1,S=!1,T=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,k=typeof setImmediate<"u"?setImmediate:null;function C(F){for(var K=s(y);K!==null;){if(K.callback===null)o(y);else if(K.startTime<=F)o(y),K.sortIndex=K.expirationTime,r(m,K);else break;K=s(y)}}function x(F){if(A=!1,C(F),!_)if(s(m)!==null)_=!0,j||(j=!0,ae());else{var K=s(y);K!==null&&oe(x,K.startTime-F)}}var j=!1,N=-1,P=5,O=-1;function te(){return S?!0:!(a.unstable_now()-O<P)}function G(){if(S=!1,j){var F=a.unstable_now();O=F;var K=!0;try{e:{_=!1,A&&(A=!1,L(N),N=-1),E=!0;var ce=v;try{t:{for(C(F),b=s(m);b!==null&&!(b.expirationTime>F&&te());){var we=b.callback;if(typeof we=="function"){b.callback=null,v=b.priorityLevel;var M=we(b.expirationTime<=F);if(F=a.unstable_now(),typeof M=="function"){b.callback=M,C(F),K=!0;break t}b===s(m)&&o(m),C(F)}else o(m);b=s(m)}if(b!==null)K=!0;else{var ee=s(y);ee!==null&&oe(x,ee.startTime-F),K=!1}}break e}finally{b=null,v=ce,E=!1}K=void 0}}finally{K?ae():j=!1}}}var ae;if(typeof k=="function")ae=function(){k(G)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,Ee=ue.port2;ue.port1.onmessage=G,ae=function(){Ee.postMessage(null)}}else ae=function(){T(G,0)};function oe(F,K){N=T(function(){F(a.unstable_now())},K)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(F){F.callback=null},a.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<F?Math.floor(1e3/F):5},a.unstable_getCurrentPriorityLevel=function(){return v},a.unstable_next=function(F){switch(v){case 1:case 2:case 3:var K=3;break;default:K=v}var ce=v;v=K;try{return F()}finally{v=ce}},a.unstable_requestPaint=function(){S=!0},a.unstable_runWithPriority=function(F,K){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var ce=v;v=F;try{return K()}finally{v=ce}},a.unstable_scheduleCallback=function(F,K,ce){var we=a.unstable_now();switch(typeof ce=="object"&&ce!==null?(ce=ce.delay,ce=typeof ce=="number"&&0<ce?we+ce:we):ce=we,F){case 1:var M=-1;break;case 2:M=250;break;case 5:M=1073741823;break;case 4:M=1e4;break;default:M=5e3}return M=ce+M,F={id:p++,callback:K,priorityLevel:F,startTime:ce,expirationTime:M,sortIndex:-1},ce>we?(F.sortIndex=ce,r(y,F),s(m)===null&&F===s(y)&&(A?(L(N),N=-1):A=!0,oe(x,ce-we))):(F.sortIndex=M,r(m,F),_||E||(_=!0,j||(j=!0,ae()))),F},a.unstable_shouldYield=te,a.unstable_wrapCallback=function(F){var K=v;return function(){var ce=v;v=K;try{return F.apply(this,arguments)}finally{v=ce}}}})(Lu)),Lu}var km;function HE(){return km||(km=1,Iu.exports=YE()),Iu.exports}var ku={exports:{}},$e={};var Pm;function VE(){if(Pm)return $e;Pm=1;var a=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),g=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),y=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),b=Symbol.iterator;function v(M){return M===null||typeof M!="object"?null:(M=b&&M[b]||M["@@iterator"],typeof M=="function"?M:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,A={};function S(M,ee,z){this.props=M,this.context=ee,this.refs=A,this.updater=z||E}S.prototype.isReactComponent={},S.prototype.setState=function(M,ee){if(typeof M!="object"&&typeof M!="function"&&M!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,M,ee,"setState")},S.prototype.forceUpdate=function(M){this.updater.enqueueForceUpdate(this,M,"forceUpdate")};function T(){}T.prototype=S.prototype;function L(M,ee,z){this.props=M,this.context=ee,this.refs=A,this.updater=z||E}var k=L.prototype=new T;k.constructor=L,_(k,S.prototype),k.isPureReactComponent=!0;var C=Array.isArray,x={H:null,A:null,T:null,S:null,V:null},j=Object.prototype.hasOwnProperty;function N(M,ee,z,V,ie,ge){return z=ge.ref,{$$typeof:a,type:M,key:ee,ref:z!==void 0?z:null,props:ge}}function P(M,ee){return N(M.type,ee,void 0,void 0,void 0,M.props)}function O(M){return typeof M=="object"&&M!==null&&M.$$typeof===a}function te(M){var ee={"=":"=0",":":"=2"};return"$"+M.replace(/[=:]/g,function(z){return ee[z]})}var G=/\/+/g;function ae(M,ee){return typeof M=="object"&&M!==null&&M.key!=null?te(""+M.key):ee.toString(36)}function ue(){}function Ee(M){switch(M.status){case"fulfilled":return M.value;case"rejected":throw M.reason;default:switch(typeof M.status=="string"?M.then(ue,ue):(M.status="pending",M.then(function(ee){M.status==="pending"&&(M.status="fulfilled",M.value=ee)},function(ee){M.status==="pending"&&(M.status="rejected",M.reason=ee)})),M.status){case"fulfilled":return M.value;case"rejected":throw M.reason}}throw M}function oe(M,ee,z,V,ie){var ge=typeof M;(ge==="undefined"||ge==="boolean")&&(M=null);var be=!1;if(M===null)be=!0;else switch(ge){case"bigint":case"string":case"number":be=!0;break;case"object":switch(M.$$typeof){case a:case r:be=!0;break;case p:return be=M._init,oe(be(M._payload),ee,z,V,ie)}}if(be)return ie=ie(M),be=V===""?"."+ae(M,0):V,C(ie)?(z="",be!=null&&(z=be.replace(G,"$&/")+"/"),oe(ie,ee,z,"",function(ut){return ut})):ie!=null&&(O(ie)&&(ie=P(ie,z+(ie.key==null||M&&M.key===ie.key?"":(""+ie.key).replace(G,"$&/")+"/")+be)),ee.push(ie)),1;be=0;var Ue=V===""?".":V+":";if(C(M))for(var Re=0;Re<M.length;Re++)V=M[Re],ge=Ue+ae(V,Re),be+=oe(V,ee,z,ge,ie);else if(Re=v(M),typeof Re=="function")for(M=Re.call(M),Re=0;!(V=M.next()).done;)V=V.value,ge=Ue+ae(V,Re++),be+=oe(V,ee,z,ge,ie);else if(ge==="object"){if(typeof M.then=="function")return oe(Ee(M),ee,z,V,ie);throw ee=String(M),Error("Objects are not valid as a React child (found: "+(ee==="[object Object]"?"object with keys {"+Object.keys(M).join(", ")+"}":ee)+"). If you meant to render a collection of children, use an array instead.")}return be}function F(M,ee,z){if(M==null)return M;var V=[],ie=0;return oe(M,V,"","",function(ge){return ee.call(z,ge,ie++)}),V}function K(M){if(M._status===-1){var ee=M._result;ee=ee(),ee.then(function(z){(M._status===0||M._status===-1)&&(M._status=1,M._result=z)},function(z){(M._status===0||M._status===-1)&&(M._status=2,M._result=z)}),M._status===-1&&(M._status=0,M._result=ee)}if(M._status===1)return M._result.default;throw M._result}var ce=typeof reportError=="function"?reportError:function(M){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ee=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof M=="object"&&M!==null&&typeof M.message=="string"?String(M.message):String(M),error:M});if(!window.dispatchEvent(ee))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",M);return}console.error(M)};function we(){}return $e.Children={map:F,forEach:function(M,ee,z){F(M,function(){ee.apply(this,arguments)},z)},count:function(M){var ee=0;return F(M,function(){ee++}),ee},toArray:function(M){return F(M,function(ee){return ee})||[]},only:function(M){if(!O(M))throw Error("React.Children.only expected to receive a single React element child.");return M}},$e.Component=S,$e.Fragment=s,$e.Profiler=l,$e.PureComponent=L,$e.StrictMode=o,$e.Suspense=m,$e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,$e.__COMPILER_RUNTIME={__proto__:null,c:function(M){return x.H.useMemoCache(M)}},$e.cache=function(M){return function(){return M.apply(null,arguments)}},$e.cloneElement=function(M,ee,z){if(M==null)throw Error("The argument must be a React element, but you passed "+M+".");var V=_({},M.props),ie=M.key,ge=void 0;if(ee!=null)for(be in ee.ref!==void 0&&(ge=void 0),ee.key!==void 0&&(ie=""+ee.key),ee)!j.call(ee,be)||be==="key"||be==="__self"||be==="__source"||be==="ref"&&ee.ref===void 0||(V[be]=ee[be]);var be=arguments.length-2;if(be===1)V.children=z;else if(1<be){for(var Ue=Array(be),Re=0;Re<be;Re++)Ue[Re]=arguments[Re+2];V.children=Ue}return N(M.type,ie,void 0,void 0,ge,V)},$e.createContext=function(M){return M={$$typeof:g,_currentValue:M,_currentValue2:M,_threadCount:0,Provider:null,Consumer:null},M.Provider=M,M.Consumer={$$typeof:u,_context:M},M},$e.createElement=function(M,ee,z){var V,ie={},ge=null;if(ee!=null)for(V in ee.key!==void 0&&(ge=""+ee.key),ee)j.call(ee,V)&&V!=="key"&&V!=="__self"&&V!=="__source"&&(ie[V]=ee[V]);var be=arguments.length-2;if(be===1)ie.children=z;else if(1<be){for(var Ue=Array(be),Re=0;Re<be;Re++)Ue[Re]=arguments[Re+2];ie.children=Ue}if(M&&M.defaultProps)for(V in be=M.defaultProps,be)ie[V]===void 0&&(ie[V]=be[V]);return N(M,ge,void 0,void 0,null,ie)},$e.createRef=function(){return{current:null}},$e.forwardRef=function(M){return{$$typeof:f,render:M}},$e.isValidElement=O,$e.lazy=function(M){return{$$typeof:p,_payload:{_status:-1,_result:M},_init:K}},$e.memo=function(M,ee){return{$$typeof:y,type:M,compare:ee===void 0?null:ee}},$e.startTransition=function(M){var ee=x.T,z={};x.T=z;try{var V=M(),ie=x.S;ie!==null&&ie(z,V),typeof V=="object"&&V!==null&&typeof V.then=="function"&&V.then(we,ce)}catch(ge){ce(ge)}finally{x.T=ee}},$e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},$e.use=function(M){return x.H.use(M)},$e.useActionState=function(M,ee,z){return x.H.useActionState(M,ee,z)},$e.useCallback=function(M,ee){return x.H.useCallback(M,ee)},$e.useContext=function(M){return x.H.useContext(M)},$e.useDebugValue=function(){},$e.useDeferredValue=function(M,ee){return x.H.useDeferredValue(M,ee)},$e.useEffect=function(M,ee,z){var V=x.H;if(typeof z=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return V.useEffect(M,ee)},$e.useId=function(){return x.H.useId()},$e.useImperativeHandle=function(M,ee,z){return x.H.useImperativeHandle(M,ee,z)},$e.useInsertionEffect=function(M,ee){return x.H.useInsertionEffect(M,ee)},$e.useLayoutEffect=function(M,ee){return x.H.useLayoutEffect(M,ee)},$e.useMemo=function(M,ee){return x.H.useMemo(M,ee)},$e.useOptimistic=function(M,ee){return x.H.useOptimistic(M,ee)},$e.useReducer=function(M,ee,z){return x.H.useReducer(M,ee,z)},$e.useRef=function(M){return x.H.useRef(M)},$e.useState=function(M){return x.H.useState(M)},$e.useSyncExternalStore=function(M,ee,z){return x.H.useSyncExternalStore(M,ee,z)},$e.useTransition=function(){return x.H.useTransition()},$e.version="19.1.4",$e}var Om;function mc(){return Om||(Om=1,ku.exports=VE()),ku.exports}var Pu={exports:{}},xa={};var jm;function XE(){if(jm)return xa;jm=1;var a=mc();function r(m){var y="https://react.dev/errors/"+m;if(1<arguments.length){y+="?args[]="+encodeURIComponent(arguments[1]);for(var p=2;p<arguments.length;p++)y+="&args[]="+encodeURIComponent(arguments[p])}return"Minified React error #"+m+"; visit "+y+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var o={d:{f:s,r:function(){throw Error(r(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},l=Symbol.for("react.portal");function u(m,y,p){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:b==null?null:""+b,children:m,containerInfo:y,implementation:p}}var g=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function f(m,y){if(m==="font")return"";if(typeof y=="string")return y==="use-credentials"?y:""}return xa.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,xa.createPortal=function(m,y){var p=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!y||y.nodeType!==1&&y.nodeType!==9&&y.nodeType!==11)throw Error(r(299));return u(m,y,null,p)},xa.flushSync=function(m){var y=g.T,p=o.p;try{if(g.T=null,o.p=2,m)return m()}finally{g.T=y,o.p=p,o.d.f()}},xa.preconnect=function(m,y){typeof m=="string"&&(y?(y=y.crossOrigin,y=typeof y=="string"?y==="use-credentials"?y:"":void 0):y=null,o.d.C(m,y))},xa.prefetchDNS=function(m){typeof m=="string"&&o.d.D(m)},xa.preinit=function(m,y){if(typeof m=="string"&&y&&typeof y.as=="string"){var p=y.as,b=f(p,y.crossOrigin),v=typeof y.integrity=="string"?y.integrity:void 0,E=typeof y.fetchPriority=="string"?y.fetchPriority:void 0;p==="style"?o.d.S(m,typeof y.precedence=="string"?y.precedence:void 0,{crossOrigin:b,integrity:v,fetchPriority:E}):p==="script"&&o.d.X(m,{crossOrigin:b,integrity:v,fetchPriority:E,nonce:typeof y.nonce=="string"?y.nonce:void 0})}},xa.preinitModule=function(m,y){if(typeof m=="string")if(typeof y=="object"&&y!==null){if(y.as==null||y.as==="script"){var p=f(y.as,y.crossOrigin);o.d.M(m,{crossOrigin:p,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0})}}else y==null&&o.d.M(m)},xa.preload=function(m,y){if(typeof m=="string"&&typeof y=="object"&&y!==null&&typeof y.as=="string"){var p=y.as,b=f(p,y.crossOrigin);o.d.L(m,p,{crossOrigin:b,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,type:typeof y.type=="string"?y.type:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0,referrerPolicy:typeof y.referrerPolicy=="string"?y.referrerPolicy:void 0,imageSrcSet:typeof y.imageSrcSet=="string"?y.imageSrcSet:void 0,imageSizes:typeof y.imageSizes=="string"?y.imageSizes:void 0,media:typeof y.media=="string"?y.media:void 0})}},xa.preloadModule=function(m,y){if(typeof m=="string")if(y){var p=f(y.as,y.crossOrigin);o.d.m(m,{as:typeof y.as=="string"&&y.as!=="script"?y.as:void 0,crossOrigin:p,integrity:typeof y.integrity=="string"?y.integrity:void 0})}else o.d.m(m)},xa.requestFormReset=function(m){o.d.r(m)},xa.unstable_batchedUpdates=function(m,y){return m(y)},xa.useFormState=function(m,y,p){return g.H.useFormState(m,y,p)},xa.useFormStatus=function(){return g.H.useHostTransitionStatus()},xa.version="19.1.4",xa}var qm;function pb(){if(qm)return Pu.exports;qm=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(r){console.error(r)}}return a(),Pu.exports=XE(),Pu.exports}var Mm;function GE(){if(Mm)return oi;Mm=1;var a=HE(),r=mc(),s=pb();function o(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function g(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(u(e)!==e)throw Error(o(188))}function m(e){var t=e.alternate;if(!t){if(t=u(e),t===null)throw Error(o(188));return t!==e?null:e}for(var n=e,i=t;;){var d=n.return;if(d===null)break;var h=d.alternate;if(h===null){if(i=d.return,i!==null){n=i;continue}break}if(d.child===h.child){for(h=d.child;h;){if(h===n)return f(d),e;if(h===i)return f(d),t;h=h.sibling}throw Error(o(188))}if(n.return!==i.return)n=d,i=h;else{for(var w=!1,D=d.child;D;){if(D===n){w=!0,n=d,i=h;break}if(D===i){w=!0,i=d,n=h;break}D=D.sibling}if(!w){for(D=h.child;D;){if(D===n){w=!0,n=h,i=d;break}if(D===i){w=!0,i=h,n=d;break}D=D.sibling}if(!w)throw Error(o(189))}}if(n.alternate!==i)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?e:t}function y(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=y(e),t!==null)return t;e=e.sibling}return null}var p=Object.assign,b=Symbol.for("react.element"),v=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),_=Symbol.for("react.fragment"),A=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),T=Symbol.for("react.provider"),L=Symbol.for("react.consumer"),k=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),j=Symbol.for("react.suspense_list"),N=Symbol.for("react.memo"),P=Symbol.for("react.lazy"),O=Symbol.for("react.activity"),te=Symbol.for("react.memo_cache_sentinel"),G=Symbol.iterator;function ae(e){return e===null||typeof e!="object"?null:(e=G&&e[G]||e["@@iterator"],typeof e=="function"?e:null)}var ue=Symbol.for("react.client.reference");function Ee(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ue?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case _:return"Fragment";case S:return"Profiler";case A:return"StrictMode";case x:return"Suspense";case j:return"SuspenseList";case O:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case k:return(e.displayName||"Context")+".Provider";case L:return(e._context.displayName||"Context")+".Consumer";case C:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case N:return t=e.displayName||null,t!==null?t:Ee(e.type)||"Memo";case P:t=e._payload,e=e._init;try{return Ee(e(t))}catch{}}return null}var oe=Array.isArray,F=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ce={pending:!1,data:null,method:null,action:null},we=[],M=-1;function ee(e){return{current:e}}function z(e){0>M||(e.current=we[M],we[M]=null,M--)}function V(e,t){M++,we[M]=e.current,e.current=t}var ie=ee(null),ge=ee(null),be=ee(null),Ue=ee(null);function Re(e,t){switch(V(be,t),V(ge,e),V(ie,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?rm(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=rm(t),e=sm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}z(ie),V(ie,e)}function ut(){z(ie),z(ge),z(be)}function tt(e){e.memoizedState!==null&&V(Ue,e);var t=ie.current,n=sm(t,e.type);t!==n&&(V(ge,e),V(ie,n))}function bt(e){ge.current===e&&(z(ie),z(ge)),Ue.current===e&&(z(Ue),ei._currentValue=ce)}var Ze=Object.prototype.hasOwnProperty,qt=a.unstable_scheduleCallback,Gt=a.unstable_cancelCallback,U=a.unstable_shouldYield,fe=a.unstable_requestPaint,me=a.unstable_now,Y=a.unstable_getCurrentPriorityLevel,he=a.unstable_ImmediatePriority,Ae=a.unstable_UserBlockingPriority,ve=a.unstable_NormalPriority,Oe=a.unstable_LowPriority,qe=a.unstable_IdlePriority,Pe=a.log,Me=a.unstable_setDisableYieldValue,vt=null,xe=null;function nt(e){if(typeof Pe=="function"&&Me(e),xe&&typeof xe.setStrictMode=="function")try{xe.setStrictMode(vt,e)}catch{}}var Qe=Math.clz32?Math.clz32:ea,Jt=Math.log,Ta=Math.LN2;function ea(e){return e>>>=0,e===0?32:31-(Jt(e)/Ta|0)|0}var Nt=256,Ut=4194304;function ya(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Lt(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var d=0,h=e.suspendedLanes,w=e.pingedLanes;e=e.warmLanes;var D=i&134217727;return D!==0?(i=D&~h,i!==0?d=ya(i):(w&=D,w!==0?d=ya(w):n||(n=D&~e,n!==0&&(d=ya(n))))):(D=i&~h,D!==0?d=ya(D):w!==0?d=ya(w):n||(n=i&~e,n!==0&&(d=ya(n)))),d===0?0:t!==0&&t!==d&&(t&h)===0&&(h=d&-d,n=t&-t,h>=n||h===32&&(n&4194048)!==0)?t:d}function Fe(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function qa(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ka(){var e=Nt;return Nt<<=1,(Nt&4194048)===0&&(Nt=256),e}function ta(){var e=Ut;return Ut<<=1,(Ut&62914560)===0&&(Ut=4194304),e}function kt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function _a(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ct(e,t,n,i,d,h){var w=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var D=e.entanglements,$=e.expirationTimes,W=e.hiddenUpdates;for(n=w&~n;0<n;){var se=31-Qe(n),de=1<<se;D[se]=0,$[se]=-1;var Q=W[se];if(Q!==null)for(W[se]=null,se=0;se<Q.length;se++){var J=Q[se];J!==null&&(J.lane&=-536870913)}n&=~de}i!==0&&xt(e,i,0),h!==0&&d===0&&e.tag!==0&&(e.suspendedLanes|=h&~(w&~t))}function xt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-Qe(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&4194090}function Ma(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-Qe(n),d=1<<i;d&t|e[i]&t&&(e[i]|=t),n&=~d}}function Aa(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function je(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function vn(){var e=K.p;return e!==0?e:(e=window.event,e===void 0?32:Tm(e.type))}function aa(e,t){var n=K.p;try{return K.p=e,t()}finally{K.p=n}}var Rt=Math.random().toString(36).slice(2),Be="__reactFiber$"+Rt,st="__reactProps$"+Rt,sn="__reactContainer$"+Rt,$a="__reactEvents$"+Rt,En="__reactListeners$"+Rt,jn="__reactHandles$"+Rt,Ia="__reactResources$"+Rt,qn="__reactMarker$"+Rt;function $r(e){delete e[Be],delete e[st],delete e[$a],delete e[En],delete e[jn]}function wn(e){var t=e[Be];if(t)return t;for(var n=e.parentNode;n;){if(t=n[sn]||n[Be]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=cm(e);e!==null;){if(n=e[Be])return n;e=cm(e)}return t}e=n,n=e.parentNode}return null}function on(e){if(e=e[Be]||e[sn]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function Mn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(o(33))}function ln(e){var t=e[Ia];return t||(t=e[Ia]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function St(e){e[qn]=!0}var ia=new Set,Fr={};function Fa(e,t){_t(e,t),_t(e+"Capture",t)}function _t(e,t){for(Fr[e]=t,e=0;e<t.length;e++)ia.add(t[e])}var I=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Z={},R={};function ne(e){return Ze.call(R,e)?!0:Ze.call(Z,e)?!1:I.test(e)?R[e]=!0:(Z[e]=!0,!1)}function pe(e,t,n){if(ne(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function ye(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function Se(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+i)}}var Ne,Ge;function ot(e){if(Ne===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Ne=t&&t[1]||"",Ge=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ne+e+Ge}var Bt=!1;function Et(e,t){if(!e||Bt)return"";Bt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var de=function(){throw Error()};if(Object.defineProperty(de.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(de,[])}catch(J){var Q=J}Reflect.construct(e,[],de)}else{try{de.call()}catch(J){Q=J}e.call(de.prototype)}}else{try{throw Error()}catch(J){Q=J}(de=e())&&typeof de.catch=="function"&&de.catch(function(){})}}catch(J){if(J&&Q&&typeof J.stack=="string")return[J.stack,Q.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var d=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");d&&d.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=i.DetermineComponentFrameRoot(),w=h[0],D=h[1];if(w&&D){var $=w.split(`
`),W=D.split(`
`);for(d=i=0;i<$.length&&!$[i].includes("DetermineComponentFrameRoot");)i++;for(;d<W.length&&!W[d].includes("DetermineComponentFrameRoot");)d++;if(i===$.length||d===W.length)for(i=$.length-1,d=W.length-1;1<=i&&0<=d&&$[i]!==W[d];)d--;for(;1<=i&&0<=d;i--,d--)if($[i]!==W[d]){if(i!==1||d!==1)do if(i--,d--,0>d||$[i]!==W[d]){var se=`
`+$[i].replace(" at new "," at ");return e.displayName&&se.includes("<anonymous>")&&(se=se.replace("<anonymous>",e.displayName)),se}while(1<=i&&0<=d);break}}}finally{Bt=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ot(n):""}function la(e){switch(e.tag){case 26:case 27:case 5:return ot(e.type);case 16:return ot("Lazy");case 13:return ot("Suspense");case 19:return ot("SuspenseList");case 0:case 15:return Et(e.type,!1);case 11:return Et(e.type.render,!1);case 1:return Et(e.type,!0);case 31:return ot("Activity");default:return""}}function $n(e){try{var t="";do t+=la(e),e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function zt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ms(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function co(e){var t=ms(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),i=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var d=n.get,h=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return d.call(this)},set:function(w){i=""+w,h.call(this,w)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(w){i=""+w},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ur(e){e._valueTracker||(e._valueTracker=co(e))}function Ui(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=ms(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}function ys(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Bi=/[\n"\\]/g;function ba(e){return e.replace(Bi,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function uo(e,t,n,i,d,h,w,D){e.name="",w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.type=w:e.removeAttribute("type"),t!=null?w==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+zt(t)):e.value!==""+zt(t)&&(e.value=""+zt(t)):w!=="submit"&&w!=="reset"||e.removeAttribute("value"),t!=null?bs(e,w,zt(t)):n!=null?bs(e,w,zt(n)):i!=null&&e.removeAttribute("value"),d==null&&h!=null&&(e.defaultChecked=!!h),d!=null&&(e.checked=d&&typeof d!="function"&&typeof d!="symbol"),D!=null&&typeof D!="function"&&typeof D!="symbol"&&typeof D!="boolean"?e.name=""+zt(D):e.removeAttribute("name")}function po(e,t,n,i,d,h,w,D){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.type=h),t!=null||n!=null){if(!(h!=="submit"&&h!=="reset"||t!=null))return;n=n!=null?""+zt(n):"",t=t!=null?""+zt(t):n,D||t===e.value||(e.value=t),e.defaultValue=t}i=i??d,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=D?e.checked:!!i,e.defaultChecked=!!i,w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"&&(e.name=w)}function bs(e,t,n){t==="number"&&ys(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function De(e,t,n,i){if(e=e.options,t){t={};for(var d=0;d<n.length;d++)t["$"+n[d]]=!0;for(n=0;n<e.length;n++)d=t.hasOwnProperty("$"+e[n].value),e[n].selected!==d&&(e[n].selected=d),d&&i&&(e[n].defaultSelected=!0)}else{for(n=""+zt(n),t=null,d=0;d<e.length;d++){if(e[d].value===n){e[d].selected=!0,i&&(e[d].defaultSelected=!0);return}t!==null||e[d].disabled||(t=e[d])}t!==null&&(t.selected=!0)}}function _e(e,t,n){if(t!=null&&(t=""+zt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+zt(n):""}function Yt(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(o(92));if(oe(i)){if(1<i.length)throw Error(o(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=zt(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i)}function pt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Tt=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function va(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||Tt.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function xn(e,t,n){if(t!=null&&typeof t!="object")throw Error(o(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var d in t)i=t[d],t.hasOwnProperty(d)&&n[d]!==i&&va(e,d,i)}else for(var h in t)t.hasOwnProperty(h)&&va(e,h,t[h])}function Ea(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cn=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),dn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Fn(e){return dn.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Rc=null;function _c(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var vs=null,Es=null;function sf(e){var t=on(e);if(t&&(e=t.stateNode)){var n=e[st]||null;e:switch(e=t.stateNode,t.type){case"input":if(uo(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ba(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var d=i[st]||null;if(!d)throw Error(o(90));uo(i,d.value,d.defaultValue,d.defaultValue,d.checked,d.defaultChecked,d.type,d.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&Ui(i)}break e;case"textarea":_e(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&De(e,!!n.multiple,t,!1)}}}var Ic=!1;function of(e,t,n){if(Ic)return e(t,n);Ic=!0;try{var i=e(t);return i}finally{if(Ic=!1,(vs!==null||Es!==null)&&(Nl(),vs&&(t=vs,e=Es,Es=vs=null,sf(t),e)))for(t=0;t<e.length;t++)sf(e[t])}}function fo(e,t){var n=e.stateNode;if(n===null)return null;var i=n[st]||null;if(i===null)return null;n=i[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(o(231,t,typeof n));return n}var Un=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Lc=!1;if(Un)try{var ho={};Object.defineProperty(ho,"passive",{get:function(){Lc=!0}}),window.addEventListener("test",ho,ho),window.removeEventListener("test",ho,ho)}catch{Lc=!1}var lr=null,kc=null,zi=null;function lf(){if(zi)return zi;var e,t=kc,n=t.length,i,d="value"in lr?lr.value:lr.textContent,h=d.length;for(e=0;e<n&&t[e]===d[e];e++);var w=n-e;for(i=1;i<=w&&t[n-i]===d[h-i];i++);return zi=d.slice(e,1<i?1-i:void 0)}function Yi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Hi(){return!0}function cf(){return!1}function La(e){function t(n,i,d,h,w){this._reactName=n,this._targetInst=d,this.type=i,this.nativeEvent=h,this.target=w,this.currentTarget=null;for(var D in e)e.hasOwnProperty(D)&&(n=e[D],this[D]=n?n(h):h[D]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Hi:cf,this.isPropagationStopped=cf,this}return p(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Hi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Hi)},persist:function(){},isPersistent:Hi}),t}var Br={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vi=La(Br),go=p({},Br,{view:0,detail:0}),Fv=La(go),Pc,Oc,mo,Xi=p({},go,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==mo&&(mo&&e.type==="mousemove"?(Pc=e.screenX-mo.screenX,Oc=e.screenY-mo.screenY):Oc=Pc=0,mo=e),Pc)},movementY:function(e){return"movementY"in e?e.movementY:Oc}}),df=La(Xi),Uv=p({},Xi,{dataTransfer:0}),Bv=La(Uv),zv=p({},go,{relatedTarget:0}),jc=La(zv),Yv=p({},Br,{animationName:0,elapsedTime:0,pseudoElement:0}),Hv=La(Yv),Vv=p({},Br,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Xv=La(Vv),Gv=p({},Br,{data:0}),uf=La(Gv),Wv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Kv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Zv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qv(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Zv[e])?!!t[e]:!1}function qc(){return Qv}var Jv=p({},go,{key:function(e){if(e.key){var t=Wv[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Yi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Kv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qc,charCode:function(e){return e.type==="keypress"?Yi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Yi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),e0=La(Jv),t0=p({},Xi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pf=La(t0),a0=p({},go,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qc}),n0=La(a0),r0=p({},Br,{propertyName:0,elapsedTime:0,pseudoElement:0}),s0=La(r0),o0=p({},Xi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),i0=La(o0),l0=p({},Br,{newState:0,oldState:0}),c0=La(l0),d0=[9,13,27,32],Mc=Un&&"CompositionEvent"in window,yo=null;Un&&"documentMode"in document&&(yo=document.documentMode);var u0=Un&&"TextEvent"in window&&!yo,ff=Un&&(!Mc||yo&&8<yo&&11>=yo),hf=" ",gf=!1;function mf(e,t){switch(e){case"keyup":return d0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function yf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ws=!1;function p0(e,t){switch(e){case"compositionend":return yf(t);case"keypress":return t.which!==32?null:(gf=!0,hf);case"textInput":return e=t.data,e===hf&&gf?null:e;default:return null}}function f0(e,t){if(ws)return e==="compositionend"||!Mc&&mf(e,t)?(e=lf(),zi=kc=lr=null,ws=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ff&&t.locale!=="ko"?null:t.data;default:return null}}var h0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function bf(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!h0[e.type]:t==="textarea"}function vf(e,t,n,i){vs?Es?Es.push(i):Es=[i]:vs=i,t=kl(t,"onChange"),0<t.length&&(n=new Vi("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var bo=null,vo=null;function g0(e){Jg(e,0)}function Gi(e){var t=Mn(e);if(Ui(t))return e}function Ef(e,t){if(e==="change")return t}var wf=!1;if(Un){var $c;if(Un){var Fc="oninput"in document;if(!Fc){var xf=document.createElement("div");xf.setAttribute("oninput","return;"),Fc=typeof xf.oninput=="function"}$c=Fc}else $c=!1;wf=$c&&(!document.documentMode||9<document.documentMode)}function Sf(){bo&&(bo.detachEvent("onpropertychange",Tf),vo=bo=null)}function Tf(e){if(e.propertyName==="value"&&Gi(vo)){var t=[];vf(t,vo,e,_c(e)),of(g0,t)}}function m0(e,t,n){e==="focusin"?(Sf(),bo=t,vo=n,bo.attachEvent("onpropertychange",Tf)):e==="focusout"&&Sf()}function y0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Gi(vo)}function b0(e,t){if(e==="click")return Gi(t)}function v0(e,t){if(e==="input"||e==="change")return Gi(t)}function E0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ua=typeof Object.is=="function"?Object.is:E0;function Eo(e,t){if(Ua(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var d=n[i];if(!Ze.call(t,d)||!Ua(e[d],t[d]))return!1}return!0}function Af(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Df(e,t){var n=Af(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Af(n)}}function Nf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Nf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Cf(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ys(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ys(e.document)}return t}function Uc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var w0=Un&&"documentMode"in document&&11>=document.documentMode,xs=null,Bc=null,wo=null,zc=!1;function Rf(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;zc||xs==null||xs!==ys(i)||(i=xs,"selectionStart"in i&&Uc(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),wo&&Eo(wo,i)||(wo=i,i=kl(Bc,"onSelect"),0<i.length&&(t=new Vi("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=xs)))}function zr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Ss={animationend:zr("Animation","AnimationEnd"),animationiteration:zr("Animation","AnimationIteration"),animationstart:zr("Animation","AnimationStart"),transitionrun:zr("Transition","TransitionRun"),transitionstart:zr("Transition","TransitionStart"),transitioncancel:zr("Transition","TransitionCancel"),transitionend:zr("Transition","TransitionEnd")},Yc={},_f={};Un&&(_f=document.createElement("div").style,"AnimationEvent"in window||(delete Ss.animationend.animation,delete Ss.animationiteration.animation,delete Ss.animationstart.animation),"TransitionEvent"in window||delete Ss.transitionend.transition);function Yr(e){if(Yc[e])return Yc[e];if(!Ss[e])return e;var t=Ss[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in _f)return Yc[e]=t[n];return e}var If=Yr("animationend"),Lf=Yr("animationiteration"),kf=Yr("animationstart"),x0=Yr("transitionrun"),S0=Yr("transitionstart"),T0=Yr("transitioncancel"),Pf=Yr("transitionend"),Of=new Map,Hc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Hc.push("scrollEnd");function un(e,t){Of.set(e,t),Fa(t,[e])}var jf=new WeakMap;function Za(e,t){if(typeof e=="object"&&e!==null){var n=jf.get(e);return n!==void 0?n:(t={value:e,source:t,stack:$n(t)},jf.set(e,t),t)}return{value:e,source:t,stack:$n(t)}}var Qa=[],Ts=0,Vc=0;function Wi(){for(var e=Ts,t=Vc=Ts=0;t<e;){var n=Qa[t];Qa[t++]=null;var i=Qa[t];Qa[t++]=null;var d=Qa[t];Qa[t++]=null;var h=Qa[t];if(Qa[t++]=null,i!==null&&d!==null){var w=i.pending;w===null?d.next=d:(d.next=w.next,w.next=d),i.pending=d}h!==0&&qf(n,d,h)}}function Ki(e,t,n,i){Qa[Ts++]=e,Qa[Ts++]=t,Qa[Ts++]=n,Qa[Ts++]=i,Vc|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Xc(e,t,n,i){return Ki(e,t,n,i),Zi(e)}function As(e,t){return Ki(e,null,null,t),Zi(e)}function qf(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var d=!1,h=e.return;h!==null;)h.childLanes|=n,i=h.alternate,i!==null&&(i.childLanes|=n),h.tag===22&&(e=h.stateNode,e===null||e._visibility&1||(d=!0)),e=h,h=h.return;return e.tag===3?(h=e.stateNode,d&&t!==null&&(d=31-Qe(n),e=h.hiddenUpdates,i=e[d],i===null?e[d]=[t]:i.push(t),t.lane=n|536870912),h):null}function Zi(e){if(50<Vo)throw Vo=0,Jd=null,Error(o(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ds={};function A0(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ba(e,t,n,i){return new A0(e,t,n,i)}function Gc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Bn(e,t){var n=e.alternate;return n===null?(n=Ba(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Mf(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Qi(e,t,n,i,d,h){var w=0;if(i=e,typeof e=="function")Gc(e)&&(w=1);else if(typeof e=="string")w=NE(e,n,ie.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case O:return e=Ba(31,n,t,d),e.elementType=O,e.lanes=h,e;case _:return Hr(n.children,d,h,t);case A:w=8,d|=24;break;case S:return e=Ba(12,n,t,d|2),e.elementType=S,e.lanes=h,e;case x:return e=Ba(13,n,t,d),e.elementType=x,e.lanes=h,e;case j:return e=Ba(19,n,t,d),e.elementType=j,e.lanes=h,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case T:case k:w=10;break e;case L:w=9;break e;case C:w=11;break e;case N:w=14;break e;case P:w=16,i=null;break e}w=29,n=Error(o(130,e===null?"null":typeof e,"")),i=null}return t=Ba(w,n,t,d),t.elementType=e,t.type=i,t.lanes=h,t}function Hr(e,t,n,i){return e=Ba(7,e,i,t),e.lanes=n,e}function Wc(e,t,n){return e=Ba(6,e,null,t),e.lanes=n,e}function Kc(e,t,n){return t=Ba(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ns=[],Cs=0,Ji=null,el=0,Ja=[],en=0,Vr=null,zn=1,Yn="";function Xr(e,t){Ns[Cs++]=el,Ns[Cs++]=Ji,Ji=e,el=t}function $f(e,t,n){Ja[en++]=zn,Ja[en++]=Yn,Ja[en++]=Vr,Vr=e;var i=zn;e=Yn;var d=32-Qe(i)-1;i&=~(1<<d),n+=1;var h=32-Qe(t)+d;if(30<h){var w=d-d%5;h=(i&(1<<w)-1).toString(32),i>>=w,d-=w,zn=1<<32-Qe(t)+d|n<<d|i,Yn=h+e}else zn=1<<h|n<<d|i,Yn=e}function Zc(e){e.return!==null&&(Xr(e,1),$f(e,1,0))}function Qc(e){for(;e===Ji;)Ji=Ns[--Cs],Ns[Cs]=null,el=Ns[--Cs],Ns[Cs]=null;for(;e===Vr;)Vr=Ja[--en],Ja[en]=null,Yn=Ja[--en],Ja[en]=null,zn=Ja[--en],Ja[en]=null}var Da=null,Pt=null,rt=!1,Gr=null,Sn=!1,Jc=Error(o(519));function Wr(e){var t=Error(o(418,""));throw To(Za(t,e)),Jc}function Ff(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[Be]=e,t[st]=i,n){case"dialog":Xe("cancel",t),Xe("close",t);break;case"iframe":case"object":case"embed":Xe("load",t);break;case"video":case"audio":for(n=0;n<Go.length;n++)Xe(Go[n],t);break;case"source":Xe("error",t);break;case"img":case"image":case"link":Xe("error",t),Xe("load",t);break;case"details":Xe("toggle",t);break;case"input":Xe("invalid",t),po(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0),Ur(t);break;case"select":Xe("invalid",t);break;case"textarea":Xe("invalid",t),Yt(t,i.value,i.defaultValue,i.children),Ur(t)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||nm(t.textContent,n)?(i.popover!=null&&(Xe("beforetoggle",t),Xe("toggle",t)),i.onScroll!=null&&Xe("scroll",t),i.onScrollEnd!=null&&Xe("scrollend",t),i.onClick!=null&&(t.onclick=Pl),t=!0):t=!1,t||Wr(e)}function Uf(e){for(Da=e.return;Da;)switch(Da.tag){case 5:case 13:Sn=!1;return;case 27:case 3:Sn=!0;return;default:Da=Da.return}}function xo(e){if(e!==Da)return!1;if(!rt)return Uf(e),rt=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||gu(e.type,e.memoizedProps)),n=!n),n&&Pt&&Wr(e),Uf(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(t===0){Pt=fn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++;e=e.nextSibling}Pt=null}}else t===27?(t=Pt,Tr(e.type)?(e=vu,vu=null,Pt=e):Pt=t):Pt=Da?fn(e.stateNode.nextSibling):null;return!0}function So(){Pt=Da=null,rt=!1}function Bf(){var e=Gr;return e!==null&&(Oa===null?Oa=e:Oa.push.apply(Oa,e),Gr=null),e}function To(e){Gr===null?Gr=[e]:Gr.push(e)}var ed=ee(null),Kr=null,Hn=null;function cr(e,t,n){V(ed,t._currentValue),t._currentValue=n}function Vn(e){e._currentValue=ed.current,z(ed)}function td(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function ad(e,t,n,i){var d=e.child;for(d!==null&&(d.return=e);d!==null;){var h=d.dependencies;if(h!==null){var w=d.child;h=h.firstContext;e:for(;h!==null;){var D=h;h=d;for(var $=0;$<t.length;$++)if(D.context===t[$]){h.lanes|=n,D=h.alternate,D!==null&&(D.lanes|=n),td(h.return,n,e),i||(w=null);break e}h=D.next}}else if(d.tag===18){if(w=d.return,w===null)throw Error(o(341));w.lanes|=n,h=w.alternate,h!==null&&(h.lanes|=n),td(w,n,e),w=null}else w=d.child;if(w!==null)w.return=d;else for(w=d;w!==null;){if(w===e){w=null;break}if(d=w.sibling,d!==null){d.return=w.return,w=d;break}w=w.return}d=w}}function Ao(e,t,n,i){e=null;for(var d=t,h=!1;d!==null;){if(!h){if((d.flags&524288)!==0)h=!0;else if((d.flags&262144)!==0)break}if(d.tag===10){var w=d.alternate;if(w===null)throw Error(o(387));if(w=w.memoizedProps,w!==null){var D=d.type;Ua(d.pendingProps.value,w.value)||(e!==null?e.push(D):e=[D])}}else if(d===Ue.current){if(w=d.alternate,w===null)throw Error(o(387));w.memoizedState.memoizedState!==d.memoizedState.memoizedState&&(e!==null?e.push(ei):e=[ei])}d=d.return}e!==null&&ad(t,e,n,i),t.flags|=262144}function tl(e){for(e=e.firstContext;e!==null;){if(!Ua(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Zr(e){Kr=e,Hn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function wa(e){return zf(Kr,e)}function al(e,t){return Kr===null&&Zr(e),zf(e,t)}function zf(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Hn===null){if(e===null)throw Error(o(308));Hn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Hn=Hn.next=t;return n}var D0=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},N0=a.unstable_scheduleCallback,C0=a.unstable_NormalPriority,Wt={$$typeof:k,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function nd(){return{controller:new D0,data:new Map,refCount:0}}function Do(e){e.refCount--,e.refCount===0&&N0(C0,function(){e.controller.abort()})}var No=null,rd=0,Rs=0,_s=null;function R0(e,t){if(No===null){var n=No=[];rd=0,Rs=ou(),_s={status:"pending",value:void 0,then:function(i){n.push(i)}}}return rd++,t.then(Yf,Yf),t}function Yf(){if(--rd===0&&No!==null){_s!==null&&(_s.status="fulfilled");var e=No;No=null,Rs=0,_s=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function _0(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(d){n.push(d)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var d=0;d<n.length;d++)(0,n[d])(t)},function(d){for(i.status="rejected",i.reason=d,d=0;d<n.length;d++)(0,n[d])(void 0)}),i}var Hf=F.S;F.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&R0(e,t),Hf!==null&&Hf(e,t)};var Qr=ee(null);function sd(){var e=Qr.current;return e!==null?e:yt.pooledCache}function nl(e,t){t===null?V(Qr,Qr.current):V(Qr,t.pool)}function Vf(){var e=sd();return e===null?null:{parent:Wt._currentValue,pool:e}}var Co=Error(o(460)),Xf=Error(o(474)),rl=Error(o(542)),od={then:function(){}};function Gf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function sl(){}function Wf(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(sl,sl),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Zf(e),e;default:if(typeof t.status=="string")t.then(sl,sl);else{if(e=yt,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var d=t;d.status="fulfilled",d.value=i}},function(i){if(t.status==="pending"){var d=t;d.status="rejected",d.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Zf(e),e}throw Ro=t,Co}}var Ro=null;function Kf(){if(Ro===null)throw Error(o(459));var e=Ro;return Ro=null,e}function Zf(e){if(e===Co||e===rl)throw Error(o(483))}var dr=!1;function id(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ld(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ur(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function pr(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(lt&2)!==0){var d=i.pending;return d===null?t.next=t:(t.next=d.next,d.next=t),i.pending=t,t=Zi(e),qf(e,null,n),t}return Ki(e,i,t,n),Zi(e)}function _o(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Ma(e,n)}}function cd(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var d=null,h=null;if(n=n.firstBaseUpdate,n!==null){do{var w={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};h===null?d=h=w:h=h.next=w,n=n.next}while(n!==null);h===null?d=h=t:h=h.next=t}else d=h=t;n={baseState:i.baseState,firstBaseUpdate:d,lastBaseUpdate:h,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var dd=!1;function Io(){if(dd){var e=_s;if(e!==null)throw e}}function Lo(e,t,n,i){dd=!1;var d=e.updateQueue;dr=!1;var h=d.firstBaseUpdate,w=d.lastBaseUpdate,D=d.shared.pending;if(D!==null){d.shared.pending=null;var $=D,W=$.next;$.next=null,w===null?h=W:w.next=W,w=$;var se=e.alternate;se!==null&&(se=se.updateQueue,D=se.lastBaseUpdate,D!==w&&(D===null?se.firstBaseUpdate=W:D.next=W,se.lastBaseUpdate=$))}if(h!==null){var de=d.baseState;w=0,se=W=$=null,D=h;do{var Q=D.lane&-536870913,J=Q!==D.lane;if(J?(Je&Q)===Q:(i&Q)===Q){Q!==0&&Q===Rs&&(dd=!0),se!==null&&(se=se.next={lane:0,tag:D.tag,payload:D.payload,callback:null,next:null});e:{var ke=e,Ie=D;Q=t;var gt=n;switch(Ie.tag){case 1:if(ke=Ie.payload,typeof ke=="function"){de=ke.call(gt,de,Q);break e}de=ke;break e;case 3:ke.flags=ke.flags&-65537|128;case 0:if(ke=Ie.payload,Q=typeof ke=="function"?ke.call(gt,de,Q):ke,Q==null)break e;de=p({},de,Q);break e;case 2:dr=!0}}Q=D.callback,Q!==null&&(e.flags|=64,J&&(e.flags|=8192),J=d.callbacks,J===null?d.callbacks=[Q]:J.push(Q))}else J={lane:Q,tag:D.tag,payload:D.payload,callback:D.callback,next:null},se===null?(W=se=J,$=de):se=se.next=J,w|=Q;if(D=D.next,D===null){if(D=d.shared.pending,D===null)break;J=D,D=J.next,J.next=null,d.lastBaseUpdate=J,d.shared.pending=null}}while(!0);se===null&&($=de),d.baseState=$,d.firstBaseUpdate=W,d.lastBaseUpdate=se,h===null&&(d.shared.lanes=0),Er|=w,e.lanes=w,e.memoizedState=de}}function Qf(e,t){if(typeof e!="function")throw Error(o(191,e));e.call(t)}function Jf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Qf(n[e],t)}var Is=ee(null),ol=ee(0);function eh(e,t){e=Jn,V(ol,e),V(Is,t),Jn=e|t.baseLanes}function ud(){V(ol,Jn),V(Is,Is.current)}function pd(){Jn=ol.current,z(Is),z(ol)}var fr=0,ze=null,ft=null,Ht=null,il=!1,Ls=!1,Jr=!1,ll=0,ko=0,ks=null,I0=0;function Mt(){throw Error(o(321))}function fd(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ua(e[n],t[n]))return!1;return!0}function hd(e,t,n,i,d,h){return fr=h,ze=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,F.H=e===null||e.memoizedState===null?qh:Mh,Jr=!1,h=n(i,d),Jr=!1,Ls&&(h=ah(t,n,i,d)),th(e),h}function th(e){F.H=hl;var t=ft!==null&&ft.next!==null;if(fr=0,Ht=ft=ze=null,il=!1,ko=0,ks=null,t)throw Error(o(300));e===null||na||(e=e.dependencies,e!==null&&tl(e)&&(na=!0))}function ah(e,t,n,i){ze=e;var d=0;do{if(Ls&&(ks=null),ko=0,Ls=!1,25<=d)throw Error(o(301));if(d+=1,Ht=ft=null,e.updateQueue!=null){var h=e.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}F.H=M0,h=t(n,i)}while(Ls);return h}function L0(){var e=F.H,t=e.useState()[0];return t=typeof t.then=="function"?Po(t):t,e=e.useState()[0],(ft!==null?ft.memoizedState:null)!==e&&(ze.flags|=1024),t}function gd(){var e=ll!==0;return ll=0,e}function md(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function yd(e){if(il){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}il=!1}fr=0,Ht=ft=ze=null,Ls=!1,ko=ll=0,ks=null}function ka(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ht===null?ze.memoizedState=Ht=e:Ht=Ht.next=e,Ht}function Vt(){if(ft===null){var e=ze.alternate;e=e!==null?e.memoizedState:null}else e=ft.next;var t=Ht===null?ze.memoizedState:Ht.next;if(t!==null)Ht=t,ft=e;else{if(e===null)throw ze.alternate===null?Error(o(467)):Error(o(310));ft=e,e={memoizedState:ft.memoizedState,baseState:ft.baseState,baseQueue:ft.baseQueue,queue:ft.queue,next:null},Ht===null?ze.memoizedState=Ht=e:Ht=Ht.next=e}return Ht}function bd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Po(e){var t=ko;return ko+=1,ks===null&&(ks=[]),e=Wf(ks,e,t),t=ze,(Ht===null?t.memoizedState:Ht.next)===null&&(t=t.alternate,F.H=t===null||t.memoizedState===null?qh:Mh),e}function cl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Po(e);if(e.$$typeof===k)return wa(e)}throw Error(o(438,String(e)))}function vd(e){var t=null,n=ze.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=ze.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(d){return d.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=bd(),ze.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=te;return t.index++,n}function Xn(e,t){return typeof t=="function"?t(e):t}function dl(e){var t=Vt();return Ed(t,ft,e)}function Ed(e,t,n){var i=e.queue;if(i===null)throw Error(o(311));i.lastRenderedReducer=n;var d=e.baseQueue,h=i.pending;if(h!==null){if(d!==null){var w=d.next;d.next=h.next,h.next=w}t.baseQueue=d=h,i.pending=null}if(h=e.baseState,d===null)e.memoizedState=h;else{t=d.next;var D=w=null,$=null,W=t,se=!1;do{var de=W.lane&-536870913;if(de!==W.lane?(Je&de)===de:(fr&de)===de){var Q=W.revertLane;if(Q===0)$!==null&&($=$.next={lane:0,revertLane:0,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),de===Rs&&(se=!0);else if((fr&Q)===Q){W=W.next,Q===Rs&&(se=!0);continue}else de={lane:0,revertLane:W.revertLane,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},$===null?(D=$=de,w=h):$=$.next=de,ze.lanes|=Q,Er|=Q;de=W.action,Jr&&n(h,de),h=W.hasEagerState?W.eagerState:n(h,de)}else Q={lane:de,revertLane:W.revertLane,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},$===null?(D=$=Q,w=h):$=$.next=Q,ze.lanes|=de,Er|=de;W=W.next}while(W!==null&&W!==t);if($===null?w=h:$.next=D,!Ua(h,e.memoizedState)&&(na=!0,se&&(n=_s,n!==null)))throw n;e.memoizedState=h,e.baseState=w,e.baseQueue=$,i.lastRenderedState=h}return d===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function wd(e){var t=Vt(),n=t.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=e;var i=n.dispatch,d=n.pending,h=t.memoizedState;if(d!==null){n.pending=null;var w=d=d.next;do h=e(h,w.action),w=w.next;while(w!==d);Ua(h,t.memoizedState)||(na=!0),t.memoizedState=h,t.baseQueue===null&&(t.baseState=h),n.lastRenderedState=h}return[h,i]}function nh(e,t,n){var i=ze,d=Vt(),h=rt;if(h){if(n===void 0)throw Error(o(407));n=n()}else n=t();var w=!Ua((ft||d).memoizedState,n);w&&(d.memoizedState=n,na=!0),d=d.queue;var D=oh.bind(null,i,d,e);if(Oo(2048,8,D,[e]),d.getSnapshot!==t||w||Ht!==null&&Ht.memoizedState.tag&1){if(i.flags|=2048,Ps(9,ul(),sh.bind(null,i,d,n,t),null),yt===null)throw Error(o(349));h||(fr&124)!==0||rh(i,t,n)}return n}function rh(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ze.updateQueue,t===null?(t=bd(),ze.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function sh(e,t,n,i){t.value=n,t.getSnapshot=i,ih(t)&&lh(e)}function oh(e,t,n){return n(function(){ih(t)&&lh(e)})}function ih(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ua(e,n)}catch{return!0}}function lh(e){var t=As(e,2);t!==null&&Xa(t,e,2)}function xd(e){var t=ka();if(typeof e=="function"){var n=e;if(e=n(),Jr){nt(!0);try{n()}finally{nt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xn,lastRenderedState:e},t}function ch(e,t,n,i){return e.baseState=n,Ed(e,ft,typeof i=="function"?i:Xn)}function k0(e,t,n,i,d){if(fl(e))throw Error(o(485));if(e=t.action,e!==null){var h={payload:d,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(w){h.listeners.push(w)}};F.T!==null?n(!0):h.isTransition=!1,i(h),n=t.pending,n===null?(h.next=t.pending=h,dh(t,h)):(h.next=n.next,t.pending=n.next=h)}}function dh(e,t){var n=t.action,i=t.payload,d=e.state;if(t.isTransition){var h=F.T,w={};F.T=w;try{var D=n(d,i),$=F.S;$!==null&&$(w,D),uh(e,t,D)}catch(W){Sd(e,t,W)}finally{F.T=h}}else try{h=n(d,i),uh(e,t,h)}catch(W){Sd(e,t,W)}}function uh(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){ph(e,t,i)},function(i){return Sd(e,t,i)}):ph(e,t,n)}function ph(e,t,n){t.status="fulfilled",t.value=n,fh(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,dh(e,n)))}function Sd(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,fh(t),t=t.next;while(t!==i)}e.action=null}function fh(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function hh(e,t){return t}function gh(e,t){if(rt){var n=yt.formState;if(n!==null){e:{var i=ze;if(rt){if(Pt){t:{for(var d=Pt,h=Sn;d.nodeType!==8;){if(!h){d=null;break t}if(d=fn(d.nextSibling),d===null){d=null;break t}}h=d.data,d=h==="F!"||h==="F"?d:null}if(d){Pt=fn(d.nextSibling),i=d.data==="F!";break e}}Wr(i)}i=!1}i&&(t=n[0])}}return n=ka(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hh,lastRenderedState:t},n.queue=i,n=Ph.bind(null,ze,i),i.dispatch=n,i=xd(!1),h=Cd.bind(null,ze,!1,i.queue),i=ka(),d={state:t,dispatch:null,action:e,pending:null},i.queue=d,n=k0.bind(null,ze,d,h,n),d.dispatch=n,i.memoizedState=e,[t,n,!1]}function mh(e){var t=Vt();return yh(t,ft,e)}function yh(e,t,n){if(t=Ed(e,t,hh)[0],e=dl(Xn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Po(t)}catch(w){throw w===Co?rl:w}else i=t;t=Vt();var d=t.queue,h=d.dispatch;return n!==t.memoizedState&&(ze.flags|=2048,Ps(9,ul(),P0.bind(null,d,n),null)),[i,h,e]}function P0(e,t){e.action=t}function bh(e){var t=Vt(),n=ft;if(n!==null)return yh(t,n,e);Vt(),t=t.memoizedState,n=Vt();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Ps(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=ze.updateQueue,t===null&&(t=bd(),ze.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function ul(){return{destroy:void 0,resource:void 0}}function vh(){return Vt().memoizedState}function pl(e,t,n,i){var d=ka();i=i===void 0?null:i,ze.flags|=e,d.memoizedState=Ps(1|t,ul(),n,i)}function Oo(e,t,n,i){var d=Vt();i=i===void 0?null:i;var h=d.memoizedState.inst;ft!==null&&i!==null&&fd(i,ft.memoizedState.deps)?d.memoizedState=Ps(t,h,n,i):(ze.flags|=e,d.memoizedState=Ps(1|t,h,n,i))}function Eh(e,t){pl(8390656,8,e,t)}function wh(e,t){Oo(2048,8,e,t)}function xh(e,t){return Oo(4,2,e,t)}function Sh(e,t){return Oo(4,4,e,t)}function Th(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ah(e,t,n){n=n!=null?n.concat([e]):null,Oo(4,4,Th.bind(null,t,e),n)}function Td(){}function Dh(e,t){var n=Vt();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&fd(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function Nh(e,t){var n=Vt();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&fd(t,i[1]))return i[0];if(i=e(),Jr){nt(!0);try{e()}finally{nt(!1)}}return n.memoizedState=[i,t],i}function Ad(e,t,n){return n===void 0||(fr&1073741824)!==0?e.memoizedState=t:(e.memoizedState=n,e=_g(),ze.lanes|=e,Er|=e,n)}function Ch(e,t,n,i){return Ua(n,t)?n:Is.current!==null?(e=Ad(e,n,i),Ua(e,t)||(na=!0),e):(fr&42)===0?(na=!0,e.memoizedState=n):(e=_g(),ze.lanes|=e,Er|=e,t)}function Rh(e,t,n,i,d){var h=K.p;K.p=h!==0&&8>h?h:8;var w=F.T,D={};F.T=D,Cd(e,!1,t,n);try{var $=d(),W=F.S;if(W!==null&&W(D,$),$!==null&&typeof $=="object"&&typeof $.then=="function"){var se=_0($,i);jo(e,t,se,Va(e))}else jo(e,t,i,Va(e))}catch(de){jo(e,t,{then:function(){},status:"rejected",reason:de},Va())}finally{K.p=h,F.T=w}}function O0(){}function Dd(e,t,n,i){if(e.tag!==5)throw Error(o(476));var d=_h(e).queue;Rh(e,d,t,ce,n===null?O0:function(){return Ih(e),n(i)})}function _h(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ce,baseState:ce,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xn,lastRenderedState:ce},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ih(e){var t=_h(e).next.queue;jo(e,t,{},Va())}function Nd(){return wa(ei)}function Lh(){return Vt().memoizedState}function kh(){return Vt().memoizedState}function j0(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Va();e=ur(n);var i=pr(t,e,n);i!==null&&(Xa(i,t,n),_o(i,t,n)),t={cache:nd()},e.payload=t;return}t=t.return}}function q0(e,t,n){var i=Va();n={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},fl(e)?Oh(t,n):(n=Xc(e,t,n,i),n!==null&&(Xa(n,e,i),jh(n,t,i)))}function Ph(e,t,n){var i=Va();jo(e,t,n,i)}function jo(e,t,n,i){var d={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(fl(e))Oh(t,d);else{var h=e.alternate;if(e.lanes===0&&(h===null||h.lanes===0)&&(h=t.lastRenderedReducer,h!==null))try{var w=t.lastRenderedState,D=h(w,n);if(d.hasEagerState=!0,d.eagerState=D,Ua(D,w))return Ki(e,t,d,0),yt===null&&Wi(),!1}catch{}if(n=Xc(e,t,d,i),n!==null)return Xa(n,e,i),jh(n,t,i),!0}return!1}function Cd(e,t,n,i){if(i={lane:2,revertLane:ou(),action:i,hasEagerState:!1,eagerState:null,next:null},fl(e)){if(t)throw Error(o(479))}else t=Xc(e,n,i,2),t!==null&&Xa(t,e,2)}function fl(e){var t=e.alternate;return e===ze||t!==null&&t===ze}function Oh(e,t){Ls=il=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function jh(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Ma(e,n)}}var hl={readContext:wa,use:cl,useCallback:Mt,useContext:Mt,useEffect:Mt,useImperativeHandle:Mt,useLayoutEffect:Mt,useInsertionEffect:Mt,useMemo:Mt,useReducer:Mt,useRef:Mt,useState:Mt,useDebugValue:Mt,useDeferredValue:Mt,useTransition:Mt,useSyncExternalStore:Mt,useId:Mt,useHostTransitionStatus:Mt,useFormState:Mt,useActionState:Mt,useOptimistic:Mt,useMemoCache:Mt,useCacheRefresh:Mt},qh={readContext:wa,use:cl,useCallback:function(e,t){return ka().memoizedState=[e,t===void 0?null:t],e},useContext:wa,useEffect:Eh,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,pl(4194308,4,Th.bind(null,t,e),n)},useLayoutEffect:function(e,t){return pl(4194308,4,e,t)},useInsertionEffect:function(e,t){pl(4,2,e,t)},useMemo:function(e,t){var n=ka();t=t===void 0?null:t;var i=e();if(Jr){nt(!0);try{e()}finally{nt(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=ka();if(n!==void 0){var d=n(t);if(Jr){nt(!0);try{n(t)}finally{nt(!1)}}}else d=t;return i.memoizedState=i.baseState=d,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:d},i.queue=e,e=e.dispatch=q0.bind(null,ze,e),[i.memoizedState,e]},useRef:function(e){var t=ka();return e={current:e},t.memoizedState=e},useState:function(e){e=xd(e);var t=e.queue,n=Ph.bind(null,ze,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Td,useDeferredValue:function(e,t){var n=ka();return Ad(n,e,t)},useTransition:function(){var e=xd(!1);return e=Rh.bind(null,ze,e.queue,!0,!1),ka().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=ze,d=ka();if(rt){if(n===void 0)throw Error(o(407));n=n()}else{if(n=t(),yt===null)throw Error(o(349));(Je&124)!==0||rh(i,t,n)}d.memoizedState=n;var h={value:n,getSnapshot:t};return d.queue=h,Eh(oh.bind(null,i,h,e),[e]),i.flags|=2048,Ps(9,ul(),sh.bind(null,i,h,n,t),null),n},useId:function(){var e=ka(),t=yt.identifierPrefix;if(rt){var n=Yn,i=zn;n=(i&~(1<<32-Qe(i)-1)).toString(32)+n,t="«"+t+"R"+n,n=ll++,0<n&&(t+="H"+n.toString(32)),t+="»"}else n=I0++,t="«"+t+"r"+n.toString(32)+"»";return e.memoizedState=t},useHostTransitionStatus:Nd,useFormState:gh,useActionState:gh,useOptimistic:function(e){var t=ka();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Cd.bind(null,ze,!0,n),n.dispatch=t,[e,t]},useMemoCache:vd,useCacheRefresh:function(){return ka().memoizedState=j0.bind(null,ze)}},Mh={readContext:wa,use:cl,useCallback:Dh,useContext:wa,useEffect:wh,useImperativeHandle:Ah,useInsertionEffect:xh,useLayoutEffect:Sh,useMemo:Nh,useReducer:dl,useRef:vh,useState:function(){return dl(Xn)},useDebugValue:Td,useDeferredValue:function(e,t){var n=Vt();return Ch(n,ft.memoizedState,e,t)},useTransition:function(){var e=dl(Xn)[0],t=Vt().memoizedState;return[typeof e=="boolean"?e:Po(e),t]},useSyncExternalStore:nh,useId:Lh,useHostTransitionStatus:Nd,useFormState:mh,useActionState:mh,useOptimistic:function(e,t){var n=Vt();return ch(n,ft,e,t)},useMemoCache:vd,useCacheRefresh:kh},M0={readContext:wa,use:cl,useCallback:Dh,useContext:wa,useEffect:wh,useImperativeHandle:Ah,useInsertionEffect:xh,useLayoutEffect:Sh,useMemo:Nh,useReducer:wd,useRef:vh,useState:function(){return wd(Xn)},useDebugValue:Td,useDeferredValue:function(e,t){var n=Vt();return ft===null?Ad(n,e,t):Ch(n,ft.memoizedState,e,t)},useTransition:function(){var e=wd(Xn)[0],t=Vt().memoizedState;return[typeof e=="boolean"?e:Po(e),t]},useSyncExternalStore:nh,useId:Lh,useHostTransitionStatus:Nd,useFormState:bh,useActionState:bh,useOptimistic:function(e,t){var n=Vt();return ft!==null?ch(n,ft,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:vd,useCacheRefresh:kh},Os=null,qo=0;function gl(e){var t=qo;return qo+=1,Os===null&&(Os=[]),Wf(Os,e,t)}function Mo(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function ml(e,t){throw t.$$typeof===b?Error(o(525)):(e=Object.prototype.toString.call(t),Error(o(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function $h(e){var t=e._init;return t(e._payload)}function Fh(e){function t(H,B){if(e){var X=H.deletions;X===null?(H.deletions=[B],H.flags|=16):X.push(B)}}function n(H,B){if(!e)return null;for(;B!==null;)t(H,B),B=B.sibling;return null}function i(H){for(var B=new Map;H!==null;)H.key!==null?B.set(H.key,H):B.set(H.index,H),H=H.sibling;return B}function d(H,B){return H=Bn(H,B),H.index=0,H.sibling=null,H}function h(H,B,X){return H.index=X,e?(X=H.alternate,X!==null?(X=X.index,X<B?(H.flags|=67108866,B):X):(H.flags|=67108866,B)):(H.flags|=1048576,B)}function w(H){return e&&H.alternate===null&&(H.flags|=67108866),H}function D(H,B,X,le){return B===null||B.tag!==6?(B=Wc(X,H.mode,le),B.return=H,B):(B=d(B,X),B.return=H,B)}function $(H,B,X,le){var Te=X.type;return Te===_?se(H,B,X.props.children,le,X.key):B!==null&&(B.elementType===Te||typeof Te=="object"&&Te!==null&&Te.$$typeof===P&&$h(Te)===B.type)?(B=d(B,X.props),Mo(B,X),B.return=H,B):(B=Qi(X.type,X.key,X.props,null,H.mode,le),Mo(B,X),B.return=H,B)}function W(H,B,X,le){return B===null||B.tag!==4||B.stateNode.containerInfo!==X.containerInfo||B.stateNode.implementation!==X.implementation?(B=Kc(X,H.mode,le),B.return=H,B):(B=d(B,X.children||[]),B.return=H,B)}function se(H,B,X,le,Te){return B===null||B.tag!==7?(B=Hr(X,H.mode,le,Te),B.return=H,B):(B=d(B,X),B.return=H,B)}function de(H,B,X){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return B=Wc(""+B,H.mode,X),B.return=H,B;if(typeof B=="object"&&B!==null){switch(B.$$typeof){case v:return X=Qi(B.type,B.key,B.props,null,H.mode,X),Mo(X,B),X.return=H,X;case E:return B=Kc(B,H.mode,X),B.return=H,B;case P:var le=B._init;return B=le(B._payload),de(H,B,X)}if(oe(B)||ae(B))return B=Hr(B,H.mode,X,null),B.return=H,B;if(typeof B.then=="function")return de(H,gl(B),X);if(B.$$typeof===k)return de(H,al(H,B),X);ml(H,B)}return null}function Q(H,B,X,le){var Te=B!==null?B.key:null;if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return Te!==null?null:D(H,B,""+X,le);if(typeof X=="object"&&X!==null){switch(X.$$typeof){case v:return X.key===Te?$(H,B,X,le):null;case E:return X.key===Te?W(H,B,X,le):null;case P:return Te=X._init,X=Te(X._payload),Q(H,B,X,le)}if(oe(X)||ae(X))return Te!==null?null:se(H,B,X,le,null);if(typeof X.then=="function")return Q(H,B,gl(X),le);if(X.$$typeof===k)return Q(H,B,al(H,X),le);ml(H,X)}return null}function J(H,B,X,le,Te){if(typeof le=="string"&&le!==""||typeof le=="number"||typeof le=="bigint")return H=H.get(X)||null,D(B,H,""+le,Te);if(typeof le=="object"&&le!==null){switch(le.$$typeof){case v:return H=H.get(le.key===null?X:le.key)||null,$(B,H,le,Te);case E:return H=H.get(le.key===null?X:le.key)||null,W(B,H,le,Te);case P:var Ye=le._init;return le=Ye(le._payload),J(H,B,X,le,Te)}if(oe(le)||ae(le))return H=H.get(X)||null,se(B,H,le,Te,null);if(typeof le.then=="function")return J(H,B,X,gl(le),Te);if(le.$$typeof===k)return J(H,B,X,al(B,le),Te);ml(B,le)}return null}function ke(H,B,X,le){for(var Te=null,Ye=null,Ce=B,Le=B=0,sa=null;Ce!==null&&Le<X.length;Le++){Ce.index>Le?(sa=Ce,Ce=null):sa=Ce.sibling;var at=Q(H,Ce,X[Le],le);if(at===null){Ce===null&&(Ce=sa);break}e&&Ce&&at.alternate===null&&t(H,Ce),B=h(at,B,Le),Ye===null?Te=at:Ye.sibling=at,Ye=at,Ce=sa}if(Le===X.length)return n(H,Ce),rt&&Xr(H,Le),Te;if(Ce===null){for(;Le<X.length;Le++)Ce=de(H,X[Le],le),Ce!==null&&(B=h(Ce,B,Le),Ye===null?Te=Ce:Ye.sibling=Ce,Ye=Ce);return rt&&Xr(H,Le),Te}for(Ce=i(Ce);Le<X.length;Le++)sa=J(Ce,H,Le,X[Le],le),sa!==null&&(e&&sa.alternate!==null&&Ce.delete(sa.key===null?Le:sa.key),B=h(sa,B,Le),Ye===null?Te=sa:Ye.sibling=sa,Ye=sa);return e&&Ce.forEach(function(Rr){return t(H,Rr)}),rt&&Xr(H,Le),Te}function Ie(H,B,X,le){if(X==null)throw Error(o(151));for(var Te=null,Ye=null,Ce=B,Le=B=0,sa=null,at=X.next();Ce!==null&&!at.done;Le++,at=X.next()){Ce.index>Le?(sa=Ce,Ce=null):sa=Ce.sibling;var Rr=Q(H,Ce,at.value,le);if(Rr===null){Ce===null&&(Ce=sa);break}e&&Ce&&Rr.alternate===null&&t(H,Ce),B=h(Rr,B,Le),Ye===null?Te=Rr:Ye.sibling=Rr,Ye=Rr,Ce=sa}if(at.done)return n(H,Ce),rt&&Xr(H,Le),Te;if(Ce===null){for(;!at.done;Le++,at=X.next())at=de(H,at.value,le),at!==null&&(B=h(at,B,Le),Ye===null?Te=at:Ye.sibling=at,Ye=at);return rt&&Xr(H,Le),Te}for(Ce=i(Ce);!at.done;Le++,at=X.next())at=J(Ce,H,Le,at.value,le),at!==null&&(e&&at.alternate!==null&&Ce.delete(at.key===null?Le:at.key),B=h(at,B,Le),Ye===null?Te=at:Ye.sibling=at,Ye=at);return e&&Ce.forEach(function($E){return t(H,$E)}),rt&&Xr(H,Le),Te}function gt(H,B,X,le){if(typeof X=="object"&&X!==null&&X.type===_&&X.key===null&&(X=X.props.children),typeof X=="object"&&X!==null){switch(X.$$typeof){case v:e:{for(var Te=X.key;B!==null;){if(B.key===Te){if(Te=X.type,Te===_){if(B.tag===7){n(H,B.sibling),le=d(B,X.props.children),le.return=H,H=le;break e}}else if(B.elementType===Te||typeof Te=="object"&&Te!==null&&Te.$$typeof===P&&$h(Te)===B.type){n(H,B.sibling),le=d(B,X.props),Mo(le,X),le.return=H,H=le;break e}n(H,B);break}else t(H,B);B=B.sibling}X.type===_?(le=Hr(X.props.children,H.mode,le,X.key),le.return=H,H=le):(le=Qi(X.type,X.key,X.props,null,H.mode,le),Mo(le,X),le.return=H,H=le)}return w(H);case E:e:{for(Te=X.key;B!==null;){if(B.key===Te)if(B.tag===4&&B.stateNode.containerInfo===X.containerInfo&&B.stateNode.implementation===X.implementation){n(H,B.sibling),le=d(B,X.children||[]),le.return=H,H=le;break e}else{n(H,B);break}else t(H,B);B=B.sibling}le=Kc(X,H.mode,le),le.return=H,H=le}return w(H);case P:return Te=X._init,X=Te(X._payload),gt(H,B,X,le)}if(oe(X))return ke(H,B,X,le);if(ae(X)){if(Te=ae(X),typeof Te!="function")throw Error(o(150));return X=Te.call(X),Ie(H,B,X,le)}if(typeof X.then=="function")return gt(H,B,gl(X),le);if(X.$$typeof===k)return gt(H,B,al(H,X),le);ml(H,X)}return typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint"?(X=""+X,B!==null&&B.tag===6?(n(H,B.sibling),le=d(B,X),le.return=H,H=le):(n(H,B),le=Wc(X,H.mode,le),le.return=H,H=le),w(H)):n(H,B)}return function(H,B,X,le){try{qo=0;var Te=gt(H,B,X,le);return Os=null,Te}catch(Ce){if(Ce===Co||Ce===rl)throw Ce;var Ye=Ba(29,Ce,null,H.mode);return Ye.lanes=le,Ye.return=H,Ye}}}var js=Fh(!0),Uh=Fh(!1),tn=ee(null),Tn=null;function hr(e){var t=e.alternate;V(Kt,Kt.current&1),V(tn,e),Tn===null&&(t===null||Is.current!==null||t.memoizedState!==null)&&(Tn=e)}function Bh(e){if(e.tag===22){if(V(Kt,Kt.current),V(tn,e),Tn===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Tn=e)}}else gr()}function gr(){V(Kt,Kt.current),V(tn,tn.current)}function Gn(e){z(tn),Tn===e&&(Tn=null),z(Kt)}var Kt=ee(0);function yl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||bu(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function Rd(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:p({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var _d={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=Va(),d=ur(i);d.payload=t,n!=null&&(d.callback=n),t=pr(e,d,i),t!==null&&(Xa(t,e,i),_o(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=Va(),d=ur(i);d.tag=1,d.payload=t,n!=null&&(d.callback=n),t=pr(e,d,i),t!==null&&(Xa(t,e,i),_o(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Va(),i=ur(n);i.tag=2,t!=null&&(i.callback=t),t=pr(e,i,n),t!==null&&(Xa(t,e,n),_o(t,e,n))}};function zh(e,t,n,i,d,h,w){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,h,w):t.prototype&&t.prototype.isPureReactComponent?!Eo(n,i)||!Eo(d,h):!0}function Yh(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&_d.enqueueReplaceState(t,t.state,null)}function es(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=p({},n));for(var d in e)n[d]===void 0&&(n[d]=e[d])}return n}var bl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Hh(e){bl(e)}function Vh(e){console.error(e)}function Xh(e){bl(e)}function vl(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function Gh(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(d){setTimeout(function(){throw d})}}function Id(e,t,n){return n=ur(n),n.tag=3,n.payload={element:null},n.callback=function(){vl(e,t)},n}function Wh(e){return e=ur(e),e.tag=3,e}function Kh(e,t,n,i){var d=n.type.getDerivedStateFromError;if(typeof d=="function"){var h=i.value;e.payload=function(){return d(h)},e.callback=function(){Gh(t,n,i)}}var w=n.stateNode;w!==null&&typeof w.componentDidCatch=="function"&&(e.callback=function(){Gh(t,n,i),typeof d!="function"&&(wr===null?wr=new Set([this]):wr.add(this));var D=i.stack;this.componentDidCatch(i.value,{componentStack:D!==null?D:""})})}function $0(e,t,n,i,d){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&Ao(t,n,d,!0),n=tn.current,n!==null){switch(n.tag){case 13:return Tn===null?tu():n.alternate===null&&Ot===0&&(Ot=3),n.flags&=-257,n.flags|=65536,n.lanes=d,i===od?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),nu(e,i,d)),!1;case 22:return n.flags|=65536,i===od?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),nu(e,i,d)),!1}throw Error(o(435,n.tag))}return nu(e,i,d),tu(),!1}if(rt)return t=tn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=d,i!==Jc&&(e=Error(o(422),{cause:i}),To(Za(e,n)))):(i!==Jc&&(t=Error(o(423),{cause:i}),To(Za(t,n))),e=e.current.alternate,e.flags|=65536,d&=-d,e.lanes|=d,i=Za(i,n),d=Id(e.stateNode,i,d),cd(e,d),Ot!==4&&(Ot=2)),!1;var h=Error(o(520),{cause:i});if(h=Za(h,n),Ho===null?Ho=[h]:Ho.push(h),Ot!==4&&(Ot=2),t===null)return!0;i=Za(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=d&-d,n.lanes|=e,e=Id(n.stateNode,i,e),cd(n,e),!1;case 1:if(t=n.type,h=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(wr===null||!wr.has(h))))return n.flags|=65536,d&=-d,n.lanes|=d,d=Wh(d),Kh(d,e,n,i),cd(n,d),!1}n=n.return}while(n!==null);return!1}var Zh=Error(o(461)),na=!1;function ca(e,t,n,i){t.child=e===null?Uh(t,null,n,i):js(t,e.child,n,i)}function Qh(e,t,n,i,d){n=n.render;var h=t.ref;if("ref"in i){var w={};for(var D in i)D!=="ref"&&(w[D]=i[D])}else w=i;return Zr(t),i=hd(e,t,n,w,h,d),D=gd(),e!==null&&!na?(md(e,t,d),Wn(e,t,d)):(rt&&D&&Zc(t),t.flags|=1,ca(e,t,i,d),t.child)}function Jh(e,t,n,i,d){if(e===null){var h=n.type;return typeof h=="function"&&!Gc(h)&&h.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=h,eg(e,t,h,i,d)):(e=Qi(n.type,null,i,t,t.mode,d),e.ref=t.ref,e.return=t,t.child=e)}if(h=e.child,!$d(e,d)){var w=h.memoizedProps;if(n=n.compare,n=n!==null?n:Eo,n(w,i)&&e.ref===t.ref)return Wn(e,t,d)}return t.flags|=1,e=Bn(h,i),e.ref=t.ref,e.return=t,t.child=e}function eg(e,t,n,i,d){if(e!==null){var h=e.memoizedProps;if(Eo(h,i)&&e.ref===t.ref)if(na=!1,t.pendingProps=i=h,$d(e,d))(e.flags&131072)!==0&&(na=!0);else return t.lanes=e.lanes,Wn(e,t,d)}return Ld(e,t,n,i,d)}function tg(e,t,n){var i=t.pendingProps,d=i.children,h=e!==null?e.memoizedState:null;if(i.mode==="hidden"){if((t.flags&128)!==0){if(i=h!==null?h.baseLanes|n:n,e!==null){for(d=t.child=e.child,h=0;d!==null;)h=h|d.lanes|d.childLanes,d=d.sibling;t.childLanes=h&~i}else t.childLanes=0,t.child=null;return ag(e,t,i,n)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&nl(t,h!==null?h.cachePool:null),h!==null?eh(t,h):ud(),Bh(t);else return t.lanes=t.childLanes=536870912,ag(e,t,h!==null?h.baseLanes|n:n,n)}else h!==null?(nl(t,h.cachePool),eh(t,h),gr(),t.memoizedState=null):(e!==null&&nl(t,null),ud(),gr());return ca(e,t,d,n),t.child}function ag(e,t,n,i){var d=sd();return d=d===null?null:{parent:Wt._currentValue,pool:d},t.memoizedState={baseLanes:n,cachePool:d},e!==null&&nl(t,null),ud(),Bh(t),e!==null&&Ao(e,t,i,!0),null}function El(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(o(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Ld(e,t,n,i,d){return Zr(t),n=hd(e,t,n,i,void 0,d),i=gd(),e!==null&&!na?(md(e,t,d),Wn(e,t,d)):(rt&&i&&Zc(t),t.flags|=1,ca(e,t,n,d),t.child)}function ng(e,t,n,i,d,h){return Zr(t),t.updateQueue=null,n=ah(t,i,n,d),th(e),i=gd(),e!==null&&!na?(md(e,t,h),Wn(e,t,h)):(rt&&i&&Zc(t),t.flags|=1,ca(e,t,n,h),t.child)}function rg(e,t,n,i,d){if(Zr(t),t.stateNode===null){var h=Ds,w=n.contextType;typeof w=="object"&&w!==null&&(h=wa(w)),h=new n(i,h),t.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=_d,t.stateNode=h,h._reactInternals=t,h=t.stateNode,h.props=i,h.state=t.memoizedState,h.refs={},id(t),w=n.contextType,h.context=typeof w=="object"&&w!==null?wa(w):Ds,h.state=t.memoizedState,w=n.getDerivedStateFromProps,typeof w=="function"&&(Rd(t,n,w,i),h.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(w=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),w!==h.state&&_d.enqueueReplaceState(h,h.state,null),Lo(t,i,h,d),Io(),h.state=t.memoizedState),typeof h.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){h=t.stateNode;var D=t.memoizedProps,$=es(n,D);h.props=$;var W=h.context,se=n.contextType;w=Ds,typeof se=="object"&&se!==null&&(w=wa(se));var de=n.getDerivedStateFromProps;se=typeof de=="function"||typeof h.getSnapshotBeforeUpdate=="function",D=t.pendingProps!==D,se||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(D||W!==w)&&Yh(t,h,i,w),dr=!1;var Q=t.memoizedState;h.state=Q,Lo(t,i,h,d),Io(),W=t.memoizedState,D||Q!==W||dr?(typeof de=="function"&&(Rd(t,n,de,i),W=t.memoizedState),($=dr||zh(t,n,$,i,Q,W,w))?(se||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(t.flags|=4194308)):(typeof h.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=W),h.props=i,h.state=W,h.context=w,i=$):(typeof h.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{h=t.stateNode,ld(e,t),w=t.memoizedProps,se=es(n,w),h.props=se,de=t.pendingProps,Q=h.context,W=n.contextType,$=Ds,typeof W=="object"&&W!==null&&($=wa(W)),D=n.getDerivedStateFromProps,(W=typeof D=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(w!==de||Q!==$)&&Yh(t,h,i,$),dr=!1,Q=t.memoizedState,h.state=Q,Lo(t,i,h,d),Io();var J=t.memoizedState;w!==de||Q!==J||dr||e!==null&&e.dependencies!==null&&tl(e.dependencies)?(typeof D=="function"&&(Rd(t,n,D,i),J=t.memoizedState),(se=dr||zh(t,n,se,i,Q,J,$)||e!==null&&e.dependencies!==null&&tl(e.dependencies))?(W||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(i,J,$),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(i,J,$)),typeof h.componentDidUpdate=="function"&&(t.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof h.componentDidUpdate!="function"||w===e.memoizedProps&&Q===e.memoizedState||(t.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||w===e.memoizedProps&&Q===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=J),h.props=i,h.state=J,h.context=$,i=se):(typeof h.componentDidUpdate!="function"||w===e.memoizedProps&&Q===e.memoizedState||(t.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||w===e.memoizedProps&&Q===e.memoizedState||(t.flags|=1024),i=!1)}return h=i,El(e,t),i=(t.flags&128)!==0,h||i?(h=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:h.render(),t.flags|=1,e!==null&&i?(t.child=js(t,e.child,null,d),t.child=js(t,null,n,d)):ca(e,t,n,d),t.memoizedState=h.state,e=t.child):e=Wn(e,t,d),e}function sg(e,t,n,i){return So(),t.flags|=256,ca(e,t,n,i),t.child}var kd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Pd(e){return{baseLanes:e,cachePool:Vf()}}function Od(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=an),e}function og(e,t,n){var i=t.pendingProps,d=!1,h=(t.flags&128)!==0,w;if((w=h)||(w=e!==null&&e.memoizedState===null?!1:(Kt.current&2)!==0),w&&(d=!0,t.flags&=-129),w=(t.flags&32)!==0,t.flags&=-33,e===null){if(rt){if(d?hr(t):gr(),rt){var D=Pt,$;if($=D){e:{for($=D,D=Sn;$.nodeType!==8;){if(!D){D=null;break e}if($=fn($.nextSibling),$===null){D=null;break e}}D=$}D!==null?(t.memoizedState={dehydrated:D,treeContext:Vr!==null?{id:zn,overflow:Yn}:null,retryLane:536870912,hydrationErrors:null},$=Ba(18,null,null,0),$.stateNode=D,$.return=t,t.child=$,Da=t,Pt=null,$=!0):$=!1}$||Wr(t)}if(D=t.memoizedState,D!==null&&(D=D.dehydrated,D!==null))return bu(D)?t.lanes=32:t.lanes=536870912,null;Gn(t)}return D=i.children,i=i.fallback,d?(gr(),d=t.mode,D=wl({mode:"hidden",children:D},d),i=Hr(i,d,n,null),D.return=t,i.return=t,D.sibling=i,t.child=D,d=t.child,d.memoizedState=Pd(n),d.childLanes=Od(e,w,n),t.memoizedState=kd,i):(hr(t),jd(t,D))}if($=e.memoizedState,$!==null&&(D=$.dehydrated,D!==null)){if(h)t.flags&256?(hr(t),t.flags&=-257,t=qd(e,t,n)):t.memoizedState!==null?(gr(),t.child=e.child,t.flags|=128,t=null):(gr(),d=i.fallback,D=t.mode,i=wl({mode:"visible",children:i.children},D),d=Hr(d,D,n,null),d.flags|=2,i.return=t,d.return=t,i.sibling=d,t.child=i,js(t,e.child,null,n),i=t.child,i.memoizedState=Pd(n),i.childLanes=Od(e,w,n),t.memoizedState=kd,t=d);else if(hr(t),bu(D)){if(w=D.nextSibling&&D.nextSibling.dataset,w)var W=w.dgst;w=W,i=Error(o(419)),i.stack="",i.digest=w,To({value:i,source:null,stack:null}),t=qd(e,t,n)}else if(na||Ao(e,t,n,!1),w=(n&e.childLanes)!==0,na||w){if(w=yt,w!==null&&(i=n&-n,i=(i&42)!==0?1:Aa(i),i=(i&(w.suspendedLanes|n))!==0?0:i,i!==0&&i!==$.retryLane))throw $.retryLane=i,As(e,i),Xa(w,e,i),Zh;D.data==="$?"||tu(),t=qd(e,t,n)}else D.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=$.treeContext,Pt=fn(D.nextSibling),Da=t,rt=!0,Gr=null,Sn=!1,e!==null&&(Ja[en++]=zn,Ja[en++]=Yn,Ja[en++]=Vr,zn=e.id,Yn=e.overflow,Vr=t),t=jd(t,i.children),t.flags|=4096);return t}return d?(gr(),d=i.fallback,D=t.mode,$=e.child,W=$.sibling,i=Bn($,{mode:"hidden",children:i.children}),i.subtreeFlags=$.subtreeFlags&65011712,W!==null?d=Bn(W,d):(d=Hr(d,D,n,null),d.flags|=2),d.return=t,i.return=t,i.sibling=d,t.child=i,i=d,d=t.child,D=e.child.memoizedState,D===null?D=Pd(n):($=D.cachePool,$!==null?(W=Wt._currentValue,$=$.parent!==W?{parent:W,pool:W}:$):$=Vf(),D={baseLanes:D.baseLanes|n,cachePool:$}),d.memoizedState=D,d.childLanes=Od(e,w,n),t.memoizedState=kd,i):(hr(t),n=e.child,e=n.sibling,n=Bn(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(w=t.deletions,w===null?(t.deletions=[e],t.flags|=16):w.push(e)),t.child=n,t.memoizedState=null,n)}function jd(e,t){return t=wl({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function wl(e,t){return e=Ba(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function qd(e,t,n){return js(t,e.child,null,n),e=jd(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ig(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),td(e.return,t,n)}function Md(e,t,n,i,d){var h=e.memoizedState;h===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:d}:(h.isBackwards=t,h.rendering=null,h.renderingStartTime=0,h.last=i,h.tail=n,h.tailMode=d)}function lg(e,t,n){var i=t.pendingProps,d=i.revealOrder,h=i.tail;if(ca(e,t,i.children,n),i=Kt.current,(i&2)!==0)i=i&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ig(e,n,t);else if(e.tag===19)ig(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}switch(V(Kt,i),d){case"forwards":for(n=t.child,d=null;n!==null;)e=n.alternate,e!==null&&yl(e)===null&&(d=n),n=n.sibling;n=d,n===null?(d=t.child,t.child=null):(d=n.sibling,n.sibling=null),Md(t,!1,d,n,h);break;case"backwards":for(n=null,d=t.child,t.child=null;d!==null;){if(e=d.alternate,e!==null&&yl(e)===null){t.child=d;break}e=d.sibling,d.sibling=n,n=d,d=e}Md(t,!0,n,null,h);break;case"together":Md(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Wn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Er|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Ao(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(o(153));if(t.child!==null){for(e=t.child,n=Bn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Bn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function $d(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&tl(e)))}function F0(e,t,n){switch(t.tag){case 3:Re(t,t.stateNode.containerInfo),cr(t,Wt,e.memoizedState.cache),So();break;case 27:case 5:tt(t);break;case 4:Re(t,t.stateNode.containerInfo);break;case 10:cr(t,t.type,t.memoizedProps.value);break;case 13:var i=t.memoizedState;if(i!==null)return i.dehydrated!==null?(hr(t),t.flags|=128,null):(n&t.child.childLanes)!==0?og(e,t,n):(hr(t),e=Wn(e,t,n),e!==null?e.sibling:null);hr(t);break;case 19:var d=(e.flags&128)!==0;if(i=(n&t.childLanes)!==0,i||(Ao(e,t,n,!1),i=(n&t.childLanes)!==0),d){if(i)return lg(e,t,n);t.flags|=128}if(d=t.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),V(Kt,Kt.current),i)break;return null;case 22:case 23:return t.lanes=0,tg(e,t,n);case 24:cr(t,Wt,e.memoizedState.cache)}return Wn(e,t,n)}function cg(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)na=!0;else{if(!$d(e,n)&&(t.flags&128)===0)return na=!1,F0(e,t,n);na=(e.flags&131072)!==0}else na=!1,rt&&(t.flags&1048576)!==0&&$f(t,el,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var i=t.elementType,d=i._init;if(i=d(i._payload),t.type=i,typeof i=="function")Gc(i)?(e=es(i,e),t.tag=1,t=rg(null,t,i,e,n)):(t.tag=0,t=Ld(null,t,i,e,n));else{if(i!=null){if(d=i.$$typeof,d===C){t.tag=11,t=Qh(null,t,i,e,n);break e}else if(d===N){t.tag=14,t=Jh(null,t,i,e,n);break e}}throw t=Ee(i)||i,Error(o(306,t,""))}}return t;case 0:return Ld(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,d=es(i,t.pendingProps),rg(e,t,i,d,n);case 3:e:{if(Re(t,t.stateNode.containerInfo),e===null)throw Error(o(387));i=t.pendingProps;var h=t.memoizedState;d=h.element,ld(e,t),Lo(t,i,null,n);var w=t.memoizedState;if(i=w.cache,cr(t,Wt,i),i!==h.cache&&ad(t,[Wt],n,!0),Io(),i=w.element,h.isDehydrated)if(h={element:i,isDehydrated:!1,cache:w.cache},t.updateQueue.baseState=h,t.memoizedState=h,t.flags&256){t=sg(e,t,i,n);break e}else if(i!==d){d=Za(Error(o(424)),t),To(d),t=sg(e,t,i,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Pt=fn(e.firstChild),Da=t,rt=!0,Gr=null,Sn=!0,n=Uh(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(So(),i===d){t=Wn(e,t,n);break e}ca(e,t,i,n)}t=t.child}return t;case 26:return El(e,t),e===null?(n=fm(t.type,null,t.pendingProps,null))?t.memoizedState=n:rt||(n=t.type,e=t.pendingProps,i=Ol(be.current).createElement(n),i[Be]=t,i[st]=e,ua(i,n,e),St(i),t.stateNode=i):t.memoizedState=fm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return tt(t),e===null&&rt&&(i=t.stateNode=dm(t.type,t.pendingProps,be.current),Da=t,Sn=!0,d=Pt,Tr(t.type)?(vu=d,Pt=fn(i.firstChild)):Pt=d),ca(e,t,t.pendingProps.children,n),El(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&rt&&((d=i=Pt)&&(i=hE(i,t.type,t.pendingProps,Sn),i!==null?(t.stateNode=i,Da=t,Pt=fn(i.firstChild),Sn=!1,d=!0):d=!1),d||Wr(t)),tt(t),d=t.type,h=t.pendingProps,w=e!==null?e.memoizedProps:null,i=h.children,gu(d,h)?i=null:w!==null&&gu(d,w)&&(t.flags|=32),t.memoizedState!==null&&(d=hd(e,t,L0,null,null,n),ei._currentValue=d),El(e,t),ca(e,t,i,n),t.child;case 6:return e===null&&rt&&((e=n=Pt)&&(n=gE(n,t.pendingProps,Sn),n!==null?(t.stateNode=n,Da=t,Pt=null,e=!0):e=!1),e||Wr(t)),null;case 13:return og(e,t,n);case 4:return Re(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=js(t,null,i,n):ca(e,t,i,n),t.child;case 11:return Qh(e,t,t.type,t.pendingProps,n);case 7:return ca(e,t,t.pendingProps,n),t.child;case 8:return ca(e,t,t.pendingProps.children,n),t.child;case 12:return ca(e,t,t.pendingProps.children,n),t.child;case 10:return i=t.pendingProps,cr(t,t.type,i.value),ca(e,t,i.children,n),t.child;case 9:return d=t.type._context,i=t.pendingProps.children,Zr(t),d=wa(d),i=i(d),t.flags|=1,ca(e,t,i,n),t.child;case 14:return Jh(e,t,t.type,t.pendingProps,n);case 15:return eg(e,t,t.type,t.pendingProps,n);case 19:return lg(e,t,n);case 31:return i=t.pendingProps,n=t.mode,i={mode:i.mode,children:i.children},e===null?(n=wl(i,n),n.ref=t.ref,t.child=n,n.return=t,t=n):(n=Bn(e.child,i),n.ref=t.ref,t.child=n,n.return=t,t=n),t;case 22:return tg(e,t,n);case 24:return Zr(t),i=wa(Wt),e===null?(d=sd(),d===null&&(d=yt,h=nd(),d.pooledCache=h,h.refCount++,h!==null&&(d.pooledCacheLanes|=n),d=h),t.memoizedState={parent:i,cache:d},id(t),cr(t,Wt,d)):((e.lanes&n)!==0&&(ld(e,t),Lo(t,null,null,n),Io()),d=e.memoizedState,h=t.memoizedState,d.parent!==i?(d={parent:i,cache:i},t.memoizedState=d,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=d),cr(t,Wt,i)):(i=h.cache,cr(t,Wt,i),i!==d.cache&&ad(t,[Wt],n,!0))),ca(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(o(156,t.tag))}function Kn(e){e.flags|=4}function dg(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!bm(t)){if(t=tn.current,t!==null&&((Je&4194048)===Je?Tn!==null:(Je&62914560)!==Je&&(Je&536870912)===0||t!==Tn))throw Ro=od,Xf;e.flags|=8192}}function xl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?ta():536870912,e.lanes|=t,Fs|=t)}function $o(e,t){if(!rt)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function It(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var d=e.child;d!==null;)n|=d.lanes|d.childLanes,i|=d.subtreeFlags&65011712,i|=d.flags&65011712,d.return=e,d=d.sibling;else for(d=e.child;d!==null;)n|=d.lanes|d.childLanes,i|=d.subtreeFlags,i|=d.flags,d.return=e,d=d.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function U0(e,t,n){var i=t.pendingProps;switch(Qc(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return It(t),null;case 1:return It(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Vn(Wt),ut(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(xo(t)?Kn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Bf())),It(t),null;case 26:return n=t.memoizedState,e===null?(Kn(t),n!==null?(It(t),dg(t,n)):(It(t),t.flags&=-16777217)):n?n!==e.memoizedState?(Kn(t),It(t),dg(t,n)):(It(t),t.flags&=-16777217):(e.memoizedProps!==i&&Kn(t),It(t),t.flags&=-16777217),null;case 27:bt(t),n=be.current;var d=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Kn(t);else{if(!i){if(t.stateNode===null)throw Error(o(166));return It(t),null}e=ie.current,xo(t)?Ff(t):(e=dm(d,i,n),t.stateNode=e,Kn(t))}return It(t),null;case 5:if(bt(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Kn(t);else{if(!i){if(t.stateNode===null)throw Error(o(166));return It(t),null}if(e=ie.current,xo(t))Ff(t);else{switch(d=Ol(be.current),e){case 1:e=d.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=d.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=d.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=d.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=d.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof i.is=="string"?d.createElement("select",{is:i.is}):d.createElement("select"),i.multiple?e.multiple=!0:i.size&&(e.size=i.size);break;default:e=typeof i.is=="string"?d.createElement(n,{is:i.is}):d.createElement(n)}}e[Be]=t,e[st]=i;e:for(d=t.child;d!==null;){if(d.tag===5||d.tag===6)e.appendChild(d.stateNode);else if(d.tag!==4&&d.tag!==27&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;d=d.return}d.sibling.return=d.return,d=d.sibling}t.stateNode=e;e:switch(ua(e,n,i),n){case"button":case"input":case"select":case"textarea":e=!!i.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&Kn(t)}}return It(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Kn(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(o(166));if(e=be.current,xo(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,d=Da,d!==null)switch(d.tag){case 27:case 5:i=d.memoizedProps}e[Be]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||nm(e.nodeValue,n)),e||Wr(t)}else e=Ol(e).createTextNode(i),e[Be]=t,t.stateNode=e}return It(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(d=xo(t),i!==null&&i.dehydrated!==null){if(e===null){if(!d)throw Error(o(318));if(d=t.memoizedState,d=d!==null?d.dehydrated:null,!d)throw Error(o(317));d[Be]=t}else So(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;It(t),d=!1}else d=Bf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=d),d=!0;if(!d)return t.flags&256?(Gn(t),t):(Gn(t),null)}if(Gn(t),(t.flags&128)!==0)return t.lanes=n,t;if(n=i!==null,e=e!==null&&e.memoizedState!==null,n){i=t.child,d=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(d=i.alternate.memoizedState.cachePool.pool);var h=null;i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(h=i.memoizedState.cachePool.pool),h!==d&&(i.flags|=2048)}return n!==e&&n&&(t.child.flags|=8192),xl(t,t.updateQueue),It(t),null;case 4:return ut(),e===null&&du(t.stateNode.containerInfo),It(t),null;case 10:return Vn(t.type),It(t),null;case 19:if(z(Kt),d=t.memoizedState,d===null)return It(t),null;if(i=(t.flags&128)!==0,h=d.rendering,h===null)if(i)$o(d,!1);else{if(Ot!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(h=yl(e),h!==null){for(t.flags|=128,$o(d,!1),e=h.updateQueue,t.updateQueue=e,xl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Mf(n,e),n=n.sibling;return V(Kt,Kt.current&1|2),t.child}e=e.sibling}d.tail!==null&&me()>Al&&(t.flags|=128,i=!0,$o(d,!1),t.lanes=4194304)}else{if(!i)if(e=yl(h),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,xl(t,e),$o(d,!0),d.tail===null&&d.tailMode==="hidden"&&!h.alternate&&!rt)return It(t),null}else 2*me()-d.renderingStartTime>Al&&n!==536870912&&(t.flags|=128,i=!0,$o(d,!1),t.lanes=4194304);d.isBackwards?(h.sibling=t.child,t.child=h):(e=d.last,e!==null?e.sibling=h:t.child=h,d.last=h)}return d.tail!==null?(t=d.tail,d.rendering=t,d.tail=t.sibling,d.renderingStartTime=me(),t.sibling=null,e=Kt.current,V(Kt,i?e&1|2:e&1),t):(It(t),null);case 22:case 23:return Gn(t),pd(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(It(t),t.subtreeFlags&6&&(t.flags|=8192)):It(t),n=t.updateQueue,n!==null&&xl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&z(Qr),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Vn(Wt),It(t),null;case 25:return null;case 30:return null}throw Error(o(156,t.tag))}function B0(e,t){switch(Qc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Vn(Wt),ut(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return bt(t),null;case 13:if(Gn(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(o(340));So()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return z(Kt),null;case 4:return ut(),null;case 10:return Vn(t.type),null;case 22:case 23:return Gn(t),pd(),e!==null&&z(Qr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Vn(Wt),null;case 25:return null;default:return null}}function ug(e,t){switch(Qc(t),t.tag){case 3:Vn(Wt),ut();break;case 26:case 27:case 5:bt(t);break;case 4:ut();break;case 13:Gn(t);break;case 19:z(Kt);break;case 10:Vn(t.type);break;case 22:case 23:Gn(t),pd(),e!==null&&z(Qr);break;case 24:Vn(Wt)}}function Fo(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var d=i.next;n=d;do{if((n.tag&e)===e){i=void 0;var h=n.create,w=n.inst;i=h(),w.destroy=i}n=n.next}while(n!==d)}}catch(D){mt(t,t.return,D)}}function mr(e,t,n){try{var i=t.updateQueue,d=i!==null?i.lastEffect:null;if(d!==null){var h=d.next;i=h;do{if((i.tag&e)===e){var w=i.inst,D=w.destroy;if(D!==void 0){w.destroy=void 0,d=t;var $=n,W=D;try{W()}catch(se){mt(d,$,se)}}}i=i.next}while(i!==h)}}catch(se){mt(t,t.return,se)}}function pg(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Jf(t,n)}catch(i){mt(e,e.return,i)}}}function fg(e,t,n){n.props=es(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){mt(e,t,i)}}function Uo(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(d){mt(e,t,d)}}function An(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(d){mt(e,t,d)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(d){mt(e,t,d)}else n.current=null}function hg(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(d){mt(e,e.return,d)}}function Fd(e,t,n){try{var i=e.stateNode;cE(i,e.type,n,t),i[st]=t}catch(d){mt(e,e.return,d)}}function gg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Tr(e.type)||e.tag===4}function Ud(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||gg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Tr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Bd(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Pl));else if(i!==4&&(i===27&&Tr(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Bd(e,t,n),e=e.sibling;e!==null;)Bd(e,t,n),e=e.sibling}function Sl(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(i!==4&&(i===27&&Tr(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Sl(e,t,n),e=e.sibling;e!==null;)Sl(e,t,n),e=e.sibling}function mg(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,d=t.attributes;d.length;)t.removeAttributeNode(d[0]);ua(t,i,n),t[Be]=e,t[st]=n}catch(h){mt(e,e.return,h)}}var Zn=!1,$t=!1,zd=!1,yg=typeof WeakSet=="function"?WeakSet:Set,ra=null;function z0(e,t){if(e=e.containerInfo,fu=Ul,e=Cf(e),Uc(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var d=i.anchorOffset,h=i.focusNode;i=i.focusOffset;try{n.nodeType,h.nodeType}catch{n=null;break e}var w=0,D=-1,$=-1,W=0,se=0,de=e,Q=null;t:for(;;){for(var J;de!==n||d!==0&&de.nodeType!==3||(D=w+d),de!==h||i!==0&&de.nodeType!==3||($=w+i),de.nodeType===3&&(w+=de.nodeValue.length),(J=de.firstChild)!==null;)Q=de,de=J;for(;;){if(de===e)break t;if(Q===n&&++W===d&&(D=w),Q===h&&++se===i&&($=w),(J=de.nextSibling)!==null)break;de=Q,Q=de.parentNode}de=J}n=D===-1||$===-1?null:{start:D,end:$}}else n=null}n=n||{start:0,end:0}}else n=null;for(hu={focusedElem:e,selectionRange:n},Ul=!1,ra=t;ra!==null;)if(t=ra,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,ra=e;else for(;ra!==null;){switch(t=ra,h=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&h!==null){e=void 0,n=t,d=h.memoizedProps,h=h.memoizedState,i=n.stateNode;try{var ke=es(n.type,d,n.elementType===n.type);e=i.getSnapshotBeforeUpdate(ke,h),i.__reactInternalSnapshotBeforeUpdate=e}catch(Ie){mt(n,n.return,Ie)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)yu(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":yu(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(o(163))}if(e=t.sibling,e!==null){e.return=t.return,ra=e;break}ra=t.return}}function bg(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:yr(e,n),i&4&&Fo(5,n);break;case 1:if(yr(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(w){mt(n,n.return,w)}else{var d=es(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(d,t,e.__reactInternalSnapshotBeforeUpdate)}catch(w){mt(n,n.return,w)}}i&64&&pg(n),i&512&&Uo(n,n.return);break;case 3:if(yr(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Jf(e,t)}catch(w){mt(n,n.return,w)}}break;case 27:t===null&&i&4&&mg(n);case 26:case 5:yr(e,n),t===null&&i&4&&hg(n),i&512&&Uo(n,n.return);break;case 12:yr(e,n);break;case 13:yr(e,n),i&4&&wg(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Q0.bind(null,n),mE(e,n))));break;case 22:if(i=n.memoizedState!==null||Zn,!i){t=t!==null&&t.memoizedState!==null||$t,d=Zn;var h=$t;Zn=i,($t=t)&&!h?br(e,n,(n.subtreeFlags&8772)!==0):yr(e,n),Zn=d,$t=h}break;case 30:break;default:yr(e,n)}}function vg(e){var t=e.alternate;t!==null&&(e.alternate=null,vg(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&$r(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var At=null,Pa=!1;function Qn(e,t,n){for(n=n.child;n!==null;)Eg(e,t,n),n=n.sibling}function Eg(e,t,n){if(xe&&typeof xe.onCommitFiberUnmount=="function")try{xe.onCommitFiberUnmount(vt,n)}catch{}switch(n.tag){case 26:$t||An(n,t),Qn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:$t||An(n,t);var i=At,d=Pa;Tr(n.type)&&(At=n.stateNode,Pa=!1),Qn(e,t,n),Ko(n.stateNode),At=i,Pa=d;break;case 5:$t||An(n,t);case 6:if(i=At,d=Pa,At=null,Qn(e,t,n),At=i,Pa=d,At!==null)if(Pa)try{(At.nodeType===9?At.body:At.nodeName==="HTML"?At.ownerDocument.body:At).removeChild(n.stateNode)}catch(h){mt(n,t,h)}else try{At.removeChild(n.stateNode)}catch(h){mt(n,t,h)}break;case 18:At!==null&&(Pa?(e=At,lm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),ri(e)):lm(At,n.stateNode));break;case 4:i=At,d=Pa,At=n.stateNode.containerInfo,Pa=!0,Qn(e,t,n),At=i,Pa=d;break;case 0:case 11:case 14:case 15:$t||mr(2,n,t),$t||mr(4,n,t),Qn(e,t,n);break;case 1:$t||(An(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&fg(n,t,i)),Qn(e,t,n);break;case 21:Qn(e,t,n);break;case 22:$t=(i=$t)||n.memoizedState!==null,Qn(e,t,n),$t=i;break;default:Qn(e,t,n)}}function wg(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ri(e)}catch(n){mt(t,t.return,n)}}function Y0(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new yg),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new yg),t;default:throw Error(o(435,e.tag))}}function Yd(e,t){var n=Y0(e);t.forEach(function(i){var d=J0.bind(null,e,i);n.has(i)||(n.add(i),i.then(d,d))})}function za(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var d=n[i],h=e,w=t,D=w;e:for(;D!==null;){switch(D.tag){case 27:if(Tr(D.type)){At=D.stateNode,Pa=!1;break e}break;case 5:At=D.stateNode,Pa=!1;break e;case 3:case 4:At=D.stateNode.containerInfo,Pa=!0;break e}D=D.return}if(At===null)throw Error(o(160));Eg(h,w,d),At=null,Pa=!1,h=d.alternate,h!==null&&(h.return=null),d.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)xg(t,e),t=t.sibling}var pn=null;function xg(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:za(t,e),Ya(e),i&4&&(mr(3,e,e.return),Fo(3,e),mr(5,e,e.return));break;case 1:za(t,e),Ya(e),i&512&&($t||n===null||An(n,n.return)),i&64&&Zn&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var d=pn;if(za(t,e),Ya(e),i&512&&($t||n===null||An(n,n.return)),i&4){var h=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){e:{i=e.type,n=e.memoizedProps,d=d.ownerDocument||d;t:switch(i){case"title":h=d.getElementsByTagName("title")[0],(!h||h[qn]||h[Be]||h.namespaceURI==="http://www.w3.org/2000/svg"||h.hasAttribute("itemprop"))&&(h=d.createElement(i),d.head.insertBefore(h,d.querySelector("head > title"))),ua(h,i,n),h[Be]=e,St(h),i=h;break e;case"link":var w=mm("link","href",d).get(i+(n.href||""));if(w){for(var D=0;D<w.length;D++)if(h=w[D],h.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&h.getAttribute("rel")===(n.rel==null?null:n.rel)&&h.getAttribute("title")===(n.title==null?null:n.title)&&h.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){w.splice(D,1);break t}}h=d.createElement(i),ua(h,i,n),d.head.appendChild(h);break;case"meta":if(w=mm("meta","content",d).get(i+(n.content||""))){for(D=0;D<w.length;D++)if(h=w[D],h.getAttribute("content")===(n.content==null?null:""+n.content)&&h.getAttribute("name")===(n.name==null?null:n.name)&&h.getAttribute("property")===(n.property==null?null:n.property)&&h.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&h.getAttribute("charset")===(n.charSet==null?null:n.charSet)){w.splice(D,1);break t}}h=d.createElement(i),ua(h,i,n),d.head.appendChild(h);break;default:throw Error(o(468,i))}h[Be]=e,St(h),i=h}e.stateNode=i}else ym(d,e.type,e.stateNode);else e.stateNode=gm(d,i,e.memoizedProps);else h!==i?(h===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):h.count--,i===null?ym(d,e.type,e.stateNode):gm(d,i,e.memoizedProps)):i===null&&e.stateNode!==null&&Fd(e,e.memoizedProps,n.memoizedProps)}break;case 27:za(t,e),Ya(e),i&512&&($t||n===null||An(n,n.return)),n!==null&&i&4&&Fd(e,e.memoizedProps,n.memoizedProps);break;case 5:if(za(t,e),Ya(e),i&512&&($t||n===null||An(n,n.return)),e.flags&32){d=e.stateNode;try{pt(d,"")}catch(J){mt(e,e.return,J)}}i&4&&e.stateNode!=null&&(d=e.memoizedProps,Fd(e,d,n!==null?n.memoizedProps:d)),i&1024&&(zd=!0);break;case 6:if(za(t,e),Ya(e),i&4){if(e.stateNode===null)throw Error(o(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(J){mt(e,e.return,J)}}break;case 3:if(Ml=null,d=pn,pn=jl(t.containerInfo),za(t,e),pn=d,Ya(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ri(t.containerInfo)}catch(J){mt(e,e.return,J)}zd&&(zd=!1,Sg(e));break;case 4:i=pn,pn=jl(e.stateNode.containerInfo),za(t,e),Ya(e),pn=i;break;case 12:za(t,e),Ya(e);break;case 13:za(t,e),Ya(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Kd=me()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Yd(e,i)));break;case 22:d=e.memoizedState!==null;var $=n!==null&&n.memoizedState!==null,W=Zn,se=$t;if(Zn=W||d,$t=se||$,za(t,e),$t=se,Zn=W,Ya(e),i&8192)e:for(t=e.stateNode,t._visibility=d?t._visibility&-2:t._visibility|1,d&&(n===null||$||Zn||$t||ts(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){$=n=t;try{if(h=$.stateNode,d)w=h.style,typeof w.setProperty=="function"?w.setProperty("display","none","important"):w.display="none";else{D=$.stateNode;var de=$.memoizedProps.style,Q=de!=null&&de.hasOwnProperty("display")?de.display:null;D.style.display=Q==null||typeof Q=="boolean"?"":(""+Q).trim()}}catch(J){mt($,$.return,J)}}}else if(t.tag===6){if(n===null){$=t;try{$.stateNode.nodeValue=d?"":$.memoizedProps}catch(J){mt($,$.return,J)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Yd(e,n))));break;case 19:za(t,e),Ya(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Yd(e,i)));break;case 30:break;case 21:break;default:za(t,e),Ya(e)}}function Ya(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(gg(i)){n=i;break}i=i.return}if(n==null)throw Error(o(160));switch(n.tag){case 27:var d=n.stateNode,h=Ud(e);Sl(e,h,d);break;case 5:var w=n.stateNode;n.flags&32&&(pt(w,""),n.flags&=-33);var D=Ud(e);Sl(e,D,w);break;case 3:case 4:var $=n.stateNode.containerInfo,W=Ud(e);Bd(e,W,$);break;default:throw Error(o(161))}}catch(se){mt(e,e.return,se)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Sg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Sg(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function yr(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)bg(e,t.alternate,t),t=t.sibling}function ts(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:mr(4,t,t.return),ts(t);break;case 1:An(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&fg(t,t.return,n),ts(t);break;case 27:Ko(t.stateNode);case 26:case 5:An(t,t.return),ts(t);break;case 22:t.memoizedState===null&&ts(t);break;case 30:ts(t);break;default:ts(t)}e=e.sibling}}function br(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var i=t.alternate,d=e,h=t,w=h.flags;switch(h.tag){case 0:case 11:case 15:br(d,h,n),Fo(4,h);break;case 1:if(br(d,h,n),i=h,d=i.stateNode,typeof d.componentDidMount=="function")try{d.componentDidMount()}catch(W){mt(i,i.return,W)}if(i=h,d=i.updateQueue,d!==null){var D=i.stateNode;try{var $=d.shared.hiddenCallbacks;if($!==null)for(d.shared.hiddenCallbacks=null,d=0;d<$.length;d++)Qf($[d],D)}catch(W){mt(i,i.return,W)}}n&&w&64&&pg(h),Uo(h,h.return);break;case 27:mg(h);case 26:case 5:br(d,h,n),n&&i===null&&w&4&&hg(h),Uo(h,h.return);break;case 12:br(d,h,n);break;case 13:br(d,h,n),n&&w&4&&wg(d,h);break;case 22:h.memoizedState===null&&br(d,h,n),Uo(h,h.return);break;case 30:break;default:br(d,h,n)}t=t.sibling}}function Hd(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Do(n))}function Vd(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Do(e))}function Dn(e,t,n,i){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Tg(e,t,n,i),t=t.sibling}function Tg(e,t,n,i){var d=t.flags;switch(t.tag){case 0:case 11:case 15:Dn(e,t,n,i),d&2048&&Fo(9,t);break;case 1:Dn(e,t,n,i);break;case 3:Dn(e,t,n,i),d&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Do(e)));break;case 12:if(d&2048){Dn(e,t,n,i),e=t.stateNode;try{var h=t.memoizedProps,w=h.id,D=h.onPostCommit;typeof D=="function"&&D(w,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch($){mt(t,t.return,$)}}else Dn(e,t,n,i);break;case 13:Dn(e,t,n,i);break;case 23:break;case 22:h=t.stateNode,w=t.alternate,t.memoizedState!==null?h._visibility&2?Dn(e,t,n,i):Bo(e,t):h._visibility&2?Dn(e,t,n,i):(h._visibility|=2,qs(e,t,n,i,(t.subtreeFlags&10256)!==0)),d&2048&&Hd(w,t);break;case 24:Dn(e,t,n,i),d&2048&&Vd(t.alternate,t);break;default:Dn(e,t,n,i)}}function qs(e,t,n,i,d){for(d=d&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var h=e,w=t,D=n,$=i,W=w.flags;switch(w.tag){case 0:case 11:case 15:qs(h,w,D,$,d),Fo(8,w);break;case 23:break;case 22:var se=w.stateNode;w.memoizedState!==null?se._visibility&2?qs(h,w,D,$,d):Bo(h,w):(se._visibility|=2,qs(h,w,D,$,d)),d&&W&2048&&Hd(w.alternate,w);break;case 24:qs(h,w,D,$,d),d&&W&2048&&Vd(w.alternate,w);break;default:qs(h,w,D,$,d)}t=t.sibling}}function Bo(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,d=i.flags;switch(i.tag){case 22:Bo(n,i),d&2048&&Hd(i.alternate,i);break;case 24:Bo(n,i),d&2048&&Vd(i.alternate,i);break;default:Bo(n,i)}t=t.sibling}}var zo=8192;function Ms(e){if(e.subtreeFlags&zo)for(e=e.child;e!==null;)Ag(e),e=e.sibling}function Ag(e){switch(e.tag){case 26:Ms(e),e.flags&zo&&e.memoizedState!==null&&RE(pn,e.memoizedState,e.memoizedProps);break;case 5:Ms(e);break;case 3:case 4:var t=pn;pn=jl(e.stateNode.containerInfo),Ms(e),pn=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=zo,zo=16777216,Ms(e),zo=t):Ms(e));break;default:Ms(e)}}function Dg(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Yo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];ra=i,Cg(i,e)}Dg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ng(e),e=e.sibling}function Ng(e){switch(e.tag){case 0:case 11:case 15:Yo(e),e.flags&2048&&mr(9,e,e.return);break;case 3:Yo(e);break;case 12:Yo(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Tl(e)):Yo(e);break;default:Yo(e)}}function Tl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];ra=i,Cg(i,e)}Dg(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:mr(8,t,t.return),Tl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Tl(t));break;default:Tl(t)}e=e.sibling}}function Cg(e,t){for(;ra!==null;){var n=ra;switch(n.tag){case 0:case 11:case 15:mr(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Do(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,ra=i;else e:for(n=e;ra!==null;){i=ra;var d=i.sibling,h=i.return;if(vg(i),i===n){ra=null;break e}if(d!==null){d.return=h,ra=d;break e}ra=h}}}var H0={getCacheForType:function(e){var t=wa(Wt),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n}},V0=typeof WeakMap=="function"?WeakMap:Map,lt=0,yt=null,Ve=null,Je=0,ct=0,Ha=null,vr=!1,$s=!1,Xd=!1,Jn=0,Ot=0,Er=0,as=0,Gd=0,an=0,Fs=0,Ho=null,Oa=null,Wd=!1,Kd=0,Al=1/0,Dl=null,wr=null,da=0,xr=null,Us=null,Bs=0,Zd=0,Qd=null,Rg=null,Vo=0,Jd=null;function Va(){if((lt&2)!==0&&Je!==0)return Je&-Je;if(F.T!==null){var e=Rs;return e!==0?e:ou()}return vn()}function _g(){an===0&&(an=(Je&536870912)===0||rt?Ka():536870912);var e=tn.current;return e!==null&&(e.flags|=32),an}function Xa(e,t,n){(e===yt&&(ct===2||ct===9)||e.cancelPendingCommit!==null)&&(zs(e,0),Sr(e,Je,an,!1)),_a(e,n),((lt&2)===0||e!==yt)&&(e===yt&&((lt&2)===0&&(as|=n),Ot===4&&Sr(e,Je,an,!1)),Nn(e))}function Ig(e,t,n){if((lt&6)!==0)throw Error(o(327));var i=!n&&(t&124)===0&&(t&e.expiredLanes)===0||Fe(e,t),d=i?W0(e,t):au(e,t,!0),h=i;do{if(d===0){$s&&!i&&Sr(e,t,0,!1);break}else{if(n=e.current.alternate,h&&!X0(n)){d=au(e,t,!1),h=!1;continue}if(d===2){if(h=t,e.errorRecoveryDisabledLanes&h)var w=0;else w=e.pendingLanes&-536870913,w=w!==0?w:w&536870912?536870912:0;if(w!==0){t=w;e:{var D=e;d=Ho;var $=D.current.memoizedState.isDehydrated;if($&&(zs(D,w).flags|=256),w=au(D,w,!1),w!==2){if(Xd&&!$){D.errorRecoveryDisabledLanes|=h,as|=h,d=4;break e}h=Oa,Oa=d,h!==null&&(Oa===null?Oa=h:Oa.push.apply(Oa,h))}d=w}if(h=!1,d!==2)continue}}if(d===1){zs(e,0),Sr(e,t,0,!0);break}e:{switch(i=e,h=d,h){case 0:case 1:throw Error(o(345));case 4:if((t&4194048)!==t)break;case 6:Sr(i,t,an,!vr);break e;case 2:Oa=null;break;case 3:case 5:break;default:throw Error(o(329))}if((t&62914560)===t&&(d=Kd+300-me(),10<d)){if(Sr(i,t,an,!vr),Lt(i,0,!0)!==0)break e;i.timeoutHandle=om(Lg.bind(null,i,n,Oa,Dl,Wd,t,an,as,Fs,vr,h,2,-0,0),d);break e}Lg(i,n,Oa,Dl,Wd,t,an,as,Fs,vr,h,0,-0,0)}}break}while(!0);Nn(e)}function Lg(e,t,n,i,d,h,w,D,$,W,se,de,Q,J){if(e.timeoutHandle=-1,de=t.subtreeFlags,(de&8192||(de&16785408)===16785408)&&(Jo={stylesheets:null,count:0,unsuspend:CE},Ag(t),de=_E(),de!==null)){e.cancelPendingCommit=de($g.bind(null,e,t,h,n,i,d,w,D,$,se,1,Q,J)),Sr(e,h,w,!W);return}$g(e,t,h,n,i,d,w,D,$)}function X0(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var d=n[i],h=d.getSnapshot;d=d.value;try{if(!Ua(h(),d))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Sr(e,t,n,i){t&=~Gd,t&=~as,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var d=t;0<d;){var h=31-Qe(d),w=1<<h;i[h]=-1,d&=~w}n!==0&&xt(e,n,t)}function Nl(){return(lt&6)===0?(Xo(0),!1):!0}function eu(){if(Ve!==null){if(ct===0)var e=Ve.return;else e=Ve,Hn=Kr=null,yd(e),Os=null,qo=0,e=Ve;for(;e!==null;)ug(e.alternate,e),e=e.return;Ve=null}}function zs(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,uE(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),eu(),yt=e,Ve=n=Bn(e.current,null),Je=t,ct=0,Ha=null,vr=!1,$s=Fe(e,t),Xd=!1,Fs=an=Gd=as=Er=Ot=0,Oa=Ho=null,Wd=!1,(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var d=31-Qe(i),h=1<<d;t|=e[d],i&=~h}return Jn=t,Wi(),n}function kg(e,t){ze=null,F.H=hl,t===Co||t===rl?(t=Kf(),ct=3):t===Xf?(t=Kf(),ct=4):ct=t===Zh?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Ha=t,Ve===null&&(Ot=1,vl(e,Za(t,e.current)))}function Pg(){var e=F.H;return F.H=hl,e===null?hl:e}function Og(){var e=F.A;return F.A=H0,e}function tu(){Ot=4,vr||(Je&4194048)!==Je&&tn.current!==null||($s=!0),(Er&134217727)===0&&(as&134217727)===0||yt===null||Sr(yt,Je,an,!1)}function au(e,t,n){var i=lt;lt|=2;var d=Pg(),h=Og();(yt!==e||Je!==t)&&(Dl=null,zs(e,t)),t=!1;var w=Ot;e:do try{if(ct!==0&&Ve!==null){var D=Ve,$=Ha;switch(ct){case 8:eu(),w=6;break e;case 3:case 2:case 9:case 6:tn.current===null&&(t=!0);var W=ct;if(ct=0,Ha=null,Ys(e,D,$,W),n&&$s){w=0;break e}break;default:W=ct,ct=0,Ha=null,Ys(e,D,$,W)}}G0(),w=Ot;break}catch(se){kg(e,se)}while(!0);return t&&e.shellSuspendCounter++,Hn=Kr=null,lt=i,F.H=d,F.A=h,Ve===null&&(yt=null,Je=0,Wi()),w}function G0(){for(;Ve!==null;)jg(Ve)}function W0(e,t){var n=lt;lt|=2;var i=Pg(),d=Og();yt!==e||Je!==t?(Dl=null,Al=me()+500,zs(e,t)):$s=Fe(e,t);e:do try{if(ct!==0&&Ve!==null){t=Ve;var h=Ha;t:switch(ct){case 1:ct=0,Ha=null,Ys(e,t,h,1);break;case 2:case 9:if(Gf(h)){ct=0,Ha=null,qg(t);break}t=function(){ct!==2&&ct!==9||yt!==e||(ct=7),Nn(e)},h.then(t,t);break e;case 3:ct=7;break e;case 4:ct=5;break e;case 7:Gf(h)?(ct=0,Ha=null,qg(t)):(ct=0,Ha=null,Ys(e,t,h,7));break;case 5:var w=null;switch(Ve.tag){case 26:w=Ve.memoizedState;case 5:case 27:var D=Ve;if(!w||bm(w)){ct=0,Ha=null;var $=D.sibling;if($!==null)Ve=$;else{var W=D.return;W!==null?(Ve=W,Cl(W)):Ve=null}break t}}ct=0,Ha=null,Ys(e,t,h,5);break;case 6:ct=0,Ha=null,Ys(e,t,h,6);break;case 8:eu(),Ot=6;break e;default:throw Error(o(462))}}K0();break}catch(se){kg(e,se)}while(!0);return Hn=Kr=null,F.H=i,F.A=d,lt=n,Ve!==null?0:(yt=null,Je=0,Wi(),Ot)}function K0(){for(;Ve!==null&&!U();)jg(Ve)}function jg(e){var t=cg(e.alternate,e,Jn);e.memoizedProps=e.pendingProps,t===null?Cl(e):Ve=t}function qg(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=ng(n,t,t.pendingProps,t.type,void 0,Je);break;case 11:t=ng(n,t,t.pendingProps,t.type.render,t.ref,Je);break;case 5:yd(t);default:ug(n,t),t=Ve=Mf(t,Jn),t=cg(n,t,Jn)}e.memoizedProps=e.pendingProps,t===null?Cl(e):Ve=t}function Ys(e,t,n,i){Hn=Kr=null,yd(t),Os=null,qo=0;var d=t.return;try{if($0(e,d,t,n,Je)){Ot=1,vl(e,Za(n,e.current)),Ve=null;return}}catch(h){if(d!==null)throw Ve=d,h;Ot=1,vl(e,Za(n,e.current)),Ve=null;return}t.flags&32768?(rt||i===1?e=!0:$s||(Je&536870912)!==0?e=!1:(vr=e=!0,(i===2||i===9||i===3||i===6)&&(i=tn.current,i!==null&&i.tag===13&&(i.flags|=16384))),Mg(t,e)):Cl(t)}function Cl(e){var t=e;do{if((t.flags&32768)!==0){Mg(t,vr);return}e=t.return;var n=U0(t.alternate,t,Jn);if(n!==null){Ve=n;return}if(t=t.sibling,t!==null){Ve=t;return}Ve=t=e}while(t!==null);Ot===0&&(Ot=5)}function Mg(e,t){do{var n=B0(e.alternate,e);if(n!==null){n.flags&=32767,Ve=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Ve=e;return}Ve=e=n}while(e!==null);Ot=6,Ve=null}function $g(e,t,n,i,d,h,w,D,$){e.cancelPendingCommit=null;do Rl();while(da!==0);if((lt&6)!==0)throw Error(o(327));if(t!==null){if(t===e.current)throw Error(o(177));if(h=t.lanes|t.childLanes,h|=Vc,Ct(e,n,h,w,D,$),e===yt&&(Ve=yt=null,Je=0),Us=t,xr=e,Bs=n,Zd=h,Qd=d,Rg=i,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,eE(ve,function(){return Yg(),null})):(e.callbackNode=null,e.callbackPriority=0),i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=F.T,F.T=null,d=K.p,K.p=2,w=lt,lt|=4;try{z0(e,t,n)}finally{lt=w,K.p=d,F.T=i}}da=1,Fg(),Ug(),Bg()}}function Fg(){if(da===1){da=0;var e=xr,t=Us,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=F.T,F.T=null;var i=K.p;K.p=2;var d=lt;lt|=4;try{xg(t,e);var h=hu,w=Cf(e.containerInfo),D=h.focusedElem,$=h.selectionRange;if(w!==D&&D&&D.ownerDocument&&Nf(D.ownerDocument.documentElement,D)){if($!==null&&Uc(D)){var W=$.start,se=$.end;if(se===void 0&&(se=W),"selectionStart"in D)D.selectionStart=W,D.selectionEnd=Math.min(se,D.value.length);else{var de=D.ownerDocument||document,Q=de&&de.defaultView||window;if(Q.getSelection){var J=Q.getSelection(),ke=D.textContent.length,Ie=Math.min($.start,ke),gt=$.end===void 0?Ie:Math.min($.end,ke);!J.extend&&Ie>gt&&(w=gt,gt=Ie,Ie=w);var H=Df(D,Ie),B=Df(D,gt);if(H&&B&&(J.rangeCount!==1||J.anchorNode!==H.node||J.anchorOffset!==H.offset||J.focusNode!==B.node||J.focusOffset!==B.offset)){var X=de.createRange();X.setStart(H.node,H.offset),J.removeAllRanges(),Ie>gt?(J.addRange(X),J.extend(B.node,B.offset)):(X.setEnd(B.node,B.offset),J.addRange(X))}}}}for(de=[],J=D;J=J.parentNode;)J.nodeType===1&&de.push({element:J,left:J.scrollLeft,top:J.scrollTop});for(typeof D.focus=="function"&&D.focus(),D=0;D<de.length;D++){var le=de[D];le.element.scrollLeft=le.left,le.element.scrollTop=le.top}}Ul=!!fu,hu=fu=null}finally{lt=d,K.p=i,F.T=n}}e.current=t,da=2}}function Ug(){if(da===2){da=0;var e=xr,t=Us,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=F.T,F.T=null;var i=K.p;K.p=2;var d=lt;lt|=4;try{bg(e,t.alternate,t)}finally{lt=d,K.p=i,F.T=n}}da=3}}function Bg(){if(da===4||da===3){da=0,fe();var e=xr,t=Us,n=Bs,i=Rg;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?da=5:(da=0,Us=xr=null,zg(e,e.pendingLanes));var d=e.pendingLanes;if(d===0&&(wr=null),je(n),t=t.stateNode,xe&&typeof xe.onCommitFiberRoot=="function")try{xe.onCommitFiberRoot(vt,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=F.T,d=K.p,K.p=2,F.T=null;try{for(var h=e.onRecoverableError,w=0;w<i.length;w++){var D=i[w];h(D.value,{componentStack:D.stack})}}finally{F.T=t,K.p=d}}(Bs&3)!==0&&Rl(),Nn(e),d=e.pendingLanes,(n&4194090)!==0&&(d&42)!==0?e===Jd?Vo++:(Vo=0,Jd=e):Vo=0,Xo(0)}}function zg(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Do(t)))}function Rl(e){return Fg(),Ug(),Bg(),Yg()}function Yg(){if(da!==5)return!1;var e=xr,t=Zd;Zd=0;var n=je(Bs),i=F.T,d=K.p;try{K.p=32>n?32:n,F.T=null,n=Qd,Qd=null;var h=xr,w=Bs;if(da=0,Us=xr=null,Bs=0,(lt&6)!==0)throw Error(o(331));var D=lt;if(lt|=4,Ng(h.current),Tg(h,h.current,w,n),lt=D,Xo(0,!1),xe&&typeof xe.onPostCommitFiberRoot=="function")try{xe.onPostCommitFiberRoot(vt,h)}catch{}return!0}finally{K.p=d,F.T=i,zg(e,t)}}function Hg(e,t,n){t=Za(n,t),t=Id(e.stateNode,t,2),e=pr(e,t,2),e!==null&&(_a(e,2),Nn(e))}function mt(e,t,n){if(e.tag===3)Hg(e,e,n);else for(;t!==null;){if(t.tag===3){Hg(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(wr===null||!wr.has(i))){e=Za(n,e),n=Wh(2),i=pr(t,n,2),i!==null&&(Kh(n,i,t,e),_a(i,2),Nn(i));break}}t=t.return}}function nu(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new V0;var d=new Set;i.set(t,d)}else d=i.get(t),d===void 0&&(d=new Set,i.set(t,d));d.has(n)||(Xd=!0,d.add(n),e=Z0.bind(null,e,t,n),t.then(e,e))}function Z0(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,yt===e&&(Je&n)===n&&(Ot===4||Ot===3&&(Je&62914560)===Je&&300>me()-Kd?(lt&2)===0&&zs(e,0):Gd|=n,Fs===Je&&(Fs=0)),Nn(e)}function Vg(e,t){t===0&&(t=ta()),e=As(e,t),e!==null&&(_a(e,t),Nn(e))}function Q0(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Vg(e,n)}function J0(e,t){var n=0;switch(e.tag){case 13:var i=e.stateNode,d=e.memoizedState;d!==null&&(n=d.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(o(314))}i!==null&&i.delete(t),Vg(e,n)}function eE(e,t){return qt(e,t)}var _l=null,Hs=null,ru=!1,Il=!1,su=!1,ns=0;function Nn(e){e!==Hs&&e.next===null&&(Hs===null?_l=Hs=e:Hs=Hs.next=e),Il=!0,ru||(ru=!0,aE())}function Xo(e,t){if(!su&&Il){su=!0;do for(var n=!1,i=_l;i!==null;){if(e!==0){var d=i.pendingLanes;if(d===0)var h=0;else{var w=i.suspendedLanes,D=i.pingedLanes;h=(1<<31-Qe(42|e)+1)-1,h&=d&~(w&~D),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(n=!0,Kg(i,h))}else h=Je,h=Lt(i,i===yt?h:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(h&3)===0||Fe(i,h)||(n=!0,Kg(i,h));i=i.next}while(n);su=!1}}function tE(){Xg()}function Xg(){Il=ru=!1;var e=0;ns!==0&&(dE()&&(e=ns),ns=0);for(var t=me(),n=null,i=_l;i!==null;){var d=i.next,h=Gg(i,t);h===0?(i.next=null,n===null?_l=d:n.next=d,d===null&&(Hs=n)):(n=i,(e!==0||(h&3)!==0)&&(Il=!0)),i=d}Xo(e)}function Gg(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,d=e.expirationTimes,h=e.pendingLanes&-62914561;0<h;){var w=31-Qe(h),D=1<<w,$=d[w];$===-1?((D&n)===0||(D&i)!==0)&&(d[w]=qa(D,t)):$<=t&&(e.expiredLanes|=D),h&=~D}if(t=yt,n=Je,n=Lt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(ct===2||ct===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Gt(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Fe(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Gt(i),je(n)){case 2:case 8:n=Ae;break;case 32:n=ve;break;case 268435456:n=qe;break;default:n=ve}return i=Wg.bind(null,e),n=qt(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Gt(i),e.callbackPriority=2,e.callbackNode=null,2}function Wg(e,t){if(da!==0&&da!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Rl()&&e.callbackNode!==n)return null;var i=Je;return i=Lt(e,e===yt?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(Ig(e,i,t),Gg(e,me()),e.callbackNode!=null&&e.callbackNode===n?Wg.bind(null,e):null)}function Kg(e,t){if(Rl())return null;Ig(e,t,!0)}function aE(){pE(function(){(lt&6)!==0?qt(he,tE):Xg()})}function ou(){return ns===0&&(ns=Ka()),ns}function Zg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Fn(""+e)}function Qg(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function nE(e,t,n,i,d){if(t==="submit"&&n&&n.stateNode===d){var h=Zg((d[st]||null).action),w=i.submitter;w&&(t=(t=w[st]||null)?Zg(t.formAction):w.getAttribute("formAction"),t!==null&&(h=t,w=null));var D=new Vi("action","action",null,i,d);e.push({event:D,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(ns!==0){var $=w?Qg(d,w):new FormData(d);Dd(n,{pending:!0,data:$,method:d.method,action:h},null,$)}}else typeof h=="function"&&(D.preventDefault(),$=w?Qg(d,w):new FormData(d),Dd(n,{pending:!0,data:$,method:d.method,action:h},h,$))},currentTarget:d}]})}}for(var iu=0;iu<Hc.length;iu++){var lu=Hc[iu],rE=lu.toLowerCase(),sE=lu[0].toUpperCase()+lu.slice(1);un(rE,"on"+sE)}un(If,"onAnimationEnd"),un(Lf,"onAnimationIteration"),un(kf,"onAnimationStart"),un("dblclick","onDoubleClick"),un("focusin","onFocus"),un("focusout","onBlur"),un(x0,"onTransitionRun"),un(S0,"onTransitionStart"),un(T0,"onTransitionCancel"),un(Pf,"onTransitionEnd"),_t("onMouseEnter",["mouseout","mouseover"]),_t("onMouseLeave",["mouseout","mouseover"]),_t("onPointerEnter",["pointerout","pointerover"]),_t("onPointerLeave",["pointerout","pointerover"]),Fa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Fa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Fa("onBeforeInput",["compositionend","keypress","textInput","paste"]),Fa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Fa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Fa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Go="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),oE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Go));function Jg(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],d=i.event;i=i.listeners;e:{var h=void 0;if(t)for(var w=i.length-1;0<=w;w--){var D=i[w],$=D.instance,W=D.currentTarget;if(D=D.listener,$!==h&&d.isPropagationStopped())break e;h=D,d.currentTarget=W;try{h(d)}catch(se){bl(se)}d.currentTarget=null,h=$}else for(w=0;w<i.length;w++){if(D=i[w],$=D.instance,W=D.currentTarget,D=D.listener,$!==h&&d.isPropagationStopped())break e;h=D,d.currentTarget=W;try{h(d)}catch(se){bl(se)}d.currentTarget=null,h=$}}}}function Xe(e,t){var n=t[$a];n===void 0&&(n=t[$a]=new Set);var i=e+"__bubble";n.has(i)||(em(t,e,2,!1),n.add(i))}function cu(e,t,n){var i=0;t&&(i|=4),em(n,e,i,t)}var Ll="_reactListening"+Math.random().toString(36).slice(2);function du(e){if(!e[Ll]){e[Ll]=!0,ia.forEach(function(n){n!=="selectionchange"&&(oE.has(n)||cu(n,!1,e),cu(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ll]||(t[Ll]=!0,cu("selectionchange",!1,t))}}function em(e,t,n,i){switch(Tm(t)){case 2:var d=kE;break;case 8:d=PE;break;default:d=Tu}n=d.bind(null,t,n,e),d=void 0,!Lc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(d=!0),i?d!==void 0?e.addEventListener(t,n,{capture:!0,passive:d}):e.addEventListener(t,n,!0):d!==void 0?e.addEventListener(t,n,{passive:d}):e.addEventListener(t,n,!1)}function uu(e,t,n,i,d){var h=i;if((t&1)===0&&(t&2)===0&&i!==null)e:for(;;){if(i===null)return;var w=i.tag;if(w===3||w===4){var D=i.stateNode.containerInfo;if(D===d)break;if(w===4)for(w=i.return;w!==null;){var $=w.tag;if(($===3||$===4)&&w.stateNode.containerInfo===d)return;w=w.return}for(;D!==null;){if(w=wn(D),w===null)return;if($=w.tag,$===5||$===6||$===26||$===27){i=h=w;continue e}D=D.parentNode}}i=i.return}of(function(){var W=h,se=_c(n),de=[];e:{var Q=Of.get(e);if(Q!==void 0){var J=Vi,ke=e;switch(e){case"keypress":if(Yi(n)===0)break e;case"keydown":case"keyup":J=e0;break;case"focusin":ke="focus",J=jc;break;case"focusout":ke="blur",J=jc;break;case"beforeblur":case"afterblur":J=jc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":J=df;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":J=Bv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":J=n0;break;case If:case Lf:case kf:J=Hv;break;case Pf:J=s0;break;case"scroll":case"scrollend":J=Fv;break;case"wheel":J=i0;break;case"copy":case"cut":case"paste":J=Xv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":J=pf;break;case"toggle":case"beforetoggle":J=c0}var Ie=(t&4)!==0,gt=!Ie&&(e==="scroll"||e==="scrollend"),H=Ie?Q!==null?Q+"Capture":null:Q;Ie=[];for(var B=W,X;B!==null;){var le=B;if(X=le.stateNode,le=le.tag,le!==5&&le!==26&&le!==27||X===null||H===null||(le=fo(B,H),le!=null&&Ie.push(Wo(B,le,X))),gt)break;B=B.return}0<Ie.length&&(Q=new J(Q,ke,null,n,se),de.push({event:Q,listeners:Ie}))}}if((t&7)===0){e:{if(Q=e==="mouseover"||e==="pointerover",J=e==="mouseout"||e==="pointerout",Q&&n!==Rc&&(ke=n.relatedTarget||n.fromElement)&&(wn(ke)||ke[sn]))break e;if((J||Q)&&(Q=se.window===se?se:(Q=se.ownerDocument)?Q.defaultView||Q.parentWindow:window,J?(ke=n.relatedTarget||n.toElement,J=W,ke=ke?wn(ke):null,ke!==null&&(gt=u(ke),Ie=ke.tag,ke!==gt||Ie!==5&&Ie!==27&&Ie!==6)&&(ke=null)):(J=null,ke=W),J!==ke)){if(Ie=df,le="onMouseLeave",H="onMouseEnter",B="mouse",(e==="pointerout"||e==="pointerover")&&(Ie=pf,le="onPointerLeave",H="onPointerEnter",B="pointer"),gt=J==null?Q:Mn(J),X=ke==null?Q:Mn(ke),Q=new Ie(le,B+"leave",J,n,se),Q.target=gt,Q.relatedTarget=X,le=null,wn(se)===W&&(Ie=new Ie(H,B+"enter",ke,n,se),Ie.target=X,Ie.relatedTarget=gt,le=Ie),gt=le,J&&ke)t:{for(Ie=J,H=ke,B=0,X=Ie;X;X=Vs(X))B++;for(X=0,le=H;le;le=Vs(le))X++;for(;0<B-X;)Ie=Vs(Ie),B--;for(;0<X-B;)H=Vs(H),X--;for(;B--;){if(Ie===H||H!==null&&Ie===H.alternate)break t;Ie=Vs(Ie),H=Vs(H)}Ie=null}else Ie=null;J!==null&&tm(de,Q,J,Ie,!1),ke!==null&&gt!==null&&tm(de,gt,ke,Ie,!0)}}e:{if(Q=W?Mn(W):window,J=Q.nodeName&&Q.nodeName.toLowerCase(),J==="select"||J==="input"&&Q.type==="file")var Te=Ef;else if(bf(Q))if(wf)Te=v0;else{Te=y0;var Ye=m0}else J=Q.nodeName,!J||J.toLowerCase()!=="input"||Q.type!=="checkbox"&&Q.type!=="radio"?W&&Ea(W.elementType)&&(Te=Ef):Te=b0;if(Te&&(Te=Te(e,W))){vf(de,Te,n,se);break e}Ye&&Ye(e,Q,W),e==="focusout"&&W&&Q.type==="number"&&W.memoizedProps.value!=null&&bs(Q,"number",Q.value)}switch(Ye=W?Mn(W):window,e){case"focusin":(bf(Ye)||Ye.contentEditable==="true")&&(xs=Ye,Bc=W,wo=null);break;case"focusout":wo=Bc=xs=null;break;case"mousedown":zc=!0;break;case"contextmenu":case"mouseup":case"dragend":zc=!1,Rf(de,n,se);break;case"selectionchange":if(w0)break;case"keydown":case"keyup":Rf(de,n,se)}var Ce;if(Mc)e:{switch(e){case"compositionstart":var Le="onCompositionStart";break e;case"compositionend":Le="onCompositionEnd";break e;case"compositionupdate":Le="onCompositionUpdate";break e}Le=void 0}else ws?mf(e,n)&&(Le="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(Le="onCompositionStart");Le&&(ff&&n.locale!=="ko"&&(ws||Le!=="onCompositionStart"?Le==="onCompositionEnd"&&ws&&(Ce=lf()):(lr=se,kc="value"in lr?lr.value:lr.textContent,ws=!0)),Ye=kl(W,Le),0<Ye.length&&(Le=new uf(Le,e,null,n,se),de.push({event:Le,listeners:Ye}),Ce?Le.data=Ce:(Ce=yf(n),Ce!==null&&(Le.data=Ce)))),(Ce=u0?p0(e,n):f0(e,n))&&(Le=kl(W,"onBeforeInput"),0<Le.length&&(Ye=new uf("onBeforeInput","beforeinput",null,n,se),de.push({event:Ye,listeners:Le}),Ye.data=Ce)),nE(de,e,W,n,se)}Jg(de,t)})}function Wo(e,t,n){return{instance:e,listener:t,currentTarget:n}}function kl(e,t){for(var n=t+"Capture",i=[];e!==null;){var d=e,h=d.stateNode;if(d=d.tag,d!==5&&d!==26&&d!==27||h===null||(d=fo(e,n),d!=null&&i.unshift(Wo(e,d,h)),d=fo(e,t),d!=null&&i.push(Wo(e,d,h))),e.tag===3)return i;e=e.return}return[]}function Vs(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function tm(e,t,n,i,d){for(var h=t._reactName,w=[];n!==null&&n!==i;){var D=n,$=D.alternate,W=D.stateNode;if(D=D.tag,$!==null&&$===i)break;D!==5&&D!==26&&D!==27||W===null||($=W,d?(W=fo(n,h),W!=null&&w.unshift(Wo(n,W,$))):d||(W=fo(n,h),W!=null&&w.push(Wo(n,W,$)))),n=n.return}w.length!==0&&e.push({event:t,listeners:w})}var iE=/\r\n?/g,lE=/\u0000|\uFFFD/g;function am(e){return(typeof e=="string"?e:""+e).replace(iE,`
`).replace(lE,"")}function nm(e,t){return t=am(t),am(e)===t}function Pl(){}function ht(e,t,n,i,d,h){switch(n){case"children":typeof i=="string"?t==="body"||t==="textarea"&&i===""||pt(e,i):(typeof i=="number"||typeof i=="bigint")&&t!=="body"&&pt(e,""+i);break;case"className":ye(e,"class",i);break;case"tabIndex":ye(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":ye(e,n,i);break;case"style":xn(e,i,h);break;case"data":if(t!=="object"){ye(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Fn(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(n==="formAction"?(t!=="input"&&ht(e,t,"name",d.name,d,null),ht(e,t,"formEncType",d.formEncType,d,null),ht(e,t,"formMethod",d.formMethod,d,null),ht(e,t,"formTarget",d.formTarget,d,null)):(ht(e,t,"encType",d.encType,d,null),ht(e,t,"method",d.method,d,null),ht(e,t,"target",d.target,d,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Fn(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Pl);break;case"onScroll":i!=null&&Xe("scroll",e);break;case"onScrollEnd":i!=null&&Xe("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(o(61));if(n=i.__html,n!=null){if(d.children!=null)throw Error(o(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Fn(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":Xe("beforetoggle",e),Xe("toggle",e),pe(e,"popover",i);break;case"xlinkActuate":Se(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Se(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Se(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Se(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Se(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Se(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Se(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Se(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Se(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":pe(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=cn.get(n)||n,pe(e,n,i))}}function pu(e,t,n,i,d,h){switch(n){case"style":xn(e,i,h);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(o(61));if(n=i.__html,n!=null){if(d.children!=null)throw Error(o(60));e.innerHTML=n}}break;case"children":typeof i=="string"?pt(e,i):(typeof i=="number"||typeof i=="bigint")&&pt(e,""+i);break;case"onScroll":i!=null&&Xe("scroll",e);break;case"onScrollEnd":i!=null&&Xe("scrollend",e);break;case"onClick":i!=null&&(e.onclick=Pl);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Fr.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(d=n.endsWith("Capture"),t=n.slice(2,d?n.length-7:void 0),h=e[st]||null,h=h!=null?h[n]:null,typeof h=="function"&&e.removeEventListener(t,h,d),typeof i=="function")){typeof h!="function"&&h!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,i,d);break e}n in e?e[n]=i:i===!0?e.setAttribute(n,""):pe(e,n,i)}}}function ua(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Xe("error",e),Xe("load",e);var i=!1,d=!1,h;for(h in n)if(n.hasOwnProperty(h)){var w=n[h];if(w!=null)switch(h){case"src":i=!0;break;case"srcSet":d=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:ht(e,t,h,w,n,null)}}d&&ht(e,t,"srcSet",n.srcSet,n,null),i&&ht(e,t,"src",n.src,n,null);return;case"input":Xe("invalid",e);var D=h=w=d=null,$=null,W=null;for(i in n)if(n.hasOwnProperty(i)){var se=n[i];if(se!=null)switch(i){case"name":d=se;break;case"type":w=se;break;case"checked":$=se;break;case"defaultChecked":W=se;break;case"value":h=se;break;case"defaultValue":D=se;break;case"children":case"dangerouslySetInnerHTML":if(se!=null)throw Error(o(137,t));break;default:ht(e,t,i,se,n,null)}}po(e,h,D,$,W,w,d,!1),Ur(e);return;case"select":Xe("invalid",e),i=w=h=null;for(d in n)if(n.hasOwnProperty(d)&&(D=n[d],D!=null))switch(d){case"value":h=D;break;case"defaultValue":w=D;break;case"multiple":i=D;default:ht(e,t,d,D,n,null)}t=h,n=w,e.multiple=!!i,t!=null?De(e,!!i,t,!1):n!=null&&De(e,!!i,n,!0);return;case"textarea":Xe("invalid",e),h=d=i=null;for(w in n)if(n.hasOwnProperty(w)&&(D=n[w],D!=null))switch(w){case"value":i=D;break;case"defaultValue":d=D;break;case"children":h=D;break;case"dangerouslySetInnerHTML":if(D!=null)throw Error(o(91));break;default:ht(e,t,w,D,n,null)}Yt(e,i,d,h),Ur(e);return;case"option":for($ in n)n.hasOwnProperty($)&&(i=n[$],i!=null)&&($==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":ht(e,t,$,i,n,null));return;case"dialog":Xe("beforetoggle",e),Xe("toggle",e),Xe("cancel",e),Xe("close",e);break;case"iframe":case"object":Xe("load",e);break;case"video":case"audio":for(i=0;i<Go.length;i++)Xe(Go[i],e);break;case"image":Xe("error",e),Xe("load",e);break;case"details":Xe("toggle",e);break;case"embed":case"source":case"link":Xe("error",e),Xe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in n)if(n.hasOwnProperty(W)&&(i=n[W],i!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:ht(e,t,W,i,n,null)}return;default:if(Ea(t)){for(se in n)n.hasOwnProperty(se)&&(i=n[se],i!==void 0&&pu(e,t,se,i,n,void 0));return}}for(D in n)n.hasOwnProperty(D)&&(i=n[D],i!=null&&ht(e,t,D,i,n,null))}function cE(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var d=null,h=null,w=null,D=null,$=null,W=null,se=null;for(J in n){var de=n[J];if(n.hasOwnProperty(J)&&de!=null)switch(J){case"checked":break;case"value":break;case"defaultValue":$=de;default:i.hasOwnProperty(J)||ht(e,t,J,null,i,de)}}for(var Q in i){var J=i[Q];if(de=n[Q],i.hasOwnProperty(Q)&&(J!=null||de!=null))switch(Q){case"type":h=J;break;case"name":d=J;break;case"checked":W=J;break;case"defaultChecked":se=J;break;case"value":w=J;break;case"defaultValue":D=J;break;case"children":case"dangerouslySetInnerHTML":if(J!=null)throw Error(o(137,t));break;default:J!==de&&ht(e,t,Q,J,i,de)}}uo(e,w,D,$,W,se,h,d);return;case"select":J=w=D=Q=null;for(h in n)if($=n[h],n.hasOwnProperty(h)&&$!=null)switch(h){case"value":break;case"multiple":J=$;default:i.hasOwnProperty(h)||ht(e,t,h,null,i,$)}for(d in i)if(h=i[d],$=n[d],i.hasOwnProperty(d)&&(h!=null||$!=null))switch(d){case"value":Q=h;break;case"defaultValue":D=h;break;case"multiple":w=h;default:h!==$&&ht(e,t,d,h,i,$)}t=D,n=w,i=J,Q!=null?De(e,!!n,Q,!1):!!i!=!!n&&(t!=null?De(e,!!n,t,!0):De(e,!!n,n?[]:"",!1));return;case"textarea":J=Q=null;for(D in n)if(d=n[D],n.hasOwnProperty(D)&&d!=null&&!i.hasOwnProperty(D))switch(D){case"value":break;case"children":break;default:ht(e,t,D,null,i,d)}for(w in i)if(d=i[w],h=n[w],i.hasOwnProperty(w)&&(d!=null||h!=null))switch(w){case"value":Q=d;break;case"defaultValue":J=d;break;case"children":break;case"dangerouslySetInnerHTML":if(d!=null)throw Error(o(91));break;default:d!==h&&ht(e,t,w,d,i,h)}_e(e,Q,J);return;case"option":for(var ke in n)Q=n[ke],n.hasOwnProperty(ke)&&Q!=null&&!i.hasOwnProperty(ke)&&(ke==="selected"?e.selected=!1:ht(e,t,ke,null,i,Q));for($ in i)Q=i[$],J=n[$],i.hasOwnProperty($)&&Q!==J&&(Q!=null||J!=null)&&($==="selected"?e.selected=Q&&typeof Q!="function"&&typeof Q!="symbol":ht(e,t,$,Q,i,J));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Ie in n)Q=n[Ie],n.hasOwnProperty(Ie)&&Q!=null&&!i.hasOwnProperty(Ie)&&ht(e,t,Ie,null,i,Q);for(W in i)if(Q=i[W],J=n[W],i.hasOwnProperty(W)&&Q!==J&&(Q!=null||J!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(o(137,t));break;default:ht(e,t,W,Q,i,J)}return;default:if(Ea(t)){for(var gt in n)Q=n[gt],n.hasOwnProperty(gt)&&Q!==void 0&&!i.hasOwnProperty(gt)&&pu(e,t,gt,void 0,i,Q);for(se in i)Q=i[se],J=n[se],!i.hasOwnProperty(se)||Q===J||Q===void 0&&J===void 0||pu(e,t,se,Q,i,J);return}}for(var H in n)Q=n[H],n.hasOwnProperty(H)&&Q!=null&&!i.hasOwnProperty(H)&&ht(e,t,H,null,i,Q);for(de in i)Q=i[de],J=n[de],!i.hasOwnProperty(de)||Q===J||Q==null&&J==null||ht(e,t,de,Q,i,J)}var fu=null,hu=null;function Ol(e){return e.nodeType===9?e:e.ownerDocument}function rm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function sm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function gu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mu=null;function dE(){var e=window.event;return e&&e.type==="popstate"?e===mu?!1:(mu=e,!0):(mu=null,!1)}var om=typeof setTimeout=="function"?setTimeout:void 0,uE=typeof clearTimeout=="function"?clearTimeout:void 0,im=typeof Promise=="function"?Promise:void 0,pE=typeof queueMicrotask=="function"?queueMicrotask:typeof im<"u"?function(e){return im.resolve(null).then(e).catch(fE)}:om;function fE(e){setTimeout(function(){throw e})}function Tr(e){return e==="head"}function lm(e,t){var n=t,i=0,d=0;do{var h=n.nextSibling;if(e.removeChild(n),h&&h.nodeType===8)if(n=h.data,n==="/$"){if(0<i&&8>i){n=i;var w=e.ownerDocument;if(n&1&&Ko(w.documentElement),n&2&&Ko(w.body),n&4)for(n=w.head,Ko(n),w=n.firstChild;w;){var D=w.nextSibling,$=w.nodeName;w[qn]||$==="SCRIPT"||$==="STYLE"||$==="LINK"&&w.rel.toLowerCase()==="stylesheet"||n.removeChild(w),w=D}}if(d===0){e.removeChild(h),ri(t);return}d--}else n==="$"||n==="$?"||n==="$!"?d++:i=n.charCodeAt(0)-48;else i=0;n=h}while(n);ri(t)}function yu(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":yu(n),$r(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function hE(e,t,n,i){for(;e.nodeType===1;){var d=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[qn])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(h=e.getAttribute("rel"),h==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(h!==d.rel||e.getAttribute("href")!==(d.href==null||d.href===""?null:d.href)||e.getAttribute("crossorigin")!==(d.crossOrigin==null?null:d.crossOrigin)||e.getAttribute("title")!==(d.title==null?null:d.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(h=e.getAttribute("src"),(h!==(d.src==null?null:d.src)||e.getAttribute("type")!==(d.type==null?null:d.type)||e.getAttribute("crossorigin")!==(d.crossOrigin==null?null:d.crossOrigin))&&h&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var h=d.name==null?null:""+d.name;if(d.type==="hidden"&&e.getAttribute("name")===h)return e}else return e;if(e=fn(e.nextSibling),e===null)break}return null}function gE(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=fn(e.nextSibling),e===null))return null;return e}function bu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function mE(e,t){var n=e.ownerDocument;if(e.data!=="$?"||n.readyState==="complete")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function fn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var vu=null;function cm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}function dm(e,t,n){switch(t=Ol(n),e){case"html":if(e=t.documentElement,!e)throw Error(o(452));return e;case"head":if(e=t.head,!e)throw Error(o(453));return e;case"body":if(e=t.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function Ko(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);$r(e)}var nn=new Map,um=new Set;function jl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var er=K.d;K.d={f:yE,r:bE,D:vE,C:EE,L:wE,m:xE,X:TE,S:SE,M:AE};function yE(){var e=er.f(),t=Nl();return e||t}function bE(e){var t=on(e);t!==null&&t.tag===5&&t.type==="form"?Ih(t):er.r(e)}var Xs=typeof document>"u"?null:document;function pm(e,t,n){var i=Xs;if(i&&typeof t=="string"&&t){var d=ba(t);d='link[rel="'+e+'"][href="'+d+'"]',typeof n=="string"&&(d+='[crossorigin="'+n+'"]'),um.has(d)||(um.add(d),e={rel:e,crossOrigin:n,href:t},i.querySelector(d)===null&&(t=i.createElement("link"),ua(t,"link",e),St(t),i.head.appendChild(t)))}}function vE(e){er.D(e),pm("dns-prefetch",e,null)}function EE(e,t){er.C(e,t),pm("preconnect",e,t)}function wE(e,t,n){er.L(e,t,n);var i=Xs;if(i&&e&&t){var d='link[rel="preload"][as="'+ba(t)+'"]';t==="image"&&n&&n.imageSrcSet?(d+='[imagesrcset="'+ba(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(d+='[imagesizes="'+ba(n.imageSizes)+'"]')):d+='[href="'+ba(e)+'"]';var h=d;switch(t){case"style":h=Gs(e);break;case"script":h=Ws(e)}nn.has(h)||(e=p({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),nn.set(h,e),i.querySelector(d)!==null||t==="style"&&i.querySelector(Zo(h))||t==="script"&&i.querySelector(Qo(h))||(t=i.createElement("link"),ua(t,"link",e),St(t),i.head.appendChild(t)))}}function xE(e,t){er.m(e,t);var n=Xs;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",d='link[rel="modulepreload"][as="'+ba(i)+'"][href="'+ba(e)+'"]',h=d;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=Ws(e)}if(!nn.has(h)&&(e=p({rel:"modulepreload",href:e},t),nn.set(h,e),n.querySelector(d)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Qo(h)))return}i=n.createElement("link"),ua(i,"link",e),St(i),n.head.appendChild(i)}}}function SE(e,t,n){er.S(e,t,n);var i=Xs;if(i&&e){var d=ln(i).hoistableStyles,h=Gs(e);t=t||"default";var w=d.get(h);if(!w){var D={loading:0,preload:null};if(w=i.querySelector(Zo(h)))D.loading=5;else{e=p({rel:"stylesheet",href:e,"data-precedence":t},n),(n=nn.get(h))&&Eu(e,n);var $=w=i.createElement("link");St($),ua($,"link",e),$._p=new Promise(function(W,se){$.onload=W,$.onerror=se}),$.addEventListener("load",function(){D.loading|=1}),$.addEventListener("error",function(){D.loading|=2}),D.loading|=4,ql(w,t,i)}w={type:"stylesheet",instance:w,count:1,state:D},d.set(h,w)}}}function TE(e,t){er.X(e,t);var n=Xs;if(n&&e){var i=ln(n).hoistableScripts,d=Ws(e),h=i.get(d);h||(h=n.querySelector(Qo(d)),h||(e=p({src:e,async:!0},t),(t=nn.get(d))&&wu(e,t),h=n.createElement("script"),St(h),ua(h,"link",e),n.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},i.set(d,h))}}function AE(e,t){er.M(e,t);var n=Xs;if(n&&e){var i=ln(n).hoistableScripts,d=Ws(e),h=i.get(d);h||(h=n.querySelector(Qo(d)),h||(e=p({src:e,async:!0,type:"module"},t),(t=nn.get(d))&&wu(e,t),h=n.createElement("script"),St(h),ua(h,"link",e),n.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},i.set(d,h))}}function fm(e,t,n,i){var d=(d=be.current)?jl(d):null;if(!d)throw Error(o(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=Gs(n.href),n=ln(d).hoistableStyles,i=n.get(t),i||(i={type:"style",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Gs(n.href);var h=ln(d).hoistableStyles,w=h.get(e);if(w||(d=d.ownerDocument||d,w={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(e,w),(h=d.querySelector(Zo(e)))&&!h._p&&(w.instance=h,w.state.loading=5),nn.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},nn.set(e,n),h||DE(d,e,n,w.state))),t&&i===null)throw Error(o(528,""));return w}if(t&&i!==null)throw Error(o(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Ws(n),n=ln(d).hoistableScripts,i=n.get(t),i||(i={type:"script",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,e))}}function Gs(e){return'href="'+ba(e)+'"'}function Zo(e){return'link[rel="stylesheet"]['+e+"]"}function hm(e){return p({},e,{"data-precedence":e.precedence,precedence:null})}function DE(e,t,n,i){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?i.loading=1:(t=e.createElement("link"),i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2}),ua(t,"link",n),St(t),e.head.appendChild(t))}function Ws(e){return'[src="'+ba(e)+'"]'}function Qo(e){return"script[async]"+e}function gm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+ba(n.href)+'"]');if(i)return t.instance=i,St(i),i;var d=p({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),St(i),ua(i,"style",d),ql(i,n.precedence,e),t.instance=i;case"stylesheet":d=Gs(n.href);var h=e.querySelector(Zo(d));if(h)return t.state.loading|=4,t.instance=h,St(h),h;i=hm(n),(d=nn.get(d))&&Eu(i,d),h=(e.ownerDocument||e).createElement("link"),St(h);var w=h;return w._p=new Promise(function(D,$){w.onload=D,w.onerror=$}),ua(h,"link",i),t.state.loading|=4,ql(h,n.precedence,e),t.instance=h;case"script":return h=Ws(n.src),(d=e.querySelector(Qo(h)))?(t.instance=d,St(d),d):(i=n,(d=nn.get(h))&&(i=p({},n),wu(i,d)),e=e.ownerDocument||e,d=e.createElement("script"),St(d),ua(d,"link",i),e.head.appendChild(d),t.instance=d);case"void":return null;default:throw Error(o(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,ql(i,n.precedence,e));return t.instance}function ql(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),d=i.length?i[i.length-1]:null,h=d,w=0;w<i.length;w++){var D=i[w];if(D.dataset.precedence===t)h=D;else if(h!==d)break}h?h.parentNode.insertBefore(e,h.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Eu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function wu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Ml=null;function mm(e,t,n){if(Ml===null){var i=new Map,d=Ml=new Map;d.set(n,i)}else d=Ml,i=d.get(n),i||(i=new Map,d.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),d=0;d<n.length;d++){var h=n[d];if(!(h[qn]||h[Be]||e==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var w=h.getAttribute(t)||"";w=e+w;var D=i.get(w);D?D.push(h):i.set(w,[h])}}return i}function ym(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function NE(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function bm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var Jo=null;function CE(){}function RE(e,t,n){if(Jo===null)throw Error(o(475));var i=Jo;if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var d=Gs(n.href),h=e.querySelector(Zo(d));if(h){e=h._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(i.count++,i=$l.bind(i),e.then(i,i)),t.state.loading|=4,t.instance=h,St(h);return}h=e.ownerDocument||e,n=hm(n),(d=nn.get(d))&&Eu(n,d),h=h.createElement("link"),St(h);var w=h;w._p=new Promise(function(D,$){w.onload=D,w.onerror=$}),ua(h,"link",n),t.instance=h}i.stylesheets===null&&(i.stylesheets=new Map),i.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(i.count++,t=$l.bind(i),e.addEventListener("load",t),e.addEventListener("error",t))}}function _E(){if(Jo===null)throw Error(o(475));var e=Jo;return e.stylesheets&&e.count===0&&xu(e,e.stylesheets),0<e.count?function(t){var n=setTimeout(function(){if(e.stylesheets&&xu(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n)}}:null}function $l(){if(this.count--,this.count===0){if(this.stylesheets)xu(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Fl=null;function xu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Fl=new Map,t.forEach(IE,e),Fl=null,$l.call(e))}function IE(e,t){if(!(t.state.loading&4)){var n=Fl.get(e);if(n)var i=n.get(null);else{n=new Map,Fl.set(e,n);for(var d=e.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<d.length;h++){var w=d[h];(w.nodeName==="LINK"||w.getAttribute("media")!=="not all")&&(n.set(w.dataset.precedence,w),i=w)}i&&n.set(null,i)}d=t.instance,w=d.getAttribute("data-precedence"),h=n.get(w)||i,h===i&&n.set(null,d),n.set(w,d),this.count++,i=$l.bind(this),d.addEventListener("load",i),d.addEventListener("error",i),h?h.parentNode.insertBefore(d,h.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(d,e.firstChild)),t.state.loading|=4}}var ei={$$typeof:k,Provider:null,Consumer:null,_currentValue:ce,_currentValue2:ce,_threadCount:0};function LE(e,t,n,i,d,h,w,D){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=kt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=kt(0),this.hiddenUpdates=kt(null),this.identifierPrefix=i,this.onUncaughtError=d,this.onCaughtError=h,this.onRecoverableError=w,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=D,this.incompleteTransitions=new Map}function vm(e,t,n,i,d,h,w,D,$,W,se,de){return e=new LE(e,t,n,w,D,$,W,de),t=1,h===!0&&(t|=24),h=Ba(3,null,null,t),e.current=h,h.stateNode=e,t=nd(),t.refCount++,e.pooledCache=t,t.refCount++,h.memoizedState={element:i,isDehydrated:n,cache:t},id(h),e}function Em(e){return e?(e=Ds,e):Ds}function wm(e,t,n,i,d,h){d=Em(d),i.context===null?i.context=d:i.pendingContext=d,i=ur(t),i.payload={element:n},h=h===void 0?null:h,h!==null&&(i.callback=h),n=pr(e,i,t),n!==null&&(Xa(n,e,t),_o(n,e,t))}function xm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Su(e,t){xm(e,t),(e=e.alternate)&&xm(e,t)}function Sm(e){if(e.tag===13){var t=As(e,67108864);t!==null&&Xa(t,e,67108864),Su(e,67108864)}}var Ul=!0;function kE(e,t,n,i){var d=F.T;F.T=null;var h=K.p;try{K.p=2,Tu(e,t,n,i)}finally{K.p=h,F.T=d}}function PE(e,t,n,i){var d=F.T;F.T=null;var h=K.p;try{K.p=8,Tu(e,t,n,i)}finally{K.p=h,F.T=d}}function Tu(e,t,n,i){if(Ul){var d=Au(i);if(d===null)uu(e,t,i,Bl,n),Am(e,i);else if(jE(d,e,t,n,i))i.stopPropagation();else if(Am(e,i),t&4&&-1<OE.indexOf(e)){for(;d!==null;){var h=on(d);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var w=ya(h.pendingLanes);if(w!==0){var D=h;for(D.pendingLanes|=2,D.entangledLanes|=2;w;){var $=1<<31-Qe(w);D.entanglements[1]|=$,w&=~$}Nn(h),(lt&6)===0&&(Al=me()+500,Xo(0))}}break;case 13:D=As(h,2),D!==null&&Xa(D,h,2),Nl(),Su(h,2)}if(h=Au(i),h===null&&uu(e,t,i,Bl,n),h===d)break;d=h}d!==null&&i.stopPropagation()}else uu(e,t,i,null,n)}}function Au(e){return e=_c(e),Du(e)}var Bl=null;function Du(e){if(Bl=null,e=wn(e),e!==null){var t=u(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=g(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Bl=e,null}function Tm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Y()){case he:return 2;case Ae:return 8;case ve:case Oe:return 32;case qe:return 268435456;default:return 32}default:return 32}}var Nu=!1,Ar=null,Dr=null,Nr=null,ti=new Map,ai=new Map,Cr=[],OE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Am(e,t){switch(e){case"focusin":case"focusout":Ar=null;break;case"dragenter":case"dragleave":Dr=null;break;case"mouseover":case"mouseout":Nr=null;break;case"pointerover":case"pointerout":ti.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ai.delete(t.pointerId)}}function ni(e,t,n,i,d,h){return e===null||e.nativeEvent!==h?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:h,targetContainers:[d]},t!==null&&(t=on(t),t!==null&&Sm(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,d!==null&&t.indexOf(d)===-1&&t.push(d),e)}function jE(e,t,n,i,d){switch(t){case"focusin":return Ar=ni(Ar,e,t,n,i,d),!0;case"dragenter":return Dr=ni(Dr,e,t,n,i,d),!0;case"mouseover":return Nr=ni(Nr,e,t,n,i,d),!0;case"pointerover":var h=d.pointerId;return ti.set(h,ni(ti.get(h)||null,e,t,n,i,d)),!0;case"gotpointercapture":return h=d.pointerId,ai.set(h,ni(ai.get(h)||null,e,t,n,i,d)),!0}return!1}function Dm(e){var t=wn(e.target);if(t!==null){var n=u(t);if(n!==null){if(t=n.tag,t===13){if(t=g(n),t!==null){e.blockedOn=t,aa(e.priority,function(){if(n.tag===13){var i=Va();i=Aa(i);var d=As(n,i);d!==null&&Xa(d,n,i),Su(n,i)}});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function zl(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Au(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Rc=i,n.target.dispatchEvent(i),Rc=null}else return t=on(n),t!==null&&Sm(t),e.blockedOn=n,!1;t.shift()}return!0}function Nm(e,t,n){zl(e)&&n.delete(t)}function qE(){Nu=!1,Ar!==null&&zl(Ar)&&(Ar=null),Dr!==null&&zl(Dr)&&(Dr=null),Nr!==null&&zl(Nr)&&(Nr=null),ti.forEach(Nm),ai.forEach(Nm)}function Yl(e,t){e.blockedOn===t&&(e.blockedOn=null,Nu||(Nu=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,qE)))}var Hl=null;function Cm(e){Hl!==e&&(Hl=e,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){Hl===e&&(Hl=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],d=e[t+2];if(typeof i!="function"){if(Du(i||n)===null)continue;break}var h=on(n);h!==null&&(e.splice(t,3),t-=3,Dd(h,{pending:!0,data:d,method:n.method,action:i},i,d))}}))}function ri(e){function t($){return Yl($,e)}Ar!==null&&Yl(Ar,e),Dr!==null&&Yl(Dr,e),Nr!==null&&Yl(Nr,e),ti.forEach(t),ai.forEach(t);for(var n=0;n<Cr.length;n++){var i=Cr[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Cr.length&&(n=Cr[0],n.blockedOn===null);)Dm(n),n.blockedOn===null&&Cr.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var d=n[i],h=n[i+1],w=d[st]||null;if(typeof h=="function")w||Cm(n);else if(w){var D=null;if(h&&h.hasAttribute("formAction")){if(d=h,w=h[st]||null)D=w.formAction;else if(Du(d)!==null)continue}else D=w.action;typeof D=="function"?n[i+1]=D:(n.splice(i,3),i-=3),Cm(n)}}}function Cu(e){this._internalRoot=e}Vl.prototype.render=Cu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(o(409));var n=t.current,i=Va();wm(n,i,e,t,null,null)},Vl.prototype.unmount=Cu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;wm(e.current,2,null,e,null,null),Nl(),t[sn]=null}};function Vl(e){this._internalRoot=e}Vl.prototype.unstable_scheduleHydration=function(e){if(e){var t=vn();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Cr.length&&t!==0&&t<Cr[n].priority;n++);Cr.splice(n,0,e),n===0&&Dm(e)}};var Rm=r.version;if(Rm!=="19.1.4")throw Error(o(527,Rm,"19.1.4"));K.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(o(188)):(e=Object.keys(e).join(","),Error(o(268,e)));return e=m(t),e=e!==null?y(e):null,e=e===null?null:e.stateNode,e};var ME={bundleType:0,version:"19.1.4",rendererPackageName:"react-dom",currentDispatcherRef:F,reconcilerVersion:"19.1.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xl.isDisabled&&Xl.supportsFiber)try{vt=Xl.inject(ME),xe=Xl}catch{}}return oi.createRoot=function(e,t){if(!l(e))throw Error(o(299));var n=!1,i="",d=Hh,h=Vh,w=Xh,D=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(d=t.onUncaughtError),t.onCaughtError!==void 0&&(h=t.onCaughtError),t.onRecoverableError!==void 0&&(w=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(D=t.unstable_transitionCallbacks)),t=vm(e,1,!1,null,null,n,i,d,h,w,D,null),e[sn]=t.current,du(e),new Cu(t)},oi.hydrateRoot=function(e,t,n){if(!l(e))throw Error(o(299));var i=!1,d="",h=Hh,w=Vh,D=Xh,$=null,W=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(d=n.identifierPrefix),n.onUncaughtError!==void 0&&(h=n.onUncaughtError),n.onCaughtError!==void 0&&(w=n.onCaughtError),n.onRecoverableError!==void 0&&(D=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&($=n.unstable_transitionCallbacks),n.formState!==void 0&&(W=n.formState)),t=vm(e,1,!0,t,n??null,i,d,h,w,D,$,W),t.context=Em(null),n=t.current,i=Va(),i=Aa(i),d=ur(i),d.callback=null,pr(n,d,i),n=i,t.current.lanes=n,_a(t,n),Nn(t),e[sn]=t.current,du(e),new Vl(t)},oi.version="19.1.4",oi}var $m;function WE(){if($m)return _u.exports;$m=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(r){console.error(r)}}return a(),_u.exports=GE(),_u.exports}var Up=WE();const KE=Li(Up),ZE=gc({__proto__:null,default:KE},[Up]);var q=mc();const re=Li(q),fb=gc({__proto__:null,default:re},[q]);const QE=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),JE=a=>a.replace(/^([A-Z])|[\s-_]+(\w)/g,(r,s,o)=>o?o.toUpperCase():s.toLowerCase()),Fm=a=>{const r=JE(a);return r.charAt(0).toUpperCase()+r.slice(1)},hb=(...a)=>a.filter((r,s,o)=>!!r&&r.trim()!==""&&o.indexOf(r)===s).join(" ").trim(),ew=a=>{for(const r in a)if(r.startsWith("aria-")||r==="role"||r==="title")return!0};var tw={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const aw=q.forwardRef(({color:a="currentColor",size:r=24,strokeWidth:s=2,absoluteStrokeWidth:o,className:l="",children:u,iconNode:g,...f},m)=>q.createElement("svg",{ref:m,...tw,width:r,height:r,stroke:a,strokeWidth:o?Number(s)*24/Number(r):s,className:hb("lucide",l),...!u&&!ew(f)&&{"aria-hidden":"true"},...f},[...g.map(([y,p])=>q.createElement(y,p)),...Array.isArray(u)?u:[u]]));const He=(a,r)=>{const s=q.forwardRef(({className:o,...l},u)=>q.createElement(aw,{ref:u,iconNode:r,className:hb(`lucide-${QE(Fm(a))}`,`lucide-${a}`,o),...l}));return s.displayName=Fm(a),s};const nw=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]],Bp=He("archive",nw);const rw=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],sw=He("arrow-down",rw);const ow=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],gb=He("arrow-left",ow);const iw=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],lw=He("arrow-right",iw);const cw=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],dw=He("arrow-up",cw);const uw=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],to=He("check",uw);const pw=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Or=He("chevron-down",pw);const fw=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],mb=He("chevron-left",fw);const hw=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],zp=He("chevron-right",hw);const gw=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Um=He("circle-check",gw);const mw=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"m9 14 2 2 4-4",key:"df797q"}]],yw=He("clipboard-check",mw);const bw=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],Yp=He("database",bw);const vw=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],cs=He("download",vw);const Ew=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],ww=He("eye",Ew);const xw=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]],Sw=He("file-check-2",xw);const Tw=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]],Aw=He("file-code-2",Tw);const Dw=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M3 15h6",key:"4e2qda"}],["path",{d:"M6 12v6",key:"1u72j0"}]],Bm=He("file-plus-2",Dw);const Nw=[["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3",key:"ms7g94"}],["path",{d:"m9 18-1.5-1.5",key:"1j6qii"}],["circle",{cx:"5",cy:"14",r:"3",key:"ufru5t"}]],Cw=He("file-search",Nw);const Rw=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],or=He("file-text",Rw);const _w=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]],rp=He("folder",_w);const Iw=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",key:"sc7q7i"}]],Lw=He("funnel",Iw);const kw=[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]],Pw=He("git-branch",kw);const Ow=[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]],ir=He("hard-drive",Ow);const jw=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],mi=He("layers",jw);const qw=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],ja=He("loader-circle",qw);const Mw=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]],$w=He("monitor",Mw);const Fw=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Ti=He("plus",Fw);const Uw=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Bw=He("refresh-cw",Uw);const zw=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],zm=He("save",zw);const Yw=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Ai=He("search",Yw);const Hw=[["path",{d:"M14 17H5",key:"gfn3mx"}],["path",{d:"M19 7h-9",key:"6i9tg"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]],Vw=He("settings-2",Hw);const Xw=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],sp=He("shield-check",Xw);const Gw=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],op=He("sliders-horizontal",Gw);const Ww=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],is=He("trash-2",Ww);const Kw=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],jr=He("triangle-alert",Kw);const Zw=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],ds=He("upload",Zw);const Qw=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",key:"1ngwbx"}]],Jw=He("wrench",Qw);const ex=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ip=He("x",ex);function tx(a,r){if(a instanceof RegExp)return{keys:!1,pattern:a};var s,o,l,u,g=[],f="",m=a.split("/");for(m[0]||m.shift();l=m.shift();)s=l[0],s==="*"?(g.push(s),f+=l[1]==="?"?"(?:/(.*))?":"/(.*)"):s===":"?(o=l.indexOf("?",1),u=l.indexOf(".",1),g.push(l.substring(1,~o?o:~u?u:l.length)),f+=~o&&!~u?"(?:/([^/]+?))?":"/([^/]+?)",~u&&(f+=(~o?"?":"")+"\\"+l.substring(u))):f+="/"+l;return{keys:g,pattern:new RegExp("^"+f+(r?"(?=$|/)":"/?$"),"i")}}var Ou={exports:{}},ju={};var Ym;function ax(){if(Ym)return ju;Ym=1;var a=mc();function r(b,v){return b===v&&(b!==0||1/b===1/v)||b!==b&&v!==v}var s=typeof Object.is=="function"?Object.is:r,o=a.useState,l=a.useEffect,u=a.useLayoutEffect,g=a.useDebugValue;function f(b,v){var E=v(),_=o({inst:{value:E,getSnapshot:v}}),A=_[0].inst,S=_[1];return u(function(){A.value=E,A.getSnapshot=v,m(A)&&S({inst:A})},[b,E,v]),l(function(){return m(A)&&S({inst:A}),b(function(){m(A)&&S({inst:A})})},[b]),g(E),E}function m(b){var v=b.getSnapshot;b=b.value;try{var E=v();return!s(b,E)}catch{return!0}}function y(b,v){return v()}var p=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?y:f;return ju.useSyncExternalStore=a.useSyncExternalStore!==void 0?a.useSyncExternalStore:p,ju}var Hm;function nx(){return Hm||(Hm=1,Ou.exports=ax()),Ou.exports}var rx=nx();const sx=fb.useInsertionEffect,ox=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",yb=ox?q.useLayoutEffect:q.useEffect,ix=sx||yb,Hp=a=>{const r=q.useRef([a,(...s)=>r[0](...s)]).current;return ix(()=>{r[0]=a}),r[1]},Vm=["popstate","pushState","replaceState","hashchange"];let yi=[];const Xm=()=>yi.forEach(a=>a()),lx=a=>(yi.push(a)===1&&Vm.forEach(r=>addEventListener(r,Xm)),()=>{yi=yi.filter(r=>r!==a),yi.length||Vm.forEach(r=>removeEventListener(r,Xm))}),bb=(a,r)=>rx.useSyncExternalStore(lx,a,r),Gm=()=>location.search,cx=({ssrSearch:a}={})=>bb(Gm,a!=null?()=>a:Gm),Wm=()=>location.pathname,dx=({ssrPath:a}={})=>bb(Wm,a!=null?()=>a:Wm),ux=(a,{replace:r=!1,state:s=null}={})=>history[r?"replaceState":"pushState"](s,"",a),px=a=>[dx(a),ux],Km=Symbol.for("wouter_v3");if(typeof history<"u"&&typeof window[Km]>"u"){for(const a of["pushState","replaceState"]){const r=history[a];history[a]=function(){const s=r.apply(this,arguments),o=new Event(a);return o.arguments=arguments,dispatchEvent(o),s}}Object.defineProperty(window,Km,{value:!0})}const vb=(a="")=>a==="/"?"":a,fx=(a,r)=>a[0]==="~"?a.slice(1):vb(r)+a,hx=(a,r)=>(a=Zm(vb(a)),r=Zm(r),!a||(r.toLowerCase()+"/").startsWith(a.toLowerCase()+"/")?r.slice(a.length)||"/":"~"+r),Zm=a=>{try{return a.includes("%")?decodeURI(a):a}catch{return a}},Eb={hook:px,searchHook:cx,parser:tx,base:"",ssrPath:void 0,ssrSearch:void 0,ssrContext:void 0,hrefs:a=>a,aroundNav:(a,r,s)=>a(r,s)},wb=q.createContext(Eb),yc=()=>q.useContext(wb),gx={};q.createContext(gx);const Vp=a=>{const[r,s]=a.hook(a);return[hx(a.base,r),Hp((o,l)=>a.aroundNav(s,fx(o,a.base),l))]},xb=()=>Vp(yc()),mx=({children:a,...r})=>{const s=yc(),o=r.hook?Eb:s;let l=o;if(r.ssrPath){const[m,y=r.ssrSearch??""]=r.ssrPath.split("?");m&&(r.ssrSearch=y,r.ssrPath=m)}r.hrefs=r.hrefs??r.hook?.hrefs,r.searchHook=r.searchHook??r.hook?.searchHook;let u=q.useRef(o),g=u.current,f=g;for(let m in o){const y=m==="base"?o[m]+(r[m]??""):r[m]??o[m];y!==f[m]&&(g===f&&(u.current=f={...f}),f[m]=y),(y!==o[m]||y!==l[m])&&(l=f)}return q.createElement(wb.Provider,{value:l},a)},ga=q.forwardRef((a,r)=>{const s=yc(),[o,l]=Vp(s),{to:u="",href:g=u,onClick:f,asChild:m,children:y,className:p,replace:b,state:v,transition:E,..._}=a;return _.onClick=Hp(A=>{A.ctrlKey||A.metaKey||A.altKey||A.shiftKey||A.button!==0||(f?.(A),A.defaultPrevented||(A.preventDefault(),l(g,a)))}),_.href=s.hrefs(g[0]==="~"?g.slice(1):s.base+g,s),p!==void 0&&(_.className=p?.call?p(o===g):p),r&&(_.ref=r),m&&q.isValidElement(y)?q.cloneElement(y,_):q.createElement("a",_,y)}),yx=a=>{const{to:r,href:s=r}=a,o=yc(),[,l]=Vp(o),u=Hp(()=>l(r||s,a)),{ssrContext:g}=o;return yb(()=>{u()},[]),g&&(g.redirectTo=r),null},Sb=`To use an existing Clerk app, run:
npx clerk@latest link
npx clerk@latest env pull

For production keys, run:
npx clerk@latest env pull --instance prod`,Tb="Or copy keys from https://dashboard.clerk.com/~/api-keys into your .env file.",Qm=`To create a new Clerk app, run:
npx clerk@latest init

'npx clerk@latest init' does not need a Clerk account and writes temporary dev keys.

${Sb}

${Tb}`,bx=`${Sb}

${Tb}`,vx=Object.freeze({InvalidProxyUrlErrorMessage:"The proxyUrl passed to Clerk is invalid. The expected value for proxyUrl is an absolute URL or a relative path with a leading '/'. (key={{url}})",InvalidPublishableKeyErrorMessage:`The publishableKey passed to Clerk is invalid (key={{key}}, expected format: pk_test_... or pk_live_...).

${Qm}`,MissingPublishableKeyErrorMessage:`Clerk keys are missing from your environment.

${Qm}`,MissingSecretKeyErrorMessage:`Missing secretKey.

${bx}`,MissingClerkProvider:"{{source}} can only be used within the <ClerkProvider /> component. Learn more: https://clerk.com/docs/components/clerk-provider"});function Ab({packageName:a,customMessages:r}){let s=a;function o(u,g){if(!g)return`${s}: ${u}`;let f=u;const m=u.matchAll(/{{([a-zA-Z0-9-_]+)}}/g);for(const y of m){const p=(g[y[1]]||"").toString();f=f.replace(`{{${y[1]}}}`,p)}return`${s}: ${f}`}const l={...vx,...r};return{setPackageName({packageName:u}){return typeof u=="string"&&(s=u),this},setMessages({customMessages:u}){return Object.assign(l,u||{}),this},throwInvalidPublishableKeyError(u){throw new Error(o(l.InvalidPublishableKeyErrorMessage,u))},throwInvalidProxyUrl(u){throw new Error(o(l.InvalidProxyUrlErrorMessage,u))},throwMissingPublishableKeyError(){throw new Error(o(l.MissingPublishableKeyErrorMessage))},throwMissingSecretKeyError(){throw new Error(o(l.MissingSecretKeyErrorMessage))},throwMissingClerkProviderError(u){throw new Error(o(l.MissingClerkProvider,u))},throw(u){throw new Error(o(u))}}}const Ex=()=>{try{return!1}catch{}return!1},wx=()=>{try{return!1}catch{}return!1},xx=()=>{try{return!0}catch{}return!1};var Jm=Object.prototype.hasOwnProperty;function ey(a,r,s){for(s of a.keys())if(Ei(s,r))return s}function Ei(a,r){var s,o,l;if(a===r)return!0;if(a&&r&&(s=a.constructor)===r.constructor){if(s===Date)return a.getTime()===r.getTime();if(s===RegExp)return a.toString()===r.toString();if(s===Array){if((o=a.length)===r.length)for(;o--&&Ei(a[o],r[o]););return o===-1}if(s===Set){if(a.size!==r.size)return!1;for(o of a)if(l=o,l&&typeof l=="object"&&(l=ey(r,l),!l)||!r.has(l))return!1;return!0}if(s===Map){if(a.size!==r.size)return!1;for(o of a)if(l=o[0],l&&typeof l=="object"&&(l=ey(r,l),!l)||!Ei(o[1],r.get(l)))return!1;return!0}if(s===ArrayBuffer)a=new Uint8Array(a),r=new Uint8Array(r);else if(s===DataView){if((o=a.byteLength)===r.byteLength)for(;o--&&a.getInt8(o)===r.getInt8(o););return o===-1}if(ArrayBuffer.isView(a)){if((o=a.byteLength)===r.byteLength)for(;o--&&a[o]===r[o];);return o===-1}if(!s||typeof a=="object"){o=0;for(s in a)if(Jm.call(a,s)&&++o&&!Jm.call(r,s)||!(s in r)||!Ei(a[s],r[s]))return!1;return Object.keys(r).length===o}}return a!==a&&r!==r}function Sx(a,r){if(!a)throw typeof r=="string"?new Error(r):new Error(`${r.displayName} not found`)}const io=(a,r)=>{const{assertCtxFn:s=Sx}={},o=re.createContext(void 0);return o.displayName=a,[o,()=>{const g=re.useContext(o);return s(g,`${a} not found`),g.value},()=>{const g=re.useContext(o);return g?g.value:{}}]},[Tx,Ax]=io("ClerkInstanceContext");io("InitialStateContext");re.createContext({});io("CheckoutContext");function Dx(a){if(!re.useContext(Tx)){if(typeof a=="function"){a();return}throw new Error(`${a} can only be used within the <ClerkProvider /> component.

Possible fixes:
1. Ensure that the <ClerkProvider /> is correctly wrapping your application where this component is used.
2. Check for multiple versions of the \`@clerk/shared\` package in your project. Use a tool like \`npm ls @clerk/shared\` to identify multiple versions, and update your dependencies to only rely on one.

Learn more: https://clerk.com/docs/components/clerk-provider`.trim())}}function Nx(a){const r=function(){};let s;return s=new Proxy(r,{get(o,l){if(l!=="then")return l==="toString"?()=>`[${a}]`:l===Symbol.toPrimitive?()=>0:s},apply(){return s},construct(){return s},has(){return!1},set(){return!1}}),s}Nx("ClerkMockQueryClient");typeof window<"u"?re.useLayoutEffect:re.useEffect;const ty=Ei,Cx=a=>{const r=q.useRef(a);return q.useEffect(()=>{r.current=a},[a]),r.current},Ga=(a,r,s)=>{const o=!!s,l=q.useRef(s);q.useEffect(()=>{l.current=s},[s]),q.useEffect(()=>{if(!o||!a)return()=>{};const u=(...g)=>{l.current&&l.current(...g)};return a.on(r,u),()=>{a.off(r,u)}},[o,r,a,l])},Db=re.createContext(null);Db.displayName="ElementsContext";const Rx=(a,r)=>{if(!a)throw new Error(`Could not find Elements context; You need to wrap the part of your app that ${r} in an <Elements> provider.`);return a},ic=a=>a!==null&&typeof a=="object",_x=(a,r,s)=>ic(a)?Object.keys(a).reduce((o,l)=>{const u=!ic(r)||!Nb(a[l],r[l]);return s.includes(l)?(u&&console.warn(`Unsupported prop change: options.${l} is not a mutable property.`),o):u?{...o||{},[l]:a[l]}:o},null):null,ay="[object Object]",Nb=(a,r)=>{if(!ic(a)||!ic(r))return a===r;const s=Array.isArray(a);if(s!==Array.isArray(r))return!1;const o=Object.prototype.toString.call(a)===ay;if(o!==(Object.prototype.toString.call(r)===ay))return!1;if(!o&&!s)return a===r;const l=Object.keys(a),u=Object.keys(r);if(l.length!==u.length)return!1;const g={};for(let b=0;b<l.length;b+=1)g[l[b]]=!0;for(let b=0;b<u.length;b+=1)g[u[b]]=!0;const f=Object.keys(g);if(f.length!==l.length)return!1;const m=a,y=r,p=b=>Nb(m[b],y[b]);return f.every(p)},ny=a=>Rx(re.useContext(Db),a),Ix=a=>a.charAt(0).toUpperCase()+a.slice(1),Lx=(a,r)=>{const s=`${Ix(a)}Element`,u=r?g=>{ny(`mounts <${s}>`);const{id:f,className:m}=g;return re.createElement("div",{id:f,className:m})}:({id:g,className:f,fallback:m,options:y={},onBlur:p,onFocus:b,onReady:v,onChange:E,onEscape:_,onClick:A,onLoadError:S,onLoaderStart:T,onNetworksChange:L,onConfirm:k,onCancel:C,onShippingAddressChange:x,onShippingRateChange:j})=>{const N=ny(`mounts <${s}>`),P="elements"in N?N.elements:null,[O,te]=re.useState(null),G=re.useRef(null),ae=re.useRef(null),[ue,Ee]=q.useState(!1);Ga(O,"blur",p),Ga(O,"focus",b),Ga(O,"escape",_),Ga(O,"click",A),Ga(O,"loaderror",S),Ga(O,"loaderstart",T),Ga(O,"networkschange",L),Ga(O,"confirm",k),Ga(O,"cancel",C),Ga(O,"shippingaddresschange",x),Ga(O,"shippingratechange",j),Ga(O,"change",E);let oe;v&&(oe=()=>{Ee(!0),v(O)}),Ga(O,"ready",oe),re.useLayoutEffect(()=>{if(G.current===null&&ae.current!==null&&P){let K=null;P&&(K=P.create(a,y)),G.current=K,te(K),K&&K.mount(ae.current)}},[P,y]);const F=Cx(y);return re.useEffect(()=>{if(!G.current)return;const K=_x(y,F,["paymentRequest"]);K&&"update"in G.current&&G.current.update(K)},[y,F]),re.useLayoutEffect(()=>()=>{if(G.current&&typeof G.current.destroy=="function")try{G.current.destroy(),G.current=null}catch{}},[]),re.createElement(re.Fragment,null,!ue&&m,re.createElement("div",{id:g,style:{height:ue?"unset":"0px",visibility:ue?"visible":"hidden"},className:f,ref:ae}))};return u.displayName=s,u.__elementType=a,u};Lx("payment",typeof window>"u");io("PaymentElementContext");io("StripeUtilsContext");const[ED,,kx]=io("PortalProvider"),Px=()=>{const a=kx();return a&&"getContainer"in a&&a.getContainer?a.getContainer:()=>null},Xp=Ab({packageName:"@clerk/react"});function Ox(a){Xp.setMessages(a).setPackageName(a)}const jx=Ax,qx=a=>{Dx(()=>{Xp.throwMissingClerkProviderError({source:a})})};var bc=pb();const Mx=Li(bc),$x=gc({__proto__:null,default:Mx},[bc]),Ra=a=>{Ex()&&console.error(`Clerk: ${a}`)},ry=(a,...r)=>{const s={...a};for(const o of r)delete s[o];return s},Fx=a=>`You've passed multiple children components to <${a}/>. You can only pass a single child component or text.`,Ux="<UserProfile.Page /> component needs to be a direct child of `<UserProfile />` or `<UserButton />`.",Bx="<UserProfile.Link /> component needs to be a direct child of `<UserProfile />` or `<UserButton />`.",zx="<OrganizationProfile.Page /> component needs to be a direct child of `<OrganizationProfile />` or `<OrganizationSwitcher />`.",Yx="<OrganizationProfile.Link /> component needs to be a direct child of `<OrganizationProfile />` or `<OrganizationSwitcher />`.",Hx=a=>`<${a} /> can only accept <${a}.Page /> and <${a}.Link /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component.`,Vx=a=>`Missing props. <${a}.Page /> component requires the following props: url, label, labelIcon, alongside with children to be rendered inside the page.`,Xx=a=>`Missing props. <${a}.Link /> component requires the following props: url, label and labelIcon.`,Gx="<UserButton /> can only accept <UserButton.UserProfilePage />, <UserButton.UserProfileLink /> and <UserButton.MenuItems /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component.",Wx="<UserButton.MenuItems /> component can only accept <UserButton.Action /> and <UserButton.Link /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component.",Kx="<UserButton.MenuItems /> component needs to be a direct child of `<UserButton />`.",Zx="<UserButton.Action /> component needs to be a direct child of `<UserButton.MenuItems />`.",Qx="<UserButton.Link /> component needs to be a direct child of `<UserButton.MenuItems />`.",Jx="Missing props. <UserButton.Link /> component requires the following props: href, label and labelIcon.",e1="Missing props. <UserButton.Action /> component requires the following props: label.",ki=a=>r=>{try{return re.Children.only(a)}catch{const s=re.Children.toArray(a);return s.length===1&&re.isValidElement(s[0])?s[0]:Xp.throw(Fx(r))}},Pi=(a,r)=>(a||(a=r),typeof a=="string"&&(a=re.createElement("button",null,a)),a),Oi=a=>(...r)=>{if(a&&typeof a=="function")return a(...r)},wi=a=>{const[r,s]=q.useState(new Map),o=q.useRef(r),l=q.useRef(new Map),u=q.useRef(new Map);o.current=r,l.current=new Map(a.map(f=>[f.id,f.component]));const g=new Set(a.map(f=>f.id));return u.current.forEach((f,m)=>{g.has(m)||u.current.delete(m)}),a.map(f=>{const m=f.id,y=u.current.get(m);if(y)return y;const p=()=>{const v=o.current.get(m),E=l.current.get(m);return v?bc.createPortal(E,v):null},b={id:f.id,mount:v=>s(E=>new Map(E).set(m,v)),unmount:()=>s(v=>{const E=new Map(v);return E.set(m,null),E}),portal:p};return u.current.set(m,b),b})},Na=(a,r)=>!!a&&re.isValidElement(a)&&a?.type===r,Cb=(a,r)=>Ib({children:a,reorderItemsLabels:["account","security","billing","apiKeys"],LinkComponent:qi,PageComponent:ji,MenuItemsComponent:Ec,componentName:"UserProfile"},r),Rb=(a,r)=>Ib({children:a,reorderItemsLabels:["general","members","billing","apiKeys"],LinkComponent:xc,PageComponent:wc,componentName:"OrganizationProfile"},r),_b=a=>{const r=[],s=[xc,wc,Ec,ji,qi];return re.Children.forEach(a,o=>{s.some(l=>Na(o,l))||r.push(o)}),r},Ib=(a,r)=>{const{children:s,LinkComponent:o,PageComponent:l,MenuItemsComponent:u,reorderItemsLabels:g,componentName:f}=a,{allowForAnyChildren:m=!1}=r||{},y=[],p=new Map;re.Children.forEach(s,k=>{if(!Na(k,l)&&!Na(k,o)&&!Na(k,u)){k&&!m&&Ra(Hx(f));return}const{props:C}=k,{children:x,label:j,url:N,labelIcon:P}=C,O=k.key;if(Na(k,l))if(oy(C,g))y.push({label:j});else if(qu(C))y.push({label:j,labelIcon:P,children:x,url:N,portalId:sy("page",C,O,p)});else{Ra(Vx(f));return}if(Na(k,o))if(Mu(C))y.push({label:j,labelIcon:P,url:N,portalId:sy("link",C,O,p)});else{Ra(Xx(f));return}});const b=[],v=[],E=[];y.forEach((k,C)=>{if(qu(k)){b.push({component:k.children,id:k.portalId||C}),v.push({component:k.labelIcon,id:k.portalId||C});return}Mu(k)&&E.push({component:k.labelIcon,id:k.portalId||C})});const _=wi(b),A=wi(v),S=wi(E),T=[],L=[];return y.forEach((k,C)=>{if(oy(k,g)){T.push({label:k.label});return}if(qu(k)){const{portal:x,mount:j,unmount:N}=_.find(G=>G.id===(k.portalId||C)),{portal:P,mount:O,unmount:te}=A.find(G=>G.id===(k.portalId||C));T.push({label:k.label,url:k.url,mount:j,unmount:N,mountIcon:O,unmountIcon:te}),L.push({key:`content:${k.portalId||C}`,portal:x}),L.push({key:`label:${k.portalId||C}`,portal:P});return}if(Mu(k)){const{portal:x,mount:j,unmount:N}=S.find(P=>P.id===(k.portalId||C));T.push({label:k.label,url:k.url,mountIcon:j,unmountIcon:N}),L.push({key:`label:${k.portalId||C}`,portal:x});return}}),{customPages:T,customPagesPortals:L}},sy=(a,r,s,o)=>{if(s!=null)return`${a}:key:${s}`;const l=`${a}:${r.label}:${r.url}`,u=o.get(l)??0;return o.set(l,u+1),`${l}:${u}`},oy=(a,r)=>{const{children:s,label:o,url:l,labelIcon:u}=a;return!s&&!l&&!u&&r.some(g=>g===o)},qu=a=>{const{children:r,label:s,url:o,labelIcon:l}=a;return!!r&&!!o&&!!l&&!!s},Mu=a=>{const{children:r,label:s,url:o,labelIcon:l}=a;return!r&&!!o&&!!l&&!!s},t1=(a,r)=>a1({children:a,reorderItemsLabels:["manageAccount","signOut"],MenuItemsComponent:Ec,MenuActionComponent:kb,MenuLinkComponent:Pb,UserProfileLinkComponent:qi,UserProfilePageComponent:ji,allowForAnyChildren:r?.allowForAnyChildren??!1}),a1=({children:a,MenuItemsComponent:r,MenuActionComponent:s,MenuLinkComponent:o,UserProfileLinkComponent:l,UserProfilePageComponent:u,reorderItemsLabels:g,allowForAnyChildren:f=!1})=>{const m=[],y=[],p=[],b=new Map;re.Children.forEach(a,S=>{if(!Na(S,r)&&!Na(S,l)&&!Na(S,u)){S&&!f&&Ra(Gx);return}if(Na(S,l)||Na(S,u))return;const{props:T}=S;re.Children.forEach(T.children,L=>{if(!Na(L,s)&&!Na(L,o)){L&&Ra(Wx);return}const{props:k}=L,C=L.key,{label:x,labelIcon:j,href:N,onClick:P,open:O}=k;if(Na(L,s))if(iy(k,g))m.push({label:x});else if(Fu(k)){const te={label:x,labelIcon:j};if(P!==void 0)m.push({...te,onClick:P,portalId:$u("action",k,C,b)});else if(O!==void 0)m.push({...te,open:O.startsWith("/")?O:`/${O}`,portalId:$u("action",k,C,b)});else{Ra("Custom menu item must have either onClick or open property");return}}else{Ra(e1);return}if(Na(L,o))if(Uu(k))m.push({label:x,labelIcon:j,href:N,portalId:$u("link",k,C,b)});else{Ra(Jx);return}})});const v=[],E=[];m.forEach((S,T)=>{Fu(S)&&v.push({component:S.labelIcon,id:S.portalId||T}),Uu(S)&&E.push({component:S.labelIcon,id:S.portalId||T})});const _=wi(v),A=wi(E);return m.forEach((S,T)=>{if(iy(S,g)&&y.push({label:S.label}),Fu(S)){const{portal:L,mount:k,unmount:C}=_.find(j=>j.id===(S.portalId||T)),x={label:S.label,mountIcon:k,unmountIcon:C};"onClick"in S?x.onClick=S.onClick:"open"in S&&(x.open=S.open),y.push(x),p.push({key:`icon:${S.portalId||T}`,portal:L})}if(Uu(S)){const{portal:L,mount:k,unmount:C}=A.find(x=>x.id===(S.portalId||T));y.push({label:S.label,href:S.href,mountIcon:k,unmountIcon:C}),p.push({key:`icon:${S.portalId||T}`,portal:L})}}),{customMenuItems:y,customMenuItemsPortals:p}},$u=(a,r,s,o)=>{if(s!=null)return`${a}:key:${s}`;const l=r.href||r.open||"",u=`${a}:${r.label}:${l}`,g=o.get(u)??0;return o.set(u,g+1),`${u}:${g}`},iy=(a,r)=>{const{children:s,label:o,onClick:l,labelIcon:u}=a;return!s&&!l&&!u&&r.some(g=>g===o)},Fu=a=>{const{label:r,labelIcon:s,onClick:o,open:l}=a;return!!s&&!!r&&(typeof o=="function"||typeof l=="string")},Uu=a=>{const{label:r,href:s,labelIcon:o}=a;return!!s&&!!o&&!!r},n1=a=>{const r=a?.isReady;return s=>new Promise((o,l)=>{const{root:u=document?.body,selector:g,timeout:f=0}=s;if(!u){l(new Error("No root element provided"));return}let m=u;if(g&&(m=u?.querySelector(g)),r(m,g)){o();return}const y=new MutationObserver(p=>{for(const b of p)if(!m&&g&&(m=u?.querySelector(g)),(a.childList&&b.type==="childList"||a.attributes&&b.type==="attributes")&&r(m,g)){y.disconnect(),o();return}});y.observe(u,a),f>0&&setTimeout(()=>{y.disconnect(),l(new Error(`Timeout waiting for ${g}`))},f)})},r1=n1({childList:!0,subtree:!0,isReady:(a,r)=>!!a?.childElementCount&&a?.matches?.(r)&&a.childElementCount>0});function oa(a,r){const s=q.useRef(),[o,l]=q.useState("rendering");return q.useEffect(()=>{if(!a)throw new Error("Clerk: no component name provided, unable to detect mount.");if(typeof window<"u"&&!s.current){const u=`[data-clerk-component="${a}"]`,g=r?.selector;s.current=r1({selector:g?u+g:u}).then(()=>{l("rendered")}).catch(()=>{l("error")})}},[a,r?.selector]),o}const Gl=a=>"mount"in a,ly=a=>"open"in a,cy=a=>a?.map(({mountIcon:r,unmountIcon:s,...o})=>o);var Xt=class extends re.PureComponent{constructor(...a){super(...a),this.rootRef=re.createRef()}componentDidUpdate(a){if(!Gl(a)||!Gl(this.props))return;const r=ry(a.props||{},"customPages","customMenuItems","children"),s=ry(this.props.props||{},"customPages","customMenuItems","children"),o=a.props?.customPages?.length!==this.props.props?.customPages?.length,l=a.props?.customMenuItems?.length!==this.props.props?.customMenuItems?.length,u=cy(a.props?.customMenuItems),g=cy(this.props.props?.customMenuItems);(!ty(r,s)||!ty(u,g)||o||l)&&this.rootRef.current&&this.props.updateProps({node:this.rootRef.current,props:this.props.props})}componentDidMount(){this.rootRef.current&&(Gl(this.props)&&this.props.mount(this.rootRef.current,this.props.props),ly(this.props)&&this.props.open(this.props.props))}componentWillUnmount(){this.rootRef.current&&(Gl(this.props)&&this.props.unmount(this.rootRef.current),ly(this.props)&&this.props.close())}render(){const{hideRootHtmlElement:a=!1}=this.props,r={ref:this.rootRef,...this.props.rootProps,...this.props.component&&{"data-clerk-component":this.props.component}};return re.createElement(re.Fragment,null,!a&&re.createElement("div",r),this.props.children)}};const it=(a,r)=>{const s=(typeof r=="string"?r:r?.component)||a.displayName||a.name||"Component";a.displayName=s;const o=typeof r=="string"?void 0:r,l=u=>{qx(s||"withClerk");const g=jx(),f=Px();return!g.loaded&&!o?.renderWhileLoading?null:re.createElement(a,{getContainer:f,...u,component:s,clerk:g})};return l.displayName=`withClerk(${s})`,l},vc=a=>re.createElement(re.Fragment,null,a?.customPagesPortals?.map(({key:r,portal:s})=>q.createElement(s,{key:r})),a?.customMenuItemsPortals?.map(({key:r,portal:s})=>q.createElement(s,{key:r})));it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,a.loaded&&re.createElement(Xt,{component:r,mount:a.mountSignIn,unmount:a.unmountSignIn,updateProps:a.__internal_updateProps,props:o,rootProps:u}))},{component:"SignIn",renderWhileLoading:!0});it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,a.loaded&&re.createElement(Xt,{component:r,mount:a.mountSignUp,unmount:a.unmountSignUp,updateProps:a.__internal_updateProps,props:o,rootProps:u}))},{component:"SignUp",renderWhileLoading:!0});function ji({children:a}){return Ra(Ux),re.createElement(re.Fragment,null,a)}function qi({children:a}){return Ra(Bx),re.createElement(re.Fragment,null,a)}const s1=it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}},{customPages:g,customPagesPortals:f}=Cb(o.children);return re.createElement(re.Fragment,null,l&&s,re.createElement(Xt,{component:r,mount:a.mountUserProfile,unmount:a.unmountUserProfile,updateProps:a.__internal_updateProps,props:{...o,customPages:g},rootProps:u},re.createElement(vc,{customPagesPortals:f})))},{component:"UserProfile",renderWhileLoading:!0});Object.assign(s1,{Page:ji,Link:qi});const Lb=q.createContext({mount:()=>{},unmount:()=>{},updateProps:()=>{}}),o1=it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}},{customPages:g,customPagesPortals:f}=Cb(o.children,{allowForAnyChildren:!!o.__experimental_asProvider}),m={...o.userProfileProps,customPages:g},{customMenuItems:y,customMenuItemsPortals:p}=t1(o.children,{allowForAnyChildren:!!o.__experimental_asProvider}),b=_b(o.children),v={mount:a.mountUserButton,unmount:a.unmountUserButton,updateProps:a.__internal_updateProps,props:{...o,userProfileProps:m,customMenuItems:y}},E={customPagesPortals:f,customMenuItemsPortals:p};return re.createElement(Lb.Provider,{value:v},l&&s,a.loaded&&re.createElement(Xt,{component:r,...v,hideRootHtmlElement:!!o.__experimental_asProvider,rootProps:u},o.__experimental_asProvider?b:null,re.createElement(vc,E)))},{component:"UserButton",renderWhileLoading:!0});function Ec({children:a}){return Ra(Kx),re.createElement(re.Fragment,null,a)}function kb({children:a}){return Ra(Zx),re.createElement(re.Fragment,null,a)}function Pb({children:a}){return Ra(Qx),re.createElement(re.Fragment,null,a)}function i1(a){const r=q.useContext(Lb),s={...r,props:{...r.props,...a}};return re.createElement(Xt,s)}Object.assign(o1,{UserProfilePage:ji,UserProfileLink:qi,MenuItems:Ec,Action:kb,Link:Pb,__experimental_Outlet:i1});function wc({children:a}){return Ra(zx),re.createElement(re.Fragment,null,a)}function xc({children:a}){return Ra(Yx),re.createElement(re.Fragment,null,a)}const l1=it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}},{customPages:g,customPagesPortals:f}=Rb(o.children);return re.createElement(re.Fragment,null,l&&s,a.loaded&&re.createElement(Xt,{component:r,mount:a.mountOrganizationProfile,unmount:a.unmountOrganizationProfile,updateProps:a.__internal_updateProps,props:{...o,customPages:g},rootProps:u},re.createElement(vc,{customPagesPortals:f})))},{component:"OrganizationProfile",renderWhileLoading:!0});Object.assign(l1,{Page:wc,Link:xc});it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,a.loaded&&re.createElement(Xt,{component:r,mount:a.mountCreateOrganization,unmount:a.unmountCreateOrganization,updateProps:a.__internal_updateProps,props:o,rootProps:u}))},{component:"CreateOrganization",renderWhileLoading:!0});const Ob=q.createContext({mount:()=>{},unmount:()=>{},updateProps:()=>{}}),c1=it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}},{customPages:g,customPagesPortals:f}=Rb(o.children,{allowForAnyChildren:!!o.__experimental_asProvider}),m={...o.organizationProfileProps,customPages:g},y=_b(o.children),p={mount:a.mountOrganizationSwitcher,unmount:a.unmountOrganizationSwitcher,updateProps:a.__internal_updateProps,props:{...o,organizationProfileProps:m},rootProps:u,component:r};return a.__experimental_prefetchOrganizationSwitcher(),re.createElement(Ob.Provider,{value:p},re.createElement(re.Fragment,null,l&&s,a.loaded&&re.createElement(Xt,{...p,hideRootHtmlElement:!!o.__experimental_asProvider},o.__experimental_asProvider?y:null,re.createElement(vc,{customPagesPortals:f}))))},{component:"OrganizationSwitcher",renderWhileLoading:!0});function d1(a){const r=q.useContext(Ob),s={...r,props:{...r.props,...a}};return re.createElement(Xt,s)}Object.assign(c1,{OrganizationProfilePage:wc,OrganizationProfileLink:xc,__experimental_Outlet:d1});it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,a.loaded&&re.createElement(Xt,{component:r,mount:a.mountOrganizationList,unmount:a.unmountOrganizationList,updateProps:a.__internal_updateProps,props:o,rootProps:u}))},{component:"OrganizationList",renderWhileLoading:!0});it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,a.loaded&&re.createElement(Xt,{component:r,open:a.openGoogleOneTap,close:a.closeGoogleOneTap,updateProps:a.__internal_updateProps,props:o,rootProps:u}))},{component:"GoogleOneTap",renderWhileLoading:!0});it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,a.loaded&&re.createElement(Xt,{component:r,mount:a.mountWaitlist,unmount:a.unmountWaitlist,updateProps:a.__internal_updateProps,props:o,rootProps:u}))},{component:"Waitlist",renderWhileLoading:!0});it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r,{selector:'[data-component-status="ready"]'})==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,a.loaded&&re.createElement(Xt,{component:r,mount:a.mountPricingTable,unmount:a.unmountPricingTable,updateProps:a.__internal_updateProps,props:o,rootProps:u}))},{component:"PricingTable",renderWhileLoading:!0});it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,a.loaded&&re.createElement(Xt,{component:r,mount:a.mountAPIKeys,unmount:a.unmountAPIKeys,updateProps:a.__internal_updateProps,props:o,rootProps:u}))},{component:"ApiKeys",renderWhileLoading:!0});it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,a.loaded&&re.createElement(Xt,{component:r,mount:a.__internal_mountOAuthConsent,unmount:a.__internal_unmountOAuthConsent,updateProps:a.__internal_updateProps,props:o,rootProps:u}))},{component:"OAuthConsent",renderWhileLoading:!0});it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,a.loaded&&re.createElement(Xt,{component:r,mount:a.__internal_mountOAuthDeviceVerification,unmount:a.__internal_unmountOAuthDeviceVerification,updateProps:g=>{a.__internal_updateProps(g)},props:o,rootProps:u}))},{component:"OAuthDeviceVerification",renderWhileLoading:!0});it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,a.loaded&&re.createElement(Xt,{component:r,mount:a.mountUserAvatar,unmount:a.unmountUserAvatar,updateProps:a.__internal_updateProps,props:o,rootProps:u}))},{component:"UserAvatar",renderWhileLoading:!0});it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,a.loaded&&re.createElement(Xt,{component:r,mount:a.mountTaskChooseOrganization,unmount:a.unmountTaskChooseOrganization,updateProps:a.__internal_updateProps,props:o,rootProps:u}))},{component:"TaskChooseOrganization",renderWhileLoading:!0});it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,a.loaded&&re.createElement(Xt,{component:r,mount:a.mountTaskResetPassword,unmount:a.unmountTaskResetPassword,updateProps:a.__internal_updateProps,props:o,rootProps:u}))},{component:"TaskResetPassword",renderWhileLoading:!0});it(({clerk:a,component:r,fallback:s,...o})=>{const l=oa(r)==="rendering"||!a.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,a.loaded&&re.createElement(Xt,{component:r,mount:a.mountTaskSetupMFA,unmount:a.unmountTaskSetupMFA,updateProps:a.__internal_updateProps,props:o,rootProps:u}))},{component:"TaskSetupMFA",renderWhileLoading:!0});const u1=Ab({packageName:"@clerk/shared"});function p1(a){u1.setPackageName({packageName:a})}const dy=new Set,Sc=(a,r,s)=>{const o=wx()||xx(),l=a;dy.has(l)||o||(dy.add(l),console.warn(`Clerk - DEPRECATION WARNING: "${a}" is deprecated and will be removed in the next major release.
${r}`))};function f1(a){const r=a.match(/^(\d+)\.(\d+)\.(\d+)/);if(!r)return null;const[,s,o,l]=r;return{major:parseInt(s,10),minor:parseInt(o,10),patch:parseInt(l,10)}}function h1(a,r){const{major:s,minor:o,patch:l}=a;return r.some(([u,g,f,m])=>s!==u?!1:f===-1?o>g||o===g&&l>=m:o===f&&l>=m)}function g1(a,r){const s=f1(a);return s?h1(s,r):!1}it(({clerk:a,...r})=>{const{client:s,session:o}=a,l=(s.signedInSessions?.length??0)>0;return re.useEffect(()=>{o===null&&l?a.redirectToAfterSignOut():a.redirectToSignIn(r)},[]),null},"RedirectToSignIn");it(({clerk:a,...r})=>(re.useEffect(()=>{a.redirectToSignUp(r)},[]),null),"RedirectToSignUp");it(({clerk:a,...r})=>(re.useEffect(()=>{a.redirectToTasks(r)},[]),null),"RedirectToTasks");it(({clerk:a})=>(re.useEffect(()=>{Sc("RedirectToUserProfile","Use the `redirectToUserProfile()` method instead."),a.redirectToUserProfile()},[]),null),"RedirectToUserProfile");it(({clerk:a})=>(re.useEffect(()=>{Sc("RedirectToOrganizationProfile","Use the `redirectToOrganizationProfile()` method instead."),a.redirectToOrganizationProfile()},[]),null),"RedirectToOrganizationProfile");it(({clerk:a})=>(re.useEffect(()=>{Sc("RedirectToCreateOrganization","Use the `redirectToCreateOrganization()` method instead."),a.redirectToCreateOrganization()},[]),null),"RedirectToCreateOrganization");it(({clerk:a,...r})=>(re.useEffect(()=>{a.handleRedirectCallback(r)},[]),null),"AuthenticateWithRedirectCallback");typeof globalThis.__BUILD_DISABLE_RHC__>"u"&&(globalThis.__BUILD_DISABLE_RHC__=!1);function m1(){try{return g1(re.version,[[18,0,-1,0],[19,0,0,3],[19,1,1,4],[19,2,2,3],[19,3,3,0]])}catch{return!1}}m1();typeof window<"u"&&!window.global&&(window.global=typeof global>"u"?window:global);if(globalThis.__clerkSharedModules){const a=globalThis.__clerkSharedModules.react?.version;a&&a!==q.version&&console.warn(`[@clerk/ui/register] React version mismatch detected. Already registered: ${a}, current import: ${q.version}. This may cause issues with the shared @clerk/ui variant.`)}else globalThis.__clerkSharedModules={react:fb,"react-dom":$x,"react-dom/client":ZE,"react/jsx-runtime":zE};it(({clerk:a,children:r,...s})=>{const{appearance:o,getContainer:l,component:u,...g}=s;r=Pi(r,"Invite members");const f=ki(r)("InviteMembersButton"),m=()=>a.openInviteMembers({appearance:o,getContainer:l}),p={...g,onClick:async b=>(f&&typeof f=="object"&&"props"in f&&await Oi(f.props.onClick)(b),m())};return re.cloneElement(f,p)},{component:"InviteMembersButton",renderWhileLoading:!0});it(({clerk:a,children:r,...s})=>{const{appearance:o,getContainer:l,component:u,signUpFallbackRedirectUrl:g,forceRedirectUrl:f,fallbackRedirectUrl:m,signUpForceRedirectUrl:y,mode:p,initialValues:b,withSignUp:v,oauthFlow:E,..._}=s;r=Pi(r,"Sign in");const A=ki(r)("SignInButton"),S=()=>{const k={forceRedirectUrl:f,fallbackRedirectUrl:m,signUpFallbackRedirectUrl:g,signUpForceRedirectUrl:y,initialValues:b,withSignUp:v,oauthFlow:E};return p==="modal"?a.openSignIn({...k,appearance:o,getContainer:l}):a.redirectToSignIn({...k,signInFallbackRedirectUrl:m,signInForceRedirectUrl:f})},L={..._,onClick:async k=>(A&&typeof A=="object"&&"props"in A&&await Oi(A.props.onClick)(k),S())};return re.cloneElement(A,L)},{component:"SignInButton",renderWhileLoading:!0});it(({clerk:a,children:r,...s})=>{const{redirectUrl:o,getContainer:l,component:u,...g}=s;r=Pi(r,"Sign in with Metamask");const f=ki(r)("SignInWithMetamaskButton"),m=async()=>{async function b(){await a.authenticateWithMetamask({redirectUrl:o||void 0})}b()},p={...g,onClick:async b=>(await Oi(f.props.onClick)(b),m())};return re.cloneElement(f,p)},{component:"SignInWithMetamask",renderWhileLoading:!0});it(({clerk:a,children:r,...s})=>{const{redirectUrl:o="/",sessionId:l,signOutOptions:u,getContainer:g,component:f,...m}=s;u&&Sc("SignOutButton `signOutOptions`","Use the `redirectUrl` and `sessionId` props directly instead."),r=Pi(r,"Sign out");const y=ki(r)("SignOutButton"),p=()=>a.signOut({redirectUrl:o,...l!==void 0&&{sessionId:l},...u}),v={...m,onClick:async E=>(await Oi(y.props.onClick)(E),p())};return re.cloneElement(y,v)},{component:"SignOutButton",renderWhileLoading:!0});it(({clerk:a,children:r,...s})=>{const{appearance:o,unsafeMetadata:l,getContainer:u,component:g,fallbackRedirectUrl:f,forceRedirectUrl:m,signInFallbackRedirectUrl:y,signInForceRedirectUrl:p,mode:b,initialValues:v,oauthFlow:E,..._}=s;r=Pi(r,"Sign up");const A=ki(r)("SignUpButton"),S=()=>{const k={fallbackRedirectUrl:f,forceRedirectUrl:m,signInFallbackRedirectUrl:y,signInForceRedirectUrl:p,initialValues:v,oauthFlow:E};return b==="modal"?a.openSignUp({...k,appearance:o,unsafeMetadata:l,getContainer:u}):a.redirectToSignUp({...k,signUpFallbackRedirectUrl:f,signUpForceRedirectUrl:m})},L={..._,onClick:async k=>(A&&typeof A=="object"&&"props"in A&&await Oi(A.props.onClick)(k),S())};return re.cloneElement(A,L)},{component:"SignUpButton",renderWhileLoading:!0});Ox({packageName:"@clerk/react"});p1("@clerk/react");var Bu={exports:{}};const lo=a=>({...a,__type:"prebuilt_appearance"}),y1=Object.freeze(Object.defineProperty({__proto__:null,experimental_createTheme:lo},Symbol.toStringTag,{value:"Module"})),b1=ub(y1),jb=lo({name:"dark",variables:{colorBackground:"#212126",colorNeutral:"white",colorPrimary:"#ffffff",colorPrimaryForeground:"black",colorForeground:"white",colorInputForeground:"white",colorInput:"#26262B"},elements:{providerIcon__apple:{filter:"invert(1)"},providerIcon__github:{filter:"invert(1)"},providerIcon__okx_wallet:{filter:"invert(1)"},providerIcon__vercel:{filter:"invert(1)"},activeDeviceIcon:{"--cl-chassis-bottom":"#d2d2d2","--cl-chassis-back":"#e6e6e6","--cl-chassis-screen":"#e6e6e6","--cl-screen":"#111111"}}}),v1=lo({name:"shadesOfPurple",baseTheme:jb,variables:{colorBackground:"#3f3c77",colorPrimary:"#f8d80d",colorPrimaryForeground:"#38375f",colorInputForeground:"#a1fdfe",colorShimmer:"rgba(161,253,254,0.36)"}}),_r={boxShadow:"3px 3px 0px #000",border:"2px solid #000","&:focus":{boxShadow:"4px 4px 0px #000",border:"2px solid #000",transform:"scale(1.01)"},"&:active":{boxShadow:"2px 2px 0px #000",transform:"translate(1px)"}},rs={boxShadow:"3px 3px 0px #000",border:"2px solid #000"},E1=lo({name:"neobrutalism",simpleStyles:!0,variables:{colorPrimary:"#DF1B1B",colorShimmer:"rgba(255,255,255,0.64)",fontWeight:{normal:500,medium:600,bold:700}},elements:{cardBox:{boxShadow:"7px 7px 0px #000",border:"3px solid #000"},card:{borderRadius:"0"},headerSubtitle:{color:"#212126"},alternativeMethodsBlockButton:_r,socialButtonsIconButton:{..._r},selectButton:{..._r,...rs,transition:"all 0.2s ease-in-out","&:focus":{boxShadow:"4px 4px 0px #000",border:"2px solid #000",transform:"scale(1.01)"}},socialButtonsBlockButton:{..._r,color:"#212126"},profileSectionPrimaryButton:_r,profileSectionItem:{color:"#212126"},avatarImageActionsUpload:_r,menuButton:rs,menuList:rs,formButtonPrimary:_r,navbarButton:_r,formFieldAction:{fontWeight:"700"},formFieldInput:{...rs,transition:"all 0.2s ease-in-out","&:focus":{boxShadow:"4px 4px 0px #000",border:"2px solid #000",transform:"scale(1.01)"},"&:hover":{...rs,transform:"scale(1.01)"}},table:rs,tableHead:{color:"#212126"},dividerLine:{background:"#000"},dividerText:{fontWeight:"700",color:"#212126"},footer:{background:"#fff","& div":{color:"#212126"}},footerActionText:{color:"#212126"},footerActionLink:{fontWeight:"700",borderBottom:"3px solid","&:focus":{boxShadow:"none"}},actionCard:{...rs},badge:{border:"1px solid #000",background:"#fff",color:"#212126"}}}),w1=lo({name:"shadcn",cssLayerName:"components",variables:{colorBackground:"var(--card)",colorDanger:"var(--destructive)",colorForeground:"var(--card-foreground)",colorInput:"var(--input)",colorInputForeground:"var(--card-foreground)",colorModalBackdrop:"var(--color-black)",colorMuted:"var(--muted)",colorMutedForeground:"var(--muted-foreground)",colorNeutral:"var(--foreground)",colorPrimary:"var(--primary)",colorPrimaryForeground:"var(--primary-foreground)",colorRing:"var(--ring)",fontWeight:{normal:"var(--font-weight-normal)",medium:"var(--font-weight-medium)",semibold:"var(--font-weight-semibold)",bold:"var(--font-weight-semibold)"}},elements:{input:"bg-transparent dark:bg-input/30",cardBox:"shadow-sm border",popoverBox:"shadow-sm border",button:{'&[data-variant="solid"]::after':{display:"none"}},providerIcon__apple:"dark:invert",providerIcon__github:"dark:invert",providerIcon__okx_wallet:"dark:invert",providerIcon__vercel:"dark:invert"}}),x1=lo({name:"simple",simpleStyles:!0}),S1=Object.freeze(Object.defineProperty({__proto__:null,dark:jb,experimental__simple:x1,neobrutalism:E1,shadcn:w1,shadesOfPurple:v1},Symbol.toStringTag,{value:"Module"})),T1=ub(S1);var uy;function A1(){return uy||(uy=1,(function(a){var r=Object.defineProperty,s=Object.getOwnPropertyDescriptor,o=Object.getOwnPropertyNames,l=Object.prototype.hasOwnProperty,u=(y,p,b,v)=>{if(p&&typeof p=="object"||typeof p=="function")for(let E of o(p))!l.call(y,E)&&E!==b&&r(y,E,{get:()=>p[E],enumerable:!(v=s(p,E))||v.enumerable});return y},g=(y,p,b)=>(u(y,p,"default"),b&&u(b,p,"default")),f=y=>u(r({},"__esModule",{value:!0}),y),m={};a.exports=f(m),g(m,b1,a.exports),g(m,T1,a.exports)})(Bu)),Bu.exports}A1();function py(a){if(a instanceof Error)return a;if(typeof a=="string")return new Error(a);try{return new Error(JSON.stringify(a))}catch{return new Error(String(a))}}function D1({error:a,resetError:r}){return c.jsx("div",{className:"min-h-screen w-full flex items-center justify-center bg-gray-50 p-6",children:c.jsxs("div",{className:"max-w-lg w-full text-center",children:[c.jsx("h1",{className:"text-xl font-semibold text-gray-900",children:"Something went wrong"}),c.jsx("p",{className:"mt-2 text-sm text-gray-600",children:"This part of the app hit an error. The rest of the app is still running."}),null,c.jsx("button",{type:"button",onClick:r,className:"mt-4 rounded bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-700",children:"Try again"})]})})}class N1 extends q.Component{state={error:null};static getDerivedStateFromError(r){return{error:py(r)}}componentDidCatch(r,s){console.error("ErrorBoundary caught an error:",py(r),s.componentStack)}componentDidUpdate(r){this.state.error!==null&&r.resetKey!==this.props.resetKey&&this.resetError()}resetError=()=>{this.setState({error:null})};render(){const{error:r}=this.state;if(r===null)return this.props.children;const s=this.props.FallbackComponent??D1;return c.jsx(s,{error:r,resetError:this.resetError})}}function C1({showLocalChip:a=!0}){const[r,s]=q.useState(""),[,o]=xb(),l=u=>{u.preventDefault(),r&&o(`/workspace/${r}`)};return c.jsxs("main",{className:"chooser-page",children:[c.jsxs("header",{className:"chooser-top",children:[c.jsxs(ga,{href:"/",className:"studio-wordmark","aria-label":"Mapping Studio home","data-testid":"link-home",children:[c.jsx("span",{className:"wordmark-icon",children:"PM"})," Mapping Studio"]}),a&&c.jsxs("span",{className:"local-chip",children:[c.jsx("span",{className:"local-dot"}),"Browser-local workspace"]})]}),c.jsxs("section",{className:"chooser-content","aria-labelledby":"chooser-title",children:[c.jsxs("div",{className:"chooser-intro",children:[c.jsx("div",{className:"eyebrow",children:"Engineering workspace"}),c.jsx("h1",{id:"chooser-title",children:"Choose a discipline"}),c.jsx("p",{children:"Keep drawing groups organized and traceable on this device."})]}),c.jsxs("form",{className:"discipline-picker",onSubmit:l,"data-testid":"form-discipline-picker",children:[c.jsxs("div",{className:"discipline-field",children:[c.jsx("label",{htmlFor:"discipline-select",children:"Drawing type"}),c.jsxs("div",{className:"discipline-select-control",children:[c.jsxs("select",{id:"discipline-select",value:r,onChange:u=>s(u.target.value),"aria-label":"Drawing type","data-testid":"select-discipline",children:[c.jsx("option",{value:"",disabled:!0,children:"Select PFD or P&ID"}),c.jsx("option",{value:"pfd",children:"PFD — Process Flow Diagram"}),c.jsx("option",{value:"pid",children:"P&ID — Piping and Instrumentation Diagram"})]}),c.jsx(Or,{size:17,"aria-hidden":"true"})]})]}),c.jsxs("button",{className:"btn primary discipline-submit",type:"submit",disabled:!r,"data-testid":"button-open-discipline",children:["Open workspace ",c.jsx(lw,{size:16,"aria-hidden":"true"})]})]}),c.jsxs("div",{className:"chooser-foot",children:[c.jsx(ir,{size:15}),c.jsxs("span",{children:[c.jsx("strong",{children:"Stored in this browser only."})," Nothing is uploaded or shared."]})]})]}),c.jsxs("footer",{className:"chooser-footer",children:[c.jsx("span",{children:"LOCAL-FIRST ENGINEERING WORKSPACE"}),c.jsx("span",{children:"PDFs and project data stay in this browser"}),c.jsx("span",{children:"© 2026 gaurav.cbiindia"})]})]})}function R1(){return c.jsx("main",{className:"chooser-page not-found",children:c.jsxs("div",{className:"not-found-card",children:[c.jsx("div",{className:"eyebrow",children:"Page not found"}),c.jsx("h1",{children:"This workspace does not exist."}),c.jsx(ga,{href:"/",className:"btn primary","data-testid":"link-not-found-home",children:"Return to disciplines"})]})})}const Gp="pid-mapping-studio:hierarchies:v2",qb="pid-mapping-studio:hierarchies:v1",so=80,_1=128,I1=5e3,L1=64;class xi extends Error{rawValue;constructor(r,s=null){super(r),this.name="HierarchyLoadError",this.rawValue=s}}function lp(){return{version:2,pfd:[],pid:[]}}function Wp(a,r){return Object.keys(a).length===r.length&&r.every(o=>Object.prototype.hasOwnProperty.call(a,o))}function lc(a,r,s=new Set){let o=0;const l=(u,g)=>{if(g>L1)return!1;for(const f of u){if(!f||typeof f!="object"||Array.isArray(f))return!1;const m=f;if(!Wp(m,r?["id","name","kind","expanded","children"]:["id","name","expanded","children"])||typeof m.id!="string"||m.id.length===0||m.id.length>_1||typeof m.name!="string"||m.name.trim().length===0||m.name!==m.name.trim()||m.name.length>so||r&&!["technology","projects","proposals","project","proposal","client","legacy"].includes(String(m.kind))||typeof m.expanded!="boolean"||!Array.isArray(m.children)||s.has(m.id)||(s.add(m.id),o+=1,o>I1||!l(m.children,g+1)))return!1}return!0};return l(a,0)}function bi(a,r){if(a.kind==="legacy")return(r===null||r==="legacy")&&a.children.every(o=>bi(o,"legacy"));const s={technology:null,projects:"technology",proposals:"technology",project:"projects",proposal:"proposals",client:"project"};return a.kind==="client"&&r!=="project"&&r!=="proposal"||a.kind!=="client"&&s[a.kind]!==r?!1:a.kind==="technology"?a.children.filter(o=>o.kind==="projects").length===1&&a.children.filter(o=>o.kind==="proposals").length===1&&a.children.every(o=>bi(o,"technology")):a.kind==="projects"||a.kind==="proposals"?a.children.every(o=>bi(o,a.kind)):a.kind==="project"||a.kind==="proposal"?a.children.every(o=>bi(o,a.kind)):a.children.length===0}function Mb(a){if(!a||typeof a!="object"||Array.isArray(a))return!1;const r=a;if(!Wp(r,["version","pfd","pid"])||r.version!==2||!Array.isArray(r.pfd)||!Array.isArray(r.pid))return!1;const s=new Set;return lc(r.pfd,!0,s)&&lc(r.pid,!0,s)&&[...r.pfd,...r.pid].every(o=>bi(o,null))}function k1(a){if(!a||typeof a!="object"||Array.isArray(a))return!1;const r=a;if(!Wp(r,["version","pfd","pid"])||r.version!==1||!Array.isArray(r.pfd)||!Array.isArray(r.pid))return!1;const s=new Set;return lc(r.pfd,!1,s)&&lc(r.pid,!1,s)}function cp(a){return a.map(r=>({id:r.id,name:r.name,kind:"legacy",expanded:r.expanded,children:cp(r.children)}))}function P1(a){return{version:2,pfd:cp(a.pfd),pid:cp(a.pid)}}function O1(){let a;try{a=window.localStorage.getItem(Gp),a===null&&(a=window.localStorage.getItem(qb))}catch{throw new xi("Saved groups could not be read from browser storage.")}if(a===null)return lp();let r;try{r=JSON.parse(a)}catch{throw new xi("Saved group data is not valid JSON.",a)}if(Mb(r))return r;if(k1(r))return P1(r);throw new xi("Saved group data is malformed or uses an unsupported format.",a)}function j1(a){if(!Mb(a))throw new Error("Groups could not be saved because the hierarchy is invalid.");window.localStorage.setItem(Gp,JSON.stringify(a))}function tc(a,r,s){return a.map(o=>o.id===r?s(o):{...o,children:tc(o.children,r,s)})}function $b(a,r){return a.filter(s=>s.id!==r).map(s=>({...s,children:$b(s.children,r)}))}function Fb(a,r){return r?a.id===r||a.children.some(s=>Fb(s,r)):!1}function dp(a){return a.reduce((r,s)=>r+1+dp(s.children),0)}function up(a,r){if(!r)return null;for(const s of a){if(s.id===r)return s;const o=up(s.children,r);if(o)return o}return null}function Ub(a,r,s){return a.flatMap(o=>{const l=r?`${r} / ${o.name}`:o.name;return[...s(o)?[{id:o.id,label:l}]:[],...Ub(o.children,l,s)]})}function Bb(a){return Ub(a,"",r=>r.kind==="client"||r.kind==="legacy")}function q1(a,r,s){const o=r.technology.trim(),l=r.project.trim(),u=r.client.trim();if(!o||!l||!u||[o,l,u].some(A=>A.length>so))throw new Error(`Technology, project and client names must each be 1–${so} characters.`);const g=(A,S)=>A.localeCompare(S,void 0,{sensitivity:"accent"})===0,f=a.find(A=>A.kind==="technology"&&g(A.name,o)),m=f?.children.find(A=>A.kind==="projects"),y=m?.children.find(A=>A.kind==="project"&&g(A.name,l)),p=y?.children.find(A=>A.kind==="client"&&g(A.name,u));if(p)return{groups:a,clientId:p.id};const b={id:s(),name:u,kind:"client",expanded:!0,children:[]};if(!f){const A={id:s(),name:l,kind:"project",expanded:!0,children:[b]},S={id:s(),name:o,kind:"technology",expanded:!0,children:[{id:s(),name:"Projects",kind:"projects",expanded:!0,children:[A]},{id:s(),name:"Proposals",kind:"proposals",expanded:!0,children:[]}]};return{groups:[...a,S],clientId:b.id}}if(!m)throw new Error("The selected technology is missing its Projects folder.");const v=y?{...y,expanded:!0,children:[...y.children,b]}:{id:s(),name:l,kind:"project",expanded:!0,children:[b]},E={...m,expanded:!0,children:y?m.children.map(A=>A.id===y.id?v:A):[...m.children,v]},_={...f,expanded:!0,children:f.children.map(A=>A.id===m.id?E:A)};return{groups:a.map(A=>A.id===f.id?_:A),clientId:b.id}}const M1="modulepreload",$1=function(a){return"/pid-mapping-studio-app/"+a},fy={},mn=function(r,s,o){let l=Promise.resolve();if(s&&s.length>0){let m=function(y){return Promise.all(y.map(p=>Promise.resolve(p).then(b=>({status:"fulfilled",value:b}),b=>({status:"rejected",reason:b}))))};document.getElementsByTagName("link");const g=document.querySelector("meta[property=csp-nonce]"),f=g?.nonce||g?.getAttribute("nonce");l=m(s.map(y=>{if(y=$1(y),y in fy)return;fy[y]=!0;const p=y.endsWith(".css"),b=p?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${y}"]${b}`))return;const v=document.createElement("link");if(v.rel=p?"stylesheet":M1,p||(v.as="script"),v.crossOrigin="",v.href=y,f&&v.setAttribute("nonce",f),document.head.appendChild(v),p)return new Promise((E,_)=>{v.addEventListener("load",E),v.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${y}`)))})}))}function u(g){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=g,window.dispatchEvent(f),!f.defaultPrevented)throw g}return l.then(g=>{for(const f of g||[])f.status==="rejected"&&u(f.reason);return r().catch(u)})};async function F1(){const[a,r]=await Promise.all([mn(()=>import("./pdf-TYrZqVzP.js"),[]),mn(()=>import("./pdf.worker.min-_6FNnbPK.js"),[])]);return a.GlobalWorkerOptions.workerSrc=r.default,a}function U1({fileId:a,alias:r,pageCount:s,page:o,onPageChange:l,loadBytes:u,markers:g=[],onMarkerClick:f}){const m=q.useRef(null),y=q.useRef(null),[p,b]=q.useState(0),[v,E]=q.useState("loading"),[_,A]=q.useState(0),S=q.useRef(u);return S.current=u,q.useEffect(()=>{const T=y.current;if(!T)return;b(T.clientWidth);const L=new ResizeObserver(()=>b(Math.round(T.clientWidth/24)*24));return L.observe(T),()=>L.disconnect()},[]),q.useEffect(()=>{if(!p)return;let T=!1,L=null,k=null;return E("loading"),(async()=>{try{const[C,x]=await Promise.all([F1(),S.current(a)]);if(T)return;k=C.getDocument({data:new Uint8Array(x.slice(0))});const j=await k.promise;if(T)return;const N=await j.getPage(Math.min(Math.max(o,1),j.numPages)),P=N.getViewport({scale:1}),O=Math.min(window.devicePixelRatio||1,2),te=p/P.width*O,G=N.getViewport({scale:te}),ae=m.current;if(!ae||T)return;ae.width=Math.floor(G.width),ae.height=Math.floor(G.height),ae.style.width="100%";const ue=N.render({canvas:ae,canvasContext:ae.getContext("2d"),viewport:G});L=ue,await ue.promise,T||E("ready")}catch(C){if(T||C?.name==="RenderingCancelledException")return;E("error")}})(),()=>{T=!0,L?.cancel(),k?.destroy().catch(()=>{})}},[a,o,p,_]),c.jsxs("div",{className:"ppv","data-testid":"panel-source-preview",children:[c.jsxs("div",{className:"ppv-bar",children:[c.jsx("span",{className:"ppv-label","data-testid":"text-preview-label",children:"Original source PDF · not generated CAD"}),c.jsxs("div",{className:"ppv-nav",children:[c.jsx("button",{type:"button",className:"ppv-btn","aria-label":"Previous page",disabled:o<=1,onClick:()=>l(o-1),"data-testid":"button-preview-prev",children:c.jsx(mb,{size:15})}),c.jsxs("span",{"data-testid":"text-preview-page","aria-live":"polite",children:[r," · page ",o," of ",s]}),c.jsx("button",{type:"button",className:"ppv-btn","aria-label":"Next page",disabled:o>=s,onClick:()=>l(o+1),"data-testid":"button-preview-next",children:c.jsx(zp,{size:15})})]})]}),c.jsxs("div",{className:"ppv-stage",ref:y,children:[c.jsxs("div",{className:"ppv-canvas-wrap",style:{visibility:v==="ready"?"visible":"hidden"},children:[c.jsx("canvas",{ref:m,"aria-label":`Original source page ${o} of ${r}`,"data-testid":"canvas-source-preview"}),v==="ready"&&g.length>0&&c.jsx("div",{className:"ppv-markers","aria-label":"Extracted tag source locations",children:g.map((T,L)=>c.jsx("button",{className:"ppv-marker",type:"button",style:{left:`${T.location.x*100}%`,top:`${T.location.y*100}%`,width:`${Math.max(T.location.width*100,1.1)}%`,height:`${Math.max(T.location.height*100,1.2)}%`},"aria-label":`OCR location for ${T.label}; verify against the PDF`,title:`${T.label} · OCR candidate location`,onClick:()=>f?.(T.id),"data-testid":`marker-source-${T.id}-${L}`,children:c.jsx("span",{children:T.label})},`${T.id}-${T.location.pageNumber}-${L}`))})]}),g.length>0&&c.jsx("div",{className:"ppv-marker-note",role:"note",children:"Red boxes show OCR candidate locations. Confirm each tag against the original PDF."}),v==="loading"&&c.jsxs("div",{className:"ppv-overlay",role:"status","data-testid":"status-preview-loading",children:[c.jsx(ja,{size:18,className:"pdf-spin"})," Rendering page"]}),v==="error"&&c.jsxs("div",{className:"ppv-overlay ppv-error",role:"alert","data-testid":"status-preview-error",children:[c.jsx(jr,{size:18})," This page could not be shown.",c.jsx("button",{type:"button",className:"btn",onClick:()=>A(T=>T+1),"data-testid":"button-preview-retry",children:"Try again"})]})]})]})}var Ft=Uint8Array,Wa=Uint16Array,Kp=Int32Array,Tc=new Ft([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ac=new Ft([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),pp=new Ft([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),zb=function(a,r){for(var s=new Wa(31),o=0;o<31;++o)s[o]=r+=1<<a[o-1];for(var l=new Kp(s[30]),o=1;o<30;++o)for(var u=s[o];u<s[o+1];++u)l[u]=u-s[o]<<5|o;return{b:s,r:l}},Yb=zb(Tc,2),Hb=Yb.b,fp=Yb.r;Hb[28]=258,fp[258]=28;var Vb=zb(Ac,0),B1=Vb.b,hy=Vb.r,hp=new Wa(32768);for(var wt=0;wt<32768;++wt){var Ir=(wt&43690)>>1|(wt&21845)<<1;Ir=(Ir&52428)>>2|(Ir&13107)<<2,Ir=(Ir&61680)>>4|(Ir&3855)<<4,hp[wt]=((Ir&65280)>>8|(Ir&255)<<8)>>1}var kn=(function(a,r,s){for(var o=a.length,l=0,u=new Wa(r);l<o;++l)a[l]&&++u[a[l]-1];var g=new Wa(r);for(l=1;l<r;++l)g[l]=g[l-1]+u[l-1]<<1;var f;if(s){f=new Wa(1<<r);var m=15-r;for(l=0;l<o;++l)if(a[l])for(var y=l<<4|a[l],p=r-a[l],b=g[a[l]-1]++<<p,v=b|(1<<p)-1;b<=v;++b)f[hp[b]>>m]=y}else for(f=new Wa(o),l=0;l<o;++l)a[l]&&(f[l]=hp[g[a[l]-1]++]>>15-a[l]);return f}),qr=new Ft(288);for(var wt=0;wt<144;++wt)qr[wt]=8;for(var wt=144;wt<256;++wt)qr[wt]=9;for(var wt=256;wt<280;++wt)qr[wt]=7;for(var wt=280;wt<288;++wt)qr[wt]=8;var Di=new Ft(32);for(var wt=0;wt<32;++wt)Di[wt]=5;var z1=kn(qr,9,0),Y1=kn(qr,9,1),H1=kn(Di,5,0),V1=kn(Di,5,1),zu=function(a){for(var r=a[0],s=1;s<a.length;++s)a[s]>r&&(r=a[s]);return r},hn=function(a,r,s){var o=r/8|0;return(a[o]|a[o+1]<<8)>>(r&7)&s},Yu=function(a,r){var s=r/8|0;return(a[s]|a[s+1]<<8|a[s+2]<<16)>>(r&7)},Zp=function(a){return(a+7)/8|0},Mi=function(a,r,s){return(r==null||r<0)&&(r=0),(s==null||s>a.length)&&(s=a.length),new Ft(a.subarray(r,s))},X1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Sa=function(a,r,s){var o=new Error(r||X1[a]);if(o.code=a,Error.captureStackTrace&&Error.captureStackTrace(o,Sa),!s)throw o;return o},G1=function(a,r,s,o){var l=a.length,u=o?o.length:0;if(!l||r.f&&!r.l)return s||new Ft(0);var g=!s,f=g||r.i!=2,m=r.i;g&&(s=new Ft(l*3));var y=function(bt){var Ze=s.length;if(bt>Ze){var qt=new Ft(Math.max(Ze*2,bt));qt.set(s),s=qt}},p=r.f||0,b=r.p||0,v=r.b||0,E=r.l,_=r.d,A=r.m,S=r.n,T=l*8;do{if(!E){p=hn(a,b,1);var L=hn(a,b+1,3);if(b+=3,L)if(L==1)E=Y1,_=V1,A=9,S=5;else if(L==2){var j=hn(a,b,31)+257,N=hn(a,b+10,15)+4,P=j+hn(a,b+5,31)+1;b+=14;for(var O=new Ft(P),te=new Ft(19),G=0;G<N;++G)te[pp[G]]=hn(a,b+G*3,7);b+=N*3;for(var ae=zu(te),ue=(1<<ae)-1,Ee=kn(te,ae,1),G=0;G<P;){var oe=Ee[hn(a,b,ue)];b+=oe&15;var k=oe>>4;if(k<16)O[G++]=k;else{var F=0,K=0;for(k==16?(K=3+hn(a,b,3),b+=2,F=O[G-1]):k==17?(K=3+hn(a,b,7),b+=3):k==18&&(K=11+hn(a,b,127),b+=7);K--;)O[G++]=F}}var ce=O.subarray(0,j),we=O.subarray(j);A=zu(ce),S=zu(we),E=kn(ce,A,1),_=kn(we,S,1)}else Sa(1);else{var k=Zp(b)+4,C=a[k-4]|a[k-3]<<8,x=k+C;if(x>l){m&&Sa(0);break}f&&y(v+C),s.set(a.subarray(k,x),v),r.b=v+=C,r.p=b=x*8,r.f=p;continue}if(b>T){m&&Sa(0);break}}f&&y(v+131072);for(var M=(1<<A)-1,ee=(1<<S)-1,z=b;;z=b){var F=E[Yu(a,b)&M],V=F>>4;if(b+=F&15,b>T){m&&Sa(0);break}if(F||Sa(2),V<256)s[v++]=V;else if(V==256){z=b,E=null;break}else{var ie=V-254;if(V>264){var G=V-257,ge=Tc[G];ie=hn(a,b,(1<<ge)-1)+Hb[G],b+=ge}var be=_[Yu(a,b)&ee],Ue=be>>4;be||Sa(3),b+=be&15;var we=B1[Ue];if(Ue>3){var ge=Ac[Ue];we+=Yu(a,b)&(1<<ge)-1,b+=ge}if(b>T){m&&Sa(0);break}f&&y(v+131072);var Re=v+ie;if(v<we){var ut=u-we,tt=Math.min(we,Re);for(ut+v<0&&Sa(3);v<tt;++v)s[v]=o[ut+v]}for(;v<Re;++v)s[v]=s[v-we]}}r.l=E,r.p=z,r.b=v,r.f=p,E&&(p=1,r.m=A,r.d=_,r.n=S)}while(!p);return v!=s.length&&g?Mi(s,0,v):s.subarray(0,v)},tr=function(a,r,s){s<<=r&7;var o=r/8|0;a[o]|=s,a[o+1]|=s>>8},ii=function(a,r,s){s<<=r&7;var o=r/8|0;a[o]|=s,a[o+1]|=s>>8,a[o+2]|=s>>16},Hu=function(a,r){for(var s=[],o=0;o<a.length;++o)a[o]&&s.push({s:o,f:a[o]});var l=s.length,u=s.slice();if(!l)return{t:Gb,l:0};if(l==1){var g=new Ft(s[0].s+1);return g[s[0].s]=1,{t:g,l:1}}s.sort(function(x,j){return x.f-j.f}),s.push({s:-1,f:25001});var f=s[0],m=s[1],y=0,p=1,b=2;for(s[0]={s:-1,f:f.f+m.f,l:f,r:m};p!=l-1;)f=s[s[y].f<s[b].f?y++:b++],m=s[y!=p&&s[y].f<s[b].f?y++:b++],s[p++]={s:-1,f:f.f+m.f,l:f,r:m};for(var v=u[0].s,o=1;o<l;++o)u[o].s>v&&(v=u[o].s);var E=new Wa(v+1),_=gp(s[p-1],E,0);if(_>r){var o=0,A=0,S=_-r,T=1<<S;for(u.sort(function(j,N){return E[N.s]-E[j.s]||j.f-N.f});o<l;++o){var L=u[o].s;if(E[L]>r)A+=T-(1<<_-E[L]),E[L]=r;else break}for(A>>=S;A>0;){var k=u[o].s;E[k]<r?A-=1<<r-E[k]++-1:++o}for(;o>=0&&A;--o){var C=u[o].s;E[C]==r&&(--E[C],++A)}_=r}return{t:new Ft(E),l:_}},gp=function(a,r,s){return a.s==-1?Math.max(gp(a.l,r,s+1),gp(a.r,r,s+1)):r[a.s]=s},gy=function(a){for(var r=a.length;r&&!a[--r];);for(var s=new Wa(++r),o=0,l=a[0],u=1,g=function(m){s[o++]=m},f=1;f<=r;++f)if(a[f]==l&&f!=r)++u;else{if(!l&&u>2){for(;u>138;u-=138)g(32754);u>2&&(g(u>10?u-11<<5|28690:u-3<<5|12305),u=0)}else if(u>3){for(g(l),--u;u>6;u-=6)g(8304);u>2&&(g(u-3<<5|8208),u=0)}for(;u--;)g(l);u=1,l=a[f]}return{c:s.subarray(0,o),n:r}},li=function(a,r){for(var s=0,o=0;o<r.length;++o)s+=a[o]*r[o];return s},Xb=function(a,r,s){var o=s.length,l=Zp(r+2);a[l]=o&255,a[l+1]=o>>8,a[l+2]=a[l]^255,a[l+3]=a[l+1]^255;for(var u=0;u<o;++u)a[l+u+4]=s[u];return(l+4+o)*8},my=function(a,r,s,o,l,u,g,f,m,y,p){tr(r,p++,s),++l[256];for(var b=Hu(l,15),v=b.t,E=b.l,_=Hu(u,15),A=_.t,S=_.l,T=gy(v),L=T.c,k=T.n,C=gy(A),x=C.c,j=C.n,N=new Wa(19),P=0;P<L.length;++P)++N[L[P]&31];for(var P=0;P<x.length;++P)++N[x[P]&31];for(var O=Hu(N,7),te=O.t,G=O.l,ae=19;ae>4&&!te[pp[ae-1]];--ae);var ue=y+5<<3,Ee=li(l,qr)+li(u,Di)+g,oe=li(l,v)+li(u,A)+g+14+3*ae+li(N,te)+2*N[16]+3*N[17]+7*N[18];if(m>=0&&ue<=Ee&&ue<=oe)return Xb(r,p,a.subarray(m,m+y));var F,K,ce,we;if(tr(r,p,1+(oe<Ee)),p+=2,oe<Ee){F=kn(v,E,0),K=v,ce=kn(A,S,0),we=A;var M=kn(te,G,0);tr(r,p,k-257),tr(r,p+5,j-1),tr(r,p+10,ae-4),p+=14;for(var P=0;P<ae;++P)tr(r,p+3*P,te[pp[P]]);p+=3*ae;for(var ee=[L,x],z=0;z<2;++z)for(var V=ee[z],P=0;P<V.length;++P){var ie=V[P]&31;tr(r,p,M[ie]),p+=te[ie],ie>15&&(tr(r,p,V[P]>>5&127),p+=V[P]>>12)}}else F=z1,K=qr,ce=H1,we=Di;for(var P=0;P<f;++P){var ge=o[P];if(ge>255){var ie=ge>>18&31;ii(r,p,F[ie+257]),p+=K[ie+257],ie>7&&(tr(r,p,ge>>23&31),p+=Tc[ie]);var be=ge&31;ii(r,p,ce[be]),p+=we[be],be>3&&(ii(r,p,ge>>5&8191),p+=Ac[be])}else ii(r,p,F[ge]),p+=K[ge]}return ii(r,p,F[256]),p+K[256]},W1=new Kp([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Gb=new Ft(0),K1=function(a,r,s,o,l,u){var g=u.z||a.length,f=new Ft(o+g+5*(1+Math.ceil(g/7e3))+l),m=f.subarray(o,f.length-l),y=u.l,p=(u.r||0)&7;if(r){p&&(m[0]=u.r>>3);for(var b=W1[r-1],v=b>>13,E=b&8191,_=(1<<s)-1,A=u.p||new Wa(32768),S=u.h||new Wa(_+1),T=Math.ceil(s/3),L=2*T,k=function(Gt){return(a[Gt]^a[Gt+1]<<T^a[Gt+2]<<L)&_},C=new Kp(25e3),x=new Wa(288),j=new Wa(32),N=0,P=0,O=u.i||0,te=0,G=u.w||0,ae=0;O+2<g;++O){var ue=k(O),Ee=O&32767,oe=S[ue];if(A[Ee]=oe,S[ue]=Ee,G<=O){var F=g-O;if((N>7e3||te>24576)&&(F>423||!y)){p=my(a,m,0,C,x,j,P,te,ae,O-ae,p),te=N=P=0,ae=O;for(var K=0;K<286;++K)x[K]=0;for(var K=0;K<30;++K)j[K]=0}var ce=2,we=0,M=E,ee=Ee-oe&32767;if(F>2&&ue==k(O-ee))for(var z=Math.min(v,F)-1,V=Math.min(32767,O),ie=Math.min(258,F);ee<=V&&--M&&Ee!=oe;){if(a[O+ce]==a[O+ce-ee]){for(var ge=0;ge<ie&&a[O+ge]==a[O+ge-ee];++ge);if(ge>ce){if(ce=ge,we=ee,ge>z)break;for(var be=Math.min(ee,ge-2),Ue=0,K=0;K<be;++K){var Re=O-ee+K&32767,ut=A[Re],tt=Re-ut&32767;tt>Ue&&(Ue=tt,oe=Re)}}}Ee=oe,oe=A[Ee],ee+=Ee-oe&32767}if(we){C[te++]=268435456|fp[ce]<<18|hy[we];var bt=fp[ce]&31,Ze=hy[we]&31;P+=Tc[bt]+Ac[Ze],++x[257+bt],++j[Ze],G=O+ce,++N}else C[te++]=a[O],++x[a[O]]}}for(O=Math.max(O,G);O<g;++O)C[te++]=a[O],++x[a[O]];p=my(a,m,y,C,x,j,P,te,ae,O-ae,p),y||(u.r=p&7|m[p/8|0]<<3,p-=7,u.h=S,u.p=A,u.i=O,u.w=G)}else{for(var O=u.w||0;O<g+y;O+=65535){var qt=O+65535;qt>=g&&(m[p/8|0]=y,qt=g),p=Xb(m,p+1,a.subarray(O,qt))}u.i=g}return Mi(f,0,o+Zp(p)+l)},Z1=(function(){for(var a=new Int32Array(256),r=0;r<256;++r){for(var s=r,o=9;--o;)s=(s&1&&-306674912)^s>>>1;a[r]=s}return a})(),Q1=function(){var a=-1;return{p:function(r){for(var s=a,o=0;o<r.length;++o)s=Z1[s&255^r[o]]^s>>>8;a=s},d:function(){return~a}}},J1=function(a,r,s,o,l){if(!l&&(l={l:1},r.dictionary)){var u=r.dictionary.subarray(-32768),g=new Ft(u.length+a.length);g.set(u),g.set(a,u.length),a=g,l.w=u.length}return K1(a,r.level==null?6:r.level,r.mem==null?l.l?Math.ceil(Math.max(8,Math.min(13,Math.log(a.length)))*1.5):20:12+r.mem,s,o,l)},Wb=function(a,r){var s={};for(var o in a)s[o]=a[o];for(var o in r)s[o]=r[o];return s},Ln=function(a,r){return a[r]|a[r+1]<<8},rn=function(a,r){return(a[r]|a[r+1]<<8|a[r+2]<<16|a[r+3]<<24)>>>0},Vu=function(a,r){return rn(a,r)+rn(a,r+4)*4294967296},ha=function(a,r,s){for(;s;++r)a[r]=s,s>>>=8};function eS(a,r){return J1(a,r||{},0,0)}function tS(a,r){return G1(a,{i:2},r&&r.out,r&&r.dictionary)}var Kb=function(a,r,s,o){for(var l in a){var u=a[l],g=r+l,f=o;Array.isArray(u)&&(f=Wb(o,u[1]),u=u[0]),ArrayBuffer.isView(u)?s[g]=[u,f]:(s[g+="/"]=[new Ft(0),f],Kb(u,g,s,o))}},yy=typeof TextEncoder<"u"&&new TextEncoder,mp=typeof TextDecoder<"u"&&new TextDecoder,aS=0;try{mp.decode(Gb,{stream:!0}),aS=1}catch{}var nS=function(a){for(var r="",s=0;;){var o=a[s++],l=(o>127)+(o>223)+(o>239);if(s+l>a.length)return{s:r,r:Mi(a,s-1)};l?l==3?(o=((o&15)<<18|(a[s++]&63)<<12|(a[s++]&63)<<6|a[s++]&63)-65536,r+=String.fromCharCode(55296|o>>10,56320|o&1023)):l&1?r+=String.fromCharCode((o&31)<<6|a[s++]&63):r+=String.fromCharCode((o&15)<<12|(a[s++]&63)<<6|a[s++]&63):r+=String.fromCharCode(o)}};function yp(a,r){var s;if(yy)return yy.encode(a);for(var o=a.length,l=new Ft(a.length+(a.length>>1)),u=0,g=function(y){l[u++]=y},s=0;s<o;++s){if(u+5>l.length){var f=new Ft(u+8+(o-s<<1));f.set(l),l=f}var m=a.charCodeAt(s);m<128||r?g(m):m<2048?(g(192|m>>6),g(128|m&63)):m>55295&&m<57344?(m=65536+(m&1047552)|a.charCodeAt(++s)&1023,g(240|m>>18),g(128|m>>12&63),g(128|m>>6&63),g(128|m&63)):(g(224|m>>12),g(128|m>>6&63),g(128|m&63))}return Mi(l,0,u)}function rS(a,r){if(r){for(var s="",o=0;o<a.length;o+=16384)s+=String.fromCharCode.apply(null,a.subarray(o,o+16384));return s}else{if(mp)return mp.decode(a);var l=nS(a),u=l.s,s=l.r;return s.length&&Sa(8),u}}var sS=function(a,r){return r+30+Ln(a,r+26)+Ln(a,r+28)},oS=function(a,r,s){var o=Ln(a,r+28),l=Ln(a,r+30),u=rS(a.subarray(r+46,r+46+o),!(Ln(a,r+8)&2048)),g=r+46+o,f=iS(a,g,l,s,rn(a,r+20),rn(a,r+24),rn(a,r+42)),m=f[0],y=f[1],p=f[2];return[Ln(a,r+10),m,y,u,g+l+Ln(a,r+32),p]},iS=function(a,r,s,o,l,u,g){var f=l==4294967295,m=u==4294967295,y=g==4294967295,p=r+s,b=f+m+y;if(o&&b){for(;r+4<p;r+=4+Ln(a,r+2))if(Ln(a,r)==1)return[f?Vu(a,r+4+8*m):l,m?Vu(a,r+4):u,y?Vu(a,r+4+8*(m+f)):g,1];o<2&&Sa(13)}return[l,u,g,0]},bp=function(a){var r=0;if(a)for(var s in a){var o=a[s].length;o>65535&&Sa(9),r+=o+4}return r},by=function(a,r,s,o,l,u,g,f){var m=o.length,y=s.extra,p=f&&f.length,b=bp(y);ha(a,r,g!=null?33639248:67324752),r+=4,g!=null&&(a[r++]=20,a[r++]=s.os),a[r]=20,r+=2,a[r++]=s.flag<<1|(u<0&&8),a[r++]=l&&8,a[r++]=s.compression&255,a[r++]=s.compression>>8;var v=new Date(s.mtime==null?Date.now():s.mtime),E=v.getFullYear()-1980;if((E<0||E>119)&&Sa(10),ha(a,r,E<<25|v.getMonth()+1<<21|v.getDate()<<16|v.getHours()<<11|v.getMinutes()<<5|v.getSeconds()>>1),r+=4,u!=-1&&(ha(a,r,s.crc),ha(a,r+4,u<0?-u-2:u),ha(a,r+8,s.size)),ha(a,r+12,m),ha(a,r+14,b),r+=16,g!=null&&(ha(a,r,p),ha(a,r+6,s.attrs),ha(a,r+10,g),r+=14),a.set(o,r),r+=m,b)for(var _ in y){var A=y[_],S=A.length;ha(a,r,+_),ha(a,r+2,S),a.set(A,r+4),r+=4+S}return p&&(a.set(f,r),r+=p),r},lS=function(a,r,s,o,l){ha(a,r,101010256),ha(a,r+8,s),ha(a,r+10,s),ha(a,r+12,o),ha(a,r+16,l)};function cS(a,r){r||(r={});var s={},o=[];Kb(a,"",s,r);var l=0,u=0;for(var g in s){var f=s[g],m=f[0],y=f[1],p=y.level==0?0:8,b=yp(g),v=b.length,E=y.comment,_=E&&yp(E),A=_&&_.length,S=bp(y.extra);v>65535&&Sa(11);var T=p?eS(m,y):m,L=T.length,k=Q1();k.p(m),o.push(Wb(y,{size:m.length,crc:k.d(),c:T,f:b,m:_,u:v!=g.length||_&&E.length!=A,o:l,compression:p})),l+=30+v+S+L,u+=76+2*(v+S)+(A||0)+L}for(var C=new Ft(u+22),x=l,j=u-l,N=0;N<o.length;++N){var b=o[N];by(C,b.o,b,b.f,b.u,b.c.length);var P=30+b.f.length+bp(b.extra);C.set(b.c,b.o+P),by(C,l,b,b.f,b.u,b.c.length,b.o,b.m),l+=16+P+(b.m?b.m.length:0)}return lS(C,l,o.length,j,x),C}function vy(a,r){for(var s={},o=a.length-22;rn(a,o)!=101010256;--o)(!o||a.length-o>65558)&&Sa(13);var l=Ln(a,o+8);if(!l)return{};var u=rn(a,o+16),g=rn(a,o-20)==117853008;if(g){var f=rn(a,o-12);g=rn(a,f)==101075792,g&&(l=rn(a,f+32),u=rn(a,f+48))}for(var m=0;m<l;++m){var y=oS(a,u,g),p=y[0],b=y[1],v=y[2],E=y[3],_=y[4],A=y[5],S=sS(a,A);u=_,p?p==8?s[E]=tS(a.subarray(S,S+b),{out:new Ft(v)}):Sa(14,"unknown compression type "+p):s[E]=Mi(a,S,S+b)}return s}const Ey="DIAGNOSTIC_README.txt";function dS(a){return(a.split(/[\\/]/).pop()??"").replace(/[\u0000-\u001f<>:"/\\|?*]/g,"_").trim().replace(/^[. ]+|[. ]+$/g,"")||"diagnostic-file"}function uS(a,r){const s=a.lastIndexOf("."),o=s>0?a.slice(0,s):a,l=s>0?a.slice(s):"";let u=a,g=2;for(;r.has(u.toLocaleLowerCase());)u=`${o}-${g}${l}`,g+=1;return r.add(u.toLocaleLowerCase()),u}function pS(a){if(a.length===0)throw new Error("Add at least one diagnostic file before downloading the ZIP.");const r=Object.create(null),s=new Set([Ey.toLocaleLowerCase()]),o=[];return a.forEach((l,u)=>{const g=uS(dS(l.name),s);r[g]=l.bytes,o.push(`${String(u+1).padStart(2,"0")}. ${g} | ${l.bytes.byteLength} bytes | ${l.mimeType||"type not provided"}`)}),r[Ey]=yp(["P&ID Mapping Studio diagnostic bundle","Files were selected locally. The app did not upload them to a server.","","Files included:",...o,""].join(`
`)),cS(r,{level:1})}const fS=200*1024*1024;function wy(a){return a<1024?`${a} B`:a<1024*1024?`${(a/1024).toFixed(1)} KB`:`${(a/(1024*1024)).toFixed(1)} MB`}function hS(){const[a,r]=q.useState([]),[s,o]=q.useState(!1),[l,u]=q.useState(""),[g,f]=q.useState(""),m=q.useMemo(()=>a.reduce((v,E)=>v+E.size,0),[a]),y=v=>{if(u(""),f(""),v.length===0)return;const E=new Set(a.map(S=>`${S.name}:${S.size}:${S.lastModified}`)),_=v.filter(S=>{const T=`${S.name}:${S.size}:${S.lastModified}`;return E.has(T)?!1:(E.add(T),!0)});if(m+_.reduce((S,T)=>S+T.size,0)>fS){f("The selected files exceed the 200 MB bundle limit. Remove some files and try again.");return}r(S=>[...S,..._]),_.length<v.length&&u(`${v.length-_.length} duplicate file(s) were skipped.`)},p=v=>{r(E=>E.filter(_=>_!==v)),u(""),f("")},b=async()=>{if(!(a.length===0||s)){o(!0),u(""),f("");try{const v=await Promise.all(a.map(async L=>({name:L.name,mimeType:L.type,bytes:new Uint8Array(await L.arrayBuffer())}))),E=pS(v),_=new Uint8Array(E.byteLength);_.set(E);const A=new Blob([_.buffer],{type:"application/zip"}),S=URL.createObjectURL(A),T=document.createElement("a");T.href=S,T.download="pid-mapping-diagnostics.zip",T.click(),window.setTimeout(()=>URL.revokeObjectURL(S),5e3),u(`ZIP ready with ${a.length} file(s). Attach pid-mapping-diagnostics.zip to the chat.`)}catch(v){f(v instanceof Error?v.message:"The diagnostic ZIP could not be created.")}finally{o(!1)}}};return c.jsxs("section",{className:"diagnostic-upload-panel","aria-labelledby":"diagnostic-upload-title","data-testid":"panel-diagnostic-upload",children:[c.jsxs("div",{className:"diagnostic-upload-heading",children:[c.jsxs("div",{className:"diagnostic-upload-copy",children:[c.jsx("span",{className:"diagnostic-upload-kicker",children:"LOCAL DIAGNOSTICS"}),c.jsx("h3",{id:"diagnostic-upload-title",children:"Share run files"}),c.jsx("p",{children:"Select AutoCAD logs, DXF/DWG, ZIP, JSON, scripts, screenshots, or other files."})]}),c.jsxs("div",{className:"diagnostic-upload-actions",children:[c.jsxs("label",{className:"btn primary diagnostic-upload-select","data-testid":"label-add-diagnostic-files",children:[c.jsx(ds,{size:16})," Add files",c.jsx("input",{type:"file",multiple:!0,"aria-label":"Choose diagnostic files from this device","data-testid":"input-add-diagnostic-files",onChange:v=>{y(Array.from(v.currentTarget.files??[])),v.currentTarget.value=""}})]}),c.jsxs("button",{className:"btn primary",type:"button",onClick:()=>{b()},disabled:a.length===0||s,"data-testid":"button-download-diagnostic-zip",children:[s?c.jsx(ja,{size:16,className:"diagnostic-upload-spin"}):c.jsx(Bp,{size:16}),s?"Preparing ZIP…":"Download one ZIP"]}),c.jsxs("button",{className:"btn subtle",type:"button",onClick:()=>{r([]),u(""),f("")},disabled:a.length===0||s,"data-testid":"button-clear-diagnostic-files",children:[c.jsx(is,{size:15})," Clear"]})]})]}),c.jsxs("div",{className:"diagnostic-upload-privacy","data-testid":"text-diagnostic-local-only",children:[c.jsx(ir,{size:15}),c.jsxs("span",{children:[c.jsx("strong",{children:"Files stay on this device."})," Nothing is sent to a server. Download one ZIP, then attach it to the chat to share it."]})]}),c.jsxs("div",{className:"diagnostic-upload-count","data-testid":"text-diagnostic-file-count",children:[a.length," file(s) selected · ",wy(m)," of 200 MB"]}),a.length>0&&c.jsx("ul",{className:"diagnostic-upload-list","aria-label":"Selected diagnostic files","data-testid":"list-diagnostic-files",children:a.map((v,E)=>c.jsxs("li",{"data-testid":`row-diagnostic-file-${E}`,children:[c.jsx(or,{size:15,"aria-hidden":"true"}),c.jsx("span",{className:"diagnostic-upload-file-name",title:v.name,children:v.name}),c.jsx("span",{className:"diagnostic-upload-file-size",children:wy(v.size)}),c.jsx("button",{type:"button",className:"diagnostic-upload-remove",onClick:()=>p(v),"aria-label":`Remove ${v.name}`,"data-testid":`button-remove-diagnostic-file-${E}`,children:c.jsx(ip,{size:16})})]},`${v.name}:${v.size}:${v.lastModified}:${E}`))}),l&&c.jsx("p",{className:"diagnostic-upload-status",role:"status","data-testid":"status-diagnostic-upload",children:l}),g&&c.jsx("p",{className:"diagnostic-upload-error",role:"alert","data-testid":"error-diagnostic-upload",children:g})]})}const Xu="STANDARD",gS="STANDARD";function mS(a,r,s){const o=a(),l=a(),u=a(),g=a(),f=a(),m=a(),y=a(),p=a(),b=a();function v(x,j,N){const P=a();return x(0,"TABLE"),x(2,j),x(5,P),x(330,"0"),x(100,"AcDbSymbolTable"),x(70,N),P}function E(x,j,N,P,O=a()){return x(0,j),x(j==="DIMSTYLE"?105:5,O),x(330,N),x(100,"AcDbSymbolTableRecord"),x(100,P),O}function _(x){const j=v(x,"VPORT",1);E(x,"VPORT",j,"AcDbViewportTableRecord"),x(2,"*ACTIVE"),x(70,0),x(10,0),x(20,0),x(11,1),x(21,1),x(12,r/2),x(22,s/2),x(13,0),x(23,0),x(14,10),x(24,10),x(15,10),x(25,10),x(16,0),x(26,0),x(36,1),x(17,0),x(27,0),x(37,0),x(40,s*1.1),x(41,r/s),x(42,50),x(43,0),x(44,0),x(50,0),x(51,0),x(71,0),x(72,1e3),x(73,1),x(74,3),x(75,0),x(76,0),x(77,0),x(78,0),x(281,0),x(0,"ENDTAB")}function A(x,j){for(const te of["VIEW","UCS"])v(x,te,0),x(0,"ENDTAB");const N=v(x,"APPID",1);E(x,"APPID",N,"AcDbRegAppTableRecord"),x(2,"ACAD"),x(70,0),x(0,"ENDTAB");const P=v(x,"DIMSTYLE",1);x(100,"AcDbDimStyleTable"),x(71,0),E(x,"DIMSTYLE",P,"AcDbDimStyleTableRecord"),x(2,gS),x(70,0),x(40,1),x(140,2.5),x(340,j),x(0,"ENDTAB");const O=v(x,"BLOCK_RECORD",2);for(const[te,G,ae]of[["*Model_Space",m,p],["*Paper_Space",y,b]])E(x,"BLOCK_RECORD",O,"AcDbBlockTableRecord",G),x(2,te),x(340,ae),x(70,4),x(280,1),x(281,0);x(0,"ENDTAB")}function S(x){x(0,"SECTION"),x(2,"BLOCKS");for(const[j,N]of[["*Model_Space",m],["*Paper_Space",y]])x(0,"BLOCK"),x(5,a()),x(330,N),x(100,"AcDbEntity"),x(8,"0"),x(100,"AcDbBlockBegin"),x(2,j),x(70,0),x(10,0),x(20,0),x(30,0),x(3,j),x(1,""),x(0,"ENDBLK"),x(5,a()),x(330,N),x(100,"AcDbEntity"),x(8,"0"),x(100,"AcDbBlockEnd");x(0,"ENDSEC")}function T(x,j,N,P,O=!1){x(0,O?"ACDBDICTIONARYWDFLT":"DICTIONARY"),x(5,j),x(330,N),x(100,"AcDbDictionary"),x(280,0),x(281,1);for(const[te,G]of P)x(3,te),x(350,G);O&&(x(100,"AcDbDictionaryWithDefault"),x(340,f))}function L(x,j,N,P,O){x(0,"LAYOUT"),x(5,N),x(330,u),x(100,"AcDbPlotSettings"),x(1,""),x(4,""),x(6,"");for(const te of[40,41,42,43])x(te,0);x(44,r),x(45,s);for(const te of[46,47,48,49,140,141])x(te,0);x(142,1),x(143,1),x(70,O===0?1024:0),x(72,1),x(73,0),x(74,5),x(7,""),x(75,16),x(76,0),x(77,2),x(78,300),x(147,1),x(148,0),x(149,0),x(100,"AcDbLayout"),x(1,j),x(70,1),x(71,O),x(10,0),x(20,0),x(11,r),x(21,s),x(12,0),x(22,0),x(32,0),x(14,0),x(24,0),x(34,0),x(15,r),x(25,s),x(35,0),x(146,0),x(13,0),x(23,0),x(33,0),x(16,1),x(26,0),x(36,0),x(17,0),x(27,1),x(37,0),x(76,1),x(330,P)}function k(x){x(0,"SECTION"),x(2,"OBJECTS"),T(x,o,"0",[["ACAD_GROUP",l],["ACAD_LAYOUT",u],["ACAD_PLOTSTYLENAME",g]]),T(x,l,o,[]),T(x,u,o,[["Model",p],["Layout1",b]]),T(x,g,o,[["Normal",f]],!0),x(0,"ACDBPLACEHOLDER"),x(5,f),x(330,g),L(x,"Model",p,m,0),L(x,"Layout1",b,y,1),x(0,"ENDSEC")}function C(x){x(0,"SECTION"),x(2,"CLASSES");for(const[j,N,P]of[["LAYOUT","AcDbLayout",2],["ACDBDICTIONARYWDFLT","AcDbDictionaryWithDefault",1],["ACDBPLACEHOLDER","AcDbPlaceHolder",1]])x(0,"CLASS"),x(1,j),x(2,N),x(3,"ObjectDBX Classes"),x(90,0),x(91,P),x(280,0),x(281,0);x(0,"ENDSEC")}return{modelSpace:m,normalPlotStyle:f,beginTable:v,tableRecord:E,writeViewport:_,writeRemainingTables:A,writeBlocks:S,writeObjects:k,writeClasses:C}}function Gu(a){if(!Number.isFinite(a))throw new Error("A PDF coordinate is not a finite number.");return Number(a.toFixed(7)).toString()}function yS(a){return a.replace(/[\r\n\t]/g," ").replace(/\\/g,"\\\\").replace(/[^\x20-\x7e]/g,r=>`\\U+${r.charCodeAt(0).toString(16).toUpperCase().padStart(4,"0")}`)}const xy=/[<>\/\\":;?*|,=\u0000-\u001f\u007f]/;function Zb(a){const r=a.replace(/^\uFEFF/,"").split(/\r?\n/);for(;r.at(-1)==="";)r.pop();if(!r.length||r.length%2!==0)throw new Error("DXF export rejected: the output does not contain complete group-code/value pairs.");const s=[];for(let o=0;o<r.length;o+=2){const l=Number(r[o].trim());if(!/^\d+$/.test(r[o].trim())||!Number.isInteger(l)||r[o+1]===void 0)throw new Error(`DXF export rejected: malformed group-code/value pair at line ${o+1}.`);s.push({code:l,value:r[o+1]})}if(s.at(-1)?.code!==0||s.at(-1)?.value!=="EOF")throw new Error("DXF export rejected: the output is incomplete (missing EOF).");return s}function bS(a,r,s=0){return!a||a.trim()!==a||a.length>255?!1:r==="BLOCK_RECORD"&&/^\*[A-Za-z0-9_.$-]+$/.test(a)||r==="VPORT"&&a.toUpperCase()==="*ACTIVE"?!0:s&16&&a.includes("|")?a.split("|").every(o=>o.length>0&&!xy.test(o)):!xy.test(a)}function Qb(a,r,s,o=[]){const l=new Set;let u=!1,g=!1;for(let f=0;f<a.length;f+=1){const m=a[f];if(m.code===0&&m.value==="SECTION"&&a[f+1]?.code===2&&a[f+1]?.value==="TABLES"){u=!0,g=!0,f+=1;continue}if(!u)continue;if(m.code===0&&m.value==="ENDSEC"){u=!1;continue}if(m.code!==0||m.value!=="TABLE")continue;const y=a[f+1];if(y?.code!==2||!y.value.trim())throw new Error("DXF export rejected: a symbol table has a blank or missing table name.");const p=y.value.toUpperCase();if(l.has(p))throw new Error(`DXF export rejected: the ${p} symbol table is duplicated.`);l.add(p);const b=new Set;let v=f+1;for(;v<a.length&&a[v].code!==0;)v+=1;const E=new Set;for(let S=v;S<a.length&&!(a[S].code===0&&["ENDTAB","ENDSEC"].includes(a[S].value));S+=1)a[S].code===2&&a[S].value.trim()&&E.add(a[S].value.toUpperCase());let _=0,A=!1;for(;v<a.length&&a[v].code===0;){if(a[v].value==="ENDTAB"){A=!0,f=v;break}if(a[v].value==="ENDSEC")break;_+=1;let S=v+1;for(;S<a.length&&a[S].code!==0;)S+=1;if(a[v].value!==p)throw new Error(`DXF export rejected: ${p} contains an unexpected ${a[v].value} record at line ${v*2+2}.`);let T=-1,L=0,k="";for(let P=v+1;P<S;P+=1){if(a[P].code===2){if(T>=0)throw new Error(`DXF export rejected: ${p} record has multiple name fields at line ${P*2+1}.`);T=P}a[P].code===70&&(L=Number(a[P].value)),a[P].code===3&&(k=a[P].value)}const C=T>=0?a[T].value:"",x=!C.trim();let j=C;if(p==="STYLE"&&(L&1)!==0){const P=(T>=0?T:v)*2+2;if(T<0)throw new Error(`DXF export rejected: STYLE shape-file record is missing its group-2 name field at line ${P}.`);if(!k.trim())throw new Error(`DXF export rejected: STYLE shape-file record has no font file in group 3 at line ${P}.`);if(C!==""){if(!r)throw new Error(`DXF export rejected: STYLE shape-file record must have an empty name per DXF format at line ${P}.`);o.push({table:p,line:P,previousName:C,name:""}),a[T].value="",j=""}}else if(x||!bS(C,p,L)){const P=(T>=0?T:v)*2+2;if(!x||!["STYLE","DIMSTYLE"].includes(p))throw new Error(`DXF export rejected: ${p} table record ${_} has ${x?"a blank name":`an invalid name ${JSON.stringify(C)}`} at line ${P}. Correct the source value before exporting.`);if(!r)throw new Error(`DXF export rejected: ${p} table record ${_} still has ${x?"a blank name":"an invalid name"} after repair at line ${P}.`);const O=p==="DIMSTYLE"?"AUTOMATION_DIMSTYLE":"AUTOMATION_TEXTSTYLE";j=O;let te=2;for(;E.has(j.toUpperCase());)j=`${O}_${te++}`;if(E.add(j.toUpperCase()),o.push({table:p,line:P,previousName:C,name:j}),T>=0)a[T].value=j;else{let G=v+1;for(;G<S&&[5,105,330,100].includes(a[G].code);)G+=1;s.push({index:G,pair:{code:2,value:j}})}}if(j){const P=j.toUpperCase();if(b.has(P))throw new Error(`DXF export rejected: ${p} table record ${_} duplicates the name ${JSON.stringify(j)}.`);b.add(P)}v=S}if(!A)throw new Error(`DXF export rejected: the ${p} symbol table is missing ENDTAB.`)}if(!g)throw new Error("DXF export rejected: the output has no TABLES section to validate.");if(u)throw new Error("DXF export rejected: TABLES section is missing ENDSEC.");for(const f of["STYLE","DIMSTYLE"])if(!l.has(f))throw new Error(`DXF export rejected: the required ${f} symbol table is missing.`)}function vS(a){return Jb(a).dxf}function Jb(a){const r=Zb(a),s=[],o=[];Qb(r,!0,s,o),s.sort((u,g)=>g.index-u.index);for(const u of s)r.splice(u.index,0,u.pair);const l=`${r.flatMap(({code:u,value:g})=>[String(u),g]).join(`\r
`)}\r
`;return Qp(l),{dxf:l,repairs:o}}function Qp(a){Qb(Zb(a),!1,[])}function ES(a){const r=Number.parseInt(a.replace("#",""),16);return Number.isFinite(r)?r:0}function wD(a,r,s){if(!Number.isFinite(r)||!Number.isFinite(s)||r<=0||s<=0)throw new Error("A DXF page must have positive finite dimensions.");const o=[],l=(T,L)=>o.push(String(T),typeof L=="number"?Gu(L):L);let u=256;const g=()=>(u++).toString(16).toUpperCase(),f=mS(g,r,s),m=new Map;for(const T of a)if(T.kind==="polyline"&&T.dash?.some(L=>L>0)){const L=T.dash.map(k=>Gu(k)).join(",");m.has(L)||m.set(L,{name:`PDF_DASH_${m.size+1}`,pattern:T.dash})}const y=T=>T.trim()||"0",p=T=>{l(5,g()),l(330,f.modelSpace),l(100,"AcDbEntity"),l(67,0),l(410,"Model"),l(8,y(T.layer));const L=ES(T.color);(L>>16&255)<16&&(L>>8&255)<16&&(L&255)<16?l(62,7):(l(62,256),l(420,L)),T.opacity!==void 0&&T.opacity<1&&l(440,33554432|Math.round(Math.max(0,T.opacity)*255))};f.writeClasses(l),l(0,"SECTION"),l(2,"TABLES"),f.writeViewport(l);const b=f.beginTable(l,"LTYPE",3+m.size);for(const T of["BYBLOCK","BYLAYER","CONTINUOUS"])f.tableRecord(l,"LTYPE",b,"AcDbLinetypeTableRecord"),l(2,T),l(70,0),l(3,T==="CONTINUOUS"?"Solid line":""),l(72,65),l(73,0),l(40,0);for(const{name:T,pattern:L}of m.values()){const k=L.length%2?[...L,...L]:L;f.tableRecord(l,"LTYPE",b,"AcDbLinetypeTableRecord"),l(2,T),l(70,0),l(3,"Source PDF dash pattern"),l(72,65),l(73,k.length),l(40,k.reduce((C,x)=>C+Math.abs(x),0)),k.forEach((C,x)=>{l(49,x%2?-C:C),l(74,0)})}l(0,"ENDTAB");const v=[...new Set(["0",...a.map(T=>y(T.layer))])],E=f.beginTable(l,"LAYER",v.length);for(const T of v)f.tableRecord(l,"LAYER",E,"AcDbLayerTableRecord"),l(2,T),l(70,0),l(62,7),l(6,"CONTINUOUS"),l(290,1),l(370,-3),l(390,f.normalPlotStyle);l(0,"ENDTAB");const _=f.beginTable(l,"STYLE",1),A=f.tableRecord(l,"STYLE",_,"AcDbTextStyleTableRecord");l(2,Xu),l(70,0),l(40,0),l(41,1),l(50,0),l(71,0),l(42,2.5),l(3,"txt.shx"),l(4,""),l(0,"ENDTAB"),f.writeRemainingTables(l,A),l(0,"ENDSEC"),f.writeBlocks(l),l(0,"SECTION"),l(2,"ENTITIES");for(const T of a)if(T.kind==="polyline"){if(T.points.length<2)continue;l(0,"LWPOLYLINE"),p(T),l(370,T.lineWeight);const L=T.dash?.length?m.get(T.dash.map(k=>Gu(k)).join(",")):void 0;L&&l(6,L.name),l(100,"AcDbPolyline"),l(90,T.points.length),l(70,(T.closed?1:0)|(L?128:0));for(const k of T.points)l(10,k.x),l(20,k.y)}else if(T.kind==="hatch"){const L=T.loops.filter(k=>k.length>=3);if(!L.length)continue;l(0,"HATCH"),p(T),l(100,"AcDbHatch"),l(10,0),l(20,0),l(30,0),l(210,0),l(220,0),l(230,1),l(2,"SOLID"),l(70,1),l(71,0),l(91,L.length);for(const k of L){l(92,2),l(72,0),l(73,1),l(93,k.length);for(const C of k)l(10,C.x),l(20,C.y);l(97,0)}l(75,0),l(76,1),l(98,0)}else{if(!T.text.trim()||!(T.height>0))continue;const L=T.text.match(/[\s\S]{1,180}/g)??[];let k=0;for(const C of L){const x=k/T.text.length,j=(k+C.length)/T.text.length,N={x:T.start.x+(T.end.x-T.start.x)*x,y:T.start.y+(T.end.y-T.start.y)*x},P={x:T.start.x+(T.end.x-T.start.x)*j,y:T.start.y+(T.end.y-T.start.y)*j};l(0,"TEXT"),p(T),l(100,"AcDbText"),l(10,N.x),l(20,N.y),l(30,0),l(40,T.height),l(1,yS(C)),l(50,T.rotation),l(7,Xu),l(72,Math.hypot(P.x-N.x,P.y-N.y)>1e-8?5:0),l(11,P.x),l(21,P.y),l(31,0),l(100,"AcDbText"),l(73,0),k+=C.length}}l(0,"ENDSEC"),f.writeObjects(l),l(0,"EOF");const S=o.splice(0);return l(0,"SECTION"),l(2,"HEADER"),l(9,"$ACADVER"),l(1,"AC1018"),l(9,"$DWGCODEPAGE"),l(3,"ANSI_1252"),l(9,"$HANDSEED"),l(5,u.toString(16).toUpperCase()),l(9,"$INSUNITS"),l(70,4),l(9,"$MEASUREMENT"),l(70,1),l(9,"$INSBASE"),l(10,0),l(20,0),l(30,0),l(9,"$EXTMIN"),l(10,0),l(20,0),l(30,0),l(9,"$EXTMAX"),l(10,r),l(20,s),l(30,0),l(9,"$LIMMIN"),l(10,0),l(20,0),l(9,"$LIMMAX"),l(10,r),l(20,s),l(9,"$TILEMODE"),l(70,1),l(9,"$CTAB"),l(1,"Model"),l(9,"$CLAYER"),l(8,"0"),l(9,"$CELTYPE"),l(6,"BYLAYER"),l(9,"$TEXTSTYLE"),l(7,Xu),l(9,"$CECOLOR"),l(62,256),l(9,"$LTSCALE"),l(40,1),l(9,"$CELTSCALE"),l(40,1),l(9,"$PSLTSCALE"),l(70,0),l(0,"ENDSEC"),vS(`${o.concat(S).join(`\r
`)}\r
`)}const wS=["LTYPE","LAYER","STYLE","APPID","DIMSTYLE","BLOCK_RECORD"];function xS(a){const r=a.replace(/^\uFEFF/,"").split(/\r\n|\n|\r/);for(;r.at(-1)==="";)r.pop();if(!r.length||r.length%2!==0)throw new Error("DXF structural repair rejected: incomplete group-code/value pairs.");const s=[];for(let o=0;o<r.length;o+=2){const l=Number(r[o].trim());if(!/^\d+$/.test(r[o].trim())||!Number.isInteger(l))throw new Error(`DXF structural repair rejected: invalid group code at line ${o+1}.`);s.push({code:l,value:r[o+1]})}return s}function SS(a){return`${a.flatMap(({code:r,value:s})=>[String(r),s]).join(`\r
`)}\r
`}function TS(a){const r=xS(a),s=new Map;let o="",l=-1;for(let A=0;A<r.length;A+=1){const S=r[A];if(S.code===0&&S.value.trim().toUpperCase()==="SECTION"&&r[A+1]?.code===2){o=r[++A].value.trim().toUpperCase();continue}if(S.code===0&&S.value.trim().toUpperCase()==="ENDSEC"){o==="TABLES"&&(l=A),o="";continue}if(o!=="TABLES"||S.code!==0||S.value.trim().toUpperCase()!=="TABLE")continue;const T=r[A+1]?.code===2?r[A+1].value.trim().toUpperCase():"";if(!T)throw new Error("DXF structural repair rejected: a TABLES record has no table name.");let L=A+1;for(;L<r.length&&!(r[L].code===0&&r[L].value.trim().toUpperCase()==="ENDTAB");)L+=1;if(L>=r.length)throw new Error(`DXF structural repair rejected: ${T} table is missing ENDTAB.`);s.set(T,{start:A,end:L,name:T})}if(l<0)throw new Error("DXF structural repair rejected: TABLES section is missing ENDSEC.");for(const A of wS)if(!s.has(A))throw new Error(`DXF structural repair rejected: required ${A} symbol table is missing; re-save the source as a modern ASCII DXF.`);const u=new Set(r.filter(A=>A.code===5||A.code===105).map(A=>A.value.trim().toUpperCase()).filter(A=>/^[0-9A-F]+$/.test(A)));let g=0n;for(const A of u){const S=BigInt(`0x${A}`);S>g&&(g=S)}const f=()=>{do g+=1n;while(u.has(g.toString(16).toUpperCase()));const A=g.toString(16).toUpperCase();return u.add(A),A},m=(...A)=>{const S=[];for(let T=0;T<A.length;T+=2)S.push({code:Number(A[T]),value:String(A[T+1])});return S},y=[],p=A=>m(0,"TABLE",2,A,5,f(),330,"0",100,"AcDbSymbolTable",70,0,0,"ENDTAB"),b=()=>{const A=f();return m(0,"TABLE",2,"VPORT",5,A,330,"0",100,"AcDbSymbolTable",70,1,0,"VPORT",5,f(),330,A,100,"AcDbSymbolTableRecord",100,"AcDbViewportTableRecord",2,"*ACTIVE",70,0,10,0,20,0,11,1,21,1,12,0,22,0,13,0,23,0,14,10,24,10,15,10,25,10,16,0,26,0,36,1,17,0,27,0,37,0,40,1e3,41,1,42,50,43,0,44,0,50,0,51,0,71,0,72,1e3,73,1,74,3,75,0,76,0,77,0,78,0,281,0,0,"ENDTAB")},v=["VPORT","VIEW","UCS"].filter(A=>!s.has(A));for(const A of v){const S=A==="VPORT"?b():p(A);r.splice(l,0,...S),l+=S.length,y.push(A)}const E=s.get("VPORT");if(E){let A=!1;for(let S=E.start+1;S<E.end;S+=1){if(r[S].code!==0||r[S].value.trim().toUpperCase()!=="VPORT")continue;let T=S+1;for(;T<E.end&&r[T].code!==0;)T+=1;if(r.slice(S,T).some(L=>L.code===2&&L.value.trim().toUpperCase()==="*ACTIVE")){A=!0;break}S=T-1}if(!A){const S=r.findIndex((x,j)=>j>E.start&&j<E.end&&x.code===0),T=r.slice(E.start+1,S).find(x=>x.code===5)?.value.trim();if(!T)throw new Error("DXF structural repair rejected: VPORT table header has no handle.");const L=r.findIndex((x,j)=>j>E.start&&j<S&&x.code===70);L<0?r.splice(S,0,{code:70,value:"1"}):r[L].value=String(Number(r[L].value)+1);const k=m(0,"VPORT",5,f(),330,T,100,"AcDbSymbolTableRecord",100,"AcDbViewportTableRecord",2,"*ACTIVE",70,0,10,0,20,0,11,1,21,1,12,0,22,0,13,0,23,0,14,10,24,10,15,10,25,10,16,0,26,0,36,1,17,0,27,0,37,0,40,1e3,41,1,42,50,43,0,44,0,50,0,51,0,71,0,72,1e3,73,1,74,3,75,0,76,0,77,0,78,0,281,0),C=r.findIndex((x,j)=>j>E.start&&x.code===0&&x.value.trim().toUpperCase()==="ENDTAB");r.splice(C,0,...k),y.push("VPORT:*ACTIVE")}}if(!y.length)return{dxf:a,addedTables:y};const _=SS(r);return Qp(_),{dxf:_,addedTables:y}}function oo(a){if(a.byteLength>50*1024*1024)throw new Error("DXF repair limit is 50 MB per file. The original file was not changed.");let r="";const s=a[0]===239&&a[1]===187&&a[2]===191?3:0;for(let f=s;f<a.length;f+=16384)r+=String.fromCharCode(...a.subarray(f,f+16384));if(r.startsWith("AutoCAD Binary DXF"))throw new Error("Binary DXF cannot be repaired in this browser. Save an ASCII DXF copy in AutoCAD first.");const o=Jb(r),l=TS(o.dxf);if(!o.repairs.length&&!l.addedTables.length)return{content:a,repairs:[],addedTables:[]};const u=l.addedTables.length?l.dxf:o.dxf,g=new Uint8Array(u.length);for(let f=0;f<u.length;f+=1)g[f]=u.charCodeAt(f);return{content:g,repairs:o.repairs,addedTables:l.addedTables}}function AS(){const[a,r]=q.useState(""),[s,o]=q.useState(!1),[l,u]=q.useState(!1),g=q.useRef(null);async function f(m){o(!0),u(!1),r("");try{const y=oo(new Uint8Array(await m.arrayBuffer())),p=new Blob([new Uint8Array(y.content)],{type:"application/dxf"}),b=URL.createObjectURL(p),v=document.createElement("a");v.href=b,v.download="REPAIRED_DRAWING.dxf",document.body.appendChild(v),v.click(),v.remove(),window.setTimeout(()=>URL.revokeObjectURL(b),1e4),r(`${y.repairs.length} symbol-table name(s) repaired; validated copy downloaded. Original file unchanged. AutoCAD open test still required.`)}catch(y){u(!0),r(y instanceof Error?y.message:"DXF repair failed. No download was created.")}finally{o(!1)}}return c.jsxs("div",{className:"dxf-repair-control",children:[c.jsx("button",{className:"btn",type:"button",disabled:s,onClick:()=>g.current?.click(),children:s?"Checking DXF…":"Repair an existing DXF"}),c.jsx("input",{ref:g,type:"file",accept:".dxf",disabled:s,"aria-label":"DXF to repair",hidden:!0,onChange:m=>{const y=m.target.files?.[0];m.target.value="",y&&f(y)}}),c.jsx("p",{children:"Local only · Repairs blank ordinary STYLE/DIMSTYLE names and preserves anonymous SHX shape-font STYLE records as DXF requires. Geometry, layers and SHX definitions stay unchanged. Maximum 50 MB."}),a&&c.jsx("p",{role:l?"alert":"status",children:a})]})}const $i=["itemTag","description","equipmentName","equipmentType","nominalDiameter","fluidService","lineSpec","fromTag","toTag","notes"];function ao(a){if(!Array.isArray(a)||a.length>64)throw new Error("Use at most 64 explicit attribute rules.");const r=new Set;return a.map(s=>{const o=s,l=typeof o?.attributeTag=="string"?o.attributeTag.trim().toUpperCase():"";if(!/^[A-Z][A-Z0-9_-]{0,63}$/.test(l)||r.has(l))throw new Error("Attribute tags must be unique, nonblank CAD field names (for example TAG_NO).");if(!$i.includes(o.edeField)||!["tag","text","number"].includes(o.valueType)||!["inside","above","below"].includes(o.textZone))throw new Error(`Attribute rule ${l} has an unsupported field, value type or text zone.`);return r.add(l),{attributeTag:l,edeField:o.edeField,valueType:o.valueType,textZone:o.textZone}})}function DS(a){const r=new Map;for(const s of a){const o=s.itemTag.trim().toUpperCase();if(!o)continue;const l=r.get(o)??new Set;l.add(s.stableId.toUpperCase()),r.set(o,l)}return[...r].filter(([,s])=>s.size>1).map(([s])=>s).sort()}const ev=a=>`pid-cad-attribute-rules:v1:${a||"legends-default"}`;function vp(a){const r=localStorage.getItem(ev(a));return r?ao(JSON.parse(r)):[]}function NS(a,r){const s=new Map(ao(a).map(o=>[o.attributeTag,o]));for(const o of ao(r))s.set(o.attributeTag,o);return ao([...s.values()])}function CS(a,r){return NS(vp(`${a}:legends-default`),r?vp(`${a}:${r}`):[])}function RS({scope:a}){const[r,s]=q.useState(()=>{try{return vp(a)}catch{return[]}}),[o,l]=q.useState(""),[u,g]=q.useState(!1);function f(m,y){s(p=>p.map((b,v)=>v===m?{...b,...y}:b)),g(!0),l("Unsaved changes: save these rules before downloading a runner.")}return c.jsxs("details",{className:"runner-group-hint",children:[c.jsx("summary",{children:"Block attributes · Arial Narrow text"}),c.jsx("p",{children:"Final text keeps its imported height and position. AutoCAD must have Arial Narrow installed. Global Legends attribute rules are inherited by every project automatically. Rules saved here override the same attribute tags only for this scope. No proven value means review—not guessing."}),r.map((m,y)=>c.jsxs("fieldset",{style:{marginBlock:8},children:[c.jsxs("legend",{children:["Attribute rule ",y+1]}),c.jsxs("label",{children:["Block field ",c.jsx("input",{"aria-label":`Attribute tag ${y+1}`,value:m.attributeTag,onChange:p=>f(y,{attributeTag:p.target.value})})]}),c.jsxs("label",{children:["EDE value ",c.jsx("select",{value:m.edeField,onChange:p=>f(y,{edeField:p.target.value}),children:$i.map(p=>c.jsx("option",{children:p},p))})]}),c.jsxs("label",{children:["Expected type ",c.jsxs("select",{value:m.valueType,onChange:p=>f(y,{valueType:p.target.value}),children:[c.jsx("option",{value:"tag",children:"Tag"}),c.jsx("option",{value:"text",children:"Text"}),c.jsx("option",{value:"number",children:"Number"})]})]}),c.jsxs("label",{children:["PDF text location ",c.jsxs("select",{value:m.textZone,onChange:p=>f(y,{textZone:p.target.value}),children:[c.jsx("option",{value:"inside",children:"Inside symbol"}),c.jsx("option",{value:"above",children:"Above symbol"}),c.jsx("option",{value:"below",children:"Below symbol"})]})]}),c.jsx("button",{className:"btn subtle danger",type:"button",onClick:()=>{s(p=>p.filter((b,v)=>v!==y)),g(!0),l("Save to apply the removal.")},children:"Remove rule"})]},y)),c.jsx("button",{className:"btn subtle",type:"button",onClick:()=>{s(m=>[...m,{attributeTag:"TAG_NO",edeField:"itemTag",valueType:"tag",textZone:"above"}]),g(!0),l("Save rules before downloading a runner.")},disabled:r.length>=64,children:"Add attribute rule"})," ",c.jsx("button",{className:"btn primary",type:"button",disabled:!u,onClick:()=>{try{const m=ao(r);localStorage.setItem(ev(a),JSON.stringify(m)),s(m),g(!1),l("Rules saved locally for this mapping scope.")}catch(m){l(m instanceof Error?m.message:"Rules could not be saved.")}},children:"Save rules"}),o&&c.jsx("p",{role:"status",children:o})]})}const Sy=128,Zt=1e-9;function vi(a,r,s){return(r[0]-a[0])*(s[1]-a[1])-(r[1]-a[1])*(s[0]-a[0])}function Wl(a,r,s){return Math.abs(vi(a,r,s))<=Zt&&s[0]>=Math.min(a[0],r[0])-Zt&&s[0]<=Math.max(a[0],r[0])+Zt&&s[1]>=Math.min(a[1],r[1])-Zt&&s[1]<=Math.max(a[1],r[1])+Zt}function _S(a,r,s,o){const l=vi(a,r,s),u=vi(a,r,o),g=vi(s,o,a),f=vi(s,o,r);return(l>Zt&&u<-Zt||l<-Zt&&u>Zt)&&(g>Zt&&f<-Zt||g<-Zt&&f>Zt)?!0:Math.abs(l)<=Zt&&Wl(a,r,s)||Math.abs(u)<=Zt&&Wl(a,r,o)||Math.abs(g)<=Zt&&Wl(s,o,a)||Math.abs(f)<=Zt&&Wl(s,o,r)}function IS(a){return a.reduce((r,s,o)=>{const l=a[(o+1)%a.length];return r+s[0]*l[1]-l[0]*s[1]},0)/2}function us(a){const r=a.split(";").map(o=>o.trim()).filter(Boolean);if(r.length<3||r.length>Sy)throw new Error(`Enter 3-${Sy} valve-body outline points.`);const s=r.map((o,l)=>{const u=o.split(",").map(f=>f.trim());if(u.length!==2||!u[0]||!u[1])throw new Error(`Mask point ${l+1} must be written as X,Y.`);const g=[Number(u[0]),Number(u[1])];if(!g.every(Number.isFinite))throw new Error(`Mask point ${l+1} must contain finite X,Y values.`);return g});if(s.some((o,l)=>{const u=s[(l+1)%s.length];return Math.hypot(o[0]-u[0],o[1]-u[1])<=Zt}))throw new Error("The valve mask outline cannot contain duplicate adjacent points.");for(let o=0;o<s.length;o+=1){const l=(o+1)%s.length;for(let u=o+1;u<s.length;u+=1){const g=(u+1)%s.length;if(!(o===u||l===u||g===o)&&_S(s[o],s[l],s[u],s[g]))throw new Error("The valve mask outline must not cross or touch itself.")}}if(Math.abs(IS(s))<=Zt)throw new Error("The valve mask outline must enclose an area.");return s}function LS(a){return`(${a.map(([r,s])=>`(${r} ${s})`).join(" ")})`}const Ep=["PFD","P&ID","Data sheet"],ls=["A0","A1","A2","A3","A4"],tv="pid-mapping-studio:cad-standards:v1";function wp(){return{schemaVersion:"1.0.0",companyDefaults:{PFD:"A1","P&ID":"A1","Data sheet":"A4"},companyItems:[],projects:{},reviewCandidates:[],auditTrail:[]}}function kS(){return wp()}function hs(a,r,s){return{id:`audit-${globalThis.crypto.randomUUID()}`,at:new Date().toISOString(),action:a,detail:r,...s?{projectName:s}:{}}}function xp(a){if(!a||typeof a!="object")return!1;const r=a;return!!(typeof r.id=="string"&&typeof r.name=="string"&&typeof r.summary=="string"&&typeof r.sourceFile=="string"&&["titleBlock","layer","textStyle","linetype","dimensionStyle","symbol","directionArrow","legend"].includes(String(r.category))&&["extracted-dwg","approved-source-drawing","synthetic-demo"].includes(String(r.sourceKind))&&["company","project"].includes(String(r.scope))&&["reviewed","needs-review"].includes(String(r.reviewStatus))&&typeof r.canPromote=="boolean"&&Array.isArray(r.fields)&&r.fields.every(s=>typeof s?.label=="string"&&typeof s?.value=="string")&&(r.sheetSize===void 0||ls.includes(r.sheetSize))&&(r.scope!=="project"||typeof r.projectId=="string"&&typeof r.projectName=="string"))}function PS(a){if(!a||typeof a!="object")return!1;const r=a;return!!(typeof r.id=="string"&&xp(r.item)&&["company","project","unclassified"].includes(String(r.proposedScope))&&typeof r.sourceGroup=="string"&&["needs-review","approved","dismissed"].includes(String(r.status))&&(r.proposedScope==="company"||typeof r.projectId=="string"&&typeof r.projectName=="string"))}function av(a){if(!a||typeof a!="object")return!1;const r=a;return r.schemaVersion!=="1.0.0"||!r.companyDefaults||!r.companyItems||!Array.isArray(r.companyItems)||!r.projects||typeof r.projects!="object"||r.reviewCandidates!==void 0&&!Array.isArray(r.reviewCandidates)||!Array.isArray(r.auditTrail)||!Ep.every(s=>ls.includes(r.companyDefaults[s]))||!r.companyItems.every(s=>xp(s)&&s.scope==="company")||!(r.reviewCandidates??[]).every(s=>PS(s))||!r.auditTrail.every(s=>!!(s&&typeof s.id=="string"&&typeof s.at=="string"&&typeof s.action=="string"&&typeof s.detail=="string"))?!1:Object.entries(r.projects).every(([s,o])=>!!(s&&o&&typeof o.projectName=="string"&&o.defaults&&Object.entries(o.defaults).every(([l,u])=>Ep.includes(l)&&ls.includes(u))&&Array.isArray(o.items)&&o.items.every(l=>xp(l)&&l.scope==="project"&&l.projectId===s)))}const Ni="cad-standards-changed";function Ci(a){if(!av(a))throw new Error("CAD standards could not be saved because the library data is invalid.");try{window.localStorage.setItem(tv,JSON.stringify(a))}catch{throw new Error("This browser could not save the CAD standards locally. Export or back up the library before leaving this page.")}typeof window.dispatchEvent=="function"&&window.dispatchEvent(new Event(Ni))}function _n(){let a;try{a=window.localStorage.getItem(tv)}catch{throw new Error("This browser could not read its local CAD standards library.")}if(a===null){const m=wp();return Ci(m),m}let r;try{r=JSON.parse(a)}catch{throw new Error("The locally saved CAD standards library is not valid JSON. It was left unchanged.")}if(!av(r))throw new Error("The locally saved CAD standards library has invalid fields. It was left unchanged.");const s={...r,reviewCandidates:r.reviewCandidates??[]},o=wp(),l=o.companyItems.filter(m=>!s.companyItems.some(y=>y.id===m.id)),u=new Set(s.reviewCandidates.map(m=>m.id)),g=o.reviewCandidates.filter(m=>!u.has(m.id));if(!l.length&&!g.length)return s;const f={...s,companyItems:[...s.companyItems,...l],reviewCandidates:[...s.reviewCandidates,...g],auditTrail:[...s.auditTrail,hs("Source mappings added to review queue",`${g.length} anonymized source mappings were added as pending review. Existing approvals, dismissals, and project settings were preserved.`)]};return Ci(f),f}function nv(a,r,s){const o=[...a.companyItems.map(g=>({item:g,scopePriority:0})),...r?(a.projects[r]?.items??[]).map(g=>({item:g,scopePriority:2})):[]],l=new Map;for(const{item:g,scopePriority:f}of o){if(!["layer","textStyle","linetype","dimensionStyle"].includes(g.category)||g.sourceKind!=="extracted-dwg"||g.reviewStatus!=="reviewed")continue;const m=_=>g.fields.find(A=>A.label===_)?.value?.trim()??"",y=m("CAD name"),p=m("Source discipline");if(!y)throw new Error(`Reviewed Legends Library ${g.category} standard "${g.name}" has no CAD name. Re-extract it before generating the runner.`);if(!["Shared",s].includes(p))continue;const b=m("Extracted details"),v=`${g.category}:${y.toUpperCase()}`,E=l.get(v)??[];E.push({item:g,priority:f+(p===s?1:0),cadName:y,sourceDiscipline:p,detail:b}),l.set(v,E)}const u=[];for(const g of l.values()){const f=Math.max(...g.map(p=>p.priority)),m=g.filter(p=>p.priority===f).sort((p,b)=>p.item.id.localeCompare(b.item.id));if(new Set(m.map(p=>p.detail)).size>1){const p=m[0];throw new Error(`Conflicting reviewed Legends Library ${p.item.category} standards named "${p.cadName}" for ${p.sourceDiscipline}. Resolve the duplicate before generating the runner.`)}u.push(m[0].item)}return u.sort((g,f)=>g.category.localeCompare(f.category)||g.name.localeCompare(f.name))}function OS(a,r,s){const o=nv(a,r,s),l=(f,m)=>f.fields.find(y=>y.label===m)?.value?.trim()??"";if(!o.some(f=>f.category==="layer")||!o.some(f=>f.category==="textStyle"&&/(?:^|;)font=(?:[^;]*[\\/])?arial(?:n|narrow)(?:\.ttf)?(?:;|$)/i.test(l(f,"Extracted details"))))throw new Error("LEGENDS_LIBRARY_INCOMPLETE: reviewed CAD layers and Arial Narrow text styles are required. Import/review the private Legends Library once in this browser; company approvals then apply to every project automatically. No approximate runner was downloaded.");const u=new Set(o.map(f=>l(f,"Source drawing ID")).filter(Boolean)),g=a.reviewCandidates.filter(f=>f.status==="needs-review"&&["layer","textStyle","linetype","dimensionStyle"].includes(f.item.category)&&u.has(l(f.item,"Source drawing ID"))&&(f.proposedScope!=="project"||f.projectId===r)&&["Shared",s].includes(l(f.item,"Source discipline")));if(g.length)throw new Error(`LEGENDS_LIBRARY_INCOMPLETE: ${g.length} standard record(s) from the active Legends source still need review. Existing approvals were preserved; no partial standards runner was downloaded.`);return o}function jS(a,r){return a.some(s=>s.category==="titleBlock"&&s.reviewStatus==="reviewed"&&(s.sheetSize===r||s.fields.some(o=>o.label==="Sheet size"&&o.value===r)))}function qS(a,r,s){if(a.companyDefaults[r]===s)return a;if(!jS(a.companyItems,s))throw new Error(`Approve a company title-block mapping for ${s} before making it a company default.`);return{...a,companyDefaults:{...a.companyDefaults,[r]:s},auditTrail:[hs("Company sheet-size default changed",`${r} changed to ${s} after an approved company title-block mapping was available.`),...a.auditTrail]}}function cc(a,r,s,o=[],l){const u=a.reviewCandidates.find(E=>E.id===r);if(!u||u.status!=="needs-review")throw new Error("The selected source mapping is no longer awaiting review.");if(s==="company"&&u.proposedScope!=="company")throw new Error("Only a source classified for the Legends Library can be approved there.");if(s==="project"&&u.proposedScope==="company")throw new Error("Legends Library source mappings must be approved to the Legends Library.");if(l&&!(u.item.sourceKind==="extracted-dwg"&&["symbol","directionArrow"].includes(u.item.category)&&["symbol","directionArrow"].includes(l)))throw new Error("Only an extracted CAD block can be reviewed as a Direction Arrow or a standard symbol.");const g=l??u.item.category;let f=[...u.item.fields.filter(E=>!o.some(_=>_.label===E.label)),...o];if(g==="directionArrow"&&(f=f.filter(E=>!["Fallback category","Target CAD layer","Wipeout mask boundary"].includes(E.label))),g==="symbol"&&u.item.sourceKind==="extracted-dwg"&&(!f.some(E=>E.label==="Fallback category"&&E.value.trim())||!f.some(E=>E.label==="Block asset ID"&&E.value.trim())))throw new Error("A fallback category and locally extracted block file are required before approving this symbol.");if(g==="symbol"&&u.item.sourceKind==="extracted-dwg"&&f.find(E=>E.label==="Fallback category")?.value.trim().toLowerCase()==="valve"){const E=f.find(_=>_.label==="Wipeout mask boundary")?.value??"";try{us(E)}catch(_){throw new Error(`A reviewed valve-body mask outline is required before approving this valve. ${_ instanceof Error?_.message:"Check the X,Y point list."}`)}}if(g==="symbol"&&u.item.sourceKind==="extracted-dwg"){const E=f.find(T=>T.label==="Target CAD layer")?.value.trim()??"",_=f.find(T=>T.label==="Source discipline")?.value.trim()??"";if(!(s==="company"?a.companyItems:[...u.projectId?a.projects[u.projectId]?.items??[]:[],...a.companyItems]).some(T=>{if(T.category!=="layer"||T.sourceKind!=="extracted-dwg"||T.reviewStatus!=="reviewed")return!1;const L=T.fields.find(x=>x.label==="CAD name")?.value.trim()??"",k=T.fields.find(x=>x.label==="Source discipline")?.value.trim()??"",C=_==="Shared"?k==="Shared":k==="Shared"||k===_;return E&&E.toUpperCase()!=="0"&&L.toLowerCase()===E.toLowerCase()&&C}))throw new Error("Approve a compatible non-zero CAD layer before approving this symbol. Layer 0 cannot be used for block placement.")}const m={...u.item,category:g,fields:f,scope:s,reviewStatus:"reviewed",canPromote:!1,...s==="project"?{projectId:u.projectId,projectName:u.projectName}:{projectId:void 0,projectName:void 0}};let y=a.companyItems,p=a.projects;if(s==="company")y=[...a.companyItems.filter(E=>E.id!==m.id),m];else{const E=u.projectId,_=u.projectName;if(!E||!_)throw new Error("The isolated project scope is not available for this mapping.");const A=a.projects[E]??{projectName:_,defaults:{},items:[]};p={...a.projects,[E]:{...A,projectName:_,items:[...A.items.filter(S=>S.id!==m.id),m]}}}const b=a.reviewCandidates.map(E=>E.id===r?{...E,status:"approved"}:E),v=s==="company"?"Legends Library":`isolated ${u.projectName} library`;return{...a,companyItems:y,projects:p,reviewCandidates:b,auditTrail:[hs("Source mapping approved",`${g} mapping ${u.item.name} was approved to ${v}.`,u.projectName),...a.auditTrail]}}const Sp={EQUIP:{layerName:"EQUIP",fallbackCategory:"equipment"},F_EQUIP:{layerName:"f_Equip",fallbackCategory:"equipment"},F_INST:{layerName:"f_Inst",fallbackCategory:"instrument"},F_PIPE_INLINE:{layerName:"f_Pipe_Inline",fallbackCategory:"inline component"}};function Tp(a,r){return a.item.fields.find(s=>s.label===r)?.value.trim()??""}function MS(a,r,s){return[...a.filter(o=>o.label!==r),{label:r,value:s}]}function $S(a){const o=Tp(a,"Extracted details").match(/(?:^|;)sourceLayer=([^;]*)/i)?.[1]??Tp(a,"Source insert layer(s)");return[...new Set(o.split(",").map(l=>l.trim().toUpperCase()).filter(Boolean))]}function os(a){return a.fields.find(r=>r.label==="CAD name")?.value.trim()??""}function FS(a){return a.fields.find(r=>r.label==="Source drawing ID")?.value.trim()??""}function Ty(a){return a.fields.find(r=>r.label==="Extracted details")?.value.trim()??""}function rv(a){return a.fields.find(r=>r.label==="Source discipline")?.value.trim()??""}function US(a,r){return a.category==="layer"&&a.sourceKind==="extracted-dwg"&&a.reviewStatus==="reviewed"&&a.scope==="company"&&os(a).toUpperCase()===r.toUpperCase()&&rv(a).toUpperCase()==="SHARED"}function BS(a,r,s){const o=new Set(r),l={unsupportedLayer:0,ambiguousLayer:0,missingAsset:0,missingLayer:0,invalidCandidate:0},u=a.reviewCandidates.filter(v=>v.status==="needs-review"&&v.proposedScope==="company"&&o.has(v.sourceGroup)),g=new Map,f=[];for(const v of u){if(v.item.category!=="symbol"||v.item.sourceKind!=="extracted-dwg")continue;const E=$S(v);if(E.length!==1){l.ambiguousLayer+=E.length>1?1:0,l.unsupportedLayer+=E.length===0?1:0;continue}const _=E[0].toUpperCase(),A=Sp[_];if(!A){l.unsupportedLayer+=1;continue}const S=Tp(v,"Block asset ID");if(!S||!s.has(S)){l.missingAsset+=1;continue}const T=`${v.sourceGroup}|${_}`;g.set(T,{sourceId:v.sourceGroup,layerName:A.layerName}),f.push({candidateId:v.id,sourceId:v.sourceGroup,layerKey:T,fallbackCategory:A.fallbackCategory,blockAssetId:S})}let m=a;const y=new Map;let p=0;for(const[v,E]of g){const _=m.companyItems.find(T=>T.category==="layer"&&T.sourceKind==="extracted-dwg"&&T.reviewStatus==="reviewed"&&FS(T)===E.sourceId&&os(T).toUpperCase()===E.layerName.toUpperCase());if(_){const T={..._,fields:MS(_.fields,"Source discipline","Shared")};m={...m,companyItems:m.companyItems.map(L=>L.id===_.id?T:L),reviewCandidates:m.reviewCandidates.map(L=>L.id===_.id?{...L,item:T}:L)},rv(_).toUpperCase()!=="SHARED"&&(p+=1),y.set(v,os(T));continue}const A=m.reviewCandidates.find(T=>T.status==="needs-review"&&T.proposedScope==="company"&&T.sourceGroup===E.sourceId&&T.item.category==="layer"&&T.item.sourceKind==="extracted-dwg"&&os(T.item).toUpperCase()===E.layerName.toUpperCase()),S=m.companyItems.find(T=>US(T,E.layerName));if(S){const T=A?Ty(A.item):"",L=Ty(S);if(!A||T&&T===L){y.set(v,os(S));continue}l.invalidCandidate+=1;continue}if(!A){l.missingLayer+=1;continue}try{m=cc(m,A.id,"company",[{label:"Source discipline",value:"Shared"}]);const T=m.companyItems.find(k=>k.id===A.item.id),L=os(T||A.item);y.set(v,L),p+=1}catch{l.invalidCandidate+=1}}let b=0;for(const v of f){const E=y.get(v.layerKey);if(!E){l.missingLayer+=1;continue}try{m=cc(m,v.candidateId,"company",[{label:"Source discipline",value:"Shared"},{label:"Fallback category",value:v.fallbackCategory},{label:"Target CAD layer",value:E}]),b+=1}catch{l.invalidCandidate+=1}}return(p||b)&&(m={...m,auditTrail:[hs("Categorized CAD source batch approved",`${p} placement layer(s) and ${b} layer-matched symbol(s) approved for shared PFD/P&ID use.`),...a.auditTrail]}),{library:m,approvedLayers:p,approvedSymbols:b,skipped:l}}function zS(a,r,s){const o=a.companyItems.find(p=>p.id===r),l=Object.entries(a.projects).find(([,p])=>p.items.some(b=>b.id===r)),u=o??l?.[1].items.find(p=>p.id===r);if(!u||u.reviewStatus!=="reviewed")throw new Error("The selected approved CAD mapping is no longer available.");if(u.category!=="symbol"||u.sourceKind!=="extracted-dwg")throw new Error("Only reviewed extracted symbol mappings can be updated here.");const g=[...u.fields.filter(p=>!s.some(b=>b.label===p.label)),...s];if(g.find(p=>p.label==="Fallback category")?.value.trim().toLowerCase()==="valve")try{us(g.find(p=>p.label==="Wipeout mask boundary")?.value??"")}catch(p){throw new Error(`A reviewed valve-body mask outline is required. ${p instanceof Error?p.message:"Check the X,Y point list."}`)}const f={...u,fields:g},m=o?a.companyItems.map(p=>p.id===r?f:p):a.companyItems,y=l?{...a.projects,[l[0]]:{...l[1],items:l[1].items.map(p=>p.id===r?f:p)}}:a.projects;return{...a,companyItems:m,projects:y,auditTrail:[hs("Reviewed valve mask updated",`The approved symbol mapping ${u.name} received a reviewed Wipeout mask outline.`,u.projectName),...a.auditTrail]}}function YS(a,r){const s=a.reviewCandidates.find(o=>o.id===r);if(!s||s.status!=="needs-review")throw new Error("The selected source mapping is no longer awaiting review.");return{...a,reviewCandidates:a.reviewCandidates.map(o=>o.id===r?{...o,status:"dismissed"}:o),auditTrail:[hs("Source mapping dismissed",`${s.item.category} mapping ${s.item.name} was dismissed from the review queue.`,s.projectName),...a.auditTrail]}}function HS(a,r,s,o,l){if(!r.trim()||!s.trim())throw new Error("Choose a project before saving its title-block override.");const u=a.projects[r]??{defaults:{},items:[]},g={...u.defaults,[o]:l},f=[...a.projects[r]?.items??[],...a.companyItems].find(b=>b.category==="titleBlock"&&b.reviewStatus==="reviewed"&&(b.sheetSize===l||b.fields.some(v=>v.label==="Sheet size"&&v.value===l)));if(!f)throw new Error(`Approve a title-block mapping for ${l} before saving this project default.`);const m=`project-default-${o.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,y={...f,id:m,name:`${l} · ${o} project default`,summary:`Project-only choice for ${o}. The company default remains ${a.companyDefaults[o]}.`,scope:"project",projectId:r,projectName:s,canPromote:!1,fields:[...f.fields,{label:"Override purpose",value:o},{label:"Project choice",value:l},{label:"Company default",value:a.companyDefaults[o]}]};return{...a,projects:{...a.projects,[r]:{projectName:s,defaults:g,items:[...u.items.filter(b=>b.id!==m),y]}},auditTrail:[hs("Project title-block override saved",`${o} set to ${l}; company default remains ${a.companyDefaults[o]}. Other project libraries are unchanged.`,s),...a.auditTrail]}}const Wu=4294967295,VS=(()=>{const a=new Uint32Array(256);for(let r=0;r<a.length;r+=1){let s=r;for(let o=0;o<8;o+=1)s=s&1?3988292384^s>>>1:s>>>1;a[r]=s>>>0}return a})();function Ku(a,r){const s=new Uint8Array(a);return r(new DataView(s.buffer)),s}function Ay(a){return a.buffer instanceof ArrayBuffer?new Uint8Array(a.buffer,a.byteOffset,a.byteLength):a.slice().buffer}function XS(a,r){if(a.length===0)throw new Error("The runner ZIP contains no files.");if(a.length>65535)throw new Error("The local ZIP cannot contain more than 65,535 files.");const s=new TextEncoder,o=[],l=[];let u=0,g=0;for(const[m,y]of a.entries()){const p=s.encode(y.path),b=y.content.byteLength;if(!p.length||p.length>65535)throw new Error(`A runner ZIP path is empty or too long: ${y.path||"(empty path)"}`);if(b>Wu)throw new Error(`A file is too large for a standard ZIP archive: ${y.path}`);if(u+30+p.length+b>Wu)throw new Error("The runner ZIP is larger than the supported 4 GB ZIP limit.");let v=4294967295;for(let S=0;S<b;S+=1){const T=y.content[S];v=VS[(v^T)&255]^v>>>8}const E=(v^4294967295)>>>0,_=Ku(30+p.length,S=>{S.setUint32(0,67324752,!0),S.setUint16(4,20,!0),S.setUint16(6,2048,!0),S.setUint16(8,0,!0),S.setUint16(10,0,!0),S.setUint16(12,33,!0),S.setUint32(14,E,!0),S.setUint32(18,b,!0),S.setUint32(22,b,!0),S.setUint16(26,p.length,!0),S.setUint16(28,0,!0),new Uint8Array(S.buffer,30,p.length).set(p)});o.push(_,Ay(y.content));const A=Ku(46+p.length,S=>{S.setUint32(0,33639248,!0),S.setUint16(4,20,!0),S.setUint16(6,20,!0),S.setUint16(8,2048,!0),S.setUint16(10,0,!0),S.setUint16(12,0,!0),S.setUint16(14,33,!0),S.setUint32(16,E,!0),S.setUint32(20,b,!0),S.setUint32(24,b,!0),S.setUint16(28,p.length,!0),S.setUint16(30,0,!0),S.setUint16(32,0,!0),S.setUint16(34,0,!0),S.setUint16(36,0,!0),S.setUint32(38,0,!0),S.setUint32(42,u,!0),new Uint8Array(S.buffer,46,p.length).set(p)});if(l.push(A),g+=A.length,u+=_.length+b,g>Wu)throw new Error("The runner ZIP index is larger than the supported 4 GB ZIP limit.")}const f=Ku(22,m=>{m.setUint32(0,101010256,!0),m.setUint16(4,0,!0),m.setUint16(6,0,!0),m.setUint16(8,a.length,!0),m.setUint16(10,a.length,!0),m.setUint32(12,g,!0),m.setUint32(16,u,!0),m.setUint16(20,0,!0)});return new Blob([...o,...l.map(Ay),f],{type:"application/zip"})}function GS(a){return XS(a)}function WS(a,r){return typeof Worker>"u"?Promise.reject(new Error("This browser cannot prepare a large runner ZIP in the background. Open the app in current Chrome or Edge and retry.")):new Promise((s,o)=>{let l;try{l=new Worker(new URL("/pid-mapping-studio-app/assets/zip-binary.worker-BYy3I0Xl.js",import.meta.url),{type:"module"})}catch{o(new Error("The background ZIP worker could not start. Refresh the app and retry in Chrome or Edge."));return}let u=!1;const g=window.setTimeout(()=>{f(new Error("Runner ZIP preparation exceeded 10 minutes. The current download was not created; try a smaller PDF batch."))},600*1e3),f=(m,y)=>{u||(u=!0,window.clearTimeout(g),l.terminate(),m?o(m):y?s(y):o(new Error("The background ZIP worker returned no download file.")))};l.onmessage=m=>{m.data.type==="progress"&&m.data.progress?r?.(m.data.progress):m.data.type==="complete"&&m.data.blob?f(void 0,m.data.blob):m.data.type==="error"&&f(new Error(m.data.message||"Runner ZIP preparation failed."))},l.onerror=m=>{m.preventDefault(),f(new Error(m.message||"The background ZIP worker failed."))};try{const m=new Set,y=a.map(p=>{let b,v=p.content.byteOffset,E=p.content.byteLength;if(p.content.buffer instanceof ArrayBuffer)b=p.content.buffer;else{const _=new Uint8Array(p.content);b=_.buffer,v=0,E=_.byteLength}return m.add(b),{path:p.path,buffer:b,byteOffset:v,byteLength:E}});l.postMessage({files:y},[...m])}catch(m){f(m instanceof Error?m:new Error("Runner files could not be sent to the ZIP worker."))}})}function KS(a,r,s){return a.filter(o=>(o.discipline===r||o.discipline==="Shared")&&(!s||o.category==="company-standard"||o.projectLabel===s))}const ZS="pid-mapping-studio-local-cad-library",QS=3,Pn="source-drawings",On="extracted-block-assets",Mr="project-title-blocks",sv=100*1024*1024;function JS(a,r){if(!/\.dwg$/i.test(a.trim()))throw new Error("Upload a standalone AutoCAD DWG title block. Save a DWT as DWG first.");if(r.byteLength>sv)throw new Error("The project title block is larger than the 100 MB local upload limit.");const s=new TextDecoder().decode(r.subarray(0,6));if(!/^AC10\d{2}$/.test(s))throw new Error("This file does not have a recognized AutoCAD DWG header.")}function bn(){return typeof indexedDB>"u"?Promise.reject(new Error("This browser does not support local drawing-library storage.")):new Promise((a,r)=>{const s=indexedDB.open(ZS,QS);s.onupgradeneeded=()=>{const o=s.result;o.objectStoreNames.contains(Pn)||o.createObjectStore(Pn,{keyPath:"id"}),o.objectStoreNames.contains(On)||o.createObjectStore(On,{keyPath:"id"}),o.objectStoreNames.contains(Mr)||o.createObjectStore(Mr,{keyPath:"projectId"})},s.onsuccess=()=>a(s.result),s.onerror=()=>r(s.error??new Error("The local drawing library could not be opened.")),s.onblocked=()=>r(new Error("The local drawing library is busy in another browser tab. Close the other tab and try again."))})}async function dc(){const a=await bn();try{return await new Promise((r,s)=>{const l=a.transaction(Pn,"readonly").objectStore(Pn).getAll();l.onsuccess=()=>{const u=l.result;r(u.map(({id:g,label:f,category:m,discipline:y,format:p,bytes:b,projectLabel:v,standardsMaster:E})=>({id:g,label:f,category:m,discipline:y??"Shared",format:p??"DWG",bytes:b,...v?{projectLabel:v}:{},...E?{standardsMaster:!0}:{}})).sort((g,f)=>g.label.localeCompare(f.label)))},l.onerror=()=>s(l.error??new Error("The local drawing library could not be read."))})}finally{a.close()}}async function no(a){const r=await bn();try{return await new Promise((s,o)=>{const l=r.transaction(Pn,"readonly").objectStore(Pn).get(a);l.onsuccess=()=>{const u=l.result;if(!u){o(new Error("An approved mapping refers to a source DWG that is no longer in the local library."));return}s(new Uint8Array(u.content))},l.onerror=()=>o(l.error??new Error("The local source drawing could not be read."))})}finally{r.close()}}async function Ap(a,r=!1){if(!a.length)return;const s=await bn();try{await new Promise((o,l)=>{const u=s.transaction(On,"readwrite"),g=u.objectStore(On);for(const f of a){const m=g.get(f.id);m.onsuccess=()=>{const y=m.result;if(r&&y)return;const p={id:f.id,sourceId:f.sourceId,blockName:f.blockName,content:f.content.slice().buffer,format:f.format??y?.format??"DWG",...f.previewSvg===null?{}:f.previewSvg!==void 0?{previewSvg:f.previewSvg}:y?.previewSvg?{previewSvg:y.previewSvg}:{},...f.nearbyLabels!==void 0?{nearbyLabels:f.nearbyLabels}:y?.nearbyLabels?{nearbyLabels:y.nearbyLabels}:{},...f.labelMatchSkipped!==void 0?{labelMatchSkipped:f.labelMatchSkipped}:y?.labelMatchSkipped!==void 0?{labelMatchSkipped:y.labelMatchSkipped}:{},...f.labelMatchAmbiguous!==void 0?{labelMatchAmbiguous:f.labelMatchAmbiguous}:y?.labelMatchAmbiguous!==void 0?{labelMatchAmbiguous:y.labelMatchAmbiguous}:{},...f.sourcePlacements!==void 0?{sourcePlacements:f.sourcePlacements}:y?.sourcePlacements?{sourcePlacements:y.sourcePlacements}:{},...f.geometryDescriptor!==void 0?{geometryDescriptor:f.geometryDescriptor}:y?.geometryDescriptor?{geometryDescriptor:y.geometryDescriptor}:{}};g.put(p)}}u.oncomplete=()=>o(),u.onerror=()=>l(u.error??new Error("Extracted symbol blocks could not be saved locally.")),u.onabort=()=>l(u.error??new Error("Saving extracted symbol blocks was cancelled."))})}finally{s.close()}}async function eT(){const a=await bn();try{return await new Promise((r,s)=>{const o=a.transaction(On,"readonly").objectStore(On).getAllKeys();o.onsuccess=()=>r(new Set(o.result.map(String))),o.onerror=()=>s(o.error??new Error("Local block availability could not be checked."))})}finally{a.close()}}async function ov(a){const r=await bn();try{return await new Promise((s,o)=>{const l=r.transaction(On,"readonly").objectStore(On).get(a);l.onsuccess=()=>{const u=l.result;if(!u){s({nearbyLabels:[],labelMatchSkipped:!1});return}s({format:u.format??"DWG",...u.previewSvg?{previewSvg:u.previewSvg}:{},nearbyLabels:u.nearbyLabels??[],labelMatchSkipped:u.labelMatchSkipped??!1,...u.labelMatchAmbiguous?{labelMatchAmbiguous:!0}:{},...u.sourcePlacements?{sourcePlacements:u.sourcePlacements}:{},...u.geometryDescriptor?{geometryDescriptor:u.geometryDescriptor}:{}})},l.onerror=()=>o(l.error??new Error("The local block preview could not be read."))})}finally{r.close()}}async function iv(a){const r=await bn();try{return await new Promise((s,o)=>{const l=r.transaction(On,"readonly").objectStore(On).get(a);l.onsuccess=()=>{const u=l.result;if(!u){o(new Error("An approved symbol block is missing from this browser’s local CAD library. Re-import its extraction package."));return}s(new Uint8Array(u.content))},l.onerror=()=>o(l.error??new Error("The approved symbol block could not be read locally."))})}finally{r.close()}}async function Dc(a){if(!a.trim())return null;const r=await bn();try{return await new Promise((s,o)=>{const l=r.transaction(Mr,"readonly").objectStore(Mr).get(a);l.onsuccess=()=>s(l.result??null),l.onerror=()=>o(l.error??new Error("The project title block could not be read locally."))})}finally{r.close()}}function Jp(a,r){if(a.workspaceType&&a.workspaceType!==r)throw new Error(`This title block belongs to ${a.workspaceType}, not ${r}. Upload a separate title block for each workspace.`);return{projectId:a.projectId,workspaceType:r,titleBlockId:a.titleBlockId??`legacy-${a.projectId}-${a.uploadedAt}`,titleBlockPath:a.titleBlockPath??"PROJECT_TITLE_BLOCK.dwg",xrefName:a.xrefName??"P2DWG_PROJECT_TITLE_BLOCK",expectedSize:a.expectedSize??{widthMm:841,heightMm:594},version:a.version??1,bytes:a.bytes,uploadedAt:a.uploadedAt}}async function Dy(a,r){const s=await Dc(a);return s?Jp(s,r):null}async function tT(a,r){const s=await Dc(a);return s?{...Jp(s,r),content:new Uint8Array(s.content)}:null}async function aT(a,r,s,o){if(!a.trim())throw new Error("Select a project before uploading its title block.");if(!["PFD","P&ID"].includes(r))throw new Error("Choose either a PFD or P&ID workspace for this title block.");JS(s,o);const l=await Dc(a);if(l?.workspaceType&&l.workspaceType!==r)throw new Error(`This folder already has a ${l.workspaceType} title block. Keep PFD and P&ID title blocks in separate workspaces.`);const u=new Date().toISOString(),g=(l?.version??(l?1:0))+1,f={projectId:a,workspaceType:r,titleBlockId:globalThis.crypto?.randomUUID?.()??`title-block-${Date.now()}`,titleBlockPath:"PROJECT_TITLE_BLOCK.dwg",xrefName:"P2DWG_PROJECT_TITLE_BLOCK",expectedSize:{widthMm:841,heightMm:594},version:g,bytes:o.byteLength,uploadedAt:u,content:o.slice().buffer},m=await bn();try{await new Promise((y,p)=>{const b=m.transaction(Mr,"readwrite");b.objectStore(Mr).put(f),b.oncomplete=()=>y(),b.onerror=()=>p(b.error??new Error("The project title block could not be saved locally.")),b.onabort=()=>p(b.error??new Error("Saving the project title block was cancelled."))})}finally{m.close()}return{...Jp(f,r)}}async function nT(a,r){if(!a.trim())return;const s=await Dc(a);if(s?.workspaceType&&s.workspaceType!==r)throw new Error(`This title block belongs to ${s.workspaceType}; it was not removed from the ${r} workspace.`);const o=await bn();try{await new Promise((l,u)=>{const g=o.transaction(Mr,"readwrite");g.objectStore(Mr).delete(a),g.oncomplete=()=>l(),g.onerror=()=>u(g.error??new Error("The project title block could not be removed locally.")),g.onabort=()=>u(g.error??new Error("Removing the project title block was cancelled."))})}finally{o.close()}}async function rT(a){if(!a.length)return;const r=await bn();try{await new Promise((s,o)=>{const l=r.transaction(Pn,"readwrite"),u=l.objectStore(Pn);for(const g of a){const f=g.content.slice().buffer,{content:m,...y}=g;u.put({...y,content:f,createdAt:new Date().toISOString()})}l.oncomplete=()=>s(),l.onerror=()=>o(l.error??new Error("The local drawing library could not be saved.")),l.onabort=()=>o(l.error??new Error("The local drawing library save was cancelled."))})}finally{r.close()}}async function sT(a,r){const s=await bn();try{await new Promise((o,l)=>{const u=s.transaction(Pn,"readwrite"),g=u.objectStore(Pn),f=g.get(a);f.onsuccess=()=>{const m=f.result;if(!m){u.abort(),l(new Error("That source drawing is no longer in the local library."));return}g.put({...m,...r,standardsMaster:r.category==="company-standard"&&m.format==="DXF"?r.standardsMaster??m.standardsMaster:!1,projectLabel:r.projectLabel?.trim()||void 0})},f.onerror=()=>l(f.error??new Error("The source drawing could not be updated.")),u.oncomplete=()=>o(),u.onerror=()=>l(u.error??new Error("The source drawing update failed.")),u.onabort=()=>l(u.error??new Error("The source drawing update was cancelled."))})}finally{s.close()}}const oT=String.raw`
(defun pid:dxf-symbol-names-valid (path / stream code-line value code section table record needs-name has-name name-value flags font names tables eof problem line)
  (setq stream (open path "r") line 0)
  (if stream
    (progn
      (while (and (not problem) (setq code-line (read-line stream)))
        (setq value (read-line stream) line (+ line 2))
        (if (null value)
          (setq problem "incomplete group-code/value pair")
          (progn
            (setq code (atoi code-line))
            (cond
              ((= code 0)
                (if needs-name
                  (cond
                    ((not has-name)
                      (setq problem (strcat table " record is missing its name"))
                    )
                    ((and (equal table "STYLE") (= (logand flags 1) 1))
                      (if (or (/= name-value "") (= font ""))
                        (setq problem "STYLE shape-file record must have an empty name and a group-3 SHX filename")
                      )
                    )
                    ((or (= name-value "") (/= name-value (vl-string-trim " \t" name-value))
                         (not
                           (or (snvalid name-value 1)
                             (and (member table '("BLOCK_RECORD" "VPORT"))
                               (= (substr name-value 1 1) "*") (snvalid (substr name-value 2)))
                           )
                         )
                      )
                      (setq problem (strcat table " record has a blank or invalid name"))
                    )
                    ((member (strcase name-value) names)
                      (setq problem (strcat table " record has a duplicate name"))
                    )
                    (T (setq names (cons (strcase name-value) names)))
                  )
                )
                (setq record (strcase value) needs-name nil has-name nil name-value nil flags 0 font "")
                (if (equal record "EOF") (setq eof T))
                (cond
                  ((equal record "ENDSEC") (setq section nil table nil))
                  ((equal record "ENDTAB") (setq table nil))
                  ((and (equal section "TABLES") table (equal record table))
                    (setq needs-name T)
                  )
                )
              )
              ((= code 2)
                (cond
                  ((equal record "SECTION") (setq section (strcase value)))
                  ((and (equal section "TABLES") (equal record "TABLE"))
                    (setq table (strcase value) names nil)
                    (setq tables (cons table tables))
                    (if (= (vl-string-trim " \t" table) "") (setq problem "blank table name"))
                  )
                  (needs-name
                    (if has-name (setq problem (strcat table " record has multiple name fields")))
                    (setq has-name T)
                    (setq name-value value)
                  )
                )
              )
              ((and needs-name (equal table "STYLE") (= code 70))
                (setq flags (atoi value))
              )
              ((and needs-name (equal table "STYLE") (= code 3))
                (setq font value)
              )
            )
          )
        )
      )
      (close stream)
      (if (and (not problem) (not eof)) (setq problem "missing EOF"))
      (if (and (not problem) (not (and (member "STYLE" tables) (member "DIMSTYLE" tables))))
        (setq problem "missing STYLE or DIMSTYLE table")
      )
      (if problem
        (progn
          (prompt (strcat "\nDXF validation FAILED at line " (itoa line) ": " problem
            ". Do not open or import this output. Use Repair an existing DXF in the app to create a checked copy."))
          nil
        )
        T
      )
    )
    (progn (prompt "\nDXF validation FAILED: could not read the exported file.") nil)
  )
)
`;function ci(a,r){let s=0,o=!1,l=!1,u=0;for(let g=0;g<=a.length;g+=1){const f=a[g];if(o?l?l=!1:f==="\\"?l=!0:f==='"'&&(o=!1):f==='"'?o=!0:f==="("?u+=1:f===")"&&(u-=1),g===a.length||f===";"&&!o&&u===0){const m=a.slice(s,g).trim(),y=m.indexOf("=");if(m.slice(0,y).trim().toLowerCase()===r.toLowerCase())return m.slice(y+1).trim();s=g+1}}}function Ny(a){if(/^nil$/i.test(a.trim()))return[];let r=0;const s=()=>{for(;/\s/.test(a[r]??"")&&r<a.length;)r+=1},o=m=>{if(s(),!a.startsWith(m,r))throw new Error("Invalid DXF property list.");r+=m.length},l=()=>{s();const m=a.slice(r).match(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i)?.[0];if(!m||!Number.isFinite(Number(m)))throw new Error("Invalid DXF numeric property.");return r+=m.length,Number(m)},u=()=>{o('"');let m="";for(;r<a.length;){const y=a[r++];if(y==='"')return m;if(y==="\\"){const p=a[r++];if(p!=="\\"&&p!=='"')throw new Error("Unsupported DXF string escape.");m+=p}else{if(y.charCodeAt(0)<32)throw new Error("Invalid control character in DXF property.");m+=y}}throw new Error("Unterminated DXF string.")};o("(");const g=[],f=new Set;for(;;){if(s(),a[r]===")"){r+=1;break}o("(");const m=l();if(!Number.isInteger(m)||f.has(m))throw new Error("Duplicate or invalid DXF property code.");f.add(m),o("."),s();const y=a[r]==='"'?u():l();if(o(")"),g.push([m,y]),g.length>200)throw new Error("Too many DXF properties.")}if(s(),r!==a.length)throw new Error("Unexpected code after DXF properties.");return g}function iT(a){return a>=40&&a<=99&&a!==70||a>=140&&a<=149||a>=170&&a<=179||a>=270&&a<=299||a>=370&&a<=389||a>=420&&a<=429||a>=440&&a<=459}function lT(a,r){const s=o=>{throw new Error(`Legends dimension style "${a}": ${o} Re-extract it with the current local extractor; partial dimension settings are not substituted.`)};ci(r,"format")!=="DXF_PROPERTIES_V1"&&s("complete DXF properties are missing."),ci(r,"recordComplete")!=="1"&&s("the complete native DXF table-record declaration is missing."),/^(?:\(\s*\)|nil)$/i.test(ci(r,"unsupportedCodes")??"")||s("unsupported source properties were reported.");try{const o=Ny(ci(r,"dxfData")??""),l=Ny(ci(r,"resources")??"");return o.every(([u,g])=>iT(u)&&typeof g=="number"||[3,4].includes(u)&&typeof g=="string")||s("invalid property type."),l.every(([u,g])=>u>=340&&u<=347&&typeof g=="string"&&g.trim())||s("invalid named resource."),l.some(([u])=>u===340)||s("the source text-style reference is missing."),{properties:o,resources:l}}catch(o){if(o instanceof Error&&o.message.startsWith("Legends dimension style"))throw o;return s(o instanceof Error?o.message:"invalid DXF properties.")}}const cT=String.raw`
(defun pid:dim-scalar-code-p (code)
  (or (and (>= code 40) (<= code 99) (/= code 70))
      (and (>= code 140) (<= code 149)) (and (>= code 170) (<= code 179))
      (and (>= code 270) (<= code 299)) (and (>= code 370) (<= code 389))
      (and (>= code 420) (<= code 429)) (and (>= code 440) (<= code 459))))
(defun pid:dim-resource-name (value / entity)
  (setq entity (cond ((= (type value) 'ENAME) value)
                     ((= (type value) 'STR) (handent value))))
  (if entity (cdr (assoc 2 (entget entity))) nil))
(defun pid:dimension-style-detail (row / pair code value properties resources unsupported name)
  (setq properties nil resources nil unsupported nil)
  (foreach pair row
    (setq code (car pair) value (cdr pair))
    (cond
      ((member code '(-1 0 2 5 70 100 102 105 330)) nil)
      ((and (pid:dim-scalar-code-p code) (numberp value))
        (setq properties (cons pair properties)))
      ((and (member code '(3 4)) (= (type value) 'STR))
        (setq properties (cons pair properties)))
      ((and (>= code 340) (<= code 347))
        (setq name (pid:dim-resource-name value))
        (if name (setq resources (cons (cons code name) resources))
          (setq unsupported (cons code unsupported))))
      (T (setq unsupported (cons code unsupported)))))
  (strcat "format=DXF_PROPERTIES_V1;recordComplete=1;dxfData=" (vl-prin1-to-string (reverse properties))
    ";resources=" (vl-prin1-to-string (reverse resources))
    ";unsupportedCodes=" (vl-prin1-to-string (reverse unsupported))))
`;function dT(a){return`
(defun ${a}-dimension-property-code-p (code)
  (or (and (>= code 40) (<= code 99) (/= code 70))
      (and (>= code 140) (<= code 149)) (and (>= code 170) (<= code 179))
      (and (>= code 270) (<= code 299)) (and (>= code 340) (<= code 347))
      (and (>= code 370) (<= code 389)) (and (>= code 420) (<= code 429))
      (and (>= code 440) (<= code 459)) (member code '(3 4))))
(defun ${a}-apply-dimension-standards (/ spec name pairs pair code resource table reference entity data expected)
  (foreach spec *p2dwg-approved-dimension-styles*
    (setq name (car spec) pairs (cadr spec))
    (foreach resource (caddr spec)
      (setq code (car resource)
        table (cond ((= code 340) "STYLE") ((<= code 344) "BLOCK") (T "LTYPE"))
        reference (if (= table "BLOCK")
          (if (tblsearch "BLOCK" (cdr resource))
            (vlax-vla-object->ename (vla-item
              (vla-get-Blocks (vla-get-ActiveDocument (vlax-get-acad-object))) (cdr resource))) nil)
          (tblobjname table (cdr resource))))
      (if (null reference)
        (p2dwg-raise (strcat "Dimension style " name " requires missing " table " resource " (cdr resource)
          ". The source definition will not be approximated.")))
      (setq pairs (append pairs (list (cons code reference)))))
    (setq entity (tblobjname "DIMSTYLE" name))
    (if entity
      (progn
        ; Replace the complete property set, including native omissions.
        ; Template-only dimension overrides must not leak into the source style.
        (setq data (vl-remove-if
          '(lambda (entry) (${a}-dimension-property-code-p (car entry))) (entget entity)))
        (setq data (append data pairs))
        (if (not (entmod data)) (p2dwg-raise (strcat "Cannot update approved dimension style " name))))
      (if (not (entmake (append
          (list '(0 . "DIMSTYLE") '(100 . "AcDbSymbolTableRecord")
            '(100 . "AcDbDimStyleTableRecord") (cons 2 name) '(70 . 0)) pairs)))
        (p2dwg-raise (strcat "Cannot create approved dimension style " name))))
    (setq entity (tblobjname "DIMSTYLE" name) data (if entity (entget entity) nil))
    (foreach expected pairs
      (if (not (and (assoc (car expected) data)
                   (equal (cdr (assoc (car expected) data)) (cdr expected) 1e-8)))
        (p2dwg-raise (strcat "Dimension style verification failed: " name " group " (itoa (car expected))))))
    (${a}-batch-log (strcat "CAD_DIMENSION_STANDARD_APPLIED|" name
      "|PROPERTIES=" (itoa (length pairs))
      "|OMITTED_PROPERTIES=NATIVE_DXF_DEFAULTS|FONT_POLICY=ARIAL_NARROW|VERIFIED"))))
`}const uT=oT+cT+String.raw`; Local CAD standards extractor. Run in Windows AutoCAD on each source drawing.
(vl-load-com)

(defun pid:filename-only (path / pos)
  (setq pos (strlen path))
  (while
    (and (> pos 0)
         (not (member (ascii (substr path pos 1)) '(47 92)))
    )
    (setq pos (1- pos))
  )
  (if (> pos 0) (substr path (1+ pos)) path)
)
(defun pid:target-symbol-layer-p (layer)
  (member (strcase (if layer layer ""))
    '("EQUIP" "F_EQUIP" "F_INST" "F_PIPE_INLINE"))
)
(defun pid:target-block-names (/ selection index data name layer names)
  (setq names nil)
  (setq selection (ssget "_X" '((0 . "INSERT"))))
  (if selection
    (progn
      (setq index 0)
      (repeat (sslength selection)
        (setq data (entget (ssname selection index)))
        (setq name (cdr (assoc 2 data)))
        (setq layer (cdr (assoc 8 data)))
        (if (and name
                 (/= (if (cdr (assoc 67 data)) (cdr (assoc 67 data)) 0) 1)
                 (pid:target-symbol-layer-p layer)
                 (not (member (strcase name) names)))
          (setq names (cons (strcase name) names))
        )
        (setq index (1+ index))
      )
    )
  )
  names
)
(defun pid:block-source-layers (blockName / selection index data name layer layers)
  (setq layers nil)
  (setq selection (ssget "_X" '((0 . "INSERT"))))
  (if selection
    (progn
      (setq index 0)
      (repeat (sslength selection)
        (setq data (entget (ssname selection index)))
        (setq name (cdr (assoc 2 data)))
        (setq layer (cdr (assoc 8 data)))
        (if (and name layer
                 (/= (if (cdr (assoc 67 data)) (cdr (assoc 67 data)) 0) 1)
                 (= (strcase name) (strcase blockName))
                 (pid:target-symbol-layer-p layer)
                 (not (member (strcase layer) (mapcar 'strcase layers))))
          (setq layers (cons layer layers))
        )
        (setq index (1+ index))
      )
    )
  )
  (if layers
    (apply 'strcat
      (cons (car layers)
        (mapcar '(lambda (layer) (strcat "," layer)) (cdr layers))))
    ""
  )
)
(defun pid:style-font-for-handle (target / styleRow found)
  (setq styleRow (tblnext "STYLE" T))
  (while (and styleRow (not found))
    (if (and (cdr (assoc 5 styleRow))
             (= (strcase (cdr (assoc 5 styleRow))) (strcase target)))
      (setq found (cdr (assoc 3 styleRow)))
    )
    (setq styleRow (tblnext "STYLE"))
  )
  found
)

(defun c:PIDEXTRACTSTANDARDS (/ output alias handle table row kind name detail flags index assetName assetPath fontName bigFontName patternValues patternFlags complexData shapeFonts description usedBlockNames sourceLayers)
  (setq alias (vl-filename-base (getvar "DWGNAME")))
  (if (= alias "") (setq alias "SOURCE_LOCAL"))
  (setq usedBlockNames (pid:target-block-names))
  (setq output (getfiled "Save extracted CAD standards locally" (strcat (getvar "DWGPREFIX") "CAD_STANDARDS.tsv") "tsv" 1))
  (if output
    (progn
      (setq handle (open output "w"))
      (if handle
        (progn
          (write-line "SOURCE\tKIND\tNAME\tDETAIL" handle)
          (setq index 0)
          (foreach table '("BLOCK" "LAYER" "STYLE" "LTYPE" "DIMSTYLE")
            (setq row (tblnext table T))
            (while row
              (setq name (cdr (assoc 2 row)))
              (setq flags (cdr (assoc 70 row)))
              (if (and name
                       (or (/= table "BLOCK")
                           (and (/= (strcase name) "*MODEL_SPACE")
                                (/= (strcase name) "*PAPER_SPACE")
                                (/= (substr name 1 1) "*")
                                (member (strcase name) usedBlockNames))))
                (progn
                  (setq kind
                    (cond
                      ((= table "BLOCK") "BLOCK")
                      ((= table "LAYER") "LAYER")
                      ((= table "STYLE") "TEXT_STYLE")
                      ((= table "LTYPE") "LINETYPE")
                      ((= table "DIMSTYLE") "DIMENSION_STYLE")
                    )
                  )
                  (setq detail
                    (cond
                      ((= table "LAYER")
                        (strcat "color=" (itoa (abs (cdr (assoc 62 row))))
                                ";lineweight=" (itoa (if (cdr (assoc 370 row)) (cdr (assoc 370 row)) -3))
                                ";linetype=" (if (cdr (assoc 6 row)) (cdr (assoc 6 row)) "BYLAYER")))
                      ((= table "BLOCK")
                        (setq sourceLayers (pid:block-source-layers name))
                        (strcat "flags=" (itoa (if flags flags 0))
                                ";sourceLayer=" sourceLayers))
                      ((= table "STYLE")
                        (setq fontName (if (cdr (assoc 3 row)) (pid:filename-only (cdr (assoc 3 row))) ""))
                        (setq bigFontName (if (cdr (assoc 4 row)) (pid:filename-only (cdr (assoc 4 row))) ""))
                        (strcat "font=" fontName ";bigfont=" bigFontName
                                ";height=" (rtos (if (cdr (assoc 40 row)) (cdr (assoc 40 row)) 0.0) 2 4)
                                ";width=" (rtos (if (cdr (assoc 41 row)) (cdr (assoc 41 row)) 1.0) 2 4)
                                ";oblique=" (rtos (if (cdr (assoc 50 row)) (cdr (assoc 50 row)) 0.0) 2 4)))
                      ((= table "LTYPE")
                        (setq description
                          (vl-string-translate
                            (strcat (chr 9) (chr 10) (chr 13) ";")
                            "    "
                            (if (cdr (assoc 3 row)) (cdr (assoc 3 row)) "")
                          )
                        )
                        (setq patternValues
                          (mapcar '(lambda (entry) (cdr entry))
                            (vl-remove-if-not '(lambda (entry) (= (car entry) 49)) row)
                          )
                        )
                        (setq patternFlags
                          (mapcar '(lambda (entry) (if (cdr entry) (cdr entry) 0))
                            (vl-remove-if-not '(lambda (entry) (= (car entry) 74)) row)
                          )
                        )
                        (setq complexData
                          (vl-remove-if-not
                            '(lambda (entry) (member (car entry) '(9 40 44 45 46 49 50 73 74 75 340)))
                            row
                          )
                        )
                        (setq shapeFonts
                          (mapcar
                            '(lambda (entry)
                              (cons (cdr entry) (pid:style-font-for-handle (cdr entry)))
                            )
                            (vl-remove-if-not '(lambda (entry) (= (car entry) 340)) row)
                          )
                        )
                        (strcat
                          "description=" description
                          ";patternLength=" (rtos (if (cdr (assoc 40 row)) (cdr (assoc 40 row)) 0.0) 2 8)
                          ";pattern=" (vl-prin1-to-string patternValues)
                          ";patternFlags=" (vl-prin1-to-string patternFlags)
                          ";complexData=" (vl-prin1-to-string complexData)
                          ";shapeFonts=" (vl-prin1-to-string shapeFonts)
                        ))
                      ((= table "DIMSTYLE")
                        (pid:dimension-style-detail row))
                      (T ""))
                  )
                  (if (= table "BLOCK")
                    (progn
                      (setq index (1+ index))
                      (setq assetName
                        (strcat alias "_BLOCK_" (if (< index 10) "000" "")
                          (if (and (>= index 10) (< index 100)) "00" "")
                          (if (and (>= index 100) (< index 1000)) "0" "")
                          (itoa index) ".dwg")
                      )
                      (setq assetPath
                        (strcat (vl-filename-directory output) "\\" assetName)
                      )
                      (vl-catch-all-apply
                        '(lambda () (command "_.-WBLOCK" assetPath name))
                        '()
                      )
                      (setq detail (strcat detail ";asset=" assetName))
                    )
                  )
                  (write-line (strcat alias "\t" kind "\t" name "\t" detail) handle)
                )
              )
              (setq row (tblnext table))
            )
          )
          (close handle)
          (prompt (strcat "\nLocal extraction saved: " output))
          (if (null usedBlockNames)
            (prompt "\nNo actual block inserts were found on EQUIP, EQUIP_INT, f_Equip, f_Equip_Int, f_Inst, or f_Pipe_Inline. No helper block definitions were exported.")
          )
        )
        (prompt "\nCould not create the extraction file.")
      )
    )
  )
  (princ)
)
(defun c:PIDEXPORTOVERVIEW (/ alias output result)
  (setq alias (vl-filename-base (getvar "DWGNAME")))
  (if (= alias "") (setq alias "SOURCE_LOCAL"))
  (setq output (getfiled "Save local source overview for block review" (strcat (getvar "DWGPREFIX") alias "_OVERVIEW.dxf") "dxf" 1))
  (if output
    (progn
      (setq result
        (vl-catch-all-apply
          '(lambda () (command "_.DXFOUT" output "_VERSION" "2013" ""))
          '()
        )
      )
      (if (and (not (vl-catch-all-error-p result)) (findfile output))
        (if (pid:dxf-symbol-names-valid output)
          (prompt (strcat "\nLocal overview exported: " output "\nAdd this *_OVERVIEW.dxf to the ZIP with the existing TSV and ALL block DWGs. No block exports were repeated."))
          (prompt "\nOverview export was NOT marked successful. Original source drawing unchanged.")
        )
        (prompt "\nOverview export did not finish. Do not import an incomplete overview; inspect the AutoCAD command line.")
      )
    )
  )
  (princ)
)
(princ "\nLoaded PIDEXTRACTSTANDARDS and PIDEXPORTOVERVIEW. Run either command on the original neutral SOURCE drawing, not an individual BLOCK asset.")
(princ)
`;function pT(a,r){return`SOURCE_${String(a+1).padStart(3,"0")}.${r==="DXF"?"dxf":"dwg"}`}async function fT(a){if(a.length===0)throw new Error("There are no eligible local source drawings to package.");const r=[{path:"EXTRACT_CAD_STANDARDS.lsp",content:new TextEncoder().encode(uT)},{path:"README_LOCAL_EXTRACTION.txt",content:new TextEncoder().encode(`LOCAL CAD STANDARDS EXTRACTION

This package is created in your browser and is not uploaded. It contains neutral copies of the selected local CAD drawings and an AutoLISP extractor.

1. Extract this ZIP on the workstation running Windows AutoCAD.
2. Open one SOURCE_###.dwg or SOURCE_###.dxf at a time. In AutoCAD, run APPLOAD and load EXTRACT_CAD_STANDARDS.lsp.
3. Run PIDEXTRACTSTANDARDS and save the TSV locally. The script reads the neutral source drawing name automatically.
4. The script writes one neutral *_BLOCK_####.dwg only for blocks actually inserted on EQUIP, f_Equip, f_Inst, or f_Pipe_Inline. Internal layers such as EQUIP_INT and f_Equip_Int are excluded. Keep every exported block file with the TSV.
5. After import, the local library can approve only symbols with a single matching placement layer. Unknown, internal, ambiguous, and missing-asset records remain pending. The script reads drawing tables only; it does not modify source drawings.
6. Complex shape-based linetypes include their referenced SHX font. AutoCAD must be able to find that font in its support paths; the runner stops if it is missing instead of replacing the line style.
7. For visual review, run PIDEXPORTOVERVIEW on the ORIGINAL SOURCE_### drawing, not a *_BLOCK_####.dwg. Save SOURCE_###_OVERVIEW.dxf. This exports one source overview only; it does NOT repeat the WBLOCK exports. You can use this command with an existing extraction.
8. Zip CAD_STANDARDS.tsv, ALL referenced *_BLOCK_####.dwg files, and the *_OVERVIEW.dxf together. Import that ZIP. Re-importing existing names refreshes their local previews without approving or duplicating review records.
9. Previews are visual aids, not proof of CAD fidelity. Nearby text is proposed by position only and can be ambiguous, especially for multipart assemblies. Verify the item and layer before approving. All overview parsing and previews remain in this browser.
`)}],s=await Promise.all(a.map(o=>no(o.id)));return a.forEach((o,l)=>{const u=o.format==="DXF"?oo(s[l]):null;r.push({path:pT(l,o.format),content:u?.content??s[l]})}),GS(r)}function Cy(a,r,s){let o=0,l=0;const u=new Map([...s].map(([f,m])=>[f.toUpperCase(),m])),g=a.reviewCandidates.map(f=>{if(f.sourceGroup!==r||f.status!=="needs-review"||f.proposedScope!=="company"||f.item.category!=="symbol"||f.item.sourceKind!=="extracted-dwg")return f;const m=f.item.fields,y=m.find(A=>A.label==="Block name")?.value.trim()??"";if(!y)return f;const p=u.get(y.toUpperCase())?.sourcePlacements??[],b=[...new Set(p.map(A=>A.layer.trim()).filter(Boolean))];b.length&&(l+=1);const E=(m.find(A=>A.label==="Extracted details")?.value??"").split(";").filter(A=>!/^\s*sourceLayer=/i.test(A)).join(";"),_=[...m.filter(A=>!["Extracted details","Source insert layer(s)","Source insert rotation(s)"].includes(A.label)),{label:"Extracted details",value:E+(b.length?`;sourceLayer=${b.join(", ")}`:"")},...b.length?[{label:"Source insert layer(s)",value:b.join(", ")},{label:"Source insert rotation(s)",value:p.map(A=>`${A.rotationDegrees}° on ${A.layer} (${A.count})`).join("; ")}]:[]];return JSON.stringify(m)===JSON.stringify(_)?f:(o+=1,{...f,item:{...f.item,fields:_}})});return{library:o?{...a,reviewCandidates:g}:a,updatedRecords:o,recoveredSymbols:l}}class hT{constructor(r){this._pointer=0,this._eof=!1,this._data=r}next(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);const r={code:parseInt(this._data[this._pointer])};return this._pointer++,r.value=Ry(r.code,this._data[this._pointer].trim()),this._pointer++,r.code===0&&r.value==="EOF"&&(this._eof=!0),this.lastReadGroup=r,r}peek(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);const r={code:parseInt(this._data[this._pointer])};return r.value=Ry(r.code,this._data[this._pointer+1].trim()),r}rewind(r=1){this._pointer=this._pointer-r*2}hasNext(){return!(this._eof||this._pointer>this._data.length-2)}isEOF(){return this._eof}}function Ry(a,r){return a<=9?r:a>=10&&a<=59?parseFloat(r):a>=60&&a<=99?parseInt(r):a>=100&&a<=109?r:a>=110&&a<=149?parseFloat(r):a>=160&&a<=179?parseInt(r):a>=210&&a<=239?parseFloat(r):a>=270&&a<=289?parseInt(r):a>=290&&a<=299?gT(r):a>=300&&a<=369?r:a>=370&&a<=389?parseInt(r):a>=390&&a<=399?r:a>=400&&a<=409?parseInt(r):a>=410&&a<=419?r:a>=420&&a<=429?parseInt(r):a>=430&&a<=439?r:a>=440&&a<=459?parseInt(r):a>=460&&a<=469?parseFloat(r):a>=470&&a<=481||a===999||a>=1e3&&a<=1009?r:a>=1010&&a<=1059?parseFloat(r):a>=1060&&a<=1071?parseInt(r):(console.log("WARNING: Group code does not have a defined type: %j",{code:a,value:r}),r)}function gT(a){if(a==="0")return!1;if(a==="1")return!0;throw TypeError("String '"+a+"' cannot be cast to Boolean type")}const lv=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256,16711680,16744319,13369344,13395558,10027008,10046540,8323072,8339263,4980736,4990502,16727808,16752511,13382400,13401958,10036736,10051404,8331008,8343359,4985600,4992806,16744192,16760703,13395456,13408614,10046464,10056268,8339200,8347455,4990464,4995366,16760576,16768895,13408512,13415014,10056192,10061132,8347392,8351551,4995328,4997670,16776960,16777087,13421568,13421670,10000384,10000460,8355584,8355647,5000192,5000230,12582656,14679935,10079232,11717734,7510016,8755276,6258432,7307071,3755008,4344870,8388352,12582783,6736896,10079334,5019648,7510092,4161280,6258495,2509824,3755046,4194048,10485631,3394560,8375398,2529280,6264908,2064128,5209919,1264640,3099686,65280,8388479,52224,6736998,38912,5019724,32512,4161343,19456,2509862,65343,8388511,52275,6737023,38950,5019743,32543,4161359,19475,2509871,65407,8388543,52326,6737049,38988,5019762,32575,4161375,19494,2509881,65471,8388575,52377,6737074,39026,5019781,32607,4161391,19513,2509890,65535,8388607,52428,6737100,39064,5019800,32639,4161407,19532,2509900,49151,8380415,39372,6730444,29336,5014936,24447,4157311,14668,2507340,32767,8372223,26316,6724044,19608,5010072,16255,4153215,9804,2505036,16383,8364031,13260,6717388,9880,5005208,8063,4149119,4940,2502476,255,8355839,204,6710988,152,5000344,127,4145023,76,2500172,4129023,10452991,3342540,8349388,2490520,6245528,2031743,5193599,1245260,3089996,8323327,12550143,6684876,10053324,4980888,7490712,4128895,6242175,2490444,3745356,12517631,14647295,10027212,11691724,7471256,8735896,6226047,7290751,3735628,4335180,16711935,16744447,13369548,13395660,9961624,9981080,8323199,8339327,4980812,4990540,16711871,16744415,13369497,13395634,9961586,9981061,8323167,8339311,4980793,4990530,16711807,16744383,13369446,13395609,9961548,9981042,8323135,8339295,4980774,4990521,16711743,16744351,13369395,13395583,9961510,9981023,8323103,8339279,4980755,4990511,3355443,5987163,8684676,11382189,14079702,16777215];function mT(a){return lv[a]}function Ke(a){const r={};a.rewind();let s=a.next(),o=s.code;if(r.x=s.value,o+=10,s=a.next(),s.code!=o)throw new Error("Expected code for point value to be "+o+" but got "+s.code+".");return r.y=s.value,o+=10,s=a.next(),s.code!=o?(a.rewind(),r):(r.z=s.value,r)}function ma(a,r,s){switch(r.code){case 0:a.type=r.value;break;case 5:a.handle=r.value;break;case 6:a.lineType=r.value;break;case 8:a.layer=r.value;break;case 48:a.lineTypeScale=r.value;break;case 60:a.visible=r.value===0;break;case 62:a.colorIndex=r.value,a.color=mT(Math.abs(r.value));break;case 67:a.inPaperSpace=r.value!==0;break;case 100:break;case 101:for(;r.code!=0;)r=s.next();s.rewind();break;case 330:a.ownerHandle=r.value;break;case 347:a.materialObjectHandle=r.value;break;case 370:a.lineweight=r.value;break;case 420:a.color=r.value;break;case 1e3:a.extendedData=a.extendedData||{},a.extendedData.customStrings=a.extendedData.customStrings||[],a.extendedData.customStrings.push(r.value);break;case 1001:a.extendedData=a.extendedData||{},a.extendedData.applicationName=r.value;break;default:return!1}return!0}class yT{constructor(){this.ForEntityName="3DFACE"}parseEntity(r,s){const o={type:s.value,vertices:[]};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 70:o.shape=(s.value&1)===1,o.hasContinuousLinetypePattern=(s.value&128)===128;break;case 10:o.vertices=bT(r,s),s=r.lastReadGroup;break;default:ma(o,s,r);break}s=r.next()}return o}}function bT(a,r){var s=[],o=!1,l=!1,u=4;for(let f=0;f<=u;f++){for(var g={};!a.isEOF()&&!(r.code===0||l);){switch(r.code){case 10:case 11:case 12:case 13:if(o){l=!0;continue}g.x=r.value,o=!0;break;case 20:case 21:case 22:case 23:g.y=r.value;break;case 30:case 31:case 32:case 33:g.z=r.value;break;default:return s}r=a.next()}s.push(g),o=!1,l=!1}return a.rewind(),s}class vT{constructor(){this.ForEntityName="ARC"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.center=Ke(r);break;case 40:o.radius=s.value;break;case 50:o.startAngle=Math.PI/180*s.value;break;case 51:o.endAngle=Math.PI/180*s.value,o.angleLength=o.endAngle-o.startAngle;break;case 210:o.extrusionDirectionX=s.value;break;case 220:o.extrusionDirectionY=s.value;break;case 230:o.extrusionDirectionZ=s.value;break;default:ma(o,s,r);break}s=r.next()}return o}}class ET{constructor(){this.ForEntityName="ATTDEF"}parseEntity(r,s){var o={type:s.value,scale:1,textStyle:"STANDARD"};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 1:o.text=s.value;break;case 2:o.tag=s.value;break;case 3:o.prompt=s.value;break;case 7:o.textStyle=s.value;break;case 10:o.startPoint=Ke(r);break;case 11:o.endPoint=Ke(r);break;case 39:o.thickness=s.value;break;case 40:o.textHeight=s.value;break;case 41:o.scale=s.value;break;case 50:o.rotation=s.value;break;case 51:o.obliqueAngle=s.value;break;case 70:o.invisible=!!(s.value&1),o.constant=!!(s.value&2),o.verificationRequired=!!(s.value&4),o.preset=!!(s.value&8);break;case 71:o.backwards=!!(s.value&2),o.mirrored=!!(s.value&4);break;case 72:o.horizontalJustification=s.value;break;case 73:o.fieldLength=s.value;break;case 74:o.verticalJustification=s.value;break;case 100:break;case 210:o.extrusionDirectionX=s.value;break;case 220:o.extrusionDirectionY=s.value;break;case 230:o.extrusionDirectionZ=s.value;break;default:ma(o,s,r);break}s=r.next()}return o}}class wT{constructor(){this.ForEntityName="CIRCLE"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.center=Ke(r);break;case 40:o.radius=s.value;break;case 50:o.startAngle=Math.PI/180*s.value;break;case 51:const l=Math.PI/180*s.value;l<o.startAngle?o.angleLength=l+2*Math.PI-o.startAngle:o.angleLength=l-o.startAngle,o.endAngle=l;break;default:ma(o,s,r);break}s=r.next()}return o}}class xT{constructor(){this.ForEntityName="DIMENSION"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 2:o.block=s.value;break;case 10:o.anchorPoint=Ke(r);break;case 11:o.middleOfText=Ke(r);break;case 12:o.insertionPoint=Ke(r);break;case 13:o.linearOrAngularPoint1=Ke(r);break;case 14:o.linearOrAngularPoint2=Ke(r);break;case 15:o.diameterOrRadiusPoint=Ke(r);break;case 16:o.arcPoint=Ke(r);break;case 70:o.dimensionType=s.value;break;case 71:o.attachmentPoint=s.value;break;case 42:o.actualMeasurement=s.value;break;case 1:o.text=s.value;break;case 50:o.angle=s.value;break;default:ma(o,s,r);break}s=r.next()}return o}}class ST{constructor(){this.ForEntityName="ELLIPSE"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.center=Ke(r);break;case 11:o.majorAxisEndPoint=Ke(r);break;case 40:o.axisRatio=s.value;break;case 41:o.startAngle=s.value;break;case 42:o.endAngle=s.value;break;case 2:o.name=s.value;break;default:ma(o,s,r);break}s=r.next()}return o}}class TT{constructor(){this.ForEntityName="INSERT"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 2:o.name=s.value;break;case 41:o.xScale=s.value;break;case 42:o.yScale=s.value;break;case 43:o.zScale=s.value;break;case 10:o.position=Ke(r);break;case 50:o.rotation=s.value;break;case 70:o.columnCount=s.value;break;case 71:o.rowCount=s.value;break;case 44:o.columnSpacing=s.value;break;case 45:o.rowSpacing=s.value;break;case 210:o.extrusionDirection=Ke(r);break;default:ma(o,s,r);break}s=r.next()}return o}}class AT{constructor(){this.ForEntityName="LINE"}parseEntity(r,s){const o={type:s.value,vertices:[]};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.vertices.unshift(Ke(r));break;case 11:o.vertices.push(Ke(r));break;case 210:o.extrusionDirection=Ke(r);break;case 100:break;default:ma(o,s,r);break}s=r.next()}return o}}class DT{constructor(){this.ForEntityName="LWPOLYLINE"}parseEntity(r,s){const o={type:s.value,vertices:[]};let l=0;for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 38:o.elevation=s.value;break;case 39:o.depth=s.value;break;case 70:o.shape=(s.value&1)===1,o.hasContinuousLinetypePattern=(s.value&128)===128;break;case 90:l=s.value;break;case 10:o.vertices=NT(l,r);break;case 43:s.value!==0&&(o.width=s.value);break;case 210:o.extrusionDirectionX=s.value;break;case 220:o.extrusionDirectionY=s.value;break;case 230:o.extrusionDirectionZ=s.value;break;default:ma(o,s,r);break}s=r.next()}return o}}function NT(a,r){if(!a||a<=0)throw Error("n must be greater than 0 verticies");const s=[];let o=!1,l=!1,u=r.lastReadGroup;for(let g=0;g<a;g++){const f={};for(;!r.isEOF()&&!(u.code===0||l);){switch(u.code){case 10:if(o){l=!0;continue}f.x=u.value,o=!0;break;case 20:f.y=u.value;break;case 30:f.z=u.value;break;case 40:f.startWidth=u.value;break;case 41:f.endWidth=u.value;break;case 42:u.value!=0&&(f.bulge=u.value);break;default:return r.rewind(),o&&s.push(f),r.rewind(),s}u=r.next()}s.push(f),o=!1,l=!1}return r.rewind(),s}class CT{constructor(){this.ForEntityName="MTEXT"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 3:o.text?o.text+=s.value:o.text=s.value;break;case 1:o.text?o.text+=s.value:o.text=s.value;break;case 10:o.position=Ke(r);break;case 11:o.directionVector=Ke(r);break;case 40:o.height=s.value;break;case 41:o.width=s.value;break;case 50:o.rotation=s.value;break;case 71:o.attachmentPoint=s.value;break;case 72:o.drawingDirection=s.value;break;default:ma(o,s,r);break}s=r.next()}return o}}class RT{constructor(){this.ForEntityName="POINT"}parseEntity(r,s){const l={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:l.position=Ke(r);break;case 39:l.thickness=s.value;break;case 210:l.extrusionDirection=Ke(r);break;case 100:break;default:ma(l,s,r);break}s=r.next()}return l}}class _T{constructor(){this.ForEntityName="VERTEX"}parseEntity(r,s){var o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.x=s.value;break;case 20:o.y=s.value;break;case 30:o.z=s.value;break;case 40:break;case 41:break;case 42:s.value!=0&&(o.bulge=s.value);break;case 70:o.curveFittingVertex=(s.value&1)!==0,o.curveFitTangent=(s.value&2)!==0,o.splineVertex=(s.value&8)!==0,o.splineControlPoint=(s.value&16)!==0,o.threeDPolylineVertex=(s.value&32)!==0,o.threeDPolylineMesh=(s.value&64)!==0,o.polyfaceMeshVertex=(s.value&128)!==0;break;case 50:break;case 71:o.faceA=s.value;break;case 72:o.faceB=s.value;break;case 73:o.faceC=s.value;break;case 74:o.faceD=s.value;break;default:ma(o,s,r);break}s=r.next()}return o}}class IT{constructor(){this.ForEntityName="POLYLINE"}parseEntity(r,s){var o={type:s.value,vertices:[]};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:break;case 20:break;case 30:break;case 39:o.thickness=s.value;break;case 40:break;case 41:break;case 70:o.shape=(s.value&1)!==0,o.includesCurveFitVertices=(s.value&2)!==0,o.includesSplineFitVertices=(s.value&4)!==0,o.is3dPolyline=(s.value&8)!==0,o.is3dPolygonMesh=(s.value&16)!==0,o.is3dPolygonMeshClosed=(s.value&32)!==0,o.isPolyfaceMesh=(s.value&64)!==0,o.hasContinuousLinetypePattern=(s.value&128)!==0;break;case 71:break;case 72:break;case 73:break;case 74:break;case 75:break;case 210:o.extrusionDirection=Ke(r);break;default:ma(o,s,r);break}s=r.next()}return o.vertices=LT(r,s),o}}function LT(a,r){const s=new _T,o=[];for(;!a.isEOF();)if(r.code===0){if(r.value==="VERTEX")o.push(s.parseEntity(a,r)),r=a.lastReadGroup;else if(r.value==="SEQEND"){kT(a,r);break}}return o}function kT(a,r){const s={type:r.value};for(r=a.next();!a.isEOF()&&r.code!=0;)ma(s,r,a),r=a.next();return s}class PT{constructor(){this.ForEntityName="SOLID"}parseEntity(r,s){const o={type:s.value,points:[]};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.points[0]=Ke(r);break;case 11:o.points[1]=Ke(r);break;case 12:o.points[2]=Ke(r);break;case 13:o.points[3]=Ke(r);break;case 210:o.extrusionDirection=Ke(r);break;default:ma(o,s,r);break}s=r.next()}return o}}class OT{constructor(){this.ForEntityName="SPLINE"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.controlPoints||(o.controlPoints=[]),o.controlPoints.push(Ke(r));break;case 11:o.fitPoints||(o.fitPoints=[]),o.fitPoints.push(Ke(r));break;case 12:o.startTangent=Ke(r);break;case 13:o.endTangent=Ke(r);break;case 40:o.knotValues||(o.knotValues=[]),o.knotValues.push(s.value);break;case 70:(s.value&1)!=0&&(o.closed=!0),(s.value&2)!=0&&(o.periodic=!0),(s.value&4)!=0&&(o.rational=!0),(s.value&8)!=0&&(o.planar=!0),(s.value&16)!=0&&(o.planar=!0,o.linear=!0);break;case 71:o.degreeOfSplineCurve=s.value;break;case 72:o.numberOfKnots=s.value;break;case 73:o.numberOfControlPoints=s.value;break;case 74:o.numberOfFitPoints=s.value;break;case 210:o.normalVector=Ke(r);break;default:ma(o,s,r);break}s=r.next()}return o}}class jT{constructor(){this.ForEntityName="TEXT"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.startPoint=Ke(r);break;case 11:o.endPoint=Ke(r);break;case 40:o.textHeight=s.value;break;case 41:o.xScale=s.value;break;case 50:o.rotation=s.value;break;case 1:o.text=s.value;break;case 72:o.halign=s.value;break;case 73:o.valign=s.value;break;default:ma(o,s,r);break}s=r.next()}return o}}var ac={exports:{}},qT=ac.exports,_y;function MT(){return _y||(_y=1,(function(a){(function(r,s){a.exports?a.exports=s():r.log=s()})(qT,function(){var r=function(){},s="undefined",o=typeof window!==s&&typeof window.navigator!==s&&/Trident\/|MSIE /.test(window.navigator.userAgent),l=["trace","debug","info","warn","error"],u={},g=null;function f(A,S){var T=A[S];if(typeof T.bind=="function")return T.bind(A);try{return Function.prototype.bind.call(T,A)}catch{return function(){return Function.prototype.apply.apply(T,[A,arguments])}}}function m(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function y(A){return A==="debug"&&(A="log"),typeof console===s?!1:A==="trace"&&o?m:console[A]!==void 0?f(console,A):console.log!==void 0?f(console,"log"):r}function p(){for(var A=this.getLevel(),S=0;S<l.length;S++){var T=l[S];this[T]=S<A?r:this.methodFactory(T,A,this.name)}if(this.log=this.debug,typeof console===s&&A<this.levels.SILENT)return"No console available for logging"}function b(A){return function(){typeof console!==s&&(p.call(this),this[A].apply(this,arguments))}}function v(A,S,T){return y(A)||b.apply(this,arguments)}function E(A,S){var T=this,L,k,C,x="loglevel";typeof A=="string"?x+=":"+A:typeof A=="symbol"&&(x=void 0);function j(G){var ae=(l[G]||"silent").toUpperCase();if(!(typeof window===s||!x)){try{window.localStorage[x]=ae;return}catch{}try{window.document.cookie=encodeURIComponent(x)+"="+ae+";"}catch{}}}function N(){var G;if(!(typeof window===s||!x)){try{G=window.localStorage[x]}catch{}if(typeof G===s)try{var ae=window.document.cookie,ue=encodeURIComponent(x),Ee=ae.indexOf(ue+"=");Ee!==-1&&(G=/^([^;]+)/.exec(ae.slice(Ee+ue.length+1))[1])}catch{}return T.levels[G]===void 0&&(G=void 0),G}}function P(){if(!(typeof window===s||!x)){try{window.localStorage.removeItem(x)}catch{}try{window.document.cookie=encodeURIComponent(x)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}function O(G){var ae=G;if(typeof ae=="string"&&T.levels[ae.toUpperCase()]!==void 0&&(ae=T.levels[ae.toUpperCase()]),typeof ae=="number"&&ae>=0&&ae<=T.levels.SILENT)return ae;throw new TypeError("log.setLevel() called with invalid level: "+G)}T.name=A,T.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},T.methodFactory=S||v,T.getLevel=function(){return C??k??L},T.setLevel=function(G,ae){return C=O(G),ae!==!1&&j(C),p.call(T)},T.setDefaultLevel=function(G){k=O(G),N()||T.setLevel(G,!1)},T.resetLevel=function(){C=null,P(),p.call(T)},T.enableAll=function(G){T.setLevel(T.levels.TRACE,G)},T.disableAll=function(G){T.setLevel(T.levels.SILENT,G)},T.rebuild=function(){if(g!==T&&(L=O(g.getLevel())),p.call(T),g===T)for(var G in u)u[G].rebuild()},L=O(g?g.getLevel():"WARN");var te=N();te!=null&&(C=O(te)),p.call(T)}g=new E,g.getLogger=function(S){if(typeof S!="symbol"&&typeof S!="string"||S==="")throw new TypeError("You must supply a name when creating a logger.");var T=u[S];return T||(T=u[S]=new E(S,g.methodFactory)),T};var _=typeof window!==s?window.log:void 0;return g.noConflict=function(){return typeof window!==s&&window.log===g&&(window.log=_),g},g.getLoggers=function(){return u},g.default=g,g})})(ac)),ac.exports}var $T=MT();const We=Li($T);We.setLevel("error");function FT(a){a.registerEntityHandler(yT),a.registerEntityHandler(vT),a.registerEntityHandler(ET),a.registerEntityHandler(wT),a.registerEntityHandler(xT),a.registerEntityHandler(ST),a.registerEntityHandler(TT),a.registerEntityHandler(AT),a.registerEntityHandler(DT),a.registerEntityHandler(CT),a.registerEntityHandler(RT),a.registerEntityHandler(IT),a.registerEntityHandler(PT),a.registerEntityHandler(OT),a.registerEntityHandler(jT)}class cv{constructor(){this._entityHandlers={},FT(this)}parse(r){return typeof r=="string"?this._parse(r):(console.error("Cannot read dxf source of type `"+typeof r),null)}registerEntityHandler(r){const s=new r;this._entityHandlers[s.ForEntityName]=s}parseSync(r){return this.parse(r)}parseStream(r){let s="";const o=this;return new Promise((l,u)=>{r.on("data",g=>{s+=g}),r.on("end",()=>{try{l(o._parse(s))}catch(g){u(g)}}),r.on("error",g=>{u(g)})})}_parse(r){const s={};let o=0;const l=r.split(/\r\n|\r|\n/g),u=new hT(l);if(!u.hasNext())throw Error("Empty file");const g=this;let f;function m(){for(f=u.next();!u.isEOF();)if(f.code===0&&f.value==="SECTION"){if(f=u.next(),f.code!==2){console.error("Unexpected code %s after 0:SECTION",dv(f)),f=u.next();continue}f.value==="HEADER"?(We.debug("> HEADER"),s.header=y(),We.debug("<")):f.value==="BLOCKS"?(We.debug("> BLOCKS"),s.blocks=p(),We.debug("<")):f.value==="ENTITIES"?(We.debug("> ENTITIES"),s.entities=k(!1),We.debug("<")):f.value==="TABLES"?(We.debug("> TABLES"),s.tables=v(),We.debug("<")):f.value==="EOF"?We.debug("EOF"):We.warn("Skipping section '%s'",f.value)}else f=u.next()}function y(){let j=null,N=null;const P={};for(f=u.next();;){if(Cn(f,0,"ENDSEC")){j&&(P[j]=N);break}else f.code===9?(j&&(P[j]=N),j=f.value):f.code===10?N={x:f.value}:f.code===20?N.y=f.value:f.code===30?N.z=f.value:N=f.value;f=u.next()}return f=u.next(),P}function p(){const j={};for(f=u.next();f.value!=="EOF"&&!Cn(f,0,"ENDSEC");)if(Cn(f,0,"BLOCK")){We.debug("block {");const N=b();We.debug("}"),x(N),N.name?j[N.name]=N:We.error('block with handle "'+N.handle+'" is missing a name.')}else ss(f),f=u.next();return j}function b(){const j={};for(f=u.next();f.value!=="EOF";){switch(f.code){case 1:j.xrefPath=f.value,f=u.next();break;case 2:j.name=f.value,f=u.next();break;case 3:j.name2=f.value,f=u.next();break;case 5:j.handle=f.value,f=u.next();break;case 8:j.layer=f.value,f=u.next();break;case 10:j.position=C(f),f=u.next();break;case 67:j.paperSpace=!!(f.value&&f.value==1),f=u.next();break;case 70:f.value!=0&&(j.type=f.value),f=u.next();break;case 100:f=u.next();break;case 330:j.ownerHandle=f.value,f=u.next();break;case 0:if(f.value=="ENDBLK")break;j.entities=k(!0);break;default:ss(f),f=u.next()}if(Cn(f,0,"ENDBLK")){f=u.next();break}}return j}function v(){const j={};for(f=u.next();f.value!=="EOF"&&!Cn(f,0,"ENDSEC");)Cn(f,0,"TABLE")?(f=u.next(),L[f.value]?(We.debug(f.value+" Table {"),j[L[f.value].tableName]=_(f),We.debug("}")):We.debug("Unhandled Table "+f.value)):f=u.next();return f=u.next(),j}const E="ENDTAB";function _(j){const N=L[j.value],P={};let O=0;for(f=u.next();!Cn(f,0,E);)switch(f.code){case 5:P.handle=f.value,f=u.next();break;case 330:P.ownerHandle=f.value,f=u.next();break;case 100:f.value==="AcDbSymbolTable"||ss(f),f=u.next();break;case 70:O=f.value,f=u.next();break;case 0:f.value===N.dxfSymbolName?P[N.tableRecordsProperty]=N.parseTableRecords():(ss(f),f=u.next());break;default:ss(f),f=u.next()}const te=P[N.tableRecordsProperty];if(te){let G=(()=>{if(te.constructor===Array)return te.length;if(typeof te=="object")return Object.keys(te).length})();O!==G&&We.warn("Parsed "+G+" "+N.dxfSymbolName+"'s but expected "+O)}return f=u.next(),P}function A(){const j=[];let N={};for(We.debug("ViewPort {"),f=u.next();!Cn(f,0,E);)switch(f.code){case 2:N.name=f.value,f=u.next();break;case 10:N.lowerLeftCorner=C(f),f=u.next();break;case 11:N.upperRightCorner=C(f),f=u.next();break;case 12:N.center=C(f),f=u.next();break;case 13:N.snapBasePoint=C(f),f=u.next();break;case 14:N.snapSpacing=C(f),f=u.next();break;case 15:N.gridSpacing=C(f),f=u.next();break;case 16:N.viewDirectionFromTarget=C(f),f=u.next();break;case 17:N.viewTarget=C(f),f=u.next();break;case 42:N.lensLength=f.value,f=u.next();break;case 43:N.frontClippingPlane=f.value,f=u.next();break;case 44:N.backClippingPlane=f.value,f=u.next();break;case 45:N.viewHeight=f.value,f=u.next();break;case 50:N.snapRotationAngle=f.value,f=u.next();break;case 51:N.viewTwistAngle=f.value,f=u.next();break;case 79:N.orthographicType=f.value,f=u.next();break;case 110:N.ucsOrigin=C(f),f=u.next();break;case 111:N.ucsXAxis=C(f),f=u.next();break;case 112:N.ucsYAxis=C(f),f=u.next();break;case 110:N.ucsOrigin=C(f),f=u.next();break;case 281:N.renderMode=f.value,f=u.next();break;case 281:N.defaultLightingType=f.value,f=u.next();break;case 292:N.defaultLightingOn=f.value,f=u.next();break;case 330:N.ownerHandle=f.value,f=u.next();break;case 63:case 421:case 431:N.ambientColor=f.value,f=u.next();break;case 0:f.value==="VPORT"&&(We.debug("}"),j.push(N),We.debug("ViewPort {"),N={},f=u.next());break;default:ss(f),f=u.next();break}return We.debug("}"),j.push(N),j}function S(){const j={};let N={},P=0,O;for(We.debug("LType {"),f=u.next();!Cn(f,0,"ENDTAB");)switch(f.code){case 2:N.name=f.value,O=f.value,f=u.next();break;case 3:N.description=f.value,f=u.next();break;case 73:P=f.value,P>0&&(N.pattern=[]),f=u.next();break;case 40:N.patternLength=f.value,f=u.next();break;case 49:N.pattern.push(f.value),f=u.next();break;case 0:We.debug("}"),P>0&&P!==N.pattern.length&&We.warn("lengths do not match on LTYPE pattern"),j[O]=N,N={},We.debug("LType {"),f=u.next();break;default:f=u.next()}return We.debug("}"),j[O]=N,j}function T(){const j={};let N={},P;for(We.debug("Layer {"),f=u.next();!Cn(f,0,"ENDTAB");)switch(f.code){case 2:N.name=f.value,P=f.value,f=u.next();break;case 62:N.visible=f.value>=0,N.colorIndex=Math.abs(f.value),N.color=UT(N.colorIndex),f=u.next();break;case 70:N.frozen=(f.value&1)!=0||(f.value&2)!=0,f=u.next();break;case 0:f.value==="LAYER"&&(We.debug("}"),j[P]=N,We.debug("Layer {"),N={},P=void 0,f=u.next());break;default:ss(f),f=u.next();break}return We.debug("}"),j[P]=N,j}const L={VPORT:{tableRecordsProperty:"viewPorts",tableName:"viewPort",dxfSymbolName:"VPORT",parseTableRecords:A},LTYPE:{tableRecordsProperty:"lineTypes",tableName:"lineType",dxfSymbolName:"LTYPE",parseTableRecords:S},LAYER:{tableRecordsProperty:"layers",tableName:"layer",dxfSymbolName:"LAYER",parseTableRecords:T}};function k(j){const N=[],P=j?"ENDBLK":"ENDSEC";for(j||(f=u.next());;)if(f.code===0){if(f.value===P)break;const O=g._entityHandlers[f.value];if(O!=null){We.debug(f.value+" {");const te=O.parseEntity(u,f);f=u.lastReadGroup,We.debug("}"),x(te),N.push(te)}else{We.warn("Unhandled entity "+f.value),f=u.next();continue}}else f=u.next();return P=="ENDSEC"&&(f=u.next()),N}function C(j){const N={};let P=j.code;if(N.x=j.value,P+=10,j=u.next(),j.code!=P)throw new Error("Expected code for point value to be "+P+" but got "+j.code+".");return N.y=j.value,P+=10,j=u.next(),j.code!=P?(u.rewind(),N):(N.z=j.value,N)}function x(j){if(!j)throw new TypeError("entity cannot be undefined or null");j.handle||(j.handle=o++)}return m(),s}}function Cn(a,r,s){return a.code===r&&a.value===s}function ss(a){We.debug("unhandled group "+dv(a))}function dv(a){return a.code+":"+a.value}function UT(a){return lv[a]}const Kl=360,di=210,Ks=16,BT="#78d8b0",zT=[1,0,0,1,0,0],YT=new Set(["0","PIPE_PRI","F_PIPE_PRI","PIPE_PRIMARY","F_PIPE_PRIMARY","PRIMARY PIPING"]);function HT(a){const r=String(a??"").trim().toUpperCase().replace(/\s+/g," ");return!r||YT.has(r)}function ef(a){return/\barrow\b/i.test(a.replace(/[_-]+/g," "))}function uv(a){return ef(a)}function Ca(a){if(!a||typeof a!="object")return null;const r=a;return typeof r.x=="number"&&Number.isFinite(r.x)&&typeof r.y=="number"&&Number.isFinite(r.y)?{x:r.x,y:r.y}:null}function pv(a,r){return{x:a[0]*r.x+a[2]*r.y+a[4],y:a[1]*r.x+a[3]*r.y+a[5]}}function VT(a,r){return[a[0]*r[0]+a[2]*r[1],a[1]*r[0]+a[3]*r[1],a[0]*r[2]+a[2]*r[3],a[1]*r[2]+a[3]*r[3],a[0]*r[4]+a[2]*r[5]+a[4],a[1]*r[4]+a[3]*r[5]+a[5]]}function jt(a,r){return typeof a=="number"&&Number.isFinite(a)?a:r}function ui(a){return Array.isArray(a)?a.map(Ca).filter(r=>r!==null):[]}function Dp(a){const r=Ca(a);return r?{...r,z:jt(a.z,0)}:null}function XT(a,r,s){const o={},l=(f,m)=>{const y=Dp(m);y&&(o[f]=y)},u=(f,m)=>{Array.isArray(m)&&(o[f]=m.flatMap(y=>{const p=Dp(y);return p?[p]:[]}))},g=(f,m)=>{typeof m=="number"&&Number.isFinite(m)&&(o[f]=m)};if(a==="LINE")u("vertices",r.vertices);else if(a==="ARC"||a==="CIRCLE")l("center",r.center),g("radius",r.radius),a==="ARC"&&(g("startAngle",r.startAngle),g("endAngle",r.endAngle));else if(a==="LWPOLYLINE"||a==="POLYLINE")Array.isArray(r.vertices)&&(o.vertices=r.vertices.flatMap(f=>{if(!f||typeof f!="object")return[];const m=f;return typeof m.x!="number"||typeof m.y!="number"||!Number.isFinite(m.x)||!Number.isFinite(m.y)?[]:[{x:m.x,y:m.y,z:jt(m.z,0),bulge:jt(m.bulge,0)}]})),o.closed=r.shape===!0||(Number(r.shape)&1)===1;else if(a==="ELLIPSE")l("center",r.center),l("majorAxisEndPoint",r.majorAxisEndPoint),g("axisRatio",r.axisRatio),g("startAngle",r.startAngle),g("endAngle",r.endAngle);else if(a==="SPLINE"){u("fitPoints",r.fitPoints),u("controlPoints",r.controlPoints);for(const f of["degreeOfSplineCurve","closed","periodic","knots","weights"]){const m=r[f];(typeof m=="number"||typeof m=="boolean"||Array.isArray(m)&&m.every(y=>typeof y=="number"&&Number.isFinite(y)))&&(o[f]=m)}}else return null;return{type:a,transform:[...s],geometry:o}}function fv(a){return typeof a!="string"?"":a.replace(/\\P/gi," ").replace(/\\[A-Za-z][^;]*;/g,"").replace(/[{}]/g,"").replace(/\s+/g," ").trim()}function GT(a,r,s){return a.layer&&a.layer!=="0"?r.get(a.layer)??s:s}function WT(a){const r=Math.max(0,Math.min(16777215,Math.trunc(a))),s=`#${r.toString(16).padStart(6,"0")}`,o=r>>16&255,l=r>>8&255,u=r&255;return o+l+u<72?"#d5e1e8":s}function KT(a){const r=new Map;for(const s of Object.values(a.tables?.layer?.layers??{}))Number.isFinite(s.color)&&r.set(s.name,WT(s.color));return r}function ZT(a,r,s,o){const l=o-s;if(!Number.isFinite(l))return[];const u=(l%(Math.PI*2)+Math.PI*2)%(Math.PI*2)||Math.PI*2,g=Math.max(8,Math.min(96,Math.ceil(Math.abs(u)/(Math.PI/24))));return Array.from({length:g+1},(f,m)=>{const y=s+u*m/g;return{x:a.x+Math.cos(y)*r,y:a.y+Math.sin(y)*r}})}function QT(a,r){if(!Array.isArray(a))return[];const s=a.map(u=>{if(!u||typeof u!="object")return null;const g=u,f=Ca(g);return f?{...f,bulge:jt(g.bulge,0)}:null}).filter(u=>u!==null);if(s.length<2)return s.map(({x:u,y:g})=>({x:u,y:g}));const o=[{x:s[0].x,y:s[0].y}],l=r?s.length:s.length-1;for(let u=0;u<l;u+=1){const g=s[u],f=s[(u+1)%s.length],m=g.bulge,y=f.x-g.x,p=f.y-g.y,b=Math.hypot(y,p);if(Math.abs(m)<1e-5||b<1e-8){o.push({x:f.x,y:f.y});continue}const v=4*Math.atan(m),E=b*(1-m*m)/(4*m),_={x:(g.x+f.x)/2-p/b*E,y:(g.y+f.y)/2+y/b*E},A=Math.atan2(g.y-_.y,g.x-_.x),S=Math.max(4,Math.min(48,Math.ceil(Math.abs(v)/(Math.PI/16))));for(let T=1;T<=S;T+=1){const L=A+v*T/S;o.push({x:_.x+Math.cos(L)*Math.hypot(g.x-_.x,g.y-_.y),y:_.y+Math.sin(L)*Math.hypot(g.x-_.x,g.y-_.y)})}}return r&&o.length>1&&o.pop(),o}function JT(a,r){const s=Ca(a.position)??{x:0,y:0},o=Ca(r.position)??{x:0,y:0},l=jt(a.xScale,1),u=jt(a.yScale,1),g=jt(a.rotation,0)*Math.PI/180,f=Math.cos(g),m=Math.sin(g),y=f*l,p=m*l,b=-m*u,v=f*u;return[y,p,b,v,s.x-y*o.x-b*o.y,s.y-p*o.x-v*o.y]}function Lr(a,r,s,o,l){const u=r.map(g=>pv(o,g));u.length>=2&&a.paths.push({points:u,closed:s,color:l})}function hv(a,r,s,o,l,u,g=new Set,f=0){if(f>8){u.unsupported.add("nested block depth");return}for(const m of a){if(!m)continue;const y=m,p=String(y.type??"").toUpperCase();if(!p||y.visible===!1)continue;const b=GT(y,s,l);if(p==="INSERT"){const E=String(y.name??""),_=Object.entries(r).find(([L])=>L.toUpperCase()===E.toUpperCase())?.[1];if(!_||g.has(E.toUpperCase())){u.unsupported.add(p);continue}u.nestedInsertCount+=1;const A=VT(o,JT(y,_)),S=y.layer&&y.layer!=="0"?s.get(y.layer)??l:l,T=new Set(g);T.add(E.toUpperCase()),hv(_.entities??[],r,s,A,S,u,T,f+1);continue}const v=XT(p,y,o);if(v&&u.primitives.push(v),p==="LINE"){Lr(u,ui(y.vertices),!1,o,b);continue}if(p==="CIRCLE"||p==="ARC"){const E=Ca(y.center),_=jt(y.radius,0);if(!E||_<=0)continue;const A=p==="ARC"?jt(y.startAngle,0):0,S=p==="ARC"?jt(y.endAngle,Math.PI*2):Math.PI*2;Lr(u,ZT(E,_,A,S),p==="CIRCLE",o,b);continue}if(p==="ELLIPSE"){const E=Ca(y.center),_=Ca(y.majorAxisEndPoint),A=jt(y.axisRatio,1);if(!E||!_||A<=0)continue;const S=jt(y.startAngle,0),T=jt(y.endAngle,Math.PI*2)-S;if(!Number.isFinite(T))continue;const L=(T%(Math.PI*2)+Math.PI*2)%(Math.PI*2)||Math.PI*2,k=S+L,C=Math.max(12,Math.min(96,Math.ceil((k-S)*24))),x=Array.from({length:C+1},(j,N)=>{const P=S+(k-S)*N/C;return{x:E.x+_.x*Math.cos(P)-_.y*A*Math.sin(P),y:E.y+_.y*Math.cos(P)+_.x*A*Math.sin(P)}});Lr(u,x,Math.abs(k-S-Math.PI*2)<.03,o,b);continue}if(p==="LWPOLYLINE"||p==="POLYLINE"){const E=y.shape===!0||(Number(y.shape)&1)===1,_=QT(y.vertices,E);Lr(u,_,E,o,b);continue}if(p==="SOLID"||p==="3DFACE"){const E=ui(y.points??y.vertices);Lr(u,E,!0,o,b);continue}if(p==="SPLINE"){const E=ui(y.fitPoints).length>=2?ui(y.fitPoints):ui(y.controlPoints);Lr(u,E,y.closed===!0,o,b),E.length&&u.unsupported.add("SPLINE approximation");continue}if(p==="TEXT"||p==="MTEXT"||p==="ATTDEF"){const E=fv(y.text),_=Ca(y.startPoint)??Ca(y.position);if(!_||!E)continue;const A=pv(o,_),S=Math.max(1,jt(y.textHeight,jt(y.height,2.5))),T=Math.max(Math.hypot(o[0],o[1]),Math.hypot(o[2],o[3]),.1);u.texts.push({point:A,text:E,height:S*T,rotation:jt(y.rotation,0)-Math.atan2(o[1],o[0])*180/Math.PI,color:b});continue}if(p==="POINT"){const E=Ca(y.position);E&&(Lr(u,[{x:E.x-.5,y:E.y},{x:E.x+.5,y:E.y}],!1,o,b),Lr(u,[{x:E.x,y:E.y-.5},{x:E.x,y:E.y+.5}],!1,o,b));continue}u.unsupported.add(p)}}function gv(a){const r=[...a.paths.flatMap(s=>s.points),...a.texts.map(s=>s.point)];return r.length?{minX:Math.min(...r.map(s=>s.x)),minY:Math.min(...r.map(s=>s.y)),maxX:Math.max(...r.map(s=>s.x)),maxY:Math.max(...r.map(s=>s.y))}:null}function eA(a){const r=gv(a);if(!r)return;const s=Math.max(r.maxX-r.minX,1e-6),o=Math.max(r.maxY-r.minY,1e-6),l=Math.min((Kl-Ks*2)/s,(di-Ks*2)/o),u=p=>Ks+(p-r.minX)*l+(Kl-Ks*2-s*l)/2,g=p=>di-Ks-(p-r.minY)*l-(di-Ks*2-o*l)/2,f=p=>p.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&apos;"),m=a.paths.map(p=>{const b=p.points.map((v,E)=>`${E?"L":"M"}${u(v.x).toFixed(2)} ${g(v.y).toFixed(2)}`);return p.closed&&b.push("Z"),`<path d="${b.join(" ")}" fill="none" stroke="${p.color}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>`}).join(""),y=a.texts.map(p=>{const b=u(p.point.x),v=g(p.point.y),E=Math.max(4,Math.min(20,p.height*l));return`<text x="${b.toFixed(2)}" y="${v.toFixed(2)}" fill="${p.color}" font-family="Arial Narrow,sans-serif" font-size="${E.toFixed(2)}" transform="rotate(${-p.rotation.toFixed(2)} ${b.toFixed(2)} ${v.toFixed(2)})">${f(p.text)}</text>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Kl} ${di}" role="img"><rect width="${Kl}" height="${di}" fill="#0d1722"/>${m}${y}</svg>`}function tA(a,r,s){const o=Ca(s.position)??{x:0,y:0},l=Ca(r.position)??{x:0,y:0},u=jt(s.xScale,1),g=jt(s.yScale,1),f=jt(s.rotation,0)*Math.PI/180,m=Math.cos(f),y=Math.sin(f),p=[{x:a.minX,y:a.minY},{x:a.minX,y:a.maxY},{x:a.maxX,y:a.minY},{x:a.maxX,y:a.maxY}].map(b=>{const v=(b.x-l.x)*u,E=(b.y-l.y)*g;return{x:o.x+m*v-y*E,y:o.y+y*v+m*E}});return{minX:Math.min(...p.map(b=>b.x)),minY:Math.min(...p.map(b=>b.y)),maxX:Math.max(...p.map(b=>b.x)),maxY:Math.max(...p.map(b=>b.y))}}function aA(a){return Ca(a.startPoint)??Ca(a.position)}function nA(a){return fv(a.text)}function mv(a,r){return r.map(s=>s).filter(s=>s.type?.toUpperCase()==="INSERT"&&String(s.name??"").toUpperCase()===a.toUpperCase())}function rA(a){const r=new Map;for(const s of a){const o=String(s.layer??"0").trim()||"0",l=jt(s.rotation,0),u=Math.round((l%360+360)%360),g=`${o.toUpperCase()}|${u}`,f=r.get(g);f?f.count+=1:r.set(g,{layer:o,rotationDegrees:u,count:1})}return[...r.values()].sort((s,o)=>s.layer.localeCompare(o.layer)||s.rotationDegrees-o.rotationDegrees)}function sA(a,r,s,o){const l=mv(a,o),u=l.filter(b=>!HT(b.layer)),g=l.length>0&&u.length===0;if(uv(a))return{labels:[],skippedContextOnly:g};const f=o.map(b=>b).filter(b=>["TEXT","MTEXT","ATTRIB"].includes(String(b.type??"").toUpperCase())).map(b=>({text:nA(b),point:aA(b),height:Math.max(1,jt(b.textHeight,jt(b.height,2.5)))})).filter(b=>!!(b.text&&b.point)&&!ef(b.text)),m=[];for(const b of u){const v=tA(s,r,b),E=(v.minY+v.maxY)/2,_=Math.max(v.maxX-v.minX,1),A=Math.max(v.maxY-v.minY,1),T=f.map(P=>{const O=P.point.x-v.maxX,te=Math.abs(P.point.y-E),G=Math.max(_*8,P.height*40,30),ae=Math.max(A*1.1,P.height*7);return{...P,dx:O,dy:te,score:Math.max(0,O)+te*1.75,maxGap:G,maxVertical:ae}}).filter(P=>P.dx>=-P.height*.5&&P.dx<=P.maxGap&&P.dy<=P.maxVertical).filter(P=>P.dx>=0).sort((P,O)=>P.score-O.score),L=T.length?T:f.map(P=>({...P,dx:P.point.x-v.maxX,dy:Math.abs(P.point.y-E),score:Math.hypot(P.point.x-(v.minX+v.maxX)/2,P.point.y-E),maxGap:Math.max(_*10,P.height*50,40),maxVertical:Math.max(A*2,P.height*10)})).filter(P=>P.score<=Math.max(_*8,A*10,P.height*60)).sort((P,O)=>P.score-O.score),k=L[0];if(!k)continue;const C=Math.max(k.height*2,_*.04,.5),x=Math.max(k.height*7,A*.8),j=L.filter(P=>Math.abs(P.point.x-k.point.x)<=C&&Math.abs(P.point.y-k.point.y)<=x).sort((P,O)=>O.point.y-P.point.y).slice(0,8),N=[...new Set(j.map(P=>P.text))].join(" · ");N&&m.push({text:N,score:k.score})}const y=new Map;for(const b of m){const v=b.text.toLowerCase().replace(/\s+/g," ").trim(),E=y.get(v);(E===void 0||b.score<E.score)&&y.set(v,b)}const p=u.length>1&&y.size>1;return{labels:p?[]:[...y.values()].sort((b,v)=>b.score-v.score).slice(0,4).map(b=>b.text),skippedContextOnly:g,...p?{ambiguous:!0}:{}}}function uc(a,r){let s;try{s=new cv().parseSync(a)}catch(g){const f=g instanceof Error?g.message:"Unknown DXF parser error";throw new Error(`The overview DXF could not be read: ${f}`)}if(!s?.blocks||!Array.isArray(s.entities))throw new Error("The overview DXF does not contain readable block and model-space data.");const o=KT(s),l=new Map(Object.entries(s.blocks).map(([g,f])=>[g.toUpperCase(),f])),u=new Map;for(const g of new Set(r)){const f=l.get(g.toUpperCase());if(!f||g.startsWith("*"))continue;const m={paths:[],texts:[],unsupported:new Set,primitives:[],nestedInsertCount:0};hv(f.entities??[],s.blocks,o,zT,BT,m,new Set([f.name.toUpperCase()]));const y=gv(m),p=m.paths.flatMap(C=>C.points),b=p.length?{minX:Math.min(...p.map(C=>C.x)),minY:Math.min(...p.map(C=>C.y)),maxX:Math.max(...p.map(C=>C.x)),maxY:Math.max(...p.map(C=>C.y))}:null,v=b?b.maxX-b.minX:null,E=b?b.maxY-b.minY:null,_=m.primitives.reduce((C,x)=>(C[x.type]=(C[x.type]??0)+1,C),{}),A=s.header?.$INSUNITS,S={schemaVersion:1,blockName:g,unitsCode:typeof A=="number"&&Number.isInteger(A)?A:null,basePoint:Dp(f.position)??{x:0,y:0,z:0},bounds:b,width:v,height:E,aspectRatio:v!==null&&E!==null&&E>0?v/E:null,primitiveCounts:_,primitives:m.primitives,nestedInsertCount:m.nestedInsertCount,unsupportedEntities:[...m.unsupported].sort(),transformPolicy:{allowedRotationsDegrees:null,mirrorAllowed:null,uniformScalingAllowed:null,nonUniformScalingAllowed:null,status:"UNSPECIFIED_REQUIRES_REVIEW"}},T=eA(m),L=rA(mv(g,s.entities)),k=y?sA(g,f,y,s.entities):{labels:[],skippedContextOnly:!1};u.set(g,{...T?{previewSvg:T}:{},geometryDescriptor:S,nearbyLabels:k.labels,...k.skippedContextOnly?{labelMatchSkipped:!0}:{},...k.ambiguous?{labelMatchAmbiguous:!0}:{},...L.length?{sourcePlacements:L}:{}})}return u}const dt=(a,r)=>a.find(s=>s.code===r)?.value.trim()??"",fa=a=>dt(a,0).toUpperCase(),Zs=a=>dt(a,fa(a)==="DIMSTYLE"?105:5).toUpperCase(),ar=(...a)=>{const r=[];for(let s=0;s<a.length;s+=2)r.push({code:Number(a[s]),value:String(a[s+1])});return r},Iy=a=>a>=330&&a<=369||a>=390&&a<=399||a===480||a===481||a===1005,Zu=a=>["DICTIONARY","ACDBDICTIONARYWDFLT"].includes(fa(a)),oA=new Set(["BLOCK","ENDBLK","LINE","ARC","CIRCLE","ELLIPSE","LWPOLYLINE","POLYLINE","VERTEX","SEQEND","SPLINE","POINT","SOLID","TRACE","3DFACE","TEXT","MTEXT","ATTDEF","ATTRIB","INSERT","HATCH","DIMENSION","LEADER","TOLERANCE"]),iA=["VPORT","LTYPE","LAYER","STYLE","VIEW","UCS","APPID","DIMSTYLE","BLOCK_RECORD"];function nr(a){const r=[];for(const s of a){if(s.code===0&&r.push([]),!r.length)throw new Error("Invalid DXF record boundary.");r[r.length-1].push(s)}return r}function lA(a){let r=0;return a.filter(s=>s.code===102&&s.value.trim()==="{BLKREFS"?(r=1,!1):r?(s.code===102&&s.value.trim().startsWith("{")&&r++,s.code===102&&s.value.trim()==="}"&&r--,!1):!0)}class tf{sections=new Map;tables=new Map;blocks=new Map;modelRecords;text;objects;recordsByHandle=new Map;blockForRecord=new Map;tableForRecord=new Map;tableHandles=new Set;maxHandle=0;constructor(r){const s=oo(r);let o="";for(let p=0;p<s.content.length;p+=16384)o+=String.fromCharCode(...s.content.subarray(p,p+16384));this.text=o;const l=o.replace(/^\uFEFF/,"").split(/\r\n|\n|\r/);for(;l.length&&l.at(-1)==="";)l.pop();if(l.length%2)throw new Error("DXF has an incomplete group-code/value pair.");const u=[];for(let p=0;p<l.length;p+=2){const b=Number(l[p].trim());if(!Number.isInteger(b))throw new Error("DXF has an invalid group code.");u.push({code:b,value:l[p+1]})}let g="";for(let p=0;p<u.length;p++){const b=u[p];if(b.code===0&&b.value.trim()==="SECTION"){if(g||u[p+1]?.code!==2)throw new Error("Invalid DXF section.");if(g=u[++p].value.trim().toUpperCase(),this.sections.has(g))throw new Error("Duplicate DXF section.");this.sections.set(g,[])}else b.code===0&&b.value.trim()==="ENDSEC"?g="":g&&this.sections.get(g).push(b)}if(g||!this.sections.has("BLOCKS")||!this.sections.has("ENTITIES"))throw new Error("A complete ASCII source DXF with BLOCKS and ENTITIES is required.");const f=nr(this.sections.get("TABLES")??[]);let m;for(const p of f)if(fa(p)==="TABLE")m={name:dt(p,2).toUpperCase(),header:p,records:[]},this.tables.set(m.name,m),this.tableHandles.add(Zs(p));else if(fa(p)==="ENDTAB")m=void 0;else if(m){const b=fa(p)==="BLOCK_RECORD"?lA(p):p;m.records.push(b),this.tableForRecord.set(b,m)}let y;for(const p of nr(this.sections.get("BLOCKS"))){if(fa(p)==="BLOCK"){const b=dt(p,2);if(y={name:b,records:[]},this.blocks.has(b.toUpperCase()))throw new Error("Duplicate source block definition.");this.blocks.set(b.toUpperCase(),y)}if(!y)throw new Error("DXF block definition is incomplete.");y.records.push(p),this.blockForRecord.set(p,y.name.toUpperCase()),fa(p)==="ENDBLK"&&(y=void 0)}if(y)throw new Error("DXF block definition has no ENDBLK.");this.modelRecords=nr(this.sections.get("ENTITIES")),this.objects=nr(this.sections.get("OBJECTS")??[]);for(const p of[...[...this.tables.values()].flatMap(b=>b.records),...[...this.blocks.values()].flatMap(b=>b.records),...this.modelRecords,...this.objects]){const b=Zs(p);if(b){if(this.recordsByHandle.has(b))throw new Error("Duplicate DXF entity handle.");this.recordsByHandle.set(b,p),this.maxHandle=Math.max(this.maxHandle,parseInt(b,16)||0)}}for(const p of this.tableHandles)this.maxHandle=Math.max(this.maxHandle,parseInt(p,16)||0)}placements(){const r=new Map;for(const s of this.modelRecords){if(fa(s)!=="INSERT"||dt(s,67)==="1"||dt(s,410)&&dt(s,410).toUpperCase()!=="MODEL")continue;const o=dt(s,2);if(!o||o.startsWith("*"))continue;const l=this.blocks.get(o.toUpperCase())?.name??o,u=r.get(l)??new Set;u.add(dt(s,8)||"0"),r.set(l,u)}return r}layerDetails(r){const s=this.tables.get("LAYER")?.records.find(o=>dt(o,2).toUpperCase()===r.toUpperCase());return s?`color=${Math.abs(Number(dt(s,62)||"7"))};lineweight=${dt(s,370)||"-3"};linetype=${dt(s,6)||"CONTINUOUS"}`:null}nativeAssetInfo(){const r=this.modelRecords.filter(l=>!["ATTRIB","VERTEX","SEQEND"].includes(fa(l))),s=r.length?Zs(r[0]):"";if(!r.length||!s)throw new Error("Native symbol DXF has no verifiable model-space geometry.");const o=this.tables.get("STYLE")?.records.flatMap(l=>[dt(l,3),dt(l,4)].filter(Boolean).flatMap(u=>/\.shx$/i.test(u)?[u]:u.includes(".")?[]:[`${u}.shx`]))??[];return{entityCount:r.length,firstHandle:s,requiredShapeFonts:[...new Set(o)]}}isolate(r){let s=this.maxHandle+1;const o=()=>(s++).toString(16).toUpperCase(),l=new Set,u=new Set,g=new Set,f=new Set,m=[],y=(z,V=!0)=>{Zu(z)&&V&&!g.has(z)&&(g.add(z),l.has(z)&&m.push(z)),l.has(z)||(l.add(z),m.push(z));const ie=this.tableForRecord.get(z);ie&&f.add(ie)},p=z=>{const V=z.toUpperCase();if(u.has(V))return;const ie=this.blocks.get(V);if(!ie||V.startsWith("*MODEL_SPACE")||V.startsWith("*PAPER_SPACE"))throw new Error(`Missing or external block dependency: ${z}`);if(Number(dt(ie.records[0],70))&28)throw new Error("External-reference blocks require native AutoCAD extraction.");u.add(V),ie.records.forEach(be=>{if(!oA.has(fa(be)))throw new Error(`Unsupported native block entity: ${fa(be)}`);y(be)});const ge=this.tables.get("BLOCK_RECORD")?.records.find(be=>dt(be,2).toUpperCase()===V);if(!ge)throw new Error("Source block has no BLOCK_RECORD; save a modern ASCII DXF first.");y(ge)},b=(z,V,ie=!0)=>{const ge=this.tables.get(z)?.records.find(be=>dt(be,2).toUpperCase()===V.toUpperCase());if(ge)z==="BLOCK_RECORD"?p(dt(ge,2)):y(ge);else if(ie)throw new Error(`Missing ${z} dependency: ${V}`)};p(r);for(const z of iA){const V=this.tables.get(z);if(!V)throw new Error(`Native symbol DXF is missing required ${z} table after safe repair.`);if(f.add(V),z==="VPORT"){const ie=V.records.find(ge=>dt(ge,2).toUpperCase()==="*ACTIVE");if(!ie)throw new Error("Native symbol DXF has no active *ACTIVE VPORT record after safe repair.");y(ie)}}b("LAYER","0");for(const z of["CONTINUOUS","BYLAYER","BYBLOCK"])b("LTYPE",z,!1);for(b("STYLE","STANDARD",!1),b("APPID","ACAD",!1),b("DIMSTYLE","STANDARD",!1);m.length;){const z=m.shift(),V=fa(z);if(/IMAGEDEF|UNDERLAY|PDFDEFINITION|DGNDEFINITION|DWFDEFINITION|PROXY/.test(V))throw new Error(`External/proxy dependency ${V} requires native AutoCAD extraction.`);(V==="INSERT"||V==="DIMENSION")&&p(dt(z,2)),V==="DIMENSION"&&b("DIMSTYLE",dt(z,3)||"STANDARD");for(let ie=0;ie<z.length;ie++){const ge=z[ie];if(ge.code===8&&b("LAYER",ge.value.trim()||"0"),ge.code===6&&!["BYLAYER","BYBLOCK",""].includes(ge.value.trim().toUpperCase())&&b("LTYPE",ge.value.trim()),ge.code===7&&ge.value.trim()&&b("STYLE",ge.value.trim()),ge.code===1001&&b("APPID",ge.value.trim()),!Iy(ge.code)||!ge.value.trim()||ge.value.trim()==="0"||Zu(z)&&[350,360].includes(ge.code)&&z[ie-1]?.code===3&&!g.has(z))continue;const be=ge.value.trim().toUpperCase();if(this.tableHandles.has(be))continue;const Ue=this.recordsByHandle.get(be);if(!Ue)throw new Error(`Unresolved native DXF handle reference (${ge.code}).`);const Re=this.blockForRecord.get(Ue);if(Re&&!u.has(Re))throw new Error("Block metadata references unrelated drawing geometry; use native AutoCAD extraction.");if(this.modelRecords.includes(Ue))throw new Error("Block metadata references source model-space geometry; use native AutoCAD extraction.");fa(Ue)==="BLOCK_RECORD"?p(dt(Ue,2)):y(Ue,ge.code!==330)}}const v=new Set,E=new Set,_=z=>{if(v.has(z))throw new Error("Circular block references cannot be isolated safely.");if(!E.has(z)){v.add(z);for(const V of this.blocks.get(z).records)["INSERT","DIMENSION"].includes(fa(V))&&_(dt(V,2).toUpperCase());v.delete(z),E.add(z)}};if(_(r.toUpperCase()),[...l].some(z=>/BLOCK.*(?:PARAMETER|ACTION)|BLOCKREPRESENTATION|EVALUATION_GRAPH/.test(fa(z))||z.some(V=>V.code===3&&/ACAD_ENHANCEDBLOCK/i.test(V.value))))throw new Error("Dynamic blocks require native AutoCAD extraction; their behavior is not approximated.");const A=this.tables.get("BLOCK_RECORD");f.add(A);const S=this.blocks.get(r.toUpperCase()),T=A.records.find(z=>dt(z,2).toUpperCase()===r.toUpperCase()),L=o(),k=(z,V)=>ar(0,"BLOCK_RECORD",5,V,330,Zs(A.header),100,"AcDbSymbolTableRecord",100,"AcDbBlockTableRecord",2,z,70,0,280,1,281,0),C=z=>z.map(V=>[2,3].includes(V.code)?{...V,value:"*Model_Space"}:fa(z)==="BLOCK"&&[10,20,30,70].includes(V.code)?{...V,value:"0"}:V),x=[];for(const z of[...f].sort((V,ie)=>V.name==="BLOCK_RECORD"?1:ie.name==="BLOCK_RECORD"?-1:0)){const V=z.records.filter(ie=>l.has(ie)).map(ie=>ie===T?C(ie):ie);z.name==="BLOCK_RECORD"&&V.push(k("*Paper_Space",L)),x.push(...ar(0,"TABLE",2,z.name,5,Zs(z.header),330,"0",100,"AcDbSymbolTable",70,V.length),...z.name==="DIMSTYLE"?ar(100,"AcDbDimStyleTable"):[],...V.flat(),...ar(0,"ENDTAB"))}const j=[...C(S.records[0]),...S.records.at(-1),...ar(0,"BLOCK",5,o(),330,L,100,"AcDbEntity",8,"0",100,"AcDbBlockBegin",2,"*Paper_Space",70,0,10,0,20,0,30,0,3,"*Paper_Space",1,"",0,"ENDBLK",5,o(),330,L,100,"AcDbEntity",8,"0",100,"AcDbBlockEnd")];for(const z of u)z!==r.toUpperCase()&&j.push(...this.blocks.get(z).records.flat());const N=this.objects.filter(z=>l.has(z)).map(z=>!Zu(z)||g.has(z)?z:z.filter((V,ie)=>V.code===3&&[350,360].includes(z[ie+1]?.code)?l.has(this.recordsByHandle.get(z[ie+1].value.trim().toUpperCase())):[350,360].includes(V.code)&&z[ie-1]?.code===3?l.has(this.recordsByHandle.get(V.value.trim().toUpperCase())):!0)).flat(),P=S.records.slice(1,-1).flat();if(!P.length)throw new Error("The selected block contains no native entities.");const O=new Set(["$ACADVER","$DWGCODEPAGE","$INSUNITS","$MEASUREMENT","$LTSCALE","$CELTSCALE","$PSLTSCALE"]),te=[];let G=!1;for(const z of this.sections.get("HEADER")??[])z.code===9&&(G=O.has(z.value.trim())),G&&te.push(z);te.push(...ar(9,"$HANDSEED",5,o(),9,"$INSBASE",10,dt(S.records[0],10)||"0",20,dt(S.records[0],20)||"0",30,dt(S.records[0],30)||"0"));const ae=new Set([...l].map(z=>fa(z))),ue=nr(this.sections.get("CLASSES")??[]).filter(z=>ae.has(dt(z,1).toUpperCase())).flat(),Ee=(z,V)=>[...ar(0,"SECTION",2,z),...V,...ar(0,"ENDSEC")],oe=[...Ee("HEADER",te),...ue.length?Ee("CLASSES",ue):[],...Ee("TABLES",x),...Ee("BLOCKS",j),...Ee("ENTITIES",P),...N.length?Ee("OBJECTS",N):[],...ar(0,"EOF")],F=new Set;for(const z of[...nr(x),...nr(j),...nr(P),...nr(N)]){const V=Zs(z);if(V){if(F.has(V))throw new Error("Duplicate handle in isolated DXF.");F.add(V)}}for(const z of oe)if(Iy(z.code)&&z.value.trim()&&z.value.trim()!=="0"&&!F.has(z.value.trim().toUpperCase()))throw new Error(`A required DXF reference was not retained (${z.code}).`);const K=oe.map(z=>`${z.code}\r
${z.value}\r
`).join(""),ce=new Uint8Array(K.length);for(let z=0;z<K.length;z++)ce[z]=K.charCodeAt(z);const we=oo(ce).content;let M="";for(let z=0;z<we.length;z+=16384)M+=String.fromCharCode(...we.subarray(z,z+16384));Qp(M);const ee=new cv().parseSync(M);if(!ee?.entities.length||!ee.blocks?.["*Model_Space"])throw new Error("The isolated block DXF failed its structural round-trip validation.");return we}}const Qu=(a,r)=>a.item.fields.find(s=>s.label===r)?.value.trim()??"";function Ly(a,r){const o=a.reviewCandidates.filter(f=>f.sourceGroup===r).filter(f=>f.item.category==="symbol"),u=[...a.companyItems,...Object.values(a.projects).flatMap(f=>f.items)].filter(f=>f.category==="symbol"&&f.fields.some(m=>m.label==="Source drawing ID"&&m.value===r)).filter(f=>f.reviewStatus==="reviewed"),g=[...new Set(u.flatMap(f=>f.fields.filter(m=>m.label==="Target CAD layer"||m.label==="Source insert layer(s)").map(m=>m.value).filter(Boolean)))];return{pending:o.filter(f=>f.status==="needs-review").length,approved:u.length,dismissed:o.filter(f=>f.status==="dismissed").length,layers:g}}function cA(a,r,s,o=new Set){if(a.format!=="DXF"||a.category!=="company-standard")throw new Error("Select a saved DXF classified as a Legends Library standard. DWG still uses the AutoCAD extractor.");const l=new tf(r),u=l.placements(),g=[...u].filter(([,S])=>S.size===1&&!!Sp[[...S][0].trim().toUpperCase()]),f=uc(l.text,g.map(([S])=>S)),m=[],y=[],p=new Map,b=[];let v=0;const E=new Set,_=[...s.reviewCandidates],A=(S,T,L,k=[])=>{const C=`extract-${a.id}-${S}-${T}`;return{id:C,proposedScope:"company",sourceGroup:a.id,status:"needs-review",item:{id:C,category:S==="BLOCK"?"symbol":"layer",name:`${S==="BLOCK"?"Block":"LAYER"} · ${T}`,summary:"Extracted from the saved DXF on this device. Only verified placement layers can be batch-approved.",sourceFile:a.label,sourceKind:"extracted-dwg",scope:"company",reviewStatus:"needs-review",canPromote:!1,fields:[{label:S==="BLOCK"?"Block name":"CAD name",value:T},{label:"Source drawing ID",value:a.id},{label:"Source discipline",value:a.discipline},{label:"Neutral source alias",value:"SOURCE_LOCAL"},{label:"Extracted details",value:L},...k]}}};for(const[S,T]of u){const L=[...T][0];if(T.size!==1||!Sp[L.trim().toUpperCase()]){b.push({blockName:S,reason:T.size>1?"Mixed placement layers; review required.":"Internal or unsupported placement layer."});continue}const k=_.find(N=>N.sourceGroup===a.id&&Qu(N,"Block name").toUpperCase()===S.toUpperCase()),C=[...s.companyItems,...Object.values(s.projects).flatMap(N=>N.items)].some(N=>N.fields.some(P=>P.label==="Source drawing ID"&&P.value===a.id)&&N.fields.some(P=>P.label==="Block name"&&P.value.trim().toUpperCase()===S.toUpperCase()));if(k&&k.status!=="needs-review"||C){v++;continue}if(!l.layerDetails(L)){b.push({blockName:S,reason:"The placement layer has no LAYER table record."});continue}const j=k&&Qu(k,"Block asset ID")||`${a.id}|${S}`;try{if(!o.has(j)){const P=l.isolate(S),O=f.get(S);m.push({id:j,sourceId:a.id,blockName:S,content:P,format:"DXF",previewSvg:O?.previewSvg??null,nearbyLabels:O?.nearbyLabels??[],labelMatchAmbiguous:O?.labelMatchAmbiguous??!1,labelMatchSkipped:O?.labelMatchSkipped??!0,sourcePlacements:O?.sourcePlacements??[],...O?.geometryDescriptor?{geometryDescriptor:O.geometryDescriptor}:{}})}const N=A("BLOCK",S,`sourceLayer=${L};nativeIsolatedDxf=true`,[{label:"Block asset ID",value:j},{label:"Fallback category",value:""},{label:"Source insert layer(s)",value:L}]);if(k){const P=new Set(["Extracted details","Source insert layer(s)","Block asset ID"]);p.set(k.id,{...k,item:{...k.item,fields:[...k.item.fields.filter(O=>!P.has(O.label)),...N.item.fields.filter(O=>P.has(O.label))]}})}else y.push(N);E.add(L)}catch(N){b.push({blockName:S,reason:N instanceof Error?N.message:"Native DXF isolation failed."})}}for(const S of E){const T=_.some(k=>k.sourceGroup===a.id&&k.item.category==="layer"&&Qu(k,"CAD name").toUpperCase()===S.toUpperCase()),L=s.companyItems.some(k=>k.category==="layer"&&k.fields.some(C=>C.label==="Source drawing ID"&&C.value===a.id)&&k.fields.some(C=>C.label==="CAD name"&&C.value.toUpperCase()===S.toUpperCase()));!T&&!L&&y.push(A("LAYER",S,l.layerDetails(S)))}return{library:{...s,reviewCandidates:[...s.reviewCandidates.map(S=>p.get(S.id)??S),...y]},assets:m,skipped:b,preserved:v,prepared:E.size?m.length:0,eligibleSymbols:g.length,addedSymbols:y.filter(S=>S.item.category==="symbol").length,updatedSymbols:p.size,detectedLayers:[...new Set([...u.values()].flatMap(S=>[...S]))]}}const dA=40*1024*1024,uA=40*1024*1024,pA=48,fA=15,hA=32;function gA(a){const r=[];let s=0;for(;s<a.length;){const o=a[s];if(/\s/.test(o)){s+=1;continue}if(o==="("||o===")"){r.push(o),s+=1;continue}if(o==="."&&(s+1===a.length||/[\s)]/.test(a[s+1]))){r.push(o),s+=1;continue}if(o==='"'){let u="";for(s+=1;s<a.length&&a[s]!=='"';)if(a[s]==="\\"&&s+1<a.length){s+=1;const g=a[s];u+=g==="n"?`
`:g==="r"?"\r":g,s+=1}else u+=a[s],s+=1;if(a[s]!=='"')throw new Error("The AutoCAD geometry log contains an unfinished string value.");s+=1,r.push(JSON.stringify(u));continue}const l=s;for(;s<a.length&&!/[\s()]/.test(a[s]);)s+=1;if(l===s)throw new Error("The AutoCAD geometry log contains an invalid value.");r.push(a.slice(l,s))}return r}function Np(a,r,s=0){if(s>40)throw new Error("The AutoCAD geometry log nesting is too deep to read safely.");const o=a[r.index++];if(o===void 0)throw new Error("The AutoCAD geometry log contains an incomplete geometry record.");if(o!=="("){if(o===")")throw new Error("The AutoCAD geometry log contains an unexpected closing bracket.");return o.startsWith('"')?JSON.parse(o):/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(o)?Number(o):o.toLowerCase()==="nil"?null:o.toUpperCase()==="T"?!0:o}const l=[];for(;r.index<a.length&&a[r.index]!==")";){if(a[r.index]==="."){if(l.length!==1)throw new Error("The AutoCAD geometry log contains a malformed pair.");r.index+=1;const u=Np(a,r,s+1);if(a[r.index++]!==")")throw new Error("The AutoCAD geometry log contains a malformed pair.");return{kind:"pair",first:l[0],rest:u}}l.push(Np(a,r,s+1))}if(a[r.index++]!==")")throw new Error("The AutoCAD geometry log contains an incomplete list.");return l}function nc(a){const r=gA(a),s={index:0},o=Np(r,s);if(s.index!==r.length)throw new Error("The AutoCAD geometry log has trailing geometry data.");return o}function rc(a,r){if(Array.isArray(a))for(const s of a){if(s&&typeof s=="object"&&!Array.isArray(s)&&"kind"in s&&String(s.first)===r)return s.rest;if(Array.isArray(s)&&s.length>=2&&s[0]===r)return s.length===2?s[1]:s.slice(1)}}function mA(a,r){return!Array.isArray(a)||a.length<r||a.slice(0,r).some(s=>typeof s!="number"||!Number.isFinite(s))?null:a.slice(0,r)}function yA(a){if(!Array.isArray(a))return{};const r={};for(const s of a){if(s&&typeof s=="object"&&!Array.isArray(s)&&"kind"in s){const o=s;typeof o.first=="string"&&typeof o.rest=="number"&&Number.isFinite(o.rest)&&(r[o.first]=o.rest);continue}!Array.isArray(s)||typeof s[0]!="string"||typeof s[1]!="number"||!Number.isFinite(s[1])||(r[s[0]]=s[1])}return r}function bA(a){const r=nc(a);return Array.isArray(r)?r.filter(s=>typeof s=="string"):[]}function vA(a){if(new TextEncoder().encode(a).byteLength>dA)throw new Error("The AutoCAD geometry log is over the 40 MB local review limit.");const r=new Map,s=[],o=new Set;for(const l of a.split(/\r?\n/)){if(l.startsWith("SCAN|")){const A=l.split("|");A[1]&&Number.isInteger(Number(A[2]))&&o.add(`${A[1]}:${Number(A[2])}`);continue}if(l.startsWith("ENTITY|")){const A=l.indexOf("|NORMALIZED=");if(A<0)continue;const S=l.slice(0,A).split("|"),T=S[3]?.trim(),L=S[4]?.trim().toUpperCase();if(!T||!L)continue;const k=nc(l.slice(A+12));r.set(T,{handle:T,type:L,descriptor:k});continue}if(!l.startsWith("CANDIDATE|"))continue;const u=l.split("|"),g=A=>u.find(S=>S.startsWith(`${A}=`))?.slice(A.length+1),f=u[3]?.trim(),m=u[1]?.trim(),y=Number(u[2]),p=g("SOURCE_HANDLES"),b=g("BOUNDS"),v=g("PRIMITIVE_COUNTS");if(!f||!m||!Number.isInteger(y)||!p)continue;const E=b?nc(b):null,_=mA(E,4);s.push({id:f,sourceAlias:m,page:y,handles:bA(p),bounds:_,primitiveCounts:v?yA(nc(v)):{}})}if(r.size===0||o.size===0)throw new Error("This log has no readable geometry scans. Use AUTOCAD_GEOMETRY_SCAN.log from a current runner.");return{entities:r,candidates:s,pages:o.size}}function Cp(a){return typeof a=="number"&&Number.isFinite(a)?[a]:Array.isArray(a)?a.flatMap(Cp):[]}function yv(a){return Array.isArray(a)?a.flatMap(r=>{if(r&&typeof r=="object"&&!Array.isArray(r)&&"kind"in r){const s=r;return typeof s.first=="number"&&Number.isFinite(s.first)?[{code:s.first,values:Cp(s.rest)}]:[]}return Array.isArray(r)&&typeof r[0]=="number"?[{code:r[0],values:r.slice(1).flatMap(Cp)}]:[]}):[]}function EA(a){return yv(rc(a,"properties"))}function Qs(a,r,s=0){const o=a.filter(l=>l.code===r)[s];return!o||o.values.length<2?null:{x:o.values[0],y:o.values[1]}}function Rp(a,r,s){if(!Number.isFinite(s)||Math.abs(s)<1e-5)return[a,r];const o=r.x-a.x,l=r.y-a.y,u=Math.hypot(o,l);if(u<1e-9)return[a,r];const g=4*Math.atan(s),f=u*(1-s*s)/(4*s),m={x:(a.x+r.x)/2-l/u*f,y:(a.y+r.y)/2+o/u*f},y=Math.atan2(a.y-m.y,a.x-m.x),p=Math.hypot(a.x-m.x,a.y-m.y),b=Math.max(4,Math.min(32,Math.ceil(Math.abs(g)/(Math.PI/12))));return Array.from({length:b+1},(v,E)=>{const _=y+g*E/b;return{x:m.x+Math.cos(_)*p,y:m.y+Math.sin(_)*p}})}function bv(a){const r=EA(a.descriptor),s=a.type;if(s==="LINE"){const o=Qs(r,10),l=Qs(r,11);return o&&l?[o,l]:[]}if(s==="CIRCLE"||s==="ARC"){const o=Qs(r,10),l=r.find(b=>b.code===40)?.values[0]??0;if(!o||l<=0)return[];const u=r.find(b=>b.code===50)?.values[0]??0,g=r.find(b=>b.code===51)?.values[0]??Math.PI*2,f=b=>Math.abs(b)>Math.PI*2+.1?b*Math.PI/180:b,m=s==="CIRCLE"?0:f(u);let y=s==="CIRCLE"?Math.PI*2:f(g)-m;for(;y<=0;)y+=Math.PI*2;const p=Math.max(12,Math.min(48,Math.ceil(y/(Math.PI/12))));return Array.from({length:p+1},(b,v)=>{const E=m+y*v/p;return{x:o.x+Math.cos(E)*l,y:o.y+Math.sin(E)*l}})}if(s==="LWPOLYLINE"){const o=[];let l=null;for(const m of r)m.code===10&&m.values.length>=2?(l={point:{x:m.values[0],y:m.values[1]},bulge:0},o.push(l)):m.code===42&&l&&(l.bulge=m.values[0]??0);const u=rc(a.descriptor,"closed")===!0;if(o.length<2)return o.map(m=>m.point);const g=[],f=u?o.length:o.length-1;for(let m=0;m<f;m+=1){const y=o[m],p=o[(m+1)%o.length],b=Rp(y.point,p.point,y.bulge);g.push(...m?b.slice(1):b)}return u||g.push(o[o.length-1].point),g}if(s==="POLYLINE"){const o=rc(a.descriptor,"polylineVertices");if(!Array.isArray(o))return[];const l=o.flatMap(m=>{const y=yv(m),p=Qs(y,10);return p?[{point:p,bulge:y.find(b=>b.code===42)?.values[0]??0}]:[]});if(l.length<2)return l.map(m=>m.point);const u=rc(a.descriptor,"closed")===!0,g=u?l.length:l.length-1,f=[];for(let m=0;m<g;m+=1){const y=l[m],p=l[(m+1)%l.length],b=Rp(y.point,p.point,y.bulge);f.push(...m?b.slice(1):b)}return u||f.push(l[l.length-1].point),f}if(s==="ELLIPSE"){const o=Qs(r,10),l=Qs(r,11),u=r.find(p=>p.code===40)?.values[0]??0;if(!o||!l||u<=0)return[];const g=r.find(p=>p.code===41)?.values[0]??0;let m=(r.find(p=>p.code===42)?.values[0]??Math.PI*2)-g;for(;m<=0;)m+=Math.PI*2;if(!Number.isFinite(m)||m>Math.PI*2+1e-6)return[];const y=Math.max(12,Math.min(96,Math.ceil(m/(Math.PI/24))));return Array.from({length:y+1},(p,b)=>{const v=g+m*b/y,E=Math.cos(v),_=Math.sin(v)*u;return{x:o.x+l.x*E-l.y*_,y:o.y+l.y*E+l.x*_}})}return s==="SPLINE"?r.filter(o=>o.code===11&&o.values.length>=2).map(o=>({x:o.values[0],y:o.values[1]})):[]}function vv(a){const r=a.geometry,s=a.transform,o=u=>({x:s[0]*u.x+s[2]*u.y+s[4],y:s[1]*u.x+s[3]*u.y+s[5]}),l=r.vertices??r.fitPoints??r.controlPoints;if((a.type==="LINE"||a.type==="SPLINE")&&l?.length)return l.map(o);if(a.type==="LWPOLYLINE"||a.type==="POLYLINE"){if(!l?.length)return[];const u=r.closed===!0,g=[],f=u?l.length:l.length-1;for(let m=0;m<f;m+=1){const y=l[m],p=l[(m+1)%l.length],b=Rp(y,p,y.bulge??0).map(o);g.push(...m?b.slice(1):b)}return u||g.push(o(l[l.length-1])),g}if(a.type==="CIRCLE"||a.type==="ARC"){const u=r.center,g=Number(r.radius);if(!u||!Number.isFinite(g)||g<=0)return[];const f=a.type==="ARC"?Number(r.startAngle??0):0;let m=a.type==="ARC"?Number(r.endAngle??f+Math.PI*2)-f:Math.PI*2;for(;m<=0;)m+=Math.PI*2;const y=Math.max(12,Math.min(48,Math.ceil(m/(Math.PI/12))));return Array.from({length:y+1},(p,b)=>{const v=f+m*b/y;return o({x:u.x+Math.cos(v)*g,y:u.y+Math.sin(v)*g})})}if(a.type==="ELLIPSE"){const u=r.center,g=r.majorAxisEndPoint,f=Number(r.axisRatio);if(!u||!g||!Number.isFinite(f)||f<=0)return[];const m=Number(r.startAngle??0);let p=Number(r.endAngle??Math.PI*2)-m;for(;p<=0;)p+=Math.PI*2;if(!Number.isFinite(p)||p>Math.PI*2+1e-6)return[];const b=Math.max(12,Math.min(96,Math.ceil(p/(Math.PI/24))));return Array.from({length:b+1},(v,E)=>{const _=m+p*E/b;return o({x:u.x+g.x*Math.cos(_)-g.y*f*Math.sin(_),y:u.y+g.y*Math.cos(_)+g.x*f*Math.sin(_)})})}return[]}function Ev(a,r=pA){return a.length<=r?a:Array.from({length:r},(s,o)=>a[Math.floor(o*(a.length-1)/(r-1))])}function _p(a){const r=Ev(a.filter(l=>Number.isFinite(l.x)&&Number.isFinite(l.y)));if(r.length<2)return[];const s={x:r.reduce((l,u)=>l+u.x,0)/r.length,y:r.reduce((l,u)=>l+u.y,0)/r.length},o=Math.sqrt(r.reduce((l,u)=>l+(u.x-s.x)**2+(u.y-s.y)**2,0)/r.length);return!Number.isFinite(o)||o<1e-9?[]:r.map(l=>({x:(l.x-s.x)/o,y:(l.y-s.y)/o}))}function Ip(a){return a.length?{minX:Math.min(...a.map(r=>r.x)),minY:Math.min(...a.map(r=>r.y)),maxX:Math.max(...a.map(r=>r.x)),maxY:Math.max(...a.map(r=>r.y))}:null}function ky(a){return a?Math.hypot(a.maxX-a.minX,a.maxY-a.minY):0}function Py(a,r){const s=new Set([...Object.keys(a),...Object.keys(r)]);let o=0,l=0;for(const u of s){const g=a[u]??0,f=r[u]??0;o+=Math.max(g,f),l+=Math.abs(g-f)}return o===0?0:Math.max(0,1-l/(2*o))}function Oy(a,r){if(!a||!r)return 0;const s=Math.max(a.maxX-a.minX,1e-9),o=Math.max(a.maxY-a.minY,1e-9),l=Math.max(r.maxX-r.minX,1e-9),u=Math.max(r.maxY-r.minY,1e-9),g=Math.max(s/o,o/s),f=Math.max(l/u,u/l);return Math.exp(-Math.abs(Math.log(g/f)))}function jy(a,r){let s=0;for(const o of a){let l=Number.POSITIVE_INFINITY;for(const u of r){const g=(o.x-u.x)**2+(o.y-u.y)**2;g<l&&(l=g)}s+=l}return s/a.length}function wA(a,r){let s=Number.POSITIVE_INFINITY,o=0;for(let l=0;l<360;l+=fA){const u=l*Math.PI/180,g=Math.cos(u),f=Math.sin(u),m=r.map(p=>({x:g*p.x-f*p.y,y:f*p.x+g*p.y})),y=Math.sqrt((jy(a,m)+jy(m,a))/2);y<s&&(s=y,o=l)}return{residual:s,rotation:o}}function xA(a,r){return a.handles.flatMap(s=>{const o=r.get(s);return o?bv(o):[]})}function SA(a,r){const s=new Set;for(const o of a.handles){const l=r.get(o);(!l||bv(l).length<2)&&s.add(l?.type??"MISSING_ENTITY")}return[...s].sort()}function qy(a){return a.primitives.flatMap(vv)}function TA(a){const r=new Set(["LINE","ARC","CIRCLE","ELLIPSE","LWPOLYLINE","POLYLINE"]),s=new Set(["TEXT","MTEXT","ATTRIB","ATTDEF","HATCH","DIMENSION","LEADER","MLEADER"]),o=a.unsupportedEntities.filter(b=>!s.has(b.toUpperCase())),l=a.primitives.filter(b=>r.has(b.type));if(o.length>0||l.length===0)return null;for(const b of l)if((b.type==="LWPOLYLINE"||b.type==="POLYLINE")&&(b.geometry.vertices??[]).some(v=>Math.abs(v.bulge??0)>1e-6))return null;const u=l.flatMap(vv),g=Ev(_p(u),24);if(g.length<2)return null;const f=Ip(u);if(!f)return null;const m={PATH:0,CURVE:0};for(const b of l)b.type==="LINE"||b.type==="LWPOLYLINE"||b.type==="POLYLINE"?m.PATH+=1:m.CURVE+=1;const y=f.maxX-f.minX,p=f.maxY-f.minY;return y<=1e-9||p<=1e-9?null:{points:g.map(b=>[b.x,b.y]),primitiveClasses:m,aspectRatio:Math.max(y/p,p/y)}}function AA(a,r){if(new TextEncoder().encode(a).byteLength>uA)throw new Error("The CAD block geometry index is over the 40 MB local review limit.");let s;try{s=JSON.parse(a)}catch{throw new Error("The selected file is not valid CAD_BLOCK_GEOMETRY_INDEX.json.")}if(!s||typeof s!="object"||s.localOnly!==!0||!Array.isArray(s.blocks))throw new Error("This is not a local-only CAD block geometry index from the runner package.");return s.blocks.filter(o=>o.indexStatus==="INDEXED"&&(o.discipline===r||o.discipline==="Shared")&&typeof o.blockName=="string"&&typeof o.blockAssetId=="string"&&o.geometry&&typeof o.geometry=="object")}function DA(a,r,s){const o=vA(a),u=AA(r,s).flatMap(f=>{const m=f.geometry,y=_p(qy(m));return!y.length||!m.bounds?[]:[{block:f,geometry:m,cloud:y,bounds:Ip(qy(m)),primitiveCounts:m.primitiveCounts??{}}]}),g=o.candidates.map(f=>{const m=SA(f,o.entities);if(m.length)return{...f,best:null,second:null,status:"UNMATCHED",reason:`Matching withheld because candidate geometry is incomplete or unsupported: ${m.join(", ")}.`};const y=xA(f,o.entities),p=_p(y),b=f.bounds?{minX:f.bounds[0],minY:f.bounds[1],maxX:f.bounds[2],maxY:f.bounds[3]}:Ip(y);if(u.length===0)return{...f,best:null,second:null,status:"NO_INDEXED_BLOCKS",reason:"No indexed approved blocks for this discipline."};if(p.length<2||!b)return{...f,best:null,second:null,status:"UNMATCHED",reason:"Candidate has too little supported geometry to compare."};const E=u.map(k=>({prepared:k,coarse:Oy(b,k.geometry.bounds)*.75+Py(f.primitiveCounts,k.primitiveCounts)*.25})).sort((k,C)=>C.coarse-k.coarse).slice(0,hA).map(({prepared:k})=>k).map(k=>{const C=Py(f.primitiveCounts,k.primitiveCounts),x=Oy(b,k.geometry.bounds),j=wA(p,k.cloud),N=Math.exp(-j.residual*2.5),P=Math.max(0,Math.min(1,N*.7+C*.2+x*.1)),O=ky(b),te=ky(k.geometry.bounds),G=String(k.block.category??""),ae=/\b(equipment|tower|vessel|tank|exchanger|column|drum)\b/i.test(G);return{blockAssetId:String(k.block.blockAssetId),blockName:String(k.block.blockName),category:G,targetLayer:String(k.block.targetLayer??""),score:P,geometryResidual:j.residual,primitiveSimilarity:C,aspectSimilarity:x,rotationDegrees:j.rotation,estimatedUniformScale:ae||te<=1e-9?null:O/te,indexStatus:String(k.block.indexStatus)}}).sort((k,C)=>C.score-k.score||k.blockName.localeCompare(C.blockName)),_=E[0]??null,A=E[1]??null,S=_&&A?_.score-A.score:Number.POSITIVE_INFINITY,T=!_||_.score<.9?"UNMATCHED":S<.02?"AMBIGUOUS_REVIEW":_.score>=.97?"HIGH_CANDIDATE_REVIEW":"REVIEW";return{...f,best:_,second:A,status:T,reason:T==="AMBIGUOUS_REVIEW"?"Top library shapes are too close to identify safely.":T==="UNMATCHED"?"No geometry match reached the initial review threshold.":"Experimental shape score only; human confirmation is required."}});return{scan:o,candidates:g,indexedBlockCount:u.length}}function NA(a,r){return JSON.stringify({schemaVersion:1,localOnly:!0,discipline:r,generatedAt:new Date().toISOString(),note:"Experimental geometry similarity rankings. Scores are not probabilities or approvals. Source geometry was not changed; every candidate requires human review.",pagesScanned:a.scan.pages,indexedBlocks:a.indexedBlockCount,candidates:a.candidates},null,2)}function My(a){return a===void 0?"—":`${(a*100).toFixed(1)}%`}function CA(a){return a==null?"Review":`${a.toFixed(3)}×`}function RA({discipline:a}){const[r,s]=q.useState(null),[o,l]=q.useState(null),[u,g]=q.useState(null),[f,m]=q.useState(""),[y,p]=q.useState(!1),b=async()=>{if(!r||!o){m("Choose both AUTOCAD_GEOMETRY_SCAN.log and CAD_BLOCK_GEOMETRY_INDEX.json.");return}p(!0),m(""),g(null);try{const[E,_]=await Promise.all([r.text(),o.text()]),A=DA(E,_,a);g({scanName:r.name,indexName:o.name,discipline:a,indexedBlockCount:A.indexedBlockCount,pagesScanned:A.scan.pages,candidates:A.candidates})}catch(E){m(E instanceof Error?E.message:"The local geometry report could not be compared.")}finally{p(!1)}},v=()=>{if(!u)return;const E=NA({scan:{entities:new Map,candidates:[],pages:u.pagesScanned},candidates:u.candidates,indexedBlockCount:u.indexedBlockCount},u.discipline),_=URL.createObjectURL(new Blob([E],{type:"application/json"})),A=document.createElement("a");A.href=_,A.download="LOCAL_GEOMETRY_MATCH_REVIEW.json",A.click(),URL.revokeObjectURL(_)};return c.jsxs("section",{className:"geometry-match-review","aria-labelledby":"geometry-match-title","data-testid":"panel-geometry-match-review",children:[c.jsxs("div",{className:"geometry-match-heading",children:[c.jsx("span",{className:"geometry-match-icon",children:c.jsx(Cw,{size:16})}),c.jsxs("div",{children:[c.jsx("h3",{id:"geometry-match-title",children:"Review geometry matches"}),c.jsx("p",{children:"Compare a local AutoCAD scan with indexed approved blocks. Source drawings are not changed."})]})]}),c.jsxs("div",{className:"geometry-match-privacy",children:[c.jsx(sp,{size:14})," Both files are read and compared in this browser; nothing is uploaded."]}),c.jsx("p",{className:"geometry-match-instructions",children:"Use the scan log from AutoCAD and the index file from that same runner kit. The result is a local review aid only."}),c.jsxs("div",{className:"geometry-match-inputs",children:[c.jsxs("label",{children:[c.jsx("span",{children:"AutoCAD geometry scan log"}),c.jsx("input",{type:"file",accept:".log,.txt","aria-label":"Select AutoCAD geometry scan log",onChange:E=>{s(E.currentTarget.files?.[0]??null),g(null),m("")},"data-testid":"input-geometry-scan-log"})]}),c.jsxs("label",{children:[c.jsx("span",{children:"CAD block geometry index"}),c.jsx("input",{type:"file",accept:".json,application/json","aria-label":"Select CAD block geometry index",onChange:E=>{l(E.currentTarget.files?.[0]??null),g(null),m("")},"data-testid":"input-cad-geometry-index"})]}),c.jsxs("button",{className:"btn primary",type:"button",onClick:()=>{b()},disabled:y||!r||!o,"data-testid":"button-build-geometry-match-report",children:[c.jsx(ds,{size:14}),y?"Comparing…":"Compare geometry"]})]}),f&&c.jsx("p",{className:"geometry-match-error",role:"alert",children:f}),u&&c.jsxs("div",{className:"geometry-match-results","data-testid":"geometry-match-results",children:[c.jsxs("div",{className:"geometry-match-summary",role:"status",children:[u.discipline,": ",u.candidates.length," candidate group(s) across ",u.pagesScanned," page(s); ",u.indexedBlockCount," indexed approved block(s)."]}),u.indexedBlockCount===0&&c.jsx("p",{className:"geometry-match-warning",children:"No matching indexed blocks were found for this discipline. Check that the selected index came from the same local runner package."}),u.indexedBlockCount>0&&u.candidates.length===0&&c.jsx("p",{className:"geometry-match-warning",children:"AutoCAD found no geometry candidate groups on the scanned pages. No blocks were inserted or drawings changed."}),u.candidates.map(E=>c.jsxs("article",{className:"geometry-match-card",children:[c.jsxs("div",{className:"geometry-match-card-head",children:[c.jsx("strong",{children:E.id}),c.jsx("span",{className:`geometry-match-status status-${E.status.toLowerCase()}`,children:E.status.replaceAll("_"," ")})]}),c.jsxs("div",{className:"geometry-match-card-meta",children:["Page ",E.page," · ",E.handles.length," source entities · ",E.sourceAlias]}),c.jsxs("div",{className:"geometry-match-ranking",children:[c.jsxs("div",{children:[c.jsx("span",{children:"Best shape match"}),c.jsx("strong",{children:E.best?.blockName??"No match"}),c.jsxs("small",{children:[My(E.best?.score)," · ",E.best?.targetLayer||"no target layer"," ·"," ",E.best?.rotationDegrees??"—","° · scale ",CA(E.best?.estimatedUniformScale)]})]}),c.jsxs("div",{children:[c.jsx("span",{children:"Second match"}),c.jsx("strong",{children:E.second?.blockName??"—"}),c.jsx("small",{children:My(E.second?.score)})]})]}),c.jsx("p",{children:E.reason})]},`${E.sourceAlias}-${E.page}-${E.id}`)),c.jsxs("div",{className:"geometry-match-foot",children:[c.jsx("span",{children:"Experimental shape scores are not probabilities or approvals. Every result needs a person to verify it."}),c.jsxs("button",{className:"btn subtle",type:"button",onClick:v,"data-testid":"button-download-geometry-match-report",children:[c.jsx(cs,{size:13})," Download local report"]})]})]})]})}const $y=250*1024*1024,Fy=500*1024*1024,Lp={"needs-review":"Needs review","company-standard":"Legends Library standard","project-example":"Project example","markup-reference":"Markup reference",ignore:"Do not use"};function Uy(a,r){return r&&a==="project-example"?"Client-specific library source":Lp[a]}function Ju(){return globalThis.crypto?.randomUUID?.()??`source-${Date.now()}-${Math.random().toString(36).slice(2)}`}function ep(a){return a<1024?`${a} B`:a<1024*1024?`${(a/1024).toFixed(1)} KB`:`${(a/(1024*1024)).toFixed(2)} MB`}function By(a){return(a.replace(/\\/g,"/").split("/").pop()??"").replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,180)||"Unnamed CAD drawing"}function _A({onAddPdfs:a,discipline:r,clientFolderId:s,clientFolderLabel:o}){const[l,u]=q.useState([]),[g,f]=q.useState({}),[m,y]=q.useState([]),[p,b]=q.useState([]),[v,E]=q.useState(""),[_,A]=q.useState(""),[S,T]=q.useState(!1),[L,k]=q.useState(!1),[C,x]=q.useState(""),[j,N]=q.useState(!1),[P,O]=q.useState(()=>{try{return _n().reviewCandidates.filter(U=>U.status==="needs-review").length}catch{return 0}}),[te,G]=q.useState(!1),[ae,ue]=q.useState(""),[Ee,oe]=q.useState(!1),[F,K]=q.useState(!1),[ce,we]=q.useState(0),[M,ee]=q.useState([]);q.useEffect(()=>{const U=()=>we(fe=>fe+1);return window.addEventListener(Ni,U),window.addEventListener("storage",U),window.addEventListener("focus",U),()=>{window.removeEventListener(Ni,U),window.removeEventListener("storage",U),window.removeEventListener("focus",U)}},[]);const z=q.useMemo(()=>{try{const U=_n();return Object.fromEntries(l.map(fe=>[fe.id,Ly(U,fe.id)]))}catch{return{}}},[l,ce]);q.useEffect(()=>{dc().then(U=>{u(U),f(Object.fromEntries(U.map(fe=>[fe.id,{category:fe.category,discipline:fe.discipline,projectLabel:fe.projectLabel}])))}).catch(U=>{x(U instanceof Error?U.message:"The local CAD library could not be opened.")})},[]);const V=q.useMemo(()=>KS(l,r,s),[l,r,s]),ie=q.useMemo(()=>V.filter(U=>U.category==="company-standard"||!!s&&U.category==="project-example"&&U.projectLabel===s),[V,s]);q.useEffect(()=>{ie.some(U=>U.id===ae)||ue(ie[0]?.id??"")},[ie,ae]);const ge=q.useMemo(()=>V.reduce((U,fe)=>(U[fe.category]+=1,U),{"needs-review":0,"company-standard":0,"project-example":0,"markup-reference":0,ignore:0}),[V]),be=m.some(U=>s?U.projectLabel!==s:!!U.projectLabel),Ue=async U=>{T(!0),A(""),x(""),E(""),N(!1),y([]),b([]);try{if(U.size>$y)throw new Error("The archive is larger than the 250 MB limit for this local test.");const fe=vy(new Uint8Array(await U.arrayBuffer())),me=Object.entries(fe).filter(([Pe])=>!Pe.endsWith("/")),Y=me.filter(([Pe])=>/\.(dwg|dxf)$/i.test(Pe)&&!/_OVERVIEW\.dxf$/i.test(Pe)),he=me.filter(([Pe])=>/\.pdf$/i.test(Pe)),Ae=me.filter(([Pe])=>/\.bak$/i.test(Pe)).length;if([...Y,...he].reduce((Pe,[,Me])=>Pe+Me.byteLength,0)>Fy)throw new Error("The PDF and CAD source files together exceed the 500 MB local test limit.");if(Y.length===0&&he.length===0)throw new Error("No PDF, DWG, or source DXF files were found in this ZIP. Overview DXFs and other file types are not saved as source drawings.");const Oe=Y.map(([Pe,Me],vt)=>({id:Ju(),label:`Source CAD ${String(l.length+vt+1).padStart(3,"0")}`,reviewFilename:By(Pe),category:"needs-review",discipline:r,format:/\.dxf$/i.test(Pe)?"DXF":"DWG",projectLabel:s??"",bytes:Me.byteLength,content:Me})),qe=he.map(([,Pe],Me)=>({id:Ju(),label:`PDF ${String(Me+1).padStart(2,"0")}`,file:new File([Pe],`SOURCE_${String(Me+1).padStart(2,"0")}.pdf`,{type:"application/pdf"})}));y(Oe),b(qe),E(`Found ${Y.length} CAD drawing file(s) and ${he.length} PDF file(s). ${Ae} backup file(s) ignored.`),Y.length?A("Assign a use to each CAD drawing before saving it. ZIP filenames are shown only during review; the saved library keeps generic source IDs."):A("No CAD drawings to add. You can add the extracted PDF to the conversion queue.")}catch(fe){x(fe instanceof Error?fe.message:"The ZIP could not be read. Check that it is not damaged or password-protected.")}finally{T(!1)}},Re=async U=>{x(""),E(""),A(""),y([]),b([]),N(!1);const fe=U.filter(Y=>/\.(dwg|dxf)$/i.test(Y.name)&&!/_OVERVIEW\.dxf$/i.test(Y.name));if(fe.length!==U.length){x("Choose source DWG/DXF files only. Overview DXFs are not source drawings.");return}if(fe.reduce((Y,he)=>Y+he.size,0)>Fy){x("The selected CAD source files exceed the 500 MB local test limit.");return}if(!fe.length){x("Choose at least one DWG or DXF source drawing.");return}T(!0);try{const Y=await Promise.all(fe.map(async(he,Ae)=>({id:Ju(),label:`Source CAD ${String(l.length+Ae+1).padStart(3,"0")}`,reviewFilename:By(he.name),category:"needs-review",discipline:r,format:/\.dxf$/i.test(he.name)?"DXF":"DWG",projectLabel:s??"",bytes:he.size,content:new Uint8Array(await he.arrayBuffer())})));y(Y),E(`Prepared ${Y.length} CAD source file(s) for local review.`),A("Choose the correct discipline and local library category for each file. Filenames are discarded when saved.")}catch(Y){x(Y instanceof Error?Y.message:"The CAD files could not be read locally.")}finally{T(!1)}},ut=async()=>{if(be){x("The selected client folder changed after these files were staged. Re-select the original client folder or add the files again.");return}if(m.some(U=>U.category==="needs-review")){x("Choose a category for every CAD drawing before saving the library.");return}if(m.some(U=>["project-example","markup-reference"].includes(U.category)&&!U.projectLabel?.trim())){x("Enter a neutral project code for every project example and markup reference.");return}k(!0),x("");try{let U=0;const fe=m.filter(he=>he.category!=="ignore").map(he=>{const Ae=he.format==="DXF"?oo(he.content):null;return U+=Ae?.repairs.length??0,{id:he.id,label:he.label,category:he.category,discipline:he.discipline,format:he.format,projectLabel:he.projectLabel,bytes:Ae?.content.byteLength??he.bytes,content:Ae?.content??he.content}});await rT(fe);const me=await dc();u(me),f(Object.fromEntries(me.map(he=>[he.id,{category:he.category,discipline:he.discipline,projectLabel:he.projectLabel}])));const Y=m.length-fe.length;y([]),A(`${fe.length} source CAD drawing(s) saved in this browser's local library. ${Y} marked “Do not use”. ${U} DXF symbol name(s) repaired in local copies; original disk files unchanged.`)}catch(U){x(U instanceof Error?U.message:"The CAD sources could not be saved locally.")}finally{k(!1)}},tt=(U,fe)=>{f(me=>({...me,[U.id]:{...U,...me[U.id],...fe}}))},bt=async U=>{const fe=g[U.id]??{category:U.category,discipline:U.discipline,projectLabel:U.projectLabel,standardsMaster:U.standardsMaster};if(["project-example","markup-reference"].includes(fe.category)&&!fe.projectLabel?.trim()){x("Enter a neutral project code before saving this project-specific source.");return}x("");try{await sT(U.id,fe),u(me=>me.map(Y=>Y.id===U.id?{...Y,...fe,...fe.projectLabel?.trim()?{projectLabel:fe.projectLabel.trim()}:{projectLabel:void 0}}:Y))}catch(me){x(me instanceof Error?me.message:"The source drawing category could not be changed.")}},Ze=async()=>{if(!(!ie.length||te)){G(!0),x("");try{const U=await fT(ie),fe=URL.createObjectURL(U),me=document.createElement("a");me.href=fe,me.download="local-cad-extractor-kit.zip",me.click(),window.setTimeout(()=>URL.revokeObjectURL(fe),1e3),A(`Local extractor kit prepared with ${ie.length} source CAD drawing(s).`)}catch(U){x(U instanceof Error?U.message:"The local extractor kit could not be prepared.")}finally{G(!1)}}},qt=async U=>{const fe=ie.some(Y=>Y.id===ae)?ae:ie[0]?.id,me=ie.find(Y=>Y.id===fe);if(!me){x("Choose a reviewed source drawing before importing its extraction.");return}if(me.category==="project-example"&&!me.projectLabel?.trim()){x("Add a neutral project code to this source drawing before importing its extraction.");return}oe(!0),x("");try{if(U.size>$y)throw new Error("The extraction ZIP is larger than the 250 MB limit for this local test.");const Y=vy(new Uint8Array(await U.arrayBuffer())),he=Object.entries(Y).find(([Lt])=>/\.tsv$/i.test(Lt));if(!he)throw new Error("The ZIP must contain CAD_STANDARDS.tsv from PIDEXTRACTSTANDARDS.");const ve=new TextDecoder().decode(he[1]).split(/\r?\n/).filter(Boolean);if(ve.length<2||!ve[0].toUpperCase().includes("KIND")||!ve[0].toUpperCase().includes("NAME"))throw new Error("The ZIP contains an invalid CAD_STANDARDS.tsv extraction.");const Oe=_n(),qe=Object.entries(Y).filter(([Lt])=>/_OVERVIEW\.dxf$/i.test(Lt)),Pe=ve[1]?.split("	")[0]?.trim()??"",Me=qe.find(([Lt])=>Lt.replaceAll("\\","/").split("/").at(-1)?.toLowerCase()===`${Pe}_OVERVIEW.dxf`.toLowerCase());if(qe.length&&(!Me||qe.length!==1))throw new Error("Include exactly one overview DXF for this extraction, named with the same SOURCE alias as the TSV (for example SOURCE_001_OVERVIEW.dxf).");const vt=ve.slice(1).flatMap(Lt=>{const[,Fe,qa]=Lt.split("	");return Fe?.trim().toUpperCase()==="BLOCK"&&qa?.trim()?[qa.trim()]:[]});if(Me&&Me[1].byteLength>30*1024*1024)throw new Error("The overview DXF exceeds the 30 MB preview limit. Keep the original extraction unchanged and export a smaller Legends-only overview.");let xe=null,nt="",Qe=!1;if(Me)xe=new TextDecoder("windows-1252").decode(Me[1]),nt="overview DXF";else if(me.format==="DXF"&&me.bytes<=30*1024*1024)try{xe=new TextDecoder("windows-1252").decode(await no(me.id)),nt="saved source DXF"}catch{Qe=!0}else me.format==="DXF"&&(Qe=!0);let Jt=new Map;if(xe)try{Jt=uc(xe,vt)}catch{Qe=!0}const Ta=[],ea=[],Nt=[];for(const Lt of ve.slice(1)){const[,Fe,qa,Ka=""]=Lt.split("	"),ta=Fe?.trim().toUpperCase(),kt=qa?.trim();if(!kt||!zy[ta])continue;const _a=ta==="BLOCK"&&uv(kt)?"directionArrow":zy[ta],Ct=ta==="BLOCK"?Jt.get(kt):void 0;let xt;if(ta==="BLOCK"){const aa=Ka.match(/(?:^|;)asset=([^;]+)/i)?.[1]?.trim();if(!aa){Nt.push(kt);continue}const Rt=aa.replaceAll("\\","/").split("/").at(-1),Be=Object.entries(Y).find(([st])=>st.replaceAll("\\","/").split("/").at(-1)?.toLowerCase()===Rt?.toLowerCase());if(!Rt||!Be){Nt.push(kt);continue}xt=`${me.id}|${kt}`,ea.push({id:xt,sourceId:me.id,blockName:kt,content:Be[1],format:"DWG",...xe&&!Qe?{previewSvg:Ct?.previewSvg??null,nearbyLabels:Ct?.nearbyLabels??[],labelMatchSkipped:Ct?.labelMatchSkipped??!1,labelMatchAmbiguous:Ct?.labelMatchAmbiguous??!1,sourcePlacements:Ct?.sourcePlacements??[],...Ct?.geometryDescriptor?{geometryDescriptor:Ct.geometryDescriptor}:{}}:{}})}const Ma=`extract-${me.id}-${ta}-${kt}`;if(Oe.reviewCandidates.find(aa=>aa.id===Ma))continue;const je=me.category==="project-example",vn=[{label:ta==="BLOCK"?"Block name":"CAD name",value:kt},{label:"Source drawing ID",value:me.id},{label:"Source discipline",value:me.discipline},{label:"Neutral source alias",value:"SOURCE_LOCAL"},{label:"Extracted details",value:Ka.replace(/(?:^|;)asset=[^;]*/i,"").trim()||"No additional table details"},...ta==="BLOCK"?[{label:"Block asset ID",value:xt??""},{label:"Fallback category",value:""},...Ct?.sourcePlacements?.length?[{label:"Source insert layer(s)",value:[...new Set(Ct.sourcePlacements.map(aa=>aa.layer))].join(", ")},{label:"Source insert rotation(s)",value:Ct.sourcePlacements.map(aa=>`${aa.rotationDegrees}° on ${aa.layer} (${aa.count})`).join("; ")}]:[]]:[]];Ta.push({id:Ma,item:{id:Ma,category:_a,name:`${_a==="directionArrow"?"Direction Arrow":ta==="BLOCK"?"Block":ta.replaceAll("_"," ")} · ${kt}`,summary:"Extracted locally from a source CAD drawing; confirm each value before use.",sourceFile:me.label,sourceKind:"extracted-dwg",scope:je?"project":"company",reviewStatus:"needs-review",...je?{projectId:me.projectLabel,projectName:me.projectLabel===s&&o||me.projectLabel}:{},canPromote:!1,fields:vn},proposedScope:je?"project":"company",sourceGroup:me.id,...je?{projectId:me.projectLabel,projectName:me.projectLabel===s&&o||me.projectLabel}:{},status:"needs-review"})}const Ut={...Oe,reviewCandidates:[...Oe.reviewCandidates,...Ta],auditTrail:Ta.length?[{id:`audit-${globalThis.crypto.randomUUID()}`,at:new Date().toISOString(),action:"Local CAD extraction added for review",detail:`${Ta.length} extracted records from ${me.label} were added as pending review.`,...me.projectLabel?{projectName:me.projectLabel===s&&o||me.projectLabel}:{}},...Oe.auditTrail]:Oe.auditTrail},ya=xe&&!Qe?Cy(Ut,me.id,Jt).library:Ut;await Ap(ea),Ci(ya),O(ya.reviewCandidates.filter(Lt=>Lt.status==="needs-review").length),A((Ta.length?`${Ta.length} extracted record(s) added to Drafting standards for review. Nothing was approved automatically.`:"No new records found; the extracted names are already in the review queue or standards library.")+(Jt.size?` ${Jt.size} local block previews and source placement-layer details read from the ${nt}. Nearby labels remain suggestions and need confirmation.`:Qe?" The source preview could not be read; the valid extracted records were still imported without preview-based layer evidence.":me.format==="DWG"&&!Me?" To identify DWG blocks and their placement layers, include the source *_OVERVIEW.dxf exported with PIDEXPORTOVERVIEW.":"")+(Nt.length?` ${Nt.length} block asset(s) were missing and skipped: ${[...new Set(Nt)].slice(0,5).join(", ")}${Nt.length>5?", …":""}. Other valid records were kept.`:""))}catch(Y){x(Y instanceof Error?Y.message:"The CAD extraction could not be imported.")}finally{oe(!1)}},Gt=async()=>{const U=ie.find(me=>me.id===ae&&me.category==="company-standard"),fe=U?[U.id]:[];if(!(!U||F)){K(!0),x(""),A(""),ee([]);try{let me=_n();const Y=JSON.stringify(me);let he="";if(U.format==="DXF"){A(`${U.label}: extracting native blocks from the saved DXF on this device…`),await new Promise(Qe=>window.setTimeout(Qe,0));const xe=await eT(),nt=cA(U,await no(U.id),me,xe);if(JSON.stringify(_n())!==Y)throw new Error("The library changed during DXF preparation. No records were changed; retry with the latest library.");await Ap(nt.assets,!0),me=nt.library,ee(nt.skipped),he=`${nt.addedSymbols} new symbol record(s), ${nt.assets.length} native block file(s) saved; ${nt.preserved} previously reviewed symbol(s) preserved. ${nt.skipped.length} item(s) excluded or need native extraction/review. `}const Ae=me.reviewCandidates.filter(xe=>xe.sourceGroup===U.id&&xe.status==="needs-review"&&xe.proposedScope==="company"&&xe.item.category==="symbol"&&xe.item.sourceKind==="extracted-dwg");if(!Ae.length){const xe=Ly(me,U.id);A(`${U.label}: ${he}No pending symbols to approve. ${xe.approved} already approved; ${xe.dismissed} dismissed. ${U.format==="DXF"?"Only named model-space INSERTs on supported placement layers can be extracted. See excluded items below; loose geometry is not guessed into blocks.":"For DWG, import this source’s extraction ZIP with its individual block files."}`);return}let ve="";if(U.format==="DXF"){if(U.bytes>30*1024*1024)throw new Error("This saved source DXF exceeds the 30 MB recovery limit. Import its extraction with a smaller Legends-only overview DXF.");const xe=await no(U.id),nt=Ae.map(Ta=>Ta.item.fields.find(ea=>ea.label==="Block name")?.value.trim()??"").filter(Boolean),Qe=uc(new TextDecoder("windows-1252").decode(xe),nt),Jt=Cy(me,U.id,Qe);me=Jt.library,ve=`${Jt.recoveredSymbols} pending symbol(s) have INSERT-layer evidence in the saved DXF; ${Jt.updatedRecords} existing record(s) updated. `}const Oe=new Set(fe),qe=new Set(me.reviewCandidates.filter(xe=>xe.status==="needs-review"&&Oe.has(xe.sourceGroup)&&xe.item.category==="symbol").map(xe=>xe.item.fields.find(nt=>nt.label==="Block asset ID")?.value.trim()??"").filter(Boolean)),Pe=new Set;await Promise.all([...qe].map(async xe=>{try{await iv(xe),Pe.add(xe)}catch{}}));const Me=BS(me,fe,Pe);if(JSON.stringify(_n())!==Y)throw new Error("The local standards library changed while this source was being checked. No approval changes were saved; retry to use the latest records.");Ci(Me.library),O(Me.library.reviewCandidates.filter(xe=>xe.status==="needs-review").length);const vt=Object.values(Me.skipped).reduce((xe,nt)=>xe+nt,0);A(`${U.label}: ${he}${ve}`+(Me.approvedSymbols?`${Me.approvedSymbols} layer-matched symbol(s) approved for shared PFD/P&ID use; ${Me.approvedLayers} placement layer(s) approved or updated.`:"0 symbols approved. Only exact placement layers with local block files and a matching layer record can be approved.")),vt&&A(xe=>`${xe} ${Me.skipped.missingAsset} missing asset(s), ${Me.skipped.unsupportedLayer} internal/unsupported layer item(s), ${Me.skipped.ambiguousLayer} ambiguous layer item(s), ${Me.skipped.missingLayer} missing layer record(s), and ${Me.skipped.invalidCandidate} invalid item(s) stayed unapproved.`)}catch(me){A(""),x(me instanceof Error?me.message:"The categorized CAD mappings could not be approved locally.")}finally{K(!1)}}};return c.jsxs("section",{className:"local-cad-library","aria-labelledby":"local-library-title","data-testid":"panel-local-cad-library",children:[c.jsxs("div",{className:"local-library-heading",children:[c.jsx("div",{className:"local-library-icon",children:c.jsx(Yp,{size:17})}),c.jsxs("div",{className:"local-library-title",children:[c.jsx("div",{className:"pdf-kicker",children:"SOURCE DRAWINGS · LOCAL ONLY"}),c.jsx("h3",{id:"local-library-title",children:s?"Client Source Library":"Legends Library"}),c.jsx("p",{children:s?`Manage CAD sources for ${o||"this client folder"}. Company standards remain the common default.`:"Add common company standards here. Select a Client folder first to add client-specific sources."})]}),c.jsxs("label",{className:"btn pdf-add-control","data-testid":"label-add-cad-files",children:[S?c.jsx(ja,{size:14,className:"pdf-spin"}):c.jsx(ds,{size:14}),S?"Reading…":"Add DWG/DXF",c.jsx("input",{type:"file",accept:".dwg,.dxf,application/acad,application/x-dwg,application/dxf",multiple:!0,"aria-label":"Add local DWG or DXF source files",disabled:S,onChange:U=>{const fe=[...U.currentTarget.files??[]];fe.length&&Re(fe),U.currentTarget.value=""},"data-testid":"input-add-cad-files"})]}),c.jsxs("label",{className:"btn pdf-add-control","data-testid":"label-add-cad-archive",children:[S?c.jsx(ja,{size:14,className:"pdf-spin"}):c.jsx(Bp,{size:14}),S?"Reading ZIP…":"Add ZIP",c.jsx("input",{type:"file",accept:".zip,application/zip","aria-label":"Add a ZIP with PDF and DWG/DXF source files",disabled:S,onChange:U=>{const fe=U.currentTarget.files?.[0];fe&&Ue(fe),U.currentTarget.value=""},"data-testid":"input-add-cad-archive"})]})]}),c.jsxs("div",{className:"local-library-privacy",children:[c.jsx(ir,{size:14}),c.jsxs("span",{children:[c.jsx("strong",{children:"Files stay in this browser."})," ",s?"This client source list is separate from the company Legends Library and other client folders.":"Company-standard sources remain shared defaults; project/client examples stay separate from them."]})]}),c.jsxs("div",{className:"local-library-extraction",children:[c.jsxs("div",{children:[c.jsxs("strong",{children:[c.jsx(Aw,{size:14})," Extract drawing standards locally"]}),c.jsx("span",{children:"Package eligible DWG/DXF drawings with a Windows AutoCAD script. It exports only blocks actually inserted on approved equipment, instrument, or inline-component layers—unused internal definitions are skipped. Source drawings are not uploaded or changed."})]}),c.jsxs("button",{className:"btn subtle",type:"button",onClick:()=>{Ze()},disabled:!ie.length||te,"data-testid":"button-download-cad-extractor",children:[te?c.jsx(ja,{size:13,className:"pdf-spin"}):c.jsx(cs,{size:13}),te?"Preparing…":"Download extractor kit"]})]}),ie.length>0&&c.jsxs("div",{className:"local-library-import",children:[c.jsxs("label",{children:[c.jsx("span",{children:"Import AutoCAD extraction"}),c.jsx("select",{value:ae||ie[0].id,disabled:F||Ee,onChange:U=>{ue(U.target.value),A(""),ee([])},"aria-label":"Source drawing for extracted CAD standards",children:ie.map(U=>c.jsxs("option",{value:U.id,children:[U.label," · ",U.format??"DWG"," · ",z[U.id]?.pending??0," pending / ",z[U.id]?.approved??0," approved",U.projectLabel?` · ${U.projectLabel}`:""]},U.id))})]}),c.jsxs("label",{className:"btn subtle local-library-import-button",children:[Ee?c.jsx(ja,{size:13,className:"pdf-spin"}):c.jsx(ds,{size:13}),Ee?"Importing…":"Import extraction ZIP",c.jsx("input",{type:"file",accept:".zip,application/zip","aria-label":"Import AutoCAD extraction ZIP",disabled:Ee||F,onChange:U=>{const fe=U.currentTarget.files?.[0];fe&&qt(fe),U.currentTarget.value=""}})]})]}),!s&&ie.some(U=>U.category==="company-standard")&&c.jsxs("div",{className:"local-library-approval",children:[c.jsxs("div",{children:[c.jsx("strong",{children:"Approve supplied company symbols by placement layer"}),c.jsxs("span",{"data-testid":"status-selected-cad-source",children:[ie.find(U=>U.id===ae)?.label,": ",z[ae]?.pending??0," pending symbols · ",z[ae]?.approved??0," approved · ",z[ae]?.dismissed??0," dismissed.",z[ae]?.layers.length?` Approved placement layers: ${z[ae].layers.join(", ")}.`:""]}),c.jsx("span",{children:"Saved DXF: this action first extracts individual native blocks locally, then approves eligible placement-layer mappings. Existing approvals, dismissed records and saved block files are not replaced. DWG: import its AutoCAD extraction ZIP first."}),c.jsx("span",{children:"Approves only the selected company source; repeat for each source. EQUIP/f_Equip → equipment, f_Inst → instruments, f_Pipe_Inline → inline components. Mappings are shared across PFD and P&ID; internal, ambiguous, and missing-asset items stay pending."})]}),c.jsxs("button",{className:"btn primary",type:"button",disabled:F||Ee||!ie.some(U=>U.id===ae&&U.category==="company-standard"),onClick:()=>{Gt()},"data-testid":"button-approve-categorized-company-symbols",children:[F?c.jsx(ja,{size:13,className:"pdf-spin"}):c.jsx(to,{size:13}),F?"Extracting / approving locally…":"Approve selected source"]})]}),C&&c.jsxs("div",{className:"pdf-validation",role:"alert","data-testid":"status-cad-library-error",children:[c.jsx(jr,{size:15}),c.jsx("span",{children:C})]}),_&&c.jsx("p",{className:"local-library-message",role:"status","aria-live":"polite","data-testid":"status-cad-source-action",children:_}),M.length>0&&c.jsxs("details",{className:"local-library-message",children:[c.jsxs("summary",{children:[M.length," excluded / review-required DXF items — show reasons"]}),c.jsx("ul",{children:M.map(U=>c.jsxs("li",{children:[U.blockName,": ",U.reason]},U.blockName))})]}),c.jsxs("div",{className:"local-library-summary","aria-label":"Local library totals",children:[c.jsxs("span",{children:[c.jsx("strong",{children:V.length})," saved CAD sources",s?` for ${o||"this client"}`:` for ${r}`]}),c.jsxs("span",{children:[c.jsx("strong",{children:ge["company-standard"]})," Legends Library sources"]}),c.jsxs("span",{children:[c.jsx("strong",{children:ge["project-example"]+ge["markup-reference"]})," reference drawings"]}),ge["needs-review"]>0&&c.jsxs("span",{className:"local-library-review-count",children:[c.jsx("strong",{children:ge["needs-review"]})," need review"]})]}),c.jsx(RA,{discipline:r}),P>0&&c.jsxs(ga,{href:r==="PFD"?"/standards-review/pfd":"/standards-review/pid",className:"btn primary local-library-review-link","data-testid":"link-review-extracted-standards",children:[c.jsx(yw,{size:15}),"Review extracted standards",c.jsx("span",{children:P})]}),be&&c.jsxs("div",{className:"pdf-validation",role:"alert","data-testid":"status-cad-source-folder-mismatch",children:[c.jsx(jr,{size:15}),c.jsx("span",{children:"These staged drawings belong to a different folder. Re-select that client or add them again here."})]}),v&&c.jsx("div",{className:"local-library-archive-summary",role:"status",children:v}),p.length>0&&c.jsxs("div",{className:"local-library-pdf-list","aria-label":"PDF files found in ZIP",children:[p.map(U=>c.jsxs("div",{className:"local-library-pdf-row",children:[c.jsx(or,{size:15}),c.jsx("span",{children:U.label}),c.jsx("span",{className:"pdf-file-meta",children:ep(U.file.size)})]},U.id)),c.jsxs("button",{className:"btn subtle",type:"button",disabled:j,onClick:()=>{a(p.map(({file:U})=>U)),N(!0)},"data-testid":"button-add-archive-pdfs",children:[j?c.jsx(to,{size:14}):c.jsx(ds,{size:14}),j?"PDFs added to queue":"Add PDF(s) to conversion queue"]})]}),m.length>0&&c.jsxs("div",{className:"local-library-staging",children:[c.jsxs("div",{className:"local-library-staging-title",children:[c.jsx("strong",{children:s?"Choose how each client CAD drawing will be used":"Choose what each CAD drawing is for"}),c.jsx("span",{children:"Unmarked files will not be saved."})]}),m.map(U=>c.jsxs("label",{className:"local-library-source-row",children:[c.jsxs("span",{className:"local-library-source-name",children:[c.jsx("span",{className:"local-library-source-id",children:U.label}),c.jsxs("span",{className:"local-library-review-filename",title:U.reviewFilename,children:["Selected filename: ",U.reviewFilename]})]}),c.jsx("span",{className:"pdf-file-meta",children:ep(U.bytes)}),c.jsxs("div",{className:"local-library-row-controls",children:[c.jsx("select",{"aria-label":`Category for ${U.label}`,value:U.category,onChange:fe=>{const me=fe.target.value;y(Y=>Y.map(he=>he.id===U.id?{...he,category:me}:he))},"data-testid":`select-category-${U.id}`,children:Object.entries(Lp).filter(([fe])=>s?["needs-review","project-example","markup-reference","ignore"].includes(fe):["needs-review","company-standard","ignore"].includes(fe)).map(([fe,me])=>c.jsx("option",{value:fe,children:Uy(fe,s)},fe))}),c.jsx("select",{"aria-label":`Discipline for ${U.label}`,value:U.discipline,onChange:fe=>{const me=fe.target.value;y(Y=>Y.map(he=>he.id===U.id?{...he,discipline:me}:he))},"data-testid":`select-discipline-${U.id}`,children:["PFD","P&ID","Shared"].map(fe=>c.jsx("option",{value:fe,children:fe},fe))}),["project-example","markup-reference"].includes(U.category)&&!s&&c.jsx("input",{"aria-label":`Project code for ${U.label}`,placeholder:"Neutral project code",value:U.projectLabel,onChange:fe=>y(me=>me.map(Y=>Y.id===U.id?{...Y,projectLabel:fe.target.value}:Y)),"data-testid":`input-project-${U.id}`}),s&&["project-example","markup-reference"].includes(U.category)&&c.jsx("span",{className:"local-library-scope-tag",children:"Saved only in this client folder"})]})]},U.id)),c.jsxs("button",{className:"btn primary local-library-save",type:"button",disabled:L||be||m.some(U=>U.category==="needs-review"||["project-example","markup-reference"].includes(U.category)&&!U.projectLabel?.trim()),onClick:()=>{ut()},"data-testid":"button-save-local-library",children:[L?c.jsx(ja,{size:14,className:"pdf-spin"}):c.jsx(zm,{size:14}),L?"Saving locally…":"Save reviewed sources locally"]})]}),V.length>0&&c.jsxs("details",{className:"local-library-saved-list",children:[c.jsxs("summary",{children:["Saved source drawings for ",r," (",V.length,")"]}),c.jsx("div",{className:"local-library-saved-items",children:V.map(U=>c.jsxs("div",{className:"local-library-source-row",children:[c.jsxs("span",{className:"local-library-source-id",children:[U.label," · ",U.format??"DWG",s?` · ${U.category==="company-standard"?"Company standard":"This client"}`:U.projectLabel?` · ${U.projectLabel}`:""]}),c.jsx("span",{className:"pdf-file-meta",children:ep(U.bytes)}),c.jsxs("div",{className:"local-library-row-controls",children:[c.jsx("select",{"aria-label":`Change category for ${U.label}`,value:(g[U.id]??U).category,disabled:!!(s&&U.category==="company-standard"),onChange:fe=>tt(U,{category:fe.target.value}),"data-testid":`saved-category-${U.id}`,children:Object.entries(Lp).filter(([fe])=>!s||["project-example","markup-reference","ignore"].includes(fe)||U.category==="company-standard"&&fe==="company-standard").map(([fe,me])=>c.jsx("option",{value:fe,children:Uy(fe,s)},fe))}),c.jsx("select",{"aria-label":`Change discipline for ${U.label}`,value:(g[U.id]??U).discipline,disabled:!!(s&&U.category==="company-standard"),onChange:fe=>tt(U,{discipline:fe.target.value}),"data-testid":`saved-discipline-${U.id}`,children:["PFD","P&ID","Shared"].map(fe=>c.jsx("option",{value:fe,children:fe},fe))}),!s&&U.format==="DXF"&&(g[U.id]??U).category==="company-standard"&&c.jsxs("label",{children:[c.jsx("input",{type:"checkbox","aria-label":`Use ${U.label} as global Legends master`,checked:!!(g[U.id]??U).standardsMaster,onChange:fe=>tt(U,{standardsMaster:fe.target.checked})}),"Global Legends master · all ",U.discipline==="Shared"?"PFD/P&ID":U.discipline," projects"]}),!s&&["project-example","markup-reference"].includes((g[U.id]??U).category)&&c.jsx("input",{"aria-label":`Neutral project code for ${U.label}`,placeholder:"Neutral project code",value:(g[U.id]??U).projectLabel??"",onChange:fe=>tt(U,{projectLabel:fe.target.value}),"data-testid":`saved-project-${U.id}`}),c.jsxs("button",{className:"btn subtle local-library-save-row",type:"button",disabled:!!(s&&U.category==="company-standard"),onClick:()=>{bt(U)},"data-testid":`button-save-source-${U.id}`,children:[c.jsx(zm,{size:12})," Save"]})]})]},U.id))})]}),c.jsx("p",{className:"local-library-limit",children:"Extracted records enter the standards review queue. Only approved mappings are offered to the matching PFD or P&ID runner. Original DWG/DXF sources stay local; only individually exported block files are included with approved mappings."})]})}const zy={BLOCK:"symbol",LAYER:"layer",TEXT_STYLE:"textStyle",LINETYPE:"linetype",DIMENSION_STYLE:"dimensionStyle"},kp=100*1024*1024,Pp=500*1024*1024,IA="pid-studio-local-pdfs",yn="meta",ps="bytes",Ri="extractedText";class Qt extends Error{code;constructor(r,s){super(s),this.code=r}}let Js=null,Yy=Promise.resolve();function gs(){return Js||(Js=new Promise((a,r)=>{if(typeof indexedDB>"u"){r(new Qt("storage","This browser does not allow local file storage."));return}const s=indexedDB.open(IA,2);s.onupgradeneeded=o=>{const l=s.result;o.oldVersion<1&&(l.createObjectStore(yn,{keyPath:"id"}).createIndex("discipline","discipline"),l.createObjectStore(ps)),o.oldVersion<2&&l.createObjectStore(Ri)},s.onsuccess=()=>{s.result.onversionchange=()=>{s.result.close(),Js=null},a(s.result)},s.onerror=()=>{Js=null,r(new Qt("storage","Local storage could not be opened."))},s.onblocked=()=>{Js=null,r(new Qt("storage","Local file storage is busy in another tab. Close that tab and reload."))}})),Js}function Fi(a){return new Promise((r,s)=>{a.onsuccess=()=>r(a.result),a.onerror=()=>s(a.error)})}function Nc(a){return new Promise((r,s)=>{a.oncomplete=()=>r(),a.onerror=()=>s(a.error),a.onabort=()=>s(a.error??new Qt("storage","Local storage write was stopped."))})}function Cc(a){const r=Yy.then(a,a);return Yy=r.catch(()=>{}),r}async function pc(a){const r=await gs();return(await Fi(r.transaction(yn).objectStore(yn).index("discipline").getAll(a))).sort((o,l)=>o.aliasNumber-l.aliasNumber)}async function LA(){const a=await gs();return(await Fi(a.transaction(yn).objectStore(yn).getAll())).reduce((s,o)=>s+o.size,0)}async function Hy(a){const r=globalThis.crypto?.subtle;if(!r)throw new Error("hash-unsupported");const s=await r.digest("SHA-256",a);return Array.from(new Uint8Array(s)).map(o=>o.toString(16).padStart(2,"0")).join("")}function kA(a,r){return Cc(async()=>{if(!r())throw new Qt("cancelled","Cancelled.");const s=a.bytes.byteLength;if(s>kp)throw new Qt("too-large","This PDF is larger than 100 MB.");const l=(await gs()).transaction([yn,ps],"readwrite"),u=Nc(l);u.catch(()=>{});const g=l.objectStore(yn),f=await Fi(g.getAll());if(!r())throw l.abort(),new Qt("cancelled","Cancelled.");if(f.some(b=>b.discipline===a.discipline&&b.hash===a.hash))throw l.abort(),new Qt("duplicate","This PDF has the same content as a saved file.");if(f.reduce((b,v)=>b+v.size,0)+s>Pp)throw l.abort(),new Qt("total-limit","Saved PDFs would pass the 500 MB total limit.");const y=f.filter(b=>b.discipline===a.discipline).reduce((b,v)=>Math.max(b,v.aliasNumber),0)+1,p={id:globalThis.crypto?.randomUUID?.()??`pdf-${Date.now()}-${Math.random().toString(36).slice(2)}`,discipline:a.discipline,aliasNumber:y,alias:`PDF ${y}`,originalName:a.originalName?.trim()||void 0,size:s,pageCount:a.pageCount,hash:a.hash,addedAt:Date.now(),analysisStatus:"queued",analysisPagesDone:0,analysisRecordCount:0,autocadStatus:"not-connected"};g.put(p),l.objectStore(ps).put(a.bytes,p.id);try{await u}catch(b){throw b instanceof Qt?b:new Qt("storage","The browser could not save this PDF. Storage may be full.")}return p})}async function pi(a){const r=await gs(),s=await Fi(r.transaction(ps).objectStore(ps).get(a));if(!s)throw new Qt("storage","Saved PDF data was not found.");return s}function PA(a,r){return Cc(async()=>{const o=(await gs()).transaction(Ri,"readwrite"),l=Nc(o);o.objectStore(Ri).put({pdfId:a,pages:r,savedAt:Date.now()},a);try{await l}catch{throw new Qt("storage","PDF text was read, but the browser could not save the full text index. The original PDF remains saved; free browser storage and retry EDE.")}})}function Zl(a,r){return Cc(async()=>{const o=(await gs()).transaction(yn,"readwrite"),l=Nc(o),u=o.objectStore(yn),g=await Fi(u.get(a));if(!g)throw o.abort(),new Qt("storage","The saved PDF record could not be found.");const f={...g,...r};return u.put(f),await l,f})}function af(a){return Cc(async()=>{const s=(await gs()).transaction([yn,ps,Ri],"readwrite");a.forEach(o=>{s.objectStore(yn).delete(o),s.objectStore(ps).delete(o),s.objectStore(Ri).delete(o)}),await Nc(s)})}async function OA(a){const r=await pc(a);await af(r.map(s=>s.id))}class sc extends Error{constructor(r,s,o){super(`Page ${r}: ${s} failed.`,{cause:o}),this.page=r,this.stage=s,this.name="PdfExtractionError"}page;stage}function Vy(a){const r=a instanceof sc?a.cause:a,s=r instanceof Error?r.name:"",o=r instanceof Error?r.message:typeof r=="string"?r:"",l=a instanceof sc?`Page ${a.page} stopped during ${a.stage}. `:"EDE extraction stopped. ";return s==="QuotaExceededError"?`${l}Browser storage is full. Back up your records before freeing space, then retry EDE. Your PDF remains saved.`:/memory|allocation|out of bounds/i.test(o)?`${l}The browser ran out of processing memory. Close other tabs and retry, or use a desktop browser. Your PDF remains saved.`:/fetch|network|importscripts|load.*(worker|core|language)|failed to load/i.test(o)||a instanceof sc&&a.stage==="OCR startup"?`${l}The OCR engine could not start. Check internet access to the OCR downloads, then retry EDE. Your PDF remains saved.`:`${l}The PDF could not be processed${s?` (${s.replace(/[^a-zA-Z0-9]/g,"").slice(0,60)})`:""}. Retry EDE; if it repeats, report this message. Your PDF remains saved.`}const jA=/\b(?:[A-Z]{1,8}\s*[-–]\s*)+\d{1,6}[A-Z0-9]*(?:\s*[-–]\s*[A-Z0-9]{1,8}){0,3}\b/g,wv=/^(?:AI|DI|FI|FIC|FIT|FQI|LI|LIC|LS|LSH|LSL|PI|PIC|PDI|PSH|PSL|TI|TIC|TSH|TSL|TT|PT|FT|LT|FC|PC|TC|LC|AT|AIT|XV|ZSO|ZSC)$/,qA=/^(?:XV|HV|BV|CV|PCV|FCV|LCV|TCV|PSV|PRV|MOV|SDV|BDV|NRV)$/,MA=/\b(?:LINE|PIPING)\s+SPEC(?:IFICATION)?\s*[:#=-]?\s*([A-Z0-9][A-Z0-9._/-]{1,15})\b/g,$A=/\b(?:LINE|PIPING)\s+SPEC(?:IFICATION)?\s*[:#=-]?\s*([A-Z0-9][A-Z0-9._/-]{1,15})\b/i;function xv(a){const r=a.map((m,y)=>({token:m,index:y,value:m.text.trim().toUpperCase()})).filter(({value:m})=>wv.test(m)),s=a.map((m,y)=>({token:m,index:y,value:m.text.trim().toUpperCase()})).filter(({value:m})=>/^\d{2,5}[A-Z]?$/.test(m)),o=[];for(const m of r){const y=m.token.location,p=y.x+y.width/2,b=y.y+y.height/2;for(const v of s){if(m.index===v.index)continue;const E=v.token.location,_=E.x+E.width/2,A=E.y+E.height/2,S=Math.max(y.height,E.height,.004),T=_-p,L=A-b,k=Math.abs(L)<=S*.55&&T>=-S*.4&&T<=S*4,C=L>S*.35&&L<=S*3.2&&Math.abs(T)<=S*1.8;if(!k&&!C)continue;const x=k?1-Math.abs(L)/(S*.55)-Math.max(0,T)/(S*8):.85-L/(S*10)-Math.abs(T)/(S*8);o.push({functionToken:m.token,numberToken:v.token,score:x})}}const l=new Map,u=new Map,g=m=>{const y=[...m].sort((p,b)=>b.score-p.score);if(y.length&&!(y.length>1&&y[0].score-y[1].score<.18))return y[0]};for(const m of r.map(({token:y})=>y)){const y=g(o.filter(p=>p.functionToken===m));y&&l.set(m,y)}for(const m of s.map(({token:y})=>y)){const y=g(o.filter(p=>p.numberToken===m));y&&u.set(m,y)}const f=[];for(const m of o){if(l.get(m.functionToken)!==m||u.get(m.numberToken)!==m)continue;const y=m.functionToken.text.trim().toUpperCase(),p=m.numberToken.text.trim().toUpperCase();f.push({tag:`${y}-${p}`,type:"Instrument",tagPrefix:y,tagSequence:p,tagSuffix:"",pageNumber:m.functionToken.location.pageNumber,sourceLocations:[m.functionToken.location,m.numberToken.location]})}return f}function Sv(a,r,s,o,l,u,g){const f=Math.max(0,Math.min(1,o/r)),m=Math.max(0,Math.min(1,l/s)),y=Math.max(f,Math.min(1,u/r)),p=Math.max(m,Math.min(1,g/s));return y-f<1e-4||p-m<1e-4?null:{pageNumber:a,x:f,y:m,width:y-f,height:p-m}}function Xy(a,r,s){const o=[s.convertToViewportPoint(a.x,a.y),s.convertToViewportPoint(a.x+a.width,a.y),s.convertToViewportPoint(a.x,a.y+a.height),s.convertToViewportPoint(a.x+a.width,a.y+a.height)];return Sv(r,s.width,s.height,Math.min(...o.map(l=>l[0]??0)),Math.min(...o.map(l=>l[1]??0)),Math.max(...o.map(l=>l[0]??0)),Math.max(...o.map(l=>l[1]??0)))}function FA(a,r,s){const o=[],l=[];for(const u of a){if(!u.text||!u.bbox)continue;const g=Sv(r,s.pageWidth,s.pageHeight,s.left+u.bbox.x0,s.top+u.bbox.y0,s.left+u.bbox.x1,s.top+u.bbox.y1);g&&(l.push({text:u.text,location:g}),o.push(...oc(u.text,r).map(f=>({...f,sourceLocations:[g]}))))}return[...o,...xv(l)]}function UA(a,r){const s=new Map;for(const o of[...a??[],...r??[]]){const l=[o.pageNumber,o.x.toFixed(4),o.y.toFixed(4),o.width.toFixed(4),o.height.toFixed(4)].join(":");!s.has(l)&&s.size<500&&s.set(l,o)}return[...s.values()]}function BA(a){let r="",s;for(const o of a){const l=o.str.replace(/\s+/g," ").trim();if(l){if(s){const u=Math.max(1,(s.fontSize+o.fontSize)/2),g=Math.abs(o.y-s.y)<=Math.max(1,u*.3),f=o.x-(s.x+s.width),m=g&&f>=-u*.5&&f<=u*.35;r+=m?"":g?" ":`
`,s.hasEOL&&!r.endsWith(`
`)&&(r+=`
`)}r+=l,s=o}}return r}function Gy(a,r=1700,s=120){if(a<=r+s)return[0];const o=r-s,l=[];for(let u=0;u<a;u+=o){const g=a-(u+r);if(g>0&&g<=s&&(u=a-r),l.push(u),u+r>=a)break}return l}function oc(a,r){const s=new Map,o=a.toUpperCase();for(const l of o.matchAll(jA)){const u=l[0].replace(/[–\s]/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,""),g=u.split("-").filter(Boolean),f=u.match(/^([A-Z]{1,8})-(\d{1,6})(.*)$/);if(!f||u.length<3||g.length>6)continue;const m=f[1],y=/^OPC$/.test(m)?"OPC":qA.test(m)?"Valve":wv.test(m)?"Instrument":g.length>=4||/^(?:L|LINE|PIPE)$/.test(m)?"Pipe Run":"Equipment",p=Math.max(0,(l.index??0)-180),b=Math.min(o.length,(l.index??0)+l[0].length+180),v=o.slice(p,b),E=v.match(/\b(?:NOMINAL\s*(?:DIA(?:METER)?|SIZE)|NPS|DN)\s*[:#=-]?\s*((?:(?:NPS|DN)\s*)?\d{1,3}(?:\s*\/\s*\d{1,2})?(?:\.\d+)?\s*(?:MM|IN(?:CH)?)?["”]?)/i)?.[1]??"",_=v.match(/\b(?:PIPING|PIPE)\s*(?:MATERIAL|MATL)\s*[:#=-]?\s*([A-Z0-9][A-Z0-9._/-]{1,15})/i)?.[1]??"",A=v.match(/\b(?:DESIGN\s+FLOW|FLOW(?:\s+RATE)?)\s*[:=]?\s*([\d.,]+\s*(?:KG\/H|M3\/H|NM3\/H|T\/H|L\/S|M3\/D|GPM|M\/S)?)/i)?.[1]??"",S=v.match(/\b(?:HEAT\s+TRACING|HEAT\s+TRACE)\s*[:=]?\s*(YES|NO|ELECTRIC|STEAM|NONE|N\/A)\b/i)?.[1]??"",T=v.match(/\bINSULATION\s*[:=]?\s*([A-Z0-9][A-Z0-9._/-]{0,12})/i)?.[1]??"",k=f[3].split("-").filter(Boolean).at(-1)??"",C=y==="Pipe Run"&&/[A-Z]/i.test(k)&&/\d/.test(k)?k:"",x=v.match($A)?.[1]??C,j=`${y}:${u.toLowerCase()}`;s.has(j)||s.set(j,{tag:u,type:y,tagPrefix:m,tagSequence:f[2],tagSuffix:f[3].replace(/^-/,""),pageNumber:r,nominalDiameter:E.replace(/\s+/g," ").trim(),pipingMaterial:_,lineSpec:x,flow:A,heatTracing:S,insulation:T})}for(const l of o.matchAll(MA)){const u=l[1].replace(/\s+/g,"").toUpperCase(),g=`Line Spec:${u.toLowerCase()}`;s.has(g)||s.set(g,{tag:u,type:"Line Spec",tagPrefix:"LINE SPEC",tagSequence:u,tagSuffix:"",lineSpec:u,pageNumber:r})}return[...s.values()]}const zA=/^(?:(?:GENERAL|PROCESS|DESIGN|SAFETY|OPERATING|CONSTRUCTION)\s+)?NOTES?\s*[:.-]?\s*(.*)$/i,YA=/^(?:LEGENDS?|ABBREVIATIONS?|SYMBOLS?|REFERENCES?|REVISION(?:S)?|DRAWING\s+(?:TITLE|NO|NUMBER)|PROJECT|CLIENT|SCALE|TITLE\s*BLOCK|EQUIPMENT\s+LIST|LINE\s+LIST)\b/i,HA=/^(?:(?:NOTE\s*)?\d{1,3}\s*[.)-]\s+|[A-Z]\s*[.)]\s+).+/i,VA=/^(?:GENERAL\s+)?NOTE(?:\s+\d+)?\s*[:#-]\s*.+/i;function XA(a){const r=[];for(const s of a){const o=[{text:s.searchableText,label:"PDF text"},...s.ocrTiles.map(f=>({text:f,label:"OCR text"}))],l=new Set,u=[];for(const f of o){let m=!1,y="";const p=()=>{const b=y.replace(/\s+/g," ").trim();if(b.length>=8){const v=b.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();v&&!l.has(v)&&(l.add(v),u.push({text:b,label:f.label}))}y=""};for(const b of f.text.replace(/\r/g,`
`).split(`
`)){const v=b.replace(/\s+/g," ").trim();if(!v)continue;const E=v.match(zA);if(E){p(),m=!0,E[1]&&(y=E[1].trim());continue}if(m&&YA.test(v)){p(),m=!1;continue}if(VA.test(v)){p(),y=v,m=!0;continue}if(HA.test(v)){const _=v.length>=36&&v.split(/\s+/).length>=7;m||_?(p(),y=v,m=!0):p();continue}m?y=y?`${y} ${v}`:v:p()}p()}let g=0;for(const f of u){const m=[];for(let y=0;y<f.text.length;){let p=Math.min(y+1500,f.text.length);if(p<f.text.length){const b=f.text.lastIndexOf(" ",p);b>y+700&&(p=b)}m.push(f.text.slice(y,p)),y=p}for(const y of m){const p=y.trim();p&&(g+=1,r.push({tag:`NOTE-P${s.pageNumber}-${g}`,type:"Item Note",tagPrefix:"NOTE",tagSequence:String(g),tagSuffix:`P${s.pageNumber}`,pageNumber:s.pageNumber,description:`${f.label} note — review against source: ${p}`}))}}}return r}function tp(a,r){const s=new Map(a.map(o=>[`${o.type}:${o.tag.toLowerCase()}`,{...o}]));for(const o of r){const l=`${o.type}:${o.tag.toLowerCase()}`,u=s.get(l);if(!u){s.set(l,{...o});continue}u.sourceLocations=UA(u.sourceLocations,o.sourceLocations);for(const g of["nominalDiameter","pipingMaterial","lineSpec","flow","heatTracing","insulation","equipmentType","equipmentName","equipmentClass","opcDrawing","connection"])!u[g]&&o[g]&&(u[g]=o[g])}return[...s.values()]}async function GA(a,r,s=()=>!0){const[o,l]=await Promise.all([mn(()=>import("./pdf-TYrZqVzP.js"),[]),mn(()=>import("./pdf.worker.min-_6FNnbPK.js"),[])]);o.GlobalWorkerOptions.workerSrc=l.default;const u=o.getDocument({data:new Uint8Array(a.slice(0))}),g=await u.promise;let f=null;const m=new Map,y=[];let p=0,b=1,v="PDF text";try{for(let E=1;E<=g.numPages;E++){if(b=E,v="PDF text",!s())throw new Error("Processing paused. Resume EDE extraction from the saved PDF.");const _=await g.getPage(E),A=await _.getTextContent(),S=_.getViewport({scale:1}),T=A.items.flatMap(N=>{if(!("str"in N)||typeof N.str!="string"||!N.str||!("transform"in N)||!Array.isArray(N.transform))return[];const P=N.transform;return[{str:N.str,x:P[4]??0,y:P[5]??0,width:"width"in N&&typeof N.width=="number"?N.width:0,height:"height"in N&&typeof N.height=="number"?N.height:0,fontSize:Math.hypot(P[0]??0,P[1]??0)||10,hasEOL:"hasEOL"in N&&N.hasEOL===!0}]}),L=BA(T),k=[];let C=oc(L,E);const x=T.flatMap(N=>{const P=Xy({...N,height:N.height||N.fontSize},E,S);return P?oc(N.str,E).map(O=>({...O,sourceLocations:[P]})):[]}),j=T.flatMap(N=>{const P=Xy({...N,height:N.height||N.fontSize},E,S);return P?[{text:N.str,location:P}]:[]});if(C=tp(C,[...x,...xv(j)]),L.replace(/\s/g,"").length<800||C.length<20){if(r?.(E,g.numPages,"OCR"),!f){v="OCR startup";const{createWorker:ue,PSM:Ee}=await mn(async()=>{const{createWorker:oe,PSM:F}=await import("./index-C54-2V-O.js").then(K=>K.i);return{createWorker:oe,PSM:F}},__vite__mapDeps([0,1]));f=await ue("eng",1,{workerPath:"https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/worker.min.js",corePath:"https://cdn.jsdelivr.net/npm/tesseract.js-core@7.0.0",langPath:"https://tessdata.projectnaptha.com/4.0.0"}),await f.setParameters({tessedit_pageseg_mode:Ee.SPARSE_TEXT,preserve_interword_spaces:"1"})}const N=_.getViewport({scale:1});v="page image";const P=Math.min(3.5,3200/Math.max(N.width,N.height)),O=_.getViewport({scale:P}),te=document.createElement("canvas"),G=document.createElement("canvas");te.width=Math.ceil(O.width),te.height=Math.ceil(O.height);const ae=te.getContext("2d",{willReadFrequently:!1});if(!ae)throw new Error("This browser cannot prepare a page image for local OCR.");try{await _.render({canvas:te,canvasContext:ae,viewport:O}).promise;const ue=1700,Ee=120,oe=[],F=Gy(te.width,ue,Ee),K=Gy(te.height,ue,Ee);for(const ce of K)for(const we of F){if(!s())throw new Error("Processing paused. Resume EDE extraction from the saved PDF.");const M=Math.min(te.width<=ue+Ee?te.width:ue,te.width-we),ee=Math.min(te.height<=ue+Ee?te.height:ue,te.height-ce);G.width=M,G.height=ee;const z=G.getContext("2d",{willReadFrequently:!1});if(!z)throw new Error("This browser cannot prepare a page image for local OCR.");z.drawImage(te,we,ce,M,ee,0,0,M,ee),v="OCR reading";const V=await f.recognize(G);k.push(V.data.text),oe.push(...oc(V.data.text,E)),oe.push(...FA(V.data.words??[],E,{left:we,top:ce,pageWidth:te.width,pageHeight:te.height}))}p+=1,C=tp(C,oe)}finally{te.width=0,te.height=0,G.width=0,G.height=0}}else r?.(E,g.numPages,"PDF text");for(const N of C){const P=`${N.type}:${N.tag.toLowerCase()}`,O=m.get(P);m.set(P,O?tp([O],[N])[0]:N)}y.push({pageNumber:E,searchableText:L,ocrTiles:k}),_.cleanup()}return{candidates:[...m.values()],pages:g.numPages,ocrPages:p,pageText:y}}catch(E){throw s()?new sc(b,v,E):E}finally{await f?.terminate().catch(()=>{}),await u.destroy().catch(()=>{})}}const Tv=["itemTag","tagPrefix","tagSequence","tagSuffix","equipmentClass","equipmentType","equipmentName","drawingRef","placementDrawingRef","nominalDiameter","plantGroup","fluidService","pipingMaterial","lineSpec","flow","flowDirection","heatTracing","insulation","fromTag","toTag","groupStatus","opcDrawing","connection","description","notes","sourcePage","reviewStatus"],rr=[...Tv,"stableId"],Av=/^[0-9A-F]{32}$/,WA=/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i,KA=["plantGroup","fluidService","nominalDiameter","pipingMaterial","lineSpec","insulation","heatTracing","groupStatus"],ZA=["","Start","Continue","Branch","Merge","End-of-Group"];function Dv(){return crypto.randomUUID().replaceAll("-","").toUpperCase()}function nf(a){const r=a.toUpperCase();if(Av.test(r))return r;if(WA.test(a))return r.replaceAll("-","");throw new Error("A Stable ID must contain exactly 32 letters or numbers (A–F, 0–9).")}function In(a,r){return r==="stableId"?a.id:a[r]}function QA(a,r){const s=a.placementDrawingRef.trim().normalize("NFKC").replace(/\s+/g," ").toLocaleLowerCase();return s?[r.id,r.name].map(l=>l.trim().normalize("NFKC").replace(/\s+/g," ").toLocaleLowerCase()).includes(s)?"current":"another":"available"}const Dt={itemTag:"Item Tag",tagPrefix:"Tag Prefix",tagSequence:"Tag Sequence",tagSuffix:"Tag Suffix",equipmentClass:"Equipment Class",equipmentType:"Equipment Type",equipmentName:"Equipment Name",drawingRef:"Source Drawing / Page",placementDrawingRef:"Placed on Drawing",nominalDiameter:"Nominal Diameter",plantGroup:"Plant Group",fluidService:"Fluid / Service",pipingMaterial:"Piping Material Class",lineSpec:"Line Spec",flow:"Flow",flowDirection:"Flow Direction",heatTracing:"Heat Tracing",insulation:"Insulation",fromTag:"From",toTag:"To",groupStatus:"Group Status",opcDrawing:"OPC Drawing",connection:"Connection",description:"Description",notes:"Notes",sourcePage:"Source page",reviewStatus:"Review status",stableId:"Stable ID"},fc=Tv,eo={itemTag:"The tag printed beside the equipment, line, valve, or instrument. A repeated Pipe Run tag needs different line data.",tagPrefix:"The letter code at the start of the tag.",tagSequence:"The main number in the tag.",tagSuffix:"Extra letters or numbers after the main tag number.",equipmentClass:"The approved class or family for this equipment.",equipmentType:"What the equipment is, such as a pump or vessel, when the drawing states it.",equipmentName:"The equipment name or service, only when the source clearly labels it.",drawingRef:"The source drawing or PDF page where this record came from.",placementDrawingRef:"The CAD drawing that contains this object. Blank means available or not placed. This is a reference only; it does not place or move CAD entities.",nominalDiameter:"The stated pipe or nozzle size, such as DN50 or 2 inch.",plantGroup:"The plant, unit, or area group, if stated.",fluidService:"The stated fluid or process service for this line.",pipingMaterial:"The approved piping material class or code.",lineSpec:"The piping line class/specification code. It is separate from the pipe run tag.",flow:"The stated flow value or direction. A line arrow alone is not converted to a value.",flowDirection:"The confirmed upstream/downstream flow direction.",heatTracing:"The stated heat-tracing requirement or type.",insulation:"The stated insulation requirement or code.",fromTag:"The connected source tag or point shown for this pipe run.",toTag:"The connected destination tag or point shown for this pipe run.",groupStatus:"Start, Continue, Branch, Merge, or End-of-Group for the pipe run.",opcDrawing:"The linked off-page connector drawing number, if shown.",connection:"A stated connection or connected item; line geometry is not inferred here.",description:"A short object description from the source. Blank means no clear value was found.",notes:"Drawing notes or additional comments associated with this record.",sourcePage:"The page in the original PDF where this candidate was found.",reviewStatus:"Needs review means check the tag and fields before using them.",stableId:"Permanent object identity. It stays the same when the tag, drawing, size, or geometry changes."},_i=["Equipment","Equipment Component","Equipment Heat Transfer","Equipment Mechanical","Equipment Other","Equipment Vessel","Hydraulic Circuit","Instrument","Instrument Loop","Item Note","Line Spec","Nozzle","OPC","Package","Pipe Run","Valve"],hc=a=>`pid-mapping-studio:engineering-workspace:v2:${a}`;function Nv(a,r){if(!Array.isArray(a))return Op(a);const s=a.map(o=>!o||typeof o!="object"||!Array.isArray(o.rows)?o:{...o,rows:o.rows.map(l=>{if(!l||typeof l!="object")return l;const u=typeof l.id=="string"?l.id:"";let g;try{g=nf(u)}catch{g=Dv()}g!==l.id&&r?.();const f=typeof l.description=="string"?l.description:"",m=typeof l.notes=="string",y=/^(?:PDF text|OCR text) note — review against source:\s*/iu,p=m?l.notes:l.type==="Item Note"?f.replace(y,""):"",b=!m&&l.type==="Item Note"&&f?y.test(f)?"Drawing note extracted from PDF; check the source page.":"":f;return(!m||b!==f)&&r?.(),{...l,id:g,description:b,notes:p,sourcePage:typeof l.sourcePage=="string"?l.sourcePage:"",placementDrawingRef:typeof l.placementDrawingRef=="string"?l.placementDrawingRef:"",lineSpec:typeof l.lineSpec=="string"?l.lineSpec:"",plantGroup:typeof l.plantGroup=="string"?l.plantGroup:"",fluidService:typeof l.fluidService=="string"?l.fluidService:"",flowDirection:typeof l.flowDirection=="string"?l.flowDirection:"",fromTag:typeof l.fromTag=="string"?l.fromTag:"",toTag:typeof l.toTag=="string"?l.toTag:"",groupStatus:typeof l.groupStatus=="string"?l.groupStatus:"",...l.sourceLocations===void 0?{}:{sourceLocations:l.sourceLocations},reviewStatus:l.reviewStatus==="Needs review"||l.reviewStatus==="Reviewed"?l.reviewStatus:"Manual"}})});return Op(s)}function Op(a){if(!Array.isArray(a)||a.length>500)throw new Error("Invalid drawing catalog. Keep a backup and do not overwrite saved data.");const r=new Set,s=new Set;let o=0;for(const l of a){if(!l||typeof l!="object"||typeof l.id!="string"||typeof l.name!="string"||!l.name.trim()||l.name.length>160||typeof l.revision!="string"||l.revision.length>80||!Array.isArray(l.rows)||r.has(l.id))throw new Error("The drawing catalog contains an invalid or duplicate drawing.");r.add(l.id);const u=new Map;for(const g of l.rows){if(g?.type==="Pipe Run"&&!ZA.includes(g.groupStatus))throw new Error("Pipe Run group status must be Start, Continue, Branch, Merge, or End-of-Group.");if(!g||typeof g!="object"||typeof g.id!="string"||!Av.test(g.id)||s.has(g.id)||!_i.includes(g.type)||fc.some(y=>typeof g[y]!="string"||g[y].length>2e3)||!["Manual","Needs review","Reviewed"].includes(g.reviewStatus)||g.sourcePdfId!==void 0&&typeof g.sourcePdfId!="string"||g.sourceLocations!==void 0&&(!Array.isArray(g.sourceLocations)||g.sourceLocations.length>500||g.sourceLocations.some(y=>{if(!y||typeof y!="object")return!0;const p=y;return!Number.isInteger(p.pageNumber)||p.pageNumber<1||!["x","y","width","height"].every(b=>typeof p[b]=="number"&&Number.isFinite(p[b]))||p.x<0||p.y<0||p.width<=0||p.height<=0||p.x>1||p.y>1||p.x+p.width>1.02||p.y+p.height>1.02}))||!g.itemTag.trim())throw new Error("Each record needs a valid Stable ID, object type, and text fields.");const f=g.itemTag.trim().toLowerCase(),m=u.get(f)??[];if(m.length&&(g.type!=="Pipe Run"||m.some(y=>y.type!=="Pipe Run"||!KA.some(p=>y[p]!==g[p]))))throw new Error("This tag is already used. Repeated Pipe Run tags need different line-defining data.");if(typeof g.x!="number"||typeof g.y!="number"||!Number.isFinite(g.x)||!Number.isFinite(g.y))throw new Error("A record contains invalid coordinates.");u.set(f,[...m,g]),s.add(g.id),o+=1}}if(o>2e4)throw new Error("This local workspace supports up to 20,000 engineering records.");return a}function Ii(a){const r=window.localStorage.getItem(hc(a));if(!r)return[];let s=!1;const o=Nv(JSON.parse(r),()=>{s=!0});if(s)try{window.localStorage.setItem(hc(a),JSON.stringify(o))}catch{throw new Error("Saved records were read, but the data-format update could not be saved because browser storage is full. The original saved data was not overwritten; download a backup before freeing space.")}return o}function ro(a){return window.localStorage.getItem(hc(a))}function jp(a,r,s){if(Op(r),ro(a)!==s)throw new Error("This workspace changed in another tab. Reload before editing to avoid overwriting its records.");const o=JSON.stringify(r);return window.localStorage.setItem(hc(a),o),o}function rf(a,r,s){return{...Object.fromEntries(fc.map(o=>[o,""])),id:Dv(),type:a,itemTag:r.trim(),drawingRef:s,reviewStatus:"Manual",x:0,y:0}}function JA(a,r){return JSON.stringify({version:5,discipline:a,drawings:r},null,2)}function e2(a,r){const s=JSON.parse(a);if(![2,3,4,5].includes(s?.version)||s?.discipline!==r)throw new Error(`Choose a ${r.toUpperCase()} workspace backup. PFD and P&ID backups stay separate.`);return Nv(s.drawings)}function t2(a,r){const s=new Map;for(const o of[...a??[],...r??[]]){const l=[o.pageNumber,o.x.toFixed(4),o.y.toFixed(4),o.width.toFixed(4),o.height.toFixed(4)].join(":");!s.has(l)&&s.size<500&&s.set(l,o)}return[...s.values()]}function Wy(a,r){const s=rf(a.type,a.tag,`${r.alias} · Page ${a.pageNumber}`);s.tagPrefix=a.tagPrefix??"",s.tagSequence=a.tagSequence??"",s.tagSuffix=a.tagSuffix??"";for(const o of["nominalDiameter","pipingMaterial","lineSpec","flow","heatTracing","insulation","equipmentType","equipmentName","equipmentClass","opcDrawing","connection"])s[o]=a[o]??"";return s.sourcePage=String(a.pageNumber),s.sourcePdfId=r.id,s.sourceLocations=a.sourceLocations?.slice(0,500),s.reviewStatus="Needs review",a.type==="Item Note"?(s.notes=(a.description??"").replace(/^(?:PDF text|OCR text) note — review against source:\s*/iu,""),s.description="Drawing note extracted from PDF; check the source page."):s.description=a.description??"Tag candidate found in the PDF. Confirm the object type and details before using it.",s}function a2(a,r,s){const o=Ii(a),l=o.find(E=>E.sourcePdfId===r.id);if(l){const E=new Map(s.map(L=>[L.tag.trim().toLowerCase(),L])),_=new Set(l.rows.map(L=>L.itemTag.trim().toLowerCase()));let A=!1;const S=l.rows.map(L=>{const k=E.get(L.itemTag.trim().toLowerCase());if(!k)return L;const C=t2(L.sourceLocations,k.sourceLocations),x=L.sourcePage||String(k.pageNumber);return C.length===(L.sourceLocations?.length??0)&&x===L.sourcePage?L:(A=!0,{...L,sourcePage:x,sourceLocations:C})}),T=s.flatMap(L=>{const k=L.tag.trim().toLowerCase();return!k||_.has(k)?[]:(_.add(k),A=!0,[Wy(L,r)])});if(A){const L=o.map(k=>k.id===l.id?{...k,rows:[...S,...T]}:k);jp(a,L,ro(a))}return{drawingId:l.id,recordCount:S.length+T.length}}const u=new Set(o.map(E=>E.name.toLowerCase())),g=`${r.alias} · Extracted data`;let f=g,m=2;for(;u.has(f.toLowerCase());)f=`${g} (${m++})`;const y=new Set,p=s.flatMap(E=>{const _=E.tag.trim().toLowerCase();return!_||y.has(_)?[]:(y.add(_),[Wy(E,r)])}),b={id:crypto.randomUUID(),name:f,revision:"Local PDF extraction · review required",sourcePdfId:r.id,sourceAlias:r.alias,rows:p},v=ro(a);return jp(a,[...o,b],v),{drawingId:b.id,recordCount:p.length}}function Ql(a,r,s){const o=URL.createObjectURL(new Blob([r],{type:s})),l=document.createElement("a");l.href=o,l.download=a,l.click(),setTimeout(()=>URL.revokeObjectURL(o),1e3)}function n2(a){return Cv(["Object type",...rr.map(r=>Dt[r])],a.map(r=>[r.type,...rr.map(s=>In(r,s))]))}function Cv(a,r){const s=o=>`"${(/^[\s]*[=+\-@\t\r]/.test(o)?`'${o}`:o).replaceAll('"','""')}"`;return"\uFEFF"+[a,...r].map(o=>o.map(l=>s(String(l))).join(",")).join(`\r
`)}function r2(a,r){const s=[];let o=[],l="",u=!1;const g=a.replace(/^\uFEFF/,"");for(let v=0;v<g.length;v++){const E=g[v];if(E==='"')if(u&&g[v+1]==='"')l+='"',v++;else{if(!u&&l!=="")throw new Error("Invalid CSV quoting.");u=!u}else!u&&E===","?(o.push(l),l=""):!u&&(E===`
`||E==="\r")?(o.push(l),o.some(_=>_.trim())&&s.push(o),o=[],l="",E==="\r"&&g[v+1]===`
`&&v++):l+=E}if(u)throw new Error("The CSV has an unclosed quoted cell.");o.push(l),o.some(v=>v.trim())&&s.push(o);const f=s.shift()?.map(v=>v.trim().toLowerCase())??[],m=f.findIndex(v=>v==="object type"||v==="type"),y=fc.map(v=>f.findIndex(E=>E===v.toLowerCase()||E===Dt[v].toLowerCase())),p=f.findIndex(v=>v==="stableid"||v===Dt.stableId.toLowerCase());if(m<0||y[0]<0)throw new Error("CSV needs Object type and Item Tag columns. Download the template first.");if(!s.length)throw new Error("The CSV contains no records.");if(s.length>2e4)throw new Error("Import at most 20,000 records.");const b=new Set;return s.map((v,E)=>{if(v.length!==f.length)throw new Error(`CSV row ${E+2} has the wrong number of columns.`);const _=_i.find(S=>S.toLowerCase()===v[m]?.trim().toLowerCase());if(!_)throw new Error(`CSV row ${E+2} has an unsupported object type.`);const A=rf(_,v[y[0]]??"",r);if(p>=0&&v[p]?.trim())try{A.id=nf(v[p].trim())}catch{throw new Error(`CSV row ${E+2} has an invalid Stable ID.`)}if(b.has(A.id))throw new Error(`CSV row ${E+2} repeats a Stable ID.`);return b.add(A.id),fc.forEach((S,T)=>{if(y[T]<0)return;const L=v[y[T]].trim();S==="reviewStatus"?A.reviewStatus=["Needs review","Reviewed","Manual"].includes(L)?L:"Manual":A[S]=L}),A.drawingRef||(A.drawingRef=r),A})}function ap(a){const r=a.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);for(const s of[/^(?:drawing|dwg|drg)\.?\s*(?:number|no\.?|#)\s*[:：-]?\s*(.*)$/i,/^(?:drawing\s*(?:title|name)|title)\s*[:：-]?\s*(.*)$/i]){const o=new Set;if(r.forEach((l,u)=>{const g=l.match(s);if(!g)return;const f=(g[1]||r[u+1]||"").trim();f&&f.length<=120&&!/^(?:rev(?:ision)?|scale|sheet|date|drawn|checked|drawing|dwg|title)\b/i.test(f)&&o.add(f)}),o.size===1)return[...o][0];if(o.size>1)return null}return null}function s2(a){const r=a.normalize("NFKC").replace(/[<>:"/\\|?*\u0000-\u001f]/g,"_").replace(/\s+/g," ").replace(/[. ]+$/g,"").trim().slice(0,120).replace(/[. ]+$/g,"");return/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(r)?`_${r}`:r}function o2(a){const r=[],s=/^(?:(?:drawing|dwg|drg)\.?\s*(?:number|no\.?|#|title|name)|title)\s*[:：-]?\s*$/i,o=l=>l.match(/\b(?:[A-Z]{1,6}\d{0,4}[-_/][A-Z0-9]+(?:[-_/][A-Z0-9]+)*|\d{3,}[-_/][A-Z0-9]+(?:[-_/][A-Z0-9]+)*)\b/i)?.[0]??null;for(const l of a){if(ap(l.text)){r.push(l.text);continue}if(!s.test(l.text.trim()))continue;const g=Math.max(l.height,1),f=(p,b)=>{if(p===l||!p.text.trim()||s.test(p.text.trim()))return!1;const v=p.x-(l.x+l.width),E=l.y-p.y;return b?Math.abs(p.y-l.y)<=g*.6&&v>=-g&&v<=g*10:E>g*.6&&E<=g*3&&Math.abs(p.x-l.x)<=g*3},m=a.filter(p=>f(p,!0)).sort((p,b)=>p.x-b.x);if(m.length){const p=`${l.text}
${m.map(_=>_.text).join(" ")}`,b=ap(p),v=b&&o(b),E=a.filter(_=>f(_,!1)&&!/\b(?:last\s+saved|date|revision|rev)\b/i.test(_.text)).map(_=>o(_.text)).some(_=>_&&v&&_.toUpperCase()!==v.toUpperCase());b&&!E&&r.push(p);continue}const y=a.filter(p=>f(p,!1));y.length===1&&r.push(`${l.text}
${y[0].text}`)}return ap(r.join(`
`))}function Rv(a){const r=new Set(["project_title_block"]);return a.map((s,o)=>Array.from({length:s.pageCount},(l,u)=>{const g=`doc-${String(o+1).padStart(2,"0")}_page-${String(u+1).padStart(3,"0")}`;let f=s2(s.pageDrawingNames?.[u]??"")||`drawing-batch_${g}`;/_working-\d+$/i.test(f)&&(f=`sheet_${f}`);let m=f,y=0;for(;r.has(m.toLowerCase());)m=`${f}_${g}${y?`_${y}`:""}`,y++;return r.add(m.toLowerCase()),`${m}.dwg`}))}const fs="P2DWG-RUNNER-2026.12.01.01",i2=`autocad-runner-${fs}-with-source-pdfs.zip`;function fi(a){return`"${a.replaceAll("\\","\\\\").replaceAll('"','\\"')}"`}function l2(a,r=!1,s="",o=[]){const l=Rv(a),u=a.map((f,m)=>`("${String(f.documentNumber).padStart(2,"0")}" ${fi(f.sourceFile)} ${fi(f.sourceId)} ${fi(f.sourceName)} ${fi(f.sha256.toLowerCase())} ${f.pageCount} (${l[m].map(fi).join(" ")}))`).join(`
  `),g=o.map(f=>`("${String(f.documentNumber).padStart(2,"0")}" ${f.pageNumber} ${f.scaleFactor} "${f.method}" ${f.pageWidthMm} ${f.pageHeightMm} ${f.targetWidthMm} ${f.targetHeightMm})`).join(`
  `);return`; Single working drawing PDF batch runner.
; Each approved page is saved to a separate, never-overwritten DWG.
(vl-load-com)
(setq *p2dwg-project-title-block-enabled* ${r?"T":"nil"})
(setq *p2dwg-batch-run-id* "${s}")
(setq *p2dwg-runner-build-version* "${fs}")
(setq *p2dwg-page-scale-plans* '(
  ${g}
))
(setq *p2dwg-page-states* nil)
(setq *p2dwg-confirmed-save-lines* nil)
(setq *p2dwg-batch-initializing* nil)

(defun p2dwg-raise (message)
  (setq *p2dwg-failure-message* message)
  (exit)
)

(defun p2dwg-script-path (path)
  (if (or (vl-string-search (chr 34) path)
          (vl-string-search ";" path)
          (vl-string-search (chr 13) path)
          (vl-string-search (chr 10) path))
    (p2dwg-raise "The extracted folder path contains characters AutoCAD SCRIPT cannot safely read. Use a folder path without quotes, semicolons, or line breaks."))
  (strcat (chr 34) (vl-string-translate "/" (chr 92) path) (chr 34))
)

(defun p2dwg-verify-batch-package (directory expectedCount expectedBuildVersion / scriptPath command shell result)
  (setq scriptPath (strcat directory "/VERIFY_BATCH.ps1"))
  (if (or (not (findfile scriptPath))
          (not (findfile (strcat directory "/batch_manifest.json"))))
    (p2dwg-raise "The extracted batch is missing its PDF manifest or verifier. Extract a fresh complete ZIP."))
  (setq command
    (strcat "powershell.exe -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "
      (p2dwg-script-path scriptPath) " -ExpectedCount " (itoa expectedCount)
      " -ExpectedRunnerBuildVersion " expectedBuildVersion))
  (setq shell (vl-catch-all-apply 'vlax-create-object (list "WScript.Shell")))
  (if (vl-catch-all-error-p shell)
    (p2dwg-raise "Cannot start the Windows PDF manifest verifier. No AutoCAD jobs were started."))
  (setq result
    (vl-catch-all-apply 'vlax-invoke-method
      (list shell 'Run command 0 :vlax-true)))
  (vl-catch-all-apply 'vlax-release-object (list shell))
  (if (or (vl-catch-all-error-p result) (/= result 0))
    (p2dwg-raise "PDF manifest verification failed: a packaged source PDF is missing or its SHA-256 does not match. No AutoCAD jobs were started."))
  T
)

(defun p2dwg-error-message (result)
  (if *p2dwg-failure-message*
    *p2dwg-failure-message*
    (vl-catch-all-error-message result))
)

(defun p2dwg-log (path message / handle)
  (setq handle (open path "a"))
  (if (null handle)
    (p2dwg-raise "Cannot write AUTOCAD_BATCH_PROGRESS.log. Choose a writable output folder."))
  (write-line message handle)
  (close handle)
)

(defun p2dwg-split-pipe (text / position parts)
  (while (setq position (vl-string-search "|" text))
    (setq parts (append parts (list (substr text 1 position))))
    (setq text (substr text (+ position 2))))
  (append parts (list text))
)

(defun p2dwg-set-memory-page-state (token page state / key)
  (setq key (strcat token "|" (itoa page)))
  (setq *p2dwg-page-states*
    (vl-remove-if '(lambda (entry) (= (car entry) key)) *p2dwg-page-states*))
  (setq *p2dwg-page-states* (cons (list key state) *p2dwg-page-states*))
)

(defun p2dwg-page-state (token page / entry)
  (setq entry (assoc (strcat token "|" (itoa page)) *p2dwg-page-states*))
  (if entry (cadr entry) nil)
)

(defun p2dwg-assert-unique-page-outputs (jobs / job outputPath jobId outputPaths jobIds)
  (setq outputPaths nil jobIds nil)
  (foreach job jobs
    (setq outputPath
      (if (and (nth 5 job) (/= (nth 5 job) ""))
        (strcase (vl-string-translate "/" (chr 92) (nth 5 job)))
        nil))
    (setq jobId (nth 6 job))
    (if (or (null outputPath) (= outputPath "")
            (null jobId) (= jobId "")
            (member outputPath outputPaths)
            (member jobId jobIds))
      (p2dwg-raise
        "The batch contains a missing or duplicate page output/job ID. No pages were processed."))
    (setq outputPaths (cons outputPath outputPaths))
    (setq jobIds (cons jobId jobIds))
  )
  T
)

(defun p2dwg-verify-output-set (jobs logPath / job outputPath state count total)
  (setq count 0 total (length jobs))
  (foreach job jobs
    (setq outputPath (nth 5 job)
          state (p2dwg-page-state (car job) (nth 1 job)))
    (if (and (findfile outputPath)
             (member state '("COMPLETED" "NEEDS_REVIEW")))
      (setq count (1+ count))
      (progn
        (p2dwg-log logPath
          (strcat "OUTPUT_NOT_VERIFIED|jobId=" (nth 6 job)
            "|page=" (itoa (nth 1 job)) "|state="
            (if state state "MISSING") "|path=" outputPath))
      )
    )
  )
  (if (= count total)
    (p2dwg-log logPath
      (strcat "OUTPUT_SET_VERIFIED|files=" (itoa count)
        "|expected=" (itoa total)))
    (p2dwg-log logPath
      (strcat "OUTPUT_SET_INCOMPLETE|files=" (itoa count)
        "|expected=" (itoa total))))
  count
)

(defun p2dwg-title-block-bounds (/ selection index entity blockName object minPoint maxPoint
                                   minValues maxValues bounds count result)
  ; Use the one approved title-block XREF as the per-page physical frame.
  (setq selection (ssget "_X" '((0 . "INSERT"))))
  (setq index 0 count 0 bounds nil)
  (while (and selection (< index (sslength selection)))
    (setq entity (ssname selection index))
    (setq blockName (cdr (assoc 2 (entget entity))))
    (if (and blockName
             (wcmatch (strcase blockName) "P2DWG_PROJECT_TITLE_BLOCK*"))
      (progn
        (setq count (1+ count))
        (if (> count 1)
          (p2dwg-raise "More than one project title-block XREF is attached. No page was scaled or saved."))
        (setq object (vlax-ename->vla-object entity))
        (setq result
          (vl-catch-all-apply 'vla-GetBoundingBox
            (list object 'minPoint 'maxPoint)))
        (if (vl-catch-all-error-p result)
          (p2dwg-raise
            (strcat "Could not measure the project title-block XREF: "
              (vl-catch-all-error-message result))))
        (setq minValues (vlax-safearray->list (vlax-variant-value minPoint))
              maxValues (vlax-safearray->list (vlax-variant-value maxPoint)))
        (if (or (null minValues) (null maxValues)
                (<= (- (nth 0 maxValues) (nth 0 minValues)) 0.000001)
                (<= (- (nth 1 maxValues) (nth 1 minValues)) 0.000001))
          (p2dwg-raise "The project title-block XREF has invalid extents. No page was scaled or saved."))
        (setq bounds
          (list (nth 0 minValues) (nth 1 minValues)
                (nth 0 maxValues) (nth 1 maxValues)))
      )
    )
    (setq index (1+ index))
  )
  bounds
)

(defun p2dwg-page-scale-plan (token page / matches)
  (setq matches
    (vl-remove-if-not
      '(lambda (entry)
        (and (= (strcase (car entry)) (strcase token))
             (= (cadr entry) page)))
      *p2dwg-page-scale-plans*))
  (car matches)
)

(defun p2dwg-write-page-progress (path / completed total queued running review failed entry)
  (setq completed 0 total (length *p2dwg-page-states*) queued 0 running 0 review 0 failed 0)
  (foreach entry *p2dwg-page-states*
    (cond
      ((= (cadr entry) "COMPLETED") (setq completed (1+ completed)))
      ((= (cadr entry) "QUEUED") (setq queued (1+ queued)))
      ((= (cadr entry) "RUNNING") (setq running (1+ running)))
      ((= (cadr entry) "NEEDS_REVIEW") (setq review (1+ review)))
      ((= (cadr entry) "FAILED") (setq failed (1+ failed))))
  )
  (p2dwg-log path
    (strcat "PROGRESS|completed=" (itoa completed) "|total=" (itoa total)
      "|queued=" (itoa queued) "|running=" (itoa running)
      "|needs-review=" (itoa review) "|failed=" (itoa failed)))
)

(defun p2dwg-set-page-state (path token page state outputPath)
  (p2dwg-set-memory-page-state token page state)
  (p2dwg-log path
    (strcat "PAGE|SOURCE_" token ".pdf|" (itoa page) "|" state "|"
      (if outputPath outputPath "")))
  (if (not *p2dwg-batch-initializing*)
    (p2dwg-write-page-progress path))
  T
)

(defun p2dwg-save-confirmation-line (job)
    (strcat "SAVEAS_CONFIRMED|jobId=" (nth 6 job)
      "|sourceId=" (nth 7 job)
      "|sourceFile=" (nth 8 job)
      "|sourceSha256=" (strcase (nth 10 job))
      "|page=" (itoa (nth 1 job))
      "|outputDwg=" (strcat (vl-filename-base (nth 5 job)) ".dwg"))
)

(defun p2dwg-add-save-confirmation (line)
  (setq *p2dwg-confirmed-save-lines*
    (cons line (vl-remove line *p2dwg-confirmed-save-lines*)))
  T
)

(defun p2dwg-save-confirmed-p (job)
  ; The page worker writes this exact identity tuple only after SAVEAS and
  ; its entity/path verification succeed. File existence alone is not proof.
  (member (p2dwg-save-confirmation-line job)
    *p2dwg-confirmed-save-lines*)
)

(defun p2dwg-count-page-state (jobs targetState / job count)
  (setq count 0)
  (foreach job jobs
    (if (= (p2dwg-page-state (car job) (nth 1 job)) targetState)
      (setq count (1+ count))))
  count
)

(defun p2dwg-cancel-active-commands (/ attempts)
  ; A failed PDFIMPORT may leave a native command active. Do not continue to
  ; another page unless AutoCAD is back at an idle command prompt.
  (setq attempts 0)
  (while (and (/= 0 (getvar "CMDACTIVE")) (< attempts 5))
    (command)
    (setq attempts (1+ attempts)))
  (= 0 (getvar "CMDACTIVE"))
)

(defun p2dwg-restore-settings (settings / entry result restored)
  (setq restored T)
  (foreach entry settings
    (setq result
      (vl-catch-all-apply 'setvar (list (car entry) (cdr entry))))
    (if (vl-catch-all-error-p result) (setq restored nil)))
  restored
)

(defun p2dwg-user-cancel-p (message / upper)
  (setq upper (if message (strcase message) ""))
  (or (vl-string-search "CANCEL" upper)
      (vl-string-search "QUIT / EXIT ABORT" upper))
)

(defun p2dwg-load-page-states (path / handle line fields storedRunId)
  (if (findfile path)
    (progn
      (setq handle (open path "r"))
      (if (null handle)
        (p2dwg-raise "The local AutoCAD progress journal cannot be read. No pages were processed."))
      (while (setq line (read-line handle))
        (setq fields (p2dwg-split-pipe line))
        (cond
          ((and (>= (length fields) 2) (= (car fields) "BATCH_ID"))
            (setq storedRunId (cadr fields)))
          ((and (>= (length fields) 4) (= (car fields) "PAGE"))
            (p2dwg-set-memory-page-state
              (substr (vl-filename-base (cadr fields)) 8)
              (atoi (caddr fields))
              (nth 3 fields)))
          ((and (>= (length fields) 2) (= (car fields) "SAVEAS_CONFIRMED"))
            (setq *p2dwg-confirmed-save-lines*
              (cons line *p2dwg-confirmed-save-lines*)))
        )
      )
      (close handle)
      (if (/= storedRunId *p2dwg-batch-run-id*)
        (p2dwg-raise "This progress journal belongs to a different or older PDF/mapping batch. No DWGs were changed."))
    )
    (p2dwg-log path (strcat "BATCH_ID|" *p2dwg-batch-run-id*))
  )
  (p2dwg-log path (strcat "RUNNER_BUILD|version=" *p2dwg-runner-build-version*))
  T
)

(defun p2dwg-pad (number width / text)
  (setq text (itoa number))
  (while (< (strlen text) width) (setq text (strcat "0" text)))
  text
)

(defun p2dwg-assert-blank (/ doc layout entity)
  ; Do not turn an existing drawing into a disposable working drawing.
  (if (/= 0 (getvar "DWGTITLED"))
    (p2dwg-raise "Start in a NEW, unsaved blank drawing made from your approved DWT. Existing drawings are not accepted."))
  (setq doc (vla-get-ActiveDocument (vlax-get-acad-object)))
  (vlax-for layout (vla-get-Layouts doc)
    (vlax-for entity (vla-get-Block layout)
      ; Template layout viewports are retained, never erased by the runner.
      (if (/= (vla-get-ObjectName entity) "AcDbViewport")
        (p2dwg-raise "The working drawing contains objects. Open a NEW blank DWT drawing; do not erase or use an existing drawing."))))
  T
)

(defun p2dwg-layout-entities (/ doc layout entity entities)
  (setq doc (vla-get-ActiveDocument (vlax-get-acad-object)))
  (setq entities nil)
  (vlax-for layout (vla-get-Layouts doc)
    (vlax-for entity (vla-get-Block layout)
      (setq entities (cons (vlax-vla-object->ename entity) entities))))
  entities
)

(defun p2dwg-owned-entities (baseline / entity owned)
  (setq owned nil)
  (foreach entity (p2dwg-layout-entities)
    (if (not (member entity baseline))
      (setq owned (cons entity owned))))
  owned
)

(defun p2dwg-clear-owned-worker (owned / entity)
  ; No ERASE ALL, database purge, or deletion of pre-existing template objects.
  (foreach entity owned
    (if (entget entity)
      (if (null (entdel entity))
        (p2dwg-raise "Cannot clear a previous page object. Batch stopped; saved DWGs are unchanged."))))
  T
)

(defun p2dwg-clear-owned (owned / entity layer-name record flags layer-states result entry)
  ; Called ONLY after SaveAs has detached into a new scratch DWG. Saved page
  ; DWGs retain their archived source. Temporarily unlock owned-object layers
  ; so OFF + LOCKED archives do not stop the next page's scratch cleanup.
  (setq layer-states nil)
  (foreach entity owned
    (if (entget entity)
      (progn
        (setq layer-name (cdr (assoc 8 (entget entity))))
        (setq record (entget (tblobjname "LAYER" layer-name)))
        (setq flags (cdr (assoc 70 record)))
        (if (and (= 4 (logand flags 4)) (not (assoc layer-name layer-states)))
          (progn
            (setq layer-states (cons (cons layer-name record) layer-states))
            (if (not (entmod (subst (cons 70 (- flags 4)) (assoc 70 record) record)))
              (p2dwg-raise "Cannot unlock an owned-object layer in the scratch drawing.")))))))
  (setq result (vl-catch-all-apply 'p2dwg-clear-owned-worker (list owned)))
  (foreach entry layer-states
    (if (not (entmod (cdr entry)))
      (p2dwg-raise "Could not restore a scratch source layer's lock state.")))
  (if (vl-catch-all-error-p result)
    (p2dwg-raise (vl-catch-all-error-message result))
    result)
)

(defun p2dwg-block-names (/ block names)
  (setq names nil)
  (vlax-for block (vla-get-Blocks (vla-get-ActiveDocument (vlax-get-acad-object)))
    (if (= :vlax-false (vla-get-IsLayout block))
      (setq names (cons (vla-get-Name block) names))))
  names
)

(defun p2dwg-new-block-names (baseline / name names)
  (setq names nil)
  (foreach name (p2dwg-block-names)
    (if (not (member name baseline)) (setq names (cons name names))))
  names
)

(defun p2dwg-clear-owned-blocks (baseline / remaining name blocks result progress)
  ; Removing visible INSERTs is not enough: their definitions contain geometry.
  ; Delete only definitions introduced by this batch, never template definitions.
  (setq blocks (vla-get-Blocks (vla-get-ActiveDocument (vlax-get-acad-object))))
  (setq remaining (p2dwg-new-block-names baseline))
  (setq progress T)
  (while (and remaining progress)
    (setq progress nil)
    (foreach name remaining
      (setq result (vl-catch-all-apply 'vla-Delete (list (vla-Item blocks name))))
      (if (not (vl-catch-all-error-p result)) (setq progress T)))
    (setq remaining (p2dwg-new-block-names baseline))
  )
  (if remaining
    (p2dwg-raise "Previous page block definitions are still referenced. Batch stopped before importing another page."))
  T
)

(defun p2dwg-pdf-source-layer-p (name / normalized index)
  (setq normalized (if name (strcase name) ""))
  (and
    (>= (strlen normalized) 4)
    (= (substr normalized 1 3) "PDF")
    (/= (substr normalized 1 9) "PDF_DONE_")
    (or
      (= (substr normalized 4 1) "_")
      (and
        (wcmatch (substr normalized 4 1) "#")
        (progn
          (setq index 4)
          (while (and (<= index (strlen normalized))
                      (wcmatch (substr normalized index 1) "#"))
            (setq index (1+ index)))
          (and (<= index (strlen normalized))
               (= (substr normalized index 1) "_"))
      )
    )
  )
)
)

(defun p2dwg-layer-name-in-list-p (name names)
  (vl-some
    '(lambda (candidate) (= (strcase name) (strcase candidate)))
    names)
)

(defun p2dwg-pdf-layer-names (/ document layers layer names)
  (setq document (vla-get-ActiveDocument (vlax-get-acad-object))
        layers (vla-get-Layers document)
        names nil)
  (vlax-for layer layers
    (if (p2dwg-pdf-source-layer-p (vla-get-Name layer))
      (setq names (cons (vla-get-Name layer) names))))
  (reverse names)
)

(defun p2dwg-new-pdf-layer-names (current baseline / name added)
  (setq added nil)
  (foreach name current
    (if (not (p2dwg-layer-name-in-list-p name baseline))
      (setq added (cons name added))))
  (reverse added)
)

(defun p2dwg-layer-has-layout-entities-p (name / entity data found)
  (setq found nil)
  (foreach entity (p2dwg-layout-entities)
    (if (and (not found)
             (setq data (entget entity))
             (assoc 8 data)
             (= (strcase (cdr (assoc 8 data))) (strcase name)))
      (setq found T)))
  found
)

(defun p2dwg-clear-owned-pdf-layers (names / document layers name layer current-layer
                                           result removed)
  ; Only remove exact PDF layer records created during the prior page. Never
  ; purge the drawing or touch approved/template/XREF layers.
  (setq document (vla-get-ActiveDocument (vlax-get-acad-object))
        layers (vla-get-Layers document)
        current-layer (getvar "CLAYER")
        removed nil)
  (if (tblsearch "LAYER" "0") (setvar "CLAYER" "0"))
  (foreach name names
    (if (and (p2dwg-pdf-source-layer-p name) (tblsearch "LAYER" name))
      (progn
        (if (p2dwg-layer-has-layout-entities-p name)
          (p2dwg-raise
            (strcat "PDF page reset stopped: source layer " name
              " still contains entities after the prior page cleanup.")))
        (setq layer (vl-catch-all-apply 'vla-Item (list layers name)))
        (if (vl-catch-all-error-p layer)
          (p2dwg-raise (strcat "PDF page reset cannot access source layer " name "."))
          (progn
            (setq result
              (vl-catch-all-apply 'vla-put-Lock (list layer :vlax-false)))
            (if (vl-catch-all-error-p result)
              (p2dwg-raise
                (strcat "PDF page reset cannot unlock prior source layer " name ".")))
            (setq result (vl-catch-all-apply 'vla-Delete (list layer)))
            (if (vl-catch-all-error-p result)
              (p2dwg-raise
                (strcat "PDF page reset could not remove empty source layer " name
                  ": " (vl-catch-all-error-message result)))
              (setq removed (cons name removed)))))))
  )
  (if (and current-layer (tblsearch "LAYER" current-layer))
    (setvar "CLAYER" current-layer)
    (setvar "CLAYER" "0"))
  (if (vl-some
        '(lambda (name) (tblsearch "LAYER" name))
        names)
    (p2dwg-raise "PDF page reset verification failed; prior-page PDF layers remain."))
  (p2dwg-log *p2dwg-batch-log-path*
    (strcat "PDF_LAYER_RESET|REMOVED=" (itoa (length removed))
      "|NAMES=" (vl-princ-to-string (reverse removed))))
  T
)

(defun p2dwg-untrack-working-copy (path)
  (setq *p2dwg-created-working-paths*
    (vl-remove-if
      '(lambda (candidate) (= (strcase candidate) (strcase path)))
      *p2dwg-created-working-paths*))
  T
)

(defun p2dwg-next-working-path (directory base / candidate sequence)
  (setq sequence 1)
  (setq candidate (strcat directory "/" base "_working-" (itoa sequence) ".dwg"))
  (while (findfile candidate)
    (setq sequence (1+ sequence))
    (setq candidate (strcat directory "/" base "_working-" (itoa sequence) ".dwg")))
  candidate
)

(defun p2dwg-read-scope-lines (path / handle line lines)
  (if (not (findfile path))
    nil
    (progn
      (setq handle (open path "r"))
      (if (null handle)
        nil
        (progn
          (setq line (read-line handle))
          (while line
            (setq lines (cons line lines))
            (setq line (read-line handle)))
          (close handle)
          (reverse lines))))
  )
)

(defun p2dwg-copy-title-block (source scopeSource directory logPath / target scopeTarget
                                      sourceScope existingScope legacy)
  (setq target (strcat directory "/PROJECT_TITLE_BLOCK.dwg"))
  (setq scopeTarget (strcat directory "/PROJECT_TITLE_BLOCK_SCOPE.txt"))
  (setq sourceScope (p2dwg-read-scope-lines scopeSource))
  (setq legacy (vl-directory-files directory "PROJECT_TITLE_BLOCK_*.dwg" 1))
  (if legacy
    (progn
      (p2dwg-log logPath
        (strcat "LEGACY_TITLE_BLOCK_DUPLICATES|COUNT=" (itoa (length legacy))
          "|FILES=" (vl-princ-to-string legacy)))
      (prompt
        (strcat "
Legacy numbered title-block copies found: "
          (itoa (length legacy))
          ". They were not changed or deleted; see the batch log."))
    )
  )
  (if (not (findfile source))
    (p2dwg-raise "The project title block is missing from the extracted runner folder."))
  (if (null sourceScope)
    (p2dwg-raise "The project title-block scope record is missing or unreadable. Extract a fresh runner ZIP."))
  (cond
    ((findfile target)
      (setq existingScope (p2dwg-read-scope-lines scopeTarget))
      (if (or (null existingScope) (not (equal sourceScope existingScope)))
        (progn
          (p2dwg-log logPath "FAILED: EXISTING_SHARED_TITLE_BLOCK_SCOPE_MISMATCH")
          (p2dwg-raise
            "An existing PROJECT_TITLE_BLOCK.dwg has a missing or different project/discipline scope record. Nothing was overwritten; review the shared title block before rerunning."))
        (p2dwg-log logPath (strcat "SHARED_TITLE_BLOCK_REUSED|" target))
      )
    )
    (T
      (if (not (vl-file-copy source target))
        (p2dwg-raise "The shared project title block could not be copied. No page DWG was saved."))
      (if (not (vl-file-copy scopeSource scopeTarget))
        (progn
          (vl-file-delete target)
          (p2dwg-raise "The shared title-block scope record could not be copied. The new title-block copy was rolled back."))
      )
      (p2dwg-log logPath (strcat "SHARED_TITLE_BLOCK_CREATED|" target))
    )
  )
  target
)

(defun p2dwg-attach-title-block (path / document modelSpace oldRefPath referenceName
                                     sequence result)
  (if (not (findfile path))
    (p2dwg-raise "The project title block copy is missing. No page DWG was saved."))
  (setq document (vla-get-ActiveDocument (vlax-get-acad-object)))
  (setq modelSpace (vla-get-ModelSpace document))
  (setq oldRefPath (getvar "REFPATHTYPE"))
  (setvar "INSUNITS" 4)
  (setvar "REFPATHTYPE" 1)
  (setq referenceName "P2DWG_PROJECT_TITLE_BLOCK")
  (setq sequence 1)
  (while (tblsearch "BLOCK" referenceName)
    (setq sequence (1+ sequence))
    (setq referenceName (strcat "P2DWG_PROJECT_TITLE_BLOCK_" (itoa sequence))))
  (setq result
    (vl-catch-all-apply
      'vla-AttachExternalReference
      (list modelSpace path referenceName (vlax-3d-point '(0.0 0.0 0.0))
        1.0 1.0 1.0 0.0 :vlax-true)))
  (setvar "REFPATHTYPE" oldRefPath)
  (if (vl-catch-all-error-p result)
    (p2dwg-raise
      (strcat "The project title block XREF could not be attached: "
        (vl-catch-all-error-message result))))
  (if (null result)
    (p2dwg-raise "AutoCAD did not create the project title block XREF. No page DWG was saved."))
  T
)

(defun p2dwg-run-queue (queue logPath directory base scaleFactor titleBlockSource titleBlockScopeSource /
                          currentDoc settings entry baseline baselineBlocks owned job worker result
                           stopped workingPath priorDocPath pagePdfLayerBaseline ownedPdfLayers
                           pageResult message titleBlockOutput titleBlockAttached
                           pageScalePlan pageScaleFactor pageScaleMode sourceName sourceHash sourceId
                           jobId outputName allJobs outputCount workerResult workerReason workerErrorText
                           workerFailureMessage safeToContinue
                          failedCount reviewCount batchStatus)
  (setq allJobs queue)
  (setq currentDoc (vla-get-ActiveDocument (vlax-get-acad-object)))
  (setq settings (mapcar '(lambda (name) (cons name (getvar name)))
     '("FILEDIA" "CMDDIA" "CMDECHO" "OSMODE")))
  (setq baseline (p2dwg-layout-entities))
  (setq baselineBlocks (p2dwg-block-names))
  (setq owned nil)
   (setq ownedPdfLayers nil)
   (setq pagePdfLayerBaseline nil)
   (setq *p2dwg-created-working-paths* nil)
  (setq titleBlockOutput nil)
  (setq titleBlockAttached nil)
  (setq stopped nil)
  (setq *p2dwg-controller-active* T)
  (setq *p2dwg-batch-mode* T)
  (setq *p2dwg-batch-log-path* logPath)
  (setq *p2dwg-failure-message* nil)
  (setq *p2dwg-current-token* nil)
  (setq *p2dwg-current-page* nil)
  (setq *p2dwg-current-output* nil)
  (setq *p2dwg-stage* "BATCH_START")
  (setq result
    (vl-catch-all-apply
      '(lambda ()
         (p2dwg-log logPath "BATCH_STARTED|ISOLATED_PAGE_CONTEXTS|PDF_LAYERS_RESET_PER_PAGE")
         (p2dwg-log logPath
           (strcat "BATCH_EXPECTED_JOBS|count=" (itoa (length allJobs))))
        (while (and queue (not stopped))
          (setq job (car queue))
          (setq *p2dwg-current-token* (car job))
          (setq *p2dwg-current-page* (nth 1 job))
          (setq *p2dwg-current-output* (nth 5 job))
            (setq *p2dwg-failure-state* nil)
            (setq *p2dwg-failure-message* nil)
          (setq jobId (nth 6 job))
          (setq sourceId (nth 7 job))
          (setq sourceName (nth 9 job))
          (setq sourceHash (nth 10 job))
          (setq outputName (strcat (vl-filename-base (nth 5 job)) ".dwg"))
          (p2dwg-log logPath
            (strcat "JOB_START|jobId=" jobId "|sourceId=" sourceId
              "|sourceFile=" (nth 8 job) "|sourceName=" sourceName
              "|sourceSha256=" sourceHash "|page=" (itoa (nth 1 job))
              "|outputDwg=" outputName))
          (if (findfile (nth 5 job))
            (if (p2dwg-save-confirmed-p job)
              (if (member (p2dwg-page-state (car job) (nth 1 job))
                          '("COMPLETED" "NEEDS_REVIEW"))
                (p2dwg-log logPath
                  (strcat "SKIPPED_VERIFIED_OUTPUT|jobId=" jobId
                    "|sourceId=" sourceId "|sourceFile=" (nth 8 job)
                    "|sourceSha256=" sourceHash "|page=" (itoa (nth 1 job))
                    "|outputDwg=" outputName))
                (progn
                  ; A crash may happen after the verified SAVEAS log line but
                  ; before PAGE state is written. Preserve, don't overwrite,
                  ; and resume conservatively as a saved review output.
                  (p2dwg-set-page-state logPath (car job) (nth 1 job)
                    "NEEDS_REVIEW" (nth 5 job))
                  (p2dwg-log logPath
                    (strcat "RESUMED_VERIFIED_OUTPUT|jobId=" jobId
                      "|sourceId=" sourceId "|sourceFile=" (nth 8 job)
                      "|sourceSha256=" sourceHash "|page=" (itoa (nth 1 job))
                      "|outputDwg=" outputName))))
              (progn
                ; Never treat an unverified/stale DWG as a completed page and
                ; never overwrite it during resume.
                (p2dwg-set-page-state logPath (car job) (nth 1 job)
                  "FAILED" (nth 5 job))
                (p2dwg-log logPath
                  (strcat "JOB_FAILED|jobId=" jobId "|sourceId=" sourceId
                    "|sourceFile=" (nth 8 job) "|sourceSha256=" sourceHash
                    "|page=" (itoa (nth 1 job))
                    "|stage=OUTPUT_PREFLIGHT"
                    "|reason=OUTPUT_EXISTS_WITHOUT_MATCHING_SAVE_CONFIRMATION"
                    "|outputDwg=" outputName))))
            (progn
              (p2dwg-set-page-state logPath (car job) (nth 1 job)
                "RUNNING" (nth 5 job))
              (setq *p2dwg-stage* "WORKING_COPY")
              ; Detach from the last saved page BEFORE changing any of its objects.
              ; A fresh scratch filename avoids overwriting outputs or old scratch files.
              (setq workingPath (p2dwg-next-working-path directory base))
              (if (findfile workingPath)
                (p2dwg-raise "Working-copy path already exists. Nothing was overwritten."))
              (setq priorDocPath (vla-get-FullName currentDoc))
              (vla-SaveAs currentDoc workingPath)
              (setq *p2dwg-created-working-paths*
                (cons (strcase workingPath) *p2dwg-created-working-paths*))
              (p2dwg-log logPath (strcat "WORKING_COPY|" workingPath))
              ; A prior failed scratch drawing is no longer open after SaveAs.
              ; Remove only paths this controller created, never user files.
              (if (and priorDocPath
                       (/= (strcase priorDocPath) (strcase workingPath))
                       (member (strcase priorDocPath) *p2dwg-created-working-paths*))
                (if (vl-file-delete priorDocPath)
                  (progn
                    (p2dwg-untrack-working-copy priorDocPath)
                    (p2dwg-log logPath
                      (strcat "WORKING_COPY_REMOVED|PATH=" priorDocPath)))
                  (p2dwg-log logPath
                    (strcat "WORKING_COPY_RETAINED|PATH=" priorDocPath
                      "|REASON=DELETE_FAILED"))))
               ; Attach only after SaveAs places the working drawing beside the sidecar,
               ; so AutoCAD can store a relative XREF path for the final DWGs.
               (if (and titleBlockSource (not titleBlockAttached))
                 (progn
                   (setq *p2dwg-stage* "PROJECT_TITLE_BLOCK")
                    (setq titleBlockOutput
                      (p2dwg-copy-title-block titleBlockSource titleBlockScopeSource directory logPath))
                   (p2dwg-attach-title-block titleBlockOutput)
                   (setq titleBlockAttached T)
                   (setq baseline (p2dwg-layout-entities))
                   (setq baselineBlocks (p2dwg-block-names))
                   (setq owned nil)
                    (p2dwg-log logPath
                      (strcat "PROJECT_TITLE_BLOCK_ATTACHED|MODELSPACE|0,0,0|SCALE=1"
                        "|SHARED_XREF=PROJECT_TITLE_BLOCK.dwg"
                        "|REFERENCE=P2DWG_PROJECT_TITLE_BLOCK"))
                 )
               )
              (setq *p2dwg-stage* "CLEAR_PREVIOUS_PAGE")
              (p2dwg-clear-owned owned)
              (p2dwg-clear-owned-blocks baselineBlocks)
              (p2dwg-clear-owned-pdf-layers ownedPdfLayers)
              (if (p2dwg-owned-entities baseline)
                (p2dwg-raise "Working drawing is not clear. No next PDF page was imported."))
              (setq owned nil)
              (setq ownedPdfLayers nil)
              (setq pagePdfLayerBaseline (p2dwg-pdf-layer-names))
               (p2dwg-log logPath
                 (strcat "WORKING_DRAWING_RESET|beforeJob=" jobId
                  "|sourceId=" sourceId "|page=" (itoa (nth 1 job))
                  "|ownedEntities=0|priorPdfLayers=0"))
              (setq *p2dwg-stage* "HELPER_LOAD")
              (p2dwg-log logPath
                (strcat "WORKER_STARTED|JOB=" jobId "|SOURCE=" (nth 8 job)
                  "|PAGE=" (itoa (nth 1 job)) "|OUTPUT=" outputName))
              (load (nth 2 job))
              (setq worker (read (nth 3 job)))
              (setq pageScalePlan (p2dwg-page-scale-plan (car job) (nth 1 job)))
              (setq pageScaleFactor (if pageScalePlan (nth 2 pageScalePlan) scaleFactor))
              (setq pageScaleMode (if pageScalePlan (nth 3 pageScalePlan) "FIXED_SHEET_SIZE"))
              (if pageScalePlan
                (p2dwg-log logPath
                  (strcat "SCALE_PLAN|SOURCE_" (car job) ".pdf|" (itoa (nth 1 job))
                    "|METHOD=" pageScaleMode "|FACTOR=" (rtos pageScaleFactor 2 10)
                    "|PAGE_MM=" (rtos (nth 4 pageScalePlan) 2 3) "x"
                    (rtos (nth 5 pageScalePlan) 2 3)
                    "|TARGET_MM=" (rtos (nth 6 pageScalePlan) 2 3) "x"
                    (rtos (nth 7 pageScalePlan) 2 3)))
                (p2dwg-log logPath
                  (strcat "SCALE_PLAN|SOURCE_" (car job) ".pdf|" (itoa (nth 1 job))
                    "|METHOD=SCALE_FAILED|REASON=PDF_PAGE_SIZE_UNAVAILABLE")))
               (setq workerResult
                 (vl-catch-all-apply 'apply
                   (list worker
                     (list (nth 4 job) (nth 1 job) (nth 5 job)
                        pageScaleFactor pageScaleMode jobId sourceId
                        (nth 8 job) sourceName sourceHash workingPath
                        (if pageScalePlan (nth 4 pageScalePlan) 0.0)
                        (if pageScalePlan (nth 5 pageScalePlan) 0.0)
                        (if pageScalePlan (nth 6 pageScalePlan) 0.0)
                        (if pageScalePlan (nth 7 pageScalePlan) 0.0)))))
              ; p2dwg-raise sets the useful failure message before (exit)
              ; produces AutoCAD's generic "quit / exit abort" exception.
              (setq workerFailureMessage *p2dwg-failure-message*)
              (setq workerErrorText
                (if (vl-catch-all-error-p workerResult)
                  (vl-catch-all-error-message workerResult)
                  nil))
              (setq owned (p2dwg-owned-entities baseline))
               (setq ownedPdfLayers
                 (p2dwg-new-pdf-layer-names
                   (p2dwg-pdf-layer-names) pagePdfLayerBaseline))
               (p2dwg-log logPath
                 (strcat "PAGE_PDF_SOURCE_LAYERS|jobId=" jobId
                   "|count=" (itoa (length ownedPdfLayers))
                   "|names=" (vl-princ-to-string ownedPdfLayers)))
               (setq pageResult
                 (if (vl-catch-all-error-p workerResult)
                   nil
                   workerResult))
              (setq workerReason
                (cond
                  (workerFailureMessage workerFailureMessage)
                  ((vl-catch-all-error-p workerResult) workerErrorText)
                  (T nil)))
               (if (and pageResult
                        (findfile (nth 5 job))
                         (p2dwg-save-confirmed-p job))
                (progn
                  (if (= pageResult "NEEDS_REVIEW")
                    (progn
                      (p2dwg-set-page-state logPath (car job) (nth 1 job)
                        "NEEDS_REVIEW" (nth 5 job))
                      (p2dwg-log logPath
                        (strcat "JOB_SAVED_NEEDS_REVIEW|jobId=" jobId
                          "|sourceId=" sourceId "|sourceFile=" (nth 8 job)
                          "|sourceSha256=" sourceHash "|page=" (itoa (nth 1 job))
                          "|outputDwg=" outputName)))
                    (progn
                      (p2dwg-set-page-state logPath (car job) (nth 1 job)
                        "COMPLETED" (nth 5 job))
                      (p2dwg-log logPath
                        (strcat "JOB_COMPLETED|jobId=" jobId "|sourceId=" sourceId
                          "|sourceFile=" (nth 8 job) "|sourceSha256=" sourceHash
                          "|page=" (itoa (nth 1 job)) "|outputDwg=" outputName))))
                  ; This uniquely created scratch file is not a final page output.
                   (if (vl-file-delete workingPath)
                     (p2dwg-untrack-working-copy workingPath)
                     (p2dwg-log logPath
                       (strcat "WORKING_COPY_RETAINED|PATH=" workingPath
                         "|REASON=DELETE_FAILED")))
                )
                (progn
                   (if (null workerReason)
                     (setq workerReason
                       (cond
                         ((null pageResult) "PAGE_WORKER_RETURNED_NIL")
                         ((not (findfile (nth 5 job))) "OUTPUT_FILE_NOT_FOUND")
                         (T "SAVEAS_IDENTITY_CONFIRMATION_MISSING"))))
                   (setq *p2dwg-failure-state* "FAILED")
                   (setq *p2dwg-failure-message* workerReason)
                  (p2dwg-set-page-state logPath (car job) (nth 1 job)
                     "FAILED" (nth 5 job))
                   (p2dwg-log logPath
                     (strcat "JOB_FAILED|jobId=" jobId "|sourceId=" sourceId
                       "|sourceFile=" (nth 8 job) "|sourceSha256=" sourceHash
                       "|page=" (itoa (nth 1 job)) "|stage=" *p2dwg-stage*
                       "|reason=" workerReason "|outputDwg=" outputName))
                    (p2dwg-log logPath
                      (strcat "FAILED_WORKING_COPY_RETAINED|PATH=" workingPath
                        "|FINAL_OUTPUT=N|reason=" workerReason))
                    (setq safeToContinue
                      (and (or workerFailureMessage
                               (not (p2dwg-user-cancel-p workerErrorText)))
                       (p2dwg-cancel-active-commands)
                       (p2dwg-restore-settings settings)))
                   (if safeToContinue
                     (p2dwg-log logPath
                       (strcat "JOB_FAILURE_ISOLATED|jobId=" jobId
                         "|nextJobRequiresVerifiedReset=T"))
                     (progn
                       (setq stopped T)
                       (p2dwg-log logPath
                         (strcat "BATCH_STOPPED|" *p2dwg-stage*
                           "|reason=USER_CANCEL_OR_SAFE_RESET_FAILED"
                           "|jobId=" jobId))
                       (prompt
                         "\\nBatch stopped safely. No next page was imported; completed DWGs remain unchanged.")))
                )
              )
            )
          )
          (if (not stopped) (setq queue (cdr queue)))
          (setq *p2dwg-current-token* nil)
          (setq *p2dwg-current-page* nil)
          (setq *p2dwg-current-output* nil)
        )
        (if (not stopped)
          (progn
            (setq *p2dwg-stage* "OUTPUT_SET_VERIFICATION")
            (setq outputCount (p2dwg-verify-output-set allJobs logPath))
             (setq failedCount (p2dwg-count-page-state allJobs "FAILED"))
             (setq reviewCount (p2dwg-count-page-state allJobs "NEEDS_REVIEW"))
             (p2dwg-log logPath
               (strcat "BATCH_VERIFY|expected=" (itoa (length allJobs))
                 "|verifiedDwgs=" (itoa outputCount)
                 "|failed=" (itoa failedCount)
                 "|needsReview=" (itoa reviewCount)))
             (setq batchStatus
               (if (= outputCount (length allJobs)) "COMPLETE" "INCOMPLETE"))
             (p2dwg-log logPath
               (strcat "BATCH_FINISHED|STATUS=" batchStatus
                 "|EXPECTED_JOBS=" (itoa (length allJobs))
                 "|VERIFIED_DWGS=" (itoa outputCount)
                 "|FAILED=" (itoa failedCount)))
             (prompt
               (strcat "\\nBatch finished: " batchStatus ". Verified "
                 (itoa outputCount) " of " (itoa (length allJobs))
                 " separate page DWG(s). The last page stays open.")))
          (progn
            (setq *p2dwg-stage* "OUTPUT_SET_VERIFICATION")
            (setq outputCount (p2dwg-verify-output-set allJobs logPath))
            (setq failedCount (p2dwg-count-page-state allJobs "FAILED"))
            (setq reviewCount (p2dwg-count-page-state allJobs "NEEDS_REVIEW"))
            (p2dwg-log logPath
              (strcat "BATCH_VERIFY|expected=" (itoa (length allJobs))
                "|verifiedDwgs=" (itoa outputCount)
                "|failed=" (itoa failedCount)
                "|needsReview=" (itoa reviewCount)))
            (p2dwg-log logPath
              (strcat "BATCH_FINISHED|STATUS=INCOMPLETE"
                "|EXPECTED_JOBS=" (itoa (length allJobs))
                "|VERIFIED_DWGS=" (itoa outputCount)
                "|FAILED=" (itoa failedCount)))))
      )
      nil
    )
  )
   ; Cancel incomplete native commands before restoring the working environment.
   (if (not (p2dwg-cancel-active-commands))
     (vl-catch-all-apply 'p2dwg-log
       (list logPath "AUTOCAD_COMMAND_CANCEL_FAILED|CMDACTIVE_REMAINS=T")))
   (if (p2dwg-restore-settings settings)
     (vl-catch-all-apply 'p2dwg-log
       (list logPath "SYSTEM_VARIABLES_RESTORED"))
     (vl-catch-all-apply 'p2dwg-log
       (list logPath "SYSTEM_VARIABLE_RESTORATION_FAILED")))
  (setq *p2dwg-controller-active* nil)
  (setq *p2dwg-batch-mode* nil)
  (if (vl-catch-all-error-p result)
    (progn
      (if (and *p2dwg-current-token* *p2dwg-current-page*
                (not (member
                  (p2dwg-page-state *p2dwg-current-token* *p2dwg-current-page*)
                  '("COMPLETED" "NEEDS_REVIEW" "FAILED"))))
        (vl-catch-all-apply 'p2dwg-set-page-state
          (list logPath *p2dwg-current-token* *p2dwg-current-page*
             "FAILED"
            *p2dwg-current-output*)))
       (if (and *p2dwg-current-token* *p2dwg-current-page*)
         (vl-catch-all-apply 'p2dwg-log
           (list logPath
             (strcat "JOB_FAILED|jobId=" (if jobId jobId "UNKNOWN")
               "|sourceId=" (if sourceId sourceId "UNKNOWN")
               "|sourceFile=" (if (and job (nth 8 job)) (nth 8 job) "UNKNOWN")
               "|sourceSha256=" (if sourceHash sourceHash "UNKNOWN")
               "|page=" (itoa *p2dwg-current-page*)
               "|stage=" *p2dwg-stage*
               "|reason=" (p2dwg-error-message result)
                "|outputDwg=" (if outputName outputName "UNKNOWN")))))
      (setq message (strcat "BATCH_STOPPED|" *p2dwg-stage* "|"
        (p2dwg-error-message result)))
      (vl-catch-all-apply 'p2dwg-log (list logPath message))
       (prompt (strcat "\\n" message
         "\\nUnfinished working drawing stays open. Previously saved page DWGs were not modified."))
       (setq outputCount (p2dwg-verify-output-set allJobs logPath))
       (setq failedCount (p2dwg-count-page-state allJobs "FAILED"))
       (setq reviewCount (p2dwg-count-page-state allJobs "NEEDS_REVIEW"))
       (vl-catch-all-apply 'p2dwg-log
         (list logPath
           (strcat "BATCH_VERIFY|expected=" (itoa (length allJobs))
             "|verifiedDwgs=" (itoa outputCount)
             "|failed=" (itoa failedCount)
             "|needsReview=" (itoa reviewCount))))
       (vl-catch-all-apply 'p2dwg-log
         (list logPath
           (strcat "BATCH_FINISHED|STATUS=INCOMPLETE"
             "|EXPECTED_JOBS=" (itoa (length allJobs))
             "|VERIFIED_DWGS=" (itoa outputCount)
             "|FAILED=" (itoa failedCount))))))
  (princ)
)

(defun p2dwg-start (documentSpecs firstPdf / outputChoice scaleFactor directory
                        outputDirectory outputBase spec token sourcePath helperPath
                        page pageCount queue logPath titleBlockPath titleBlockScopePath entry
                        sourceFile sourceId sourceName sourceHash jobId)
  (if (and (boundp '*p2dwg-controller-active*) *p2dwg-controller-active*)
    (p2dwg-raise "A batch is already running in this working drawing."))
  (p2dwg-assert-blank)
  (setq directory (vl-filename-directory firstPdf))
  (if (not (findfile (strcat directory "/RUN_BATCH.lsp")))
    (p2dwg-raise "RUN_BATCH.lsp must remain in the extracted folder with the source PDFs."))
  (p2dwg-verify-batch-package directory (length documentSpecs) *p2dwg-runner-build-version*)
  (setq titleBlockPath nil)
  (if *p2dwg-project-title-block-enabled*
    (progn
      (setq titleBlockPath (strcat directory "/PROJECT_TITLE_BLOCK.dwg"))
      (setq titleBlockScopePath (strcat directory "/PROJECT_TITLE_BLOCK_SCOPE.txt"))
      (if (not (findfile titleBlockPath))
        (p2dwg-raise "This project runner is missing PROJECT_TITLE_BLOCK.dwg. Extract the complete fresh ZIP and retry."))
      (if (not (findfile titleBlockScopePath))
        (p2dwg-raise "This project runner is missing PROJECT_TITLE_BLOCK_SCOPE.txt. Extract the complete fresh ZIP and retry."))
    )
  )
  (setq outputChoice (getfiled "Choose a neutral output folder and base name"
    (strcat (getvar "DWGPREFIX") "drawing-batch.dwg") "dwg" 1))
  (if outputChoice
    (progn
       (setq scaleFactor 1.0)
      (setq outputDirectory (vl-filename-directory outputChoice))
      (setq outputBase (vl-filename-base outputChoice))
      (setq logPath (strcat outputDirectory "/" outputBase "_AUTOCAD_BATCH_PROGRESS.log"))
      ; Preflight every local input before saving or modifying the working drawing.
      (setq queue nil)
      (foreach spec documentSpecs
        (setq token (car spec))
         (setq sourceFile (cadr spec))
         (setq sourceId (nth 2 spec))
         (setq sourceName (nth 3 spec))
         (setq sourceHash (nth 4 spec))
         (setq pageCount (nth 5 spec))
         (setq sourcePath (strcat directory "/" sourceFile))
        (setq helperPath (strcat directory "/DOC_" token ".lsp"))
        (if (or (not (findfile sourcePath)) (not (findfile helperPath)))
          (p2dwg-raise (strcat "Missing local input/helper for SOURCE_" token ".pdf")))
        (setq page 1)
         (repeat pageCount
           (setq jobId (strcat "SOURCE_" token "_P" (p2dwg-pad page 3)))
          (setq queue (cons
            (list token page helperPath (strcat "p2dwg" token "-run-page")
              sourcePath
              (strcat outputDirectory "/" (nth (1- page) (nth 6 spec)))
              jobId sourceId sourceFile sourceName sourceHash)
            queue))
          (setq page (1+ page))
        )
      )
       (if (null queue)
         (p2dwg-raise "The selected batch contains no PDF pages to process."))
       (p2dwg-assert-unique-page-outputs queue)
        (setq *p2dwg-page-states* nil)
       (setq *p2dwg-confirmed-save-lines* nil)
       (p2dwg-load-page-states logPath)
       (p2dwg-log logPath
         (strcat "QUEUE_VERIFIED|jobs=" (itoa (length queue))
           "|uniqueOutputPaths=" (itoa (length queue))))
      (setq *p2dwg-batch-initializing* T)
      (foreach entry queue
        (cond
          ((= (p2dwg-page-state (car entry) (nth 1 entry)) "RUNNING")
            (p2dwg-set-page-state logPath (car entry) (nth 1 entry)
              "QUEUED" (nth 5 entry)))
          ((null (p2dwg-page-state (car entry) (nth 1 entry)))
          (p2dwg-set-page-state logPath (car entry) (nth 1 entry)
              "QUEUED" (nth 5 entry)))
        )
      )
      (setq *p2dwg-batch-initializing* nil)
      (p2dwg-write-page-progress logPath)
       (p2dwg-run-queue (reverse queue) logPath outputDirectory outputBase scaleFactor titleBlockPath titleBlockScopePath)
    )
    (prompt "\\nNo output selected. Batch canceled; drawing unchanged.")
  )
  (princ)
)

(defun c:PDF2DWGBATCH (/ firstPdf result)
  (setq *p2dwg-failure-message* nil)
  (setq result
    (vl-catch-all-apply
      '(lambda ()
        (p2dwg-assert-blank)
        (setq firstPdf (getfiled "Select SOURCE_01.pdf from the extracted batch folder" "" "pdf" 0))
        (if firstPdf
          (p2dwg-start '(${u}) firstPdf)))
      nil))
  (if (vl-catch-all-error-p result)
    (prompt (strcat "\\nBatch not started: " (p2dwg-error-message result))))
  (princ)
)
(princ "\\nLoaded PDF2DWGBATCH (single working drawing). Start only in a NEW unsaved blank DWT drawing.")
(princ)
`}const c2=[{field:"sourceFile",xdataIndex:1,global:"*p2dwg-source-alias*"},{field:"pageNumber",xdataIndex:2,global:"*p2dwg-source-page*"},{field:"jobId",xdataIndex:3,global:"*p2dwg-job-id*"},{field:"sourceId",xdataIndex:4,global:"*p2dwg-source-id*"},{field:"sourceSha256",xdataIndex:5,global:"*p2dwg-source-hash*"},{field:"sourceName",xdataIndex:6,global:"*p2dwg-source-name*"}];function d2(a,r){const s=String(a).padStart(2,"0"),o=`p2dwg${s}`,l=c2.map(({xdataIndex:u,global:g})=>`(= (cdr (nth ${u} app-data)) ${g})`).join(`
    `);return`
(defun ${o}-job-entity-matches (entity / data record app-data)
  (setq data (entget entity '("PIDPAGE")))
  (setq record (assoc -3 data))
  (setq app-data (if record (car (cdr record)) nil))
  (and app-data
    (= (car app-data) "PIDPAGE")
    ${l})
)

(defun ${o}-verify-job-entities (selection / index entity checked valid)
  (setq index 0 checked 0 valid T)
  (while (and selection (< index (sslength selection)) valid)
    (setq entity (ssname selection index))
    (if (entget entity)
      (progn
        (setq checked (1+ checked))
        (if (not (${o}-job-entity-matches entity))
          (setq valid nil))))
    (setq index (1+ index)))
  (and valid (> checked 0))
)

(defun ${o}-pdf-input (value)
  ; Do not feed arguments to AutoCAD if PDFIMPORT stopped or never started.
  (if (not (wcmatch (strcase (getvar "CMDNAMES")) "*PDFIMPORT*"))
    (p2dwg-raise "PDFIMPORT is no longer active; remaining inputs were not sent."))
  (command value)
)

(defun ${o}-run-page (pdfPath page outputPath scaleFactor scaleMode
                           jobId sourceId sourceFile sourceName sourceHash workingPath
                           pageWidthMm pageHeightMm targetWidthMm targetHeightMm /
                           currentDoc beforeEntity importedEntities
                           pipeConfirmed reviewConfirmed allEditableText oldOsMode
                           recoveryPath rollbackResult expectedFullName actualFullName
                           finalPageResult
                           identityResult saveConfirmationLine)
  (setq currentDoc (vla-get-ActiveDocument (vlax-get-acad-object)))
  (if (findfile outputPath)
    (p2dwg-raise "Output appeared after queueing. It will not be overwritten."))
  (setq *p2dwg-batch-directory* (vl-filename-directory pdfPath))
  (setq *p2dwg-entity-map-path*
    (strcat (vl-filename-directory outputPath) "/AUTOCAD_ENTITY_MAP.log"))
  (setq *p2dwg-geometry-scan-path*
    (strcat (vl-filename-directory outputPath) "/AUTOCAD_GEOMETRY_SCAN.log"))
  (setq *p2dwg-text-snapshot-path*
    (strcat (vl-filename-directory outputPath) "/"
      (vl-filename-base outputPath) "_LOCAL_TEXT_POSITION_SNAPSHOT.json"))
  (setq *p2dwg-source-alias* sourceFile)
  (setq *p2dwg-source-id* sourceId)
  (setq *p2dwg-source-name* sourceName)
  (setq *p2dwg-source-hash* (strcase sourceHash))
  (setq *p2dwg-job-id* jobId)
  (setq *p2dwg-source-page* page)
  (setq *p2dwg-scale-status* "UNVERIFIED")
  (setq *p2dwg-pipe-sequence* 0)
  (setvar "FILEDIA" 0)
  (setvar "CMDECHO" 1)
  (setq oldOsMode (getvar "OSMODE"))
  (setvar "OSMODE" 0)
  (setvar "TILEMODE" 1)
  (setq *p2dwg-stage* "APPROVED_STANDARDS")
  (${o}-apply-approved-cad-standards)
  (${o}-batch-log (strcat "MAPPING_PREFLIGHT|BLOCKS="
    (itoa (length *p2dwg-approved-symbols*)) "|TEXT_STYLES="
    (itoa (length *p2dwg-approved-text-styles*))
    "|TEXT_STYLE_SOURCE=" *p2dwg-approved-text-style-source*))
  (if (null *p2dwg-approved-symbols*)
    (progn
      (initget "Yes No")
      (if (/= (getkword "\\nNo compatible approved blocks are available. This run can only retain RAW PDF geometry. Continue a raw-only test? [Yes/No] <No>: ") "Yes")
        (p2dwg-raise "No approved blocks for this discipline/project. Approve compatible Legends Library symbols before a mapped CAD test."))))
  (setq *p2dwg-stage* "PDFIMPORT_START")
  (${o}-batch-log
    (strcat "PDFIMPORT_START|jobId=" jobId "|sourceId=" sourceId
      "|sourceFile=" sourceFile "|sourceSha256=" (strcase sourceHash)
      "|page=" (itoa page)))
  (${o}-batch-log
    (strcat "PDFIMPORT_SOURCE|jobId=" jobId "|sourceId=" sourceId
      "|sourceFile=" sourceFile "|sourceName=" sourceName
      "|sourceSha256=" (strcase sourceHash) "|page=" (itoa page)))
  (${o}-batch-log (strcat "IMPORT_STARTED|SOURCE_${s}.pdf|" (itoa page)))
  (prompt (strcat "\\nImporting PDF page " (itoa page) " of ${r}..."))
  (setq beforeEntity (entlast))
  (command "_.-PDFIMPORT")
  (setq *p2dwg-stage* "PDFIMPORT_FILE_OPTION")
  (${o}-pdf-input "_File")
  (setq *p2dwg-stage* "PDFIMPORT_PATH")
  (${o}-pdf-input pdfPath)
  (setq *p2dwg-stage* "PDFIMPORT_PAGE")
  (${o}-pdf-input (itoa page))
  (setq *p2dwg-stage* "PDFIMPORT_ORIGIN")
  (${o}-pdf-input '(0.0 0.0 0.0))
  (setq *p2dwg-stage* "PDFIMPORT_SCALE")
  ; Import in native PDF-inch units, then uniformly scale the complete page.
  (${o}-pdf-input 1.0)
  (setq *p2dwg-stage* "PDFIMPORT_ROTATION")
  (${o}-pdf-input 0.0)
  (if (wcmatch (strcase (getvar "CMDNAMES")) "*PDFIMPORT*")
    (p2dwg-raise "PDFIMPORT did not finish after rotation. No page was saved."))
  (setvar "OSMODE" oldOsMode)
  (setq importedEntities (${o}-collect-imported-entities beforeEntity))
  (if (null importedEntities)
    (p2dwg-raise "PDFIMPORT produced no usable drawing entities. PDF underlays or raster-only pages are not accepted as editable CAD."))
  (${o}-normalize-pdf-import-layers importedEntities)
  (${o}-standardize-imported-text importedEntities nil)
  (${o}-calibrate-import importedEntities scaleFactor scaleMode
    pageWidthMm pageHeightMm targetWidthMm targetHeightMm)
  (${o}-batch-log (strcat "IMPORT_COMPLETED|SOURCE_${s}.pdf|"
    (itoa page) "|ENTITIES=" (itoa (sslength importedEntities))))
  (${o}-batch-log
    (strcat "PDFIMPORT_DONE|jobId=" jobId "|sourceId=" sourceId
      "|sourceFile=" sourceFile "|sourceSha256=" (strcase sourceHash)
      "|page=" (itoa page) "|entities=" (itoa (sslength importedEntities))))
  (${o}-record-mapping importedEntities "RAW" nil nil)
  (setq *p2dwg-stage* "SCALE_APPLIED")
  (command "_.ZOOM" "_Extents")
  (setq *p2dwg-stage* "PRE_SAVE_REVIEW")
  (${o}-batch-log
    (strcat "CONFIDENTIALITY_REDACTION_DISABLED|jobId=" jobId
      "|SOURCE_DETAILS_RETAINED"))
  (prompt
    "\\nRunner will not delete source entities. Company/client details may remain; review before sharing.")
       (setq *p2dwg-stage* "APPROVED_BLOCK_REVIEW")
       (${o}-review-approved-blocks importedEntities)
        ; iComputerLink is a client signal linetype, not the approved output style.
        ; Map its imported line/circle geometry to f_Inst so it inherits the
        ; approved continuous signal appearance while preserving coordinates.
        (setq *p2dwg-stage* "AUTO_SOFTWARE_SIGNAL_LAYER_MAPPING")
        (${o}-auto-map-software-signal-lines importedEntities)
        ; Exact EDE identity plus connected geometry also works when PDFIMPORT
        ; discarded every meaningful source layer/linetype name.
        (setq *p2dwg-stage* "AUTO_EDE_TOPOLOGY_ROUTE_MAPPING")
        (${o}-auto-map-ede-routes importedEntities)
        ; Main process piping is continuous linework, not a block. Map only
        ; recognized ProcessLine or exact PDF_f_Pipe_Pri source linework after
        ; scale and symbol review. Generic PDF layers are not pipe identity.
        (setq *p2dwg-stage* "AUTO_PRIMARY_PIPE_LAYER_MAPPING")
        (${o}-auto-map-primary-pipe-lines importedEntities)
        ; Pipe Run tagging is a separate optional operation, not a required
        ; per-page layer-number prompt in the PDF conversion batch.
       (setq pipeConfirmed T)
       ; Geometry matching inserts only unique high-confidence block overlays.
       ; Unmatched source remains visible and is saved as NEEDS_REVIEW; the
       ; batch queue continues so later pages are not lost to a review prompt.
       (setq *p2dwg-stage* "AUTO_SYMBOL_REVIEW")
        (${o}-batch-log
          (strcat "GEOMETRY_SCAN_DONE|jobId=" jobId "|sourceId=" sourceId
            "|sourceFile=" sourceFile "|page=" (itoa page)))
       (setq reviewConfirmed nil)
       (prompt
         "\\nAutomatic block placement finished. Unmatched or unlinked items remain visible for review; this page will be saved NEEDS_REVIEW and the queue will continue.")
        ; Apply Legends text style after geometry review; only loose TEXT/MTEXT
        ; receive the approved general text layer. Attributes keep their owner.
        (setq *p2dwg-stage* "SAVE_STANDARDIZE_TEXT")
       (setq allEditableText (ssget "_X" '((0 . "TEXT,MTEXT,ATTRIB"))))
        (${o}-standardize-imported-text allEditableText T)
        (setq *p2dwg-stage* "SAVE_FINALIZE_SOURCE_LAYERS")
       (${o}-finalize-source-layer-states)
        ; Layer Continuous alone is insufficient when an entity still carries
        ; an explicit PDF_IMPORT linetype. Verify effective appearance per page.
        (setq *p2dwg-stage* "SAVE_VERIFY_PRIMARY_PIPE_CONTINUOUS")
        (${o}-verify-primary-pipe-continuous importedEntities)
        (setq *p2dwg-stage* "SAVE_VERIFY_ENTITY_IDENTITY")
        ; Stamp after all text/layer entmod passes so those edits cannot strip
        ; the source/page XData used by the save identity guard.
        (${o}-stamp-page importedEntities)
        (${o}-batch-log
          (strcat "PAGE_IDENTITY_STAMPED|jobId=" jobId
            "|sourceId=" sourceId "|page=" (itoa page)
            "|entities=" (itoa (sslength importedEntities))))
       (setq identityResult
          (vl-catch-all-apply
            '(lambda () (${o}-verify-job-entities importedEntities))
            nil))
       (if (or (vl-catch-all-error-p identityResult) (not identityResult))
         (progn
           (setq *p2dwg-failure-state* "FAILED")
           (p2dwg-raise
             (strcat "Imported entity identity does not match job " jobId
               ". The page was not saved under the requested output name."))))
        (setq *p2dwg-stage* "SAVE_VERIFY_SCALE")
        (if (/= (strcase *p2dwg-scale-status*) "VERIFIED")
         (p2dwg-raise "Final DWG save blocked because its automatic scale plan failed."))
        (setq *p2dwg-stage* "SAVE_OUTPUT_PREFLIGHT")
       (if (findfile outputPath)
         (p2dwg-raise "Output already exists. No DWG was overwritten."))
        (setq *p2dwg-stage* "SAVEAS_EXECUTE")
        (${o}-batch-log
          (strcat "SAVEAS_START|jobId=" jobId "|sourceId=" sourceId
            "|sourceFile=" sourceFile "|sourceSha256=" (strcase sourceHash)
            "|page=" (itoa page) "|outputDwg="
            (strcat (vl-filename-base outputPath) ".dwg")))
       (vla-SaveAs currentDoc outputPath)
        (setq *p2dwg-stage* "SAVEAS_VERIFY_IDENTITY")
       (setq identityResult
         (vl-catch-all-apply
           '(lambda ()
             (setq expectedFullName
               (strcase (vl-string-translate "/" (chr 92) outputPath)))
             (setq actualFullName
               (strcase (vl-string-translate "/" (chr 92)
                 (vla-get-FullName currentDoc))))
             (and (findfile outputPath)
               (= expectedFullName actualFullName)
               (${o}-verify-job-entities importedEntities)))
           nil))
       (if (or (vl-catch-all-error-p identityResult) (not identityResult))
         (progn
           (setq *p2dwg-failure-state* "FAILED")
           (setq *p2dwg-failure-message*
             (strcat "Saved drawing identity check failed for " jobId))
           (setq recoveryPath
             (p2dwg-next-working-path
               (vl-filename-directory outputPath)
               (strcat (vl-filename-base outputPath) "_identity_failed")))
           (setq rollbackResult
             (vl-catch-all-apply 'vla-SaveAs (list currentDoc recoveryPath)))
           (if (not (vl-catch-all-error-p rollbackResult))
             (if (findfile outputPath)
               (if (vl-file-delete outputPath)
                 (${o}-batch-log
                   (strcat "IDENTITY_ROLLBACK|jobId=" jobId "|OUTPUT_REMOVED"))
                 (${o}-batch-log
                   (strcat "IDENTITY_ROLLBACK_FAILED|jobId=" jobId
                     "|OUTPUT_RETAINED_AS_FAILED")))
             (${o}-batch-log
               (strcat "IDENTITY_ROLLBACK_FAILED|jobId=" jobId
                 "|RECOVERY=" recoveryPath)))
            (p2dwg-raise *p2dwg-failure-message*))))
        (setq *p2dwg-stage* "SAVEAS_CONFIRMATION")
        (setq saveConfirmationLine
          (strcat "SAVEAS_CONFIRMED|jobId=" jobId "|sourceId=" sourceId
            "|sourceFile=" sourceFile "|sourceSha256=" (strcase sourceHash)
            "|page=" (itoa page) "|outputDwg="
            (strcat (vl-filename-base outputPath) ".dwg")))
        (${o}-batch-log saveConfirmationLine)
        (p2dwg-add-save-confirmation saveConfirmationLine)
         (${o}-batch-log
           (strcat "DWG_REOPEN_VERIFICATION_PENDING|jobId=" jobId
             "|sourceId=" sourceId "|page=" (itoa page)
             "|outputDwg=" (strcat (vl-filename-base outputPath) ".dwg")
             "|reason=Windows_AutoCAD_reopen_check_not_run"))
       (${o}-batch-log
         (strcat "SAVED|jobId=" jobId "|sourceId=" sourceId
           "|sourceFile=" sourceFile "|sourceName=" sourceName
           "|sourceSha256=" (strcase sourceHash)
           "|SOURCE_${s}.pdf|" (itoa page) "|" outputPath
           "|SCALE=" *p2dwg-scale-status* "|"
           (rtos *p2dwg-effective-scale* 2 8)
           "|REVIEW=" (if reviewConfirmed "PASS" "NEEDS_REVIEW")))
        (setq finalPageResult (if reviewConfirmed T "NEEDS_REVIEW"))
        (setq *p2dwg-stage* "SAVEAS_RETURN")
       (prompt (strcat "\\nSaved native DWG: " outputPath))
        finalPageResult
)

(defun c:PDF2DWG${s} (/ pdfPath runnerPath result)
  (setq pdfPath (getfiled "Select SOURCE_${s}.pdf from the extracted runner folder" "" "pdf" 0))
  (if pdfPath
    (progn
      (setq runnerPath (strcat (vl-filename-directory pdfPath) "/RUN_BATCH.lsp"))
      (if (findfile runnerPath)
        (progn
          (load runnerPath)
          (setq *p2dwg-failure-message* nil)
          (setq result (vl-catch-all-apply 'p2dwg-start
            (list '((${a} ${r})) pdfPath)))
          (if (vl-catch-all-error-p result)
            (prompt (strcat "\\nBatch not started: " (p2dwg-error-message result))))
        )
        (prompt "\\nMissing RUN_BATCH.lsp. Extract the complete kit into one folder.")
      )
    )
  )
  (princ)
)
(princ "\\nLoaded PDF2DWG${s} (single working drawing page worker).")
(princ)
`}function u2(a){return`
(defun ${a}-route-record-target (record / kind)
  (setq kind (strcase (nth 2 record)))
  (cond
    ((wcmatch kind "*PIPE RUN*,*PIPELINE*,*PROCESS LINE*") "f_Pipe_Pri")
    ((wcmatch kind "*SOFTWARE SIGNAL*,*CONTROL SIGNAL*,*SIGNAL LINE*") "f_Inst")
    (T nil)))

(defun ${a}-route-straight-points (entity / result start end length data)
  (setq data (entget entity))
  (if (and data (${a}-pdf-source-layer-p (cdr (assoc 8 data)))
           (member (cdr (assoc 0 data)) '("LINE" "LWPOLYLINE" "POLYLINE"))
           (${a}-primary-pipe-linear-entity-p data))
    (progn
      (setq result (vl-catch-all-apply
        '(lambda ()
          (setq start (vlax-curve-getStartPoint entity) end (vlax-curve-getEndPoint entity)
            length (vlax-curve-getDistAtParam entity (vlax-curve-getEndParam entity)))
          (if (and (>= length 6.0) (equal (distance start end) length 0.000001))
            (list start end) nil)) nil))
      (if (vl-catch-all-error-p result) nil result))
    nil))

(defun ${a}-route-collinear-p (left right / a b cross denom)
  (setq a (mapcar '- (cadr left) (car left)) b (mapcar '- (cadr right) (car right))
    cross (- (* (car a) (cadr b)) (* (cadr a) (car b)))
    denom (* (distance (car left) (cadr left)) (distance (car right) (cadr right))))
  (and (> denom 0.000001) (< (/ (abs cross) denom) 0.00001)))

(defun ${a}-route-connected-chain (seed records / queue seen entity points endpoint neighbors candidate)
  (setq queue (list seed) seen nil)
  (while (and queue (< (length seen) 512))
    (setq entity (car queue) queue (cdr queue))
    (if (not (member entity seen))
      (progn
        (setq seen (cons entity seen) points (cdr (assoc entity records)))
        (foreach endpoint points
          (setq neighbors nil)
          (foreach candidate records
            (if (and (/= (car candidate) entity)
                     (${a}-pdf-source-layer-p (cdr (assoc 8 (entget (car candidate)))))
                     (or (equal endpoint (cadr candidate) 0.01)
                         (equal endpoint (caddr candidate) 0.01)))
              (setq neighbors (cons candidate neighbors))))
          ; Degree > 2 is a branch, not proof that every connected segment has
          ; the same engineering identity. Never cross a symbol-sized gap.
          (if (and (= (length neighbors) 1)
                   (${a}-route-collinear-p points (cdar neighbors))
                   (not (member (caar neighbors) seen)))
            (setq queue (cons (caar neighbors) queue)))))))
  (if queue nil seen))

(defun ${a}-auto-map-ede-routes
       (selection / records labels index entity data points record tag target matches position height
                    candidate closest result gap best best-gap second-gap seed chain changed geometry updated verified)
  (if (/= (strcase (if *p2dwg-scale-status* *p2dwg-scale-status* "")) "VERIFIED")
    (p2dwg-raise "EDE route matching requires SCALE_VERIFIED."))
  (setq records nil labels nil index 0 changed 0)
  (while (< index (sslength selection))
    (setq entity (ssname selection index) data (entget entity))
    (if data
      (cond
        ((member (cdr (assoc 0 data)) '("TEXT" "MTEXT"))
          (setq labels (cons entity labels)))
        ((setq points (${a}-route-straight-points entity))
          (setq records (cons (cons entity points) records)))))
    (setq index (1+ index)))
  (foreach record *p2dwg-ede-records*
    (setq target (${a}-route-record-target record) tag (strcase (vl-string-trim " " (nth 1 record))))
    (if (and target (/= tag "") (= (nth 3 record) *p2dwg-source-page*)
             (not (member tag *p2dwg-conflicting-tags*)))
      (progn
        (setq matches nil)
        (foreach entity labels
          (if (= (strcase (vl-string-trim " " (${a}-text-content entity))) tag)
            (setq matches (cons entity matches))))
        (setq seed nil)
        (if (= (length matches) 1)
          (progn
            (setq entity (car matches) data (entget entity)
              position (trans (cdr (assoc 10 data)) entity 0)
              height (if (assoc 40 data) (cdr (assoc 40 data)) 1.0)
              best nil best-gap 1e99 second-gap 1e99)
            (foreach candidate records
              (if (${a}-pdf-source-layer-p (cdr (assoc 8 (entget (car candidate)))))
                (progn
                  (setq result (vl-catch-all-apply 'vlax-curve-getClosestPointTo (list (car candidate) position)))
                  (if (not (vl-catch-all-error-p result))
                    (progn
                      (setq gap (distance position result))
                      (if (< gap best-gap)
                        (setq second-gap best-gap best-gap gap best (car candidate))
                        (if (< gap second-gap) (setq second-gap gap))))))))
            (if (and best (<= best-gap (max 2.0 (* height 1.5)))
                     (>= (- second-gap best-gap) (max 0.5 (* height 0.5))))
              (setq seed best))))
        (setq chain (if seed (${a}-route-connected-chain seed records) nil))
        (if chain
          (progn
            (if (not (tblsearch "LAYER" target))
              (p2dwg-raise (strcat "The exact approved route layer is unavailable: " target)))
            (foreach entity chain
              (setq data (entget entity) geometry (${a}-primary-pipe-geometry-data data)
                updated (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data)
                updated (${a}-put-group 8 target updated)
                updated (${a}-put-group 62 256 updated)
                updated (${a}-put-group 6 "BYLAYER" updated)
                updated (${a}-put-group 370 -1 updated))
              (if (not (and (entmod updated) (entupd entity)))
                (p2dwg-raise "A topology-confirmed route could not receive its approved ByLayer properties."))
              (setq verified (entget entity))
              (if (not (and (equal geometry (${a}-primary-pipe-geometry-data verified) 1e-8)
                            (= (cdr (assoc 8 verified)) target)
                            (= (cdr (assoc 62 verified)) 256)
                            (= (cdr (assoc 6 verified)) "BYLAYER")
                            (= (cdr (assoc 370 verified)) -1)))
                (p2dwg-raise "EDE route geometry/properties verification failed. No final page was saved."))
              (setq changed (1+ changed)))
            (${a}-batch-log (strcat "EDE_ROUTE_MAPPING|CONFIRMED|StableID=" (car record)
              "|LAYER=" target "|SEGMENTS=" (itoa (length chain))
              "|EVIDENCE=UNIQUE_EXACT_EDE_LABEL_AND_CONNECTED_GEOMETRY"
              "|SOURCE_LAYER_COLOR=IGNORED|GEOMETRY=UNCHANGED|GAPS_BRANCHES=NOT_GUESSED")))
          (${a}-batch-log (strcat "EDE_ROUTE_MAPPING|NEEDS_REVIEW|StableID=" (car record)
            "|REASON=NO_UNIQUE_LABEL_OR_UNAMBIGUOUS_CONNECTED_ROUTE|SOURCE_RETAINED"))))))
  changed)
`}const qp="f_Pipe_Pri",_v=240,p2="f_Inst",f2=115;function h2(a){return[]}function g2(a,r=[]){return`
(defun ${a}-pdf-source-layer-p (name / normalized index)
  (setq normalized (if name (strcase name) "")
        index 4)
  (and
    (>= (strlen normalized) 5)
    (= (substr normalized 1 3) "PDF")
    (/= (substr normalized 1 9) "PDF_DONE_")
    (progn
      (while (and (<= index (strlen normalized))
                  (wcmatch (substr normalized index 1) "#"))
        (setq index (1+ index)))
      (and (<= index (strlen normalized))
           (= (substr normalized index 1) "_")))
  )
)

(defun ${a}-primary-process-pipe-source-layer-p (name / normalized)
  (setq normalized (if name (strcase name) ""))
  (and
    (${a}-pdf-source-layer-p name)
    (or
      (wcmatch normalized "*PROCESSLINE*")
      (wcmatch normalized "*PROCESS LINE*")
      (wcmatch normalized "*PROCESS_LINE*")
      (wcmatch normalized "*PROCESS-LINE*"))
    (not
      (wcmatch normalized
        "*UTILITY*,*CAPILLARY*,*ELECTRIC*,*SIGNAL*,*INSTRUMENT*,*INLINE*,*VALVE*,*BORDER*,*TITLE*")))
)

(defun ${a}-primary-pipe-exact-source-layer-p (name / normalized index)
  (setq normalized (if name (strcase name) "") index 4)
  (if (and (>= (strlen normalized) 5) (= (substr normalized 1 3) "PDF"))
    (progn
      (while (and (<= index (strlen normalized))
                  (wcmatch (substr normalized index 1) "#"))
        (setq index (1+ index)))
      (and (<= index (strlen normalized))
           (= (substr normalized index 1) "_")
           (${a}-pdf-source-layer-p name)
           (= (substr normalized (1+ index)) "F_PIPE_PRI")))
    nil)
)

(defun ${a}-primary-pipe-linear-entity-p (data / entity-type flags)
  (setq entity-type (strcase (if (assoc 0 data) (cdr (assoc 0 data)) ""))
        flags (if (assoc 70 data) (cdr (assoc 70 data)) 0))
  (and
    (member entity-type '("LINE" "LWPOLYLINE" "POLYLINE" "ARC"))
    (not
      (and
        (member entity-type '("LWPOLYLINE" "POLYLINE"))
        (/= 0 (logand flags 1))))
    (not
      (and (= entity-type "POLYLINE")
           (/= 0 (logand flags 88))))
  )
)

(defun ${a}-primary-pipe-geometry-data (data)
  (vl-remove-if
    '(lambda (pair) (member (car pair) '(5 6 8 62 370 420 430 -3)))
    data)
)

(defun ${a}-software-signal-linetype-p (data source-layer / entity-linetype layer-record layer-linetype)
  (setq entity-linetype (if (assoc 6 data) (cdr (assoc 6 data)) nil)
        layer-record (tblsearch "LAYER" source-layer)
        layer-linetype (if (assoc 6 layer-record) (cdr (assoc 6 layer-record)) nil))
  (or
    (and entity-linetype
         (wcmatch (strcase entity-linetype) "*ICOMPUTERLINK*"))
    (and layer-linetype
         (wcmatch (strcase layer-linetype) "*ICOMPUTERLINK*")))
)

(defun ${a}-software-signal-geometry-data (data)
  (vl-remove-if
    '(lambda (pair) (member (car pair) '(5 6 8 62 370 420 430 -3)))
    data)
)

(defun ${a}-auto-map-software-signal-lines
       (selection / index entity data source-layer entity-type candidates mapped skipped
                   target-layer updated verified geometry-before geometry-after)
  (setq target-layer "${p2}")
  (if (/= (strcase (if *p2dwg-scale-status* *p2dwg-scale-status* "")) "VERIFIED")
    (p2dwg-raise "Software signal mapping stopped because page scale is not SCALE_VERIFIED."))
  (if (not (tblsearch "LAYER" target-layer))
    (p2dwg-raise "The approved f_Inst layer is unavailable; software signal geometry was not changed."))
  (setq index 0 candidates 0 mapped 0 skipped 0)
  (while (< index (sslength selection))
    (setq entity (ssname selection index)
          data (entget entity)
          source-layer (if (assoc 8 data) (cdr (assoc 8 data)) "")
          entity-type (strcase (if (assoc 0 data) (cdr (assoc 0 data)) "")))
    (if (and
          (${a}-pdf-source-layer-p source-layer)
          (${a}-software-signal-linetype-p data source-layer))
      (if (member entity-type '("LINE" "LWPOLYLINE" "POLYLINE" "ARC" "CIRCLE"))
        (progn
          (setq candidates (1+ candidates)
                geometry-before (${a}-software-signal-geometry-data data)
                updated (vl-remove-if
                  '(lambda (pair) (member (car pair) '(420 430)))
                  data))
          (setq updated (${a}-put-group 8 target-layer updated))
          (setq updated (${a}-put-group 62 256 updated))
          (setq updated (${a}-put-group 6 "BYLAYER" updated))
          (setq updated (${a}-put-group 370 -1 updated))
          (if (not (entmod updated))
            (p2dwg-raise "A recognized software signal entity could not be assigned to f_Inst."))
          (entupd entity)
          (setq verified (entget entity)
                geometry-after (${a}-software-signal-geometry-data verified)
                entity-type (strcase (if (assoc 0 verified) (cdr (assoc 0 verified)) "")))
          (if (and
                (= (strcase (cdr (assoc 8 verified))) (strcase target-layer))
                (= (if (assoc 62 verified) (cdr (assoc 62 verified)) 256) 256)
                (= (strcase (if (assoc 6 verified) (cdr (assoc 6 verified)) "")) "BYLAYER")
                (= (if (assoc 370 verified) (cdr (assoc 370 verified)) -1) -1)
                (member entity-type '("LINE" "LWPOLYLINE" "POLYLINE" "ARC" "CIRCLE"))
                (equal geometry-before geometry-after 1e-8))
            (setq mapped (1+ mapped))
            (p2dwg-raise "Software signal mapping changed geometry or failed its ByLayer verification."))
        )
        (setq skipped (1+ skipped)))
    )
    (setq index (1+ index)))
  (if (> mapped 0)
    (${a}-batch-log
      (strcat "SOFTWARE_SIGNAL_MAPPING|STATUS=CONFIRMED|LAYER=" target-layer
        "|COLOR=${f2}|SOURCE_LINETYPE=iComputerLink"
        "|CANDIDATES=" (itoa candidates) "|MAPPED=" (itoa mapped)
        "|NONLINEAR_SKIPPED=" (itoa skipped)
        "|ENTITY_COLOR=BYLAYER|LINETYPE=BYLAYER|TARGET_LINETYPE=CONTINUOUS"
        "|LINEWEIGHT=BYLAYER|GEOMETRY=UNCHANGED"))
    (${a}-batch-log
      (strcat "SOFTWARE_SIGNAL_MAPPING|STATUS=NO_MATCH|LAYER=" target-layer
        "|CANDIDATES=0|SOURCE_LINETYPE=iComputerLink_NOT_FOUND"
        "|GENERIC_PDF_GEOMETRY_LEFT_VISIBLE")))
  mapped
)

(defun ${a}-auto-map-primary-pipe-lines
       (selection / index entity data source-layer entity-type candidates mapped skipped target-layer
                   updated verified geometry-before geometry-after)
  (setq target-layer "${qp}")
  (if (/= (strcase (if *p2dwg-scale-status* *p2dwg-scale-status* "")) "VERIFIED")
    (p2dwg-raise "Primary pipe mapping stopped because page scale is not SCALE_VERIFIED."))
  (if (not (tblsearch "LAYER" target-layer))
    (p2dwg-raise "The approved f_Pipe_Pri layer is unavailable; primary pipe geometry was not changed."))
  (setq index 0 candidates 0 mapped 0 skipped 0)
  (while (< index (sslength selection))
    (setq entity (ssname selection index)
          data (entget entity)
          source-layer (if (assoc 8 data) (cdr (assoc 8 data)) ""))
    ; A PDF layer that explicitly retains the exact approved pipe-layer name
    ; is strong linework evidence. Generic PDF layers and symbol entities never
    ; qualify; source linetype/color are still not copied to the target.
    (if (or (${a}-primary-process-pipe-source-layer-p source-layer)
            (${a}-primary-pipe-exact-source-layer-p source-layer))
      (if (${a}-primary-pipe-linear-entity-p data)
        (progn
          (setq candidates (1+ candidates)
                geometry-before (${a}-primary-pipe-geometry-data data)
                updated (vl-remove-if
                  '(lambda (pair) (member (car pair) '(420 430)))
                  data))
          (setq updated (${a}-put-group 8 target-layer updated))
          (setq updated (${a}-put-group 62 256 updated))
          (setq updated (${a}-put-group 6 "BYLAYER" updated))
          (setq updated (${a}-put-group 370 -1 updated))
          (if (not (entmod updated))
            (p2dwg-raise "A verified process-line entity could not be assigned to f_Pipe_Pri."))
          (entupd entity)
          (setq verified (entget entity)
                geometry-after (${a}-primary-pipe-geometry-data verified)
                entity-type (strcase (if (assoc 0 verified) (cdr (assoc 0 verified)) "")))
          (if (and
                (= (strcase (cdr (assoc 8 verified))) (strcase target-layer))
                (= (if (assoc 62 verified) (cdr (assoc 62 verified)) 256) 256)
                (= (strcase (if (assoc 6 verified) (cdr (assoc 6 verified)) "")) "BYLAYER")
                (= (if (assoc 370 verified) (cdr (assoc 370 verified)) -1) -1)
                (member entity-type '("LINE" "LWPOLYLINE" "POLYLINE" "ARC"))
                (equal geometry-before geometry-after 1e-8))
            (setq mapped (1+ mapped))
            (p2dwg-raise "Primary pipe mapping changed geometry or failed its ByLayer verification."))
        )
        (setq skipped (1+ skipped)))
    )
    (setq index (1+ index)))
  (if (> mapped 0)
    (${a}-batch-log
      (strcat "PRIMARY_PIPE_MAPPING|STATUS=CONFIRMED|LAYER=" target-layer "|COLOR=${_v}"
        "|CANDIDATES=" (itoa candidates) "|MAPPED=" (itoa mapped)
        "|NONLINEAR_SKIPPED=" (itoa skipped)
        "|IDENTITY=PROCESSLINE_LAYER_OR_EXACT_PDF_F_PIPE_PRI_SUFFIX"
        "|ENTITY_COLOR=BYLAYER|LINETYPE=BYLAYER|TARGET_LINETYPE=CONTINUOUS"
        "|LINEWEIGHT=BYLAYER|GEOMETRY=UNCHANGED"))
    (${a}-batch-log
      (strcat "PRIMARY_PIPE_MAPPING|STATUS=NO_MATCH|LAYER=" target-layer
        "|CANDIDATES=0|REASON=NO_EXPLICIT_PROCESSLINE_SOURCE_LAYER"
        "|GENERIC_PDF_GEOMETRY_LEFT_VISIBLE")))
  mapped
)

(defun ${a}-verify-primary-pipe-continuous
       (selection / target spec candidate index entity data source-layer layer-data updated
                    geometry-before verified mapped unresolved)
  (setq target "${qp}" spec nil mapped 0 unresolved 0 index 0)
  (if (/= (strcase (if *p2dwg-scale-status* *p2dwg-scale-status* "")) "VERIFIED")
    (p2dwg-raise "Primary pipe continuity verification requires SCALE_VERIFIED."))
  (foreach candidate *p2dwg-approved-layers*
    (if (= (strcase (car candidate)) (strcase target)) (setq spec candidate)))
  (if (or (null spec)
          (not (${a}-set-layer-standard target (nth 1 spec) (nth 2 spec) "CONTINUOUS")))
    (p2dwg-raise "The approved primary pipe layer could not be set to Continuous. Final page save was blocked."))
  (setq layer-data (tblsearch "LAYER" target))
  (if (/= (strcase (cdr (assoc 6 layer-data))) "CONTINUOUS")
    (p2dwg-raise "Primary pipe layer still has a non-continuous linetype. Final page save was blocked."))
  (while (< index (sslength selection))
    (setq entity (ssname selection index) data (entget entity)
      source-layer (if (assoc 8 data) (cdr (assoc 8 data)) ""))
    (if (${a}-primary-pipe-linear-entity-p data)
      (cond
        ((= (strcase source-layer) (strcase target))
          (setq geometry-before (${a}-primary-pipe-geometry-data data)
            updated (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data)
            updated (${a}-put-group 62 256 updated)
            updated (${a}-put-group 6 "BYLAYER" updated)
            updated (${a}-put-group 370 -1 updated))
          (if (not (entmod updated))
            (p2dwg-raise "A primary pipe entity retained an explicit PDF appearance override. Final page save was blocked."))
          (entupd entity)
          (setq verified (entget entity))
          (if (not (and (= (strcase (cdr (assoc 8 verified))) (strcase target))
                        (= (cdr (assoc 62 verified)) 256)
                        (= (strcase (cdr (assoc 6 verified))) "BYLAYER")
                        (= (cdr (assoc 370 verified)) -1)
                        (not (assoc 420 verified)) (not (assoc 430 verified))
                        (equal geometry-before (${a}-primary-pipe-geometry-data verified) 1e-8)))
            (p2dwg-raise "Primary pipe effective appearance or geometry verification failed. Final page save was blocked."))
          (setq mapped (1+ mapped)))
        ((or (${a}-primary-process-pipe-source-layer-p source-layer)
             (${a}-primary-pipe-exact-source-layer-p source-layer))
          (setq unresolved (1+ unresolved)))))
    (setq index (1+ index)))
  (if (> unresolved 0)
    (p2dwg-raise (strcat "Known process piping remained on its PDF source layer: "
      (itoa unresolved) " entity(s). Final page save was blocked.")))
  (if (> mapped 0)
    (${a}-batch-log (strcat "PRIMARY_PIPE_CONTINUITY_VERIFIED|LAYER=" target
      "|ENTITIES=" (itoa mapped) "|TARGET_LINETYPE=CONTINUOUS"
      "|ENTITY_LINETYPE=BYLAYER|PDF_IMPORT_OVERRIDES=0|GEOMETRY=UNCHANGED"))
    (${a}-batch-log
      "PRIMARY_PIPE_CONTINUITY_NO_MATCH|RECOGNIZED_ENTITIES=0|GENERIC_SOURCE_REMAINS_FOR_REVIEW"))
  T
)

(defun ${a}-pdf-layer-sources (selection / index entity data name result)
  (setq index 0 result nil)
  (while (< index (sslength selection))
    (setq entity (ssname selection index)
          data (entget entity)
          name (if (assoc 8 data) (cdr (assoc 8 data)) ""))
    (if (and (${a}-pdf-source-layer-p name)
             (not (member (strcase name) (mapcar 'strcase result))))
      (setq result (cons name result)))
    (setq index (1+ index)))
  (reverse result)
)

(defun ${a}-make-imported-hatches-transparent (selection / index entity data updated changed)
  (setq index 0 changed 0)
  (while (< index (sslength selection))
    (setq entity (ssname selection index)
          data (entget entity))
    (if (= (strcase (if (assoc 0 data) (cdr (assoc 0 data)) "")) "HATCH")
      (progn
        ; PDFIMPORT may represent opaque masks as solid HATCHes. Keep the
        ; imported entity and its layer/color; change only its fill visibility.
        (setq updated (${a}-put-group 440 33554432 data))
        (if (not (entmod updated))
          (p2dwg-raise "Could not make a PDF-imported HATCH fill transparent."))
        (entupd entity)
        (setq changed (1+ changed))))
    (setq index (1+ index)))
  (${a}-batch-log
    (strcat "PDF_IMPORTED_HATCHES_TRANSPARENT|COUNT=" (itoa changed)))
  changed
)

(defun ${a}-normalize-pdf-import-layers (selection / sources source)
  (${a}-make-imported-hatches-transparent selection)
  (setq sources (${a}-pdf-layer-sources selection))
  (foreach source sources
    (${a}-batch-log
      (strcat "PDF_SOURCE_LAYER_PRESERVED|" source "|" source
        "|MODE=UNCHANGED_UNTIL_GEOMETRY_MATCH|LAYER_COLOR=UNCHANGED")))
  (${a}-batch-log
    (strcat "PDF_LAYER_NORMALIZATION_SKIPPED|COUNT=" (itoa (length sources))
      "|REASON=SOURCE_LAYER_IS_NOT_SYMBOL_IDENTITY"))
  (prompt
    (strcat "\\nPDF source layers and colors preserved: "
      (itoa (length sources))
      " PDF-prefixed layer(s); symbol mapping still requires a geometry match."))
  T
)
${u2(a)}
`}const Ky=25.4/72,m2=1e-6,y2=1e3,gn={width:841,height:594};function b2(a,r){if(!Number.isFinite(a.width)||!Number.isFinite(a.height)||a.width<1||a.height<1||a.width>1e5||a.height>1e5)return null;const s=a.width*Ky,o=a.height*Ky,l=gn.width/(a.width/72),u=gn.height/(a.height/72),g=Math.min(l,u);return!Number.isFinite(g)||g<m2||g>y2?null:{scaleFactor:g,method:"FIXED_SHEET_SIZE",pageWidthMm:s,pageHeightMm:o,targetWidthMm:gn.width,targetHeightMm:gn.height}}function v2(a,r){const s=(p,b=0,v=0)=>({valid:!1,reason:p,outputWidthMm:b,outputHeightMm:v});if(!Number.isFinite(r.scaleFactor)||r.scaleFactor<=0)return s("INVALID_SCALE_FACTOR");const o=a.width/72*r.scaleFactor,l=a.height/72*r.scaleFactor;if(!Number.isFinite(o)||!Number.isFinite(l)||o<=0||l<=0)return s("INVALID_SCALED_PAGE_EXTENTS",o,l);const u=gn.width,g=gn.height,f=.005;if(o>u*(1+f)||l>g*(1+f))return s("SCALED_PAGE_EXCEEDS_FIXED_SHEET",o,l);const m=Math.abs(o-u)/u<=f,y=Math.abs(l-g)/g<=f;return!m&&!y?s("SCALED_PAGE_DOES_NOT_REACH_SHEET_EDGE",o,l):r.targetWidthMm!==u||r.targetHeightMm!==g?s("PLAN_TARGET_DOES_NOT_MATCH_FIXED_SHEET",o,l):{valid:!0,reason:"FIXED_SHEET_FIT_VERIFIED",outputWidthMm:o,outputHeightMm:l}}const E2=["RAW","CANDIDATE","MATCHED","CONFIRMED","UNMATCHED","NEEDS_REVIEW"];function w2(a){return`
(defun ${a}-supported-geometry-type-p (entity-type)
  (member entity-type '("LINE" "ARC" "CIRCLE" "LWPOLYLINE" "POLYLINE" "ELLIPSE" "SPLINE"))
)

(defun ${a}-polyline-vertex-data (entity / vertex data result)
  (setq vertex (entnext entity) result nil)
  (while (and vertex (setq data (entget vertex))
              (/= (strcase (cdr (assoc 0 data))) "SEQEND"))
    (if (= (strcase (cdr (assoc 0 data))) "VERTEX")
      (setq result
        (append result
          (list
            (${a}-geometry-properties data)
          )
        )
      )
    )
    (setq vertex (entnext vertex))
  )
  result
)

(defun ${a}-source-selection-p (selection imported / index entity data valid)
  (setq index 0 valid T)
  (while (and valid (< index (sslength selection)))
    (setq entity (ssname selection index) data (entget entity))
    (if (or (null data) (not (ssmemb entity imported))
            (/= 0 (logand 4 (cdr (assoc 70 (tblsearch "LAYER" (cdr (assoc 8 data))))))))
      (setq valid nil))
    (setq index (1+ index)))
  valid)

(defun ${a}-geometry-value-p (value / valid component)
  (cond
    ((numberp value) T)
    ((and (listp value) value)
      (progn
        (setq valid T)
        (foreach component value
          (if (not (numberp component)) (setq valid nil)))
        valid))
    (T nil))
)

(defun ${a}-geometry-properties (data / result pair)
  (setq result nil)
  (foreach pair data
    (if (and
          (member (car pair) '(10 11 12 13 30 31 39 40 41 42 43 44 45 46 47 48 49
                               50 51 70 71 72 73 74 90 91 92 93 94 95 96 97 98 99
                               210 220 230))
          (${a}-geometry-value-p (cdr pair)))
      (setq result (append result (list pair))))
  )
  result
)

(defun ${a}-normalized-geometry (entity data bounds / entity-type properties)
  (setq entity-type (strcase (cdr (assoc 0 data))))
  (setq properties (${a}-geometry-properties data))
  (list
    (cons "schema" "CAD_GEOMETRY_V1")
    (cons "handle" (cdr (assoc 5 data)))
    (cons "type" entity-type)
    (cons "bounds" bounds)
    (cons "properties" properties)
    (cons "closed"
      (if (member entity-type '("LWPOLYLINE" "POLYLINE"))
        (= 1 (logand 1 (if (assoc 70 data) (cdr (assoc 70 data)) 0)))
        (= entity-type "CIRCLE")))
    (cons "polylineVertices"
      (if (= entity-type "POLYLINE")
        (${a}-polyline-vertex-data entity)
        nil))
  )
)

(defun ${a}-geometry-span (bounds)
  (if bounds
    (max (- (nth 2 bounds) (nth 0 bounds))
         (- (nth 3 bounds) (nth 1 bounds)))
    0.0)
)

(defun ${a}-geometry-box-gap (left right / dx dy)
  (setq dx (max 0.0 (- (nth 0 right) (nth 2 left)) (- (nth 0 left) (nth 2 right))))
  (setq dy (max 0.0 (- (nth 1 right) (nth 3 left)) (- (nth 1 left) (nth 3 right))))
  (sqrt (+ (* dx dx) (* dy dy)))
)

(defun ${a}-record-carrier-p (record seed-span page-span / entity-type span)
  (setq entity-type (nth 2 record))
  (setq span (${a}-geometry-span (nth 3 record)))
  (and
    (member entity-type '("LINE" "LWPOLYLINE" "POLYLINE"))
    (> span (max (* seed-span 2.5) (* page-span 0.025)))
  )
)

(defun ${a}-union-record-bounds (records / record bounds result)
  (setq result nil)
  (foreach record records
    (setq bounds (nth 3 record))
    (if bounds
      (if result
        (setq result
          (list
            (min (nth 0 result) (nth 0 bounds))
            (min (nth 1 result) (nth 1 bounds))
            (max (nth 2 result) (nth 2 bounds))
            (max (nth 3 result) (nth 3 bounds))
          )
        )
        (setq result bounds)
      )
    )
  )
  result
)

(defun ${a}-record-cloud-points (record / entity-type properties start-angle end-angle sweep steps
                                      index angle center radius vertices pair closed result major ratio
                                      vertex-list vertex-data bulge invalid)
  (setq entity-type (nth 2 record) properties (nth 4 record))
  (cond
    ((= entity-type "LINE")
      (if (and (assoc 10 properties) (assoc 11 properties))
        (list (cdr (assoc 10 properties)) (cdr (assoc 11 properties))) nil))
    ((member entity-type '("CIRCLE" "ARC"))
      (setq center (cdr (assoc 10 properties)) radius (cdr (assoc 40 properties)))
      (if (and center (numberp radius) (> radius 0.0))
        (progn
          (setq start-angle
            (if (= entity-type "ARC")
              (* pi (/ (if (assoc 50 properties) (cdr (assoc 50 properties)) 0.0) 180.0)) 0.0))
          (setq end-angle
            (if (= entity-type "ARC")
              (* pi (/ (if (assoc 51 properties) (cdr (assoc 51 properties)) 360.0) 180.0))
              (* pi 2.0)))
          (setq sweep (- end-angle start-angle))
          (while (<= sweep 0.0) (setq sweep (+ sweep (* pi 2.0))))
          (setq steps (max 12 (min 48 (fix (+ 0.5 (/ sweep (/ pi 12.0)))))))
          (setq index 0 result nil)
          (while (<= index steps)
            (setq angle (+ start-angle (* sweep (/ (float index) steps))))
            (setq result
              (cons
                (list (+ (car center) (* radius (cos angle)))
                      (+ (cadr center) (* radius (sin angle))))
                result))
            (setq index (1+ index)))
          (reverse result))
        nil))
    ((= entity-type "ELLIPSE")
      (setq center (cdr (assoc 10 properties))
            major (cdr (assoc 11 properties))
            ratio (cdr (assoc 40 properties)))
      (if (and center major (numberp ratio) (> ratio 0.0))
        (progn
          (setq start-angle (if (assoc 41 properties) (cdr (assoc 41 properties)) 0.0)
                end-angle (if (assoc 42 properties) (cdr (assoc 42 properties)) (* pi 2.0))
                sweep (- end-angle start-angle))
          (while (<= sweep 0.0) (setq sweep (+ sweep (* pi 2.0))))
          (setq steps (max 12 (min 48 (fix (+ 0.5 (/ sweep (/ pi 12.0))))))
                index 0 result nil)
          (while (<= index steps)
            (setq angle (+ start-angle (* sweep (/ (float index) steps))))
            (setq result
              (cons
                (list
                  (+ (car center) (* (car major) (cos angle))
                    (* -1.0 (cadr major) ratio (sin angle)))
                  (+ (cadr center) (* (cadr major) (cos angle))
                    (* (car major) ratio (sin angle))))
                result))
            (setq index (1+ index)))
          (reverse result))
        nil))
    ((= entity-type "LWPOLYLINE")
      (if (vl-some
            '(lambda (entry)
              (and (= (car entry) 42) (numberp (cdr entry))
                   (> (abs (cdr entry)) 0.000001)))
            properties)
        nil
        (progn
          (setq vertices nil)
          (foreach pair properties
            (if (= (car pair) 10)
              (if (and (listp (cdr pair)) (>= (length (cdr pair)) 2))
                (setq vertices
                  (append vertices
                    (list (list (cadr pair) (caddr pair)))))))
          (setq closed
            (= 1 (logand 1
              (if (assoc 70 properties) (cdr (assoc 70 properties)) 0))))
          (if (and closed vertices)
            (setq vertices (append vertices (list (car vertices)))))
          (if (>= (length vertices) 2) vertices nil)))))
    ((= entity-type "POLYLINE")
      (setq vertex-list (cdr (assoc "polylineVertices" (nth 5 record)))
            vertices nil invalid nil)
      (foreach vertex-data vertex-list
        (setq bulge (cdr (assoc 42 vertex-data)))
        (if (and (numberp bulge) (> (abs bulge) 0.000001))
          (setq invalid T))
        (setq pair (cdr (assoc 10 vertex-data)))
        (if (and pair (listp pair) (>= (length pair) 2))
          (setq vertices (append vertices (list (list (car pair) (cadr pair))))))
      )
      (setq closed
        (= 1 (logand 1
          (if (assoc 70 properties) (cdr (assoc 70 properties)) 0))))
      (if (and closed vertices)
        (setq vertices (append vertices (list (car vertices)))))
      (if (and (not invalid) (>= (length vertices) 2)) vertices nil))
    (T nil))
)

(defun ${a}-candidate-cloud-points (records / record points result valid)
  (setq result nil valid T)
  (foreach record records
    (setq points (${a}-record-cloud-points record))
    (if (or (null points) (< (length points) 2))
      (setq valid nil)
      (setq result (append result points))))
  (if (and valid (>= (length result) 2)) result nil)
)

(defun ${a}-normalize-cloud (points / sampled total index point center-x center-y
                                         sum-square rms normalized target-index)
  (if (not (listp points))
    nil
    (progn
      (setq sampled points)
      (if (> (length sampled) 24)
        (progn
          (setq total (length sampled) sampled nil index 0)
          (while (< index 24)
            (setq target-index (fix (/ (* index (1- total)) 23.0)))
            (setq sampled (append sampled (list (nth target-index points))))
            (setq index (1+ index))))
      )
      (if (< (length sampled) 2)
        nil
        (progn
          (setq center-x 0.0 center-y 0.0)
          (foreach point sampled
            (setq center-x (+ center-x (car point)))
            (setq center-y (+ center-y (cadr point))))
          (setq center-x (/ center-x (length sampled)))
          (setq center-y (/ center-y (length sampled)))
          (setq sum-square 0.0)
          (foreach point sampled
            (setq sum-square
              (+ sum-square
                (expt (- (car point) center-x) 2.0)
                (expt (- (cadr point) center-y) 2.0))))
          (setq rms (sqrt (/ sum-square (length sampled))))
          (if (<= rms 0.000000001)
            nil
            (progn
              (setq normalized nil)
              (foreach point sampled
                (setq normalized
                  (cons
                    (list (/ (- (car point) center-x) rms)
                          (/ (- (cadr point) center-y) rms))
                    normalized)))
              (reverse normalized)))))
    )
  )
)

(defun ${a}-rotate-cloud (points degrees / radians cosine sine point result)
  (setq radians (* pi (/ degrees 180.0)) cosine (cos radians) sine (sin radians) result nil)
  (foreach point points
    (setq result
      (cons
        (list (- (* cosine (car point)) (* sine (cadr point)))
              (+ (* sine (car point)) (* cosine (cadr point))))
        result)))
  (reverse result)
)

(defun ${a}-nearest-mse (from to / point other best distance-value sum)
  (setq sum 0.0)
  (foreach point from
    (setq best nil)
    (foreach other to
      (setq distance-value
        (+ (expt (- (car point) (car other)) 2.0)
           (expt (- (cadr point) (cadr other)) 2.0)))
      (if (or (null best) (< distance-value best))
        (setq best distance-value)))
    (setq sum (+ sum (if best best 0.0))))
  (/ sum (max 1 (length from)))
)

(defun ${a}-cloud-residual (source reference / degrees rotated residual best best-degrees
                                 fine-degree fine-end)
  (setq degrees 0 best nil best-degrees 0)
  (while (< degrees 360)
    (setq rotated (${a}-rotate-cloud reference degrees))
    (setq residual
      (sqrt
        (/ (+ (${a}-nearest-mse source rotated)
              (${a}-nearest-mse rotated source))
           2.0)))
    (if (or (null best) (< residual best))
      (setq best residual best-degrees degrees))
    (setq degrees (+ degrees 15)))
  (setq fine-degree (- best-degrees 8) fine-end (+ best-degrees 8))
  (while (<= fine-degree fine-end)
    (setq rotated (${a}-rotate-cloud reference fine-degree))
    (setq residual
      (sqrt
        (/ (+ (${a}-nearest-mse source rotated)
              (${a}-nearest-mse rotated source))
           2.0)))
    (if (or (null best) (< residual best))
      (setq best residual best-degrees fine-degree))
    (setq fine-degree (+ fine-degree 2)))
  (list best best-degrees)
)

(defun ${a}-candidate-classes (records / record type paths curves)
  (setq paths 0 curves 0)
  (foreach record records
    (setq type (nth 2 record))
    (if (member type '("LINE" "LWPOLYLINE" "POLYLINE" "SPLINE"))
      (setq paths (1+ paths))
      (if (member type '("ARC" "CIRCLE" "ELLIPSE"))
        (setq curves (1+ curves))))
  )
  (list paths curves)
)

(defun ${a}-class-similarity (left right / left-path left-curve right-path right-curve
                                   overlap union)
  ; Compare normalized primitive composition as well as the point cloud.
  ; This is invariant to PDF layer names, colors, and drawing scale.
  (setq left-path (max 0 (car left))
        left-curve (max 0 (cadr left))
        right-path (max 0 (car right))
        right-curve (max 0 (cadr right))
        overlap (+ (min left-path right-path) (min left-curve right-curve))
        union (+ (max left-path right-path) (max left-curve right-curve)))
  (if (> union 0) (/ overlap union) 0.0)
)

(defun ${a}-aspect-similarity (candidate-bounds block-aspect / width height ratio)
  (setq width (- (nth 2 candidate-bounds) (nth 0 candidate-bounds))
        height (- (nth 3 candidate-bounds) (nth 1 candidate-bounds)))
  (if (or (<= width 0.000001) (<= height 0.000001) (not (numberp block-aspect))
          (<= block-aspect 0.0))
    0.0
    (progn
      (setq ratio (max (/ width height) (/ height width)))
      (/ (min ratio block-aspect) (max ratio block-aspect))))
)

(defun ${a}-rank-auto-symbols (records bounds source-cloud /
                                    symbol block-cloud classes residual score aspect
                                    ranked symbol-classes block-aspect class-score)
  (setq ranked nil classes (${a}-candidate-classes records))
  (foreach symbol *p2dwg-approved-symbols*
    (setq block-cloud (nth 7 symbol)
          symbol-classes (nth 8 symbol)
          block-aspect (nth 9 symbol)
          aspect (${a}-aspect-similarity bounds block-aspect))
    (setq class-score
      (if symbol-classes
        (${a}-class-similarity classes
          (list (cdr (assoc "PATH" symbol-classes))
                (cdr (assoc "CURVE" symbol-classes))))
        0.0))
    (if (and (listp block-cloud) (>= (length block-cloud) 2)
             symbol-classes (numberp block-aspect)
             (>= aspect 0.90)
             (tblsearch "LAYER" (nth 3 symbol)))
      (progn
        (setq residual (${a}-cloud-residual source-cloud block-cloud))
        (setq score
          (+ (* 0.90 (exp (* -2.5 (car residual))))
             (* 0.04 class-score)
             (* 0.06 aspect)))
        (setq ranked
          (cons (list score (cadr residual) (car residual) symbol) ranked))))
  )
  (vl-sort ranked '(lambda (left right) (> (car left) (car right))))
)

(defun ${a}-oriented-bounds-size (bounds rotation-degrees / center-x center-y angle
                                       corners point dx dy x y min-x min-y max-x max-y)
  (setq center-x (/ (+ (nth 0 bounds) (nth 2 bounds)) 2.0)
        center-y (/ (+ (nth 1 bounds) (nth 3 bounds)) 2.0)
        angle (* -1.0 pi (/ rotation-degrees 180.0))
        corners
          (list (list (nth 0 bounds) (nth 1 bounds))
                (list (nth 0 bounds) (nth 3 bounds))
                (list (nth 2 bounds) (nth 1 bounds))
                (list (nth 2 bounds) (nth 3 bounds)))
        min-x nil min-y nil max-x nil max-y nil)
  (foreach point corners
    (setq dx (- (car point) center-x)
          dy (- (cadr point) center-y)
          x (+ center-x (- (* dx (cos angle)) (* dy (sin angle))))
          y (+ center-y (+ (* dx (sin angle)) (* dy (cos angle)))))
    (if (null min-x)
      (setq min-x x max-x x min-y y max-y y)
      (setq min-x (min min-x x) max-x (max max-x x)
            min-y (min min-y y) max-y (max max-y y))))
  (list (- max-x min-x) (- max-y min-y))
)

(defun ${a}-approved-text-height-match (height / style expected)
  (setq style nil)
  (foreach expected *p2dwg-approved-text-styles*
    (if (and (null style)
             (numberp (cadr expected))
             (> (cadr expected) 0.000001)
             (<= (/ (abs (- height (cadr expected))) (cadr expected)) 0.05))
      (setq style (car expected)))
  )
  style
)

(defun ${a}-fixed-text-height-count (/ count style)
  (setq count 0)
  (foreach style *p2dwg-approved-text-styles*
    (if (and (numberp (cadr style)) (> (cadr style) 0.000001))
      (setq count (1+ count))))
  count
)

(defun ${a}-validate-imported-text-heights (imported / index entity data entity-type height
                                                          text-count matching-count matched-style)
  (setq index 0 text-count 0 matching-count 0)
  (while (< index (sslength imported))
    (setq entity (ssname imported index)
          data (entget entity)
          entity-type (strcase (if (assoc 0 data) (cdr (assoc 0 data)) "")))
    (if (member entity-type '("TEXT" "MTEXT" "ATTRIB" "ATTDEF"))
      (progn
        (setq height (if (assoc 40 data) (cdr (assoc 40 data)) 0.0))
        (if (and (numberp height) (> height 0.000001))
          (progn
            (setq text-count (1+ text-count)
                  matched-style (${a}-approved-text-height-match height))
            (if matched-style (setq matching-count (1+ matching-count))))))
    )
    (setq index (1+ index)))
  (list text-count matching-count)
)

(defun ${a}-validate-reference-sizes (imported / candidate records bounds source-cloud
                                             source-selection source-layers ranked best second
                                             score-gap symbol category expected-width expected-height
                                             oriented width height width-error height-error
                                             error-percent checked skipped text-results text-count
                                             text-matches fixed-text-count verified-references
                                             symbol-name instrument-reference valve-reference)
  ; Sheet size is the scale primary. Candidate identity is normalized and
  ; independent of source layer/color; known symbols and fixed text heights
  ; are independent checks before placement is released.
  (if (/= (strcase *p2dwg-scale-status*) "APPLIED")
    (p2dwg-raise
      "Block matching stopped because the fixed-sheet scale was not applied successfully."))
  (setq checked 0 skipped 0 verified-references 0)
  (foreach candidate *p2dwg-auto-candidates*
    (setq records (cadr candidate)
          bounds (caddr candidate)
          source-cloud (${a}-normalize-cloud (${a}-candidate-cloud-points records))
          source-selection (ssadd))
    (foreach record records
      (if (and (nth 0 record) (entget (nth 0 record)))
        (ssadd (nth 0 record) source-selection)))
    (setq source-layers
      (if (> (sslength source-selection) 0)
        (${a}-auto-selection-source-layers source-selection) nil))
    (setq ranked
      (if (and source-cloud bounds source-layers)
        (${a}-rank-auto-symbols records bounds source-cloud) nil))
    (setq best (car ranked) second (cadr ranked)
          symbol (if best (nth 3 best) nil)
          category (if symbol (strcase (car symbol)) "")
          symbol-name (if symbol (strcase (cadr symbol)) "")
          instrument-reference (wcmatch category "*INSTR*")
          valve-reference
            (or (wcmatch category "*VALVE*")
                (and (wcmatch category "*INLINE*")
                     (wcmatch symbol-name "*VALVE*,*VLV*"))))
    (if (and symbol
             (or instrument-reference valve-reference)
             (>= (car best) 0.85))
      (progn
        (setq score-gap (if second (- (car best) (car second)) 1.0))
        (if (and (>= (car best) 0.90) (<= (nth 2 best) 0.04)
                 (>= (${a}-aspect-similarity bounds (nth 9 symbol)) 0.90)
                 (>= score-gap 0.04))
          (progn
            (setq expected-width (if instrument-reference 12.0 6.0)
                  expected-height (if instrument-reference 12.0 3.0)
                  oriented (${a}-oriented-bounds-size bounds (cadr best))
                  width (max (car oriented) (cadr oriented))
                  height (min (car oriented) (cadr oriented))
                  width-error (/ (abs (- width expected-width)) expected-width)
                  height-error (/ (abs (- height expected-height)) expected-height)
                  error-percent (* 100.0 (max width-error height-error)))
            (${a}-batch-log
              (strcat "SCALE_REFERENCE_SIZE|CATEGORY=" category
                "|MEASURED_MM=" (rtos width 2 4) "x" (rtos height 2 4)
                "|EXPECTED_MM=" (rtos expected-width 2 4) "x" (rtos expected-height 2 4)
                "|ERROR_PERCENT=" (rtos error-percent 2 4)
                "|TOLERANCE_PERCENT=5.0"))
            (if (> error-percent 5.0)
              (progn
                (setq *p2dwg-scale-status* "FAILED")
                (${a}-batch-log
                  (strcat "SCALE_FAILED|" *p2dwg-source-alias* "|"
                    (itoa *p2dwg-source-page*) "|CATEGORY=" category
                    "|REASON=REFERENCE_SIZE_CONFLICTS_WITH_FIXED_SHEET"
                    "|MEASURED_MM=" (rtos width 2 4) "x" (rtos height 2 4)
                    "|EXPECTED_MM=" (rtos expected-width 2 4) "x" (rtos expected-height 2 4)
                    "|ERROR_PERCENT=" (rtos error-percent 2 4)))
                (p2dwg-raise
                  "A confidently matched instrument/valve conflicts with the fixed sheet scale. Block placement and DWG save were stopped."))
              (setq checked (1+ checked)
                    verified-references (1+ verified-references))))
          (progn
            (setq skipped (1+ skipped))
            (${a}-batch-log
              (strcat "SCALE_REFERENCE_CROSSCHECK_SKIPPED|CATEGORY=" category
                "|REASON=REFERENCE_MATCH_NOT_UNIQUE"
                "|SCORE=" (rtos (car best) 2 5)
                "|SCORE_GAP=" (rtos score-gap 2 5)))))
      )
    )
  )
  (setq text-results (${a}-validate-imported-text-heights imported)
        text-count (car text-results)
        text-matches (cadr text-results)
        fixed-text-count (${a}-fixed-text-height-count))
  (cond
    ((and (> text-count 0) (> fixed-text-count 0)
          (= text-matches 0))
      (setq *p2dwg-scale-status* "FAILED")
      (${a}-batch-log
        (strcat "SCALE_FAILED|" *p2dwg-source-alias* "|"
          (itoa *p2dwg-source-page*)
          "|REASON=APPROVED_TEXT_HEIGHT_REFERENCE_MISMATCH"
          "|TEXT_ENTITIES=" (itoa text-count)
          "|MATCHED_APPROVED_HEIGHTS=" (itoa text-matches)
          "|FIXED_APPROVED_HEIGHTS=" (itoa fixed-text-count)
          "|REQUIRED_MATCHES=1|TOLERANCE_PERCENT=5.0"))
      (p2dwg-raise
        "Scale verification failed: imported text heights conflict with the approved fixed-height standards. No block placement or page save was attempted."))
    ((and (> text-count 0) (> text-matches 0))
      (setq verified-references (+ verified-references text-matches))
      (${a}-batch-log
        (strcat "SCALE_TEXT_HEIGHT_CROSSCHECK|TEXT_ENTITIES=" (itoa text-count)
          "|MATCHED_APPROVED_HEIGHTS=" (itoa text-matches)
          "|TOLERANCE_PERCENT=5.0")))
    (T
      (${a}-batch-log
        (strcat "SCALE_TEXT_HEIGHT_CROSSCHECK_SKIPPED|TEXT_ENTITIES="
          (itoa text-count)
          "|REASON="
          (if (= fixed-text-count 0)
            "NO_APPROVED_TEXT_HEIGHT_STANDARDS"
            "NO_IMPORTED_TEXT")))))
  (if (= verified-references 0)
    (${a}-batch-log
      (strcat "SCALE_REFERENCE_VALIDATION_SKIPPED|" *p2dwg-source-alias* "|"
        (itoa *p2dwg-source-page*)
        "|REASON=NO_INDEPENDENT_REFERENCE_FOUND|TITLE_BLOCK_XREF_CHECK=PASS")))
  (${a}-batch-log
    (strcat "SCALE_REFERENCE_CROSSCHECK_SUMMARY|" *p2dwg-source-alias* "|"
      (itoa *p2dwg-source-page*) "|SHEET_PRIMARY=841x594|TITLE_BLOCK_XREF_VERIFIED=TRUE"
      "|VERIFIED=" (itoa checked) "|SKIPPED=" (itoa skipped)
      "|TEXT_ENTITIES=" (itoa text-count)
      "|APPROVED_TEXT_HEIGHT_MATCHES=" (itoa text-matches)
      "|TOLERANCE_PERCENT=5.0"))
  (setq *p2dwg-scale-status* "VERIFIED")
  (${a}-batch-log
    (strcat "SCALE_VERIFIED|" *p2dwg-source-alias* "|"
      (itoa *p2dwg-source-page*)
      "|METHOD=TITLE_BLOCK_XREF_FRAME_PRIMARY_WITH_OPTIONAL_REFERENCE_CHECKS"
      "|SHEET_PRIMARY=841x594"
      "|SYMBOL_REFERENCE_MATCHES=" (itoa checked)
      "|APPROVED_TEXT_HEIGHT_MATCHES=" (itoa text-matches)))
  T
)

(defun ${a}-handle-overlap-p (records used-handles)
  (vl-some
    '(lambda (record) (member (nth 1 record) used-handles))
    records)
)

(defun ${a}-auto-place-candidates (document imported / candidates candidate candidate-id records
                                        bounds source-cloud source-selection source-layers source-layer ranked
                                        best second score-gap symbol rotation center block-path block-reference
                                        item result record placed-count review-count used-handles handles output-layer)
  (setq placed-count 0 review-count 0 used-handles nil)
  (setq candidates
    (vl-sort *p2dwg-auto-candidates*
      '(lambda (left right) (> (length (cadr left)) (length (cadr right))))))
  (foreach candidate candidates
    (setq candidate-id (car candidate)
          records (cadr candidate)
          bounds (caddr candidate)
          source-cloud (${a}-normalize-cloud (${a}-candidate-cloud-points records))
          source-selection (ssadd)
          handles nil)
    (foreach record records
      (if (and (nth 0 record) (ssmemb (nth 0 record) imported))
        (progn
          (ssadd (nth 0 record) source-selection)
          (setq handles (cons (nth 1 record) handles))))
    )
    (setq source-layers
      (if (> (sslength source-selection) 0)
        (${a}-auto-selection-source-layers source-selection) nil))
    (setq source-layer
      (if source-layers source-layers nil))
    (setq ranked
      (if (and source-cloud bounds source-layer
               (not (${a}-handle-overlap-p records used-handles)))
        (${a}-rank-auto-symbols records bounds source-cloud) nil))
    (setq best (car ranked) second (cadr ranked))
    (setq score-gap (if (and best second) (- (car best) (car second)) 1.0))
    (if (and best
             (>= (car best) 0.90)
             (<= (nth 2 best) 0.04)
             (>= (${a}-aspect-similarity bounds (nth 9 (nth 3 best))) 0.90)
             (>= score-gap 0.04))
      (progn
        (setq symbol (nth 3 best)
              rotation (* pi (/ (cadr best) 180.0))
              center (${a}-bounds-center bounds)
              block-path (strcat *p2dwg-batch-directory* "\\\\" (nth 2 symbol))
              item (strcat "AUTO-" candidate-id)
              output-layer (nth 3 symbol))
        (if (and (findfile block-path) (> (sslength source-selection) 0))
          (setq block-reference
            (${a}-insert-approved-block document block-path center bounds rotation
              output-layer (cadr symbol) (nth 5 symbol) (nth 6 symbol)))
          (setq block-reference nil))
        (if block-reference
          (progn
            ; This is a provisional overlay. Source remains visible until EDE
            ; identity and text/attribute associations are independently checked.
            (setq result
              (vl-catch-all-apply
                'vl-cmdf (list "_.DRAWORDER" block-reference "" "_F")))
            (if (vl-catch-all-error-p result)
              (progn
                (vl-catch-all-apply 'vla-Delete
                  (list (vlax-ename->vla-object block-reference)))
                (setq block-reference nil))))
        )
        (if block-reference
          (if (not
                (${a}-archive-auto-matched-source
                  source-selection candidate-id (car symbol) block-reference
                  (nth 5 symbol) output-layer rotation))
            (progn
              (vl-catch-all-apply 'vla-Delete
                (list (vlax-ename->vla-object block-reference)))
              (setq block-reference nil)))
        )
        (if block-reference
          (progn
            (${a}-tag-page-entity block-reference)
            (${a}-tag-review-entity block-reference
              "CONFIRMED_GEOMETRY_BLOCK" item (car symbol) (cadr symbol))
            (${a}-record-mapping
              (ssadd block-reference) "CONFIRMED" item (nth 5 symbol))
            (setq used-handles (append used-handles (reverse handles)))
            (setq placed-count (1+ placed-count))
            (${a}-batch-log
              (strcat "AUTO_BLOCK_PLACED|source=" *p2dwg-source-alias*
                "|page=" (itoa *p2dwg-source-page*) "|candidate=" candidate-id
                "|blockAsset=" (nth 5 symbol) "|block=" (cadr symbol)
                "|targetLayer=" output-layer "|score=" (rtos (car best) 2 5)
                "|rotationDegrees=" (itoa (cadr best))
                "|sourceHandles=" (vl-princ-to-string (reverse handles))
                "|status=CONFIRMED_GEOMETRY_MATCH|source=PDF_DONE"
                "|ATTRIBUTES=PENDING_EDE"))
          )
          (progn
            (setq review-count (1+ review-count))
            (${a}-batch-log
              (strcat "AUTO_BLOCK_NEEDS_REVIEW|candidate=" candidate-id
                "|reason=INSERT_OR_ARCHIVE_VALIDATION_FAILED|source=VISIBLE")))
        )
      )
      (progn
        (setq review-count (1+ review-count))
        (${a}-batch-log
          (strcat "AUTO_BLOCK_NEEDS_REVIEW|candidate=" candidate-id
            "|reason="
            (cond
              ((null source-layer) "SOURCE_ENTITIES_NOT_ON_PDF_IMPORT_LAYERS")
              ((null source-cloud) "UNSUPPORTED_OR_INCOMPLETE_GEOMETRY")
              ((null best) "NO_UNIQUE_HIGH_CONFIDENCE_LIBRARY_MATCH")
              (T "CONFIDENCE_OR_MATCH_GAP_TOO_LOW"))
            "|bestScore=" (if best (rtos (car best) 2 5) "NONE")
            "|secondScore=" (if second (rtos (car second) 2 5) "NONE")
            "|scoreGap=" (if best (rtos score-gap 2 5) "NONE")
            "|cloudResidual=" (if best (rtos (nth 2 best) 2 5) "NONE")
            "|aspectSimilarity="
              (if best
                (rtos (${a}-aspect-similarity bounds (nth 9 (nth 3 best))) 2 5)
                "NONE")
            "|source=VISIBLE"))
      )
    )
  )
  (list placed-count review-count)
)

(defun ${a}-record-handles (records / result record)
  (setq result nil)
  (foreach record records (setq result (cons (nth 1 record) result)))
  (vl-sort result '<)
)

(defun ${a}-candidate-groups (records page-bounds log-handle /
                                    page-span page-width page-height seed seed-type
                                    seed-bounds seed-span radius compact closed-seed
                                    members stubs record signature signatures
                                    member-handles stub-handles group-bounds anchor
                                    type-counts type-name candidate-index candidate-id
                                    record-type)
  (if (not page-bounds)
    0
    (progn
      (setq page-span (${a}-geometry-span page-bounds))
      (setq page-width (- (nth 2 page-bounds) (nth 0 page-bounds)))
      (setq page-height (- (nth 3 page-bounds) (nth 1 page-bounds)))
      (setq signatures nil candidate-index 0)
      (foreach seed records
        (setq seed-type (nth 2 seed))
        (setq seed-bounds (nth 3 seed))
        (setq seed-span (${a}-geometry-span seed-bounds))
        (setq compact (<= seed-span (* page-span 0.06)))
        (setq closed-seed
          (or
            (member seed-type '("ARC" "CIRCLE"))
            (and (member seed-type '("LWPOLYLINE" "POLYLINE"))
                 (= 1 (logand 1 (if (assoc 70 (nth 4 seed))
                                    (cdr (assoc 70 (nth 4 seed))) 0))))
          )
        )
        (if (or closed-seed compact)
          (progn
            (setq radius (max 0.5 (min 10.0 (* (max seed-span 1.0) 0.20))))
            (setq members nil stubs nil)
            (foreach record records
              (if (<= (${a}-geometry-box-gap seed-bounds (nth 3 record)) radius)
                (if (${a}-record-carrier-p record seed-span page-span)
                  (setq stubs (cons record stubs))
                  (setq members (cons record members))
                )
              )
            )
            (setq member-handles (${a}-record-handles members))
            (setq stub-handles (${a}-record-handles stubs))
            (setq signature (vl-princ-to-string member-handles))
            (setq group-bounds (${a}-union-record-bounds members))
            (if (and
                  members
                  (or closed-seed (>= (length members) 2))
                  group-bounds
                  (not (member signature signatures))
                  (not (and (> page-width 0.0) (> page-height 0.0)
                            (> (- (nth 2 group-bounds) (nth 0 group-bounds)) (* page-width 0.60))
                            (> (- (nth 3 group-bounds) (nth 1 group-bounds)) (* page-height 0.60))))
                )
              (progn
                (setq candidate-index (1+ candidate-index))
                (setq candidate-id (strcat "C-" (if (< candidate-index 10) "000" (if (< candidate-index 100) "00" (if (< candidate-index 1000) "0" ""))) (itoa candidate-index)))
                (setq signatures (cons signature signatures))
                (setq *p2dwg-auto-candidates*
                  (cons (list candidate-id members group-bounds)
                    *p2dwg-auto-candidates*))
                (setq type-counts nil)
                (foreach record members
                  (setq record-type (nth 2 record))
                  (setq type-name (assoc record-type type-counts))
                  (if type-name
                    (setq type-counts
                      (subst (cons record-type (1+ (cdr type-name))) type-name type-counts))
                    (setq type-counts (cons (cons record-type 1) type-counts))
                  )
                )
                (setq anchor
                  (list
                    (/ (+ (nth 0 group-bounds) (nth 2 group-bounds)) 2.0)
                    (/ (+ (nth 1 group-bounds) (nth 3 group-bounds)) 2.0)
                  )
                )
                (write-line
                  (strcat
                    "CANDIDATE|" *p2dwg-source-alias* "|" (itoa *p2dwg-source-page*)
                    "|" candidate-id "|STATUS=REVIEW_REQUIRED"
                    "|SEED=" (nth 1 seed) ":" seed-type
                    "|SOURCE_HANDLES=" (vl-princ-to-string member-handles)
                    "|BOUNDS=" (vl-princ-to-string group-bounds)
                    "|ANCHOR=" (vl-princ-to-string anchor)
                    "|PRIMITIVE_COUNTS=" (vl-princ-to-string (reverse type-counts))
                    "|POSSIBLE_EXTERNAL_STUBS=" (vl-princ-to-string stub-handles)
                    "|METHOD=COMPACT_GEOMETRY_AND_CLOSED_FEATURES"
                  )
                  log-handle
                )
              )
            )
          )
        )
      )
      candidate-index
    )
  )
)

(defun ${a}-review-approved-blocks (imported / handle index entity data entity-type
                                                  bounds properties log-handle descriptor active-imported
                                                  geometry-records page-bounds candidate-count placement-result
                                                  auto-placed auto-review document)
  (setq active-imported (ssadd) index 0)
  (while (< index (sslength imported))
    (setq entity (ssname imported index))
    (setq data (entget entity))
    (if (and data (cdr (assoc 5 data)) (cdr (assoc 0 data)))
      (ssadd entity active-imported))
    (setq index (1+ index)))
  (${a}-batch-log
    (strcat "WHOLE_PAGE_GEOMETRY_SCAN_STARTED|" *p2dwg-source-alias* "|"
      (itoa *p2dwg-source-page*) "|ENTITIES=" (itoa (sslength active-imported))
      "|AUTO_MATCH=GEOMETRY_TOPOLOGY"))
  (if (not *p2dwg-geometry-scan-path*)
    (p2dwg-raise "Geometry scan output path is unavailable; page not saved."))
  (${a}-record-mapping active-imported "NEEDS_REVIEW" "AUTO-GEOMETRY-MATCH" nil)
  (setq log-handle (open *p2dwg-geometry-scan-path* "a"))
  (if (null log-handle)
    (p2dwg-raise "Cannot write AUTOCAD_GEOMETRY_SCAN.log. Choose a writable output folder."))
  (write-line
    (strcat "SCAN|" *p2dwg-source-alias* "|" (itoa *p2dwg-source-page*)
      "|ENTITIES=" (itoa (sslength active-imported))
      "|STATUS=CANDIDATES_REVIEW_REQUIRED|AUTO_MATCH=GEOMETRY_TOPOLOGY")
    log-handle)
  (setq index 0)
  (setq geometry-records nil)
  (setq page-bounds (${a}-selection-bounds active-imported))
  (while (< index (sslength active-imported))
    (setq entity (ssname active-imported index))
    (setq data (entget entity))
    (setq handle (cdr (assoc 5 data)))
    (setq entity-type (cdr (assoc 0 data)))
    (if (or (null handle) (null entity-type))
      (progn
        (close log-handle)
        (p2dwg-raise "An imported entity has no stable handle/type; page not saved.")))
    (setq bounds (${a}-selection-bounds (ssadd entity)))
    (setq properties (${a}-geometry-properties data))
    (setq descriptor (${a}-normalized-geometry entity data bounds))
    (if (and bounds (${a}-supported-geometry-type-p entity-type))
      (setq geometry-records
        (cons (list entity handle entity-type bounds properties descriptor) geometry-records)))
    ; Text contents, layers and color are excluded from normalized geometry and grouping.
    (write-line
      (strcat "ENTITY|" *p2dwg-source-alias* "|" (itoa *p2dwg-source-page*)
        "|" handle "|" entity-type "|NORMALIZED=" (vl-princ-to-string descriptor))
      log-handle)
    (setq index (1+ index)))
  (setq *p2dwg-auto-candidates* nil)
  (setq candidate-count
    (${a}-candidate-groups (reverse geometry-records) page-bounds log-handle))
  (close log-handle)
  (${a}-write-text-snapshot active-imported)
  (${a}-validate-reference-sizes active-imported)
  (setq document (vla-get-ActiveDocument (vlax-get-acad-object)))
  (setq placement-result
    (${a}-auto-place-candidates document active-imported))
  (setq auto-placed (car placement-result) auto-review (cadr placement-result))
  (prompt
    (strcat
      "\\nAutomatic geometry review: " (itoa auto-placed)
      " high-confidence approved Block Reference(s) confirmed; "
      (itoa auto-review)
      " ambiguous or unmatched candidate(s) remain visible for review."))
  (${a}-batch-log
    (strcat "WHOLE_PAGE_GEOMETRY_SCAN_COMPLETED|" *p2dwg-source-alias* "|"
      (itoa *p2dwg-source-page*) "|STATUS=CANDIDATES_REVIEW_REQUIRED|CANDIDATES="
      (itoa candidate-count) "|AUTO_MATCH=GEOMETRY_TOPOLOGY|AUTO_PLACED="
      (itoa auto-placed) "|NEEDS_REVIEW=" (itoa auto-review)))
  T)
`}function x2(a){return`
(defun ${a}-choose-text-record (/ options index entry choice)
  (setq options (vl-remove-if-not '(lambda (entry)
    (= (nth 3 entry) *p2dwg-source-page*)) *p2dwg-ede-records*) index 1)
  (foreach entry options
    (prompt (strcat "\\n  " (itoa index) ") " (nth 1 entry) " | " (car entry)))
    (setq index (1+ index)))
  (if options
    (progn
      (initget 6) (setq choice (getint "\\nChoose the EDE identity for this text (Enter keeps source): "))
      (if (and choice (<= choice (length options))) (nth (1- choice) options) nil))
    (progn (prompt "\\nNo page-specific EDE StableID. Text stays visible for review.") nil)))

(defun ${a}-review-one-text-worker (source style target-layer record role / final object candidate)
  (setq final nil *p2dwg-new-final-text* nil)
  (if (and (= role "Tag")
      (or (/= (${a}-text-content source) (nth 1 record))
          (${a}-duplicate-tag-p (${a}-text-content source) nil)))
    (p2dwg-raise "Tag does not match EDE or conflicts with an existing final tag."))
  (setq object (vla-Copy (vlax-ename->vla-object source))
    final (vlax-vla-object->ename object) *p2dwg-new-final-text* final)
  (${a}-tag-page-entity final)
  (setq candidate (strcat *p2dwg-source-alias* "#" (itoa *p2dwg-source-page*)
    ":" (cdr (assoc 5 (entget source)))))
  (if (not (and
      (${a}-font-text final style target-layer)
      (equal (${a}-text-geometry source) (${a}-text-geometry final) 0.00000001)
      (${a}-archive-text source final (car record) "LOOSE_TEXT" role candidate)))
    (p2dwg-raise "Loose text validation failed; original source remains visible."))
  (setq *p2dwg-new-final-text* nil)
  T)

(defun ${a}-review-one-text (source style target-layer record role / result)
  (setq *p2dwg-new-final-text* nil)
  (setq result (vl-catch-all-apply '${a}-review-one-text-worker
    (list source style target-layer record role)))
  (if (or (vl-catch-all-error-p result) (not result))
    (progn
      (if (and *p2dwg-new-final-text* (entget *p2dwg-new-final-text*))
        (entdel *p2dwg-new-final-text*))
      (setq *p2dwg-new-final-text* nil)
      (${a}-batch-log (strcat "NEEDS_REVIEW|LOOSE_TEXT|" (car record)))
      nil)
    T))

(defun ${a}-review-text (imported / style selection index entity role answer record target-layer count)
  (setq style (${a}-arial-style) target-layer *p2dwg-approved-text-layer-name* count 0)
  (if (or (null style) (null target-layer))
    (progn
      (${a}-batch-log "NEEDS_REVIEW|ARIAL_NARROW_TEXT_STYLE_OR_LAYER_UNRESOLVED|PDF_TEXT_REMAINS_VISIBLE")
      (prompt "\\nNEEDS_REVIEW: the approved Arial Narrow style and general text layer must both be resolved. No manual layer choice or guessed default was used."))
    (progn
      (${a}-prepare-source-layer-review)
      (prompt "\\nLoose PDF TEXT/MTEXT: select ONE text item to classify and confirm; Enter finishes.")
      (setq selection (ssget))
      (while selection
        (if (and (= (sslength selection) 1) (${a}-source-selection-p selection imported)
                 (member (cdr (assoc 0 (entget (ssname selection 0)))) '("TEXT" "MTEXT"))
                 (wcmatch (strcase (cdr (assoc 8 (entget (ssname selection 0))))) "PDF_*")
                 (not (wcmatch (strcase (cdr (assoc 8 (entget (ssname selection 0))))) "PDF_DONE_*")))
          (progn
            (setq entity (ssname selection 0))
            (initget "Note Tag Heading")
            (setq role (getkword "\\nClassify final text [Note/Tag/Heading] (Enter keeps source): "))
            (initget "Yes No")
            (setq answer (if role (getkword "\\nConfirm this text belongs in the final drawing? [Yes/No] <No>: ") nil))
            (if (= answer "Yes")
              (progn
                 (setq record (${a}-choose-text-record))
                (if (and record target-layer)
                  (if (${a}-review-one-text entity style target-layer record role) (setq count (1+ count)))))))
          (prompt "\\nSelect one live imported TEXT/MTEXT item, not a title block, archive or geometry."))
        (${a}-prepare-source-layer-review)
        (prompt "\\nSelect another loose PDF text item, or Enter to finish:")
        (setq selection (ssget)))
      (${a}-batch-log
        (strcat "TEXT_FINALIZED|COUNT=" (itoa count)
          "|STYLE=" style "|LAYER=" target-layer "|HEIGHT=PRESERVED"))))
  T)
`}function S2(a){return`
(defun ${a}-text-content (entity / data value pair)
  (setq data (entget entity) value "")
  (foreach pair data (if (= (car pair) 3) (setq value (strcat value (cdr pair)))))
  (strcat value (if (assoc 1 data) (cdr (assoc 1 data)) "")))

(defun ${a}-text-geometry (entity / data)
  (setq data (entget entity))
  (vl-remove-if-not '(lambda (pair)
    (member (car pair) '(0 2 10 11 40 41 44 45 46 50 51 70 71 72 73 74 210))) data))

(defun ${a}-text-state (entity)
  (list (mapcar '(lambda (pair) (list (car pair) (cdr pair))) (${a}-text-geometry entity))
    (${a}-text-content entity)
    (cdr (assoc 7 (entget entity))) (cdr (assoc 8 (entget entity)))))

(defun ${a}-serialize-text-state (value / output entry)
  ; The default printed REAL representation can round validation coordinates.
  (cond
    ((numberp value) (rtos value 2 16))
    ((null value) "nil")
    ((listp value)
      (setq output "(")
      (foreach entry value (setq output (strcat output (${a}-serialize-text-state entry) " ")))
      (strcat output ")"))
    (T (vl-prin1-to-string value))))

(defun ${a}-app-data (entity app / entry)
  (setq entry (assoc -3 (entget entity (list app))))
  (if entry (cadr entry) nil))

(defun ${a}-put-app (entity app payload)
  (and (or (tblsearch "APPID" app) (regapp app))
    (entmod (append (entget entity) (list (list -3 (cons app payload)))))
    (entupd entity) T))

(defun ${a}-text-restore (entity snapshot / app)
  (foreach app '("PIDTEXTLINK" "PIDATTRRULE" "PIDTEXTREOPEN" "PIDTEXTASSOC")
    (if (tblsearch "APPID" app)
      (entmod (append (entget entity) (list (list -3 (list app)))))))
  (and (entmod snapshot) (entupd entity) T))

(defun ${a}-list-tail (value count)
  (repeat count (setq value (cdr value)))
  value)

(defun ${a}-text-chunks (value / result)
  ; <=60 Unicode characters also fits DXF's 255-byte XData string limit.
  (setq result nil)
  (while (> (strlen value) 60)
    (setq result (append result (list (cons 1000 (substr value 1 60))))
      value (substr value 61)))
  (append result (list (cons 1000 value))))

(defun ${a}-font-only-content (value / index output char next end font-end options)
  ; Replace only MTEXT font controls. Keep H/W/Q, paragraphs, escapes and content.
  (setq index 1 output "")
  (while (<= index (strlen value))
    (setq char (substr value index 1) next (substr value (1+ index) 1))
    (cond
      ((and (= char "\\\\") (= next "\\\\"))
        (setq output (strcat output char next) index (+ index 2)))
      ((and (= char "\\\\") (member next '("f" "F")))
        (setq end (vl-string-search ";" value (+ index 1)))
        (if (null end) (p2dwg-raise "Malformed MTEXT font control; original text was retained."))
        (setq font-end (vl-string-search "|" value (+ index 1)) options "")
        (if (and font-end (< font-end end))
          (setq options (substr value (1+ font-end) (- end font-end))))
        (setq output (strcat output "\\\\fArial Narrow" options ";") index (+ end 2)))
      (T (setq output (strcat output char) index (1+ index)))))
  output)

(defun ${a}-arial-style-worker (/ styles style entry approved typeface bold italic charset pitch setFontResult)
  (if (null *p2dwg-approved-text-style-name*)
    (p2dwg-raise "No variable-height Arial Narrow style is available from Legends or the fixed global default."))
  (setq approved (vl-some
    '(lambda (candidate)
       (if (= (strcase (car candidate)) (strcase *p2dwg-approved-text-style-name*)) candidate))
    *p2dwg-approved-text-styles*))
  (if (null approved)
    (p2dwg-raise "The chosen Arial Narrow style is not present in the approved Legends text standards."))
  (setq entry (tblsearch "STYLE" *p2dwg-approved-text-style-name*))
  (if (null entry)
    (p2dwg-raise "The approved Arial Narrow style was not created in this drawing."))
  (setq styles (vla-get-TextStyles (vla-get-ActiveDocument (vlax-get-acad-object))))
  (setq style (vla-item styles *p2dwg-approved-text-style-name*))
  (setq setFontResult
    (vl-catch-all-apply 'vla-SetFont
      (list style "Arial Narrow" :vlax-false :vlax-false 0 0)))
  (if (vl-catch-all-error-p setFontResult)
    (p2dwg-raise (strcat "AutoCAD could not explicitly assign Arial Narrow to style "
      *p2dwg-approved-text-style-name* ": " (vl-catch-all-error-message setFontResult))))
  (vla-GetFont style 'typeface 'bold 'italic 'charset 'pitch)
  (setq entry (tblsearch "STYLE" *p2dwg-approved-text-style-name*))
  (if (or (/= (strcase typeface) "ARIAL NARROW")
          (= bold :vlax-true) (= italic :vlax-true)
          (/= (cdr (assoc 40 entry)) 0.0)
          (/= (cdr (assoc 41 entry)) (nth 2 approved))
          (/= (cdr (assoc 50 entry)) (nth 3 approved)))
    (p2dwg-raise (strcat "AutoCAD text-style verification failed for Arial Narrow: expected typeface Arial Narrow, "
      "variable height, width " (rtos (nth 2 approved) 2 6) " and oblique "
      (rtos (nth 3 approved) 2 6) "; received typeface " typeface
      ", height " (rtos (cdr (assoc 40 entry)) 2 6)
      ", width " (rtos (cdr (assoc 41 entry)) 2 6)
      " and oblique " (rtos (cdr (assoc 50 entry)) 2 6) ". Text remains in review.")))
  *p2dwg-approved-text-style-name*)

(defun ${a}-arial-style (/ result)
  (setq *p2dwg-failure-message* nil)
  (setq result (vl-catch-all-apply '${a}-arial-style-worker nil))
  (if (vl-catch-all-error-p result)
    (progn
      (setq result (if (and *p2dwg-failure-message* (/= *p2dwg-failure-message* ""))
        *p2dwg-failure-message* (vl-catch-all-error-message result)))
      (${a}-batch-log (strcat "NEEDS_REVIEW|ARIAL_NARROW_TEXT_STYLE|" result))
      (prompt (strcat "\\n" result)) nil)
    result))

(defun ${a}-font-text-worker (entity style target-layer / before data content parts kind object rich)
  (setq before (${a}-text-geometry entity) data (entget entity)
    kind (cdr (assoc 0 data)))
  (if (not (member kind '("TEXT" "MTEXT" "ATTRIB")))
    (p2dwg-raise "Only editable text and existing attribute references can be standardized."))
  (setq object (vlax-ename->vla-object entity))
  (if (and (= kind "ATTRIB") (vlax-property-available-p object 'MTextAttribute)
           (= (vla-get-MTextAttribute object) :vlax-true))
    (p2dwg-raise "Multiline block attribute requires instance-safe formatting review; no shared definition was changed."))
  (if target-layer
    (setq data (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data)))
  (setq data (${a}-put-group 7 style data))
  (if target-layer
    (setq data (${a}-put-group 8 target-layer data)
      data (${a}-put-group 62 256 data)
      data (${a}-put-group 6 "BYLAYER" data)
      data (${a}-put-group 370 -1 data)))
  (if (= kind "MTEXT")
    (progn
      (setq content (${a}-font-only-content (${a}-text-content entity)) parts nil)
      (while (> (strlen content) 250)
        (setq parts (append parts (list (cons 3 (substr content 1 250)))) content (substr content 251)))
      (setq data (vl-remove-if '(lambda (pair) (member (car pair) '(1 3))) data)
        data (append data parts (list (cons 1 content))))))
  (if (not (and (entmod data) (entupd entity)
                (equal before (${a}-text-geometry entity) 0.00000001)
                (= (cdr (assoc 7 (entget entity))) style)
                (or (null target-layer)
                    (and (= (strcase (cdr (assoc 8 (entget entity)))) (strcase target-layer))
                         (= (cdr (assoc 62 (entget entity))) 256)
                         (= (strcase (cdr (assoc 6 (entget entity)))) "BYLAYER")
                         (= (cdr (assoc 370 (entget entity))) -1)))))
    (p2dwg-raise "Text geometry changed during font assignment. Original text will be restored."))
  T)

(defun ${a}-font-text (entity style target-layer / snapshot result)
  (setq snapshot (entget entity '("*")))
  (setq result (vl-catch-all-apply '${a}-font-text-worker (list entity style target-layer)))
  (if (or (vl-catch-all-error-p result) (not result))
    (progn
      (if (not (and (entmod snapshot) (entupd entity)))
        (p2dwg-raise "Text formatting rollback failed. No final page was saved."))
      (${a}-batch-log "NEEDS_REVIEW|TEXT_FONT_OR_GEOMETRY")
      nil)
    T))

(defun ${a}-narrow-font-p (font)
  (member (strcase (vl-filename-base font)) '("ARIALN" "ARIALNARROW")))

(defun ${a}-fixed-narrow-style-for-text (entity / height candidates candidate)
  (setq height (cdr (assoc 40 (entget entity))) candidates nil)
  (foreach candidate *p2dwg-approved-text-styles*
    (if (and (${a}-narrow-font-p (nth 4 candidate))
             (numberp height) (> (nth 1 candidate) 0.000001)
             (equal height (nth 1 candidate) 0.000001))
      (setq candidates (cons (car candidate) candidates))))
  ; Never guess a text role or snap its height. One exact approved height/style
  ; is usable; conflicting styles and other heights remain explicit review.
  (if (= (length candidates) 1) (car candidates) nil))

(defun ${a}-verify-narrow-style (name / approved style entry typeface bold italic charset pitch result)
  (setq approved (vl-some '(lambda (candidate) (if (= (car candidate) name) candidate))
    *p2dwg-approved-text-styles*))
  (if (null approved) (p2dwg-raise "An unapproved text style was selected."))
  (setq entry (tblsearch "STYLE" name)
    style (vla-item (vla-get-TextStyles (vla-get-ActiveDocument (vlax-get-acad-object))) name))
  (setq result (vl-catch-all-apply 'vla-SetFont
    (list style "Arial Narrow" :vlax-false :vlax-false 0 0)))
  (if (vl-catch-all-error-p result) (p2dwg-raise (strcat "Cannot assign Arial Narrow to " name)))
  (vla-GetFont style 'typeface 'bold 'italic 'charset 'pitch)
  (setq entry (tblsearch "STYLE" name))
  (if (not (and (= (strcase typeface) "ARIAL NARROW") (/= bold :vlax-true) (/= italic :vlax-true)
           (equal (cdr (assoc 40 entry)) (nth 1 approved) 1e-8)
           (equal (cdr (assoc 41 entry)) (nth 2 approved) 1e-8)
           (equal (cdr (assoc 50 entry)) (nth 3 approved) 1e-8)))
    (p2dwg-raise (strcat "Approved Arial Narrow text style verification failed: " name)))
  T)

(defun ${a}-standardize-imported-text (selection finalize / index entity kind snapshots style selected-style fixed-style verified-styles height-matched height-review failed rollback-failed count entry target-layer)
  ; Normalize every editable page TEXT/MTEXT/ATTRIB, including loose labels and
  ; block attributes. Before matching, preserve PDF source layers. After matching,
  ; only TEXT/MTEXT receive the approved general text layer and ByLayer properties.
  (setq index 0 snapshots nil count 0 failed nil rollback-failed nil
    verified-styles nil height-matched 0 height-review 0)
  (while (and selection (< index (sslength selection)))
    (setq entity (ssname selection index)
      kind (cdr (assoc 0 (entget entity))))
    (if (member kind '("TEXT" "MTEXT" "ATTRIB"))
      (setq snapshots (cons (cons entity (entget entity '("*"))) snapshots)))
    (setq index (1+ index)))
  (if snapshots
    (progn
      (setq style (${a}-arial-style))
      (if (null style)
        (p2dwg-raise
          (if (and *p2dwg-failure-message* (/= *p2dwg-failure-message* ""))
            *p2dwg-failure-message*
            "An approved Arial Narrow style is required for imported editable text; this page was not saved.")))
      (foreach entry (reverse snapshots)
        (setq kind (cdr (assoc 0 (entget (car entry))))
          target-layer (if (and finalize (member kind '("TEXT" "MTEXT")))
            *p2dwg-approved-text-layer-name* nil))
        (setq selected-style style)
        (if (and finalize (member kind '("TEXT" "MTEXT"))
                 (null (${a}-app-data (car entry) "PIDTEXTLINK")))
          (progn
            (setq fixed-style (${a}-fixed-narrow-style-for-text (car entry)))
            (if fixed-style
              (progn
                (if (not (member fixed-style verified-styles))
                  (progn (${a}-verify-narrow-style fixed-style)
                    (setq verified-styles (cons fixed-style verified-styles))))
                (setq selected-style fixed-style height-matched (1+ height-matched)))
              (setq height-review (1+ height-review)))))
        (if (${a}-font-text (car entry) selected-style target-layer)
          (setq count (1+ count))
          (setq failed (car entry))))
      (if failed
        (progn
          (foreach entry snapshots
            (if (not (${a}-text-restore (car entry) (cdr entry)))
              (setq rollback-failed T)))
          (if rollback-failed
            (p2dwg-raise "Arial Narrow batch rollback failed; the page was not saved."))
          (${a}-batch-log
            (strcat "FAILED: Arial Narrow text standardization rolled back|handle="
              (cdr (assoc 5 (entget failed)))))
          (p2dwg-raise "At least one imported text item could not be safely standardized; no page was saved."))
        (progn
          (if (and finalize (null *p2dwg-approved-text-layer-name*))
            (${a}-batch-log "NEEDS_REVIEW|LEGENDS_TEXT_LAYER_MISSING|PDF_TEXT_LAYERS_PRESERVED"))
          (${a}-batch-log
            (strcat "TEXT_STANDARDIZED|COUNT=" (itoa count)
              "|STYLE=" style "|FONT=Arial Narrow|"
              (if finalize
                (if *p2dwg-approved-text-layer-name*
                  (strcat "FINAL_LAYER=" *p2dwg-approved-text-layer-name* "|COLOR=BYLAYER|LINETYPE=BYLAYER|LINEWEIGHT=BYLAYER")
                  "FINAL_LAYER=UNRESOLVED|PDF_TEXT_LAYERS_PRESERVED")
                "SOURCE_LAYERS=PRESERVED")
              "|HEIGHT_POSITION_ROTATION=PRESERVED"))
          (if finalize
            (${a}-batch-log (strcat "LEGENDS_TEXT_HEIGHT_STYLES|EXACT_MATCHED=" (itoa height-matched)
              "|VARIABLE_HEIGHT_REVIEW=" (itoa height-review)
              "|HEIGHT_SNAPPING=DISABLED|LINKED_TEXT_AND_ATTRIBUTES=INSTANCE_SAFE"))))))
    (${a}-batch-log
      (strcat "TEXT_STANDARDIZED|COUNT=0|STYLE="
        (if *p2dwg-approved-text-style-name* *p2dwg-approved-text-style-name* "UNRESOLVED")
        "|FONT=Arial Narrow")))
  count)

(defun ${a}-text-link (entity stable-id role source-layer target approved-id field source-handle candidate / value)
  (setq value (${a}-serialize-text-state (${a}-text-state target)))
  (${a}-put-app entity "PIDTEXTLINK"
    (append
      (list (cons 1000 stable-id) (cons 1000 role) (cons 1000 source-layer)
        (cons 1000 "PDF_DONE_TEXT") (cons 1005 (cdr (assoc 5 (entget target))))
        (cons 1000 approved-id) (cons 1000 field) (cons 1000 "PASS")
        (cons 1005 source-handle) (cons 1000 candidate))
      (${a}-text-chunks value))))

(defun ${a}-write-text-log (stable-id source target approved-id field candidate / stream)
  (setq stream (open (strcat *p2dwg-batch-directory* "/AUTOCAD_TEXT_MAP.log") "a"))
  (if stream
    (progn
      (write-line (vl-prin1-to-string
        (list "TEXT_LINK_V1" stable-id candidate (cdr (assoc 5 (entget source)))
          (cdr (assoc 5 (entget target))) approved-id field
          (${a}-text-content target) "PASS" "PENDING_REOPEN")) stream)
      (close stream) T)
    nil))

(defun ${a}-archive-text-worker (source target stable-id approved-id field candidate / source-layer handle)
  (setq source-layer (cdr (assoc 8 (entget source))) handle (cdr (assoc 5 (entget source))))
  (if (or (not (wcmatch (strcase source-layer) "PDF_*"))
          (wcmatch (strcase source-layer) "PDF_DONE_*")
          (not (member (cdr (assoc 0 (entget source))) '("TEXT" "MTEXT")))
          (not (member (cdr (assoc 0 (entget target))) '("TEXT" "MTEXT" "ATTRIB")))
          (/= (cdr (assoc 7 (entget target))) *p2dwg-approved-text-style-name*))
    (p2dwg-raise "Unvalidated/non-PDF text cannot be archived."))
  (if (not (and
      (${a}-set-layer-state source-layer T nil)
      (${a}-ensure-archive-layer source-layer "PDF_DONE_TEXT")
      (${a}-set-layer-state "PDF_DONE_TEXT" T nil)
      (${a}-text-link target stable-id
        (if (= (cdr (assoc 0 (entget target))) "ATTRIB") "ATTRIBUTE" "FINAL_TEXT")
        source-layer target approved-id field handle candidate)
      (${a}-text-link source stable-id "SOURCE_TEXT" source-layer target approved-id field handle candidate)
      (entmod (${a}-put-group 8 "PDF_DONE_TEXT" (entget source)))
      (entupd source)
      (${a}-set-layer-state source-layer T T)
      (${a}-set-layer-state "PDF_DONE_TEXT" nil T)
      (${a}-write-text-log stable-id source target approved-id field candidate)))
    (p2dwg-raise "Text archive/link/log validation failed. Source will be restored."))
  (setq *p2dwg-archive-created-doc* (vla-get-ActiveDocument (vlax-get-acad-object)))
  T)

(defun ${a}-archive-text (source target stable-id approved-id field candidate / source-data target-data layer-data archive-data result source-layer)
  (setq source-data (entget source '("*")) target-data (entget target '("*"))
    source-layer (cdr (assoc 8 source-data))
    layer-data (entget (tblobjname "LAYER" source-layer))
    archive-data (if (tblsearch "LAYER" "PDF_DONE_TEXT")
      (entget (tblobjname "LAYER" "PDF_DONE_TEXT")) nil))
  (setq result (vl-catch-all-apply '${a}-archive-text-worker
    (list source target stable-id approved-id field candidate)))
  (if (or (vl-catch-all-error-p result) (null result))
    (progn
      (${a}-set-layer-state source-layer T nil)
      (if (tblsearch "LAYER" "PDF_DONE_TEXT") (${a}-set-layer-state "PDF_DONE_TEXT" T nil))
      (if (not (and (${a}-text-restore source source-data) (${a}-text-restore target target-data)
                    (entmod layer-data)))
        (p2dwg-raise "Text archive rollback failed; source/archive left visible and this page was not saved."))
      (if archive-data (entmod archive-data)
        (if (and (tblobjname "LAYER" "PDF_DONE_TEXT") (null (ssget "_X" '((8 . "PDF_DONE_TEXT")))))
          (vl-catch-all-apply 'vla-delete (list (vlax-ename->vla-object (tblobjname "LAYER" "PDF_DONE_TEXT"))))))
      (${a}-batch-log (strcat "NEEDS_REVIEW|TEXT_ARCHIVE_ROLLBACK|" stable-id))
      nil)
    T))

(defun ${a}-text-target-valid-p (source / payload target serialized pair expected state target-payload owner parent definition exists rule tag-value original-state target-state)
  (setq payload (${a}-app-data source "PIDTEXTLINK"))
  (if (and payload (= (cdr (nth 2 payload)) "SOURCE_TEXT"))
    (progn
      (setq target (handent (cdr (nth 5 payload))) serialized "")
      (foreach pair (${a}-list-tail payload 11) (setq serialized (strcat serialized (cdr pair))))
      (setq expected (vl-catch-all-apply 'read (list serialized)))
      (setq state (tblsearch "LAYER" "PDF_DONE_TEXT"))
      (setq original-state (tblsearch "LAYER" (cdr (nth 3 payload)))
        target-state (if target (tblsearch "LAYER" (cdr (assoc 8 (entget target)))) nil))
      (setq target-payload (if target (${a}-app-data target "PIDTEXTLINK") nil) exists T)
      (if (and target (= (cdr (assoc 0 (entget target))) "ATTRIB"))
        (progn
          (setq owner (cdr (assoc 330 (entget target))) exists nil)
          (if (and owner (= (cdr (assoc 0 (entget owner))) "INSERT"))
            (progn
              (setq parent (${a}-link-payload owner))
              (foreach definition (${a}-attribute-definitions owner)
                (if (and parent (= (cdr (nth 1 parent)) (cdr (nth 1 payload)))
                         (= (cdr (nth 6 parent)) (cdr (nth 6 payload)))
                         (= (strcase (cdr (assoc 2 definition))) (strcase (cdr (nth 7 payload)))))
                  (setq exists T)))))))
      (setq rule (if target (${a}-app-data target "PIDATTRRULE") nil))
      (setq tag-value (or (= (cdr (nth 7 payload)) "Tag")
        (= (cdr (nth 4 rule)) "tag")))
      (and target state original-state target-state
        (< (cdr (assoc 62 state)) 0) (/= (logand 4 (cdr (assoc 70 state))) 0)
        (> (cdr (assoc 62 original-state)) 0) (/= (logand 4 (cdr (assoc 70 original-state))) 0)
        (> (cdr (assoc 62 target-state)) 0) (= (logand 1 (cdr (assoc 70 target-state))) 0)
        target-payload exists
        (member (cdr (nth 2 target-payload)) '("ATTRIBUTE" "FINAL_TEXT"))
        (= (cdr (nth 1 target-payload)) (cdr (nth 1 payload)))
        (= (cdr (nth 6 target-payload)) (cdr (nth 6 payload)))
        (= (cdr (nth 7 target-payload)) (cdr (nth 7 payload)))
        (= (cdr (nth 10 target-payload)) (cdr (nth 10 payload)))
        (= (cdr (nth 8 target-payload)) "PASS")
        (= (cdr (nth 9 target-payload)) (cdr (assoc 5 (entget source))))
        (= (cdr (nth 5 target-payload)) (cdr (assoc 5 (entget target))))
        (not (and tag-value (${a}-duplicate-tag-p (${a}-text-content target)
          (if owner owner target))))
        (= (cdr (assoc 8 (entget source))) "PDF_DONE_TEXT")
        (= (cdr (assoc 7 (entget target))) *p2dwg-approved-text-style-name*)
        (not (vl-catch-all-error-p expected))
        (equal expected (${a}-text-state target) 0.00000001)))
    nil))

(defun ${a}-rollback-text-links (stable-id remove-generated / entity payload source-layer sources finals targets data ok owner summary)
  (setq entity (entnext) sources nil finals nil targets nil ok T)
  (while entity
    (setq payload (${a}-app-data entity "PIDTEXTLINK"))
    (if (and payload (= (cdr (nth 1 payload)) stable-id) (= (cdr (nth 8 payload)) "PASS"))
      (cond
        ((= (cdr (nth 2 payload)) "SOURCE_TEXT") (setq sources (cons entity sources)))
        ((= (cdr (nth 2 payload)) "FINAL_TEXT") (setq finals (cons entity finals)))
        ((= (cdr (nth 2 payload)) "ATTRIBUTE") (setq targets (cons entity targets)))))
    (setq entity (entnext entity)))
  (if sources
    (progn
      (${a}-set-layer-state "PDF_DONE_TEXT" T nil)
      (foreach entity sources
        (setq payload (${a}-app-data entity "PIDTEXTLINK") source-layer (cdr (nth 3 payload)))
        (${a}-set-layer-state source-layer T nil)
        (if (not (and (entmod (${a}-put-group 8 source-layer (entget entity)))
          (${a}-put-app entity "PIDTEXTLINK"
            (subst '(1000 . "ROLLED_BACK") (nth 8 payload) (cdr payload)))))
          (setq ok nil))
        (entupd entity)
        (${a}-set-layer-state source-layer T T))
      (if (not ok) (p2dwg-raise "Text rollback incomplete; source layers remain visible."))
      (foreach entity (append finals targets)
        (if (and remove-generated (member entity finals))
          (entdel entity)
          (progn
            (setq payload (${a}-app-data entity "PIDTEXTLINK"))
            (${a}-put-app entity "PIDTEXTLINK"
              (subst '(1000 . "NEEDS_REVIEW") (nth 8 payload) (cdr payload)))
            (if (member entity targets)
              (progn
                (setq owner (cdr (assoc 330 (entget entity)))
                  summary (if owner (${a}-app-data owner "PIDATTRSTATUS") nil))
                (if summary
                  (${a}-put-app owner "PIDATTRSTATUS"
                    (subst '(1000 . "NEEDS_REVIEW") (nth 4 summary) (cdr summary)))))))))
      (${a}-set-layer-state "PDF_DONE_TEXT" nil T)
      (${a}-batch-log (strcat "TEXT_ROLLBACK|" stable-id)) T)
    nil))

(defun ${a}-validate-text-reopen (/ entity payload ids stable-id failed result style)
  (setq entity (entnext) ids nil failed 0 style (${a}-arial-style))
  (while entity
    (setq payload (${a}-app-data entity "PIDTEXTLINK"))
    (if (and payload (= (cdr (nth 2 payload)) "SOURCE_TEXT")
             (= (cdr (nth 8 payload)) "PASS"))
      (progn
        (setq stable-id (cdr (nth 1 payload)))
        (setq result (vl-catch-all-apply '${a}-text-target-valid-p (list entity)))
        (if (or (null style) (vl-catch-all-error-p result) (not result))
          (if (not (member stable-id ids)) (setq ids (cons stable-id ids)))
          (progn
            (${a}-put-app (handent (cdr (nth 5 payload))) "PIDTEXTREOPEN"
              (list (cons 1000 stable-id) '(1000 . "REOPEN_PASS")))
            (${a}-batch-log (strcat "TEXT_REOPEN_PASS|" stable-id))))))
    (setq entity (entnext entity)))
  (foreach stable-id ids
    (${a}-rollback-text-links stable-id nil)
    (${a}-batch-log (strcat "NEEDS_REVIEW|TEXT_REOPEN_FAILED|" stable-id))
    (setq failed (1+ failed)))
  (prompt (strcat "\\nText reopen validation: " (itoa failed) " StableID(s) need review."))
  (= failed 0))
`}function T2(a){return`
(defun ${a}-json-escape (value / index char output)
  (setq index 1 output "")
  (while (<= index (strlen value))
    (setq char (substr value index 1))
    (setq output
      (strcat output
        (cond
          ((= char (chr 34)) (strcat (chr 92) (chr 34)))
          ((= char (chr 92)) (strcat (chr 92) (chr 92)))
          ((= char (chr 10)) (strcat (chr 92) "n"))
          ((= char (chr 13)) (strcat (chr 92) "r"))
          ((= char (chr 9)) (strcat (chr 92) "t"))
          (T char)))
    )
    (setq index (1+ index)))
  output)

(defun ${a}-json-number (value)
  (vl-string-translate "," "." (rtos value 2 16)))

(defun ${a}-text-snapshot-record (entity / data bounds point object rotation height)
  (setq data (entget entity)
    bounds (${a}-selection-bounds (ssadd entity))
    point (cdr (assoc 10 data))
    height (if (assoc 40 data) (cdr (assoc 40 data)) 0.0)
    object (vlax-ename->vla-object entity)
    rotation (vl-catch-all-apply 'vla-get-Rotation (list object)))
  (if (vl-catch-all-error-p rotation)
    (setq rotation (if (assoc 50 data) (* 180.0 (/ (cdr (assoc 50 data)) pi)) 0.0))
    (setq rotation (* 180.0 (/ rotation pi)))
  )
  (if (and bounds point)
    (strcat
      "{\\"type\\":\\"" (${a}-json-escape (cdr (assoc 0 data))) "\\","
      "\\"value\\":\\"" (${a}-json-escape (${a}-text-content entity)) "\\","
      "\\"position\\":[" (${a}-json-number (car point)) ","
        (${a}-json-number (cadr point)) ","
        (${a}-json-number (if (caddr point) (caddr point) 0.0)) "],"
      "\\"bbox\\":[" (${a}-json-number (nth 0 bounds)) ","
        (${a}-json-number (nth 1 bounds)) ","
        (${a}-json-number (nth 2 bounds)) ","
        (${a}-json-number (nth 3 bounds)) "],"
      "\\"rotation\\":" (${a}-json-number rotation) ","
      "\\"height\\":" (${a}-json-number height) ","
      "\\"layer\\":\\"" (${a}-json-escape (cdr (assoc 8 data))) "\\","
      "\\"handle\\":\\"" (${a}-json-escape (cdr (assoc 5 data))) "\\","
      "\\"pageNumber\\":" (itoa *p2dwg-source-page*) ","
      "\\"jobId\\":\\"" (${a}-json-escape *p2dwg-job-id*) "\\","
      "\\"sourceId\\":\\"" (${a}-json-escape *p2dwg-source-id*) "\\","
      "\\"sourceFile\\":\\"" (${a}-json-escape *p2dwg-source-alias*) "\\"}"
    )
    nil))

(defun ${a}-write-text-snapshot (imported / path stream index entity data layer record count
                                           source-count first)
  ; Rebuild this job's sidecar on each run so stale snapshots cannot masquerade
  ; as current text. Include numbered PDF layers such as PDF2_Text and PDF13_Text.
  (setq path *p2dwg-text-snapshot-path* stream nil count 0 source-count 0 first T)
  (if path (setq stream (open path "w")))
  (if stream
    (progn
      (write-line "{\\"schemaVersion\\":1,\\"records\\":[" stream)
      (setq index 0)
      (while (< index (sslength imported))
        (setq entity (ssname imported index) data (entget entity)
          layer (if data (cdr (assoc 8 data)) nil))
        (if (and data
                 (member (cdr (assoc 0 data)) '("TEXT" "MTEXT"))
                 layer
                 (${a}-pdf-source-layer-p layer))
          (progn
            (setq source-count (1+ source-count))
            (setq record (${a}-text-snapshot-record entity))
            (if record
              (progn
                (if (not first) (write-line "," stream))
                (write-line record stream)
                (setq first nil count (1+ count)))))
        )
        (setq index (1+ index)))
      (write-line "]}" stream)
      (close stream)
      (${a}-batch-log
        (strcat "TEXT_SNAPSHOT_WRITTEN|PATH=" path
          "|SOURCE_TEXT=" (itoa source-count) "|RECORDS=" (itoa count)))
      (if (< count source-count)
        (${a}-batch-log
          (strcat "TEXT_SNAPSHOT_WARNING|SOURCE_" (p2dwg-pad-page *p2dwg-source-page*)
            "|SOURCE_TEXT=" (itoa source-count) "|RECORDS=" (itoa count)
            "|REASON=INCOMPLETE_TEXT_RECORDS")))
      (prompt (strcat "\\nLocal PDF text snapshot written: " path))
      T)
    (progn
      (${a}-batch-log
        (strcat "TEXT_SNAPSHOT_SKIPPED|SOURCE_" (p2dwg-pad-page *p2dwg-source-page*)
          "|PATH="
          (if path path "UNAVAILABLE")
          "|REASON=" (if (and path (findfile path)) "EXISTS" "OPEN_FAILED")))
      (${a}-batch-log
        (strcat "TEXT_SNAPSHOT_WARNING|SOURCE_"
          (p2dwg-pad-page *p2dwg-source-page*) "|REASON=SNAPSHOT_FILE_UNAVAILABLE"))
      nil))
)
`}function A2(a){return`
(defun ${a}-geometry-only-selection (selection / result index entity)
  (setq result (ssadd) index 0)
  (repeat (sslength selection)
    (setq entity (ssname selection index))
    (if (not (member (cdr (assoc 0 (entget entity))) '("TEXT" "MTEXT" "ATTRIB" "ATTDEF")))
      (ssadd entity result))
    (setq index (1+ index)))
  result)

(defun ${a}-attribute-definitions (reference / definition entity data definitions)
  (setq definition (tblobjname "BLOCK" (cdr (assoc 2 (entget reference))))
    definitions nil entity (if definition (entnext definition) nil))
  (while (and entity (/= (cdr (assoc 0 (setq data (entget entity)))) "ENDBLK"))
    (if (= (cdr (assoc 0 data)) "ATTDEF") (setq definitions (cons data definitions)))
    (setq entity (entnext entity)))
  ; Wrapper/nested definitions are deliberately not edited globally.
  definitions)

(defun ${a}-reference-attributes (reference / object result)
  (setq object (vlax-ename->vla-object reference))
  (setq result (vl-catch-all-apply 'vla-GetAttributes (list object)))
  (if (vl-catch-all-error-p result) nil
    (progn
      (setq result (vl-catch-all-apply 'vlax-safearray->list (list (vlax-variant-value result))))
      (if (vl-catch-all-error-p result) nil result))))

(defun ${a}-text-in-zone-p (entity bounds zone / point x y width height)
  (setq point (cdr (assoc 10 (entget entity))) width (- (nth 2 bounds) (nth 0 bounds))
    height (- (nth 3 bounds) (nth 1 bounds)))
  (if point
    (progn
      (setq x (car point) y (cadr point))
      (and (> width 0.0) (> height 0.0)
        (cond
          ((= zone "inside") (and (>= x (nth 0 bounds)) (<= x (nth 2 bounds))
            (>= y (nth 1 bounds)) (<= y (nth 3 bounds))))
          ((= zone "above") (and (>= x (- (nth 0 bounds) (* width 0.5)))
            (<= x (+ (nth 2 bounds) (* width 0.5)))
            (> y (nth 3 bounds)) (<= y (+ (nth 3 bounds) height))))
          ((= zone "below") (and (>= x (- (nth 0 bounds) (* width 0.5)))
            (<= x (+ (nth 2 bounds) (* width 0.5)))
            (< y (nth 1 bounds)) (>= y (- (nth 1 bounds) height))))
          (T nil))))
    nil))

(defun ${a}-text-source-linked-p (entity)
  (if (${a}-app-data entity "PIDTEXTASSOC") T nil))

(defun ${a}-source-layer-p (entity / layer)
  (setq layer (cdr (assoc 8 (entget entity))))
  (and layer (wcmatch (strcase layer) "PDF_*")
    (not (wcmatch (strcase layer) "PDF_DONE_*"))))

(defun ${a}-tag-prefix-valid-p (value / index valid)
  (setq index 1 valid (> (strlen value) 0))
  (while (and valid (<= index (strlen value)))
    (if (null (vl-string-search (strcase (substr value index 1)) "ABCDEFGHIJKLMNOPQRSTUVWXYZ"))
      (setq valid nil))
    (setq index (1+ index)))
  valid)

(defun ${a}-tag-number-valid-p (value / index digits valid char)
  (setq index 1 digits 0 valid (> (strlen value) 0))
  (while (and valid (<= index (strlen value)))
    (setq char (strcase (substr value index 1)))
    (if (vl-string-search char "0123456789")
      (setq digits (1+ digits))
      (if (or (/= index (strlen value)) (null (vl-string-search char "ABCDEFGHIJKLMNOPQRSTUVWXYZ")))
        (setq valid nil)))
    (setq index (1+ index)))
  (and valid (<= 2 digits) (<= digits 5)))

(defun ${a}-instrument-tag-pair-position-p (function-entity number-entity bounds /
                                             function-bounds number-bounds function-center
                                             number-center function-height number-height tolerance)
  (setq function-bounds (${a}-selection-bounds (ssadd function-entity))
    number-bounds (${a}-selection-bounds (ssadd number-entity))
    function-height (if (assoc 40 (entget function-entity)) (cdr (assoc 40 (entget function-entity))) 0.0)
    number-height (if (assoc 40 (entget number-entity)) (cdr (assoc 40 (entget number-entity))) 0.0)
    tolerance (* 3.2 (max 0.01 function-height number-height)))
  (if (and function-bounds number-bounds
           (${a}-text-in-zone-p function-entity bounds "inside")
           (${a}-text-in-zone-p number-entity bounds "inside"))
    (progn
      (setq function-center
        (list (/ (+ (nth 0 function-bounds) (nth 2 function-bounds)) 2.0)
              (/ (+ (nth 1 function-bounds) (nth 3 function-bounds)) 2.0))
        number-center
        (list (/ (+ (nth 0 number-bounds) (nth 2 number-bounds)) 2.0)
              (/ (+ (nth 1 number-bounds) (nth 3 number-bounds)) 2.0)))
      (and (<= (abs (- (car function-center) (car number-center))) (* tolerance 1.8))
           (<= (abs (- (cadr function-center) (cadr number-center))) tolerance)))
    nil))

(defun ${a}-instrument-tag-source-pair (imported bounds value / dash prefix sequence index
                                      entity text functions numbers function-entity number-entity
                                      pairs layer)
  (setq dash (vl-string-search "-" (strcase value)) pairs nil)
  (if dash
    (progn
      (setq prefix (substr (strcase value) 1 dash)
        sequence (substr (strcase value) (+ dash 2)))
      (if (and (${a}-tag-prefix-valid-p prefix) (${a}-tag-number-valid-p sequence)
               (member prefix '("AI" "DI" "FI" "FIC" "FIT" "FQI" "LI" "LIC" "LS" "LSH"
                 "LSL" "PI" "PIC" "PDI" "PSH" "PSL" "TI" "TIC" "TSH" "TSL" "TT"
                 "PT" "FT" "LT" "FC" "PC" "TC" "LC" "AT" "AIT" "XV" "ZSO" "ZSC")))
        (progn
          (setq index 0 functions nil numbers nil)
          (repeat (sslength imported)
            (setq entity (ssname imported index) text (strcase (vl-string-trim " " (${a}-text-content entity)))
              layer (cdr (assoc 8 (entget entity))))
            (if (and (member (cdr (assoc 0 (entget entity))) '("TEXT" "MTEXT"))
                     (wcmatch (strcase layer) "PDF_*")
                     (not (wcmatch (strcase layer) "PDF_DONE_*"))
                     (not (${a}-text-source-linked-p entity)))
              (cond
                ((= text prefix) (setq functions (cons entity functions)))
                ((= text sequence) (setq numbers (cons entity numbers))))
             )
            (setq index (1+ index)))
          (foreach function-entity functions
            (foreach number-entity numbers
              (if (${a}-instrument-tag-pair-position-p function-entity number-entity bounds)
                (setq pairs (cons (list function-entity number-entity) pairs)))))
        )
      )
    )
  )
  (if (= (length pairs) 1) (car pairs) nil))

(defun ${a}-description-like-p (value / normalized)
  (setq normalized (strcase (vl-string-trim " " value)))
  (and (>= (strlen normalized) 5)
       (vl-string-search " " normalized)
       (not (wcmatch normalized "*-#*"))
       (not (wcmatch normalized "*[\\r\\n]*"))))

(defun ${a}-description-shared-zone-p (source reference zone attribute-tag /
                                      entity data definitions other-bounds definition shared)
  (setq entity (entnext) shared nil)
  (while (and entity (not shared))
    (setq data (entget entity))
    (if (and data (= (cdr (assoc 0 data)) "INSERT") (/= entity reference))
      (progn
        (setq definitions (${a}-attribute-definitions entity)
          other-bounds (${a}-selection-bounds (ssadd entity))
          definition (car (vl-remove-if-not
            '(lambda (entry) (= (strcase (cdr (assoc 2 entry))) attribute-tag))
            definitions)))
        (if (and definition other-bounds (${a}-text-in-zone-p source other-bounds zone))
          (setq shared T))))
    (setq entity (entnext entity)))
  shared)

(defun ${a}-description-source (imported reference bounds zone attribute-tag /
                                index entity matches value)
  (setq index 0 matches nil)
  (repeat (sslength imported)
    (setq entity (ssname imported index)
      value (${a}-text-content entity))
    (if (and (${a}-source-layer-p entity)
             (member (cdr (assoc 0 (entget entity))) '("TEXT" "MTEXT"))
             (not (${a}-text-source-linked-p entity))
             (${a}-description-like-p value)
             (${a}-text-in-zone-p entity bounds zone))
      (setq matches (cons entity matches)))
    (setq index (1+ index)))
  (if (and (= (length matches) 1)
           (not (${a}-description-shared-zone-p (car matches) reference zone attribute-tag)))
    (car matches) nil))

(defun ${a}-attribute-value-valid-p (value kind / index valid)
  (setq index 1 valid T)
  (if (and value (= kind "tag"))
    (while (and valid (<= index (strlen value)))
      (if (null (vl-string-search (strcase (substr value index 1)) "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789._/-"))
        (setq valid nil))
      (setq index (1+ index))))
  (and value (> (strlen value) 0) (<= (strlen value) 240)
    (not (wcmatch value "*[\\r\\n]*"))
    (cond
      ((= kind "tag") (and valid (wcmatch value "*#*")))
      ((= kind "number") (and (not (wcmatch value "*[~0-9.+-]*")) (distof value 2)))
      ((= kind "text") T)
      (T nil))))

(defun ${a}-attribute-source (imported bounds value zone / index entity layer matches)
  (setq index 0 matches nil)
  (repeat (sslength imported)
    (setq entity (ssname imported index) layer (cdr (assoc 8 (entget entity))))
    (if (and (member (cdr (assoc 0 (entget entity))) '("TEXT" "MTEXT"))
        (wcmatch (strcase layer) "PDF_*") (not (wcmatch (strcase layer) "PDF_DONE_*"))
        (not (${a}-text-source-linked-p entity))
        ; Rich/field-coded labels are not guessed from a visually nearby string.
        (= (${a}-text-content entity) value)
        (${a}-text-in-zone-p entity bounds zone))
      (setq matches (cons entity matches)))
    (setq index (1+ index)))
  (if (= (length matches) 1) (car matches) nil))

(defun ${a}-duplicate-tag-p (value reference / entity data parent duplicate object attribute)
  (setq duplicate (member (strcase value) *p2dwg-conflicting-tags*) entity (entnext))
  (while (and entity (not duplicate))
    (setq data (entget entity))
    (cond
      ((and (= (cdr (assoc 0 data)) "INSERT") (/= entity reference))
        (foreach attribute (${a}-reference-attributes entity)
          (if (= (strcase (vla-get-TextString attribute)) (strcase value))
            (setq duplicate T))))
      ((and (member (cdr (assoc 0 data)) '("TEXT" "MTEXT"))
            (/= entity reference)
            (= (cdr (nth 2 (${a}-app-data entity "PIDTEXTLINK"))) "FINAL_TEXT")
            (= (strcase (${a}-text-content entity)) (strcase value)))
        (setq duplicate T)))
    (setq entity (entnext entity)))
  duplicate)

(defun ${a}-attribute-summary (reference record approved-id candidate status / values attribute)
  (setq values nil)
  (foreach attribute (${a}-reference-attributes reference)
    (setq values (cons (list (vla-get-TagString attribute) (vla-get-TextString attribute)
      (vla-get-Handle attribute)) values)))
  (if (not (${a}-put-app reference "PIDATTRSTATUS"
      (append (list (cons 1000 (car record)) (cons 1000 approved-id)
        (cons 1000 candidate) (cons 1000 status))
        (${a}-text-chunks (vl-prin1-to-string values)))))
    (p2dwg-raise "Could not preserve the block attribute StableID link."))
  (${a}-batch-log (strcat "ATTRIBUTE_STATUS|" (car record) "|" status))
  (prompt (strcat "\\nATTRIBUTE STATUS = " status " | StableID=" (car record))))

(defun ${a}-mark-text-association (source reference record approved-id candidate tag value / handle)
  (setq handle (cdr (assoc 5 (entget source))))
  (and handle
    (${a}-put-app source "PIDTEXTASSOC"
      (list (cons 1000 (car record)) (cons 1000 (cdr (assoc 5 (entget reference))))
        (cons 1000 approved-id) (cons 1000 candidate) (cons 1000 tag)
        (cons 1000 value) (cons 1000 "PASS") (cons 1005 handle)))
    T))

(defun ${a}-prepare-attributes-worker (reference record bounds imported approved-id candidate /
    definitions attributes definition attribute tag rules rule value actual-value source source-list
    source-kind style snapshot original-geometry status flags entry same-definitions answer
    field-name)
  (setq definitions (${a}-attribute-definitions reference)
    attributes (${a}-reference-attributes reference) style (${a}-arial-style)
    *p2dwg-pending-attributes* nil status "PASS")
  (if (or (null definitions) (null attributes) (null style)) (setq status "NEEDS_REVIEW"))
  (foreach definition definitions
    (setq tag (strcase (cdr (assoc 2 definition))) flags (cdr (assoc 70 definition)))
    (setq same-definitions (vl-remove-if-not
      '(lambda (entry) (= (strcase (cdr (assoc 2 entry))) tag)) definitions))
    (if (/= (logand flags 2) 0)
      (progn
        ; Constant definitions are read-only. A non-Narrow constant prevents final approval.
        (if (not (wcmatch (strcase (cdr (assoc 3 (tblsearch "STYLE" (cdr (assoc 7 definition)))))) "*ARIALN.TTF"))
          (setq status "NEEDS_REVIEW")))
      (progn
        (setq attribute nil)
        (foreach entry attributes
          (if (= (strcase (vla-get-TagString entry)) tag)
            (if attribute (setq status "NEEDS_REVIEW") (setq attribute entry))))
        (setq rules (vl-remove-if-not '(lambda (entry) (= (car entry) tag)) *p2dwg-attribute-rules*))
        (setq rule (if (= (length rules) 1) (car rules) nil))
         (setq field-name (if rule (nth 1 rule) nil)
           value (if rule (cdr (assoc field-name (nth 4 record))) nil)
           actual-value value source-kind "EDE_EXACT"
           source (if (and rule value (${a}-attribute-value-valid-p value (nth 2 rule)))
             (${a}-attribute-source imported bounds value (nth 3 rule)) nil))
         (if (and rule (null source) (= field-name "ITEMTAG")
                  (= (nth 2 record) "Instrument")
                  (${a}-attribute-value-valid-p value "tag"))
           (progn
             (setq source (${a}-instrument-tag-source-pair imported bounds value))
             (if source (setq source-kind "INSTRUMENT_PAIR"))))
         (if (and rule (null source) (= field-name "DESCRIPTION")
                  (or (null value) (= value "")))
           (progn
              (setq source
                (${a}-description-source imported reference bounds (nth 3 rule) tag))
             (if source
               (progn
                 (setq actual-value (${a}-text-content source) source-kind "DESCRIPTION_SUGGESTION")
                 (initget "Yes No")
                 (setq answer
                   (getkword
                     (strcat "\\nUnique DESCRIPTION suggestion for " (car record) ": "
                       actual-value ". Accept? [Yes/No] <No>: ")))
                 (if (/= (strcase (if answer answer "No")) "YES")
                   (setq source nil actual-value nil))))))
         (setq source-list (cond ((null source) nil) ((listp source) source) (T (list source))))
         (if (and attribute style rule source actual-value
                  (${a}-attribute-value-valid-p actual-value (nth 2 rule))
                  (= (length same-definitions) 1)
                  (not (wcmatch (vla-get-TextString attribute) "*%<*"))
                  (not (and (= (nth 2 rule) "tag") (${a}-duplicate-tag-p actual-value reference))))
          (progn
            (setq snapshot (entget (vlax-vla-object->ename attribute) '("*"))
              original-geometry (${a}-text-geometry (vlax-vla-object->ename attribute)))
            ; Register rollback BEFORE the first mutation, including setter errors.
             (setq *p2dwg-pending-attributes*
               (cons
                 (list (vlax-vla-object->ename attribute) snapshot source-list tag rule
                   actual-value source-kind
                   (if (= source-kind "EDE_EXACT") nil
                     (mapcar '(lambda (source-entity)
                       (list source-entity (entget source-entity '("*")))) source-list)))
                 *p2dwg-pending-attributes*))
             (vla-put-TextString attribute actual-value)
            (if (not (and
                 (= (vla-get-TextString attribute) actual-value)
                (${a}-font-text (vlax-vla-object->ename attribute) style nil)
                (equal original-geometry (${a}-text-geometry (vlax-vla-object->ename attribute)) 0.00000001)))
              (p2dwg-raise "Attribute value/font changed its approved geometry.")))
          (progn
            (setq status "NEEDS_REVIEW")
            (prompt (strcat "\\nATTRIBUTE NEEDS_REVIEW: " tag
              " (missing/ambiguous definition, rule, bounded PDF evidence, EDE value or duplicate tag).")))))))
  (${a}-attribute-summary reference record approved-id candidate status)
  *p2dwg-pending-attributes*)

(defun ${a}-restore-pending-attributes (plan / entry source-snapshot)
  (foreach entry plan
    (progn
      (if (not (${a}-text-restore (car entry) (cadr entry)))
        (p2dwg-raise "Attribute rollback failed; this page was not saved."))
      (foreach source-snapshot (nth 7 entry)
        (if (not (${a}-text-restore (car source-snapshot) (cadr source-snapshot)))
          (p2dwg-raise "Text-association rollback failed; this page was not saved.")))))
  T)

(defun ${a}-prepare-attributes (reference record bounds imported approved-id candidate / result plan)
  (setq *p2dwg-pending-attributes* nil)
  (setq result (vl-catch-all-apply '${a}-prepare-attributes-worker
    (list reference record bounds imported approved-id candidate)))
  (if (vl-catch-all-error-p result)
    (progn
      (${a}-restore-pending-attributes *p2dwg-pending-attributes*)
      (setq *p2dwg-pending-attributes* nil)
      (${a}-attribute-summary reference record approved-id candidate "NEEDS_REVIEW")
      (${a}-batch-log (strcat "NEEDS_REVIEW|ATTRIBUTE_PREPARE|" (vl-catch-all-error-message result))) nil)
    result))

(defun ${a}-commit-attributes (plan reference record approved-id candidate / entry status source ok)
  (setq status (cdr (nth 4 (${a}-app-data reference "PIDATTRSTATUS"))))
  (foreach entry plan
    (setq ok
      (and
        (${a}-put-app (car entry) "PIDATTRRULE"
          (list (cons 1000 (car record)) (cons 1000 (nth 3 entry))
            (cons 1000 (nth 1 (nth 4 entry))) (cons 1000 (nth 2 (nth 4 entry)))
            (cons 1000 (nth 3 (nth 4 entry))) '(1000 . "BOUNDED_PDF_AND_CONFIRMED_EDE_V1")))
        T))
    (if (and ok (= (nth 6 entry) "EDE_EXACT"))
      (foreach source (nth 2 entry)
        (if (not (${a}-archive-text source (car entry) (car record) approved-id (nth 3 entry) candidate))
          (setq ok nil))))
    (if (and ok (/= (nth 6 entry) "EDE_EXACT"))
      (foreach source (nth 2 entry)
        (if (not (${a}-mark-text-association source reference record approved-id candidate
                  (nth 3 entry) (nth 5 entry)))
          (setq ok nil))))
    (if (not ok)
      (progn
        (${a}-restore-pending-attributes (list entry))
        (setq status "NEEDS_REVIEW"))))
  (${a}-attribute-summary reference record approved-id candidate status)
  (setq *p2dwg-pending-attributes* nil)
  T)
`}function D2(a){return["PROJECT_TITLE_BLOCK_SCOPE_V1",`workspaceType=${a.workspaceType}`,`projectId=${a.groupId}`,`titleBlockId=${a.titleBlockId}`,`titleBlockPath=${a.titleBlockPath}`,`xrefName=${a.xrefName}`,`expectedSizeMm=${gn.width}x${gn.height}`,`version=${a.version}`,""].join(`
`)}function sr(a,r){return a.match(new RegExp(`(?:^|;)${r}=([^;]*)`,"i"))?.[1]?.trim()??null}function N2(a){const r=a.flatMap(o=>{if(o.category!=="textStyle")return[];const g=(sr(o.detail,"font")?.split(/[\\/]/).pop()?.replace(/\.(ttf|shx|otf)$/i,"")??"").replace(/[\s_-]/g,"").toUpperCase(),f=sr(o.detail,"height"),m=sr(o.detail,"width"),y=sr(o.detail,"oblique");if(!["ARIALN","ARIALNARROW"].includes(g)||f===null||m===null||y===null||Number(f)!==0)return[];const p=Number(m),b=Number(y);return!Number.isFinite(p)||p<=0||!Number.isFinite(b)?[]:[{name:o.name.trim(),signature:`${g}|${p}|${b}|${sr(o.detail,"bigfont")??""}`}]});if(r.length===0)return null;if(new Set(r.map(o=>o.signature)).size>1)throw new Error("Legends Library has conflicting variable-height Arial Narrow text styles. Keep one approved general style or resolve the conflicting standards before downloading the runner.");return r.map(o=>o.name).sort((o,l)=>o.localeCompare(l))[0]}function C2(a){return a.filter(r=>{if(r.category!=="textStyle")return!1;const s=sr(r.detail,"font")??"",o=sr(r.detail,"bigfont")??"";return/\.shx$/i.test(s)||/\.shx$/i.test(o)})}function R2(a){for(const r of a)if(r.category==="textStyle"){if(!sr(r.detail,"font"))throw new Error(`Approved text style "${r.name}" has no font.`);for(const s of["height","width","oblique"]){const o=sr(r.detail,s);if(o===null)continue;const l=Number(o);if(!Number.isFinite(l)||s==="height"&&l<0||s==="width"&&l<=0)throw new Error(`Approved text style "${r.name}" has an invalid ${s}.`)}}}const Jl={name:"P2DWG_ARIAL_NARROW_GLOBAL",category:"textStyle",detail:"font=arialn.ttf;height=0;width=1;oblique=0;bigfont=",discipline:"Shared"};function _2(a,r=!1){const s=N2(a),o=C2(a),l=[...a,...o.filter(u=>!a.some(g=>g.category==="textStyle"&&g.name.toUpperCase()===u.name.toUpperCase()))];if(s)return{standards:l,styleName:s,source:"LEGENDS_LIBRARY"};if(r)throw new Error("LEGENDS_LIBRARY_INCOMPLETE: the active Legends Library has no reviewed variable-height Arial Narrow style. The runner will not replace its text standards with a generic style.");if(a.some(u=>u.category==="textStyle"&&u.name.trim().toUpperCase()===Jl.name.toUpperCase()))throw new Error(`Legends Library text style "${Jl.name}" conflicts with the fixed Arial Narrow default.`);return{standards:[...l,Jl],styleName:Jl.name,source:"GLOBAL_USER_APPROVED_DEFAULT"}}function I2(a){const r=a.flatMap(l=>{if(l.category!=="layer")return[];const u=l.name.trim(),g=u.toUpperCase();if(!u||g==="0"||/^(PDF|P2DWG)|TITLE|LOGO|BORDER|FRAME/.test(g))return[];const f=g.replace(/[^A-Z0-9]/g,""),m=f==="FGENTEXT"?100:f==="GENTEXT"?90:/TEXT|ANNOT|NOTE/.test(g)?50:0;return m?[{name:u,priority:m}]:[]});if(r.length===0)return null;const s=Math.max(...r.map(l=>l.priority)),o=r.filter(l=>l.priority===s);if(o.length>1)throw new Error(`Legends Library has multiple equally suitable general text layers: ${o.map(l=>l.name).join(", ")}. Resolve the default text layer before downloading the runner.`);return o[0].name}function L2(a,r,s,o,l=[],u=[],g=[],f=!1){const m=String(a).padStart(2,"0"),y=`PDF2DWG${m}`,p=`p2dwg${m}`,b=E2.map(et).join(" ");R2(o);const v=_2(o,f),E=v.standards,_=I2(o),A=s.map(O=>`(${et(O.fallbackCategory.toLowerCase())} ${et(O.blockName)} ${et(O.sourcePath)} ${et(O.targetLayer)} ${O.wipeoutBoundary?LS(O.wipeoutBoundary):"nil"} ${et(O.blockAssetId)} (${(O.requiredShapeFonts??[]).map(et).join(" ")}) ${O.autoPlacementSignature?`(${O.autoPlacementSignature.points.map(te=>`(${ec(te[0])} ${ec(te[1])})`).join(" ")})`:"nil"} ${O.autoPlacementSignature?`(("PATH" . ${O.autoPlacementSignature.primitiveClasses.PATH}) ("CURVE" . ${O.autoPlacementSignature.primitiveClasses.CURVE}))`:"nil"} ${O.autoPlacementSignature?ec(O.autoPlacementSignature.aspectRatio):"nil"})`).join(`
    `),S=o.filter(O=>O.category==="layer").map(O=>{const te=O.detail.match(/(?:^|;)color=(\d+)/i)?.[1],G=O.detail.match(/(?:^|;)lineweight=(-?\d+)/i)?.[1],ae=O.detail.match(/(?:^|;)linetype=([^;]+)/i)?.[1]?.trim();if(!te||!G||!ae)throw new Error(`Approved layer "${O.name}" is missing its Legends color, lineweight, or linetype. Re-extract the layer instead of substituting defaults.`);const ue=Number(te),Ee=Number(G),oe=[-3,-2,-1].includes(Ee)||Number.isInteger(Ee)&&Ee>=0&&Ee<=211;if(!Number.isInteger(ue)||ue<1||ue>255||!oe)throw new Error(`Approved layer "${O.name}" has invalid color or lineweight values.`);return`(${et(O.name)} ${ue} ${Ee} ${et(ae)})`}).join(`
    `);o.filter(O=>O.category==="layer").map(O=>O.name.trim()).filter(Boolean);const T=h2(),L=E.filter(O=>O.category==="textStyle").map(O=>{const te=(ue,Ee)=>O.detail.match(new RegExp(`(?:^|;)${ue}=([^;]*)`,"i"))?.[1]??Ee,G=(ue,Ee)=>{const oe=Number(te(ue,String(Ee)));if(!Number.isFinite(oe)||ue==="height"&&oe<0||ue==="width"&&oe<=0)throw new Error(`Approved text style "${O.name}" has an invalid ${ue}. Re-review the supplied CAD text format.`);return String(oe)},ae=te("font","").trim();if(!ae)throw new Error(`Approved text style "${O.name}" has no font. Re-review it instead of substituting a default font.`);return`(${et(O.name)} ${G("height",0)} ${G("width",1)} ${G("oblique",0)} ${et(ae)} ${et(te("bigfont",""))})`}).join(`
    `),k=o.filter(O=>O.category==="linetype").filter(O=>!["CONTINUOUS","BYLAYER","BYBLOCK"].includes(O.name.trim().toUpperCase())).flatMap(O=>{const te=Lv(O.name,O.detail);if(!te)throw new Error(`Approved linetype "${O.name}" has an unsupported or incomplete definition. Re-extract it with the current extractor; the runner will not omit its marks or substitute Continuous.`);const G=O.detail.match(/(?:^|;)description=([^;]*)/i)?.[1]?.trim()||O.name,ae=te.segments.map(ue=>{const Ee=[String(ue.length),String(ue.flags)];return ue.kind==="shape"?Ee.push(String(ue.shapeNumber),et(ue.styleName),et(ue.shapeFile),String(ue.scale),String(ue.rotation),String(ue.offsetX),String(ue.offsetY)):ue.kind==="text"&&Ee.push(et(ue.text),et(ue.styleName),et(ue.fontFile),String(ue.scale),String(ue.rotation),String(ue.offsetX),String(ue.offsetY)),`(${Ee.join(" ")})`}).join(" ");return[`(${et(O.name)} ${et(G)} ${String(te.patternLength)} (${ae}))`]}).join(`
    `),C=o.filter(O=>O.category==="dimensionStyle").map(O=>{const te=lT(O.name,O.detail),G=ue=>ue.map(([Ee,oe])=>`(${Ee} . ${typeof oe=="string"?et(oe):ec(oe)})`).join(" "),ae=te.resources.map(([ue,Ee])=>[ue,ue===340?v.styleName:Ee]);return`(${et(O.name)} (${G(te.properties)}) (${G(ae)}))`}).join(`
    `),x=l.map(O=>`(${et(O.stableId.toUpperCase())} ${et(O.itemTag.trim())} ${et(O.type)} ${O.pageNumber} (${$i.map(te=>`(${et(te.toUpperCase())} . ${et(te==="itemTag"?O.itemTag.trim():O.fields?.[te]??"")})`).join(" ")}))`).join(`
    `);z2(o);const j=`; Local AutoCAD runner. The matching source PDF is packaged separately.
; Copyright (c) 2026 gaurav.cbiindia.
; Run command ${y} in AutoCAD for Windows.
; Each imported entity is stamped with a generic source alias and source page.

(vl-load-com)
(setq *p2dwg-attribute-rules* '(${u.map(O=>`(${et(O.attributeTag)} ${et(O.edeField.toUpperCase())} ${et(O.valueType)} ${et(O.textZone)})`).join(" ")}))
(setq *p2dwg-conflicting-tags* '(${g.map(O=>et(O.toUpperCase())).join(" ")}))
(if (not (boundp '*p2dwg-batch-mode*)) (setq *p2dwg-batch-mode* nil))
(setq *p2dwg-approved-symbols* '(
    ${A}
))
(setq *p2dwg-approved-layers* '(
    ${S}
))
(setq *p2dwg-approved-text-styles* '(
    ${L}
))
(setq *p2dwg-approved-text-style-name* ${et(v.styleName)})
(setq *p2dwg-approved-text-style-source* ${et(v.source)})
(setq *p2dwg-approved-text-layer-name* ${_?et(_):"nil"})
(setq *p2dwg-approved-linetypes* '(
    ${k}
))
(setq *p2dwg-approved-dimension-styles* '(
    ${C}
))
(setq *p2dwg-ede-records* '(
    ${x}
))

(defun ${p}-pad-page (value / text)
  (setq text (itoa value))
  (while (< (strlen text) 3)
    (setq text (strcat "0" text))
  )
  text
)

(defun ${p}-find-text-font (fontFile / resolved windowsDir localFonts fontDirs directory candidate)
  (setq resolved (findfile fontFile))
  (if (and (null resolved)
           (wcmatch (strcase fontFile) "*.TTF,*.TTC,*.OTF"))
    (progn
      (setq windowsDir (getenv "WINDIR"))
      (setq localFonts (getenv "LOCALAPPDATA"))
      (setq fontDirs nil)
      (if windowsDir
        (setq fontDirs (append fontDirs (list (strcat windowsDir "\\\\Fonts\\\\"))))
      )
      (if localFonts
        (setq fontDirs
          (append fontDirs
            (list (strcat localFonts "\\\\Microsoft\\\\Windows\\\\Fonts\\\\")))
        )
      )
      (foreach directory fontDirs
        (if (null resolved)
          (progn
            (setq candidate (findfile (strcat directory fontFile)))
            (if candidate (setq resolved candidate))
          )
        )
      )
    )
  )
  resolved
)

(defun ${p}-find-linetype-font (fontFile textBased / resolved)
  (setq resolved (${p}-find-text-font fontFile))
  ; Some standard AutoCAD SHX styles store only "txt"; try the conventional
  ; extension for text segments without changing the approved font name.
  (if (and textBased
           (null resolved)
           (null (vl-string-search "." fontFile)))
    (setq resolved (findfile (strcat fontFile ".shx")))
  )
  resolved
)

(defun ${p}-ensure-complex-style (styleName fontFile textBased / resolvedFont data updated styleEntity)
  (setq resolvedFont (${p}-find-linetype-font fontFile textBased))
  (if (not resolvedFont)
    (p2dwg-raise (strcat "Required complex linetype font " fontFile " was not found in AutoCAD's support paths. Install it, then rerun; its marks will not be omitted."))
  )
  (setq data (tblsearch "STYLE" styleName))
  (if data
    (progn
      (setq updated (${p}-put-group 3 resolvedFont data))
      (setq updated (${p}-put-group 4 "" updated))
      (setq updated (${p}-put-group 40 0.0 updated))
      (setq updated (${p}-put-group 41 1.0 updated))
      (setq updated (${p}-put-group 50 0.0 updated))
      (setq updated (${p}-put-group 71 0 updated))
      (entmod updated)
    )
    (entmake
      (list
        '(0 . "STYLE")
        '(100 . "AcDbSymbolTableRecord")
        '(100 . "AcDbTextStyleTableRecord")
        (cons 2 styleName)
        '(70 . 0)
        '(40 . 0.0)
        '(41 . 1.0)
        '(50 . 0.0)
        '(71 . 0)
        '(42 . 2.5)
        (cons 3 resolvedFont)
        '(4 . "")
      )
    )
  )
  (setq styleEntity (tblobjname "STYLE" styleName))
  (if (not styleEntity)
    (p2dwg-raise (strcat "Could not create the complex linetype style " styleName "."))
  )
  styleEntity
)

(defun ${p}-ensure-layer (name color weight linetype)
  (if (or (= (strcase linetype) "BYLAYER") (= (strcase linetype) "BYBLOCK"))
    (setq linetype "CONTINUOUS")
  )
  (if (not (${p}-ensure-linetype linetype))
    (p2dwg-raise (strcat "Approved linetype " linetype " could not be loaded. Page canceled; no Continuous fallback was applied."))
  )
  (if (not (${p}-set-layer-standard name color weight linetype))
    (p2dwg-raise (strcat "Approved layer " name " could not be created or updated. Page canceled."))
  )
)

(defun ${p}-ensure-linetype (name / definition description segments total record
                                        existing updated result segment dash flags styleEntity)
  (if (member (strcase name) '("CONTINUOUS" "BYLAYER" "BYBLOCK"))
    T
    (progn
      (setq definition
        (car
          (vl-remove-if-not
            '(lambda (entry) (= (strcase (car entry)) (strcase name)))
            *p2dwg-approved-linetypes*
          )
        )
      )
      (if (not definition)
        nil
        (progn
          (setq description (cadr definition))
            (setq total (caddr definition))
            (setq segments (cadddr definition))
          ; tblsearch returns a symbol-table lookup record, not the full
          ; entity data entmod needs on drawings whose template already has
          ; standard linetypes loaded.
          (setq existing (tblobjname "LTYPE" name))
          (if existing
            (progn
              (setq updated (entget existing))
              (setq updated
                (vl-remove-if
                    '(lambda (entry) (member (car entry) '(3 9 40 44 45 46 49 50 72 73 74 75 340)))
                  updated
                )
              )
            )
            (setq updated
              (list
                '(0 . "LTYPE")
                '(100 . "AcDbSymbolTableRecord")
                '(100 . "AcDbLinetypeTableRecord")
                (cons 2 name)
                '(70 . 0)
              )
            )
          )
          (setq record
            (append updated
              (list
                (cons 3 description)
                '(72 . 65)
                (cons 73 (length segments))
                (cons 40 total)
              )
            )
          )
            (foreach segment segments
              (setq dash (car segment))
              (setq flags (cadr segment))
              (setq record (append record (list (cons 49 dash) (cons 74 flags))))
            (if (or (= (logand flags 2) 2) (= (logand flags 4) 4))
                (progn
                  (setq styleEntity
                    (${p}-ensure-complex-style
                      (nth 3 segment)
                      (nth 4 segment)
                      (= (logand flags 2) 2)
                    )
                  )
                  ; entmake/entmod require an ENAME for hard-pointer groups.
                  ; A hexadecimal handle string is valid in a DXF file only.
                  (if (not (and (= (type styleEntity) 'ENAME) (entget styleEntity)))
                    (p2dwg-raise (strcat "Could not resolve the shape style entity for linetype " name "."))
                  )
                  (setq record
                    (append record
                      (list
                         (cons 75 (if (= (logand flags 2) 2) 0 (nth 2 segment)))
                        (cons 340 styleEntity)
                        (cons 46 (nth 5 segment))
                        (cons 50 (nth 6 segment))
                        (cons 44 (nth 7 segment))
                        (cons 45 (nth 8 segment))
                      )
                    )
                  )
                   (if (= (logand flags 2) 2)
                    (setq record (append record (list (cons 9 (nth 2 segment)))))
                  )
                )
              )
            )
            (setq result
              (if existing
                (entmod record)
                (entmake record)
              )
            )
            (and result (tblsearch "LTYPE" name))
        )
      )
    )
  )
)

(defun ${p}-put-group (code value data / prior)
  (setq prior (assoc code data))
  (if prior (subst (cons code value) prior data) (append data (list (cons code value))))
)

(defun ${p}-set-layer-standard (name color weight linetype / layer-entity data updated verified)
  (setq layer-entity (tblobjname "LAYER" name))
  (if layer-entity
    (progn
      ; entmod needs the actual table-record entity data, not tblsearch's
      ; lookup result. The first page creates these layers; later pages update them.
      (setq data (entget layer-entity))
      (setq updated (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data))
      (setq updated (${p}-put-group 62 color updated))
      (setq updated (${p}-put-group 6 linetype updated))
      (setq updated (${p}-put-group 370 weight updated))
      (if (entmod updated)
        (progn
          (setq verified (entget layer-entity))
          (and verified
            (assoc 62 verified)
            (assoc 6 verified)
            (assoc 370 verified)
            (not (assoc 420 verified))
            (= (abs (cdr (assoc 62 verified))) color)
            (= (strcase (cdr (assoc 6 verified))) (strcase linetype))
            (= (cdr (assoc 370 verified)) weight))
        )
        nil
      )
    )
    (entmake
      (list
        '(0 . "LAYER")
        '(100 . "AcDbSymbolTableRecord")
        '(100 . "AcDbLayerTableRecord")
        (cons 2 name)
        '(70 . 0)
        (cons 62 color)
        (cons 6 linetype)
        (cons 370 weight)
      )
    )
  )
)

(defun ${p}-set-insert-layer (entity layer-name / data entity-type updated verified)
  (if (and entity (tblsearch "LAYER" layer-name))
    (progn
      (setq data (entget entity))
      (setq entity-type (cdr (assoc 0 data)))
      (if (equal (strcase entity-type) "INSERT")
        (progn
          (setq updated
            (vl-remove-if
              '(lambda (pair) (member (car pair) '(420 430)))
              data))
          (setq updated (${p}-put-group 8 layer-name updated))
          (setq updated (${p}-put-group 62 256 updated))
          (setq updated (${p}-put-group 6 "BYLAYER" updated))
          (setq updated (${p}-put-group 370 -1 updated))
          (if (entmod updated)
            (progn
              (entupd entity)
              (setq verified (entget entity))
              (and
                (= (strcase (cdr (assoc 8 verified))) (strcase layer-name))
                (= (if (assoc 62 verified) (cdr (assoc 62 verified)) 256) 256)
                (= (strcase (if (assoc 6 verified) (cdr (assoc 6 verified)) "BYLAYER")) "BYLAYER")
                (= (if (assoc 370 verified) (cdr (assoc 370 verified)) -1) -1)
                (not (assoc 420 verified))
                (not (assoc 430 verified)))
            )
            nil
          )
        )
        nil
      )
    )
    nil
  )
)

(defun ${p}-set-layer-state (name visible locked / layer-entity data color flags updated)
  (setq layer-entity (tblobjname "LAYER" name))
  (if layer-entity
    (progn
      (setq data (entget layer-entity))
      (setq color (if (assoc 62 data) (abs (cdr (assoc 62 data))) 7))
      (if (= color 0) (setq color 7))
      (setq updated (${p}-put-group 62 (if visible color (- color)) data))
      (setq flags (if (assoc 70 data) (cdr (assoc 70 data)) 0))
      ; A source layer is never frozen by this workflow; it is only locked.
      (if (= 1 (logand flags 1)) (setq flags (1- flags)))
      (if locked
        (if (= 0 (logand flags 4)) (setq flags (+ flags 4)))
        (if (/= 0 (logand flags 4)) (setq flags (- flags 4)))
      )
      (setq updated (${p}-put-group 70 flags updated))
      (and (entmod updated) (tblsearch "LAYER" name))
    )
    nil
  )
)

(defun ${p}-source-layer-suffix (name)
  (cond
    ((= (strcase name) "PDF_EQUIP") "EQUIP")
    ((= (strcase name) "PDF_INST") "INST")
    ((= (strcase name) "PDF_PIPE_INLINE") "PIPE_INLINE")
    ((= (strcase name) "PDF_TEXT") "TEXT")
    (T nil)
  )
)

(defun ${p}-pdf-source-layer-p (name / normalized character index)
  (setq normalized (if name (strcase name) ""))
  (and
    (>= (strlen normalized) 4)
    (= (substr normalized 1 3) "PDF")
    (or
      (= (substr normalized 4 1) "_")
      (and
        (wcmatch (substr normalized 4 1) "#")
        (progn
          (setq index 4)
          (while (and (<= index (strlen normalized)) (wcmatch (substr normalized index 1) "#"))
            (setq index (1+ index)))
          (<= index (strlen normalized))
        )
      )
    )
    (/= (substr normalized 1 9) "PDF_DONE_")
  )
)

(defun ${p}-selection-source-layers (selection / index entity data name layers valid)
  (if selection
    (progn
      (setq index 0 layers nil valid T)
      (while (and valid (< index (sslength selection)))
        (setq entity (ssname selection index))
        (setq data (entget entity))
        (setq name (if (assoc 8 data) (cdr (assoc 8 data)) nil))
        (if (or
              (not (${p}-pdf-source-layer-p name))
              (null (tblsearch "LAYER" name)))
          (setq valid nil)
          (if (not (member name layers))
            (setq layers (append layers (list name)))
          )
        )
        (setq index (1+ index))
      )
      (if valid layers nil)
    )
    nil
  )
)

(defun ${p}-auto-selection-source-layers (selection / index entity data name layers valid)
  (if selection
    (progn
      (setq index 0 layers nil valid T)
      (while (and valid (< index (sslength selection)))
        (setq entity (ssname selection index)
              data (entget entity)
              name (if (assoc 8 data) (strcase (cdr (assoc 8 data))) nil))
        (if (or (null name)
                (and (/= name "0") (not (${p}-pdf-source-layer-p name)))
                (null (tblsearch "LAYER" name)))
          (setq valid nil)
          (if (not (member name layers))
            (setq layers (append layers (list name))))
        )
        (setq index (1+ index))
      )
      (if valid layers nil))
    nil)
)

(defun ${p}-category-for-source-layers (source-layers / category current suffix valid source-layer)
  (setq category nil valid T)
  (foreach source-layer source-layers
    (setq suffix (${p}-source-layer-suffix source-layer))
    (setq current
      (cond
        ((equal suffix "EQUIP") "equipment")
        ((equal suffix "INST") "instrument")
        ((equal suffix "PIPE_INLINE") "inline component")
        (T nil)
      )
    )
    (if (null current)
      (setq valid nil)
      (if category
        (if (not (equal category current)) (setq valid nil))
        (setq category current)
      )
    )
  )
  (if valid category nil)
)

(defun ${p}-source-layer-for-category (category)
  (cond
    ((= (strcase category) "EQUIPMENT") "PDF_EQUIP")
    ((= (strcase category) "INSTRUMENT") "PDF_INST")
    ((= (strcase category) "INLINE COMPONENT") "PDF_PIPE_INLINE")
    (T nil)
  )
)

(defun ${p}-choose-source-category (/ answer)
  (initget "Equipment Instrument Inline")
  (setq answer
    (getkword
      "\\nThese PDF layers do not identify a symbol category. Choose by the visible item, not the layer name [Equipment/Instrument/Inline] <Cancel>: "
    )
  )
  (cond
    ((equal answer "Equipment") "equipment")
    ((equal answer "Instrument") "instrument")
    ((equal answer "Inline") "inline component")
    (T nil)
  )
)

(defun ${p}-snapshot-source-layer (entity snapshots / entry source-layer)
  (setq source-layer nil)
  (foreach entry snapshots
    (if (equal entity (car entry))
      (setq source-layer (nth 2 entry))
    )
  )
  source-layer
)

(defun ${p}-source-target-layer-compatible-p (source-layer target-layer / suffix accepted)
  (setq suffix (${p}-source-layer-suffix source-layer))
  (if suffix
    (progn
      (setq accepted
        (cond
          ((= suffix "EQUIP") '("EQUIP" "F_EQUIP"))
          ((= suffix "INST") '("INST" "F_INST"))
          ((= suffix "PIPE_INLINE") '("PIPE_INLINE" "F_PIPE_INLINE"))
          ((= suffix "TEXT") '("TEXT" "F_GEN_TEXT"))
          (T nil)
        )
      )
      (and accepted (member (strcase target-layer) accepted))
    )
    nil
  )
)

(defun ${p}-auto-source-target-layer-compatible-p
       (source-layers target-layer / category suffix accepted valid source-layer)
  (setq category (${p}-category-for-source-layers source-layers))
  (if category
    (progn
      (setq accepted
        (cond
          ((equal category "equipment") '("EQUIP" "F_EQUIP"))
          ((equal category "instrument") '("INST" "F_INST"))
          ((equal category "inline component") '("PIPE_INLINE" "F_PIPE_INLINE"))
          (T nil)))
      (and accepted (member (strcase target-layer) accepted)))
    (progn
      ; Generic PDFIMPORT layer names may not encode the symbol discipline.
      ; The caller compares only approved blocks and still requires a unique,
      ; high-confidence geometric match. Exclude known non-placement layers.
      (setq valid (and source-layers T))
      (foreach source-layer source-layers
        (setq suffix
          (if (= source-layer "0")
            "0"
            (if (>= (strlen source-layer) 5)
            (substr (strcase source-layer) 5)
            "")))
        (if (or
              (and (/= source-layer "0")
                   (not (${p}-pdf-source-layer-p source-layer)))
              (wcmatch (if suffix suffix "") "TEXT,BORDER*,ELEC,MISC,VENDOR,PIPE*,TITLE*,DEFPOINTS"))
          (setq valid nil)))
      valid))
)

(defun ${p}-ensure-archive-layer (source-layer archive-layer / source-record
                                               source-data color linetype weight made)
  (setq source-record (tblsearch "LAYER" source-layer))
  (if (not source-record)
    nil
    (if (tblsearch "LAYER" archive-layer)
      (${p}-set-layer-state archive-layer T nil)
      (progn
        (setq source-data source-record)
        (setq color (if (assoc 62 source-data) (abs (cdr (assoc 62 source-data))) 7))
        (if (= color 0) (setq color 7))
        (setq linetype (if (assoc 6 source-data) (cdr (assoc 6 source-data)) "CONTINUOUS"))
        (setq weight (if (assoc 370 source-data) (cdr (assoc 370 source-data)) 25))
        (setq made
          (entmake
            (list
              '(0 . "LAYER")
              '(100 . "AcDbSymbolTableRecord")
              '(100 . "AcDbLayerTableRecord")
              (cons 2 archive-layer)
              '(70 . 0)
              (cons 62 color)
              (cons 6 linetype)
              (cons 370 weight)
            )
          )
        )
        (and made (tblsearch "LAYER" archive-layer))
      )
    )
  )
)

(defun ${p}-bounds-center (bounds)
  (list
    (/ (+ (nth 0 bounds) (nth 2 bounds)) 2.0)
    (/ (+ (nth 1 bounds) (nth 3 bounds)) 2.0)
    0.0
  )
)

(defun ${p}-fit-block-to-source (block-reference source-bounds / object block-bounds
                                           source-width source-height block-width block-height
                                           scale-x scale-y scale-factor aspect-error position-error
                                           tolerance source-center block-center insertion-point new-point
                                           result final-bounds final-width final-height width-error
                                           height-error coverage-x coverage-y coverage)
  (setq *p2dwg-replacement-validation* nil)
  (setq object (vlax-ename->vla-object block-reference))
  (setq block-bounds (${p}-selection-bounds (ssadd block-reference)))
  (if (not block-bounds)
    nil
    (progn
      (setq source-width (- (nth 2 source-bounds) (nth 0 source-bounds)))
      (setq source-height (- (nth 3 source-bounds) (nth 1 source-bounds)))
      (setq block-width (- (nth 2 block-bounds) (nth 0 block-bounds)))
      (setq block-height (- (nth 3 block-bounds) (nth 1 block-bounds)))
      (if (or (<= source-width 0.0001) (<= source-height 0.0001)
              (<= block-width 0.0001) (<= block-height 0.0001))
        nil
        (progn
          (setq scale-x (/ source-width block-width))
          (setq scale-y (/ source-height block-height))
          (setq aspect-error (/ (abs (- scale-x scale-y)) (max scale-x scale-y)))
          (if (or (> aspect-error 0.05) (< (min scale-x scale-y) 0.01)
                  (> (max scale-x scale-y) 1000.0))
            nil
            (progn
              (setq scale-factor (/ (+ scale-x scale-y) 2.0))
              (setq result
                (vl-catch-all-apply 'vla-put-XScaleFactor (list object scale-factor)))
              (if (vl-catch-all-error-p result)
                nil
                (progn
                  (setq result
                    (vl-catch-all-apply 'vla-put-YScaleFactor (list object scale-factor)))
                  (if (vl-catch-all-error-p result)
                    nil
                    (progn
                      (setq final-bounds (${p}-selection-bounds (ssadd block-reference)))
                      (setq source-center (${p}-bounds-center source-bounds))
                      (setq block-center (${p}-bounds-center final-bounds))
                      (setq insertion-point (vla-get-InsertionPoint object))
                      (if (= (type insertion-point) 'VARIANT)
                        (setq insertion-point (vlax-variant-value insertion-point)))
                      (if (= (type insertion-point) 'SAFEARRAY)
                        (setq insertion-point (vlax-safearray->list insertion-point)))
                      (if (not (and (listp insertion-point) (>= (length insertion-point) 2)))
                        nil
                        (progn
                          (setq new-point
                            (list
                              (+ (car insertion-point) (- (car source-center) (car block-center)))
                              (+ (cadr insertion-point) (- (cadr source-center) (cadr block-center)))
                              (if (caddr insertion-point) (caddr insertion-point) 0.0)
                            )
                          )
                          (setq result
                            (vl-catch-all-apply
                              'vla-put-InsertionPoint
                              (list object (vlax-3d-point new-point))))
                          (if (vl-catch-all-error-p result)
                            nil
                            (progn
                              (setq final-bounds (${p}-selection-bounds (ssadd block-reference)))
                              (setq final-width (- (nth 2 final-bounds) (nth 0 final-bounds)))
                              (setq final-height (- (nth 3 final-bounds) (nth 1 final-bounds)))
                              (setq source-center (${p}-bounds-center source-bounds))
                              (setq block-center (${p}-bounds-center final-bounds))
                              (setq position-error
                                (distance source-center block-center))
                              (setq tolerance
                                (max 0.5 (* 0.01 (max source-width source-height))))
                              (setq width-error (/ (abs (- final-width source-width)) source-width))
                              (setq height-error (/ (abs (- final-height source-height)) source-height))
                              (setq coverage-x (/ (min source-width final-width) (max source-width final-width)))
                              (setq coverage-y (/ (min source-height final-height) (max source-height final-height)))
                              (setq coverage (* coverage-x coverage-y))
                              (setq *p2dwg-replacement-validation*
                                (list
                                  (<= position-error tolerance)
                                  scale-factor
                                  position-error
                                  width-error
                                  height-error
                                  coverage
                                  tolerance
                                )
                              )
                              (and
                                (<= position-error tolerance)
                                (<= width-error 0.05)
                                (<= height-error 0.05)
                                (>= coverage 0.90)
                              )
                            )
                          )
                        )
                      )
                    )
                  )
                )
              )
            )
          )
        )
      )
    )
  )
)

(defun ${p}-insert-approved-block (document source-path insertion-point source-bounds rotation layer-name block-name block-asset-id required-fonts / model-space block-reference entity result error-message missing-font font)
  (${p}-batch-log
    (strcat "DIRECT_IMPORT_REQUEST|" block-asset-id "|" block-name "|" source-path))
  (setq missing-font nil)
  (foreach font required-fonts
    (if (and (null missing-font) (not (findfile font)))
      (setq missing-font font))
  )
  (if missing-font
    (progn
      (${p}-batch-log
        (strcat "FAILED: required SHX font missing|" missing-font "|" block-asset-id "|" block-name))
      nil
    )
    (progn
      (setq result
        (vl-catch-all-apply
          '(lambda ()
            (setq model-space (vla-get-ModelSpace document))
            (setq block-reference
              (vla-InsertBlock
                model-space
                (vlax-3d-point insertion-point)
                source-path
                1.0
                1.0
                1.0
                rotation
              )
            )
            (setq entity (vlax-vla-object->ename block-reference))
            (if (and
                  (equal (strcase (vla-get-ObjectName block-reference)) "ACDBBLOCKREFERENCE")
                  entity
                  (${p}-set-insert-layer entity layer-name)
                  (${p}-fit-block-to-source entity source-bounds)
                )
              entity
              (progn
                (vl-catch-all-apply 'vla-Delete (list block-reference))
                nil
              )
            )
          )
          '()
        )
      )
      (if (vl-catch-all-error-p result)
        (progn
          (setq error-message (vl-catch-all-error-message result))
          (if block-reference
            (vl-catch-all-apply 'vla-Delete (list block-reference))
          )
          (${p}-batch-log
            (strcat "FAILED: direct block import|" block-asset-id "|" block-name "|" error-message))
          nil
        )
        (if result
          (progn
            (${p}-batch-log
              (strcat "DIRECT_IMPORT_CONFIRMED|" block-asset-id "|" block-name "|" layer-name
                "|SCALE=" (rtos (nth 1 *p2dwg-replacement-validation*) 2 6)
                "|ROTATION=" (rtos rotation 2 6)
                "|POSITION_ERROR=" (rtos (nth 2 *p2dwg-replacement-validation*) 2 6)
                "|COVERAGE=" (rtos (nth 5 *p2dwg-replacement-validation*) 2 6)))
            result
          )
          (progn
            (${p}-batch-log
              (strcat "FAILED: AutoCAD did not create a verified Block Reference on layer "
                layer-name "|" block-asset-id "|" block-name))
            nil
          )
        )
      )
    )
  )
)

(defun ${p}-write-replacement-xdata (entity stable-id role source-layer archive-layer block-handle block-asset-id mapping-rule status / data updated block-data)
  (if (and entity (or (tblsearch "APPID" "PIDMAPLINK") (regapp "PIDMAPLINK")))
    (progn
      ; Supplying one app replaces that app's XData; omitted apps are preserved.
      (setq data (entget entity))
      (setq block-data
        (if (handent block-handle) (entget (handent block-handle)) nil))
      (setq updated
        (append data
          (list
            (list -3
              (list
                "PIDMAPLINK"
                (cons 1000 stable-id)
                (cons 1000 role)
                (cons 1000 source-layer)
                (cons 1000 archive-layer)
                (cons 1000 block-handle)
                (cons 1000 block-asset-id)
                (cons 1000 mapping-rule)
                (cons 1000 status)
                (cons 1040 (if (assoc 41 block-data) (cdr (assoc 41 block-data)) 1.0))
                (cons 1040 (if (assoc 42 block-data) (cdr (assoc 42 block-data)) 1.0))
                (cons 1040 (if (assoc 50 block-data) (cdr (assoc 50 block-data)) 0.0))
                (cons 1010 (if (assoc 10 block-data) (cdr (assoc 10 block-data)) '(0.0 0.0 0.0)))
                (cons 1000 (if (assoc 2 block-data) (cdr (assoc 2 block-data)) ""))
                (cons 1000 (if (assoc 8 block-data) (cdr (assoc 8 block-data)) ""))
                (cons 1000 "PENDING_REOPEN")
              )
            )
          )
        )
      )
      (and (entmod updated) (entupd entity))
    )
    nil
  )
)

(defun ${p}-write-source-handle-links (block-reference handles / data payload updated)
  (setq data (entget block-reference))
  (setq payload (${p}-link-payload block-reference))
  (if payload
    (progn
      (setq payload
        (append
          (vl-remove-if '(lambda (pair) (and (listp pair) (= (car pair) 1005))) payload)
          (mapcar '(lambda (handle) (cons 1005 handle)) handles)))
      (and (entmod (append data (list (list -3 payload)))) T))
    nil)
)

(defun ${p}-current-overlay-valid-p (selection block-reference target-layer rotation validation / source-bounds block-bounds data sw sh bw bh tolerance center-error coverage)
  (setq source-bounds (${p}-selection-bounds selection))
  (setq block-bounds (${p}-selection-bounds (ssadd block-reference)))
  (setq data (entget block-reference))
  (if (and source-bounds block-bounds data validation)
    (progn
      (setq sw (- (nth 2 source-bounds) (nth 0 source-bounds)))
      (setq sh (- (nth 3 source-bounds) (nth 1 source-bounds)))
      (setq bw (- (nth 2 block-bounds) (nth 0 block-bounds)))
      (setq bh (- (nth 3 block-bounds) (nth 1 block-bounds)))
      (if (and (> sw 0.0001) (> sh 0.0001) (> bw 0.0001) (> bh 0.0001))
        (progn
          (setq tolerance (max 0.5 (* 0.01 (max sw sh))))
          (setq center-error
            (distance (${p}-bounds-center source-bounds)
              (${p}-bounds-center block-bounds)))
          (setq coverage (* (/ (min sw bw) (max sw bw)) (/ (min sh bh) (max sh bh))))
          (and
            (= (strcase (cdr (assoc 0 data))) "INSERT")
            (= (strcase (cdr (assoc 8 data))) (strcase target-layer))
            (equal (if (assoc 41 data) (cdr (assoc 41 data)) 1.0) (nth 1 validation) 0.000001)
            (equal (if (assoc 42 data) (cdr (assoc 42 data)) 1.0) (nth 1 validation) 0.000001)
            (equal (if (assoc 43 data) (cdr (assoc 43 data)) 1.0) 1.0 0.000001)
            (equal (if (assoc 50 data) (cdr (assoc 50 data)) 0.0) rotation 0.000001)
            (<= center-error tolerance)
            (<= (/ (abs (- bw sw)) sw) 0.05)
            (<= (/ (abs (- bh sh)) sh) 0.05)
            (>= coverage 0.90)))
        nil))
    nil)
)

(defun ${p}-auto-match-archive-suffix (category)
  (cond
    ((= (strcase category) "EQUIPMENT") "EQUIP")
    ((= (strcase category) "INSTRUMENT") "INST")
    ((= (strcase category) "INLINE COMPONENT") "PIPE_INLINE")
    (T nil)
  )
)

(defun ${p}-auto-xdata-group-p (pair)
  (and
    (= (car pair) -3)
    (vl-some
      '(lambda (entry)
         (and (listp entry)
              (= (type (car entry)) 'STR)
              (= (strcase (car entry)) "P2DWGAUTO")))
      (cdr pair)))
)

(defun ${p}-write-auto-match-xdata
       (entity candidate-id source-layer archive-layer block-handle block-asset-id target-layer / data updated)
  (if (and entity
           (entget entity)
           (or (tblsearch "APPID" "P2DWGAUTO") (regapp "P2DWGAUTO")))
    (progn
      (setq data (entget entity '("*")))
      (setq updated (vl-remove-if '${p}-auto-xdata-group-p data))
      (setq updated
        (append updated
          (list
            (list -3
              (list "P2DWGAUTO"
                (cons 1000 "AUTO_GEOMETRY_MATCH_V1")
                (cons 1000 candidate-id)
                (cons 1000 source-layer)
                (cons 1000 archive-layer)
                (cons 1000 block-handle)
                (cons 1000 block-asset-id)
                (cons 1000 target-layer)
                (cons 1070 *p2dwg-source-page*)))))
      )
      (if (entmod updated)
        (progn (entupd entity) T)
        nil))
    nil)
)

(defun ${p}-archive-auto-matched-source
       (selection candidate-id category block-reference block-asset-id target-layer rotation /
        suffix archive-layer archive-record archive-created source-layers snapshots index
        entity data source-layer updated block-data validation success archive-final snapshot)
  (setq suffix (${p}-auto-match-archive-suffix category)
        archive-layer (if suffix (strcat "PDF_DONE_" suffix) nil)
        archive-record
          (if (and archive-layer (tblobjname "LAYER" archive-layer))
            (entget (tblobjname "LAYER" archive-layer)) nil)
        archive-created nil source-layers nil snapshots nil
        success T validation *p2dwg-replacement-validation*
        block-data (if block-reference (entget block-reference) nil))
  (if (and
        archive-layer
        (= (strcase *p2dwg-scale-status*) "VERIFIED")
        (> (sslength selection) 0)
        block-data
        (= (strcase (if (assoc 0 block-data) (cdr (assoc 0 block-data)) "")) "INSERT")
        (= (strcase (if (assoc 8 block-data) (cdr (assoc 8 block-data)) "")) (strcase target-layer))
        (= (if (assoc 62 block-data) (cdr (assoc 62 block-data)) 256) 256)
        (= (strcase (if (assoc 6 block-data) (cdr (assoc 6 block-data)) "BYLAYER")) "BYLAYER")
        (= (if (assoc 370 block-data) (cdr (assoc 370 block-data)) -1) -1)
        (not (assoc 420 block-data))
        (not (assoc 430 block-data))
        validation
        (car validation)
        (${p}-current-overlay-valid-p selection block-reference target-layer rotation validation))
    (progn
      (setq index 0)
      (while (and success (< index (sslength selection)))
        (setq entity (ssname selection index)
              data (entget entity '("*"))
              source-layer (if (assoc 8 data) (cdr (assoc 8 data)) nil))
        (if (or (null data)
              (and (/= (strcase source-layer) "0")
                   (not (${p}-pdf-source-layer-p source-layer)))
                (null (tblsearch "LAYER" source-layer)))
          (setq success nil)
          (progn
            (setq snapshots (cons (list entity data source-layer) snapshots))
            (if (not (member source-layer source-layers))
              (setq source-layers (append source-layers (list source-layer)))))
        )
        (setq index (1+ index)))
      (if (or (not success) (null source-layers))
        (setq success nil))
      (if success
        (progn
          (if (not (${p}-ensure-archive-layer (car source-layers) archive-layer))
            (setq success nil)
            (if (null archive-record) (setq archive-created T)))
          (foreach snapshot snapshots
            (if success
              (progn
                (setq entity (car snapshot)
                      data (cadr snapshot)
                      source-layer (caddr snapshot)
                      updated (${p}-put-group 8 archive-layer data))
                (if (or
                      (not (entmod updated))
                      (not (${p}-write-auto-match-xdata
                        entity candidate-id source-layer archive-layer
                        (cdr (assoc 5 block-data)) block-asset-id target-layer))
                      (/= (strcase (cdr (assoc 8 (entget entity)))) (strcase archive-layer)))
                  (setq success nil)))))
          (if success
            (progn
              (setq archive-final (${p}-set-layer-state archive-layer nil T))
              (if (not archive-final) (setq success nil))))))
      (if success
        (${p}-batch-log
          (strcat "AUTO_SOURCE_ARCHIVED|candidate=" candidate-id
            "|BLOCK_ASSET=" block-asset-id
            "|SOURCE_HANDLES=" (vl-princ-to-string
              (mapcar '(lambda (entry) (cdr (assoc 5 (cadr entry)))) snapshots))
            "|SOURCE_LAYERS=" (vl-princ-to-string source-layers)
            "|ARCHIVE_LAYER=" archive-layer
            "|TARGET_LAYER=" target-layer
            "|ATTRIBUTES=PENDING_EDE|VALIDATION=PASS"))
        (progn
          (if snapshots (${p}-restore-source-snapshot snapshots))
          (if archive-record
            (entmod archive-record)
            (if (and archive-created (tblobjname "LAYER" archive-layer))
              (entdel (tblobjname "LAYER" archive-layer)))
          )
          (${p}-batch-log
            (strcat "AUTO_SOURCE_ARCHIVE_FAILED|candidate=" candidate-id
              "|REASON=VALIDATION_OR_LAYER_TRANSACTION_FAILED|SOURCE=VISIBLE"))))
      success)
    (progn
      (${p}-batch-log
        (strcat "AUTO_SOURCE_ARCHIVE_FAILED|candidate=" candidate-id
          "|REASON=BLOCK_OR_SOURCE_NOT_VALIDATED|SOURCE=VISIBLE"))
      nil))
)

(defun ${p}-write-replacement-log (stable-id item-tag source-handles block-handle
                                                source-layer source-layers archive-layer block-asset-id
                                                scale rotation validation / log-handle)
  (if (not *p2dwg-entity-map-path*)
    nil
    (progn
      (setq log-handle (open *p2dwg-entity-map-path* "a"))
      (if (null log-handle)
        nil
        (progn
          (write-line
            (strcat
              "REPLACEMENT|STABLE_ID=" stable-id
              "|ITEM_TAG=" (vl-string-translate "|" "_" item-tag)
              "|SOURCE_HANDLES=" (vl-princ-to-string source-handles)
              "|BLOCK_HANDLE=" block-handle
              "|SOURCE_LAYER=" source-layer
              "|SOURCE_LAYERS=" (vl-princ-to-string source-layers)
              "|ARCHIVE_LAYER=" archive-layer
              "|BLOCK_ASSET_ID=" block-asset-id
              "|MAPPING_RULE=OPERATOR_CONFIRMED_GEOMETRY_FIT_V1"
              "|VALIDATION=PASS|FINAL_VALIDATION=PENDING_REOPEN"
              "|SCALE=" (rtos scale 2 8)
              "|ROTATION=" (rtos rotation 2 8)
              "|POSITION_ERROR=" (rtos (nth 2 validation) 2 8)
              "|BOUNDS_COVERAGE=" (rtos (nth 5 validation) 2 8))
            log-handle)
          (close log-handle)
          T
        )
      )
    )
  )
)

(defun ${p}-restore-source-snapshot (snapshots / entry entity restored)
  (setq restored T)
  (foreach entry snapshots
    (setq entity (car entry))
    (if (not (entget entity))
      (setq restored nil)
      (progn
        ; An omitted regapp does not erase its XData. Clear only our linkage
        ; apps before restoring the complete pre-transaction entity snapshot.
        (entmod
          (append (entget entity)
            (list (list -3 (list "PIDMAPLINK"))
                  (list -3 (list "P2DWGAUTO")))))
        (if (not (entmod (cadr entry))) (setq restored nil))))
    (if (entget entity) (entupd entity))
  )
  restored
)

(defun ${p}-archive-replaced-source-worker (selection source-layer stable-id item-tag
                                                 block-reference block-asset-id target-layer
                                                 rotation mask-reference / suffix archive-layer source-layers
                                                 source-records archive-record archive-created index entity data
                                                 handle handles snapshots updated moved success validation scale
                                                 source-final archive-final layer-entry original-source-layer)
  (setq suffix (${p}-source-layer-suffix source-layer))
  (setq archive-layer (if suffix (strcat "PDF_DONE_" suffix) nil))
  (setq validation *p2dwg-replacement-validation*)
  (setq archive-record
    (if (and archive-layer (tblobjname "LAYER" archive-layer))
      (entget (tblobjname "LAYER" archive-layer))
      nil
    )
  )
  (setq archive-created nil snapshots nil handles nil moved nil
    source-layers nil source-records nil success T)
  (if (and
        suffix
        stable-id
        block-reference
        (entget block-reference)
        (= (strcase (cdr (assoc 0 (entget block-reference)))) "INSERT")
        (= (strcase (cdr (assoc 8 (entget block-reference)))) (strcase target-layer))
        (${p}-source-target-layer-compatible-p source-layer target-layer)
        validation
        (car validation)
        (${p}-current-overlay-valid-p selection block-reference target-layer rotation validation)
        (> (sslength selection) 0)
      )
    (progn
      (setq index 0)
      (while (and success (< index (sslength selection)))
        (setq entity (ssname selection index))
        (setq data (entget entity '("*")))
        (setq handle (if data (cdr (assoc 5 data)) nil))
        (setq original-source-layer (if data (cdr (assoc 8 data)) nil))
        (if (or
              (null data)
              (null handle)
              (not (${p}-pdf-source-layer-p original-source-layer))
              (null (tblsearch "LAYER" original-source-layer)))
          (setq success nil)
          (progn
            (setq snapshots (cons (list entity data original-source-layer) snapshots))
            (setq handles (cons handle handles))
            (if (not (member original-source-layer source-layers))
              (progn
                (setq source-layers (append source-layers (list original-source-layer)))
                (setq source-records
                  (cons
                    (list original-source-layer
                      (entget (tblobjname "LAYER" original-source-layer)))
                    source-records))
              )
            )
          )
        )
        (setq index (1+ index))
      )
      (if (or (not success) (null source-records))
        (setq success nil)
      )
      (if success
        (progn
          (foreach layer-entry source-records
            (if (not (${p}-set-layer-state (car layer-entry) T nil))
              (setq success nil)
            )
          )
          (if success
            (progn
              (if (not
                    (${p}-ensure-archive-layer
                      (car (car source-records)) archive-layer))
                (setq success nil)
                (if (null archive-record) (setq archive-created T))
              )
            )
          )
        )
      )
      (setq index 0)
      (while (and success (< index (sslength selection)))
        (setq entity (ssname selection index))
        (setq data (entget entity))
        (setq updated (${p}-put-group 8 archive-layer data))
        (if (not (entmod updated))
          (setq success nil)
          (progn
            (entupd entity)
            (setq moved (cons entity moved))
          )
        )
        (setq index (1+ index))
      )
      (setq handles (reverse handles))
      (setq scale (nth 1 validation))
      (if success
        (progn
          (setq index 0)
          (while (and success (< index (sslength selection)))
            (setq entity (ssname selection index))
            (setq original-source-layer
              (${p}-snapshot-source-layer entity snapshots))
            (if (not
                  (${p}-write-replacement-xdata
                    entity stable-id "SOURCE" original-source-layer archive-layer
                    (cdr (assoc 5 (entget block-reference))) block-asset-id
                    "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "PASS"))
              (setq success nil)
            )
            (setq index (1+ index))
          )
          (if success
            (if (not
                  (${p}-write-replacement-xdata
                    block-reference stable-id "BLOCK" source-layer archive-layer
                    (cdr (assoc 5 (entget block-reference))) block-asset-id
                    "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "PASS"))
              (setq success nil)
            )
          )
          (if (and success mask-reference)
            (if (not
                  (${p}-write-replacement-xdata
                    mask-reference stable-id "MASK" source-layer archive-layer
                    (cdr (assoc 5 (entget block-reference))) block-asset-id
                    "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "PASS"))
              (setq success nil)))
          (if success
            (if (not (${p}-write-source-handle-links block-reference handles))
              (setq success nil)))
          (if success
            (progn
              (setq source-final T)
              (foreach layer-entry source-records
                (if (not (${p}-set-layer-state (car layer-entry) T T))
                  (setq source-final nil)
                )
              )
              (setq archive-final (${p}-set-layer-state archive-layer nil T))
              (if (not (and source-final archive-final)) (setq success nil))
            )
          )
          (if success
            (if (not
                  (${p}-write-replacement-log
                    stable-id item-tag handles
                    (cdr (assoc 5 (entget block-reference)))
                    source-layer source-layers archive-layer block-asset-id
                    scale rotation validation))
              (setq success nil)
            )
          )
        )
      )
      (if success
        (progn
          (${p}-batch-log
            (strcat "SOURCE_ARCHIVED|" stable-id "|" source-layer "|" archive-layer
              "|SOURCE_LAYERS=" (vl-princ-to-string source-layers)
              "|ENTITIES=" (itoa (length handles))))
          (setq *p2dwg-archive-created-doc* (vla-get-ActiveDocument (vlax-get-acad-object)))
          T
        )
        (progn
          (${p}-restore-source-snapshot snapshots)
          (foreach layer-entry source-records
            (if (cadr layer-entry) (entmod (cadr layer-entry)))
          )
          (if archive-created
            (if (tblobjname "LAYER" archive-layer)
              (vl-catch-all-apply
                'vla-delete
                (list (vlax-ename->vla-object (tblobjname "LAYER" archive-layer))))
            )
            (if archive-record (entmod archive-record))
          )
          (${p}-write-replacement-xdata
            block-reference stable-id "BLOCK" source-layer archive-layer
            (cdr (assoc 5 (entget block-reference))) block-asset-id
            "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "NEEDS_REVIEW")
          (${p}-batch-log
            (strcat "FAILED: source archive transaction rolled back|" stable-id "|" source-layer))
          nil
        )
      )
    )
    (progn
      (${p}-batch-log
        (strcat "FAILED: replacement validation incomplete|" (if stable-id stable-id "-")
          "|" (if source-layer source-layer "-") "|" target-layer))
      nil
    )
  )
)

(defun ${p}-stable-id-in-use-p (stable-id / entity payload found)
  (setq entity (entnext) found nil)
  (while (and entity (not found))
    (setq payload (${p}-link-payload entity))
    (if (and payload (>= (length payload) 9)
             (= (cdr (nth 1 payload)) stable-id)
             (= (cdr (nth 2 payload)) "BLOCK")
             (= (cdr (nth 8 payload)) "PASS"))
      (setq found T))
    (setq entity (entnext entity)))
  found
)

(defun ${p}-archive-replaced-source (selection source-layer stable-id item-tag
                                                block-reference block-asset-id target-layer rotation
                                                mask-reference / index entity snapshots result archive-layer
                                                source-records archive-record source-restored layer-entity
                                                layer-name layer-record)
  ; Catch cancellation and unexpected ActiveX errors as well as explicit failures.
  ; Snapshot only the selected source entities; never UNDO an entire drawing.
  (setq snapshots nil source-records nil index 0)
  (setq archive-layer (strcat "PDF_DONE_" (${p}-source-layer-suffix source-layer)))
  (setq archive-record
    (if (tblobjname "LAYER" archive-layer)
      (entget (tblobjname "LAYER" archive-layer)) nil))
  (while (< index (sslength selection))
    (setq entity (ssname selection index))
    (setq layer-name (cdr (assoc 8 (entget entity))))
    (setq layer-record
      (if (and layer-name (tblobjname "LAYER" layer-name))
        (entget (tblobjname "LAYER" layer-name))
        nil))
    (setq snapshots (cons (list entity (entget entity '("*")) layer-name) snapshots))
    (if (and layer-name layer-record
             (not (member layer-name (mapcar 'car source-records))))
      (setq source-records (cons (list layer-name layer-record) source-records))
    )
    (setq index (1+ index)))
  (if (${p}-stable-id-in-use-p stable-id)
    (progn
      (prompt "\\nThis EDE StableID already has a replacement in this drawing. Source stays visible; review the duplicate.")
      nil)
    (progn
      (setq result
        (vl-catch-all-apply
          '${p}-archive-replaced-source-worker
          (list selection source-layer stable-id item-tag block-reference
            block-asset-id target-layer rotation mask-reference)))
       (if (or (vl-catch-all-error-p result) (null result))
         (progn
           (foreach layer-record source-records
             (${p}-set-layer-state (car layer-record) T nil))
          (if (tblsearch "LAYER" archive-layer)
            (${p}-set-layer-state archive-layer T nil))
          (setq source-restored (${p}-restore-source-snapshot snapshots))
           (if source-restored
             (progn
               (foreach layer-record source-records
                 (if (cadr layer-record) (entmod (cadr layer-record))))
              (if archive-record
                (entmod archive-record)
                (if (and (setq layer-entity (tblobjname "LAYER" archive-layer))
                         (null (ssget "_X" (list (cons 8 archive-layer)))))
                  (vl-catch-all-apply 'vla-delete
                    (list (vlax-ename->vla-object layer-entity))))))
             (progn
               (foreach layer-record source-records
                 (${p}-set-layer-state (car layer-record) T nil))
              (${p}-set-layer-state archive-layer T nil)))
          (${p}-write-replacement-xdata
            block-reference stable-id "BLOCK" source-layer archive-layer
            (cdr (assoc 5 (entget block-reference))) block-asset-id
            "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "NEEDS_REVIEW")
          (if mask-reference
            (${p}-write-replacement-xdata
              mask-reference stable-id "MASK" source-layer archive-layer
              (cdr (assoc 5 (entget block-reference))) block-asset-id
              "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "NEEDS_REVIEW"))
          (${p}-batch-log
            (strcat "NEEDS_REVIEW|ARCHIVE_ROLLBACK|" stable-id
              (if (vl-catch-all-error-p result)
                (strcat "|" (vl-catch-all-error-message result)) "")))
          (if (not source-restored)
            (p2dwg-raise "Archive rollback needs review. Source and archive layers remain visible; this page was not saved."))
          nil)
        T))
  )
)

(defun ${p}-ede-type-compatible-p (source-layer record-type / suffix)
  (setq suffix (${p}-source-layer-suffix source-layer))
  (cond
    ((= suffix "EQUIP") (wcmatch (strcase record-type) "EQUIPMENT*,PACKAGE"))
    ((= suffix "INST") (wcmatch (strcase record-type) "INSTRUMENT*"))
    ((= suffix "PIPE_INLINE") (= (strcase record-type) "VALVE"))
    ((= suffix "TEXT") (= (strcase record-type) "ITEM NOTE"))
    (T nil))
)

(defun ${p}-choose-ede-record (source-layer / options index entry choice)
  (setq options
    (vl-remove-if-not
      '(lambda (entry)
         (and (= (nth 3 entry) *p2dwg-source-page*)
              (${p}-ede-type-compatible-p source-layer (nth 2 entry))))
      *p2dwg-ede-records*
    )
  )
  (if options
    (progn
      (prompt "\\nEDE records for this PDF page:")
      (setq index 1)
      (foreach entry options
        (prompt
          (strcat "\\n  " (itoa index) ") " (nth 1 entry) " — " (nth 2 entry)
            " [StableID " (nth 0 entry) "]"))
        (setq index (1+ index))
      )
      (prompt "\\n  0) Keep source visible; do not archive")
      (initget 4)
      (setq index (getint "\\nChoose the matching EDE record: "))
      (if (and index (> index 0) (<= index (length options)))
        (nth (1- index) options)
        nil
      )
    )
    (progn
      (prompt "\\nNo EDE StableID is available for this source PDF page. Source remains visible; it will not be archived.")
      nil
    )
  )
)

(defun ${p}-set-pdf-layer-prefix-visibility (prefix visible / record name count)
  (setq record (tblnext "LAYER" T) count 0)
  (while record
    (setq name (cdr (assoc 2 record)))
    (if (and name
             (>= (strlen name) (strlen prefix))
             (= (strcase (substr name 1 (strlen prefix))) (strcase prefix)))
      (progn
        (if (${p}-set-layer-state name visible T)
          (setq count (1+ count))
        )
      )
    )
    (setq record (tblnext "LAYER"))
  )
  count
)

(defun ${p}-prepare-source-layer-review (/ record name)
  (setq record (tblnext "LAYER" T))
  (while record
    (setq name (cdr (assoc 2 record)))
    (if (and name
             (>= (strlen name) 4)
             (= (strcase (substr name 1 4)) "PDF_")
             (/= (substr (strcase name) 1 9) "PDF_DONE_"))
      (${p}-set-layer-state name T nil)
    )
    (setq record (tblnext "LAYER"))
  )
  T
)

(defun ${p}-finalize-source-layer-states (/ record name)
  (setq record (tblnext "LAYER" T))
  (while record
    (setq name (cdr (assoc 2 record)))
    (cond
      ((and name
            (>= (strlen name) 9)
            (= (strcase (substr name 1 9)) "PDF_DONE_"))
        (if (not (${p}-set-layer-state name nil T))
          (p2dwg-raise (strcat "Could not hide and lock archived source layer " name "."))
        )
      )
      ((and name
            (>= (strlen name) 4)
            (= (strcase (substr name 1 4)) "PDF_"))
        (if (not (${p}-set-layer-state name T T))
          (p2dwg-raise (strcat "Could not keep pending source layer visible and locked: " name "."))
        )
      )
    )
    (setq record (tblnext "LAYER"))
  )
  T
)

(defun ${p}-link-payload (entity / data link)
  (setq data (entget entity '("PIDMAPLINK")))
  (setq link (assoc -3 data))
  (if (and link (listp (cadr link))
           (= (strcase (car (cadr link))) "PIDMAPLINK"))
    (cadr link)
    nil
  )
)

(defun ${p}-restore-replacement (stable-id remove-generated / entity payload role source-layer
                                              archive-layer block-handle sources blocks
                                              masks restored data updated value text-restored
                                              source-payload entity-source-layer)
  (setq text-restored (${p}-rollback-text-links stable-id remove-generated))
  (setq entity (entnext) sources nil blocks nil masks nil)
  (while entity
    (setq payload (${p}-link-payload entity))
    (if (and payload
             (>= (length payload) 9)
             (= (cdr (nth 1 payload)) stable-id)
             (= (cdr (nth 8 payload)) "PASS"))
      (progn
        (setq role (cdr (nth 2 payload)))
        (cond
          ((= role "SOURCE") (setq sources (cons entity sources)))
          ((= role "BLOCK") (setq blocks (cons entity blocks)))
          ((= role "MASK") (setq masks (cons entity masks)))
        )
      )
    )
    (setq entity (entnext entity))
  )
  (if sources
    (progn
      (setq payload
        (if blocks
          (${p}-link-payload (car blocks))
          (${p}-link-payload (car sources))))
      (setq source-layer (cdr (nth 3 payload)))
      (setq archive-layer (cdr (nth 4 payload)))
      (foreach entity sources
        (setq source-payload (${p}-link-payload entity))
        (setq entity-source-layer (cdr (nth 3 source-payload)))
        (${p}-set-layer-state entity-source-layer T nil))
      (${p}-set-layer-state archive-layer T nil)
      (setq restored T)
      (foreach entity sources
        (setq source-payload (${p}-link-payload entity))
        (setq entity-source-layer (cdr (nth 3 source-payload)))
        (setq data (entget entity))
        (setq updated (${p}-put-group 8 entity-source-layer data))
        (if (not (and (entmod updated)
                      (${p}-write-replacement-xdata
                        entity stable-id "SOURCE" entity-source-layer archive-layer
                        (cdr (nth 5 source-payload)) (cdr (nth 6 source-payload))
                        (cdr (nth 7 source-payload)) "ROLLED_BACK")))
          (setq restored nil)
        )
      )
      (if restored
        (progn
          (if remove-generated
            (progn
              ; These are only the generated objects explicitly linked to this
              ; StableID. Source entities are never deleted.
              (foreach entity masks (if (entget entity) (entdel entity)))
              (foreach entity blocks (if (entget entity) (entdel entity))))
            (foreach entity (append blocks masks)
              (setq role (if (member entity masks) "MASK" "BLOCK"))
              (${p}-write-replacement-xdata
                entity stable-id role source-layer archive-layer
                (cdr (nth 5 payload)) (cdr (nth 6 payload))
                (cdr (nth 7 payload)) "NEEDS_REVIEW")))
          (foreach entity sources
            (setq source-payload (${p}-link-payload entity))
            (${p}-set-layer-state
              (cdr (nth 3 source-payload)) T T))
          (${p}-set-layer-state archive-layer nil T)
          (prompt
            (strcat "\\nRollback complete for StableID " stable-id
              ". Source entities are visible again; no PDF source was deleted."))
          T
        )
        (progn
          (foreach entity sources
            (setq source-payload (${p}-link-payload entity))
            (${p}-set-layer-state
              (cdr (nth 3 source-payload)) T nil))
          (${p}-set-layer-state archive-layer T nil)
          (prompt
            (strcat "\\nRollback needs review for StableID " stable-id
              ". Both source and archive layers were left visible."))
          nil
        )
      )
    )
    (progn
      (if text-restored
        (prompt (strcat "\\nText rollback complete for StableID " stable-id "."))
        (prompt (strcat "\\nNo archived source records found for StableID " stable-id ".")))
      text-restored
    )
  )
)

(defun c:P2DWGROLLBACKREPLACEMENT (/ stable-id answer)
  (setq stable-id (strcase (getstring T "\\nEnter the 32-character EDE StableID to restore: ")))
  (if (= (strlen stable-id) 32)
    (progn
      (initget "Yes No")
      (setq answer (getkword "\\nRestore its PDF source and remove ONLY its linked generated block/mask (including any edits to those objects)? [Yes/No] <No>: "))
      (if (= (strcase (if answer answer "No")) "YES")
        (${p}-restore-replacement stable-id T)))
    (prompt "\\nA 32-character StableID is required. Nothing was changed.")
  )
  (princ)
)

(defun ${p}-persisted-replacement-valid-p (block-reference / payload data source-layer archive-layer
                                                       source-state archive-state target-state
                                                        stable-id source-handle source source-payload count valid pair
                                                        entity-source-layer)
  (setq payload (${p}-link-payload block-reference))
  (setq data (entget block-reference))
  (setq valid (and data payload (>= (length payload) 16)))
  (if valid
    (progn
      (setq stable-id (cdr (nth 1 payload)))
      (setq source-layer (cdr (nth 3 payload)))
      (setq archive-layer (cdr (nth 4 payload)))
      (setq archive-state (tblsearch "LAYER" archive-layer))
      (setq target-state (tblsearch "LAYER" (cdr (nth 14 payload))))
      (setq valid
        (and
          (= (cdr (nth 2 payload)) "BLOCK")
          (= (cdr (nth 8 payload)) "PASS")
          (= (cdr (assoc 0 data)) "INSERT")
          (= (cdr (assoc 5 data)) (cdr (nth 5 payload)))
          (= (cdr (assoc 2 data)) (cdr (nth 13 payload)))
          (= (strcase (cdr (assoc 8 data))) (strcase (cdr (nth 14 payload))))
          (${p}-source-target-layer-compatible-p source-layer (cdr (assoc 8 data)))
          (equal (if (assoc 41 data) (cdr (assoc 41 data)) 1.0) (cdr (nth 9 payload)) 0.000001)
          (equal (if (assoc 42 data) (cdr (assoc 42 data)) 1.0) (cdr (nth 10 payload)) 0.000001)
          (equal (if (assoc 43 data) (cdr (assoc 43 data)) 1.0) 1.0 0.000001)
          (equal (if (assoc 50 data) (cdr (assoc 50 data)) 0.0) (cdr (nth 11 payload)) 0.000001)
          (equal (cdr (assoc 10 data)) (cdr (nth 12 payload)) 0.000001)
          (or (null (assoc 60 data)) (= (cdr (assoc 60 data)) 0))
          archive-state target-state
          (< (cdr (assoc 62 archive-state)) 0)
          (= 4 (logand 5 (cdr (assoc 70 archive-state))))
          (> (cdr (assoc 62 target-state)) 0)
          (= 0 (logand 1 (cdr (assoc 70 target-state))))
        ))
      (setq count 0)
      (foreach pair payload
        (if (and (listp pair) (= (car pair) 1005))
          (progn
            (setq count (1+ count))
            (setq source (handent (cdr pair)))
            (setq source-payload (if source (${p}-link-payload source) nil))
            (setq entity-source-layer
              (if source-payload (cdr (nth 3 source-payload)) nil))
            (setq source-state
              (if entity-source-layer (tblsearch "LAYER" entity-source-layer) nil))
            (if (not
                  (and source source-payload
                    (= (cdr (nth 1 source-payload)) stable-id)
                    (= (cdr (nth 2 source-payload)) "SOURCE")
                    (${p}-pdf-source-layer-p entity-source-layer)
                    source-state
                    (> (cdr (assoc 62 source-state)) 0)
                    (= 4 (logand 5 (cdr (assoc 70 source-state))))
                    (= (cdr (nth 5 source-payload)) (cdr (assoc 5 data)))
                    (= (cdr (nth 8 source-payload)) "PASS")
                    (= (strcase (cdr (assoc 8 (entget source)))) (strcase archive-layer))))
              (setq valid nil)))))
      (and valid (> count 0)))
    nil)
)

(defun c:P2DWGVALIDATEREOPEN (/ answer entity next-entity payload stable-id updated passed failed validation-result)
  (cond
    ((or (/= (getvar "DWGTITLED") 1) (/= (getvar "DBMOD") 0))
      (prompt "\\nSave the DWG, close it, and reopen it without editing before this validation. No source was purged."))
    ((and (boundp '*p2dwg-archive-created-doc*)
          (equal *p2dwg-archive-created-doc* (vla-get-ActiveDocument (vlax-get-acad-object))))
      (prompt "\\nThis is still the working document used for replacement. Close and reopen the saved DWG first."))
    (T
      (initget "Yes No")
      (setq answer (getkword "\\nHave you saved, CLOSED, and REOPENED this DWG? [Yes/No] <No>: "))
      (if (= (strcase (if answer answer "No")) "YES")
        (progn
          (setq passed 0 failed 0 entity (entnext))
          (while entity
            (setq next-entity (entnext entity))
            (setq payload (${p}-link-payload entity))
            (if (and payload (>= (length payload) 9)
                     (= (cdr (nth 2 payload)) "BLOCK")
                     (= (cdr (nth 8 payload)) "PASS"))
              (progn
                (setq stable-id (cdr (nth 1 payload)))
                (setq validation-result
                  (vl-catch-all-apply '${p}-persisted-replacement-valid-p (list entity)))
                (if (and (not (vl-catch-all-error-p validation-result)) validation-result)
                  (progn
                    (setq updated
                      (subst (cons 1000 "REOPEN_PASS") (nth 15 payload) payload))
                    (if (entmod (append (entget entity) (list (list -3 updated))))
                      (progn
                        (setq passed (1+ passed))
                        (prompt (strcat "\\nREOPEN_VALIDATION_PASS|" stable-id)))
                      (setq failed (1+ failed))))
                  (progn
                    (setq failed (1+ failed))
                    (${p}-restore-replacement stable-id nil)
                    (prompt (strcat "\\nNEEDS_REVIEW|REOPEN_VALIDATION_FAILED|" stable-id
                      "|Available source restored; CAD retained for review."))))))
            (setq entity next-entity))
          (${p}-validate-text-reopen)
          (prompt
            (strcat "\\nReopen validation: " (itoa passed) " passed, " (itoa failed)
              " need review. Source archives are retained; no purge is available."))))))
  (princ)
)

(defun c:P2DWGSOURCEVIEW ()
  (${p}-set-pdf-layer-prefix-visibility "PDF_" T)
  (prompt "\\nSource view: archived PDF source geometry is visible; CAD objects and pending source remain.")
  (princ)
)

(defun c:P2DWGMAPPEDVIEW ()
  (${p}-set-pdf-layer-prefix-visibility "PDF_" T)
  (${p}-set-pdf-layer-prefix-visibility "PDF_DONE_" nil)
  (${p}-set-layer-state "PID-REVIEW-CLOUD" nil T)
  (prompt "\\nMapped view: completed PDF source is hidden; approved CAD and pending source remain visible.")
  (princ)
)

(defun c:P2DWGREVIEWVIEW ()
  (${p}-set-pdf-layer-prefix-visibility "PDF_" T)
  (${p}-set-pdf-layer-prefix-visibility "PDF_DONE_" nil)
  (${p}-set-layer-state "PID-REVIEW-CLOUD" T T)
  (prompt "\\nReview view: approved CAD, pending PDF source, and review clouds are visible.")
  (princ)
)

(defun ${p}-make-valve-wipeout (boundary block-reference layer / vertices point polyline result wipeout data center scale-x scale-y rotation x y)
  (setq data (entget block-reference))
  (setq center (cdr (assoc 10 data)))
  (setq scale-x (if (assoc 41 data) (cdr (assoc 41 data)) 1.0))
  (setq scale-y (if (assoc 42 data) (cdr (assoc 42 data)) 1.0))
  (setq rotation (if (assoc 50 data) (cdr (assoc 50 data)) 0.0))
  (setq vertices nil)
  (foreach point boundary
    (setq x (* scale-x (car point)))
    (setq y (* scale-y (cadr point)))
    (setq vertices
      (append vertices
        (list
          (cons 10
            (list
              (+ (car center) (- (* x (cos rotation)) (* y (sin rotation))))
              (+ (cadr center) (+ (* x (sin rotation)) (* y (cos rotation))))
            )
          )
        )
      )
    )
  )
  (if (and (>= (length vertices) 3) (tblsearch "LAYER" layer))
    (progn
      (setq polyline
        (entmakex
          (append
            (list
              '(0 . "LWPOLYLINE")
              '(100 . "AcDbEntity")
              (cons 8 layer)
              '(100 . "AcDbPolyline")
              (cons 90 (length vertices))
              '(70 . 1)
            )
            vertices
          )
        )
      )
      (if polyline
        (progn
          (setvar "WIPEOUTFRAME" 0)
          (setq result
            (vl-catch-all-apply
              'vl-cmdf
              (list "_.WIPEOUT" "_P" polyline "_Y")
            )
          )
          (setq data (entget (entlast)))
          (if (and
                (not (vl-catch-all-error-p result))
                data
                (= (strcase (cdr (assoc 0 data))) "WIPEOUT")
              )
            (progn
              (setq wipeout (entlast))
              (setq result
                (vl-catch-all-apply
                  'vl-cmdf
                  (list "_.DRAWORDER" wipeout "" "_F")
                )
              )
              (if (vl-catch-all-error-p result)
                (progn
                  (if (entget wipeout) (entdel wipeout))
                  (setq wipeout nil)
                )
              )
            )
            (progn
              (if (entget polyline) (entdel polyline))
              (setq wipeout nil)
            )
          )
        )
      )
    )
  )
  wipeout
)

${dT(p)}

(defun ${p}-apply-approved-cad-standards (/ entry name color linetype style style-data style-entity)
  (foreach linetype *p2dwg-approved-linetypes*
    (if (not (${p}-ensure-linetype (car linetype)))
      (p2dwg-raise (strcat "Approved linetype " (car linetype) " could not be loaded."))
      (${p}-batch-log
        (strcat "CAD_LINETYPE_STANDARD_APPLIED|" (car linetype)
          "|PATTERN_LENGTH=" (rtos (caddr linetype) 2 4)
          "|SEGMENTS=" (itoa (length (cadddr linetype)))))
    )
  )
  (foreach entry *p2dwg-approved-layers*
    (${p}-ensure-layer (car entry) (cadr entry) (caddr entry) (cadddr entry))
    (${p}-batch-log
      (strcat "CAD_LAYER_STANDARD_APPLIED|" (car entry)
        "|ACI=" (itoa (cadr entry))
        "|LINETYPE=" (cadddr entry)
        "|LINEWEIGHT=" (itoa (caddr entry))))
  )
  (foreach style *p2dwg-approved-text-styles*
    (if (or (not (${p}-find-text-font (nth 4 style)))
            (and (/= (nth 5 style) "") (not (findfile (nth 5 style)))))
      (p2dwg-raise (strcat "Required approved text font " (nth 4 style) " is missing for " (car style)
        ". Checked AutoCAD search paths and Windows Fonts folders. Font substitution is not allowed.")))
    (setq style-entity (tblobjname "STYLE" (car style)))
    (if style-entity
      (progn
        (setq style-data (entget style-entity))
        (foreach entry (list (cons 40 (nth 1 style)) (cons 41 (nth 2 style))
                            (cons 50 (nth 3 style)) (cons 3 (nth 4 style))
                            (cons 4 (nth 5 style)))
          (setq style-data (${p}-put-group (car entry) (cdr entry) style-data)))
        (if (not (entmod style-data))
          (p2dwg-raise "An existing text style could not be updated to the approved format.")))
      (if (not (entmake
          (list
            '(0 . "STYLE")
            '(100 . "AcDbSymbolTableRecord")
            '(100 . "AcDbTextStyleTableRecord")
            (cons 2 (nth 0 style))
            '(70 . 0)
            (cons 40 (nth 1 style))
            (cons 41 (nth 2 style))
            (cons 50 (nth 3 style))
            '(71 . 0)
            '(42 . 2.5)
            (cons 3 (nth 4 style))
            (cons 4 (nth 5 style))
          )))
        (p2dwg-raise "An approved text style could not be created."))
    )
  )
  (${p}-apply-dimension-standards)
  (setvar "INSUNITS" 4)
  (setvar "MEASUREMENT" 1)
  (setvar "LTSCALE" 1.0)
  (setvar "CELTSCALE" 1.0)
  (setvar "MSLTSCALE" 1)
  (setvar "PSLTSCALE" 0)
)

(defun ${p}-tag-page-entity (entity / data layer-entity layer-data flags result restored)
  (setq data (entget entity))
  (setq layer-entity (if data (tblobjname "LAYER" (cdr (assoc 8 data))) nil))
  (setq layer-data (if layer-entity (entget layer-entity) nil))
  (setq flags (if layer-data (cdr (assoc 70 layer-data)) 0))
  ; Identity writes must work on locked PDF/archived layers without leaving them unlocked.
  (if (= 4 (logand flags 4))
    (if (not (entmod (${p}-put-group 70 (- flags 4) layer-data)))
      (p2dwg-raise "Could not temporarily unlock source layer for page identity.")))
  (setq result (vl-catch-all-apply '${p}-tag-page-entity-unlocked (list entity)))
  (setq restored
    (if (= 4 (logand flags 4)) (entmod layer-data) T))
  (if (not restored)
    (p2dwg-raise "Could not restore source layer lock after page identity."))
  (if (vl-catch-all-error-p result)
    (p2dwg-raise (vl-catch-all-error-message result))
    result)
)

(defun ${p}-tag-page-entity-unlocked (entity / data payloads)
  (if (and entity (or (tblsearch "APPID" "PIDPAGE") (regapp "PIDPAGE")))
    (progn
      (setq data (entget entity '("*")))
      (setq payloads
        (vl-remove-if '(lambda (app) (= (car app) "PIDPAGE"))
          (cdr (assoc -3 data))))
      (setq data (vl-remove-if '(lambda (pair) (= (car pair) -3)) data))
      (and
        (entmod
          (append
            data
            (list
              (cons -3
                (append payloads (list (list
                  "PIDPAGE"
                  (cons 1000 *p2dwg-source-alias*)
                  (cons 1070 *p2dwg-source-page*)
                  (cons 1000 *p2dwg-job-id*)
                  (cons 1000 *p2dwg-source-id*)
                  (cons 1000 *p2dwg-source-hash*)
                  (cons 1000 *p2dwg-source-name*)
                  (cons 1000 *p2dwg-scale-status*)
                  (cons 1040 *p2dwg-effective-scale*)
                )))
              )
            )
          )
        )
        (${p}-job-entity-matches entity)
      )
    )
    nil
  )
)

(defun ${p}-collect-imported-entities (before-entity / entity data entity-type selection)
  (setq selection (ssadd))
  (setq entity (if before-entity (entnext before-entity) (entnext)))
  (while entity
    (setq data (entget entity))
    (setq entity-type (cdr (assoc 0 data)))
    (if (and
          entity-type
          (member (strcase entity-type)
            '("LINE" "LWPOLYLINE" "POLYLINE" "ARC" "CIRCLE" "ELLIPSE"
              "SPLINE" "POINT" "TEXT" "MTEXT" "INSERT" "HATCH" "SOLID"
              "TRACE" "3DFACE" "DIMENSION" "LEADER" "MLEADER" "WIPEOUT"
              "ACAD_PROXY_ENTITY")
          )
          (not (equal (cdr (assoc 67 data)) 1))
        )
      (ssadd entity selection)
    )
    (setq entity (entnext entity))
  )
  (if (> (sslength selection) 0) selection nil)
)

(defun ${p}-tag-review-entity (entity role item category block / data)
  (if (and entity (regapp "PIDREVIEW"))
    (progn
      (setq data (entget entity))
      (entmod
        (append
          data
          (list
            (list
              -3
              (list
                "PIDREVIEW"
                (cons 1000 role)
                (cons 1000 (if item item ""))
                (cons 1000 (if category category ""))
                (cons 1000 (if block block ""))
              )
            )
          )
        )
      )
      (entupd entity)
    )
  )
)

(defun ${p}-batch-log (message / handle)
  (if (and *p2dwg-batch-mode* *p2dwg-batch-log-path*)
    (progn
      (setq handle (open *p2dwg-batch-log-path* "a"))
      (if handle
        (progn
          (write-line message handle)
          (close handle)
        )
      )
    )
  )
)

(defun ${p}-record-mapping (selection status item block-asset-id / index entity data handle entity-type log-handle)
  (if (not (member (strcase status) '(${b})))
    (p2dwg-raise "Invalid CAD entity mapping status; page not saved.")
  )
  (if selection
    (progn
      (if (not *p2dwg-entity-map-path*)
        (p2dwg-raise "Entity mapping log path is unavailable; page not saved.")
      )
      (setq log-handle (open *p2dwg-entity-map-path* "a"))
      (if (null log-handle)
        (p2dwg-raise "Cannot write AUTOCAD_ENTITY_MAP.log. Choose a writable output folder.")
      )
      (setq index 0)
      (while (< index (sslength selection))
        (setq entity (ssname selection index))
        (setq data (entget entity))
        (setq handle (cdr (assoc 5 data)))
        (setq entity-type (cdr (assoc 0 data)))
        (if (or (null handle) (null entity-type))
          (progn
            (close log-handle)
            (p2dwg-raise "An imported entity has no stable handle/type; page not saved.")
          )
        )
        (write-line
          (strcat
            (strcase status) "|" *p2dwg-source-alias* "|"
            (itoa *p2dwg-source-page*) "|" handle "|" entity-type "|"
            (if item (vl-string-translate "|" "_" item) "-") "|"
            (if block-asset-id (vl-string-translate "|" "_" block-asset-id) "-")
          )
          log-handle
        )
        (setq index (1+ index))
      )
      (close log-handle)
    )
  )
  T
)

(defun ${p}-stamp-page (selection / index entity data handle entity-type)
  (if selection
    (progn
      (setq index 0)
      (while (< index (sslength selection))
        (setq entity (ssname selection index))
        (if (not (${p}-tag-page-entity entity))
          (progn
            (setq data (entget entity))
            (setq handle (if data (cdr (assoc 5 data)) "UNKNOWN"))
            (setq entity-type (if data (cdr (assoc 0 data)) "UNKNOWN"))
            (p2dwg-raise
              (strcat "Could not verify source/page identity on imported entity "
                handle " (" entity-type "). Page not saved.")))
        )
        (setq index (1+ index))
      )
      T
    )
    nil
  )
)

(defun ${p}-selection-bounds (selection / index entity low high result
                                           min-x min-y max-x max-y found)
  (setq index 0)
  (setq found nil)
  (while (< index (sslength selection))
    (setq entity (ssname selection index))
    (setq low nil)
    (setq high nil)
    (setq result
      (vl-catch-all-apply
        'vla-getboundingbox
        (list (vlax-ename->vla-object entity) 'low 'high)
      )
    )
    (if (not (vl-catch-all-error-p result))
      (progn
        (if (= (type low) 'VARIANT) (setq low (vlax-variant-value low)))
        (if (= (type high) 'VARIANT) (setq high (vlax-variant-value high)))
        (setq low (vlax-safearray->list low))
        (setq high (vlax-safearray->list high))
        (if (not found)
          (progn
            (setq min-x (car low))
            (setq min-y (cadr low))
            (setq max-x (car high))
            (setq max-y (cadr high))
            (setq found T)
          )
          (progn
            (setq min-x (min min-x (car low)))
            (setq min-y (min min-y (cadr low)))
            (setq max-x (max max-x (car high)))
            (setq max-y (max max-y (cadr high)))
          )
        )
      )
    )
    (setq index (1+ index))
  )
  (if found (list min-x min-y max-x max-y) nil)
)

(defun ${p}-tag-pipe-runs (imported-selection / answer selection index entity
                                     data entity-type valid layer-options layer-index
                                     layer-entry layer-name tag stable-id run-index
                                     selection-index updated)
  (initget "Yes No")
  (setq answer
    (getkword "\\nDo you want to identify any Pipe Runs on this page? [Yes/No] <No>: ")
  )
  (if (/= (strcase (if answer answer "No")) "YES")
    T
    (progn
      (setq layer-options
        (vl-remove-if
          '(lambda (entry) (= (strcase (car entry)) "0"))
          *p2dwg-approved-layers*
        )
      )
      (if (not layer-options)
        (progn
          (prompt "\\nNo reviewed non-zero Legends Library layer is available. This page will not be saved.")
          nil
        )
        (progn
          (setq run-index 1)
          (setq valid T)
          (setq selection T)
          (while selection
            (prompt
              "\\nSelect all PDF-imported 2D line/arc segments for ONE Pipe Run; press Enter when finished."
            )
            (setq selection (ssget))
            (if selection
              (progn
                (setq valid T)
                (setq index 0)
                (while (and valid (< index (sslength selection)))
                  (setq entity (ssname selection index))
                  (setq data (entget entity))
                  (setq entity-type (strcase (if (cdr (assoc 0 data)) (cdr (assoc 0 data)) "")))
                  (if (or
                        (not (ssmemb entity imported-selection))
                        (not (member entity-type '("LINE" "LWPOLYLINE" "POLYLINE" "ARC")))
                      )
                    (setq valid nil)
                  )
                  (setq index (1+ index))
                )
                (if (not valid)
                  (progn
                    (prompt
                      "\\nSelection rejected: choose only imported 2D line/arc segments from this PDF page. No Pipe Run changes were made."
                    )
                    nil
                  )
                  (progn
                    (prompt "\\nApproved non-zero target layers:")
                    (setq index 1)
                    (foreach layer-entry layer-options
                      (prompt (strcat "\\n  " (itoa index) ") " (car layer-entry)))
                      (setq index (1+ index))
                    )
                    (initget 6)
                    (setq layer-index
                      (getint
                        (strcat "\\nChoose layer number [1-" (itoa (length layer-options)) "]: ")
                      )
                    )
                    (if (or (null layer-index) (> layer-index (length layer-options)))
                      (progn
                        (prompt "\\nInvalid layer choice. This page will not be saved.")
                        (setq selection nil)
                        (setq valid nil)
                      )
                    )
                    (if valid
                      (progn
                        (setq layer-entry (nth (1- layer-index) layer-options))
                        (setq layer-name (car layer-entry))
                        (setq tag (getstring T "\\nEnter the Pipe Run tag: "))
                        (if (or (= tag "") (> (strlen tag) 128))
                          (progn
                            (prompt "\\nPipe Run tag must contain 1-128 characters. This page will not be saved.")
                            (setq selection nil)
                            (setq valid nil)
                          )
                        )
                      )
                    )
                    (if valid
                      (progn
                        (setq stable-id
                          (strcat
                            *p2dwg-source-alias*
                            "-P"
                            (${p}-pad-page *p2dwg-source-page*)
                            "-R"
                            (${p}-pad-page run-index)
                          )
                        )
                        (regapp "PIDPIPE")
                        (setq selection-index 0)
                        (while (< selection-index (sslength selection))
                          (setq entity (ssname selection selection-index))
                          (setq data (entget entity))
                          (setq updated (${p}-put-group 8 layer-name data))
                          (setq updated (${p}-put-group 6 "BYLAYER" updated))
                          (setq updated
                            (append updated
                              (list
                                (list -3
                                  (list
                                    "PIDPIPE"
                                    (cons 1000 stable-id)
                                    (cons 1000 tag)
                                    (cons 1000 layer-name)
                                    (cons 1000 *p2dwg-source-alias*)
                                    (cons 1070 *p2dwg-source-page*)
                                    (cons 1000 *p2dwg-scale-status*)
                                  )
                                )
                              )
                            )
                          )
                          (if (not (entmod updated))
                            (p2dwg-raise "A Pipe Run segment could not be tagged; this page will not be saved.")
                          )
                          (entupd entity)
                          (setq selection-index (1+ selection-index))
                        )
                        (prompt
                          (strcat
                            "\\nTagged "
                            (itoa (sslength selection))
                            " segment(s) as "
                            tag
                            " on "
                            layer-name
                            " with StableID "
                            stable-id
                            "."
                          )
                        )
                        (${p}-batch-log
                          (strcat "PIPE_RUN|" stable-id "|" tag "|" layer-name)
                        )
                        (setq run-index (1+ run-index))
                      )
                    )
                  )
                )
              )
            )
          )
          (if valid T nil)
        )
      )
    )
  )
)

(defun ${p}-manual-reference-calibration-archive (selection / reference reference-name known-length
                                         first-point second-point measured ratio old-osmode
                                         check-first check-second checked-length error-percent
                                         cross-answer cross-reference cross-name cross-length
                                         cross-first cross-second cross-measured cross-error
                                         cross-options cross-prompt)
  (setq *p2dwg-scale-status* "UNVERIFIED")
  (setq *p2dwg-effective-scale* scaleFactor)
  (initget "Instrument12 Valve6 Valve3 No")
  (setq reference
    (getkword
      (strcat
        "\\nChoose a standard symbol side to calibrate this page: "
        "[Instrument12/Valve6/Valve3/No] <No>: "
      )
    )
  )
  (cond
    ((= (strcase (if reference reference "No")) "INSTRUMENT12")
      (setq reference-name "INSTRUMENT_12X12")
      (setq known-length 12.0))
    ((= (strcase (if reference reference "No")) "VALVE6")
      (setq reference-name "VALVE_6MM_LONG_SIDE")
      (setq known-length 6.0))
    ((= (strcase (if reference reference "No")) "VALVE3")
      (setq reference-name "VALVE_3MM_SHORT_SIDE")
      (setq known-length 3.0))
  )
  (if (null reference-name)
    (progn
      (setq *p2dwg-scale-status* "UNVERIFIED")
      (${p}-batch-log
        (strcat "SCALE_UNVERIFIED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|NO_STANDARD_REFERENCE"))
      (p2dwg-raise
        "Choose an actual 12 mm instrument side or 6/3 mm valve side. This page was not saved.")
    )
  )
  (prompt
    (strcat "\\nUsing " reference-name " = " (rtos known-length 2 2)
      " mm. Pick that exact side in the imported PDF geometry."))
  (setq old-osmode (getvar "OSMODE"))
  (setvar "OSMODE" 1)
  (setq first-point
    (getpoint "\\nSnap to the first end of the selected standard side: ")
  )
  (if first-point
    (setq second-point
      (getpoint first-point "\\nSnap to the second end of that side: ")
    )
  )
  (setvar "OSMODE" old-osmode)
  (if (or (null first-point) (null second-point))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*) "|CALIBRATION_INPUT"))
      (p2dwg-raise "Scale calibration was cancelled. This page was not saved.")
    )
  )
  (setq measured (distance first-point second-point))
  (if (<= measured 0.0)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*) "|INVALID_MEASUREMENT"))
      (p2dwg-raise "Scale calibration needs a measurable symbol side.")
    )
  )
  (setq ratio (/ known-length measured))
  (command "_.SCALE" selection "" '(0.0 0.0 0.0) ratio)
  (setq scaleFactor (* scaleFactor ratio))
  (setq *p2dwg-effective-scale* scaleFactor)
  (prompt
    (strcat "\\nOne uniform scale was applied to imported PDF geometry only."
      " The project title block is unchanged; equipment keeps its source proportions."
      "\\nRe-pick the same standard side to verify it."))
  (setq old-osmode (getvar "OSMODE"))
  (setvar "OSMODE" 1)
  (setq check-first
    (getpoint "\\nRe-pick the first end of that standard side: ")
  )
  (if check-first
    (setq check-second
      (getpoint check-first "\\nRe-pick the second end: ")
    )
  )
  (setvar "OSMODE" old-osmode)
  (if (or (null check-first) (null check-second))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*) "|VERIFY_INPUT"))
      (p2dwg-raise "Scale verification was cancelled. This page was not saved.")
    )
  )
  (setq checked-length (distance check-first check-second))
  (if (<= checked-length 0.0)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*) "|ZERO_REMEASUREMENT"))
      (p2dwg-raise "Scale verification could not measure the symbol side. This page was not saved.")
    )
  )
  (setq error-percent
    (* 100.0 (/ (abs (- checked-length known-length)) known-length))
  )
  (if (> error-percent 0.5)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|PRIMARY=" reference-name "|ERROR_PERCENT=" (rtos error-percent 2 4)))
      (p2dwg-raise
        (strcat "Scale verification missed the 0.5% tolerance ("
          (rtos error-percent 2 4) "%). This page was not saved.")
    )
  )
  )
  (${p}-batch-log
    (strcat "SCALE_PRIMARY_REFERENCE|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
      "|REFERENCE=" reference-name
      "|KNOWN_MM=" (rtos known-length 2 4)
      "|REMEASURED_MM=" (rtos checked-length 2 4)
      "|ERROR_PERCENT=" (rtos error-percent 2 4)))

  ; If the other standard category is also present, use it as an independent
  ; cross-check. Never apply a second scale based on that check.
  (if (= reference-name "INSTRUMENT_12X12")
    (progn
      (setq cross-options "Valve6 Valve3 No")
      (setq cross-prompt
        "\\nIs a 6x3 mm valve also visible for cross-check? [Valve6/Valve3/No] <No>: ")
    )
    (progn
      (setq cross-options "Instrument12 No")
      (setq cross-prompt
        "\\nIs a 12x12 mm instrument visible for cross-check? [Instrument12/No] <No>: ")
    )
  )
  (initget cross-options)
  (setq cross-answer (getkword cross-prompt))
  (cond
    ((= (strcase (if cross-answer cross-answer "No")) "INSTRUMENT12")
      (setq cross-name "INSTRUMENT_12X12")
      (setq cross-length 12.0))
    ((= (strcase (if cross-answer cross-answer "No")) "VALVE6")
      (setq cross-name "VALVE_6MM_LONG_SIDE")
      (setq cross-length 6.0))
    ((= (strcase (if cross-answer cross-answer "No")) "VALVE3")
      (setq cross-name "VALVE_3MM_SHORT_SIDE")
      (setq cross-length 3.0))
  )
  (if cross-name
    (progn
      (prompt
        (strcat "\\nCross-check " cross-name " = " (rtos cross-length 2 2)
          " mm. Pick its exact side in the imported PDF geometry."))
      (setq old-osmode (getvar "OSMODE"))
      (setvar "OSMODE" 1)
      (setq cross-first
        (getpoint "\\nSnap to the first end of the cross-check side: ")
      )
      (if cross-first
        (setq cross-second
          (getpoint cross-first "\\nSnap to the second end of that side: ")
        )
      )
      (setvar "OSMODE" old-osmode)
      (if (or (null cross-first) (null cross-second))
        (progn
          (setq *p2dwg-scale-status* "FAILED")
          (${p}-batch-log
            (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
              "|CROSSCHECK_INPUT|" cross-name))
          (p2dwg-raise "The standard cross-check was cancelled. This page was not saved.")
        )
      )
      (setq cross-measured (distance cross-first cross-second))
      (if (<= cross-measured 0.0)
        (progn
          (setq *p2dwg-scale-status* "FAILED")
          (${p}-batch-log
            (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
              "|CROSSCHECK_ZERO_LENGTH|" cross-name))
          (p2dwg-raise "The standard cross-check could not measure the symbol side.")
        )
      )
      (setq cross-error
        (* 100.0 (/ (abs (- cross-measured cross-length)) cross-length))
      )
      (${p}-batch-log
        (strcat "SCALE_REFERENCE_CROSSCHECK|SOURCE_${m}.pdf|"
          (itoa *p2dwg-source-page*) "|REFERENCE=" cross-name
          "|KNOWN_MM=" (rtos cross-length 2 4)
          "|REMEASURED_MM=" (rtos cross-measured 2 4)
          "|ERROR_PERCENT=" (rtos cross-error 2 4)
          "|TOLERANCE_PERCENT=0.5"))
      (if (> cross-error 0.5)
        (progn
          (setq *p2dwg-scale-status* "FAILED")
          (${p}-batch-log
            (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
              "|CROSSCHECK_ERROR_PERCENT=" (rtos cross-error 2 4)))
          (p2dwg-raise
            (strcat "The valve/instrument standards disagree by "
              (rtos cross-error 2 4)
              "%. No second scale was applied; this page was not saved.")
        )
      )
      )
    )
    (${p}-batch-log
      (strcat "SCALE_REFERENCE_CROSSCHECK_SKIPPED|SOURCE_${m}.pdf|"
        (itoa *p2dwg-source-page*) "|OTHER_STANDARD_NOT_PRESENT"))
  )
  (setq *p2dwg-scale-status* "PLAN_VERIFIED")
  (${p}-batch-log
    (strcat "SCALE_PLAN_VERIFIED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
      "|REFERENCE=" reference-name
      "|KNOWN_MM=" (rtos known-length 2 4)
      "|REMEASURED_MM=" (rtos checked-length 2 4)
      "|ERROR_PERCENT=" (rtos error-percent 2 4)
      "|TOLERANCE_PERCENT=0.5"
      "|EFFECTIVE_SCALE=" (rtos scaleFactor 2 8)))
  (prompt
    (strcat "\\nScale VERIFIED with " reference-name ": "
      (rtos checked-length 2 4) " mm against "
      (rtos known-length 2 4) " mm; error "
      (rtos error-percent 2 4) "% (tolerance 0.5%)."))
  T
)

(defun ${p}-calibrate-import (selection scaleFactor scaleMode
                                         pageWidthMm pageHeightMm targetWidthMm targetHeightMm /
                                         beforeBounds afterBounds beforeWidth beforeHeight
                                         afterWidth afterHeight widthRatio heightRatio
                                         expectedWidth expectedHeight
                                         scaleError widthError heightError outsideError
                                         widthFillError heightFillError frameWidthError frameHeightError
                                         result
                                         targetBounds targetMinX targetMinY targetMaxX targetMaxY
                                         frameWidth frameHeight frameTolerance pageOrigin
                                         targetPageMin targetPageMinX targetPageMinY
                                         targetPageMaxX targetPageMaxY
                                         moveResult)
  (setq *p2dwg-scale-status* "UNVERIFIED")
  (cond
    ((/= (strcase scaleMode) "FIXED_SHEET_SIZE")
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=FIXED_SHEET_PLAN_MISSING|MODE=" scaleMode))
      (p2dwg-raise "Automatic scale failed: no valid PDF page-size plan. No block placement or DWG save was attempted."))
    ((or (<= scaleFactor 0.0) (<= pageWidthMm 0.0) (<= pageHeightMm 0.0)
         (/= targetWidthMm 841.0) (/= targetHeightMm 594.0))
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=INVALID_FIXED_SHEET_INPUT"))
      (p2dwg-raise "Automatic scale failed: invalid scale or nonstandard sheet dimensions. No block placement or DWG save was attempted."))
  )
  (if (or (null selection) (= (sslength selection) 0))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=PDFIMPORT_EMPTY"))
      (p2dwg-raise "Automatic scale failed: PDFIMPORT returned no geometry."))
  )
  ; PDFIMPORT inserts the page at the requested origin in native PDF-inch
  ; units. Use the manifest scale from page dimensions, not content extents.
  (setq expectedWidth (/ (* pageWidthMm scaleFactor) 25.4)
        expectedHeight (/ (* pageHeightMm scaleFactor) 25.4)
        frameTolerance 0.005
        pageOrigin '(0.0 0.0 0.0)
        targetBounds (p2dwg-title-block-bounds))
  (if (null targetBounds)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=TITLE_BLOCK_XREF_BOUNDS_UNAVAILABLE"))
      (p2dwg-raise "Automatic scale failed: the single approved title-block XREF could not be measured."))
  )
  (setq beforeBounds (${p}-selection-bounds selection))
  (if (null beforeBounds)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=PRE_SCALE_EXTENTS_UNAVAILABLE"))
      (p2dwg-raise "Automatic scale failed: imported drawing extents could not be measured."))
  )
  (setq beforeWidth (- (nth 2 beforeBounds) (nth 0 beforeBounds))
        beforeHeight (- (nth 3 beforeBounds) (nth 1 beforeBounds))
        targetMinX (nth 0 targetBounds)
        targetMinY (nth 1 targetBounds)
        targetMaxX (nth 2 targetBounds)
        targetMaxY (nth 3 targetBounds)
         frameWidth (- targetMaxX targetMinX)
         frameHeight (- targetMaxY targetMinY))
  (if (or (<= beforeWidth 0.000001) (<= beforeHeight 0.000001))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=DEGENERATE_PRE_SCALE_EXTENTS"))
      (p2dwg-raise "Automatic scale failed: imported drawing has zero-width or zero-height extents."))
  )
  (setq frameWidthError (/ (abs (- frameWidth targetWidthMm)) targetWidthMm)
        frameHeightError (/ (abs (- frameHeight targetHeightMm)) targetHeightMm))
  (if (or (> frameWidthError frameTolerance)
          (> frameHeightError frameTolerance))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=TITLE_BLOCK_XREF_DOES_NOT_MATCH_FIXED_SHEET"
          "|XREF_FRAME_MM=" (rtos frameWidth 2 4) "x" (rtos frameHeight 2 4)
          "|REQUIRED_SHEET_MM=841x594"
          "|TOLERANCE_PERCENT=0.5"))
      (p2dwg-raise "Automatic scale failed: the title-block XREF does not match the fixed 841x594 mm sheet."))
  )
  (setq widthFillError (/ (abs (- expectedWidth frameWidth)) frameWidth)
        heightFillError (/ (abs (- expectedHeight frameHeight)) frameHeight))
  (if (or (<= expectedWidth 0.000001)
          (<= expectedHeight 0.000001)
          (> expectedWidth (* frameWidth (+ 1.0 frameTolerance)))
          (> expectedHeight (* frameHeight (+ 1.0 frameTolerance)))
          (> (min widthFillError heightFillError) frameTolerance))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=PDF_PAGE_PLAN_NOT_FIT_TO_TITLE_BLOCK"
          "|SCALED_PDF_PAGE_MM=" (rtos expectedWidth 2 4) "x" (rtos expectedHeight 2 4)
          "|XREF_FRAME_MM=" (rtos frameWidth 2 4) "x" (rtos frameHeight 2 4)
          "|TOLERANCE_PERCENT=0.5"))
      (p2dwg-raise "Automatic scale failed: the PDF page-size plan does not fit the fixed title-block frame."))
  )
  ; Center nonstandard page ratios inside the landscape A1 frame while
  ; retaining the page margins and a single uniform scale.
  (setq targetPageMinX (+ targetMinX (/ (- frameWidth expectedWidth) 2.0))
        targetPageMinY (+ targetMinY (/ (- frameHeight expectedHeight) 2.0))
        targetPageMaxX (+ targetPageMinX expectedWidth)
        targetPageMaxY (+ targetPageMinY expectedHeight)
        targetPageMin (list targetPageMinX targetPageMinY 0.0))
  (setq result
    (vl-catch-all-apply 'vl-cmdf
      (list "_.SCALE" selection "" pageOrigin scaleFactor)))
  (if (vl-catch-all-error-p result)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=UNIFORM_SCALE_COMMAND_FAILED"))
      (p2dwg-raise "Automatic uniform scale command failed. No block placement or DWG save was attempted."))
  )
  (setq moveResult
    (vl-catch-all-apply 'vl-cmdf
      (list "_.MOVE" selection "" pageOrigin targetPageMin)))
  (if (vl-catch-all-error-p moveResult)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=PAGE_ALIGNMENT_TO_TITLE_BLOCK_FAILED"))
      (p2dwg-raise "Automatic page alignment to the title-block XREF failed. No block placement or DWG save was attempted."))
  )
  (setq afterBounds (${p}-selection-bounds selection))
  (if (null afterBounds)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=POST_SCALE_EXTENTS_UNAVAILABLE"))
      (p2dwg-raise "Automatic scale verification failed: post-scale extents could not be measured."))
  )
  (setq afterWidth (- (nth 2 afterBounds) (nth 0 afterBounds))
        afterHeight (- (nth 3 afterBounds) (nth 1 afterBounds))
        widthRatio (/ afterWidth beforeWidth)
        heightRatio (/ afterHeight beforeHeight)
        widthError (/ (abs (- widthRatio scaleFactor)) scaleFactor)
        heightError (/ (abs (- heightRatio scaleFactor)) scaleFactor)
        outsideError
          (max
            0.0
            (/ (- targetPageMinX (nth 0 afterBounds)) frameWidth)
            (/ (- targetPageMinY (nth 1 afterBounds)) frameHeight)
            (/ (- (nth 2 afterBounds) targetPageMaxX) frameWidth)
            (/ (- (nth 3 afterBounds) targetPageMaxY) frameHeight))
        scaleError
          (max widthError heightError outsideError))
  (if (or (<= afterWidth 0.000001) (<= afterHeight 0.000001)
          (> scaleError 0.005))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${p}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=TITLE_BLOCK_FRAME_ALIGNMENT_VERIFICATION_FAILED"
          "|EXPECTED_FACTOR=" (rtos scaleFactor 2 8)
          "|TARGET_FRAME=" (rtos frameWidth 2 4) "x" (rtos frameHeight 2 4)
          "|SCALED_PDF_PAGE=" (rtos expectedWidth 2 4) "x" (rtos expectedHeight 2 4)
          "|X_FACTOR=" (rtos widthRatio 2 8)
          "|Y_FACTOR=" (rtos heightRatio 2 8)
          "|CONTENT_OUTSIDE_PAGE_ERROR=" (rtos (* outsideError 100.0) 2 4)
          "|ERROR_PERCENT=" (rtos (* scaleError 100.0) 2 4)))
      (p2dwg-raise "Automatic scale verification failed: imported geometry did not preserve PDF page scale or fit its sheet."))
  )
  (setq *p2dwg-effective-scale* scaleFactor
        *p2dwg-scale-status* "APPLIED")
  (${p}-batch-log
    (strcat "SCALE_APPLIED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
      "|METHOD=PDF_PAGE_DIMENSIONS|FACTOR=" (rtos scaleFactor 2 10)
      "|TARGET_SHEET_MM=841x594"
      "|TARGET_XREF_FRAME_MM=" (rtos frameWidth 2 4) "x" (rtos frameHeight 2 4)
      "|PAGE_PLAN_MM=" (rtos expectedWidth 2 4) "x" (rtos expectedHeight 2 4)
      "|PDFIMPORT_ORIGIN=(0,0,0)|PLACED_PAGE_MIN=" (vl-princ-to-string targetPageMin)
      "|FIT_MODE=PAGE_SIZE_UNIFORM_CENTERED"
      "|X_FACTOR=" (rtos widthRatio 2 8) "|Y_FACTOR=" (rtos heightRatio 2 8)
      "|EXTENTS_BEFORE=" (vl-princ-to-string beforeBounds)
      "|EXTENTS_AFTER=" (vl-princ-to-string afterBounds)))
  T
)

(defun ${p}-cloud-vertices (min-x min-y max-x max-y / step-x step-y
                                       index vertices)
  (setq step-x (/ (- max-x min-x) 8.0))
  (setq step-y (/ (- max-y min-y) 8.0))
  (setq index 0)
  (setq vertices nil)
  (repeat 8
    (setq vertices
      (append vertices
        (list (cons 10 (list (+ min-x (* step-x index)) min-y))
              (cons 42 -0.35)))
    )
    (setq index (1+ index))
  )
  (setq index 0)
  (repeat 8
    (setq vertices
      (append vertices
        (list (cons 10 (list max-x (+ min-y (* step-y index))))
              (cons 42 -0.35)))
    )
    (setq index (1+ index))
  )
  (setq index 0)
  (repeat 8
    (setq vertices
      (append vertices
        (list (cons 10 (list (- max-x (* step-x index)) max-y))
              (cons 42 -0.35)))
    )
    (setq index (1+ index))
  )
  (setq index 0)
  (repeat 8
    (setq vertices
      (append vertices
        (list (cons 10 (list min-x (- max-y (* step-y index))))
              (cons 42 -0.35)))
    )
    (setq index (1+ index))
  )
  vertices
)

(defun ${p}-make-review-cloud (bounds item category block / min-x min-y
                                           max-x max-y padding cloud)
  (setq min-x (nth 0 bounds))
  (setq min-y (nth 1 bounds))
  (setq max-x (nth 2 bounds))
  (setq max-y (nth 3 bounds))
  (setq padding (* 0.12 (max (- max-x min-x) (- max-y min-y))))
  (if (< padding 1.0) (setq padding 1.0))
  (setq min-x (- min-x padding))
  (setq min-y (- min-y padding))
  (setq max-x (+ max-x padding))
  (setq max-y (+ max-y padding))
  (${p}-ensure-layer "PID-REVIEW-CLOUD" 1 35 "CONTINUOUS")
  (setq cloud
    (entmakex
      (append
        (list
          '(0 . "LWPOLYLINE")
          '(100 . "AcDbEntity")
          '(8 . "PID-REVIEW-CLOUD")
          '(62 . 1)
          '(370 . 35)
          '(100 . "AcDbPolyline")
          '(90 . 32)
          '(70 . 1)
        )
        (${p}-cloud-vertices min-x min-y max-x max-y)
      )
    )
  )
  (${p}-tag-page-entity cloud)
  (${p}-tag-review-entity cloud "RED_REVISION_CLOUD" item category block)
  cloud
)

(defun ${p}-category-for-source-layer (source-layer / suffix)
  (setq suffix
    (if source-layer (${p}-source-layer-suffix source-layer) nil))
  (cond
    ((equal suffix "EQUIP") "equipment")
    ((equal suffix "INST") "instrument")
    ((equal suffix "PIPE_INLINE") "inline component")
    (T nil)
  )
)

(defun ${p}-choose-approved-symbol (category / options index choice mask-note)
  (setq options
    (vl-remove-if-not
      '(lambda (entry) (= (strcase (car entry)) (strcase category)))
      *p2dwg-approved-symbols*
    )
  )
  (if options
    (progn
      (prompt (strcat "\\nApproved Legends Library " category " blocks:"))
      (setq index 1)
      (foreach choice options
        (setq mask-note
        (if (nth 4 choice)
            "  [Reviewed body mask]"
            ""
          )
        )
        (prompt
          (strcat "\\n  " (itoa index) ") " (cadr choice)
            "  [Layer: " (nth 3 choice) "]" mask-note)
        )
        (setq index (1+ index))
      )
      (prompt "\\n  0) Keep the PDF source visible; skip this item")
      (initget 4)
      (setq index (getint "\\nChoose the matching approved block [0 to skip]: "))
      (if (and index (> index 0) (<= index (length options)))
        (nth (1- index) options)
        nil
      )
    )
    (progn
      (prompt (strcat "\\nNo approved " category " block is available for this discipline and project."))
      nil
    )
  )
)

(defun ${p}-review-unsupported (imported / answer selection bounds index entity
                                            selection-index category block-name target-layer
                                            center fallback item choice source-path mask-boundary
                                            wipeout block-asset-id exact-match-answer
                                              exact-match-confirmed required-fonts source-layer source-layers
                                             rotation identity-confirmed overlay-answer ede-record stable-id
                                              attribute-plan candidate-id order-result)
  (${p}-prepare-source-layer-review)
  (${p}-ensure-layer "PID-PROVISIONAL-FALLBACK" 1 35 "CONTINUOUS")
  (initget "Yes No")
  (setq answer
    (getkword
      "\\nDo you want to replace any PDF-imported symbols with approved Legends Library blocks on this page? [Yes/No] <No>: "
    )
  )
  (if (null answer) (setq answer "No"))
  (progn
      (${p}-batch-log
        (strcat "BLOCK_REVIEW_STARTED|" *p2dwg-source-alias* "|"
          (itoa *p2dwg-source-page*) "|MODE=OPERATOR_CONFIRMED"))
      (setq index 1)
      (if (= (strcase answer) "YES")
        (progn
          (prompt
            "\\nSelect only the source geometry and fills for ONE symbol at a time. You may select entities from multiple PDF_ layers; do not include neighboring items or labels. Use Enter when finished."
          )
          (setq selection T)
          (while selection
            (${p}-prepare-source-layer-review)
            (setq selection (ssget))
            (if selection
              (progn
                ; Text has its own confirmation/attribute association path.
                (setq selection (${p}-geometry-only-selection selection))
                (setq source-layers (${p}-selection-source-layers selection))
                (setq bounds
                  (if (and source-layers (${p}-source-selection-p selection imported))
                    (${p}-selection-bounds selection)
                    nil))
                (if (null bounds)
                  (prompt "\\nSelect only live PDF_ source entities from this page, including any fills that belong to this one symbol. The selection was not changed.")
                  (progn
                    (setq wipeout nil stable-id nil ede-record nil)
                    (setq category
                      (${p}-category-for-source-layers source-layers))
                    (if (null category)
                      (progn
                        (prompt
                          (strcat
                            "\\nSelected PDF layer names do not identify the symbol category: "
                            (vl-princ-to-string source-layers)
                            ". Choose by the visible item only if you are sure."))
                        (setq category (${p}-choose-source-category))
                      )
                    )
                    (setq source-layer
                      (if category
                        (${p}-source-layer-for-category category)
                        nil))
                    (if category
                      (setq choice (${p}-choose-approved-symbol category))
                      (progn
                        (setq category "unclassified")
                        (setq choice nil)
                        (prompt "\\nCategory was not confirmed. No block was inserted and all selected PDF source stayed visible.")
                      )
                    )
                    (setq block-name (if choice (cadr choice) ""))
                    (setq source-path (if choice (nth 2 choice) ""))
                    (setq target-layer (if choice (nth 3 choice) ""))
                    (setq mask-boundary (if choice (nth 4 choice) nil))
                    (setq block-asset-id (if choice (nth 5 choice) nil))
                    (setq required-fonts (if choice (nth 6 choice) nil))
                    (if choice
                      (${p}-batch-log
                        (strcat "BLOCK_SELECTION_CONFIRMED|" *p2dwg-source-alias* "|"
                          (itoa *p2dwg-source-page*) "|CATEGORY=" category
                          "|BLOCK=" block-asset-id "|" block-name "|" target-layer))
                    )
                    (setq item
                      (strcat
                        "REV-${String(a).padStart(2,"0")}-"
                        (${p}-pad-page index)
                      )
                    )
                    (${p}-record-mapping selection "CANDIDATE" item nil)
                    (setq exact-match-confirmed nil)
                    (if choice
                      (progn
                        (initget "Yes No")
                        (setq exact-match-answer
                          (getkword
                            (strcat
                              "\\nDoes this approved block exactly match item "
                              item
                              "? [Yes/No] <No>: "
                            )
                          )
                        )
                        (setq exact-match-confirmed
                          (= (strcase (if exact-match-answer exact-match-answer "No")) "YES")
                        )
                      )
                    )
                    (setq identity-confirmed exact-match-confirmed)
                    (setq exact-match-confirmed nil)
                    (setq center
                      (list
                        (/ (+ (nth 0 bounds) (nth 2 bounds)) 2.0)
                        (/ (+ (nth 1 bounds) (nth 3 bounds)) 2.0)
                        0.0
                      )
                    )
                    (setq fallback nil)
                    (if (and choice source-path)
                      (progn
                        (setq source-path
                          (strcat *p2dwg-batch-directory* "\\\\" source-path)
                        )
                        (cond
                          ((or (= target-layer "") (not (tblsearch "LAYER" target-layer)))
                            (${p}-batch-log
                              (strcat "FAILED: approved target layer is unavailable|"
                                block-asset-id "|" target-layer))
                            (prompt "\\nThe approved target layer is not available. Source geometry will be preserved and clouded.")
                          )
                          ((not (findfile source-path))
                            (${p}-batch-log
                              (strcat "FAILED: approved block source is missing|" block-asset-id "|" source-path))
                            (prompt "\\nThe approved block DXF/DWG is missing from the runner folder. Source geometry will be preserved and clouded.")
                          )
                          ((and source-layer
                                (not (${p}-source-target-layer-compatible-p source-layer target-layer)))
                            (${p}-batch-log
                              (strcat "FAILED: incompatible source/approved layer|" source-layer "|" target-layer))
                            (prompt "\\nThe approved target layer is incompatible with this PDF source layer. Source stays visible for review.")
                          )
                          (T
                            (setq rotation (getangle "\\nApproved block rotation angle <0>: "))
                            (if (null rotation) (setq rotation 0.0))
                            (setq fallback
                              (${p}-insert-approved-block
                                currentDoc source-path center bounds rotation target-layer block-name block-asset-id required-fonts
                              )
                            )
                            (if (not fallback)
                              (prompt
                                "\\nCould not insert a verified Block Reference on the approved layer. Any failed insert was removed; source geometry will be preserved and clouded."
                              )
                            )
                          )
                        )
                      )
                    )
                    (if (and fallback mask-boundary)
                      (progn
                        (setq wipeout
                          (${p}-make-valve-wipeout mask-boundary fallback target-layer)
                        )
                        (if wipeout
                          (progn
                            (${p}-tag-page-entity wipeout)
                            (${p}-tag-review-entity
                              wipeout "VALVE_BODY_WIPEOUT" item category block-name
                            )
                            (setq order-result
                              (vl-catch-all-apply
                                'vl-cmdf
                                (list "_.DRAWORDER" fallback "" "_F")))
                            (if (vl-catch-all-error-p order-result)
                              (progn
                                (if (entget wipeout) (entdel wipeout))
                                (setq wipeout nil)
                                (if (entget fallback) (entdel fallback))
                                (setq fallback nil)
                                (prompt
                                  "\\nCould not confirm the valve mask/block draw order. Both temporary objects were removed; PDF source remains visible.")
                              )
                            )
                          )
                          (progn
                            (entdel fallback)
                            (setq fallback nil)
                            (prompt
                              "\\nValve Wipeout creation failed. The fallback was removed; source geometry will be preserved and clouded."
                            )
                          )
                        )
                      )
                    )
                    (if (and fallback identity-confirmed source-layer)
                      (progn
                        (initget "Yes No")
                        (setq overlay-answer
                          (getkword
                            "\\nConfirm the preview's identity, position, rotation, scale, and actual shape coverage; only this selected PDF item is replaced? [Yes/No] <No>: "))
                        (if (= (strcase (if overlay-answer overlay-answer "No")) "YES")
                          (progn
                            (setq ede-record (${p}-choose-ede-record source-layer))
                            (if ede-record
                              (progn
                                (setq stable-id (strcase (car ede-record)))
                                 (setq candidate-id
                                   (strcat *p2dwg-source-alias* "#" (itoa *p2dwg-source-page*)
                                     ":" (cdr (assoc 5 (entget (ssname selection 0))))))
                                (setq exact-match-confirmed
                                  (${p}-archive-replaced-source
                                    selection source-layer stable-id (nth 1 ede-record)
                                    fallback block-asset-id target-layer rotation wipeout))
                                 (if exact-match-confirmed
                                   (progn
                                     ; Body placement is independently verified first.
                                     ; Label width must never become a geometry-fit signal.
                                     (setq attribute-plan
                                       (${p}-prepare-attributes fallback ede-record bounds imported
                                         block-asset-id candidate-id))
                                     (${p}-commit-attributes attribute-plan fallback ede-record block-asset-id candidate-id))
                                   (progn
                                     (${p}-attribute-summary fallback ede-record block-asset-id candidate-id "NEEDS_REVIEW")))
                              )
                            )
                          )
                        )
                      )
                    )
                    ; A provisional mask must never obscure unvalidated source.
                    (if (and wipeout (not exact-match-confirmed))
                      (progn
                        (if (entget wipeout) (entdel wipeout))
                        (setq wipeout nil)))
                    (if fallback
                      (progn
                        (${p}-tag-page-entity fallback)
                        (${p}-tag-review-entity
                          fallback
                          (if exact-match-confirmed
                            "CONFIRMED_BLOCK_MAPPING"
                            "PROVISIONAL_SAME_CATEGORY_FALLBACK"
                          )
                          item category block-name
                        )
                        (${p}-record-mapping
                          (ssadd fallback)
                          (if exact-match-confirmed "CONFIRMED" "NEEDS_REVIEW")
                          item block-asset-id
                        )
                        (prompt
                          (strcat
                            "\\nApproved Block Reference inserted on layer "
                            target-layer
                            (if exact-match-confirmed
                              ". Replacement validated. Only its selected source entities are archived OFF + LOCKED; originals are retained for save/close/reopen validation."
                              ". Mapping remains provisional for review; original geometry is retained."
                            )
                          )
                        )
                      )
                    )
                    (${p}-record-mapping
                      selection
                      (cond
                        ((and exact-match-confirmed fallback) "MATCHED")
                        ((or choice exact-match-confirmed) "NEEDS_REVIEW")
                        (T "UNMATCHED")
                      )
                      item
                      block-asset-id
                    )
                    ; Archive links already persist on successful sources. Do not
                    ; attempt extra edits on their now-locked archive layer.
                    (setq entity nil)
                    (setq selection-index 0)
                    (while (< selection-index (sslength selection))
                      (setq entity (ssname selection selection-index))
                      (if (not exact-match-confirmed)
                        (${p}-tag-review-entity
                          entity "UNSUPPORTED_SOURCE_RETAINED" item category block-name))
                      (setq selection-index (1+ selection-index))
                    )
                    (if (not (and exact-match-confirmed fallback))
                      (${p}-make-review-cloud
                        bounds item category (if fallback block-name "")
                      )
                    )
                    (setq index (1+ index))
                  )
                )
              )
            )
          )
        )
        (${p}-batch-log
          (strcat "BLOCK_REVIEW_SKIPPED|" *p2dwg-source-alias* "|"
            (itoa *p2dwg-source-page*) "|STATUS=OPERATOR_NO"))
      )
      (initget "Yes No")
      (setq answer
        (getkword
          "\\nConfirm PDF symbols were reviewed; uncertain items remain visible or clouded for review? [Yes/No]: "
        )
      )
      (= (strcase (if answer answer "No")) "YES")
  )
)

${w2(p)}
${S2(p)}
${T2(p)}
${A2(p)}
${x2(p)}
${g2(p,T)}
${d2(a,r)}
`,N=j.indexOf(`(defun ${p}-manual-reference-calibration-archive`),P=j.indexOf(`(defun ${p}-calibrate-import`);return N<0||P<N?j:`${j.slice(0,N)}${j.slice(P)}`}function k2(a,r,s){const o=a.map((u,g)=>{const f=g+1;return{documentNumber:f,sourceId:u.sourceId??`SOURCE_${String(f).padStart(2,"0")}`,sourceFile:`SOURCE_${String(f).padStart(2,"0")}.pdf`,sourceName:u.sourceName??`PDF ${f}`,sha256:u.sourceHash??"",pageCount:u.pageCount,pageDrawingNames:u.pageDrawingNames}}),l=a.flatMap((u,g)=>(u.pageSizesPoints??[]).flatMap((f,m)=>{const y=b2(f);return!y||!v2(f,y).valid?[{documentNumber:g+1,pageNumber:m+1,scaleFactor:1,method:"FIXED_SHEET_SIZE",pageWidthMm:0,pageHeightMm:0,targetWidthMm:841,targetHeightMm:594}]:[{documentNumber:g+1,pageNumber:m+1,scaleFactor:y.scaleFactor,method:y.method,pageWidthMm:y.pageWidthMm,pageHeightMm:y.pageHeightMm,targetWidthMm:y.targetWidthMm,targetHeightMm:y.targetHeightMm}]}));return l2(o,!!r,s,l)}function P2(){return`param(
  [Parameter(Mandatory=$true)][int]$ExpectedCount,
  [Parameter(Mandatory=$true)][string]$ExpectedRunnerBuildVersion
)
$ErrorActionPreference = 'Stop'
try {
  $manifestPath = Join-Path $PSScriptRoot 'batch_manifest.json'
  if (-not (Test-Path -LiteralPath $manifestPath -PathType Leaf)) { throw 'batch_manifest.json is missing' }
  $manifest = Get-Content -LiteralPath $manifestPath -Raw | ConvertFrom-Json
  if ($manifest.schemaVersion -ne 1) { throw 'Unsupported batch manifest schema' }
  if ([string]$manifest.runnerBuildVersion -cne $ExpectedRunnerBuildVersion) {
    throw "Runner build mismatch. Expected $ExpectedRunnerBuildVersion; manifest has $($manifest.runnerBuildVersion). Extract a fresh complete ZIP."
  }
  $entries = @($manifest.pdfs)
  if ($entries.Count -ne $ExpectedCount) { throw 'Manifest PDF count does not match the runner queue' }
  $seenIds = @{}
  for ($index = 0; $index -lt $entries.Count; $index++) {
    $entry = $entries[$index]
    $expectedFile = 'SOURCE_{0:D2}.pdf' -f ($index + 1)
    if ($entry.sourceFile -cne $expectedFile) { throw "Unexpected source filename at position $($index + 1)" }
    if ([string]::IsNullOrWhiteSpace([string]$entry.sourceId)) { throw "Source ID is missing for $expectedFile" }
    if ([string]::IsNullOrWhiteSpace([string]$entry.originalName)) { throw "Original alias/name is missing for $expectedFile" }
    if ([string]::IsNullOrWhiteSpace([string]$entry.originalAlias)) { throw "Original alias is missing for $expectedFile" }
    if ($seenIds.ContainsKey([string]$entry.sourceId)) { throw "Duplicate source ID: $($entry.sourceId)" }
    $seenIds[[string]$entry.sourceId] = $true
    if ([int]$entry.pageCount -lt 1) { throw "Invalid page count for $expectedFile" }
    if ([string]$entry.sha256 -notmatch '^[A-Fa-f0-9]{64}$') { throw "Invalid SHA-256 for $expectedFile" }
    $sourcePath = Join-Path $PSScriptRoot $expectedFile
    if (-not (Test-Path -LiteralPath $sourcePath -PathType Leaf)) { throw "$expectedFile is missing" }
    $actualHash = (Get-FileHash -LiteralPath $sourcePath -Algorithm SHA256).Hash
    if ($actualHash -ine [string]$entry.sha256) { throw "SHA-256 mismatch for $expectedFile" }
  }
  Write-Output "BATCH_MANIFEST_VERIFIED|PDFS=$($entries.Count)|RUNNER=$($manifest.runnerBuildVersion)"
  exit 0
} catch {
  [Console]::Error.WriteLine("BATCH_MANIFEST_FAILED|$($_.Exception.Message)")
  exit 1
}
`}function O2(a,r){const s=g=>{const f=[2166136261,2654435769,2246822507,3266489909],m=[16777619,1540483477,668265261,374761393];for(const y of g)for(let p=0;p<f.length;p+=1)f[p]=Math.imul(f[p]^y,m[p])>>>0;return f.map(y=>y.toString(16).padStart(8,"0")).join("")},o=a.map((g,f)=>[f+1,g.sourceHash?.toLowerCase()??s(g.pdfBytes),g.pageCount,g.discipline,g.sourceId??"",g.sourceName??"",g.originalName??"",g.projectId??"",g.titleBlockGroupId??"",JSON.stringify(g.pageSizesPoints??[]),JSON.stringify(g.pageDrawingNames??[])].join("|")),l=[];for(const g of r)g.path==="RUN_BATCH.lsp"||g.path==="README_LOCAL_AUTOCAD.txt"||/^SOURCE_\d+\.pdf$/i.test(g.path)||l.push(`${g.path}|${g.content.length}|${s(g.content)}`);const u=["LOCAL_AUTOCAD_BATCH_V1",`RUNNER_BUILD|${fs}`,...o.map(g=>`JOB|${g}`),...l.map(g=>`FILE|${g}`)].join(`
`);return s(new TextEncoder().encode(u))}function j2(a,r){const s=a.map((l,u)=>`- PDF ${u+1} (${l.discipline}): ${l.pageCount} page(s) -> ${l.pageCount} native DWG file(s)`).join(`
`)+`

OUTPUT NAMES
Page DWGs use detected Drawing No/Title labels from the source PDF, not equipment tags.
Duplicate names get a document/page suffix; existing DWGs are never overwritten.
Missing, scanned or ambiguous labels use unique fallback names marked FALLBACK_REVIEW.
See each PDF pageOutputs entry in batch_manifest.json for the exact filenames.
`;return`LOCAL AUTOCAD PDF-TO-DWG RUNNER
 ---------------------------------
Runner build: ${fs}

This package contains the selected source PDFs and AutoLISP helpers. It does
not contain pre-generated DWG files. The ZIP is prepared in your browser and
is not uploaded to the app. Keep it private because it contains source PDFs.

${s}

REQUIREMENTS
- Windows desktop AutoCAD with AutoLISP, ActiveX, and -PDFIMPORT.
- Start in a NEW, unsaved blank drawing made from an approved DWT template.
  Existing saved drawings or drawings containing objects are rejected.

RUN
1. Extract this package on the Windows workstation that has AutoCAD.
2. In AutoCAD, use NEW and choose your blank template (for example acadiso.dwt).
   Leave that drawing unsaved. Run APPLOAD and load RUN_BATCH.lsp in it.
3. Run PDF2DWGBATCH once. Select SOURCE_01.pdf to locate the extracted batch.
   The runner checks every packaged PDF against batch_manifest.json before it
   creates the queue; do not rename or edit the packaged sources. Then choose a
       neutral output name. Each page is fitted to the measured frame of the
       single approved title-block XREF. The complete PDFIMPORT result receives
       one uniform scale and position adjustment; no valve, instrument, or
       calibration-value prompt appears. The XREF itself stays unchanged.
   The runner no longer asks for a DWT or opens new drawing tabs.
      4. The companion processes the queued PDFs sequentially and creates one DWG
      per page. PDFIMPORT starts in native PDF-inch units, then the whole imported
       page is measured against the same title-block XREF frame and receives one
       uniform scale plus alignment. A frame that does not match the fixed
       841 x 594 mm sheet, or imported geometry with a different aspect ratio,
       stops that page before block placement or saving. Identified 12 x 12 mm
       12 x 12 mm instrument and 6 x 3 mm valve dimensions, plus approved text
       heights, are automatic cross-checks when present; no point-picking or
       calibration prompt appears. A failed or unverified check stops that page.
    The runner never deletes imported source entities or redacts company/client
    details. Such details may remain; inspect and redact them separately before
     sharing. Operator-unconfirmed PDF symbol/block geometry stays visible and
     is saved as NEEDS_REVIEW; it no longer prevents later pages from running.
     Pipe Run layer tagging is not required in the page batch. Keep AutoCAD
   open until the batch finishes. Do not switch drawing tabs during the batch.
   The same working drawing is reused, but each page has a separate output
   filename: BASE_doc-01_page-001.dwg, BASE_doc-01_page-002.dwg, and so on.
   A *_working-N.dwg file is temporary, not a finished page output. When a
   project title block is selected, every page DWG references the same
   PROJECT_TITLE_BLOCK.dwg sidecar; do not create or keep per-page copies.
   Before clearing a saved page, the runner detaches to a uniquely named
   BASE_working-N.dwg scratch copy. It clears only batch-created objects and
   block definitions, not template objects. Successful scratch copies are
   deleted; any retained scratch file is identified in the progress log.
    The loaded message must include "single working drawing". This README's
    runner build must match RUNNER_BUILD|version=... in the progress log. If the
    log has no marker or a different version, stop and extract the current full
    kit. Old extracted helpers do not receive fixes automatically.
  ${r?`PROJECT TITLE BLOCK
- The standalone DWG for the selected PFD/P&ID group is attached as a
  model-space XREF at (0,0,0), rotation 0, scale 1.0. Its source layers are
  retained; no title-block geometry is rescaled by the runner.
- Every PDF in this ZIP uses that one selected group's title block.
- Choose the same output folder for every batch in this PFD/P&ID workspace.
  The first run creates PROJECT_TITLE_BLOCK.dwg once; later runs reuse it only
  when PROJECT_TITLE_BLOCK_SCOPE.txt matches the selected group and discipline.
  A mismatch stops the run without overwriting either file.
- All page DWGs in that folder reference the same relative
  ./PROJECT_TITLE_BLOCK.dwg. Keep the DWG beside the generated pages. The
  scope text file is a local safety marker; do not upload it to iDocs/Fusion.
- Legacy PROJECT_TITLE_BLOCK_NNN.dwg copies are reported in the batch log and
  left untouched. Review or consolidate them manually only after approval.
- Upload each page DWG individually and upload the one shared
  PROJECT_TITLE_BLOCK.dwg once to the matching PFD or P&ID server folder. The
  original uploaded filename is not included in the runner package.
- Use a title-block DWG whose geometry is in model space and uses the intended
  drawing units. Confirm its recorded expected dimensions, actual extents,
  fit, and layers in AutoCAD. The selected title block is not rescaled.

`:`PROJECT TITLE BLOCK
- No PFD/P&ID group was selected, so this runner does not attach a project title block.

`}5. Check BASE_AUTOCAD_BATCH_PROGRESS.log in the output folder. It records each
     page's job/source/hash/page/output identity and states QUEUED, RUNNING,
     COMPLETED, FAILED, or NEEDS_REVIEW, and includes batch
    totals. BATCH_STOPPED includes the exact import/review stage. A failed or
    unapproved page remains open in the working drawing, not saved as a
     completed DWG. Later pages continue after a saved NEEDS_REVIEW page, but
     stop after an import, identity, or scale failure. Previously saved page DWGs are not modified. Existing output
    filenames without a matching COMPLETED journal record are marked
    NEEDS_REVIEW and are never overwritten. To resume, start in another NEW
    unsaved blank drawing, extract the same unchanged kit, and choose the same
    output folder and base name. The runner verifies the journal's batch
    fingerprint, skips only pages recorded COMPLETED whose DWGs still exist,
    and processes unfinished pages. A journal for different PDFs or mappings
    is rejected without changing any DWGs.
6. Check AUTOCAD_ENTITY_MAP.log and AUTOCAD_GEOMETRY_SCAN.log in the output
   folder for per-entity handles, review states, and non-destructive geometry
   descriptors. Close and reopen each DWG. Check linework, tags, scale,
   markups, and missing or shifted objects before treating it as reviewed.
   For any confirmed mapping, confirm Properties shows Type = Block Reference
   and Layer = the approved target layer; do not explode it during this check.
   Confirm no company/client identity remains in the file or its filename.

APPROVED BLOCKS
- Each approved isolated DXF is inserted directly into the final page drawing as
  a native Block Reference. AutoCAD reads the local DXF; the source file is not
  opened as a separate drawing, converted, or modified.
- The automatic matcher uses local geometry signatures, compatible PDF source
  layers, aspect, rotation, and a uniqueness margin. Only a high-confidence
  match is inserted; low-confidence, unsupported, overlapping, or ambiguous
  candidates remain visible as PDF source geometry.
- Auto-inserted blocks are provisional overlays, not confirmed replacements.
  They stay on approved CAD layers and are brought to the front, but their
  PDF source remains visible and is never archived or deleted in this pass.
  They are logged as NEEDS_REVIEW until EDE StableID and text/attribute links
  are independently confirmed.
- AUTOCAD_BATCH_PROGRESS.log records DIRECT_IMPORT_REQUEST,
  DIRECT_IMPORT_CONFIRMED, and FAILED: entries. A failed insert is removed;
  the original page geometry remains for review.

NON-DESTRUCTIVE SOURCE CLEANUP
- A geometry signature and fitted extents are used to suggest/insert a
  provisional overlay; they are not enough to archive source. A StableID,
  attributes, and final save/reopen validation are still required.
- Choose the existing EDE record for this PDF page. Its permanent StableID,
  not an AutoCAD handle, is the identity. If no matching EDE row is available,
  leave the source visible as NEEDS_REVIEW. Do not choose an unrelated row.
- Only the selected, validated source entities move:
  PDF_EQUIP -> PDF_DONE_EQUIP; PDF_INST -> PDF_DONE_INST;
  PDF_PIPE_INLINE -> PDF_DONE_PIPE_INLINE; PDF_TEXT -> PDF_DONE_TEXT.
  Archive layers are created only when needed and saved OFF + LOCKED.
  Pending PDF source layers remain ON + LOCKED. No source geometry is purged.
- PIDMAPLINK XData persists the StableID, source/archive layers, mapping rule,
  validation status, block locator and transform. The block also stores each
  source handle as an XData locator. AUTOCAD_ENTITY_MAP.log records these links.
  Keep that local sidecar with the DWG. Placement PASS is not a reopen PASS.
- Default saved view is REVIEW. Optional commands:
  P2DWGSOURCEVIEW: show original pending + archived PDF geometry (CAD remains).
  P2DWGMAPPEDVIEW: hide completed source and review clouds, keep pending visible.
  P2DWGREVIEWVIEW: show CAD + pending source + review clouds, hide completed source.
- After SAVE -> CLOSE -> REOPEN, APPLOAD the matching DOC_nn.lsp (this only
  defines helpers; do NOT run PDF2DWGnn again). Run P2DWGVALIDATEREOPEN.
  It checks persisted links, block transforms and layer states. Failed links
  restore available source for review without deleting the CAD object.
  Visually check actual symbol identity/shape as well. Save validation metadata.
- P2DWGROLLBACKREPLACEMENT asks for the EDE StableID and confirmation. It restores
  only its linked PDF source to the original layer and removes only its linked
  generated block/mask. This also removes any later edits to those generated
  objects, so inspect them before confirming. Other replacements are untouched.
- Safe acceptance sample: replace one of at least two items on PDF_EQUIP;
  verify only selected handles moved, the other item remains visible, the native
  Block Reference is visible on its approved layer, and the EDE StableID matches.
  Save/close/reopen and run the validation above; verify archive OFF + LOCKED,
  original layer ON + LOCKED. Test rollback on a COPY of that saved sample.

CONTROLLED ATTRIBUTES AND FINAL TEXT
- In the browser runner panel, expand "Block attributes · Arial Narrow text".
  Add explicit attribute-to-EDE rules, select the expected value type and PDF
  text zone (inside/above/below the selected symbol), and SAVE RULES before
  downloading this kit. Rules apply only to the selected mapping scope.
  Example: TAG_NO <- itemTag, type Tag, location Above.
- Geometry approval and attribute approval are separate. A verified body
  replacement does not prove that its label belongs to an attribute.
  Existing ATTDEFs and editable ATTRIB references are reused. No missing field
  is invented and no nested/shared block definition is rewritten.
  Each populated field requires a confirmed page-specific EDE StableID and ONE
  exact matching PDF text in its configured symbol-relative zone. Conflicting
  tags, duplicate evidence, missing rules/definitions, field-coded labels,
  multiline attributes and unsafe geometry changes stay NEEDS_REVIEW.
- Arial Narrow (arialn.ttf) must be installed on this Windows workstation.
  P2DWG_ARIAL_NARROW_GLOBAL is variable-height. Final text keeps its imported height,
  insertion/alignment points, rotation, width factor and justification.
  Every editable TEXT/MTEXT and single-line ATTRIB in the page drawing is
  standardized automatically, including loose text and block attributes;
  PDF_* source layers and text geometry remain unchanged.
  MTEXT font controls change without stripping height/width/oblique overrides.
  No text is turned into outlines; outlined PDF lettering stays for review.
  Missing fonts or a conflicting existing style stop that page without saving;
  the batch text changes roll back instead of leaving mixed fonts.
- Remaining loose TEXT/MTEXT is reviewed AFTER block attributes: select one
  source item, classify Note/Tag/Heading, confirm final inclusion, choose its
  page-specific EDE identity and an approved TEXT/ANNOT/NOTE/TAG layer.
  A validated editable COPY is made; the original is NOT edited or deleted.
- Only successfully consumed source text moves to PDF_DONE_TEXT, OFF + LOCKED.
  Other PDF text remains visible. PIDTEXTLINK, PIDATTRRULE and PIDATTRSTATUS
  retain StableID, source/candidate/attribute locators, approved block ID, field
  rules, values and status. AUTOCAD_TEXT_MAP.log is a LOCAL sidecar; keep it.
  These links do not automatically import placement results into browser EDE.
- P2DWGROLLBACKREPLACEMENT also restores linked source text and removes only
  linked generated loose-text copies (and the linked block if applicable).
  P2DWGVALIDATEREOPEN checks text/attribute content, style, geometry and links.
  It rechecks tag conflicts and restores source text if validation fails.
- Safe sample: use an attributed approved block and a unique matching tag.
  Check Properties/Enhanced Attribute Editor: real BlockReference, expected
  fields, correct editable values, Arial Narrow, unchanged height/placement/
  rotation/justification, no new duplicate tag. Also check one loose editable,
  searchable TEXT/MTEXT item. SAVE -> CLOSE -> REOPEN, load this DOC helper and
  run P2DWGVALIDATEREOPEN; inspect styles, links and archived source again.
  Automated tests cannot certify native AutoCAD save/reopen behavior.

PRIVACY AND LIMITS
- The web page reads the PDF locally to count pages and places its bytes in
  this local ZIP under a generic filename. It does not upload the PDF to a
  server.
- Every PDF-imported entity in a generated page drawing receives PIDPAGE XData with the
  generic source alias and page number. PIDREVIEW XData records the review item
  ID, category, selected block, and whether an entity is a fallback or cloud.
- AUTOCAD_ENTITY_MAP.log is a local, pipe-delimited record of generic source
  aliases, pages, entity handles/types, and RAW/CANDIDATE/MATCHED/CONFIRMED/
  UNMATCHED/NEEDS_REVIEW states. It does not include source PDF filenames.
- AUTOCAD_GEOMETRY_SCAN.log records numeric per-entity geometry descriptors
  and bounds for all remaining live PDFIMPORT entities. Text contents, layer
  names, colors, and nearby labels are not used as identity evidence.
- AutoCAD imports the selected source PDF and writes native DWGs locally.
- The browser cannot confirm that AutoCAD opened, saved, or reopened a DWG.
- PDF text, raster content, and review markups may import differently. Inspect
  every output; scanned pages may not become editable vector geometry.
- Confidential-detail removal is manual. The runner asks for a page-by-page
  confirmation, but cannot detect hidden metadata or nested logos. Inspect the
  visible drawing and drawing properties before confirming.
- Automatic matching uses a local geometry signature, normalized primitive
  topology, fit/rotation checks, and a unique-best-match margin. PDF layer names
  and colors are not identity evidence. Only unique
  high-confidence matches are inserted as provisional native Block References.
  Unmatched, overlapping, unsupported, or ambiguous geometry stays visible.
  A confirmed block's approved target layer and ByLayer color/linetype/lineweight
  control its appearance. Source entities remain visible until the block and
  source archive checks pass; then only those matched source entities move to
  PDF_DONE_* and stay recoverable.
  Approved isolated DXFs are read directly and inserted into the output
  drawing as native Block References; source files are not opened or modified.
  If no approved compatible block is available, the source geometry is retained.
- Approved block layers are created or updated to their Legends color,
  lineweight, and linetype; block references and matched source objects use
  ByLayer properties. PDF_ source layer names and colors remain unchanged until
  a geometry match is confirmed. PDF layer names/colors are never used as
  symbol identity, and whole PDF layers are never renamed into approved layers.
  Project title-block layers are not changed. The batch log records each result.
  The supported-block stage writes a local geometry index for approved block
  definitions when an overview DXF was supplied during extraction. It scans
  imported PDF entities and emits normalized descriptors and conservative
  candidate groups. Automatic replacement requires a unique, high-confidence
  geometry match and successful fit, rotation, layer, and archive checks.
  Ambiguous or unmatched items remain visible for review. Text contents, PDF
  layer names, colors, and nearby labels are excluded from geometry identity.
  All editable PDFIMPORT TEXT/MTEXT receives Arial Narrow immediately after
  import, including loose text that has not been associated with a block.
  This font-only pass preserves content, height, location, rotation,
  justification, source layer, and MTEXT height/width/oblique overrides.
  Classification and association remain a separate review; unconfirmed text
  is not promoted, moved, or deleted. A failed item rolls back the whole
  page-level font pass and prevents that page from saving. Outlined letters
  are NOT editable text and are not repaired automatically.
   Other unselected PDF geometry remains in place on its preserved source layer.
    Each PDF page is aligned to the measured frame of the one shared
    title-block XREF using one uniform scale. The frame must match the fixed
    841 x 594 mm sheet and the imported page must preserve its aspect ratio.
    Equipment keeps its depicted proportions. Detected instrument, valve, and
    approved text-height dimensions are automatic cross-checks; no user
    calibration input is requested. The runner stops with SCALE_FAILED if the
    XREF frame or an identified reference cannot be validated.
   the next page.
  Drawings use metric insertion units and approved reviewed linetype patterns.
   Simple dash/gap patterns and text/shape-based SHX segments are preserved. A missing
  SHX font or unsupported pattern stops the run rather than dropping its marks
  or silently substituting Continuous.
  - After scale verification, 2D LINE, LWPOLYLINE, POLYLINE, and ARC entities
    on explicitly labeled ProcessLine source layers are mapped to the shared
    f_Pipe_Pri layer (Legends color 240) with entity properties set to ByLayer.
    Its target linetype is always CONTINUOUS, even if the PDF source was dashed.
    Coordinates are verified unchanged. Utility,
   electrical, capillary, instrument, inline, and generic PDF_Geometry layers
   are not relabeled; unmatched geometry stays visible for review.
   This does not create native Plant 3D intelligence or an automatic EDE row.
- An approved valve mapping must contain a reviewed block-local body outline.
  The runner creates a polygonal AutoCAD WIPEOUT from that outline, then brings
  the valve block in front of it. Missing/invalid outlines stop packaging or
  preserve the source geometry; no bounding-box mask is guessed.
- A same-category fallback stays provisional unless the reviewer explicitly
  confirms that it exactly matches the selected item. Even after confirmation,
  source geometry is retained until a later save/reopen verification. Outputs
  already on disk are never overwritten; use a new base name to create a new
  issue or trial.
- The runner does not automatically detect unmatched symbols. A person must
  identify each item, enter its category, and choose among approved mappings
  for that category. Retained geometry and cloud marks carry page and review
  XData for later manual replacement.
- MAPPING_PREFLIGHT records available compatible blocks and text styles.
  Zero compatible blocks requires an explicit raw-only test confirmation;
  default No stops before importing. A completed import is not a completed
  page: it must pass page-size calibration or the known-symbol reference
  calibration, then privacy and CAD reviews.
  Only SAVED with SCALE=VERIFIED records a final page output.
- Existing output files are never overwritten. The output-base-specific local
  progress journal records every page state. When rerunning with the same
  unchanged batch and output base, only pages with a confirmed COMPLETED state
  and an existing DWG are skipped; unfinished pages are resumed. Existing DWGs
  without a matching completion record require review instead of being assumed
  complete. Keep the extracted runner, PDFs, DWGs, and journal on the workstation.
- This helper uses AutoCAD for Windows. Native DWG generation is not performed
  by the web page itself.
`}function q2(a,r=[],s=[],o=[],l){if(a.length===0||a.some(C=>!Number.isInteger(C.pageCount)||C.pageCount<1||!["PFD","P&ID"].includes(C.discipline)||!(C.pdfBytes instanceof Uint8Array)||C.pdfBytes.length===0||C.pageSizesPoints!==void 0&&(C.pageSizesPoints.length!==C.pageCount||C.pageSizesPoints.some(x=>!Number.isFinite(x.width)||!Number.isFinite(x.height)||x.width<=0||x.height<=0))||typeof C.sourceHash!="string"||!/^[a-f0-9]{64}$/i.test(C.sourceHash)||C.pageDrawingNames!==void 0&&(C.pageDrawingNames.length!==C.pageCount||C.pageDrawingNames.some(x=>x!==null&&typeof x!="string"))||C.sourceId!==void 0&&!C.sourceId.trim()||C.sourceName!==void 0&&!C.sourceName.trim()))throw new Error("Every runner PDF needs readable bytes and a verified SHA-256 source hash.");const u=a.map((C,x)=>C.sourceId??`SOURCE_${String(x+1).padStart(2,"0")}`);if(new Set(u).size!==u.length)throw new Error("Each selected PDF must have a unique source ID before the runner can be prepared.");if(a.some(C=>(C.edeRecords??[]).some(x=>!/^[0-9A-F]{32}$/i.test(x.stableId)||typeof x.itemTag!="string"||!x.type.trim()||Object.entries(x.fields??{}).some(([j,N])=>!$i.includes(j)||typeof N!="string")||!Number.isInteger(x.pageNumber)||x.pageNumber<1||x.pageNumber>C.pageCount)))throw new Error("An EDE link in the AutoCAD runner is invalid. Reopen the EDE record and prepare a fresh runner.");if(a.some(C=>(C.conflictingTags??[]).some(x=>typeof x!="string")))throw new Error("The runner duplicate-tag registry is invalid.");const g=new Set(a.map(C=>C.titleBlockGroupId?.trim()??""));if(g.size>1)throw new Error("Prepare one AutoCAD runner per group so each batch uses only its own title block.");const f=[...g][0]??"";if(f){if(!l||l.groupId!==f)throw new Error("Upload a standalone DWG title block for the selected group before preparing its AutoCAD runner.");const C=new Set(a.map(j=>j.discipline));if(C.size!==1)throw new Error("Prepare separate PFD and P&ID runners so each workspace keeps its own shared title block.");if(l.workspaceType!==[...C][0])throw new Error(`The selected title block belongs to ${l.workspaceType}; choose the matching workspace title block.`);if(!(l.content instanceof Uint8Array)||!l.content.length)throw new Error("The selected group title block is not a valid AutoCAD DWG file.");const x=new TextDecoder().decode(l.content.subarray(0,6));if(!/^AC10\d{2}$/.test(x))throw new Error("The selected group title block is not a valid AutoCAD DWG file.");if(l.titleBlockPath!=="PROJECT_TITLE_BLOCK.dwg"||l.xrefName!=="P2DWG_PROJECT_TITLE_BLOCK"||!l.titleBlockId.trim()||!Number.isInteger(l.version)||l.version<1||!Number.isFinite(l.expectedSize.widthMm)||!Number.isFinite(l.expectedSize.heightMm)||l.expectedSize.widthMm<=0||l.expectedSize.heightMm<=0)throw new Error("The project title-block record is incomplete. Save the title block again in the selected workspace.");if(l.expectedSize.widthMm!==gn.width||l.expectedSize.heightMm!==gn.height)throw new Error("The project title block must use the fixed 841 x 594 mm sheet size.")}else if(l)throw new Error("A project title block can only be used with PDFs from the same selected group.");const m=a.map(C=>r.filter(x=>(x.discipline===C.discipline||x.discipline==="Shared")&&(x.projectId?x.projectId===C.projectId:!0))),y=[...new Map(m.flat().map(C=>[`${C.blockAssetId}|${C.blockName}|${C.fallbackCategory}`,C])).values()];for(const C of y)if(C.fallbackCategory.trim().toLowerCase()==="valve"){if(!C.wipeoutBoundary)throw new Error(`Valve "${C.blockName}" has no reviewed body mask outline. Re-review the valve in the Legends Library before preparing the AutoCAD runner.`);try{us(C.wipeoutBoundary.map(([x,j])=>`${x},${j}`).join(";"))}catch(x){throw new Error(`Valve "${C.blockName}" has an invalid reviewed body mask outline. ${x instanceof Error?x.message:"Re-review the valve mask."}`)}}const p=new Set(s.map(C=>C.id));if(y.some(C=>!p.has(C.blockAssetId)))throw new Error("An approved symbol refers to a missing locally extracted block drawing.");if(y.some(C=>!C.targetLayer.trim()||C.targetLayer.trim().toUpperCase()==="0"))throw new Error("Every approved block needs an approved non-zero target CAD layer before the AutoCAD runner can be prepared.");const b=new Map,v=new Map,E=new Map,_=new Map,A=[...new Set(y.map(C=>C.blockAssetId))];A.forEach((C,x)=>{const j=s.find(P=>P.id===C),N=`CAD_SYMBOLS/SYMBOL_${String(x+1).padStart(3,"0")}`;if(j.format==="DXF"){const P=oo(j.content).content,O=new tf(P).nativeAssetInfo();v.set(C,`${N}.dxf`),b.set(C,`${N}.dxf`),E.set(C,O.requiredShapeFonts),_.set(C,P)}else b.set(C,`${N}.dwg`),v.set(C,`${N}.dwg`),E.set(C,[])});const S=Rv(a),T={schemaVersion:1,runnerBuildVersion:fs,pdfs:a.map((C,x)=>({sourceId:C.sourceId??`SOURCE_${String(x+1).padStart(2,"0")}`,sourceFile:`SOURCE_${String(x+1).padStart(2,"0")}.pdf`,originalName:C.originalName??C.sourceName??`PDF ${x+1}`,originalAlias:C.sourceName??`PDF ${x+1}`,sha256:C.sourceHash.toLowerCase(),pageCount:C.pageCount,pageOutputs:S[x].map((j,N)=>({page:N+1,outputDwg:j,drawingName:C.pageDrawingNames?.[N]??null,namingStatus:C.pageDrawingNames?.[N]?"DETECTED_LABEL":"FALLBACK_REVIEW"}))}))},L=[{path:"RUN_BATCH.lsp",content:new Uint8Array},{path:"batch_manifest.json",content:new TextEncoder().encode(JSON.stringify(T,null,2))},{path:"VERIFY_BATCH.ps1",content:new TextEncoder().encode(P2())},...l?[{path:"PROJECT_TITLE_BLOCK.dwg",content:l.content},{path:"PROJECT_TITLE_BLOCK_SCOPE.txt",content:new TextEncoder().encode(D2(l))}]:[],...s.filter(C=>A.includes(C.id)).map(C=>({path:v.get(C.id),content:_.get(C.id)??C.content})),...y.length?[{path:"CAD_BLOCK_GEOMETRY_INDEX.json",content:new TextEncoder().encode(JSON.stringify({schemaVersion:1,localOnly:!0,note:"Descriptors are local geometry data, not validated match signatures. Missing or empty descriptors require re-importing the extraction ZIP with its overview DXF or reviewing unsupported geometry.",blocks:y.map(C=>{const x=s.find(O=>O.id===C.blockAssetId),j=x?.geometryDescriptor??null,P=!!(j?.primitives.length&&j.bounds)?"INDEXED":x?.geometryIndexError??(j?"EMPTY_OR_UNSUPPORTED":"OVERVIEW_DXF_REQUIRED");return{blockAssetId:C.blockAssetId,blockName:C.blockName,category:C.fallbackCategory,discipline:C.discipline,targetLayer:C.targetLayer,targetLayerRules:o.find(O=>O.category==="layer"&&O.name.trim().toLowerCase()===C.targetLayer.trim().toLowerCase())?.detail??null,projectScope:C.projectId?"project":"company",indexStatus:P,indexError:x?.geometryIndexError??null,geometry:j}})},null,2))}]:[],...a.flatMap((C,x)=>{const j=String(x+1).padStart(2,"0"),N=r.filter(G=>(G.discipline===C.discipline||G.discipline==="Shared")&&(G.projectId?G.projectId===C.projectId:!0)&&G.blockAssetId&&b.has(G.blockAssetId)).map(G=>{const ae=b.get(G.blockAssetId),ue=ae.split("/").at(-1)?.replace(/\.(?:dwg|dxf)$/i,"")??"APPROVED_SYMBOL",Ee=s.find(oe=>oe.id===G.blockAssetId)?.geometryDescriptor;return{...G,blockName:ue,sourcePath:ae,requiredShapeFonts:E.get(G.blockAssetId)??[],autoPlacementSignature:Ee?TA(Ee):null}}),P=o.filter(G=>(G.discipline===C.discipline||G.discipline==="Shared")&&(G.projectId?G.projectId===C.projectId:!0)),O=Qy(P,C.projectId,C.requireLegendsLibrary);if(C.requireLegendsLibrary){const G=["f_Pipe_Pri","f_Inst","f_gen_Text"].filter(ae=>!O.some(ue=>ue.category==="layer"&&ue.name.toUpperCase()===ae.toUpperCase()));if(G.length)throw new Error(`LEGENDS_LIBRARY_INCOMPLETE: required reviewed layers are missing: ${G.join(", ")}. No approximate layer defaults were substituted.`)}const te=N.find(G=>!O.some(ae=>ae.category==="layer"&&ae.name.toLowerCase()===G.targetLayer.toLowerCase()));if(te)throw new Error(`Approved CAD layer "${te.targetLayer}" is not included in this runner page's approved standards.`);return[{path:`DOC_${j}.lsp`,content:new TextEncoder().encode(L2(x+1,C.pageCount,N,O,C.edeRecords??[],ao(C.attributeRules??[]),C.conflictingTags??[],C.requireLegendsLibrary??!1))},{path:`SOURCE_${j}.pdf`,content:C.pdfBytes}]})];L.push({path:"CAD_STANDARDS_MANIFEST.json",content:new TextEncoder().encode(JSON.stringify({schemaVersion:1,localOnly:!0,fontPolicy:"ARIAL_NARROW",sheetSizeMm:gn,documents:a.map((C,x)=>{const j=Qy(o.filter(N=>(N.discipline===C.discipline||N.discipline==="Shared")&&(!N.projectId||N.projectId===C.projectId)),C.projectId,C.requireLegendsLibrary);return{documentNumber:x+1,discipline:C.discipline,policy:C.requireLegendsLibrary?"STRICT_LEGENDS_LIBRARY":"COMPATIBILITY_DEFAULTS",counts:Object.fromEntries(["layer","linetype","textStyle","dimensionStyle"].map(N=>[N,j.filter(P=>P.category===N).length])),standards:j}})},null,2))});const k=O2(a,L);return L[0].content=new TextEncoder().encode(k2(a,l,k)),L.push({path:"README_LOCAL_AUTOCAD.txt",content:new TextEncoder().encode(j2(a,!!l))}),L}function M2(a,r=[],s=[],o=[],l,u){return WS(q2(a,r,s,o,l),u)}const Iv={name:qp,category:"layer",detail:`color=${_v};lineweight=-3;linetype=CONTINUOUS`,discipline:"Shared"},$2=[Iv,{name:"f_Pipe_Inline",category:"layer",detail:"color=60;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Equip",category:"layer",detail:"color=80;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Equip_Int",category:"layer",detail:"color=74;lineweight=-3;linetype=HIDDEN2",discipline:"Shared"},{name:"f_gen_Text",category:"layer",detail:"color=50;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"ATT_HID",category:"layer",detail:"color=11;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Misc",category:"layer",detail:"color=9;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Inst",category:"layer",detail:"color=115;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Elec",category:"layer",detail:"color=115;lineweight=-3;linetype=HIDDEN2",discipline:"Shared"},{name:"f_Vendor",category:"layer",detail:"color=164;lineweight=-3;linetype=CENTER2",discipline:"Shared"},{name:"f_Batt_Lim",category:"layer",detail:"color=194;lineweight=-3;linetype=PHANTOM2",discipline:"Shared"},{name:"f_gen_Hatch",category:"layer",detail:"color=7;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"FIRE",category:"layer",detail:"color=22;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"F_FIRE_SAFETY",category:"layer",detail:"color=1;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"}],F2=[{name:"HIDDEN2",category:"linetype",detail:"description=Hidden (.5x);patternLength=4.7625;pattern=(3.175,-1.5875);patternFlags=(0,0)",discipline:"Shared"},{name:"CENTER2",category:"linetype",detail:"description=Center (.5x);patternLength=28.575;pattern=(19.05,-3.175,3.175,-3.175);patternFlags=(0,0,0,0)",discipline:"Shared"},{name:"PHANTOM2",category:"linetype",detail:"description=Phantom (.5x);patternLength=31.75;pattern=(15.875,-3.175,3.175,-3.175,3.175,-3.175);patternFlags=(0,0,0,0,0,0)",discipline:"Shared"}];function Zy(a){return`${a.category}:${a.name.trim().toUpperCase()}`}function Qy(a,r,s=!1){const o=s?[]:[...$2,...F2],l=new Map;for(const f of o)l.set(Zy(f),f);const u=new Map,g=f=>(f.projectId===r&&f.projectId?2:0)+(f.discipline==="Shared"?0:1);for(const f of a){if(f.projectId&&f.projectId!==r)continue;const m=Zy(f),y=u.get(m);if(y&&g(y)===g(f)&&y.detail!==f.detail)throw new Error(`Conflicting approved Legends ${f.category} records named "${f.name}". No arbitrary record was selected.`);(!y||g(f)>g(y))&&u.set(m,f)}for(const[f,m]of u)l.set(f,m);return[...l.values()].map(U2)}function U2(a){if(a.category!=="layer"||a.name.trim().toLowerCase()!==Iv.name.toLowerCase())return a;const r=a.detail.split(";").map(o=>o.trim()).filter(Boolean),s=r.findIndex(o=>/^linetype\s*=/i.test(o));return s>=0?r[s]="linetype=CONTINUOUS":r.push("linetype=CONTINUOUS"),{...a,detail:r.join(";")}}function Jy(a,r){const s=a.match(new RegExp(`(?:^|;)${r}=\\(([^)]*)\\)`,"i"));if(!s)return null;const o=s[1].trim();return!o||/^nil$/i.test(o)?[]:o.split(/[\s,]+/)}function B2(a,r){const s=a.match(new RegExp(`(?:^|;)${r}=(.*?)(?=;[A-Za-z][A-Za-z0-9_]*=|$)`,"i"));if(!s)return null;const o=[],l=/\(\s*(\d+)\s*\.\s*(?:"((?:\\.|[^"])*)"|([^\s)]+))\s*\)/g;let u;for(;(u=l.exec(s[1]))!==null;){const g=u[2]===void 0?u[3]:u[2].replaceAll('\\"','"').replaceAll("\\\\","\\");o.push({code:Number(u[1]),value:g})}return o}function eb(a,r){let s=0;for(const l of`${a.toUpperCase()}|${r?.toUpperCase()??""}`)s=s*31+l.charCodeAt(0)>>>0;return`P2DWG_${a.toUpperCase().replace(/[^A-Z0-9_-]/g,"_").slice(0,16)||"SHAPE"}_${s.toString(36).toUpperCase()}`}function Lv(a,r){const s=Jy(r,"pattern"),o=Jy(r,"patternFlags")??[];if(!s?.length||o.length>0&&o.length!==s.length)return null;const l=s.map(Number),u=o.map(Number);if(l.some(S=>!Number.isFinite(S))||l.every(S=>S===0)||l.reduce((S,T)=>S+Math.abs(T),0)<=0||u.some(S=>!Number.isInteger(S)))return null;const g=B2(r,"complexData"),f=new Map,m=/\(\s*"((?:\\.|[^"])*)"\s*\.\s*"((?:\\.|[^"])*)"\s*\)/g,y=r.match(/(?:^|;)shapeFonts=(.*)$/i);let p;if(y)for(;(p=m.exec(y[1]))!==null;)f.set(p[1].replaceAll('\\"','"').toUpperCase(),p[2].replaceAll('\\"','"'));const b=[];let v=0;for(let S=0;S<l.length;S+=1){const T=u[S]??0;let L=g?.findIndex((ce,we)=>we>=v&&ce.code===49)??-1;if(L<0||!g){if(T!==0)return null;b.push({length:l[S],flags:0,kind:"simple"});continue}const k=g[L];if(Math.abs(Number(k.value)-l[S])>1e-8)return null;const C=g[L+1];if(!C||C.code!==74)return null;const x=Number(C.value);if(!Number.isInteger(x)||x!==T)return null;if(v=L+2,x===0){b.push({length:l[S],flags:0,kind:"simple"});continue}if(!Number.isSafeInteger(x)||x<0)return null;const j=(x&2)===2,N=(x&4)===4;if(j===N)return null;const P=ce=>{for(;v<g.length&&g[v].code!==ce&&g[v].code!==49;)v+=1;if(v>=g.length||g[v].code!==ce)return null;const we=g[v].value;return v+=1,we},O=P(75),te=O===null?Number.NaN:Number(O),G=P(340),ae=Number(P(46)),ue=Number(P(50)),Ee=Number(P(44)),oe=Number(P(45)),F=j?P(9):null,K=G?f.get(G.toUpperCase()):void 0;if(!Number.isInteger(te)||N&&te<=0||j&&te!==0||!G||!K||![ae,ue,Ee,oe].every(Number.isFinite)||ae<=0||N&&!/^[a-z0-9_.-]+\.shx$/i.test(K)||j&&!/^[a-z0-9 _.-]+$/i.test(K))return null;if(j){if(!F?.trim())return null;b.push({length:l[S],flags:x,kind:"text",text:F,styleName:eb(a,K),fontFile:K,scale:ae,rotation:ue,offsetX:Ee,offsetY:oe})}else b.push({length:l[S],flags:x,kind:"shape",shapeNumber:te,styleName:eb(a,K),shapeFile:K,scale:ae,rotation:ue,offsetX:Ee,offsetY:oe})}const E=l.reduce((S,T)=>S+Math.abs(T),0),_=r.match(/(?:^|;)patternLength=([^;]+)/i)?.[1],A=_===void 0?E:Number(_);return!Number.isFinite(A)||A<=0||Math.abs(A-E)>Math.max(1e-7,E*1e-7)?null:{patternLength:A,segments:b}}function z2(a){const r=new Set(["CONTINUOUS","BYLAYER","BYBLOCK"]),s=new Map(a.filter(o=>o.category==="linetype").map(o=>[o.name.trim().toUpperCase(),o]));for(const o of a.filter(l=>l.category==="layer")){const l=o.detail.match(/(?:^|;)linetype=([^;]+)/i)?.[1]?.trim();if(!l||r.has(l.toUpperCase()))continue;const u=s.get(l.toUpperCase());if(!u||!Lv(u.name,u.detail))throw new Error(`Layer "${o.name}" requires linetype "${l}", but its complete supported definition is not approved. Review/re-extract that linetype first; the runner will not silently substitute Continuous.`)}}function et(a){return`"${a.replaceAll("\\","\\\\").replaceAll('"','\\"')}"`}function ec(a){if(!Number.isFinite(a))throw new Error("An approved block has a non-finite geometry signature. Re-index it before preparing the runner.");return Number(a.toFixed(8)).toString()}function Y2(a,r){return a===null||a.has(r)}function H2(a,r){return r===null?[...a]:a.filter(s=>r.has(s))}function V2(a,r,s){const o=new Set(a??r);return o.has(s)?o.delete(s):o.add(s),o}function X2(a,r,s){if(a===null)return null;const o=new Set(s),l=new Set([...a].filter(u=>o.has(u)));for(const u of s)r.has(u)||l.add(u);return l}const pa=(a,r,s="")=>a.find(o=>o.code===r)?.value.trim()??s,hi=a=>`"${a.replaceAll("\\","\\\\").replaceAll('"','\\"')}"`,np=a=>a.replaceAll("\\","/").split("/").at(-1)??a,Si=a=>{const r=Number(a);if(!a.trim()||!Number.isFinite(r))throw new Error("Legends DXF contains an invalid numeric table property.");return r},G2=a=>a>=40&&a<=99&&a!==70||a>=140&&a<=149||a>=170&&a<=179||a>=270&&a<=299||a>=370&&a<=389||a>=420&&a<=429||a>=440&&a<=459,W2=a=>a.code>=50&&a.code<=58?Si(a.value)*Math.PI/180:Si(a.value),tb=a=>`(${a.code} . ${W2(a)})`;function K2(a,r){const s=new tf(a),o=[...s.tables.values()].flatMap(f=>f.records),l=new Map(o.map(f=>[pa(f,pa(f,0)==="DIMSTYLE"?105:5).toUpperCase(),f])),u=[],g=(f,m,y)=>{u.push({category:f,name:m,detail:y,discipline:r.discipline,sourceId:r.id})};for(const f of s.tables.get("LAYER")?.records??[]){const m=pa(f,2);if(pa(f,420))throw new Error(`Legends layer "${m}" uses TrueColor; explicit ACI conversion approval is required instead of silently dropping its color.`);g("layer",m,s.layerDetails(m))}for(const f of s.tables.get("STYLE")?.records??[]){const m=pa(f,2);m&&g("textStyle",m,`font=${np(pa(f,3))};bigfont=${np(pa(f,4))};height=${pa(f,40,"0")};width=${pa(f,41,"1")};oblique=${Si(pa(f,50,"0"))*Math.PI/180}`)}for(const f of s.tables.get("LTYPE")?.records??[]){const m=f.filter(v=>v.code===49).map(v=>Si(v.value)),y=f.filter(v=>v.code===74).map(v=>Si(v.value)),p=f.filter(v=>[9,40,44,45,46,49,50,73,74,75,340].includes(v.code)).map(v=>[9,340].includes(v.code)?`(${v.code} . ${hi(v.value.trim())})`:tb(v)),b=f.filter(v=>v.code===340).map(v=>{const E=l.get(v.value.trim().toUpperCase());if(!E)throw new Error(`Legends linetype "${pa(f,2)}" has an unresolved complex-linetype style reference.`);return`(${hi(v.value.trim())} . ${hi(np(pa(E,3)))})`});g("linetype",pa(f,2),`description=${pa(f,3).replaceAll(";"," ")};patternLength=${pa(f,40,"0")};pattern=(${m.join(" ")});patternFlags=(${y.join(" ")});complexData=(${p.join(" ")});shapeFonts=(${b.join(" ")})`)}for(const f of s.tables.get("DIMSTYLE")?.records??[]){const m=[],y=[],p=[];let b=!1;for(const v of f){if(v.code===1001){b=!0;continue}if(!(b&&v.code>=1e3&&v.code<=1071)&&(b=!1,![-1,0,2,5,70,100,102,105,330].includes(v.code)))if(G2(v.code))m.push(tb(v));else if([3,4].includes(v.code))m.push(`(${v.code} . ${hi(v.value)})`);else if(v.code>=340&&v.code<=347){const E=l.get(v.value.trim().toUpperCase()),_=E?pa(E,2):"";_?y.push(`(${v.code} . ${hi(_)})`):p.push(v.code)}else p.push(v.code)}g("dimensionStyle",pa(f,2),`format=DXF_PROPERTIES_V1;recordComplete=1;dxfData=(${m.join(" ")});resources=(${y.join(" ")});unsupportedCodes=(${p.join(" ")})`)}return u}async function Z2(a,r,s,o,l){const u=o.filter(E=>E.category==="company-standard"&&E.format==="DXF"&&["Shared",s].includes(E.discipline)),g=u.filter(E=>E.standardsMaster),f=g.length?g:u.length===1?u:[],m=nv(f.length?{...a,companyItems:[]}:a,r,s).map(E=>{const _=A=>E.fields.find(S=>S.label===A)?.value.trim()??"";return{name:_("CAD name"),category:E.category,detail:_("Extracted details"),discipline:_("Source discipline"),libraryItemId:E.id,sourceId:_("Source drawing ID"),...E.projectId?{projectId:E.projectId}:{}}});if(!f.length){if(u.length>1)throw new Error("LEGENDS_SOURCE_REQUIRED: select one or more saved DXFs as global Legends masters once in the Legends Library. The selected standards will be combined for every matching project.");return OS(a,r,s),m}const y=new Map,p=E=>`${E.category}:${E.name.toUpperCase()}`,b=E=>E.discipline===s?1:0;for(const E of f){if(E.bytes>50*1024*1024)throw new Error(`The selected Legends DXF "${E.label}" exceeds the supported 50 MB table-reader limit.`);const _=K2(await l(E.id),E);for(const A of _){const S=p(A),T=y.get(S);if(T){const k=T.detail!==A.detail?[...new Set([...T.conflictSourceIds??[],...T.sourceId?[T.sourceId]:[],E.id])]:T.conflictSourceIds,C=b(A)>=b(T)?A:T;y.set(S,{...C,...k?.length?{conflictSourceIds:k}:{}})}else y.set(S,A)}}const v=new Map(y);for(const E of m)r&&E.projectId===r&&v.set(p(E),E);return[...v.values()]}function Q2(a,r,s=""){const o=a.filter(y=>y.reviewStatus==="reviewed"&&y.sourceKind==="extracted-dwg"&&(y.scope!=="project"||!!(s&&y.projectId===s))),l=(y,p)=>y.fields.find(b=>b.label===p)?.value?.trim()??"",u=o.filter(y=>[r,"Shared"].includes(l(y,"Source discipline"))),g=u.filter(y=>y.category==="layer"&&l(y,"CAD name")&&l(y,"CAD name").toUpperCase()!=="0"),f=new Set(g.map(y=>l(y,"CAD name").toLowerCase()));return{symbols:u.filter(y=>y.category==="symbol"&&["Source drawing ID","Block asset ID","Block name","Fallback category"].every(p=>l(y,p))&&f.has(l(y,"Target CAD layer").toLowerCase())).length,layers:g.length,textStyles:u.filter(y=>y.category==="textStyle").length,otherDisciplineSymbols:o.filter(y=>y.category==="symbol"&&["PFD","P&ID"].includes(l(y,"Source discipline"))&&l(y,"Source discipline")!==r).length}}const Mp=1024*1024,J2=500*Mp;function kr(a){return a<1024?`${a} B`:a<Mp?`${(a/1024).toFixed(1)} KB`:`${(a/Mp).toFixed(1)} MB`}function eD(a){const r=a.type.split(";",1)[0].trim().toLowerCase(),s=a.name.trim().toLowerCase().endsWith(".pdf");return r==="application/pdf"||s}async function tD(a){const[r,s]=await Promise.all([mn(()=>import("./pdf-TYrZqVzP.js"),[]),mn(()=>import("./pdf.worker.min-_6FNnbPK.js"),[])]);r.GlobalWorkerOptions.workerSrc=s.default;const o=r.getDocument({data:new Uint8Array(a.slice(0))});try{return(await o.promise).numPages}finally{await o.destroy().catch(()=>{})}}async function aD(a,r){const[s,o]=await Promise.all([mn(()=>import("./pdf-TYrZqVzP.js"),[]),mn(()=>import("./pdf.worker.min-_6FNnbPK.js"),[])]);s.GlobalWorkerOptions.workerSrc=o.default;const u=await s.getDocument({data:new Uint8Array(a.slice(0))}).promise;try{const g=[],f=[];for(let m=1;m<=u.numPages;m+=1){r?.(m,u.numPages);const y=await u.getPage(m),p=y.getViewport({scale:1});g.push({width:p.width,height:p.height});const b=await y.getTextContent(),v=[];for(const E of b.items)"str"in E&&v.push({text:E.str,x:E.transform[4],y:E.transform[5],width:E.width,height:E.height||Math.hypot(E.transform[2],E.transform[3])});f.push(o2(v)),y.cleanup()}return{pageSizes:g,pageDrawingNames:f}}finally{await u.destroy().catch(()=>{})}}function nD({discipline:a,groups:r,selectedClientId:s,selectedClientLabel:o,onSelectClient:l,onCreateClientFolder:u}){const[g,f]=q.useState([]),[m,y]=q.useState(null),[p,b]=q.useState(!0),[v,E]=q.useState(""),[_,A]=q.useState(0),[S,T]=q.useState([]),[L,k]=q.useState(null),[C,x]=q.useState(null),[j,N]=q.useState(null),[P,O]=q.useState(null),[te,G]=q.useState(0),[ae,ue]=q.useState(1),[Ee,oe]=q.useState(null),[F,K]=q.useState(""),[ce,we]=q.useState(""),[M,ee]=q.useState([]),[z,V]=q.useState(0),[ie,ge]=q.useState(""),[be,Ue]=q.useState(null),[Re,ut]=q.useState(null),[tt,bt]=q.useState(!1),[Ze,qt]=q.useState(!1),[Gt,U]=q.useState(""),[fe,me]=q.useState(!1),[Y,he]=q.useState({technology:"",project:"",client:""}),[Ae,ve]=q.useState(!1),[Oe,qe]=q.useState(""),[Pe,Me]=q.useState(null),[vt,xe]=q.useState(!1),[nt,Qe]=q.useState(""),[Jt,Ta]=q.useState("1"),ea=q.useRef([]),Nt=q.useRef(null),Ut=q.useRef(null),ya=q.useRef(null),Lt=q.useRef(null),Fe=q.useRef(!0),qa=q.useRef(!1),Ka=q.useRef(0),ta=q.useRef(new Set),kt=q.useRef(a);kt.current=a;const _a=typeof globalThis.crypto?.subtle<"u",Ct=q.useMemo(()=>Bb(r),[r]),xt=q.useMemo(()=>{const R=new Set(H2(g.map(ne=>ne.id),m));return g.filter(ne=>R.has(ne.id))},[m,g]),Ma=q.useMemo(()=>JSON.stringify({discipline:a,mappingProjectId:F,titleBlockGroupId:ce,titleBlockId:Re?.titleBlockId??null,titleBlockVersion:Re?.version??null,sourceRevision:te,sources:xt.map(R=>[R.id,R.hash,R.alias,R.originalName])}),[a,F,ce,Re?.titleBlockId,Re?.version,xt,te]);q.useEffect(()=>{!Pe||Pe.inputSignature===Ma||(Me(null),qe("Runner inputs changed. Prepare a new ZIP before downloading the current selection."))},[Pe,Ma]),q.useEffect(()=>()=>{Pe&&URL.revokeObjectURL(Pe.url)},[Pe]);const Aa=Pe?.inputSignature===Ma?Pe:null;q.useEffect(()=>{!Aa||Lt.current===Aa.url||(Lt.current=Aa.url,Ut.current?.click(),qe(`Runner ZIP download started: ${Aa.filename} (${kr(Aa.bytes)}). Check your browser’s Downloads list.`))},[Aa]);const je=()=>y(null),vn=()=>y(new Set),aa=R=>{y(ne=>V2(ne,g.map(pe=>pe.id),R))},Rt=R=>{R.preventDefault();try{u(Y),me(!1),he({technology:"",project:"",client:""}),qe(`${a} client folder created and selected. Upload its title block DWG below.`)}catch(ne){qe(ne instanceof Error?ne.message:"The client folder could not be created.")}};q.useEffect(()=>{if(we(s),!s){K("");return}try{const R=_n();K(R.projects[s]?s:"")}catch{K("")}},[s]);const Be=q.useCallback((R,ne)=>{if(!Fe.current)return;Ka.current+=1;const pe=Ka.current;T(ye=>[...ye.slice(-5),{id:pe,kind:R,text:ne}])},[]);q.useEffect(()=>{const R=()=>{try{const ne=_n(),pe=s&&ne.projects[s]?[s]:[];ee(pe.map((ye,Se)=>({id:ye,label:Ct.find(Ne=>Ne.id===ye)?.label??`Project ${String(Se+1).padStart(2,"0")}`}))),Ue(Q2([...ne.companyItems,...F?ne.projects[F]?.items??[]:[]],a,F)),ge(new Date().toLocaleTimeString())}catch(ne){Ue(null),Be("error",ne instanceof Error?ne.message:"The approved CAD library could not be loaded.")}};return R(),window.addEventListener("focus",R),window.addEventListener("storage",R),window.addEventListener(Ni,R),()=>{window.removeEventListener("focus",R),window.removeEventListener("storage",R),window.removeEventListener(Ni,R)}},[Be,Ct,a,F,z,s]),q.useEffect(()=>{let R=!0;return ut(null),U(""),ce?(bt(!0),Dy(ce,a).then(ne=>{R&&ut(ne)}).catch(ne=>{R&&U(ne instanceof Error?ne.message:"The local project title block could not be read.")}).finally(()=>{R&&bt(!1)}),()=>{R=!1}):(bt(!1),()=>{R=!1})},[a,ce]),q.useEffect(()=>{ce&&!Ct.some(R=>R.id===ce)&&(we(""),ut(null),U(""))},[Ct,ce]);const st=q.useCallback(async()=>{try{const[R,ne]=await Promise.all([pc(a),LA()]);if(!Fe.current||kt.current!==a)return;const pe=R.map(Se=>Se.id),ye=ta.current;y(Se=>X2(Se,ye,pe)),ta.current=new Set(pe),f(R),A(ne),E("")}catch(R){Fe.current&&E(R instanceof Error?R.message:"Saved PDFs could not be loaded.")}finally{Fe.current&&b(!1)}},[a]),sn=async(R,ne,pe,ye)=>{await Zl(R.id,{analysisStatus:"extracting",analysisPagesDone:0,analysisRecordCount:0,analysisMessage:"",autocadStatus:"not-connected"}),Fe.current&&await st();let Se;try{Se=await GA(ne,ye,pe)}catch(Et){throw pe()?Et:new Qt("cancelled","EDE extraction paused.")}if(!pe())throw new Qt("cancelled","EDE extraction paused.");await PA(R.id,Se.pageText);const Ne=XA(Se.pageText),Ge=a2(a==="PFD"?"pfd":"pid",{id:R.id,alias:R.alias},[...Se.candidates,...Ne]);Fe.current&&G(Et=>Et+1);const ot=Se.pageText.some(Et=>Et.searchableText.trim()||Et.ocrTiles.some(la=>la.trim())),Bt=Ge.recordCount||ot?"needs-review":"no-tags";return await Zl(R.id,{analysisStatus:Bt,analysisPagesDone:Se.pages,analysisRecordCount:Ge.recordCount,analysisMessage:Se.ocrPages?`Page text and OCR from ${Se.ocrPages} page(s) are saved locally. ${Se.candidates.length} tag candidate(s) and ${Ne.length} note(s) need review.`:`Page text is saved locally. ${Se.candidates.length} tag candidate(s) and ${Ne.length} note(s) need review.`,autocadStatus:"not-connected"}),{...Ge,tagCount:Se.candidates.length,noteCount:Ne.length}};q.useEffect(()=>{Fe.current=!0,b(!0),N(null),ue(1),st();const R=()=>{st()};return window.addEventListener("focus",R),()=>{window.removeEventListener("focus",R),Fe.current=!1,ea.current.forEach(ne=>{ne.cancelled=!0}),ea.current=[]}},[st]),q.useEffect(()=>{if(qa.current)return;const R=new URLSearchParams(window.location.search).get("pdf"),ne=g.find(Se=>Se.id===R);if(!ne)return;const pe=new URLSearchParams(window.location.search).get("record");pe&&O(pe),qa.current=!0,N(ne.id);const ye=Number(new URLSearchParams(window.location.search).get("page"));ue(Number.isInteger(ye)&&ye>=1&&ye<=ne.pageCount?ye:1),window.setTimeout(()=>document.querySelector('[data-testid="panel-source-page"]')?.scrollIntoView({behavior:"smooth",block:"center"}),100)},[g]);const $a=async(R,ne,pe)=>{const ye=a,Se=()=>!R.cancelled&&Fe.current&&kt.current===ye;R.state="working";try{if(R.file.size>kp)throw new Qt("too-large","A PDF is larger than 100 MB and was skipped.");const Ne=await R.file.arrayBuffer();if(!Se())return;let Ge;try{Ge=await tD(Ne)}catch(Et){const la=Et?.name;throw la==="PasswordException"?new Error("A PDF is password-protected. Remove the password and add it again."):la==="InvalidPDFException"||la==="FormatError"?new Error("A file is not a valid PDF, or it is damaged."):new Error("A PDF could not be read. It may be damaged.")}if(!Se())return;if(Ge<1)throw new Error("A PDF has no pages.");let ot;try{ot=await Hy(Ne)}catch{throw new Error("Duplicate check is not supported in this browser, so the PDF was not saved.")}if(!Se())return;const Bt=await kA({discipline:ye,bytes:Ne,pageCount:Ge,hash:ot,originalName:R.file.name},Se);ne.pagesDone+=Ge,Fe.current&&(k({total:pe,done:ne.done,pagesDone:ne.pagesDone,active:1,phase:"extracting",currentAlias:Bt.alias,pageNow:0,pageTotal:Ge}),await st());try{const Et=await sn(Bt,Ne,Se,(la,$n)=>{Fe.current&&k(zt=>zt&&{...zt,phase:"extracting",currentAlias:Bt.alias,pageNow:la,pageTotal:$n})});Se()&&Be("info",`${Bt.alias}: ${Et.tagCount} tag candidate(s) and ${Et.noteCount} PDF note(s) were added to EDE for review. Full page text is saved locally; AutoCAD is not connected.`)}catch(Et){const la=Et instanceof Qt&&Et.code==="cancelled",$n=la?"Extraction paused. Resume it from this saved PDF.":Vy(Et);await Zl(Bt.id,{analysisStatus:la?"paused":"failed",analysisMessage:$n}).catch(()=>{}),!la&&Se()&&Be("error",`${Bt.alias}: ${$n}`)}R.state="done",Fe.current&&await st()}catch(Ne){R.state="failed",!(Ne instanceof Qt&&Ne.code==="cancelled")&&Se()&&Be("error",Ne instanceof Error?Ne.message:"A PDF could not be added.")}finally{ne.done+=1,Fe.current&&k(Ne=>Ne&&{...Ne,total:pe,done:ne.done,pagesDone:ne.pagesDone,active:0})}},En=R=>{if(L||p||v||!R.length)return;const ne=R.filter(eD);if(ne.length<R.length&&Be("error",`${R.length-ne.length} file(s) skipped. Choose PDF files only.`),!ne.length)return;const pe=ne.map(Ge=>({id:++Ka.current,file:Ge,cancelled:!1,state:"queued"}));ea.current=[...ea.current,...pe];const ye={done:0,pagesDone:0};k({total:pe.length,done:0,pagesDone:0,active:0,phase:"checking"});let Se=0;(async()=>{for(;Se<pe.length&&Fe.current;){const Ge=pe[Se++];if(Ge.cancelled){ye.done+=1;continue}await $a(Ge,ye,pe.length)}})().then(()=>{if(ea.current=ea.current.filter(ot=>!pe.includes(ot)),!Fe.current)return;const Ge=pe.filter(ot=>ot.state==="done").length;Ge&&Be("info",`${Ge} PDF(s) saved on this device. Check each PDF's EDE status below; AutoCAD is not connected.`),k(null)})},jn=async R=>{if(!(L||C)){x(R.id),k({total:1,done:0,pagesDone:0,active:1,phase:"extracting",currentAlias:R.alias,pageNow:0,pageTotal:R.pageCount});try{const ne=await pi(R.id),pe=await sn(R,ne,()=>Fe.current,(ye,Se)=>{Fe.current&&k(Ne=>Ne&&{...Ne,phase:"extracting",pageNow:ye,pageTotal:Se})});Be("info",`${R.alias}: ${pe.tagCount} tag candidate(s) and ${pe.noteCount} PDF note(s) were added to EDE for review. Full page text is saved locally; AutoCAD is not connected.`)}catch(ne){const pe=Vy(ne);await Zl(R.id,{analysisStatus:"failed",analysisMessage:pe}).catch(()=>{}),Be("error",`${R.alias}: ${pe}`)}finally{k(null),x(null),await st()}}},Ia=()=>{ea.current.forEach(R=>{R.state!=="done"&&(R.cancelled=!0)}),Be("info","Remaining imports were cancelled. Finished files stay saved.")},qn=async R=>{oe(null);try{await af([R]),j===R&&N(null),await st()}catch{Be("error","The PDF could not be deleted from local storage.")}},$r=async()=>{oe(null),ea.current.forEach(R=>{R.cancelled=!0});try{await OA(a),N(null),await st()}catch{Be("error","Saved PDFs could not be cleared.")}},wn=async R=>{try{const ne=await pi(R.id),pe=URL.createObjectURL(new Blob([ne],{type:"application/pdf"})),ye=document.createElement("a");ye.href=pe,ye.download=`original-source-${a==="PFD"?"pfd":"pid"}-pdf-${R.aliasNumber}.pdf`,document.body.appendChild(ye),ye.click(),ye.remove(),setTimeout(()=>URL.revokeObjectURL(pe),4e3)}catch{Be("error","The original PDF could not be read for download.")}},on=async R=>{if(!(!R||!ce)){if(R.size>sv){U("The project title block is larger than the 100 MB local upload limit."),Nt.current&&(Nt.current.value="");return}if(Re&&!window.confirm("Replace the saved title block for this project in this browser? The previous local file will be replaced.")){Nt.current&&(Nt.current.value="");return}qt(!0),U("");try{await aT(ce,a,R.name,new Uint8Array(await R.arrayBuffer())),ut(await Dy(ce,a)),U("Title block saved for this group in this browser.")}catch(ne){U(ne instanceof Error?ne.message:"The project title block could not be saved locally.")}finally{qt(!1),Nt.current&&(Nt.current.value="")}}},Mn=async()=>{if(!(!ce||!Re)&&window.confirm("Remove this client folder title block from this browser? Existing generated DWGs are not changed.")){U("");try{await nT(ce,a),ut(null),U("Group title block removed from this browser.")}catch(R){U(R instanceof Error?R.message:"The project title block could not be removed.")}}},ln=async()=>{if(!xt.length){qe("Select at least one PDF to include in the AutoCAD runner.");return}if(!ce){qe("Choose the project folder and its saved title block. Every drawing page needs the shared title-block XREF for automatic scaling.");return}if(L!==null||Ae||Ze||p||v)return;ve(!0),Me(null);const R=async ne=>{Fe.current&&(qe(ne),await new Promise(pe=>window.setTimeout(pe,0)))};try{await R("Checking selected PDFs and project title block…");const ne=xt.reduce((De,_e)=>De+_e.size,0);await R("Reading the saved project title block…");const pe=ce?await tT(ce,a):null;if(!pe)throw new Error("Upload a standalone DWG title block for the selected client folder before preparing its AutoCAD runner.");if(ne+(pe?.bytes??0)>J2)throw new Error("The saved source PDFs and client title block exceed the 500 MB limit for this local AutoCAD runner package.");await R("Loading approved Legends and project mappings…");const ye=_n();if(F&&!ye.projects[F])throw new Error("That project library is no longer available. Select a current project mapping or use Legends Library only.");const Ge=[...ye.companyItems,...F?ye.projects[F]?.items??[]:[]].filter(De=>De.category==="symbol"&&De.reviewStatus==="reviewed"&&De.sourceKind==="extracted-dwg"&&[a,"Shared"].includes(De.fields.find(_e=>_e.label==="Source discipline")?.value?.trim()??"")).flatMap(De=>{const _e=dn=>De.fields.find(Fn=>Fn.label===dn)?.value?.trim()??"",Yt=_e("Source drawing ID"),pt=_e("Block asset ID"),Tt=_e("Block name"),va=_e("Fallback category"),xn=_e("Target CAD layer"),Ea=_e("Source discipline");if(!Yt||!pt||!Tt||!va||Ea!=="PFD"&&Ea!=="P&ID"&&Ea!=="Shared")return[];if(!xn||xn.toUpperCase()==="0")throw new Error(`Approved block "${Tt}" has no valid target CAD layer. Re-review it and select an approved non-zero layer.`);let cn;if(va.toLowerCase()==="valve"){const dn=_e("Wipeout mask boundary");try{cn=us(dn)}catch(Fn){throw new Error(`Approved valve "${Tt}" has no valid reviewed body mask. Re-review the valve outline before preparing the AutoCAD runner. ${Fn instanceof Error?Fn.message:""}`)}}return[{sourceId:Yt,blockAssetId:pt,blockName:Tt,fallbackCategory:va,targetLayer:xn,discipline:Ea,...cn?{wipeoutBoundary:cn}:{},...De.scope==="project"&&De.projectId?{projectId:De.projectId}:{}}]});await R("Checking the approved Legends layer, text, and linetype standards…");const ot=await Z2(ye,F||void 0,a,await dc(),no),Bt=[...new Set(Ge.map(De=>De.blockAssetId))],Et=[];for(const[De,_e]of Bt.entries()){await R(`Loading approved CAD block ${De+1} of ${Bt.length}…`);const[Yt,pt]=await Promise.all([iv(_e),ov(_e)]);Et.push({id:_e,content:Yt,format:pt.format??"DWG",...pt.geometryDescriptor?{geometryDescriptor:pt.geometryDescriptor}:{}})}const la=new Map(Et.map(De=>[De.id,De])),$n=new Map((await dc()).map(De=>[De.id,De])),zt=new Map;for(const De of Ge){const _e=la.get(De.blockAssetId)?.geometryDescriptor;if(_e?.primitives.length&&_e.bounds)continue;const Yt=zt.get(De.sourceId)??[];Yt.push(De),zt.set(De.sourceId,Yt)}const ms=[];for(const[De,_e]of zt){await R("Checking approved block geometry against its local source drawing…");const Yt=$n.get(De),pt=_e.map(Tt=>la.get(Tt.blockAssetId)).filter(Tt=>!!Tt);if(!Yt||Yt.format!=="DXF"){for(const Tt of pt)Tt.geometryIndexError=Yt?"SOURCE_DWG_REQUIRES_OVERVIEW_DXF":"SOURCE_NOT_AVAILABLE";continue}try{const Tt=await no(De);if(Tt.byteLength>50*1024*1024){for(const Ea of pt)Ea.geometryIndexError="SOURCE_DXF_TOO_LARGE";continue}const va=new TextDecoder("windows-1252").decode(Tt),xn=uc(va,[...new Set(_e.map(Ea=>Ea.blockName))]);for(const Ea of _e){const cn=la.get(Ea.blockAssetId);if(!cn)continue;const dn=xn.get(Ea.blockName)?.geometryDescriptor;if(!dn||!dn.primitives.length||!dn.bounds){cn.geometryIndexError="BLOCK_NOT_FOUND_OR_UNSUPPORTED";continue}cn.geometryDescriptor=dn,ms.push({id:cn.id,sourceId:De,blockName:Ea.blockName,content:cn.content,geometryDescriptor:dn})}}catch{for(const Tt of pt)Tt.geometryIndexError="SOURCE_DXF_UNREADABLE"}}ms.length&&(await R("Saving verified block geometry locally…"),await Ap(ms));const co=new Map;await R("Linking reviewed EDE records to the selected PDFs…");const Ur=Ii(a==="PFD"?"pfd":"pid"),Ui=DS(Ur.flatMap(De=>De.rows.map(_e=>({stableId:_e.id,itemTag:_e.itemTag})))),ys=CS(a,F||void 0);for(const De of Ur)for(const _e of De.rows){if(!_e.sourcePdfId)continue;const Yt=new Set([Number(_e.sourcePage),...(_e.sourceLocations??[]).map(pt=>pt.pageNumber)].filter(pt=>Number.isInteger(pt)&&pt>0));for(const pt of Yt){const Tt=co.get(_e.sourcePdfId)??[];Tt.some(va=>va.stableId===_e.id&&va.pageNumber===pt)||(Tt.push({stableId:_e.id,itemTag:_e.itemTag,type:_e.type,pageNumber:pt,fields:Object.fromEntries($i.map(va=>[va,_e[va]]))}),co.set(_e.sourcePdfId,Tt))}}const Bi=[];for(const[De,_e]of xt.entries()){await R(`Reading PDF ${De+1} of ${xt.length}: ${_e.alias}…`);const Yt=await pi(_e.id),pt=await Hy(Yt);if(pt.toLowerCase()!==_e.hash.toLowerCase())throw new Error(`${_e.alias} changed in local storage. Re-upload it before creating the AutoCAD runner.`);const Tt=await aD(Yt,(va,xn)=>{Fe.current&&qe(`Reading ${_e.alias} · page ${va} of ${xn} · checking sheet size and drawing number…`)});Bi.push({pageCount:_e.pageCount,pageSizesPoints:Tt.pageSizes,pageDrawingNames:Tt.pageDrawingNames,pdfBytes:new Uint8Array(Yt),sourceHash:pt,sourceId:_e.id,sourceName:_e.alias,originalName:_e.originalName??_e.alias,discipline:a,edeRecords:co.get(_e.id)??[],attributeRules:ys,conflictingTags:Ui,requireLegendsLibrary:!0,...F?{projectId:F}:{},...ce?{titleBlockGroupId:ce}:{}})}await R("Building the runner and packaging PDFs in the background…");const ba=await M2(Bi,Ge,Et,ot,pe?{groupId:pe.projectId,workspaceType:pe.workspaceType,titleBlockId:pe.titleBlockId,titleBlockPath:pe.titleBlockPath,xrefName:pe.xrefName,expectedSize:pe.expectedSize,version:pe.version,content:pe.content}:void 0,De=>{Fe.current&&qe(`Packaging runner ZIP · file ${De.fileIndex} of ${De.fileCount} · ${De.path} · ${kr(De.processedBytes)} of ${kr(De.fileBytes)}`)}),uo=URL.createObjectURL(ba),po=xt.reduce((De,_e)=>De+_e.pageCount,0),bs=ot.filter(De=>De.conflictSourceIds?.length).length;Me({url:uo,blob:ba,filename:i2,version:fs,bytes:ba.size,sourceCount:xt.length,pageCount:po,inputSignature:Ma}),qe(`Runner ${fs} is being downloaded. It contains ${xt.length} selected PDF(s) and can create ${po} separate DWG file(s). DWG filenames use detected Drawing No/Title labels. Missing or ambiguous labels use unique fallback names; check pageOutputs in batch_manifest.json. Duplicate names receive a page suffix. ${Ge.filter(De=>(De.discipline===a||De.discipline==="Shared")&&(!De.projectId||De.projectId===F)).length} reviewed symbol mapping(s) and ${ot.length} approved-source Legends layer/text/linetype/dimension standard(s) are included; exact records are in CAD_STANDARDS_MANIFEST.json. No generic layer defaults were substituted.`+(bs?` ${bs} duplicate standard definition(s) were merged consistently: discipline-specific sources override Shared, and same-scope conflicts use the later saved source. See conflictSourceIds in CAD_STANDARDS_MANIFEST.json.`:"")+" Each page is uniformly calibrated to the shared title-block XREF frame; approved symbol/text checks run automatically and no calibration input is requested."+(pe?" The selected client title block is included for 1:1 XREF attachment; keep its output companion DWG beside the generated pages.":""))}catch(ne){qe(ne instanceof Error?ne.message:"The AutoCAD runner could not be prepared. Try a smaller PDF batch."),window.setTimeout(()=>ya.current?.scrollIntoView({behavior:"smooth",block:"center"}),0)}finally{ve(!1)}},St=async R=>{const ne=Number(Jt);if(!Number.isFinite(ne)||ne<=0){Qe("Enter a scale multiplier greater than zero.");return}xe(!0),Qe("Reading PDF vector geometry…");try{const{buildPdfDxfPackage:pe}=await mn(async()=>{const{buildPdfDxfPackage:ot}=await import("./pdf-dxf-export-D9koOBye.js");return{buildPdfDxfPackage:ot}},[]),ye=await pe((R?[R]:g).map(ot=>({aliasNumber:ot.aliasNumber,bytes:()=>pi(ot.id)})),ne,(ot,Bt,Et)=>{Fe.current&&Qe(`Creating DXF: PDF ${ot} · page ${Bt} of ${Et}…`)},()=>Fe.current&&kt.current===a);if(!Fe.current||kt.current!==a)return;const Se=URL.createObjectURL(ye.blob),Ne=document.createElement("a");Ne.href=Se,Ne.download="pdf-dxf-pages.zip",document.body.append(Ne),Ne.click(),Ne.remove(),window.setTimeout(()=>URL.revokeObjectURL(Se),1e3);const Ge=ye.reports.length-ye.exported;Qe(`${ye.exported} DXF page(s) created${Ge?`; ${Ge} page(s) skipped—read the report`:""}. Raw vector output—not a verified exact PDF match. Compare each page with its source; library replacement and engineering scale are not verified.`)}catch(pe){Fe.current&&Qe(pe instanceof Error?pe.message:"DXF export failed; no CAD output was confirmed.")}finally{Fe.current&&xe(!1)}},ia=q.useMemo(()=>g.find(R=>R.id===j)??null,[g,j]),Fr=q.useMemo(()=>{if(!j||!P)return[];try{const pe=Ii(a==="PFD"?"pfd":"pid").find(ye=>ye.sourcePdfId===j)?.rows.find(ye=>ye.id===P);return(pe?.sourceLocations??[]).filter(ye=>ye.pageNumber===ae).map(ye=>({id:pe.id,label:pe.itemTag,location:ye}))}catch{return[]}},[a,ae,j,te,P]),Fa=g.reduce((R,ne)=>R+ne.pageCount,0),_t=L!==null,I=Math.min(100,_/Pp*100),Z=v?"The saved PDF list could not be loaded. Resolve the storage warning before preparing the runner.":p?"Wait for the saved PDF list to finish loading.":_t?"Finish the current PDF operation before preparing the runner.":tt?"Loading the selected project title block…":Ze?"Wait for the project title block to finish saving.":xt.length?ce?Re?null:"Upload and save a standalone DWG title block for the selected project/client folder.":"Select the project/client folder that owns the saved title block.":"Select at least one PDF in “Choose PDFs for AutoCAD” using its Process checkbox (not the delete checkbox).";return c.jsxs("section",{className:"pdf-workflow","aria-labelledby":"pdf-workflow-title","data-testid":"panel-pdf-workflow",children:[c.jsxs("div",{className:"pdf-panel-heading",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"pdf-kicker",children:["PDF INPUT · LOCAL SOURCE FILES · ",a]}),c.jsx("h2",{id:"pdf-workflow-title",children:"Source PDF files"}),c.jsxs("p",{children:["Add PDFs for this ",a," workspace. They stay in this browser and appear as PDF 1, PDF 2, and so on."]})]}),c.jsxs("div",{className:"pdf-actions",children:[c.jsxs("label",{className:"btn primary pdf-add-control","data-testid":"label-add-pdfs",children:[c.jsx(Bm,{size:15})," Add PDFs",c.jsx("input",{type:"file",accept:"application/pdf,.pdf",multiple:!0,"aria-label":"Add PDF files",disabled:_t||p||!!v||!_a,onChange:R=>{En(Array.from(R.currentTarget.files??[])),R.currentTarget.value=""},"data-testid":"input-add-pdfs"})]}),c.jsxs("button",{className:"btn subtle",type:"button",onClick:()=>oe({type:"all"}),disabled:!g.length,"aria-label":"Clear all saved PDFs","data-testid":"button-clear-pdfs",children:[c.jsx(is,{size:14})," Clear all"]})]})]}),c.jsxs("div",{className:"pdf-trust-note","data-testid":"text-pdf-local-only",children:[c.jsx(ir,{size:15}),c.jsxs("div",{className:"pdf-trust-copy",children:[c.jsxs("span",{children:[c.jsx("strong",{children:"Saved on this device only."})," PDFs are not uploaded, backed up, or synced. Clearing browser data removes them.",!_a&&" New PDFs cannot be added in this browser because duplicate checking needs a secure connection."]}),c.jsxs("details",{className:"pdf-privacy-details",children:[c.jsx("summary",{children:"Privacy and scanned PDFs"}),c.jsxs("p",{children:["Original PDFs are not changed. Searchable text and scanned pages are read in this browser. The OCR code and language files may be downloaded, but the PDF itself is not sent. PDF aliases hide file names only; names and logos printed inside the pages remain visible."," ","Download an original if you need a separate copy."]})]})]})]}),c.jsx(hS,{}),c.jsxs("div",{className:"pdf-storage-line","data-testid":"text-pdf-storage",children:[c.jsxs("span",{children:[kr(_)," of ",kr(Pp)," used (all disciplines)"]}),c.jsxs("span",{children:["Limit ",kr(kp)," per PDF"]})]}),c.jsx("div",{className:"pdf-meter",role:"progressbar","aria-label":"Local storage used","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(I),children:c.jsx("span",{style:{width:`${I}%`}})}),c.jsx("div",{style:{height:12}}),L&&c.jsxs("div",{className:"pdf-progress",role:"status","aria-live":"polite","data-testid":"status-pdf-progress",children:[c.jsxs("div",{className:"pdf-progress-top",children:[c.jsxs("span",{children:[c.jsx(ja,{size:12,className:"pdf-spin"})," ",L.phase==="checking"?`Checking and saving: ${L.done} of ${L.total} file(s) finished · ${L.pagesDone} page(s) verified`:`${L.currentAlias??"PDF"} · reading page ${L.pageNow??0} of ${L.pageTotal??0} for EDE`]}),c.jsx("button",{type:"button",className:"btn",onClick:Ia,"data-testid":"button-cancel-import","aria-label":"Cancel remaining imports",children:"Cancel"})]}),c.jsx("div",{className:"pdf-meter",children:c.jsx("span",{style:{width:`${L.phase==="checking"?L.done/L.total*100:(L.done+(L.pageTotal?(L.pageNow??0)/L.pageTotal:0))/L.total*100}%`}})})]}),S.length>0&&c.jsx("ul",{className:"pdf-notes","aria-live":"polite","data-testid":"list-pdf-notes",children:S.map(R=>c.jsxs("li",{className:R.kind==="info"?"info":"",role:R.kind==="error"?"alert":void 0,"data-testid":`status-pdf-note-${R.id}`,children:[R.kind==="error"?c.jsx(jr,{size:14}):c.jsx(or,{size:14}),c.jsx("span",{children:R.text}),c.jsx("button",{type:"button","aria-label":"Dismiss message",onClick:()=>T(ne=>ne.filter(pe=>pe.id!==R.id)),children:c.jsx(ip,{size:13})})]},R.id))}),g.length>0&&c.jsxs("div",{className:"pdf-batch-controls","data-testid":"pdf-batch-controls",children:[c.jsxs("div",{className:"pdf-batch-controls-copy",children:[c.jsx("strong",{children:"Choose PDFs for AutoCAD"}),c.jsxs("span",{"aria-live":"polite","data-testid":"text-pdf-batch-selection-count",children:[xt.length," of ",g.length," selected"]}),c.jsx("small",{children:"Only checked PDFs go into the runner. Select one or several."})]}),c.jsxs("div",{className:"pdf-batch-control-actions",children:[c.jsx("button",{type:"button",className:"btn",onClick:je,disabled:_t||Ae,"data-testid":"button-select-all-pdfs",children:"Select all"}),c.jsx("button",{type:"button",className:"btn",onClick:vn,disabled:_t||Ae,"data-testid":"button-deselect-all-pdfs",children:"Deselect all"})]})]}),g.length>0&&xt.length===0&&c.jsx("p",{className:"pdf-batch-empty",role:"status","data-testid":"status-no-pdfs-selected",children:"No PDFs selected. Use Select all or tick a PDF row before downloading the runner."}),c.jsxs("div",{className:"pdf-queue","aria-label":"Saved PDF files",children:[Ee&&c.jsxs("div",{className:"pdf-confirm",role:"alertdialog","aria-label":"Confirm delete","data-testid":"dialog-confirm-delete",children:[c.jsx("span",{children:Ee.type==="all"?`Delete all ${g.length} saved ${a} PDF(s) from this device? This cannot be undone.`:"Delete this PDF from this device? This cannot be undone."}),c.jsx("button",{type:"button",className:"btn danger","data-testid":"button-confirm-delete",onClick:()=>Ee.type==="all"?void $r():void qn(Ee.id),children:"Delete"}),c.jsx("button",{type:"button",className:"btn","data-testid":"button-cancel-delete",onClick:()=>oe(null),children:"Keep"})]}),p?c.jsxs("div",{className:"pdf-queue-empty",role:"status","data-testid":"status-pdf-loading",children:[c.jsx(ja,{size:16,className:"pdf-spin"})," Loading saved PDFs"]}):v?c.jsxs("div",{className:"pdf-queue-empty",role:"alert","data-testid":"status-pdf-load-error",children:[c.jsx(jr,{size:16})," ",v,c.jsx("button",{type:"button",className:"btn",onClick:()=>{b(!0),st()},"data-testid":"button-retry-load",children:"Try again"})]}):g.length?g.map(R=>c.jsxs("div",{className:`pdf-file-row${R.id===j?" is-selected":""}`,"data-testid":`row-pdf-file-${R.id}`,children:[c.jsxs("button",{type:"button",className:"pdf-select",onClick:()=>{N(R.id),O(null),ue(1)},"aria-label":`Preview ${R.alias}`,"aria-pressed":R.id===j,"data-testid":`button-select-pdf-${R.id}`,children:[c.jsx("span",{className:"pdf-file-icon",children:c.jsx(or,{size:17})}),c.jsxs("span",{className:"pdf-file-details",children:[c.jsx("strong",{className:"pdf-filename","data-testid":`text-pdf-name-${R.id}`,children:R.alias}),c.jsxs("span",{className:"pdf-file-meta",children:[R.pageCount," page(s) · ",kr(R.size)," · saved locally"]}),c.jsxs("span",{className:"pdf-analysis-state","data-testid":`status-ede-${R.id}`,children:["EDE: ",R.analysisStatus==="needs-review"?`${R.analysisRecordCount??0} candidate(s) · review required`:R.analysisStatus==="no-tags"?"No tag candidates found":R.analysisStatus==="extracting"?C===R.id?"Extraction in progress":"Paused · resume available":R.analysisStatus==="failed"?"Extraction failed":R.analysisStatus==="paused"?"Paused · resume available":"Not extracted yet"," · AutoCAD: not connected"]}),R.analysisStatus==="failed"&&R.analysisMessage&&c.jsx("span",{className:"pdf-analysis-state",role:"status",children:R.analysisMessage})]})]}),c.jsxs("span",{className:"pdf-row-actions",children:[c.jsxs("label",{className:"pdf-batch-choice",children:[c.jsx("input",{type:"checkbox",checked:Y2(m,R.id),disabled:_t||Ae,onChange:()=>aa(R.id),"aria-label":`Process ${R.alias} in the AutoCAD batch`,"data-testid":`checkbox-batch-pdf-${R.id}`}),c.jsx("span",{children:"Process"})]}),R.analysisStatus!=="needs-review"&&C!==R.id&&c.jsxs("button",{type:"button",className:"btn pdf-extract-btn",disabled:_t,onClick:()=>{jn(R)},"data-testid":`button-extract-ede-${R.id}`,children:[c.jsx(or,{size:13})," ",R.analysisStatus==="failed"?"Retry EDE":R.analysisStatus==="paused"||R.analysisStatus==="extracting"?"Resume EDE":"Create EDE data"]}),(R.analysisStatus==="needs-review"||R.analysisStatus==="no-tags")&&c.jsx(ga,{className:"btn pdf-extract-btn",href:`/workspace/${a==="PFD"?"pfd":"pid"}/engineering-data?source=${encodeURIComponent(R.id)}`,children:"Open EDE"}),R.analysisStatus==="needs-review"&&c.jsxs("button",{type:"button",className:"btn pdf-extract-btn",disabled:_t,onClick:()=>{jn(R)},"data-testid":`button-refresh-source-links-${R.id}`,children:[c.jsx(Bw,{size:13})," Recheck tags & locations"]}),C===R.id&&c.jsxs("span",{className:"pdf-running-label",children:[c.jsx(ja,{size:13,className:"pdf-spin"})," Reading"]}),c.jsx("button",{type:"button",className:"pdf-icon-btn","aria-label":`Preview ${R.alias}`,onClick:()=>{N(R.id),O(null),ue(1)},"data-testid":`button-preview-pdf-${R.id}`,children:c.jsx(ww,{size:15})}),c.jsx("button",{type:"button",className:"pdf-icon-btn","aria-label":`Download original source ${R.alias}`,onClick:()=>{wn(R)},"data-testid":`button-download-pdf-${R.id}`,children:c.jsx(cs,{size:15})}),c.jsx("button",{type:"button",className:"pdf-icon-btn danger","aria-label":`Remove ${R.alias}`,onClick:()=>oe({type:"one",id:R.id}),"data-testid":`button-remove-pdf-${R.id}`,children:c.jsx(ip,{size:15})})]})]},R.id)):c.jsxs("div",{className:"pdf-queue-empty","data-testid":"empty-pdf-queue",children:[c.jsx(or,{size:18}),c.jsxs("span",{children:["No saved PDFs for ",a]}),c.jsx("small",{children:"Add PDFs to keep them on this device. You can add several at once."})]})]}),c.jsx("div",{className:"pdf-page-summary",style:{marginTop:10},"data-testid":"text-pdf-page-summary",children:g.length?`${g.length} PDF(s) · ${Fa} total page(s)`:_t?"Working on your files":"No readable PDFs saved yet"}),g.length>=100&&c.jsxs("div",{className:"pdf-trust-note",role:"note","data-testid":"text-large-batch-resume",children:[c.jsx(ir,{size:15}),c.jsxs("span",{children:["This batch contains ",g.length," PDFs and ",Fa," pages. The AutoCAD runner tracks every page in a local journal beside the DWGs, so you can resume later with the same unchanged kit and output name. Progress is recorded on the Windows workstation, not in this browser."]})]}),ia&&c.jsxs("div",{className:"pdf-source-box","data-testid":"panel-source-page",children:[c.jsxs("div",{className:"pdf-page-select",children:[c.jsx("label",{htmlFor:"pdf-page-picker",children:"Source page"}),c.jsx("select",{id:"pdf-page-picker",value:ae,onChange:R=>ue(Number(R.target.value)),"data-testid":"select-source-page","aria-label":"Select source page",children:Array.from({length:ia.pageCount},(R,ne)=>c.jsxs("option",{value:ne+1,children:["Page ",ne+1]},ne+1))}),c.jsxs("span",{children:["of ",ia.pageCount," in ",ia.alias]})]}),c.jsx(U1,{fileId:ia.id,alias:ia.alias,pageCount:ia.pageCount,page:ae,onPageChange:ue,loadBytes:pi,markers:Fr,onMarkerClick:R=>{const ne=a==="PFD"?"pfd":"pid";window.location.assign(`/workspace/${ne}/engineering-data?source=${encodeURIComponent(ia.id)}&record=${encodeURIComponent(R)}`)}})]}),c.jsxs("div",{className:"pdf-capabilities",children:[c.jsxs("div",{className:"pdf-capability-storage pdf-dxf-export",children:[c.jsx("div",{className:"capability-heading",children:c.jsx("strong",{children:"Create DXF — no AutoCAD needed"})}),c.jsxs("label",{className:"runner-project-choice",children:[c.jsx("span",{children:"Scale multiplier · 1 = PDF paper size in mm"}),c.jsx("input",{type:"number",min:"0.000001",step:"any",value:Jt,onChange:R=>Ta(R.target.value),"aria-label":"DXF scale multiplier"})]}),c.jsx("button",{className:"btn primary",type:"button",disabled:!g.length||_t||p||vt||Ae||!!v,onClick:()=>{St(ia??void 0)},"data-testid":"button-export-dxf",children:vt?c.jsxs(c.Fragment,{children:[c.jsx(ja,{size:14,className:"pdf-spin"})," Creating DXF…"]}):c.jsxs(c.Fragment,{children:[c.jsx(cs,{size:14})," ",ia?`${ia.alias} · Download DXF pages`:"Download all DXF pages"]})}),ia&&g.length>1&&c.jsx("button",{className:"btn",type:"button",disabled:_t||p||vt||Ae||!!v,onClick:()=>{St()},"data-testid":"button-export-all-dxf",children:"All PDFs · Download DXF pages"}),c.jsx("p",{children:"One editable DXF per vector PDF page. Scanned pages are not automatically traced. This exports raw PDF geometry, not library-standard symbols. Source details may remain—review/redact before sharing."}),nt&&c.jsx("p",{role:"status",className:"pdf-runner-message",children:nt}),c.jsx(AS,{})]}),c.jsxs("div",{className:"pdf-capability-convert",children:[c.jsxs("div",{className:"capability-heading",children:[c.jsx("span",{className:"capability-number",children:"01"}),c.jsx("strong",{children:"Page check"})]}),c.jsx("div",{className:"pdf-page-summary","data-testid":"text-pdf-page-summary",children:g.length?`${g.length} PDF(s) · ${Fa} total page(s)`:"Add PDFs to prepare an AutoCAD runner."})]}),c.jsxs("div",{className:"pdf-capability-storage",children:[c.jsxs("div",{className:"capability-heading",children:[c.jsx("span",{className:"capability-number",children:"02"}),c.jsx("strong",{children:"Local AutoCAD runner"})]}),c.jsxs("label",{className:"runner-project-choice",children:[c.jsx("span",{children:"Approved CAD mappings"}),c.jsxs("select",{value:F,disabled:Ze,onChange:R=>K(R.target.value),"aria-label":"Approved CAD mappings for this runner",children:[c.jsx("option",{value:"",children:"Legends Library only"}),M.map(R=>c.jsx("option",{value:R.id,children:R.label},R.id))]})]}),c.jsxs("div",{className:"runner-group-hint","aria-live":"polite","data-testid":"runner-mapping-inventory",children:[be?c.jsxs(c.Fragment,{children:[c.jsxs("strong",{children:[be.symbols," usable approved blocks · ",be.layers," layers · ",be.textStyles," Legends text styles for ",a]}),be.symbols===0&&c.jsxs("p",{role:"status",children:["No compatible approved blocks: this kit cannot convert PDF symbols into approved CAD blocks. Approve ",a," or Shared symbols with an approved target layer first. Other-discipline symbols are not reused automatically."]}),be.textStyles===0&&c.jsx("p",{children:"The runner uses the fixed global Arial Narrow style automatically; imported text height and position stay unchanged. Unconfirmed PDF text stays visible for review, and loose text needs an approved final text layer after review."}),be.otherDisciplineSymbols>0&&c.jsxs("p",{children:[be.otherDisciplineSymbols," approved symbol(s) belong to the other discipline and are excluded."]})]}):c.jsx("p",{children:"The mapping library could not be checked. Do not assume blocks or text formatting are available."}),c.jsx("button",{type:"button",className:"btn btn-ghost btn-small",onClick:()=>V(R=>R+1),children:"Refresh mapping counts"}),ie&&c.jsxs("p",{role:"status",children:["Local mapping counts checked at ",ie,". Refresh recounts saved approvals; it does not approve symbols."]})]}),c.jsxs("label",{className:"runner-group-choice",children:[c.jsxs("span",{children:[a," client folder for this batch"]}),c.jsxs("select",{value:ce,disabled:Ze||Ae,onChange:R=>l(R.target.value),"aria-label":`${a} client folder for title block`,children:[c.jsx("option",{value:"",children:Ct.length?`Choose a ${a} client folder`:`No ${a} client folders yet`}),Ct.map(R=>c.jsx("option",{value:R.id,children:R.label},R.id))]})]}),!Ct.length&&c.jsxs("div",{className:"runner-group-hint","data-testid":"create-client-folder",children:[c.jsxs("p",{children:["No ",a," client folder is saved in this browser yet. PFD and P&ID folders are separate."]}),fe?c.jsxs("form",{className:"runner-client-folder-form",onSubmit:Rt,children:[c.jsxs("label",{children:["Technology",c.jsx("input",{required:!0,maxLength:80,value:Y.technology,onChange:R=>he(ne=>({...ne,technology:R.target.value}))})]}),c.jsxs("label",{children:["Project",c.jsx("input",{required:!0,maxLength:80,value:Y.project,onChange:R=>he(ne=>({...ne,project:R.target.value}))})]}),c.jsxs("label",{children:["Client folder",c.jsx("input",{required:!0,maxLength:80,value:Y.client,onChange:R=>he(ne=>({...ne,client:R.target.value}))})]}),c.jsxs("div",{className:"runner-title-block-actions",children:[c.jsx("button",{type:"submit",className:"btn primary",children:"Create and select folder"}),c.jsx("button",{type:"button",className:"btn",onClick:()=>me(!1),children:"Cancel"})]})]}):c.jsxs("button",{type:"button",className:"btn btn-small",onClick:()=>me(!0),children:["Create ",a," client folder"]})]}),c.jsx("p",{className:"runner-group-hint",children:"Choose the client folder for this batch. All selected PDFs will use its title block, so select PDFs from one project."}),ce?c.jsxs("div",{className:"runner-title-block","aria-label":"Project title block",children:[c.jsxs("div",{className:"runner-title-block-heading",children:[c.jsxs("strong",{children:["Client title block",o&&ce===s?` · ${o}`:""]}),tt?c.jsx("span",{children:"Checking this browser…"}):Re?c.jsxs("span",{children:["Saved locally · ",kr(Re.bytes)]}):c.jsx("span",{children:"Required for this project"})]}),!tt&&!Re&&c.jsx("p",{children:"Upload a standalone .DWG for this project. The runner attaches it as a model-space XREF at (0,0,0), rotation 0, scale 1:1, preserving its layers. Use matching drawing units."}),c.jsx("input",{ref:Nt,className:"runner-title-block-file",type:"file",accept:".dwg,application/acad","aria-label":"Choose project title block DWG",onChange:R=>{on(R.currentTarget.files?.[0])}}),c.jsxs("div",{className:"runner-title-block-actions",children:[c.jsx("button",{className:"btn",type:"button",disabled:tt||Ze||Ae,onClick:()=>Nt.current?.click(),children:Ze?c.jsxs(c.Fragment,{children:[c.jsx(ja,{size:14,className:"pdf-spin"})," Saving locally…"]}):c.jsxs(c.Fragment,{children:[c.jsx(Bm,{size:14})," ",Re?"Replace title block DWG":"Upload title block DWG"]})}),Re&&c.jsx("button",{className:"btn",type:"button",disabled:Ze||Ae,onClick:()=>{Mn()},children:"Remove"})]}),c.jsxs("p",{className:"runner-title-block-note",children:["The file stays in this browser and is added only to this ",a," workspace’s local runner. Use the same project output folder for future batches: all page DWGs reuse one PROJECT_TITLE_BLOCK.dwg by relative XREF. The runner keeps a local scope marker beside it; upload the shared DWG once, not the marker. Existing numbered copies are only reported, never deleted."]}),Gt&&c.jsx("p",{role:"status",className:"pdf-runner-message",children:Gt})]}):c.jsx("p",{className:"runner-title-block-empty",children:Ct.length?`Select a ${a} client folder above to upload or use its title block.`:`Create and select a ${a} client folder above to upload its title block.`}),c.jsx(RS,{scope:`${a}:${F||"legends-default"}`},`${a}:${F}`),c.jsx("button",{className:"btn primary",type:"button",disabled:!xt.length||!ce||!Re||_t||p||Ae||tt||Ze||!!v,"aria-describedby":"runner-description",onClick:()=>{ln()},"data-testid":"button-convert-to-dwg",children:Ae?c.jsxs(c.Fragment,{children:[c.jsx(ja,{size:14,className:"pdf-spin"})," Preparing…"]}):c.jsxs(c.Fragment,{children:[c.jsx(Jw,{size:14})," Prepare and download runner ZIP"]})}),Z&&!Ae&&c.jsx("p",{className:"runner-requirement-hint",role:"note",children:Z}),c.jsx("p",{id:"runner-description",children:"The ZIP contains only the checked PDFs, individually exported approved blocks, and the selected project’s one shared title-block DWG XREF. A project folder and its saved title block are required for automatic 841 × 594 mm scaling. It does not include original mapping source DWGs. Run it in Windows AutoCAD. Unmatched symbols retain source geometry or use an approved same-category fallback with a red review cloud and source-page reference. A local journal tracks each page and lets the same unchanged batch resume without overwriting completed DWGs."}),c.jsx("a",{ref:Ut,href:Aa?.url,download:Aa?.filename,"aria-hidden":"true",tabIndex:-1,style:{display:"none"},"data-testid":"runner-auto-download"}),Oe&&c.jsx("p",{ref:ya,role:"status","aria-live":"polite",className:"pdf-runner-message",children:Oe})]})]}),c.jsxs("div",{className:"pdf-final-status",role:"note","data-testid":"text-conversion-unavailable",children:[c.jsxs("strong",{children:[c.jsx($w,{size:13,style:{verticalAlign:"-2px"}})," AutoCAD 2020 is not connected to this browser."]})," ","DXF vector export runs directly in this browser. Native DWG still requires the downloaded helper to run in Windows AutoCAD; the browser does not connect to AutoCAD."]}),c.jsx(_A,{discipline:a,onAddPdfs:En,clientFolderId:s||void 0,clientFolderLabel:o||void 0})]})}function ab({discipline:a}){const[r]=q.useState(()=>{try{return{hierarchy:O1(),recovery:null}}catch(oe){const F=oe instanceof xi?oe:new xi("Saved groups could not be loaded from this browser.");return{hierarchy:lp(),recovery:{message:F.message,rawValue:F.rawValue}}}}),[s,o]=q.useState(r.hierarchy),[l,u]=q.useState(r.recovery),[g,f]=q.useState(""),[m,y]=q.useState(null),[p,b]=q.useState(""),[v,E]=q.useState(null),_=s[a],A=a==="pfd"?"PFD":"P&ID",S=up(_,v),T=S&&(S.kind==="client"||S.kind==="legacy")?S.id:"",L=T?Bb(_).find(oe=>oe.id===T)?.label??S?.name??"":"",k=oe=>E(oe||null),C=oe=>{const F=q1(_,oe,()=>globalThis.crypto?.randomUUID?.()??`group-${Date.now()}-${Math.random().toString(36).slice(2)}`);o(K=>({...K,[a]:F.groups})),E(F.clientId)};q.useEffect(()=>{if(!l)try{j1(s),f("")}catch(oe){f(oe instanceof Error?oe.message:"Groups could not be saved in this browser.")}},[s,l]);const x=(oe,F,K=[])=>({id:globalThis.crypto?.randomUUID?.()??`group-${Date.now()}-${Math.random().toString(36).slice(2)}`,name:oe,kind:F,expanded:!0,children:K}),j=(oe,F)=>{b(F),y(oe)},N=()=>{const oe=x("New technology","technology",[x("Projects","projects"),x("Proposals","proposals")]);o(F=>({...F,[a]:[...F[a],oe]})),j(oe.id,oe.name),E(oe.id)},P=oe=>{const F=up(_,oe);if(!F)return;const K=F.kind==="projects"?"project":F.kind==="proposals"?"proposal":F.kind==="project"||F.kind==="proposal"?"client":null;if(!K)return;const we=x(K==="project"?"New project":K==="proposal"?"New proposal":"New client",K);o(M=>({...M,[a]:tc(M[a],oe,ee=>({...ee,expanded:!0,children:[...ee.children,we]}))})),j(we.id,we.name),E(we.id)},O=oe=>{const F=p.trim();if(!F||F.length>so){f(`Folder names must be 1–${so} characters.`),y(null);return}o(K=>({...K,[a]:tc(K[a],oe,ce=>({...ce,name:F}))})),y(null),f("")},te=()=>y(null),G=oe=>o(F=>({...F,[a]:tc(F[a],oe,K=>({...K,expanded:!K.expanded}))})),ae=oe=>{window.confirm(`Delete “${oe.name}” and all folders inside it? Saved title blocks and CAD sources are not deleted.`)&&(Fb(oe,v)&&E(null),kv(oe,m)&&y(null),o(F=>({...F,[a]:$b(F[a],oe.id)})))},ue=()=>{if(l?.rawValue===null||l?.rawValue===void 0)return;const oe=new Blob([l.rawValue],{type:"application/json;charset=utf-8"}),F=URL.createObjectURL(oe),K=document.createElement("a");K.href=F,K.download="mapping-studio-hierarchy-backup.json",K.click(),window.setTimeout(()=>URL.revokeObjectURL(F),1e3)},Ee=()=>{if(window.confirm("Clear the unreadable hierarchy saved in this browser? This cannot be undone. Download a backup first if you may need the saved data."))try{window.localStorage.removeItem(Gp),window.localStorage.removeItem(qb),o(lp()),u(null),f("")}catch{f("Browser storage could not be cleared. The saved hierarchy remains locked and unchanged.")}};return c.jsxs("main",{className:"hierarchy-page","data-discipline":a,children:[c.jsxs("header",{className:"hierarchy-topbar",children:[c.jsxs(ga,{href:"/",className:"studio-wordmark","data-testid":"link-home",children:[c.jsx("span",{className:"wordmark-icon",children:"PM"})," Mapping Studio"]}),c.jsxs("div",{className:"hierarchy-top-actions",children:[c.jsxs("span",{className:"local-chip",children:[c.jsx("span",{className:"local-dot"}),"Saved on this device"]}),c.jsxs(ga,{href:"/",className:"btn subtle","data-testid":"link-discipline-selection",children:[c.jsx(gb,{size:14})," Disciplines"]})]})]}),c.jsxs("div",{className:"hierarchy-frame",children:[c.jsxs("aside",{className:"hierarchy-sidebar",children:[c.jsx("div",{className:"sidebar-label",children:"DISCIPLINES"}),c.jsxs(ga,{href:"/workspace/pfd",className:`discipline-nav ${a==="pfd"?"active":""}`,"data-testid":"nav-pfd",children:[c.jsx(Pw,{size:16})," PFD"]}),c.jsxs(ga,{href:"/workspace/pid",className:`discipline-nav ${a==="pid"?"active":""}`,"data-testid":"nav-pid",children:[c.jsx(mi,{size:16})," P&ID"]}),c.jsxs("div",{className:"sidebar-local-note",children:[c.jsx(ir,{size:14}),c.jsx("span",{children:"PFD and P&ID groups stay separate."})]})]}),c.jsxs("section",{className:"hierarchy-main","aria-label":`${A} workspace`,children:[c.jsxs("div",{className:"hierarchy-heading",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"eyebrow",children:[A," workspace"]}),c.jsx("h1",{children:A}),c.jsx("p",{children:"Organize technology, project/proposal and client folders. Common standards stay in the company library."})]}),c.jsxs("div",{className:"hierarchy-heading-actions",children:[c.jsxs(ga,{href:`/workspace/${a}/engineering-data`,className:"btn edm-entry-link","data-testid":`link-engineering-data-${a}`,children:[c.jsx(Yp,{size:14})," Engineering data"]}),c.jsxs("button",{className:"btn primary",onClick:N,disabled:!!l,"data-testid":"button-add-group",children:[c.jsx(Ti,{size:15})," New technology"]})]})]}),l&&c.jsxs("div",{className:"hierarchy-recovery",role:"alert","data-testid":"status-hierarchy-recovery",children:[c.jsxs("div",{className:"recovery-title",children:[c.jsx(jr,{size:17}),c.jsx("strong",{children:"Saved groups need recovery"})]}),c.jsxs("p",{children:[l.message," Editing is disabled to protect the saved data."]}),l.rawValue!==null?c.jsx("button",{className:"btn",onClick:ue,"data-testid":"button-download-hierarchy-backup",children:"Download raw backup"}):c.jsx("p",{className:"recovery-unavailable",children:"A raw backup is unavailable because browser storage could not be read."}),c.jsx("button",{className:"btn danger",onClick:Ee,"data-testid":"button-clear-hierarchy-storage",children:"Clear saved data and start over"})]}),g&&!l&&c.jsxs("div",{className:"storage-banner",role:"alert","data-testid":"status-hierarchy-storage",children:[c.jsx(jr,{size:15}),g]}),c.jsxs("div",{className:"hierarchy-panel",children:[c.jsxs("div",{className:"tree-head",children:[c.jsx("span",{children:"TECHNOLOGY · PROJECTS · PROPOSALS · CLIENTS"}),c.jsxs("span",{"data-testid":"text-group-count",children:[dp(_)," ",dp(_)===1?"folder":"folders"]})]}),_.length===0?c.jsxs("div",{className:"hierarchy-empty","data-testid":"empty-hierarchy",children:[c.jsx("div",{className:"empty-folder",children:c.jsx(rp,{size:23})}),c.jsx("strong",{children:l?"Folders are locked":"No technology folders yet"}),c.jsx("p",{children:l?"Recover or clear the saved data to continue.":"Create a technology folder, then add projects or proposals and their clients."}),!l&&c.jsxs("button",{className:"btn",onClick:N,"data-testid":"button-create-first-group",children:[c.jsx(Ti,{size:14})," Create first technology"]})]}):c.jsx("div",{className:"tree-list",role:"tree","aria-label":`${A} project folders`,children:_.map(oe=>c.jsx(Pv,{node:oe,depth:0,selectedId:v,editingId:m,editName:p,setEditName:b,onSelect:E,onToggle:G,onAdd:P,onRename:j,onCommit:O,onCancel:te,onDelete:ae,disabled:!!l},oe.id))})]}),T&&c.jsxs("div",{className:"hierarchy-client-context",role:"status","data-testid":"selected-client-folder",children:[c.jsx(rp,{size:15}),c.jsxs("span",{children:[c.jsx("strong",{children:L})," selected. Its title block and client source library will be used below."]})]}),c.jsxs("div",{className:"hierarchy-footnote",children:[c.jsx(ir,{size:14}),c.jsx("span",{children:"Saved in this browser. PFD and P&ID folder trees stay separate."})]}),c.jsx(nD,{discipline:a==="pfd"?"PFD":"P&ID",groups:_,selectedClientId:T,selectedClientLabel:L,onSelectClient:k,onCreateClientFolder:C},a)]})]})]})}function kv(a,r){return r!==null&&(a.id===r||a.children.some(s=>kv(s,r)))}function Pv({node:a,depth:r,selectedId:s,editingId:o,editName:l,setEditName:u,onSelect:g,onToggle:f,onAdd:m,onRename:y,onCommit:p,onCancel:b,onDelete:v,disabled:E}){const _=o===a.id,A=["projects","proposals","project","proposal"].includes(a.kind),S=!["projects","proposals"].includes(a.kind),T=a.kind==="projects"?"Add project":a.kind==="proposals"?"Add proposal":a.kind==="project"||a.kind==="proposal"?"Add client":"Add folder",L={technology:"Technology",projects:"Projects",proposals:"Proposals",project:"Project",proposal:"Proposal",client:"Client",legacy:"Existing group"},k=q.useRef(null),C=()=>{k.current!==a.id&&(k.current=a.id,p(a.id))},x=()=>{k.current!==a.id&&(k.current=a.id,b())};return c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:`tree-row ${s===a.id?"selected":""}`,role:"treeitem","aria-expanded":a.children.length?a.expanded:void 0,"aria-level":r+1,style:{"--tree-depth":r},"data-testid":`tree-group-${a.id}`,children:[c.jsx("button",{className:"tree-toggle","aria-label":`${a.expanded?"Collapse":"Expand"} ${a.name}`,disabled:E,onClick:()=>f(a.id),"data-testid":`button-toggle-group-${a.id}`,children:a.expanded?c.jsx(Or,{size:15}):c.jsx(zp,{size:15})}),c.jsx(rp,{className:"tree-folder",size:16}),_?c.jsx("input",{autoFocus:!0,maxLength:so,className:"tree-rename-input","aria-label":"Folder name",value:l,disabled:E,onChange:j=>u(j.target.value),onFocus:()=>{k.current=null},onBlur:C,onKeyDown:j=>{j.key==="Enter"&&C(),j.key==="Escape"&&(j.preventDefault(),x())},"data-testid":`input-rename-group-${a.id}`}):c.jsx("button",{className:"tree-name",disabled:E,onClick:()=>g(a.id),onDoubleClick:()=>S&&y(a.id,a.name),title:"Select folder; double-click to rename","data-testid":`button-select-group-${a.id}`,children:a.name}),c.jsx("span",{className:"tree-kind-badge",children:L[a.kind]}),c.jsxs("span",{className:"tree-actions",children:[A&&c.jsx("button",{"aria-label":`${T} under ${a.name}`,title:T,disabled:E,onClick:()=>m(a.id),"data-testid":`button-add-subgroup-${a.id}`,children:c.jsx(Ti,{size:14})}),S&&c.jsx("button",{"aria-label":`Rename ${a.name}`,title:"Rename folder",disabled:E,onClick:()=>y(a.id,a.name),"data-testid":`button-rename-group-${a.id}`,children:c.jsx(Vw,{size:13})}),S&&c.jsx("button",{"aria-label":`Delete ${a.name}`,title:"Delete folder",disabled:E,onClick:()=>v(a),"data-testid":`button-delete-group-${a.id}`,children:c.jsx(is,{size:13})})]})]}),a.expanded&&a.children.map(j=>c.jsx(Pv,{node:j,depth:r+1,selectedId:s,editingId:o,editName:l,setEditName:u,onSelect:g,onToggle:f,onAdd:m,onRename:y,onCommit:p,onCancel:b,onDelete:v,disabled:E},j.id))]})}function rD({order:a,hidden:r,onChange:s}){const o=(l,u)=>{const g=[...a];[g[l],g[l+u]]=[g[l+u],g[l]],s(g,r)};return c.jsxs("details",{className:"edm-column-picker",children:[c.jsxs("summary",{children:["Columns (",a.length-r.length,")"]}),c.jsxs("div",{className:"edm-column-options",children:[c.jsx("p",{children:"Use these checkboxes to show or hide columns. The filter icon in each heading filters row values, including (Blanks), and does not hide the column."}),a.map((l,u)=>c.jsxs("div",{className:"edm-column-option",children:[c.jsxs("label",{children:[c.jsx("input",{type:"checkbox",checked:!r.includes(l),"aria-label":`Show ${Dt[l]}`,disabled:!r.includes(l)&&r.length===a.length-1,onChange:()=>s(a,r.includes(l)?r.filter(g=>g!==l):[...r,l])}),Dt[l]]}),c.jsx("button",{type:"button",disabled:u===0,onClick:()=>o(u,-1),"aria-label":`Move ${Dt[l]} up`,children:c.jsx(dw,{size:14})}),c.jsx("button",{type:"button",disabled:u===a.length-1,onClick:()=>o(u,1),"aria-label":`Move ${Dt[l]} down`,children:c.jsx(sw,{size:14})})]},l)),c.jsx("button",{className:"btn subtle",type:"button",onClick:()=>s([...rr],[]),children:"Reset columns"})]})]})}function nb(a){const r=Math.min(272,window.innerWidth-16),s=Math.min(360,window.innerHeight-16),o=Math.max(8,Math.min(a.left,window.innerWidth-r-8)),l=a.bottom+4;return{top:l+s<=window.innerHeight-8?l:Math.max(8,a.top-s-4),left:o}}function rb({label:a,options:r,selectedValues:s,onApply:o}){const l=q.useRef(null),u=q.useRef(null),g=q.useRef(null),[f,m]=q.useState(!1),[y,p]=q.useState(null),[b,v]=q.useState([]),[E,_]=q.useState(""),A=s!==void 0,S=q.useMemo(()=>r.map(N=>N.value),[r]),T=q.useMemo(()=>{const N=E.trim().toLowerCase();return N?r.filter(P=>(P.value||"(Blanks)").toLowerCase().includes(N)):r},[r,E]),L=r.reduce((N,P)=>N+Number(b.includes(P.value)),0),k=r.length>0&&L===r.length;q.useEffect(()=>{g.current&&(g.current.indeterminate=L>0&&L<r.length)},[b,r.length,L]),q.useEffect(()=>{if(!f)return;const N=()=>{const te=l.current?.getBoundingClientRect();te&&p(nb(te))},P=te=>{const G=te.target;!u.current?.contains(G)&&!l.current?.contains(G)&&m(!1)},O=te=>{te.key==="Escape"&&m(!1)};return N(),document.addEventListener("pointerdown",P),document.addEventListener("keydown",O),window.addEventListener("resize",N),window.addEventListener("scroll",N,!0),()=>{document.removeEventListener("pointerdown",P),document.removeEventListener("keydown",O),window.removeEventListener("resize",N),window.removeEventListener("scroll",N,!0)}},[f]);const C=()=>{if(f){m(!1);return}const N=l.current?.getBoundingClientRect();N&&p(nb(N)),v(s?[...s]:S),_(""),m(!0)},x=N=>{v(P=>P.includes(N)?P.filter(O=>O!==N):[...P,N])},j=()=>{o(b),m(!1)};return c.jsxs(c.Fragment,{children:[c.jsxs("button",{ref:l,type:"button",className:`edm-column-filter-trigger${A?" active":""}`,title:`${A?"Filtered":"Filter"} ${a}`,"aria-label":`${A?"Edit filter for":"Filter"} ${a}`,"aria-expanded":f,onClick:C,"data-testid":`button-filter-${a.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,children:[c.jsx(Lw,{size:12}),c.jsx(Or,{size:10})]}),f&&y&&bc.createPortal(c.jsxs("div",{ref:u,className:"edm-column-filter-menu",style:{top:y.top,left:y.left},role:"dialog","aria-label":`${a} filter`,"data-testid":"menu-column-filter",children:[c.jsxs("strong",{className:"edm-column-filter-title",children:["Filter: ",a]}),c.jsxs("label",{className:"edm-column-filter-search",children:[c.jsx(Ai,{size:14}),c.jsx("input",{value:E,onChange:N=>_(N.target.value),placeholder:"Search values…","aria-label":`Search ${a} values`})]}),c.jsxs("label",{className:"edm-column-filter-select-all",children:[c.jsx("input",{ref:g,type:"checkbox",checked:k,disabled:!r.length,onChange:()=>v(k?[]:S)}),c.jsx("span",{children:"Select all"})]}),c.jsxs("div",{className:"edm-column-filter-options",role:"group","aria-label":`${a} values`,children:[!T.length&&c.jsx("p",{className:"edm-column-filter-empty",children:r.length?"No matching values.":"No values in this drawing yet."}),T.map(N=>c.jsxs("label",{className:"edm-column-filter-option",children:[c.jsx("input",{type:"checkbox",checked:b.includes(N.value),onChange:()=>x(N.value)}),c.jsx("span",{children:N.value||"(Blanks)"}),c.jsx("small",{children:N.count})]},JSON.stringify(N.value)))]}),c.jsxs("div",{className:"edm-column-filter-actions",children:[c.jsx("button",{type:"button",className:"edm-column-filter-clear",disabled:!A,onClick:()=>{o(void 0),m(!1)},children:"Clear filter"}),c.jsx("span",{}),c.jsx("button",{type:"button",onClick:()=>m(!1),children:"Cancel"}),c.jsx("button",{type:"button",className:"apply",disabled:!r.length,onClick:j,children:"Apply"})]})]}),document.body)]})}function Ov(a){return{headers:["#","Object type",...a.fields.map(r=>Dt[r])],rows:a.rows.map((r,s)=>[s+1,r.type,...a.fields.map(o=>In(r,o))])}}function jv(a){return a.groups.map(r=>{const s=new Map;for(const o of a.rows){const l=In(o,r)||"—";s.set(l,(s.get(l)??0)+1)}return{field:r,label:Dt[r],values:[...s].map(([o,l])=>({value:o,count:l}))}})}function sD(a){const r=Ov(a);return Cv(r.headers,r.rows)}async function oD(a,r){const{default:s}=await mn(async()=>{const{default:p}=await import("./exceljs.min-Ci_O2Xh9.js").then(b=>b.e);return{default:p}},__vite__mapDeps([2,1])),o=new s.Workbook;o.creator="gaurav.cbiindia";const l=o.addWorksheet("Engineering data",{pageSetup:{orientation:"landscape",fitToPage:!0,fitToWidth:1,fitToHeight:0}}),u=Ov(a),g=jv(a),f=u.headers.length;["Engineering Data Editor",`${r.discipline} · ${r.drawing}${r.revision?` · ${r.revision}`:""} · ${a.rows.length} records`,`Object type: ${r.filter} · Search: ${r.search||"(none)"} · Sort: ${r.sort}`,...g.map(p=>{const b=p.values.map(({value:v,count:E})=>`${v} (${E})`).join(" · ");return`${p.label}: ${b.length>1500?b.slice(0,1500)+"… (see Group summaries sheet)":b}`})].forEach((p,b)=>{const v=l.addRow([p]);l.mergeCells(v.number,1,v.number,f),v.height=b===0?30:32,v.getCell(1).font={name:"Calibri",size:b===0?16:10,bold:b===0,color:{argb:b===0?"FFF0F0E8":"FF405A55"}},v.getCell(1).fill={type:"pattern",pattern:"solid",fgColor:{argb:b===0?"FF203940":"FFF9F8F2"}},v.getCell(1).alignment={vertical:"middle",wrapText:!0}});const y=l.addRow(u.headers);if(y.height=30,y.eachCell(p=>{p.font={name:"Calibri",bold:!0,size:10,color:{argb:"FF405A55"}},p.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFF0F1E9"}},p.alignment={vertical:"middle",wrapText:!0},p.border={bottom:{style:"thin",color:{argb:"FFD9DED5"}}}}),u.rows.forEach((p,b)=>{const v=l.addRow(p);v.height=30,v.eachCell({includeEmpty:!0},(E,_)=>{E.numFmt=_===1?"0":"@",E.font={name:_>2&&a.fields[_-3]==="itemTag"?"Consolas":"Calibri",size:10,color:{argb:"FF405A55"}},E.alignment={vertical:"middle",wrapText:!0},E.fill={type:"pattern",pattern:"solid",fgColor:{argb:b%2?"FFF2F5EE":"FFFBFAF6"}},E.border={right:{style:"thin",color:{argb:"FFECEEE8"}},bottom:{style:"thin",color:{argb:"FFE7E9E2"}}}})}),l.columns.forEach((p,b)=>{const v=a.fields[b-2];p.width=b===0?7:b===1?18:v==="notes"?52:v==="description"||v==="connection"?38:Math.max(18,u.headers[b].length+3)}),l.views=[{state:"frozen",ySplit:y.number,xSplit:2}],l.autoFilter={from:{row:y.number,column:1},to:{row:y.number+u.rows.length,column:f}},l.pageSetup.printTitlesRow=`${y.number}:${y.number}`,l.headerFooter.oddFooter="© gaurav.cbiindia | &P of &N",g.length){const p=o.addWorksheet("Group summaries");p.columns=[{header:"Group field",width:25},{header:"Value",width:42},{header:"Records",width:12}],g.forEach(b=>b.values.forEach(({value:v,count:E})=>p.addRow([b.label,v,E]))),p.getRow(1).font={bold:!0},p.views=[{state:"frozen",ySplit:1}],p.autoFilter="A1:C1"}return new Uint8Array(await o.xlsx.writeBuffer())}function qv(a,r){const s=String(r==="type"?a.type:In(a,r));return s.trim()?s:""}function iD(a,r){const s=new Map;for(const o of a){const l=qv(o,r);s.set(l,(s.get(l)??0)+1)}return[...s.entries()].map(([o,l])=>({value:o,count:l})).sort((o,l)=>o.value===""?l.value===""?0:1:l.value===""?-1:o.value.localeCompare(l.value,void 0,{numeric:!0,sensitivity:"base"}))}function sb(a,r){return Object.entries(r).every(([s,o])=>o===void 0||o.includes(qv(a,s)))}const lD=["All types",..._i],cD=["type",...rr],Mv="pid-mapping-studio:engineering-column-widths:v1",$p=44,Fp=720,dD=a=>a==="rowNumber"?44:a==="type"?154:a==="itemTag"?250:a==="notes"?300:a==="description"||a==="stableId"?220:a==="drawingRef"?180:a==="sourcePage"?100:a==="reviewStatus"?150:136;function uD(){try{const a=JSON.parse(window.localStorage.getItem(Mv)??"{}");return!a||typeof a!="object"||Array.isArray(a)?{}:Object.fromEntries(Object.entries(a).filter(r=>typeof r[1]=="number"&&Number.isFinite(r[1])).map(([r,s])=>[r,Math.max($p,Math.min(Fp,s))]))}catch{return{}}}function ob(a){try{window.localStorage.setItem(Mv,JSON.stringify(a))}catch{}}const pD=a=>a.split(/\s+/).map(r=>r[0]).join("").slice(0,2).toUpperCase();function ib({discipline:a}){const[r]=q.useState(()=>{try{return{drawings:Ii(a),raw:ro(a),error:""}}catch{return{drawings:[],raw:null,error:"Saved engineering data could not be read. Editing is blocked to protect it. Export a raw backup before recovery."}}}),[s,o]=q.useState(r.drawings),l=q.useRef(s),u=q.useRef(!0),g=q.useRef(r.raw),[f,m]=q.useState(s[0]?.id??""),y=s.find(I=>I.id===f)??s[0]??{id:"",name:"No drawing selected",revision:"",rows:[]};q.useEffect(()=>{const I=new URLSearchParams(window.location.search).get("source"),Z=I?s.find(R=>R.sourcePdfId===I):void 0;Z&&Z.id!==f&&m(Z.id)},[s,f]),q.useEffect(()=>{M({}),j(""),te("All types"),ae(0)},[f,a]);const p=y.rows,[b,v]=q.useState(p[0]?.id??""),[E,_]=q.useState(""),[A,S]=q.useState("Rev 0"),[T,L]=q.useState(""),[k,C]=q.useState("Equipment"),[x,j]=q.useState(""),[N,P]=q.useState(""),[O,te]=q.useState("All types"),[G,ae]=q.useState(0),[ue,Ee]=q.useState(12),[oe,F]=q.useState({field:"itemTag",direction:1}),[K,ce]=q.useState([]),[we,M]=q.useState({}),[ee,z]=q.useState([...rr]),[V,ie]=q.useState([]),[ge,be]=q.useState(uD),Ue=q.useRef(ge),Re=q.useRef(null),ut=q.useRef(null),[tt,bt]=q.useState("records"),Ze=ee.filter(I=>!V.includes(I)),qt=["rowNumber","type",...Ze],Gt=I=>ge[I]??dD(I),U=qt.reduce((I,Z)=>I+Gt(Z),0),[fe,me]=q.useState(!1),[Y,he]=q.useState(""),[Ae,ve]=q.useState(""),[Oe,qe]=q.useState(r.error),[Pe,Me]=q.useState([]),[vt,xe]=q.useState(()=>new Set),[nt,Qe]=q.useState(!1),[Jt,Ta]=q.useState(!1),[ea,Nt]=q.useState(""),[Ut,ya]=q.useState(!1),[Lt,Fe]=q.useState(""),qa=(I,Z,R=!1)=>{const ne={...Ue.current,[I]:Math.max($p,Math.min(Fp,Math.round(Z)))};Ue.current=ne,be(ne),R&&ob(ne)},Ka=I=>{const Z=document.createElement("canvas").getContext("2d"),R=Re.current?getComputedStyle(Re.current).font:"";Z&&(Z.font=R||"12px sans-serif");const ne=I==="rowNumber"?"#":I==="type"?"Object type":Dt[I],pe=I==="rowNumber"?[]:I==="type"?p.map(Ge=>Ge.type):p.map(Ge=>In(Ge,I)),ye=Ge=>Ge.split(/\r?\n/).reduce((ot,Bt)=>Math.max(ot,Z?Z.measureText(Bt||"—").width:Bt.length*7),0),Se=pe.reduce((Ge,ot)=>Math.max(Ge,ye(ot)),ye(ne));qa(I,Se+(I==="itemTag"?158:I==="rowNumber"?18:54),!0)},ta=(I,Z)=>{Z.preventDefault(),Z.stopPropagation(),Z.currentTarget.setPointerCapture(Z.pointerId),ut.current={column:I,pointerId:Z.pointerId,startX:Z.clientX,startWidth:Gt(I)}},kt=(I,Z)=>{const R=ut.current;!R||R.column!==I||R.pointerId!==Z.pointerId||(Z.preventDefault(),qa(I,R.startWidth+Z.clientX-R.startX))},_a=(I,Z)=>{const R=ut.current;!R||R.column!==I||R.pointerId!==Z.pointerId||(ut.current=null,ob(Ue.current),Z.currentTarget.hasPointerCapture(Z.pointerId)&&Z.currentTarget.releasePointerCapture(Z.pointerId))},Ct=(I,Z)=>{Z.key==="Enter"?(Z.preventDefault(),Ka(I)):(Z.key==="ArrowLeft"||Z.key==="ArrowRight")&&(Z.preventDefault(),qa(I,Gt(I)+(Z.key==="ArrowRight"?16:-16),!0))},xt=(I,Z)=>c.jsx("span",{className:"edm-column-resize-handle",role:"separator","aria-orientation":"vertical","aria-label":`Resize ${Z} column`,"aria-valuenow":Gt(I),"aria-valuemin":$p,"aria-valuemax":Fp,title:"Drag to resize · double-click to fit text",tabIndex:0,onPointerDown:R=>ta(I,R),onPointerMove:R=>kt(I,R),onPointerUp:R=>_a(I,R),onPointerCancel:R=>_a(I,R),onDoubleClick:R=>{R.preventDefault(),R.stopPropagation(),Ka(I)},onKeyDown:R=>Ct(I,R),"data-testid":`resize-column-${I}`});q.useEffect(()=>{u.current=!0;const I=Z=>{if(Z.key===`pid-mapping-studio:engineering-workspace:v2:${a}`)try{const R=Ii(a);l.current=R,o(R),g.current=ro(a),qe("")}catch{qe("Saved data changed and could not be read. Reload this page before editing.")}};return window.addEventListener("storage",I),()=>{u.current=!1,window.removeEventListener("storage",I)}},[a]);const Ma=async()=>{Qe(!0),Ta(!0),Me([]),xe(new Set),Nt(""),Fe("");try{const[I,Z]=await Promise.all([pc("PFD"),pc("P&ID")]);if(!u.current)return;Me([...I,...Z].sort((R,ne)=>R.discipline.localeCompare(ne.discipline)||R.aliasNumber-ne.aliasNumber)),xe(new Set)}catch{u.current&&Nt("Saved PDF list could not be read from this device. Close and retry.")}finally{u.current&&Ta(!1)}},Aa=async()=>{const I=Pe.filter(pe=>vt.has(pe.id)).map(pe=>pe.id);if(!I.length||Ut)return;const Z=Pe.filter(pe=>vt.has(pe.id)),R=Z.slice(0,5).map(pe=>`${pe.discipline} · ${pe.alias}${pe.originalName?` (${pe.originalName})`:""}`),ne=Z.length>R.length?` and ${Z.length-R.length} more`:"";if(window.confirm(`Permanently delete ${Z.length} selected PDF(s) and their saved text/OCR?

${R.join(`
`)}${ne}

EDE records and Legends will remain, but source PDF links for these files will no longer work.`)){ya(!0),Fe("");try{if(await af(I),!u.current)return;Me(pe=>pe.filter(ye=>!vt.has(ye.id))),xe(new Set),Fe(`Deleted ${I.length} selected PDF(s) and their text/OCR. EDE records and Legends were kept.`)}catch{u.current&&Fe("Selected PDFs could not be deleted. No success was reported.")}finally{u.current&&ya(!1)}}},je=p.find(I=>I.id===b)??null;q.useEffect(()=>{const I=new URLSearchParams(window.location.search).get("record");if(!I)return;let Z=I;try{Z=nf(I)}catch{}const R=p.find(ne=>ne.id===Z);R&&R.id!==b&&v(R.id)},[p,b]);const vn=q.useMemo(()=>{const I=x.trim().toLowerCase();return Object.fromEntries(cD.map(Z=>{const R={...we};delete R[Z];const ne=p.filter(pe=>(O==="All types"||pe.type===O)&&(!I||Object.values(pe).join(" ").toLowerCase().includes(I))&&sb(pe,R));return[Z,iD(ne,Z)]}))},[p,x,O,we]),aa=q.useMemo(()=>{const I=x.trim().toLowerCase();return p.filter(Z=>(O==="All types"||Z.type===O)&&(!I||Object.values(Z).join(" ").toLowerCase().includes(I))&&sb(Z,we))},[p,x,O,we]),Rt=q.useMemo(()=>[...aa].sort((I,Z)=>{for(const R of K){const ne=In(I,R).localeCompare(In(Z,R)||"—",void 0,{numeric:!0});if(ne)return ne}return In(I,oe.field).localeCompare(In(Z,oe.field),void 0,{numeric:!0})*oe.direction}),[aa,oe,K]),Be=Math.max(1,Math.ceil(Rt.length/ue)),st={fields:Ze,rows:Rt,groups:K},sn=jv(st),$a=Rt.slice(G*ue,(G+1)*ue);q.useEffect(()=>{$a.length&&!$a.some(I=>I.id===b)?v($a[0].id):!$a.length&&b&&v("")},[$a,b]),q.useEffect(()=>ae(I=>Math.min(I,Be-1)),[Be]);const En=I=>{if(r.error)return!1;try{return g.current=jp(a,I,g.current),l.current=I,o(I),qe(""),!0}catch(Z){return qe(Z instanceof Error&&Z.name!=="QuotaExceededError"?Z.message:"Device storage is full or unavailable. This change was not saved. Download a backup and free space."),!1}},jn=I=>En(s.map(Z=>Z.id===y.id?{...Z,rows:I}:Z)),Ia=(I,Z,R)=>{jn(p.map(ne=>ne.id===I?{...ne,[Z]:R}:ne))},qn=I=>{I.preventDefault();const Z=E.trim();if(!Z||s.some(ne=>ne.name.toLowerCase()===Z.toLowerCase())){qe("Enter a new, unique drawing reference.");return}const R={id:crypto.randomUUID(),name:Z,revision:A.trim()||"Rev 0",rows:[]};En([...s,R])&&(m(R.id),_(""),ae(0))},$r=I=>{if(I.preventDefault(),!y.id)return;const Z=rf(k,T,y.name);if(jn([...p,Z])){L(""),j(""),te("All types"),F({field:"itemTag",direction:1}),ce([]);const R=[...p,Z].sort((ne,pe)=>ne.itemTag.localeCompare(pe.itemTag,void 0,{numeric:!0})).findIndex(ne=>ne.id===Z.id);ae(Math.floor(R/ue)),v(Z.id)}},wn=()=>{!je||!window.confirm(`Delete record ${je.itemTag}? This cannot be undone without a backup.`)||jn(p.filter(I=>I.id!==je.id))&&v("")},on=async(I,Z)=>{if(I.size>5*1024*1024){qe("Import a file smaller than 5 MB.");return}try{const R=y.id,ne=await I.text();if(!u.current)return;if(Z==="csv"){const pe=l.current.find(Se=>Se.id===R);if(!pe)throw new Error("The target drawing no longer exists. Choose a drawing and try again.");const ye=r2(ne,pe.name);En(l.current.map(Se=>Se.id===R?{...Se,rows:[...Se.rows,...ye]}:Se))&&(j(""),te("All types"),ae(0))}else{const pe=e2(ne,a);En([...l.current,...pe])&&(m(pe[0]?.id??y.id),ae(0))}}catch(R){qe(R instanceof Error?R.message:"This file could not be imported. No records were changed.")}},Mn=I=>F(Z=>({field:I,direction:Z.field===I&&Z.direction===1?-1:1})),ln=(I,Z)=>{const R=vn[I].map(pe=>pe.value),ne=Z!==void 0&&R.every(pe=>Z.includes(pe))&&Z.length===R.length;M(pe=>{const ye={...pe};return Z===void 0||ne?delete ye[I]:ye[I]=Z,ye}),ae(0)},St=I=>ce(Z=>Z.includes(I)?Z:[...Z,I]),ia=I=>{I.preventDefault();const Z=I.dataTransfer.getData("text/engineering-field");rr.includes(Z)&&St(Z)},Fr=I=>{const Z=Math.max(0,Math.min(Be-1,I));ae(Z);const R=Rt.slice(Z*ue,(Z+1)*ue)[0];R&&v(R.id)},Fa=I=>{m(I),j(""),ae(0)},_t=async(I,Z=!1)=>{if(fe)return;const R=Z?{fields:rr,rows:s.flatMap(ye=>ye.rows),groups:[]}:st,ne=Z?"all-records":"current-view",pe={discipline:a==="pid"?"P&ID":"PFD",drawing:Z?"All drawings":y.name,revision:Z?void 0:y.revision,filter:Z?"All types":O,search:Z?"":x.trim(),sort:Z?"Drawing order":`${Dt[oe.field]} ${oe.direction===1?"ascending":"descending"}`};me(!0),he(""),ve("");try{const ye=I==="csv"?sD(R):await oD(R,pe);Ql(`engineering-${a}-${ne}.${I}`,ye,I==="csv"?"text/csv;charset=utf-8":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"),u.current&&he(`Prepared ${I==="csv"?"CSV":"Excel"}: ${R.rows.length} records · ${Z?"all records":"current view"}.`)}catch(ye){u.current&&ve(ye instanceof Error?ye.message:"Export could not be prepared. Your saved records have not changed.")}finally{u.current&&me(!1)}};return c.jsxs("main",{className:"edm-page","data-mobile-panel":tt,children:[c.jsxs("header",{className:"edm-topbar",children:[c.jsxs(ga,{href:`/workspace/${a}`,className:"edm-brand","data-testid":"link-edm-workspace",children:[c.jsx("span",{className:"edm-mark",children:"ED"}),c.jsxs("span",{children:["Engineering Data Manager",c.jsx("small",{children:"Mapping Studio / browser-local workspace"})]})]}),c.jsxs("div",{className:"edm-toplinks",children:[c.jsxs("nav",{className:"edm-disciplines","aria-label":"Discipline navigation",children:[c.jsx(ga,{href:"/workspace/pfd/engineering-data",className:a==="pfd"?"active":"","data-testid":"link-edm-pfd",children:"PFD"}),c.jsx(ga,{href:"/workspace/pid/engineering-data",className:a==="pid"?"active":"","data-testid":"link-edm-pid",children:"P&ID"})]}),c.jsxs("span",{className:"edm-local",children:[c.jsx(ir,{size:13}),"Saved on this device"]}),c.jsxs(ga,{href:`/workspace/${a}`,className:"btn subtle","aria-label":"Back to the PFD or P&ID workspace","data-testid":"link-back-workspace",children:[c.jsx(gb,{size:13})," Workspace"]})]})]}),c.jsxs("nav",{className:"edm-mobile-tabs","aria-label":"Engineering data panels",children:[c.jsx("button",{type:"button",className:tt==="catalog"?"active":"","aria-pressed":tt==="catalog",onClick:()=>bt("catalog"),"data-testid":"tab-edm-catalog",children:"Catalog"}),c.jsx("button",{type:"button",className:tt==="records"?"active":"","aria-pressed":tt==="records",onClick:()=>bt("records"),"data-testid":"tab-edm-records",children:"Records"}),c.jsx("button",{type:"button",className:tt==="properties"?"active":"","aria-pressed":tt==="properties",onClick:()=>bt("properties"),"data-testid":"tab-edm-properties",children:"Properties"})]}),c.jsxs("div",{className:"edm-titlebar",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"edm-eyebrow",children:[a==="pfd"?"PROCESS FLOW DIAGRAM":"PIPING & INSTRUMENTATION"," / YOUR RECORDS"]}),c.jsx("h1",{children:"Engineering data"}),c.jsx("p",{children:"Add or import your records. PFD and P&ID stay separate on this device."})]}),c.jsxs("div",{className:"edm-object-select",children:[c.jsx("span",{children:"Object type"}),c.jsx("select",{value:O,onChange:I=>{te(I.target.value),ae(0)},"aria-label":"Object type filter","data-testid":"select-object-type",children:lD.map(I=>c.jsx("option",{children:I},I))}),c.jsx(Or,{size:14})]})]}),c.jsxs("div",{className:"edm-file-actions",children:[c.jsxs("button",{className:"btn",disabled:!s.length,onClick:()=>Ql(`engineering-${a}-backup.json`,JA(a,s),"application/json"),"data-testid":"button-backup-data",children:[c.jsx(cs,{size:14})," Download backup"]}),c.jsxs("label",{className:"btn",children:[c.jsx(ds,{size:14})," Import backup",c.jsx("input",{type:"file",accept:".json,application/json","aria-label":"Import engineering backup",disabled:!!r.error,onChange:I=>{const Z=I.currentTarget.files?.[0];I.currentTarget.value="",Z&&on(Z,"backup")}})]}),c.jsx("button",{className:"btn",disabled:fe||!s.some(I=>I.rows.length),onClick:()=>{_t("csv",!0)},"data-testid":"button-report-all",children:"All records · CSV"}),c.jsx("button",{className:"btn",disabled:fe||!s.some(I=>I.rows.length),onClick:()=>{_t("xlsx",!0)},"data-testid":"button-report-all-excel",children:"All records · Excel"}),c.jsxs("button",{className:"btn danger",type:"button",onClick:()=>{Ma()},disabled:Ut,"data-testid":"button-manage-saved-pdfs",children:[c.jsx(is,{size:14}),"Select PDFs to delete"]}),r.error&&c.jsx("button",{className:"btn",onClick:()=>{try{const I=ro(a);I&&Ql(`engineering-${a}-raw.json`,I,"application/json")}catch{qe("Device storage cannot be accessed. The saved data has not been changed.")}},children:"Export raw backup"}),r.error&&c.jsx("button",{className:"btn danger",onClick:()=>{if(window.confirm("Delete unreadable engineering data for this discipline? Download a raw backup first. This cannot be undone and does not delete PDFs or the old demo data."))try{window.localStorage.removeItem(`pid-mapping-studio:engineering-workspace:v2:${a}`),window.location.reload()}catch{qe("Device storage cannot be cleared. The saved data has not been changed.")}},children:"Reset unreadable data"}),c.jsx("span",{children:"Local storage only · download backups regularly"})]}),Lt&&c.jsx("div",{className:"edm-pdf-clear-message",role:"status","data-testid":"status-pdf-clear",children:Lt}),nt&&c.jsx("div",{className:"edm-pdf-dialog-backdrop",children:c.jsxs("section",{className:"edm-pdf-dialog",role:"dialog","aria-modal":"true","aria-labelledby":"edm-pdf-dialog-title","data-testid":"dialog-manage-saved-pdfs",children:[c.jsxs("header",{children:[c.jsxs("div",{children:[c.jsx("span",{className:"edm-section-kicker",children:"DEVICE-LOCAL SOURCE FILES"}),c.jsx("h2",{id:"edm-pdf-dialog-title",children:"Choose PDFs to delete"}),c.jsx("p",{children:"Tick only files to remove. Unchecked PDFs stay saved."})]}),c.jsx("button",{className:"btn subtle",type:"button",disabled:Ut,"aria-label":"Close PDF selection",onClick:()=>Qe(!1),children:"Close"})]}),c.jsxs("div",{className:"edm-pdf-dialog-controls",children:[c.jsxs("span",{role:"status",children:[vt.size," selected of ",Pe.length]}),c.jsx("button",{className:"btn",type:"button",disabled:Jt||Ut||!Pe.length,onClick:()=>xe(new Set(Pe.map(I=>I.id))),children:"Select all"}),c.jsx("button",{className:"btn",type:"button",disabled:Ut||!vt.size,onClick:()=>xe(new Set),children:"Clear selection"})]}),c.jsx("div",{className:"edm-pdf-dialog-list",children:Jt?c.jsx("p",{role:"status",children:"Loading saved PDFs…"}):ea?c.jsx("p",{role:"alert",children:ea}):Pe.length?Pe.map(I=>c.jsxs("label",{className:"edm-pdf-dialog-item",children:[c.jsx("input",{type:"checkbox",checked:vt.has(I.id),disabled:Ut,onChange:Z=>xe(R=>{const ne=new Set(R);return Z.target.checked?ne.add(I.id):ne.delete(I.id),ne}),"aria-label":`Select ${I.discipline} ${I.alias} for deletion`,"data-testid":`checkbox-delete-pdf-${I.id}`}),c.jsxs("span",{children:[c.jsxs("strong",{children:[I.discipline," · ",I.alias]}),c.jsxs("small",{children:[I.originalName||"Original filename unavailable"," · ",I.pageCount," page(s) · ",Math.max(.01,I.size/(1024*1024)).toFixed(2)," MB"]})]})]},I.id)):c.jsx("p",{className:"edm-pdf-dialog-empty",children:"No saved PDFs on this device."})}),c.jsx("p",{className:"edm-pdf-dialog-warning",children:"Deleting removes the PDF and its saved text/OCR. EDE records and Legends stay, but links to deleted source PDFs will stop working."}),c.jsxs("footer",{children:[c.jsx("button",{className:"btn subtle",type:"button",disabled:Ut,onClick:()=>Qe(!1),children:"Cancel"}),c.jsxs("button",{className:"btn danger",type:"button",disabled:Ut||Jt||!vt.size,onClick:()=>{Aa()},"data-testid":"button-delete-selected-pdfs",children:[c.jsx(is,{size:14}),Ut?"Deleting…":`Delete selected (${vt.size})`]})]})]})}),c.jsxs("div",{className:"edm-workspace",children:[c.jsxs("aside",{className:"edm-catalog",children:[c.jsxs("div",{className:"edm-panel-head",children:[c.jsxs("span",{children:[c.jsx(Yp,{size:15})," Catalog"]}),c.jsx("span",{className:"edm-counter",children:s.length})]}),c.jsxs("div",{className:"edm-catalog-search",children:[c.jsx(Ai,{size:13}),c.jsx("input",{"aria-label":"Filter drawings",placeholder:"Filter drawings…",value:N,onChange:I=>P(I.target.value),"data-testid":"input-catalog-filter"})]}),c.jsxs("div",{className:"edm-catalog-label",children:["DRAWINGS · ",a.toUpperCase()]}),c.jsxs("div",{className:"edm-drawing-list",children:[s.filter(I=>I.name.toLowerCase().includes(N.toLowerCase())).map(I=>c.jsxs("button",{className:`edm-drawing-item ${y.id===I.id?"selected":""}`,onClick:()=>Fa(I.id),"data-testid":`button-drawing-${I.id}`,children:[c.jsx(or,{size:15}),c.jsxs("span",{children:[c.jsx("strong",{children:I.name}),c.jsxs("small",{children:[I.revision," · ",I.rows.length," records"]})]})]},I.id)),!s.some(I=>I.name.toLowerCase().includes(N.toLowerCase()))&&c.jsx("div",{className:"edm-empty",children:"No drawings match."})]}),c.jsxs("form",{className:"edm-create-drawing",onSubmit:qn,children:[c.jsxs("label",{children:["Drawing reference",c.jsx("input",{value:E,onChange:I=>_(I.target.value),maxLength:160,required:!0,placeholder:"e.g. PID-001","aria-label":"New drawing reference","data-testid":"input-new-drawing"})]}),c.jsxs("label",{children:["Revision",c.jsx("input",{value:A,onChange:I=>S(I.target.value),maxLength:80,"aria-label":"New drawing revision"})]}),c.jsxs("button",{className:"btn primary",disabled:!!r.error,"data-testid":"button-add-drawing",children:[c.jsx(Ti,{size:14})," Add drawing"]})]}),y.id&&c.jsxs("button",{className:"btn danger edm-delete-drawing",disabled:!!r.error,onClick:()=>{if(!window.confirm(`Delete drawing ${y.name} and its ${p.length} records? Download a backup first. This does not delete source PDFs.`))return;const I=s.filter(Z=>Z.id!==y.id);En(I)&&(m(I[0]?.id??""),v(""),ae(0))},"data-testid":"button-delete-drawing",children:[c.jsx(is,{size:14})," Delete drawing"]}),c.jsxs("div",{className:"edm-catalog-foot",children:["No invented sample records.",c.jsx("br",{}),"Source PDFs stay in your workspace."]})]}),c.jsxs("section",{className:"edm-main",children:[c.jsxs("section",{className:"edm-preview panel edm-source-summary",children:[c.jsxs("header",{children:[c.jsxs("div",{children:[c.jsx("span",{className:"edm-section-kicker",children:"ACTIVE DRAWING RECORD"}),c.jsx("strong",{"data-testid":"text-active-drawing",children:y.name})]}),c.jsx("span",{className:"edm-revision",children:y.revision})]}),c.jsx("p",{children:y.sourcePdfId?`${y.sourceAlias??"PDF"} tag candidates and clearly labelled values are stored here. Every extracted record needs review. Blank fields mean the PDF text/OCR did not provide a clear value.`:"Add records manually or import them from CSV. New PDF tag candidates appear here with a source page and a review status."}),c.jsxs(ga,{href:y.sourcePdfId?`/workspace/${a}?pdf=${encodeURIComponent(y.sourcePdfId)}&page=${encodeURIComponent(y.rows.find(I=>I.sourcePdfId)?.sourcePage||"1")}#pdf-workflow-title`:`/workspace/${a}`,className:"btn subtle",children:[c.jsx(or,{size:14})," ",y.sourcePdfId?"Open source PDF page":"View original PDFs"]}),c.jsxs("div",{className:"edm-autocad-status",role:"note",children:[c.jsx("strong",{children:"AutoCAD 2020: not connected."})," EDE extraction does not create a DWG."]})]}),c.jsxs("section",{className:"edm-editor panel",children:[c.jsxs("div",{className:"edm-editor-title",children:[c.jsxs("div",{children:[c.jsx("span",{className:"edm-section-kicker",children:"DATA WORKSPACE"}),c.jsx("h2",{children:"Engineering Data Editor"})]}),c.jsx("div",{className:"edm-type-chip",children:O})]}),c.jsxs("form",{className:"edm-add-record",onSubmit:$r,children:[c.jsxs("label",{children:["Object type",c.jsx("select",{value:k,onChange:I=>C(I.target.value),"aria-label":"New record type",children:_i.map(I=>c.jsx("option",{children:I},I))})]}),c.jsxs("label",{children:["Item tag",c.jsx("input",{value:T,onChange:I=>L(I.target.value),maxLength:160,required:!0,placeholder:"e.g. P-101","aria-label":"New item tag","data-testid":"input-new-tag"})]}),c.jsxs("button",{className:"btn primary",disabled:!y.id||!!r.error,"data-testid":"button-add-record",children:[c.jsx(Ti,{size:14})," Add record"]})]}),c.jsxs("div",{className:"edm-report-actions",children:[c.jsxs("button",{className:"btn",disabled:fe||!Rt.length,onClick:()=>{_t("csv")},"data-testid":"button-export-report",children:[c.jsx(cs,{size:14})," Current view · CSV"]}),c.jsxs("button",{className:"btn",disabled:fe||!Rt.length,onClick:()=>{_t("xlsx")},"data-testid":"button-export-excel",children:[c.jsx(cs,{size:14})," Current view · Excel"]}),c.jsxs("label",{className:"btn",children:[c.jsx(ds,{size:14})," Import CSV",c.jsx("input",{type:"file",accept:".csv,text/csv","aria-label":"Import engineering CSV",disabled:!y.id||!!r.error,onChange:I=>{const Z=I.currentTarget.files?.[0];I.currentTarget.value="",Z&&on(Z,"csv")}})]}),c.jsx("button",{className:"btn subtle",onClick:()=>Ql("engineering-import-template.csv",n2([]),"text/csv;charset=utf-8"),"data-testid":"button-csv-template",children:"CSV template"}),c.jsxs("button",{className:"btn danger",disabled:!je||!!r.error,onClick:wn,"data-testid":"button-delete-record",children:[c.jsx(is,{size:14})," Delete selected"]})]}),c.jsxs("div",{className:"edm-export-note","aria-live":"polite",children:[c.jsx("span",{children:"Current view: shown columns, filters, sorting and all matching rows across pages. Excel also includes group summaries. CSV has no visual formatting."}),fe&&c.jsx("strong",{role:"status",children:"Preparing export…"}),Y&&c.jsx("strong",{role:"status",children:Y}),Ae&&c.jsx("strong",{role:"alert",children:Ae})]}),c.jsx(rD,{order:ee,hidden:V,onChange:(I,Z)=>{z(I),ie(Z)}}),c.jsxs("div",{className:"edm-placement-legend","aria-label":"CAD placement status legend",children:[c.jsxs("span",{children:[c.jsx("i",{className:"available","aria-hidden":"true",children:"●"})," Available / not placed"]}),c.jsxs("span",{children:[c.jsx("i",{className:"current","aria-hidden":"true",children:"●"})," On this drawing"]}),c.jsxs("span",{children:[c.jsx("i",{className:"another","aria-hidden":"true",children:"●"})," On another drawing"]}),c.jsx("small",{children:"Based on the saved reference only; CAD is not connected for live verification."})]}),c.jsxs("div",{className:"edm-grid-toolbar",children:[c.jsxs("label",{className:"edm-global-search",children:[c.jsx(Ai,{size:14}),c.jsx("input",{placeholder:"Search all fields…","aria-label":"Search engineering data",value:x,onChange:I=>{j(I.target.value),ae(0)},"data-testid":"input-engineering-search"})]}),c.jsxs("span",{className:"edm-result-total","data-testid":"text-result-count",children:[aa.length," records"]}),c.jsxs("button",{className:"edm-toolbar-button",onClick:()=>{j(""),te("All types"),M({}),ae(0)},"data-testid":"button-clear-filters",children:[c.jsx(op,{size:14})," Clear filters"]})]}),c.jsxs("div",{className:"edm-groups",onDragOver:I=>I.preventDefault(),onDrop:ia,"data-testid":"drop-column-group",children:[c.jsx("span",{children:"GROUP BY"}),K.length?K.map(I=>c.jsxs("button",{onClick:()=>ce(Z=>Z.filter(R=>R!==I)),title:"Remove group",children:[Dt[I]," ",c.jsx("b",{children:"×"})]},I)):c.jsx("em",{children:"Drag a column header here to group records"})]}),c.jsxs("label",{className:"edm-group-select",children:["Add group",c.jsxs("select",{value:"","aria-label":"Add group",onChange:I=>{I.target.value&&(St(I.target.value),ae(0))},children:[c.jsx("option",{value:"",children:"Choose a column…"}),rr.filter(I=>!K.includes(I)).map(I=>c.jsx("option",{value:I,children:Dt[I]},I))]})]}),c.jsx("p",{className:"edm-table-sizing-help",children:"Drag a column edge to resize it. Double-click an edge to fit the text."}),sn.map(I=>c.jsxs("div",{className:"edm-group-summary",children:[c.jsx("strong",{children:I.label}),I.values.map(({value:Z,count:R})=>c.jsxs("span",{children:[Z,c.jsx("i",{children:R})]},Z))]},I.field)),c.jsx("div",{className:"edm-table-wrap",children:c.jsxs("table",{ref:Re,className:"edm-table",style:{width:U,minWidth:U},children:[c.jsx("colgroup",{children:qt.map(I=>c.jsx("col",{style:{width:Gt(I)}},I))}),c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsxs("th",{className:"edm-rownum",children:[c.jsx("div",{className:"edm-column-heading",children:c.jsx("span",{className:"edm-column-heading-label",children:"#"})}),xt("rowNumber","row number")]}),c.jsxs("th",{children:[c.jsxs("div",{className:"edm-column-heading",children:[c.jsx("span",{className:"edm-column-heading-label",children:"Object type"}),c.jsx(rb,{label:"Object type",options:vn.type,selectedValues:we.type,onApply:I=>ln("type",I)})]}),xt("type","Object type")]}),Ze.map(I=>c.jsxs("th",{draggable:!0,onDragStart:Z=>Z.dataTransfer.setData("text/engineering-field",I),children:[c.jsxs("div",{className:"edm-column-heading",children:[c.jsxs("button",{className:"edm-column-sort",title:eo[I],onClick:()=>Mn(I),"data-testid":`button-sort-${I}`,children:[Dt[I],c.jsx("span",{children:oe.field===I?oe.direction===1?"↑":"↓":"↕"})]}),c.jsx(rb,{label:Dt[I],options:vn[I],selectedValues:we[I],onApply:Z=>ln(I,Z)})]}),xt(I,Dt[I])]},I))]})}),c.jsxs("tbody",{children:[$a.map((I,Z)=>{const R=b===I.id,ne=QA(I,y),pe=ne==="current"?"On this drawing":ne==="another"?"On another drawing":"Available / not placed";return c.jsxs("tr",{className:R?"selected":"","data-stable-id":I.id,"data-placement-status":ne,onClick:()=>v(I.id),"data-testid":`row-engineering-${I.id}`,children:[c.jsx("td",{className:"edm-rownum",children:G*ue+Z+1}),c.jsx("td",{children:c.jsx("span",{className:`edm-type-badge ${I.type.toLowerCase().replace(/\s+/g,"-")}`,children:I.type})}),Ze.map(ye=>{const Se=In(I,ye);return ye==="notes"?c.jsx("td",{className:"edm-notes-cell",children:R?c.jsx("textarea",{"aria-label":`Notes for ${I.itemTag}`,rows:2,maxLength:2e3,value:Se,onClick:Ne=>Ne.stopPropagation(),onChange:Ne=>Ia(I.id,ye,Ne.target.value),"data-testid":`input-cell-${I.id}-${ye}`}):c.jsx("span",{title:Se,children:Se||"—"})},ye):ye==="itemTag"?c.jsxs("td",{className:"mono edm-item-tag-cell",children:[c.jsxs("span",{className:`edm-placement-indicator ${ne}`,"aria-label":`Placement: ${pe}`,title:`Placement: ${pe}`,children:[c.jsx("i",{"aria-hidden":"true",children:"●"}),c.jsx("span",{children:pe})]}),R?c.jsx("input",{className:"edm-item-tag-editor","aria-label":`${Dt[ye]} for ${I.itemTag}`,value:Se,onClick:Ne=>Ne.stopPropagation(),onChange:Ne=>Ia(I.id,ye,Ne.target.value),"data-testid":`input-cell-${I.id}-${ye}`}):c.jsx("span",{className:`edm-tag-value ${ne}`,"data-testid":`text-item-tag-${I.id}`,children:Se})]},ye):c.jsx("td",{className:ye==="stableId"?"mono":"",children:ye==="stableId"?c.jsx("span",{className:"edm-stable-id-value",title:Se,"aria-label":`Stable ID ${Se}`,children:Se}):R&&(ye==="reviewStatus"||ye==="groupStatus")?c.jsx("select",{"aria-label":`${Dt[ye]} for ${I.itemTag}`,value:Se,onClick:Ne=>Ne.stopPropagation(),onChange:Ne=>Ia(I.id,ye,Ne.target.value),"data-testid":`input-cell-${I.id}-${ye}`,children:(ye==="reviewStatus"?["Needs review","Reviewed","Manual"]:["","Start","Continue","Branch","Merge","End-of-Group"]).map(Ne=>c.jsx("option",{value:Ne,children:Ne||"Not set"},Ne))}):R?c.jsx("input",{"aria-label":`${Dt[ye]} for ${I.itemTag}`,value:Se,onClick:Ne=>Ne.stopPropagation(),onChange:Ne=>Ia(I.id,ye,Ne.target.value),"data-testid":`input-cell-${I.id}-${ye}`}):c.jsx("span",{title:Se,children:Se||"—"})},ye)})]},I.id)}),!$a.length&&c.jsx("tr",{children:c.jsx("td",{colSpan:Ze.length+2,children:c.jsx("div",{className:"edm-empty",children:"No records match these filters."})})})]})]})}),c.jsxs("footer",{className:"edm-pagination",children:[c.jsxs("span",{children:["Showing ",c.jsxs("strong",{children:[Rt.length?G*ue+1:0,"–",Math.min((G+1)*ue,Rt.length)]})," of ",c.jsx("strong",{children:Rt.length})]}),c.jsxs("label",{children:["Rows ",c.jsx("select",{value:ue,onChange:I=>{Ee(Number(I.target.value)),ae(0)},"aria-label":"Rows per page","data-testid":"select-page-size",children:[8,12,24,36].map(I=>c.jsx("option",{value:I,children:I},I))})," per page"]}),c.jsxs("div",{className:"edm-page-controls",children:[c.jsx("button",{disabled:G===0,onClick:()=>Fr(G-1),"aria-label":"Previous page","data-testid":"button-page-previous",children:c.jsx(mb,{size:15})}),c.jsxs("span",{children:["Page ",G+1," of ",Be]}),c.jsx("button",{disabled:G>=Be-1,onClick:()=>Fr(G+1),"aria-label":"Next page","data-testid":"button-page-next",children:c.jsx(zp,{size:15})})]})]})]})]}),c.jsxs("aside",{className:"edm-properties panel",children:[c.jsxs("div",{className:"edm-panel-head",children:[c.jsx("span",{children:"Properties"}),c.jsx("span",{className:"edm-counter",children:je?"EDIT":""})]}),c.jsxs("details",{className:"edm-field-guide",children:[c.jsx("summary",{children:"What do these fields mean?"}),c.jsx("dl",{children:rr.map(I=>c.jsxs("div",{children:[c.jsx("dt",{children:Dt[I]}),c.jsx("dd",{children:eo[I]})]},I))})]}),je&&c.jsxs("label",{className:"edm-record-type",children:["Object type",c.jsx("select",{value:je.type,"aria-label":"Selected record type",disabled:!!r.error,onChange:I=>jn(p.map(Z=>Z.id===je.id?{...Z,type:I.target.value}:Z)),children:_i.map(I=>c.jsx("option",{children:I},I))})]}),je?c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"edm-property-summary",children:[c.jsx("span",{className:"edm-property-icon",children:pD(je.type)}),c.jsxs("div",{children:[c.jsx("strong",{"data-testid":"text-selected-tag",children:je.itemTag}),c.jsxs("small",{children:[je.type," · ",y.revision]})]})]}),(je.sourcePdfId??y.sourcePdfId)&&c.jsxs(ga,{className:"btn subtle edm-source-locate",href:`/workspace/${a}?pdf=${encodeURIComponent(je.sourcePdfId??y.sourcePdfId??"")}&page=${encodeURIComponent(String(je.sourceLocations?.[0]?.pageNumber??je.sourcePage??"1"))}&record=${encodeURIComponent(je.id)}#pdf-workflow-title`,"data-testid":"link-selected-source-location",children:[c.jsx(or,{size:13})," Locate on source PDF",c.jsx("small",{children:je.sourceLocations?.length?`${je.sourceLocations.length} OCR location(s) · review required`:`Page ${je.sourcePage||"1"} · no exact position saved`})]}),c.jsxs("div",{className:"edm-stable-id-panel",children:[c.jsx("span",{children:"STABLE ID"}),c.jsx("code",{"data-testid":"text-stable-id",children:je.id}),c.jsx("small",{children:"Permanent record identity. It does not change with the tag or drawing."})]}),c.jsxs("div",{className:"edm-property-scroll",children:[c.jsx("div",{className:"edm-property-group",children:"IDENTIFICATION"}),["itemTag","tagPrefix","tagSequence","tagSuffix","equipmentClass","equipmentType","equipmentName","drawingRef"].map(I=>c.jsxs("label",{className:"edm-property-field",children:[c.jsx("span",{title:eo[I],children:Dt[I]}),c.jsx("input",{value:je[I],onChange:Z=>Ia(je.id,I,Z.target.value),"data-testid":`property-${I}`})]},I)),c.jsx("div",{className:"edm-property-group",children:"CAD PLACEMENT"}),c.jsxs("label",{className:"edm-property-field",children:[c.jsx("span",{title:eo.placementDrawingRef,children:Dt.placementDrawingRef}),c.jsx("input",{list:"edm-placement-drawings",value:je.placementDrawingRef,onChange:I=>Ia(je.id,"placementDrawingRef",I.target.value),"data-testid":"property-placementDrawingRef",placeholder:"Blank = available / not placed"}),c.jsx("small",{children:"Reference only. This browser is not connected to CAD geometry."})]}),c.jsx("datalist",{id:"edm-placement-drawings",children:s.map(I=>c.jsx("option",{value:I.name},I.id))}),c.jsx("div",{className:"edm-property-group",children:je.type==="Pipe Run"?"PIPE RUN & PROCESS":"PROCESS & CONNECTION"}),(je.type==="Pipe Run"?["nominalDiameter","plantGroup","fluidService","pipingMaterial","lineSpec","flow","flowDirection","heatTracing","insulation","fromTag","toTag","groupStatus","opcDrawing","connection","description"]:["nominalDiameter","pipingMaterial","lineSpec","flow","heatTracing","insulation","opcDrawing","connection","description"]).map(I=>{const Z=I;return c.jsxs("label",{className:"edm-property-field",children:[c.jsx("span",{title:eo[Z],children:Dt[Z]}),Z==="groupStatus"?c.jsx("select",{value:je.groupStatus,onChange:R=>Ia(je.id,"groupStatus",R.target.value),"aria-label":"Pipe run group status",children:["","Start","Continue","Branch","Merge","End-of-Group"].map(R=>c.jsx("option",{value:R,children:R||"Not set"},R))}):c.jsx("input",{value:je[Z],onChange:R=>Ia(je.id,Z,R.target.value),"data-testid":`property-${Z}`})]},Z)}),c.jsx("div",{className:"edm-property-group",children:"NOTES"}),c.jsxs("label",{className:"edm-property-field",children:[c.jsx("span",{title:eo.notes,children:Dt.notes}),c.jsx("textarea",{rows:5,maxLength:2e3,value:je.notes,onChange:I=>Ia(je.id,"notes",I.target.value),"data-testid":"property-notes"})]})]}),c.jsxs("div",{className:"edm-save-state",role:"status","data-testid":"status-local-save",children:[c.jsx("span",{})," Edits save automatically in this browser"]})]}):c.jsx("div",{className:"edm-empty",children:"Select a graphic or table row to inspect properties."})]})]}),c.jsxs("footer",{className:"edm-footnote",children:[c.jsx("span",{children:"© 2026 gaurav.cbiindia · DEVICE-LOCAL DATA"}),c.jsxs("span",{children:[p.length," records · ",y.name," · ",a.toUpperCase(),"-isolated browser storage"]})]}),Oe&&c.jsx("div",{className:"edm-storage-error",role:"alert","data-testid":"status-storage-error",children:Oe})]})}function fD({assetId:a,candidateId:r,blockName:s,entityType:o,description:l,disabled:u,onDescriptionChange:g}){const[f,m]=q.useState(null),[y,p]=q.useState("");q.useEffect(()=>{let v=!0;return m(null),p(""),ov(a).then(E=>{v&&m(E)},E=>{v&&p(E instanceof Error?E.message:"Preview could not be read.")}),()=>{v=!1}},[a]);const b=o==="directionArrow"?[]:(f?.nearbyLabels??[]).filter(v=>!ef(v));return c.jsxs("section",{className:"cad-block-review-visual","aria-label":`Identify block ${s}`,"data-testid":`preview-block-${r}`,children:[c.jsxs("div",{className:"cad-block-review-image",children:[f?.previewSvg?c.jsx("img",{src:`data:image/svg+xml;charset=utf-8,${encodeURIComponent(f.previewSvg)}`,alt:`DXF geometry preview of block ${s}`,"data-testid":`img-block-${r}`}):c.jsxs("div",{className:"cad-block-preview-empty",role:"status",children:[c.jsx("strong",{children:y?"Preview could not load":f?"Overview DXF needed":"Loading local preview…"}),c.jsx("span",{children:y||(f?"Run PIDEXPORTOVERVIEW on the original SOURCE drawing. Add its *_OVERVIEW.dxf to the existing extraction ZIP and import again. Do not repeat the full block extraction.":"")})]}),c.jsx("small",{children:"Visual aid only—not a fidelity check. Fonts, hatches, masks and some CAD entities may be simplified or absent."})]}),c.jsxs("div",{className:"cad-block-review-labels",children:[c.jsx("strong",{children:o==="directionArrow"?"Direction Arrow":"Nearby legend text"}),c.jsx("small",{children:o==="directionArrow"?"Kept as its own P&ID entity; no equipment, instrument, or component name is inferred from nearby text.":"Suggested by position, not confirmed identity. Multiple parts may share one assembly description."}),b.length?c.jsx("div",{className:"cad-block-label-choices",children:b.map((v,E)=>c.jsx("button",{type:"button",className:"btn subtle",disabled:u,onClick:()=>g(v),"data-testid":`button-use-label-${r}-${E}`,children:v},`${v}-${E}`))}):c.jsx("p",{"data-testid":`status-no-label-${r}`,children:o==="directionArrow"?f?.sourcePlacements?.length?`Source insert context retained: ${f.sourcePlacements.map(v=>`${v.layer}, ${v.rotationDegrees}° (${v.count})`).join("; ")}.`:"Source rotation and layer context will be used if an overview DXF is available.":f?.labelMatchAmbiguous?"Ambiguous: this block is used beside different legend labels. No item name is suggested; verify it from the source.":f?.labelMatchSkipped?"Skipped: this insert is on layer 0 or a primary process-pipe layer, so its nearby label is not used as an item mapping.":f?.previewSvg?"No nearby label found. Verify the source drawing and enter the description below.":"Label suggestions appear after an overview DXF is imported."}),c.jsxs("label",{children:[c.jsx("span",{children:"Confirmed item description"}),c.jsx("input",{value:l,onChange:v=>g(v.target.value),placeholder:"Verify the source, then enter the real item name",disabled:u,"data-testid":`input-item-description-${r}`})]}),c.jsx("small",{children:"Saved only when you approve this record. A label does not automatically choose a category or CAD layer."})]})]})}const $v={titleBlock:"Title block",layer:"Layer",textStyle:"Text style",linetype:"Linetype",dimensionStyle:"Dimension style",symbol:"Symbol",directionArrow:"Direction Arrow",legend:"Legend"};function gi(a){return $v[a]??"CAD standard"}function hD(a,r){if(a.proposedScope==="project"&&a.projectId){const s=[...new Set(r.filter(o=>o.proposedScope==="project"&&o.projectId).map(o=>o.projectId))].sort();return`Project ${String(s.indexOf(a.projectId)+1).padStart(2,"0")}`}if(a.proposedScope==="company"){const s=[...new Set(r.filter(o=>o.proposedScope==="company").map(o=>o.sourceGroup))].sort();return`Legends Library source ${String(s.indexOf(a.sourceGroup)+1).padStart(2,"0")}`}return"Unclassified source"}function lb(a,r){return`Project ${String(r.indexOf(a)+1).padStart(2,"0")}`}function Rn(a,r){return a.find(s=>s.label===r)?.value.trim()??""}function cb({value:a,disabled:r,onChange:s}){let o=null,l="";try{o=us(a)}catch(A){l=A instanceof Error?A.message:"Enter a valid X,Y outline."}const u=o?.map(([A])=>A)??[],g=o?.map(([,A])=>A)??[],f=Math.min(...u),m=Math.max(...u),y=Math.min(...g),p=Math.max(...g),b=m-f||1,v=p-y||1,E=9,_=o?.map(([A,S])=>`${E+(A-f)/b*(160-E*2)},${90-E-(S-y)/v*(90-E*2)}`).join(" ");return c.jsxs("label",{className:"candidate-fallback-category valve-mask-editor",children:[c.jsxs("span",{children:["Valve-body Wipeout outline ",c.jsx("small",{children:"Reviewed block-local X,Y points; do not include pipe tails. Separate points with semicolons."})]}),c.jsx("textarea",{value:a,onChange:A=>s(A.target.value),placeholder:"x,y; x,y; x,y; …","aria-label":"Valve-body Wipeout outline points",rows:3,disabled:r}),c.jsx("small",{className:"candidate-layer-help",children:"Enter vertices in order using the valve block’s local drawing units. The small preview shows only the mask contour, not the source CAD block."}),o&&_?c.jsx("svg",{className:"valve-mask-preview",viewBox:"0 0 160 90",role:"img","aria-label":"Preview of the saved valve mask outline",children:c.jsx("polygon",{points:_})}):c.jsx("small",{className:"candidate-layer-help",children:l}),c.jsx("small",{className:"candidate-layer-help",children:"The runner masks only inside this polygon, leaves the underlying Pipe Run continuous, and draws the valve block on top."})]})}function Pr(a,r){const s=Rn(a.item.fields,"Source discipline");if(s!=="PFD"&&s!=="P&ID"&&s!=="Shared")return[];const g=[...(a.proposedScope==="company"?"company":"project")==="project"&&a.projectId?r.projects[a.projectId]?.items??[]:[],...r.companyItems].filter(f=>{if(f.category!=="layer"||f.sourceKind!=="extracted-dwg"||f.reviewStatus!=="reviewed")return!1;const m=Rn(f.fields,"Source discipline");return s==="Shared"?m==="Shared":m==="Shared"||m===s}).map(f=>Rn(f.fields,"CAD name")).filter(f=>f&&f.toUpperCase()!=="0");return[...new Set(g)].sort((f,m)=>f.localeCompare(m))}function gD({library:a,reviewCandidates:r,onApproveCompany:s,onApproveProject:o,onDismiss:l,onUpdateReviewedItem:u,onSetCompanyDefault:g,onSetProjectDefault:f,storageNotice:m="",readOnly:y=!1,reviewOnly:p=!1,backHref:b="/"}){const[v,E]=q.useState("company"),[_,A]=q.useState(""),[S,T]=q.useState("all"),[L,k]=q.useState(""),[C,x]=q.useState(0),[j,N]=q.useState(""),[P,O]=q.useState({}),[te,G]=q.useState({}),[ae,ue]=q.useState({}),[Ee,oe]=q.useState({}),[F,K]=q.useState({}),[ce,we]=q.useState({}),M=20,ee=q.useMemo(()=>Object.keys(a.projects).sort(),[a.projects]),z=ee.includes(L)?L:ee[0]??"",V=r.filter(Y=>Y.status==="needs-review"),ie=r.filter(Y=>Y.status==="approved").length,ge=r.filter(Y=>Y.status==="dismissed").length,be=Y=>ce[Y.id]??Y.item.category,Ue=(Y,he)=>{const Ae=be(Y),ve=Y.item.sourceKind==="extracted-dwg"&&!!Y.item.fields.find(xe=>xe.label==="Block asset ID")?.value.trim(),Oe=(P[Y.id]??Y.item.fields.find(xe=>xe.label==="Fallback category")?.value??"").trim(),qe=te[Y.id]??Y.item.fields.find(xe=>xe.label==="Target CAD layer")?.value??"";if(Ae==="symbol"&&ve&&!Oe){N("Enter the real equipment category (such as pump or valve) before approving an extracted block.");return}if(Ae==="symbol"&&ve&&!Pr(Y,a).includes(qe)){N(Pr(Y,a).length?"Choose an approved non-zero CAD layer for this block before approving it.":"Approve a matching Equipment, Instrument, or other placement layer first. Layer 0 cannot be used for block placement.");return}const Pe=ae[Y.id]??Y.item.fields.find(xe=>xe.label==="Wipeout mask boundary")?.value??"";if(Ae==="symbol"&&Oe.toLowerCase()==="valve")try{us(Pe)}catch(xe){N(xe instanceof Error?xe.message:"Enter and review a valve-body Wipeout outline before approval.");return}N("");const Me=ve?Ae==="directionArrow"?[{label:"Entity type",value:"Direction Arrow"},{label:"Item description",value:F[Y.id]||"Direction Arrow"}]:[{label:"Fallback category",value:Oe},{label:"Target CAD layer",value:qe},{label:"Item description",value:F[Y.id]??Rn(Y.item.fields,"Item description")},...Oe.toLowerCase()==="valve"?[{label:"Wipeout mask boundary",value:Pe}]:[]]:void 0;(he==="company"?s:o)(Y.id,Me,ve?Ae:void 0)&&N(he==="company"?"Approved and added to the Legends Library.":"Approved and added to the project library.")},Re=Y=>{l(Y)&&N("Record dismissed from the review queue.")},ut=(Y,he)=>{const Ae=Ee[Y]??he.find(ve=>ve.label==="Wipeout mask boundary")?.value??"";try{us(Ae)}catch(ve){N(ve instanceof Error?ve.message:"Enter a valid valve-body mask outline.");return}u(Y,[{label:"Wipeout mask boundary",value:Ae}])&&N("Reviewed valve-body mask saved to the Legends Library.")},tt=q.useMemo(()=>{const Y=_.trim().toLowerCase();return V.filter(he=>{const Ae=be(he),ve=S==="all"||Ae===S,Oe=he.item.fields.some(qe=>`${qe.label} ${qe.value}`.toLowerCase().includes(Y));return ve&&(!Y||Oe||gi(Ae).toLowerCase().includes(Y))})},[V,_,S,ce]),bt=Math.max(1,Math.ceil(tt.length/M)),Ze=Math.min(C,bt-1),qt=tt.slice(Ze*M,(Ze+1)*M);q.useEffect(()=>x(0),[_,S]);const U=(v==="company"?a.companyItems:a.projects[z]?.items??[]).filter(Y=>{const he=_.trim().toLowerCase(),Ae=S==="all"||Y.category===S,ve=Y.fields.some(Oe=>`${Oe.label} ${Oe.value}`.toLowerCase().includes(he));return Ae&&(!he||ve||gi(Y.category).toLowerCase().includes(he))}),fe=(Y,he)=>{if(!ls.includes(he))return;const Ae=he,ve=a.companyItems.some(Oe=>Oe.category==="titleBlock"&&Oe.reviewStatus==="reviewed"&&(Oe.sheetSize===Ae||Oe.fields.some(qe=>qe.label==="Sheet size"&&qe.value===Ae)));if(Ae!==a.companyDefaults[Y]&&!ve){N(`Approve a company title-block mapping for ${Ae} before changing this default.`);return}N(""),g(Y,Ae)},me=(Y,he,Ae)=>{if(!ls.includes(Ae))return;const ve=Ae;if(![...a.projects[Y]?.items??[],...a.companyItems].some(Pe=>Pe.category==="titleBlock"&&Pe.reviewStatus==="reviewed"&&(Pe.sheetSize===ve||Pe.fields.some(Me=>Me.label==="Sheet size"&&Me.value===ve)))){N(`Approve a title-block mapping for ${ve} before saving this project default.`);return}N(""),f(Y,he,ve)};return c.jsxs("main",{className:`standards-page${p?" standards-review-only":""}`,children:[c.jsxs("header",{className:"standards-topbar",children:[c.jsxs(ga,{href:p?b:"/",className:"standards-brand","data-testid":"link-standards-home",children:[c.jsx("span",{className:"standards-mark",children:"PM"}),c.jsxs("span",{children:["Mapping Studio",c.jsx("small",{children:p?"Legends Library / review":"Drafting standards / browser-local"})]})]}),c.jsxs("div",{className:"standards-top-meta",children:[c.jsxs("span",{className:"standards-local",children:[c.jsx("i",{}),y?"Read only · storage issue":"Browser-local"]}),c.jsx("span",{className:"standards-version",children:"LIBRARY · 1.0"})]})]}),c.jsxs("div",{className:"standards-content",children:[c.jsxs("section",{className:"standards-intro",children:[c.jsxs("div",{children:[p&&c.jsxs(ga,{className:"standards-return",href:b,children:["← Back to ",b.endsWith("/pfd")?"PFD":"P&ID"," workspace"]}),c.jsxs("div",{className:"standards-eyebrow",children:[p?"Legends Library":"Standards library"," ",c.jsx("span",{children:"/"})," human review"]}),c.jsx("h1",{children:p?"Review extracted standards":"Drafting standards"}),c.jsx("p",{children:p?"Check extracted blocks, layers, text styles, and line types. Nothing becomes part of the Legends Library until you approve it.":"Inspect source-derived CAD values before they become defaults. Project choices stay separate from the Legends Library."})]}),c.jsxs("div",{className:"standards-local-seal",children:[c.jsx(ir,{size:15}),c.jsxs("span",{children:["LOCAL ONLY",c.jsx("small",{children:"Nothing is uploaded or shared"})]})]})]}),c.jsxs("div",{className:"standards-trust-note",children:[c.jsx(sp,{size:16}),c.jsxs("span",{children:[c.jsx("strong",{children:"Review before use."})," ",p?"Each extracted record remains pending until you approve it to the Legends Library or dismiss it. Source filenames are hidden.":"Source-derived values remain unapproved until you choose a scope. Company/client identifiers and source file names are hidden here."]}),c.jsxs("span",{className:"standards-schema",children:["SCHEMA ",a.schemaVersion]})]}),m&&c.jsx("div",{className:"standards-storage-banner",role:"alert",children:m}),c.jsxs("section",{className:"standards-metrics","aria-label":"Review summary",children:[c.jsxs("div",{className:"standards-metric metric-pending",children:[c.jsx("span",{className:"metric-icon",children:c.jsx(jr,{size:16})}),c.jsxs("span",{children:[c.jsx("small",{children:"Awaiting review"}),c.jsx("strong",{children:V.length.toString().padStart(2,"0")})]}),c.jsx("span",{className:"metric-note",children:"SOURCE MAPPINGS"})]}),c.jsxs("div",{className:"standards-metric",children:[c.jsx("span",{className:"metric-icon",children:c.jsx(Um,{size:16})}),c.jsxs("span",{children:[c.jsx("small",{children:"Approved from queue"}),c.jsx("strong",{children:ie.toString().padStart(2,"0")})]}),c.jsx("span",{className:"metric-note",children:"HUMAN CONFIRMED"})]}),c.jsxs("div",{className:"standards-metric",children:[c.jsx("span",{className:"metric-icon",children:c.jsx(Bp,{size:16})}),c.jsxs("span",{children:[c.jsx("small",{children:"Dismissed"}),c.jsx("strong",{children:ge.toString().padStart(2,"0")})]}),c.jsx("span",{className:"metric-note",children:"NOT IN LIBRARY"})]})]}),c.jsxs("div",{className:"standards-layout",children:[c.jsxs("section",{className:"standards-review panel",children:[c.jsxs("div",{className:"standards-panel-head",children:[c.jsxs("div",{children:[c.jsx("span",{className:"standards-kicker",children:"INBOX / SOURCE-DERIVED"}),c.jsxs("h2",{children:[c.jsx(Sw,{size:17}),"Review queue"]})]}),c.jsxs("span",{className:"standards-count",children:[V.length," pending"]})]}),c.jsxs("div",{className:"standards-controls",children:[c.jsxs("label",{className:"standards-search",children:[c.jsx(Ai,{size:14}),c.jsx("input",{value:_,onChange:Y=>A(Y.target.value),placeholder:"Search CAD field values…","aria-label":"Search standards","data-testid":"input-standards-search"})]}),c.jsxs("label",{className:"standards-filter",children:[c.jsx(op,{size:13}),c.jsxs("select",{"aria-label":"Filter by category",value:S,onChange:Y=>T(Y.target.value),"data-testid":"select-standards-category",children:[c.jsx("option",{value:"all",children:"All categories"}),Object.entries($v).map(([Y,he])=>c.jsx("option",{value:Y,children:he},Y))]}),c.jsx(Or,{size:13})]})]}),j&&c.jsx("div",{className:"standards-action-note",role:"status",children:j}),c.jsxs("div",{className:"standards-candidate-list",children:[qt.map(Y=>{const he=be(Y),Ae=Y.item.sourceKind==="extracted-dwg"&&!!Rn(Y.item.fields,"Block asset ID");return c.jsxs("article",{className:"candidate-card","data-testid":`candidate-${Y.id}`,children:[c.jsxs("div",{className:"candidate-top",children:[c.jsxs("div",{className:"candidate-category",children:[c.jsx("span",{className:"candidate-glyph",children:c.jsx(mi,{size:15})}),c.jsxs("span",{children:[c.jsx("strong",{children:gi(he)}),c.jsxs("small",{children:[hD(Y,r)," · ",Y.proposedScope==="project"?"Project proposal":Y.proposedScope==="company"?"Pending review":"Scope not classified"]})]})]}),c.jsxs("span",{className:"candidate-status",children:[c.jsx("i",{}),"Needs review"]})]}),Ae&&c.jsxs("label",{className:"candidate-fallback-category",children:[c.jsx("span",{children:"Review entity as"}),c.jsxs("select",{value:he==="directionArrow"?"directionArrow":"symbol",onChange:ve=>{N(""),we(Oe=>({...Oe,[Y.id]:ve.target.value}))},"aria-label":`Review entity type for ${Y.item.name}`,disabled:y,"data-testid":`select-entity-role-${Y.id}`,children:[c.jsx("option",{value:"symbol",children:"Equipment / instrument / component symbol"}),c.jsx("option",{value:"directionArrow",children:"Direction Arrow"})]}),he==="directionArrow"&&c.jsx("small",{children:"Kept separate from equipment matching. Source insert layers and rotations are retained for later pipe alignment."})]}),(he==="symbol"||he==="directionArrow")&&Y.item.sourceKind==="extracted-dwg"&&Rn(Y.item.fields,"Block asset ID")&&c.jsx(fD,{assetId:Rn(Y.item.fields,"Block asset ID"),candidateId:Y.id,blockName:Rn(Y.item.fields,"Block name"),entityType:he,description:F[Y.id]??(he==="directionArrow"?"Direction Arrow":Rn(Y.item.fields,"Item description")),disabled:y,onDescriptionChange:ve=>K(Oe=>({...Oe,[Y.id]:ve}))}),c.jsx("div",{className:"candidate-fields","aria-label":`${gi(he)} CAD standard values`,children:Y.item.fields.filter(ve=>he!=="directionArrow"||!["Fallback category","Target CAD layer","Wipeout mask boundary"].includes(ve.label)).map((ve,Oe)=>c.jsxs("div",{className:"candidate-field",children:[c.jsx("span",{children:ve.label}),c.jsx("strong",{children:ve.value||"—"})]},`${ve.label}-${Oe}`))}),he==="symbol"&&Ae&&c.jsxs(c.Fragment,{children:[c.jsxs("label",{className:"candidate-fallback-category",children:[c.jsxs("span",{children:["Fallback category ",c.jsx("small",{children:"Required for safe same-category substitution"})]}),c.jsx("input",{value:P[Y.id]??Y.item.fields.find(ve=>ve.label==="Fallback category")?.value??"",onChange:ve=>{N(""),O(Oe=>({...Oe,[Y.id]:ve.target.value}))},placeholder:"For example: pump, valve, or instrument","aria-label":`Fallback category for ${Y.item.name}`})]}),(P[Y.id]??Y.item.fields.find(ve=>ve.label==="Fallback category")?.value??"").trim().toLowerCase()==="valve"&&c.jsx(cb,{value:ae[Y.id]??Y.item.fields.find(ve=>ve.label==="Wipeout mask boundary")?.value??"",disabled:y,onChange:ve=>{N(""),ue(Oe=>({...Oe,[Y.id]:ve}))}}),c.jsxs("label",{className:"candidate-fallback-category",children:[c.jsxs("span",{children:["Target CAD layer ",c.jsx("small",{children:"Actual approved layer; layer 0 is not allowed"})]}),c.jsxs("select",{value:te[Y.id]??Y.item.fields.find(ve=>ve.label==="Target CAD layer")?.value??"",onChange:ve=>{N(""),G(Oe=>({...Oe,[Y.id]:ve.target.value}))},"aria-label":`Target CAD layer for ${Y.item.name}`,disabled:y||Pr(Y,a).length===0,children:[c.jsx("option",{value:"",children:Pr(Y,a).length?"Select an approved CAD layer…":"Approve a compatible layer first"}),Pr(Y,a).map(ve=>c.jsx("option",{value:ve,children:ve},ve))]}),c.jsx("small",{className:"candidate-layer-help",children:Pr(Y,a).length?"The AutoCAD runner will put the inserted block reference on this layer.":"Review and approve the matching source layer first. No layer is guessed automatically."}),c.jsx("small",{className:"candidate-layer-help",children:"Stated Legends layers: equipment uses EQUIP or f_EQUIP; instruments use f_Inst. Extract and approve the matching layer before it appears here."})]})]}),c.jsxs("div",{className:"candidate-actions",children:[c.jsx("span",{className:"candidate-scope-note",children:Y.proposedScope==="project"?"Approve into isolated project library":Y.proposedScope==="company"?"Approve to the Legends Library":"Unclassified source · project-only approval"}),(()=>{const ve=he==="symbol"&&Ae;return Y.proposedScope==="company"?c.jsxs("button",{className:"btn primary",onClick:()=>Ue(Y,"company"),disabled:y,title:ve&&Pr(Y,a).length===0?"Approve a matching non-zero layer first.":void 0,"data-testid":`button-approve-company-${Y.id}`,children:[c.jsx(to,{size:14}),"Approve to Legends Library"]}):c.jsxs("button",{className:"btn primary",onClick:()=>Ue(Y,"project"),disabled:y,title:ve&&Pr(Y,a).length===0?"Approve a matching non-zero layer first.":void 0,"data-testid":`button-approve-project-${Y.id}`,children:[c.jsx(to,{size:14}),"Approve to project"]})})(),c.jsx("button",{className:"btn subtle",onClick:()=>Re(Y.id),disabled:y,"data-testid":`button-dismiss-${Y.id}`,children:"Dismiss"})]})]},Y.id)}),!qt.length&&c.jsxs("div",{className:"standards-empty",children:[c.jsx("span",{className:"empty-seal",children:V.length?c.jsx(Ai,{size:20}):c.jsx(Um,{size:20})}),c.jsx("strong",{children:V.length?"No source mappings match":"Review queue is clear"}),c.jsx("p",{children:V.length?"Try another field value or category.":"New source-derived standards will appear here for human review."}),_||S!=="all"?c.jsx("button",{className:"btn subtle",onClick:()=>{A(""),T("all")},children:"Clear filters"}):null]})]}),tt.length>M&&c.jsxs("div",{className:"candidate-pagination",children:[c.jsxs("span",{children:["Showing ",Ze*M+1,"–",Math.min((Ze+1)*M,tt.length)," of ",tt.length," matching mappings"]}),c.jsxs("div",{children:[c.jsx("button",{className:"btn subtle",onClick:()=>x(Y=>Math.max(0,Y-1)),disabled:Ze===0,children:"Previous"}),c.jsxs("span",{children:["Page ",Ze+1," of ",bt]}),c.jsx("button",{className:"btn subtle",onClick:()=>x(Y=>Math.min(bt-1,Y+1)),disabled:Ze>=bt-1,children:"Next"})]})]}),c.jsxs("footer",{className:"standards-list-foot",children:[c.jsx("span",{children:"CAD field values only"}),c.jsx("span",{children:"Source labels anonymized"})]})]}),!p&&c.jsxs("aside",{className:"standards-side",children:[c.jsxs("section",{className:"defaults-panel panel",children:[c.jsx("div",{className:"standards-panel-head",children:c.jsxs("div",{children:[c.jsx("span",{className:"standards-kicker",children:"ACTIVE CONFIGURATION"}),c.jsxs("h2",{children:[c.jsx(op,{size:16}),"Sheet-size defaults"]})]})}),c.jsxs("div",{className:"default-scope-tabs",role:"tablist","aria-label":"Defaults scope",children:[c.jsx("button",{role:"tab","aria-selected":v==="company",className:v==="company"?"selected":"",onClick:()=>E("company"),children:"Company"}),c.jsxs("button",{role:"tab","aria-selected":v==="projects",className:v==="projects"?"selected":"",onClick:()=>E("projects"),children:["Projects ",c.jsx("span",{children:ee.length})]})]}),v==="projects"&&c.jsx("div",{className:"project-picker",children:ee.length?c.jsxs("label",{children:[c.jsx("span",{children:"PROJECT LIBRARY"}),c.jsxs("div",{children:[c.jsx("select",{value:z,onChange:Y=>k(Y.target.value),"aria-label":"Select project library",children:ee.map(Y=>c.jsx("option",{value:Y,children:lb(Y,ee)},Y))}),c.jsx(Or,{size:14})]})]}):c.jsxs("div",{className:"project-none",children:[c.jsx("span",{className:"empty-seal",children:c.jsx(mi,{size:17})}),c.jsx("strong",{children:"No project overrides yet"}),c.jsx("small",{children:"Project-specific standards will appear here once available."})]})}),c.jsxs("div",{className:"default-table",children:[c.jsxs("div",{className:"default-table-head",children:[c.jsx("span",{children:"DRAWING PURPOSE"}),c.jsx("span",{children:"SIZE"})]}),Ep.map(Y=>{const he=v==="projects"&&z?a.projects[z]?.defaults[Y]:void 0,Ae=he??a.companyDefaults[Y];return c.jsxs("div",{className:"default-row",children:[c.jsxs("div",{children:[c.jsx("strong",{children:Y}),v==="projects"&&c.jsx("small",{children:he?"Project override":"Inherited company default"})]}),v==="company"?c.jsxs("label",{className:"size-select",children:[c.jsx("select",{"aria-label":`${Y} company sheet size`,value:a.companyDefaults[Y],onChange:ve=>fe(Y,ve.target.value),disabled:y,children:ls.map(ve=>c.jsx("option",{value:ve,children:ve},ve))}),c.jsx(Or,{size:13})]}):z?c.jsxs("label",{className:`size-select ${he?"override":""}`,children:[c.jsx("select",{"aria-label":`${Y} project sheet size`,value:Ae,onChange:ve=>me(z,Y,ve.target.value),disabled:y,children:ls.map(ve=>c.jsx("option",{value:ve,children:ve},ve))}),c.jsx(Or,{size:13})]}):c.jsx("span",{className:"default-value",children:"—"})]},Y)})]}),c.jsxs("div",{className:"defaults-note",children:[c.jsx(sp,{size:14}),c.jsx("span",{children:"Project selections change only that project. Legends Library defaults remain unchanged."})]})]}),c.jsxs("section",{className:"library-panel panel",children:[c.jsxs("div",{className:"standards-panel-head",children:[c.jsxs("div",{children:[c.jsx("span",{className:"standards-kicker",children:"APPROVED STANDARDS"}),c.jsxs("h2",{children:[c.jsx(mi,{size:16}),v==="company"?"Legends Library":"Project library"]})]}),c.jsx("span",{className:"standards-count",children:U.length})]}),c.jsxs("div",{className:"approved-list",children:[U.map(Y=>c.jsxs("article",{className:"approved-item",children:[c.jsxs("div",{className:"approved-item-head",children:[c.jsx("span",{className:"approved-glyph",children:c.jsx(to,{size:13})}),c.jsxs("div",{children:[c.jsx("strong",{children:gi(Y.category)}),c.jsx("small",{children:v==="company"?"Legends Library standard":`${lb(z,ee)} · project-only`})]})]}),c.jsx("div",{className:"approved-fields",children:Y.fields.map((he,Ae)=>c.jsxs("div",{children:[c.jsx("span",{children:he.label}),c.jsx("strong",{children:he.value||"—"})]},`${he.label}-${Ae}`))}),Y.category==="symbol"&&Y.sourceKind==="extracted-dwg"&&Rn(Y.fields,"Fallback category").toLowerCase()==="valve"&&c.jsxs(c.Fragment,{children:[c.jsx(cb,{value:Ee[Y.id]??Y.fields.find(he=>he.label==="Wipeout mask boundary")?.value??"",disabled:y,onChange:he=>{N(""),oe(Ae=>({...Ae,[Y.id]:he}))}}),c.jsx("div",{className:"approved-mask-actions",children:c.jsxs("button",{type:"button",className:"btn primary",disabled:y,onClick:()=>ut(Y.id,Y.fields),"data-testid":`button-save-valve-mask-${Y.id}`,children:[c.jsx(to,{size:13}),"Save reviewed outline"]})})]})]},Y.id)),!U.length&&c.jsxs("div",{className:"approved-empty",children:[c.jsx("span",{className:"empty-seal",children:c.jsx(mi,{size:18})}),c.jsx("strong",{children:v==="company"?"No approved Legends Library standards":"No standards in this project"}),c.jsx("small",{children:v==="company"?"Review and approve source mappings to build the Legends Library.":"Project-approved standards remain isolated from Legends Library defaults."})]})]}),c.jsxs("footer",{className:"library-foot",children:[c.jsx("span",{children:"Visible values are standards fields"}),c.jsx("span",{children:"Descriptions hidden"})]})]})]})]}),c.jsxs("footer",{className:"standards-page-foot",children:[c.jsx("span",{children:"LOCAL-FIRST ENGINEERING WORKSPACE"}),c.jsx("span",{children:p?"Only approved mappings are offered to the CAD runner":"Legends Library and project standards are reviewed separately"})]})]})]})}function db({backHref:a}){const[r]=q.useState(()=>{try{return{library:_n(),canSave:!0,error:""}}catch(S){return{library:kS(),canSave:!1,error:S instanceof Error?S.message:"The local standards library could not be loaded."}}}),[s,o]=q.useState(r.library),l=q.useRef(r.library),[u,g]=q.useState(r.canSave),[f,m]=q.useState(r.error),y=S=>{if(!u)return m("The local library could not be read safely. Its saved contents were left unchanged."),!1;let T;try{T=S(l.current)}catch(L){return m(L instanceof Error?L.message:"The standards change could not be applied."),!1}try{return Ci(T),l.current=T,o(T),m(""),!0}catch(L){const k=L instanceof Error?L.message:"The standards change could not be saved locally.";return k.startsWith("This browser could not save the CAD standards locally.")&&g(!1),m(k),!1}},p=(S,T,L)=>y(k=>cc(k,S,"company",T,L)),b=(S,T,L)=>y(k=>cc(k,S,"project",T,L)),v=(S,T)=>y(L=>zS(L,S,T)),E=S=>y(T=>YS(T,S)),_=(S,T)=>y(L=>qS(L,S,T)),A=(S,T,L)=>{const k=l.current.projects[S]?.projectName??`Project ${String(Object.keys(l.current.projects).sort().indexOf(S)+1).padStart(2,"0")}`;y(C=>HS(C,S,k,T,L))};return c.jsx(gD,{library:s,reviewCandidates:s.reviewCandidates,reviewOnly:!0,backHref:a,onApproveCompany:p,onApproveProject:b,onUpdateReviewedItem:v,onDismiss:E,onSetCompanyDefault:_,onSetProjectDefault:A,storageNotice:f,readOnly:!u})}const mD="/pid-mapping-studio-app/".replace(/\/$/,"");function yD(){const[a]=xb();return a==="/admin/library"||a.startsWith("/sign-in")||a.startsWith("/sign-up")?c.jsx(yx,{to:"/"}):a==="/portal"||a==="/library"||a==="/"?c.jsx(C1,{}):a==="/workspace/pfd"?c.jsx(ab,{discipline:"pfd"}):a==="/workspace/pid"?c.jsx(ab,{discipline:"pid"}):a==="/workspace/pfd/engineering-data"?c.jsx(ib,{discipline:"pfd"}):a==="/workspace/pid/engineering-data"?c.jsx(ib,{discipline:"pid"}):a==="/standards-review/pfd"?c.jsx(db,{backHref:"/workspace/pfd"}):a==="/standards-review/pid"?c.jsx(db,{backHref:"/workspace/pid"}):c.jsx(R1,{})}function bD(){return c.jsx(mx,{base:mD,children:c.jsx(N1,{children:c.jsx(yD,{})})})}Up.createRoot(document.getElementById("root"),{onCaughtError:(a,r)=>{console.error(a,r.componentStack)}}).render(c.jsx(bD,{}));export{mn as _,vD as a,GS as c,Li as g,Qp as v,wD as w};
