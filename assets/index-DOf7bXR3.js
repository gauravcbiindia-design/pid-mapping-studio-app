const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-DmCf8Zbp.js","assets/_commonjs-dynamic-modules-TDtrdbi3.js","assets/exceljs.min-C_dqpDLZ.js"])))=>i.map(i=>d[i]);
function bc(t,r){for(var s=0;s<r.length;s++){const o=r[s];if(typeof o!="string"&&!Array.isArray(o)){for(const l in o)if(l!=="default"&&!(l in t)){const p=Object.getOwnPropertyDescriptor(o,l);p&&Object.defineProperty(t,l,p.get?p:{enumerable:!0,get:()=>o[l]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const p of l)if(p.type==="childList")for(const g of p.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&o(g)}).observe(document,{childList:!0,subtree:!0});function s(l){const p={};return l.integrity&&(p.integrity=l.integrity),l.referrerPolicy&&(p.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?p.credentials="include":l.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function o(l){if(l.ep)return;l.ep=!0;const p=s(l);fetch(l.href,p)}})();var SD=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Oi(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}function fb(t){if(Object.prototype.hasOwnProperty.call(t,"__esModule"))return t;var r=t.default;if(typeof r=="function"){var s=function o(){var l=!1;try{l=this instanceof o}catch{}return l?Reflect.construct(r,arguments,this.constructor):r.apply(this,arguments)};s.prototype=r.prototype}else s={};return Object.defineProperty(s,"__esModule",{value:!0}),Object.keys(t).forEach(function(o){var l=Object.getOwnPropertyDescriptor(t,o);Object.defineProperty(s,o,l.get?l:{enumerable:!0,get:function(){return t[o]}})}),s}var _u={exports:{}},li={};var km;function BE(){if(km)return li;km=1;var t=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function s(o,l,p){var g=null;if(p!==void 0&&(g=""+p),l.key!==void 0&&(g=""+l.key),"key"in l){p={};for(var f in l)f!=="key"&&(p[f]=l[f])}else p=l;return l=p.ref,{$$typeof:t,type:o,key:g,ref:l!==void 0?l:null,props:p}}return li.Fragment=r,li.jsx=s,li.jsxs=s,li}var Pm;function zE(){return Pm||(Pm=1,_u.exports=BE()),_u.exports}var c=zE();const YE=Oi(c),HE=bc({__proto__:null,default:YE},[c]);var Iu={exports:{}},ci={},Lu={exports:{}},ku={};var Om;function VE(){return Om||(Om=1,(function(t){function r(F,K){var le=F.length;F.push(K);e:for(;0<le;){var Ee=le-1>>>1,q=F[Ee];if(0<l(q,K))F[Ee]=K,F[le]=q,le=Ee;else break e}}function s(F){return F.length===0?null:F[0]}function o(F){if(F.length===0)return null;var K=F[0],le=F.pop();if(le!==K){F[0]=le;e:for(var Ee=0,q=F.length,ee=q>>>1;Ee<ee;){var z=2*(Ee+1)-1,V=F[z],oe=z+1,ge=F[oe];if(0>l(V,le))oe<q&&0>l(ge,V)?(F[Ee]=ge,F[oe]=le,Ee=oe):(F[Ee]=V,F[z]=le,Ee=z);else if(oe<q&&0>l(ge,le))F[Ee]=ge,F[oe]=le,Ee=oe;else break e}}return K}function l(F,K){var le=F.sortIndex-K.sortIndex;return le!==0?le:F.id-K.id}if(t.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var p=performance;t.unstable_now=function(){return p.now()}}else{var g=Date,f=g.now();t.unstable_now=function(){return g.now()-f}}var m=[],y=[],u=1,b=null,v=3,E=!1,R=!1,T=!1,S=!1,A=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function C(F){for(var K=s(y);K!==null;){if(K.callback===null)o(y);else if(K.startTime<=F)o(y),K.sortIndex=K.expirationTime,r(m,K);else break;K=s(y)}}function x(F){if(T=!1,C(F),!R)if(s(m)!==null)R=!0,O||(O=!0,ae());else{var K=s(y);K!==null&&se(x,K.startTime-F)}}var O=!1,N=-1,k=5,P=-1;function te(){return S?!0:!(t.unstable_now()-P<k)}function X(){if(S=!1,O){var F=t.unstable_now();P=F;var K=!0;try{e:{R=!1,T&&(T=!1,I(N),N=-1),E=!0;var le=v;try{t:{for(C(F),b=s(m);b!==null&&!(b.expirationTime>F&&te());){var Ee=b.callback;if(typeof Ee=="function"){b.callback=null,v=b.priorityLevel;var q=Ee(b.expirationTime<=F);if(F=t.unstable_now(),typeof q=="function"){b.callback=q,C(F),K=!0;break t}b===s(m)&&o(m),C(F)}else o(m);b=s(m)}if(b!==null)K=!0;else{var ee=s(y);ee!==null&&se(x,ee.startTime-F),K=!1}}break e}finally{b=null,v=le,E=!1}K=void 0}}finally{K?ae():O=!1}}}var ae;if(typeof L=="function")ae=function(){L(X)};else if(typeof MessageChannel<"u"){var de=new MessageChannel,ve=de.port2;de.port1.onmessage=X,ae=function(){ve.postMessage(null)}}else ae=function(){A(X,0)};function se(F,K){N=A(function(){F(t.unstable_now())},K)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(F){F.callback=null},t.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):k=0<F?Math.floor(1e3/F):5},t.unstable_getCurrentPriorityLevel=function(){return v},t.unstable_next=function(F){switch(v){case 1:case 2:case 3:var K=3;break;default:K=v}var le=v;v=K;try{return F()}finally{v=le}},t.unstable_requestPaint=function(){S=!0},t.unstable_runWithPriority=function(F,K){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var le=v;v=F;try{return K()}finally{v=le}},t.unstable_scheduleCallback=function(F,K,le){var Ee=t.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?Ee+le:Ee):le=Ee,F){case 1:var q=-1;break;case 2:q=250;break;case 5:q=1073741823;break;case 4:q=1e4;break;default:q=5e3}return q=le+q,F={id:u++,callback:K,priorityLevel:F,startTime:le,expirationTime:q,sortIndex:-1},le>Ee?(F.sortIndex=le,r(y,F),s(m)===null&&F===s(y)&&(T?(I(N),N=-1):T=!0,se(x,le-Ee))):(F.sortIndex=q,r(m,F),R||E||(R=!0,O||(O=!0,ae()))),F},t.unstable_shouldYield=te,t.unstable_wrapCallback=function(F){var K=v;return function(){var le=v;v=K;try{return F.apply(this,arguments)}finally{v=le}}}})(ku)),ku}var jm;function GE(){return jm||(jm=1,Lu.exports=VE()),Lu.exports}var Pu={exports:{}},Ue={};var qm;function XE(){if(qm)return Ue;qm=1;var t=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),p=Symbol.for("react.consumer"),g=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),y=Symbol.for("react.memo"),u=Symbol.for("react.lazy"),b=Symbol.iterator;function v(q){return q===null||typeof q!="object"?null:(q=b&&q[b]||q["@@iterator"],typeof q=="function"?q:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R=Object.assign,T={};function S(q,ee,z){this.props=q,this.context=ee,this.refs=T,this.updater=z||E}S.prototype.isReactComponent={},S.prototype.setState=function(q,ee){if(typeof q!="object"&&typeof q!="function"&&q!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,q,ee,"setState")},S.prototype.forceUpdate=function(q){this.updater.enqueueForceUpdate(this,q,"forceUpdate")};function A(){}A.prototype=S.prototype;function I(q,ee,z){this.props=q,this.context=ee,this.refs=T,this.updater=z||E}var L=I.prototype=new A;L.constructor=I,R(L,S.prototype),L.isPureReactComponent=!0;var C=Array.isArray,x={H:null,A:null,T:null,S:null,V:null},O=Object.prototype.hasOwnProperty;function N(q,ee,z,V,oe,ge){return z=ge.ref,{$$typeof:t,type:q,key:ee,ref:z!==void 0?z:null,props:ge}}function k(q,ee){return N(q.type,ee,void 0,void 0,void 0,q.props)}function P(q){return typeof q=="object"&&q!==null&&q.$$typeof===t}function te(q){var ee={"=":"=0",":":"=2"};return"$"+q.replace(/[=:]/g,function(z){return ee[z]})}var X=/\/+/g;function ae(q,ee){return typeof q=="object"&&q!==null&&q.key!=null?te(""+q.key):ee.toString(36)}function de(){}function ve(q){switch(q.status){case"fulfilled":return q.value;case"rejected":throw q.reason;default:switch(typeof q.status=="string"?q.then(de,de):(q.status="pending",q.then(function(ee){q.status==="pending"&&(q.status="fulfilled",q.value=ee)},function(ee){q.status==="pending"&&(q.status="rejected",q.reason=ee)})),q.status){case"fulfilled":return q.value;case"rejected":throw q.reason}}throw q}function se(q,ee,z,V,oe){var ge=typeof q;(ge==="undefined"||ge==="boolean")&&(q=null);var ye=!1;if(q===null)ye=!0;else switch(ge){case"bigint":case"string":case"number":ye=!0;break;case"object":switch(q.$$typeof){case t:case r:ye=!0;break;case u:return ye=q._init,se(ye(q._payload),ee,z,V,oe)}}if(ye)return oe=oe(q),ye=V===""?"."+ae(q,0):V,C(oe)?(z="",ye!=null&&(z=ye.replace(X,"$&/")+"/"),se(oe,ee,z,"",function(gt){return gt})):oe!=null&&(P(oe)&&(oe=k(oe,z+(oe.key==null||q&&q.key===oe.key?"":(""+oe.key).replace(X,"$&/")+"/")+ye)),ee.push(oe)),1;ye=0;var ze=V===""?".":V+":";if(C(q))for(var Ce=0;Ce<q.length;Ce++)V=q[Ce],ge=ze+ae(V,Ce),ye+=se(V,ee,z,ge,oe);else if(Ce=v(q),typeof Ce=="function")for(q=Ce.call(q),Ce=0;!(V=q.next()).done;)V=V.value,ge=ze+ae(V,Ce++),ye+=se(V,ee,z,ge,oe);else if(ge==="object"){if(typeof q.then=="function")return se(ve(q),ee,z,V,oe);throw ee=String(q),Error("Objects are not valid as a React child (found: "+(ee==="[object Object]"?"object with keys {"+Object.keys(q).join(", ")+"}":ee)+"). If you meant to render a collection of children, use an array instead.")}return ye}function F(q,ee,z){if(q==null)return q;var V=[],oe=0;return se(q,V,"","",function(ge){return ee.call(z,ge,oe++)}),V}function K(q){if(q._status===-1){var ee=q._result;ee=ee(),ee.then(function(z){(q._status===0||q._status===-1)&&(q._status=1,q._result=z)},function(z){(q._status===0||q._status===-1)&&(q._status=2,q._result=z)}),q._status===-1&&(q._status=0,q._result=ee)}if(q._status===1)return q._result.default;throw q._result}var le=typeof reportError=="function"?reportError:function(q){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ee=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof q=="object"&&q!==null&&typeof q.message=="string"?String(q.message):String(q),error:q});if(!window.dispatchEvent(ee))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",q);return}console.error(q)};function Ee(){}return Ue.Children={map:F,forEach:function(q,ee,z){F(q,function(){ee.apply(this,arguments)},z)},count:function(q){var ee=0;return F(q,function(){ee++}),ee},toArray:function(q){return F(q,function(ee){return ee})||[]},only:function(q){if(!P(q))throw Error("React.Children.only expected to receive a single React element child.");return q}},Ue.Component=S,Ue.Fragment=s,Ue.Profiler=l,Ue.PureComponent=I,Ue.StrictMode=o,Ue.Suspense=m,Ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,Ue.__COMPILER_RUNTIME={__proto__:null,c:function(q){return x.H.useMemoCache(q)}},Ue.cache=function(q){return function(){return q.apply(null,arguments)}},Ue.cloneElement=function(q,ee,z){if(q==null)throw Error("The argument must be a React element, but you passed "+q+".");var V=R({},q.props),oe=q.key,ge=void 0;if(ee!=null)for(ye in ee.ref!==void 0&&(ge=void 0),ee.key!==void 0&&(oe=""+ee.key),ee)!O.call(ee,ye)||ye==="key"||ye==="__self"||ye==="__source"||ye==="ref"&&ee.ref===void 0||(V[ye]=ee[ye]);var ye=arguments.length-2;if(ye===1)V.children=z;else if(1<ye){for(var ze=Array(ye),Ce=0;Ce<ye;Ce++)ze[Ce]=arguments[Ce+2];V.children=ze}return N(q.type,oe,void 0,void 0,ge,V)},Ue.createContext=function(q){return q={$$typeof:g,_currentValue:q,_currentValue2:q,_threadCount:0,Provider:null,Consumer:null},q.Provider=q,q.Consumer={$$typeof:p,_context:q},q},Ue.createElement=function(q,ee,z){var V,oe={},ge=null;if(ee!=null)for(V in ee.key!==void 0&&(ge=""+ee.key),ee)O.call(ee,V)&&V!=="key"&&V!=="__self"&&V!=="__source"&&(oe[V]=ee[V]);var ye=arguments.length-2;if(ye===1)oe.children=z;else if(1<ye){for(var ze=Array(ye),Ce=0;Ce<ye;Ce++)ze[Ce]=arguments[Ce+2];oe.children=ze}if(q&&q.defaultProps)for(V in ye=q.defaultProps,ye)oe[V]===void 0&&(oe[V]=ye[V]);return N(q,ge,void 0,void 0,null,oe)},Ue.createRef=function(){return{current:null}},Ue.forwardRef=function(q){return{$$typeof:f,render:q}},Ue.isValidElement=P,Ue.lazy=function(q){return{$$typeof:u,_payload:{_status:-1,_result:q},_init:K}},Ue.memo=function(q,ee){return{$$typeof:y,type:q,compare:ee===void 0?null:ee}},Ue.startTransition=function(q){var ee=x.T,z={};x.T=z;try{var V=q(),oe=x.S;oe!==null&&oe(z,V),typeof V=="object"&&V!==null&&typeof V.then=="function"&&V.then(Ee,le)}catch(ge){le(ge)}finally{x.T=ee}},Ue.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},Ue.use=function(q){return x.H.use(q)},Ue.useActionState=function(q,ee,z){return x.H.useActionState(q,ee,z)},Ue.useCallback=function(q,ee){return x.H.useCallback(q,ee)},Ue.useContext=function(q){return x.H.useContext(q)},Ue.useDebugValue=function(){},Ue.useDeferredValue=function(q,ee){return x.H.useDeferredValue(q,ee)},Ue.useEffect=function(q,ee,z){var V=x.H;if(typeof z=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return V.useEffect(q,ee)},Ue.useId=function(){return x.H.useId()},Ue.useImperativeHandle=function(q,ee,z){return x.H.useImperativeHandle(q,ee,z)},Ue.useInsertionEffect=function(q,ee){return x.H.useInsertionEffect(q,ee)},Ue.useLayoutEffect=function(q,ee){return x.H.useLayoutEffect(q,ee)},Ue.useMemo=function(q,ee){return x.H.useMemo(q,ee)},Ue.useOptimistic=function(q,ee){return x.H.useOptimistic(q,ee)},Ue.useReducer=function(q,ee,z){return x.H.useReducer(q,ee,z)},Ue.useRef=function(q){return x.H.useRef(q)},Ue.useState=function(q){return x.H.useState(q)},Ue.useSyncExternalStore=function(q,ee,z){return x.H.useSyncExternalStore(q,ee,z)},Ue.useTransition=function(){return x.H.useTransition()},Ue.version="19.1.4",Ue}var Mm;function vc(){return Mm||(Mm=1,Pu.exports=XE()),Pu.exports}var Ou={exports:{}},Ca={};var $m;function WE(){if($m)return Ca;$m=1;var t=vc();function r(m){var y="https://react.dev/errors/"+m;if(1<arguments.length){y+="?args[]="+encodeURIComponent(arguments[1]);for(var u=2;u<arguments.length;u++)y+="&args[]="+encodeURIComponent(arguments[u])}return"Minified React error #"+m+"; visit "+y+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var o={d:{f:s,r:function(){throw Error(r(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},l=Symbol.for("react.portal");function p(m,y,u){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:b==null?null:""+b,children:m,containerInfo:y,implementation:u}}var g=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function f(m,y){if(m==="font")return"";if(typeof y=="string")return y==="use-credentials"?y:""}return Ca.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,Ca.createPortal=function(m,y){var u=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!y||y.nodeType!==1&&y.nodeType!==9&&y.nodeType!==11)throw Error(r(299));return p(m,y,null,u)},Ca.flushSync=function(m){var y=g.T,u=o.p;try{if(g.T=null,o.p=2,m)return m()}finally{g.T=y,o.p=u,o.d.f()}},Ca.preconnect=function(m,y){typeof m=="string"&&(y?(y=y.crossOrigin,y=typeof y=="string"?y==="use-credentials"?y:"":void 0):y=null,o.d.C(m,y))},Ca.prefetchDNS=function(m){typeof m=="string"&&o.d.D(m)},Ca.preinit=function(m,y){if(typeof m=="string"&&y&&typeof y.as=="string"){var u=y.as,b=f(u,y.crossOrigin),v=typeof y.integrity=="string"?y.integrity:void 0,E=typeof y.fetchPriority=="string"?y.fetchPriority:void 0;u==="style"?o.d.S(m,typeof y.precedence=="string"?y.precedence:void 0,{crossOrigin:b,integrity:v,fetchPriority:E}):u==="script"&&o.d.X(m,{crossOrigin:b,integrity:v,fetchPriority:E,nonce:typeof y.nonce=="string"?y.nonce:void 0})}},Ca.preinitModule=function(m,y){if(typeof m=="string")if(typeof y=="object"&&y!==null){if(y.as==null||y.as==="script"){var u=f(y.as,y.crossOrigin);o.d.M(m,{crossOrigin:u,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0})}}else y==null&&o.d.M(m)},Ca.preload=function(m,y){if(typeof m=="string"&&typeof y=="object"&&y!==null&&typeof y.as=="string"){var u=y.as,b=f(u,y.crossOrigin);o.d.L(m,u,{crossOrigin:b,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,type:typeof y.type=="string"?y.type:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0,referrerPolicy:typeof y.referrerPolicy=="string"?y.referrerPolicy:void 0,imageSrcSet:typeof y.imageSrcSet=="string"?y.imageSrcSet:void 0,imageSizes:typeof y.imageSizes=="string"?y.imageSizes:void 0,media:typeof y.media=="string"?y.media:void 0})}},Ca.preloadModule=function(m,y){if(typeof m=="string")if(y){var u=f(y.as,y.crossOrigin);o.d.m(m,{as:typeof y.as=="string"&&y.as!=="script"?y.as:void 0,crossOrigin:u,integrity:typeof y.integrity=="string"?y.integrity:void 0})}else o.d.m(m)},Ca.requestFormReset=function(m){o.d.r(m)},Ca.unstable_batchedUpdates=function(m,y){return m(y)},Ca.useFormState=function(m,y,u){return g.H.useFormState(m,y,u)},Ca.useFormStatus=function(){return g.H.useHostTransitionStatus()},Ca.version="19.1.4",Ca}var Fm;function hb(){if(Fm)return Ou.exports;Fm=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(r){console.error(r)}}return t(),Ou.exports=WE(),Ou.exports}var Um;function KE(){if(Um)return ci;Um=1;var t=GE(),r=vc(),s=hb();function o(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)a+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function p(e){var a=e,n=e;if(e.alternate)for(;a.return;)a=a.return;else{e=a;do a=e,(a.flags&4098)!==0&&(n=a.return),e=a.return;while(e)}return a.tag===3?n:null}function g(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function f(e){if(p(e)!==e)throw Error(o(188))}function m(e){var a=e.alternate;if(!a){if(a=p(e),a===null)throw Error(o(188));return a!==e?null:e}for(var n=e,i=a;;){var d=n.return;if(d===null)break;var h=d.alternate;if(h===null){if(i=d.return,i!==null){n=i;continue}break}if(d.child===h.child){for(h=d.child;h;){if(h===n)return f(d),e;if(h===i)return f(d),a;h=h.sibling}throw Error(o(188))}if(n.return!==i.return)n=d,i=h;else{for(var w=!1,D=d.child;D;){if(D===n){w=!0,n=d,i=h;break}if(D===i){w=!0,i=d,n=h;break}D=D.sibling}if(!w){for(D=h.child;D;){if(D===n){w=!0,n=h,i=d;break}if(D===i){w=!0,i=h,n=d;break}D=D.sibling}if(!w)throw Error(o(189))}}if(n.alternate!==i)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?e:a}function y(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=y(e),a!==null)return a;e=e.sibling}return null}var u=Object.assign,b=Symbol.for("react.element"),v=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),T=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),I=Symbol.for("react.consumer"),L=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),O=Symbol.for("react.suspense_list"),N=Symbol.for("react.memo"),k=Symbol.for("react.lazy"),P=Symbol.for("react.activity"),te=Symbol.for("react.memo_cache_sentinel"),X=Symbol.iterator;function ae(e){return e===null||typeof e!="object"?null:(e=X&&e[X]||e["@@iterator"],typeof e=="function"?e:null)}var de=Symbol.for("react.client.reference");function ve(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===de?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case R:return"Fragment";case S:return"Profiler";case T:return"StrictMode";case x:return"Suspense";case O:return"SuspenseList";case P:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case L:return(e.displayName||"Context")+".Provider";case I:return(e._context.displayName||"Context")+".Consumer";case C:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case N:return a=e.displayName||null,a!==null?a:ve(e.type)||"Memo";case k:a=e._payload,e=e._init;try{return ve(e(a))}catch{}}return null}var se=Array.isArray,F=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le={pending:!1,data:null,method:null,action:null},Ee=[],q=-1;function ee(e){return{current:e}}function z(e){0>q||(e.current=Ee[q],Ee[q]=null,q--)}function V(e,a){q++,Ee[q]=e.current,e.current=a}var oe=ee(null),ge=ee(null),ye=ee(null),ze=ee(null);function Ce(e,a){switch(V(ye,a),V(ge,e),V(oe,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?im(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=im(a),e=lm(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}z(oe),V(oe,e)}function gt(){z(oe),z(ge),z(ye)}function at(e){e.memoizedState!==null&&V(ze,e);var a=oe.current,n=lm(a,e.type);a!==n&&(V(ge,e),V(oe,n))}function At(e){ge.current===e&&(z(oe),z(ge)),ze.current===e&&(z(ze),ni._currentValue=le)}var Je=Object.prototype.hasOwnProperty,Ft=t.unstable_scheduleCallback,Qt=t.unstable_cancelCallback,U=t.unstable_shouldYield,pe=t.unstable_requestPaint,me=t.unstable_now,Y=t.unstable_getCurrentPriorityLevel,fe=t.unstable_ImmediatePriority,Te=t.unstable_UserBlockingPriority,be=t.unstable_NormalPriority,je=t.unstable_LowPriority,$e=t.unstable_IdlePriority,Fe=t.log,Be=t.unstable_setDisableYieldValue,it=null,xe=null;function nt(e){if(typeof Fe=="function"&&Be(e),xe&&typeof xe.setStrictMode=="function")try{xe.setStrictMode(it,e)}catch{}}var st=Math.clz32?Math.clz32:an,sa=Math.log,Jt=Math.LN2;function an(e){return e>>>=0,e===0?32:31-(sa(e)/Jt|0)|0}var Ta=256,xt=4194304;function Lt(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function kt(e,a,n){var i=e.pendingLanes;if(i===0)return 0;var d=0,h=e.suspendedLanes,w=e.pingedLanes;e=e.warmLanes;var D=i&134217727;return D!==0?(i=D&~h,i!==0?d=Lt(i):(w&=D,w!==0?d=Lt(w):n||(n=D&~e,n!==0&&(d=Lt(n))))):(D=i&~h,D!==0?d=Lt(D):w!==0?d=Lt(w):n||(n=i&~e,n!==0&&(d=Lt(n)))),d===0?0:a!==0&&a!==d&&(a&h)===0&&(h=d&-d,n=a&-a,h>=n||h===32&&(n&4194048)!==0)?a:d}function pa(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function za(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ke(){var e=Ta;return Ta<<=1,(Ta&4194048)===0&&(Ta=256),e}function oa(){var e=xt;return xt<<=1,(xt&62914560)===0&&(xt=4194304),e}function Gt(e){for(var a=[],n=0;31>n;n++)a.push(e);return a}function ja(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Xt(e,a,n,i,d,h){var w=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var D=e.entanglements,$=e.expirationTimes,W=e.hiddenUpdates;for(n=w&~n;0<n;){var re=31-st(n),ce=1<<re;D[re]=0,$[re]=-1;var Q=W[re];if(Q!==null)for(W[re]=null,re=0;re<Q.length;re++){var J=Q[re];J!==null&&(J.lane&=-536870913)}n&=~ce}i!==0&&Ya(e,i,0),h!==0&&d===0&&e.tag!==0&&(e.suspendedLanes|=h&~(w&~a))}function Ya(e,a,n){e.pendingLanes|=a,e.suspendedLanes&=~a;var i=31-st(a);e.entangledLanes|=a,e.entanglements[i]=e.entanglements[i]|1073741824|n&4194090}function fa(e,a){var n=e.entangledLanes|=a;for(e=e.entanglements;n;){var i=31-st(n),d=1<<i;d&a|e[i]&a&&(e[i]|=a),n&=~d}}function Pt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function qe(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function ia(){var e=K.p;return e!==0?e:(e=window.event,e===void 0?32:Nm(e.type))}function Ut(e,a){var n=K.p;try{return K.p=e,a()}finally{K.p=n}}var lt=Math.random().toString(36).slice(2),vt="__reactFiber$"+lt,Bt="__reactProps$"+lt,Dn="__reactContainer$"+lt,Ha="__reactEvents$"+lt,zt="__reactListeners$"+lt,ha="__reactHandles$"+lt,_a="__reactResources$"+lt,zn="__reactMarker$"+lt;function fr(e){delete e[vt],delete e[Bt],delete e[Ha],delete e[zt],delete e[ha]}function pn(e){var a=e[vt];if(a)return a;for(var n=e.parentNode;n;){if(a=n[Dn]||n[vt]){if(n=a.alternate,a.child!==null||n!==null&&n.child!==null)for(e=pm(e);e!==null;){if(n=e[vt])return n;e=pm(e)}return a}e=n,n=e.parentNode}return null}function fn(e){if(e=e[vt]||e[Dn]){var a=e.tag;if(a===5||a===6||a===13||a===26||a===27||a===3)return e}return null}function Yn(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(o(33))}function hn(e){var a=e[_a];return a||(a=e[_a]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function _t(e){e[zn]=!0}var ws=new Set,Vr={};function gn(e,a){qa(e,a),qa(e+"Capture",a)}function qa(e,a){for(Vr[e]=a,e=0;e<a.length;e++)ws.add(a[e])}var _=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Z={},he={};function De(e){return Je.call(he,e)?!0:Je.call(Z,e)?!1:_.test(e)?he[e]=!0:(Z[e]=!0,!1)}function Oe(e,a,n){if(De(a))if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var i=a.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,""+n)}}function ke(e,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,""+n)}}function M(e,a,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(a,n,""+i)}}var ue,we;function Re(e){if(ue===void 0)try{throw Error()}catch(n){var a=n.stack.trim().match(/\n( *(at )?)/);ue=a&&a[1]||"",we=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ue+e+we}var Me=!1;function We(e,a){if(!e||Me)return"";Me=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(a){var ce=function(){throw Error()};if(Object.defineProperty(ce.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ce,[])}catch(J){var Q=J}Reflect.construct(e,[],ce)}else{try{ce.call()}catch(J){Q=J}e.call(ce.prototype)}}else{try{throw Error()}catch(J){Q=J}(ce=e())&&typeof ce.catch=="function"&&ce.catch(function(){})}}catch(J){if(J&&Q&&typeof J.stack=="string")return[J.stack,Q.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var d=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");d&&d.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=i.DetermineComponentFrameRoot(),w=h[0],D=h[1];if(w&&D){var $=w.split(`
`),W=D.split(`
`);for(d=i=0;i<$.length&&!$[i].includes("DetermineComponentFrameRoot");)i++;for(;d<W.length&&!W[d].includes("DetermineComponentFrameRoot");)d++;if(i===$.length||d===W.length)for(i=$.length-1,d=W.length-1;1<=i&&0<=d&&$[i]!==W[d];)d--;for(;1<=i&&0<=d;i--,d--)if($[i]!==W[d]){if(i!==1||d!==1)do if(i--,d--,0>d||$[i]!==W[d]){var re=`
`+$[i].replace(" at new "," at ");return e.displayName&&re.includes("<anonymous>")&&(re=re.replace("<anonymous>",e.displayName)),re}while(1<=i&&0<=d);break}}}finally{Me=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Re(n):""}function Et(e){switch(e.tag){case 26:case 27:case 5:return Re(e.type);case 16:return Re("Lazy");case 13:return Re("Suspense");case 19:return Re("SuspenseList");case 0:case 15:return We(e.type,!1);case 11:return We(e.type.render,!1);case 1:return We(e.type,!0);case 31:return Re("Activity");default:return""}}function Ot(e){try{var a="";do a+=Et(e),e=e.return;while(e);return a}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function St(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Nt(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function ga(e){var a=Nt(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,a),i=""+e[a];if(!e.hasOwnProperty(a)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var d=n.get,h=n.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return d.call(this)},set:function(w){i=""+w,h.call(this,w)}}),Object.defineProperty(e,a,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(w){i=""+w},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function mn(e){e._valueTracker||(e._valueTracker=ga(e))}function Nn(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var n=a.getValue(),i="";return e&&(i=Nt(e)?e.checked?"true":"false":e.value),e=i,e!==n?(a.setValue(e),!0):!1}function hr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var fo=/[\n"\\]/g;function Ia(e){return e.replace(fo,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function ho(e,a,n,i,d,h,w,D){e.name="",w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.type=w:e.removeAttribute("type"),a!=null?w==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+St(a)):e.value!==""+St(a)&&(e.value=""+St(a)):w!=="submit"&&w!=="reset"||e.removeAttribute("value"),a!=null?xs(e,w,St(a)):n!=null?xs(e,w,St(n)):i!=null&&e.removeAttribute("value"),d==null&&h!=null&&(e.defaultChecked=!!h),d!=null&&(e.checked=d&&typeof d!="function"&&typeof d!="symbol"),D!=null&&typeof D!="function"&&typeof D!="symbol"&&typeof D!="boolean"?e.name=""+St(D):e.removeAttribute("name")}function Yi(e,a,n,i,d,h,w,D){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.type=h),a!=null||n!=null){if(!(h!=="submit"&&h!=="reset"||a!=null))return;n=n!=null?""+St(n):"",a=a!=null?""+St(a):n,D||a===e.value||(e.value=a),e.defaultValue=a}i=i??d,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=D?e.checked:!!i,e.defaultChecked=!!i,w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"&&(e.name=w)}function xs(e,a,n){a==="number"&&hr(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Cn(e,a,n,i){if(e=e.options,a){a={};for(var d=0;d<n.length;d++)a["$"+n[d]]=!0;for(n=0;n<e.length;n++)d=a.hasOwnProperty("$"+e[n].value),e[n].selected!==d&&(e[n].selected=d),d&&i&&(e[n].defaultSelected=!0)}else{for(n=""+St(n),a=null,d=0;d<e.length;d++){if(e[d].value===n){e[d].selected=!0,i&&(e[d].defaultSelected=!0);return}a!==null||e[d].disabled||(a=e[d])}a!==null&&(a.selected=!0)}}function Hi(e,a,n){if(a!=null&&(a=""+St(a),a!==e.value&&(e.value=a),n==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=n!=null?""+St(n):""}function go(e,a,n,i){if(a==null){if(i!=null){if(n!=null)throw Error(o(92));if(se(i)){if(1<i.length)throw Error(o(93));i=i[0]}n=i}n==null&&(n=""),a=n}n=St(a),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i)}function Hn(e,a){if(a){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=a;return}}e.textContent=a}var _e=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Se(e,a,n){var i=a.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":i?e.setProperty(a,n):typeof n!="number"||n===0||_e.has(a)?a==="float"?e.cssFloat=n:e[a]=(""+n).trim():e[a]=n+"px"}function jt(e,a,n){if(a!=null&&typeof a!="object")throw Error(o(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||a!=null&&a.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var d in a)i=a[d],a.hasOwnProperty(d)&&n[d]!==i&&Se(e,d,i)}else for(var h in a)a.hasOwnProperty(h)&&Se(e,h,a[h])}function ut(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ct=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ea=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Rn(e){return ea.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Aa=null;function Va(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Da=null,yn=null;function cf(e){var a=fn(e);if(a&&(e=a.stateNode)){var n=e[Bt]||null;e:switch(e=a.stateNode,a.type){case"input":if(ho(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),a=n.name,n.type==="radio"&&a!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ia(""+a)+'"][type="radio"]'),a=0;a<n.length;a++){var i=n[a];if(i!==e&&i.form===e.form){var d=i[Bt]||null;if(!d)throw Error(o(90));ho(i,d.value,d.defaultValue,d.defaultValue,d.checked,d.defaultChecked,d.type,d.name)}}for(a=0;a<n.length;a++)i=n[a],i.form===e.form&&Nn(i)}break e;case"textarea":Hi(e,n.value,n.defaultValue);break e;case"select":a=n.value,a!=null&&Cn(e,!!n.multiple,a,!1)}}}var Lc=!1;function df(e,a,n){if(Lc)return e(a,n);Lc=!0;try{var i=e(a);return i}finally{if(Lc=!1,(Da!==null||yn!==null)&&(_l(),Da&&(a=Da,e=yn,yn=Da=null,cf(a),e)))for(a=0;a<e.length;a++)cf(e[a])}}function mo(e,a){var n=e.stateNode;if(n===null)return null;var i=n[Bt]||null;if(i===null)return null;n=i[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(o(231,a,typeof n));return n}var Vn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),kc=!1;if(Vn)try{var yo={};Object.defineProperty(yo,"passive",{get:function(){kc=!0}}),window.addEventListener("test",yo,yo),window.removeEventListener("test",yo,yo)}catch{kc=!1}var gr=null,Pc=null,Vi=null;function uf(){if(Vi)return Vi;var e,a=Pc,n=a.length,i,d="value"in gr?gr.value:gr.textContent,h=d.length;for(e=0;e<n&&a[e]===d[e];e++);var w=n-e;for(i=1;i<=w&&a[n-i]===d[h-i];i++);return Vi=d.slice(e,1<i?1-i:void 0)}function Gi(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function Xi(){return!0}function pf(){return!1}function Ma(e){function a(n,i,d,h,w){this._reactName=n,this._targetInst=d,this.type=i,this.nativeEvent=h,this.target=w,this.currentTarget=null;for(var D in e)e.hasOwnProperty(D)&&(n=e[D],this[D]=n?n(h):h[D]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Xi:pf,this.isPropagationStopped=pf,this}return u(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Xi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Xi)},persist:function(){},isPersistent:Xi}),a}var Gr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wi=Ma(Gr),bo=u({},Gr,{view:0,detail:0}),Bv=Ma(bo),Oc,jc,vo,Ki=u({},bo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Mc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==vo&&(vo&&e.type==="mousemove"?(Oc=e.screenX-vo.screenX,jc=e.screenY-vo.screenY):jc=Oc=0,vo=e),Oc)},movementY:function(e){return"movementY"in e?e.movementY:jc}}),ff=Ma(Ki),zv=u({},Ki,{dataTransfer:0}),Yv=Ma(zv),Hv=u({},bo,{relatedTarget:0}),qc=Ma(Hv),Vv=u({},Gr,{animationName:0,elapsedTime:0,pseudoElement:0}),Gv=Ma(Vv),Xv=u({},Gr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Wv=Ma(Xv),Kv=u({},Gr,{data:0}),hf=Ma(Kv),Zv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Qv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function e0(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=Jv[e])?!!a[e]:!1}function Mc(){return e0}var t0=u({},bo,{key:function(e){if(e.key){var a=Zv[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=Gi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Qv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Mc,charCode:function(e){return e.type==="keypress"?Gi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Gi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),a0=Ma(t0),n0=u({},Ki,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gf=Ma(n0),r0=u({},bo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Mc}),s0=Ma(r0),o0=u({},Gr,{propertyName:0,elapsedTime:0,pseudoElement:0}),i0=Ma(o0),l0=u({},Ki,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),c0=Ma(l0),d0=u({},Gr,{newState:0,oldState:0}),u0=Ma(d0),p0=[9,13,27,32],$c=Vn&&"CompositionEvent"in window,Eo=null;Vn&&"documentMode"in document&&(Eo=document.documentMode);var f0=Vn&&"TextEvent"in window&&!Eo,mf=Vn&&(!$c||Eo&&8<Eo&&11>=Eo),yf=" ",bf=!1;function vf(e,a){switch(e){case"keyup":return p0.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ef(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ss=!1;function h0(e,a){switch(e){case"compositionend":return Ef(a);case"keypress":return a.which!==32?null:(bf=!0,yf);case"textInput":return e=a.data,e===yf&&bf?null:e;default:return null}}function g0(e,a){if(Ss)return e==="compositionend"||!$c&&vf(e,a)?(e=uf(),Vi=Pc=gr=null,Ss=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return mf&&a.locale!=="ko"?null:a.data;default:return null}}var m0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wf(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!m0[e.type]:a==="textarea"}function xf(e,a,n,i){Da?yn?yn.push(i):yn=[i]:Da=i,a=jl(a,"onChange"),0<a.length&&(n=new Wi("onChange","change",null,n,i),e.push({event:n,listeners:a}))}var wo=null,xo=null;function y0(e){am(e,0)}function Zi(e){var a=Yn(e);if(Nn(a))return e}function Sf(e,a){if(e==="change")return a}var Tf=!1;if(Vn){var Fc;if(Vn){var Uc="oninput"in document;if(!Uc){var Af=document.createElement("div");Af.setAttribute("oninput","return;"),Uc=typeof Af.oninput=="function"}Fc=Uc}else Fc=!1;Tf=Fc&&(!document.documentMode||9<document.documentMode)}function Df(){wo&&(wo.detachEvent("onpropertychange",Nf),xo=wo=null)}function Nf(e){if(e.propertyName==="value"&&Zi(xo)){var a=[];xf(a,xo,e,Va(e)),df(y0,a)}}function b0(e,a,n){e==="focusin"?(Df(),wo=a,xo=n,wo.attachEvent("onpropertychange",Nf)):e==="focusout"&&Df()}function v0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Zi(xo)}function E0(e,a){if(e==="click")return Zi(a)}function w0(e,a){if(e==="input"||e==="change")return Zi(a)}function x0(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var Ga=typeof Object.is=="function"?Object.is:x0;function So(e,a){if(Ga(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var n=Object.keys(e),i=Object.keys(a);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var d=n[i];if(!Je.call(a,d)||!Ga(e[d],a[d]))return!1}return!0}function Cf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Rf(e,a){var n=Cf(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=a&&i>=a)return{node:n,offset:a-e};e=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Cf(n)}}function _f(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?_f(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function If(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=hr(e.document);a instanceof e.HTMLIFrameElement;){try{var n=typeof a.contentWindow.location.href=="string"}catch{n=!1}if(n)e=a.contentWindow;else break;a=hr(e.document)}return a}function Bc(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var S0=Vn&&"documentMode"in document&&11>=document.documentMode,Ts=null,zc=null,To=null,Yc=!1;function Lf(e,a,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Yc||Ts==null||Ts!==hr(i)||(i=Ts,"selectionStart"in i&&Bc(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),To&&So(To,i)||(To=i,i=jl(zc,"onSelect"),0<i.length&&(a=new Wi("onSelect","select",null,a,n),e.push({event:a,listeners:i}),a.target=Ts)))}function Xr(e,a){var n={};return n[e.toLowerCase()]=a.toLowerCase(),n["Webkit"+e]="webkit"+a,n["Moz"+e]="moz"+a,n}var As={animationend:Xr("Animation","AnimationEnd"),animationiteration:Xr("Animation","AnimationIteration"),animationstart:Xr("Animation","AnimationStart"),transitionrun:Xr("Transition","TransitionRun"),transitionstart:Xr("Transition","TransitionStart"),transitioncancel:Xr("Transition","TransitionCancel"),transitionend:Xr("Transition","TransitionEnd")},Hc={},kf={};Vn&&(kf=document.createElement("div").style,"AnimationEvent"in window||(delete As.animationend.animation,delete As.animationiteration.animation,delete As.animationstart.animation),"TransitionEvent"in window||delete As.transitionend.transition);function Wr(e){if(Hc[e])return Hc[e];if(!As[e])return e;var a=As[e],n;for(n in a)if(a.hasOwnProperty(n)&&n in kf)return Hc[e]=a[n];return e}var Pf=Wr("animationend"),Of=Wr("animationiteration"),jf=Wr("animationstart"),T0=Wr("transitionrun"),A0=Wr("transitionstart"),D0=Wr("transitioncancel"),qf=Wr("transitionend"),Mf=new Map,Vc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Vc.push("scrollEnd");function bn(e,a){Mf.set(e,a),gn(a,[e])}var $f=new WeakMap;function nn(e,a){if(typeof e=="object"&&e!==null){var n=$f.get(e);return n!==void 0?n:(a={value:e,source:a,stack:Ot(a)},$f.set(e,a),a)}return{value:e,source:a,stack:Ot(a)}}var rn=[],Ds=0,Gc=0;function Qi(){for(var e=Ds,a=Gc=Ds=0;a<e;){var n=rn[a];rn[a++]=null;var i=rn[a];rn[a++]=null;var d=rn[a];rn[a++]=null;var h=rn[a];if(rn[a++]=null,i!==null&&d!==null){var w=i.pending;w===null?d.next=d:(d.next=w.next,w.next=d),i.pending=d}h!==0&&Ff(n,d,h)}}function Ji(e,a,n,i){rn[Ds++]=e,rn[Ds++]=a,rn[Ds++]=n,rn[Ds++]=i,Gc|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Xc(e,a,n,i){return Ji(e,a,n,i),el(e)}function Ns(e,a){return Ji(e,null,null,a),el(e)}function Ff(e,a,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var d=!1,h=e.return;h!==null;)h.childLanes|=n,i=h.alternate,i!==null&&(i.childLanes|=n),h.tag===22&&(e=h.stateNode,e===null||e._visibility&1||(d=!0)),e=h,h=h.return;return e.tag===3?(h=e.stateNode,d&&a!==null&&(d=31-st(n),e=h.hiddenUpdates,i=e[d],i===null?e[d]=[a]:i.push(a),a.lane=n|536870912),h):null}function el(e){if(50<Wo)throw Wo=0,eu=null,Error(o(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var Cs={};function N0(e,a,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xa(e,a,n,i){return new N0(e,a,n,i)}function Wc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Gn(e,a){var n=e.alternate;return n===null?(n=Xa(e.tag,a,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=a,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,a=e.dependencies,n.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Uf(e,a){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,a=n.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function tl(e,a,n,i,d,h){var w=0;if(i=e,typeof e=="function")Wc(e)&&(w=1);else if(typeof e=="string")w=RE(e,n,oe.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case P:return e=Xa(31,n,a,d),e.elementType=P,e.lanes=h,e;case R:return Kr(n.children,d,h,a);case T:w=8,d|=24;break;case S:return e=Xa(12,n,a,d|2),e.elementType=S,e.lanes=h,e;case x:return e=Xa(13,n,a,d),e.elementType=x,e.lanes=h,e;case O:return e=Xa(19,n,a,d),e.elementType=O,e.lanes=h,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case A:case L:w=10;break e;case I:w=9;break e;case C:w=11;break e;case N:w=14;break e;case k:w=16,i=null;break e}w=29,n=Error(o(130,e===null?"null":typeof e,"")),i=null}return a=Xa(w,n,a,d),a.elementType=e,a.type=i,a.lanes=h,a}function Kr(e,a,n,i){return e=Xa(7,e,i,a),e.lanes=n,e}function Kc(e,a,n){return e=Xa(6,e,null,a),e.lanes=n,e}function Zc(e,a,n){return a=Xa(4,e.children!==null?e.children:[],e.key,a),a.lanes=n,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var Rs=[],_s=0,al=null,nl=0,sn=[],on=0,Zr=null,Xn=1,Wn="";function Qr(e,a){Rs[_s++]=nl,Rs[_s++]=al,al=e,nl=a}function Bf(e,a,n){sn[on++]=Xn,sn[on++]=Wn,sn[on++]=Zr,Zr=e;var i=Xn;e=Wn;var d=32-st(i)-1;i&=~(1<<d),n+=1;var h=32-st(a)+d;if(30<h){var w=d-d%5;h=(i&(1<<w)-1).toString(32),i>>=w,d-=w,Xn=1<<32-st(a)+d|n<<d|i,Wn=h+e}else Xn=1<<h|n<<d|i,Wn=e}function Qc(e){e.return!==null&&(Qr(e,1),Bf(e,1,0))}function Jc(e){for(;e===al;)al=Rs[--_s],Rs[_s]=null,nl=Rs[--_s],Rs[_s]=null;for(;e===Zr;)Zr=sn[--on],sn[on]=null,Wn=sn[--on],sn[on]=null,Xn=sn[--on],sn[on]=null}var La=null,qt=null,ot=!1,Jr=null,_n=!1,ed=Error(o(519));function es(e){var a=Error(o(418,""));throw No(nn(a,e)),ed}function zf(e){var a=e.stateNode,n=e.type,i=e.memoizedProps;switch(a[vt]=e,a[Bt]=i,n){case"dialog":Xe("cancel",a),Xe("close",a);break;case"iframe":case"object":case"embed":Xe("load",a);break;case"video":case"audio":for(n=0;n<Zo.length;n++)Xe(Zo[n],a);break;case"source":Xe("error",a);break;case"img":case"image":case"link":Xe("error",a),Xe("load",a);break;case"details":Xe("toggle",a);break;case"input":Xe("invalid",a),Yi(a,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0),mn(a);break;case"select":Xe("invalid",a);break;case"textarea":Xe("invalid",a),go(a,i.value,i.defaultValue,i.children),mn(a)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||a.textContent===""+n||i.suppressHydrationWarning===!0||om(a.textContent,n)?(i.popover!=null&&(Xe("beforetoggle",a),Xe("toggle",a)),i.onScroll!=null&&Xe("scroll",a),i.onScrollEnd!=null&&Xe("scrollend",a),i.onClick!=null&&(a.onclick=ql),a=!0):a=!1,a||es(e)}function Yf(e){for(La=e.return;La;)switch(La.tag){case 5:case 13:_n=!1;return;case 27:case 3:_n=!0;return;default:La=La.return}}function Ao(e){if(e!==La)return!1;if(!ot)return Yf(e),ot=!0,!1;var a=e.tag,n;if((n=a!==3&&a!==27)&&((n=a===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||mu(e.type,e.memoizedProps)),n=!n),n&&qt&&es(e),Yf(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));e:{for(e=e.nextSibling,a=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(a===0){qt=En(e.nextSibling);break e}a--}else n!=="$"&&n!=="$!"&&n!=="$?"||a++;e=e.nextSibling}qt=null}}else a===27?(a=qt,Ir(e.type)?(e=Eu,Eu=null,qt=e):qt=a):qt=La?En(e.stateNode.nextSibling):null;return!0}function Do(){qt=La=null,ot=!1}function Hf(){var e=Jr;return e!==null&&(Ua===null?Ua=e:Ua.push.apply(Ua,e),Jr=null),e}function No(e){Jr===null?Jr=[e]:Jr.push(e)}var td=ee(null),ts=null,Kn=null;function mr(e,a,n){V(td,a._currentValue),a._currentValue=n}function Zn(e){e._currentValue=td.current,z(td)}function ad(e,a,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,i!==null&&(i.childLanes|=a)):i!==null&&(i.childLanes&a)!==a&&(i.childLanes|=a),e===n)break;e=e.return}}function nd(e,a,n,i){var d=e.child;for(d!==null&&(d.return=e);d!==null;){var h=d.dependencies;if(h!==null){var w=d.child;h=h.firstContext;e:for(;h!==null;){var D=h;h=d;for(var $=0;$<a.length;$++)if(D.context===a[$]){h.lanes|=n,D=h.alternate,D!==null&&(D.lanes|=n),ad(h.return,n,e),i||(w=null);break e}h=D.next}}else if(d.tag===18){if(w=d.return,w===null)throw Error(o(341));w.lanes|=n,h=w.alternate,h!==null&&(h.lanes|=n),ad(w,n,e),w=null}else w=d.child;if(w!==null)w.return=d;else for(w=d;w!==null;){if(w===e){w=null;break}if(d=w.sibling,d!==null){d.return=w.return,w=d;break}w=w.return}d=w}}function Co(e,a,n,i){e=null;for(var d=a,h=!1;d!==null;){if(!h){if((d.flags&524288)!==0)h=!0;else if((d.flags&262144)!==0)break}if(d.tag===10){var w=d.alternate;if(w===null)throw Error(o(387));if(w=w.memoizedProps,w!==null){var D=d.type;Ga(d.pendingProps.value,w.value)||(e!==null?e.push(D):e=[D])}}else if(d===ze.current){if(w=d.alternate,w===null)throw Error(o(387));w.memoizedState.memoizedState!==d.memoizedState.memoizedState&&(e!==null?e.push(ni):e=[ni])}d=d.return}e!==null&&nd(a,e,n,i),a.flags|=262144}function rl(e){for(e=e.firstContext;e!==null;){if(!Ga(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function as(e){ts=e,Kn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Na(e){return Vf(ts,e)}function sl(e,a){return ts===null&&as(e),Vf(e,a)}function Vf(e,a){var n=a._currentValue;if(a={context:a,memoizedValue:n,next:null},Kn===null){if(e===null)throw Error(o(308));Kn=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else Kn=Kn.next=a;return n}var C0=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){a.aborted=!0,e.forEach(function(n){return n()})}},R0=t.unstable_scheduleCallback,_0=t.unstable_NormalPriority,ta={$$typeof:L,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rd(){return{controller:new C0,data:new Map,refCount:0}}function Ro(e){e.refCount--,e.refCount===0&&R0(_0,function(){e.controller.abort()})}var _o=null,sd=0,Is=0,Ls=null;function I0(e,a){if(_o===null){var n=_o=[];sd=0,Is=iu(),Ls={status:"pending",value:void 0,then:function(i){n.push(i)}}}return sd++,a.then(Gf,Gf),a}function Gf(){if(--sd===0&&_o!==null){Ls!==null&&(Ls.status="fulfilled");var e=_o;_o=null,Is=0,Ls=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function L0(e,a){var n=[],i={status:"pending",value:null,reason:null,then:function(d){n.push(d)}};return e.then(function(){i.status="fulfilled",i.value=a;for(var d=0;d<n.length;d++)(0,n[d])(a)},function(d){for(i.status="rejected",i.reason=d,d=0;d<n.length;d++)(0,n[d])(void 0)}),i}var Xf=F.S;F.S=function(e,a){typeof a=="object"&&a!==null&&typeof a.then=="function"&&I0(e,a),Xf!==null&&Xf(e,a)};var ns=ee(null);function od(){var e=ns.current;return e!==null?e:Tt.pooledCache}function ol(e,a){a===null?V(ns,ns.current):V(ns,a.pool)}function Wf(){var e=od();return e===null?null:{parent:ta._currentValue,pool:e}}var Io=Error(o(460)),Kf=Error(o(474)),il=Error(o(542)),id={then:function(){}};function Zf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ll(){}function Qf(e,a,n){switch(n=e[n],n===void 0?e.push(a):n!==a&&(a.then(ll,ll),a=n),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,eh(e),e;default:if(typeof a.status=="string")a.then(ll,ll);else{if(e=Tt,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=a,e.status="pending",e.then(function(i){if(a.status==="pending"){var d=a;d.status="fulfilled",d.value=i}},function(i){if(a.status==="pending"){var d=a;d.status="rejected",d.reason=i}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,eh(e),e}throw Lo=a,Io}}var Lo=null;function Jf(){if(Lo===null)throw Error(o(459));var e=Lo;return Lo=null,e}function eh(e){if(e===Io||e===il)throw Error(o(483))}var yr=!1;function ld(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function cd(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function br(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function vr(e,a,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(pt&2)!==0){var d=i.pending;return d===null?a.next=a:(a.next=d.next,d.next=a),i.pending=a,a=el(e),Ff(e,null,n),a}return Ji(e,i,a,n),el(e)}function ko(e,a,n){if(a=a.updateQueue,a!==null&&(a=a.shared,(n&4194048)!==0)){var i=a.lanes;i&=e.pendingLanes,n|=i,a.lanes=n,fa(e,n)}}function dd(e,a){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var d=null,h=null;if(n=n.firstBaseUpdate,n!==null){do{var w={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};h===null?d=h=w:h=h.next=w,n=n.next}while(n!==null);h===null?d=h=a:h=h.next=a}else d=h=a;n={baseState:i.baseState,firstBaseUpdate:d,lastBaseUpdate:h,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=a:e.next=a,n.lastBaseUpdate=a}var ud=!1;function Po(){if(ud){var e=Ls;if(e!==null)throw e}}function Oo(e,a,n,i){ud=!1;var d=e.updateQueue;yr=!1;var h=d.firstBaseUpdate,w=d.lastBaseUpdate,D=d.shared.pending;if(D!==null){d.shared.pending=null;var $=D,W=$.next;$.next=null,w===null?h=W:w.next=W,w=$;var re=e.alternate;re!==null&&(re=re.updateQueue,D=re.lastBaseUpdate,D!==w&&(D===null?re.firstBaseUpdate=W:D.next=W,re.lastBaseUpdate=$))}if(h!==null){var ce=d.baseState;w=0,re=W=$=null,D=h;do{var Q=D.lane&-536870913,J=Q!==D.lane;if(J?(et&Q)===Q:(i&Q)===Q){Q!==0&&Q===Is&&(ud=!0),re!==null&&(re=re.next={lane:0,tag:D.tag,payload:D.payload,callback:null,next:null});e:{var Pe=e,Ie=D;Q=a;var bt=n;switch(Ie.tag){case 1:if(Pe=Ie.payload,typeof Pe=="function"){ce=Pe.call(bt,ce,Q);break e}ce=Pe;break e;case 3:Pe.flags=Pe.flags&-65537|128;case 0:if(Pe=Ie.payload,Q=typeof Pe=="function"?Pe.call(bt,ce,Q):Pe,Q==null)break e;ce=u({},ce,Q);break e;case 2:yr=!0}}Q=D.callback,Q!==null&&(e.flags|=64,J&&(e.flags|=8192),J=d.callbacks,J===null?d.callbacks=[Q]:J.push(Q))}else J={lane:Q,tag:D.tag,payload:D.payload,callback:D.callback,next:null},re===null?(W=re=J,$=ce):re=re.next=J,w|=Q;if(D=D.next,D===null){if(D=d.shared.pending,D===null)break;J=D,D=J.next,J.next=null,d.lastBaseUpdate=J,d.shared.pending=null}}while(!0);re===null&&($=ce),d.baseState=$,d.firstBaseUpdate=W,d.lastBaseUpdate=re,h===null&&(d.shared.lanes=0),Nr|=w,e.lanes=w,e.memoizedState=ce}}function th(e,a){if(typeof e!="function")throw Error(o(191,e));e.call(a)}function ah(e,a){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)th(n[e],a)}var ks=ee(null),cl=ee(0);function nh(e,a){e=rr,V(cl,e),V(ks,a),rr=e|a.baseLanes}function pd(){V(cl,rr),V(ks,ks.current)}function fd(){rr=cl.current,z(ks),z(cl)}var Er=0,Ye=null,mt=null,Wt=null,dl=!1,Ps=!1,rs=!1,ul=0,jo=0,Os=null,k0=0;function Yt(){throw Error(o(321))}function hd(e,a){if(a===null)return!1;for(var n=0;n<a.length&&n<e.length;n++)if(!Ga(e[n],a[n]))return!1;return!0}function gd(e,a,n,i,d,h){return Er=h,Ye=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,F.H=e===null||e.memoizedState===null?Fh:Uh,rs=!1,h=n(i,d),rs=!1,Ps&&(h=sh(a,n,i,d)),rh(e),h}function rh(e){F.H=yl;var a=mt!==null&&mt.next!==null;if(Er=0,Wt=mt=Ye=null,dl=!1,jo=0,Os=null,a)throw Error(o(300));e===null||la||(e=e.dependencies,e!==null&&rl(e)&&(la=!0))}function sh(e,a,n,i){Ye=e;var d=0;do{if(Ps&&(Os=null),jo=0,Ps=!1,25<=d)throw Error(o(301));if(d+=1,Wt=mt=null,e.updateQueue!=null){var h=e.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}F.H=F0,h=a(n,i)}while(Ps);return h}function P0(){var e=F.H,a=e.useState()[0];return a=typeof a.then=="function"?qo(a):a,e=e.useState()[0],(mt!==null?mt.memoizedState:null)!==e&&(Ye.flags|=1024),a}function md(){var e=ul!==0;return ul=0,e}function yd(e,a,n){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~n}function bd(e){if(dl){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}dl=!1}Er=0,Wt=mt=Ye=null,Ps=!1,jo=ul=0,Os=null}function $a(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wt===null?Ye.memoizedState=Wt=e:Wt=Wt.next=e,Wt}function Kt(){if(mt===null){var e=Ye.alternate;e=e!==null?e.memoizedState:null}else e=mt.next;var a=Wt===null?Ye.memoizedState:Wt.next;if(a!==null)Wt=a,mt=e;else{if(e===null)throw Ye.alternate===null?Error(o(467)):Error(o(310));mt=e,e={memoizedState:mt.memoizedState,baseState:mt.baseState,baseQueue:mt.baseQueue,queue:mt.queue,next:null},Wt===null?Ye.memoizedState=Wt=e:Wt=Wt.next=e}return Wt}function vd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function qo(e){var a=jo;return jo+=1,Os===null&&(Os=[]),e=Qf(Os,e,a),a=Ye,(Wt===null?a.memoizedState:Wt.next)===null&&(a=a.alternate,F.H=a===null||a.memoizedState===null?Fh:Uh),e}function pl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return qo(e);if(e.$$typeof===L)return Na(e)}throw Error(o(438,String(e)))}function Ed(e){var a=null,n=Ye.updateQueue;if(n!==null&&(a=n.memoCache),a==null){var i=Ye.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(a={data:i.data.map(function(d){return d.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),n===null&&(n=vd(),Ye.updateQueue=n),n.memoCache=a,n=a.data[a.index],n===void 0)for(n=a.data[a.index]=Array(e),i=0;i<e;i++)n[i]=te;return a.index++,n}function Qn(e,a){return typeof a=="function"?a(e):a}function fl(e){var a=Kt();return wd(a,mt,e)}function wd(e,a,n){var i=e.queue;if(i===null)throw Error(o(311));i.lastRenderedReducer=n;var d=e.baseQueue,h=i.pending;if(h!==null){if(d!==null){var w=d.next;d.next=h.next,h.next=w}a.baseQueue=d=h,i.pending=null}if(h=e.baseState,d===null)e.memoizedState=h;else{a=d.next;var D=w=null,$=null,W=a,re=!1;do{var ce=W.lane&-536870913;if(ce!==W.lane?(et&ce)===ce:(Er&ce)===ce){var Q=W.revertLane;if(Q===0)$!==null&&($=$.next={lane:0,revertLane:0,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),ce===Is&&(re=!0);else if((Er&Q)===Q){W=W.next,Q===Is&&(re=!0);continue}else ce={lane:0,revertLane:W.revertLane,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},$===null?(D=$=ce,w=h):$=$.next=ce,Ye.lanes|=Q,Nr|=Q;ce=W.action,rs&&n(h,ce),h=W.hasEagerState?W.eagerState:n(h,ce)}else Q={lane:ce,revertLane:W.revertLane,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},$===null?(D=$=Q,w=h):$=$.next=Q,Ye.lanes|=ce,Nr|=ce;W=W.next}while(W!==null&&W!==a);if($===null?w=h:$.next=D,!Ga(h,e.memoizedState)&&(la=!0,re&&(n=Ls,n!==null)))throw n;e.memoizedState=h,e.baseState=w,e.baseQueue=$,i.lastRenderedState=h}return d===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function xd(e){var a=Kt(),n=a.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=e;var i=n.dispatch,d=n.pending,h=a.memoizedState;if(d!==null){n.pending=null;var w=d=d.next;do h=e(h,w.action),w=w.next;while(w!==d);Ga(h,a.memoizedState)||(la=!0),a.memoizedState=h,a.baseQueue===null&&(a.baseState=h),n.lastRenderedState=h}return[h,i]}function oh(e,a,n){var i=Ye,d=Kt(),h=ot;if(h){if(n===void 0)throw Error(o(407));n=n()}else n=a();var w=!Ga((mt||d).memoizedState,n);w&&(d.memoizedState=n,la=!0),d=d.queue;var D=ch.bind(null,i,d,e);if(Mo(2048,8,D,[e]),d.getSnapshot!==a||w||Wt!==null&&Wt.memoizedState.tag&1){if(i.flags|=2048,js(9,hl(),lh.bind(null,i,d,n,a),null),Tt===null)throw Error(o(349));h||(Er&124)!==0||ih(i,a,n)}return n}function ih(e,a,n){e.flags|=16384,e={getSnapshot:a,value:n},a=Ye.updateQueue,a===null?(a=vd(),Ye.updateQueue=a,a.stores=[e]):(n=a.stores,n===null?a.stores=[e]:n.push(e))}function lh(e,a,n,i){a.value=n,a.getSnapshot=i,dh(a)&&uh(e)}function ch(e,a,n){return n(function(){dh(a)&&uh(e)})}function dh(e){var a=e.getSnapshot;e=e.value;try{var n=a();return!Ga(e,n)}catch{return!0}}function uh(e){var a=Ns(e,2);a!==null&&Ja(a,e,2)}function Sd(e){var a=$a();if(typeof e=="function"){var n=e;if(e=n(),rs){nt(!0);try{n()}finally{nt(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qn,lastRenderedState:e},a}function ph(e,a,n,i){return e.baseState=n,wd(e,mt,typeof i=="function"?i:Qn)}function O0(e,a,n,i,d){if(ml(e))throw Error(o(485));if(e=a.action,e!==null){var h={payload:d,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(w){h.listeners.push(w)}};F.T!==null?n(!0):h.isTransition=!1,i(h),n=a.pending,n===null?(h.next=a.pending=h,fh(a,h)):(h.next=n.next,a.pending=n.next=h)}}function fh(e,a){var n=a.action,i=a.payload,d=e.state;if(a.isTransition){var h=F.T,w={};F.T=w;try{var D=n(d,i),$=F.S;$!==null&&$(w,D),hh(e,a,D)}catch(W){Td(e,a,W)}finally{F.T=h}}else try{h=n(d,i),hh(e,a,h)}catch(W){Td(e,a,W)}}function hh(e,a,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){gh(e,a,i)},function(i){return Td(e,a,i)}):gh(e,a,n)}function gh(e,a,n){a.status="fulfilled",a.value=n,mh(a),e.state=n,a=e.pending,a!==null&&(n=a.next,n===a?e.pending=null:(n=n.next,a.next=n,fh(e,n)))}function Td(e,a,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do a.status="rejected",a.reason=n,mh(a),a=a.next;while(a!==i)}e.action=null}function mh(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function yh(e,a){return a}function bh(e,a){if(ot){var n=Tt.formState;if(n!==null){e:{var i=Ye;if(ot){if(qt){t:{for(var d=qt,h=_n;d.nodeType!==8;){if(!h){d=null;break t}if(d=En(d.nextSibling),d===null){d=null;break t}}h=d.data,d=h==="F!"||h==="F"?d:null}if(d){qt=En(d.nextSibling),i=d.data==="F!";break e}}es(i)}i=!1}i&&(a=n[0])}}return n=$a(),n.memoizedState=n.baseState=a,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:yh,lastRenderedState:a},n.queue=i,n=qh.bind(null,Ye,i),i.dispatch=n,i=Sd(!1),h=Rd.bind(null,Ye,!1,i.queue),i=$a(),d={state:a,dispatch:null,action:e,pending:null},i.queue=d,n=O0.bind(null,Ye,d,h,n),d.dispatch=n,i.memoizedState=e,[a,n,!1]}function vh(e){var a=Kt();return Eh(a,mt,e)}function Eh(e,a,n){if(a=wd(e,a,yh)[0],e=fl(Qn)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var i=qo(a)}catch(w){throw w===Io?il:w}else i=a;a=Kt();var d=a.queue,h=d.dispatch;return n!==a.memoizedState&&(Ye.flags|=2048,js(9,hl(),j0.bind(null,d,n),null)),[i,h,e]}function j0(e,a){e.action=a}function wh(e){var a=Kt(),n=mt;if(n!==null)return Eh(a,n,e);Kt(),a=a.memoizedState,n=Kt();var i=n.queue.dispatch;return n.memoizedState=e,[a,i,!1]}function js(e,a,n,i){return e={tag:e,create:n,deps:i,inst:a,next:null},a=Ye.updateQueue,a===null&&(a=vd(),Ye.updateQueue=a),n=a.lastEffect,n===null?a.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,a.lastEffect=e),e}function hl(){return{destroy:void 0,resource:void 0}}function xh(){return Kt().memoizedState}function gl(e,a,n,i){var d=$a();i=i===void 0?null:i,Ye.flags|=e,d.memoizedState=js(1|a,hl(),n,i)}function Mo(e,a,n,i){var d=Kt();i=i===void 0?null:i;var h=d.memoizedState.inst;mt!==null&&i!==null&&hd(i,mt.memoizedState.deps)?d.memoizedState=js(a,h,n,i):(Ye.flags|=e,d.memoizedState=js(1|a,h,n,i))}function Sh(e,a){gl(8390656,8,e,a)}function Th(e,a){Mo(2048,8,e,a)}function Ah(e,a){return Mo(4,2,e,a)}function Dh(e,a){return Mo(4,4,e,a)}function Nh(e,a){if(typeof a=="function"){e=e();var n=a(e);return function(){typeof n=="function"?n():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function Ch(e,a,n){n=n!=null?n.concat([e]):null,Mo(4,4,Nh.bind(null,a,e),n)}function Ad(){}function Rh(e,a){var n=Kt();a=a===void 0?null:a;var i=n.memoizedState;return a!==null&&hd(a,i[1])?i[0]:(n.memoizedState=[e,a],e)}function _h(e,a){var n=Kt();a=a===void 0?null:a;var i=n.memoizedState;if(a!==null&&hd(a,i[1]))return i[0];if(i=e(),rs){nt(!0);try{e()}finally{nt(!1)}}return n.memoizedState=[i,a],i}function Dd(e,a,n){return n===void 0||(Er&1073741824)!==0?e.memoizedState=a:(e.memoizedState=n,e=kg(),Ye.lanes|=e,Nr|=e,n)}function Ih(e,a,n,i){return Ga(n,a)?n:ks.current!==null?(e=Dd(e,n,i),Ga(e,a)||(la=!0),e):(Er&42)===0?(la=!0,e.memoizedState=n):(e=kg(),Ye.lanes|=e,Nr|=e,a)}function Lh(e,a,n,i,d){var h=K.p;K.p=h!==0&&8>h?h:8;var w=F.T,D={};F.T=D,Rd(e,!1,a,n);try{var $=d(),W=F.S;if(W!==null&&W(D,$),$!==null&&typeof $=="object"&&typeof $.then=="function"){var re=L0($,i);$o(e,a,re,Qa(e))}else $o(e,a,i,Qa(e))}catch(ce){$o(e,a,{then:function(){},status:"rejected",reason:ce},Qa())}finally{K.p=h,F.T=w}}function q0(){}function Nd(e,a,n,i){if(e.tag!==5)throw Error(o(476));var d=kh(e).queue;Lh(e,d,a,le,n===null?q0:function(){return Ph(e),n(i)})}function kh(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:le,baseState:le,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qn,lastRenderedState:le},next:null};var n={};return a.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qn,lastRenderedState:n},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function Ph(e){var a=kh(e).next.queue;$o(e,a,{},Qa())}function Cd(){return Na(ni)}function Oh(){return Kt().memoizedState}function jh(){return Kt().memoizedState}function M0(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var n=Qa();e=br(n);var i=vr(a,e,n);i!==null&&(Ja(i,a,n),ko(i,a,n)),a={cache:rd()},e.payload=a;return}a=a.return}}function $0(e,a,n){var i=Qa();n={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},ml(e)?Mh(a,n):(n=Xc(e,a,n,i),n!==null&&(Ja(n,e,i),$h(n,a,i)))}function qh(e,a,n){var i=Qa();$o(e,a,n,i)}function $o(e,a,n,i){var d={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(ml(e))Mh(a,d);else{var h=e.alternate;if(e.lanes===0&&(h===null||h.lanes===0)&&(h=a.lastRenderedReducer,h!==null))try{var w=a.lastRenderedState,D=h(w,n);if(d.hasEagerState=!0,d.eagerState=D,Ga(D,w))return Ji(e,a,d,0),Tt===null&&Qi(),!1}catch{}if(n=Xc(e,a,d,i),n!==null)return Ja(n,e,i),$h(n,a,i),!0}return!1}function Rd(e,a,n,i){if(i={lane:2,revertLane:iu(),action:i,hasEagerState:!1,eagerState:null,next:null},ml(e)){if(a)throw Error(o(479))}else a=Xc(e,n,i,2),a!==null&&Ja(a,e,2)}function ml(e){var a=e.alternate;return e===Ye||a!==null&&a===Ye}function Mh(e,a){Ps=dl=!0;var n=e.pending;n===null?a.next=a:(a.next=n.next,n.next=a),e.pending=a}function $h(e,a,n){if((n&4194048)!==0){var i=a.lanes;i&=e.pendingLanes,n|=i,a.lanes=n,fa(e,n)}}var yl={readContext:Na,use:pl,useCallback:Yt,useContext:Yt,useEffect:Yt,useImperativeHandle:Yt,useLayoutEffect:Yt,useInsertionEffect:Yt,useMemo:Yt,useReducer:Yt,useRef:Yt,useState:Yt,useDebugValue:Yt,useDeferredValue:Yt,useTransition:Yt,useSyncExternalStore:Yt,useId:Yt,useHostTransitionStatus:Yt,useFormState:Yt,useActionState:Yt,useOptimistic:Yt,useMemoCache:Yt,useCacheRefresh:Yt},Fh={readContext:Na,use:pl,useCallback:function(e,a){return $a().memoizedState=[e,a===void 0?null:a],e},useContext:Na,useEffect:Sh,useImperativeHandle:function(e,a,n){n=n!=null?n.concat([e]):null,gl(4194308,4,Nh.bind(null,a,e),n)},useLayoutEffect:function(e,a){return gl(4194308,4,e,a)},useInsertionEffect:function(e,a){gl(4,2,e,a)},useMemo:function(e,a){var n=$a();a=a===void 0?null:a;var i=e();if(rs){nt(!0);try{e()}finally{nt(!1)}}return n.memoizedState=[i,a],i},useReducer:function(e,a,n){var i=$a();if(n!==void 0){var d=n(a);if(rs){nt(!0);try{n(a)}finally{nt(!1)}}}else d=a;return i.memoizedState=i.baseState=d,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:d},i.queue=e,e=e.dispatch=$0.bind(null,Ye,e),[i.memoizedState,e]},useRef:function(e){var a=$a();return e={current:e},a.memoizedState=e},useState:function(e){e=Sd(e);var a=e.queue,n=qh.bind(null,Ye,a);return a.dispatch=n,[e.memoizedState,n]},useDebugValue:Ad,useDeferredValue:function(e,a){var n=$a();return Dd(n,e,a)},useTransition:function(){var e=Sd(!1);return e=Lh.bind(null,Ye,e.queue,!0,!1),$a().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,n){var i=Ye,d=$a();if(ot){if(n===void 0)throw Error(o(407));n=n()}else{if(n=a(),Tt===null)throw Error(o(349));(et&124)!==0||ih(i,a,n)}d.memoizedState=n;var h={value:n,getSnapshot:a};return d.queue=h,Sh(ch.bind(null,i,h,e),[e]),i.flags|=2048,js(9,hl(),lh.bind(null,i,h,n,a),null),n},useId:function(){var e=$a(),a=Tt.identifierPrefix;if(ot){var n=Wn,i=Xn;n=(i&~(1<<32-st(i)-1)).toString(32)+n,a="«"+a+"R"+n,n=ul++,0<n&&(a+="H"+n.toString(32)),a+="»"}else n=k0++,a="«"+a+"r"+n.toString(32)+"»";return e.memoizedState=a},useHostTransitionStatus:Cd,useFormState:bh,useActionState:bh,useOptimistic:function(e){var a=$a();a.memoizedState=a.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=n,a=Rd.bind(null,Ye,!0,n),n.dispatch=a,[e,a]},useMemoCache:Ed,useCacheRefresh:function(){return $a().memoizedState=M0.bind(null,Ye)}},Uh={readContext:Na,use:pl,useCallback:Rh,useContext:Na,useEffect:Th,useImperativeHandle:Ch,useInsertionEffect:Ah,useLayoutEffect:Dh,useMemo:_h,useReducer:fl,useRef:xh,useState:function(){return fl(Qn)},useDebugValue:Ad,useDeferredValue:function(e,a){var n=Kt();return Ih(n,mt.memoizedState,e,a)},useTransition:function(){var e=fl(Qn)[0],a=Kt().memoizedState;return[typeof e=="boolean"?e:qo(e),a]},useSyncExternalStore:oh,useId:Oh,useHostTransitionStatus:Cd,useFormState:vh,useActionState:vh,useOptimistic:function(e,a){var n=Kt();return ph(n,mt,e,a)},useMemoCache:Ed,useCacheRefresh:jh},F0={readContext:Na,use:pl,useCallback:Rh,useContext:Na,useEffect:Th,useImperativeHandle:Ch,useInsertionEffect:Ah,useLayoutEffect:Dh,useMemo:_h,useReducer:xd,useRef:xh,useState:function(){return xd(Qn)},useDebugValue:Ad,useDeferredValue:function(e,a){var n=Kt();return mt===null?Dd(n,e,a):Ih(n,mt.memoizedState,e,a)},useTransition:function(){var e=xd(Qn)[0],a=Kt().memoizedState;return[typeof e=="boolean"?e:qo(e),a]},useSyncExternalStore:oh,useId:Oh,useHostTransitionStatus:Cd,useFormState:wh,useActionState:wh,useOptimistic:function(e,a){var n=Kt();return mt!==null?ph(n,mt,e,a):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Ed,useCacheRefresh:jh},qs=null,Fo=0;function bl(e){var a=Fo;return Fo+=1,qs===null&&(qs=[]),Qf(qs,e,a)}function Uo(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function vl(e,a){throw a.$$typeof===b?Error(o(525)):(e=Object.prototype.toString.call(a),Error(o(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function Bh(e){var a=e._init;return a(e._payload)}function zh(e){function a(H,B){if(e){var G=H.deletions;G===null?(H.deletions=[B],H.flags|=16):G.push(B)}}function n(H,B){if(!e)return null;for(;B!==null;)a(H,B),B=B.sibling;return null}function i(H){for(var B=new Map;H!==null;)H.key!==null?B.set(H.key,H):B.set(H.index,H),H=H.sibling;return B}function d(H,B){return H=Gn(H,B),H.index=0,H.sibling=null,H}function h(H,B,G){return H.index=G,e?(G=H.alternate,G!==null?(G=G.index,G<B?(H.flags|=67108866,B):G):(H.flags|=67108866,B)):(H.flags|=1048576,B)}function w(H){return e&&H.alternate===null&&(H.flags|=67108866),H}function D(H,B,G,ie){return B===null||B.tag!==6?(B=Kc(G,H.mode,ie),B.return=H,B):(B=d(B,G),B.return=H,B)}function $(H,B,G,ie){var Ae=G.type;return Ae===R?re(H,B,G.props.children,ie,G.key):B!==null&&(B.elementType===Ae||typeof Ae=="object"&&Ae!==null&&Ae.$$typeof===k&&Bh(Ae)===B.type)?(B=d(B,G.props),Uo(B,G),B.return=H,B):(B=tl(G.type,G.key,G.props,null,H.mode,ie),Uo(B,G),B.return=H,B)}function W(H,B,G,ie){return B===null||B.tag!==4||B.stateNode.containerInfo!==G.containerInfo||B.stateNode.implementation!==G.implementation?(B=Zc(G,H.mode,ie),B.return=H,B):(B=d(B,G.children||[]),B.return=H,B)}function re(H,B,G,ie,Ae){return B===null||B.tag!==7?(B=Kr(G,H.mode,ie,Ae),B.return=H,B):(B=d(B,G),B.return=H,B)}function ce(H,B,G){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return B=Kc(""+B,H.mode,G),B.return=H,B;if(typeof B=="object"&&B!==null){switch(B.$$typeof){case v:return G=tl(B.type,B.key,B.props,null,H.mode,G),Uo(G,B),G.return=H,G;case E:return B=Zc(B,H.mode,G),B.return=H,B;case k:var ie=B._init;return B=ie(B._payload),ce(H,B,G)}if(se(B)||ae(B))return B=Kr(B,H.mode,G,null),B.return=H,B;if(typeof B.then=="function")return ce(H,bl(B),G);if(B.$$typeof===L)return ce(H,sl(H,B),G);vl(H,B)}return null}function Q(H,B,G,ie){var Ae=B!==null?B.key:null;if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return Ae!==null?null:D(H,B,""+G,ie);if(typeof G=="object"&&G!==null){switch(G.$$typeof){case v:return G.key===Ae?$(H,B,G,ie):null;case E:return G.key===Ae?W(H,B,G,ie):null;case k:return Ae=G._init,G=Ae(G._payload),Q(H,B,G,ie)}if(se(G)||ae(G))return Ae!==null?null:re(H,B,G,ie,null);if(typeof G.then=="function")return Q(H,B,bl(G),ie);if(G.$$typeof===L)return Q(H,B,sl(H,G),ie);vl(H,G)}return null}function J(H,B,G,ie,Ae){if(typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint")return H=H.get(G)||null,D(B,H,""+ie,Ae);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case v:return H=H.get(ie.key===null?G:ie.key)||null,$(B,H,ie,Ae);case E:return H=H.get(ie.key===null?G:ie.key)||null,W(B,H,ie,Ae);case k:var He=ie._init;return ie=He(ie._payload),J(H,B,G,ie,Ae)}if(se(ie)||ae(ie))return H=H.get(G)||null,re(B,H,ie,Ae,null);if(typeof ie.then=="function")return J(H,B,G,bl(ie),Ae);if(ie.$$typeof===L)return J(H,B,G,sl(B,ie),Ae);vl(B,ie)}return null}function Pe(H,B,G,ie){for(var Ae=null,He=null,Ne=B,Le=B=0,da=null;Ne!==null&&Le<G.length;Le++){Ne.index>Le?(da=Ne,Ne=null):da=Ne.sibling;var rt=Q(H,Ne,G[Le],ie);if(rt===null){Ne===null&&(Ne=da);break}e&&Ne&&rt.alternate===null&&a(H,Ne),B=h(rt,B,Le),He===null?Ae=rt:He.sibling=rt,He=rt,Ne=da}if(Le===G.length)return n(H,Ne),ot&&Qr(H,Le),Ae;if(Ne===null){for(;Le<G.length;Le++)Ne=ce(H,G[Le],ie),Ne!==null&&(B=h(Ne,B,Le),He===null?Ae=Ne:He.sibling=Ne,He=Ne);return ot&&Qr(H,Le),Ae}for(Ne=i(Ne);Le<G.length;Le++)da=J(Ne,H,Le,G[Le],ie),da!==null&&(e&&da.alternate!==null&&Ne.delete(da.key===null?Le:da.key),B=h(da,B,Le),He===null?Ae=da:He.sibling=da,He=da);return e&&Ne.forEach(function(jr){return a(H,jr)}),ot&&Qr(H,Le),Ae}function Ie(H,B,G,ie){if(G==null)throw Error(o(151));for(var Ae=null,He=null,Ne=B,Le=B=0,da=null,rt=G.next();Ne!==null&&!rt.done;Le++,rt=G.next()){Ne.index>Le?(da=Ne,Ne=null):da=Ne.sibling;var jr=Q(H,Ne,rt.value,ie);if(jr===null){Ne===null&&(Ne=da);break}e&&Ne&&jr.alternate===null&&a(H,Ne),B=h(jr,B,Le),He===null?Ae=jr:He.sibling=jr,He=jr,Ne=da}if(rt.done)return n(H,Ne),ot&&Qr(H,Le),Ae;if(Ne===null){for(;!rt.done;Le++,rt=G.next())rt=ce(H,rt.value,ie),rt!==null&&(B=h(rt,B,Le),He===null?Ae=rt:He.sibling=rt,He=rt);return ot&&Qr(H,Le),Ae}for(Ne=i(Ne);!rt.done;Le++,rt=G.next())rt=J(Ne,H,Le,rt.value,ie),rt!==null&&(e&&rt.alternate!==null&&Ne.delete(rt.key===null?Le:rt.key),B=h(rt,B,Le),He===null?Ae=rt:He.sibling=rt,He=rt);return e&&Ne.forEach(function(UE){return a(H,UE)}),ot&&Qr(H,Le),Ae}function bt(H,B,G,ie){if(typeof G=="object"&&G!==null&&G.type===R&&G.key===null&&(G=G.props.children),typeof G=="object"&&G!==null){switch(G.$$typeof){case v:e:{for(var Ae=G.key;B!==null;){if(B.key===Ae){if(Ae=G.type,Ae===R){if(B.tag===7){n(H,B.sibling),ie=d(B,G.props.children),ie.return=H,H=ie;break e}}else if(B.elementType===Ae||typeof Ae=="object"&&Ae!==null&&Ae.$$typeof===k&&Bh(Ae)===B.type){n(H,B.sibling),ie=d(B,G.props),Uo(ie,G),ie.return=H,H=ie;break e}n(H,B);break}else a(H,B);B=B.sibling}G.type===R?(ie=Kr(G.props.children,H.mode,ie,G.key),ie.return=H,H=ie):(ie=tl(G.type,G.key,G.props,null,H.mode,ie),Uo(ie,G),ie.return=H,H=ie)}return w(H);case E:e:{for(Ae=G.key;B!==null;){if(B.key===Ae)if(B.tag===4&&B.stateNode.containerInfo===G.containerInfo&&B.stateNode.implementation===G.implementation){n(H,B.sibling),ie=d(B,G.children||[]),ie.return=H,H=ie;break e}else{n(H,B);break}else a(H,B);B=B.sibling}ie=Zc(G,H.mode,ie),ie.return=H,H=ie}return w(H);case k:return Ae=G._init,G=Ae(G._payload),bt(H,B,G,ie)}if(se(G))return Pe(H,B,G,ie);if(ae(G)){if(Ae=ae(G),typeof Ae!="function")throw Error(o(150));return G=Ae.call(G),Ie(H,B,G,ie)}if(typeof G.then=="function")return bt(H,B,bl(G),ie);if(G.$$typeof===L)return bt(H,B,sl(H,G),ie);vl(H,G)}return typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint"?(G=""+G,B!==null&&B.tag===6?(n(H,B.sibling),ie=d(B,G),ie.return=H,H=ie):(n(H,B),ie=Kc(G,H.mode,ie),ie.return=H,H=ie),w(H)):n(H,B)}return function(H,B,G,ie){try{Fo=0;var Ae=bt(H,B,G,ie);return qs=null,Ae}catch(Ne){if(Ne===Io||Ne===il)throw Ne;var He=Xa(29,Ne,null,H.mode);return He.lanes=ie,He.return=H,He}}}var Ms=zh(!0),Yh=zh(!1),ln=ee(null),In=null;function wr(e){var a=e.alternate;V(aa,aa.current&1),V(ln,e),In===null&&(a===null||ks.current!==null||a.memoizedState!==null)&&(In=e)}function Hh(e){if(e.tag===22){if(V(aa,aa.current),V(ln,e),In===null){var a=e.alternate;a!==null&&a.memoizedState!==null&&(In=e)}}else xr()}function xr(){V(aa,aa.current),V(ln,ln.current)}function Jn(e){z(ln),In===e&&(In=null),z(aa)}var aa=ee(0);function El(e){for(var a=e;a!==null;){if(a.tag===13){var n=a.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||vu(n)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!==void 0){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}function _d(e,a,n,i){a=e.memoizedState,n=n(i,a),n=n==null?a:u({},a,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Id={enqueueSetState:function(e,a,n){e=e._reactInternals;var i=Qa(),d=br(i);d.payload=a,n!=null&&(d.callback=n),a=vr(e,d,i),a!==null&&(Ja(a,e,i),ko(a,e,i))},enqueueReplaceState:function(e,a,n){e=e._reactInternals;var i=Qa(),d=br(i);d.tag=1,d.payload=a,n!=null&&(d.callback=n),a=vr(e,d,i),a!==null&&(Ja(a,e,i),ko(a,e,i))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var n=Qa(),i=br(n);i.tag=2,a!=null&&(i.callback=a),a=vr(e,i,n),a!==null&&(Ja(a,e,n),ko(a,e,n))}};function Vh(e,a,n,i,d,h,w){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,h,w):a.prototype&&a.prototype.isPureReactComponent?!So(n,i)||!So(d,h):!0}function Gh(e,a,n,i){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(n,i),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(n,i),a.state!==e&&Id.enqueueReplaceState(a,a.state,null)}function ss(e,a){var n=a;if("ref"in a){n={};for(var i in a)i!=="ref"&&(n[i]=a[i])}if(e=e.defaultProps){n===a&&(n=u({},n));for(var d in e)n[d]===void 0&&(n[d]=e[d])}return n}var wl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Xh(e){wl(e)}function Wh(e){console.error(e)}function Kh(e){wl(e)}function xl(e,a){try{var n=e.onUncaughtError;n(a.value,{componentStack:a.stack})}catch(i){setTimeout(function(){throw i})}}function Zh(e,a,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(d){setTimeout(function(){throw d})}}function Ld(e,a,n){return n=br(n),n.tag=3,n.payload={element:null},n.callback=function(){xl(e,a)},n}function Qh(e){return e=br(e),e.tag=3,e}function Jh(e,a,n,i){var d=n.type.getDerivedStateFromError;if(typeof d=="function"){var h=i.value;e.payload=function(){return d(h)},e.callback=function(){Zh(a,n,i)}}var w=n.stateNode;w!==null&&typeof w.componentDidCatch=="function"&&(e.callback=function(){Zh(a,n,i),typeof d!="function"&&(Cr===null?Cr=new Set([this]):Cr.add(this));var D=i.stack;this.componentDidCatch(i.value,{componentStack:D!==null?D:""})})}function U0(e,a,n,i,d){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(a=n.alternate,a!==null&&Co(a,n,d,!0),n=ln.current,n!==null){switch(n.tag){case 13:return In===null?au():n.alternate===null&&Mt===0&&(Mt=3),n.flags&=-257,n.flags|=65536,n.lanes=d,i===id?n.flags|=16384:(a=n.updateQueue,a===null?n.updateQueue=new Set([i]):a.add(i),ru(e,i,d)),!1;case 22:return n.flags|=65536,i===id?n.flags|=16384:(a=n.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=a):(n=a.retryQueue,n===null?a.retryQueue=new Set([i]):n.add(i)),ru(e,i,d)),!1}throw Error(o(435,n.tag))}return ru(e,i,d),au(),!1}if(ot)return a=ln.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=d,i!==ed&&(e=Error(o(422),{cause:i}),No(nn(e,n)))):(i!==ed&&(a=Error(o(423),{cause:i}),No(nn(a,n))),e=e.current.alternate,e.flags|=65536,d&=-d,e.lanes|=d,i=nn(i,n),d=Ld(e.stateNode,i,d),dd(e,d),Mt!==4&&(Mt=2)),!1;var h=Error(o(520),{cause:i});if(h=nn(h,n),Xo===null?Xo=[h]:Xo.push(h),Mt!==4&&(Mt=2),a===null)return!0;i=nn(i,n),n=a;do{switch(n.tag){case 3:return n.flags|=65536,e=d&-d,n.lanes|=e,e=Ld(n.stateNode,i,e),dd(n,e),!1;case 1:if(a=n.type,h=n.stateNode,(n.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Cr===null||!Cr.has(h))))return n.flags|=65536,d&=-d,n.lanes|=d,d=Qh(d),Jh(d,e,n,i),dd(n,d),!1}n=n.return}while(n!==null);return!1}var eg=Error(o(461)),la=!1;function ma(e,a,n,i){a.child=e===null?Yh(a,null,n,i):Ms(a,e.child,n,i)}function tg(e,a,n,i,d){n=n.render;var h=a.ref;if("ref"in i){var w={};for(var D in i)D!=="ref"&&(w[D]=i[D])}else w=i;return as(a),i=gd(e,a,n,w,h,d),D=md(),e!==null&&!la?(yd(e,a,d),er(e,a,d)):(ot&&D&&Qc(a),a.flags|=1,ma(e,a,i,d),a.child)}function ag(e,a,n,i,d){if(e===null){var h=n.type;return typeof h=="function"&&!Wc(h)&&h.defaultProps===void 0&&n.compare===null?(a.tag=15,a.type=h,ng(e,a,h,i,d)):(e=tl(n.type,null,i,a,a.mode,d),e.ref=a.ref,e.return=a,a.child=e)}if(h=e.child,!Fd(e,d)){var w=h.memoizedProps;if(n=n.compare,n=n!==null?n:So,n(w,i)&&e.ref===a.ref)return er(e,a,d)}return a.flags|=1,e=Gn(h,i),e.ref=a.ref,e.return=a,a.child=e}function ng(e,a,n,i,d){if(e!==null){var h=e.memoizedProps;if(So(h,i)&&e.ref===a.ref)if(la=!1,a.pendingProps=i=h,Fd(e,d))(e.flags&131072)!==0&&(la=!0);else return a.lanes=e.lanes,er(e,a,d)}return kd(e,a,n,i,d)}function rg(e,a,n){var i=a.pendingProps,d=i.children,h=e!==null?e.memoizedState:null;if(i.mode==="hidden"){if((a.flags&128)!==0){if(i=h!==null?h.baseLanes|n:n,e!==null){for(d=a.child=e.child,h=0;d!==null;)h=h|d.lanes|d.childLanes,d=d.sibling;a.childLanes=h&~i}else a.childLanes=0,a.child=null;return sg(e,a,i,n)}if((n&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&ol(a,h!==null?h.cachePool:null),h!==null?nh(a,h):pd(),Hh(a);else return a.lanes=a.childLanes=536870912,sg(e,a,h!==null?h.baseLanes|n:n,n)}else h!==null?(ol(a,h.cachePool),nh(a,h),xr(),a.memoizedState=null):(e!==null&&ol(a,null),pd(),xr());return ma(e,a,d,n),a.child}function sg(e,a,n,i){var d=od();return d=d===null?null:{parent:ta._currentValue,pool:d},a.memoizedState={baseLanes:n,cachePool:d},e!==null&&ol(a,null),pd(),Hh(a),e!==null&&Co(e,a,i,!0),null}function Sl(e,a){var n=a.ref;if(n===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(o(284));(e===null||e.ref!==n)&&(a.flags|=4194816)}}function kd(e,a,n,i,d){return as(a),n=gd(e,a,n,i,void 0,d),i=md(),e!==null&&!la?(yd(e,a,d),er(e,a,d)):(ot&&i&&Qc(a),a.flags|=1,ma(e,a,n,d),a.child)}function og(e,a,n,i,d,h){return as(a),a.updateQueue=null,n=sh(a,i,n,d),rh(e),i=md(),e!==null&&!la?(yd(e,a,h),er(e,a,h)):(ot&&i&&Qc(a),a.flags|=1,ma(e,a,n,h),a.child)}function ig(e,a,n,i,d){if(as(a),a.stateNode===null){var h=Cs,w=n.contextType;typeof w=="object"&&w!==null&&(h=Na(w)),h=new n(i,h),a.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=Id,a.stateNode=h,h._reactInternals=a,h=a.stateNode,h.props=i,h.state=a.memoizedState,h.refs={},ld(a),w=n.contextType,h.context=typeof w=="object"&&w!==null?Na(w):Cs,h.state=a.memoizedState,w=n.getDerivedStateFromProps,typeof w=="function"&&(_d(a,n,w,i),h.state=a.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(w=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),w!==h.state&&Id.enqueueReplaceState(h,h.state,null),Oo(a,i,h,d),Po(),h.state=a.memoizedState),typeof h.componentDidMount=="function"&&(a.flags|=4194308),i=!0}else if(e===null){h=a.stateNode;var D=a.memoizedProps,$=ss(n,D);h.props=$;var W=h.context,re=n.contextType;w=Cs,typeof re=="object"&&re!==null&&(w=Na(re));var ce=n.getDerivedStateFromProps;re=typeof ce=="function"||typeof h.getSnapshotBeforeUpdate=="function",D=a.pendingProps!==D,re||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(D||W!==w)&&Gh(a,h,i,w),yr=!1;var Q=a.memoizedState;h.state=Q,Oo(a,i,h,d),Po(),W=a.memoizedState,D||Q!==W||yr?(typeof ce=="function"&&(_d(a,n,ce,i),W=a.memoizedState),($=yr||Vh(a,n,$,i,Q,W,w))?(re||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(a.flags|=4194308)):(typeof h.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=i,a.memoizedState=W),h.props=i,h.state=W,h.context=w,i=$):(typeof h.componentDidMount=="function"&&(a.flags|=4194308),i=!1)}else{h=a.stateNode,cd(e,a),w=a.memoizedProps,re=ss(n,w),h.props=re,ce=a.pendingProps,Q=h.context,W=n.contextType,$=Cs,typeof W=="object"&&W!==null&&($=Na(W)),D=n.getDerivedStateFromProps,(W=typeof D=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(w!==ce||Q!==$)&&Gh(a,h,i,$),yr=!1,Q=a.memoizedState,h.state=Q,Oo(a,i,h,d),Po();var J=a.memoizedState;w!==ce||Q!==J||yr||e!==null&&e.dependencies!==null&&rl(e.dependencies)?(typeof D=="function"&&(_d(a,n,D,i),J=a.memoizedState),(re=yr||Vh(a,n,re,i,Q,J,$)||e!==null&&e.dependencies!==null&&rl(e.dependencies))?(W||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(i,J,$),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(i,J,$)),typeof h.componentDidUpdate=="function"&&(a.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof h.componentDidUpdate!="function"||w===e.memoizedProps&&Q===e.memoizedState||(a.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||w===e.memoizedProps&&Q===e.memoizedState||(a.flags|=1024),a.memoizedProps=i,a.memoizedState=J),h.props=i,h.state=J,h.context=$,i=re):(typeof h.componentDidUpdate!="function"||w===e.memoizedProps&&Q===e.memoizedState||(a.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||w===e.memoizedProps&&Q===e.memoizedState||(a.flags|=1024),i=!1)}return h=i,Sl(e,a),i=(a.flags&128)!==0,h||i?(h=a.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:h.render(),a.flags|=1,e!==null&&i?(a.child=Ms(a,e.child,null,d),a.child=Ms(a,null,n,d)):ma(e,a,n,d),a.memoizedState=h.state,e=a.child):e=er(e,a,d),e}function lg(e,a,n,i){return Do(),a.flags|=256,ma(e,a,n,i),a.child}var Pd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Od(e){return{baseLanes:e,cachePool:Wf()}}function jd(e,a,n){return e=e!==null?e.childLanes&~n:0,a&&(e|=cn),e}function cg(e,a,n){var i=a.pendingProps,d=!1,h=(a.flags&128)!==0,w;if((w=h)||(w=e!==null&&e.memoizedState===null?!1:(aa.current&2)!==0),w&&(d=!0,a.flags&=-129),w=(a.flags&32)!==0,a.flags&=-33,e===null){if(ot){if(d?wr(a):xr(),ot){var D=qt,$;if($=D){e:{for($=D,D=_n;$.nodeType!==8;){if(!D){D=null;break e}if($=En($.nextSibling),$===null){D=null;break e}}D=$}D!==null?(a.memoizedState={dehydrated:D,treeContext:Zr!==null?{id:Xn,overflow:Wn}:null,retryLane:536870912,hydrationErrors:null},$=Xa(18,null,null,0),$.stateNode=D,$.return=a,a.child=$,La=a,qt=null,$=!0):$=!1}$||es(a)}if(D=a.memoizedState,D!==null&&(D=D.dehydrated,D!==null))return vu(D)?a.lanes=32:a.lanes=536870912,null;Jn(a)}return D=i.children,i=i.fallback,d?(xr(),d=a.mode,D=Tl({mode:"hidden",children:D},d),i=Kr(i,d,n,null),D.return=a,i.return=a,D.sibling=i,a.child=D,d=a.child,d.memoizedState=Od(n),d.childLanes=jd(e,w,n),a.memoizedState=Pd,i):(wr(a),qd(a,D))}if($=e.memoizedState,$!==null&&(D=$.dehydrated,D!==null)){if(h)a.flags&256?(wr(a),a.flags&=-257,a=Md(e,a,n)):a.memoizedState!==null?(xr(),a.child=e.child,a.flags|=128,a=null):(xr(),d=i.fallback,D=a.mode,i=Tl({mode:"visible",children:i.children},D),d=Kr(d,D,n,null),d.flags|=2,i.return=a,d.return=a,i.sibling=d,a.child=i,Ms(a,e.child,null,n),i=a.child,i.memoizedState=Od(n),i.childLanes=jd(e,w,n),a.memoizedState=Pd,a=d);else if(wr(a),vu(D)){if(w=D.nextSibling&&D.nextSibling.dataset,w)var W=w.dgst;w=W,i=Error(o(419)),i.stack="",i.digest=w,No({value:i,source:null,stack:null}),a=Md(e,a,n)}else if(la||Co(e,a,n,!1),w=(n&e.childLanes)!==0,la||w){if(w=Tt,w!==null&&(i=n&-n,i=(i&42)!==0?1:Pt(i),i=(i&(w.suspendedLanes|n))!==0?0:i,i!==0&&i!==$.retryLane))throw $.retryLane=i,Ns(e,i),Ja(w,e,i),eg;D.data==="$?"||au(),a=Md(e,a,n)}else D.data==="$?"?(a.flags|=192,a.child=e.child,a=null):(e=$.treeContext,qt=En(D.nextSibling),La=a,ot=!0,Jr=null,_n=!1,e!==null&&(sn[on++]=Xn,sn[on++]=Wn,sn[on++]=Zr,Xn=e.id,Wn=e.overflow,Zr=a),a=qd(a,i.children),a.flags|=4096);return a}return d?(xr(),d=i.fallback,D=a.mode,$=e.child,W=$.sibling,i=Gn($,{mode:"hidden",children:i.children}),i.subtreeFlags=$.subtreeFlags&65011712,W!==null?d=Gn(W,d):(d=Kr(d,D,n,null),d.flags|=2),d.return=a,i.return=a,i.sibling=d,a.child=i,i=d,d=a.child,D=e.child.memoizedState,D===null?D=Od(n):($=D.cachePool,$!==null?(W=ta._currentValue,$=$.parent!==W?{parent:W,pool:W}:$):$=Wf(),D={baseLanes:D.baseLanes|n,cachePool:$}),d.memoizedState=D,d.childLanes=jd(e,w,n),a.memoizedState=Pd,i):(wr(a),n=e.child,e=n.sibling,n=Gn(n,{mode:"visible",children:i.children}),n.return=a,n.sibling=null,e!==null&&(w=a.deletions,w===null?(a.deletions=[e],a.flags|=16):w.push(e)),a.child=n,a.memoizedState=null,n)}function qd(e,a){return a=Tl({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function Tl(e,a){return e=Xa(22,e,null,a),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function Md(e,a,n){return Ms(a,e.child,null,n),e=qd(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function dg(e,a,n){e.lanes|=a;var i=e.alternate;i!==null&&(i.lanes|=a),ad(e.return,a,n)}function $d(e,a,n,i,d){var h=e.memoizedState;h===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:d}:(h.isBackwards=a,h.rendering=null,h.renderingStartTime=0,h.last=i,h.tail=n,h.tailMode=d)}function ug(e,a,n){var i=a.pendingProps,d=i.revealOrder,h=i.tail;if(ma(e,a,i.children,n),i=aa.current,(i&2)!==0)i=i&1|2,a.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&dg(e,n,a);else if(e.tag===19)dg(e,n,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}switch(V(aa,i),d){case"forwards":for(n=a.child,d=null;n!==null;)e=n.alternate,e!==null&&El(e)===null&&(d=n),n=n.sibling;n=d,n===null?(d=a.child,a.child=null):(d=n.sibling,n.sibling=null),$d(a,!1,d,n,h);break;case"backwards":for(n=null,d=a.child,a.child=null;d!==null;){if(e=d.alternate,e!==null&&El(e)===null){a.child=d;break}e=d.sibling,d.sibling=n,n=d,d=e}$d(a,!0,n,null,h);break;case"together":$d(a,!1,null,null,void 0);break;default:a.memoizedState=null}return a.child}function er(e,a,n){if(e!==null&&(a.dependencies=e.dependencies),Nr|=a.lanes,(n&a.childLanes)===0)if(e!==null){if(Co(e,a,n,!1),(n&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(o(153));if(a.child!==null){for(e=a.child,n=Gn(e,e.pendingProps),a.child=n,n.return=a;e.sibling!==null;)e=e.sibling,n=n.sibling=Gn(e,e.pendingProps),n.return=a;n.sibling=null}return a.child}function Fd(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&rl(e)))}function B0(e,a,n){switch(a.tag){case 3:Ce(a,a.stateNode.containerInfo),mr(a,ta,e.memoizedState.cache),Do();break;case 27:case 5:at(a);break;case 4:Ce(a,a.stateNode.containerInfo);break;case 10:mr(a,a.type,a.memoizedProps.value);break;case 13:var i=a.memoizedState;if(i!==null)return i.dehydrated!==null?(wr(a),a.flags|=128,null):(n&a.child.childLanes)!==0?cg(e,a,n):(wr(a),e=er(e,a,n),e!==null?e.sibling:null);wr(a);break;case 19:var d=(e.flags&128)!==0;if(i=(n&a.childLanes)!==0,i||(Co(e,a,n,!1),i=(n&a.childLanes)!==0),d){if(i)return ug(e,a,n);a.flags|=128}if(d=a.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),V(aa,aa.current),i)break;return null;case 22:case 23:return a.lanes=0,rg(e,a,n);case 24:mr(a,ta,e.memoizedState.cache)}return er(e,a,n)}function pg(e,a,n){if(e!==null)if(e.memoizedProps!==a.pendingProps)la=!0;else{if(!Fd(e,n)&&(a.flags&128)===0)return la=!1,B0(e,a,n);la=(e.flags&131072)!==0}else la=!1,ot&&(a.flags&1048576)!==0&&Bf(a,nl,a.index);switch(a.lanes=0,a.tag){case 16:e:{e=a.pendingProps;var i=a.elementType,d=i._init;if(i=d(i._payload),a.type=i,typeof i=="function")Wc(i)?(e=ss(i,e),a.tag=1,a=ig(null,a,i,e,n)):(a.tag=0,a=kd(null,a,i,e,n));else{if(i!=null){if(d=i.$$typeof,d===C){a.tag=11,a=tg(null,a,i,e,n);break e}else if(d===N){a.tag=14,a=ag(null,a,i,e,n);break e}}throw a=ve(i)||i,Error(o(306,a,""))}}return a;case 0:return kd(e,a,a.type,a.pendingProps,n);case 1:return i=a.type,d=ss(i,a.pendingProps),ig(e,a,i,d,n);case 3:e:{if(Ce(a,a.stateNode.containerInfo),e===null)throw Error(o(387));i=a.pendingProps;var h=a.memoizedState;d=h.element,cd(e,a),Oo(a,i,null,n);var w=a.memoizedState;if(i=w.cache,mr(a,ta,i),i!==h.cache&&nd(a,[ta],n,!0),Po(),i=w.element,h.isDehydrated)if(h={element:i,isDehydrated:!1,cache:w.cache},a.updateQueue.baseState=h,a.memoizedState=h,a.flags&256){a=lg(e,a,i,n);break e}else if(i!==d){d=nn(Error(o(424)),a),No(d),a=lg(e,a,i,n);break e}else for(e=a.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,qt=En(e.firstChild),La=a,ot=!0,Jr=null,_n=!0,n=Yh(a,null,i,n),a.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Do(),i===d){a=er(e,a,n);break e}ma(e,a,i,n)}a=a.child}return a;case 26:return Sl(e,a),e===null?(n=mm(a.type,null,a.pendingProps,null))?a.memoizedState=n:ot||(n=a.type,e=a.pendingProps,i=Ml(ye.current).createElement(n),i[vt]=a,i[Bt]=e,ba(i,n,e),_t(i),a.stateNode=i):a.memoizedState=mm(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return at(a),e===null&&ot&&(i=a.stateNode=fm(a.type,a.pendingProps,ye.current),La=a,_n=!0,d=qt,Ir(a.type)?(Eu=d,qt=En(i.firstChild)):qt=d),ma(e,a,a.pendingProps.children,n),Sl(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&ot&&((d=i=qt)&&(i=mE(i,a.type,a.pendingProps,_n),i!==null?(a.stateNode=i,La=a,qt=En(i.firstChild),_n=!1,d=!0):d=!1),d||es(a)),at(a),d=a.type,h=a.pendingProps,w=e!==null?e.memoizedProps:null,i=h.children,mu(d,h)?i=null:w!==null&&mu(d,w)&&(a.flags|=32),a.memoizedState!==null&&(d=gd(e,a,P0,null,null,n),ni._currentValue=d),Sl(e,a),ma(e,a,i,n),a.child;case 6:return e===null&&ot&&((e=n=qt)&&(n=yE(n,a.pendingProps,_n),n!==null?(a.stateNode=n,La=a,qt=null,e=!0):e=!1),e||es(a)),null;case 13:return cg(e,a,n);case 4:return Ce(a,a.stateNode.containerInfo),i=a.pendingProps,e===null?a.child=Ms(a,null,i,n):ma(e,a,i,n),a.child;case 11:return tg(e,a,a.type,a.pendingProps,n);case 7:return ma(e,a,a.pendingProps,n),a.child;case 8:return ma(e,a,a.pendingProps.children,n),a.child;case 12:return ma(e,a,a.pendingProps.children,n),a.child;case 10:return i=a.pendingProps,mr(a,a.type,i.value),ma(e,a,i.children,n),a.child;case 9:return d=a.type._context,i=a.pendingProps.children,as(a),d=Na(d),i=i(d),a.flags|=1,ma(e,a,i,n),a.child;case 14:return ag(e,a,a.type,a.pendingProps,n);case 15:return ng(e,a,a.type,a.pendingProps,n);case 19:return ug(e,a,n);case 31:return i=a.pendingProps,n=a.mode,i={mode:i.mode,children:i.children},e===null?(n=Tl(i,n),n.ref=a.ref,a.child=n,n.return=a,a=n):(n=Gn(e.child,i),n.ref=a.ref,a.child=n,n.return=a,a=n),a;case 22:return rg(e,a,n);case 24:return as(a),i=Na(ta),e===null?(d=od(),d===null&&(d=Tt,h=rd(),d.pooledCache=h,h.refCount++,h!==null&&(d.pooledCacheLanes|=n),d=h),a.memoizedState={parent:i,cache:d},ld(a),mr(a,ta,d)):((e.lanes&n)!==0&&(cd(e,a),Oo(a,null,null,n),Po()),d=e.memoizedState,h=a.memoizedState,d.parent!==i?(d={parent:i,cache:i},a.memoizedState=d,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=d),mr(a,ta,i)):(i=h.cache,mr(a,ta,i),i!==d.cache&&nd(a,[ta],n,!0))),ma(e,a,a.pendingProps.children,n),a.child;case 29:throw a.pendingProps}throw Error(o(156,a.tag))}function tr(e){e.flags|=4}function fg(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!wm(a)){if(a=ln.current,a!==null&&((et&4194048)===et?In!==null:(et&62914560)!==et&&(et&536870912)===0||a!==In))throw Lo=id,Kf;e.flags|=8192}}function Al(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?oa():536870912,e.lanes|=a,Bs|=a)}function Bo(e,a){if(!ot)switch(e.tailMode){case"hidden":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function It(e){var a=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(a)for(var d=e.child;d!==null;)n|=d.lanes|d.childLanes,i|=d.subtreeFlags&65011712,i|=d.flags&65011712,d.return=e,d=d.sibling;else for(d=e.child;d!==null;)n|=d.lanes|d.childLanes,i|=d.subtreeFlags,i|=d.flags,d.return=e,d=d.sibling;return e.subtreeFlags|=i,e.childLanes=n,a}function z0(e,a,n){var i=a.pendingProps;switch(Jc(a),a.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return It(a),null;case 1:return It(a),null;case 3:return n=a.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),a.memoizedState.cache!==i&&(a.flags|=2048),Zn(ta),gt(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ao(a)?tr(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Hf())),It(a),null;case 26:return n=a.memoizedState,e===null?(tr(a),n!==null?(It(a),fg(a,n)):(It(a),a.flags&=-16777217)):n?n!==e.memoizedState?(tr(a),It(a),fg(a,n)):(It(a),a.flags&=-16777217):(e.memoizedProps!==i&&tr(a),It(a),a.flags&=-16777217),null;case 27:At(a),n=ye.current;var d=a.type;if(e!==null&&a.stateNode!=null)e.memoizedProps!==i&&tr(a);else{if(!i){if(a.stateNode===null)throw Error(o(166));return It(a),null}e=oe.current,Ao(a)?zf(a):(e=fm(d,i,n),a.stateNode=e,tr(a))}return It(a),null;case 5:if(At(a),n=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==i&&tr(a);else{if(!i){if(a.stateNode===null)throw Error(o(166));return It(a),null}if(e=oe.current,Ao(a))zf(a);else{switch(d=Ml(ye.current),e){case 1:e=d.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=d.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=d.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=d.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=d.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof i.is=="string"?d.createElement("select",{is:i.is}):d.createElement("select"),i.multiple?e.multiple=!0:i.size&&(e.size=i.size);break;default:e=typeof i.is=="string"?d.createElement(n,{is:i.is}):d.createElement(n)}}e[vt]=a,e[Bt]=i;e:for(d=a.child;d!==null;){if(d.tag===5||d.tag===6)e.appendChild(d.stateNode);else if(d.tag!==4&&d.tag!==27&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===a)break e;for(;d.sibling===null;){if(d.return===null||d.return===a)break e;d=d.return}d.sibling.return=d.return,d=d.sibling}a.stateNode=e;e:switch(ba(e,n,i),n){case"button":case"input":case"select":case"textarea":e=!!i.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&tr(a)}}return It(a),a.flags&=-16777217,null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==i&&tr(a);else{if(typeof i!="string"&&a.stateNode===null)throw Error(o(166));if(e=ye.current,Ao(a)){if(e=a.stateNode,n=a.memoizedProps,i=null,d=La,d!==null)switch(d.tag){case 27:case 5:i=d.memoizedProps}e[vt]=a,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||om(e.nodeValue,n)),e||es(a)}else e=Ml(e).createTextNode(i),e[vt]=a,a.stateNode=e}return It(a),null;case 13:if(i=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(d=Ao(a),i!==null&&i.dehydrated!==null){if(e===null){if(!d)throw Error(o(318));if(d=a.memoizedState,d=d!==null?d.dehydrated:null,!d)throw Error(o(317));d[vt]=a}else Do(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;It(a),d=!1}else d=Hf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=d),d=!0;if(!d)return a.flags&256?(Jn(a),a):(Jn(a),null)}if(Jn(a),(a.flags&128)!==0)return a.lanes=n,a;if(n=i!==null,e=e!==null&&e.memoizedState!==null,n){i=a.child,d=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(d=i.alternate.memoizedState.cachePool.pool);var h=null;i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(h=i.memoizedState.cachePool.pool),h!==d&&(i.flags|=2048)}return n!==e&&n&&(a.child.flags|=8192),Al(a,a.updateQueue),It(a),null;case 4:return gt(),e===null&&uu(a.stateNode.containerInfo),It(a),null;case 10:return Zn(a.type),It(a),null;case 19:if(z(aa),d=a.memoizedState,d===null)return It(a),null;if(i=(a.flags&128)!==0,h=d.rendering,h===null)if(i)Bo(d,!1);else{if(Mt!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(h=El(e),h!==null){for(a.flags|=128,Bo(d,!1),e=h.updateQueue,a.updateQueue=e,Al(a,e),a.subtreeFlags=0,e=n,n=a.child;n!==null;)Uf(n,e),n=n.sibling;return V(aa,aa.current&1|2),a.child}e=e.sibling}d.tail!==null&&me()>Cl&&(a.flags|=128,i=!0,Bo(d,!1),a.lanes=4194304)}else{if(!i)if(e=El(h),e!==null){if(a.flags|=128,i=!0,e=e.updateQueue,a.updateQueue=e,Al(a,e),Bo(d,!0),d.tail===null&&d.tailMode==="hidden"&&!h.alternate&&!ot)return It(a),null}else 2*me()-d.renderingStartTime>Cl&&n!==536870912&&(a.flags|=128,i=!0,Bo(d,!1),a.lanes=4194304);d.isBackwards?(h.sibling=a.child,a.child=h):(e=d.last,e!==null?e.sibling=h:a.child=h,d.last=h)}return d.tail!==null?(a=d.tail,d.rendering=a,d.tail=a.sibling,d.renderingStartTime=me(),a.sibling=null,e=aa.current,V(aa,i?e&1|2:e&1),a):(It(a),null);case 22:case 23:return Jn(a),fd(),i=a.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(a.flags|=8192):i&&(a.flags|=8192),i?(n&536870912)!==0&&(a.flags&128)===0&&(It(a),a.subtreeFlags&6&&(a.flags|=8192)):It(a),n=a.updateQueue,n!==null&&Al(a,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==n&&(a.flags|=2048),e!==null&&z(ns),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),a.memoizedState.cache!==n&&(a.flags|=2048),Zn(ta),It(a),null;case 25:return null;case 30:return null}throw Error(o(156,a.tag))}function Y0(e,a){switch(Jc(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return Zn(ta),gt(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return At(a),null;case 13:if(Jn(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(o(340));Do()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return z(aa),null;case 4:return gt(),null;case 10:return Zn(a.type),null;case 22:case 23:return Jn(a),fd(),e!==null&&z(ns),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return Zn(ta),null;case 25:return null;default:return null}}function hg(e,a){switch(Jc(a),a.tag){case 3:Zn(ta),gt();break;case 26:case 27:case 5:At(a);break;case 4:gt();break;case 13:Jn(a);break;case 19:z(aa);break;case 10:Zn(a.type);break;case 22:case 23:Jn(a),fd(),e!==null&&z(ns);break;case 24:Zn(ta)}}function zo(e,a){try{var n=a.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var d=i.next;n=d;do{if((n.tag&e)===e){i=void 0;var h=n.create,w=n.inst;i=h(),w.destroy=i}n=n.next}while(n!==d)}}catch(D){wt(a,a.return,D)}}function Sr(e,a,n){try{var i=a.updateQueue,d=i!==null?i.lastEffect:null;if(d!==null){var h=d.next;i=h;do{if((i.tag&e)===e){var w=i.inst,D=w.destroy;if(D!==void 0){w.destroy=void 0,d=a;var $=n,W=D;try{W()}catch(re){wt(d,$,re)}}}i=i.next}while(i!==h)}}catch(re){wt(a,a.return,re)}}function gg(e){var a=e.updateQueue;if(a!==null){var n=e.stateNode;try{ah(a,n)}catch(i){wt(e,e.return,i)}}}function mg(e,a,n){n.props=ss(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){wt(e,a,i)}}function Yo(e,a){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(d){wt(e,a,d)}}function Ln(e,a){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(d){wt(e,a,d)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(d){wt(e,a,d)}else n.current=null}function yg(e){var a=e.type,n=e.memoizedProps,i=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(d){wt(e,e.return,d)}}function Ud(e,a,n){try{var i=e.stateNode;uE(i,e.type,n,a),i[Bt]=a}catch(d){wt(e,e.return,d)}}function bg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ir(e.type)||e.tag===4}function Bd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||bg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ir(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zd(e,a,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,a?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,a):(a=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,a.appendChild(e),n=n._reactRootContainer,n!=null||a.onclick!==null||(a.onclick=ql));else if(i!==4&&(i===27&&Ir(e.type)&&(n=e.stateNode,a=null),e=e.child,e!==null))for(zd(e,a,n),e=e.sibling;e!==null;)zd(e,a,n),e=e.sibling}function Dl(e,a,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,a?n.insertBefore(e,a):n.appendChild(e);else if(i!==4&&(i===27&&Ir(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Dl(e,a,n),e=e.sibling;e!==null;)Dl(e,a,n),e=e.sibling}function vg(e){var a=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,d=a.attributes;d.length;)a.removeAttributeNode(d[0]);ba(a,i,n),a[vt]=e,a[Bt]=n}catch(h){wt(e,e.return,h)}}var ar=!1,Ht=!1,Yd=!1,Eg=typeof WeakSet=="function"?WeakSet:Set,ca=null;function H0(e,a){if(e=e.containerInfo,hu=Yl,e=If(e),Bc(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var d=i.anchorOffset,h=i.focusNode;i=i.focusOffset;try{n.nodeType,h.nodeType}catch{n=null;break e}var w=0,D=-1,$=-1,W=0,re=0,ce=e,Q=null;t:for(;;){for(var J;ce!==n||d!==0&&ce.nodeType!==3||(D=w+d),ce!==h||i!==0&&ce.nodeType!==3||($=w+i),ce.nodeType===3&&(w+=ce.nodeValue.length),(J=ce.firstChild)!==null;)Q=ce,ce=J;for(;;){if(ce===e)break t;if(Q===n&&++W===d&&(D=w),Q===h&&++re===i&&($=w),(J=ce.nextSibling)!==null)break;ce=Q,Q=ce.parentNode}ce=J}n=D===-1||$===-1?null:{start:D,end:$}}else n=null}n=n||{start:0,end:0}}else n=null;for(gu={focusedElem:e,selectionRange:n},Yl=!1,ca=a;ca!==null;)if(a=ca,e=a.child,(a.subtreeFlags&1024)!==0&&e!==null)e.return=a,ca=e;else for(;ca!==null;){switch(a=ca,h=a.alternate,e=a.flags,a.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&h!==null){e=void 0,n=a,d=h.memoizedProps,h=h.memoizedState,i=n.stateNode;try{var Pe=ss(n.type,d,n.elementType===n.type);e=i.getSnapshotBeforeUpdate(Pe,h),i.__reactInternalSnapshotBeforeUpdate=e}catch(Ie){wt(n,n.return,Ie)}}break;case 3:if((e&1024)!==0){if(e=a.stateNode.containerInfo,n=e.nodeType,n===9)bu(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":bu(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(o(163))}if(e=a.sibling,e!==null){e.return=a.return,ca=e;break}ca=a.return}}function wg(e,a,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Tr(e,n),i&4&&zo(5,n);break;case 1:if(Tr(e,n),i&4)if(e=n.stateNode,a===null)try{e.componentDidMount()}catch(w){wt(n,n.return,w)}else{var d=ss(n.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(d,a,e.__reactInternalSnapshotBeforeUpdate)}catch(w){wt(n,n.return,w)}}i&64&&gg(n),i&512&&Yo(n,n.return);break;case 3:if(Tr(e,n),i&64&&(e=n.updateQueue,e!==null)){if(a=null,n.child!==null)switch(n.child.tag){case 27:case 5:a=n.child.stateNode;break;case 1:a=n.child.stateNode}try{ah(e,a)}catch(w){wt(n,n.return,w)}}break;case 27:a===null&&i&4&&vg(n);case 26:case 5:Tr(e,n),a===null&&i&4&&yg(n),i&512&&Yo(n,n.return);break;case 12:Tr(e,n);break;case 13:Tr(e,n),i&4&&Tg(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=eE.bind(null,n),bE(e,n))));break;case 22:if(i=n.memoizedState!==null||ar,!i){a=a!==null&&a.memoizedState!==null||Ht,d=ar;var h=Ht;ar=i,(Ht=a)&&!h?Ar(e,n,(n.subtreeFlags&8772)!==0):Tr(e,n),ar=d,Ht=h}break;case 30:break;default:Tr(e,n)}}function xg(e){var a=e.alternate;a!==null&&(e.alternate=null,xg(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&fr(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ct=null,Fa=!1;function nr(e,a,n){for(n=n.child;n!==null;)Sg(e,a,n),n=n.sibling}function Sg(e,a,n){if(xe&&typeof xe.onCommitFiberUnmount=="function")try{xe.onCommitFiberUnmount(it,n)}catch{}switch(n.tag){case 26:Ht||Ln(n,a),nr(e,a,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ht||Ln(n,a);var i=Ct,d=Fa;Ir(n.type)&&(Ct=n.stateNode,Fa=!1),nr(e,a,n),Jo(n.stateNode),Ct=i,Fa=d;break;case 5:Ht||Ln(n,a);case 6:if(i=Ct,d=Fa,Ct=null,nr(e,a,n),Ct=i,Fa=d,Ct!==null)if(Fa)try{(Ct.nodeType===9?Ct.body:Ct.nodeName==="HTML"?Ct.ownerDocument.body:Ct).removeChild(n.stateNode)}catch(h){wt(n,a,h)}else try{Ct.removeChild(n.stateNode)}catch(h){wt(n,a,h)}break;case 18:Ct!==null&&(Fa?(e=Ct,um(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),ii(e)):um(Ct,n.stateNode));break;case 4:i=Ct,d=Fa,Ct=n.stateNode.containerInfo,Fa=!0,nr(e,a,n),Ct=i,Fa=d;break;case 0:case 11:case 14:case 15:Ht||Sr(2,n,a),Ht||Sr(4,n,a),nr(e,a,n);break;case 1:Ht||(Ln(n,a),i=n.stateNode,typeof i.componentWillUnmount=="function"&&mg(n,a,i)),nr(e,a,n);break;case 21:nr(e,a,n);break;case 22:Ht=(i=Ht)||n.memoizedState!==null,nr(e,a,n),Ht=i;break;default:nr(e,a,n)}}function Tg(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ii(e)}catch(n){wt(a,a.return,n)}}function V0(e){switch(e.tag){case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new Eg),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new Eg),a;default:throw Error(o(435,e.tag))}}function Hd(e,a){var n=V0(e);a.forEach(function(i){var d=tE.bind(null,e,i);n.has(i)||(n.add(i),i.then(d,d))})}function Wa(e,a){var n=a.deletions;if(n!==null)for(var i=0;i<n.length;i++){var d=n[i],h=e,w=a,D=w;e:for(;D!==null;){switch(D.tag){case 27:if(Ir(D.type)){Ct=D.stateNode,Fa=!1;break e}break;case 5:Ct=D.stateNode,Fa=!1;break e;case 3:case 4:Ct=D.stateNode.containerInfo,Fa=!0;break e}D=D.return}if(Ct===null)throw Error(o(160));Sg(h,w,d),Ct=null,Fa=!1,h=d.alternate,h!==null&&(h.return=null),d.return=null}if(a.subtreeFlags&13878)for(a=a.child;a!==null;)Ag(a,e),a=a.sibling}var vn=null;function Ag(e,a){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Wa(a,e),Ka(e),i&4&&(Sr(3,e,e.return),zo(3,e),Sr(5,e,e.return));break;case 1:Wa(a,e),Ka(e),i&512&&(Ht||n===null||Ln(n,n.return)),i&64&&ar&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var d=vn;if(Wa(a,e),Ka(e),i&512&&(Ht||n===null||Ln(n,n.return)),i&4){var h=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){e:{i=e.type,n=e.memoizedProps,d=d.ownerDocument||d;t:switch(i){case"title":h=d.getElementsByTagName("title")[0],(!h||h[zn]||h[vt]||h.namespaceURI==="http://www.w3.org/2000/svg"||h.hasAttribute("itemprop"))&&(h=d.createElement(i),d.head.insertBefore(h,d.querySelector("head > title"))),ba(h,i,n),h[vt]=e,_t(h),i=h;break e;case"link":var w=vm("link","href",d).get(i+(n.href||""));if(w){for(var D=0;D<w.length;D++)if(h=w[D],h.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&h.getAttribute("rel")===(n.rel==null?null:n.rel)&&h.getAttribute("title")===(n.title==null?null:n.title)&&h.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){w.splice(D,1);break t}}h=d.createElement(i),ba(h,i,n),d.head.appendChild(h);break;case"meta":if(w=vm("meta","content",d).get(i+(n.content||""))){for(D=0;D<w.length;D++)if(h=w[D],h.getAttribute("content")===(n.content==null?null:""+n.content)&&h.getAttribute("name")===(n.name==null?null:n.name)&&h.getAttribute("property")===(n.property==null?null:n.property)&&h.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&h.getAttribute("charset")===(n.charSet==null?null:n.charSet)){w.splice(D,1);break t}}h=d.createElement(i),ba(h,i,n),d.head.appendChild(h);break;default:throw Error(o(468,i))}h[vt]=e,_t(h),i=h}e.stateNode=i}else Em(d,e.type,e.stateNode);else e.stateNode=bm(d,i,e.memoizedProps);else h!==i?(h===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):h.count--,i===null?Em(d,e.type,e.stateNode):bm(d,i,e.memoizedProps)):i===null&&e.stateNode!==null&&Ud(e,e.memoizedProps,n.memoizedProps)}break;case 27:Wa(a,e),Ka(e),i&512&&(Ht||n===null||Ln(n,n.return)),n!==null&&i&4&&Ud(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Wa(a,e),Ka(e),i&512&&(Ht||n===null||Ln(n,n.return)),e.flags&32){d=e.stateNode;try{Hn(d,"")}catch(J){wt(e,e.return,J)}}i&4&&e.stateNode!=null&&(d=e.memoizedProps,Ud(e,d,n!==null?n.memoizedProps:d)),i&1024&&(Yd=!0);break;case 6:if(Wa(a,e),Ka(e),i&4){if(e.stateNode===null)throw Error(o(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(J){wt(e,e.return,J)}}break;case 3:if(Ul=null,d=vn,vn=$l(a.containerInfo),Wa(a,e),vn=d,Ka(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ii(a.containerInfo)}catch(J){wt(e,e.return,J)}Yd&&(Yd=!1,Dg(e));break;case 4:i=vn,vn=$l(e.stateNode.containerInfo),Wa(a,e),Ka(e),vn=i;break;case 12:Wa(a,e),Ka(e);break;case 13:Wa(a,e),Ka(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Zd=me()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Hd(e,i)));break;case 22:d=e.memoizedState!==null;var $=n!==null&&n.memoizedState!==null,W=ar,re=Ht;if(ar=W||d,Ht=re||$,Wa(a,e),Ht=re,ar=W,Ka(e),i&8192)e:for(a=e.stateNode,a._visibility=d?a._visibility&-2:a._visibility|1,d&&(n===null||$||ar||Ht||os(e)),n=null,a=e;;){if(a.tag===5||a.tag===26){if(n===null){$=n=a;try{if(h=$.stateNode,d)w=h.style,typeof w.setProperty=="function"?w.setProperty("display","none","important"):w.display="none";else{D=$.stateNode;var ce=$.memoizedProps.style,Q=ce!=null&&ce.hasOwnProperty("display")?ce.display:null;D.style.display=Q==null||typeof Q=="boolean"?"":(""+Q).trim()}}catch(J){wt($,$.return,J)}}}else if(a.tag===6){if(n===null){$=a;try{$.stateNode.nodeValue=d?"":$.memoizedProps}catch(J){wt($,$.return,J)}}}else if((a.tag!==22&&a.tag!==23||a.memoizedState===null||a===e)&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break e;for(;a.sibling===null;){if(a.return===null||a.return===e)break e;n===a&&(n=null),a=a.return}n===a&&(n=null),a.sibling.return=a.return,a=a.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Hd(e,n))));break;case 19:Wa(a,e),Ka(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Hd(e,i)));break;case 30:break;case 21:break;default:Wa(a,e),Ka(e)}}function Ka(e){var a=e.flags;if(a&2){try{for(var n,i=e.return;i!==null;){if(bg(i)){n=i;break}i=i.return}if(n==null)throw Error(o(160));switch(n.tag){case 27:var d=n.stateNode,h=Bd(e);Dl(e,h,d);break;case 5:var w=n.stateNode;n.flags&32&&(Hn(w,""),n.flags&=-33);var D=Bd(e);Dl(e,D,w);break;case 3:case 4:var $=n.stateNode.containerInfo,W=Bd(e);zd(e,W,$);break;default:throw Error(o(161))}}catch(re){wt(e,e.return,re)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function Dg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;Dg(a),a.tag===5&&a.flags&1024&&a.stateNode.reset(),e=e.sibling}}function Tr(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)wg(e,a.alternate,a),a=a.sibling}function os(e){for(e=e.child;e!==null;){var a=e;switch(a.tag){case 0:case 11:case 14:case 15:Sr(4,a,a.return),os(a);break;case 1:Ln(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&mg(a,a.return,n),os(a);break;case 27:Jo(a.stateNode);case 26:case 5:Ln(a,a.return),os(a);break;case 22:a.memoizedState===null&&os(a);break;case 30:os(a);break;default:os(a)}e=e.sibling}}function Ar(e,a,n){for(n=n&&(a.subtreeFlags&8772)!==0,a=a.child;a!==null;){var i=a.alternate,d=e,h=a,w=h.flags;switch(h.tag){case 0:case 11:case 15:Ar(d,h,n),zo(4,h);break;case 1:if(Ar(d,h,n),i=h,d=i.stateNode,typeof d.componentDidMount=="function")try{d.componentDidMount()}catch(W){wt(i,i.return,W)}if(i=h,d=i.updateQueue,d!==null){var D=i.stateNode;try{var $=d.shared.hiddenCallbacks;if($!==null)for(d.shared.hiddenCallbacks=null,d=0;d<$.length;d++)th($[d],D)}catch(W){wt(i,i.return,W)}}n&&w&64&&gg(h),Yo(h,h.return);break;case 27:vg(h);case 26:case 5:Ar(d,h,n),n&&i===null&&w&4&&yg(h),Yo(h,h.return);break;case 12:Ar(d,h,n);break;case 13:Ar(d,h,n),n&&w&4&&Tg(d,h);break;case 22:h.memoizedState===null&&Ar(d,h,n),Yo(h,h.return);break;case 30:break;default:Ar(d,h,n)}a=a.sibling}}function Vd(e,a){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ro(n))}function Gd(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Ro(e))}function kn(e,a,n,i){if(a.subtreeFlags&10256)for(a=a.child;a!==null;)Ng(e,a,n,i),a=a.sibling}function Ng(e,a,n,i){var d=a.flags;switch(a.tag){case 0:case 11:case 15:kn(e,a,n,i),d&2048&&zo(9,a);break;case 1:kn(e,a,n,i);break;case 3:kn(e,a,n,i),d&2048&&(e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Ro(e)));break;case 12:if(d&2048){kn(e,a,n,i),e=a.stateNode;try{var h=a.memoizedProps,w=h.id,D=h.onPostCommit;typeof D=="function"&&D(w,a.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch($){wt(a,a.return,$)}}else kn(e,a,n,i);break;case 13:kn(e,a,n,i);break;case 23:break;case 22:h=a.stateNode,w=a.alternate,a.memoizedState!==null?h._visibility&2?kn(e,a,n,i):Ho(e,a):h._visibility&2?kn(e,a,n,i):(h._visibility|=2,$s(e,a,n,i,(a.subtreeFlags&10256)!==0)),d&2048&&Vd(w,a);break;case 24:kn(e,a,n,i),d&2048&&Gd(a.alternate,a);break;default:kn(e,a,n,i)}}function $s(e,a,n,i,d){for(d=d&&(a.subtreeFlags&10256)!==0,a=a.child;a!==null;){var h=e,w=a,D=n,$=i,W=w.flags;switch(w.tag){case 0:case 11:case 15:$s(h,w,D,$,d),zo(8,w);break;case 23:break;case 22:var re=w.stateNode;w.memoizedState!==null?re._visibility&2?$s(h,w,D,$,d):Ho(h,w):(re._visibility|=2,$s(h,w,D,$,d)),d&&W&2048&&Vd(w.alternate,w);break;case 24:$s(h,w,D,$,d),d&&W&2048&&Gd(w.alternate,w);break;default:$s(h,w,D,$,d)}a=a.sibling}}function Ho(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var n=e,i=a,d=i.flags;switch(i.tag){case 22:Ho(n,i),d&2048&&Vd(i.alternate,i);break;case 24:Ho(n,i),d&2048&&Gd(i.alternate,i);break;default:Ho(n,i)}a=a.sibling}}var Vo=8192;function Fs(e){if(e.subtreeFlags&Vo)for(e=e.child;e!==null;)Cg(e),e=e.sibling}function Cg(e){switch(e.tag){case 26:Fs(e),e.flags&Vo&&e.memoizedState!==null&&IE(vn,e.memoizedState,e.memoizedProps);break;case 5:Fs(e);break;case 3:case 4:var a=vn;vn=$l(e.stateNode.containerInfo),Fs(e),vn=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Vo,Vo=16777216,Fs(e),Vo=a):Fs(e));break;default:Fs(e)}}function Rg(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function Go(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];ca=i,Ig(i,e)}Rg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)_g(e),e=e.sibling}function _g(e){switch(e.tag){case 0:case 11:case 15:Go(e),e.flags&2048&&Sr(9,e,e.return);break;case 3:Go(e);break;case 12:Go(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,Nl(e)):Go(e);break;default:Go(e)}}function Nl(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];ca=i,Ig(i,e)}Rg(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:Sr(8,a,a.return),Nl(a);break;case 22:n=a.stateNode,n._visibility&2&&(n._visibility&=-3,Nl(a));break;default:Nl(a)}e=e.sibling}}function Ig(e,a){for(;ca!==null;){var n=ca;switch(n.tag){case 0:case 11:case 15:Sr(8,n,a);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Ro(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,ca=i;else e:for(n=e;ca!==null;){i=ca;var d=i.sibling,h=i.return;if(xg(i),i===n){ca=null;break e}if(d!==null){d.return=h,ca=d;break e}ca=h}}}var G0={getCacheForType:function(e){var a=Na(ta),n=a.data.get(e);return n===void 0&&(n=e(),a.data.set(e,n)),n}},X0=typeof WeakMap=="function"?WeakMap:Map,pt=0,Tt=null,Ge=null,et=0,ft=0,Za=null,Dr=!1,Us=!1,Xd=!1,rr=0,Mt=0,Nr=0,is=0,Wd=0,cn=0,Bs=0,Xo=null,Ua=null,Kd=!1,Zd=0,Cl=1/0,Rl=null,Cr=null,ya=0,Rr=null,zs=null,Ys=0,Qd=0,Jd=null,Lg=null,Wo=0,eu=null;function Qa(){if((pt&2)!==0&&et!==0)return et&-et;if(F.T!==null){var e=Is;return e!==0?e:iu()}return ia()}function kg(){cn===0&&(cn=(et&536870912)===0||ot?Ke():536870912);var e=ln.current;return e!==null&&(e.flags|=32),cn}function Ja(e,a,n){(e===Tt&&(ft===2||ft===9)||e.cancelPendingCommit!==null)&&(Hs(e,0),_r(e,et,cn,!1)),ja(e,n),((pt&2)===0||e!==Tt)&&(e===Tt&&((pt&2)===0&&(is|=n),Mt===4&&_r(e,et,cn,!1)),Pn(e))}function Pg(e,a,n){if((pt&6)!==0)throw Error(o(327));var i=!n&&(a&124)===0&&(a&e.expiredLanes)===0||pa(e,a),d=i?Z0(e,a):nu(e,a,!0),h=i;do{if(d===0){Us&&!i&&_r(e,a,0,!1);break}else{if(n=e.current.alternate,h&&!W0(n)){d=nu(e,a,!1),h=!1;continue}if(d===2){if(h=a,e.errorRecoveryDisabledLanes&h)var w=0;else w=e.pendingLanes&-536870913,w=w!==0?w:w&536870912?536870912:0;if(w!==0){a=w;e:{var D=e;d=Xo;var $=D.current.memoizedState.isDehydrated;if($&&(Hs(D,w).flags|=256),w=nu(D,w,!1),w!==2){if(Xd&&!$){D.errorRecoveryDisabledLanes|=h,is|=h,d=4;break e}h=Ua,Ua=d,h!==null&&(Ua===null?Ua=h:Ua.push.apply(Ua,h))}d=w}if(h=!1,d!==2)continue}}if(d===1){Hs(e,0),_r(e,a,0,!0);break}e:{switch(i=e,h=d,h){case 0:case 1:throw Error(o(345));case 4:if((a&4194048)!==a)break;case 6:_r(i,a,cn,!Dr);break e;case 2:Ua=null;break;case 3:case 5:break;default:throw Error(o(329))}if((a&62914560)===a&&(d=Zd+300-me(),10<d)){if(_r(i,a,cn,!Dr),kt(i,0,!0)!==0)break e;i.timeoutHandle=cm(Og.bind(null,i,n,Ua,Rl,Kd,a,cn,is,Bs,Dr,h,2,-0,0),d);break e}Og(i,n,Ua,Rl,Kd,a,cn,is,Bs,Dr,h,0,-0,0)}}break}while(!0);Pn(e)}function Og(e,a,n,i,d,h,w,D,$,W,re,ce,Q,J){if(e.timeoutHandle=-1,ce=a.subtreeFlags,(ce&8192||(ce&16785408)===16785408)&&(ai={stylesheets:null,count:0,unsuspend:_E},Cg(a),ce=LE(),ce!==null)){e.cancelPendingCommit=ce(Bg.bind(null,e,a,h,n,i,d,w,D,$,re,1,Q,J)),_r(e,h,w,!W);return}Bg(e,a,h,n,i,d,w,D,$)}function W0(e){for(var a=e;;){var n=a.tag;if((n===0||n===11||n===15)&&a.flags&16384&&(n=a.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var d=n[i],h=d.getSnapshot;d=d.value;try{if(!Ga(h(),d))return!1}catch{return!1}}if(n=a.child,a.subtreeFlags&16384&&n!==null)n.return=a,a=n;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function _r(e,a,n,i){a&=~Wd,a&=~is,e.suspendedLanes|=a,e.pingedLanes&=~a,i&&(e.warmLanes|=a),i=e.expirationTimes;for(var d=a;0<d;){var h=31-st(d),w=1<<h;i[h]=-1,d&=~w}n!==0&&Ya(e,n,a)}function _l(){return(pt&6)===0?(Ko(0),!1):!0}function tu(){if(Ge!==null){if(ft===0)var e=Ge.return;else e=Ge,Kn=ts=null,bd(e),qs=null,Fo=0,e=Ge;for(;e!==null;)hg(e.alternate,e),e=e.return;Ge=null}}function Hs(e,a){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,fE(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),tu(),Tt=e,Ge=n=Gn(e.current,null),et=a,ft=0,Za=null,Dr=!1,Us=pa(e,a),Xd=!1,Bs=cn=Wd=is=Nr=Mt=0,Ua=Xo=null,Kd=!1,(a&8)!==0&&(a|=a&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=a;0<i;){var d=31-st(i),h=1<<d;a|=e[d],i&=~h}return rr=a,Qi(),n}function jg(e,a){Ye=null,F.H=yl,a===Io||a===il?(a=Jf(),ft=3):a===Kf?(a=Jf(),ft=4):ft=a===eg?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,Za=a,Ge===null&&(Mt=1,xl(e,nn(a,e.current)))}function qg(){var e=F.H;return F.H=yl,e===null?yl:e}function Mg(){var e=F.A;return F.A=G0,e}function au(){Mt=4,Dr||(et&4194048)!==et&&ln.current!==null||(Us=!0),(Nr&134217727)===0&&(is&134217727)===0||Tt===null||_r(Tt,et,cn,!1)}function nu(e,a,n){var i=pt;pt|=2;var d=qg(),h=Mg();(Tt!==e||et!==a)&&(Rl=null,Hs(e,a)),a=!1;var w=Mt;e:do try{if(ft!==0&&Ge!==null){var D=Ge,$=Za;switch(ft){case 8:tu(),w=6;break e;case 3:case 2:case 9:case 6:ln.current===null&&(a=!0);var W=ft;if(ft=0,Za=null,Vs(e,D,$,W),n&&Us){w=0;break e}break;default:W=ft,ft=0,Za=null,Vs(e,D,$,W)}}K0(),w=Mt;break}catch(re){jg(e,re)}while(!0);return a&&e.shellSuspendCounter++,Kn=ts=null,pt=i,F.H=d,F.A=h,Ge===null&&(Tt=null,et=0,Qi()),w}function K0(){for(;Ge!==null;)$g(Ge)}function Z0(e,a){var n=pt;pt|=2;var i=qg(),d=Mg();Tt!==e||et!==a?(Rl=null,Cl=me()+500,Hs(e,a)):Us=pa(e,a);e:do try{if(ft!==0&&Ge!==null){a=Ge;var h=Za;t:switch(ft){case 1:ft=0,Za=null,Vs(e,a,h,1);break;case 2:case 9:if(Zf(h)){ft=0,Za=null,Fg(a);break}a=function(){ft!==2&&ft!==9||Tt!==e||(ft=7),Pn(e)},h.then(a,a);break e;case 3:ft=7;break e;case 4:ft=5;break e;case 7:Zf(h)?(ft=0,Za=null,Fg(a)):(ft=0,Za=null,Vs(e,a,h,7));break;case 5:var w=null;switch(Ge.tag){case 26:w=Ge.memoizedState;case 5:case 27:var D=Ge;if(!w||wm(w)){ft=0,Za=null;var $=D.sibling;if($!==null)Ge=$;else{var W=D.return;W!==null?(Ge=W,Il(W)):Ge=null}break t}}ft=0,Za=null,Vs(e,a,h,5);break;case 6:ft=0,Za=null,Vs(e,a,h,6);break;case 8:tu(),Mt=6;break e;default:throw Error(o(462))}}Q0();break}catch(re){jg(e,re)}while(!0);return Kn=ts=null,F.H=i,F.A=d,pt=n,Ge!==null?0:(Tt=null,et=0,Qi(),Mt)}function Q0(){for(;Ge!==null&&!U();)$g(Ge)}function $g(e){var a=pg(e.alternate,e,rr);e.memoizedProps=e.pendingProps,a===null?Il(e):Ge=a}function Fg(e){var a=e,n=a.alternate;switch(a.tag){case 15:case 0:a=og(n,a,a.pendingProps,a.type,void 0,et);break;case 11:a=og(n,a,a.pendingProps,a.type.render,a.ref,et);break;case 5:bd(a);default:hg(n,a),a=Ge=Uf(a,rr),a=pg(n,a,rr)}e.memoizedProps=e.pendingProps,a===null?Il(e):Ge=a}function Vs(e,a,n,i){Kn=ts=null,bd(a),qs=null,Fo=0;var d=a.return;try{if(U0(e,d,a,n,et)){Mt=1,xl(e,nn(n,e.current)),Ge=null;return}}catch(h){if(d!==null)throw Ge=d,h;Mt=1,xl(e,nn(n,e.current)),Ge=null;return}a.flags&32768?(ot||i===1?e=!0:Us||(et&536870912)!==0?e=!1:(Dr=e=!0,(i===2||i===9||i===3||i===6)&&(i=ln.current,i!==null&&i.tag===13&&(i.flags|=16384))),Ug(a,e)):Il(a)}function Il(e){var a=e;do{if((a.flags&32768)!==0){Ug(a,Dr);return}e=a.return;var n=z0(a.alternate,a,rr);if(n!==null){Ge=n;return}if(a=a.sibling,a!==null){Ge=a;return}Ge=a=e}while(a!==null);Mt===0&&(Mt=5)}function Ug(e,a){do{var n=Y0(e.alternate,e);if(n!==null){n.flags&=32767,Ge=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!a&&(e=e.sibling,e!==null)){Ge=e;return}Ge=e=n}while(e!==null);Mt=6,Ge=null}function Bg(e,a,n,i,d,h,w,D,$){e.cancelPendingCommit=null;do Ll();while(ya!==0);if((pt&6)!==0)throw Error(o(327));if(a!==null){if(a===e.current)throw Error(o(177));if(h=a.lanes|a.childLanes,h|=Gc,Xt(e,n,h,w,D,$),e===Tt&&(Ge=Tt=null,et=0),zs=a,Rr=e,Ys=n,Qd=h,Jd=d,Lg=i,(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,aE(be,function(){return Gg(),null})):(e.callbackNode=null,e.callbackPriority=0),i=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||i){i=F.T,F.T=null,d=K.p,K.p=2,w=pt,pt|=4;try{H0(e,a,n)}finally{pt=w,K.p=d,F.T=i}}ya=1,zg(),Yg(),Hg()}}function zg(){if(ya===1){ya=0;var e=Rr,a=zs,n=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||n){n=F.T,F.T=null;var i=K.p;K.p=2;var d=pt;pt|=4;try{Ag(a,e);var h=gu,w=If(e.containerInfo),D=h.focusedElem,$=h.selectionRange;if(w!==D&&D&&D.ownerDocument&&_f(D.ownerDocument.documentElement,D)){if($!==null&&Bc(D)){var W=$.start,re=$.end;if(re===void 0&&(re=W),"selectionStart"in D)D.selectionStart=W,D.selectionEnd=Math.min(re,D.value.length);else{var ce=D.ownerDocument||document,Q=ce&&ce.defaultView||window;if(Q.getSelection){var J=Q.getSelection(),Pe=D.textContent.length,Ie=Math.min($.start,Pe),bt=$.end===void 0?Ie:Math.min($.end,Pe);!J.extend&&Ie>bt&&(w=bt,bt=Ie,Ie=w);var H=Rf(D,Ie),B=Rf(D,bt);if(H&&B&&(J.rangeCount!==1||J.anchorNode!==H.node||J.anchorOffset!==H.offset||J.focusNode!==B.node||J.focusOffset!==B.offset)){var G=ce.createRange();G.setStart(H.node,H.offset),J.removeAllRanges(),Ie>bt?(J.addRange(G),J.extend(B.node,B.offset)):(G.setEnd(B.node,B.offset),J.addRange(G))}}}}for(ce=[],J=D;J=J.parentNode;)J.nodeType===1&&ce.push({element:J,left:J.scrollLeft,top:J.scrollTop});for(typeof D.focus=="function"&&D.focus(),D=0;D<ce.length;D++){var ie=ce[D];ie.element.scrollLeft=ie.left,ie.element.scrollTop=ie.top}}Yl=!!hu,gu=hu=null}finally{pt=d,K.p=i,F.T=n}}e.current=a,ya=2}}function Yg(){if(ya===2){ya=0;var e=Rr,a=zs,n=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||n){n=F.T,F.T=null;var i=K.p;K.p=2;var d=pt;pt|=4;try{wg(e,a.alternate,a)}finally{pt=d,K.p=i,F.T=n}}ya=3}}function Hg(){if(ya===4||ya===3){ya=0,pe();var e=Rr,a=zs,n=Ys,i=Lg;(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?ya=5:(ya=0,zs=Rr=null,Vg(e,e.pendingLanes));var d=e.pendingLanes;if(d===0&&(Cr=null),qe(n),a=a.stateNode,xe&&typeof xe.onCommitFiberRoot=="function")try{xe.onCommitFiberRoot(it,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=F.T,d=K.p,K.p=2,F.T=null;try{for(var h=e.onRecoverableError,w=0;w<i.length;w++){var D=i[w];h(D.value,{componentStack:D.stack})}}finally{F.T=a,K.p=d}}(Ys&3)!==0&&Ll(),Pn(e),d=e.pendingLanes,(n&4194090)!==0&&(d&42)!==0?e===eu?Wo++:(Wo=0,eu=e):Wo=0,Ko(0)}}function Vg(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,Ro(a)))}function Ll(e){return zg(),Yg(),Hg(),Gg()}function Gg(){if(ya!==5)return!1;var e=Rr,a=Qd;Qd=0;var n=qe(Ys),i=F.T,d=K.p;try{K.p=32>n?32:n,F.T=null,n=Jd,Jd=null;var h=Rr,w=Ys;if(ya=0,zs=Rr=null,Ys=0,(pt&6)!==0)throw Error(o(331));var D=pt;if(pt|=4,_g(h.current),Ng(h,h.current,w,n),pt=D,Ko(0,!1),xe&&typeof xe.onPostCommitFiberRoot=="function")try{xe.onPostCommitFiberRoot(it,h)}catch{}return!0}finally{K.p=d,F.T=i,Vg(e,a)}}function Xg(e,a,n){a=nn(n,a),a=Ld(e.stateNode,a,2),e=vr(e,a,2),e!==null&&(ja(e,2),Pn(e))}function wt(e,a,n){if(e.tag===3)Xg(e,e,n);else for(;a!==null;){if(a.tag===3){Xg(a,e,n);break}else if(a.tag===1){var i=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Cr===null||!Cr.has(i))){e=nn(n,e),n=Qh(2),i=vr(a,n,2),i!==null&&(Jh(n,i,a,e),ja(i,2),Pn(i));break}}a=a.return}}function ru(e,a,n){var i=e.pingCache;if(i===null){i=e.pingCache=new X0;var d=new Set;i.set(a,d)}else d=i.get(a),d===void 0&&(d=new Set,i.set(a,d));d.has(n)||(Xd=!0,d.add(n),e=J0.bind(null,e,a,n),a.then(e,e))}function J0(e,a,n){var i=e.pingCache;i!==null&&i.delete(a),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Tt===e&&(et&n)===n&&(Mt===4||Mt===3&&(et&62914560)===et&&300>me()-Zd?(pt&2)===0&&Hs(e,0):Wd|=n,Bs===et&&(Bs=0)),Pn(e)}function Wg(e,a){a===0&&(a=oa()),e=Ns(e,a),e!==null&&(ja(e,a),Pn(e))}function eE(e){var a=e.memoizedState,n=0;a!==null&&(n=a.retryLane),Wg(e,n)}function tE(e,a){var n=0;switch(e.tag){case 13:var i=e.stateNode,d=e.memoizedState;d!==null&&(n=d.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(o(314))}i!==null&&i.delete(a),Wg(e,n)}function aE(e,a){return Ft(e,a)}var kl=null,Gs=null,su=!1,Pl=!1,ou=!1,ls=0;function Pn(e){e!==Gs&&e.next===null&&(Gs===null?kl=Gs=e:Gs=Gs.next=e),Pl=!0,su||(su=!0,rE())}function Ko(e,a){if(!ou&&Pl){ou=!0;do for(var n=!1,i=kl;i!==null;){if(e!==0){var d=i.pendingLanes;if(d===0)var h=0;else{var w=i.suspendedLanes,D=i.pingedLanes;h=(1<<31-st(42|e)+1)-1,h&=d&~(w&~D),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(n=!0,Jg(i,h))}else h=et,h=kt(i,i===Tt?h:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(h&3)===0||pa(i,h)||(n=!0,Jg(i,h));i=i.next}while(n);ou=!1}}function nE(){Kg()}function Kg(){Pl=su=!1;var e=0;ls!==0&&(pE()&&(e=ls),ls=0);for(var a=me(),n=null,i=kl;i!==null;){var d=i.next,h=Zg(i,a);h===0?(i.next=null,n===null?kl=d:n.next=d,d===null&&(Gs=n)):(n=i,(e!==0||(h&3)!==0)&&(Pl=!0)),i=d}Ko(e)}function Zg(e,a){for(var n=e.suspendedLanes,i=e.pingedLanes,d=e.expirationTimes,h=e.pendingLanes&-62914561;0<h;){var w=31-st(h),D=1<<w,$=d[w];$===-1?((D&n)===0||(D&i)!==0)&&(d[w]=za(D,a)):$<=a&&(e.expiredLanes|=D),h&=~D}if(a=Tt,n=et,n=kt(e,e===a?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===a&&(ft===2||ft===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Qt(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||pa(e,n)){if(a=n&-n,a===e.callbackPriority)return a;switch(i!==null&&Qt(i),qe(n)){case 2:case 8:n=Te;break;case 32:n=be;break;case 268435456:n=$e;break;default:n=be}return i=Qg.bind(null,e),n=Ft(n,i),e.callbackPriority=a,e.callbackNode=n,a}return i!==null&&i!==null&&Qt(i),e.callbackPriority=2,e.callbackNode=null,2}function Qg(e,a){if(ya!==0&&ya!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Ll()&&e.callbackNode!==n)return null;var i=et;return i=kt(e,e===Tt?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(Pg(e,i,a),Zg(e,me()),e.callbackNode!=null&&e.callbackNode===n?Qg.bind(null,e):null)}function Jg(e,a){if(Ll())return null;Pg(e,a,!0)}function rE(){hE(function(){(pt&6)!==0?Ft(fe,nE):Kg()})}function iu(){return ls===0&&(ls=Ke()),ls}function em(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Rn(""+e)}function tm(e,a){var n=a.ownerDocument.createElement("input");return n.name=a.name,n.value=a.value,e.id&&n.setAttribute("form",e.id),a.parentNode.insertBefore(n,a),e=new FormData(e),n.parentNode.removeChild(n),e}function sE(e,a,n,i,d){if(a==="submit"&&n&&n.stateNode===d){var h=em((d[Bt]||null).action),w=i.submitter;w&&(a=(a=w[Bt]||null)?em(a.formAction):w.getAttribute("formAction"),a!==null&&(h=a,w=null));var D=new Wi("action","action",null,i,d);e.push({event:D,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(ls!==0){var $=w?tm(d,w):new FormData(d);Nd(n,{pending:!0,data:$,method:d.method,action:h},null,$)}}else typeof h=="function"&&(D.preventDefault(),$=w?tm(d,w):new FormData(d),Nd(n,{pending:!0,data:$,method:d.method,action:h},h,$))},currentTarget:d}]})}}for(var lu=0;lu<Vc.length;lu++){var cu=Vc[lu],oE=cu.toLowerCase(),iE=cu[0].toUpperCase()+cu.slice(1);bn(oE,"on"+iE)}bn(Pf,"onAnimationEnd"),bn(Of,"onAnimationIteration"),bn(jf,"onAnimationStart"),bn("dblclick","onDoubleClick"),bn("focusin","onFocus"),bn("focusout","onBlur"),bn(T0,"onTransitionRun"),bn(A0,"onTransitionStart"),bn(D0,"onTransitionCancel"),bn(qf,"onTransitionEnd"),qa("onMouseEnter",["mouseout","mouseover"]),qa("onMouseLeave",["mouseout","mouseover"]),qa("onPointerEnter",["pointerout","pointerover"]),qa("onPointerLeave",["pointerout","pointerover"]),gn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),gn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),gn("onBeforeInput",["compositionend","keypress","textInput","paste"]),gn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),gn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),gn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),lE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Zo));function am(e,a){a=(a&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],d=i.event;i=i.listeners;e:{var h=void 0;if(a)for(var w=i.length-1;0<=w;w--){var D=i[w],$=D.instance,W=D.currentTarget;if(D=D.listener,$!==h&&d.isPropagationStopped())break e;h=D,d.currentTarget=W;try{h(d)}catch(re){wl(re)}d.currentTarget=null,h=$}else for(w=0;w<i.length;w++){if(D=i[w],$=D.instance,W=D.currentTarget,D=D.listener,$!==h&&d.isPropagationStopped())break e;h=D,d.currentTarget=W;try{h(d)}catch(re){wl(re)}d.currentTarget=null,h=$}}}}function Xe(e,a){var n=a[Ha];n===void 0&&(n=a[Ha]=new Set);var i=e+"__bubble";n.has(i)||(nm(a,e,2,!1),n.add(i))}function du(e,a,n){var i=0;a&&(i|=4),nm(n,e,i,a)}var Ol="_reactListening"+Math.random().toString(36).slice(2);function uu(e){if(!e[Ol]){e[Ol]=!0,ws.forEach(function(n){n!=="selectionchange"&&(lE.has(n)||du(n,!1,e),du(n,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[Ol]||(a[Ol]=!0,du("selectionchange",!1,a))}}function nm(e,a,n,i){switch(Nm(a)){case 2:var d=OE;break;case 8:d=jE;break;default:d=Au}n=d.bind(null,a,n,e),d=void 0,!kc||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(d=!0),i?d!==void 0?e.addEventListener(a,n,{capture:!0,passive:d}):e.addEventListener(a,n,!0):d!==void 0?e.addEventListener(a,n,{passive:d}):e.addEventListener(a,n,!1)}function pu(e,a,n,i,d){var h=i;if((a&1)===0&&(a&2)===0&&i!==null)e:for(;;){if(i===null)return;var w=i.tag;if(w===3||w===4){var D=i.stateNode.containerInfo;if(D===d)break;if(w===4)for(w=i.return;w!==null;){var $=w.tag;if(($===3||$===4)&&w.stateNode.containerInfo===d)return;w=w.return}for(;D!==null;){if(w=pn(D),w===null)return;if($=w.tag,$===5||$===6||$===26||$===27){i=h=w;continue e}D=D.parentNode}}i=i.return}df(function(){var W=h,re=Va(n),ce=[];e:{var Q=Mf.get(e);if(Q!==void 0){var J=Wi,Pe=e;switch(e){case"keypress":if(Gi(n)===0)break e;case"keydown":case"keyup":J=a0;break;case"focusin":Pe="focus",J=qc;break;case"focusout":Pe="blur",J=qc;break;case"beforeblur":case"afterblur":J=qc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":J=ff;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":J=Yv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":J=s0;break;case Pf:case Of:case jf:J=Gv;break;case qf:J=i0;break;case"scroll":case"scrollend":J=Bv;break;case"wheel":J=c0;break;case"copy":case"cut":case"paste":J=Wv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":J=gf;break;case"toggle":case"beforetoggle":J=u0}var Ie=(a&4)!==0,bt=!Ie&&(e==="scroll"||e==="scrollend"),H=Ie?Q!==null?Q+"Capture":null:Q;Ie=[];for(var B=W,G;B!==null;){var ie=B;if(G=ie.stateNode,ie=ie.tag,ie!==5&&ie!==26&&ie!==27||G===null||H===null||(ie=mo(B,H),ie!=null&&Ie.push(Qo(B,ie,G))),bt)break;B=B.return}0<Ie.length&&(Q=new J(Q,Pe,null,n,re),ce.push({event:Q,listeners:Ie}))}}if((a&7)===0){e:{if(Q=e==="mouseover"||e==="pointerover",J=e==="mouseout"||e==="pointerout",Q&&n!==Aa&&(Pe=n.relatedTarget||n.fromElement)&&(pn(Pe)||Pe[Dn]))break e;if((J||Q)&&(Q=re.window===re?re:(Q=re.ownerDocument)?Q.defaultView||Q.parentWindow:window,J?(Pe=n.relatedTarget||n.toElement,J=W,Pe=Pe?pn(Pe):null,Pe!==null&&(bt=p(Pe),Ie=Pe.tag,Pe!==bt||Ie!==5&&Ie!==27&&Ie!==6)&&(Pe=null)):(J=null,Pe=W),J!==Pe)){if(Ie=ff,ie="onMouseLeave",H="onMouseEnter",B="mouse",(e==="pointerout"||e==="pointerover")&&(Ie=gf,ie="onPointerLeave",H="onPointerEnter",B="pointer"),bt=J==null?Q:Yn(J),G=Pe==null?Q:Yn(Pe),Q=new Ie(ie,B+"leave",J,n,re),Q.target=bt,Q.relatedTarget=G,ie=null,pn(re)===W&&(Ie=new Ie(H,B+"enter",Pe,n,re),Ie.target=G,Ie.relatedTarget=bt,ie=Ie),bt=ie,J&&Pe)t:{for(Ie=J,H=Pe,B=0,G=Ie;G;G=Xs(G))B++;for(G=0,ie=H;ie;ie=Xs(ie))G++;for(;0<B-G;)Ie=Xs(Ie),B--;for(;0<G-B;)H=Xs(H),G--;for(;B--;){if(Ie===H||H!==null&&Ie===H.alternate)break t;Ie=Xs(Ie),H=Xs(H)}Ie=null}else Ie=null;J!==null&&rm(ce,Q,J,Ie,!1),Pe!==null&&bt!==null&&rm(ce,bt,Pe,Ie,!0)}}e:{if(Q=W?Yn(W):window,J=Q.nodeName&&Q.nodeName.toLowerCase(),J==="select"||J==="input"&&Q.type==="file")var Ae=Sf;else if(wf(Q))if(Tf)Ae=w0;else{Ae=v0;var He=b0}else J=Q.nodeName,!J||J.toLowerCase()!=="input"||Q.type!=="checkbox"&&Q.type!=="radio"?W&&ut(W.elementType)&&(Ae=Sf):Ae=E0;if(Ae&&(Ae=Ae(e,W))){xf(ce,Ae,n,re);break e}He&&He(e,Q,W),e==="focusout"&&W&&Q.type==="number"&&W.memoizedProps.value!=null&&xs(Q,"number",Q.value)}switch(He=W?Yn(W):window,e){case"focusin":(wf(He)||He.contentEditable==="true")&&(Ts=He,zc=W,To=null);break;case"focusout":To=zc=Ts=null;break;case"mousedown":Yc=!0;break;case"contextmenu":case"mouseup":case"dragend":Yc=!1,Lf(ce,n,re);break;case"selectionchange":if(S0)break;case"keydown":case"keyup":Lf(ce,n,re)}var Ne;if($c)e:{switch(e){case"compositionstart":var Le="onCompositionStart";break e;case"compositionend":Le="onCompositionEnd";break e;case"compositionupdate":Le="onCompositionUpdate";break e}Le=void 0}else Ss?vf(e,n)&&(Le="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(Le="onCompositionStart");Le&&(mf&&n.locale!=="ko"&&(Ss||Le!=="onCompositionStart"?Le==="onCompositionEnd"&&Ss&&(Ne=uf()):(gr=re,Pc="value"in gr?gr.value:gr.textContent,Ss=!0)),He=jl(W,Le),0<He.length&&(Le=new hf(Le,e,null,n,re),ce.push({event:Le,listeners:He}),Ne?Le.data=Ne:(Ne=Ef(n),Ne!==null&&(Le.data=Ne)))),(Ne=f0?h0(e,n):g0(e,n))&&(Le=jl(W,"onBeforeInput"),0<Le.length&&(He=new hf("onBeforeInput","beforeinput",null,n,re),ce.push({event:He,listeners:Le}),He.data=Ne)),sE(ce,e,W,n,re)}am(ce,a)})}function Qo(e,a,n){return{instance:e,listener:a,currentTarget:n}}function jl(e,a){for(var n=a+"Capture",i=[];e!==null;){var d=e,h=d.stateNode;if(d=d.tag,d!==5&&d!==26&&d!==27||h===null||(d=mo(e,n),d!=null&&i.unshift(Qo(e,d,h)),d=mo(e,a),d!=null&&i.push(Qo(e,d,h))),e.tag===3)return i;e=e.return}return[]}function Xs(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function rm(e,a,n,i,d){for(var h=a._reactName,w=[];n!==null&&n!==i;){var D=n,$=D.alternate,W=D.stateNode;if(D=D.tag,$!==null&&$===i)break;D!==5&&D!==26&&D!==27||W===null||($=W,d?(W=mo(n,h),W!=null&&w.unshift(Qo(n,W,$))):d||(W=mo(n,h),W!=null&&w.push(Qo(n,W,$)))),n=n.return}w.length!==0&&e.push({event:a,listeners:w})}var cE=/\r\n?/g,dE=/\u0000|\uFFFD/g;function sm(e){return(typeof e=="string"?e:""+e).replace(cE,`
`).replace(dE,"")}function om(e,a){return a=sm(a),sm(e)===a}function ql(){}function yt(e,a,n,i,d,h){switch(n){case"children":typeof i=="string"?a==="body"||a==="textarea"&&i===""||Hn(e,i):(typeof i=="number"||typeof i=="bigint")&&a!=="body"&&Hn(e,""+i);break;case"className":ke(e,"class",i);break;case"tabIndex":ke(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":ke(e,n,i);break;case"style":jt(e,i,h);break;case"data":if(a!=="object"){ke(e,"data",i);break}case"src":case"href":if(i===""&&(a!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Rn(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(n==="formAction"?(a!=="input"&&yt(e,a,"name",d.name,d,null),yt(e,a,"formEncType",d.formEncType,d,null),yt(e,a,"formMethod",d.formMethod,d,null),yt(e,a,"formTarget",d.formTarget,d,null)):(yt(e,a,"encType",d.encType,d,null),yt(e,a,"method",d.method,d,null),yt(e,a,"target",d.target,d,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Rn(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=ql);break;case"onScroll":i!=null&&Xe("scroll",e);break;case"onScrollEnd":i!=null&&Xe("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(o(61));if(n=i.__html,n!=null){if(d.children!=null)throw Error(o(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Rn(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":Xe("beforetoggle",e),Xe("toggle",e),Oe(e,"popover",i);break;case"xlinkActuate":M(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":M(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":M(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":M(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":M(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":M(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":M(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":M(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":M(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Oe(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=ct.get(n)||n,Oe(e,n,i))}}function fu(e,a,n,i,d,h){switch(n){case"style":jt(e,i,h);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(o(61));if(n=i.__html,n!=null){if(d.children!=null)throw Error(o(60));e.innerHTML=n}}break;case"children":typeof i=="string"?Hn(e,i):(typeof i=="number"||typeof i=="bigint")&&Hn(e,""+i);break;case"onScroll":i!=null&&Xe("scroll",e);break;case"onScrollEnd":i!=null&&Xe("scrollend",e);break;case"onClick":i!=null&&(e.onclick=ql);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Vr.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(d=n.endsWith("Capture"),a=n.slice(2,d?n.length-7:void 0),h=e[Bt]||null,h=h!=null?h[n]:null,typeof h=="function"&&e.removeEventListener(a,h,d),typeof i=="function")){typeof h!="function"&&h!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,d);break e}n in e?e[n]=i:i===!0?e.setAttribute(n,""):Oe(e,n,i)}}}function ba(e,a,n){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Xe("error",e),Xe("load",e);var i=!1,d=!1,h;for(h in n)if(n.hasOwnProperty(h)){var w=n[h];if(w!=null)switch(h){case"src":i=!0;break;case"srcSet":d=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,a));default:yt(e,a,h,w,n,null)}}d&&yt(e,a,"srcSet",n.srcSet,n,null),i&&yt(e,a,"src",n.src,n,null);return;case"input":Xe("invalid",e);var D=h=w=d=null,$=null,W=null;for(i in n)if(n.hasOwnProperty(i)){var re=n[i];if(re!=null)switch(i){case"name":d=re;break;case"type":w=re;break;case"checked":$=re;break;case"defaultChecked":W=re;break;case"value":h=re;break;case"defaultValue":D=re;break;case"children":case"dangerouslySetInnerHTML":if(re!=null)throw Error(o(137,a));break;default:yt(e,a,i,re,n,null)}}Yi(e,h,D,$,W,w,d,!1),mn(e);return;case"select":Xe("invalid",e),i=w=h=null;for(d in n)if(n.hasOwnProperty(d)&&(D=n[d],D!=null))switch(d){case"value":h=D;break;case"defaultValue":w=D;break;case"multiple":i=D;default:yt(e,a,d,D,n,null)}a=h,n=w,e.multiple=!!i,a!=null?Cn(e,!!i,a,!1):n!=null&&Cn(e,!!i,n,!0);return;case"textarea":Xe("invalid",e),h=d=i=null;for(w in n)if(n.hasOwnProperty(w)&&(D=n[w],D!=null))switch(w){case"value":i=D;break;case"defaultValue":d=D;break;case"children":h=D;break;case"dangerouslySetInnerHTML":if(D!=null)throw Error(o(91));break;default:yt(e,a,w,D,n,null)}go(e,i,d,h),mn(e);return;case"option":for($ in n)n.hasOwnProperty($)&&(i=n[$],i!=null)&&($==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":yt(e,a,$,i,n,null));return;case"dialog":Xe("beforetoggle",e),Xe("toggle",e),Xe("cancel",e),Xe("close",e);break;case"iframe":case"object":Xe("load",e);break;case"video":case"audio":for(i=0;i<Zo.length;i++)Xe(Zo[i],e);break;case"image":Xe("error",e),Xe("load",e);break;case"details":Xe("toggle",e);break;case"embed":case"source":case"link":Xe("error",e),Xe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in n)if(n.hasOwnProperty(W)&&(i=n[W],i!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,a));default:yt(e,a,W,i,n,null)}return;default:if(ut(a)){for(re in n)n.hasOwnProperty(re)&&(i=n[re],i!==void 0&&fu(e,a,re,i,n,void 0));return}}for(D in n)n.hasOwnProperty(D)&&(i=n[D],i!=null&&yt(e,a,D,i,n,null))}function uE(e,a,n,i){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var d=null,h=null,w=null,D=null,$=null,W=null,re=null;for(J in n){var ce=n[J];if(n.hasOwnProperty(J)&&ce!=null)switch(J){case"checked":break;case"value":break;case"defaultValue":$=ce;default:i.hasOwnProperty(J)||yt(e,a,J,null,i,ce)}}for(var Q in i){var J=i[Q];if(ce=n[Q],i.hasOwnProperty(Q)&&(J!=null||ce!=null))switch(Q){case"type":h=J;break;case"name":d=J;break;case"checked":W=J;break;case"defaultChecked":re=J;break;case"value":w=J;break;case"defaultValue":D=J;break;case"children":case"dangerouslySetInnerHTML":if(J!=null)throw Error(o(137,a));break;default:J!==ce&&yt(e,a,Q,J,i,ce)}}ho(e,w,D,$,W,re,h,d);return;case"select":J=w=D=Q=null;for(h in n)if($=n[h],n.hasOwnProperty(h)&&$!=null)switch(h){case"value":break;case"multiple":J=$;default:i.hasOwnProperty(h)||yt(e,a,h,null,i,$)}for(d in i)if(h=i[d],$=n[d],i.hasOwnProperty(d)&&(h!=null||$!=null))switch(d){case"value":Q=h;break;case"defaultValue":D=h;break;case"multiple":w=h;default:h!==$&&yt(e,a,d,h,i,$)}a=D,n=w,i=J,Q!=null?Cn(e,!!n,Q,!1):!!i!=!!n&&(a!=null?Cn(e,!!n,a,!0):Cn(e,!!n,n?[]:"",!1));return;case"textarea":J=Q=null;for(D in n)if(d=n[D],n.hasOwnProperty(D)&&d!=null&&!i.hasOwnProperty(D))switch(D){case"value":break;case"children":break;default:yt(e,a,D,null,i,d)}for(w in i)if(d=i[w],h=n[w],i.hasOwnProperty(w)&&(d!=null||h!=null))switch(w){case"value":Q=d;break;case"defaultValue":J=d;break;case"children":break;case"dangerouslySetInnerHTML":if(d!=null)throw Error(o(91));break;default:d!==h&&yt(e,a,w,d,i,h)}Hi(e,Q,J);return;case"option":for(var Pe in n)Q=n[Pe],n.hasOwnProperty(Pe)&&Q!=null&&!i.hasOwnProperty(Pe)&&(Pe==="selected"?e.selected=!1:yt(e,a,Pe,null,i,Q));for($ in i)Q=i[$],J=n[$],i.hasOwnProperty($)&&Q!==J&&(Q!=null||J!=null)&&($==="selected"?e.selected=Q&&typeof Q!="function"&&typeof Q!="symbol":yt(e,a,$,Q,i,J));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Ie in n)Q=n[Ie],n.hasOwnProperty(Ie)&&Q!=null&&!i.hasOwnProperty(Ie)&&yt(e,a,Ie,null,i,Q);for(W in i)if(Q=i[W],J=n[W],i.hasOwnProperty(W)&&Q!==J&&(Q!=null||J!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(o(137,a));break;default:yt(e,a,W,Q,i,J)}return;default:if(ut(a)){for(var bt in n)Q=n[bt],n.hasOwnProperty(bt)&&Q!==void 0&&!i.hasOwnProperty(bt)&&fu(e,a,bt,void 0,i,Q);for(re in i)Q=i[re],J=n[re],!i.hasOwnProperty(re)||Q===J||Q===void 0&&J===void 0||fu(e,a,re,Q,i,J);return}}for(var H in n)Q=n[H],n.hasOwnProperty(H)&&Q!=null&&!i.hasOwnProperty(H)&&yt(e,a,H,null,i,Q);for(ce in i)Q=i[ce],J=n[ce],!i.hasOwnProperty(ce)||Q===J||Q==null&&J==null||yt(e,a,ce,Q,i,J)}var hu=null,gu=null;function Ml(e){return e.nodeType===9?e:e.ownerDocument}function im(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function lm(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function mu(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var yu=null;function pE(){var e=window.event;return e&&e.type==="popstate"?e===yu?!1:(yu=e,!0):(yu=null,!1)}var cm=typeof setTimeout=="function"?setTimeout:void 0,fE=typeof clearTimeout=="function"?clearTimeout:void 0,dm=typeof Promise=="function"?Promise:void 0,hE=typeof queueMicrotask=="function"?queueMicrotask:typeof dm<"u"?function(e){return dm.resolve(null).then(e).catch(gE)}:cm;function gE(e){setTimeout(function(){throw e})}function Ir(e){return e==="head"}function um(e,a){var n=a,i=0,d=0;do{var h=n.nextSibling;if(e.removeChild(n),h&&h.nodeType===8)if(n=h.data,n==="/$"){if(0<i&&8>i){n=i;var w=e.ownerDocument;if(n&1&&Jo(w.documentElement),n&2&&Jo(w.body),n&4)for(n=w.head,Jo(n),w=n.firstChild;w;){var D=w.nextSibling,$=w.nodeName;w[zn]||$==="SCRIPT"||$==="STYLE"||$==="LINK"&&w.rel.toLowerCase()==="stylesheet"||n.removeChild(w),w=D}}if(d===0){e.removeChild(h),ii(a);return}d--}else n==="$"||n==="$?"||n==="$!"?d++:i=n.charCodeAt(0)-48;else i=0;n=h}while(n);ii(a)}function bu(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var n=a;switch(a=a.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":bu(n),fr(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function mE(e,a,n,i){for(;e.nodeType===1;){var d=n;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[zn])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(h=e.getAttribute("rel"),h==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(h!==d.rel||e.getAttribute("href")!==(d.href==null||d.href===""?null:d.href)||e.getAttribute("crossorigin")!==(d.crossOrigin==null?null:d.crossOrigin)||e.getAttribute("title")!==(d.title==null?null:d.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(h=e.getAttribute("src"),(h!==(d.src==null?null:d.src)||e.getAttribute("type")!==(d.type==null?null:d.type)||e.getAttribute("crossorigin")!==(d.crossOrigin==null?null:d.crossOrigin))&&h&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var h=d.name==null?null:""+d.name;if(d.type==="hidden"&&e.getAttribute("name")===h)return e}else return e;if(e=En(e.nextSibling),e===null)break}return null}function yE(e,a,n){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=En(e.nextSibling),e===null))return null;return e}function vu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function bE(e,a){var n=e.ownerDocument;if(e.data!=="$?"||n.readyState==="complete")a();else{var i=function(){a(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function En(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="F!"||a==="F")break;if(a==="/$")return null}}return e}var Eu=null;function pm(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(a===0)return e;a--}else n==="/$"&&a++}e=e.previousSibling}return null}function fm(e,a,n){switch(a=Ml(n),e){case"html":if(e=a.documentElement,!e)throw Error(o(452));return e;case"head":if(e=a.head,!e)throw Error(o(453));return e;case"body":if(e=a.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function Jo(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);fr(e)}var dn=new Map,hm=new Set;function $l(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var sr=K.d;K.d={f:vE,r:EE,D:wE,C:xE,L:SE,m:TE,X:DE,S:AE,M:NE};function vE(){var e=sr.f(),a=_l();return e||a}function EE(e){var a=fn(e);a!==null&&a.tag===5&&a.type==="form"?Ph(a):sr.r(e)}var Ws=typeof document>"u"?null:document;function gm(e,a,n){var i=Ws;if(i&&typeof a=="string"&&a){var d=Ia(a);d='link[rel="'+e+'"][href="'+d+'"]',typeof n=="string"&&(d+='[crossorigin="'+n+'"]'),hm.has(d)||(hm.add(d),e={rel:e,crossOrigin:n,href:a},i.querySelector(d)===null&&(a=i.createElement("link"),ba(a,"link",e),_t(a),i.head.appendChild(a)))}}function wE(e){sr.D(e),gm("dns-prefetch",e,null)}function xE(e,a){sr.C(e,a),gm("preconnect",e,a)}function SE(e,a,n){sr.L(e,a,n);var i=Ws;if(i&&e&&a){var d='link[rel="preload"][as="'+Ia(a)+'"]';a==="image"&&n&&n.imageSrcSet?(d+='[imagesrcset="'+Ia(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(d+='[imagesizes="'+Ia(n.imageSizes)+'"]')):d+='[href="'+Ia(e)+'"]';var h=d;switch(a){case"style":h=Ks(e);break;case"script":h=Zs(e)}dn.has(h)||(e=u({rel:"preload",href:a==="image"&&n&&n.imageSrcSet?void 0:e,as:a},n),dn.set(h,e),i.querySelector(d)!==null||a==="style"&&i.querySelector(ei(h))||a==="script"&&i.querySelector(ti(h))||(a=i.createElement("link"),ba(a,"link",e),_t(a),i.head.appendChild(a)))}}function TE(e,a){sr.m(e,a);var n=Ws;if(n&&e){var i=a&&typeof a.as=="string"?a.as:"script",d='link[rel="modulepreload"][as="'+Ia(i)+'"][href="'+Ia(e)+'"]',h=d;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=Zs(e)}if(!dn.has(h)&&(e=u({rel:"modulepreload",href:e},a),dn.set(h,e),n.querySelector(d)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(ti(h)))return}i=n.createElement("link"),ba(i,"link",e),_t(i),n.head.appendChild(i)}}}function AE(e,a,n){sr.S(e,a,n);var i=Ws;if(i&&e){var d=hn(i).hoistableStyles,h=Ks(e);a=a||"default";var w=d.get(h);if(!w){var D={loading:0,preload:null};if(w=i.querySelector(ei(h)))D.loading=5;else{e=u({rel:"stylesheet",href:e,"data-precedence":a},n),(n=dn.get(h))&&wu(e,n);var $=w=i.createElement("link");_t($),ba($,"link",e),$._p=new Promise(function(W,re){$.onload=W,$.onerror=re}),$.addEventListener("load",function(){D.loading|=1}),$.addEventListener("error",function(){D.loading|=2}),D.loading|=4,Fl(w,a,i)}w={type:"stylesheet",instance:w,count:1,state:D},d.set(h,w)}}}function DE(e,a){sr.X(e,a);var n=Ws;if(n&&e){var i=hn(n).hoistableScripts,d=Zs(e),h=i.get(d);h||(h=n.querySelector(ti(d)),h||(e=u({src:e,async:!0},a),(a=dn.get(d))&&xu(e,a),h=n.createElement("script"),_t(h),ba(h,"link",e),n.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},i.set(d,h))}}function NE(e,a){sr.M(e,a);var n=Ws;if(n&&e){var i=hn(n).hoistableScripts,d=Zs(e),h=i.get(d);h||(h=n.querySelector(ti(d)),h||(e=u({src:e,async:!0,type:"module"},a),(a=dn.get(d))&&xu(e,a),h=n.createElement("script"),_t(h),ba(h,"link",e),n.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},i.set(d,h))}}function mm(e,a,n,i){var d=(d=ye.current)?$l(d):null;if(!d)throw Error(o(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(a=Ks(n.href),n=hn(d).hoistableStyles,i=n.get(a),i||(i={type:"style",instance:null,count:0,state:null},n.set(a,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Ks(n.href);var h=hn(d).hoistableStyles,w=h.get(e);if(w||(d=d.ownerDocument||d,w={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(e,w),(h=d.querySelector(ei(e)))&&!h._p&&(w.instance=h,w.state.loading=5),dn.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},dn.set(e,n),h||CE(d,e,n,w.state))),a&&i===null)throw Error(o(528,""));return w}if(a&&i!==null)throw Error(o(529,""));return null;case"script":return a=n.async,n=n.src,typeof n=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(a=Zs(n),n=hn(d).hoistableScripts,i=n.get(a),i||(i={type:"script",instance:null,count:0,state:null},n.set(a,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,e))}}function Ks(e){return'href="'+Ia(e)+'"'}function ei(e){return'link[rel="stylesheet"]['+e+"]"}function ym(e){return u({},e,{"data-precedence":e.precedence,precedence:null})}function CE(e,a,n,i){e.querySelector('link[rel="preload"][as="style"]['+a+"]")?i.loading=1:(a=e.createElement("link"),i.preload=a,a.addEventListener("load",function(){return i.loading|=1}),a.addEventListener("error",function(){return i.loading|=2}),ba(a,"link",n),_t(a),e.head.appendChild(a))}function Zs(e){return'[src="'+Ia(e)+'"]'}function ti(e){return"script[async]"+e}function bm(e,a,n){if(a.count++,a.instance===null)switch(a.type){case"style":var i=e.querySelector('style[data-href~="'+Ia(n.href)+'"]');if(i)return a.instance=i,_t(i),i;var d=u({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),_t(i),ba(i,"style",d),Fl(i,n.precedence,e),a.instance=i;case"stylesheet":d=Ks(n.href);var h=e.querySelector(ei(d));if(h)return a.state.loading|=4,a.instance=h,_t(h),h;i=ym(n),(d=dn.get(d))&&wu(i,d),h=(e.ownerDocument||e).createElement("link"),_t(h);var w=h;return w._p=new Promise(function(D,$){w.onload=D,w.onerror=$}),ba(h,"link",i),a.state.loading|=4,Fl(h,n.precedence,e),a.instance=h;case"script":return h=Zs(n.src),(d=e.querySelector(ti(h)))?(a.instance=d,_t(d),d):(i=n,(d=dn.get(h))&&(i=u({},n),xu(i,d)),e=e.ownerDocument||e,d=e.createElement("script"),_t(d),ba(d,"link",i),e.head.appendChild(d),a.instance=d);case"void":return null;default:throw Error(o(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(i=a.instance,a.state.loading|=4,Fl(i,n.precedence,e));return a.instance}function Fl(e,a,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),d=i.length?i[i.length-1]:null,h=d,w=0;w<i.length;w++){var D=i[w];if(D.dataset.precedence===a)h=D;else if(h!==d)break}h?h.parentNode.insertBefore(e,h.nextSibling):(a=n.nodeType===9?n.head:n,a.insertBefore(e,a.firstChild))}function wu(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function xu(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var Ul=null;function vm(e,a,n){if(Ul===null){var i=new Map,d=Ul=new Map;d.set(n,i)}else d=Ul,i=d.get(n),i||(i=new Map,d.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),d=0;d<n.length;d++){var h=n[d];if(!(h[zn]||h[vt]||e==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var w=h.getAttribute(a)||"";w=e+w;var D=i.get(w);D?D.push(h):i.set(w,[h])}}return i}function Em(e,a,n){e=e.ownerDocument||e,e.head.insertBefore(n,a==="title"?e.querySelector("head > title"):null)}function RE(e,a,n){if(n===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;return a.rel==="stylesheet"?(e=a.disabled,typeof a.precedence=="string"&&e==null):!0;case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function wm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var ai=null;function _E(){}function IE(e,a,n){if(ai===null)throw Error(o(475));var i=ai;if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var d=Ks(n.href),h=e.querySelector(ei(d));if(h){e=h._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(i.count++,i=Bl.bind(i),e.then(i,i)),a.state.loading|=4,a.instance=h,_t(h);return}h=e.ownerDocument||e,n=ym(n),(d=dn.get(d))&&wu(n,d),h=h.createElement("link"),_t(h);var w=h;w._p=new Promise(function(D,$){w.onload=D,w.onerror=$}),ba(h,"link",n),a.instance=h}i.stylesheets===null&&(i.stylesheets=new Map),i.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(i.count++,a=Bl.bind(i),e.addEventListener("load",a),e.addEventListener("error",a))}}function LE(){if(ai===null)throw Error(o(475));var e=ai;return e.stylesheets&&e.count===0&&Su(e,e.stylesheets),0<e.count?function(a){var n=setTimeout(function(){if(e.stylesheets&&Su(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n)}}:null}function Bl(){if(this.count--,this.count===0){if(this.stylesheets)Su(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var zl=null;function Su(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,zl=new Map,a.forEach(kE,e),zl=null,Bl.call(e))}function kE(e,a){if(!(a.state.loading&4)){var n=zl.get(e);if(n)var i=n.get(null);else{n=new Map,zl.set(e,n);for(var d=e.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<d.length;h++){var w=d[h];(w.nodeName==="LINK"||w.getAttribute("media")!=="not all")&&(n.set(w.dataset.precedence,w),i=w)}i&&n.set(null,i)}d=a.instance,w=d.getAttribute("data-precedence"),h=n.get(w)||i,h===i&&n.set(null,d),n.set(w,d),this.count++,i=Bl.bind(this),d.addEventListener("load",i),d.addEventListener("error",i),h?h.parentNode.insertBefore(d,h.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(d,e.firstChild)),a.state.loading|=4}}var ni={$$typeof:L,Provider:null,Consumer:null,_currentValue:le,_currentValue2:le,_threadCount:0};function PE(e,a,n,i,d,h,w,D){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Gt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Gt(0),this.hiddenUpdates=Gt(null),this.identifierPrefix=i,this.onUncaughtError=d,this.onCaughtError=h,this.onRecoverableError=w,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=D,this.incompleteTransitions=new Map}function xm(e,a,n,i,d,h,w,D,$,W,re,ce){return e=new PE(e,a,n,w,D,$,W,ce),a=1,h===!0&&(a|=24),h=Xa(3,null,null,a),e.current=h,h.stateNode=e,a=rd(),a.refCount++,e.pooledCache=a,a.refCount++,h.memoizedState={element:i,isDehydrated:n,cache:a},ld(h),e}function Sm(e){return e?(e=Cs,e):Cs}function Tm(e,a,n,i,d,h){d=Sm(d),i.context===null?i.context=d:i.pendingContext=d,i=br(a),i.payload={element:n},h=h===void 0?null:h,h!==null&&(i.callback=h),n=vr(e,i,a),n!==null&&(Ja(n,e,a),ko(n,e,a))}function Am(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<a?n:a}}function Tu(e,a){Am(e,a),(e=e.alternate)&&Am(e,a)}function Dm(e){if(e.tag===13){var a=Ns(e,67108864);a!==null&&Ja(a,e,67108864),Tu(e,67108864)}}var Yl=!0;function OE(e,a,n,i){var d=F.T;F.T=null;var h=K.p;try{K.p=2,Au(e,a,n,i)}finally{K.p=h,F.T=d}}function jE(e,a,n,i){var d=F.T;F.T=null;var h=K.p;try{K.p=8,Au(e,a,n,i)}finally{K.p=h,F.T=d}}function Au(e,a,n,i){if(Yl){var d=Du(i);if(d===null)pu(e,a,i,Hl,n),Cm(e,i);else if(ME(d,e,a,n,i))i.stopPropagation();else if(Cm(e,i),a&4&&-1<qE.indexOf(e)){for(;d!==null;){var h=fn(d);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var w=Lt(h.pendingLanes);if(w!==0){var D=h;for(D.pendingLanes|=2,D.entangledLanes|=2;w;){var $=1<<31-st(w);D.entanglements[1]|=$,w&=~$}Pn(h),(pt&6)===0&&(Cl=me()+500,Ko(0))}}break;case 13:D=Ns(h,2),D!==null&&Ja(D,h,2),_l(),Tu(h,2)}if(h=Du(i),h===null&&pu(e,a,i,Hl,n),h===d)break;d=h}d!==null&&i.stopPropagation()}else pu(e,a,i,null,n)}}function Du(e){return e=Va(e),Nu(e)}var Hl=null;function Nu(e){if(Hl=null,e=pn(e),e!==null){var a=p(e);if(a===null)e=null;else{var n=a.tag;if(n===13){if(e=g(a),e!==null)return e;e=null}else if(n===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return Hl=e,null}function Nm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Y()){case fe:return 2;case Te:return 8;case be:case je:return 32;case $e:return 268435456;default:return 32}default:return 32}}var Cu=!1,Lr=null,kr=null,Pr=null,ri=new Map,si=new Map,Or=[],qE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Cm(e,a){switch(e){case"focusin":case"focusout":Lr=null;break;case"dragenter":case"dragleave":kr=null;break;case"mouseover":case"mouseout":Pr=null;break;case"pointerover":case"pointerout":ri.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":si.delete(a.pointerId)}}function oi(e,a,n,i,d,h){return e===null||e.nativeEvent!==h?(e={blockedOn:a,domEventName:n,eventSystemFlags:i,nativeEvent:h,targetContainers:[d]},a!==null&&(a=fn(a),a!==null&&Dm(a)),e):(e.eventSystemFlags|=i,a=e.targetContainers,d!==null&&a.indexOf(d)===-1&&a.push(d),e)}function ME(e,a,n,i,d){switch(a){case"focusin":return Lr=oi(Lr,e,a,n,i,d),!0;case"dragenter":return kr=oi(kr,e,a,n,i,d),!0;case"mouseover":return Pr=oi(Pr,e,a,n,i,d),!0;case"pointerover":var h=d.pointerId;return ri.set(h,oi(ri.get(h)||null,e,a,n,i,d)),!0;case"gotpointercapture":return h=d.pointerId,si.set(h,oi(si.get(h)||null,e,a,n,i,d)),!0}return!1}function Rm(e){var a=pn(e.target);if(a!==null){var n=p(a);if(n!==null){if(a=n.tag,a===13){if(a=g(n),a!==null){e.blockedOn=a,Ut(e.priority,function(){if(n.tag===13){var i=Qa();i=Pt(i);var d=Ns(n,i);d!==null&&Ja(d,n,i),Tu(n,i)}});return}}else if(a===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Vl(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var n=Du(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Aa=i,n.target.dispatchEvent(i),Aa=null}else return a=fn(n),a!==null&&Dm(a),e.blockedOn=n,!1;a.shift()}return!0}function _m(e,a,n){Vl(e)&&n.delete(a)}function $E(){Cu=!1,Lr!==null&&Vl(Lr)&&(Lr=null),kr!==null&&Vl(kr)&&(kr=null),Pr!==null&&Vl(Pr)&&(Pr=null),ri.forEach(_m),si.forEach(_m)}function Gl(e,a){e.blockedOn===a&&(e.blockedOn=null,Cu||(Cu=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,$E)))}var Xl=null;function Im(e){Xl!==e&&(Xl=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Xl===e&&(Xl=null);for(var a=0;a<e.length;a+=3){var n=e[a],i=e[a+1],d=e[a+2];if(typeof i!="function"){if(Nu(i||n)===null)continue;break}var h=fn(n);h!==null&&(e.splice(a,3),a-=3,Nd(h,{pending:!0,data:d,method:n.method,action:i},i,d))}}))}function ii(e){function a($){return Gl($,e)}Lr!==null&&Gl(Lr,e),kr!==null&&Gl(kr,e),Pr!==null&&Gl(Pr,e),ri.forEach(a),si.forEach(a);for(var n=0;n<Or.length;n++){var i=Or[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Or.length&&(n=Or[0],n.blockedOn===null);)Rm(n),n.blockedOn===null&&Or.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var d=n[i],h=n[i+1],w=d[Bt]||null;if(typeof h=="function")w||Im(n);else if(w){var D=null;if(h&&h.hasAttribute("formAction")){if(d=h,w=h[Bt]||null)D=w.formAction;else if(Nu(d)!==null)continue}else D=w.action;typeof D=="function"?n[i+1]=D:(n.splice(i,3),i-=3),Im(n)}}}function Ru(e){this._internalRoot=e}Wl.prototype.render=Ru.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(o(409));var n=a.current,i=Qa();Tm(n,i,e,a,null,null)},Wl.prototype.unmount=Ru.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;Tm(e.current,2,null,e,null,null),_l(),a[Dn]=null}};function Wl(e){this._internalRoot=e}Wl.prototype.unstable_scheduleHydration=function(e){if(e){var a=ia();e={blockedOn:null,target:e,priority:a};for(var n=0;n<Or.length&&a!==0&&a<Or[n].priority;n++);Or.splice(n,0,e),n===0&&Rm(e)}};var Lm=r.version;if(Lm!=="19.1.4")throw Error(o(527,Lm,"19.1.4"));K.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(o(188)):(e=Object.keys(e).join(","),Error(o(268,e)));return e=m(a),e=e!==null?y(e):null,e=e===null?null:e.stateNode,e};var FE={bundleType:0,version:"19.1.4",rendererPackageName:"react-dom",currentDispatcherRef:F,reconcilerVersion:"19.1.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Kl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Kl.isDisabled&&Kl.supportsFiber)try{it=Kl.inject(FE),xe=Kl}catch{}}return ci.createRoot=function(e,a){if(!l(e))throw Error(o(299));var n=!1,i="",d=Xh,h=Wh,w=Kh,D=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(d=a.onUncaughtError),a.onCaughtError!==void 0&&(h=a.onCaughtError),a.onRecoverableError!==void 0&&(w=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(D=a.unstable_transitionCallbacks)),a=xm(e,1,!1,null,null,n,i,d,h,w,D,null),e[Dn]=a.current,uu(e),new Ru(a)},ci.hydrateRoot=function(e,a,n){if(!l(e))throw Error(o(299));var i=!1,d="",h=Xh,w=Wh,D=Kh,$=null,W=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(d=n.identifierPrefix),n.onUncaughtError!==void 0&&(h=n.onUncaughtError),n.onCaughtError!==void 0&&(w=n.onCaughtError),n.onRecoverableError!==void 0&&(D=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&($=n.unstable_transitionCallbacks),n.formState!==void 0&&(W=n.formState)),a=xm(e,1,!0,a,n??null,i,d,h,w,D,$,W),a.context=Sm(null),n=a.current,i=Qa(),i=Pt(i),d=br(i),d.callback=null,vr(n,d,i),n=i,a.current.lanes=n,ja(a,n),Pn(a),e[Dn]=a.current,uu(e),new Wl(a)},ci.version="19.1.4",ci}var Bm;function ZE(){if(Bm)return Iu.exports;Bm=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(r){console.error(r)}}return t(),Iu.exports=KE(),Iu.exports}var zp=ZE();const QE=Oi(zp),JE=bc({__proto__:null,default:QE},[zp]);var j=vc();const ne=Oi(j),gb=bc({__proto__:null,default:ne},[j]);const ew=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),tw=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(r,s,o)=>o?o.toUpperCase():s.toLowerCase()),zm=t=>{const r=tw(t);return r.charAt(0).toUpperCase()+r.slice(1)},mb=(...t)=>t.filter((r,s,o)=>!!r&&r.trim()!==""&&o.indexOf(r)===s).join(" ").trim(),aw=t=>{for(const r in t)if(r.startsWith("aria-")||r==="role"||r==="title")return!0};var nw={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const rw=j.forwardRef(({color:t="currentColor",size:r=24,strokeWidth:s=2,absoluteStrokeWidth:o,className:l="",children:p,iconNode:g,...f},m)=>j.createElement("svg",{ref:m,...nw,width:r,height:r,stroke:t,strokeWidth:o?Number(s)*24/Number(r):s,className:mb("lucide",l),...!p&&!aw(f)&&{"aria-hidden":"true"},...f},[...g.map(([y,u])=>j.createElement(y,u)),...Array.isArray(p)?p:[p]]));const Ve=(t,r)=>{const s=j.forwardRef(({className:o,...l},p)=>j.createElement(rw,{ref:p,iconNode:r,className:mb(`lucide-${ew(zm(t))}`,`lucide-${t}`,o),...l}));return s.displayName=zm(t),s};const sw=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]],Yp=Ve("archive",sw);const ow=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],iw=Ve("arrow-down",ow);const lw=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],yb=Ve("arrow-left",lw);const cw=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],dw=Ve("arrow-right",cw);const uw=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],pw=Ve("arrow-up",uw);const fw=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],ro=Ve("check",fw);const hw=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Br=Ve("chevron-down",hw);const gw=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],bb=Ve("chevron-left",gw);const mw=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Hp=Ve("chevron-right",mw);const yw=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Ym=Ve("circle-check",yw);const bw=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"m9 14 2 2 4-4",key:"df797q"}]],vw=Ve("clipboard-check",bw);const Ew=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],Vp=Ve("database",Ew);const ww=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],hs=Ve("download",ww);const xw=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Sw=Ve("eye",xw);const Tw=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]],Aw=Ve("file-check-2",Tw);const Dw=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]],Nw=Ve("file-code-2",Dw);const Cw=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M3 15h6",key:"4e2qda"}],["path",{d:"M6 12v6",key:"1u72j0"}]],Hm=Ve("file-plus-2",Cw);const Rw=[["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3",key:"ms7g94"}],["path",{d:"m9 18-1.5-1.5",key:"1j6qii"}],["circle",{cx:"5",cy:"14",r:"3",key:"ufru5t"}]],_w=Ve("file-search",Rw);const Iw=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],ur=Ve("file-text",Iw);const Lw=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]],op=Ve("folder",Lw);const kw=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",key:"sc7q7i"}]],Pw=Ve("funnel",kw);const Ow=[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]],jw=Ve("git-branch",Ow);const qw=[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]],pr=Ve("hard-drive",qw);const Mw=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],bi=Ve("layers",Mw);const $w=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],Ba=Ve("loader-circle",$w);const Fw=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]],Uw=Ve("monitor",Fw);const Bw=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Di=Ve("plus",Bw);const zw=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Yw=Ve("refresh-cw",zw);const Hw=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],Vm=Ve("save",Hw);const Vw=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Ni=Ve("search",Vw);const Gw=[["path",{d:"M14 17H5",key:"gfn3mx"}],["path",{d:"M19 7h-9",key:"6i9tg"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]],Xw=Ve("settings-2",Gw);const Ww=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],ip=Ve("shield-check",Ww);const Kw=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],lp=Ve("sliders-horizontal",Kw);const Zw=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],ps=Ve("trash-2",Zw);const Qw=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],zr=Ve("triangle-alert",Qw);const Jw=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],gs=Ve("upload",Jw);const ex=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",key:"1ngwbx"}]],tx=Ve("wrench",ex);const ax=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],cp=Ve("x",ax);function nx(t,r){if(t instanceof RegExp)return{keys:!1,pattern:t};var s,o,l,p,g=[],f="",m=t.split("/");for(m[0]||m.shift();l=m.shift();)s=l[0],s==="*"?(g.push(s),f+=l[1]==="?"?"(?:/(.*))?":"/(.*)"):s===":"?(o=l.indexOf("?",1),p=l.indexOf(".",1),g.push(l.substring(1,~o?o:~p?p:l.length)),f+=~o&&!~p?"(?:/([^/]+?))?":"/([^/]+?)",~p&&(f+=(~o?"?":"")+"\\"+l.substring(p))):f+="/"+l;return{keys:g,pattern:new RegExp("^"+f+(r?"(?=$|/)":"/?$"),"i")}}var ju={exports:{}},qu={};var Gm;function rx(){if(Gm)return qu;Gm=1;var t=vc();function r(b,v){return b===v&&(b!==0||1/b===1/v)||b!==b&&v!==v}var s=typeof Object.is=="function"?Object.is:r,o=t.useState,l=t.useEffect,p=t.useLayoutEffect,g=t.useDebugValue;function f(b,v){var E=v(),R=o({inst:{value:E,getSnapshot:v}}),T=R[0].inst,S=R[1];return p(function(){T.value=E,T.getSnapshot=v,m(T)&&S({inst:T})},[b,E,v]),l(function(){return m(T)&&S({inst:T}),b(function(){m(T)&&S({inst:T})})},[b]),g(E),E}function m(b){var v=b.getSnapshot;b=b.value;try{var E=v();return!s(b,E)}catch{return!0}}function y(b,v){return v()}var u=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?y:f;return qu.useSyncExternalStore=t.useSyncExternalStore!==void 0?t.useSyncExternalStore:u,qu}var Xm;function sx(){return Xm||(Xm=1,ju.exports=rx()),ju.exports}var ox=sx();const ix=gb.useInsertionEffect,lx=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",vb=lx?j.useLayoutEffect:j.useEffect,cx=ix||vb,Gp=t=>{const r=j.useRef([t,(...s)=>r[0](...s)]).current;return cx(()=>{r[0]=t}),r[1]},Wm=["popstate","pushState","replaceState","hashchange"];let vi=[];const Km=()=>vi.forEach(t=>t()),dx=t=>(vi.push(t)===1&&Wm.forEach(r=>addEventListener(r,Km)),()=>{vi=vi.filter(r=>r!==t),vi.length||Wm.forEach(r=>removeEventListener(r,Km))}),Eb=(t,r)=>ox.useSyncExternalStore(dx,t,r),Zm=()=>location.search,ux=({ssrSearch:t}={})=>Eb(Zm,t!=null?()=>t:Zm),Qm=()=>location.pathname,px=({ssrPath:t}={})=>Eb(Qm,t!=null?()=>t:Qm),fx=(t,{replace:r=!1,state:s=null}={})=>history[r?"replaceState":"pushState"](s,"",t),hx=t=>[px(t),fx],Jm=Symbol.for("wouter_v3");if(typeof history<"u"&&typeof window[Jm]>"u"){for(const t of["pushState","replaceState"]){const r=history[t];history[t]=function(){const s=r.apply(this,arguments),o=new Event(t);return o.arguments=arguments,dispatchEvent(o),s}}Object.defineProperty(window,Jm,{value:!0})}const wb=(t="")=>t==="/"?"":t,gx=(t,r)=>t[0]==="~"?t.slice(1):wb(r)+t,mx=(t,r)=>(t=ey(wb(t)),r=ey(r),!t||(r.toLowerCase()+"/").startsWith(t.toLowerCase()+"/")?r.slice(t.length)||"/":"~"+r),ey=t=>{try{return t.includes("%")?decodeURI(t):t}catch{return t}},xb={hook:hx,searchHook:ux,parser:nx,base:"",ssrPath:void 0,ssrSearch:void 0,ssrContext:void 0,hrefs:t=>t,aroundNav:(t,r,s)=>t(r,s)},Sb=j.createContext(xb),Ec=()=>j.useContext(Sb),yx={};j.createContext(yx);const Xp=t=>{const[r,s]=t.hook(t);return[mx(t.base,r),Gp((o,l)=>t.aroundNav(s,gx(o,t.base),l))]},Tb=()=>Xp(Ec()),bx=({children:t,...r})=>{const s=Ec(),o=r.hook?xb:s;let l=o;if(r.ssrPath){const[m,y=r.ssrSearch??""]=r.ssrPath.split("?");m&&(r.ssrSearch=y,r.ssrPath=m)}r.hrefs=r.hrefs??r.hook?.hrefs,r.searchHook=r.searchHook??r.hook?.searchHook;let p=j.useRef(o),g=p.current,f=g;for(let m in o){const y=m==="base"?o[m]+(r[m]??""):r[m]??o[m];y!==f[m]&&(g===f&&(p.current=f={...f}),f[m]=y),(y!==o[m]||y!==l[m])&&(l=f)}return j.createElement(Sb.Provider,{value:l},t)},xa=j.forwardRef((t,r)=>{const s=Ec(),[o,l]=Xp(s),{to:p="",href:g=p,onClick:f,asChild:m,children:y,className:u,replace:b,state:v,transition:E,...R}=t;return R.onClick=Gp(T=>{T.ctrlKey||T.metaKey||T.altKey||T.shiftKey||T.button!==0||(f?.(T),T.defaultPrevented||(T.preventDefault(),l(g,t)))}),R.href=s.hrefs(g[0]==="~"?g.slice(1):s.base+g,s),u!==void 0&&(R.className=u?.call?u(o===g):u),r&&(R.ref=r),m&&j.isValidElement(y)?j.cloneElement(y,R):j.createElement("a",R,y)}),vx=t=>{const{to:r,href:s=r}=t,o=Ec(),[,l]=Xp(o),p=Gp(()=>l(r||s,t)),{ssrContext:g}=o;return vb(()=>{p()},[]),g&&(g.redirectTo=r),null},Ab=`To use an existing Clerk app, run:
npx clerk@latest link
npx clerk@latest env pull

For production keys, run:
npx clerk@latest env pull --instance prod`,Db="Or copy keys from https://dashboard.clerk.com/~/api-keys into your .env file.",ty=`To create a new Clerk app, run:
npx clerk@latest init

'npx clerk@latest init' does not need a Clerk account and writes temporary dev keys.

${Ab}

${Db}`,Ex=`${Ab}

${Db}`,wx=Object.freeze({InvalidProxyUrlErrorMessage:"The proxyUrl passed to Clerk is invalid. The expected value for proxyUrl is an absolute URL or a relative path with a leading '/'. (key={{url}})",InvalidPublishableKeyErrorMessage:`The publishableKey passed to Clerk is invalid (key={{key}}, expected format: pk_test_... or pk_live_...).

${ty}`,MissingPublishableKeyErrorMessage:`Clerk keys are missing from your environment.

${ty}`,MissingSecretKeyErrorMessage:`Missing secretKey.

${Ex}`,MissingClerkProvider:"{{source}} can only be used within the <ClerkProvider /> component. Learn more: https://clerk.com/docs/components/clerk-provider"});function Nb({packageName:t,customMessages:r}){let s=t;function o(p,g){if(!g)return`${s}: ${p}`;let f=p;const m=p.matchAll(/{{([a-zA-Z0-9-_]+)}}/g);for(const y of m){const u=(g[y[1]]||"").toString();f=f.replace(`{{${y[1]}}}`,u)}return`${s}: ${f}`}const l={...wx,...r};return{setPackageName({packageName:p}){return typeof p=="string"&&(s=p),this},setMessages({customMessages:p}){return Object.assign(l,p||{}),this},throwInvalidPublishableKeyError(p){throw new Error(o(l.InvalidPublishableKeyErrorMessage,p))},throwInvalidProxyUrl(p){throw new Error(o(l.InvalidProxyUrlErrorMessage,p))},throwMissingPublishableKeyError(){throw new Error(o(l.MissingPublishableKeyErrorMessage))},throwMissingSecretKeyError(){throw new Error(o(l.MissingSecretKeyErrorMessage))},throwMissingClerkProviderError(p){throw new Error(o(l.MissingClerkProvider,p))},throw(p){throw new Error(o(p))}}}const xx=()=>{try{return!1}catch{}return!1},Sx=()=>{try{return!1}catch{}return!1},Tx=()=>{try{return!0}catch{}return!1};var ay=Object.prototype.hasOwnProperty;function ny(t,r,s){for(s of t.keys())if(xi(s,r))return s}function xi(t,r){var s,o,l;if(t===r)return!0;if(t&&r&&(s=t.constructor)===r.constructor){if(s===Date)return t.getTime()===r.getTime();if(s===RegExp)return t.toString()===r.toString();if(s===Array){if((o=t.length)===r.length)for(;o--&&xi(t[o],r[o]););return o===-1}if(s===Set){if(t.size!==r.size)return!1;for(o of t)if(l=o,l&&typeof l=="object"&&(l=ny(r,l),!l)||!r.has(l))return!1;return!0}if(s===Map){if(t.size!==r.size)return!1;for(o of t)if(l=o[0],l&&typeof l=="object"&&(l=ny(r,l),!l)||!xi(o[1],r.get(l)))return!1;return!0}if(s===ArrayBuffer)t=new Uint8Array(t),r=new Uint8Array(r);else if(s===DataView){if((o=t.byteLength)===r.byteLength)for(;o--&&t.getInt8(o)===r.getInt8(o););return o===-1}if(ArrayBuffer.isView(t)){if((o=t.byteLength)===r.byteLength)for(;o--&&t[o]===r[o];);return o===-1}if(!s||typeof t=="object"){o=0;for(s in t)if(ay.call(t,s)&&++o&&!ay.call(r,s)||!(s in r)||!xi(t[s],r[s]))return!1;return Object.keys(r).length===o}}return t!==t&&r!==r}function Ax(t,r){if(!t)throw typeof r=="string"?new Error(r):new Error(`${r.displayName} not found`)}const uo=(t,r)=>{const{assertCtxFn:s=Ax}={},o=ne.createContext(void 0);return o.displayName=t,[o,()=>{const g=ne.useContext(o);return s(g,`${t} not found`),g.value},()=>{const g=ne.useContext(o);return g?g.value:{}}]},[Dx,Nx]=uo("ClerkInstanceContext");uo("InitialStateContext");ne.createContext({});uo("CheckoutContext");function Cx(t){if(!ne.useContext(Dx)){if(typeof t=="function"){t();return}throw new Error(`${t} can only be used within the <ClerkProvider /> component.

Possible fixes:
1. Ensure that the <ClerkProvider /> is correctly wrapping your application where this component is used.
2. Check for multiple versions of the \`@clerk/shared\` package in your project. Use a tool like \`npm ls @clerk/shared\` to identify multiple versions, and update your dependencies to only rely on one.

Learn more: https://clerk.com/docs/components/clerk-provider`.trim())}}function Rx(t){const r=function(){};let s;return s=new Proxy(r,{get(o,l){if(l!=="then")return l==="toString"?()=>`[${t}]`:l===Symbol.toPrimitive?()=>0:s},apply(){return s},construct(){return s},has(){return!1},set(){return!1}}),s}Rx("ClerkMockQueryClient");typeof window<"u"?ne.useLayoutEffect:ne.useEffect;const ry=xi,_x=t=>{const r=j.useRef(t);return j.useEffect(()=>{r.current=t},[t]),r.current},en=(t,r,s)=>{const o=!!s,l=j.useRef(s);j.useEffect(()=>{l.current=s},[s]),j.useEffect(()=>{if(!o||!t)return()=>{};const p=(...g)=>{l.current&&l.current(...g)};return t.on(r,p),()=>{t.off(r,p)}},[o,r,t,l])},Cb=ne.createContext(null);Cb.displayName="ElementsContext";const Ix=(t,r)=>{if(!t)throw new Error(`Could not find Elements context; You need to wrap the part of your app that ${r} in an <Elements> provider.`);return t},dc=t=>t!==null&&typeof t=="object",Lx=(t,r,s)=>dc(t)?Object.keys(t).reduce((o,l)=>{const p=!dc(r)||!Rb(t[l],r[l]);return s.includes(l)?(p&&console.warn(`Unsupported prop change: options.${l} is not a mutable property.`),o):p?{...o||{},[l]:t[l]}:o},null):null,sy="[object Object]",Rb=(t,r)=>{if(!dc(t)||!dc(r))return t===r;const s=Array.isArray(t);if(s!==Array.isArray(r))return!1;const o=Object.prototype.toString.call(t)===sy;if(o!==(Object.prototype.toString.call(r)===sy))return!1;if(!o&&!s)return t===r;const l=Object.keys(t),p=Object.keys(r);if(l.length!==p.length)return!1;const g={};for(let b=0;b<l.length;b+=1)g[l[b]]=!0;for(let b=0;b<p.length;b+=1)g[p[b]]=!0;const f=Object.keys(g);if(f.length!==l.length)return!1;const m=t,y=r,u=b=>Rb(m[b],y[b]);return f.every(u)},oy=t=>Ix(ne.useContext(Cb),t),kx=t=>t.charAt(0).toUpperCase()+t.slice(1),Px=(t,r)=>{const s=`${kx(t)}Element`,p=r?g=>{oy(`mounts <${s}>`);const{id:f,className:m}=g;return ne.createElement("div",{id:f,className:m})}:({id:g,className:f,fallback:m,options:y={},onBlur:u,onFocus:b,onReady:v,onChange:E,onEscape:R,onClick:T,onLoadError:S,onLoaderStart:A,onNetworksChange:I,onConfirm:L,onCancel:C,onShippingAddressChange:x,onShippingRateChange:O})=>{const N=oy(`mounts <${s}>`),k="elements"in N?N.elements:null,[P,te]=ne.useState(null),X=ne.useRef(null),ae=ne.useRef(null),[de,ve]=j.useState(!1);en(P,"blur",u),en(P,"focus",b),en(P,"escape",R),en(P,"click",T),en(P,"loaderror",S),en(P,"loaderstart",A),en(P,"networkschange",I),en(P,"confirm",L),en(P,"cancel",C),en(P,"shippingaddresschange",x),en(P,"shippingratechange",O),en(P,"change",E);let se;v&&(se=()=>{ve(!0),v(P)}),en(P,"ready",se),ne.useLayoutEffect(()=>{if(X.current===null&&ae.current!==null&&k){let K=null;k&&(K=k.create(t,y)),X.current=K,te(K),K&&K.mount(ae.current)}},[k,y]);const F=_x(y);return ne.useEffect(()=>{if(!X.current)return;const K=Lx(y,F,["paymentRequest"]);K&&"update"in X.current&&X.current.update(K)},[y,F]),ne.useLayoutEffect(()=>()=>{if(X.current&&typeof X.current.destroy=="function")try{X.current.destroy(),X.current=null}catch{}},[]),ne.createElement(ne.Fragment,null,!de&&m,ne.createElement("div",{id:g,style:{height:de?"unset":"0px",visibility:de?"visible":"hidden"},className:f,ref:ae}))};return p.displayName=s,p.__elementType=t,p};Px("payment",typeof window>"u");uo("PaymentElementContext");uo("StripeUtilsContext");const[TD,,Ox]=uo("PortalProvider"),jx=()=>{const t=Ox();return t&&"getContainer"in t&&t.getContainer?t.getContainer:()=>null},Wp=Nb({packageName:"@clerk/react"});function qx(t){Wp.setMessages(t).setPackageName(t)}const Mx=Nx,$x=t=>{Cx(()=>{Wp.throwMissingClerkProviderError({source:t})})};var wc=hb();const Fx=Oi(wc),Ux=bc({__proto__:null,default:Fx},[wc]),Oa=t=>{xx()&&console.error(`Clerk: ${t}`)},iy=(t,...r)=>{const s={...t};for(const o of r)delete s[o];return s},Bx=t=>`You've passed multiple children components to <${t}/>. You can only pass a single child component or text.`,zx="<UserProfile.Page /> component needs to be a direct child of `<UserProfile />` or `<UserButton />`.",Yx="<UserProfile.Link /> component needs to be a direct child of `<UserProfile />` or `<UserButton />`.",Hx="<OrganizationProfile.Page /> component needs to be a direct child of `<OrganizationProfile />` or `<OrganizationSwitcher />`.",Vx="<OrganizationProfile.Link /> component needs to be a direct child of `<OrganizationProfile />` or `<OrganizationSwitcher />`.",Gx=t=>`<${t} /> can only accept <${t}.Page /> and <${t}.Link /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component.`,Xx=t=>`Missing props. <${t}.Page /> component requires the following props: url, label, labelIcon, alongside with children to be rendered inside the page.`,Wx=t=>`Missing props. <${t}.Link /> component requires the following props: url, label and labelIcon.`,Kx="<UserButton /> can only accept <UserButton.UserProfilePage />, <UserButton.UserProfileLink /> and <UserButton.MenuItems /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component.",Zx="<UserButton.MenuItems /> component can only accept <UserButton.Action /> and <UserButton.Link /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component.",Qx="<UserButton.MenuItems /> component needs to be a direct child of `<UserButton />`.",Jx="<UserButton.Action /> component needs to be a direct child of `<UserButton.MenuItems />`.",e1="<UserButton.Link /> component needs to be a direct child of `<UserButton.MenuItems />`.",t1="Missing props. <UserButton.Link /> component requires the following props: href, label and labelIcon.",a1="Missing props. <UserButton.Action /> component requires the following props: label.",ji=t=>r=>{try{return ne.Children.only(t)}catch{const s=ne.Children.toArray(t);return s.length===1&&ne.isValidElement(s[0])?s[0]:Wp.throw(Bx(r))}},qi=(t,r)=>(t||(t=r),typeof t=="string"&&(t=ne.createElement("button",null,t)),t),Mi=t=>(...r)=>{if(t&&typeof t=="function")return t(...r)},Si=t=>{const[r,s]=j.useState(new Map),o=j.useRef(r),l=j.useRef(new Map),p=j.useRef(new Map);o.current=r,l.current=new Map(t.map(f=>[f.id,f.component]));const g=new Set(t.map(f=>f.id));return p.current.forEach((f,m)=>{g.has(m)||p.current.delete(m)}),t.map(f=>{const m=f.id,y=p.current.get(m);if(y)return y;const u=()=>{const v=o.current.get(m),E=l.current.get(m);return v?wc.createPortal(E,v):null},b={id:f.id,mount:v=>s(E=>new Map(E).set(m,v)),unmount:()=>s(v=>{const E=new Map(v);return E.set(m,null),E}),portal:u};return p.current.set(m,b),b})},ka=(t,r)=>!!t&&ne.isValidElement(t)&&t?.type===r,_b=(t,r)=>kb({children:t,reorderItemsLabels:["account","security","billing","apiKeys"],LinkComponent:Fi,PageComponent:$i,MenuItemsComponent:Sc,componentName:"UserProfile"},r),Ib=(t,r)=>kb({children:t,reorderItemsLabels:["general","members","billing","apiKeys"],LinkComponent:Ac,PageComponent:Tc,componentName:"OrganizationProfile"},r),Lb=t=>{const r=[],s=[Ac,Tc,Sc,$i,Fi];return ne.Children.forEach(t,o=>{s.some(l=>ka(o,l))||r.push(o)}),r},kb=(t,r)=>{const{children:s,LinkComponent:o,PageComponent:l,MenuItemsComponent:p,reorderItemsLabels:g,componentName:f}=t,{allowForAnyChildren:m=!1}=r||{},y=[],u=new Map;ne.Children.forEach(s,L=>{if(!ka(L,l)&&!ka(L,o)&&!ka(L,p)){L&&!m&&Oa(Gx(f));return}const{props:C}=L,{children:x,label:O,url:N,labelIcon:k}=C,P=L.key;if(ka(L,l))if(cy(C,g))y.push({label:O});else if(Mu(C))y.push({label:O,labelIcon:k,children:x,url:N,portalId:ly("page",C,P,u)});else{Oa(Xx(f));return}if(ka(L,o))if($u(C))y.push({label:O,labelIcon:k,url:N,portalId:ly("link",C,P,u)});else{Oa(Wx(f));return}});const b=[],v=[],E=[];y.forEach((L,C)=>{if(Mu(L)){b.push({component:L.children,id:L.portalId||C}),v.push({component:L.labelIcon,id:L.portalId||C});return}$u(L)&&E.push({component:L.labelIcon,id:L.portalId||C})});const R=Si(b),T=Si(v),S=Si(E),A=[],I=[];return y.forEach((L,C)=>{if(cy(L,g)){A.push({label:L.label});return}if(Mu(L)){const{portal:x,mount:O,unmount:N}=R.find(X=>X.id===(L.portalId||C)),{portal:k,mount:P,unmount:te}=T.find(X=>X.id===(L.portalId||C));A.push({label:L.label,url:L.url,mount:O,unmount:N,mountIcon:P,unmountIcon:te}),I.push({key:`content:${L.portalId||C}`,portal:x}),I.push({key:`label:${L.portalId||C}`,portal:k});return}if($u(L)){const{portal:x,mount:O,unmount:N}=S.find(k=>k.id===(L.portalId||C));A.push({label:L.label,url:L.url,mountIcon:O,unmountIcon:N}),I.push({key:`label:${L.portalId||C}`,portal:x});return}}),{customPages:A,customPagesPortals:I}},ly=(t,r,s,o)=>{if(s!=null)return`${t}:key:${s}`;const l=`${t}:${r.label}:${r.url}`,p=o.get(l)??0;return o.set(l,p+1),`${l}:${p}`},cy=(t,r)=>{const{children:s,label:o,url:l,labelIcon:p}=t;return!s&&!l&&!p&&r.some(g=>g===o)},Mu=t=>{const{children:r,label:s,url:o,labelIcon:l}=t;return!!r&&!!o&&!!l&&!!s},$u=t=>{const{children:r,label:s,url:o,labelIcon:l}=t;return!r&&!!o&&!!l&&!!s},n1=(t,r)=>r1({children:t,reorderItemsLabels:["manageAccount","signOut"],MenuItemsComponent:Sc,MenuActionComponent:Ob,MenuLinkComponent:jb,UserProfileLinkComponent:Fi,UserProfilePageComponent:$i,allowForAnyChildren:r?.allowForAnyChildren??!1}),r1=({children:t,MenuItemsComponent:r,MenuActionComponent:s,MenuLinkComponent:o,UserProfileLinkComponent:l,UserProfilePageComponent:p,reorderItemsLabels:g,allowForAnyChildren:f=!1})=>{const m=[],y=[],u=[],b=new Map;ne.Children.forEach(t,S=>{if(!ka(S,r)&&!ka(S,l)&&!ka(S,p)){S&&!f&&Oa(Kx);return}if(ka(S,l)||ka(S,p))return;const{props:A}=S;ne.Children.forEach(A.children,I=>{if(!ka(I,s)&&!ka(I,o)){I&&Oa(Zx);return}const{props:L}=I,C=I.key,{label:x,labelIcon:O,href:N,onClick:k,open:P}=L;if(ka(I,s))if(dy(L,g))m.push({label:x});else if(Uu(L)){const te={label:x,labelIcon:O};if(k!==void 0)m.push({...te,onClick:k,portalId:Fu("action",L,C,b)});else if(P!==void 0)m.push({...te,open:P.startsWith("/")?P:`/${P}`,portalId:Fu("action",L,C,b)});else{Oa("Custom menu item must have either onClick or open property");return}}else{Oa(a1);return}if(ka(I,o))if(Bu(L))m.push({label:x,labelIcon:O,href:N,portalId:Fu("link",L,C,b)});else{Oa(t1);return}})});const v=[],E=[];m.forEach((S,A)=>{Uu(S)&&v.push({component:S.labelIcon,id:S.portalId||A}),Bu(S)&&E.push({component:S.labelIcon,id:S.portalId||A})});const R=Si(v),T=Si(E);return m.forEach((S,A)=>{if(dy(S,g)&&y.push({label:S.label}),Uu(S)){const{portal:I,mount:L,unmount:C}=R.find(O=>O.id===(S.portalId||A)),x={label:S.label,mountIcon:L,unmountIcon:C};"onClick"in S?x.onClick=S.onClick:"open"in S&&(x.open=S.open),y.push(x),u.push({key:`icon:${S.portalId||A}`,portal:I})}if(Bu(S)){const{portal:I,mount:L,unmount:C}=T.find(x=>x.id===(S.portalId||A));y.push({label:S.label,href:S.href,mountIcon:L,unmountIcon:C}),u.push({key:`icon:${S.portalId||A}`,portal:I})}}),{customMenuItems:y,customMenuItemsPortals:u}},Fu=(t,r,s,o)=>{if(s!=null)return`${t}:key:${s}`;const l=r.href||r.open||"",p=`${t}:${r.label}:${l}`,g=o.get(p)??0;return o.set(p,g+1),`${p}:${g}`},dy=(t,r)=>{const{children:s,label:o,onClick:l,labelIcon:p}=t;return!s&&!l&&!p&&r.some(g=>g===o)},Uu=t=>{const{label:r,labelIcon:s,onClick:o,open:l}=t;return!!s&&!!r&&(typeof o=="function"||typeof l=="string")},Bu=t=>{const{label:r,href:s,labelIcon:o}=t;return!!s&&!!o&&!!r},s1=t=>{const r=t?.isReady;return s=>new Promise((o,l)=>{const{root:p=document?.body,selector:g,timeout:f=0}=s;if(!p){l(new Error("No root element provided"));return}let m=p;if(g&&(m=p?.querySelector(g)),r(m,g)){o();return}const y=new MutationObserver(u=>{for(const b of u)if(!m&&g&&(m=p?.querySelector(g)),(t.childList&&b.type==="childList"||t.attributes&&b.type==="attributes")&&r(m,g)){y.disconnect(),o();return}});y.observe(p,t),f>0&&setTimeout(()=>{y.disconnect(),l(new Error(`Timeout waiting for ${g}`))},f)})},o1=s1({childList:!0,subtree:!0,isReady:(t,r)=>!!t?.childElementCount&&t?.matches?.(r)&&t.childElementCount>0});function ua(t,r){const s=j.useRef(),[o,l]=j.useState("rendering");return j.useEffect(()=>{if(!t)throw new Error("Clerk: no component name provided, unable to detect mount.");if(typeof window<"u"&&!s.current){const p=`[data-clerk-component="${t}"]`,g=r?.selector;s.current=o1({selector:g?p+g:p}).then(()=>{l("rendered")}).catch(()=>{l("error")})}},[t,r?.selector]),o}const Zl=t=>"mount"in t,uy=t=>"open"in t,py=t=>t?.map(({mountIcon:r,unmountIcon:s,...o})=>o);var Zt=class extends ne.PureComponent{constructor(...t){super(...t),this.rootRef=ne.createRef()}componentDidUpdate(t){if(!Zl(t)||!Zl(this.props))return;const r=iy(t.props||{},"customPages","customMenuItems","children"),s=iy(this.props.props||{},"customPages","customMenuItems","children"),o=t.props?.customPages?.length!==this.props.props?.customPages?.length,l=t.props?.customMenuItems?.length!==this.props.props?.customMenuItems?.length,p=py(t.props?.customMenuItems),g=py(this.props.props?.customMenuItems);(!ry(r,s)||!ry(p,g)||o||l)&&this.rootRef.current&&this.props.updateProps({node:this.rootRef.current,props:this.props.props})}componentDidMount(){this.rootRef.current&&(Zl(this.props)&&this.props.mount(this.rootRef.current,this.props.props),uy(this.props)&&this.props.open(this.props.props))}componentWillUnmount(){this.rootRef.current&&(Zl(this.props)&&this.props.unmount(this.rootRef.current),uy(this.props)&&this.props.close())}render(){const{hideRootHtmlElement:t=!1}=this.props,r={ref:this.rootRef,...this.props.rootProps,...this.props.component&&{"data-clerk-component":this.props.component}};return ne.createElement(ne.Fragment,null,!t&&ne.createElement("div",r),this.props.children)}};const dt=(t,r)=>{const s=(typeof r=="string"?r:r?.component)||t.displayName||t.name||"Component";t.displayName=s;const o=typeof r=="string"?void 0:r,l=p=>{$x(s||"withClerk");const g=Mx(),f=jx();return!g.loaded&&!o?.renderWhileLoading?null:ne.createElement(t,{getContainer:f,...p,component:s,clerk:g})};return l.displayName=`withClerk(${s})`,l},xc=t=>ne.createElement(ne.Fragment,null,t?.customPagesPortals?.map(({key:r,portal:s})=>j.createElement(s,{key:r})),t?.customMenuItemsPortals?.map(({key:r,portal:s})=>j.createElement(s,{key:r})));dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,l&&s,t.loaded&&ne.createElement(Zt,{component:r,mount:t.mountSignIn,unmount:t.unmountSignIn,updateProps:t.__internal_updateProps,props:o,rootProps:p}))},{component:"SignIn",renderWhileLoading:!0});dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,l&&s,t.loaded&&ne.createElement(Zt,{component:r,mount:t.mountSignUp,unmount:t.unmountSignUp,updateProps:t.__internal_updateProps,props:o,rootProps:p}))},{component:"SignUp",renderWhileLoading:!0});function $i({children:t}){return Oa(zx),ne.createElement(ne.Fragment,null,t)}function Fi({children:t}){return Oa(Yx),ne.createElement(ne.Fragment,null,t)}const i1=dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}},{customPages:g,customPagesPortals:f}=_b(o.children);return ne.createElement(ne.Fragment,null,l&&s,ne.createElement(Zt,{component:r,mount:t.mountUserProfile,unmount:t.unmountUserProfile,updateProps:t.__internal_updateProps,props:{...o,customPages:g},rootProps:p},ne.createElement(xc,{customPagesPortals:f})))},{component:"UserProfile",renderWhileLoading:!0});Object.assign(i1,{Page:$i,Link:Fi});const Pb=j.createContext({mount:()=>{},unmount:()=>{},updateProps:()=>{}}),l1=dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}},{customPages:g,customPagesPortals:f}=_b(o.children,{allowForAnyChildren:!!o.__experimental_asProvider}),m={...o.userProfileProps,customPages:g},{customMenuItems:y,customMenuItemsPortals:u}=n1(o.children,{allowForAnyChildren:!!o.__experimental_asProvider}),b=Lb(o.children),v={mount:t.mountUserButton,unmount:t.unmountUserButton,updateProps:t.__internal_updateProps,props:{...o,userProfileProps:m,customMenuItems:y}},E={customPagesPortals:f,customMenuItemsPortals:u};return ne.createElement(Pb.Provider,{value:v},l&&s,t.loaded&&ne.createElement(Zt,{component:r,...v,hideRootHtmlElement:!!o.__experimental_asProvider,rootProps:p},o.__experimental_asProvider?b:null,ne.createElement(xc,E)))},{component:"UserButton",renderWhileLoading:!0});function Sc({children:t}){return Oa(Qx),ne.createElement(ne.Fragment,null,t)}function Ob({children:t}){return Oa(Jx),ne.createElement(ne.Fragment,null,t)}function jb({children:t}){return Oa(e1),ne.createElement(ne.Fragment,null,t)}function c1(t){const r=j.useContext(Pb),s={...r,props:{...r.props,...t}};return ne.createElement(Zt,s)}Object.assign(l1,{UserProfilePage:$i,UserProfileLink:Fi,MenuItems:Sc,Action:Ob,Link:jb,__experimental_Outlet:c1});function Tc({children:t}){return Oa(Hx),ne.createElement(ne.Fragment,null,t)}function Ac({children:t}){return Oa(Vx),ne.createElement(ne.Fragment,null,t)}const d1=dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}},{customPages:g,customPagesPortals:f}=Ib(o.children);return ne.createElement(ne.Fragment,null,l&&s,t.loaded&&ne.createElement(Zt,{component:r,mount:t.mountOrganizationProfile,unmount:t.unmountOrganizationProfile,updateProps:t.__internal_updateProps,props:{...o,customPages:g},rootProps:p},ne.createElement(xc,{customPagesPortals:f})))},{component:"OrganizationProfile",renderWhileLoading:!0});Object.assign(d1,{Page:Tc,Link:Ac});dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,l&&s,t.loaded&&ne.createElement(Zt,{component:r,mount:t.mountCreateOrganization,unmount:t.unmountCreateOrganization,updateProps:t.__internal_updateProps,props:o,rootProps:p}))},{component:"CreateOrganization",renderWhileLoading:!0});const qb=j.createContext({mount:()=>{},unmount:()=>{},updateProps:()=>{}}),u1=dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}},{customPages:g,customPagesPortals:f}=Ib(o.children,{allowForAnyChildren:!!o.__experimental_asProvider}),m={...o.organizationProfileProps,customPages:g},y=Lb(o.children),u={mount:t.mountOrganizationSwitcher,unmount:t.unmountOrganizationSwitcher,updateProps:t.__internal_updateProps,props:{...o,organizationProfileProps:m},rootProps:p,component:r};return t.__experimental_prefetchOrganizationSwitcher(),ne.createElement(qb.Provider,{value:u},ne.createElement(ne.Fragment,null,l&&s,t.loaded&&ne.createElement(Zt,{...u,hideRootHtmlElement:!!o.__experimental_asProvider},o.__experimental_asProvider?y:null,ne.createElement(xc,{customPagesPortals:f}))))},{component:"OrganizationSwitcher",renderWhileLoading:!0});function p1(t){const r=j.useContext(qb),s={...r,props:{...r.props,...t}};return ne.createElement(Zt,s)}Object.assign(u1,{OrganizationProfilePage:Tc,OrganizationProfileLink:Ac,__experimental_Outlet:p1});dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,l&&s,t.loaded&&ne.createElement(Zt,{component:r,mount:t.mountOrganizationList,unmount:t.unmountOrganizationList,updateProps:t.__internal_updateProps,props:o,rootProps:p}))},{component:"OrganizationList",renderWhileLoading:!0});dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,l&&s,t.loaded&&ne.createElement(Zt,{component:r,open:t.openGoogleOneTap,close:t.closeGoogleOneTap,updateProps:t.__internal_updateProps,props:o,rootProps:p}))},{component:"GoogleOneTap",renderWhileLoading:!0});dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,l&&s,t.loaded&&ne.createElement(Zt,{component:r,mount:t.mountWaitlist,unmount:t.unmountWaitlist,updateProps:t.__internal_updateProps,props:o,rootProps:p}))},{component:"Waitlist",renderWhileLoading:!0});dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r,{selector:'[data-component-status="ready"]'})==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,l&&s,t.loaded&&ne.createElement(Zt,{component:r,mount:t.mountPricingTable,unmount:t.unmountPricingTable,updateProps:t.__internal_updateProps,props:o,rootProps:p}))},{component:"PricingTable",renderWhileLoading:!0});dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,l&&s,t.loaded&&ne.createElement(Zt,{component:r,mount:t.mountAPIKeys,unmount:t.unmountAPIKeys,updateProps:t.__internal_updateProps,props:o,rootProps:p}))},{component:"ApiKeys",renderWhileLoading:!0});dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,l&&s,t.loaded&&ne.createElement(Zt,{component:r,mount:t.__internal_mountOAuthConsent,unmount:t.__internal_unmountOAuthConsent,updateProps:t.__internal_updateProps,props:o,rootProps:p}))},{component:"OAuthConsent",renderWhileLoading:!0});dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,l&&s,t.loaded&&ne.createElement(Zt,{component:r,mount:t.__internal_mountOAuthDeviceVerification,unmount:t.__internal_unmountOAuthDeviceVerification,updateProps:g=>{t.__internal_updateProps(g)},props:o,rootProps:p}))},{component:"OAuthDeviceVerification",renderWhileLoading:!0});dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,l&&s,t.loaded&&ne.createElement(Zt,{component:r,mount:t.mountUserAvatar,unmount:t.unmountUserAvatar,updateProps:t.__internal_updateProps,props:o,rootProps:p}))},{component:"UserAvatar",renderWhileLoading:!0});dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,l&&s,t.loaded&&ne.createElement(Zt,{component:r,mount:t.mountTaskChooseOrganization,unmount:t.unmountTaskChooseOrganization,updateProps:t.__internal_updateProps,props:o,rootProps:p}))},{component:"TaskChooseOrganization",renderWhileLoading:!0});dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,l&&s,t.loaded&&ne.createElement(Zt,{component:r,mount:t.mountTaskResetPassword,unmount:t.unmountTaskResetPassword,updateProps:t.__internal_updateProps,props:o,rootProps:p}))},{component:"TaskResetPassword",renderWhileLoading:!0});dt(({clerk:t,component:r,fallback:s,...o})=>{const l=ua(r)==="rendering"||!t.loaded,p={...l&&s&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,l&&s,t.loaded&&ne.createElement(Zt,{component:r,mount:t.mountTaskSetupMFA,unmount:t.unmountTaskSetupMFA,updateProps:t.__internal_updateProps,props:o,rootProps:p}))},{component:"TaskSetupMFA",renderWhileLoading:!0});const f1=Nb({packageName:"@clerk/shared"});function h1(t){f1.setPackageName({packageName:t})}const fy=new Set,Dc=(t,r,s)=>{const o=Sx()||Tx(),l=t;fy.has(l)||o||(fy.add(l),console.warn(`Clerk - DEPRECATION WARNING: "${t}" is deprecated and will be removed in the next major release.
${r}`))};function g1(t){const r=t.match(/^(\d+)\.(\d+)\.(\d+)/);if(!r)return null;const[,s,o,l]=r;return{major:parseInt(s,10),minor:parseInt(o,10),patch:parseInt(l,10)}}function m1(t,r){const{major:s,minor:o,patch:l}=t;return r.some(([p,g,f,m])=>s!==p?!1:f===-1?o>g||o===g&&l>=m:o===f&&l>=m)}function y1(t,r){const s=g1(t);return s?m1(s,r):!1}dt(({clerk:t,...r})=>{const{client:s,session:o}=t,l=(s.signedInSessions?.length??0)>0;return ne.useEffect(()=>{o===null&&l?t.redirectToAfterSignOut():t.redirectToSignIn(r)},[]),null},"RedirectToSignIn");dt(({clerk:t,...r})=>(ne.useEffect(()=>{t.redirectToSignUp(r)},[]),null),"RedirectToSignUp");dt(({clerk:t,...r})=>(ne.useEffect(()=>{t.redirectToTasks(r)},[]),null),"RedirectToTasks");dt(({clerk:t})=>(ne.useEffect(()=>{Dc("RedirectToUserProfile","Use the `redirectToUserProfile()` method instead."),t.redirectToUserProfile()},[]),null),"RedirectToUserProfile");dt(({clerk:t})=>(ne.useEffect(()=>{Dc("RedirectToOrganizationProfile","Use the `redirectToOrganizationProfile()` method instead."),t.redirectToOrganizationProfile()},[]),null),"RedirectToOrganizationProfile");dt(({clerk:t})=>(ne.useEffect(()=>{Dc("RedirectToCreateOrganization","Use the `redirectToCreateOrganization()` method instead."),t.redirectToCreateOrganization()},[]),null),"RedirectToCreateOrganization");dt(({clerk:t,...r})=>(ne.useEffect(()=>{t.handleRedirectCallback(r)},[]),null),"AuthenticateWithRedirectCallback");typeof globalThis.__BUILD_DISABLE_RHC__>"u"&&(globalThis.__BUILD_DISABLE_RHC__=!1);function b1(){try{return y1(ne.version,[[18,0,-1,0],[19,0,0,3],[19,1,1,4],[19,2,2,3],[19,3,3,0]])}catch{return!1}}b1();typeof window<"u"&&!window.global&&(window.global=typeof global>"u"?window:global);if(globalThis.__clerkSharedModules){const t=globalThis.__clerkSharedModules.react?.version;t&&t!==j.version&&console.warn(`[@clerk/ui/register] React version mismatch detected. Already registered: ${t}, current import: ${j.version}. This may cause issues with the shared @clerk/ui variant.`)}else globalThis.__clerkSharedModules={react:gb,"react-dom":Ux,"react-dom/client":JE,"react/jsx-runtime":HE};dt(({clerk:t,children:r,...s})=>{const{appearance:o,getContainer:l,component:p,...g}=s;r=qi(r,"Invite members");const f=ji(r)("InviteMembersButton"),m=()=>t.openInviteMembers({appearance:o,getContainer:l}),u={...g,onClick:async b=>(f&&typeof f=="object"&&"props"in f&&await Mi(f.props.onClick)(b),m())};return ne.cloneElement(f,u)},{component:"InviteMembersButton",renderWhileLoading:!0});dt(({clerk:t,children:r,...s})=>{const{appearance:o,getContainer:l,component:p,signUpFallbackRedirectUrl:g,forceRedirectUrl:f,fallbackRedirectUrl:m,signUpForceRedirectUrl:y,mode:u,initialValues:b,withSignUp:v,oauthFlow:E,...R}=s;r=qi(r,"Sign in");const T=ji(r)("SignInButton"),S=()=>{const L={forceRedirectUrl:f,fallbackRedirectUrl:m,signUpFallbackRedirectUrl:g,signUpForceRedirectUrl:y,initialValues:b,withSignUp:v,oauthFlow:E};return u==="modal"?t.openSignIn({...L,appearance:o,getContainer:l}):t.redirectToSignIn({...L,signInFallbackRedirectUrl:m,signInForceRedirectUrl:f})},I={...R,onClick:async L=>(T&&typeof T=="object"&&"props"in T&&await Mi(T.props.onClick)(L),S())};return ne.cloneElement(T,I)},{component:"SignInButton",renderWhileLoading:!0});dt(({clerk:t,children:r,...s})=>{const{redirectUrl:o,getContainer:l,component:p,...g}=s;r=qi(r,"Sign in with Metamask");const f=ji(r)("SignInWithMetamaskButton"),m=async()=>{async function b(){await t.authenticateWithMetamask({redirectUrl:o||void 0})}b()},u={...g,onClick:async b=>(await Mi(f.props.onClick)(b),m())};return ne.cloneElement(f,u)},{component:"SignInWithMetamask",renderWhileLoading:!0});dt(({clerk:t,children:r,...s})=>{const{redirectUrl:o="/",sessionId:l,signOutOptions:p,getContainer:g,component:f,...m}=s;p&&Dc("SignOutButton `signOutOptions`","Use the `redirectUrl` and `sessionId` props directly instead."),r=qi(r,"Sign out");const y=ji(r)("SignOutButton"),u=()=>t.signOut({redirectUrl:o,...l!==void 0&&{sessionId:l},...p}),v={...m,onClick:async E=>(await Mi(y.props.onClick)(E),u())};return ne.cloneElement(y,v)},{component:"SignOutButton",renderWhileLoading:!0});dt(({clerk:t,children:r,...s})=>{const{appearance:o,unsafeMetadata:l,getContainer:p,component:g,fallbackRedirectUrl:f,forceRedirectUrl:m,signInFallbackRedirectUrl:y,signInForceRedirectUrl:u,mode:b,initialValues:v,oauthFlow:E,...R}=s;r=qi(r,"Sign up");const T=ji(r)("SignUpButton"),S=()=>{const L={fallbackRedirectUrl:f,forceRedirectUrl:m,signInFallbackRedirectUrl:y,signInForceRedirectUrl:u,initialValues:v,oauthFlow:E};return b==="modal"?t.openSignUp({...L,appearance:o,unsafeMetadata:l,getContainer:p}):t.redirectToSignUp({...L,signUpFallbackRedirectUrl:f,signUpForceRedirectUrl:m})},I={...R,onClick:async L=>(T&&typeof T=="object"&&"props"in T&&await Mi(T.props.onClick)(L),S())};return ne.cloneElement(T,I)},{component:"SignUpButton",renderWhileLoading:!0});qx({packageName:"@clerk/react"});h1("@clerk/react");var zu={exports:{}};const po=t=>({...t,__type:"prebuilt_appearance"}),v1=Object.freeze(Object.defineProperty({__proto__:null,experimental_createTheme:po},Symbol.toStringTag,{value:"Module"})),E1=fb(v1),Mb=po({name:"dark",variables:{colorBackground:"#212126",colorNeutral:"white",colorPrimary:"#ffffff",colorPrimaryForeground:"black",colorForeground:"white",colorInputForeground:"white",colorInput:"#26262B"},elements:{providerIcon__apple:{filter:"invert(1)"},providerIcon__github:{filter:"invert(1)"},providerIcon__okx_wallet:{filter:"invert(1)"},providerIcon__vercel:{filter:"invert(1)"},activeDeviceIcon:{"--cl-chassis-bottom":"#d2d2d2","--cl-chassis-back":"#e6e6e6","--cl-chassis-screen":"#e6e6e6","--cl-screen":"#111111"}}}),w1=po({name:"shadesOfPurple",baseTheme:Mb,variables:{colorBackground:"#3f3c77",colorPrimary:"#f8d80d",colorPrimaryForeground:"#38375f",colorInputForeground:"#a1fdfe",colorShimmer:"rgba(161,253,254,0.36)"}}),qr={boxShadow:"3px 3px 0px #000",border:"2px solid #000","&:focus":{boxShadow:"4px 4px 0px #000",border:"2px solid #000",transform:"scale(1.01)"},"&:active":{boxShadow:"2px 2px 0px #000",transform:"translate(1px)"}},cs={boxShadow:"3px 3px 0px #000",border:"2px solid #000"},x1=po({name:"neobrutalism",simpleStyles:!0,variables:{colorPrimary:"#DF1B1B",colorShimmer:"rgba(255,255,255,0.64)",fontWeight:{normal:500,medium:600,bold:700}},elements:{cardBox:{boxShadow:"7px 7px 0px #000",border:"3px solid #000"},card:{borderRadius:"0"},headerSubtitle:{color:"#212126"},alternativeMethodsBlockButton:qr,socialButtonsIconButton:{...qr},selectButton:{...qr,...cs,transition:"all 0.2s ease-in-out","&:focus":{boxShadow:"4px 4px 0px #000",border:"2px solid #000",transform:"scale(1.01)"}},socialButtonsBlockButton:{...qr,color:"#212126"},profileSectionPrimaryButton:qr,profileSectionItem:{color:"#212126"},avatarImageActionsUpload:qr,menuButton:cs,menuList:cs,formButtonPrimary:qr,navbarButton:qr,formFieldAction:{fontWeight:"700"},formFieldInput:{...cs,transition:"all 0.2s ease-in-out","&:focus":{boxShadow:"4px 4px 0px #000",border:"2px solid #000",transform:"scale(1.01)"},"&:hover":{...cs,transform:"scale(1.01)"}},table:cs,tableHead:{color:"#212126"},dividerLine:{background:"#000"},dividerText:{fontWeight:"700",color:"#212126"},footer:{background:"#fff","& div":{color:"#212126"}},footerActionText:{color:"#212126"},footerActionLink:{fontWeight:"700",borderBottom:"3px solid","&:focus":{boxShadow:"none"}},actionCard:{...cs},badge:{border:"1px solid #000",background:"#fff",color:"#212126"}}}),S1=po({name:"shadcn",cssLayerName:"components",variables:{colorBackground:"var(--card)",colorDanger:"var(--destructive)",colorForeground:"var(--card-foreground)",colorInput:"var(--input)",colorInputForeground:"var(--card-foreground)",colorModalBackdrop:"var(--color-black)",colorMuted:"var(--muted)",colorMutedForeground:"var(--muted-foreground)",colorNeutral:"var(--foreground)",colorPrimary:"var(--primary)",colorPrimaryForeground:"var(--primary-foreground)",colorRing:"var(--ring)",fontWeight:{normal:"var(--font-weight-normal)",medium:"var(--font-weight-medium)",semibold:"var(--font-weight-semibold)",bold:"var(--font-weight-semibold)"}},elements:{input:"bg-transparent dark:bg-input/30",cardBox:"shadow-sm border",popoverBox:"shadow-sm border",button:{'&[data-variant="solid"]::after':{display:"none"}},providerIcon__apple:"dark:invert",providerIcon__github:"dark:invert",providerIcon__okx_wallet:"dark:invert",providerIcon__vercel:"dark:invert"}}),T1=po({name:"simple",simpleStyles:!0}),A1=Object.freeze(Object.defineProperty({__proto__:null,dark:Mb,experimental__simple:T1,neobrutalism:x1,shadcn:S1,shadesOfPurple:w1},Symbol.toStringTag,{value:"Module"})),D1=fb(A1);var hy;function N1(){return hy||(hy=1,(function(t){var r=Object.defineProperty,s=Object.getOwnPropertyDescriptor,o=Object.getOwnPropertyNames,l=Object.prototype.hasOwnProperty,p=(y,u,b,v)=>{if(u&&typeof u=="object"||typeof u=="function")for(let E of o(u))!l.call(y,E)&&E!==b&&r(y,E,{get:()=>u[E],enumerable:!(v=s(u,E))||v.enumerable});return y},g=(y,u,b)=>(p(y,u,"default"),b&&p(b,u,"default")),f=y=>p(r({},"__esModule",{value:!0}),y),m={};t.exports=f(m),g(m,E1,t.exports),g(m,D1,t.exports)})(zu)),zu.exports}N1();function gy(t){if(t instanceof Error)return t;if(typeof t=="string")return new Error(t);try{return new Error(JSON.stringify(t))}catch{return new Error(String(t))}}function C1({error:t,resetError:r}){return c.jsx("div",{className:"min-h-screen w-full flex items-center justify-center bg-gray-50 p-6",children:c.jsxs("div",{className:"max-w-lg w-full text-center",children:[c.jsx("h1",{className:"text-xl font-semibold text-gray-900",children:"Something went wrong"}),c.jsx("p",{className:"mt-2 text-sm text-gray-600",children:"This part of the app hit an error. The rest of the app is still running."}),null,c.jsx("button",{type:"button",onClick:r,className:"mt-4 rounded bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-700",children:"Try again"})]})})}class R1 extends j.Component{state={error:null};static getDerivedStateFromError(r){return{error:gy(r)}}componentDidCatch(r,s){console.error("ErrorBoundary caught an error:",gy(r),s.componentStack)}componentDidUpdate(r){this.state.error!==null&&r.resetKey!==this.props.resetKey&&this.resetError()}resetError=()=>{this.setState({error:null})};render(){const{error:r}=this.state;if(r===null)return this.props.children;const s=this.props.FallbackComponent??C1;return c.jsx(s,{error:r,resetError:this.resetError})}}function _1({showLocalChip:t=!0}){const[r,s]=j.useState(""),[,o]=Tb(),l=p=>{p.preventDefault(),r&&o(`/workspace/${r}`)};return c.jsxs("main",{className:"chooser-page",children:[c.jsxs("header",{className:"chooser-top",children:[c.jsxs(xa,{href:"/",className:"studio-wordmark","aria-label":"Mapping Studio home","data-testid":"link-home",children:[c.jsx("span",{className:"wordmark-icon",children:"PM"})," Mapping Studio"]}),t&&c.jsxs("span",{className:"local-chip",children:[c.jsx("span",{className:"local-dot"}),"Browser-local workspace"]})]}),c.jsxs("section",{className:"chooser-content","aria-labelledby":"chooser-title",children:[c.jsxs("div",{className:"chooser-intro",children:[c.jsx("div",{className:"eyebrow",children:"Engineering workspace"}),c.jsx("h1",{id:"chooser-title",children:"Choose a discipline"}),c.jsx("p",{children:"Keep drawing groups organized and traceable on this device."})]}),c.jsxs("form",{className:"discipline-picker",onSubmit:l,"data-testid":"form-discipline-picker",children:[c.jsxs("div",{className:"discipline-field",children:[c.jsx("label",{htmlFor:"discipline-select",children:"Drawing type"}),c.jsxs("div",{className:"discipline-select-control",children:[c.jsxs("select",{id:"discipline-select",value:r,onChange:p=>s(p.target.value),"aria-label":"Drawing type","data-testid":"select-discipline",children:[c.jsx("option",{value:"",disabled:!0,children:"Select PFD or P&ID"}),c.jsx("option",{value:"pfd",children:"PFD — Process Flow Diagram"}),c.jsx("option",{value:"pid",children:"P&ID — Piping and Instrumentation Diagram"})]}),c.jsx(Br,{size:17,"aria-hidden":"true"})]})]}),c.jsxs("button",{className:"btn primary discipline-submit",type:"submit",disabled:!r,"data-testid":"button-open-discipline",children:["Open workspace ",c.jsx(dw,{size:16,"aria-hidden":"true"})]})]}),c.jsxs("div",{className:"chooser-foot",children:[c.jsx(pr,{size:15}),c.jsxs("span",{children:[c.jsx("strong",{children:"Stored in this browser only."})," Nothing is uploaded or shared."]})]})]}),c.jsxs("footer",{className:"chooser-footer",children:[c.jsx("span",{children:"LOCAL-FIRST ENGINEERING WORKSPACE"}),c.jsx("span",{children:"PDFs and project data stay in this browser"}),c.jsx("span",{children:"© 2026 gaurav.cbiindia"})]})]})}function I1(){return c.jsx("main",{className:"chooser-page not-found",children:c.jsxs("div",{className:"not-found-card",children:[c.jsx("div",{className:"eyebrow",children:"Page not found"}),c.jsx("h1",{children:"This workspace does not exist."}),c.jsx(xa,{href:"/",className:"btn primary","data-testid":"link-not-found-home",children:"Return to disciplines"})]})})}const Kp="pid-mapping-studio:hierarchies:v2",$b="pid-mapping-studio:hierarchies:v1",lo=80,L1=128,k1=5e3,P1=64;class Ti extends Error{rawValue;constructor(r,s=null){super(r),this.name="HierarchyLoadError",this.rawValue=s}}function dp(){return{version:2,pfd:[],pid:[]}}function Zp(t,r){return Object.keys(t).length===r.length&&r.every(o=>Object.prototype.hasOwnProperty.call(t,o))}function uc(t,r,s=new Set){let o=0;const l=(p,g)=>{if(g>P1)return!1;for(const f of p){if(!f||typeof f!="object"||Array.isArray(f))return!1;const m=f;if(!Zp(m,r?["id","name","kind","expanded","children"]:["id","name","expanded","children"])||typeof m.id!="string"||m.id.length===0||m.id.length>L1||typeof m.name!="string"||m.name.trim().length===0||m.name!==m.name.trim()||m.name.length>lo||r&&!["technology","projects","proposals","project","proposal","client","legacy"].includes(String(m.kind))||typeof m.expanded!="boolean"||!Array.isArray(m.children)||s.has(m.id)||(s.add(m.id),o+=1,o>k1||!l(m.children,g+1)))return!1}return!0};return l(t,0)}function Ei(t,r){if(t.kind==="legacy")return(r===null||r==="legacy")&&t.children.every(o=>Ei(o,"legacy"));const s={technology:null,projects:"technology",proposals:"technology",project:"projects",proposal:"proposals",client:"project"};return t.kind==="client"&&r!=="project"&&r!=="proposal"||t.kind!=="client"&&s[t.kind]!==r?!1:t.kind==="technology"?t.children.filter(o=>o.kind==="projects").length===1&&t.children.filter(o=>o.kind==="proposals").length===1&&t.children.every(o=>Ei(o,"technology")):t.kind==="projects"||t.kind==="proposals"?t.children.every(o=>Ei(o,t.kind)):t.kind==="project"||t.kind==="proposal"?t.children.every(o=>Ei(o,t.kind)):t.children.length===0}function Fb(t){if(!t||typeof t!="object"||Array.isArray(t))return!1;const r=t;if(!Zp(r,["version","pfd","pid"])||r.version!==2||!Array.isArray(r.pfd)||!Array.isArray(r.pid))return!1;const s=new Set;return uc(r.pfd,!0,s)&&uc(r.pid,!0,s)&&[...r.pfd,...r.pid].every(o=>Ei(o,null))}function O1(t){if(!t||typeof t!="object"||Array.isArray(t))return!1;const r=t;if(!Zp(r,["version","pfd","pid"])||r.version!==1||!Array.isArray(r.pfd)||!Array.isArray(r.pid))return!1;const s=new Set;return uc(r.pfd,!1,s)&&uc(r.pid,!1,s)}function up(t){return t.map(r=>({id:r.id,name:r.name,kind:"legacy",expanded:r.expanded,children:up(r.children)}))}function j1(t){return{version:2,pfd:up(t.pfd),pid:up(t.pid)}}function q1(){let t;try{t=window.localStorage.getItem(Kp),t===null&&(t=window.localStorage.getItem($b))}catch{throw new Ti("Saved groups could not be read from browser storage.")}if(t===null)return dp();let r;try{r=JSON.parse(t)}catch{throw new Ti("Saved group data is not valid JSON.",t)}if(Fb(r))return r;if(O1(r))return j1(r);throw new Ti("Saved group data is malformed or uses an unsupported format.",t)}function M1(t){if(!Fb(t))throw new Error("Groups could not be saved because the hierarchy is invalid.");window.localStorage.setItem(Kp,JSON.stringify(t))}function rc(t,r,s){return t.map(o=>o.id===r?s(o):{...o,children:rc(o.children,r,s)})}function Ub(t,r){return t.filter(s=>s.id!==r).map(s=>({...s,children:Ub(s.children,r)}))}function Bb(t,r){return r?t.id===r||t.children.some(s=>Bb(s,r)):!1}function pp(t){return t.reduce((r,s)=>r+1+pp(s.children),0)}function fp(t,r){if(!r)return null;for(const s of t){if(s.id===r)return s;const o=fp(s.children,r);if(o)return o}return null}function zb(t,r,s){return t.flatMap(o=>{const l=r?`${r} / ${o.name}`:o.name;return[...s(o)?[{id:o.id,label:l}]:[],...zb(o.children,l,s)]})}function Yb(t){return zb(t,"",r=>r.kind==="client"||r.kind==="legacy")}function $1(t,r,s){const o=r.technology.trim(),l=r.project.trim(),p=r.client.trim();if(!o||!l||!p||[o,l,p].some(T=>T.length>lo))throw new Error(`Technology, project and client names must each be 1–${lo} characters.`);const g=(T,S)=>T.localeCompare(S,void 0,{sensitivity:"accent"})===0,f=t.find(T=>T.kind==="technology"&&g(T.name,o)),m=f?.children.find(T=>T.kind==="projects"),y=m?.children.find(T=>T.kind==="project"&&g(T.name,l)),u=y?.children.find(T=>T.kind==="client"&&g(T.name,p));if(u)return{groups:t,clientId:u.id};const b={id:s(),name:p,kind:"client",expanded:!0,children:[]};if(!f){const T={id:s(),name:l,kind:"project",expanded:!0,children:[b]},S={id:s(),name:o,kind:"technology",expanded:!0,children:[{id:s(),name:"Projects",kind:"projects",expanded:!0,children:[T]},{id:s(),name:"Proposals",kind:"proposals",expanded:!0,children:[]}]};return{groups:[...t,S],clientId:b.id}}if(!m)throw new Error("The selected technology is missing its Projects folder.");const v=y?{...y,expanded:!0,children:[...y.children,b]}:{id:s(),name:l,kind:"project",expanded:!0,children:[b]},E={...m,expanded:!0,children:y?m.children.map(T=>T.id===y.id?v:T):[...m.children,v]},R={...f,expanded:!0,children:f.children.map(T=>T.id===m.id?E:T)};return{groups:t.map(T=>T.id===f.id?R:T),clientId:b.id}}const F1="modulepreload",U1=function(t){return"/pid-mapping-studio-app/"+t},my={},Sn=function(r,s,o){let l=Promise.resolve();if(s&&s.length>0){let m=function(y){return Promise.all(y.map(u=>Promise.resolve(u).then(b=>({status:"fulfilled",value:b}),b=>({status:"rejected",reason:b}))))};document.getElementsByTagName("link");const g=document.querySelector("meta[property=csp-nonce]"),f=g?.nonce||g?.getAttribute("nonce");l=m(s.map(y=>{if(y=U1(y),y in my)return;my[y]=!0;const u=y.endsWith(".css"),b=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${y}"]${b}`))return;const v=document.createElement("link");if(v.rel=u?"stylesheet":F1,u||(v.as="script"),v.crossOrigin="",v.href=y,f&&v.setAttribute("nonce",f),document.head.appendChild(v),u)return new Promise((E,R)=>{v.addEventListener("load",E),v.addEventListener("error",()=>R(new Error(`Unable to preload CSS for ${y}`)))})}))}function p(g){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=g,window.dispatchEvent(f),!f.defaultPrevented)throw g}return l.then(g=>{for(const f of g||[])f.status==="rejected"&&p(f.reason);return r().catch(p)})};async function B1(){const[t,r]=await Promise.all([Sn(()=>import("./pdf-TYrZqVzP.js"),[]),Sn(()=>import("./pdf.worker.min-_6FNnbPK.js"),[])]);return t.GlobalWorkerOptions.workerSrc=r.default,t}function z1({fileId:t,alias:r,pageCount:s,page:o,onPageChange:l,loadBytes:p,markers:g=[],onMarkerClick:f}){const m=j.useRef(null),y=j.useRef(null),[u,b]=j.useState(0),[v,E]=j.useState("loading"),[R,T]=j.useState(0),S=j.useRef(p);return S.current=p,j.useEffect(()=>{const A=y.current;if(!A)return;b(A.clientWidth);const I=new ResizeObserver(()=>b(Math.round(A.clientWidth/24)*24));return I.observe(A),()=>I.disconnect()},[]),j.useEffect(()=>{if(!u)return;let A=!1,I=null,L=null;return E("loading"),(async()=>{try{const[C,x]=await Promise.all([B1(),S.current(t)]);if(A)return;L=C.getDocument({data:new Uint8Array(x.slice(0))});const O=await L.promise;if(A)return;const N=await O.getPage(Math.min(Math.max(o,1),O.numPages)),k=N.getViewport({scale:1}),P=Math.min(window.devicePixelRatio||1,2),te=u/k.width*P,X=N.getViewport({scale:te}),ae=m.current;if(!ae||A)return;ae.width=Math.floor(X.width),ae.height=Math.floor(X.height),ae.style.width="100%";const de=N.render({canvas:ae,canvasContext:ae.getContext("2d"),viewport:X});I=de,await de.promise,A||E("ready")}catch(C){if(A||C?.name==="RenderingCancelledException")return;E("error")}})(),()=>{A=!0,I?.cancel(),L?.destroy().catch(()=>{})}},[t,o,u,R]),c.jsxs("div",{className:"ppv","data-testid":"panel-source-preview",children:[c.jsxs("div",{className:"ppv-bar",children:[c.jsx("span",{className:"ppv-label","data-testid":"text-preview-label",children:"Original source PDF · not generated CAD"}),c.jsxs("div",{className:"ppv-nav",children:[c.jsx("button",{type:"button",className:"ppv-btn","aria-label":"Previous page",disabled:o<=1,onClick:()=>l(o-1),"data-testid":"button-preview-prev",children:c.jsx(bb,{size:15})}),c.jsxs("span",{"data-testid":"text-preview-page","aria-live":"polite",children:[r," · page ",o," of ",s]}),c.jsx("button",{type:"button",className:"ppv-btn","aria-label":"Next page",disabled:o>=s,onClick:()=>l(o+1),"data-testid":"button-preview-next",children:c.jsx(Hp,{size:15})})]})]}),c.jsxs("div",{className:"ppv-stage",ref:y,children:[c.jsxs("div",{className:"ppv-canvas-wrap",style:{visibility:v==="ready"?"visible":"hidden"},children:[c.jsx("canvas",{ref:m,"aria-label":`Original source page ${o} of ${r}`,"data-testid":"canvas-source-preview"}),v==="ready"&&g.length>0&&c.jsx("div",{className:"ppv-markers","aria-label":"Extracted tag source locations",children:g.map((A,I)=>c.jsx("button",{className:"ppv-marker",type:"button",style:{left:`${A.location.x*100}%`,top:`${A.location.y*100}%`,width:`${Math.max(A.location.width*100,1.1)}%`,height:`${Math.max(A.location.height*100,1.2)}%`},"aria-label":`OCR location for ${A.label}; verify against the PDF`,title:`${A.label} · OCR candidate location`,onClick:()=>f?.(A.id),"data-testid":`marker-source-${A.id}-${I}`,children:c.jsx("span",{children:A.label})},`${A.id}-${A.location.pageNumber}-${I}`))})]}),g.length>0&&c.jsx("div",{className:"ppv-marker-note",role:"note",children:"Red boxes show OCR candidate locations. Confirm each tag against the original PDF."}),v==="loading"&&c.jsxs("div",{className:"ppv-overlay",role:"status","data-testid":"status-preview-loading",children:[c.jsx(Ba,{size:18,className:"pdf-spin"})," Rendering page"]}),v==="error"&&c.jsxs("div",{className:"ppv-overlay ppv-error",role:"alert","data-testid":"status-preview-error",children:[c.jsx(zr,{size:18})," This page could not be shown.",c.jsx("button",{type:"button",className:"btn",onClick:()=>T(A=>A+1),"data-testid":"button-preview-retry",children:"Try again"})]})]})]})}var Vt=Uint8Array,tn=Uint16Array,Qp=Int32Array,Nc=new Vt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Cc=new Vt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),hp=new Vt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Hb=function(t,r){for(var s=new tn(31),o=0;o<31;++o)s[o]=r+=1<<t[o-1];for(var l=new Qp(s[30]),o=1;o<30;++o)for(var p=s[o];p<s[o+1];++p)l[p]=p-s[o]<<5|o;return{b:s,r:l}},Vb=Hb(Nc,2),Gb=Vb.b,gp=Vb.r;Gb[28]=258,gp[258]=28;var Xb=Hb(Cc,0),Y1=Xb.b,yy=Xb.r,mp=new tn(32768);for(var Dt=0;Dt<32768;++Dt){var Mr=(Dt&43690)>>1|(Dt&21845)<<1;Mr=(Mr&52428)>>2|(Mr&13107)<<2,Mr=(Mr&61680)>>4|(Mr&3855)<<4,mp[Dt]=((Mr&65280)>>8|(Mr&255)<<8)>>1}var Fn=(function(t,r,s){for(var o=t.length,l=0,p=new tn(r);l<o;++l)t[l]&&++p[t[l]-1];var g=new tn(r);for(l=1;l<r;++l)g[l]=g[l-1]+p[l-1]<<1;var f;if(s){f=new tn(1<<r);var m=15-r;for(l=0;l<o;++l)if(t[l])for(var y=l<<4|t[l],u=r-t[l],b=g[t[l]-1]++<<u,v=b|(1<<u)-1;b<=v;++b)f[mp[b]>>m]=y}else for(f=new tn(o),l=0;l<o;++l)t[l]&&(f[l]=mp[g[t[l]-1]++]>>15-t[l]);return f}),Yr=new Vt(288);for(var Dt=0;Dt<144;++Dt)Yr[Dt]=8;for(var Dt=144;Dt<256;++Dt)Yr[Dt]=9;for(var Dt=256;Dt<280;++Dt)Yr[Dt]=7;for(var Dt=280;Dt<288;++Dt)Yr[Dt]=8;var Ci=new Vt(32);for(var Dt=0;Dt<32;++Dt)Ci[Dt]=5;var H1=Fn(Yr,9,0),V1=Fn(Yr,9,1),G1=Fn(Ci,5,0),X1=Fn(Ci,5,1),Yu=function(t){for(var r=t[0],s=1;s<t.length;++s)t[s]>r&&(r=t[s]);return r},wn=function(t,r,s){var o=r/8|0;return(t[o]|t[o+1]<<8)>>(r&7)&s},Hu=function(t,r){var s=r/8|0;return(t[s]|t[s+1]<<8|t[s+2]<<16)>>(r&7)},Jp=function(t){return(t+7)/8|0},Ui=function(t,r,s){return(r==null||r<0)&&(r=0),(s==null||s>t.length)&&(s=t.length),new Vt(t.subarray(r,s))},W1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ra=function(t,r,s){var o=new Error(r||W1[t]);if(o.code=t,Error.captureStackTrace&&Error.captureStackTrace(o,Ra),!s)throw o;return o},K1=function(t,r,s,o){var l=t.length,p=o?o.length:0;if(!l||r.f&&!r.l)return s||new Vt(0);var g=!s,f=g||r.i!=2,m=r.i;g&&(s=new Vt(l*3));var y=function(At){var Je=s.length;if(At>Je){var Ft=new Vt(Math.max(Je*2,At));Ft.set(s),s=Ft}},u=r.f||0,b=r.p||0,v=r.b||0,E=r.l,R=r.d,T=r.m,S=r.n,A=l*8;do{if(!E){u=wn(t,b,1);var I=wn(t,b+1,3);if(b+=3,I)if(I==1)E=V1,R=X1,T=9,S=5;else if(I==2){var O=wn(t,b,31)+257,N=wn(t,b+10,15)+4,k=O+wn(t,b+5,31)+1;b+=14;for(var P=new Vt(k),te=new Vt(19),X=0;X<N;++X)te[hp[X]]=wn(t,b+X*3,7);b+=N*3;for(var ae=Yu(te),de=(1<<ae)-1,ve=Fn(te,ae,1),X=0;X<k;){var se=ve[wn(t,b,de)];b+=se&15;var L=se>>4;if(L<16)P[X++]=L;else{var F=0,K=0;for(L==16?(K=3+wn(t,b,3),b+=2,F=P[X-1]):L==17?(K=3+wn(t,b,7),b+=3):L==18&&(K=11+wn(t,b,127),b+=7);K--;)P[X++]=F}}var le=P.subarray(0,O),Ee=P.subarray(O);T=Yu(le),S=Yu(Ee),E=Fn(le,T,1),R=Fn(Ee,S,1)}else Ra(1);else{var L=Jp(b)+4,C=t[L-4]|t[L-3]<<8,x=L+C;if(x>l){m&&Ra(0);break}f&&y(v+C),s.set(t.subarray(L,x),v),r.b=v+=C,r.p=b=x*8,r.f=u;continue}if(b>A){m&&Ra(0);break}}f&&y(v+131072);for(var q=(1<<T)-1,ee=(1<<S)-1,z=b;;z=b){var F=E[Hu(t,b)&q],V=F>>4;if(b+=F&15,b>A){m&&Ra(0);break}if(F||Ra(2),V<256)s[v++]=V;else if(V==256){z=b,E=null;break}else{var oe=V-254;if(V>264){var X=V-257,ge=Nc[X];oe=wn(t,b,(1<<ge)-1)+Gb[X],b+=ge}var ye=R[Hu(t,b)&ee],ze=ye>>4;ye||Ra(3),b+=ye&15;var Ee=Y1[ze];if(ze>3){var ge=Cc[ze];Ee+=Hu(t,b)&(1<<ge)-1,b+=ge}if(b>A){m&&Ra(0);break}f&&y(v+131072);var Ce=v+oe;if(v<Ee){var gt=p-Ee,at=Math.min(Ee,Ce);for(gt+v<0&&Ra(3);v<at;++v)s[v]=o[gt+v]}for(;v<Ce;++v)s[v]=s[v-Ee]}}r.l=E,r.p=z,r.b=v,r.f=u,E&&(u=1,r.m=T,r.d=R,r.n=S)}while(!u);return v!=s.length&&g?Ui(s,0,v):s.subarray(0,v)},or=function(t,r,s){s<<=r&7;var o=r/8|0;t[o]|=s,t[o+1]|=s>>8},di=function(t,r,s){s<<=r&7;var o=r/8|0;t[o]|=s,t[o+1]|=s>>8,t[o+2]|=s>>16},Vu=function(t,r){for(var s=[],o=0;o<t.length;++o)t[o]&&s.push({s:o,f:t[o]});var l=s.length,p=s.slice();if(!l)return{t:Kb,l:0};if(l==1){var g=new Vt(s[0].s+1);return g[s[0].s]=1,{t:g,l:1}}s.sort(function(x,O){return x.f-O.f}),s.push({s:-1,f:25001});var f=s[0],m=s[1],y=0,u=1,b=2;for(s[0]={s:-1,f:f.f+m.f,l:f,r:m};u!=l-1;)f=s[s[y].f<s[b].f?y++:b++],m=s[y!=u&&s[y].f<s[b].f?y++:b++],s[u++]={s:-1,f:f.f+m.f,l:f,r:m};for(var v=p[0].s,o=1;o<l;++o)p[o].s>v&&(v=p[o].s);var E=new tn(v+1),R=yp(s[u-1],E,0);if(R>r){var o=0,T=0,S=R-r,A=1<<S;for(p.sort(function(O,N){return E[N.s]-E[O.s]||O.f-N.f});o<l;++o){var I=p[o].s;if(E[I]>r)T+=A-(1<<R-E[I]),E[I]=r;else break}for(T>>=S;T>0;){var L=p[o].s;E[L]<r?T-=1<<r-E[L]++-1:++o}for(;o>=0&&T;--o){var C=p[o].s;E[C]==r&&(--E[C],++T)}R=r}return{t:new Vt(E),l:R}},yp=function(t,r,s){return t.s==-1?Math.max(yp(t.l,r,s+1),yp(t.r,r,s+1)):r[t.s]=s},by=function(t){for(var r=t.length;r&&!t[--r];);for(var s=new tn(++r),o=0,l=t[0],p=1,g=function(m){s[o++]=m},f=1;f<=r;++f)if(t[f]==l&&f!=r)++p;else{if(!l&&p>2){for(;p>138;p-=138)g(32754);p>2&&(g(p>10?p-11<<5|28690:p-3<<5|12305),p=0)}else if(p>3){for(g(l),--p;p>6;p-=6)g(8304);p>2&&(g(p-3<<5|8208),p=0)}for(;p--;)g(l);p=1,l=t[f]}return{c:s.subarray(0,o),n:r}},ui=function(t,r){for(var s=0,o=0;o<r.length;++o)s+=t[o]*r[o];return s},Wb=function(t,r,s){var o=s.length,l=Jp(r+2);t[l]=o&255,t[l+1]=o>>8,t[l+2]=t[l]^255,t[l+3]=t[l+1]^255;for(var p=0;p<o;++p)t[l+p+4]=s[p];return(l+4+o)*8},vy=function(t,r,s,o,l,p,g,f,m,y,u){or(r,u++,s),++l[256];for(var b=Vu(l,15),v=b.t,E=b.l,R=Vu(p,15),T=R.t,S=R.l,A=by(v),I=A.c,L=A.n,C=by(T),x=C.c,O=C.n,N=new tn(19),k=0;k<I.length;++k)++N[I[k]&31];for(var k=0;k<x.length;++k)++N[x[k]&31];for(var P=Vu(N,7),te=P.t,X=P.l,ae=19;ae>4&&!te[hp[ae-1]];--ae);var de=y+5<<3,ve=ui(l,Yr)+ui(p,Ci)+g,se=ui(l,v)+ui(p,T)+g+14+3*ae+ui(N,te)+2*N[16]+3*N[17]+7*N[18];if(m>=0&&de<=ve&&de<=se)return Wb(r,u,t.subarray(m,m+y));var F,K,le,Ee;if(or(r,u,1+(se<ve)),u+=2,se<ve){F=Fn(v,E,0),K=v,le=Fn(T,S,0),Ee=T;var q=Fn(te,X,0);or(r,u,L-257),or(r,u+5,O-1),or(r,u+10,ae-4),u+=14;for(var k=0;k<ae;++k)or(r,u+3*k,te[hp[k]]);u+=3*ae;for(var ee=[I,x],z=0;z<2;++z)for(var V=ee[z],k=0;k<V.length;++k){var oe=V[k]&31;or(r,u,q[oe]),u+=te[oe],oe>15&&(or(r,u,V[k]>>5&127),u+=V[k]>>12)}}else F=H1,K=Yr,le=G1,Ee=Ci;for(var k=0;k<f;++k){var ge=o[k];if(ge>255){var oe=ge>>18&31;di(r,u,F[oe+257]),u+=K[oe+257],oe>7&&(or(r,u,ge>>23&31),u+=Nc[oe]);var ye=ge&31;di(r,u,le[ye]),u+=Ee[ye],ye>3&&(di(r,u,ge>>5&8191),u+=Cc[ye])}else di(r,u,F[ge]),u+=K[ge]}return di(r,u,F[256]),u+K[256]},Z1=new Qp([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Kb=new Vt(0),Q1=function(t,r,s,o,l,p){var g=p.z||t.length,f=new Vt(o+g+5*(1+Math.ceil(g/7e3))+l),m=f.subarray(o,f.length-l),y=p.l,u=(p.r||0)&7;if(r){u&&(m[0]=p.r>>3);for(var b=Z1[r-1],v=b>>13,E=b&8191,R=(1<<s)-1,T=p.p||new tn(32768),S=p.h||new tn(R+1),A=Math.ceil(s/3),I=2*A,L=function(Qt){return(t[Qt]^t[Qt+1]<<A^t[Qt+2]<<I)&R},C=new Qp(25e3),x=new tn(288),O=new tn(32),N=0,k=0,P=p.i||0,te=0,X=p.w||0,ae=0;P+2<g;++P){var de=L(P),ve=P&32767,se=S[de];if(T[ve]=se,S[de]=ve,X<=P){var F=g-P;if((N>7e3||te>24576)&&(F>423||!y)){u=vy(t,m,0,C,x,O,k,te,ae,P-ae,u),te=N=k=0,ae=P;for(var K=0;K<286;++K)x[K]=0;for(var K=0;K<30;++K)O[K]=0}var le=2,Ee=0,q=E,ee=ve-se&32767;if(F>2&&de==L(P-ee))for(var z=Math.min(v,F)-1,V=Math.min(32767,P),oe=Math.min(258,F);ee<=V&&--q&&ve!=se;){if(t[P+le]==t[P+le-ee]){for(var ge=0;ge<oe&&t[P+ge]==t[P+ge-ee];++ge);if(ge>le){if(le=ge,Ee=ee,ge>z)break;for(var ye=Math.min(ee,ge-2),ze=0,K=0;K<ye;++K){var Ce=P-ee+K&32767,gt=T[Ce],at=Ce-gt&32767;at>ze&&(ze=at,se=Ce)}}}ve=se,se=T[ve],ee+=ve-se&32767}if(Ee){C[te++]=268435456|gp[le]<<18|yy[Ee];var At=gp[le]&31,Je=yy[Ee]&31;k+=Nc[At]+Cc[Je],++x[257+At],++O[Je],X=P+le,++N}else C[te++]=t[P],++x[t[P]]}}for(P=Math.max(P,X);P<g;++P)C[te++]=t[P],++x[t[P]];u=vy(t,m,y,C,x,O,k,te,ae,P-ae,u),y||(p.r=u&7|m[u/8|0]<<3,u-=7,p.h=S,p.p=T,p.i=P,p.w=X)}else{for(var P=p.w||0;P<g+y;P+=65535){var Ft=P+65535;Ft>=g&&(m[u/8|0]=y,Ft=g),u=Wb(m,u+1,t.subarray(P,Ft))}p.i=g}return Ui(f,0,o+Jp(u)+l)},J1=(function(){for(var t=new Int32Array(256),r=0;r<256;++r){for(var s=r,o=9;--o;)s=(s&1&&-306674912)^s>>>1;t[r]=s}return t})(),eS=function(){var t=-1;return{p:function(r){for(var s=t,o=0;o<r.length;++o)s=J1[s&255^r[o]]^s>>>8;t=s},d:function(){return~t}}},tS=function(t,r,s,o,l){if(!l&&(l={l:1},r.dictionary)){var p=r.dictionary.subarray(-32768),g=new Vt(p.length+t.length);g.set(p),g.set(t,p.length),t=g,l.w=p.length}return Q1(t,r.level==null?6:r.level,r.mem==null?l.l?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):20:12+r.mem,s,o,l)},Zb=function(t,r){var s={};for(var o in t)s[o]=t[o];for(var o in r)s[o]=r[o];return s},$n=function(t,r){return t[r]|t[r+1]<<8},un=function(t,r){return(t[r]|t[r+1]<<8|t[r+2]<<16|t[r+3]<<24)>>>0},Gu=function(t,r){return un(t,r)+un(t,r+4)*4294967296},wa=function(t,r,s){for(;s;++r)t[r]=s,s>>>=8};function aS(t,r){return tS(t,r||{},0,0)}function nS(t,r){return K1(t,{i:2},r&&r.out,r&&r.dictionary)}var Qb=function(t,r,s,o){for(var l in t){var p=t[l],g=r+l,f=o;Array.isArray(p)&&(f=Zb(o,p[1]),p=p[0]),ArrayBuffer.isView(p)?s[g]=[p,f]:(s[g+="/"]=[new Vt(0),f],Qb(p,g,s,o))}},Ey=typeof TextEncoder<"u"&&new TextEncoder,bp=typeof TextDecoder<"u"&&new TextDecoder,rS=0;try{bp.decode(Kb,{stream:!0}),rS=1}catch{}var sS=function(t){for(var r="",s=0;;){var o=t[s++],l=(o>127)+(o>223)+(o>239);if(s+l>t.length)return{s:r,r:Ui(t,s-1)};l?l==3?(o=((o&15)<<18|(t[s++]&63)<<12|(t[s++]&63)<<6|t[s++]&63)-65536,r+=String.fromCharCode(55296|o>>10,56320|o&1023)):l&1?r+=String.fromCharCode((o&31)<<6|t[s++]&63):r+=String.fromCharCode((o&15)<<12|(t[s++]&63)<<6|t[s++]&63):r+=String.fromCharCode(o)}};function vp(t,r){var s;if(Ey)return Ey.encode(t);for(var o=t.length,l=new Vt(t.length+(t.length>>1)),p=0,g=function(y){l[p++]=y},s=0;s<o;++s){if(p+5>l.length){var f=new Vt(p+8+(o-s<<1));f.set(l),l=f}var m=t.charCodeAt(s);m<128||r?g(m):m<2048?(g(192|m>>6),g(128|m&63)):m>55295&&m<57344?(m=65536+(m&1047552)|t.charCodeAt(++s)&1023,g(240|m>>18),g(128|m>>12&63),g(128|m>>6&63),g(128|m&63)):(g(224|m>>12),g(128|m>>6&63),g(128|m&63))}return Ui(l,0,p)}function oS(t,r){if(r){for(var s="",o=0;o<t.length;o+=16384)s+=String.fromCharCode.apply(null,t.subarray(o,o+16384));return s}else{if(bp)return bp.decode(t);var l=sS(t),p=l.s,s=l.r;return s.length&&Ra(8),p}}var iS=function(t,r){return r+30+$n(t,r+26)+$n(t,r+28)},lS=function(t,r,s){var o=$n(t,r+28),l=$n(t,r+30),p=oS(t.subarray(r+46,r+46+o),!($n(t,r+8)&2048)),g=r+46+o,f=cS(t,g,l,s,un(t,r+20),un(t,r+24),un(t,r+42)),m=f[0],y=f[1],u=f[2];return[$n(t,r+10),m,y,p,g+l+$n(t,r+32),u]},cS=function(t,r,s,o,l,p,g){var f=l==4294967295,m=p==4294967295,y=g==4294967295,u=r+s,b=f+m+y;if(o&&b){for(;r+4<u;r+=4+$n(t,r+2))if($n(t,r)==1)return[f?Gu(t,r+4+8*m):l,m?Gu(t,r+4):p,y?Gu(t,r+4+8*(m+f)):g,1];o<2&&Ra(13)}return[l,p,g,0]},Ep=function(t){var r=0;if(t)for(var s in t){var o=t[s].length;o>65535&&Ra(9),r+=o+4}return r},wy=function(t,r,s,o,l,p,g,f){var m=o.length,y=s.extra,u=f&&f.length,b=Ep(y);wa(t,r,g!=null?33639248:67324752),r+=4,g!=null&&(t[r++]=20,t[r++]=s.os),t[r]=20,r+=2,t[r++]=s.flag<<1|(p<0&&8),t[r++]=l&&8,t[r++]=s.compression&255,t[r++]=s.compression>>8;var v=new Date(s.mtime==null?Date.now():s.mtime),E=v.getFullYear()-1980;if((E<0||E>119)&&Ra(10),wa(t,r,E<<25|v.getMonth()+1<<21|v.getDate()<<16|v.getHours()<<11|v.getMinutes()<<5|v.getSeconds()>>1),r+=4,p!=-1&&(wa(t,r,s.crc),wa(t,r+4,p<0?-p-2:p),wa(t,r+8,s.size)),wa(t,r+12,m),wa(t,r+14,b),r+=16,g!=null&&(wa(t,r,u),wa(t,r+6,s.attrs),wa(t,r+10,g),r+=14),t.set(o,r),r+=m,b)for(var R in y){var T=y[R],S=T.length;wa(t,r,+R),wa(t,r+2,S),t.set(T,r+4),r+=4+S}return u&&(t.set(f,r),r+=u),r},dS=function(t,r,s,o,l){wa(t,r,101010256),wa(t,r+8,s),wa(t,r+10,s),wa(t,r+12,o),wa(t,r+16,l)};function uS(t,r){r||(r={});var s={},o=[];Qb(t,"",s,r);var l=0,p=0;for(var g in s){var f=s[g],m=f[0],y=f[1],u=y.level==0?0:8,b=vp(g),v=b.length,E=y.comment,R=E&&vp(E),T=R&&R.length,S=Ep(y.extra);v>65535&&Ra(11);var A=u?aS(m,y):m,I=A.length,L=eS();L.p(m),o.push(Zb(y,{size:m.length,crc:L.d(),c:A,f:b,m:R,u:v!=g.length||R&&E.length!=T,o:l,compression:u})),l+=30+v+S+I,p+=76+2*(v+S)+(T||0)+I}for(var C=new Vt(p+22),x=l,O=p-l,N=0;N<o.length;++N){var b=o[N];wy(C,b.o,b,b.f,b.u,b.c.length);var k=30+b.f.length+Ep(b.extra);C.set(b.c,b.o+k),wy(C,l,b,b.f,b.u,b.c.length,b.o,b.m),l+=16+k+(b.m?b.m.length:0)}return dS(C,l,o.length,O,x),C}function xy(t,r){for(var s={},o=t.length-22;un(t,o)!=101010256;--o)(!o||t.length-o>65558)&&Ra(13);var l=$n(t,o+8);if(!l)return{};var p=un(t,o+16),g=un(t,o-20)==117853008;if(g){var f=un(t,o-12);g=un(t,f)==101075792,g&&(l=un(t,f+32),p=un(t,f+48))}for(var m=0;m<l;++m){var y=lS(t,p,g),u=y[0],b=y[1],v=y[2],E=y[3],R=y[4],T=y[5],S=iS(t,T);p=R,u?u==8?s[E]=nS(t.subarray(S,S+b),{out:new Vt(v)}):Ra(14,"unknown compression type "+u):s[E]=Ui(t,S,S+b)}return s}const Sy="DIAGNOSTIC_README.txt";function pS(t){return(t.split(/[\\/]/).pop()??"").replace(/[\u0000-\u001f<>:"/\\|?*]/g,"_").trim().replace(/^[. ]+|[. ]+$/g,"")||"diagnostic-file"}function fS(t,r){const s=t.lastIndexOf("."),o=s>0?t.slice(0,s):t,l=s>0?t.slice(s):"";let p=t,g=2;for(;r.has(p.toLocaleLowerCase());)p=`${o}-${g}${l}`,g+=1;return r.add(p.toLocaleLowerCase()),p}function hS(t){if(t.length===0)throw new Error("Add at least one diagnostic file before downloading the ZIP.");const r=Object.create(null),s=new Set([Sy.toLocaleLowerCase()]),o=[];return t.forEach((l,p)=>{const g=fS(pS(l.name),s);r[g]=l.bytes,o.push(`${String(p+1).padStart(2,"0")}. ${g} | ${l.bytes.byteLength} bytes | ${l.mimeType||"type not provided"}`)}),r[Sy]=vp(["P&ID Mapping Studio diagnostic bundle","Files were selected locally. The app did not upload them to a server.","","Files included:",...o,""].join(`
`)),uS(r,{level:1})}const gS=200*1024*1024;function Ty(t){return t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KB`:`${(t/(1024*1024)).toFixed(1)} MB`}function mS(){const[t,r]=j.useState([]),[s,o]=j.useState(!1),[l,p]=j.useState(""),[g,f]=j.useState(""),m=j.useMemo(()=>t.reduce((v,E)=>v+E.size,0),[t]),y=v=>{if(p(""),f(""),v.length===0)return;const E=new Set(t.map(S=>`${S.name}:${S.size}:${S.lastModified}`)),R=v.filter(S=>{const A=`${S.name}:${S.size}:${S.lastModified}`;return E.has(A)?!1:(E.add(A),!0)});if(m+R.reduce((S,A)=>S+A.size,0)>gS){f("The selected files exceed the 200 MB bundle limit. Remove some files and try again.");return}r(S=>[...S,...R]),R.length<v.length&&p(`${v.length-R.length} duplicate file(s) were skipped.`)},u=v=>{r(E=>E.filter(R=>R!==v)),p(""),f("")},b=async()=>{if(!(t.length===0||s)){o(!0),p(""),f("");try{const v=await Promise.all(t.map(async I=>({name:I.name,mimeType:I.type,bytes:new Uint8Array(await I.arrayBuffer())}))),E=hS(v),R=new Uint8Array(E.byteLength);R.set(E);const T=new Blob([R.buffer],{type:"application/zip"}),S=URL.createObjectURL(T),A=document.createElement("a");A.href=S,A.download="pid-mapping-diagnostics.zip",A.click(),window.setTimeout(()=>URL.revokeObjectURL(S),5e3),p(`ZIP ready with ${t.length} file(s). Attach pid-mapping-diagnostics.zip to the chat.`)}catch(v){f(v instanceof Error?v.message:"The diagnostic ZIP could not be created.")}finally{o(!1)}}};return c.jsxs("section",{className:"diagnostic-upload-panel","aria-labelledby":"diagnostic-upload-title","data-testid":"panel-diagnostic-upload",children:[c.jsxs("div",{className:"diagnostic-upload-heading",children:[c.jsxs("div",{className:"diagnostic-upload-copy",children:[c.jsx("span",{className:"diagnostic-upload-kicker",children:"LOCAL DIAGNOSTICS"}),c.jsx("h3",{id:"diagnostic-upload-title",children:"Share run files"}),c.jsx("p",{children:"Select AutoCAD logs, DXF/DWG, ZIP, JSON, scripts, screenshots, or other files."})]}),c.jsxs("div",{className:"diagnostic-upload-actions",children:[c.jsxs("label",{className:"btn primary diagnostic-upload-select","data-testid":"label-add-diagnostic-files",children:[c.jsx(gs,{size:16})," Add files",c.jsx("input",{type:"file",multiple:!0,"aria-label":"Choose diagnostic files from this device","data-testid":"input-add-diagnostic-files",onChange:v=>{y(Array.from(v.currentTarget.files??[])),v.currentTarget.value=""}})]}),c.jsxs("button",{className:"btn primary",type:"button",onClick:()=>{b()},disabled:t.length===0||s,"data-testid":"button-download-diagnostic-zip",children:[s?c.jsx(Ba,{size:16,className:"diagnostic-upload-spin"}):c.jsx(Yp,{size:16}),s?"Preparing ZIP…":"Download one ZIP"]}),c.jsxs("button",{className:"btn subtle",type:"button",onClick:()=>{r([]),p(""),f("")},disabled:t.length===0||s,"data-testid":"button-clear-diagnostic-files",children:[c.jsx(ps,{size:15})," Clear"]})]})]}),c.jsxs("div",{className:"diagnostic-upload-privacy","data-testid":"text-diagnostic-local-only",children:[c.jsx(pr,{size:15}),c.jsxs("span",{children:[c.jsx("strong",{children:"Files stay on this device."})," Nothing is sent to a server. Download one ZIP, then attach it to the chat to share it."]})]}),c.jsxs("div",{className:"diagnostic-upload-count","data-testid":"text-diagnostic-file-count",children:[t.length," file(s) selected · ",Ty(m)," of 200 MB"]}),t.length>0&&c.jsx("ul",{className:"diagnostic-upload-list","aria-label":"Selected diagnostic files","data-testid":"list-diagnostic-files",children:t.map((v,E)=>c.jsxs("li",{"data-testid":`row-diagnostic-file-${E}`,children:[c.jsx(ur,{size:15,"aria-hidden":"true"}),c.jsx("span",{className:"diagnostic-upload-file-name",title:v.name,children:v.name}),c.jsx("span",{className:"diagnostic-upload-file-size",children:Ty(v.size)}),c.jsx("button",{type:"button",className:"diagnostic-upload-remove",onClick:()=>u(v),"aria-label":`Remove ${v.name}`,"data-testid":`button-remove-diagnostic-file-${E}`,children:c.jsx(cp,{size:16})})]},`${v.name}:${v.size}:${v.lastModified}:${E}`))}),l&&c.jsx("p",{className:"diagnostic-upload-status",role:"status","data-testid":"status-diagnostic-upload",children:l}),g&&c.jsx("p",{className:"diagnostic-upload-error",role:"alert","data-testid":"error-diagnostic-upload",children:g})]})}const Xu="STANDARD",yS="STANDARD";function bS(t,r,s){const o=t(),l=t(),p=t(),g=t(),f=t(),m=t(),y=t(),u=t(),b=t();function v(x,O,N){const k=t();return x(0,"TABLE"),x(2,O),x(5,k),x(330,"0"),x(100,"AcDbSymbolTable"),x(70,N),k}function E(x,O,N,k,P=t()){return x(0,O),x(O==="DIMSTYLE"?105:5,P),x(330,N),x(100,"AcDbSymbolTableRecord"),x(100,k),P}function R(x){const O=v(x,"VPORT",1);E(x,"VPORT",O,"AcDbViewportTableRecord"),x(2,"*ACTIVE"),x(70,0),x(10,0),x(20,0),x(11,1),x(21,1),x(12,r/2),x(22,s/2),x(13,0),x(23,0),x(14,10),x(24,10),x(15,10),x(25,10),x(16,0),x(26,0),x(36,1),x(17,0),x(27,0),x(37,0),x(40,s*1.1),x(41,r/s),x(42,50),x(43,0),x(44,0),x(50,0),x(51,0),x(71,0),x(72,1e3),x(73,1),x(74,3),x(75,0),x(76,0),x(77,0),x(78,0),x(281,0),x(0,"ENDTAB")}function T(x,O){for(const te of["VIEW","UCS"])v(x,te,0),x(0,"ENDTAB");const N=v(x,"APPID",1);E(x,"APPID",N,"AcDbRegAppTableRecord"),x(2,"ACAD"),x(70,0),x(0,"ENDTAB");const k=v(x,"DIMSTYLE",1);x(100,"AcDbDimStyleTable"),x(71,0),E(x,"DIMSTYLE",k,"AcDbDimStyleTableRecord"),x(2,yS),x(70,0),x(40,1),x(140,2.5),x(340,O),x(0,"ENDTAB");const P=v(x,"BLOCK_RECORD",2);for(const[te,X,ae]of[["*Model_Space",m,u],["*Paper_Space",y,b]])E(x,"BLOCK_RECORD",P,"AcDbBlockTableRecord",X),x(2,te),x(340,ae),x(70,4),x(280,1),x(281,0);x(0,"ENDTAB")}function S(x){x(0,"SECTION"),x(2,"BLOCKS");for(const[O,N]of[["*Model_Space",m],["*Paper_Space",y]])x(0,"BLOCK"),x(5,t()),x(330,N),x(100,"AcDbEntity"),x(8,"0"),x(100,"AcDbBlockBegin"),x(2,O),x(70,0),x(10,0),x(20,0),x(30,0),x(3,O),x(1,""),x(0,"ENDBLK"),x(5,t()),x(330,N),x(100,"AcDbEntity"),x(8,"0"),x(100,"AcDbBlockEnd");x(0,"ENDSEC")}function A(x,O,N,k,P=!1){x(0,P?"ACDBDICTIONARYWDFLT":"DICTIONARY"),x(5,O),x(330,N),x(100,"AcDbDictionary"),x(280,0),x(281,1);for(const[te,X]of k)x(3,te),x(350,X);P&&(x(100,"AcDbDictionaryWithDefault"),x(340,f))}function I(x,O,N,k,P){x(0,"LAYOUT"),x(5,N),x(330,p),x(100,"AcDbPlotSettings"),x(1,""),x(4,""),x(6,"");for(const te of[40,41,42,43])x(te,0);x(44,r),x(45,s);for(const te of[46,47,48,49,140,141])x(te,0);x(142,1),x(143,1),x(70,P===0?1024:0),x(72,1),x(73,0),x(74,5),x(7,""),x(75,16),x(76,0),x(77,2),x(78,300),x(147,1),x(148,0),x(149,0),x(100,"AcDbLayout"),x(1,O),x(70,1),x(71,P),x(10,0),x(20,0),x(11,r),x(21,s),x(12,0),x(22,0),x(32,0),x(14,0),x(24,0),x(34,0),x(15,r),x(25,s),x(35,0),x(146,0),x(13,0),x(23,0),x(33,0),x(16,1),x(26,0),x(36,0),x(17,0),x(27,1),x(37,0),x(76,1),x(330,k)}function L(x){x(0,"SECTION"),x(2,"OBJECTS"),A(x,o,"0",[["ACAD_GROUP",l],["ACAD_LAYOUT",p],["ACAD_PLOTSTYLENAME",g]]),A(x,l,o,[]),A(x,p,o,[["Model",u],["Layout1",b]]),A(x,g,o,[["Normal",f]],!0),x(0,"ACDBPLACEHOLDER"),x(5,f),x(330,g),I(x,"Model",u,m,0),I(x,"Layout1",b,y,1),x(0,"ENDSEC")}function C(x){x(0,"SECTION"),x(2,"CLASSES");for(const[O,N,k]of[["LAYOUT","AcDbLayout",2],["ACDBDICTIONARYWDFLT","AcDbDictionaryWithDefault",1],["ACDBPLACEHOLDER","AcDbPlaceHolder",1]])x(0,"CLASS"),x(1,O),x(2,N),x(3,"ObjectDBX Classes"),x(90,0),x(91,k),x(280,0),x(281,0);x(0,"ENDSEC")}return{modelSpace:m,normalPlotStyle:f,beginTable:v,tableRecord:E,writeViewport:R,writeRemainingTables:T,writeBlocks:S,writeObjects:L,writeClasses:C}}function Wu(t){if(!Number.isFinite(t))throw new Error("A PDF coordinate is not a finite number.");return Number(t.toFixed(7)).toString()}function vS(t){return t.replace(/[\r\n\t]/g," ").replace(/\\/g,"\\\\").replace(/[^\x20-\x7e]/g,r=>`\\U+${r.charCodeAt(0).toString(16).toUpperCase().padStart(4,"0")}`)}const Ay=/[<>\/\\":;?*|,=\u0000-\u001f\u007f]/;function Jb(t){const r=t.replace(/^\uFEFF/,"").split(/\r?\n/);for(;r.at(-1)==="";)r.pop();if(!r.length||r.length%2!==0)throw new Error("DXF export rejected: the output does not contain complete group-code/value pairs.");const s=[];for(let o=0;o<r.length;o+=2){const l=Number(r[o].trim());if(!/^\d+$/.test(r[o].trim())||!Number.isInteger(l)||r[o+1]===void 0)throw new Error(`DXF export rejected: malformed group-code/value pair at line ${o+1}.`);s.push({code:l,value:r[o+1]})}if(s.at(-1)?.code!==0||s.at(-1)?.value!=="EOF")throw new Error("DXF export rejected: the output is incomplete (missing EOF).");return s}function ES(t,r,s=0){return!t||t.trim()!==t||t.length>255?!1:r==="BLOCK_RECORD"&&/^\*[A-Za-z0-9_.$-]+$/.test(t)||r==="VPORT"&&t.toUpperCase()==="*ACTIVE"?!0:s&16&&t.includes("|")?t.split("|").every(o=>o.length>0&&!Ay.test(o)):!Ay.test(t)}function ev(t,r,s,o=[]){const l=new Set;let p=!1,g=!1;for(let f=0;f<t.length;f+=1){const m=t[f];if(m.code===0&&m.value==="SECTION"&&t[f+1]?.code===2&&t[f+1]?.value==="TABLES"){p=!0,g=!0,f+=1;continue}if(!p)continue;if(m.code===0&&m.value==="ENDSEC"){p=!1;continue}if(m.code!==0||m.value!=="TABLE")continue;const y=t[f+1];if(y?.code!==2||!y.value.trim())throw new Error("DXF export rejected: a symbol table has a blank or missing table name.");const u=y.value.toUpperCase();if(l.has(u))throw new Error(`DXF export rejected: the ${u} symbol table is duplicated.`);l.add(u);const b=new Set;let v=f+1;for(;v<t.length&&t[v].code!==0;)v+=1;const E=new Set;for(let S=v;S<t.length&&!(t[S].code===0&&["ENDTAB","ENDSEC"].includes(t[S].value));S+=1)t[S].code===2&&t[S].value.trim()&&E.add(t[S].value.toUpperCase());let R=0,T=!1;for(;v<t.length&&t[v].code===0;){if(t[v].value==="ENDTAB"){T=!0,f=v;break}if(t[v].value==="ENDSEC")break;R+=1;let S=v+1;for(;S<t.length&&t[S].code!==0;)S+=1;if(t[v].value!==u)throw new Error(`DXF export rejected: ${u} contains an unexpected ${t[v].value} record at line ${v*2+2}.`);let A=-1,I=0,L="";for(let k=v+1;k<S;k+=1){if(t[k].code===2){if(A>=0)throw new Error(`DXF export rejected: ${u} record has multiple name fields at line ${k*2+1}.`);A=k}t[k].code===70&&(I=Number(t[k].value)),t[k].code===3&&(L=t[k].value)}const C=A>=0?t[A].value:"",x=!C.trim();let O=C;if(u==="STYLE"&&(I&1)!==0){const k=(A>=0?A:v)*2+2;if(A<0)throw new Error(`DXF export rejected: STYLE shape-file record is missing its group-2 name field at line ${k}.`);if(!L.trim())throw new Error(`DXF export rejected: STYLE shape-file record has no font file in group 3 at line ${k}.`);if(C!==""){if(!r)throw new Error(`DXF export rejected: STYLE shape-file record must have an empty name per DXF format at line ${k}.`);o.push({table:u,line:k,previousName:C,name:""}),t[A].value="",O=""}}else if(x||!ES(C,u,I)){const k=(A>=0?A:v)*2+2;if(!x||!["STYLE","DIMSTYLE"].includes(u))throw new Error(`DXF export rejected: ${u} table record ${R} has ${x?"a blank name":`an invalid name ${JSON.stringify(C)}`} at line ${k}. Correct the source value before exporting.`);if(!r)throw new Error(`DXF export rejected: ${u} table record ${R} still has ${x?"a blank name":"an invalid name"} after repair at line ${k}.`);const P=u==="DIMSTYLE"?"AUTOMATION_DIMSTYLE":"AUTOMATION_TEXTSTYLE";O=P;let te=2;for(;E.has(O.toUpperCase());)O=`${P}_${te++}`;if(E.add(O.toUpperCase()),o.push({table:u,line:k,previousName:C,name:O}),A>=0)t[A].value=O;else{let X=v+1;for(;X<S&&[5,105,330,100].includes(t[X].code);)X+=1;s.push({index:X,pair:{code:2,value:O}})}}if(O){const k=O.toUpperCase();if(b.has(k))throw new Error(`DXF export rejected: ${u} table record ${R} duplicates the name ${JSON.stringify(O)}.`);b.add(k)}v=S}if(!T)throw new Error(`DXF export rejected: the ${u} symbol table is missing ENDTAB.`)}if(!g)throw new Error("DXF export rejected: the output has no TABLES section to validate.");if(p)throw new Error("DXF export rejected: TABLES section is missing ENDSEC.");for(const f of["STYLE","DIMSTYLE"])if(!l.has(f))throw new Error(`DXF export rejected: the required ${f} symbol table is missing.`)}function wS(t){return tv(t).dxf}function tv(t){const r=Jb(t),s=[],o=[];ev(r,!0,s,o),s.sort((p,g)=>g.index-p.index);for(const p of s)r.splice(p.index,0,p.pair);const l=`${r.flatMap(({code:p,value:g})=>[String(p),g]).join(`\r
`)}\r
`;return ef(l),{dxf:l,repairs:o}}function ef(t){ev(Jb(t),!1,[])}function xS(t){const r=Number.parseInt(t.replace("#",""),16);return Number.isFinite(r)?r:0}function AD(t,r,s){if(!Number.isFinite(r)||!Number.isFinite(s)||r<=0||s<=0)throw new Error("A DXF page must have positive finite dimensions.");const o=[],l=(A,I)=>o.push(String(A),typeof I=="number"?Wu(I):I);let p=256;const g=()=>(p++).toString(16).toUpperCase(),f=bS(g,r,s),m=new Map;for(const A of t)if(A.kind==="polyline"&&A.dash?.some(I=>I>0)){const I=A.dash.map(L=>Wu(L)).join(",");m.has(I)||m.set(I,{name:`PDF_DASH_${m.size+1}`,pattern:A.dash})}const y=A=>A.trim()||"0",u=A=>{l(5,g()),l(330,f.modelSpace),l(100,"AcDbEntity"),l(67,0),l(410,"Model"),l(8,y(A.layer));const I=xS(A.color);(I>>16&255)<16&&(I>>8&255)<16&&(I&255)<16?l(62,7):(l(62,256),l(420,I)),A.opacity!==void 0&&A.opacity<1&&l(440,33554432|Math.round(Math.max(0,A.opacity)*255))};f.writeClasses(l),l(0,"SECTION"),l(2,"TABLES"),f.writeViewport(l);const b=f.beginTable(l,"LTYPE",3+m.size);for(const A of["BYBLOCK","BYLAYER","CONTINUOUS"])f.tableRecord(l,"LTYPE",b,"AcDbLinetypeTableRecord"),l(2,A),l(70,0),l(3,A==="CONTINUOUS"?"Solid line":""),l(72,65),l(73,0),l(40,0);for(const{name:A,pattern:I}of m.values()){const L=I.length%2?[...I,...I]:I;f.tableRecord(l,"LTYPE",b,"AcDbLinetypeTableRecord"),l(2,A),l(70,0),l(3,"Source PDF dash pattern"),l(72,65),l(73,L.length),l(40,L.reduce((C,x)=>C+Math.abs(x),0)),L.forEach((C,x)=>{l(49,x%2?-C:C),l(74,0)})}l(0,"ENDTAB");const v=[...new Set(["0",...t.map(A=>y(A.layer))])],E=f.beginTable(l,"LAYER",v.length);for(const A of v)f.tableRecord(l,"LAYER",E,"AcDbLayerTableRecord"),l(2,A),l(70,0),l(62,7),l(6,"CONTINUOUS"),l(290,1),l(370,-3),l(390,f.normalPlotStyle);l(0,"ENDTAB");const R=f.beginTable(l,"STYLE",1),T=f.tableRecord(l,"STYLE",R,"AcDbTextStyleTableRecord");l(2,Xu),l(70,0),l(40,0),l(41,1),l(50,0),l(71,0),l(42,2.5),l(3,"txt.shx"),l(4,""),l(0,"ENDTAB"),f.writeRemainingTables(l,T),l(0,"ENDSEC"),f.writeBlocks(l),l(0,"SECTION"),l(2,"ENTITIES");for(const A of t)if(A.kind==="polyline"){if(A.points.length<2)continue;l(0,"LWPOLYLINE"),u(A),l(370,A.lineWeight);const I=A.dash?.length?m.get(A.dash.map(L=>Wu(L)).join(",")):void 0;I&&l(6,I.name),l(100,"AcDbPolyline"),l(90,A.points.length),l(70,(A.closed?1:0)|(I?128:0));for(const L of A.points)l(10,L.x),l(20,L.y)}else if(A.kind==="hatch"){const I=A.loops.filter(L=>L.length>=3);if(!I.length)continue;l(0,"HATCH"),u(A),l(100,"AcDbHatch"),l(10,0),l(20,0),l(30,0),l(210,0),l(220,0),l(230,1),l(2,"SOLID"),l(70,1),l(71,0),l(91,I.length);for(const L of I){l(92,2),l(72,0),l(73,1),l(93,L.length);for(const C of L)l(10,C.x),l(20,C.y);l(97,0)}l(75,0),l(76,1),l(98,0)}else{if(!A.text.trim()||!(A.height>0))continue;const I=A.text.match(/[\s\S]{1,180}/g)??[];let L=0;for(const C of I){const x=L/A.text.length,O=(L+C.length)/A.text.length,N={x:A.start.x+(A.end.x-A.start.x)*x,y:A.start.y+(A.end.y-A.start.y)*x},k={x:A.start.x+(A.end.x-A.start.x)*O,y:A.start.y+(A.end.y-A.start.y)*O};l(0,"TEXT"),u(A),l(100,"AcDbText"),l(10,N.x),l(20,N.y),l(30,0),l(40,A.height),l(1,vS(C)),l(50,A.rotation),l(7,Xu),l(72,Math.hypot(k.x-N.x,k.y-N.y)>1e-8?5:0),l(11,k.x),l(21,k.y),l(31,0),l(100,"AcDbText"),l(73,0),L+=C.length}}l(0,"ENDSEC"),f.writeObjects(l),l(0,"EOF");const S=o.splice(0);return l(0,"SECTION"),l(2,"HEADER"),l(9,"$ACADVER"),l(1,"AC1018"),l(9,"$DWGCODEPAGE"),l(3,"ANSI_1252"),l(9,"$HANDSEED"),l(5,p.toString(16).toUpperCase()),l(9,"$INSUNITS"),l(70,4),l(9,"$MEASUREMENT"),l(70,1),l(9,"$INSBASE"),l(10,0),l(20,0),l(30,0),l(9,"$EXTMIN"),l(10,0),l(20,0),l(30,0),l(9,"$EXTMAX"),l(10,r),l(20,s),l(30,0),l(9,"$LIMMIN"),l(10,0),l(20,0),l(9,"$LIMMAX"),l(10,r),l(20,s),l(9,"$TILEMODE"),l(70,1),l(9,"$CTAB"),l(1,"Model"),l(9,"$CLAYER"),l(8,"0"),l(9,"$CELTYPE"),l(6,"BYLAYER"),l(9,"$TEXTSTYLE"),l(7,Xu),l(9,"$CECOLOR"),l(62,256),l(9,"$LTSCALE"),l(40,1),l(9,"$CELTSCALE"),l(40,1),l(9,"$PSLTSCALE"),l(70,0),l(0,"ENDSEC"),wS(`${o.concat(S).join(`\r
`)}\r
`)}const SS=["LTYPE","LAYER","STYLE","APPID","DIMSTYLE","BLOCK_RECORD"];function TS(t){const r=t.replace(/^\uFEFF/,"").split(/\r\n|\n|\r/);for(;r.at(-1)==="";)r.pop();if(!r.length||r.length%2!==0)throw new Error("DXF structural repair rejected: incomplete group-code/value pairs.");const s=[];for(let o=0;o<r.length;o+=2){const l=Number(r[o].trim());if(!/^\d+$/.test(r[o].trim())||!Number.isInteger(l))throw new Error(`DXF structural repair rejected: invalid group code at line ${o+1}.`);s.push({code:l,value:r[o+1]})}return s}function AS(t){return`${t.flatMap(({code:r,value:s})=>[String(r),s]).join(`\r
`)}\r
`}function DS(t){const r=TS(t),s=new Map;let o="",l=-1;for(let T=0;T<r.length;T+=1){const S=r[T];if(S.code===0&&S.value.trim().toUpperCase()==="SECTION"&&r[T+1]?.code===2){o=r[++T].value.trim().toUpperCase();continue}if(S.code===0&&S.value.trim().toUpperCase()==="ENDSEC"){o==="TABLES"&&(l=T),o="";continue}if(o!=="TABLES"||S.code!==0||S.value.trim().toUpperCase()!=="TABLE")continue;const A=r[T+1]?.code===2?r[T+1].value.trim().toUpperCase():"";if(!A)throw new Error("DXF structural repair rejected: a TABLES record has no table name.");let I=T+1;for(;I<r.length&&!(r[I].code===0&&r[I].value.trim().toUpperCase()==="ENDTAB");)I+=1;if(I>=r.length)throw new Error(`DXF structural repair rejected: ${A} table is missing ENDTAB.`);s.set(A,{start:T,end:I,name:A})}if(l<0)throw new Error("DXF structural repair rejected: TABLES section is missing ENDSEC.");for(const T of SS)if(!s.has(T))throw new Error(`DXF structural repair rejected: required ${T} symbol table is missing; re-save the source as a modern ASCII DXF.`);const p=new Set(r.filter(T=>T.code===5||T.code===105).map(T=>T.value.trim().toUpperCase()).filter(T=>/^[0-9A-F]+$/.test(T)));let g=0n;for(const T of p){const S=BigInt(`0x${T}`);S>g&&(g=S)}const f=()=>{do g+=1n;while(p.has(g.toString(16).toUpperCase()));const T=g.toString(16).toUpperCase();return p.add(T),T},m=(...T)=>{const S=[];for(let A=0;A<T.length;A+=2)S.push({code:Number(T[A]),value:String(T[A+1])});return S},y=[],u=T=>m(0,"TABLE",2,T,5,f(),330,"0",100,"AcDbSymbolTable",70,0,0,"ENDTAB"),b=()=>{const T=f();return m(0,"TABLE",2,"VPORT",5,T,330,"0",100,"AcDbSymbolTable",70,1,0,"VPORT",5,f(),330,T,100,"AcDbSymbolTableRecord",100,"AcDbViewportTableRecord",2,"*ACTIVE",70,0,10,0,20,0,11,1,21,1,12,0,22,0,13,0,23,0,14,10,24,10,15,10,25,10,16,0,26,0,36,1,17,0,27,0,37,0,40,1e3,41,1,42,50,43,0,44,0,50,0,51,0,71,0,72,1e3,73,1,74,3,75,0,76,0,77,0,78,0,281,0,0,"ENDTAB")},v=["VPORT","VIEW","UCS"].filter(T=>!s.has(T));for(const T of v){const S=T==="VPORT"?b():u(T);r.splice(l,0,...S),l+=S.length,y.push(T)}const E=s.get("VPORT");if(E){let T=!1;for(let S=E.start+1;S<E.end;S+=1){if(r[S].code!==0||r[S].value.trim().toUpperCase()!=="VPORT")continue;let A=S+1;for(;A<E.end&&r[A].code!==0;)A+=1;if(r.slice(S,A).some(I=>I.code===2&&I.value.trim().toUpperCase()==="*ACTIVE")){T=!0;break}S=A-1}if(!T){const S=r.findIndex((x,O)=>O>E.start&&O<E.end&&x.code===0),A=r.slice(E.start+1,S).find(x=>x.code===5)?.value.trim();if(!A)throw new Error("DXF structural repair rejected: VPORT table header has no handle.");const I=r.findIndex((x,O)=>O>E.start&&O<S&&x.code===70);I<0?r.splice(S,0,{code:70,value:"1"}):r[I].value=String(Number(r[I].value)+1);const L=m(0,"VPORT",5,f(),330,A,100,"AcDbSymbolTableRecord",100,"AcDbViewportTableRecord",2,"*ACTIVE",70,0,10,0,20,0,11,1,21,1,12,0,22,0,13,0,23,0,14,10,24,10,15,10,25,10,16,0,26,0,36,1,17,0,27,0,37,0,40,1e3,41,1,42,50,43,0,44,0,50,0,51,0,71,0,72,1e3,73,1,74,3,75,0,76,0,77,0,78,0,281,0),C=r.findIndex((x,O)=>O>E.start&&x.code===0&&x.value.trim().toUpperCase()==="ENDTAB");r.splice(C,0,...L),y.push("VPORT:*ACTIVE")}}if(!y.length)return{dxf:t,addedTables:y};const R=AS(r);return ef(R),{dxf:R,addedTables:y}}function co(t){if(t.byteLength>50*1024*1024)throw new Error("DXF repair limit is 50 MB per file. The original file was not changed.");let r="";const s=t[0]===239&&t[1]===187&&t[2]===191?3:0;for(let f=s;f<t.length;f+=16384)r+=String.fromCharCode(...t.subarray(f,f+16384));if(r.startsWith("AutoCAD Binary DXF"))throw new Error("Binary DXF cannot be repaired in this browser. Save an ASCII DXF copy in AutoCAD first.");const o=tv(r),l=DS(o.dxf);if(!o.repairs.length&&!l.addedTables.length)return{content:t,repairs:[],addedTables:[]};const p=l.addedTables.length?l.dxf:o.dxf,g=new Uint8Array(p.length);for(let f=0;f<p.length;f+=1)g[f]=p.charCodeAt(f);return{content:g,repairs:o.repairs,addedTables:l.addedTables}}function NS(){const[t,r]=j.useState(""),[s,o]=j.useState(!1),[l,p]=j.useState(!1),g=j.useRef(null);async function f(m){o(!0),p(!1),r("");try{const y=co(new Uint8Array(await m.arrayBuffer())),u=new Blob([new Uint8Array(y.content)],{type:"application/dxf"}),b=URL.createObjectURL(u),v=document.createElement("a");v.href=b,v.download="REPAIRED_DRAWING.dxf",document.body.appendChild(v),v.click(),v.remove(),window.setTimeout(()=>URL.revokeObjectURL(b),1e4),r(`${y.repairs.length} symbol-table name(s) repaired; validated copy downloaded. Original file unchanged. AutoCAD open test still required.`)}catch(y){p(!0),r(y instanceof Error?y.message:"DXF repair failed. No download was created.")}finally{o(!1)}}return c.jsxs("div",{className:"dxf-repair-control",children:[c.jsx("button",{className:"btn",type:"button",disabled:s,onClick:()=>g.current?.click(),children:s?"Checking DXF…":"Repair an existing DXF"}),c.jsx("input",{ref:g,type:"file",accept:".dxf",disabled:s,"aria-label":"DXF to repair",hidden:!0,onChange:m=>{const y=m.target.files?.[0];m.target.value="",y&&f(y)}}),c.jsx("p",{children:"Local only · Repairs blank ordinary STYLE/DIMSTYLE names and preserves anonymous SHX shape-font STYLE records as DXF requires. Geometry, layers and SHX definitions stay unchanged. Maximum 50 MB."}),t&&c.jsx("p",{role:l?"alert":"status",children:t})]})}function Ku(t){const r=t.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);for(const s of[/^(?:drawing|dwg|drg)\.?\s*(?:number|no\.?|#)\s*[:：-]?\s*(.*)$/i,/^(?:drawing\s*(?:title|name)|title)\s*[:：-]?\s*(.*)$/i]){const o=new Set;if(r.forEach((l,p)=>{const g=l.match(s);if(!g)return;const f=(g[1]||r[p+1]||"").trim();f&&f.length<=120&&!/^(?:rev(?:ision)?|scale|sheet|date|drawn|checked|drawing|dwg|title)\b/i.test(f)&&o.add(f)}),o.size===1)return[...o][0];if(o.size>1)return null}return null}function Ri(t){const r=t.normalize("NFKC").replace(/[<>:"/\\|?*\u0000-\u001f]/g,"_").replace(/\s+/g," ").replace(/[. ]+$/g,"").trim().slice(0,120).replace(/[. ]+$/g,"");return/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(r)?`_${r}`:r}function CS(t){for(const[r,s]of t.entries())if(s.drawingNumbersReviewed&&(s.pageDrawingNames?.length!==s.pageCount||s.pageDrawingNames.some(o=>typeof o!="string"||!Ri(o))))throw new Error(`PDF ${r+1}: enter and confirm a drawing number for every page. Generic output filenames are not allowed.`)}function RS(t){const r=[],s=/^(?:(?:drawing|dwg|drg)\.?\s*(?:number|no\.?|#|title|name)|title)\s*[:：-]?\s*$/i,o=l=>l.match(/\b(?:[A-Z]{1,6}\d{0,4}[-_/][A-Z0-9]+(?:[-_/][A-Z0-9]+)*|\d{3,}[-_/][A-Z0-9]+(?:[-_/][A-Z0-9]+)*)\b/i)?.[0]??null;for(const l of t){if(Ku(l.text)){r.push(l.text);continue}if(!s.test(l.text.trim()))continue;const g=Math.max(l.height,1),f=(u,b)=>{if(u===l||!u.text.trim()||s.test(u.text.trim()))return!1;const v=u.x-(l.x+l.width),E=l.y-u.y;return b?Math.abs(u.y-l.y)<=g*.6&&v>=-g&&v<=g*10:E>g*.6&&E<=g*3&&Math.abs(u.x-l.x)<=g*3},m=t.filter(u=>f(u,!0)).sort((u,b)=>u.x-b.x);if(m.length){const u=`${l.text}
${m.map(R=>R.text).join(" ")}`,b=Ku(u),v=b&&o(b),E=t.filter(R=>f(R,!1)&&!/\b(?:last\s+saved|date|revision|rev)\b/i.test(R.text)).map(R=>o(R.text)).some(R=>R&&v&&R.toUpperCase()!==v.toUpperCase());b&&!E&&r.push(u);continue}const y=t.filter(u=>f(u,!1));y.length===1&&r.push(`${l.text}
${y[0].text}`)}return Ku(r.join(`
`))}function tf(t){const r=new Set(["project_title_block"]);return t.map((s,o)=>Array.from({length:s.pageCount},(l,p)=>{const g=`doc-${String(o+1).padStart(2,"0")}_page-${String(p+1).padStart(3,"0")}`;let f=Ri(s.pageDrawingNames?.[p]??"")||`drawing-batch_${g}`;/_working-\d+$/i.test(f)&&(f=`sheet_${f}`);let m=f,y=0;for(;r.has(m.toLowerCase());)m=`${f}_${g}${y?`_${y}`:""}`,y++;return r.add(m.toLowerCase()),`${m}.dwg`}))}function av(t){return t.length>0&&t.every(r=>r.pageDrawingNames.length===r.pageCount&&r.pageDrawingNames.every(s=>!!Ri(s)))}function _S({review:t,disabled:r,onChange:s}){const o=tf(t.documents),l=av(t.documents);return c.jsxs("fieldset",{className:"pdf-trust-note",style:{display:"block",marginBottom:12},disabled:r,"data-testid":"runner-drawing-number-review",children:[c.jsx("legend",{children:"DWG filenames · verify each PDF drawing number"}),c.jsx("p",{children:"Copy the actual number printed on each PDF page. Bluebeam markup or outlined text may not be readable automatically. No generic filename will be used. Duplicate numbers get a unique page suffix."}),c.jsx("div",{style:{maxHeight:320,overflowY:"auto"},children:t.documents.map((p,g)=>c.jsxs("div",{children:[c.jsx("strong",{children:p.alias}),p.pageDrawingNames.map((f,m)=>c.jsxs("label",{style:{display:"block",margin:"8px 0"},children:["Page ",m+1," · drawing number",c.jsx("input",{className:"input",value:f,maxLength:120,required:!0,"aria-label":`${p.alias} page ${m+1} drawing number`,"aria-invalid":!Ri(f),placeholder:"Enter the drawing number printed on this page",style:{display:"block",width:"100%",marginTop:4},onChange:y=>s({...t,confirmed:!1,documents:t.documents.map((u,b)=>b===g?{...u,pageDrawingNames:u.pageDrawingNames.map((v,E)=>E===m?y.target.value:v)}:u)})}),c.jsx("small",{children:Ri(f)?`Output: ${o[g][m]}`:"Drawing number required — ZIP preparation is blocked."})]},m))]},p.sourceId))}),c.jsxs("label",{style:{display:"flex",alignItems:"start",gap:8,marginTop:12},children:[c.jsx("input",{type:"checkbox",checked:t.confirmed,disabled:!l,onChange:p=>s({...t,confirmed:p.target.checked})}),"I checked these numbers against the PDF pages."]})]})}const Bi=["itemTag","description","equipmentName","equipmentType","nominalDiameter","fluidService","lineSpec","fromTag","toTag","notes"];function so(t){if(!Array.isArray(t)||t.length>64)throw new Error("Use at most 64 explicit attribute rules.");const r=new Set;return t.map(s=>{const o=s,l=typeof o?.attributeTag=="string"?o.attributeTag.trim().toUpperCase():"";if(!/^[A-Z][A-Z0-9_-]{0,63}$/.test(l)||r.has(l))throw new Error("Attribute tags must be unique, nonblank CAD field names (for example TAG_NO).");if(!Bi.includes(o.edeField)||!["tag","text","number"].includes(o.valueType)||!["inside","above","below"].includes(o.textZone))throw new Error(`Attribute rule ${l} has an unsupported field, value type or text zone.`);return r.add(l),{attributeTag:l,edeField:o.edeField,valueType:o.valueType,textZone:o.textZone}})}function IS(t){const r=new Map;for(const s of t){const o=s.itemTag.trim().toUpperCase();if(!o)continue;const l=r.get(o)??new Set;l.add(s.stableId.toUpperCase()),r.set(o,l)}return[...r].filter(([,s])=>s.size>1).map(([s])=>s).sort()}const nv=t=>`pid-cad-attribute-rules:v1:${t||"legends-default"}`;function wp(t){const r=localStorage.getItem(nv(t));return r?so(JSON.parse(r)):[]}function LS(t,r){const s=new Map(so(t).map(o=>[o.attributeTag,o]));for(const o of so(r))s.set(o.attributeTag,o);return so([...s.values()])}function kS(t,r){return LS(wp(`${t}:legends-default`),r?wp(`${t}:${r}`):[])}function PS({scope:t}){const[r,s]=j.useState(()=>{try{return wp(t)}catch{return[]}}),[o,l]=j.useState(""),[p,g]=j.useState(!1);function f(m,y){s(u=>u.map((b,v)=>v===m?{...b,...y}:b)),g(!0),l("Unsaved changes: save these rules before downloading a runner.")}return c.jsxs("details",{className:"runner-group-hint",children:[c.jsx("summary",{children:"Block attributes · Arial Narrow text"}),c.jsx("p",{children:"Final text keeps its imported height and position. AutoCAD must have Arial Narrow installed. Global Legends attribute rules are inherited by every project automatically. Rules saved here override the same attribute tags only for this scope. No proven value means review—not guessing."}),r.map((m,y)=>c.jsxs("fieldset",{style:{marginBlock:8},children:[c.jsxs("legend",{children:["Attribute rule ",y+1]}),c.jsxs("label",{children:["Block field ",c.jsx("input",{"aria-label":`Attribute tag ${y+1}`,value:m.attributeTag,onChange:u=>f(y,{attributeTag:u.target.value})})]}),c.jsxs("label",{children:["EDE value ",c.jsx("select",{value:m.edeField,onChange:u=>f(y,{edeField:u.target.value}),children:Bi.map(u=>c.jsx("option",{children:u},u))})]}),c.jsxs("label",{children:["Expected type ",c.jsxs("select",{value:m.valueType,onChange:u=>f(y,{valueType:u.target.value}),children:[c.jsx("option",{value:"tag",children:"Tag"}),c.jsx("option",{value:"text",children:"Text"}),c.jsx("option",{value:"number",children:"Number"})]})]}),c.jsxs("label",{children:["PDF text location ",c.jsxs("select",{value:m.textZone,onChange:u=>f(y,{textZone:u.target.value}),children:[c.jsx("option",{value:"inside",children:"Inside symbol"}),c.jsx("option",{value:"above",children:"Above symbol"}),c.jsx("option",{value:"below",children:"Below symbol"})]})]}),c.jsx("button",{className:"btn subtle danger",type:"button",onClick:()=>{s(u=>u.filter((b,v)=>v!==y)),g(!0),l("Save to apply the removal.")},children:"Remove rule"})]},y)),c.jsx("button",{className:"btn subtle",type:"button",onClick:()=>{s(m=>[...m,{attributeTag:"TAG_NO",edeField:"itemTag",valueType:"tag",textZone:"above"}]),g(!0),l("Save rules before downloading a runner.")},disabled:r.length>=64,children:"Add attribute rule"})," ",c.jsx("button",{className:"btn primary",type:"button",disabled:!p,onClick:()=>{try{const m=so(r);localStorage.setItem(nv(t),JSON.stringify(m)),s(m),g(!1),l("Rules saved locally for this mapping scope.")}catch(m){l(m instanceof Error?m.message:"Rules could not be saved.")}},children:"Save rules"}),o&&c.jsx("p",{role:"status",children:o})]})}const Dy=128,na=1e-9;function wi(t,r,s){return(r[0]-t[0])*(s[1]-t[1])-(r[1]-t[1])*(s[0]-t[0])}function Ql(t,r,s){return Math.abs(wi(t,r,s))<=na&&s[0]>=Math.min(t[0],r[0])-na&&s[0]<=Math.max(t[0],r[0])+na&&s[1]>=Math.min(t[1],r[1])-na&&s[1]<=Math.max(t[1],r[1])+na}function OS(t,r,s,o){const l=wi(t,r,s),p=wi(t,r,o),g=wi(s,o,t),f=wi(s,o,r);return(l>na&&p<-na||l<-na&&p>na)&&(g>na&&f<-na||g<-na&&f>na)?!0:Math.abs(l)<=na&&Ql(t,r,s)||Math.abs(p)<=na&&Ql(t,r,o)||Math.abs(g)<=na&&Ql(s,o,t)||Math.abs(f)<=na&&Ql(s,o,r)}function jS(t){return t.reduce((r,s,o)=>{const l=t[(o+1)%t.length];return r+s[0]*l[1]-l[0]*s[1]},0)/2}function ms(t){const r=t.split(";").map(o=>o.trim()).filter(Boolean);if(r.length<3||r.length>Dy)throw new Error(`Enter 3-${Dy} valve-body outline points.`);const s=r.map((o,l)=>{const p=o.split(",").map(f=>f.trim());if(p.length!==2||!p[0]||!p[1])throw new Error(`Mask point ${l+1} must be written as X,Y.`);const g=[Number(p[0]),Number(p[1])];if(!g.every(Number.isFinite))throw new Error(`Mask point ${l+1} must contain finite X,Y values.`);return g});if(s.some((o,l)=>{const p=s[(l+1)%s.length];return Math.hypot(o[0]-p[0],o[1]-p[1])<=na}))throw new Error("The valve mask outline cannot contain duplicate adjacent points.");for(let o=0;o<s.length;o+=1){const l=(o+1)%s.length;for(let p=o+1;p<s.length;p+=1){const g=(p+1)%s.length;if(!(o===p||l===p||g===o)&&OS(s[o],s[l],s[p],s[g]))throw new Error("The valve mask outline must not cross or touch itself.")}}if(Math.abs(jS(s))<=na)throw new Error("The valve mask outline must enclose an area.");return s}function qS(t){return`(${t.map(([r,s])=>`(${r} ${s})`).join(" ")})`}const xp=["PFD","P&ID","Data sheet"],fs=["A0","A1","A2","A3","A4"],rv="pid-mapping-studio:cad-standards:v1";function Sp(){return{schemaVersion:"1.0.0",companyDefaults:{PFD:"A1","P&ID":"A1","Data sheet":"A4"},companyItems:[],projects:{},reviewCandidates:[],auditTrail:[]}}function MS(){return Sp()}function vs(t,r,s){return{id:`audit-${globalThis.crypto.randomUUID()}`,at:new Date().toISOString(),action:t,detail:r,...s?{projectName:s}:{}}}function Tp(t){if(!t||typeof t!="object")return!1;const r=t;return!!(typeof r.id=="string"&&typeof r.name=="string"&&typeof r.summary=="string"&&typeof r.sourceFile=="string"&&["titleBlock","layer","textStyle","linetype","dimensionStyle","symbol","directionArrow","legend"].includes(String(r.category))&&["extracted-dwg","approved-source-drawing","synthetic-demo"].includes(String(r.sourceKind))&&["company","project"].includes(String(r.scope))&&["reviewed","needs-review"].includes(String(r.reviewStatus))&&typeof r.canPromote=="boolean"&&Array.isArray(r.fields)&&r.fields.every(s=>typeof s?.label=="string"&&typeof s?.value=="string")&&(r.sheetSize===void 0||fs.includes(r.sheetSize))&&(r.scope!=="project"||typeof r.projectId=="string"&&typeof r.projectName=="string"))}function $S(t){if(!t||typeof t!="object")return!1;const r=t;return!!(typeof r.id=="string"&&Tp(r.item)&&["company","project","unclassified"].includes(String(r.proposedScope))&&typeof r.sourceGroup=="string"&&["needs-review","approved","dismissed"].includes(String(r.status))&&(r.proposedScope==="company"||typeof r.projectId=="string"&&typeof r.projectName=="string"))}function sv(t){if(!t||typeof t!="object")return!1;const r=t;return r.schemaVersion!=="1.0.0"||!r.companyDefaults||!r.companyItems||!Array.isArray(r.companyItems)||!r.projects||typeof r.projects!="object"||r.reviewCandidates!==void 0&&!Array.isArray(r.reviewCandidates)||!Array.isArray(r.auditTrail)||!xp.every(s=>fs.includes(r.companyDefaults[s]))||!r.companyItems.every(s=>Tp(s)&&s.scope==="company")||!(r.reviewCandidates??[]).every(s=>$S(s))||!r.auditTrail.every(s=>!!(s&&typeof s.id=="string"&&typeof s.at=="string"&&typeof s.action=="string"&&typeof s.detail=="string"))?!1:Object.entries(r.projects).every(([s,o])=>!!(s&&o&&typeof o.projectName=="string"&&o.defaults&&Object.entries(o.defaults).every(([l,p])=>xp.includes(l)&&fs.includes(p))&&Array.isArray(o.items)&&o.items.every(l=>Tp(l)&&l.scope==="project"&&l.projectId===s)))}const _i="cad-standards-changed";function Ii(t){if(!sv(t))throw new Error("CAD standards could not be saved because the library data is invalid.");try{window.localStorage.setItem(rv,JSON.stringify(t))}catch{throw new Error("This browser could not save the CAD standards locally. Export or back up the library before leaving this page.")}typeof window.dispatchEvent=="function"&&window.dispatchEvent(new Event(_i))}function qn(){let t;try{t=window.localStorage.getItem(rv)}catch{throw new Error("This browser could not read its local CAD standards library.")}if(t===null){const m=Sp();return Ii(m),m}let r;try{r=JSON.parse(t)}catch{throw new Error("The locally saved CAD standards library is not valid JSON. It was left unchanged.")}if(!sv(r))throw new Error("The locally saved CAD standards library has invalid fields. It was left unchanged.");const s={...r,reviewCandidates:r.reviewCandidates??[]},o=Sp(),l=o.companyItems.filter(m=>!s.companyItems.some(y=>y.id===m.id)),p=new Set(s.reviewCandidates.map(m=>m.id)),g=o.reviewCandidates.filter(m=>!p.has(m.id));if(!l.length&&!g.length)return s;const f={...s,companyItems:[...s.companyItems,...l],reviewCandidates:[...s.reviewCandidates,...g],auditTrail:[...s.auditTrail,vs("Source mappings added to review queue",`${g.length} anonymized source mappings were added as pending review. Existing approvals, dismissals, and project settings were preserved.`)]};return Ii(f),f}function ov(t,r,s){const o=[...t.companyItems.map(g=>({item:g,scopePriority:0})),...r?(t.projects[r]?.items??[]).map(g=>({item:g,scopePriority:2})):[]],l=new Map;for(const{item:g,scopePriority:f}of o){if(!["layer","textStyle","linetype","dimensionStyle"].includes(g.category)||g.sourceKind!=="extracted-dwg"||g.reviewStatus!=="reviewed")continue;const m=R=>g.fields.find(T=>T.label===R)?.value?.trim()??"",y=m("CAD name"),u=m("Source discipline");if(!y)throw new Error(`Reviewed Legends Library ${g.category} standard "${g.name}" has no CAD name. Re-extract it before generating the runner.`);if(!["Shared",s].includes(u))continue;const b=m("Extracted details"),v=`${g.category}:${y.toUpperCase()}`,E=l.get(v)??[];E.push({item:g,priority:f+(u===s?1:0),cadName:y,sourceDiscipline:u,detail:b}),l.set(v,E)}const p=[];for(const g of l.values()){const f=Math.max(...g.map(u=>u.priority)),m=g.filter(u=>u.priority===f).sort((u,b)=>u.item.id.localeCompare(b.item.id));if(new Set(m.map(u=>u.detail)).size>1){const u=m[0];throw new Error(`Conflicting reviewed Legends Library ${u.item.category} standards named "${u.cadName}" for ${u.sourceDiscipline}. Resolve the duplicate before generating the runner.`)}p.push(m[0].item)}return p.sort((g,f)=>g.category.localeCompare(f.category)||g.name.localeCompare(f.name))}function FS(t,r,s){const o=ov(t,r,s),l=(f,m)=>f.fields.find(y=>y.label===m)?.value?.trim()??"";if(!o.some(f=>f.category==="layer")||!o.some(f=>f.category==="textStyle"&&/(?:^|;)font=(?:[^;]*[\\/])?arial(?:n|narrow)(?:\.ttf)?(?:;|$)/i.test(l(f,"Extracted details"))))throw new Error("LEGENDS_LIBRARY_INCOMPLETE: reviewed CAD layers and Arial Narrow text styles are required. Import/review the private Legends Library once in this browser; company approvals then apply to every project automatically. No approximate runner was downloaded.");const p=new Set(o.map(f=>l(f,"Source drawing ID")).filter(Boolean)),g=t.reviewCandidates.filter(f=>f.status==="needs-review"&&["layer","textStyle","linetype","dimensionStyle"].includes(f.item.category)&&p.has(l(f.item,"Source drawing ID"))&&(f.proposedScope!=="project"||f.projectId===r)&&["Shared",s].includes(l(f.item,"Source discipline")));if(g.length)throw new Error(`LEGENDS_LIBRARY_INCOMPLETE: ${g.length} standard record(s) from the active Legends source still need review. Existing approvals were preserved; no partial standards runner was downloaded.`);return o}function US(t,r){return t.some(s=>s.category==="titleBlock"&&s.reviewStatus==="reviewed"&&(s.sheetSize===r||s.fields.some(o=>o.label==="Sheet size"&&o.value===r)))}function BS(t,r,s){if(t.companyDefaults[r]===s)return t;if(!US(t.companyItems,s))throw new Error(`Approve a company title-block mapping for ${s} before making it a company default.`);return{...t,companyDefaults:{...t.companyDefaults,[r]:s},auditTrail:[vs("Company sheet-size default changed",`${r} changed to ${s} after an approved company title-block mapping was available.`),...t.auditTrail]}}function pc(t,r,s,o=[],l){const p=t.reviewCandidates.find(E=>E.id===r);if(!p||p.status!=="needs-review")throw new Error("The selected source mapping is no longer awaiting review.");if(s==="company"&&p.proposedScope!=="company")throw new Error("Only a source classified for the Legends Library can be approved there.");if(s==="project"&&p.proposedScope==="company")throw new Error("Legends Library source mappings must be approved to the Legends Library.");if(l&&!(p.item.sourceKind==="extracted-dwg"&&["symbol","directionArrow"].includes(p.item.category)&&["symbol","directionArrow"].includes(l)))throw new Error("Only an extracted CAD block can be reviewed as a Direction Arrow or a standard symbol.");const g=l??p.item.category;let f=[...p.item.fields.filter(E=>!o.some(R=>R.label===E.label)),...o];if(g==="directionArrow"&&(f=f.filter(E=>!["Fallback category","Target CAD layer","Wipeout mask boundary"].includes(E.label))),g==="symbol"&&p.item.sourceKind==="extracted-dwg"&&(!f.some(E=>E.label==="Fallback category"&&E.value.trim())||!f.some(E=>E.label==="Block asset ID"&&E.value.trim())))throw new Error("A fallback category and locally extracted block file are required before approving this symbol.");if(g==="symbol"&&p.item.sourceKind==="extracted-dwg"&&f.find(E=>E.label==="Fallback category")?.value.trim().toLowerCase()==="valve"){const E=f.find(R=>R.label==="Wipeout mask boundary")?.value??"";try{ms(E)}catch(R){throw new Error(`A reviewed valve-body mask outline is required before approving this valve. ${R instanceof Error?R.message:"Check the X,Y point list."}`)}}if(g==="symbol"&&p.item.sourceKind==="extracted-dwg"){const E=f.find(A=>A.label==="Target CAD layer")?.value.trim()??"",R=f.find(A=>A.label==="Source discipline")?.value.trim()??"";if(!(s==="company"?t.companyItems:[...p.projectId?t.projects[p.projectId]?.items??[]:[],...t.companyItems]).some(A=>{if(A.category!=="layer"||A.sourceKind!=="extracted-dwg"||A.reviewStatus!=="reviewed")return!1;const I=A.fields.find(x=>x.label==="CAD name")?.value.trim()??"",L=A.fields.find(x=>x.label==="Source discipline")?.value.trim()??"",C=R==="Shared"?L==="Shared":L==="Shared"||L===R;return E&&E.toUpperCase()!=="0"&&I.toLowerCase()===E.toLowerCase()&&C}))throw new Error("Approve a compatible non-zero CAD layer before approving this symbol. Layer 0 cannot be used for block placement.")}const m={...p.item,category:g,fields:f,scope:s,reviewStatus:"reviewed",canPromote:!1,...s==="project"?{projectId:p.projectId,projectName:p.projectName}:{projectId:void 0,projectName:void 0}};let y=t.companyItems,u=t.projects;if(s==="company")y=[...t.companyItems.filter(E=>E.id!==m.id),m];else{const E=p.projectId,R=p.projectName;if(!E||!R)throw new Error("The isolated project scope is not available for this mapping.");const T=t.projects[E]??{projectName:R,defaults:{},items:[]};u={...t.projects,[E]:{...T,projectName:R,items:[...T.items.filter(S=>S.id!==m.id),m]}}}const b=t.reviewCandidates.map(E=>E.id===r?{...E,status:"approved"}:E),v=s==="company"?"Legends Library":`isolated ${p.projectName} library`;return{...t,companyItems:y,projects:u,reviewCandidates:b,auditTrail:[vs("Source mapping approved",`${g} mapping ${p.item.name} was approved to ${v}.`,p.projectName),...t.auditTrail]}}const Ap={EQUIP:{layerName:"EQUIP",fallbackCategory:"equipment"},F_EQUIP:{layerName:"f_Equip",fallbackCategory:"equipment"},F_INST:{layerName:"f_Inst",fallbackCategory:"instrument"},F_PIPE_INLINE:{layerName:"f_Pipe_Inline",fallbackCategory:"inline component"}};function Dp(t,r){return t.item.fields.find(s=>s.label===r)?.value.trim()??""}function zS(t,r,s){return[...t.filter(o=>o.label!==r),{label:r,value:s}]}function YS(t){const o=Dp(t,"Extracted details").match(/(?:^|;)sourceLayer=([^;]*)/i)?.[1]??Dp(t,"Source insert layer(s)");return[...new Set(o.split(",").map(l=>l.trim().toUpperCase()).filter(Boolean))]}function us(t){return t.fields.find(r=>r.label==="CAD name")?.value.trim()??""}function HS(t){return t.fields.find(r=>r.label==="Source drawing ID")?.value.trim()??""}function Ny(t){return t.fields.find(r=>r.label==="Extracted details")?.value.trim()??""}function iv(t){return t.fields.find(r=>r.label==="Source discipline")?.value.trim()??""}function VS(t,r){return t.category==="layer"&&t.sourceKind==="extracted-dwg"&&t.reviewStatus==="reviewed"&&t.scope==="company"&&us(t).toUpperCase()===r.toUpperCase()&&iv(t).toUpperCase()==="SHARED"}function GS(t,r,s){const o=new Set(r),l={unsupportedLayer:0,ambiguousLayer:0,missingAsset:0,missingLayer:0,invalidCandidate:0},p=t.reviewCandidates.filter(v=>v.status==="needs-review"&&v.proposedScope==="company"&&o.has(v.sourceGroup)),g=new Map,f=[];for(const v of p){if(v.item.category!=="symbol"||v.item.sourceKind!=="extracted-dwg")continue;const E=YS(v);if(E.length!==1){l.ambiguousLayer+=E.length>1?1:0,l.unsupportedLayer+=E.length===0?1:0;continue}const R=E[0].toUpperCase(),T=Ap[R];if(!T){l.unsupportedLayer+=1;continue}const S=Dp(v,"Block asset ID");if(!S||!s.has(S)){l.missingAsset+=1;continue}const A=`${v.sourceGroup}|${R}`;g.set(A,{sourceId:v.sourceGroup,layerName:T.layerName}),f.push({candidateId:v.id,sourceId:v.sourceGroup,layerKey:A,fallbackCategory:T.fallbackCategory,blockAssetId:S})}let m=t;const y=new Map;let u=0;for(const[v,E]of g){const R=m.companyItems.find(A=>A.category==="layer"&&A.sourceKind==="extracted-dwg"&&A.reviewStatus==="reviewed"&&HS(A)===E.sourceId&&us(A).toUpperCase()===E.layerName.toUpperCase());if(R){const A={...R,fields:zS(R.fields,"Source discipline","Shared")};m={...m,companyItems:m.companyItems.map(I=>I.id===R.id?A:I),reviewCandidates:m.reviewCandidates.map(I=>I.id===R.id?{...I,item:A}:I)},iv(R).toUpperCase()!=="SHARED"&&(u+=1),y.set(v,us(A));continue}const T=m.reviewCandidates.find(A=>A.status==="needs-review"&&A.proposedScope==="company"&&A.sourceGroup===E.sourceId&&A.item.category==="layer"&&A.item.sourceKind==="extracted-dwg"&&us(A.item).toUpperCase()===E.layerName.toUpperCase()),S=m.companyItems.find(A=>VS(A,E.layerName));if(S){const A=T?Ny(T.item):"",I=Ny(S);if(!T||A&&A===I){y.set(v,us(S));continue}l.invalidCandidate+=1;continue}if(!T){l.missingLayer+=1;continue}try{m=pc(m,T.id,"company",[{label:"Source discipline",value:"Shared"}]);const A=m.companyItems.find(L=>L.id===T.item.id),I=us(A||T.item);y.set(v,I),u+=1}catch{l.invalidCandidate+=1}}let b=0;for(const v of f){const E=y.get(v.layerKey);if(!E){l.missingLayer+=1;continue}try{m=pc(m,v.candidateId,"company",[{label:"Source discipline",value:"Shared"},{label:"Fallback category",value:v.fallbackCategory},{label:"Target CAD layer",value:E}]),b+=1}catch{l.invalidCandidate+=1}}return(u||b)&&(m={...m,auditTrail:[vs("Categorized CAD source batch approved",`${u} placement layer(s) and ${b} layer-matched symbol(s) approved for shared PFD/P&ID use.`),...t.auditTrail]}),{library:m,approvedLayers:u,approvedSymbols:b,skipped:l}}function XS(t,r,s){const o=t.companyItems.find(u=>u.id===r),l=Object.entries(t.projects).find(([,u])=>u.items.some(b=>b.id===r)),p=o??l?.[1].items.find(u=>u.id===r);if(!p||p.reviewStatus!=="reviewed")throw new Error("The selected approved CAD mapping is no longer available.");if(p.category!=="symbol"||p.sourceKind!=="extracted-dwg")throw new Error("Only reviewed extracted symbol mappings can be updated here.");const g=[...p.fields.filter(u=>!s.some(b=>b.label===u.label)),...s];if(g.find(u=>u.label==="Fallback category")?.value.trim().toLowerCase()==="valve")try{ms(g.find(u=>u.label==="Wipeout mask boundary")?.value??"")}catch(u){throw new Error(`A reviewed valve-body mask outline is required. ${u instanceof Error?u.message:"Check the X,Y point list."}`)}const f={...p,fields:g},m=o?t.companyItems.map(u=>u.id===r?f:u):t.companyItems,y=l?{...t.projects,[l[0]]:{...l[1],items:l[1].items.map(u=>u.id===r?f:u)}}:t.projects;return{...t,companyItems:m,projects:y,auditTrail:[vs("Reviewed valve mask updated",`The approved symbol mapping ${p.name} received a reviewed Wipeout mask outline.`,p.projectName),...t.auditTrail]}}function WS(t,r){const s=t.reviewCandidates.find(o=>o.id===r);if(!s||s.status!=="needs-review")throw new Error("The selected source mapping is no longer awaiting review.");return{...t,reviewCandidates:t.reviewCandidates.map(o=>o.id===r?{...o,status:"dismissed"}:o),auditTrail:[vs("Source mapping dismissed",`${s.item.category} mapping ${s.item.name} was dismissed from the review queue.`,s.projectName),...t.auditTrail]}}function KS(t,r,s,o,l){if(!r.trim()||!s.trim())throw new Error("Choose a project before saving its title-block override.");const p=t.projects[r]??{defaults:{},items:[]},g={...p.defaults,[o]:l},f=[...t.projects[r]?.items??[],...t.companyItems].find(b=>b.category==="titleBlock"&&b.reviewStatus==="reviewed"&&(b.sheetSize===l||b.fields.some(v=>v.label==="Sheet size"&&v.value===l)));if(!f)throw new Error(`Approve a title-block mapping for ${l} before saving this project default.`);const m=`project-default-${o.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,y={...f,id:m,name:`${l} · ${o} project default`,summary:`Project-only choice for ${o}. The company default remains ${t.companyDefaults[o]}.`,scope:"project",projectId:r,projectName:s,canPromote:!1,fields:[...f.fields,{label:"Override purpose",value:o},{label:"Project choice",value:l},{label:"Company default",value:t.companyDefaults[o]}]};return{...t,projects:{...t.projects,[r]:{projectName:s,defaults:g,items:[...p.items.filter(b=>b.id!==m),y]}},auditTrail:[vs("Project title-block override saved",`${o} set to ${l}; company default remains ${t.companyDefaults[o]}. Other project libraries are unchanged.`,s),...t.auditTrail]}}const Zu=4294967295,ZS=(()=>{const t=new Uint32Array(256);for(let r=0;r<t.length;r+=1){let s=r;for(let o=0;o<8;o+=1)s=s&1?3988292384^s>>>1:s>>>1;t[r]=s>>>0}return t})();function Qu(t,r){const s=new Uint8Array(t);return r(new DataView(s.buffer)),s}function Cy(t){return t.buffer instanceof ArrayBuffer?new Uint8Array(t.buffer,t.byteOffset,t.byteLength):t.slice().buffer}function QS(t,r){if(t.length===0)throw new Error("The runner ZIP contains no files.");if(t.length>65535)throw new Error("The local ZIP cannot contain more than 65,535 files.");const s=new TextEncoder,o=[],l=[];let p=0,g=0;for(const[m,y]of t.entries()){const u=s.encode(y.path),b=y.content.byteLength;if(!u.length||u.length>65535)throw new Error(`A runner ZIP path is empty or too long: ${y.path||"(empty path)"}`);if(b>Zu)throw new Error(`A file is too large for a standard ZIP archive: ${y.path}`);if(p+30+u.length+b>Zu)throw new Error("The runner ZIP is larger than the supported 4 GB ZIP limit.");let v=4294967295;for(let S=0;S<b;S+=1){const A=y.content[S];v=ZS[(v^A)&255]^v>>>8}const E=(v^4294967295)>>>0,R=Qu(30+u.length,S=>{S.setUint32(0,67324752,!0),S.setUint16(4,20,!0),S.setUint16(6,2048,!0),S.setUint16(8,0,!0),S.setUint16(10,0,!0),S.setUint16(12,33,!0),S.setUint32(14,E,!0),S.setUint32(18,b,!0),S.setUint32(22,b,!0),S.setUint16(26,u.length,!0),S.setUint16(28,0,!0),new Uint8Array(S.buffer,30,u.length).set(u)});o.push(R,Cy(y.content));const T=Qu(46+u.length,S=>{S.setUint32(0,33639248,!0),S.setUint16(4,20,!0),S.setUint16(6,20,!0),S.setUint16(8,2048,!0),S.setUint16(10,0,!0),S.setUint16(12,0,!0),S.setUint16(14,33,!0),S.setUint32(16,E,!0),S.setUint32(20,b,!0),S.setUint32(24,b,!0),S.setUint16(28,u.length,!0),S.setUint16(30,0,!0),S.setUint16(32,0,!0),S.setUint16(34,0,!0),S.setUint16(36,0,!0),S.setUint32(38,0,!0),S.setUint32(42,p,!0),new Uint8Array(S.buffer,46,u.length).set(u)});if(l.push(T),g+=T.length,p+=R.length+b,g>Zu)throw new Error("The runner ZIP index is larger than the supported 4 GB ZIP limit.")}const f=Qu(22,m=>{m.setUint32(0,101010256,!0),m.setUint16(4,0,!0),m.setUint16(6,0,!0),m.setUint16(8,t.length,!0),m.setUint16(10,t.length,!0),m.setUint32(12,g,!0),m.setUint32(16,p,!0),m.setUint16(20,0,!0)});return new Blob([...o,...l.map(Cy),f],{type:"application/zip"})}function JS(t){return QS(t)}function eT(t,r){return typeof Worker>"u"?Promise.reject(new Error("This browser cannot prepare a large runner ZIP in the background. Open the app in current Chrome or Edge and retry.")):new Promise((s,o)=>{let l;try{l=new Worker(new URL("/pid-mapping-studio-app/assets/zip-binary.worker-BYy3I0Xl.js",import.meta.url),{type:"module"})}catch{o(new Error("The background ZIP worker could not start. Refresh the app and retry in Chrome or Edge."));return}let p=!1;const g=window.setTimeout(()=>{f(new Error("Runner ZIP preparation exceeded 10 minutes. The current download was not created; try a smaller PDF batch."))},600*1e3),f=(m,y)=>{p||(p=!0,window.clearTimeout(g),l.terminate(),m?o(m):y?s(y):o(new Error("The background ZIP worker returned no download file.")))};l.onmessage=m=>{m.data.type==="progress"&&m.data.progress?r?.(m.data.progress):m.data.type==="complete"&&m.data.blob?f(void 0,m.data.blob):m.data.type==="error"&&f(new Error(m.data.message||"Runner ZIP preparation failed."))},l.onerror=m=>{m.preventDefault(),f(new Error(m.message||"The background ZIP worker failed."))};try{const m=new Set,y=t.map(u=>{let b,v=u.content.byteOffset,E=u.content.byteLength;if(u.content.buffer instanceof ArrayBuffer)b=u.content.buffer;else{const R=new Uint8Array(u.content);b=R.buffer,v=0,E=R.byteLength}return m.add(b),{path:u.path,buffer:b,byteOffset:v,byteLength:E}});l.postMessage({files:y},[...m])}catch(m){f(m instanceof Error?m:new Error("Runner files could not be sent to the ZIP worker."))}})}function tT(t,r,s){return t.filter(o=>(o.discipline===r||o.discipline==="Shared")&&(!s||o.category==="company-standard"||o.projectLabel===s))}const aT="pid-mapping-studio-local-cad-library",nT=3,Un="source-drawings",Bn="extracted-block-assets",Hr="project-title-blocks",lv=100*1024*1024;function rT(t,r){if(!/\.dwg$/i.test(t.trim()))throw new Error("Upload a standalone AutoCAD DWG title block. Save a DWT as DWG first.");if(r.byteLength>lv)throw new Error("The project title block is larger than the 100 MB local upload limit.");const s=new TextDecoder().decode(r.subarray(0,6));if(!/^AC10\d{2}$/.test(s))throw new Error("This file does not have a recognized AutoCAD DWG header.")}function An(){return typeof indexedDB>"u"?Promise.reject(new Error("This browser does not support local drawing-library storage.")):new Promise((t,r)=>{const s=indexedDB.open(aT,nT);s.onupgradeneeded=()=>{const o=s.result;o.objectStoreNames.contains(Un)||o.createObjectStore(Un,{keyPath:"id"}),o.objectStoreNames.contains(Bn)||o.createObjectStore(Bn,{keyPath:"id"}),o.objectStoreNames.contains(Hr)||o.createObjectStore(Hr,{keyPath:"projectId"})},s.onsuccess=()=>t(s.result),s.onerror=()=>r(s.error??new Error("The local drawing library could not be opened.")),s.onblocked=()=>r(new Error("The local drawing library is busy in another browser tab. Close the other tab and try again."))})}async function fc(){const t=await An();try{return await new Promise((r,s)=>{const l=t.transaction(Un,"readonly").objectStore(Un).getAll();l.onsuccess=()=>{const p=l.result;r(p.map(({id:g,label:f,category:m,discipline:y,format:u,bytes:b,projectLabel:v,standardsMaster:E})=>({id:g,label:f,category:m,discipline:y??"Shared",format:u??"DWG",bytes:b,...v?{projectLabel:v}:{},...E?{standardsMaster:!0}:{}})).sort((g,f)=>g.label.localeCompare(f.label)))},l.onerror=()=>s(l.error??new Error("The local drawing library could not be read."))})}finally{t.close()}}async function oo(t){const r=await An();try{return await new Promise((s,o)=>{const l=r.transaction(Un,"readonly").objectStore(Un).get(t);l.onsuccess=()=>{const p=l.result;if(!p){o(new Error("An approved mapping refers to a source DWG that is no longer in the local library."));return}s(new Uint8Array(p.content))},l.onerror=()=>o(l.error??new Error("The local source drawing could not be read."))})}finally{r.close()}}async function Np(t,r=!1){if(!t.length)return;const s=await An();try{await new Promise((o,l)=>{const p=s.transaction(Bn,"readwrite"),g=p.objectStore(Bn);for(const f of t){const m=g.get(f.id);m.onsuccess=()=>{const y=m.result;if(r&&y)return;const u={id:f.id,sourceId:f.sourceId,blockName:f.blockName,content:f.content.slice().buffer,format:f.format??y?.format??"DWG",...f.previewSvg===null?{}:f.previewSvg!==void 0?{previewSvg:f.previewSvg}:y?.previewSvg?{previewSvg:y.previewSvg}:{},...f.nearbyLabels!==void 0?{nearbyLabels:f.nearbyLabels}:y?.nearbyLabels?{nearbyLabels:y.nearbyLabels}:{},...f.labelMatchSkipped!==void 0?{labelMatchSkipped:f.labelMatchSkipped}:y?.labelMatchSkipped!==void 0?{labelMatchSkipped:y.labelMatchSkipped}:{},...f.labelMatchAmbiguous!==void 0?{labelMatchAmbiguous:f.labelMatchAmbiguous}:y?.labelMatchAmbiguous!==void 0?{labelMatchAmbiguous:y.labelMatchAmbiguous}:{},...f.sourcePlacements!==void 0?{sourcePlacements:f.sourcePlacements}:y?.sourcePlacements?{sourcePlacements:y.sourcePlacements}:{},...f.geometryDescriptor!==void 0?{geometryDescriptor:f.geometryDescriptor}:y?.geometryDescriptor?{geometryDescriptor:y.geometryDescriptor}:{}};g.put(u)}}p.oncomplete=()=>o(),p.onerror=()=>l(p.error??new Error("Extracted symbol blocks could not be saved locally.")),p.onabort=()=>l(p.error??new Error("Saving extracted symbol blocks was cancelled."))})}finally{s.close()}}async function sT(){const t=await An();try{return await new Promise((r,s)=>{const o=t.transaction(Bn,"readonly").objectStore(Bn).getAllKeys();o.onsuccess=()=>r(new Set(o.result.map(String))),o.onerror=()=>s(o.error??new Error("Local block availability could not be checked."))})}finally{t.close()}}async function cv(t){const r=await An();try{return await new Promise((s,o)=>{const l=r.transaction(Bn,"readonly").objectStore(Bn).get(t);l.onsuccess=()=>{const p=l.result;if(!p){s({nearbyLabels:[],labelMatchSkipped:!1});return}s({format:p.format??"DWG",...p.previewSvg?{previewSvg:p.previewSvg}:{},nearbyLabels:p.nearbyLabels??[],labelMatchSkipped:p.labelMatchSkipped??!1,...p.labelMatchAmbiguous?{labelMatchAmbiguous:!0}:{},...p.sourcePlacements?{sourcePlacements:p.sourcePlacements}:{},...p.geometryDescriptor?{geometryDescriptor:p.geometryDescriptor}:{}})},l.onerror=()=>o(l.error??new Error("The local block preview could not be read."))})}finally{r.close()}}async function dv(t){const r=await An();try{return await new Promise((s,o)=>{const l=r.transaction(Bn,"readonly").objectStore(Bn).get(t);l.onsuccess=()=>{const p=l.result;if(!p){o(new Error("An approved symbol block is missing from this browser’s local CAD library. Re-import its extraction package."));return}s(new Uint8Array(p.content))},l.onerror=()=>o(l.error??new Error("The approved symbol block could not be read locally."))})}finally{r.close()}}async function Rc(t){if(!t.trim())return null;const r=await An();try{return await new Promise((s,o)=>{const l=r.transaction(Hr,"readonly").objectStore(Hr).get(t);l.onsuccess=()=>s(l.result??null),l.onerror=()=>o(l.error??new Error("The project title block could not be read locally."))})}finally{r.close()}}function af(t,r){if(t.workspaceType&&t.workspaceType!==r)throw new Error(`This title block belongs to ${t.workspaceType}, not ${r}. Upload a separate title block for each workspace.`);return{projectId:t.projectId,workspaceType:r,titleBlockId:t.titleBlockId??`legacy-${t.projectId}-${t.uploadedAt}`,titleBlockPath:t.titleBlockPath??"PROJECT_TITLE_BLOCK.dwg",xrefName:t.xrefName??"P2DWG_PROJECT_TITLE_BLOCK",expectedSize:t.expectedSize??{widthMm:841,heightMm:594},version:t.version??1,bytes:t.bytes,uploadedAt:t.uploadedAt}}async function Ry(t,r){const s=await Rc(t);return s?af(s,r):null}async function oT(t,r){const s=await Rc(t);return s?{...af(s,r),content:new Uint8Array(s.content)}:null}async function iT(t,r,s,o){if(!t.trim())throw new Error("Select a project before uploading its title block.");if(!["PFD","P&ID"].includes(r))throw new Error("Choose either a PFD or P&ID workspace for this title block.");rT(s,o);const l=await Rc(t);if(l?.workspaceType&&l.workspaceType!==r)throw new Error(`This folder already has a ${l.workspaceType} title block. Keep PFD and P&ID title blocks in separate workspaces.`);const p=new Date().toISOString(),g=(l?.version??(l?1:0))+1,f={projectId:t,workspaceType:r,titleBlockId:globalThis.crypto?.randomUUID?.()??`title-block-${Date.now()}`,titleBlockPath:"PROJECT_TITLE_BLOCK.dwg",xrefName:"P2DWG_PROJECT_TITLE_BLOCK",expectedSize:{widthMm:841,heightMm:594},version:g,bytes:o.byteLength,uploadedAt:p,content:o.slice().buffer},m=await An();try{await new Promise((y,u)=>{const b=m.transaction(Hr,"readwrite");b.objectStore(Hr).put(f),b.oncomplete=()=>y(),b.onerror=()=>u(b.error??new Error("The project title block could not be saved locally.")),b.onabort=()=>u(b.error??new Error("Saving the project title block was cancelled."))})}finally{m.close()}return{...af(f,r)}}async function lT(t,r){if(!t.trim())return;const s=await Rc(t);if(s?.workspaceType&&s.workspaceType!==r)throw new Error(`This title block belongs to ${s.workspaceType}; it was not removed from the ${r} workspace.`);const o=await An();try{await new Promise((l,p)=>{const g=o.transaction(Hr,"readwrite");g.objectStore(Hr).delete(t),g.oncomplete=()=>l(),g.onerror=()=>p(g.error??new Error("The project title block could not be removed locally.")),g.onabort=()=>p(g.error??new Error("Removing the project title block was cancelled."))})}finally{o.close()}}async function cT(t){if(!t.length)return;const r=await An();try{await new Promise((s,o)=>{const l=r.transaction(Un,"readwrite"),p=l.objectStore(Un);for(const g of t){const f=g.content.slice().buffer,{content:m,...y}=g;p.put({...y,content:f,createdAt:new Date().toISOString()})}l.oncomplete=()=>s(),l.onerror=()=>o(l.error??new Error("The local drawing library could not be saved.")),l.onabort=()=>o(l.error??new Error("The local drawing library save was cancelled."))})}finally{r.close()}}async function dT(t,r){const s=await An();try{await new Promise((o,l)=>{const p=s.transaction(Un,"readwrite"),g=p.objectStore(Un),f=g.get(t);f.onsuccess=()=>{const m=f.result;if(!m){p.abort(),l(new Error("That source drawing is no longer in the local library."));return}g.put({...m,...r,standardsMaster:r.category==="company-standard"&&m.format==="DXF"?r.standardsMaster??m.standardsMaster:!1,projectLabel:r.projectLabel?.trim()||void 0})},f.onerror=()=>l(f.error??new Error("The source drawing could not be updated.")),p.oncomplete=()=>o(),p.onerror=()=>l(p.error??new Error("The source drawing update failed.")),p.onabort=()=>l(p.error??new Error("The source drawing update was cancelled."))})}finally{s.close()}}const uT=String.raw`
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
`;function pi(t,r){let s=0,o=!1,l=!1,p=0;for(let g=0;g<=t.length;g+=1){const f=t[g];if(o?l?l=!1:f==="\\"?l=!0:f==='"'&&(o=!1):f==='"'?o=!0:f==="("?p+=1:f===")"&&(p-=1),g===t.length||f===";"&&!o&&p===0){const m=t.slice(s,g).trim(),y=m.indexOf("=");if(m.slice(0,y).trim().toLowerCase()===r.toLowerCase())return m.slice(y+1).trim();s=g+1}}}function _y(t){if(/^nil$/i.test(t.trim()))return[];let r=0;const s=()=>{for(;/\s/.test(t[r]??"")&&r<t.length;)r+=1},o=m=>{if(s(),!t.startsWith(m,r))throw new Error("Invalid DXF property list.");r+=m.length},l=()=>{s();const m=t.slice(r).match(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i)?.[0];if(!m||!Number.isFinite(Number(m)))throw new Error("Invalid DXF numeric property.");return r+=m.length,Number(m)},p=()=>{o('"');let m="";for(;r<t.length;){const y=t[r++];if(y==='"')return m;if(y==="\\"){const u=t[r++];if(u!=="\\"&&u!=='"')throw new Error("Unsupported DXF string escape.");m+=u}else{if(y.charCodeAt(0)<32)throw new Error("Invalid control character in DXF property.");m+=y}}throw new Error("Unterminated DXF string.")};o("(");const g=[],f=new Set;for(;;){if(s(),t[r]===")"){r+=1;break}o("(");const m=l();if(!Number.isInteger(m)||f.has(m))throw new Error("Duplicate or invalid DXF property code.");f.add(m),o("."),s();const y=t[r]==='"'?p():l();if(o(")"),g.push([m,y]),g.length>200)throw new Error("Too many DXF properties.")}if(s(),r!==t.length)throw new Error("Unexpected code after DXF properties.");return g}function pT(t){return t>=40&&t<=99&&t!==70||t>=140&&t<=149||t>=170&&t<=179||t>=270&&t<=299||t>=370&&t<=389||t>=420&&t<=429||t>=440&&t<=459}function fT(t,r){const s=o=>{throw new Error(`Legends dimension style "${t}": ${o} Re-extract it with the current local extractor; partial dimension settings are not substituted.`)};pi(r,"format")!=="DXF_PROPERTIES_V1"&&s("complete DXF properties are missing."),pi(r,"recordComplete")!=="1"&&s("the complete native DXF table-record declaration is missing."),/^(?:\(\s*\)|nil)$/i.test(pi(r,"unsupportedCodes")??"")||s("unsupported source properties were reported.");try{const o=_y(pi(r,"dxfData")??""),l=_y(pi(r,"resources")??"");return o.every(([p,g])=>pT(p)&&typeof g=="number"||[3,4].includes(p)&&typeof g=="string")||s("invalid property type."),l.every(([p,g])=>p>=340&&p<=347&&typeof g=="string"&&g.trim())||s("invalid named resource."),l.some(([p])=>p===340)||s("the source text-style reference is missing."),{properties:o,resources:l}}catch(o){if(o instanceof Error&&o.message.startsWith("Legends dimension style"))throw o;return s(o instanceof Error?o.message:"invalid DXF properties.")}}const hT=String.raw`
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
`;function gT(t){return`
(defun ${t}-dimension-property-code-p (code)
  (or (and (>= code 40) (<= code 99) (/= code 70))
      (and (>= code 140) (<= code 149)) (and (>= code 170) (<= code 179))
      (and (>= code 270) (<= code 299)) (and (>= code 340) (<= code 347))
      (and (>= code 370) (<= code 389)) (and (>= code 420) (<= code 429))
      (and (>= code 440) (<= code 459)) (member code '(3 4))))
(defun ${t}-apply-dimension-standards (/ spec name pairs pair code resource table reference entity data expected)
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
          '(lambda (entry) (${t}-dimension-property-code-p (car entry))) (entget entity)))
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
    (${t}-batch-log (strcat "CAD_DIMENSION_STANDARD_APPLIED|" name
      "|PROPERTIES=" (itoa (length pairs))
      "|OMITTED_PROPERTIES=NATIVE_DXF_DEFAULTS|FONT_POLICY=ARIAL_NARROW|VERIFIED"))))
`}const mT=uT+hT+String.raw`; Local CAD standards extractor. Run in Windows AutoCAD on each source drawing.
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
`;function yT(t,r){return`SOURCE_${String(t+1).padStart(3,"0")}.${r==="DXF"?"dxf":"dwg"}`}async function bT(t){if(t.length===0)throw new Error("There are no eligible local source drawings to package.");const r=[{path:"EXTRACT_CAD_STANDARDS.lsp",content:new TextEncoder().encode(mT)},{path:"README_LOCAL_EXTRACTION.txt",content:new TextEncoder().encode(`LOCAL CAD STANDARDS EXTRACTION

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
`)}],s=await Promise.all(t.map(o=>oo(o.id)));return t.forEach((o,l)=>{const p=o.format==="DXF"?co(s[l]):null;r.push({path:yT(l,o.format),content:p?.content??s[l]})}),JS(r)}function Iy(t,r,s){let o=0,l=0;const p=new Map([...s].map(([f,m])=>[f.toUpperCase(),m])),g=t.reviewCandidates.map(f=>{if(f.sourceGroup!==r||f.status!=="needs-review"||f.proposedScope!=="company"||f.item.category!=="symbol"||f.item.sourceKind!=="extracted-dwg")return f;const m=f.item.fields,y=m.find(T=>T.label==="Block name")?.value.trim()??"";if(!y)return f;const u=p.get(y.toUpperCase())?.sourcePlacements??[],b=[...new Set(u.map(T=>T.layer.trim()).filter(Boolean))];b.length&&(l+=1);const E=(m.find(T=>T.label==="Extracted details")?.value??"").split(";").filter(T=>!/^\s*sourceLayer=/i.test(T)).join(";"),R=[...m.filter(T=>!["Extracted details","Source insert layer(s)","Source insert rotation(s)"].includes(T.label)),{label:"Extracted details",value:E+(b.length?`;sourceLayer=${b.join(", ")}`:"")},...b.length?[{label:"Source insert layer(s)",value:b.join(", ")},{label:"Source insert rotation(s)",value:u.map(T=>`${T.rotationDegrees}° on ${T.layer} (${T.count})`).join("; ")}]:[]];return JSON.stringify(m)===JSON.stringify(R)?f:(o+=1,{...f,item:{...f.item,fields:R}})});return{library:o?{...t,reviewCandidates:g}:t,updatedRecords:o,recoveredSymbols:l}}class vT{constructor(r){this._pointer=0,this._eof=!1,this._data=r}next(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);const r={code:parseInt(this._data[this._pointer])};return this._pointer++,r.value=Ly(r.code,this._data[this._pointer].trim()),this._pointer++,r.code===0&&r.value==="EOF"&&(this._eof=!0),this.lastReadGroup=r,r}peek(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);const r={code:parseInt(this._data[this._pointer])};return r.value=Ly(r.code,this._data[this._pointer+1].trim()),r}rewind(r=1){this._pointer=this._pointer-r*2}hasNext(){return!(this._eof||this._pointer>this._data.length-2)}isEOF(){return this._eof}}function Ly(t,r){return t<=9?r:t>=10&&t<=59?parseFloat(r):t>=60&&t<=99?parseInt(r):t>=100&&t<=109?r:t>=110&&t<=149?parseFloat(r):t>=160&&t<=179?parseInt(r):t>=210&&t<=239?parseFloat(r):t>=270&&t<=289?parseInt(r):t>=290&&t<=299?ET(r):t>=300&&t<=369?r:t>=370&&t<=389?parseInt(r):t>=390&&t<=399?r:t>=400&&t<=409?parseInt(r):t>=410&&t<=419?r:t>=420&&t<=429?parseInt(r):t>=430&&t<=439?r:t>=440&&t<=459?parseInt(r):t>=460&&t<=469?parseFloat(r):t>=470&&t<=481||t===999||t>=1e3&&t<=1009?r:t>=1010&&t<=1059?parseFloat(r):t>=1060&&t<=1071?parseInt(r):(console.log("WARNING: Group code does not have a defined type: %j",{code:t,value:r}),r)}function ET(t){if(t==="0")return!1;if(t==="1")return!0;throw TypeError("String '"+t+"' cannot be cast to Boolean type")}const uv=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256,16711680,16744319,13369344,13395558,10027008,10046540,8323072,8339263,4980736,4990502,16727808,16752511,13382400,13401958,10036736,10051404,8331008,8343359,4985600,4992806,16744192,16760703,13395456,13408614,10046464,10056268,8339200,8347455,4990464,4995366,16760576,16768895,13408512,13415014,10056192,10061132,8347392,8351551,4995328,4997670,16776960,16777087,13421568,13421670,10000384,10000460,8355584,8355647,5000192,5000230,12582656,14679935,10079232,11717734,7510016,8755276,6258432,7307071,3755008,4344870,8388352,12582783,6736896,10079334,5019648,7510092,4161280,6258495,2509824,3755046,4194048,10485631,3394560,8375398,2529280,6264908,2064128,5209919,1264640,3099686,65280,8388479,52224,6736998,38912,5019724,32512,4161343,19456,2509862,65343,8388511,52275,6737023,38950,5019743,32543,4161359,19475,2509871,65407,8388543,52326,6737049,38988,5019762,32575,4161375,19494,2509881,65471,8388575,52377,6737074,39026,5019781,32607,4161391,19513,2509890,65535,8388607,52428,6737100,39064,5019800,32639,4161407,19532,2509900,49151,8380415,39372,6730444,29336,5014936,24447,4157311,14668,2507340,32767,8372223,26316,6724044,19608,5010072,16255,4153215,9804,2505036,16383,8364031,13260,6717388,9880,5005208,8063,4149119,4940,2502476,255,8355839,204,6710988,152,5000344,127,4145023,76,2500172,4129023,10452991,3342540,8349388,2490520,6245528,2031743,5193599,1245260,3089996,8323327,12550143,6684876,10053324,4980888,7490712,4128895,6242175,2490444,3745356,12517631,14647295,10027212,11691724,7471256,8735896,6226047,7290751,3735628,4335180,16711935,16744447,13369548,13395660,9961624,9981080,8323199,8339327,4980812,4990540,16711871,16744415,13369497,13395634,9961586,9981061,8323167,8339311,4980793,4990530,16711807,16744383,13369446,13395609,9961548,9981042,8323135,8339295,4980774,4990521,16711743,16744351,13369395,13395583,9961510,9981023,8323103,8339279,4980755,4990511,3355443,5987163,8684676,11382189,14079702,16777215];function wT(t){return uv[t]}function Qe(t){const r={};t.rewind();let s=t.next(),o=s.code;if(r.x=s.value,o+=10,s=t.next(),s.code!=o)throw new Error("Expected code for point value to be "+o+" but got "+s.code+".");return r.y=s.value,o+=10,s=t.next(),s.code!=o?(t.rewind(),r):(r.z=s.value,r)}function Sa(t,r,s){switch(r.code){case 0:t.type=r.value;break;case 5:t.handle=r.value;break;case 6:t.lineType=r.value;break;case 8:t.layer=r.value;break;case 48:t.lineTypeScale=r.value;break;case 60:t.visible=r.value===0;break;case 62:t.colorIndex=r.value,t.color=wT(Math.abs(r.value));break;case 67:t.inPaperSpace=r.value!==0;break;case 100:break;case 101:for(;r.code!=0;)r=s.next();s.rewind();break;case 330:t.ownerHandle=r.value;break;case 347:t.materialObjectHandle=r.value;break;case 370:t.lineweight=r.value;break;case 420:t.color=r.value;break;case 1e3:t.extendedData=t.extendedData||{},t.extendedData.customStrings=t.extendedData.customStrings||[],t.extendedData.customStrings.push(r.value);break;case 1001:t.extendedData=t.extendedData||{},t.extendedData.applicationName=r.value;break;default:return!1}return!0}class xT{constructor(){this.ForEntityName="3DFACE"}parseEntity(r,s){const o={type:s.value,vertices:[]};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 70:o.shape=(s.value&1)===1,o.hasContinuousLinetypePattern=(s.value&128)===128;break;case 10:o.vertices=ST(r,s),s=r.lastReadGroup;break;default:Sa(o,s,r);break}s=r.next()}return o}}function ST(t,r){var s=[],o=!1,l=!1,p=4;for(let f=0;f<=p;f++){for(var g={};!t.isEOF()&&!(r.code===0||l);){switch(r.code){case 10:case 11:case 12:case 13:if(o){l=!0;continue}g.x=r.value,o=!0;break;case 20:case 21:case 22:case 23:g.y=r.value;break;case 30:case 31:case 32:case 33:g.z=r.value;break;default:return s}r=t.next()}s.push(g),o=!1,l=!1}return t.rewind(),s}class TT{constructor(){this.ForEntityName="ARC"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.center=Qe(r);break;case 40:o.radius=s.value;break;case 50:o.startAngle=Math.PI/180*s.value;break;case 51:o.endAngle=Math.PI/180*s.value,o.angleLength=o.endAngle-o.startAngle;break;case 210:o.extrusionDirectionX=s.value;break;case 220:o.extrusionDirectionY=s.value;break;case 230:o.extrusionDirectionZ=s.value;break;default:Sa(o,s,r);break}s=r.next()}return o}}class AT{constructor(){this.ForEntityName="ATTDEF"}parseEntity(r,s){var o={type:s.value,scale:1,textStyle:"STANDARD"};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 1:o.text=s.value;break;case 2:o.tag=s.value;break;case 3:o.prompt=s.value;break;case 7:o.textStyle=s.value;break;case 10:o.startPoint=Qe(r);break;case 11:o.endPoint=Qe(r);break;case 39:o.thickness=s.value;break;case 40:o.textHeight=s.value;break;case 41:o.scale=s.value;break;case 50:o.rotation=s.value;break;case 51:o.obliqueAngle=s.value;break;case 70:o.invisible=!!(s.value&1),o.constant=!!(s.value&2),o.verificationRequired=!!(s.value&4),o.preset=!!(s.value&8);break;case 71:o.backwards=!!(s.value&2),o.mirrored=!!(s.value&4);break;case 72:o.horizontalJustification=s.value;break;case 73:o.fieldLength=s.value;break;case 74:o.verticalJustification=s.value;break;case 100:break;case 210:o.extrusionDirectionX=s.value;break;case 220:o.extrusionDirectionY=s.value;break;case 230:o.extrusionDirectionZ=s.value;break;default:Sa(o,s,r);break}s=r.next()}return o}}class DT{constructor(){this.ForEntityName="CIRCLE"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.center=Qe(r);break;case 40:o.radius=s.value;break;case 50:o.startAngle=Math.PI/180*s.value;break;case 51:const l=Math.PI/180*s.value;l<o.startAngle?o.angleLength=l+2*Math.PI-o.startAngle:o.angleLength=l-o.startAngle,o.endAngle=l;break;default:Sa(o,s,r);break}s=r.next()}return o}}class NT{constructor(){this.ForEntityName="DIMENSION"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 2:o.block=s.value;break;case 10:o.anchorPoint=Qe(r);break;case 11:o.middleOfText=Qe(r);break;case 12:o.insertionPoint=Qe(r);break;case 13:o.linearOrAngularPoint1=Qe(r);break;case 14:o.linearOrAngularPoint2=Qe(r);break;case 15:o.diameterOrRadiusPoint=Qe(r);break;case 16:o.arcPoint=Qe(r);break;case 70:o.dimensionType=s.value;break;case 71:o.attachmentPoint=s.value;break;case 42:o.actualMeasurement=s.value;break;case 1:o.text=s.value;break;case 50:o.angle=s.value;break;default:Sa(o,s,r);break}s=r.next()}return o}}class CT{constructor(){this.ForEntityName="ELLIPSE"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.center=Qe(r);break;case 11:o.majorAxisEndPoint=Qe(r);break;case 40:o.axisRatio=s.value;break;case 41:o.startAngle=s.value;break;case 42:o.endAngle=s.value;break;case 2:o.name=s.value;break;default:Sa(o,s,r);break}s=r.next()}return o}}class RT{constructor(){this.ForEntityName="INSERT"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 2:o.name=s.value;break;case 41:o.xScale=s.value;break;case 42:o.yScale=s.value;break;case 43:o.zScale=s.value;break;case 10:o.position=Qe(r);break;case 50:o.rotation=s.value;break;case 70:o.columnCount=s.value;break;case 71:o.rowCount=s.value;break;case 44:o.columnSpacing=s.value;break;case 45:o.rowSpacing=s.value;break;case 210:o.extrusionDirection=Qe(r);break;default:Sa(o,s,r);break}s=r.next()}return o}}class _T{constructor(){this.ForEntityName="LINE"}parseEntity(r,s){const o={type:s.value,vertices:[]};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.vertices.unshift(Qe(r));break;case 11:o.vertices.push(Qe(r));break;case 210:o.extrusionDirection=Qe(r);break;case 100:break;default:Sa(o,s,r);break}s=r.next()}return o}}class IT{constructor(){this.ForEntityName="LWPOLYLINE"}parseEntity(r,s){const o={type:s.value,vertices:[]};let l=0;for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 38:o.elevation=s.value;break;case 39:o.depth=s.value;break;case 70:o.shape=(s.value&1)===1,o.hasContinuousLinetypePattern=(s.value&128)===128;break;case 90:l=s.value;break;case 10:o.vertices=LT(l,r);break;case 43:s.value!==0&&(o.width=s.value);break;case 210:o.extrusionDirectionX=s.value;break;case 220:o.extrusionDirectionY=s.value;break;case 230:o.extrusionDirectionZ=s.value;break;default:Sa(o,s,r);break}s=r.next()}return o}}function LT(t,r){if(!t||t<=0)throw Error("n must be greater than 0 verticies");const s=[];let o=!1,l=!1,p=r.lastReadGroup;for(let g=0;g<t;g++){const f={};for(;!r.isEOF()&&!(p.code===0||l);){switch(p.code){case 10:if(o){l=!0;continue}f.x=p.value,o=!0;break;case 20:f.y=p.value;break;case 30:f.z=p.value;break;case 40:f.startWidth=p.value;break;case 41:f.endWidth=p.value;break;case 42:p.value!=0&&(f.bulge=p.value);break;default:return r.rewind(),o&&s.push(f),r.rewind(),s}p=r.next()}s.push(f),o=!1,l=!1}return r.rewind(),s}class kT{constructor(){this.ForEntityName="MTEXT"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 3:o.text?o.text+=s.value:o.text=s.value;break;case 1:o.text?o.text+=s.value:o.text=s.value;break;case 10:o.position=Qe(r);break;case 11:o.directionVector=Qe(r);break;case 40:o.height=s.value;break;case 41:o.width=s.value;break;case 50:o.rotation=s.value;break;case 71:o.attachmentPoint=s.value;break;case 72:o.drawingDirection=s.value;break;default:Sa(o,s,r);break}s=r.next()}return o}}class PT{constructor(){this.ForEntityName="POINT"}parseEntity(r,s){const l={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:l.position=Qe(r);break;case 39:l.thickness=s.value;break;case 210:l.extrusionDirection=Qe(r);break;case 100:break;default:Sa(l,s,r);break}s=r.next()}return l}}class OT{constructor(){this.ForEntityName="VERTEX"}parseEntity(r,s){var o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.x=s.value;break;case 20:o.y=s.value;break;case 30:o.z=s.value;break;case 40:break;case 41:break;case 42:s.value!=0&&(o.bulge=s.value);break;case 70:o.curveFittingVertex=(s.value&1)!==0,o.curveFitTangent=(s.value&2)!==0,o.splineVertex=(s.value&8)!==0,o.splineControlPoint=(s.value&16)!==0,o.threeDPolylineVertex=(s.value&32)!==0,o.threeDPolylineMesh=(s.value&64)!==0,o.polyfaceMeshVertex=(s.value&128)!==0;break;case 50:break;case 71:o.faceA=s.value;break;case 72:o.faceB=s.value;break;case 73:o.faceC=s.value;break;case 74:o.faceD=s.value;break;default:Sa(o,s,r);break}s=r.next()}return o}}class jT{constructor(){this.ForEntityName="POLYLINE"}parseEntity(r,s){var o={type:s.value,vertices:[]};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:break;case 20:break;case 30:break;case 39:o.thickness=s.value;break;case 40:break;case 41:break;case 70:o.shape=(s.value&1)!==0,o.includesCurveFitVertices=(s.value&2)!==0,o.includesSplineFitVertices=(s.value&4)!==0,o.is3dPolyline=(s.value&8)!==0,o.is3dPolygonMesh=(s.value&16)!==0,o.is3dPolygonMeshClosed=(s.value&32)!==0,o.isPolyfaceMesh=(s.value&64)!==0,o.hasContinuousLinetypePattern=(s.value&128)!==0;break;case 71:break;case 72:break;case 73:break;case 74:break;case 75:break;case 210:o.extrusionDirection=Qe(r);break;default:Sa(o,s,r);break}s=r.next()}return o.vertices=qT(r,s),o}}function qT(t,r){const s=new OT,o=[];for(;!t.isEOF();)if(r.code===0){if(r.value==="VERTEX")o.push(s.parseEntity(t,r)),r=t.lastReadGroup;else if(r.value==="SEQEND"){MT(t,r);break}}return o}function MT(t,r){const s={type:r.value};for(r=t.next();!t.isEOF()&&r.code!=0;)Sa(s,r,t),r=t.next();return s}class $T{constructor(){this.ForEntityName="SOLID"}parseEntity(r,s){const o={type:s.value,points:[]};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.points[0]=Qe(r);break;case 11:o.points[1]=Qe(r);break;case 12:o.points[2]=Qe(r);break;case 13:o.points[3]=Qe(r);break;case 210:o.extrusionDirection=Qe(r);break;default:Sa(o,s,r);break}s=r.next()}return o}}class FT{constructor(){this.ForEntityName="SPLINE"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.controlPoints||(o.controlPoints=[]),o.controlPoints.push(Qe(r));break;case 11:o.fitPoints||(o.fitPoints=[]),o.fitPoints.push(Qe(r));break;case 12:o.startTangent=Qe(r);break;case 13:o.endTangent=Qe(r);break;case 40:o.knotValues||(o.knotValues=[]),o.knotValues.push(s.value);break;case 70:(s.value&1)!=0&&(o.closed=!0),(s.value&2)!=0&&(o.periodic=!0),(s.value&4)!=0&&(o.rational=!0),(s.value&8)!=0&&(o.planar=!0),(s.value&16)!=0&&(o.planar=!0,o.linear=!0);break;case 71:o.degreeOfSplineCurve=s.value;break;case 72:o.numberOfKnots=s.value;break;case 73:o.numberOfControlPoints=s.value;break;case 74:o.numberOfFitPoints=s.value;break;case 210:o.normalVector=Qe(r);break;default:Sa(o,s,r);break}s=r.next()}return o}}class UT{constructor(){this.ForEntityName="TEXT"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.startPoint=Qe(r);break;case 11:o.endPoint=Qe(r);break;case 40:o.textHeight=s.value;break;case 41:o.xScale=s.value;break;case 50:o.rotation=s.value;break;case 1:o.text=s.value;break;case 72:o.halign=s.value;break;case 73:o.valign=s.value;break;default:Sa(o,s,r);break}s=r.next()}return o}}var sc={exports:{}},BT=sc.exports,ky;function zT(){return ky||(ky=1,(function(t){(function(r,s){t.exports?t.exports=s():r.log=s()})(BT,function(){var r=function(){},s="undefined",o=typeof window!==s&&typeof window.navigator!==s&&/Trident\/|MSIE /.test(window.navigator.userAgent),l=["trace","debug","info","warn","error"],p={},g=null;function f(T,S){var A=T[S];if(typeof A.bind=="function")return A.bind(T);try{return Function.prototype.bind.call(A,T)}catch{return function(){return Function.prototype.apply.apply(A,[T,arguments])}}}function m(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function y(T){return T==="debug"&&(T="log"),typeof console===s?!1:T==="trace"&&o?m:console[T]!==void 0?f(console,T):console.log!==void 0?f(console,"log"):r}function u(){for(var T=this.getLevel(),S=0;S<l.length;S++){var A=l[S];this[A]=S<T?r:this.methodFactory(A,T,this.name)}if(this.log=this.debug,typeof console===s&&T<this.levels.SILENT)return"No console available for logging"}function b(T){return function(){typeof console!==s&&(u.call(this),this[T].apply(this,arguments))}}function v(T,S,A){return y(T)||b.apply(this,arguments)}function E(T,S){var A=this,I,L,C,x="loglevel";typeof T=="string"?x+=":"+T:typeof T=="symbol"&&(x=void 0);function O(X){var ae=(l[X]||"silent").toUpperCase();if(!(typeof window===s||!x)){try{window.localStorage[x]=ae;return}catch{}try{window.document.cookie=encodeURIComponent(x)+"="+ae+";"}catch{}}}function N(){var X;if(!(typeof window===s||!x)){try{X=window.localStorage[x]}catch{}if(typeof X===s)try{var ae=window.document.cookie,de=encodeURIComponent(x),ve=ae.indexOf(de+"=");ve!==-1&&(X=/^([^;]+)/.exec(ae.slice(ve+de.length+1))[1])}catch{}return A.levels[X]===void 0&&(X=void 0),X}}function k(){if(!(typeof window===s||!x)){try{window.localStorage.removeItem(x)}catch{}try{window.document.cookie=encodeURIComponent(x)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}function P(X){var ae=X;if(typeof ae=="string"&&A.levels[ae.toUpperCase()]!==void 0&&(ae=A.levels[ae.toUpperCase()]),typeof ae=="number"&&ae>=0&&ae<=A.levels.SILENT)return ae;throw new TypeError("log.setLevel() called with invalid level: "+X)}A.name=T,A.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},A.methodFactory=S||v,A.getLevel=function(){return C??L??I},A.setLevel=function(X,ae){return C=P(X),ae!==!1&&O(C),u.call(A)},A.setDefaultLevel=function(X){L=P(X),N()||A.setLevel(X,!1)},A.resetLevel=function(){C=null,k(),u.call(A)},A.enableAll=function(X){A.setLevel(A.levels.TRACE,X)},A.disableAll=function(X){A.setLevel(A.levels.SILENT,X)},A.rebuild=function(){if(g!==A&&(I=P(g.getLevel())),u.call(A),g===A)for(var X in p)p[X].rebuild()},I=P(g?g.getLevel():"WARN");var te=N();te!=null&&(C=P(te)),u.call(A)}g=new E,g.getLogger=function(S){if(typeof S!="symbol"&&typeof S!="string"||S==="")throw new TypeError("You must supply a name when creating a logger.");var A=p[S];return A||(A=p[S]=new E(S,g.methodFactory)),A};var R=typeof window!==s?window.log:void 0;return g.noConflict=function(){return typeof window!==s&&window.log===g&&(window.log=R),g},g.getLoggers=function(){return p},g.default=g,g})})(sc)),sc.exports}var YT=zT();const Ze=Oi(YT);Ze.setLevel("error");function HT(t){t.registerEntityHandler(xT),t.registerEntityHandler(TT),t.registerEntityHandler(AT),t.registerEntityHandler(DT),t.registerEntityHandler(NT),t.registerEntityHandler(CT),t.registerEntityHandler(RT),t.registerEntityHandler(_T),t.registerEntityHandler(IT),t.registerEntityHandler(kT),t.registerEntityHandler(PT),t.registerEntityHandler(jT),t.registerEntityHandler($T),t.registerEntityHandler(FT),t.registerEntityHandler(UT)}class pv{constructor(){this._entityHandlers={},HT(this)}parse(r){return typeof r=="string"?this._parse(r):(console.error("Cannot read dxf source of type `"+typeof r),null)}registerEntityHandler(r){const s=new r;this._entityHandlers[s.ForEntityName]=s}parseSync(r){return this.parse(r)}parseStream(r){let s="";const o=this;return new Promise((l,p)=>{r.on("data",g=>{s+=g}),r.on("end",()=>{try{l(o._parse(s))}catch(g){p(g)}}),r.on("error",g=>{p(g)})})}_parse(r){const s={};let o=0;const l=r.split(/\r\n|\r|\n/g),p=new vT(l);if(!p.hasNext())throw Error("Empty file");const g=this;let f;function m(){for(f=p.next();!p.isEOF();)if(f.code===0&&f.value==="SECTION"){if(f=p.next(),f.code!==2){console.error("Unexpected code %s after 0:SECTION",fv(f)),f=p.next();continue}f.value==="HEADER"?(Ze.debug("> HEADER"),s.header=y(),Ze.debug("<")):f.value==="BLOCKS"?(Ze.debug("> BLOCKS"),s.blocks=u(),Ze.debug("<")):f.value==="ENTITIES"?(Ze.debug("> ENTITIES"),s.entities=L(!1),Ze.debug("<")):f.value==="TABLES"?(Ze.debug("> TABLES"),s.tables=v(),Ze.debug("<")):f.value==="EOF"?Ze.debug("EOF"):Ze.warn("Skipping section '%s'",f.value)}else f=p.next()}function y(){let O=null,N=null;const k={};for(f=p.next();;){if(On(f,0,"ENDSEC")){O&&(k[O]=N);break}else f.code===9?(O&&(k[O]=N),O=f.value):f.code===10?N={x:f.value}:f.code===20?N.y=f.value:f.code===30?N.z=f.value:N=f.value;f=p.next()}return f=p.next(),k}function u(){const O={};for(f=p.next();f.value!=="EOF"&&!On(f,0,"ENDSEC");)if(On(f,0,"BLOCK")){Ze.debug("block {");const N=b();Ze.debug("}"),x(N),N.name?O[N.name]=N:Ze.error('block with handle "'+N.handle+'" is missing a name.')}else ds(f),f=p.next();return O}function b(){const O={};for(f=p.next();f.value!=="EOF";){switch(f.code){case 1:O.xrefPath=f.value,f=p.next();break;case 2:O.name=f.value,f=p.next();break;case 3:O.name2=f.value,f=p.next();break;case 5:O.handle=f.value,f=p.next();break;case 8:O.layer=f.value,f=p.next();break;case 10:O.position=C(f),f=p.next();break;case 67:O.paperSpace=!!(f.value&&f.value==1),f=p.next();break;case 70:f.value!=0&&(O.type=f.value),f=p.next();break;case 100:f=p.next();break;case 330:O.ownerHandle=f.value,f=p.next();break;case 0:if(f.value=="ENDBLK")break;O.entities=L(!0);break;default:ds(f),f=p.next()}if(On(f,0,"ENDBLK")){f=p.next();break}}return O}function v(){const O={};for(f=p.next();f.value!=="EOF"&&!On(f,0,"ENDSEC");)On(f,0,"TABLE")?(f=p.next(),I[f.value]?(Ze.debug(f.value+" Table {"),O[I[f.value].tableName]=R(f),Ze.debug("}")):Ze.debug("Unhandled Table "+f.value)):f=p.next();return f=p.next(),O}const E="ENDTAB";function R(O){const N=I[O.value],k={};let P=0;for(f=p.next();!On(f,0,E);)switch(f.code){case 5:k.handle=f.value,f=p.next();break;case 330:k.ownerHandle=f.value,f=p.next();break;case 100:f.value==="AcDbSymbolTable"||ds(f),f=p.next();break;case 70:P=f.value,f=p.next();break;case 0:f.value===N.dxfSymbolName?k[N.tableRecordsProperty]=N.parseTableRecords():(ds(f),f=p.next());break;default:ds(f),f=p.next()}const te=k[N.tableRecordsProperty];if(te){let X=(()=>{if(te.constructor===Array)return te.length;if(typeof te=="object")return Object.keys(te).length})();P!==X&&Ze.warn("Parsed "+X+" "+N.dxfSymbolName+"'s but expected "+P)}return f=p.next(),k}function T(){const O=[];let N={};for(Ze.debug("ViewPort {"),f=p.next();!On(f,0,E);)switch(f.code){case 2:N.name=f.value,f=p.next();break;case 10:N.lowerLeftCorner=C(f),f=p.next();break;case 11:N.upperRightCorner=C(f),f=p.next();break;case 12:N.center=C(f),f=p.next();break;case 13:N.snapBasePoint=C(f),f=p.next();break;case 14:N.snapSpacing=C(f),f=p.next();break;case 15:N.gridSpacing=C(f),f=p.next();break;case 16:N.viewDirectionFromTarget=C(f),f=p.next();break;case 17:N.viewTarget=C(f),f=p.next();break;case 42:N.lensLength=f.value,f=p.next();break;case 43:N.frontClippingPlane=f.value,f=p.next();break;case 44:N.backClippingPlane=f.value,f=p.next();break;case 45:N.viewHeight=f.value,f=p.next();break;case 50:N.snapRotationAngle=f.value,f=p.next();break;case 51:N.viewTwistAngle=f.value,f=p.next();break;case 79:N.orthographicType=f.value,f=p.next();break;case 110:N.ucsOrigin=C(f),f=p.next();break;case 111:N.ucsXAxis=C(f),f=p.next();break;case 112:N.ucsYAxis=C(f),f=p.next();break;case 110:N.ucsOrigin=C(f),f=p.next();break;case 281:N.renderMode=f.value,f=p.next();break;case 281:N.defaultLightingType=f.value,f=p.next();break;case 292:N.defaultLightingOn=f.value,f=p.next();break;case 330:N.ownerHandle=f.value,f=p.next();break;case 63:case 421:case 431:N.ambientColor=f.value,f=p.next();break;case 0:f.value==="VPORT"&&(Ze.debug("}"),O.push(N),Ze.debug("ViewPort {"),N={},f=p.next());break;default:ds(f),f=p.next();break}return Ze.debug("}"),O.push(N),O}function S(){const O={};let N={},k=0,P;for(Ze.debug("LType {"),f=p.next();!On(f,0,"ENDTAB");)switch(f.code){case 2:N.name=f.value,P=f.value,f=p.next();break;case 3:N.description=f.value,f=p.next();break;case 73:k=f.value,k>0&&(N.pattern=[]),f=p.next();break;case 40:N.patternLength=f.value,f=p.next();break;case 49:N.pattern.push(f.value),f=p.next();break;case 0:Ze.debug("}"),k>0&&k!==N.pattern.length&&Ze.warn("lengths do not match on LTYPE pattern"),O[P]=N,N={},Ze.debug("LType {"),f=p.next();break;default:f=p.next()}return Ze.debug("}"),O[P]=N,O}function A(){const O={};let N={},k;for(Ze.debug("Layer {"),f=p.next();!On(f,0,"ENDTAB");)switch(f.code){case 2:N.name=f.value,k=f.value,f=p.next();break;case 62:N.visible=f.value>=0,N.colorIndex=Math.abs(f.value),N.color=VT(N.colorIndex),f=p.next();break;case 70:N.frozen=(f.value&1)!=0||(f.value&2)!=0,f=p.next();break;case 0:f.value==="LAYER"&&(Ze.debug("}"),O[k]=N,Ze.debug("Layer {"),N={},k=void 0,f=p.next());break;default:ds(f),f=p.next();break}return Ze.debug("}"),O[k]=N,O}const I={VPORT:{tableRecordsProperty:"viewPorts",tableName:"viewPort",dxfSymbolName:"VPORT",parseTableRecords:T},LTYPE:{tableRecordsProperty:"lineTypes",tableName:"lineType",dxfSymbolName:"LTYPE",parseTableRecords:S},LAYER:{tableRecordsProperty:"layers",tableName:"layer",dxfSymbolName:"LAYER",parseTableRecords:A}};function L(O){const N=[],k=O?"ENDBLK":"ENDSEC";for(O||(f=p.next());;)if(f.code===0){if(f.value===k)break;const P=g._entityHandlers[f.value];if(P!=null){Ze.debug(f.value+" {");const te=P.parseEntity(p,f);f=p.lastReadGroup,Ze.debug("}"),x(te),N.push(te)}else{Ze.warn("Unhandled entity "+f.value),f=p.next();continue}}else f=p.next();return k=="ENDSEC"&&(f=p.next()),N}function C(O){const N={};let k=O.code;if(N.x=O.value,k+=10,O=p.next(),O.code!=k)throw new Error("Expected code for point value to be "+k+" but got "+O.code+".");return N.y=O.value,k+=10,O=p.next(),O.code!=k?(p.rewind(),N):(N.z=O.value,N)}function x(O){if(!O)throw new TypeError("entity cannot be undefined or null");O.handle||(O.handle=o++)}return m(),s}}function On(t,r,s){return t.code===r&&t.value===s}function ds(t){Ze.debug("unhandled group "+fv(t))}function fv(t){return t.code+":"+t.value}function VT(t){return uv[t]}const Jl=360,fi=210,Qs=16,GT="#78d8b0",XT=[1,0,0,1,0,0],WT=new Set(["0","PIPE_PRI","F_PIPE_PRI","PIPE_PRIMARY","F_PIPE_PRIMARY","PRIMARY PIPING"]);function KT(t){const r=String(t??"").trim().toUpperCase().replace(/\s+/g," ");return!r||WT.has(r)}function nf(t){return/\barrow\b/i.test(t.replace(/[_-]+/g," "))}function hv(t){return nf(t)}function Pa(t){if(!t||typeof t!="object")return null;const r=t;return typeof r.x=="number"&&Number.isFinite(r.x)&&typeof r.y=="number"&&Number.isFinite(r.y)?{x:r.x,y:r.y}:null}function gv(t,r){return{x:t[0]*r.x+t[2]*r.y+t[4],y:t[1]*r.x+t[3]*r.y+t[5]}}function ZT(t,r){return[t[0]*r[0]+t[2]*r[1],t[1]*r[0]+t[3]*r[1],t[0]*r[2]+t[2]*r[3],t[1]*r[2]+t[3]*r[3],t[0]*r[4]+t[2]*r[5]+t[4],t[1]*r[4]+t[3]*r[5]+t[5]]}function $t(t,r){return typeof t=="number"&&Number.isFinite(t)?t:r}function hi(t){return Array.isArray(t)?t.map(Pa).filter(r=>r!==null):[]}function Cp(t){const r=Pa(t);return r?{...r,z:$t(t.z,0)}:null}function QT(t,r,s){const o={},l=(f,m)=>{const y=Cp(m);y&&(o[f]=y)},p=(f,m)=>{Array.isArray(m)&&(o[f]=m.flatMap(y=>{const u=Cp(y);return u?[u]:[]}))},g=(f,m)=>{typeof m=="number"&&Number.isFinite(m)&&(o[f]=m)};if(t==="LINE")p("vertices",r.vertices);else if(t==="ARC"||t==="CIRCLE")l("center",r.center),g("radius",r.radius),t==="ARC"&&(g("startAngle",r.startAngle),g("endAngle",r.endAngle));else if(t==="LWPOLYLINE"||t==="POLYLINE")Array.isArray(r.vertices)&&(o.vertices=r.vertices.flatMap(f=>{if(!f||typeof f!="object")return[];const m=f;return typeof m.x!="number"||typeof m.y!="number"||!Number.isFinite(m.x)||!Number.isFinite(m.y)?[]:[{x:m.x,y:m.y,z:$t(m.z,0),bulge:$t(m.bulge,0)}]})),o.closed=r.shape===!0||(Number(r.shape)&1)===1;else if(t==="ELLIPSE")l("center",r.center),l("majorAxisEndPoint",r.majorAxisEndPoint),g("axisRatio",r.axisRatio),g("startAngle",r.startAngle),g("endAngle",r.endAngle);else if(t==="SPLINE"){p("fitPoints",r.fitPoints),p("controlPoints",r.controlPoints);for(const f of["degreeOfSplineCurve","closed","periodic","knots","weights"]){const m=r[f];(typeof m=="number"||typeof m=="boolean"||Array.isArray(m)&&m.every(y=>typeof y=="number"&&Number.isFinite(y)))&&(o[f]=m)}}else return null;return{type:t,transform:[...s],geometry:o}}function mv(t){return typeof t!="string"?"":t.replace(/\\P/gi," ").replace(/\\[A-Za-z][^;]*;/g,"").replace(/[{}]/g,"").replace(/\s+/g," ").trim()}function JT(t,r,s){return t.layer&&t.layer!=="0"?r.get(t.layer)??s:s}function eA(t){const r=Math.max(0,Math.min(16777215,Math.trunc(t))),s=`#${r.toString(16).padStart(6,"0")}`,o=r>>16&255,l=r>>8&255,p=r&255;return o+l+p<72?"#d5e1e8":s}function tA(t){const r=new Map;for(const s of Object.values(t.tables?.layer?.layers??{}))Number.isFinite(s.color)&&r.set(s.name,eA(s.color));return r}function aA(t,r,s,o){const l=o-s;if(!Number.isFinite(l))return[];const p=(l%(Math.PI*2)+Math.PI*2)%(Math.PI*2)||Math.PI*2,g=Math.max(8,Math.min(96,Math.ceil(Math.abs(p)/(Math.PI/24))));return Array.from({length:g+1},(f,m)=>{const y=s+p*m/g;return{x:t.x+Math.cos(y)*r,y:t.y+Math.sin(y)*r}})}function nA(t,r){if(!Array.isArray(t))return[];const s=t.map(p=>{if(!p||typeof p!="object")return null;const g=p,f=Pa(g);return f?{...f,bulge:$t(g.bulge,0)}:null}).filter(p=>p!==null);if(s.length<2)return s.map(({x:p,y:g})=>({x:p,y:g}));const o=[{x:s[0].x,y:s[0].y}],l=r?s.length:s.length-1;for(let p=0;p<l;p+=1){const g=s[p],f=s[(p+1)%s.length],m=g.bulge,y=f.x-g.x,u=f.y-g.y,b=Math.hypot(y,u);if(Math.abs(m)<1e-5||b<1e-8){o.push({x:f.x,y:f.y});continue}const v=4*Math.atan(m),E=b*(1-m*m)/(4*m),R={x:(g.x+f.x)/2-u/b*E,y:(g.y+f.y)/2+y/b*E},T=Math.atan2(g.y-R.y,g.x-R.x),S=Math.max(4,Math.min(48,Math.ceil(Math.abs(v)/(Math.PI/16))));for(let A=1;A<=S;A+=1){const I=T+v*A/S;o.push({x:R.x+Math.cos(I)*Math.hypot(g.x-R.x,g.y-R.y),y:R.y+Math.sin(I)*Math.hypot(g.x-R.x,g.y-R.y)})}}return r&&o.length>1&&o.pop(),o}function rA(t,r){const s=Pa(t.position)??{x:0,y:0},o=Pa(r.position)??{x:0,y:0},l=$t(t.xScale,1),p=$t(t.yScale,1),g=$t(t.rotation,0)*Math.PI/180,f=Math.cos(g),m=Math.sin(g),y=f*l,u=m*l,b=-m*p,v=f*p;return[y,u,b,v,s.x-y*o.x-b*o.y,s.y-u*o.x-v*o.y]}function $r(t,r,s,o,l){const p=r.map(g=>gv(o,g));p.length>=2&&t.paths.push({points:p,closed:s,color:l})}function yv(t,r,s,o,l,p,g=new Set,f=0){if(f>8){p.unsupported.add("nested block depth");return}for(const m of t){if(!m)continue;const y=m,u=String(y.type??"").toUpperCase();if(!u||y.visible===!1)continue;const b=JT(y,s,l);if(u==="INSERT"){const E=String(y.name??""),R=Object.entries(r).find(([I])=>I.toUpperCase()===E.toUpperCase())?.[1];if(!R||g.has(E.toUpperCase())){p.unsupported.add(u);continue}p.nestedInsertCount+=1;const T=ZT(o,rA(y,R)),S=y.layer&&y.layer!=="0"?s.get(y.layer)??l:l,A=new Set(g);A.add(E.toUpperCase()),yv(R.entities??[],r,s,T,S,p,A,f+1);continue}const v=QT(u,y,o);if(v&&p.primitives.push(v),u==="LINE"){$r(p,hi(y.vertices),!1,o,b);continue}if(u==="CIRCLE"||u==="ARC"){const E=Pa(y.center),R=$t(y.radius,0);if(!E||R<=0)continue;const T=u==="ARC"?$t(y.startAngle,0):0,S=u==="ARC"?$t(y.endAngle,Math.PI*2):Math.PI*2;$r(p,aA(E,R,T,S),u==="CIRCLE",o,b);continue}if(u==="ELLIPSE"){const E=Pa(y.center),R=Pa(y.majorAxisEndPoint),T=$t(y.axisRatio,1);if(!E||!R||T<=0)continue;const S=$t(y.startAngle,0),A=$t(y.endAngle,Math.PI*2)-S;if(!Number.isFinite(A))continue;const I=(A%(Math.PI*2)+Math.PI*2)%(Math.PI*2)||Math.PI*2,L=S+I,C=Math.max(12,Math.min(96,Math.ceil((L-S)*24))),x=Array.from({length:C+1},(O,N)=>{const k=S+(L-S)*N/C;return{x:E.x+R.x*Math.cos(k)-R.y*T*Math.sin(k),y:E.y+R.y*Math.cos(k)+R.x*T*Math.sin(k)}});$r(p,x,Math.abs(L-S-Math.PI*2)<.03,o,b);continue}if(u==="LWPOLYLINE"||u==="POLYLINE"){const E=y.shape===!0||(Number(y.shape)&1)===1,R=nA(y.vertices,E);$r(p,R,E,o,b);continue}if(u==="SOLID"||u==="3DFACE"){const E=hi(y.points??y.vertices);$r(p,E,!0,o,b);continue}if(u==="SPLINE"){const E=hi(y.fitPoints).length>=2?hi(y.fitPoints):hi(y.controlPoints);$r(p,E,y.closed===!0,o,b),E.length&&p.unsupported.add("SPLINE approximation");continue}if(u==="TEXT"||u==="MTEXT"||u==="ATTDEF"){const E=mv(y.text),R=Pa(y.startPoint)??Pa(y.position);if(!R||!E)continue;const T=gv(o,R),S=Math.max(1,$t(y.textHeight,$t(y.height,2.5))),A=Math.max(Math.hypot(o[0],o[1]),Math.hypot(o[2],o[3]),.1);p.texts.push({point:T,text:E,height:S*A,rotation:$t(y.rotation,0)-Math.atan2(o[1],o[0])*180/Math.PI,color:b});continue}if(u==="POINT"){const E=Pa(y.position);E&&($r(p,[{x:E.x-.5,y:E.y},{x:E.x+.5,y:E.y}],!1,o,b),$r(p,[{x:E.x,y:E.y-.5},{x:E.x,y:E.y+.5}],!1,o,b));continue}p.unsupported.add(u)}}function bv(t){const r=[...t.paths.flatMap(s=>s.points),...t.texts.map(s=>s.point)];return r.length?{minX:Math.min(...r.map(s=>s.x)),minY:Math.min(...r.map(s=>s.y)),maxX:Math.max(...r.map(s=>s.x)),maxY:Math.max(...r.map(s=>s.y))}:null}function sA(t){const r=bv(t);if(!r)return;const s=Math.max(r.maxX-r.minX,1e-6),o=Math.max(r.maxY-r.minY,1e-6),l=Math.min((Jl-Qs*2)/s,(fi-Qs*2)/o),p=u=>Qs+(u-r.minX)*l+(Jl-Qs*2-s*l)/2,g=u=>fi-Qs-(u-r.minY)*l-(fi-Qs*2-o*l)/2,f=u=>u.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&apos;"),m=t.paths.map(u=>{const b=u.points.map((v,E)=>`${E?"L":"M"}${p(v.x).toFixed(2)} ${g(v.y).toFixed(2)}`);return u.closed&&b.push("Z"),`<path d="${b.join(" ")}" fill="none" stroke="${u.color}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>`}).join(""),y=t.texts.map(u=>{const b=p(u.point.x),v=g(u.point.y),E=Math.max(4,Math.min(20,u.height*l));return`<text x="${b.toFixed(2)}" y="${v.toFixed(2)}" fill="${u.color}" font-family="Arial Narrow,sans-serif" font-size="${E.toFixed(2)}" transform="rotate(${-u.rotation.toFixed(2)} ${b.toFixed(2)} ${v.toFixed(2)})">${f(u.text)}</text>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Jl} ${fi}" role="img"><rect width="${Jl}" height="${fi}" fill="#0d1722"/>${m}${y}</svg>`}function oA(t,r,s){const o=Pa(s.position)??{x:0,y:0},l=Pa(r.position)??{x:0,y:0},p=$t(s.xScale,1),g=$t(s.yScale,1),f=$t(s.rotation,0)*Math.PI/180,m=Math.cos(f),y=Math.sin(f),u=[{x:t.minX,y:t.minY},{x:t.minX,y:t.maxY},{x:t.maxX,y:t.minY},{x:t.maxX,y:t.maxY}].map(b=>{const v=(b.x-l.x)*p,E=(b.y-l.y)*g;return{x:o.x+m*v-y*E,y:o.y+y*v+m*E}});return{minX:Math.min(...u.map(b=>b.x)),minY:Math.min(...u.map(b=>b.y)),maxX:Math.max(...u.map(b=>b.x)),maxY:Math.max(...u.map(b=>b.y))}}function iA(t){return Pa(t.startPoint)??Pa(t.position)}function lA(t){return mv(t.text)}function vv(t,r){return r.map(s=>s).filter(s=>s.type?.toUpperCase()==="INSERT"&&String(s.name??"").toUpperCase()===t.toUpperCase())}function cA(t){const r=new Map;for(const s of t){const o=String(s.layer??"0").trim()||"0",l=$t(s.rotation,0),p=Math.round((l%360+360)%360),g=`${o.toUpperCase()}|${p}`,f=r.get(g);f?f.count+=1:r.set(g,{layer:o,rotationDegrees:p,count:1})}return[...r.values()].sort((s,o)=>s.layer.localeCompare(o.layer)||s.rotationDegrees-o.rotationDegrees)}function dA(t,r,s,o){const l=vv(t,o),p=l.filter(b=>!KT(b.layer)),g=l.length>0&&p.length===0;if(hv(t))return{labels:[],skippedContextOnly:g};const f=o.map(b=>b).filter(b=>["TEXT","MTEXT","ATTRIB"].includes(String(b.type??"").toUpperCase())).map(b=>({text:lA(b),point:iA(b),height:Math.max(1,$t(b.textHeight,$t(b.height,2.5)))})).filter(b=>!!(b.text&&b.point)&&!nf(b.text)),m=[];for(const b of p){const v=oA(s,r,b),E=(v.minY+v.maxY)/2,R=Math.max(v.maxX-v.minX,1),T=Math.max(v.maxY-v.minY,1),A=f.map(k=>{const P=k.point.x-v.maxX,te=Math.abs(k.point.y-E),X=Math.max(R*8,k.height*40,30),ae=Math.max(T*1.1,k.height*7);return{...k,dx:P,dy:te,score:Math.max(0,P)+te*1.75,maxGap:X,maxVertical:ae}}).filter(k=>k.dx>=-k.height*.5&&k.dx<=k.maxGap&&k.dy<=k.maxVertical).filter(k=>k.dx>=0).sort((k,P)=>k.score-P.score),I=A.length?A:f.map(k=>({...k,dx:k.point.x-v.maxX,dy:Math.abs(k.point.y-E),score:Math.hypot(k.point.x-(v.minX+v.maxX)/2,k.point.y-E),maxGap:Math.max(R*10,k.height*50,40),maxVertical:Math.max(T*2,k.height*10)})).filter(k=>k.score<=Math.max(R*8,T*10,k.height*60)).sort((k,P)=>k.score-P.score),L=I[0];if(!L)continue;const C=Math.max(L.height*2,R*.04,.5),x=Math.max(L.height*7,T*.8),O=I.filter(k=>Math.abs(k.point.x-L.point.x)<=C&&Math.abs(k.point.y-L.point.y)<=x).sort((k,P)=>P.point.y-k.point.y).slice(0,8),N=[...new Set(O.map(k=>k.text))].join(" · ");N&&m.push({text:N,score:L.score})}const y=new Map;for(const b of m){const v=b.text.toLowerCase().replace(/\s+/g," ").trim(),E=y.get(v);(E===void 0||b.score<E.score)&&y.set(v,b)}const u=p.length>1&&y.size>1;return{labels:u?[]:[...y.values()].sort((b,v)=>b.score-v.score).slice(0,4).map(b=>b.text),skippedContextOnly:g,...u?{ambiguous:!0}:{}}}function hc(t,r){let s;try{s=new pv().parseSync(t)}catch(g){const f=g instanceof Error?g.message:"Unknown DXF parser error";throw new Error(`The overview DXF could not be read: ${f}`)}if(!s?.blocks||!Array.isArray(s.entities))throw new Error("The overview DXF does not contain readable block and model-space data.");const o=tA(s),l=new Map(Object.entries(s.blocks).map(([g,f])=>[g.toUpperCase(),f])),p=new Map;for(const g of new Set(r)){const f=l.get(g.toUpperCase());if(!f||g.startsWith("*"))continue;const m={paths:[],texts:[],unsupported:new Set,primitives:[],nestedInsertCount:0};yv(f.entities??[],s.blocks,o,XT,GT,m,new Set([f.name.toUpperCase()]));const y=bv(m),u=m.paths.flatMap(C=>C.points),b=u.length?{minX:Math.min(...u.map(C=>C.x)),minY:Math.min(...u.map(C=>C.y)),maxX:Math.max(...u.map(C=>C.x)),maxY:Math.max(...u.map(C=>C.y))}:null,v=b?b.maxX-b.minX:null,E=b?b.maxY-b.minY:null,R=m.primitives.reduce((C,x)=>(C[x.type]=(C[x.type]??0)+1,C),{}),T=s.header?.$INSUNITS,S={schemaVersion:1,blockName:g,unitsCode:typeof T=="number"&&Number.isInteger(T)?T:null,basePoint:Cp(f.position)??{x:0,y:0,z:0},bounds:b,width:v,height:E,aspectRatio:v!==null&&E!==null&&E>0?v/E:null,primitiveCounts:R,primitives:m.primitives,nestedInsertCount:m.nestedInsertCount,unsupportedEntities:[...m.unsupported].sort(),transformPolicy:{allowedRotationsDegrees:null,mirrorAllowed:null,uniformScalingAllowed:null,nonUniformScalingAllowed:null,status:"UNSPECIFIED_REQUIRES_REVIEW"}},A=sA(m),I=cA(vv(g,s.entities)),L=y?dA(g,f,y,s.entities):{labels:[],skippedContextOnly:!1};p.set(g,{...A?{previewSvg:A}:{},geometryDescriptor:S,nearbyLabels:L.labels,...L.skippedContextOnly?{labelMatchSkipped:!0}:{},...L.ambiguous?{labelMatchAmbiguous:!0}:{},...I.length?{sourcePlacements:I}:{}})}return p}const ht=(t,r)=>t.find(s=>s.code===r)?.value.trim()??"",Ea=t=>ht(t,0).toUpperCase(),Js=t=>ht(t,Ea(t)==="DIMSTYLE"?105:5).toUpperCase(),ir=(...t)=>{const r=[];for(let s=0;s<t.length;s+=2)r.push({code:Number(t[s]),value:String(t[s+1])});return r},Py=t=>t>=330&&t<=369||t>=390&&t<=399||t===480||t===481||t===1005,Ju=t=>["DICTIONARY","ACDBDICTIONARYWDFLT"].includes(Ea(t)),uA=new Set(["BLOCK","ENDBLK","LINE","ARC","CIRCLE","ELLIPSE","LWPOLYLINE","POLYLINE","VERTEX","SEQEND","SPLINE","POINT","SOLID","TRACE","3DFACE","TEXT","MTEXT","ATTDEF","ATTRIB","INSERT","HATCH","DIMENSION","LEADER","TOLERANCE"]),pA=["VPORT","LTYPE","LAYER","STYLE","VIEW","UCS","APPID","DIMSTYLE","BLOCK_RECORD"];function lr(t){const r=[];for(const s of t){if(s.code===0&&r.push([]),!r.length)throw new Error("Invalid DXF record boundary.");r[r.length-1].push(s)}return r}function fA(t){let r=0;return t.filter(s=>s.code===102&&s.value.trim()==="{BLKREFS"?(r=1,!1):r?(s.code===102&&s.value.trim().startsWith("{")&&r++,s.code===102&&s.value.trim()==="}"&&r--,!1):!0)}class rf{sections=new Map;tables=new Map;blocks=new Map;modelRecords;text;objects;recordsByHandle=new Map;blockForRecord=new Map;tableForRecord=new Map;tableHandles=new Set;maxHandle=0;constructor(r){const s=co(r);let o="";for(let u=0;u<s.content.length;u+=16384)o+=String.fromCharCode(...s.content.subarray(u,u+16384));this.text=o;const l=o.replace(/^\uFEFF/,"").split(/\r\n|\n|\r/);for(;l.length&&l.at(-1)==="";)l.pop();if(l.length%2)throw new Error("DXF has an incomplete group-code/value pair.");const p=[];for(let u=0;u<l.length;u+=2){const b=Number(l[u].trim());if(!Number.isInteger(b))throw new Error("DXF has an invalid group code.");p.push({code:b,value:l[u+1]})}let g="";for(let u=0;u<p.length;u++){const b=p[u];if(b.code===0&&b.value.trim()==="SECTION"){if(g||p[u+1]?.code!==2)throw new Error("Invalid DXF section.");if(g=p[++u].value.trim().toUpperCase(),this.sections.has(g))throw new Error("Duplicate DXF section.");this.sections.set(g,[])}else b.code===0&&b.value.trim()==="ENDSEC"?g="":g&&this.sections.get(g).push(b)}if(g||!this.sections.has("BLOCKS")||!this.sections.has("ENTITIES"))throw new Error("A complete ASCII source DXF with BLOCKS and ENTITIES is required.");const f=lr(this.sections.get("TABLES")??[]);let m;for(const u of f)if(Ea(u)==="TABLE")m={name:ht(u,2).toUpperCase(),header:u,records:[]},this.tables.set(m.name,m),this.tableHandles.add(Js(u));else if(Ea(u)==="ENDTAB")m=void 0;else if(m){const b=Ea(u)==="BLOCK_RECORD"?fA(u):u;m.records.push(b),this.tableForRecord.set(b,m)}let y;for(const u of lr(this.sections.get("BLOCKS"))){if(Ea(u)==="BLOCK"){const b=ht(u,2);if(y={name:b,records:[]},this.blocks.has(b.toUpperCase()))throw new Error("Duplicate source block definition.");this.blocks.set(b.toUpperCase(),y)}if(!y)throw new Error("DXF block definition is incomplete.");y.records.push(u),this.blockForRecord.set(u,y.name.toUpperCase()),Ea(u)==="ENDBLK"&&(y=void 0)}if(y)throw new Error("DXF block definition has no ENDBLK.");this.modelRecords=lr(this.sections.get("ENTITIES")),this.objects=lr(this.sections.get("OBJECTS")??[]);for(const u of[...[...this.tables.values()].flatMap(b=>b.records),...[...this.blocks.values()].flatMap(b=>b.records),...this.modelRecords,...this.objects]){const b=Js(u);if(b){if(this.recordsByHandle.has(b))throw new Error("Duplicate DXF entity handle.");this.recordsByHandle.set(b,u),this.maxHandle=Math.max(this.maxHandle,parseInt(b,16)||0)}}for(const u of this.tableHandles)this.maxHandle=Math.max(this.maxHandle,parseInt(u,16)||0)}placements(){const r=new Map;for(const s of this.modelRecords){if(Ea(s)!=="INSERT"||ht(s,67)==="1"||ht(s,410)&&ht(s,410).toUpperCase()!=="MODEL")continue;const o=ht(s,2);if(!o||o.startsWith("*"))continue;const l=this.blocks.get(o.toUpperCase())?.name??o,p=r.get(l)??new Set;p.add(ht(s,8)||"0"),r.set(l,p)}return r}layerDetails(r){const s=this.tables.get("LAYER")?.records.find(o=>ht(o,2).toUpperCase()===r.toUpperCase());return s?`color=${Math.abs(Number(ht(s,62)||"7"))};lineweight=${ht(s,370)||"-3"};linetype=${ht(s,6)||"CONTINUOUS"}`:null}nativeAssetInfo(){const r=this.modelRecords.filter(l=>!["ATTRIB","VERTEX","SEQEND"].includes(Ea(l))),s=r.length?Js(r[0]):"";if(!r.length||!s)throw new Error("Native symbol DXF has no verifiable model-space geometry.");const o=this.tables.get("STYLE")?.records.flatMap(l=>[ht(l,3),ht(l,4)].filter(Boolean).flatMap(p=>/\.shx$/i.test(p)?[p]:p.includes(".")?[]:[`${p}.shx`]))??[];return{entityCount:r.length,firstHandle:s,requiredShapeFonts:[...new Set(o)]}}isolate(r){let s=this.maxHandle+1;const o=()=>(s++).toString(16).toUpperCase(),l=new Set,p=new Set,g=new Set,f=new Set,m=[],y=(z,V=!0)=>{Ju(z)&&V&&!g.has(z)&&(g.add(z),l.has(z)&&m.push(z)),l.has(z)||(l.add(z),m.push(z));const oe=this.tableForRecord.get(z);oe&&f.add(oe)},u=z=>{const V=z.toUpperCase();if(p.has(V))return;const oe=this.blocks.get(V);if(!oe||V.startsWith("*MODEL_SPACE")||V.startsWith("*PAPER_SPACE"))throw new Error(`Missing or external block dependency: ${z}`);if(Number(ht(oe.records[0],70))&28)throw new Error("External-reference blocks require native AutoCAD extraction.");p.add(V),oe.records.forEach(ye=>{if(!uA.has(Ea(ye)))throw new Error(`Unsupported native block entity: ${Ea(ye)}`);y(ye)});const ge=this.tables.get("BLOCK_RECORD")?.records.find(ye=>ht(ye,2).toUpperCase()===V);if(!ge)throw new Error("Source block has no BLOCK_RECORD; save a modern ASCII DXF first.");y(ge)},b=(z,V,oe=!0)=>{const ge=this.tables.get(z)?.records.find(ye=>ht(ye,2).toUpperCase()===V.toUpperCase());if(ge)z==="BLOCK_RECORD"?u(ht(ge,2)):y(ge);else if(oe)throw new Error(`Missing ${z} dependency: ${V}`)};u(r);for(const z of pA){const V=this.tables.get(z);if(!V)throw new Error(`Native symbol DXF is missing required ${z} table after safe repair.`);if(f.add(V),z==="VPORT"){const oe=V.records.find(ge=>ht(ge,2).toUpperCase()==="*ACTIVE");if(!oe)throw new Error("Native symbol DXF has no active *ACTIVE VPORT record after safe repair.");y(oe)}}b("LAYER","0");for(const z of["CONTINUOUS","BYLAYER","BYBLOCK"])b("LTYPE",z,!1);for(b("STYLE","STANDARD",!1),b("APPID","ACAD",!1),b("DIMSTYLE","STANDARD",!1);m.length;){const z=m.shift(),V=Ea(z);if(/IMAGEDEF|UNDERLAY|PDFDEFINITION|DGNDEFINITION|DWFDEFINITION|PROXY/.test(V))throw new Error(`External/proxy dependency ${V} requires native AutoCAD extraction.`);(V==="INSERT"||V==="DIMENSION")&&u(ht(z,2)),V==="DIMENSION"&&b("DIMSTYLE",ht(z,3)||"STANDARD");for(let oe=0;oe<z.length;oe++){const ge=z[oe];if(ge.code===8&&b("LAYER",ge.value.trim()||"0"),ge.code===6&&!["BYLAYER","BYBLOCK",""].includes(ge.value.trim().toUpperCase())&&b("LTYPE",ge.value.trim()),ge.code===7&&ge.value.trim()&&b("STYLE",ge.value.trim()),ge.code===1001&&b("APPID",ge.value.trim()),!Py(ge.code)||!ge.value.trim()||ge.value.trim()==="0"||Ju(z)&&[350,360].includes(ge.code)&&z[oe-1]?.code===3&&!g.has(z))continue;const ye=ge.value.trim().toUpperCase();if(this.tableHandles.has(ye))continue;const ze=this.recordsByHandle.get(ye);if(!ze)throw new Error(`Unresolved native DXF handle reference (${ge.code}).`);const Ce=this.blockForRecord.get(ze);if(Ce&&!p.has(Ce))throw new Error("Block metadata references unrelated drawing geometry; use native AutoCAD extraction.");if(this.modelRecords.includes(ze))throw new Error("Block metadata references source model-space geometry; use native AutoCAD extraction.");Ea(ze)==="BLOCK_RECORD"?u(ht(ze,2)):y(ze,ge.code!==330)}}const v=new Set,E=new Set,R=z=>{if(v.has(z))throw new Error("Circular block references cannot be isolated safely.");if(!E.has(z)){v.add(z);for(const V of this.blocks.get(z).records)["INSERT","DIMENSION"].includes(Ea(V))&&R(ht(V,2).toUpperCase());v.delete(z),E.add(z)}};if(R(r.toUpperCase()),[...l].some(z=>/BLOCK.*(?:PARAMETER|ACTION)|BLOCKREPRESENTATION|EVALUATION_GRAPH/.test(Ea(z))||z.some(V=>V.code===3&&/ACAD_ENHANCEDBLOCK/i.test(V.value))))throw new Error("Dynamic blocks require native AutoCAD extraction; their behavior is not approximated.");const T=this.tables.get("BLOCK_RECORD");f.add(T);const S=this.blocks.get(r.toUpperCase()),A=T.records.find(z=>ht(z,2).toUpperCase()===r.toUpperCase()),I=o(),L=(z,V)=>ir(0,"BLOCK_RECORD",5,V,330,Js(T.header),100,"AcDbSymbolTableRecord",100,"AcDbBlockTableRecord",2,z,70,0,280,1,281,0),C=z=>z.map(V=>[2,3].includes(V.code)?{...V,value:"*Model_Space"}:Ea(z)==="BLOCK"&&[10,20,30,70].includes(V.code)?{...V,value:"0"}:V),x=[];for(const z of[...f].sort((V,oe)=>V.name==="BLOCK_RECORD"?1:oe.name==="BLOCK_RECORD"?-1:0)){const V=z.records.filter(oe=>l.has(oe)).map(oe=>oe===A?C(oe):oe);z.name==="BLOCK_RECORD"&&V.push(L("*Paper_Space",I)),x.push(...ir(0,"TABLE",2,z.name,5,Js(z.header),330,"0",100,"AcDbSymbolTable",70,V.length),...z.name==="DIMSTYLE"?ir(100,"AcDbDimStyleTable"):[],...V.flat(),...ir(0,"ENDTAB"))}const O=[...C(S.records[0]),...S.records.at(-1),...ir(0,"BLOCK",5,o(),330,I,100,"AcDbEntity",8,"0",100,"AcDbBlockBegin",2,"*Paper_Space",70,0,10,0,20,0,30,0,3,"*Paper_Space",1,"",0,"ENDBLK",5,o(),330,I,100,"AcDbEntity",8,"0",100,"AcDbBlockEnd")];for(const z of p)z!==r.toUpperCase()&&O.push(...this.blocks.get(z).records.flat());const N=this.objects.filter(z=>l.has(z)).map(z=>!Ju(z)||g.has(z)?z:z.filter((V,oe)=>V.code===3&&[350,360].includes(z[oe+1]?.code)?l.has(this.recordsByHandle.get(z[oe+1].value.trim().toUpperCase())):[350,360].includes(V.code)&&z[oe-1]?.code===3?l.has(this.recordsByHandle.get(V.value.trim().toUpperCase())):!0)).flat(),k=S.records.slice(1,-1).flat();if(!k.length)throw new Error("The selected block contains no native entities.");const P=new Set(["$ACADVER","$DWGCODEPAGE","$INSUNITS","$MEASUREMENT","$LTSCALE","$CELTSCALE","$PSLTSCALE"]),te=[];let X=!1;for(const z of this.sections.get("HEADER")??[])z.code===9&&(X=P.has(z.value.trim())),X&&te.push(z);te.push(...ir(9,"$HANDSEED",5,o(),9,"$INSBASE",10,ht(S.records[0],10)||"0",20,ht(S.records[0],20)||"0",30,ht(S.records[0],30)||"0"));const ae=new Set([...l].map(z=>Ea(z))),de=lr(this.sections.get("CLASSES")??[]).filter(z=>ae.has(ht(z,1).toUpperCase())).flat(),ve=(z,V)=>[...ir(0,"SECTION",2,z),...V,...ir(0,"ENDSEC")],se=[...ve("HEADER",te),...de.length?ve("CLASSES",de):[],...ve("TABLES",x),...ve("BLOCKS",O),...ve("ENTITIES",k),...N.length?ve("OBJECTS",N):[],...ir(0,"EOF")],F=new Set;for(const z of[...lr(x),...lr(O),...lr(k),...lr(N)]){const V=Js(z);if(V){if(F.has(V))throw new Error("Duplicate handle in isolated DXF.");F.add(V)}}for(const z of se)if(Py(z.code)&&z.value.trim()&&z.value.trim()!=="0"&&!F.has(z.value.trim().toUpperCase()))throw new Error(`A required DXF reference was not retained (${z.code}).`);const K=se.map(z=>`${z.code}\r
${z.value}\r
`).join(""),le=new Uint8Array(K.length);for(let z=0;z<K.length;z++)le[z]=K.charCodeAt(z);const Ee=co(le).content;let q="";for(let z=0;z<Ee.length;z+=16384)q+=String.fromCharCode(...Ee.subarray(z,z+16384));ef(q);const ee=new pv().parseSync(q);if(!ee?.entities.length||!ee.blocks?.["*Model_Space"])throw new Error("The isolated block DXF failed its structural round-trip validation.");return Ee}}const ep=(t,r)=>t.item.fields.find(s=>s.label===r)?.value.trim()??"";function Oy(t,r){const o=t.reviewCandidates.filter(f=>f.sourceGroup===r).filter(f=>f.item.category==="symbol"),p=[...t.companyItems,...Object.values(t.projects).flatMap(f=>f.items)].filter(f=>f.category==="symbol"&&f.fields.some(m=>m.label==="Source drawing ID"&&m.value===r)).filter(f=>f.reviewStatus==="reviewed"),g=[...new Set(p.flatMap(f=>f.fields.filter(m=>m.label==="Target CAD layer"||m.label==="Source insert layer(s)").map(m=>m.value).filter(Boolean)))];return{pending:o.filter(f=>f.status==="needs-review").length,approved:p.length,dismissed:o.filter(f=>f.status==="dismissed").length,layers:g}}function hA(t,r,s,o=new Set){if(t.format!=="DXF"||t.category!=="company-standard")throw new Error("Select a saved DXF classified as a Legends Library standard. DWG still uses the AutoCAD extractor.");const l=new rf(r),p=l.placements(),g=[...p].filter(([,S])=>S.size===1&&!!Ap[[...S][0].trim().toUpperCase()]),f=hc(l.text,g.map(([S])=>S)),m=[],y=[],u=new Map,b=[];let v=0;const E=new Set,R=[...s.reviewCandidates],T=(S,A,I,L=[])=>{const C=`extract-${t.id}-${S}-${A}`;return{id:C,proposedScope:"company",sourceGroup:t.id,status:"needs-review",item:{id:C,category:S==="BLOCK"?"symbol":"layer",name:`${S==="BLOCK"?"Block":"LAYER"} · ${A}`,summary:"Extracted from the saved DXF on this device. Only verified placement layers can be batch-approved.",sourceFile:t.label,sourceKind:"extracted-dwg",scope:"company",reviewStatus:"needs-review",canPromote:!1,fields:[{label:S==="BLOCK"?"Block name":"CAD name",value:A},{label:"Source drawing ID",value:t.id},{label:"Source discipline",value:t.discipline},{label:"Neutral source alias",value:"SOURCE_LOCAL"},{label:"Extracted details",value:I},...L]}}};for(const[S,A]of p){const I=[...A][0];if(A.size!==1||!Ap[I.trim().toUpperCase()]){b.push({blockName:S,reason:A.size>1?"Mixed placement layers; review required.":"Internal or unsupported placement layer."});continue}const L=R.find(N=>N.sourceGroup===t.id&&ep(N,"Block name").toUpperCase()===S.toUpperCase()),C=[...s.companyItems,...Object.values(s.projects).flatMap(N=>N.items)].some(N=>N.fields.some(k=>k.label==="Source drawing ID"&&k.value===t.id)&&N.fields.some(k=>k.label==="Block name"&&k.value.trim().toUpperCase()===S.toUpperCase()));if(L&&L.status!=="needs-review"||C){v++;continue}if(!l.layerDetails(I)){b.push({blockName:S,reason:"The placement layer has no LAYER table record."});continue}const O=L&&ep(L,"Block asset ID")||`${t.id}|${S}`;try{if(!o.has(O)){const k=l.isolate(S),P=f.get(S);m.push({id:O,sourceId:t.id,blockName:S,content:k,format:"DXF",previewSvg:P?.previewSvg??null,nearbyLabels:P?.nearbyLabels??[],labelMatchAmbiguous:P?.labelMatchAmbiguous??!1,labelMatchSkipped:P?.labelMatchSkipped??!0,sourcePlacements:P?.sourcePlacements??[],...P?.geometryDescriptor?{geometryDescriptor:P.geometryDescriptor}:{}})}const N=T("BLOCK",S,`sourceLayer=${I};nativeIsolatedDxf=true`,[{label:"Block asset ID",value:O},{label:"Fallback category",value:""},{label:"Source insert layer(s)",value:I}]);if(L){const k=new Set(["Extracted details","Source insert layer(s)","Block asset ID"]);u.set(L.id,{...L,item:{...L.item,fields:[...L.item.fields.filter(P=>!k.has(P.label)),...N.item.fields.filter(P=>k.has(P.label))]}})}else y.push(N);E.add(I)}catch(N){b.push({blockName:S,reason:N instanceof Error?N.message:"Native DXF isolation failed."})}}for(const S of E){const A=R.some(L=>L.sourceGroup===t.id&&L.item.category==="layer"&&ep(L,"CAD name").toUpperCase()===S.toUpperCase()),I=s.companyItems.some(L=>L.category==="layer"&&L.fields.some(C=>C.label==="Source drawing ID"&&C.value===t.id)&&L.fields.some(C=>C.label==="CAD name"&&C.value.toUpperCase()===S.toUpperCase()));!A&&!I&&y.push(T("LAYER",S,l.layerDetails(S)))}return{library:{...s,reviewCandidates:[...s.reviewCandidates.map(S=>u.get(S.id)??S),...y]},assets:m,skipped:b,preserved:v,prepared:E.size?m.length:0,eligibleSymbols:g.length,addedSymbols:y.filter(S=>S.item.category==="symbol").length,updatedSymbols:u.size,detectedLayers:[...new Set([...p.values()].flatMap(S=>[...S]))]}}const gA=40*1024*1024,mA=40*1024*1024,yA=48,bA=15,vA=32;function EA(t){const r=[];let s=0;for(;s<t.length;){const o=t[s];if(/\s/.test(o)){s+=1;continue}if(o==="("||o===")"){r.push(o),s+=1;continue}if(o==="."&&(s+1===t.length||/[\s)]/.test(t[s+1]))){r.push(o),s+=1;continue}if(o==='"'){let p="";for(s+=1;s<t.length&&t[s]!=='"';)if(t[s]==="\\"&&s+1<t.length){s+=1;const g=t[s];p+=g==="n"?`
`:g==="r"?"\r":g,s+=1}else p+=t[s],s+=1;if(t[s]!=='"')throw new Error("The AutoCAD geometry log contains an unfinished string value.");s+=1,r.push(JSON.stringify(p));continue}const l=s;for(;s<t.length&&!/[\s()]/.test(t[s]);)s+=1;if(l===s)throw new Error("The AutoCAD geometry log contains an invalid value.");r.push(t.slice(l,s))}return r}function Rp(t,r,s=0){if(s>40)throw new Error("The AutoCAD geometry log nesting is too deep to read safely.");const o=t[r.index++];if(o===void 0)throw new Error("The AutoCAD geometry log contains an incomplete geometry record.");if(o!=="("){if(o===")")throw new Error("The AutoCAD geometry log contains an unexpected closing bracket.");return o.startsWith('"')?JSON.parse(o):/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(o)?Number(o):o.toLowerCase()==="nil"?null:o.toUpperCase()==="T"?!0:o}const l=[];for(;r.index<t.length&&t[r.index]!==")";){if(t[r.index]==="."){if(l.length!==1)throw new Error("The AutoCAD geometry log contains a malformed pair.");r.index+=1;const p=Rp(t,r,s+1);if(t[r.index++]!==")")throw new Error("The AutoCAD geometry log contains a malformed pair.");return{kind:"pair",first:l[0],rest:p}}l.push(Rp(t,r,s+1))}if(t[r.index++]!==")")throw new Error("The AutoCAD geometry log contains an incomplete list.");return l}function oc(t){const r=EA(t),s={index:0},o=Rp(r,s);if(s.index!==r.length)throw new Error("The AutoCAD geometry log has trailing geometry data.");return o}function ic(t,r){if(Array.isArray(t))for(const s of t){if(s&&typeof s=="object"&&!Array.isArray(s)&&"kind"in s&&String(s.first)===r)return s.rest;if(Array.isArray(s)&&s.length>=2&&s[0]===r)return s.length===2?s[1]:s.slice(1)}}function wA(t,r){return!Array.isArray(t)||t.length<r||t.slice(0,r).some(s=>typeof s!="number"||!Number.isFinite(s))?null:t.slice(0,r)}function xA(t){if(!Array.isArray(t))return{};const r={};for(const s of t){if(s&&typeof s=="object"&&!Array.isArray(s)&&"kind"in s){const o=s;typeof o.first=="string"&&typeof o.rest=="number"&&Number.isFinite(o.rest)&&(r[o.first]=o.rest);continue}!Array.isArray(s)||typeof s[0]!="string"||typeof s[1]!="number"||!Number.isFinite(s[1])||(r[s[0]]=s[1])}return r}function SA(t){const r=oc(t);return Array.isArray(r)?r.filter(s=>typeof s=="string"):[]}function TA(t){if(new TextEncoder().encode(t).byteLength>gA)throw new Error("The AutoCAD geometry log is over the 40 MB local review limit.");const r=new Map,s=[],o=new Set;for(const l of t.split(/\r?\n/)){if(l.startsWith("SCAN|")){const T=l.split("|");T[1]&&Number.isInteger(Number(T[2]))&&o.add(`${T[1]}:${Number(T[2])}`);continue}if(l.startsWith("ENTITY|")){const T=l.indexOf("|NORMALIZED=");if(T<0)continue;const S=l.slice(0,T).split("|"),A=S[3]?.trim(),I=S[4]?.trim().toUpperCase();if(!A||!I)continue;const L=oc(l.slice(T+12));r.set(A,{handle:A,type:I,descriptor:L});continue}if(!l.startsWith("CANDIDATE|"))continue;const p=l.split("|"),g=T=>p.find(S=>S.startsWith(`${T}=`))?.slice(T.length+1),f=p[3]?.trim(),m=p[1]?.trim(),y=Number(p[2]),u=g("SOURCE_HANDLES"),b=g("BOUNDS"),v=g("PRIMITIVE_COUNTS");if(!f||!m||!Number.isInteger(y)||!u)continue;const E=b?oc(b):null,R=wA(E,4);s.push({id:f,sourceAlias:m,page:y,handles:SA(u),bounds:R,primitiveCounts:v?xA(oc(v)):{}})}if(r.size===0||o.size===0)throw new Error("This log has no readable geometry scans. Use AUTOCAD_GEOMETRY_SCAN.log from a current runner.");return{entities:r,candidates:s,pages:o.size}}function _p(t){return typeof t=="number"&&Number.isFinite(t)?[t]:Array.isArray(t)?t.flatMap(_p):[]}function Ev(t){return Array.isArray(t)?t.flatMap(r=>{if(r&&typeof r=="object"&&!Array.isArray(r)&&"kind"in r){const s=r;return typeof s.first=="number"&&Number.isFinite(s.first)?[{code:s.first,values:_p(s.rest)}]:[]}return Array.isArray(r)&&typeof r[0]=="number"?[{code:r[0],values:r.slice(1).flatMap(_p)}]:[]}):[]}function AA(t){return Ev(ic(t,"properties"))}function eo(t,r,s=0){const o=t.filter(l=>l.code===r)[s];return!o||o.values.length<2?null:{x:o.values[0],y:o.values[1]}}function Ip(t,r,s){if(!Number.isFinite(s)||Math.abs(s)<1e-5)return[t,r];const o=r.x-t.x,l=r.y-t.y,p=Math.hypot(o,l);if(p<1e-9)return[t,r];const g=4*Math.atan(s),f=p*(1-s*s)/(4*s),m={x:(t.x+r.x)/2-l/p*f,y:(t.y+r.y)/2+o/p*f},y=Math.atan2(t.y-m.y,t.x-m.x),u=Math.hypot(t.x-m.x,t.y-m.y),b=Math.max(4,Math.min(32,Math.ceil(Math.abs(g)/(Math.PI/12))));return Array.from({length:b+1},(v,E)=>{const R=y+g*E/b;return{x:m.x+Math.cos(R)*u,y:m.y+Math.sin(R)*u}})}function wv(t){const r=AA(t.descriptor),s=t.type;if(s==="LINE"){const o=eo(r,10),l=eo(r,11);return o&&l?[o,l]:[]}if(s==="CIRCLE"||s==="ARC"){const o=eo(r,10),l=r.find(b=>b.code===40)?.values[0]??0;if(!o||l<=0)return[];const p=r.find(b=>b.code===50)?.values[0]??0,g=r.find(b=>b.code===51)?.values[0]??Math.PI*2,f=b=>Math.abs(b)>Math.PI*2+.1?b*Math.PI/180:b,m=s==="CIRCLE"?0:f(p);let y=s==="CIRCLE"?Math.PI*2:f(g)-m;for(;y<=0;)y+=Math.PI*2;const u=Math.max(12,Math.min(48,Math.ceil(y/(Math.PI/12))));return Array.from({length:u+1},(b,v)=>{const E=m+y*v/u;return{x:o.x+Math.cos(E)*l,y:o.y+Math.sin(E)*l}})}if(s==="LWPOLYLINE"){const o=[];let l=null;for(const m of r)m.code===10&&m.values.length>=2?(l={point:{x:m.values[0],y:m.values[1]},bulge:0},o.push(l)):m.code===42&&l&&(l.bulge=m.values[0]??0);const p=ic(t.descriptor,"closed")===!0;if(o.length<2)return o.map(m=>m.point);const g=[],f=p?o.length:o.length-1;for(let m=0;m<f;m+=1){const y=o[m],u=o[(m+1)%o.length],b=Ip(y.point,u.point,y.bulge);g.push(...m?b.slice(1):b)}return p||g.push(o[o.length-1].point),g}if(s==="POLYLINE"){const o=ic(t.descriptor,"polylineVertices");if(!Array.isArray(o))return[];const l=o.flatMap(m=>{const y=Ev(m),u=eo(y,10);return u?[{point:u,bulge:y.find(b=>b.code===42)?.values[0]??0}]:[]});if(l.length<2)return l.map(m=>m.point);const p=ic(t.descriptor,"closed")===!0,g=p?l.length:l.length-1,f=[];for(let m=0;m<g;m+=1){const y=l[m],u=l[(m+1)%l.length],b=Ip(y.point,u.point,y.bulge);f.push(...m?b.slice(1):b)}return p||f.push(l[l.length-1].point),f}if(s==="ELLIPSE"){const o=eo(r,10),l=eo(r,11),p=r.find(u=>u.code===40)?.values[0]??0;if(!o||!l||p<=0)return[];const g=r.find(u=>u.code===41)?.values[0]??0;let m=(r.find(u=>u.code===42)?.values[0]??Math.PI*2)-g;for(;m<=0;)m+=Math.PI*2;if(!Number.isFinite(m)||m>Math.PI*2+1e-6)return[];const y=Math.max(12,Math.min(96,Math.ceil(m/(Math.PI/24))));return Array.from({length:y+1},(u,b)=>{const v=g+m*b/y,E=Math.cos(v),R=Math.sin(v)*p;return{x:o.x+l.x*E-l.y*R,y:o.y+l.y*E+l.x*R}})}return s==="SPLINE"?r.filter(o=>o.code===11&&o.values.length>=2).map(o=>({x:o.values[0],y:o.values[1]})):[]}function xv(t){const r=t.geometry,s=t.transform,o=p=>({x:s[0]*p.x+s[2]*p.y+s[4],y:s[1]*p.x+s[3]*p.y+s[5]}),l=r.vertices??r.fitPoints??r.controlPoints;if((t.type==="LINE"||t.type==="SPLINE")&&l?.length)return l.map(o);if(t.type==="LWPOLYLINE"||t.type==="POLYLINE"){if(!l?.length)return[];const p=r.closed===!0,g=[],f=p?l.length:l.length-1;for(let m=0;m<f;m+=1){const y=l[m],u=l[(m+1)%l.length],b=Ip(y,u,y.bulge??0).map(o);g.push(...m?b.slice(1):b)}return p||g.push(o(l[l.length-1])),g}if(t.type==="CIRCLE"||t.type==="ARC"){const p=r.center,g=Number(r.radius);if(!p||!Number.isFinite(g)||g<=0)return[];const f=t.type==="ARC"?Number(r.startAngle??0):0;let m=t.type==="ARC"?Number(r.endAngle??f+Math.PI*2)-f:Math.PI*2;for(;m<=0;)m+=Math.PI*2;const y=Math.max(12,Math.min(48,Math.ceil(m/(Math.PI/12))));return Array.from({length:y+1},(u,b)=>{const v=f+m*b/y;return o({x:p.x+Math.cos(v)*g,y:p.y+Math.sin(v)*g})})}if(t.type==="ELLIPSE"){const p=r.center,g=r.majorAxisEndPoint,f=Number(r.axisRatio);if(!p||!g||!Number.isFinite(f)||f<=0)return[];const m=Number(r.startAngle??0);let u=Number(r.endAngle??Math.PI*2)-m;for(;u<=0;)u+=Math.PI*2;if(!Number.isFinite(u)||u>Math.PI*2+1e-6)return[];const b=Math.max(12,Math.min(96,Math.ceil(u/(Math.PI/24))));return Array.from({length:b+1},(v,E)=>{const R=m+u*E/b;return o({x:p.x+g.x*Math.cos(R)-g.y*f*Math.sin(R),y:p.y+g.y*Math.cos(R)+g.x*f*Math.sin(R)})})}return[]}function Sv(t,r=yA){return t.length<=r?t:Array.from({length:r},(s,o)=>t[Math.floor(o*(t.length-1)/(r-1))])}function Lp(t){const r=Sv(t.filter(l=>Number.isFinite(l.x)&&Number.isFinite(l.y)));if(r.length<2)return[];const s={x:r.reduce((l,p)=>l+p.x,0)/r.length,y:r.reduce((l,p)=>l+p.y,0)/r.length},o=Math.sqrt(r.reduce((l,p)=>l+(p.x-s.x)**2+(p.y-s.y)**2,0)/r.length);return!Number.isFinite(o)||o<1e-9?[]:r.map(l=>({x:(l.x-s.x)/o,y:(l.y-s.y)/o}))}function kp(t){return t.length?{minX:Math.min(...t.map(r=>r.x)),minY:Math.min(...t.map(r=>r.y)),maxX:Math.max(...t.map(r=>r.x)),maxY:Math.max(...t.map(r=>r.y))}:null}function jy(t){return t?Math.hypot(t.maxX-t.minX,t.maxY-t.minY):0}function qy(t,r){const s=new Set([...Object.keys(t),...Object.keys(r)]);let o=0,l=0;for(const p of s){const g=t[p]??0,f=r[p]??0;o+=Math.max(g,f),l+=Math.abs(g-f)}return o===0?0:Math.max(0,1-l/(2*o))}function My(t,r){if(!t||!r)return 0;const s=Math.max(t.maxX-t.minX,1e-9),o=Math.max(t.maxY-t.minY,1e-9),l=Math.max(r.maxX-r.minX,1e-9),p=Math.max(r.maxY-r.minY,1e-9),g=Math.max(s/o,o/s),f=Math.max(l/p,p/l);return Math.exp(-Math.abs(Math.log(g/f)))}function $y(t,r){let s=0;for(const o of t){let l=Number.POSITIVE_INFINITY;for(const p of r){const g=(o.x-p.x)**2+(o.y-p.y)**2;g<l&&(l=g)}s+=l}return s/t.length}function DA(t,r){let s=Number.POSITIVE_INFINITY,o=0;for(let l=0;l<360;l+=bA){const p=l*Math.PI/180,g=Math.cos(p),f=Math.sin(p),m=r.map(u=>({x:g*u.x-f*u.y,y:f*u.x+g*u.y})),y=Math.sqrt(($y(t,m)+$y(m,t))/2);y<s&&(s=y,o=l)}return{residual:s,rotation:o}}function NA(t,r){return t.handles.flatMap(s=>{const o=r.get(s);return o?wv(o):[]})}function CA(t,r){const s=new Set;for(const o of t.handles){const l=r.get(o);(!l||wv(l).length<2)&&s.add(l?.type??"MISSING_ENTITY")}return[...s].sort()}function Fy(t){return t.primitives.flatMap(xv)}function RA(t){const r=new Set(["LINE","ARC","CIRCLE","ELLIPSE","LWPOLYLINE","POLYLINE"]),s=new Set(["TEXT","MTEXT","ATTRIB","ATTDEF","HATCH","DIMENSION","LEADER","MLEADER"]),o=t.unsupportedEntities.filter(b=>!s.has(b.toUpperCase())),l=t.primitives.filter(b=>r.has(b.type));if(o.length>0||l.length===0)return null;for(const b of l)if((b.type==="LWPOLYLINE"||b.type==="POLYLINE")&&(b.geometry.vertices??[]).some(v=>Math.abs(v.bulge??0)>1e-6))return null;const p=l.flatMap(xv),g=Sv(Lp(p),24);if(g.length<2)return null;const f=kp(p);if(!f)return null;const m={PATH:0,CURVE:0};for(const b of l)b.type==="LINE"||b.type==="LWPOLYLINE"||b.type==="POLYLINE"?m.PATH+=1:m.CURVE+=1;const y=f.maxX-f.minX,u=f.maxY-f.minY;return y<=1e-9||u<=1e-9?null:{points:g.map(b=>[b.x,b.y]),primitiveClasses:m,aspectRatio:Math.max(y/u,u/y)}}function _A(t,r){if(new TextEncoder().encode(t).byteLength>mA)throw new Error("The CAD block geometry index is over the 40 MB local review limit.");let s;try{s=JSON.parse(t)}catch{throw new Error("The selected file is not valid CAD_BLOCK_GEOMETRY_INDEX.json.")}if(!s||typeof s!="object"||s.localOnly!==!0||!Array.isArray(s.blocks))throw new Error("This is not a local-only CAD block geometry index from the runner package.");return s.blocks.filter(o=>o.indexStatus==="INDEXED"&&(o.discipline===r||o.discipline==="Shared")&&typeof o.blockName=="string"&&typeof o.blockAssetId=="string"&&o.geometry&&typeof o.geometry=="object")}function IA(t,r,s){const o=TA(t),p=_A(r,s).flatMap(f=>{const m=f.geometry,y=Lp(Fy(m));return!y.length||!m.bounds?[]:[{block:f,geometry:m,cloud:y,bounds:kp(Fy(m)),primitiveCounts:m.primitiveCounts??{}}]}),g=o.candidates.map(f=>{const m=CA(f,o.entities);if(m.length)return{...f,best:null,second:null,status:"UNMATCHED",reason:`Matching withheld because candidate geometry is incomplete or unsupported: ${m.join(", ")}.`};const y=NA(f,o.entities),u=Lp(y),b=f.bounds?{minX:f.bounds[0],minY:f.bounds[1],maxX:f.bounds[2],maxY:f.bounds[3]}:kp(y);if(p.length===0)return{...f,best:null,second:null,status:"NO_INDEXED_BLOCKS",reason:"No indexed approved blocks for this discipline."};if(u.length<2||!b)return{...f,best:null,second:null,status:"UNMATCHED",reason:"Candidate has too little supported geometry to compare."};const E=p.map(L=>({prepared:L,coarse:My(b,L.geometry.bounds)*.75+qy(f.primitiveCounts,L.primitiveCounts)*.25})).sort((L,C)=>C.coarse-L.coarse).slice(0,vA).map(({prepared:L})=>L).map(L=>{const C=qy(f.primitiveCounts,L.primitiveCounts),x=My(b,L.geometry.bounds),O=DA(u,L.cloud),N=Math.exp(-O.residual*2.5),k=Math.max(0,Math.min(1,N*.7+C*.2+x*.1)),P=jy(b),te=jy(L.geometry.bounds),X=String(L.block.category??""),ae=/\b(equipment|tower|vessel|tank|exchanger|column|drum)\b/i.test(X);return{blockAssetId:String(L.block.blockAssetId),blockName:String(L.block.blockName),category:X,targetLayer:String(L.block.targetLayer??""),score:k,geometryResidual:O.residual,primitiveSimilarity:C,aspectSimilarity:x,rotationDegrees:O.rotation,estimatedUniformScale:ae||te<=1e-9?null:P/te,indexStatus:String(L.block.indexStatus)}}).sort((L,C)=>C.score-L.score||L.blockName.localeCompare(C.blockName)),R=E[0]??null,T=E[1]??null,S=R&&T?R.score-T.score:Number.POSITIVE_INFINITY,A=!R||R.score<.9?"UNMATCHED":S<.02?"AMBIGUOUS_REVIEW":R.score>=.97?"HIGH_CANDIDATE_REVIEW":"REVIEW";return{...f,best:R,second:T,status:A,reason:A==="AMBIGUOUS_REVIEW"?"Top library shapes are too close to identify safely.":A==="UNMATCHED"?"No geometry match reached the initial review threshold.":"Experimental shape score only; human confirmation is required."}});return{scan:o,candidates:g,indexedBlockCount:p.length}}function LA(t,r){return JSON.stringify({schemaVersion:1,localOnly:!0,discipline:r,generatedAt:new Date().toISOString(),note:"Experimental geometry similarity rankings. Scores are not probabilities or approvals. Source geometry was not changed; every candidate requires human review.",pagesScanned:t.scan.pages,indexedBlocks:t.indexedBlockCount,candidates:t.candidates},null,2)}function Uy(t){return t===void 0?"—":`${(t*100).toFixed(1)}%`}function kA(t){return t==null?"Review":`${t.toFixed(3)}×`}function PA({discipline:t}){const[r,s]=j.useState(null),[o,l]=j.useState(null),[p,g]=j.useState(null),[f,m]=j.useState(""),[y,u]=j.useState(!1),b=async()=>{if(!r||!o){m("Choose both AUTOCAD_GEOMETRY_SCAN.log and CAD_BLOCK_GEOMETRY_INDEX.json.");return}u(!0),m(""),g(null);try{const[E,R]=await Promise.all([r.text(),o.text()]),T=IA(E,R,t);g({scanName:r.name,indexName:o.name,discipline:t,indexedBlockCount:T.indexedBlockCount,pagesScanned:T.scan.pages,candidates:T.candidates})}catch(E){m(E instanceof Error?E.message:"The local geometry report could not be compared.")}finally{u(!1)}},v=()=>{if(!p)return;const E=LA({scan:{entities:new Map,candidates:[],pages:p.pagesScanned},candidates:p.candidates,indexedBlockCount:p.indexedBlockCount},p.discipline),R=URL.createObjectURL(new Blob([E],{type:"application/json"})),T=document.createElement("a");T.href=R,T.download="LOCAL_GEOMETRY_MATCH_REVIEW.json",T.click(),URL.revokeObjectURL(R)};return c.jsxs("section",{className:"geometry-match-review","aria-labelledby":"geometry-match-title","data-testid":"panel-geometry-match-review",children:[c.jsxs("div",{className:"geometry-match-heading",children:[c.jsx("span",{className:"geometry-match-icon",children:c.jsx(_w,{size:16})}),c.jsxs("div",{children:[c.jsx("h3",{id:"geometry-match-title",children:"Review geometry matches"}),c.jsx("p",{children:"Compare a local AutoCAD scan with indexed approved blocks. Source drawings are not changed."})]})]}),c.jsxs("div",{className:"geometry-match-privacy",children:[c.jsx(ip,{size:14})," Both files are read and compared in this browser; nothing is uploaded."]}),c.jsx("p",{className:"geometry-match-instructions",children:"Use the scan log from AutoCAD and the index file from that same runner kit. The result is a local review aid only."}),c.jsxs("div",{className:"geometry-match-inputs",children:[c.jsxs("label",{children:[c.jsx("span",{children:"AutoCAD geometry scan log"}),c.jsx("input",{type:"file",accept:".log,.txt","aria-label":"Select AutoCAD geometry scan log",onChange:E=>{s(E.currentTarget.files?.[0]??null),g(null),m("")},"data-testid":"input-geometry-scan-log"})]}),c.jsxs("label",{children:[c.jsx("span",{children:"CAD block geometry index"}),c.jsx("input",{type:"file",accept:".json,application/json","aria-label":"Select CAD block geometry index",onChange:E=>{l(E.currentTarget.files?.[0]??null),g(null),m("")},"data-testid":"input-cad-geometry-index"})]}),c.jsxs("button",{className:"btn primary",type:"button",onClick:()=>{b()},disabled:y||!r||!o,"data-testid":"button-build-geometry-match-report",children:[c.jsx(gs,{size:14}),y?"Comparing…":"Compare geometry"]})]}),f&&c.jsx("p",{className:"geometry-match-error",role:"alert",children:f}),p&&c.jsxs("div",{className:"geometry-match-results","data-testid":"geometry-match-results",children:[c.jsxs("div",{className:"geometry-match-summary",role:"status",children:[p.discipline,": ",p.candidates.length," candidate group(s) across ",p.pagesScanned," page(s); ",p.indexedBlockCount," indexed approved block(s)."]}),p.indexedBlockCount===0&&c.jsx("p",{className:"geometry-match-warning",children:"No matching indexed blocks were found for this discipline. Check that the selected index came from the same local runner package."}),p.indexedBlockCount>0&&p.candidates.length===0&&c.jsx("p",{className:"geometry-match-warning",children:"AutoCAD found no geometry candidate groups on the scanned pages. No blocks were inserted or drawings changed."}),p.candidates.map(E=>c.jsxs("article",{className:"geometry-match-card",children:[c.jsxs("div",{className:"geometry-match-card-head",children:[c.jsx("strong",{children:E.id}),c.jsx("span",{className:`geometry-match-status status-${E.status.toLowerCase()}`,children:E.status.replaceAll("_"," ")})]}),c.jsxs("div",{className:"geometry-match-card-meta",children:["Page ",E.page," · ",E.handles.length," source entities · ",E.sourceAlias]}),c.jsxs("div",{className:"geometry-match-ranking",children:[c.jsxs("div",{children:[c.jsx("span",{children:"Best shape match"}),c.jsx("strong",{children:E.best?.blockName??"No match"}),c.jsxs("small",{children:[Uy(E.best?.score)," · ",E.best?.targetLayer||"no target layer"," ·"," ",E.best?.rotationDegrees??"—","° · scale ",kA(E.best?.estimatedUniformScale)]})]}),c.jsxs("div",{children:[c.jsx("span",{children:"Second match"}),c.jsx("strong",{children:E.second?.blockName??"—"}),c.jsx("small",{children:Uy(E.second?.score)})]})]}),c.jsx("p",{children:E.reason})]},`${E.sourceAlias}-${E.page}-${E.id}`)),c.jsxs("div",{className:"geometry-match-foot",children:[c.jsx("span",{children:"Experimental shape scores are not probabilities or approvals. Every result needs a person to verify it."}),c.jsxs("button",{className:"btn subtle",type:"button",onClick:v,"data-testid":"button-download-geometry-match-report",children:[c.jsx(hs,{size:13})," Download local report"]})]})]})]})}const By=250*1024*1024,zy=500*1024*1024,Pp={"needs-review":"Needs review","company-standard":"Legends Library standard","project-example":"Project example","markup-reference":"Markup reference",ignore:"Do not use"};function Yy(t,r){return r&&t==="project-example"?"Client-specific library source":Pp[t]}function tp(){return globalThis.crypto?.randomUUID?.()??`source-${Date.now()}-${Math.random().toString(36).slice(2)}`}function ap(t){return t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KB`:`${(t/(1024*1024)).toFixed(2)} MB`}function Hy(t){return(t.replace(/\\/g,"/").split("/").pop()??"").replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,180)||"Unnamed CAD drawing"}function OA({onAddPdfs:t,discipline:r,clientFolderId:s,clientFolderLabel:o}){const[l,p]=j.useState([]),[g,f]=j.useState({}),[m,y]=j.useState([]),[u,b]=j.useState([]),[v,E]=j.useState(""),[R,T]=j.useState(""),[S,A]=j.useState(!1),[I,L]=j.useState(!1),[C,x]=j.useState(""),[O,N]=j.useState(!1),[k,P]=j.useState(()=>{try{return qn().reviewCandidates.filter(U=>U.status==="needs-review").length}catch{return 0}}),[te,X]=j.useState(!1),[ae,de]=j.useState(""),[ve,se]=j.useState(!1),[F,K]=j.useState(!1),[le,Ee]=j.useState(0),[q,ee]=j.useState([]);j.useEffect(()=>{const U=()=>Ee(pe=>pe+1);return window.addEventListener(_i,U),window.addEventListener("storage",U),window.addEventListener("focus",U),()=>{window.removeEventListener(_i,U),window.removeEventListener("storage",U),window.removeEventListener("focus",U)}},[]);const z=j.useMemo(()=>{try{const U=qn();return Object.fromEntries(l.map(pe=>[pe.id,Oy(U,pe.id)]))}catch{return{}}},[l,le]);j.useEffect(()=>{fc().then(U=>{p(U),f(Object.fromEntries(U.map(pe=>[pe.id,{category:pe.category,discipline:pe.discipline,projectLabel:pe.projectLabel}])))}).catch(U=>{x(U instanceof Error?U.message:"The local CAD library could not be opened.")})},[]);const V=j.useMemo(()=>tT(l,r,s),[l,r,s]),oe=j.useMemo(()=>V.filter(U=>U.category==="company-standard"||!!s&&U.category==="project-example"&&U.projectLabel===s),[V,s]);j.useEffect(()=>{oe.some(U=>U.id===ae)||de(oe[0]?.id??"")},[oe,ae]);const ge=j.useMemo(()=>V.reduce((U,pe)=>(U[pe.category]+=1,U),{"needs-review":0,"company-standard":0,"project-example":0,"markup-reference":0,ignore:0}),[V]),ye=m.some(U=>s?U.projectLabel!==s:!!U.projectLabel),ze=async U=>{A(!0),T(""),x(""),E(""),N(!1),y([]),b([]);try{if(U.size>By)throw new Error("The archive is larger than the 250 MB limit for this local test.");const pe=xy(new Uint8Array(await U.arrayBuffer())),me=Object.entries(pe).filter(([Fe])=>!Fe.endsWith("/")),Y=me.filter(([Fe])=>/\.(dwg|dxf)$/i.test(Fe)&&!/_OVERVIEW\.dxf$/i.test(Fe)),fe=me.filter(([Fe])=>/\.pdf$/i.test(Fe)),Te=me.filter(([Fe])=>/\.bak$/i.test(Fe)).length;if([...Y,...fe].reduce((Fe,[,Be])=>Fe+Be.byteLength,0)>zy)throw new Error("The PDF and CAD source files together exceed the 500 MB local test limit.");if(Y.length===0&&fe.length===0)throw new Error("No PDF, DWG, or source DXF files were found in this ZIP. Overview DXFs and other file types are not saved as source drawings.");const je=Y.map(([Fe,Be],it)=>({id:tp(),label:`Source CAD ${String(l.length+it+1).padStart(3,"0")}`,reviewFilename:Hy(Fe),category:"needs-review",discipline:r,format:/\.dxf$/i.test(Fe)?"DXF":"DWG",projectLabel:s??"",bytes:Be.byteLength,content:Be})),$e=fe.map(([,Fe],Be)=>({id:tp(),label:`PDF ${String(Be+1).padStart(2,"0")}`,file:new File([Fe],`SOURCE_${String(Be+1).padStart(2,"0")}.pdf`,{type:"application/pdf"})}));y(je),b($e),E(`Found ${Y.length} CAD drawing file(s) and ${fe.length} PDF file(s). ${Te} backup file(s) ignored.`),Y.length?T("Assign a use to each CAD drawing before saving it. ZIP filenames are shown only during review; the saved library keeps generic source IDs."):T("No CAD drawings to add. You can add the extracted PDF to the conversion queue.")}catch(pe){x(pe instanceof Error?pe.message:"The ZIP could not be read. Check that it is not damaged or password-protected.")}finally{A(!1)}},Ce=async U=>{x(""),E(""),T(""),y([]),b([]),N(!1);const pe=U.filter(Y=>/\.(dwg|dxf)$/i.test(Y.name)&&!/_OVERVIEW\.dxf$/i.test(Y.name));if(pe.length!==U.length){x("Choose source DWG/DXF files only. Overview DXFs are not source drawings.");return}if(pe.reduce((Y,fe)=>Y+fe.size,0)>zy){x("The selected CAD source files exceed the 500 MB local test limit.");return}if(!pe.length){x("Choose at least one DWG or DXF source drawing.");return}A(!0);try{const Y=await Promise.all(pe.map(async(fe,Te)=>({id:tp(),label:`Source CAD ${String(l.length+Te+1).padStart(3,"0")}`,reviewFilename:Hy(fe.name),category:"needs-review",discipline:r,format:/\.dxf$/i.test(fe.name)?"DXF":"DWG",projectLabel:s??"",bytes:fe.size,content:new Uint8Array(await fe.arrayBuffer())})));y(Y),E(`Prepared ${Y.length} CAD source file(s) for local review.`),T("Choose the correct discipline and local library category for each file. Filenames are discarded when saved.")}catch(Y){x(Y instanceof Error?Y.message:"The CAD files could not be read locally.")}finally{A(!1)}},gt=async()=>{if(ye){x("The selected client folder changed after these files were staged. Re-select the original client folder or add the files again.");return}if(m.some(U=>U.category==="needs-review")){x("Choose a category for every CAD drawing before saving the library.");return}if(m.some(U=>["project-example","markup-reference"].includes(U.category)&&!U.projectLabel?.trim())){x("Enter a neutral project code for every project example and markup reference.");return}L(!0),x("");try{let U=0;const pe=m.filter(fe=>fe.category!=="ignore").map(fe=>{const Te=fe.format==="DXF"?co(fe.content):null;return U+=Te?.repairs.length??0,{id:fe.id,label:fe.label,category:fe.category,discipline:fe.discipline,format:fe.format,projectLabel:fe.projectLabel,bytes:Te?.content.byteLength??fe.bytes,content:Te?.content??fe.content}});await cT(pe);const me=await fc();p(me),f(Object.fromEntries(me.map(fe=>[fe.id,{category:fe.category,discipline:fe.discipline,projectLabel:fe.projectLabel}])));const Y=m.length-pe.length;y([]),T(`${pe.length} source CAD drawing(s) saved in this browser's local library. ${Y} marked “Do not use”. ${U} DXF symbol name(s) repaired in local copies; original disk files unchanged.`)}catch(U){x(U instanceof Error?U.message:"The CAD sources could not be saved locally.")}finally{L(!1)}},at=(U,pe)=>{f(me=>({...me,[U.id]:{...U,...me[U.id],...pe}}))},At=async U=>{const pe=g[U.id]??{category:U.category,discipline:U.discipline,projectLabel:U.projectLabel,standardsMaster:U.standardsMaster};if(["project-example","markup-reference"].includes(pe.category)&&!pe.projectLabel?.trim()){x("Enter a neutral project code before saving this project-specific source.");return}x("");try{await dT(U.id,pe),p(me=>me.map(Y=>Y.id===U.id?{...Y,...pe,...pe.projectLabel?.trim()?{projectLabel:pe.projectLabel.trim()}:{projectLabel:void 0}}:Y))}catch(me){x(me instanceof Error?me.message:"The source drawing category could not be changed.")}},Je=async()=>{if(!(!oe.length||te)){X(!0),x("");try{const U=await bT(oe),pe=URL.createObjectURL(U),me=document.createElement("a");me.href=pe,me.download="local-cad-extractor-kit.zip",me.click(),window.setTimeout(()=>URL.revokeObjectURL(pe),1e3),T(`Local extractor kit prepared with ${oe.length} source CAD drawing(s).`)}catch(U){x(U instanceof Error?U.message:"The local extractor kit could not be prepared.")}finally{X(!1)}}},Ft=async U=>{const pe=oe.some(Y=>Y.id===ae)?ae:oe[0]?.id,me=oe.find(Y=>Y.id===pe);if(!me){x("Choose a reviewed source drawing before importing its extraction.");return}if(me.category==="project-example"&&!me.projectLabel?.trim()){x("Add a neutral project code to this source drawing before importing its extraction.");return}se(!0),x("");try{if(U.size>By)throw new Error("The extraction ZIP is larger than the 250 MB limit for this local test.");const Y=xy(new Uint8Array(await U.arrayBuffer())),fe=Object.entries(Y).find(([kt])=>/\.tsv$/i.test(kt));if(!fe)throw new Error("The ZIP must contain CAD_STANDARDS.tsv from PIDEXTRACTSTANDARDS.");const be=new TextDecoder().decode(fe[1]).split(/\r?\n/).filter(Boolean);if(be.length<2||!be[0].toUpperCase().includes("KIND")||!be[0].toUpperCase().includes("NAME"))throw new Error("The ZIP contains an invalid CAD_STANDARDS.tsv extraction.");const je=qn(),$e=Object.entries(Y).filter(([kt])=>/_OVERVIEW\.dxf$/i.test(kt)),Fe=be[1]?.split("	")[0]?.trim()??"",Be=$e.find(([kt])=>kt.replaceAll("\\","/").split("/").at(-1)?.toLowerCase()===`${Fe}_OVERVIEW.dxf`.toLowerCase());if($e.length&&(!Be||$e.length!==1))throw new Error("Include exactly one overview DXF for this extraction, named with the same SOURCE alias as the TSV (for example SOURCE_001_OVERVIEW.dxf).");const it=be.slice(1).flatMap(kt=>{const[,pa,za]=kt.split("	");return pa?.trim().toUpperCase()==="BLOCK"&&za?.trim()?[za.trim()]:[]});if(Be&&Be[1].byteLength>30*1024*1024)throw new Error("The overview DXF exceeds the 30 MB preview limit. Keep the original extraction unchanged and export a smaller Legends-only overview.");let xe=null,nt="",st=!1;if(Be)xe=new TextDecoder("windows-1252").decode(Be[1]),nt="overview DXF";else if(me.format==="DXF"&&me.bytes<=30*1024*1024)try{xe=new TextDecoder("windows-1252").decode(await oo(me.id)),nt="saved source DXF"}catch{st=!0}else me.format==="DXF"&&(st=!0);let sa=new Map;if(xe)try{sa=hc(xe,it)}catch{st=!0}const Jt=[],an=[],Ta=[];for(const kt of be.slice(1)){const[,pa,za,Ke=""]=kt.split("	"),oa=pa?.trim().toUpperCase(),Gt=za?.trim();if(!Gt||!Vy[oa])continue;const ja=oa==="BLOCK"&&hv(Gt)?"directionArrow":Vy[oa],Xt=oa==="BLOCK"?sa.get(Gt):void 0;let Ya;if(oa==="BLOCK"){const Ut=Ke.match(/(?:^|;)asset=([^;]+)/i)?.[1]?.trim();if(!Ut){Ta.push(Gt);continue}const lt=Ut.replaceAll("\\","/").split("/").at(-1),vt=Object.entries(Y).find(([Bt])=>Bt.replaceAll("\\","/").split("/").at(-1)?.toLowerCase()===lt?.toLowerCase());if(!lt||!vt){Ta.push(Gt);continue}Ya=`${me.id}|${Gt}`,an.push({id:Ya,sourceId:me.id,blockName:Gt,content:vt[1],format:"DWG",...xe&&!st?{previewSvg:Xt?.previewSvg??null,nearbyLabels:Xt?.nearbyLabels??[],labelMatchSkipped:Xt?.labelMatchSkipped??!1,labelMatchAmbiguous:Xt?.labelMatchAmbiguous??!1,sourcePlacements:Xt?.sourcePlacements??[],...Xt?.geometryDescriptor?{geometryDescriptor:Xt.geometryDescriptor}:{}}:{}})}const fa=`extract-${me.id}-${oa}-${Gt}`;if(je.reviewCandidates.find(Ut=>Ut.id===fa))continue;const qe=me.category==="project-example",ia=[{label:oa==="BLOCK"?"Block name":"CAD name",value:Gt},{label:"Source drawing ID",value:me.id},{label:"Source discipline",value:me.discipline},{label:"Neutral source alias",value:"SOURCE_LOCAL"},{label:"Extracted details",value:Ke.replace(/(?:^|;)asset=[^;]*/i,"").trim()||"No additional table details"},...oa==="BLOCK"?[{label:"Block asset ID",value:Ya??""},{label:"Fallback category",value:""},...Xt?.sourcePlacements?.length?[{label:"Source insert layer(s)",value:[...new Set(Xt.sourcePlacements.map(Ut=>Ut.layer))].join(", ")},{label:"Source insert rotation(s)",value:Xt.sourcePlacements.map(Ut=>`${Ut.rotationDegrees}° on ${Ut.layer} (${Ut.count})`).join("; ")}]:[]]:[]];Jt.push({id:fa,item:{id:fa,category:ja,name:`${ja==="directionArrow"?"Direction Arrow":oa==="BLOCK"?"Block":oa.replaceAll("_"," ")} · ${Gt}`,summary:"Extracted locally from a source CAD drawing; confirm each value before use.",sourceFile:me.label,sourceKind:"extracted-dwg",scope:qe?"project":"company",reviewStatus:"needs-review",...qe?{projectId:me.projectLabel,projectName:me.projectLabel===s&&o||me.projectLabel}:{},canPromote:!1,fields:ia},proposedScope:qe?"project":"company",sourceGroup:me.id,...qe?{projectId:me.projectLabel,projectName:me.projectLabel===s&&o||me.projectLabel}:{},status:"needs-review"})}const xt={...je,reviewCandidates:[...je.reviewCandidates,...Jt],auditTrail:Jt.length?[{id:`audit-${globalThis.crypto.randomUUID()}`,at:new Date().toISOString(),action:"Local CAD extraction added for review",detail:`${Jt.length} extracted records from ${me.label} were added as pending review.`,...me.projectLabel?{projectName:me.projectLabel===s&&o||me.projectLabel}:{}},...je.auditTrail]:je.auditTrail},Lt=xe&&!st?Iy(xt,me.id,sa).library:xt;await Np(an),Ii(Lt),P(Lt.reviewCandidates.filter(kt=>kt.status==="needs-review").length),T((Jt.length?`${Jt.length} extracted record(s) added to Drafting standards for review. Nothing was approved automatically.`:"No new records found; the extracted names are already in the review queue or standards library.")+(sa.size?` ${sa.size} local block previews and source placement-layer details read from the ${nt}. Nearby labels remain suggestions and need confirmation.`:st?" The source preview could not be read; the valid extracted records were still imported without preview-based layer evidence.":me.format==="DWG"&&!Be?" To identify DWG blocks and their placement layers, include the source *_OVERVIEW.dxf exported with PIDEXPORTOVERVIEW.":"")+(Ta.length?` ${Ta.length} block asset(s) were missing and skipped: ${[...new Set(Ta)].slice(0,5).join(", ")}${Ta.length>5?", …":""}. Other valid records were kept.`:""))}catch(Y){x(Y instanceof Error?Y.message:"The CAD extraction could not be imported.")}finally{se(!1)}},Qt=async()=>{const U=oe.find(me=>me.id===ae&&me.category==="company-standard"),pe=U?[U.id]:[];if(!(!U||F)){K(!0),x(""),T(""),ee([]);try{let me=qn();const Y=JSON.stringify(me);let fe="";if(U.format==="DXF"){T(`${U.label}: extracting native blocks from the saved DXF on this device…`),await new Promise(st=>window.setTimeout(st,0));const xe=await sT(),nt=hA(U,await oo(U.id),me,xe);if(JSON.stringify(qn())!==Y)throw new Error("The library changed during DXF preparation. No records were changed; retry with the latest library.");await Np(nt.assets,!0),me=nt.library,ee(nt.skipped),fe=`${nt.addedSymbols} new symbol record(s), ${nt.assets.length} native block file(s) saved; ${nt.preserved} previously reviewed symbol(s) preserved. ${nt.skipped.length} item(s) excluded or need native extraction/review. `}const Te=me.reviewCandidates.filter(xe=>xe.sourceGroup===U.id&&xe.status==="needs-review"&&xe.proposedScope==="company"&&xe.item.category==="symbol"&&xe.item.sourceKind==="extracted-dwg");if(!Te.length){const xe=Oy(me,U.id);T(`${U.label}: ${fe}No pending symbols to approve. ${xe.approved} already approved; ${xe.dismissed} dismissed. ${U.format==="DXF"?"Only named model-space INSERTs on supported placement layers can be extracted. See excluded items below; loose geometry is not guessed into blocks.":"For DWG, import this source’s extraction ZIP with its individual block files."}`);return}let be="";if(U.format==="DXF"){if(U.bytes>30*1024*1024)throw new Error("This saved source DXF exceeds the 30 MB recovery limit. Import its extraction with a smaller Legends-only overview DXF.");const xe=await oo(U.id),nt=Te.map(Jt=>Jt.item.fields.find(an=>an.label==="Block name")?.value.trim()??"").filter(Boolean),st=hc(new TextDecoder("windows-1252").decode(xe),nt),sa=Iy(me,U.id,st);me=sa.library,be=`${sa.recoveredSymbols} pending symbol(s) have INSERT-layer evidence in the saved DXF; ${sa.updatedRecords} existing record(s) updated. `}const je=new Set(pe),$e=new Set(me.reviewCandidates.filter(xe=>xe.status==="needs-review"&&je.has(xe.sourceGroup)&&xe.item.category==="symbol").map(xe=>xe.item.fields.find(nt=>nt.label==="Block asset ID")?.value.trim()??"").filter(Boolean)),Fe=new Set;await Promise.all([...$e].map(async xe=>{try{await dv(xe),Fe.add(xe)}catch{}}));const Be=GS(me,pe,Fe);if(JSON.stringify(qn())!==Y)throw new Error("The local standards library changed while this source was being checked. No approval changes were saved; retry to use the latest records.");Ii(Be.library),P(Be.library.reviewCandidates.filter(xe=>xe.status==="needs-review").length);const it=Object.values(Be.skipped).reduce((xe,nt)=>xe+nt,0);T(`${U.label}: ${fe}${be}`+(Be.approvedSymbols?`${Be.approvedSymbols} layer-matched symbol(s) approved for shared PFD/P&ID use; ${Be.approvedLayers} placement layer(s) approved or updated.`:"0 symbols approved. Only exact placement layers with local block files and a matching layer record can be approved.")),it&&T(xe=>`${xe} ${Be.skipped.missingAsset} missing asset(s), ${Be.skipped.unsupportedLayer} internal/unsupported layer item(s), ${Be.skipped.ambiguousLayer} ambiguous layer item(s), ${Be.skipped.missingLayer} missing layer record(s), and ${Be.skipped.invalidCandidate} invalid item(s) stayed unapproved.`)}catch(me){T(""),x(me instanceof Error?me.message:"The categorized CAD mappings could not be approved locally.")}finally{K(!1)}}};return c.jsxs("section",{className:"local-cad-library","aria-labelledby":"local-library-title","data-testid":"panel-local-cad-library",children:[c.jsxs("div",{className:"local-library-heading",children:[c.jsx("div",{className:"local-library-icon",children:c.jsx(Vp,{size:17})}),c.jsxs("div",{className:"local-library-title",children:[c.jsx("div",{className:"pdf-kicker",children:"SOURCE DRAWINGS · LOCAL ONLY"}),c.jsx("h3",{id:"local-library-title",children:s?"Client Source Library":"Legends Library"}),c.jsx("p",{children:s?`Manage CAD sources for ${o||"this client folder"}. Company standards remain the common default.`:"Add common company standards here. Select a Client folder first to add client-specific sources."})]}),c.jsxs("label",{className:"btn pdf-add-control","data-testid":"label-add-cad-files",children:[S?c.jsx(Ba,{size:14,className:"pdf-spin"}):c.jsx(gs,{size:14}),S?"Reading…":"Add DWG/DXF",c.jsx("input",{type:"file",accept:".dwg,.dxf,application/acad,application/x-dwg,application/dxf",multiple:!0,"aria-label":"Add local DWG or DXF source files",disabled:S,onChange:U=>{const pe=[...U.currentTarget.files??[]];pe.length&&Ce(pe),U.currentTarget.value=""},"data-testid":"input-add-cad-files"})]}),c.jsxs("label",{className:"btn pdf-add-control","data-testid":"label-add-cad-archive",children:[S?c.jsx(Ba,{size:14,className:"pdf-spin"}):c.jsx(Yp,{size:14}),S?"Reading ZIP…":"Add ZIP",c.jsx("input",{type:"file",accept:".zip,application/zip","aria-label":"Add a ZIP with PDF and DWG/DXF source files",disabled:S,onChange:U=>{const pe=U.currentTarget.files?.[0];pe&&ze(pe),U.currentTarget.value=""},"data-testid":"input-add-cad-archive"})]})]}),c.jsxs("div",{className:"local-library-privacy",children:[c.jsx(pr,{size:14}),c.jsxs("span",{children:[c.jsx("strong",{children:"Files stay in this browser."})," ",s?"This client source list is separate from the company Legends Library and other client folders.":"Company-standard sources remain shared defaults; project/client examples stay separate from them."]})]}),c.jsxs("div",{className:"local-library-extraction",children:[c.jsxs("div",{children:[c.jsxs("strong",{children:[c.jsx(Nw,{size:14})," Extract drawing standards locally"]}),c.jsx("span",{children:"Package eligible DWG/DXF drawings with a Windows AutoCAD script. It exports only blocks actually inserted on approved equipment, instrument, or inline-component layers—unused internal definitions are skipped. Source drawings are not uploaded or changed."})]}),c.jsxs("button",{className:"btn subtle",type:"button",onClick:()=>{Je()},disabled:!oe.length||te,"data-testid":"button-download-cad-extractor",children:[te?c.jsx(Ba,{size:13,className:"pdf-spin"}):c.jsx(hs,{size:13}),te?"Preparing…":"Download extractor kit"]})]}),oe.length>0&&c.jsxs("div",{className:"local-library-import",children:[c.jsxs("label",{children:[c.jsx("span",{children:"Import AutoCAD extraction"}),c.jsx("select",{value:ae||oe[0].id,disabled:F||ve,onChange:U=>{de(U.target.value),T(""),ee([])},"aria-label":"Source drawing for extracted CAD standards",children:oe.map(U=>c.jsxs("option",{value:U.id,children:[U.label," · ",U.format??"DWG"," · ",z[U.id]?.pending??0," pending / ",z[U.id]?.approved??0," approved",U.projectLabel?` · ${U.projectLabel}`:""]},U.id))})]}),c.jsxs("label",{className:"btn subtle local-library-import-button",children:[ve?c.jsx(Ba,{size:13,className:"pdf-spin"}):c.jsx(gs,{size:13}),ve?"Importing…":"Import extraction ZIP",c.jsx("input",{type:"file",accept:".zip,application/zip","aria-label":"Import AutoCAD extraction ZIP",disabled:ve||F,onChange:U=>{const pe=U.currentTarget.files?.[0];pe&&Ft(pe),U.currentTarget.value=""}})]})]}),!s&&oe.some(U=>U.category==="company-standard")&&c.jsxs("div",{className:"local-library-approval",children:[c.jsxs("div",{children:[c.jsx("strong",{children:"Approve supplied company symbols by placement layer"}),c.jsxs("span",{"data-testid":"status-selected-cad-source",children:[oe.find(U=>U.id===ae)?.label,": ",z[ae]?.pending??0," pending symbols · ",z[ae]?.approved??0," approved · ",z[ae]?.dismissed??0," dismissed.",z[ae]?.layers.length?` Approved placement layers: ${z[ae].layers.join(", ")}.`:""]}),c.jsx("span",{children:"Saved DXF: this action first extracts individual native blocks locally, then approves eligible placement-layer mappings. Existing approvals, dismissed records and saved block files are not replaced. DWG: import its AutoCAD extraction ZIP first."}),c.jsx("span",{children:"Approves only the selected company source; repeat for each source. EQUIP/f_Equip → equipment, f_Inst → instruments, f_Pipe_Inline → inline components. Mappings are shared across PFD and P&ID; internal, ambiguous, and missing-asset items stay pending."})]}),c.jsxs("button",{className:"btn primary",type:"button",disabled:F||ve||!oe.some(U=>U.id===ae&&U.category==="company-standard"),onClick:()=>{Qt()},"data-testid":"button-approve-categorized-company-symbols",children:[F?c.jsx(Ba,{size:13,className:"pdf-spin"}):c.jsx(ro,{size:13}),F?"Extracting / approving locally…":"Approve selected source"]})]}),C&&c.jsxs("div",{className:"pdf-validation",role:"alert","data-testid":"status-cad-library-error",children:[c.jsx(zr,{size:15}),c.jsx("span",{children:C})]}),R&&c.jsx("p",{className:"local-library-message",role:"status","aria-live":"polite","data-testid":"status-cad-source-action",children:R}),q.length>0&&c.jsxs("details",{className:"local-library-message",children:[c.jsxs("summary",{children:[q.length," excluded / review-required DXF items — show reasons"]}),c.jsx("ul",{children:q.map(U=>c.jsxs("li",{children:[U.blockName,": ",U.reason]},U.blockName))})]}),c.jsxs("div",{className:"local-library-summary","aria-label":"Local library totals",children:[c.jsxs("span",{children:[c.jsx("strong",{children:V.length})," saved CAD sources",s?` for ${o||"this client"}`:` for ${r}`]}),c.jsxs("span",{children:[c.jsx("strong",{children:ge["company-standard"]})," Legends Library sources"]}),c.jsxs("span",{children:[c.jsx("strong",{children:ge["project-example"]+ge["markup-reference"]})," reference drawings"]}),ge["needs-review"]>0&&c.jsxs("span",{className:"local-library-review-count",children:[c.jsx("strong",{children:ge["needs-review"]})," need review"]})]}),c.jsx(PA,{discipline:r}),k>0&&c.jsxs(xa,{href:r==="PFD"?"/standards-review/pfd":"/standards-review/pid",className:"btn primary local-library-review-link","data-testid":"link-review-extracted-standards",children:[c.jsx(vw,{size:15}),"Review extracted standards",c.jsx("span",{children:k})]}),ye&&c.jsxs("div",{className:"pdf-validation",role:"alert","data-testid":"status-cad-source-folder-mismatch",children:[c.jsx(zr,{size:15}),c.jsx("span",{children:"These staged drawings belong to a different folder. Re-select that client or add them again here."})]}),v&&c.jsx("div",{className:"local-library-archive-summary",role:"status",children:v}),u.length>0&&c.jsxs("div",{className:"local-library-pdf-list","aria-label":"PDF files found in ZIP",children:[u.map(U=>c.jsxs("div",{className:"local-library-pdf-row",children:[c.jsx(ur,{size:15}),c.jsx("span",{children:U.label}),c.jsx("span",{className:"pdf-file-meta",children:ap(U.file.size)})]},U.id)),c.jsxs("button",{className:"btn subtle",type:"button",disabled:O,onClick:()=>{t(u.map(({file:U})=>U)),N(!0)},"data-testid":"button-add-archive-pdfs",children:[O?c.jsx(ro,{size:14}):c.jsx(gs,{size:14}),O?"PDFs added to queue":"Add PDF(s) to conversion queue"]})]}),m.length>0&&c.jsxs("div",{className:"local-library-staging",children:[c.jsxs("div",{className:"local-library-staging-title",children:[c.jsx("strong",{children:s?"Choose how each client CAD drawing will be used":"Choose what each CAD drawing is for"}),c.jsx("span",{children:"Unmarked files will not be saved."})]}),m.map(U=>c.jsxs("label",{className:"local-library-source-row",children:[c.jsxs("span",{className:"local-library-source-name",children:[c.jsx("span",{className:"local-library-source-id",children:U.label}),c.jsxs("span",{className:"local-library-review-filename",title:U.reviewFilename,children:["Selected filename: ",U.reviewFilename]})]}),c.jsx("span",{className:"pdf-file-meta",children:ap(U.bytes)}),c.jsxs("div",{className:"local-library-row-controls",children:[c.jsx("select",{"aria-label":`Category for ${U.label}`,value:U.category,onChange:pe=>{const me=pe.target.value;y(Y=>Y.map(fe=>fe.id===U.id?{...fe,category:me}:fe))},"data-testid":`select-category-${U.id}`,children:Object.entries(Pp).filter(([pe])=>s?["needs-review","project-example","markup-reference","ignore"].includes(pe):["needs-review","company-standard","ignore"].includes(pe)).map(([pe,me])=>c.jsx("option",{value:pe,children:Yy(pe,s)},pe))}),c.jsx("select",{"aria-label":`Discipline for ${U.label}`,value:U.discipline,onChange:pe=>{const me=pe.target.value;y(Y=>Y.map(fe=>fe.id===U.id?{...fe,discipline:me}:fe))},"data-testid":`select-discipline-${U.id}`,children:["PFD","P&ID","Shared"].map(pe=>c.jsx("option",{value:pe,children:pe},pe))}),["project-example","markup-reference"].includes(U.category)&&!s&&c.jsx("input",{"aria-label":`Project code for ${U.label}`,placeholder:"Neutral project code",value:U.projectLabel,onChange:pe=>y(me=>me.map(Y=>Y.id===U.id?{...Y,projectLabel:pe.target.value}:Y)),"data-testid":`input-project-${U.id}`}),s&&["project-example","markup-reference"].includes(U.category)&&c.jsx("span",{className:"local-library-scope-tag",children:"Saved only in this client folder"})]})]},U.id)),c.jsxs("button",{className:"btn primary local-library-save",type:"button",disabled:I||ye||m.some(U=>U.category==="needs-review"||["project-example","markup-reference"].includes(U.category)&&!U.projectLabel?.trim()),onClick:()=>{gt()},"data-testid":"button-save-local-library",children:[I?c.jsx(Ba,{size:14,className:"pdf-spin"}):c.jsx(Vm,{size:14}),I?"Saving locally…":"Save reviewed sources locally"]})]}),V.length>0&&c.jsxs("details",{className:"local-library-saved-list",children:[c.jsxs("summary",{children:["Saved source drawings for ",r," (",V.length,")"]}),c.jsx("div",{className:"local-library-saved-items",children:V.map(U=>c.jsxs("div",{className:"local-library-source-row",children:[c.jsxs("span",{className:"local-library-source-id",children:[U.label," · ",U.format??"DWG",s?` · ${U.category==="company-standard"?"Company standard":"This client"}`:U.projectLabel?` · ${U.projectLabel}`:""]}),c.jsx("span",{className:"pdf-file-meta",children:ap(U.bytes)}),c.jsxs("div",{className:"local-library-row-controls",children:[c.jsx("select",{"aria-label":`Change category for ${U.label}`,value:(g[U.id]??U).category,disabled:!!(s&&U.category==="company-standard"),onChange:pe=>at(U,{category:pe.target.value}),"data-testid":`saved-category-${U.id}`,children:Object.entries(Pp).filter(([pe])=>!s||["project-example","markup-reference","ignore"].includes(pe)||U.category==="company-standard"&&pe==="company-standard").map(([pe,me])=>c.jsx("option",{value:pe,children:Yy(pe,s)},pe))}),c.jsx("select",{"aria-label":`Change discipline for ${U.label}`,value:(g[U.id]??U).discipline,disabled:!!(s&&U.category==="company-standard"),onChange:pe=>at(U,{discipline:pe.target.value}),"data-testid":`saved-discipline-${U.id}`,children:["PFD","P&ID","Shared"].map(pe=>c.jsx("option",{value:pe,children:pe},pe))}),!s&&U.format==="DXF"&&(g[U.id]??U).category==="company-standard"&&c.jsxs("label",{children:[c.jsx("input",{type:"checkbox","aria-label":`Use ${U.label} as global Legends master`,checked:!!(g[U.id]??U).standardsMaster,onChange:pe=>at(U,{standardsMaster:pe.target.checked})}),"Global Legends master · all ",U.discipline==="Shared"?"PFD/P&ID":U.discipline," projects"]}),!s&&["project-example","markup-reference"].includes((g[U.id]??U).category)&&c.jsx("input",{"aria-label":`Neutral project code for ${U.label}`,placeholder:"Neutral project code",value:(g[U.id]??U).projectLabel??"",onChange:pe=>at(U,{projectLabel:pe.target.value}),"data-testid":`saved-project-${U.id}`}),c.jsxs("button",{className:"btn subtle local-library-save-row",type:"button",disabled:!!(s&&U.category==="company-standard"),onClick:()=>{At(U)},"data-testid":`button-save-source-${U.id}`,children:[c.jsx(Vm,{size:12})," Save"]})]})]},U.id))})]}),c.jsx("p",{className:"local-library-limit",children:"Extracted records enter the standards review queue. Only approved mappings are offered to the matching PFD or P&ID runner. Original DWG/DXF sources stay local; only individually exported block files are included with approved mappings."})]})}const Vy={BLOCK:"symbol",LAYER:"layer",TEXT_STYLE:"textStyle",LINETYPE:"linetype",DIMENSION_STYLE:"dimensionStyle"},Op=100*1024*1024,jp=500*1024*1024,jA="pid-studio-local-pdfs",Tn="meta",ys="bytes",Li="extractedText";class ra extends Error{code;constructor(r,s){super(s),this.code=r}}let to=null,Gy=Promise.resolve();function Es(){return to||(to=new Promise((t,r)=>{if(typeof indexedDB>"u"){r(new ra("storage","This browser does not allow local file storage."));return}const s=indexedDB.open(jA,2);s.onupgradeneeded=o=>{const l=s.result;o.oldVersion<1&&(l.createObjectStore(Tn,{keyPath:"id"}).createIndex("discipline","discipline"),l.createObjectStore(ys)),o.oldVersion<2&&l.createObjectStore(Li)},s.onsuccess=()=>{s.result.onversionchange=()=>{s.result.close(),to=null},t(s.result)},s.onerror=()=>{to=null,r(new ra("storage","Local storage could not be opened."))},s.onblocked=()=>{to=null,r(new ra("storage","Local file storage is busy in another tab. Close that tab and reload."))}})),to}function zi(t){return new Promise((r,s)=>{t.onsuccess=()=>r(t.result),t.onerror=()=>s(t.error)})}function _c(t){return new Promise((r,s)=>{t.oncomplete=()=>r(),t.onerror=()=>s(t.error),t.onabort=()=>s(t.error??new ra("storage","Local storage write was stopped."))})}function Ic(t){const r=Gy.then(t,t);return Gy=r.catch(()=>{}),r}async function gc(t){const r=await Es();return(await zi(r.transaction(Tn).objectStore(Tn).index("discipline").getAll(t))).sort((o,l)=>o.aliasNumber-l.aliasNumber)}async function qA(){const t=await Es();return(await zi(t.transaction(Tn).objectStore(Tn).getAll())).reduce((s,o)=>s+o.size,0)}async function np(t){const r=globalThis.crypto?.subtle;if(!r)throw new Error("hash-unsupported");const s=await r.digest("SHA-256",t);return Array.from(new Uint8Array(s)).map(o=>o.toString(16).padStart(2,"0")).join("")}function MA(t,r){return Ic(async()=>{if(!r())throw new ra("cancelled","Cancelled.");const s=t.bytes.byteLength;if(s>Op)throw new ra("too-large","This PDF is larger than 100 MB.");const l=(await Es()).transaction([Tn,ys],"readwrite"),p=_c(l);p.catch(()=>{});const g=l.objectStore(Tn),f=await zi(g.getAll());if(!r())throw l.abort(),new ra("cancelled","Cancelled.");if(f.some(b=>b.discipline===t.discipline&&b.hash===t.hash))throw l.abort(),new ra("duplicate","This PDF has the same content as a saved file.");if(f.reduce((b,v)=>b+v.size,0)+s>jp)throw l.abort(),new ra("total-limit","Saved PDFs would pass the 500 MB total limit.");const y=f.filter(b=>b.discipline===t.discipline).reduce((b,v)=>Math.max(b,v.aliasNumber),0)+1,u={id:globalThis.crypto?.randomUUID?.()??`pdf-${Date.now()}-${Math.random().toString(36).slice(2)}`,discipline:t.discipline,aliasNumber:y,alias:`PDF ${y}`,originalName:t.originalName?.trim()||void 0,size:s,pageCount:t.pageCount,hash:t.hash,addedAt:Date.now(),analysisStatus:"queued",analysisPagesDone:0,analysisRecordCount:0,autocadStatus:"not-connected"};g.put(u),l.objectStore(ys).put(t.bytes,u.id);try{await p}catch(b){throw b instanceof ra?b:new ra("storage","The browser could not save this PDF. Storage may be full.")}return u})}async function ao(t){const r=await Es(),s=await zi(r.transaction(ys).objectStore(ys).get(t));if(!s)throw new ra("storage","Saved PDF data was not found.");return s}function $A(t,r){return Ic(async()=>{const o=(await Es()).transaction(Li,"readwrite"),l=_c(o);o.objectStore(Li).put({pdfId:t,pages:r,savedAt:Date.now()},t);try{await l}catch{throw new ra("storage","PDF text was read, but the browser could not save the full text index. The original PDF remains saved; free browser storage and retry EDE.")}})}function ec(t,r){return Ic(async()=>{const o=(await Es()).transaction(Tn,"readwrite"),l=_c(o),p=o.objectStore(Tn),g=await zi(p.get(t));if(!g)throw o.abort(),new ra("storage","The saved PDF record could not be found.");const f={...g,...r};return p.put(f),await l,f})}function sf(t){return Ic(async()=>{const s=(await Es()).transaction([Tn,ys,Li],"readwrite");t.forEach(o=>{s.objectStore(Tn).delete(o),s.objectStore(ys).delete(o),s.objectStore(Li).delete(o)}),await _c(s)})}async function FA(t){const r=await gc(t);await sf(r.map(s=>s.id))}class lc extends Error{constructor(r,s,o){super(`Page ${r}: ${s} failed.`,{cause:o}),this.page=r,this.stage=s,this.name="PdfExtractionError"}page;stage}function Xy(t){const r=t instanceof lc?t.cause:t,s=r instanceof Error?r.name:"",o=r instanceof Error?r.message:typeof r=="string"?r:"",l=t instanceof lc?`Page ${t.page} stopped during ${t.stage}. `:"EDE extraction stopped. ";return s==="QuotaExceededError"?`${l}Browser storage is full. Back up your records before freeing space, then retry EDE. Your PDF remains saved.`:/memory|allocation|out of bounds/i.test(o)?`${l}The browser ran out of processing memory. Close other tabs and retry, or use a desktop browser. Your PDF remains saved.`:/fetch|network|importscripts|load.*(worker|core|language)|failed to load/i.test(o)||t instanceof lc&&t.stage==="OCR startup"?`${l}The OCR engine could not start. Check internet access to the OCR downloads, then retry EDE. Your PDF remains saved.`:`${l}The PDF could not be processed${s?` (${s.replace(/[^a-zA-Z0-9]/g,"").slice(0,60)})`:""}. Retry EDE; if it repeats, report this message. Your PDF remains saved.`}const UA=/\b(?:[A-Z]{1,8}\s*[-–]\s*)+\d{1,6}[A-Z0-9]*(?:\s*[-–]\s*[A-Z0-9]{1,8}){0,3}\b/g,Tv=/^(?:AI|DI|FI|FIC|FIT|FQI|LI|LIC|LS|LSH|LSL|PI|PIC|PDI|PSH|PSL|TI|TIC|TSH|TSL|TT|PT|FT|LT|FC|PC|TC|LC|AT|AIT|XV|ZSO|ZSC)$/,BA=/^(?:XV|HV|BV|CV|PCV|FCV|LCV|TCV|PSV|PRV|MOV|SDV|BDV|NRV)$/,zA=/\b(?:LINE|PIPING)\s+SPEC(?:IFICATION)?\s*[:#=-]?\s*([A-Z0-9][A-Z0-9._/-]{1,15})\b/g,YA=/\b(?:LINE|PIPING)\s+SPEC(?:IFICATION)?\s*[:#=-]?\s*([A-Z0-9][A-Z0-9._/-]{1,15})\b/i;function Av(t){const r=t.map((m,y)=>({token:m,index:y,value:m.text.trim().toUpperCase()})).filter(({value:m})=>Tv.test(m)),s=t.map((m,y)=>({token:m,index:y,value:m.text.trim().toUpperCase()})).filter(({value:m})=>/^\d{2,5}[A-Z]?$/.test(m)),o=[];for(const m of r){const y=m.token.location,u=y.x+y.width/2,b=y.y+y.height/2;for(const v of s){if(m.index===v.index)continue;const E=v.token.location,R=E.x+E.width/2,T=E.y+E.height/2,S=Math.max(y.height,E.height,.004),A=R-u,I=T-b,L=Math.abs(I)<=S*.55&&A>=-S*.4&&A<=S*4,C=I>S*.35&&I<=S*3.2&&Math.abs(A)<=S*1.8;if(!L&&!C)continue;const x=L?1-Math.abs(I)/(S*.55)-Math.max(0,A)/(S*8):.85-I/(S*10)-Math.abs(A)/(S*8);o.push({functionToken:m.token,numberToken:v.token,score:x})}}const l=new Map,p=new Map,g=m=>{const y=[...m].sort((u,b)=>b.score-u.score);if(y.length&&!(y.length>1&&y[0].score-y[1].score<.18))return y[0]};for(const m of r.map(({token:y})=>y)){const y=g(o.filter(u=>u.functionToken===m));y&&l.set(m,y)}for(const m of s.map(({token:y})=>y)){const y=g(o.filter(u=>u.numberToken===m));y&&p.set(m,y)}const f=[];for(const m of o){if(l.get(m.functionToken)!==m||p.get(m.numberToken)!==m)continue;const y=m.functionToken.text.trim().toUpperCase(),u=m.numberToken.text.trim().toUpperCase();f.push({tag:`${y}-${u}`,type:"Instrument",tagPrefix:y,tagSequence:u,tagSuffix:"",pageNumber:m.functionToken.location.pageNumber,sourceLocations:[m.functionToken.location,m.numberToken.location]})}return f}function Dv(t,r,s,o,l,p,g){const f=Math.max(0,Math.min(1,o/r)),m=Math.max(0,Math.min(1,l/s)),y=Math.max(f,Math.min(1,p/r)),u=Math.max(m,Math.min(1,g/s));return y-f<1e-4||u-m<1e-4?null:{pageNumber:t,x:f,y:m,width:y-f,height:u-m}}function Wy(t,r,s){const o=[s.convertToViewportPoint(t.x,t.y),s.convertToViewportPoint(t.x+t.width,t.y),s.convertToViewportPoint(t.x,t.y+t.height),s.convertToViewportPoint(t.x+t.width,t.y+t.height)];return Dv(r,s.width,s.height,Math.min(...o.map(l=>l[0]??0)),Math.min(...o.map(l=>l[1]??0)),Math.max(...o.map(l=>l[0]??0)),Math.max(...o.map(l=>l[1]??0)))}function HA(t,r,s){const o=[],l=[];for(const p of t){if(!p.text||!p.bbox)continue;const g=Dv(r,s.pageWidth,s.pageHeight,s.left+p.bbox.x0,s.top+p.bbox.y0,s.left+p.bbox.x1,s.top+p.bbox.y1);g&&(l.push({text:p.text,location:g}),o.push(...cc(p.text,r).map(f=>({...f,sourceLocations:[g]}))))}return[...o,...Av(l)]}function VA(t,r){const s=new Map;for(const o of[...t??[],...r??[]]){const l=[o.pageNumber,o.x.toFixed(4),o.y.toFixed(4),o.width.toFixed(4),o.height.toFixed(4)].join(":");!s.has(l)&&s.size<500&&s.set(l,o)}return[...s.values()]}function GA(t){let r="",s;for(const o of t){const l=o.str.replace(/\s+/g," ").trim();if(l){if(s){const p=Math.max(1,(s.fontSize+o.fontSize)/2),g=Math.abs(o.y-s.y)<=Math.max(1,p*.3),f=o.x-(s.x+s.width),m=g&&f>=-p*.5&&f<=p*.35;r+=m?"":g?" ":`
`,s.hasEOL&&!r.endsWith(`
`)&&(r+=`
`)}r+=l,s=o}}return r}function Ky(t,r=1700,s=120){if(t<=r+s)return[0];const o=r-s,l=[];for(let p=0;p<t;p+=o){const g=t-(p+r);if(g>0&&g<=s&&(p=t-r),l.push(p),p+r>=t)break}return l}function cc(t,r){const s=new Map,o=t.toUpperCase();for(const l of o.matchAll(UA)){const p=l[0].replace(/[–\s]/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,""),g=p.split("-").filter(Boolean),f=p.match(/^([A-Z]{1,8})-(\d{1,6})(.*)$/);if(!f||p.length<3||g.length>6)continue;const m=f[1],y=/^OPC$/.test(m)?"OPC":BA.test(m)?"Valve":Tv.test(m)?"Instrument":g.length>=4||/^(?:L|LINE|PIPE)$/.test(m)?"Pipe Run":"Equipment",u=Math.max(0,(l.index??0)-180),b=Math.min(o.length,(l.index??0)+l[0].length+180),v=o.slice(u,b),E=v.match(/\b(?:NOMINAL\s*(?:DIA(?:METER)?|SIZE)|NPS|DN)\s*[:#=-]?\s*((?:(?:NPS|DN)\s*)?\d{1,3}(?:\s*\/\s*\d{1,2})?(?:\.\d+)?\s*(?:MM|IN(?:CH)?)?["”]?)/i)?.[1]??"",R=v.match(/\b(?:PIPING|PIPE)\s*(?:MATERIAL|MATL)\s*[:#=-]?\s*([A-Z0-9][A-Z0-9._/-]{1,15})/i)?.[1]??"",T=v.match(/\b(?:DESIGN\s+FLOW|FLOW(?:\s+RATE)?)\s*[:=]?\s*([\d.,]+\s*(?:KG\/H|M3\/H|NM3\/H|T\/H|L\/S|M3\/D|GPM|M\/S)?)/i)?.[1]??"",S=v.match(/\b(?:HEAT\s+TRACING|HEAT\s+TRACE)\s*[:=]?\s*(YES|NO|ELECTRIC|STEAM|NONE|N\/A)\b/i)?.[1]??"",A=v.match(/\bINSULATION\s*[:=]?\s*([A-Z0-9][A-Z0-9._/-]{0,12})/i)?.[1]??"",L=f[3].split("-").filter(Boolean).at(-1)??"",C=y==="Pipe Run"&&/[A-Z]/i.test(L)&&/\d/.test(L)?L:"",x=v.match(YA)?.[1]??C,O=`${y}:${p.toLowerCase()}`;s.has(O)||s.set(O,{tag:p,type:y,tagPrefix:m,tagSequence:f[2],tagSuffix:f[3].replace(/^-/,""),pageNumber:r,nominalDiameter:E.replace(/\s+/g," ").trim(),pipingMaterial:R,lineSpec:x,flow:T,heatTracing:S,insulation:A})}for(const l of o.matchAll(zA)){const p=l[1].replace(/\s+/g,"").toUpperCase(),g=`Line Spec:${p.toLowerCase()}`;s.has(g)||s.set(g,{tag:p,type:"Line Spec",tagPrefix:"LINE SPEC",tagSequence:p,tagSuffix:"",lineSpec:p,pageNumber:r})}return[...s.values()]}const XA=/^(?:(?:GENERAL|PROCESS|DESIGN|SAFETY|OPERATING|CONSTRUCTION)\s+)?NOTES?\s*[:.-]?\s*(.*)$/i,WA=/^(?:LEGENDS?|ABBREVIATIONS?|SYMBOLS?|REFERENCES?|REVISION(?:S)?|DRAWING\s+(?:TITLE|NO|NUMBER)|PROJECT|CLIENT|SCALE|TITLE\s*BLOCK|EQUIPMENT\s+LIST|LINE\s+LIST)\b/i,KA=/^(?:(?:NOTE\s*)?\d{1,3}\s*[.)-]\s+|[A-Z]\s*[.)]\s+).+/i,ZA=/^(?:GENERAL\s+)?NOTE(?:\s+\d+)?\s*[:#-]\s*.+/i;function QA(t){const r=[];for(const s of t){const o=[{text:s.searchableText,label:"PDF text"},...s.ocrTiles.map(f=>({text:f,label:"OCR text"}))],l=new Set,p=[];for(const f of o){let m=!1,y="";const u=()=>{const b=y.replace(/\s+/g," ").trim();if(b.length>=8){const v=b.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();v&&!l.has(v)&&(l.add(v),p.push({text:b,label:f.label}))}y=""};for(const b of f.text.replace(/\r/g,`
`).split(`
`)){const v=b.replace(/\s+/g," ").trim();if(!v)continue;const E=v.match(XA);if(E){u(),m=!0,E[1]&&(y=E[1].trim());continue}if(m&&WA.test(v)){u(),m=!1;continue}if(ZA.test(v)){u(),y=v,m=!0;continue}if(KA.test(v)){const R=v.length>=36&&v.split(/\s+/).length>=7;m||R?(u(),y=v,m=!0):u();continue}m?y=y?`${y} ${v}`:v:u()}u()}let g=0;for(const f of p){const m=[];for(let y=0;y<f.text.length;){let u=Math.min(y+1500,f.text.length);if(u<f.text.length){const b=f.text.lastIndexOf(" ",u);b>y+700&&(u=b)}m.push(f.text.slice(y,u)),y=u}for(const y of m){const u=y.trim();u&&(g+=1,r.push({tag:`NOTE-P${s.pageNumber}-${g}`,type:"Item Note",tagPrefix:"NOTE",tagSequence:String(g),tagSuffix:`P${s.pageNumber}`,pageNumber:s.pageNumber,description:`${f.label} note — review against source: ${u}`}))}}}return r}function rp(t,r){const s=new Map(t.map(o=>[`${o.type}:${o.tag.toLowerCase()}`,{...o}]));for(const o of r){const l=`${o.type}:${o.tag.toLowerCase()}`,p=s.get(l);if(!p){s.set(l,{...o});continue}p.sourceLocations=VA(p.sourceLocations,o.sourceLocations);for(const g of["nominalDiameter","pipingMaterial","lineSpec","flow","heatTracing","insulation","equipmentType","equipmentName","equipmentClass","opcDrawing","connection"])!p[g]&&o[g]&&(p[g]=o[g])}return[...s.values()]}async function JA(t,r,s=()=>!0){const[o,l]=await Promise.all([Sn(()=>import("./pdf-TYrZqVzP.js"),[]),Sn(()=>import("./pdf.worker.min-_6FNnbPK.js"),[])]);o.GlobalWorkerOptions.workerSrc=l.default;const p=o.getDocument({data:new Uint8Array(t.slice(0))}),g=await p.promise;let f=null;const m=new Map,y=[];let u=0,b=1,v="PDF text";try{for(let E=1;E<=g.numPages;E++){if(b=E,v="PDF text",!s())throw new Error("Processing paused. Resume EDE extraction from the saved PDF.");const R=await g.getPage(E),T=await R.getTextContent(),S=R.getViewport({scale:1}),A=T.items.flatMap(N=>{if(!("str"in N)||typeof N.str!="string"||!N.str||!("transform"in N)||!Array.isArray(N.transform))return[];const k=N.transform;return[{str:N.str,x:k[4]??0,y:k[5]??0,width:"width"in N&&typeof N.width=="number"?N.width:0,height:"height"in N&&typeof N.height=="number"?N.height:0,fontSize:Math.hypot(k[0]??0,k[1]??0)||10,hasEOL:"hasEOL"in N&&N.hasEOL===!0}]}),I=GA(A),L=[];let C=cc(I,E);const x=A.flatMap(N=>{const k=Wy({...N,height:N.height||N.fontSize},E,S);return k?cc(N.str,E).map(P=>({...P,sourceLocations:[k]})):[]}),O=A.flatMap(N=>{const k=Wy({...N,height:N.height||N.fontSize},E,S);return k?[{text:N.str,location:k}]:[]});if(C=rp(C,[...x,...Av(O)]),I.replace(/\s/g,"").length<800||C.length<20){if(r?.(E,g.numPages,"OCR"),!f){v="OCR startup";const{createWorker:de,PSM:ve}=await Sn(async()=>{const{createWorker:se,PSM:F}=await import("./index-DmCf8Zbp.js").then(K=>K.i);return{createWorker:se,PSM:F}},__vite__mapDeps([0,1]));f=await de("eng",1,{workerPath:"https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/worker.min.js",corePath:"https://cdn.jsdelivr.net/npm/tesseract.js-core@7.0.0",langPath:"https://tessdata.projectnaptha.com/4.0.0"}),await f.setParameters({tessedit_pageseg_mode:ve.SPARSE_TEXT,preserve_interword_spaces:"1"})}const N=R.getViewport({scale:1});v="page image";const k=Math.min(3.5,3200/Math.max(N.width,N.height)),P=R.getViewport({scale:k}),te=document.createElement("canvas"),X=document.createElement("canvas");te.width=Math.ceil(P.width),te.height=Math.ceil(P.height);const ae=te.getContext("2d",{willReadFrequently:!1});if(!ae)throw new Error("This browser cannot prepare a page image for local OCR.");try{await R.render({canvas:te,canvasContext:ae,viewport:P}).promise;const de=1700,ve=120,se=[],F=Ky(te.width,de,ve),K=Ky(te.height,de,ve);for(const le of K)for(const Ee of F){if(!s())throw new Error("Processing paused. Resume EDE extraction from the saved PDF.");const q=Math.min(te.width<=de+ve?te.width:de,te.width-Ee),ee=Math.min(te.height<=de+ve?te.height:de,te.height-le);X.width=q,X.height=ee;const z=X.getContext("2d",{willReadFrequently:!1});if(!z)throw new Error("This browser cannot prepare a page image for local OCR.");z.drawImage(te,Ee,le,q,ee,0,0,q,ee),v="OCR reading";const V=await f.recognize(X);L.push(V.data.text),se.push(...cc(V.data.text,E)),se.push(...HA(V.data.words??[],E,{left:Ee,top:le,pageWidth:te.width,pageHeight:te.height}))}u+=1,C=rp(C,se)}finally{te.width=0,te.height=0,X.width=0,X.height=0}}else r?.(E,g.numPages,"PDF text");for(const N of C){const k=`${N.type}:${N.tag.toLowerCase()}`,P=m.get(k);m.set(k,P?rp([P],[N])[0]:N)}y.push({pageNumber:E,searchableText:I,ocrTiles:L}),R.cleanup()}return{candidates:[...m.values()],pages:g.numPages,ocrPages:u,pageText:y}}catch(E){throw s()?new lc(b,v,E):E}finally{await f?.terminate().catch(()=>{}),await p.destroy().catch(()=>{})}}const Nv=["itemTag","tagPrefix","tagSequence","tagSuffix","equipmentClass","equipmentType","equipmentName","drawingRef","placementDrawingRef","nominalDiameter","plantGroup","fluidService","pipingMaterial","lineSpec","flow","flowDirection","heatTracing","insulation","fromTag","toTag","groupStatus","opcDrawing","connection","description","notes","sourcePage","reviewStatus"],cr=[...Nv,"stableId"],Cv=/^[0-9A-F]{32}$/,e2=/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i,t2=["plantGroup","fluidService","nominalDiameter","pipingMaterial","lineSpec","insulation","heatTracing","groupStatus"],a2=["","Start","Continue","Branch","Merge","End-of-Group"];function Rv(){return crypto.randomUUID().replaceAll("-","").toUpperCase()}function of(t){const r=t.toUpperCase();if(Cv.test(r))return r;if(e2.test(t))return r.replaceAll("-","");throw new Error("A Stable ID must contain exactly 32 letters or numbers (A–F, 0–9).")}function Mn(t,r){return r==="stableId"?t.id:t[r]}function n2(t,r){const s=t.placementDrawingRef.trim().normalize("NFKC").replace(/\s+/g," ").toLocaleLowerCase();return s?[r.id,r.name].map(l=>l.trim().normalize("NFKC").replace(/\s+/g," ").toLocaleLowerCase()).includes(s)?"current":"another":"available"}const Rt={itemTag:"Item Tag",tagPrefix:"Tag Prefix",tagSequence:"Tag Sequence",tagSuffix:"Tag Suffix",equipmentClass:"Equipment Class",equipmentType:"Equipment Type",equipmentName:"Equipment Name",drawingRef:"Source Drawing / Page",placementDrawingRef:"Placed on Drawing",nominalDiameter:"Nominal Diameter",plantGroup:"Plant Group",fluidService:"Fluid / Service",pipingMaterial:"Piping Material Class",lineSpec:"Line Spec",flow:"Flow",flowDirection:"Flow Direction",heatTracing:"Heat Tracing",insulation:"Insulation",fromTag:"From",toTag:"To",groupStatus:"Group Status",opcDrawing:"OPC Drawing",connection:"Connection",description:"Description",notes:"Notes",sourcePage:"Source page",reviewStatus:"Review status",stableId:"Stable ID"},mc=Nv,no={itemTag:"The tag printed beside the equipment, line, valve, or instrument. A repeated Pipe Run tag needs different line data.",tagPrefix:"The letter code at the start of the tag.",tagSequence:"The main number in the tag.",tagSuffix:"Extra letters or numbers after the main tag number.",equipmentClass:"The approved class or family for this equipment.",equipmentType:"What the equipment is, such as a pump or vessel, when the drawing states it.",equipmentName:"The equipment name or service, only when the source clearly labels it.",drawingRef:"The source drawing or PDF page where this record came from.",placementDrawingRef:"The CAD drawing that contains this object. Blank means available or not placed. This is a reference only; it does not place or move CAD entities.",nominalDiameter:"The stated pipe or nozzle size, such as DN50 or 2 inch.",plantGroup:"The plant, unit, or area group, if stated.",fluidService:"The stated fluid or process service for this line.",pipingMaterial:"The approved piping material class or code.",lineSpec:"The piping line class/specification code. It is separate from the pipe run tag.",flow:"The stated flow value or direction. A line arrow alone is not converted to a value.",flowDirection:"The confirmed upstream/downstream flow direction.",heatTracing:"The stated heat-tracing requirement or type.",insulation:"The stated insulation requirement or code.",fromTag:"The connected source tag or point shown for this pipe run.",toTag:"The connected destination tag or point shown for this pipe run.",groupStatus:"Start, Continue, Branch, Merge, or End-of-Group for the pipe run.",opcDrawing:"The linked off-page connector drawing number, if shown.",connection:"A stated connection or connected item; line geometry is not inferred here.",description:"A short object description from the source. Blank means no clear value was found.",notes:"Drawing notes or additional comments associated with this record.",sourcePage:"The page in the original PDF where this candidate was found.",reviewStatus:"Needs review means check the tag and fields before using them.",stableId:"Permanent object identity. It stays the same when the tag, drawing, size, or geometry changes."},ki=["Equipment","Equipment Component","Equipment Heat Transfer","Equipment Mechanical","Equipment Other","Equipment Vessel","Hydraulic Circuit","Instrument","Instrument Loop","Item Note","Line Spec","Nozzle","OPC","Package","Pipe Run","Valve"],yc=t=>`pid-mapping-studio:engineering-workspace:v2:${t}`;function _v(t,r){if(!Array.isArray(t))return qp(t);const s=t.map(o=>!o||typeof o!="object"||!Array.isArray(o.rows)?o:{...o,rows:o.rows.map(l=>{if(!l||typeof l!="object")return l;const p=typeof l.id=="string"?l.id:"";let g;try{g=of(p)}catch{g=Rv()}g!==l.id&&r?.();const f=typeof l.description=="string"?l.description:"",m=typeof l.notes=="string",y=/^(?:PDF text|OCR text) note — review against source:\s*/iu,u=m?l.notes:l.type==="Item Note"?f.replace(y,""):"",b=!m&&l.type==="Item Note"&&f?y.test(f)?"Drawing note extracted from PDF; check the source page.":"":f;return(!m||b!==f)&&r?.(),{...l,id:g,description:b,notes:u,sourcePage:typeof l.sourcePage=="string"?l.sourcePage:"",placementDrawingRef:typeof l.placementDrawingRef=="string"?l.placementDrawingRef:"",lineSpec:typeof l.lineSpec=="string"?l.lineSpec:"",plantGroup:typeof l.plantGroup=="string"?l.plantGroup:"",fluidService:typeof l.fluidService=="string"?l.fluidService:"",flowDirection:typeof l.flowDirection=="string"?l.flowDirection:"",fromTag:typeof l.fromTag=="string"?l.fromTag:"",toTag:typeof l.toTag=="string"?l.toTag:"",groupStatus:typeof l.groupStatus=="string"?l.groupStatus:"",...l.sourceLocations===void 0?{}:{sourceLocations:l.sourceLocations},reviewStatus:l.reviewStatus==="Needs review"||l.reviewStatus==="Reviewed"?l.reviewStatus:"Manual"}})});return qp(s)}function qp(t){if(!Array.isArray(t)||t.length>500)throw new Error("Invalid drawing catalog. Keep a backup and do not overwrite saved data.");const r=new Set,s=new Set;let o=0;for(const l of t){if(!l||typeof l!="object"||typeof l.id!="string"||typeof l.name!="string"||!l.name.trim()||l.name.length>160||typeof l.revision!="string"||l.revision.length>80||!Array.isArray(l.rows)||r.has(l.id))throw new Error("The drawing catalog contains an invalid or duplicate drawing.");r.add(l.id);const p=new Map;for(const g of l.rows){if(g?.type==="Pipe Run"&&!a2.includes(g.groupStatus))throw new Error("Pipe Run group status must be Start, Continue, Branch, Merge, or End-of-Group.");if(!g||typeof g!="object"||typeof g.id!="string"||!Cv.test(g.id)||s.has(g.id)||!ki.includes(g.type)||mc.some(y=>typeof g[y]!="string"||g[y].length>2e3)||!["Manual","Needs review","Reviewed"].includes(g.reviewStatus)||g.sourcePdfId!==void 0&&typeof g.sourcePdfId!="string"||g.sourceLocations!==void 0&&(!Array.isArray(g.sourceLocations)||g.sourceLocations.length>500||g.sourceLocations.some(y=>{if(!y||typeof y!="object")return!0;const u=y;return!Number.isInteger(u.pageNumber)||u.pageNumber<1||!["x","y","width","height"].every(b=>typeof u[b]=="number"&&Number.isFinite(u[b]))||u.x<0||u.y<0||u.width<=0||u.height<=0||u.x>1||u.y>1||u.x+u.width>1.02||u.y+u.height>1.02}))||!g.itemTag.trim())throw new Error("Each record needs a valid Stable ID, object type, and text fields.");const f=g.itemTag.trim().toLowerCase(),m=p.get(f)??[];if(m.length&&(g.type!=="Pipe Run"||m.some(y=>y.type!=="Pipe Run"||!t2.some(u=>y[u]!==g[u]))))throw new Error("This tag is already used. Repeated Pipe Run tags need different line-defining data.");if(typeof g.x!="number"||typeof g.y!="number"||!Number.isFinite(g.x)||!Number.isFinite(g.y))throw new Error("A record contains invalid coordinates.");p.set(f,[...m,g]),s.add(g.id),o+=1}}if(o>2e4)throw new Error("This local workspace supports up to 20,000 engineering records.");return t}function Pi(t){const r=window.localStorage.getItem(yc(t));if(!r)return[];let s=!1;const o=_v(JSON.parse(r),()=>{s=!0});if(s)try{window.localStorage.setItem(yc(t),JSON.stringify(o))}catch{throw new Error("Saved records were read, but the data-format update could not be saved because browser storage is full. The original saved data was not overwritten; download a backup before freeing space.")}return o}function io(t){return window.localStorage.getItem(yc(t))}function Mp(t,r,s){if(qp(r),io(t)!==s)throw new Error("This workspace changed in another tab. Reload before editing to avoid overwriting its records.");const o=JSON.stringify(r);return window.localStorage.setItem(yc(t),o),o}function lf(t,r,s){return{...Object.fromEntries(mc.map(o=>[o,""])),id:Rv(),type:t,itemTag:r.trim(),drawingRef:s,reviewStatus:"Manual",x:0,y:0}}function r2(t,r){return JSON.stringify({version:5,discipline:t,drawings:r},null,2)}function s2(t,r){const s=JSON.parse(t);if(![2,3,4,5].includes(s?.version)||s?.discipline!==r)throw new Error(`Choose a ${r.toUpperCase()} workspace backup. PFD and P&ID backups stay separate.`);return _v(s.drawings)}function o2(t,r){const s=new Map;for(const o of[...t??[],...r??[]]){const l=[o.pageNumber,o.x.toFixed(4),o.y.toFixed(4),o.width.toFixed(4),o.height.toFixed(4)].join(":");!s.has(l)&&s.size<500&&s.set(l,o)}return[...s.values()]}function Zy(t,r){const s=lf(t.type,t.tag,`${r.alias} · Page ${t.pageNumber}`);s.tagPrefix=t.tagPrefix??"",s.tagSequence=t.tagSequence??"",s.tagSuffix=t.tagSuffix??"";for(const o of["nominalDiameter","pipingMaterial","lineSpec","flow","heatTracing","insulation","equipmentType","equipmentName","equipmentClass","opcDrawing","connection"])s[o]=t[o]??"";return s.sourcePage=String(t.pageNumber),s.sourcePdfId=r.id,s.sourceLocations=t.sourceLocations?.slice(0,500),s.reviewStatus="Needs review",t.type==="Item Note"?(s.notes=(t.description??"").replace(/^(?:PDF text|OCR text) note — review against source:\s*/iu,""),s.description="Drawing note extracted from PDF; check the source page."):s.description=t.description??"Tag candidate found in the PDF. Confirm the object type and details before using it.",s}function i2(t,r,s){const o=Pi(t),l=o.find(E=>E.sourcePdfId===r.id);if(l){const E=new Map(s.map(I=>[I.tag.trim().toLowerCase(),I])),R=new Set(l.rows.map(I=>I.itemTag.trim().toLowerCase()));let T=!1;const S=l.rows.map(I=>{const L=E.get(I.itemTag.trim().toLowerCase());if(!L)return I;const C=o2(I.sourceLocations,L.sourceLocations),x=I.sourcePage||String(L.pageNumber);return C.length===(I.sourceLocations?.length??0)&&x===I.sourcePage?I:(T=!0,{...I,sourcePage:x,sourceLocations:C})}),A=s.flatMap(I=>{const L=I.tag.trim().toLowerCase();return!L||R.has(L)?[]:(R.add(L),T=!0,[Zy(I,r)])});if(T){const I=o.map(L=>L.id===l.id?{...L,rows:[...S,...A]}:L);Mp(t,I,io(t))}return{drawingId:l.id,recordCount:S.length+A.length}}const p=new Set(o.map(E=>E.name.toLowerCase())),g=`${r.alias} · Extracted data`;let f=g,m=2;for(;p.has(f.toLowerCase());)f=`${g} (${m++})`;const y=new Set,u=s.flatMap(E=>{const R=E.tag.trim().toLowerCase();return!R||y.has(R)?[]:(y.add(R),[Zy(E,r)])}),b={id:crypto.randomUUID(),name:f,revision:"Local PDF extraction · review required",sourcePdfId:r.id,sourceAlias:r.alias,rows:u},v=io(t);return Mp(t,[...o,b],v),{drawingId:b.id,recordCount:u.length}}function tc(t,r,s){const o=URL.createObjectURL(new Blob([r],{type:s})),l=document.createElement("a");l.href=o,l.download=t,l.click(),setTimeout(()=>URL.revokeObjectURL(o),1e3)}function l2(t){return Iv(["Object type",...cr.map(r=>Rt[r])],t.map(r=>[r.type,...cr.map(s=>Mn(r,s))]))}function Iv(t,r){const s=o=>`"${(/^[\s]*[=+\-@\t\r]/.test(o)?`'${o}`:o).replaceAll('"','""')}"`;return"\uFEFF"+[t,...r].map(o=>o.map(l=>s(String(l))).join(",")).join(`\r
`)}function c2(t,r){const s=[];let o=[],l="",p=!1;const g=t.replace(/^\uFEFF/,"");for(let v=0;v<g.length;v++){const E=g[v];if(E==='"')if(p&&g[v+1]==='"')l+='"',v++;else{if(!p&&l!=="")throw new Error("Invalid CSV quoting.");p=!p}else!p&&E===","?(o.push(l),l=""):!p&&(E===`
`||E==="\r")?(o.push(l),o.some(R=>R.trim())&&s.push(o),o=[],l="",E==="\r"&&g[v+1]===`
`&&v++):l+=E}if(p)throw new Error("The CSV has an unclosed quoted cell.");o.push(l),o.some(v=>v.trim())&&s.push(o);const f=s.shift()?.map(v=>v.trim().toLowerCase())??[],m=f.findIndex(v=>v==="object type"||v==="type"),y=mc.map(v=>f.findIndex(E=>E===v.toLowerCase()||E===Rt[v].toLowerCase())),u=f.findIndex(v=>v==="stableid"||v===Rt.stableId.toLowerCase());if(m<0||y[0]<0)throw new Error("CSV needs Object type and Item Tag columns. Download the template first.");if(!s.length)throw new Error("The CSV contains no records.");if(s.length>2e4)throw new Error("Import at most 20,000 records.");const b=new Set;return s.map((v,E)=>{if(v.length!==f.length)throw new Error(`CSV row ${E+2} has the wrong number of columns.`);const R=ki.find(S=>S.toLowerCase()===v[m]?.trim().toLowerCase());if(!R)throw new Error(`CSV row ${E+2} has an unsupported object type.`);const T=lf(R,v[y[0]]??"",r);if(u>=0&&v[u]?.trim())try{T.id=of(v[u].trim())}catch{throw new Error(`CSV row ${E+2} has an invalid Stable ID.`)}if(b.has(T.id))throw new Error(`CSV row ${E+2} repeats a Stable ID.`);return b.add(T.id),mc.forEach((S,A)=>{if(y[A]<0)return;const I=v[y[A]].trim();S==="reviewStatus"?T.reviewStatus=["Needs review","Reviewed","Manual"].includes(I)?I:"Manual":T[S]=I}),T.drawingRef||(T.drawingRef=r),T})}const bs="P2DWG-RUNNER-2026.12.01.03",d2=`autocad-runner-${bs}-with-source-pdfs.zip`;function gi(t){return`"${t.replaceAll("\\","\\\\").replaceAll('"','\\"')}"`}function u2(t,r=!1,s="",o=[]){const l=tf(t),p=t.map((f,m)=>`("${String(f.documentNumber).padStart(2,"0")}" ${gi(f.sourceFile)} ${gi(f.sourceId)} ${gi(f.sourceName)} ${gi(f.sha256.toLowerCase())} ${f.pageCount} (${l[m].map(gi).join(" ")}))`).join(`
  `),g=o.map(f=>`("${String(f.documentNumber).padStart(2,"0")}" ${f.pageNumber} ${f.scaleFactor} "${f.method}" ${f.pageWidthMm} ${f.pageHeightMm} ${f.targetWidthMm} ${f.targetHeightMm})`).join(`
  `);return`; Single working drawing PDF batch runner.
; Each approved page is saved to a separate, never-overwritten DWG.
(vl-load-com)
(setq *p2dwg-project-title-block-enabled* ${r?"T":"nil"})
(setq *p2dwg-batch-run-id* "${s}")
(setq *p2dwg-runner-build-version* "${bs}")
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
          (p2dwg-start '(${p}) firstPdf)))
      nil))
  (if (vl-catch-all-error-p result)
    (prompt (strcat "\\nBatch not started: " (p2dwg-error-message result))))
  (princ)
)
(princ "\\nLoaded PDF2DWGBATCH (single working drawing). Start only in a NEW unsaved blank DWT drawing.")
(princ)
`}const p2=[{field:"sourceFile",xdataIndex:1,global:"*p2dwg-source-alias*"},{field:"pageNumber",xdataIndex:2,global:"*p2dwg-source-page*"},{field:"jobId",xdataIndex:3,global:"*p2dwg-job-id*"},{field:"sourceId",xdataIndex:4,global:"*p2dwg-source-id*"},{field:"sourceSha256",xdataIndex:5,global:"*p2dwg-source-hash*"},{field:"sourceName",xdataIndex:6,global:"*p2dwg-source-name*"}];function f2(t,r){const s=String(t).padStart(2,"0"),o=`p2dwg${s}`,l=p2.map(({xdataIndex:p,global:g})=>`(= (cdr (nth ${p} app-data)) ${g})`).join(`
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
            (list '((${t} ${r})) pdfPath)))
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
`}function h2(t){return`
(defun ${t}-route-record-target (record / kind)
  (setq kind (strcase (nth 2 record)))
  (cond
    ((wcmatch kind "*PIPE RUN*,*PIPELINE*,*PROCESS LINE*") "f_Pipe_Pri")
    ((wcmatch kind "*SOFTWARE SIGNAL*,*CONTROL SIGNAL*,*SIGNAL LINE*") "f_Inst")
    (T nil)))

(defun ${t}-route-straight-points (entity / result start end length data)
  (setq data (entget entity))
  (if (and data (${t}-pdf-source-layer-p (cdr (assoc 8 data)))
           (member (cdr (assoc 0 data)) '("LINE" "LWPOLYLINE" "POLYLINE"))
           (${t}-primary-pipe-linear-entity-p data))
    (progn
      (setq result (vl-catch-all-apply
        '(lambda ()
          (setq start (vlax-curve-getStartPoint entity) end (vlax-curve-getEndPoint entity)
            length (vlax-curve-getDistAtParam entity (vlax-curve-getEndParam entity)))
          (if (and (>= length 6.0) (equal (distance start end) length 0.000001))
            (list start end) nil)) nil))
      (if (vl-catch-all-error-p result) nil result))
    nil))

(defun ${t}-route-collinear-p (left right / a b cross denom)
  (setq a (mapcar '- (cadr left) (car left)) b (mapcar '- (cadr right) (car right))
    cross (- (* (car a) (cadr b)) (* (cadr a) (car b)))
    denom (* (distance (car left) (cadr left)) (distance (car right) (cadr right))))
  (and (> denom 0.000001) (< (/ (abs cross) denom) 0.00001)))

(defun ${t}-route-connected-chain (seed records / queue seen entity points endpoint neighbors candidate)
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
                     (${t}-pdf-source-layer-p (cdr (assoc 8 (entget (car candidate)))))
                     (or (equal endpoint (cadr candidate) 0.01)
                         (equal endpoint (caddr candidate) 0.01)))
              (setq neighbors (cons candidate neighbors))))
          ; Degree > 2 is a branch, not proof that every connected segment has
          ; the same engineering identity. Never cross a symbol-sized gap.
          (if (and (= (length neighbors) 1)
                   (${t}-route-collinear-p points (cdar neighbors))
                   (not (member (caar neighbors) seen)))
            (setq queue (cons (caar neighbors) queue)))))))
  (if queue nil seen))

(defun ${t}-auto-map-ede-routes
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
        ((setq points (${t}-route-straight-points entity))
          (setq records (cons (cons entity points) records)))))
    (setq index (1+ index)))
  (foreach record *p2dwg-ede-records*
    (setq target (${t}-route-record-target record) tag (strcase (vl-string-trim " " (nth 1 record))))
    (if (and target (/= tag "") (= (nth 3 record) *p2dwg-source-page*)
             (not (member tag *p2dwg-conflicting-tags*)))
      (progn
        (setq matches nil)
        (foreach entity labels
          (if (= (strcase (vl-string-trim " " (${t}-text-content entity))) tag)
            (setq matches (cons entity matches))))
        (setq seed nil)
        (if (= (length matches) 1)
          (progn
            (setq entity (car matches) data (entget entity)
              position (trans (cdr (assoc 10 data)) entity 0)
              height (if (assoc 40 data) (cdr (assoc 40 data)) 1.0)
              best nil best-gap 1e99 second-gap 1e99)
            (foreach candidate records
              (if (${t}-pdf-source-layer-p (cdr (assoc 8 (entget (car candidate)))))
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
        (setq chain (if seed (${t}-route-connected-chain seed records) nil))
        (if chain
          (progn
            (if (not (tblsearch "LAYER" target))
              (p2dwg-raise (strcat "The exact approved route layer is unavailable: " target)))
            (foreach entity chain
              (setq data (entget entity) geometry (${t}-primary-pipe-geometry-data data)
                updated (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data)
                updated (${t}-put-group 8 target updated)
                updated (${t}-put-group 62 256 updated)
                updated (${t}-put-group 6 "BYLAYER" updated)
                updated (${t}-put-group 370 -1 updated))
              (if (not (and (entmod updated) (entupd entity)))
                (p2dwg-raise "A topology-confirmed route could not receive its approved ByLayer properties."))
              (setq verified (entget entity))
              (if (not (and (equal geometry (${t}-primary-pipe-geometry-data verified) 1e-8)
                            (= (cdr (assoc 8 verified)) target)
                            (= (cdr (assoc 62 verified)) 256)
                            (= (cdr (assoc 6 verified)) "BYLAYER")
                            (= (cdr (assoc 370 verified)) -1)))
                (p2dwg-raise "EDE route geometry/properties verification failed. No final page was saved."))
              (setq changed (1+ changed)))
            (${t}-batch-log (strcat "EDE_ROUTE_MAPPING|CONFIRMED|StableID=" (car record)
              "|LAYER=" target "|SEGMENTS=" (itoa (length chain))
              "|EVIDENCE=UNIQUE_EXACT_EDE_LABEL_AND_CONNECTED_GEOMETRY"
              "|SOURCE_LAYER_COLOR=IGNORED|GEOMETRY=UNCHANGED|GAPS_BRANCHES=NOT_GUESSED")))
          (${t}-batch-log (strcat "EDE_ROUTE_MAPPING|NEEDS_REVIEW|StableID=" (car record)
            "|REASON=NO_UNIQUE_LABEL_OR_UNAMBIGUOUS_CONNECTED_ROUTE|SOURCE_RETAINED"))))))
  changed)
`}const $p="f_Pipe_Pri",Lv=240,g2="f_Inst",m2=115;function y2(t){return[]}function b2(t,r=[]){return`
(defun ${t}-pdf-source-layer-p (name / normalized index)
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

(defun ${t}-primary-process-pipe-source-layer-p (name / normalized)
  (setq normalized (if name (strcase name) ""))
  (and
    (${t}-pdf-source-layer-p name)
    (or
      (wcmatch normalized "*PROCESSLINE*")
      (wcmatch normalized "*PROCESS LINE*")
      (wcmatch normalized "*PROCESS_LINE*")
      (wcmatch normalized "*PROCESS-LINE*"))
    (not
      (wcmatch normalized
        "*UTILITY*,*CAPILLARY*,*ELECTRIC*,*SIGNAL*,*INSTRUMENT*,*INLINE*,*VALVE*,*BORDER*,*TITLE*")))
)

(defun ${t}-primary-pipe-exact-source-layer-p (name / normalized index)
  (setq normalized (if name (strcase name) "") index 4)
  (if (and (>= (strlen normalized) 5) (= (substr normalized 1 3) "PDF"))
    (progn
      (while (and (<= index (strlen normalized))
                  (wcmatch (substr normalized index 1) "#"))
        (setq index (1+ index)))
      (and (<= index (strlen normalized))
           (= (substr normalized index 1) "_")
           (${t}-pdf-source-layer-p name)
           (= (substr normalized (1+ index)) "F_PIPE_PRI")))
    nil)
)

(defun ${t}-primary-pipe-linear-entity-p (data / entity-type flags)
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

(defun ${t}-primary-pipe-geometry-data (data)
  (vl-remove-if
    '(lambda (pair) (member (car pair) '(5 6 8 62 370 420 430 -3)))
    data)
)

(defun ${t}-software-signal-linetype-p (data source-layer / entity-linetype layer-record layer-linetype)
  (setq entity-linetype (if (assoc 6 data) (cdr (assoc 6 data)) nil)
        layer-record (tblsearch "LAYER" source-layer)
        layer-linetype (if (assoc 6 layer-record) (cdr (assoc 6 layer-record)) nil))
  (or
    (and entity-linetype
         (wcmatch (strcase entity-linetype) "*ICOMPUTERLINK*"))
    (and layer-linetype
         (wcmatch (strcase layer-linetype) "*ICOMPUTERLINK*")))
)

(defun ${t}-software-signal-geometry-data (data)
  (vl-remove-if
    '(lambda (pair) (member (car pair) '(5 6 8 62 370 420 430 -3)))
    data)
)

(defun ${t}-auto-map-software-signal-lines
       (selection / index entity data source-layer entity-type candidates mapped skipped
                   target-layer updated verified geometry-before geometry-after)
  (setq target-layer "${g2}")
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
          (${t}-pdf-source-layer-p source-layer)
          (${t}-software-signal-linetype-p data source-layer))
      (if (member entity-type '("LINE" "LWPOLYLINE" "POLYLINE" "ARC" "CIRCLE"))
        (progn
          (setq candidates (1+ candidates)
                geometry-before (${t}-software-signal-geometry-data data)
                updated (vl-remove-if
                  '(lambda (pair) (member (car pair) '(420 430)))
                  data))
          (setq updated (${t}-put-group 8 target-layer updated))
          (setq updated (${t}-put-group 62 256 updated))
          (setq updated (${t}-put-group 6 "BYLAYER" updated))
          (setq updated (${t}-put-group 370 -1 updated))
          (if (not (entmod updated))
            (p2dwg-raise "A recognized software signal entity could not be assigned to f_Inst."))
          (entupd entity)
          (setq verified (entget entity)
                geometry-after (${t}-software-signal-geometry-data verified)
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
    (${t}-batch-log
      (strcat "SOFTWARE_SIGNAL_MAPPING|STATUS=CONFIRMED|LAYER=" target-layer
        "|COLOR=${m2}|SOURCE_LINETYPE=iComputerLink"
        "|CANDIDATES=" (itoa candidates) "|MAPPED=" (itoa mapped)
        "|NONLINEAR_SKIPPED=" (itoa skipped)
        "|ENTITY_COLOR=BYLAYER|LINETYPE=BYLAYER|TARGET_LINETYPE=CONTINUOUS"
        "|LINEWEIGHT=BYLAYER|GEOMETRY=UNCHANGED"))
    (${t}-batch-log
      (strcat "SOFTWARE_SIGNAL_MAPPING|STATUS=NO_MATCH|LAYER=" target-layer
        "|CANDIDATES=0|SOURCE_LINETYPE=iComputerLink_NOT_FOUND"
        "|GENERIC_PDF_GEOMETRY_LEFT_VISIBLE")))
  mapped
)

(defun ${t}-auto-map-primary-pipe-lines
       (selection / index entity data source-layer entity-type candidates mapped skipped target-layer
                   updated verified geometry-before geometry-after)
  (setq target-layer "${$p}")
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
    (if (or (${t}-primary-process-pipe-source-layer-p source-layer)
            (${t}-primary-pipe-exact-source-layer-p source-layer))
      (if (${t}-primary-pipe-linear-entity-p data)
        (progn
          (setq candidates (1+ candidates)
                geometry-before (${t}-primary-pipe-geometry-data data)
                updated (vl-remove-if
                  '(lambda (pair) (member (car pair) '(420 430)))
                  data))
          (setq updated (${t}-put-group 8 target-layer updated))
          (setq updated (${t}-put-group 62 256 updated))
          (setq updated (${t}-put-group 6 "BYLAYER" updated))
          (setq updated (${t}-put-group 370 -1 updated))
          (if (not (entmod updated))
            (p2dwg-raise "A verified process-line entity could not be assigned to f_Pipe_Pri."))
          (entupd entity)
          (setq verified (entget entity)
                geometry-after (${t}-primary-pipe-geometry-data verified)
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
    (${t}-batch-log
      (strcat "PRIMARY_PIPE_MAPPING|STATUS=CONFIRMED|LAYER=" target-layer "|COLOR=${Lv}"
        "|CANDIDATES=" (itoa candidates) "|MAPPED=" (itoa mapped)
        "|NONLINEAR_SKIPPED=" (itoa skipped)
        "|IDENTITY=PROCESSLINE_LAYER_OR_EXACT_PDF_F_PIPE_PRI_SUFFIX"
        "|ENTITY_COLOR=BYLAYER|LINETYPE=BYLAYER|TARGET_LINETYPE=CONTINUOUS"
        "|LINEWEIGHT=BYLAYER|GEOMETRY=UNCHANGED"))
    (${t}-batch-log
      (strcat "PRIMARY_PIPE_MAPPING|STATUS=NO_MATCH|LAYER=" target-layer
        "|CANDIDATES=0|REASON=NO_EXPLICIT_PROCESSLINE_SOURCE_LAYER"
        "|GENERIC_PDF_GEOMETRY_LEFT_VISIBLE")))
  mapped
)

(defun ${t}-verify-primary-pipe-continuous
       (selection / target spec candidate index entity data source-layer layer-data updated
                    geometry-before verified mapped unresolved)
  (setq target "${$p}" spec nil mapped 0 unresolved 0 index 0)
  (if (/= (strcase (if *p2dwg-scale-status* *p2dwg-scale-status* "")) "VERIFIED")
    (p2dwg-raise "Primary pipe continuity verification requires SCALE_VERIFIED."))
  (foreach candidate *p2dwg-approved-layers*
    (if (= (strcase (car candidate)) (strcase target)) (setq spec candidate)))
  (if (or (null spec)
          (not (${t}-set-layer-standard target (nth 1 spec) (nth 2 spec) "CONTINUOUS")))
    (p2dwg-raise "The approved primary pipe layer could not be set to Continuous. Final page save was blocked."))
  (setq layer-data (tblsearch "LAYER" target))
  (if (/= (strcase (cdr (assoc 6 layer-data))) "CONTINUOUS")
    (p2dwg-raise "Primary pipe layer still has a non-continuous linetype. Final page save was blocked."))
  (while (< index (sslength selection))
    (setq entity (ssname selection index) data (entget entity)
      source-layer (if (assoc 8 data) (cdr (assoc 8 data)) ""))
    (if (${t}-primary-pipe-linear-entity-p data)
      (cond
        ((= (strcase source-layer) (strcase target))
          (setq geometry-before (${t}-primary-pipe-geometry-data data)
            updated (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data)
            updated (${t}-put-group 62 256 updated)
            updated (${t}-put-group 6 "BYLAYER" updated)
            updated (${t}-put-group 370 -1 updated))
          (if (not (entmod updated))
            (p2dwg-raise "A primary pipe entity retained an explicit PDF appearance override. Final page save was blocked."))
          (entupd entity)
          (setq verified (entget entity))
          (if (not (and (= (strcase (cdr (assoc 8 verified))) (strcase target))
                        (= (cdr (assoc 62 verified)) 256)
                        (= (strcase (cdr (assoc 6 verified))) "BYLAYER")
                        (= (cdr (assoc 370 verified)) -1)
                        (not (assoc 420 verified)) (not (assoc 430 verified))
                        (equal geometry-before (${t}-primary-pipe-geometry-data verified) 1e-8)))
            (p2dwg-raise "Primary pipe effective appearance or geometry verification failed. Final page save was blocked."))
          (setq mapped (1+ mapped)))
        ((or (${t}-primary-process-pipe-source-layer-p source-layer)
             (${t}-primary-pipe-exact-source-layer-p source-layer))
          (setq unresolved (1+ unresolved)))))
    (setq index (1+ index)))
  (if (> unresolved 0)
    (p2dwg-raise (strcat "Known process piping remained on its PDF source layer: "
      (itoa unresolved) " entity(s). Final page save was blocked.")))
  (if (> mapped 0)
    (${t}-batch-log (strcat "PRIMARY_PIPE_CONTINUITY_VERIFIED|LAYER=" target
      "|ENTITIES=" (itoa mapped) "|TARGET_LINETYPE=CONTINUOUS"
      "|ENTITY_LINETYPE=BYLAYER|PDF_IMPORT_OVERRIDES=0|GEOMETRY=UNCHANGED"))
    (${t}-batch-log
      "PRIMARY_PIPE_CONTINUITY_NO_MATCH|RECOGNIZED_ENTITIES=0|GENERIC_SOURCE_REMAINS_FOR_REVIEW"))
  T
)

(defun ${t}-pdf-layer-sources (selection / index entity data name result)
  (setq index 0 result nil)
  (while (< index (sslength selection))
    (setq entity (ssname selection index)
          data (entget entity)
          name (if (assoc 8 data) (cdr (assoc 8 data)) ""))
    (if (and (${t}-pdf-source-layer-p name)
             (not (member (strcase name) (mapcar 'strcase result))))
      (setq result (cons name result)))
    (setq index (1+ index)))
  (reverse result)
)

(defun ${t}-make-imported-hatches-transparent (selection / index entity data updated changed)
  (setq index 0 changed 0)
  (while (< index (sslength selection))
    (setq entity (ssname selection index)
          data (entget entity))
    (if (= (strcase (if (assoc 0 data) (cdr (assoc 0 data)) "")) "HATCH")
      (progn
        ; PDFIMPORT may represent opaque masks as solid HATCHes. Keep the
        ; imported entity and its layer/color; change only its fill visibility.
        (setq updated (${t}-put-group 440 33554432 data))
        (if (not (entmod updated))
          (p2dwg-raise "Could not make a PDF-imported HATCH fill transparent."))
        (entupd entity)
        (setq changed (1+ changed))))
    (setq index (1+ index)))
  (${t}-batch-log
    (strcat "PDF_IMPORTED_HATCHES_TRANSPARENT|COUNT=" (itoa changed)))
  changed
)

(defun ${t}-normalize-pdf-import-layers (selection / sources source)
  (${t}-make-imported-hatches-transparent selection)
  (setq sources (${t}-pdf-layer-sources selection))
  (foreach source sources
    (${t}-batch-log
      (strcat "PDF_SOURCE_LAYER_PRESERVED|" source "|" source
        "|MODE=UNCHANGED_UNTIL_GEOMETRY_MATCH|LAYER_COLOR=UNCHANGED")))
  (${t}-batch-log
    (strcat "PDF_LAYER_NORMALIZATION_SKIPPED|COUNT=" (itoa (length sources))
      "|REASON=SOURCE_LAYER_IS_NOT_SYMBOL_IDENTITY"))
  (prompt
    (strcat "\\nPDF source layers and colors preserved: "
      (itoa (length sources))
      " PDF-prefixed layer(s); symbol mapping still requires a geometry match."))
  T
)
${h2(t)}
`}const Qy=25.4/72,v2=1e-6,E2=1e3,xn={width:841,height:594};function w2(t,r){if(!Number.isFinite(t.width)||!Number.isFinite(t.height)||t.width<1||t.height<1||t.width>1e5||t.height>1e5)return null;const s=t.width*Qy,o=t.height*Qy,l=xn.width/(t.width/72),p=xn.height/(t.height/72),g=Math.min(l,p);return!Number.isFinite(g)||g<v2||g>E2?null:{scaleFactor:g,method:"FIXED_SHEET_SIZE",pageWidthMm:s,pageHeightMm:o,targetWidthMm:xn.width,targetHeightMm:xn.height}}function x2(t,r){const s=(u,b=0,v=0)=>({valid:!1,reason:u,outputWidthMm:b,outputHeightMm:v});if(!Number.isFinite(r.scaleFactor)||r.scaleFactor<=0)return s("INVALID_SCALE_FACTOR");const o=t.width/72*r.scaleFactor,l=t.height/72*r.scaleFactor;if(!Number.isFinite(o)||!Number.isFinite(l)||o<=0||l<=0)return s("INVALID_SCALED_PAGE_EXTENTS",o,l);const p=xn.width,g=xn.height,f=.005;if(o>p*(1+f)||l>g*(1+f))return s("SCALED_PAGE_EXCEEDS_FIXED_SHEET",o,l);const m=Math.abs(o-p)/p<=f,y=Math.abs(l-g)/g<=f;return!m&&!y?s("SCALED_PAGE_DOES_NOT_REACH_SHEET_EDGE",o,l):r.targetWidthMm!==p||r.targetHeightMm!==g?s("PLAN_TARGET_DOES_NOT_MATCH_FIXED_SHEET",o,l):{valid:!0,reason:"FIXED_SHEET_FIT_VERIFIED",outputWidthMm:o,outputHeightMm:l}}const S2=["RAW","CANDIDATE","MATCHED","CONFIRMED","UNMATCHED","NEEDS_REVIEW"];function T2(t){return`
(defun ${t}-supported-geometry-type-p (entity-type)
  (member entity-type '("LINE" "ARC" "CIRCLE" "LWPOLYLINE" "POLYLINE" "ELLIPSE" "SPLINE"))
)

(defun ${t}-polyline-vertex-data (entity / vertex data result)
  (setq vertex (entnext entity) result nil)
  (while (and vertex (setq data (entget vertex))
              (/= (strcase (cdr (assoc 0 data))) "SEQEND"))
    (if (= (strcase (cdr (assoc 0 data))) "VERTEX")
      (setq result
        (append result
          (list
            (${t}-geometry-properties data)
          )
        )
      )
    )
    (setq vertex (entnext vertex))
  )
  result
)

(defun ${t}-source-selection-p (selection imported / index entity data valid)
  (setq index 0 valid T)
  (while (and valid (< index (sslength selection)))
    (setq entity (ssname selection index) data (entget entity))
    (if (or (null data) (not (ssmemb entity imported))
            (/= 0 (logand 4 (cdr (assoc 70 (tblsearch "LAYER" (cdr (assoc 8 data))))))))
      (setq valid nil))
    (setq index (1+ index)))
  valid)

(defun ${t}-geometry-value-p (value / valid component)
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

(defun ${t}-geometry-properties (data / result pair)
  (setq result nil)
  (foreach pair data
    (if (and
          (member (car pair) '(10 11 12 13 30 31 39 40 41 42 43 44 45 46 47 48 49
                               50 51 70 71 72 73 74 90 91 92 93 94 95 96 97 98 99
                               210 220 230))
          (${t}-geometry-value-p (cdr pair)))
      (setq result (append result (list pair))))
  )
  result
)

(defun ${t}-normalized-geometry (entity data bounds / entity-type properties)
  (setq entity-type (strcase (cdr (assoc 0 data))))
  (setq properties (${t}-geometry-properties data))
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
        (${t}-polyline-vertex-data entity)
        nil))
  )
)

(defun ${t}-geometry-span (bounds)
  (if bounds
    (max (- (nth 2 bounds) (nth 0 bounds))
         (- (nth 3 bounds) (nth 1 bounds)))
    0.0)
)

(defun ${t}-geometry-box-gap (left right / dx dy)
  (setq dx (max 0.0 (- (nth 0 right) (nth 2 left)) (- (nth 0 left) (nth 2 right))))
  (setq dy (max 0.0 (- (nth 1 right) (nth 3 left)) (- (nth 1 left) (nth 3 right))))
  (sqrt (+ (* dx dx) (* dy dy)))
)

(defun ${t}-record-carrier-p (record seed-span page-span / entity-type span)
  (setq entity-type (nth 2 record))
  (setq span (${t}-geometry-span (nth 3 record)))
  (and
    (member entity-type '("LINE" "LWPOLYLINE" "POLYLINE"))
    (> span (max (* seed-span 2.5) (* page-span 0.025)))
  )
)

(defun ${t}-union-record-bounds (records / record bounds result)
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

(defun ${t}-record-cloud-points (record / entity-type properties start-angle end-angle sweep steps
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

(defun ${t}-candidate-cloud-points (records / record points result valid)
  (setq result nil valid T)
  (foreach record records
    (setq points (${t}-record-cloud-points record))
    (if (or (null points) (< (length points) 2))
      (setq valid nil)
      (setq result (append result points))))
  (if (and valid (>= (length result) 2)) result nil)
)

(defun ${t}-normalize-cloud (points / sampled total index point center-x center-y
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

(defun ${t}-rotate-cloud (points degrees / radians cosine sine point result)
  (setq radians (* pi (/ degrees 180.0)) cosine (cos radians) sine (sin radians) result nil)
  (foreach point points
    (setq result
      (cons
        (list (- (* cosine (car point)) (* sine (cadr point)))
              (+ (* sine (car point)) (* cosine (cadr point))))
        result)))
  (reverse result)
)

(defun ${t}-nearest-mse (from to / point other best distance-value sum)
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

(defun ${t}-cloud-residual (source reference / degrees rotated residual best best-degrees
                                 fine-degree fine-end)
  (setq degrees 0 best nil best-degrees 0)
  (while (< degrees 360)
    (setq rotated (${t}-rotate-cloud reference degrees))
    (setq residual
      (sqrt
        (/ (+ (${t}-nearest-mse source rotated)
              (${t}-nearest-mse rotated source))
           2.0)))
    (if (or (null best) (< residual best))
      (setq best residual best-degrees degrees))
    (setq degrees (+ degrees 15)))
  (setq fine-degree (- best-degrees 8) fine-end (+ best-degrees 8))
  (while (<= fine-degree fine-end)
    (setq rotated (${t}-rotate-cloud reference fine-degree))
    (setq residual
      (sqrt
        (/ (+ (${t}-nearest-mse source rotated)
              (${t}-nearest-mse rotated source))
           2.0)))
    (if (or (null best) (< residual best))
      (setq best residual best-degrees fine-degree))
    (setq fine-degree (+ fine-degree 2)))
  (list best best-degrees)
)

(defun ${t}-candidate-classes (records / record type paths curves)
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

(defun ${t}-class-similarity (left right / left-path left-curve right-path right-curve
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

(defun ${t}-aspect-similarity (candidate-bounds block-aspect / width height ratio)
  (setq width (- (nth 2 candidate-bounds) (nth 0 candidate-bounds))
        height (- (nth 3 candidate-bounds) (nth 1 candidate-bounds)))
  (if (or (<= width 0.000001) (<= height 0.000001) (not (numberp block-aspect))
          (<= block-aspect 0.0))
    0.0
    (progn
      (setq ratio (max (/ width height) (/ height width)))
      (/ (min ratio block-aspect) (max ratio block-aspect))))
)

(defun ${t}-rank-auto-symbols (records bounds source-cloud /
                                    symbol block-cloud classes residual score aspect
                                    ranked symbol-classes block-aspect class-score)
  (setq ranked nil classes (${t}-candidate-classes records))
  (foreach symbol *p2dwg-approved-symbols*
    (setq block-cloud (nth 7 symbol)
          symbol-classes (nth 8 symbol)
          block-aspect (nth 9 symbol)
          aspect (${t}-aspect-similarity bounds block-aspect))
    (setq class-score
      (if symbol-classes
        (${t}-class-similarity classes
          (list (cdr (assoc "PATH" symbol-classes))
                (cdr (assoc "CURVE" symbol-classes))))
        0.0))
    (if (and (listp block-cloud) (>= (length block-cloud) 2)
             symbol-classes (numberp block-aspect)
             (>= aspect 0.90)
             (tblsearch "LAYER" (nth 3 symbol)))
      (progn
        (setq residual (${t}-cloud-residual source-cloud block-cloud))
        (setq score
          (+ (* 0.90 (exp (* -2.5 (car residual))))
             (* 0.04 class-score)
             (* 0.06 aspect)))
        (setq ranked
          (cons (list score (cadr residual) (car residual) symbol) ranked))))
  )
  (vl-sort ranked '(lambda (left right) (> (car left) (car right))))
)

(defun ${t}-oriented-bounds-size (bounds rotation-degrees / center-x center-y angle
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

(defun ${t}-approved-text-height-match (height / style expected)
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

(defun ${t}-fixed-text-height-count (/ count style)
  (setq count 0)
  (foreach style *p2dwg-approved-text-styles*
    (if (and (numberp (cadr style)) (> (cadr style) 0.000001))
      (setq count (1+ count))))
  count
)

(defun ${t}-validate-imported-text-heights (imported / index entity data entity-type height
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
                  matched-style (${t}-approved-text-height-match height))
            (if matched-style (setq matching-count (1+ matching-count))))))
    )
    (setq index (1+ index)))
  (list text-count matching-count)
)

(defun ${t}-validate-reference-sizes (imported / candidate records bounds source-cloud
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
          source-cloud (${t}-normalize-cloud (${t}-candidate-cloud-points records))
          source-selection (ssadd))
    (foreach record records
      (if (and (nth 0 record) (entget (nth 0 record)))
        (ssadd (nth 0 record) source-selection)))
    (setq source-layers
      (if (> (sslength source-selection) 0)
        (${t}-auto-selection-source-layers source-selection) nil))
    (setq ranked
      (if (and source-cloud bounds source-layers)
        (${t}-rank-auto-symbols records bounds source-cloud) nil))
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
                 (>= (${t}-aspect-similarity bounds (nth 9 symbol)) 0.90)
                 (>= score-gap 0.04))
          (progn
            (setq expected-width (if instrument-reference 12.0 6.0)
                  expected-height (if instrument-reference 12.0 3.0)
                  oriented (${t}-oriented-bounds-size bounds (cadr best))
                  width (max (car oriented) (cadr oriented))
                  height (min (car oriented) (cadr oriented))
                  width-error (/ (abs (- width expected-width)) expected-width)
                  height-error (/ (abs (- height expected-height)) expected-height)
                  error-percent (* 100.0 (max width-error height-error)))
            (${t}-batch-log
              (strcat "SCALE_REFERENCE_SIZE|CATEGORY=" category
                "|MEASURED_MM=" (rtos width 2 4) "x" (rtos height 2 4)
                "|EXPECTED_MM=" (rtos expected-width 2 4) "x" (rtos expected-height 2 4)
                "|ERROR_PERCENT=" (rtos error-percent 2 4)
                "|TOLERANCE_PERCENT=5.0"))
            (if (> error-percent 5.0)
              (progn
                (setq *p2dwg-scale-status* "FAILED")
                (${t}-batch-log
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
            (${t}-batch-log
              (strcat "SCALE_REFERENCE_CROSSCHECK_SKIPPED|CATEGORY=" category
                "|REASON=REFERENCE_MATCH_NOT_UNIQUE"
                "|SCORE=" (rtos (car best) 2 5)
                "|SCORE_GAP=" (rtos score-gap 2 5)))))
      )
    )
  )
  (setq text-results (${t}-validate-imported-text-heights imported)
        text-count (car text-results)
        text-matches (cadr text-results)
        fixed-text-count (${t}-fixed-text-height-count))
  (cond
    ((and (> text-count 0) (> fixed-text-count 0)
          (= text-matches 0))
      (setq *p2dwg-scale-status* "FAILED")
      (${t}-batch-log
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
      (${t}-batch-log
        (strcat "SCALE_TEXT_HEIGHT_CROSSCHECK|TEXT_ENTITIES=" (itoa text-count)
          "|MATCHED_APPROVED_HEIGHTS=" (itoa text-matches)
          "|TOLERANCE_PERCENT=5.0")))
    (T
      (${t}-batch-log
        (strcat "SCALE_TEXT_HEIGHT_CROSSCHECK_SKIPPED|TEXT_ENTITIES="
          (itoa text-count)
          "|REASON="
          (if (= fixed-text-count 0)
            "NO_APPROVED_TEXT_HEIGHT_STANDARDS"
            "NO_IMPORTED_TEXT")))))
  (if (= verified-references 0)
    (${t}-batch-log
      (strcat "SCALE_REFERENCE_VALIDATION_SKIPPED|" *p2dwg-source-alias* "|"
        (itoa *p2dwg-source-page*)
        "|REASON=NO_INDEPENDENT_REFERENCE_FOUND|TITLE_BLOCK_XREF_CHECK=PASS")))
  (${t}-batch-log
    (strcat "SCALE_REFERENCE_CROSSCHECK_SUMMARY|" *p2dwg-source-alias* "|"
      (itoa *p2dwg-source-page*) "|SHEET_PRIMARY=841x594|TITLE_BLOCK_XREF_VERIFIED=TRUE"
      "|VERIFIED=" (itoa checked) "|SKIPPED=" (itoa skipped)
      "|TEXT_ENTITIES=" (itoa text-count)
      "|APPROVED_TEXT_HEIGHT_MATCHES=" (itoa text-matches)
      "|TOLERANCE_PERCENT=5.0"))
  (setq *p2dwg-scale-status* "VERIFIED")
  (${t}-batch-log
    (strcat "SCALE_VERIFIED|" *p2dwg-source-alias* "|"
      (itoa *p2dwg-source-page*)
      "|METHOD=TITLE_BLOCK_XREF_FRAME_PRIMARY_WITH_OPTIONAL_REFERENCE_CHECKS"
      "|SHEET_PRIMARY=841x594"
      "|SYMBOL_REFERENCE_MATCHES=" (itoa checked)
      "|APPROVED_TEXT_HEIGHT_MATCHES=" (itoa text-matches)))
  T
)

(defun ${t}-handle-overlap-p (records used-handles)
  (vl-some
    '(lambda (record) (member (nth 1 record) used-handles))
    records)
)

(defun ${t}-auto-place-candidates (document imported / candidates candidate candidate-id records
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
          source-cloud (${t}-normalize-cloud (${t}-candidate-cloud-points records))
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
        (${t}-auto-selection-source-layers source-selection) nil))
    (setq source-layer
      (if source-layers source-layers nil))
    (setq ranked
      (if (and source-cloud bounds source-layer
               (not (${t}-handle-overlap-p records used-handles)))
        (${t}-rank-auto-symbols records bounds source-cloud) nil))
    (setq best (car ranked) second (cadr ranked))
    (setq score-gap (if (and best second) (- (car best) (car second)) 1.0))
    (if (and best
             (>= (car best) 0.90)
             (<= (nth 2 best) 0.04)
             (>= (${t}-aspect-similarity bounds (nth 9 (nth 3 best))) 0.90)
             (>= score-gap 0.04))
      (progn
        (setq symbol (nth 3 best)
              rotation (* pi (/ (cadr best) 180.0))
              center (${t}-bounds-center bounds)
              block-path (strcat *p2dwg-batch-directory* "\\\\" (nth 2 symbol))
              item (strcat "AUTO-" candidate-id)
              output-layer (nth 3 symbol))
        (if (and (findfile block-path) (> (sslength source-selection) 0))
          (setq block-reference
            (${t}-insert-approved-block document block-path center bounds rotation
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
                (${t}-archive-auto-matched-source
                  source-selection candidate-id (car symbol) block-reference
                  (nth 5 symbol) output-layer rotation))
            (progn
              (vl-catch-all-apply 'vla-Delete
                (list (vlax-ename->vla-object block-reference)))
              (setq block-reference nil)))
        )
        (if block-reference
          (progn
            (${t}-tag-page-entity block-reference)
            (${t}-tag-review-entity block-reference
              "CONFIRMED_GEOMETRY_BLOCK" item (car symbol) (cadr symbol))
            (${t}-record-mapping
              (ssadd block-reference) "CONFIRMED" item (nth 5 symbol))
            (setq used-handles (append used-handles (reverse handles)))
            (setq placed-count (1+ placed-count))
            (${t}-batch-log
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
            (${t}-batch-log
              (strcat "AUTO_BLOCK_NEEDS_REVIEW|candidate=" candidate-id
                "|reason=INSERT_OR_ARCHIVE_VALIDATION_FAILED|source=VISIBLE")))
        )
      )
      (progn
        (setq review-count (1+ review-count))
        (${t}-batch-log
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
                (rtos (${t}-aspect-similarity bounds (nth 9 (nth 3 best))) 2 5)
                "NONE")
            "|source=VISIBLE"))
      )
    )
  )
  (list placed-count review-count)
)

(defun ${t}-record-handles (records / result record)
  (setq result nil)
  (foreach record records (setq result (cons (nth 1 record) result)))
  (vl-sort result '<)
)

(defun ${t}-candidate-groups (records page-bounds log-handle /
                                    page-span page-width page-height seed seed-type
                                    seed-bounds seed-span radius compact closed-seed
                                    members stubs record signature signatures
                                    member-handles stub-handles group-bounds anchor
                                    type-counts type-name candidate-index candidate-id
                                    record-type)
  (if (not page-bounds)
    0
    (progn
      (setq page-span (${t}-geometry-span page-bounds))
      (setq page-width (- (nth 2 page-bounds) (nth 0 page-bounds)))
      (setq page-height (- (nth 3 page-bounds) (nth 1 page-bounds)))
      (setq signatures nil candidate-index 0)
      (foreach seed records
        (setq seed-type (nth 2 seed))
        (setq seed-bounds (nth 3 seed))
        (setq seed-span (${t}-geometry-span seed-bounds))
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
              (if (<= (${t}-geometry-box-gap seed-bounds (nth 3 record)) radius)
                (if (${t}-record-carrier-p record seed-span page-span)
                  (setq stubs (cons record stubs))
                  (setq members (cons record members))
                )
              )
            )
            (setq member-handles (${t}-record-handles members))
            (setq stub-handles (${t}-record-handles stubs))
            (setq signature (vl-princ-to-string member-handles))
            (setq group-bounds (${t}-union-record-bounds members))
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

(defun ${t}-review-approved-blocks (imported / handle index entity data entity-type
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
  (${t}-batch-log
    (strcat "WHOLE_PAGE_GEOMETRY_SCAN_STARTED|" *p2dwg-source-alias* "|"
      (itoa *p2dwg-source-page*) "|ENTITIES=" (itoa (sslength active-imported))
      "|AUTO_MATCH=GEOMETRY_TOPOLOGY"))
  (if (not *p2dwg-geometry-scan-path*)
    (p2dwg-raise "Geometry scan output path is unavailable; page not saved."))
  (${t}-record-mapping active-imported "NEEDS_REVIEW" "AUTO-GEOMETRY-MATCH" nil)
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
  (setq page-bounds (${t}-selection-bounds active-imported))
  (while (< index (sslength active-imported))
    (setq entity (ssname active-imported index))
    (setq data (entget entity))
    (setq handle (cdr (assoc 5 data)))
    (setq entity-type (cdr (assoc 0 data)))
    (if (or (null handle) (null entity-type))
      (progn
        (close log-handle)
        (p2dwg-raise "An imported entity has no stable handle/type; page not saved.")))
    (setq bounds (${t}-selection-bounds (ssadd entity)))
    (setq properties (${t}-geometry-properties data))
    (setq descriptor (${t}-normalized-geometry entity data bounds))
    (if (and bounds (${t}-supported-geometry-type-p entity-type))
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
    (${t}-candidate-groups (reverse geometry-records) page-bounds log-handle))
  (close log-handle)
  (${t}-write-text-snapshot active-imported)
  (${t}-validate-reference-sizes active-imported)
  (setq document (vla-get-ActiveDocument (vlax-get-acad-object)))
  (setq placement-result
    (${t}-auto-place-candidates document active-imported))
  (setq auto-placed (car placement-result) auto-review (cadr placement-result))
  (prompt
    (strcat
      "\\nAutomatic geometry review: " (itoa auto-placed)
      " high-confidence approved Block Reference(s) confirmed; "
      (itoa auto-review)
      " ambiguous or unmatched candidate(s) remain visible for review."))
  (${t}-batch-log
    (strcat "WHOLE_PAGE_GEOMETRY_SCAN_COMPLETED|" *p2dwg-source-alias* "|"
      (itoa *p2dwg-source-page*) "|STATUS=CANDIDATES_REVIEW_REQUIRED|CANDIDATES="
      (itoa candidate-count) "|AUTO_MATCH=GEOMETRY_TOPOLOGY|AUTO_PLACED="
      (itoa auto-placed) "|NEEDS_REVIEW=" (itoa auto-review)))
  T)
`}function A2(t){return`
(defun ${t}-choose-text-record (/ options index entry choice)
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

(defun ${t}-review-one-text-worker (source style target-layer record role / final object candidate)
  (setq final nil *p2dwg-new-final-text* nil)
  (if (and (= role "Tag")
      (or (/= (${t}-text-content source) (nth 1 record))
          (${t}-duplicate-tag-p (${t}-text-content source) nil)))
    (p2dwg-raise "Tag does not match EDE or conflicts with an existing final tag."))
  (setq object (vla-Copy (vlax-ename->vla-object source))
    final (vlax-vla-object->ename object) *p2dwg-new-final-text* final)
  (${t}-tag-page-entity final)
  (setq candidate (strcat *p2dwg-source-alias* "#" (itoa *p2dwg-source-page*)
    ":" (cdr (assoc 5 (entget source)))))
  (if (not (and
      (${t}-font-text final style target-layer)
      (equal (${t}-text-geometry source) (${t}-text-geometry final) 0.00000001)
      (${t}-archive-text source final (car record) "LOOSE_TEXT" role candidate)))
    (p2dwg-raise "Loose text validation failed; original source remains visible."))
  (setq *p2dwg-new-final-text* nil)
  T)

(defun ${t}-review-one-text (source style target-layer record role / result)
  (setq *p2dwg-new-final-text* nil)
  (setq result (vl-catch-all-apply '${t}-review-one-text-worker
    (list source style target-layer record role)))
  (if (or (vl-catch-all-error-p result) (not result))
    (progn
      (if (and *p2dwg-new-final-text* (entget *p2dwg-new-final-text*))
        (entdel *p2dwg-new-final-text*))
      (setq *p2dwg-new-final-text* nil)
      (${t}-batch-log (strcat "NEEDS_REVIEW|LOOSE_TEXT|" (car record)))
      nil)
    T))

(defun ${t}-review-text (imported / style selection index entity role answer record target-layer count)
  (setq style (${t}-arial-style) target-layer *p2dwg-approved-text-layer-name* count 0)
  (if (or (null style) (null target-layer))
    (progn
      (${t}-batch-log "NEEDS_REVIEW|ARIAL_NARROW_TEXT_STYLE_OR_LAYER_UNRESOLVED|PDF_TEXT_REMAINS_VISIBLE")
      (prompt "\\nNEEDS_REVIEW: the approved Arial Narrow style and general text layer must both be resolved. No manual layer choice or guessed default was used."))
    (progn
      (${t}-prepare-source-layer-review)
      (prompt "\\nLoose PDF TEXT/MTEXT: select ONE text item to classify and confirm; Enter finishes.")
      (setq selection (ssget))
      (while selection
        (if (and (= (sslength selection) 1) (${t}-source-selection-p selection imported)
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
                 (setq record (${t}-choose-text-record))
                (if (and record target-layer)
                  (if (${t}-review-one-text entity style target-layer record role) (setq count (1+ count)))))))
          (prompt "\\nSelect one live imported TEXT/MTEXT item, not a title block, archive or geometry."))
        (${t}-prepare-source-layer-review)
        (prompt "\\nSelect another loose PDF text item, or Enter to finish:")
        (setq selection (ssget)))
      (${t}-batch-log
        (strcat "TEXT_FINALIZED|COUNT=" (itoa count)
          "|STYLE=" style "|LAYER=" target-layer "|HEIGHT=PRESERVED"))))
  T)
`}function D2(t){return`
(defun ${t}-text-content (entity / data value pair)
  (setq data (entget entity) value "")
  (foreach pair data (if (= (car pair) 3) (setq value (strcat value (cdr pair)))))
  (strcat value (if (assoc 1 data) (cdr (assoc 1 data)) "")))

(defun ${t}-text-geometry (entity / data)
  (setq data (entget entity))
  (vl-remove-if-not '(lambda (pair)
    (member (car pair) '(0 2 10 11 40 41 44 45 46 50 51 70 71 72 73 74 210))) data))

(defun ${t}-text-state (entity)
  (list (mapcar '(lambda (pair) (list (car pair) (cdr pair))) (${t}-text-geometry entity))
    (${t}-text-content entity)
    (cdr (assoc 7 (entget entity))) (cdr (assoc 8 (entget entity)))))

(defun ${t}-serialize-text-state (value / output entry)
  ; The default printed REAL representation can round validation coordinates.
  (cond
    ((numberp value) (rtos value 2 16))
    ((null value) "nil")
    ((listp value)
      (setq output "(")
      (foreach entry value (setq output (strcat output (${t}-serialize-text-state entry) " ")))
      (strcat output ")"))
    (T (vl-prin1-to-string value))))

(defun ${t}-app-data (entity app / entry)
  (setq entry (assoc -3 (entget entity (list app))))
  (if entry (cadr entry) nil))

(defun ${t}-put-app (entity app payload)
  (and (or (tblsearch "APPID" app) (regapp app))
    (entmod (append (entget entity) (list (list -3 (cons app payload)))))
    (entupd entity) T))

(defun ${t}-text-restore (entity snapshot / app)
  (foreach app '("PIDTEXTLINK" "PIDATTRRULE" "PIDTEXTREOPEN" "PIDTEXTASSOC")
    (if (tblsearch "APPID" app)
      (entmod (append (entget entity) (list (list -3 (list app)))))))
  (and (entmod snapshot) (entupd entity) T))

(defun ${t}-list-tail (value count)
  (repeat count (setq value (cdr value)))
  value)

(defun ${t}-text-chunks (value / result)
  ; <=60 Unicode characters also fits DXF's 255-byte XData string limit.
  (setq result nil)
  (while (> (strlen value) 60)
    (setq result (append result (list (cons 1000 (substr value 1 60))))
      value (substr value 61)))
  (append result (list (cons 1000 value))))

(defun ${t}-font-only-content (value / index output char next end font-end options)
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

(defun ${t}-arial-style-worker (/ styles style entry approved typeface bold italic charset pitch setFontResult)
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

(defun ${t}-arial-style (/ result)
  (setq *p2dwg-failure-message* nil)
  (setq result (vl-catch-all-apply '${t}-arial-style-worker nil))
  (if (vl-catch-all-error-p result)
    (progn
      (setq result (if (and *p2dwg-failure-message* (/= *p2dwg-failure-message* ""))
        *p2dwg-failure-message* (vl-catch-all-error-message result)))
      (${t}-batch-log (strcat "NEEDS_REVIEW|ARIAL_NARROW_TEXT_STYLE|" result))
      (prompt (strcat "\\n" result)) nil)
    result))

(defun ${t}-font-text-worker (entity style target-layer / before data content parts kind object rich)
  (setq before (${t}-text-geometry entity) data (entget entity)
    kind (cdr (assoc 0 data)))
  (if (not (member kind '("TEXT" "MTEXT" "ATTRIB")))
    (p2dwg-raise "Only editable text and existing attribute references can be standardized."))
  (setq object (vlax-ename->vla-object entity))
  (if (and (= kind "ATTRIB") (vlax-property-available-p object 'MTextAttribute)
           (= (vla-get-MTextAttribute object) :vlax-true))
    (p2dwg-raise "Multiline block attribute requires instance-safe formatting review; no shared definition was changed."))
  (if target-layer
    (setq data (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data)))
  (setq data (${t}-put-group 7 style data))
  (if target-layer
    (setq data (${t}-put-group 8 target-layer data)
      data (${t}-put-group 62 256 data)
      data (${t}-put-group 6 "BYLAYER" data)
      data (${t}-put-group 370 -1 data)))
  (if (= kind "MTEXT")
    (progn
      (setq content (${t}-font-only-content (${t}-text-content entity)) parts nil)
      (while (> (strlen content) 250)
        (setq parts (append parts (list (cons 3 (substr content 1 250)))) content (substr content 251)))
      (setq data (vl-remove-if '(lambda (pair) (member (car pair) '(1 3))) data)
        data (append data parts (list (cons 1 content))))))
  (if (not (and (entmod data) (entupd entity)
                (equal before (${t}-text-geometry entity) 0.00000001)
                (= (cdr (assoc 7 (entget entity))) style)
                (or (null target-layer)
                    (and (= (strcase (cdr (assoc 8 (entget entity)))) (strcase target-layer))
                         (= (cdr (assoc 62 (entget entity))) 256)
                         (= (strcase (cdr (assoc 6 (entget entity)))) "BYLAYER")
                         (= (cdr (assoc 370 (entget entity))) -1)))))
    (p2dwg-raise "Text geometry changed during font assignment. Original text will be restored."))
  T)

(defun ${t}-font-text (entity style target-layer / snapshot result)
  (setq snapshot (entget entity '("*")))
  (setq result (vl-catch-all-apply '${t}-font-text-worker (list entity style target-layer)))
  (if (or (vl-catch-all-error-p result) (not result))
    (progn
      (if (not (and (entmod snapshot) (entupd entity)))
        (p2dwg-raise "Text formatting rollback failed. No final page was saved."))
      (${t}-batch-log "NEEDS_REVIEW|TEXT_FONT_OR_GEOMETRY")
      nil)
    T))

(defun ${t}-narrow-font-p (font)
  (member (strcase (vl-filename-base font)) '("ARIALN" "ARIALNARROW")))

(defun ${t}-fixed-narrow-style-for-text (entity / height candidates candidate)
  (setq height (cdr (assoc 40 (entget entity))) candidates nil)
  (foreach candidate *p2dwg-approved-text-styles*
    (if (and (${t}-narrow-font-p (nth 4 candidate))
             (numberp height) (> (nth 1 candidate) 0.000001)
             (equal height (nth 1 candidate) 0.000001))
      (setq candidates (cons (car candidate) candidates))))
  ; Never guess a text role or snap its height. One exact approved height/style
  ; is usable; conflicting styles and other heights remain explicit review.
  (if (= (length candidates) 1) (car candidates) nil))

(defun ${t}-verify-narrow-style (name / approved style entry typeface bold italic charset pitch result)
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

(defun ${t}-standardize-imported-text (selection finalize / index entity kind snapshots style selected-style fixed-style verified-styles height-matched height-review failed rollback-failed count entry target-layer)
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
      (setq style (${t}-arial-style))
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
                 (null (${t}-app-data (car entry) "PIDTEXTLINK")))
          (progn
            (setq fixed-style (${t}-fixed-narrow-style-for-text (car entry)))
            (if fixed-style
              (progn
                (if (not (member fixed-style verified-styles))
                  (progn (${t}-verify-narrow-style fixed-style)
                    (setq verified-styles (cons fixed-style verified-styles))))
                (setq selected-style fixed-style height-matched (1+ height-matched)))
              (setq height-review (1+ height-review)))))
        (if (${t}-font-text (car entry) selected-style target-layer)
          (setq count (1+ count))
          (setq failed (car entry))))
      (if failed
        (progn
          (foreach entry snapshots
            (if (not (${t}-text-restore (car entry) (cdr entry)))
              (setq rollback-failed T)))
          (if rollback-failed
            (p2dwg-raise "Arial Narrow batch rollback failed; the page was not saved."))
          (${t}-batch-log
            (strcat "FAILED: Arial Narrow text standardization rolled back|handle="
              (cdr (assoc 5 (entget failed)))))
          (p2dwg-raise "At least one imported text item could not be safely standardized; no page was saved."))
        (progn
          (if (and finalize (null *p2dwg-approved-text-layer-name*))
            (${t}-batch-log "NEEDS_REVIEW|LEGENDS_TEXT_LAYER_MISSING|PDF_TEXT_LAYERS_PRESERVED"))
          (${t}-batch-log
            (strcat "TEXT_STANDARDIZED|COUNT=" (itoa count)
              "|STYLE=" style "|FONT=Arial Narrow|"
              (if finalize
                (if *p2dwg-approved-text-layer-name*
                  (strcat "FINAL_LAYER=" *p2dwg-approved-text-layer-name* "|COLOR=BYLAYER|LINETYPE=BYLAYER|LINEWEIGHT=BYLAYER")
                  "FINAL_LAYER=UNRESOLVED|PDF_TEXT_LAYERS_PRESERVED")
                "SOURCE_LAYERS=PRESERVED")
              "|HEIGHT_POSITION_ROTATION=PRESERVED"))
          (if finalize
            (${t}-batch-log (strcat "LEGENDS_TEXT_HEIGHT_STYLES|EXACT_MATCHED=" (itoa height-matched)
              "|VARIABLE_HEIGHT_REVIEW=" (itoa height-review)
              "|HEIGHT_SNAPPING=DISABLED|LINKED_TEXT_AND_ATTRIBUTES=INSTANCE_SAFE"))))))
    (${t}-batch-log
      (strcat "TEXT_STANDARDIZED|COUNT=0|STYLE="
        (if *p2dwg-approved-text-style-name* *p2dwg-approved-text-style-name* "UNRESOLVED")
        "|FONT=Arial Narrow")))
  count)

(defun ${t}-text-link (entity stable-id role source-layer target approved-id field source-handle candidate / value)
  (setq value (${t}-serialize-text-state (${t}-text-state target)))
  (${t}-put-app entity "PIDTEXTLINK"
    (append
      (list (cons 1000 stable-id) (cons 1000 role) (cons 1000 source-layer)
        (cons 1000 "PDF_DONE_TEXT") (cons 1005 (cdr (assoc 5 (entget target))))
        (cons 1000 approved-id) (cons 1000 field) (cons 1000 "PASS")
        (cons 1005 source-handle) (cons 1000 candidate))
      (${t}-text-chunks value))))

(defun ${t}-write-text-log (stable-id source target approved-id field candidate / stream)
  (setq stream (open (strcat *p2dwg-batch-directory* "/AUTOCAD_TEXT_MAP.log") "a"))
  (if stream
    (progn
      (write-line (vl-prin1-to-string
        (list "TEXT_LINK_V1" stable-id candidate (cdr (assoc 5 (entget source)))
          (cdr (assoc 5 (entget target))) approved-id field
          (${t}-text-content target) "PASS" "PENDING_REOPEN")) stream)
      (close stream) T)
    nil))

(defun ${t}-archive-text-worker (source target stable-id approved-id field candidate / source-layer handle)
  (setq source-layer (cdr (assoc 8 (entget source))) handle (cdr (assoc 5 (entget source))))
  (if (or (not (wcmatch (strcase source-layer) "PDF_*"))
          (wcmatch (strcase source-layer) "PDF_DONE_*")
          (not (member (cdr (assoc 0 (entget source))) '("TEXT" "MTEXT")))
          (not (member (cdr (assoc 0 (entget target))) '("TEXT" "MTEXT" "ATTRIB")))
          (/= (cdr (assoc 7 (entget target))) *p2dwg-approved-text-style-name*))
    (p2dwg-raise "Unvalidated/non-PDF text cannot be archived."))
  (if (not (and
      (${t}-set-layer-state source-layer T nil)
      (${t}-ensure-archive-layer source-layer "PDF_DONE_TEXT")
      (${t}-set-layer-state "PDF_DONE_TEXT" T nil)
      (${t}-text-link target stable-id
        (if (= (cdr (assoc 0 (entget target))) "ATTRIB") "ATTRIBUTE" "FINAL_TEXT")
        source-layer target approved-id field handle candidate)
      (${t}-text-link source stable-id "SOURCE_TEXT" source-layer target approved-id field handle candidate)
      (entmod (${t}-put-group 8 "PDF_DONE_TEXT" (entget source)))
      (entupd source)
      (${t}-set-layer-state source-layer T T)
      (${t}-set-layer-state "PDF_DONE_TEXT" nil T)
      (${t}-write-text-log stable-id source target approved-id field candidate)))
    (p2dwg-raise "Text archive/link/log validation failed. Source will be restored."))
  (setq *p2dwg-archive-created-doc* (vla-get-ActiveDocument (vlax-get-acad-object)))
  T)

(defun ${t}-archive-text (source target stable-id approved-id field candidate / source-data target-data layer-data archive-data result source-layer)
  (setq source-data (entget source '("*")) target-data (entget target '("*"))
    source-layer (cdr (assoc 8 source-data))
    layer-data (entget (tblobjname "LAYER" source-layer))
    archive-data (if (tblsearch "LAYER" "PDF_DONE_TEXT")
      (entget (tblobjname "LAYER" "PDF_DONE_TEXT")) nil))
  (setq result (vl-catch-all-apply '${t}-archive-text-worker
    (list source target stable-id approved-id field candidate)))
  (if (or (vl-catch-all-error-p result) (null result))
    (progn
      (${t}-set-layer-state source-layer T nil)
      (if (tblsearch "LAYER" "PDF_DONE_TEXT") (${t}-set-layer-state "PDF_DONE_TEXT" T nil))
      (if (not (and (${t}-text-restore source source-data) (${t}-text-restore target target-data)
                    (entmod layer-data)))
        (p2dwg-raise "Text archive rollback failed; source/archive left visible and this page was not saved."))
      (if archive-data (entmod archive-data)
        (if (and (tblobjname "LAYER" "PDF_DONE_TEXT") (null (ssget "_X" '((8 . "PDF_DONE_TEXT")))))
          (vl-catch-all-apply 'vla-delete (list (vlax-ename->vla-object (tblobjname "LAYER" "PDF_DONE_TEXT"))))))
      (${t}-batch-log (strcat "NEEDS_REVIEW|TEXT_ARCHIVE_ROLLBACK|" stable-id))
      nil)
    T))

(defun ${t}-text-target-valid-p (source / payload target serialized pair expected state target-payload owner parent definition exists rule tag-value original-state target-state)
  (setq payload (${t}-app-data source "PIDTEXTLINK"))
  (if (and payload (= (cdr (nth 2 payload)) "SOURCE_TEXT"))
    (progn
      (setq target (handent (cdr (nth 5 payload))) serialized "")
      (foreach pair (${t}-list-tail payload 11) (setq serialized (strcat serialized (cdr pair))))
      (setq expected (vl-catch-all-apply 'read (list serialized)))
      (setq state (tblsearch "LAYER" "PDF_DONE_TEXT"))
      (setq original-state (tblsearch "LAYER" (cdr (nth 3 payload)))
        target-state (if target (tblsearch "LAYER" (cdr (assoc 8 (entget target)))) nil))
      (setq target-payload (if target (${t}-app-data target "PIDTEXTLINK") nil) exists T)
      (if (and target (= (cdr (assoc 0 (entget target))) "ATTRIB"))
        (progn
          (setq owner (cdr (assoc 330 (entget target))) exists nil)
          (if (and owner (= (cdr (assoc 0 (entget owner))) "INSERT"))
            (progn
              (setq parent (${t}-link-payload owner))
              (foreach definition (${t}-attribute-definitions owner)
                (if (and parent (= (cdr (nth 1 parent)) (cdr (nth 1 payload)))
                         (= (cdr (nth 6 parent)) (cdr (nth 6 payload)))
                         (= (strcase (cdr (assoc 2 definition))) (strcase (cdr (nth 7 payload)))))
                  (setq exists T)))))))
      (setq rule (if target (${t}-app-data target "PIDATTRRULE") nil))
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
        (not (and tag-value (${t}-duplicate-tag-p (${t}-text-content target)
          (if owner owner target))))
        (= (cdr (assoc 8 (entget source))) "PDF_DONE_TEXT")
        (= (cdr (assoc 7 (entget target))) *p2dwg-approved-text-style-name*)
        (not (vl-catch-all-error-p expected))
        (equal expected (${t}-text-state target) 0.00000001)))
    nil))

(defun ${t}-rollback-text-links (stable-id remove-generated / entity payload source-layer sources finals targets data ok owner summary)
  (setq entity (entnext) sources nil finals nil targets nil ok T)
  (while entity
    (setq payload (${t}-app-data entity "PIDTEXTLINK"))
    (if (and payload (= (cdr (nth 1 payload)) stable-id) (= (cdr (nth 8 payload)) "PASS"))
      (cond
        ((= (cdr (nth 2 payload)) "SOURCE_TEXT") (setq sources (cons entity sources)))
        ((= (cdr (nth 2 payload)) "FINAL_TEXT") (setq finals (cons entity finals)))
        ((= (cdr (nth 2 payload)) "ATTRIBUTE") (setq targets (cons entity targets)))))
    (setq entity (entnext entity)))
  (if sources
    (progn
      (${t}-set-layer-state "PDF_DONE_TEXT" T nil)
      (foreach entity sources
        (setq payload (${t}-app-data entity "PIDTEXTLINK") source-layer (cdr (nth 3 payload)))
        (${t}-set-layer-state source-layer T nil)
        (if (not (and (entmod (${t}-put-group 8 source-layer (entget entity)))
          (${t}-put-app entity "PIDTEXTLINK"
            (subst '(1000 . "ROLLED_BACK") (nth 8 payload) (cdr payload)))))
          (setq ok nil))
        (entupd entity)
        (${t}-set-layer-state source-layer T T))
      (if (not ok) (p2dwg-raise "Text rollback incomplete; source layers remain visible."))
      (foreach entity (append finals targets)
        (if (and remove-generated (member entity finals))
          (entdel entity)
          (progn
            (setq payload (${t}-app-data entity "PIDTEXTLINK"))
            (${t}-put-app entity "PIDTEXTLINK"
              (subst '(1000 . "NEEDS_REVIEW") (nth 8 payload) (cdr payload)))
            (if (member entity targets)
              (progn
                (setq owner (cdr (assoc 330 (entget entity)))
                  summary (if owner (${t}-app-data owner "PIDATTRSTATUS") nil))
                (if summary
                  (${t}-put-app owner "PIDATTRSTATUS"
                    (subst '(1000 . "NEEDS_REVIEW") (nth 4 summary) (cdr summary)))))))))
      (${t}-set-layer-state "PDF_DONE_TEXT" nil T)
      (${t}-batch-log (strcat "TEXT_ROLLBACK|" stable-id)) T)
    nil))

(defun ${t}-validate-text-reopen (/ entity payload ids stable-id failed result style)
  (setq entity (entnext) ids nil failed 0 style (${t}-arial-style))
  (while entity
    (setq payload (${t}-app-data entity "PIDTEXTLINK"))
    (if (and payload (= (cdr (nth 2 payload)) "SOURCE_TEXT")
             (= (cdr (nth 8 payload)) "PASS"))
      (progn
        (setq stable-id (cdr (nth 1 payload)))
        (setq result (vl-catch-all-apply '${t}-text-target-valid-p (list entity)))
        (if (or (null style) (vl-catch-all-error-p result) (not result))
          (if (not (member stable-id ids)) (setq ids (cons stable-id ids)))
          (progn
            (${t}-put-app (handent (cdr (nth 5 payload))) "PIDTEXTREOPEN"
              (list (cons 1000 stable-id) '(1000 . "REOPEN_PASS")))
            (${t}-batch-log (strcat "TEXT_REOPEN_PASS|" stable-id))))))
    (setq entity (entnext entity)))
  (foreach stable-id ids
    (${t}-rollback-text-links stable-id nil)
    (${t}-batch-log (strcat "NEEDS_REVIEW|TEXT_REOPEN_FAILED|" stable-id))
    (setq failed (1+ failed)))
  (prompt (strcat "\\nText reopen validation: " (itoa failed) " StableID(s) need review."))
  (= failed 0))
`}function N2(t){return`
(defun ${t}-json-escape (value / index char output)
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

(defun ${t}-json-number (value)
  (vl-string-translate "," "." (rtos value 2 16)))

(defun ${t}-text-snapshot-record (entity / data bounds point object rotation height)
  (setq data (entget entity)
    bounds (${t}-selection-bounds (ssadd entity))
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
      "{\\"type\\":\\"" (${t}-json-escape (cdr (assoc 0 data))) "\\","
      "\\"value\\":\\"" (${t}-json-escape (${t}-text-content entity)) "\\","
      "\\"position\\":[" (${t}-json-number (car point)) ","
        (${t}-json-number (cadr point)) ","
        (${t}-json-number (if (caddr point) (caddr point) 0.0)) "],"
      "\\"bbox\\":[" (${t}-json-number (nth 0 bounds)) ","
        (${t}-json-number (nth 1 bounds)) ","
        (${t}-json-number (nth 2 bounds)) ","
        (${t}-json-number (nth 3 bounds)) "],"
      "\\"rotation\\":" (${t}-json-number rotation) ","
      "\\"height\\":" (${t}-json-number height) ","
      "\\"layer\\":\\"" (${t}-json-escape (cdr (assoc 8 data))) "\\","
      "\\"handle\\":\\"" (${t}-json-escape (cdr (assoc 5 data))) "\\","
      "\\"pageNumber\\":" (itoa *p2dwg-source-page*) ","
      "\\"jobId\\":\\"" (${t}-json-escape *p2dwg-job-id*) "\\","
      "\\"sourceId\\":\\"" (${t}-json-escape *p2dwg-source-id*) "\\","
      "\\"sourceFile\\":\\"" (${t}-json-escape *p2dwg-source-alias*) "\\"}"
    )
    nil))

(defun ${t}-write-text-snapshot (imported / path stream index entity data layer record count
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
                 (${t}-pdf-source-layer-p layer))
          (progn
            (setq source-count (1+ source-count))
            (setq record (${t}-text-snapshot-record entity))
            (if record
              (progn
                (if (not first) (write-line "," stream))
                (write-line record stream)
                (setq first nil count (1+ count)))))
        )
        (setq index (1+ index)))
      (write-line "]}" stream)
      (close stream)
      (${t}-batch-log
        (strcat "TEXT_SNAPSHOT_WRITTEN|PATH=" path
          "|SOURCE_TEXT=" (itoa source-count) "|RECORDS=" (itoa count)))
      (if (< count source-count)
        (${t}-batch-log
          (strcat "TEXT_SNAPSHOT_WARNING|SOURCE_" (p2dwg-pad-page *p2dwg-source-page*)
            "|SOURCE_TEXT=" (itoa source-count) "|RECORDS=" (itoa count)
            "|REASON=INCOMPLETE_TEXT_RECORDS")))
      (prompt (strcat "\\nLocal PDF text snapshot written: " path))
      T)
    (progn
      (${t}-batch-log
        (strcat "TEXT_SNAPSHOT_SKIPPED|SOURCE_" (p2dwg-pad-page *p2dwg-source-page*)
          "|PATH="
          (if path path "UNAVAILABLE")
          "|REASON=" (if (and path (findfile path)) "EXISTS" "OPEN_FAILED")))
      (${t}-batch-log
        (strcat "TEXT_SNAPSHOT_WARNING|SOURCE_"
          (p2dwg-pad-page *p2dwg-source-page*) "|REASON=SNAPSHOT_FILE_UNAVAILABLE"))
      nil))
)
`}function C2(t){return`
(defun ${t}-geometry-only-selection (selection / result index entity)
  (setq result (ssadd) index 0)
  (repeat (sslength selection)
    (setq entity (ssname selection index))
    (if (not (member (cdr (assoc 0 (entget entity))) '("TEXT" "MTEXT" "ATTRIB" "ATTDEF")))
      (ssadd entity result))
    (setq index (1+ index)))
  result)

(defun ${t}-attribute-definitions (reference / definition entity data definitions)
  (setq definition (tblobjname "BLOCK" (cdr (assoc 2 (entget reference))))
    definitions nil entity (if definition (entnext definition) nil))
  (while (and entity (/= (cdr (assoc 0 (setq data (entget entity)))) "ENDBLK"))
    (if (= (cdr (assoc 0 data)) "ATTDEF") (setq definitions (cons data definitions)))
    (setq entity (entnext entity)))
  ; Wrapper/nested definitions are deliberately not edited globally.
  definitions)

(defun ${t}-reference-attributes (reference / object result)
  (setq object (vlax-ename->vla-object reference))
  (setq result (vl-catch-all-apply 'vla-GetAttributes (list object)))
  (if (vl-catch-all-error-p result) nil
    (progn
      (setq result (vl-catch-all-apply 'vlax-safearray->list (list (vlax-variant-value result))))
      (if (vl-catch-all-error-p result) nil result))))

(defun ${t}-text-in-zone-p (entity bounds zone / point x y width height)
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

(defun ${t}-text-source-linked-p (entity)
  (if (${t}-app-data entity "PIDTEXTASSOC") T nil))

(defun ${t}-source-layer-p (entity / layer)
  (setq layer (cdr (assoc 8 (entget entity))))
  (and layer (wcmatch (strcase layer) "PDF_*")
    (not (wcmatch (strcase layer) "PDF_DONE_*"))))

(defun ${t}-tag-prefix-valid-p (value / index valid)
  (setq index 1 valid (> (strlen value) 0))
  (while (and valid (<= index (strlen value)))
    (if (null (vl-string-search (strcase (substr value index 1)) "ABCDEFGHIJKLMNOPQRSTUVWXYZ"))
      (setq valid nil))
    (setq index (1+ index)))
  valid)

(defun ${t}-tag-number-valid-p (value / index digits valid char)
  (setq index 1 digits 0 valid (> (strlen value) 0))
  (while (and valid (<= index (strlen value)))
    (setq char (strcase (substr value index 1)))
    (if (vl-string-search char "0123456789")
      (setq digits (1+ digits))
      (if (or (/= index (strlen value)) (null (vl-string-search char "ABCDEFGHIJKLMNOPQRSTUVWXYZ")))
        (setq valid nil)))
    (setq index (1+ index)))
  (and valid (<= 2 digits) (<= digits 5)))

(defun ${t}-instrument-tag-pair-position-p (function-entity number-entity bounds /
                                             function-bounds number-bounds function-center
                                             number-center function-height number-height tolerance)
  (setq function-bounds (${t}-selection-bounds (ssadd function-entity))
    number-bounds (${t}-selection-bounds (ssadd number-entity))
    function-height (if (assoc 40 (entget function-entity)) (cdr (assoc 40 (entget function-entity))) 0.0)
    number-height (if (assoc 40 (entget number-entity)) (cdr (assoc 40 (entget number-entity))) 0.0)
    tolerance (* 3.2 (max 0.01 function-height number-height)))
  (if (and function-bounds number-bounds
           (${t}-text-in-zone-p function-entity bounds "inside")
           (${t}-text-in-zone-p number-entity bounds "inside"))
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

(defun ${t}-instrument-tag-source-pair (imported bounds value / dash prefix sequence index
                                      entity text functions numbers function-entity number-entity
                                      pairs layer)
  (setq dash (vl-string-search "-" (strcase value)) pairs nil)
  (if dash
    (progn
      (setq prefix (substr (strcase value) 1 dash)
        sequence (substr (strcase value) (+ dash 2)))
      (if (and (${t}-tag-prefix-valid-p prefix) (${t}-tag-number-valid-p sequence)
               (member prefix '("AI" "DI" "FI" "FIC" "FIT" "FQI" "LI" "LIC" "LS" "LSH"
                 "LSL" "PI" "PIC" "PDI" "PSH" "PSL" "TI" "TIC" "TSH" "TSL" "TT"
                 "PT" "FT" "LT" "FC" "PC" "TC" "LC" "AT" "AIT" "XV" "ZSO" "ZSC")))
        (progn
          (setq index 0 functions nil numbers nil)
          (repeat (sslength imported)
            (setq entity (ssname imported index) text (strcase (vl-string-trim " " (${t}-text-content entity)))
              layer (cdr (assoc 8 (entget entity))))
            (if (and (member (cdr (assoc 0 (entget entity))) '("TEXT" "MTEXT"))
                     (wcmatch (strcase layer) "PDF_*")
                     (not (wcmatch (strcase layer) "PDF_DONE_*"))
                     (not (${t}-text-source-linked-p entity)))
              (cond
                ((= text prefix) (setq functions (cons entity functions)))
                ((= text sequence) (setq numbers (cons entity numbers))))
             )
            (setq index (1+ index)))
          (foreach function-entity functions
            (foreach number-entity numbers
              (if (${t}-instrument-tag-pair-position-p function-entity number-entity bounds)
                (setq pairs (cons (list function-entity number-entity) pairs)))))
        )
      )
    )
  )
  (if (= (length pairs) 1) (car pairs) nil))

(defun ${t}-description-like-p (value / normalized)
  (setq normalized (strcase (vl-string-trim " " value)))
  (and (>= (strlen normalized) 5)
       (vl-string-search " " normalized)
       (not (wcmatch normalized "*-#*"))
       (not (wcmatch normalized "*[\\r\\n]*"))))

(defun ${t}-description-shared-zone-p (source reference zone attribute-tag /
                                      entity data definitions other-bounds definition shared)
  (setq entity (entnext) shared nil)
  (while (and entity (not shared))
    (setq data (entget entity))
    (if (and data (= (cdr (assoc 0 data)) "INSERT") (/= entity reference))
      (progn
        (setq definitions (${t}-attribute-definitions entity)
          other-bounds (${t}-selection-bounds (ssadd entity))
          definition (car (vl-remove-if-not
            '(lambda (entry) (= (strcase (cdr (assoc 2 entry))) attribute-tag))
            definitions)))
        (if (and definition other-bounds (${t}-text-in-zone-p source other-bounds zone))
          (setq shared T))))
    (setq entity (entnext entity)))
  shared)

(defun ${t}-description-source (imported reference bounds zone attribute-tag /
                                index entity matches value)
  (setq index 0 matches nil)
  (repeat (sslength imported)
    (setq entity (ssname imported index)
      value (${t}-text-content entity))
    (if (and (${t}-source-layer-p entity)
             (member (cdr (assoc 0 (entget entity))) '("TEXT" "MTEXT"))
             (not (${t}-text-source-linked-p entity))
             (${t}-description-like-p value)
             (${t}-text-in-zone-p entity bounds zone))
      (setq matches (cons entity matches)))
    (setq index (1+ index)))
  (if (and (= (length matches) 1)
           (not (${t}-description-shared-zone-p (car matches) reference zone attribute-tag)))
    (car matches) nil))

(defun ${t}-attribute-value-valid-p (value kind / index valid)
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

(defun ${t}-attribute-source (imported bounds value zone / index entity layer matches)
  (setq index 0 matches nil)
  (repeat (sslength imported)
    (setq entity (ssname imported index) layer (cdr (assoc 8 (entget entity))))
    (if (and (member (cdr (assoc 0 (entget entity))) '("TEXT" "MTEXT"))
        (wcmatch (strcase layer) "PDF_*") (not (wcmatch (strcase layer) "PDF_DONE_*"))
        (not (${t}-text-source-linked-p entity))
        ; Rich/field-coded labels are not guessed from a visually nearby string.
        (= (${t}-text-content entity) value)
        (${t}-text-in-zone-p entity bounds zone))
      (setq matches (cons entity matches)))
    (setq index (1+ index)))
  (if (= (length matches) 1) (car matches) nil))

(defun ${t}-duplicate-tag-p (value reference / entity data parent duplicate object attribute)
  (setq duplicate (member (strcase value) *p2dwg-conflicting-tags*) entity (entnext))
  (while (and entity (not duplicate))
    (setq data (entget entity))
    (cond
      ((and (= (cdr (assoc 0 data)) "INSERT") (/= entity reference))
        (foreach attribute (${t}-reference-attributes entity)
          (if (= (strcase (vla-get-TextString attribute)) (strcase value))
            (setq duplicate T))))
      ((and (member (cdr (assoc 0 data)) '("TEXT" "MTEXT"))
            (/= entity reference)
            (= (cdr (nth 2 (${t}-app-data entity "PIDTEXTLINK"))) "FINAL_TEXT")
            (= (strcase (${t}-text-content entity)) (strcase value)))
        (setq duplicate T)))
    (setq entity (entnext entity)))
  duplicate)

(defun ${t}-attribute-summary (reference record approved-id candidate status / values attribute)
  (setq values nil)
  (foreach attribute (${t}-reference-attributes reference)
    (setq values (cons (list (vla-get-TagString attribute) (vla-get-TextString attribute)
      (vla-get-Handle attribute)) values)))
  (if (not (${t}-put-app reference "PIDATTRSTATUS"
      (append (list (cons 1000 (car record)) (cons 1000 approved-id)
        (cons 1000 candidate) (cons 1000 status))
        (${t}-text-chunks (vl-prin1-to-string values)))))
    (p2dwg-raise "Could not preserve the block attribute StableID link."))
  (${t}-batch-log (strcat "ATTRIBUTE_STATUS|" (car record) "|" status))
  (prompt (strcat "\\nATTRIBUTE STATUS = " status " | StableID=" (car record))))

(defun ${t}-mark-text-association (source reference record approved-id candidate tag value / handle)
  (setq handle (cdr (assoc 5 (entget source))))
  (and handle
    (${t}-put-app source "PIDTEXTASSOC"
      (list (cons 1000 (car record)) (cons 1000 (cdr (assoc 5 (entget reference))))
        (cons 1000 approved-id) (cons 1000 candidate) (cons 1000 tag)
        (cons 1000 value) (cons 1000 "PASS") (cons 1005 handle)))
    T))

(defun ${t}-prepare-attributes-worker (reference record bounds imported approved-id candidate /
    definitions attributes definition attribute tag rules rule value actual-value source source-list
    source-kind style snapshot original-geometry status flags entry same-definitions answer
    field-name)
  (setq definitions (${t}-attribute-definitions reference)
    attributes (${t}-reference-attributes reference) style (${t}-arial-style)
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
           source (if (and rule value (${t}-attribute-value-valid-p value (nth 2 rule)))
             (${t}-attribute-source imported bounds value (nth 3 rule)) nil))
         (if (and rule (null source) (= field-name "ITEMTAG")
                  (= (nth 2 record) "Instrument")
                  (${t}-attribute-value-valid-p value "tag"))
           (progn
             (setq source (${t}-instrument-tag-source-pair imported bounds value))
             (if source (setq source-kind "INSTRUMENT_PAIR"))))
         (if (and rule (null source) (= field-name "DESCRIPTION")
                  (or (null value) (= value "")))
           (progn
              (setq source
                (${t}-description-source imported reference bounds (nth 3 rule) tag))
             (if source
               (progn
                 (setq actual-value (${t}-text-content source) source-kind "DESCRIPTION_SUGGESTION")
                 (initget "Yes No")
                 (setq answer
                   (getkword
                     (strcat "\\nUnique DESCRIPTION suggestion for " (car record) ": "
                       actual-value ". Accept? [Yes/No] <No>: ")))
                 (if (/= (strcase (if answer answer "No")) "YES")
                   (setq source nil actual-value nil))))))
         (setq source-list (cond ((null source) nil) ((listp source) source) (T (list source))))
         (if (and attribute style rule source actual-value
                  (${t}-attribute-value-valid-p actual-value (nth 2 rule))
                  (= (length same-definitions) 1)
                  (not (wcmatch (vla-get-TextString attribute) "*%<*"))
                  (not (and (= (nth 2 rule) "tag") (${t}-duplicate-tag-p actual-value reference))))
          (progn
            (setq snapshot (entget (vlax-vla-object->ename attribute) '("*"))
              original-geometry (${t}-text-geometry (vlax-vla-object->ename attribute)))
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
                (${t}-font-text (vlax-vla-object->ename attribute) style nil)
                (equal original-geometry (${t}-text-geometry (vlax-vla-object->ename attribute)) 0.00000001)))
              (p2dwg-raise "Attribute value/font changed its approved geometry.")))
          (progn
            (setq status "NEEDS_REVIEW")
            (prompt (strcat "\\nATTRIBUTE NEEDS_REVIEW: " tag
              " (missing/ambiguous definition, rule, bounded PDF evidence, EDE value or duplicate tag).")))))))
  (${t}-attribute-summary reference record approved-id candidate status)
  *p2dwg-pending-attributes*)

(defun ${t}-restore-pending-attributes (plan / entry source-snapshot)
  (foreach entry plan
    (progn
      (if (not (${t}-text-restore (car entry) (cadr entry)))
        (p2dwg-raise "Attribute rollback failed; this page was not saved."))
      (foreach source-snapshot (nth 7 entry)
        (if (not (${t}-text-restore (car source-snapshot) (cadr source-snapshot)))
          (p2dwg-raise "Text-association rollback failed; this page was not saved.")))))
  T)

(defun ${t}-prepare-attributes (reference record bounds imported approved-id candidate / result plan)
  (setq *p2dwg-pending-attributes* nil)
  (setq result (vl-catch-all-apply '${t}-prepare-attributes-worker
    (list reference record bounds imported approved-id candidate)))
  (if (vl-catch-all-error-p result)
    (progn
      (${t}-restore-pending-attributes *p2dwg-pending-attributes*)
      (setq *p2dwg-pending-attributes* nil)
      (${t}-attribute-summary reference record approved-id candidate "NEEDS_REVIEW")
      (${t}-batch-log (strcat "NEEDS_REVIEW|ATTRIBUTE_PREPARE|" (vl-catch-all-error-message result))) nil)
    result))

(defun ${t}-commit-attributes (plan reference record approved-id candidate / entry status source ok)
  (setq status (cdr (nth 4 (${t}-app-data reference "PIDATTRSTATUS"))))
  (foreach entry plan
    (setq ok
      (and
        (${t}-put-app (car entry) "PIDATTRRULE"
          (list (cons 1000 (car record)) (cons 1000 (nth 3 entry))
            (cons 1000 (nth 1 (nth 4 entry))) (cons 1000 (nth 2 (nth 4 entry)))
            (cons 1000 (nth 3 (nth 4 entry))) '(1000 . "BOUNDED_PDF_AND_CONFIRMED_EDE_V1")))
        T))
    (if (and ok (= (nth 6 entry) "EDE_EXACT"))
      (foreach source (nth 2 entry)
        (if (not (${t}-archive-text source (car entry) (car record) approved-id (nth 3 entry) candidate))
          (setq ok nil))))
    (if (and ok (/= (nth 6 entry) "EDE_EXACT"))
      (foreach source (nth 2 entry)
        (if (not (${t}-mark-text-association source reference record approved-id candidate
                  (nth 3 entry) (nth 5 entry)))
          (setq ok nil))))
    (if (not ok)
      (progn
        (${t}-restore-pending-attributes (list entry))
        (setq status "NEEDS_REVIEW"))))
  (${t}-attribute-summary reference record approved-id candidate status)
  (setq *p2dwg-pending-attributes* nil)
  T)
`}function R2(t){return`
(defun ${t}-approved-appearance-layer-p (name / entry found)
  (setq found nil)
  (foreach entry *p2dwg-approved-layers*
    (if (= (strcase name) (strcase (car entry))) (setq found T)))
  found)

(defun ${t}-set-approved-member-appearance (entity / data layer updated verified before)
  (setq data (entget entity)
        layer (cdr (assoc 8 data)))
  (if (and data layer
           (or (= layer "0") (${t}-approved-appearance-layer-p layer)))
    (progn
      (setq before (${t}-primary-pipe-geometry-data data)
            updated (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data))
      (setq updated (${t}-put-group 62 256 updated)
            updated (${t}-put-group 6 "BYLAYER" updated)
            updated (${t}-put-group 370 -1 updated))
      (if (entmod updated)
        (progn
          (entupd entity)
          (setq verified (entget entity))
          (and (= (cdr (assoc 8 verified)) layer)
               (= (cdr (assoc 62 verified)) 256)
               (= (cdr (assoc 6 verified)) "BYLAYER")
               (= (cdr (assoc 370 verified)) -1)
               (not (assoc 420 verified))
               (not (assoc 430 verified))
               (equal before (${t}-primary-pipe-geometry-data verified))))
        nil))
    nil))

(defun ${t}-style-approved-block-definition (name visited / record entity data kind layer valid count)
  (setq record (tblsearch "BLOCK" name))
  ; Never traverse external references, including the project title block.
  (if (or (null record)
          (/= 0 (logand (if (assoc 70 record) (cdr (assoc 70 record)) 0) 12))
          (member (strcase name) visited))
    nil
    (progn
      (setq visited (cons (strcase name) visited)
            entity (entnext (tblobjname "BLOCK" name))
            valid T count 0)
      (while (and entity valid)
        (setq data (entget entity) kind (cdr (assoc 0 data)) layer (cdr (assoc 8 data)))
        (if (= kind "ENDBLK")
          (setq entity nil)
          (progn
            (if (and layer (or (= layer "0") (${t}-approved-appearance-layer-p layer))
                     (member kind '("LINE" "LWPOLYLINE" "POLYLINE" "VERTEX" "ARC" "CIRCLE"
                       "ELLIPSE" "SPLINE" "HATCH" "SOLID" "TRACE" "3DFACE" "TEXT" "MTEXT"
                       "ATTDEF" "ATTRIB" "INSERT" "POINT")))
              (if (${t}-set-approved-member-appearance entity)
                (setq count (1+ count))
                (setq valid nil)))
            (if (and valid (= kind "INSERT") layer
                     (or (= layer "0") (${t}-approved-appearance-layer-p layer)))
              (if (not (${t}-style-approved-block-definition (cdr (assoc 2 data)) visited))
                (setq valid nil)))
            (setq entity (entnext entity)))))
      (if valid
        (${t}-batch-log
          (strcat "APPROVED_BLOCK_APPEARANCE_VERIFIED|BLOCK=" name
            "|BYLAYER_MEMBERS=" (itoa count) "|UNKNOWN_LAYERS=RETAINED|GEOMETRY=UNCHANGED")))
      valid)))
`}function _2(t){return["PROJECT_TITLE_BLOCK_SCOPE_V1",`workspaceType=${t.workspaceType}`,`projectId=${t.groupId}`,`titleBlockId=${t.titleBlockId}`,`titleBlockPath=${t.titleBlockPath}`,`xrefName=${t.xrefName}`,`expectedSizeMm=${xn.width}x${xn.height}`,`version=${t.version}`,""].join(`
`)}function dr(t,r){return t.match(new RegExp(`(?:^|;)${r}=([^;]*)`,"i"))?.[1]?.trim()??null}function I2(t){const r=t.flatMap(o=>{if(o.category!=="textStyle")return[];const g=(dr(o.detail,"font")?.split(/[\\/]/).pop()?.replace(/\.(ttf|shx|otf)$/i,"")??"").replace(/[\s_-]/g,"").toUpperCase(),f=dr(o.detail,"height"),m=dr(o.detail,"width"),y=dr(o.detail,"oblique");if(!["ARIALN","ARIALNARROW"].includes(g)||f===null||m===null||y===null||Number(f)!==0)return[];const u=Number(m),b=Number(y);return!Number.isFinite(u)||u<=0||!Number.isFinite(b)?[]:[{name:o.name.trim(),signature:`${g}|${u}|${b}|${dr(o.detail,"bigfont")??""}`}]});if(r.length===0)return null;if(new Set(r.map(o=>o.signature)).size>1)throw new Error("Legends Library has conflicting variable-height Arial Narrow text styles. Keep one approved general style or resolve the conflicting standards before downloading the runner.");return r.map(o=>o.name).sort((o,l)=>o.localeCompare(l))[0]}function L2(t){return t.filter(r=>{if(r.category!=="textStyle")return!1;const s=dr(r.detail,"font")??"",o=dr(r.detail,"bigfont")??"";return/\.shx$/i.test(s)||/\.shx$/i.test(o)})}function k2(t){for(const r of t)if(r.category==="textStyle"){if(!dr(r.detail,"font"))throw new Error(`Approved text style "${r.name}" has no font.`);for(const s of["height","width","oblique"]){const o=dr(r.detail,s);if(o===null)continue;const l=Number(o);if(!Number.isFinite(l)||s==="height"&&l<0||s==="width"&&l<=0)throw new Error(`Approved text style "${r.name}" has an invalid ${s}.`)}}}const ac={name:"P2DWG_ARIAL_NARROW_GLOBAL",category:"textStyle",detail:"font=arialn.ttf;height=0;width=1;oblique=0;bigfont=",discipline:"Shared"};function P2(t,r=!1){const s=I2(t),o=L2(t),l=[...t,...o.filter(p=>!t.some(g=>g.category==="textStyle"&&g.name.toUpperCase()===p.name.toUpperCase()))];if(s)return{standards:l,styleName:s,source:"LEGENDS_LIBRARY"};if(r)throw new Error("LEGENDS_LIBRARY_INCOMPLETE: the active Legends Library has no reviewed variable-height Arial Narrow style. The runner will not replace its text standards with a generic style.");if(t.some(p=>p.category==="textStyle"&&p.name.trim().toUpperCase()===ac.name.toUpperCase()))throw new Error(`Legends Library text style "${ac.name}" conflicts with the fixed Arial Narrow default.`);return{standards:[...l,ac],styleName:ac.name,source:"GLOBAL_USER_APPROVED_DEFAULT"}}function O2(t){const r=t.flatMap(l=>{if(l.category!=="layer")return[];const p=l.name.trim(),g=p.toUpperCase();if(!p||g==="0"||/^(PDF|P2DWG)|TITLE|LOGO|BORDER|FRAME/.test(g))return[];const f=g.replace(/[^A-Z0-9]/g,""),m=f==="FGENTEXT"?100:f==="GENTEXT"?90:/TEXT|ANNOT|NOTE/.test(g)?50:0;return m?[{name:p,priority:m}]:[]});if(r.length===0)return null;const s=Math.max(...r.map(l=>l.priority)),o=r.filter(l=>l.priority===s);if(o.length>1)throw new Error(`Legends Library has multiple equally suitable general text layers: ${o.map(l=>l.name).join(", ")}. Resolve the default text layer before downloading the runner.`);return o[0].name}function j2(t,r,s,o,l=[],p=[],g=[],f=!1){const m=String(t).padStart(2,"0"),y=`PDF2DWG${m}`,u=`p2dwg${m}`,b=S2.map(tt).join(" ");k2(o);const v=P2(o,f),E=v.standards,R=O2(o),T=s.map(P=>`(${tt(P.fallbackCategory.toLowerCase())} ${tt(P.blockName)} ${tt(P.sourcePath)} ${tt(P.targetLayer)} ${P.wipeoutBoundary?qS(P.wipeoutBoundary):"nil"} ${tt(P.blockAssetId)} (${(P.requiredShapeFonts??[]).map(tt).join(" ")}) ${P.autoPlacementSignature?`(${P.autoPlacementSignature.points.map(te=>`(${nc(te[0])} ${nc(te[1])})`).join(" ")})`:"nil"} ${P.autoPlacementSignature?`(("PATH" . ${P.autoPlacementSignature.primitiveClasses.PATH}) ("CURVE" . ${P.autoPlacementSignature.primitiveClasses.CURVE}))`:"nil"} ${P.autoPlacementSignature?nc(P.autoPlacementSignature.aspectRatio):"nil"})`).join(`
    `),S=o.filter(P=>P.category==="layer").map(P=>{const te=P.detail.match(/(?:^|;)color=(\d+)/i)?.[1],X=P.detail.match(/(?:^|;)lineweight=(-?\d+)/i)?.[1],ae=P.detail.match(/(?:^|;)linetype=([^;]+)/i)?.[1]?.trim();if(!te||!X||!ae)throw new Error(`Approved layer "${P.name}" is missing its Legends color, lineweight, or linetype. Re-extract the layer instead of substituting defaults.`);const de=Number(te),ve=Number(X),se=[-3,-2,-1].includes(ve)||Number.isInteger(ve)&&ve>=0&&ve<=211;if(!Number.isInteger(de)||de<1||de>255||!se)throw new Error(`Approved layer "${P.name}" has invalid color or lineweight values.`);return`(${tt(P.name)} ${de} ${ve} ${tt(ae)})`}).join(`
    `);o.filter(P=>P.category==="layer").map(P=>P.name.trim()).filter(Boolean);const A=y2(),I=E.filter(P=>P.category==="textStyle").map(P=>{const te=(de,ve)=>P.detail.match(new RegExp(`(?:^|;)${de}=([^;]*)`,"i"))?.[1]??ve,X=(de,ve)=>{const se=Number(te(de,String(ve)));if(!Number.isFinite(se)||de==="height"&&se<0||de==="width"&&se<=0)throw new Error(`Approved text style "${P.name}" has an invalid ${de}. Re-review the supplied CAD text format.`);return String(se)},ae=te("font","").trim();if(!ae)throw new Error(`Approved text style "${P.name}" has no font. Re-review it instead of substituting a default font.`);return`(${tt(P.name)} ${X("height",0)} ${X("width",1)} ${X("oblique",0)} ${tt(ae)} ${tt(te("bigfont",""))})`}).join(`
    `),L=o.filter(P=>P.category==="linetype").filter(P=>!["CONTINUOUS","BYLAYER","BYBLOCK"].includes(P.name.trim().toUpperCase())).flatMap(P=>{const te=Pv(P.name,P.detail);if(!te)throw new Error(`Approved linetype "${P.name}" has an unsupported or incomplete definition. Re-extract it with the current extractor; the runner will not omit its marks or substitute Continuous.`);const X=P.detail.match(/(?:^|;)description=([^;]*)/i)?.[1]?.trim()||P.name,ae=te.segments.map(de=>{const ve=[String(de.length),String(de.flags)];return de.kind==="shape"?ve.push(String(de.shapeNumber),tt(de.styleName),tt(de.shapeFile),String(de.scale),String(de.rotation),String(de.offsetX),String(de.offsetY)):de.kind==="text"&&ve.push(tt(de.text),tt(de.styleName),tt(de.fontFile),String(de.scale),String(de.rotation),String(de.offsetX),String(de.offsetY)),`(${ve.join(" ")})`}).join(" ");return[`(${tt(P.name)} ${tt(X)} ${String(te.patternLength)} (${ae}))`]}).join(`
    `),C=o.filter(P=>P.category==="dimensionStyle").map(P=>{const te=fT(P.name,P.detail),X=de=>de.map(([ve,se])=>`(${ve} . ${typeof se=="string"?tt(se):nc(se)})`).join(" "),ae=te.resources.map(([de,ve])=>[de,de===340?v.styleName:ve]);return`(${tt(P.name)} (${X(te.properties)}) (${X(ae)}))`}).join(`
    `),x=l.map(P=>`(${tt(P.stableId.toUpperCase())} ${tt(P.itemTag.trim())} ${tt(P.type)} ${P.pageNumber} (${Bi.map(te=>`(${tt(te.toUpperCase())} . ${tt(te==="itemTag"?P.itemTag.trim():P.fields?.[te]??"")})`).join(" ")}))`).join(`
    `);G2(o);const O=`; Local AutoCAD runner. The matching source PDF is packaged separately.
; Copyright (c) 2026 gaurav.cbiindia.
; Run command ${y} in AutoCAD for Windows.
; Each imported entity is stamped with a generic source alias and source page.

(vl-load-com)
(setq *p2dwg-attribute-rules* '(${p.map(P=>`(${tt(P.attributeTag)} ${tt(P.edeField.toUpperCase())} ${tt(P.valueType)} ${tt(P.textZone)})`).join(" ")}))
(setq *p2dwg-conflicting-tags* '(${g.map(P=>tt(P.toUpperCase())).join(" ")}))
(if (not (boundp '*p2dwg-batch-mode*)) (setq *p2dwg-batch-mode* nil))
(setq *p2dwg-approved-symbols* '(
    ${T}
))
(setq *p2dwg-approved-layers* '(
    ${S}
))
(setq *p2dwg-approved-text-styles* '(
    ${I}
))
(setq *p2dwg-approved-text-style-name* ${tt(v.styleName)})
(setq *p2dwg-approved-text-style-source* ${tt(v.source)})
(setq *p2dwg-approved-text-layer-name* ${R?tt(R):"nil"})
(setq *p2dwg-approved-linetypes* '(
    ${L}
))
(setq *p2dwg-approved-dimension-styles* '(
    ${C}
))
(setq *p2dwg-ede-records* '(
    ${x}
))

(defun ${u}-pad-page (value / text)
  (setq text (itoa value))
  (while (< (strlen text) 3)
    (setq text (strcat "0" text))
  )
  text
)

(defun ${u}-find-text-font (fontFile / resolved windowsDir localFonts fontDirs directory candidate)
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

(defun ${u}-find-linetype-font (fontFile textBased / resolved)
  (setq resolved (${u}-find-text-font fontFile))
  ; Some standard AutoCAD SHX styles store only "txt"; try the conventional
  ; extension for text segments without changing the approved font name.
  (if (and textBased
           (null resolved)
           (null (vl-string-search "." fontFile)))
    (setq resolved (findfile (strcat fontFile ".shx")))
  )
  resolved
)

(defun ${u}-ensure-complex-style (styleName fontFile textBased / resolvedFont data updated styleEntity)
  (setq resolvedFont (${u}-find-linetype-font fontFile textBased))
  (if (not resolvedFont)
    (p2dwg-raise (strcat "Required complex linetype font " fontFile " was not found in AutoCAD's support paths. Install it, then rerun; its marks will not be omitted."))
  )
  (setq data (tblsearch "STYLE" styleName))
  (if data
    (progn
      (setq updated (${u}-put-group 3 resolvedFont data))
      (setq updated (${u}-put-group 4 "" updated))
      (setq updated (${u}-put-group 40 0.0 updated))
      (setq updated (${u}-put-group 41 1.0 updated))
      (setq updated (${u}-put-group 50 0.0 updated))
      (setq updated (${u}-put-group 71 0 updated))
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

(defun ${u}-ensure-layer (name color weight linetype)
  (if (or (= (strcase linetype) "BYLAYER") (= (strcase linetype) "BYBLOCK"))
    (setq linetype "CONTINUOUS")
  )
  (if (not (${u}-ensure-linetype linetype))
    (p2dwg-raise (strcat "Approved linetype " linetype " could not be loaded. Page canceled; no Continuous fallback was applied."))
  )
  (if (not (${u}-set-layer-standard name color weight linetype))
    (p2dwg-raise (strcat "Approved layer " name " could not be created or updated. Page canceled."))
  )
)

(defun ${u}-ensure-linetype (name / definition description segments total record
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
                    (${u}-ensure-complex-style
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

(defun ${u}-put-group (code value data / prior)
  (setq prior (assoc code data))
  (if prior (subst (cons code value) prior data) (append data (list (cons code value))))
)

(defun ${u}-set-layer-standard (name color weight linetype / layer-entity data updated verified)
  (setq layer-entity (tblobjname "LAYER" name))
  (if layer-entity
    (progn
      ; entmod needs the actual table-record entity data, not tblsearch's
      ; lookup result. The first page creates these layers; later pages update them.
      (setq data (entget layer-entity))
      (setq updated (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data))
      (setq updated (${u}-put-group 62 color updated))
      (setq updated (${u}-put-group 6 linetype updated))
      (setq updated (${u}-put-group 370 weight updated))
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

(defun ${u}-set-insert-layer (entity layer-name / data entity-type updated verified)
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
          (setq updated (${u}-put-group 8 layer-name updated))
          (setq updated (${u}-put-group 62 256 updated))
          (setq updated (${u}-put-group 6 "BYLAYER" updated))
          (setq updated (${u}-put-group 370 -1 updated))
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

(defun ${u}-set-layer-state (name visible locked / layer-entity data color flags updated)
  (setq layer-entity (tblobjname "LAYER" name))
  (if layer-entity
    (progn
      (setq data (entget layer-entity))
      (setq color (if (assoc 62 data) (abs (cdr (assoc 62 data))) 7))
      (if (= color 0) (setq color 7))
      (setq updated (${u}-put-group 62 (if visible color (- color)) data))
      (setq flags (if (assoc 70 data) (cdr (assoc 70 data)) 0))
      ; A source layer is never frozen by this workflow; it is only locked.
      (if (= 1 (logand flags 1)) (setq flags (1- flags)))
      (if locked
        (if (= 0 (logand flags 4)) (setq flags (+ flags 4)))
        (if (/= 0 (logand flags 4)) (setq flags (- flags 4)))
      )
      (setq updated (${u}-put-group 70 flags updated))
      (and (entmod updated) (tblsearch "LAYER" name))
    )
    nil
  )
)

(defun ${u}-source-layer-suffix (name)
  (cond
    ((= (strcase name) "PDF_EQUIP") "EQUIP")
    ((= (strcase name) "PDF_INST") "INST")
    ((= (strcase name) "PDF_PIPE_INLINE") "PIPE_INLINE")
    ((= (strcase name) "PDF_TEXT") "TEXT")
    (T nil)
  )
)

(defun ${u}-pdf-source-layer-p (name / normalized character index)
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

(defun ${u}-selection-source-layers (selection / index entity data name layers valid)
  (if selection
    (progn
      (setq index 0 layers nil valid T)
      (while (and valid (< index (sslength selection)))
        (setq entity (ssname selection index))
        (setq data (entget entity))
        (setq name (if (assoc 8 data) (cdr (assoc 8 data)) nil))
        (if (or
              (not (${u}-pdf-source-layer-p name))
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

(defun ${u}-auto-selection-source-layers (selection / index entity data name layers valid)
  (if selection
    (progn
      (setq index 0 layers nil valid T)
      (while (and valid (< index (sslength selection)))
        (setq entity (ssname selection index)
              data (entget entity)
              name (if (assoc 8 data) (strcase (cdr (assoc 8 data))) nil))
        (if (or (null name)
                (and (/= name "0") (not (${u}-pdf-source-layer-p name)))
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

(defun ${u}-category-for-source-layers (source-layers / category current suffix valid source-layer)
  (setq category nil valid T)
  (foreach source-layer source-layers
    (setq suffix (${u}-source-layer-suffix source-layer))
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

(defun ${u}-source-layer-for-category (category)
  (cond
    ((= (strcase category) "EQUIPMENT") "PDF_EQUIP")
    ((= (strcase category) "INSTRUMENT") "PDF_INST")
    ((= (strcase category) "INLINE COMPONENT") "PDF_PIPE_INLINE")
    (T nil)
  )
)

(defun ${u}-choose-source-category (/ answer)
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

(defun ${u}-snapshot-source-layer (entity snapshots / entry source-layer)
  (setq source-layer nil)
  (foreach entry snapshots
    (if (equal entity (car entry))
      (setq source-layer (nth 2 entry))
    )
  )
  source-layer
)

(defun ${u}-source-target-layer-compatible-p (source-layer target-layer / suffix accepted)
  (setq suffix (${u}-source-layer-suffix source-layer))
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

(defun ${u}-auto-source-target-layer-compatible-p
       (source-layers target-layer / category suffix accepted valid source-layer)
  (setq category (${u}-category-for-source-layers source-layers))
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
                   (not (${u}-pdf-source-layer-p source-layer)))
              (wcmatch (if suffix suffix "") "TEXT,BORDER*,ELEC,MISC,VENDOR,PIPE*,TITLE*,DEFPOINTS"))
          (setq valid nil)))
      valid))
)

(defun ${u}-ensure-archive-layer (source-layer archive-layer / source-record
                                               source-data color linetype weight made)
  (setq source-record (tblsearch "LAYER" source-layer))
  (if (not source-record)
    nil
    (if (tblsearch "LAYER" archive-layer)
      (${u}-set-layer-state archive-layer T nil)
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

(defun ${u}-bounds-center (bounds)
  (list
    (/ (+ (nth 0 bounds) (nth 2 bounds)) 2.0)
    (/ (+ (nth 1 bounds) (nth 3 bounds)) 2.0)
    0.0
  )
)

(defun ${u}-fit-block-to-source (block-reference source-bounds / object block-bounds
                                           source-width source-height block-width block-height
                                           scale-x scale-y scale-factor aspect-error position-error
                                           tolerance source-center block-center insertion-point new-point
                                           result final-bounds final-width final-height width-error
                                           height-error coverage-x coverage-y coverage)
  (setq *p2dwg-replacement-validation* nil)
  (setq object (vlax-ename->vla-object block-reference))
  (setq block-bounds (${u}-selection-bounds (ssadd block-reference)))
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
                      (setq final-bounds (${u}-selection-bounds (ssadd block-reference)))
                      (setq source-center (${u}-bounds-center source-bounds))
                      (setq block-center (${u}-bounds-center final-bounds))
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
                              (setq final-bounds (${u}-selection-bounds (ssadd block-reference)))
                              (setq final-width (- (nth 2 final-bounds) (nth 0 final-bounds)))
                              (setq final-height (- (nth 3 final-bounds) (nth 1 final-bounds)))
                              (setq source-center (${u}-bounds-center source-bounds))
                              (setq block-center (${u}-bounds-center final-bounds))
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

${R2(u)}

(defun ${u}-insert-approved-block (document source-path insertion-point source-bounds rotation layer-name block-name block-asset-id required-fonts / model-space block-reference entity result error-message missing-font font)
  (${u}-batch-log
    (strcat "DIRECT_IMPORT_REQUEST|" block-asset-id "|" block-name "|" source-path))
  (setq missing-font nil)
  (foreach font required-fonts
    (if (and (null missing-font) (not (findfile font)))
      (setq missing-font font))
  )
  (if missing-font
    (progn
      (${u}-batch-log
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
                  (${u}-set-insert-layer entity layer-name)
                  (${u}-style-approved-block-definition (cdr (assoc 2 (entget entity))) nil)
                  (${u}-fit-block-to-source entity source-bounds)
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
          (${u}-batch-log
            (strcat "FAILED: direct block import|" block-asset-id "|" block-name "|" error-message))
          nil
        )
        (if result
          (progn
            (${u}-batch-log
              (strcat "DIRECT_IMPORT_CONFIRMED|" block-asset-id "|" block-name "|" layer-name
                "|SCALE=" (rtos (nth 1 *p2dwg-replacement-validation*) 2 6)
                "|ROTATION=" (rtos rotation 2 6)
                "|POSITION_ERROR=" (rtos (nth 2 *p2dwg-replacement-validation*) 2 6)
                "|COVERAGE=" (rtos (nth 5 *p2dwg-replacement-validation*) 2 6)))
            result
          )
          (progn
            (${u}-batch-log
              (strcat "FAILED: AutoCAD did not create a verified Block Reference on layer "
                layer-name "|" block-asset-id "|" block-name))
            nil
          )
        )
      )
    )
  )
)

(defun ${u}-write-replacement-xdata (entity stable-id role source-layer archive-layer block-handle block-asset-id mapping-rule status / data updated block-data)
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

(defun ${u}-write-source-handle-links (block-reference handles / data payload updated)
  (setq data (entget block-reference))
  (setq payload (${u}-link-payload block-reference))
  (if payload
    (progn
      (setq payload
        (append
          (vl-remove-if '(lambda (pair) (and (listp pair) (= (car pair) 1005))) payload)
          (mapcar '(lambda (handle) (cons 1005 handle)) handles)))
      (and (entmod (append data (list (list -3 payload)))) T))
    nil)
)

(defun ${u}-current-overlay-valid-p (selection block-reference target-layer rotation validation / source-bounds block-bounds data sw sh bw bh tolerance center-error coverage)
  (setq source-bounds (${u}-selection-bounds selection))
  (setq block-bounds (${u}-selection-bounds (ssadd block-reference)))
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
            (distance (${u}-bounds-center source-bounds)
              (${u}-bounds-center block-bounds)))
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

(defun ${u}-auto-match-archive-suffix (category)
  (cond
    ((= (strcase category) "EQUIPMENT") "EQUIP")
    ((= (strcase category) "INSTRUMENT") "INST")
    ((= (strcase category) "INLINE COMPONENT") "PIPE_INLINE")
    (T nil)
  )
)

(defun ${u}-auto-xdata-group-p (pair)
  (and
    (= (car pair) -3)
    (vl-some
      '(lambda (entry)
         (and (listp entry)
              (= (type (car entry)) 'STR)
              (= (strcase (car entry)) "P2DWGAUTO")))
      (cdr pair)))
)

(defun ${u}-write-auto-match-xdata
       (entity candidate-id source-layer archive-layer block-handle block-asset-id target-layer / data updated)
  (if (and entity
           (entget entity)
           (or (tblsearch "APPID" "P2DWGAUTO") (regapp "P2DWGAUTO")))
    (progn
      (setq data (entget entity '("*")))
      (setq updated (vl-remove-if '${u}-auto-xdata-group-p data))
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

(defun ${u}-archive-auto-matched-source
       (selection candidate-id category block-reference block-asset-id target-layer rotation /
        suffix archive-layer archive-record archive-created source-layers snapshots index
        entity data source-layer updated block-data validation success archive-final snapshot)
  (setq suffix (${u}-auto-match-archive-suffix category)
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
        (${u}-current-overlay-valid-p selection block-reference target-layer rotation validation))
    (progn
      (setq index 0)
      (while (and success (< index (sslength selection)))
        (setq entity (ssname selection index)
              data (entget entity '("*"))
              source-layer (if (assoc 8 data) (cdr (assoc 8 data)) nil))
        (if (or (null data)
              (and (/= (strcase source-layer) "0")
                   (not (${u}-pdf-source-layer-p source-layer)))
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
          (if (not (${u}-ensure-archive-layer (car source-layers) archive-layer))
            (setq success nil)
            (if (null archive-record) (setq archive-created T)))
          (foreach snapshot snapshots
            (if success
              (progn
                (setq entity (car snapshot)
                      data (cadr snapshot)
                      source-layer (caddr snapshot)
                      updated (${u}-put-group 8 archive-layer data))
                (if (or
                      (not (entmod updated))
                      (not (${u}-write-auto-match-xdata
                        entity candidate-id source-layer archive-layer
                        (cdr (assoc 5 block-data)) block-asset-id target-layer))
                      (/= (strcase (cdr (assoc 8 (entget entity)))) (strcase archive-layer)))
                  (setq success nil)))))
          (if success
            (progn
              (setq archive-final (${u}-set-layer-state archive-layer nil T))
              (if (not archive-final) (setq success nil))))))
      (if success
        (${u}-batch-log
          (strcat "AUTO_SOURCE_ARCHIVED|candidate=" candidate-id
            "|BLOCK_ASSET=" block-asset-id
            "|SOURCE_HANDLES=" (vl-princ-to-string
              (mapcar '(lambda (entry) (cdr (assoc 5 (cadr entry)))) snapshots))
            "|SOURCE_LAYERS=" (vl-princ-to-string source-layers)
            "|ARCHIVE_LAYER=" archive-layer
            "|TARGET_LAYER=" target-layer
            "|ATTRIBUTES=PENDING_EDE|VALIDATION=PASS"))
        (progn
          (if snapshots (${u}-restore-source-snapshot snapshots))
          (if archive-record
            (entmod archive-record)
            (if (and archive-created (tblobjname "LAYER" archive-layer))
              (entdel (tblobjname "LAYER" archive-layer)))
          )
          (${u}-batch-log
            (strcat "AUTO_SOURCE_ARCHIVE_FAILED|candidate=" candidate-id
              "|REASON=VALIDATION_OR_LAYER_TRANSACTION_FAILED|SOURCE=VISIBLE"))))
      success)
    (progn
      (${u}-batch-log
        (strcat "AUTO_SOURCE_ARCHIVE_FAILED|candidate=" candidate-id
          "|REASON=BLOCK_OR_SOURCE_NOT_VALIDATED|SOURCE=VISIBLE"))
      nil))
)

(defun ${u}-write-replacement-log (stable-id item-tag source-handles block-handle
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

(defun ${u}-restore-source-snapshot (snapshots / entry entity restored)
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

(defun ${u}-archive-replaced-source-worker (selection source-layer stable-id item-tag
                                                 block-reference block-asset-id target-layer
                                                 rotation mask-reference / suffix archive-layer source-layers
                                                 source-records archive-record archive-created index entity data
                                                 handle handles snapshots updated moved success validation scale
                                                 source-final archive-final layer-entry original-source-layer)
  (setq suffix (${u}-source-layer-suffix source-layer))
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
        (${u}-source-target-layer-compatible-p source-layer target-layer)
        validation
        (car validation)
        (${u}-current-overlay-valid-p selection block-reference target-layer rotation validation)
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
              (not (${u}-pdf-source-layer-p original-source-layer))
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
            (if (not (${u}-set-layer-state (car layer-entry) T nil))
              (setq success nil)
            )
          )
          (if success
            (progn
              (if (not
                    (${u}-ensure-archive-layer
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
        (setq updated (${u}-put-group 8 archive-layer data))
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
              (${u}-snapshot-source-layer entity snapshots))
            (if (not
                  (${u}-write-replacement-xdata
                    entity stable-id "SOURCE" original-source-layer archive-layer
                    (cdr (assoc 5 (entget block-reference))) block-asset-id
                    "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "PASS"))
              (setq success nil)
            )
            (setq index (1+ index))
          )
          (if success
            (if (not
                  (${u}-write-replacement-xdata
                    block-reference stable-id "BLOCK" source-layer archive-layer
                    (cdr (assoc 5 (entget block-reference))) block-asset-id
                    "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "PASS"))
              (setq success nil)
            )
          )
          (if (and success mask-reference)
            (if (not
                  (${u}-write-replacement-xdata
                    mask-reference stable-id "MASK" source-layer archive-layer
                    (cdr (assoc 5 (entget block-reference))) block-asset-id
                    "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "PASS"))
              (setq success nil)))
          (if success
            (if (not (${u}-write-source-handle-links block-reference handles))
              (setq success nil)))
          (if success
            (progn
              (setq source-final T)
              (foreach layer-entry source-records
                (if (not (${u}-set-layer-state (car layer-entry) T T))
                  (setq source-final nil)
                )
              )
              (setq archive-final (${u}-set-layer-state archive-layer nil T))
              (if (not (and source-final archive-final)) (setq success nil))
            )
          )
          (if success
            (if (not
                  (${u}-write-replacement-log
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
          (${u}-batch-log
            (strcat "SOURCE_ARCHIVED|" stable-id "|" source-layer "|" archive-layer
              "|SOURCE_LAYERS=" (vl-princ-to-string source-layers)
              "|ENTITIES=" (itoa (length handles))))
          (setq *p2dwg-archive-created-doc* (vla-get-ActiveDocument (vlax-get-acad-object)))
          T
        )
        (progn
          (${u}-restore-source-snapshot snapshots)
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
          (${u}-write-replacement-xdata
            block-reference stable-id "BLOCK" source-layer archive-layer
            (cdr (assoc 5 (entget block-reference))) block-asset-id
            "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "NEEDS_REVIEW")
          (${u}-batch-log
            (strcat "FAILED: source archive transaction rolled back|" stable-id "|" source-layer))
          nil
        )
      )
    )
    (progn
      (${u}-batch-log
        (strcat "FAILED: replacement validation incomplete|" (if stable-id stable-id "-")
          "|" (if source-layer source-layer "-") "|" target-layer))
      nil
    )
  )
)

(defun ${u}-stable-id-in-use-p (stable-id / entity payload found)
  (setq entity (entnext) found nil)
  (while (and entity (not found))
    (setq payload (${u}-link-payload entity))
    (if (and payload (>= (length payload) 9)
             (= (cdr (nth 1 payload)) stable-id)
             (= (cdr (nth 2 payload)) "BLOCK")
             (= (cdr (nth 8 payload)) "PASS"))
      (setq found T))
    (setq entity (entnext entity)))
  found
)

(defun ${u}-archive-replaced-source (selection source-layer stable-id item-tag
                                                block-reference block-asset-id target-layer rotation
                                                mask-reference / index entity snapshots result archive-layer
                                                source-records archive-record source-restored layer-entity
                                                layer-name layer-record)
  ; Catch cancellation and unexpected ActiveX errors as well as explicit failures.
  ; Snapshot only the selected source entities; never UNDO an entire drawing.
  (setq snapshots nil source-records nil index 0)
  (setq archive-layer (strcat "PDF_DONE_" (${u}-source-layer-suffix source-layer)))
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
  (if (${u}-stable-id-in-use-p stable-id)
    (progn
      (prompt "\\nThis EDE StableID already has a replacement in this drawing. Source stays visible; review the duplicate.")
      nil)
    (progn
      (setq result
        (vl-catch-all-apply
          '${u}-archive-replaced-source-worker
          (list selection source-layer stable-id item-tag block-reference
            block-asset-id target-layer rotation mask-reference)))
       (if (or (vl-catch-all-error-p result) (null result))
         (progn
           (foreach layer-record source-records
             (${u}-set-layer-state (car layer-record) T nil))
          (if (tblsearch "LAYER" archive-layer)
            (${u}-set-layer-state archive-layer T nil))
          (setq source-restored (${u}-restore-source-snapshot snapshots))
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
                 (${u}-set-layer-state (car layer-record) T nil))
              (${u}-set-layer-state archive-layer T nil)))
          (${u}-write-replacement-xdata
            block-reference stable-id "BLOCK" source-layer archive-layer
            (cdr (assoc 5 (entget block-reference))) block-asset-id
            "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "NEEDS_REVIEW")
          (if mask-reference
            (${u}-write-replacement-xdata
              mask-reference stable-id "MASK" source-layer archive-layer
              (cdr (assoc 5 (entget block-reference))) block-asset-id
              "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "NEEDS_REVIEW"))
          (${u}-batch-log
            (strcat "NEEDS_REVIEW|ARCHIVE_ROLLBACK|" stable-id
              (if (vl-catch-all-error-p result)
                (strcat "|" (vl-catch-all-error-message result)) "")))
          (if (not source-restored)
            (p2dwg-raise "Archive rollback needs review. Source and archive layers remain visible; this page was not saved."))
          nil)
        T))
  )
)

(defun ${u}-ede-type-compatible-p (source-layer record-type / suffix)
  (setq suffix (${u}-source-layer-suffix source-layer))
  (cond
    ((= suffix "EQUIP") (wcmatch (strcase record-type) "EQUIPMENT*,PACKAGE"))
    ((= suffix "INST") (wcmatch (strcase record-type) "INSTRUMENT*"))
    ((= suffix "PIPE_INLINE") (= (strcase record-type) "VALVE"))
    ((= suffix "TEXT") (= (strcase record-type) "ITEM NOTE"))
    (T nil))
)

(defun ${u}-choose-ede-record (source-layer / options index entry choice)
  (setq options
    (vl-remove-if-not
      '(lambda (entry)
         (and (= (nth 3 entry) *p2dwg-source-page*)
              (${u}-ede-type-compatible-p source-layer (nth 2 entry))))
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

(defun ${u}-set-pdf-layer-prefix-visibility (prefix visible / record name count)
  (setq record (tblnext "LAYER" T) count 0)
  (while record
    (setq name (cdr (assoc 2 record)))
    (if (and name
             (>= (strlen name) (strlen prefix))
             (= (strcase (substr name 1 (strlen prefix))) (strcase prefix)))
      (progn
        (if (${u}-set-layer-state name visible T)
          (setq count (1+ count))
        )
      )
    )
    (setq record (tblnext "LAYER"))
  )
  count
)

(defun ${u}-prepare-source-layer-review (/ record name)
  (setq record (tblnext "LAYER" T))
  (while record
    (setq name (cdr (assoc 2 record)))
    (if (and name
             (>= (strlen name) 4)
             (= (strcase (substr name 1 4)) "PDF_")
             (/= (substr (strcase name) 1 9) "PDF_DONE_"))
      (${u}-set-layer-state name T nil)
    )
    (setq record (tblnext "LAYER"))
  )
  T
)

(defun ${u}-finalize-source-layer-states (/ record name)
  (setq record (tblnext "LAYER" T))
  (while record
    (setq name (cdr (assoc 2 record)))
    (cond
      ((and name
            (>= (strlen name) 9)
            (= (strcase (substr name 1 9)) "PDF_DONE_"))
        (if (not (${u}-set-layer-state name nil T))
          (p2dwg-raise (strcat "Could not hide and lock archived source layer " name "."))
        )
      )
      ((and name
            (>= (strlen name) 4)
            (= (strcase (substr name 1 4)) "PDF_"))
        (if (not (${u}-set-layer-state name T T))
          (p2dwg-raise (strcat "Could not keep pending source layer visible and locked: " name "."))
        )
      )
    )
    (setq record (tblnext "LAYER"))
  )
  T
)

(defun ${u}-link-payload (entity / data link)
  (setq data (entget entity '("PIDMAPLINK")))
  (setq link (assoc -3 data))
  (if (and link (listp (cadr link))
           (= (strcase (car (cadr link))) "PIDMAPLINK"))
    (cadr link)
    nil
  )
)

(defun ${u}-restore-replacement (stable-id remove-generated / entity payload role source-layer
                                              archive-layer block-handle sources blocks
                                              masks restored data updated value text-restored
                                              source-payload entity-source-layer)
  (setq text-restored (${u}-rollback-text-links stable-id remove-generated))
  (setq entity (entnext) sources nil blocks nil masks nil)
  (while entity
    (setq payload (${u}-link-payload entity))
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
          (${u}-link-payload (car blocks))
          (${u}-link-payload (car sources))))
      (setq source-layer (cdr (nth 3 payload)))
      (setq archive-layer (cdr (nth 4 payload)))
      (foreach entity sources
        (setq source-payload (${u}-link-payload entity))
        (setq entity-source-layer (cdr (nth 3 source-payload)))
        (${u}-set-layer-state entity-source-layer T nil))
      (${u}-set-layer-state archive-layer T nil)
      (setq restored T)
      (foreach entity sources
        (setq source-payload (${u}-link-payload entity))
        (setq entity-source-layer (cdr (nth 3 source-payload)))
        (setq data (entget entity))
        (setq updated (${u}-put-group 8 entity-source-layer data))
        (if (not (and (entmod updated)
                      (${u}-write-replacement-xdata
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
              (${u}-write-replacement-xdata
                entity stable-id role source-layer archive-layer
                (cdr (nth 5 payload)) (cdr (nth 6 payload))
                (cdr (nth 7 payload)) "NEEDS_REVIEW")))
          (foreach entity sources
            (setq source-payload (${u}-link-payload entity))
            (${u}-set-layer-state
              (cdr (nth 3 source-payload)) T T))
          (${u}-set-layer-state archive-layer nil T)
          (prompt
            (strcat "\\nRollback complete for StableID " stable-id
              ". Source entities are visible again; no PDF source was deleted."))
          T
        )
        (progn
          (foreach entity sources
            (setq source-payload (${u}-link-payload entity))
            (${u}-set-layer-state
              (cdr (nth 3 source-payload)) T nil))
          (${u}-set-layer-state archive-layer T nil)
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
        (${u}-restore-replacement stable-id T)))
    (prompt "\\nA 32-character StableID is required. Nothing was changed.")
  )
  (princ)
)

(defun ${u}-persisted-replacement-valid-p (block-reference / payload data source-layer archive-layer
                                                       source-state archive-state target-state
                                                        stable-id source-handle source source-payload count valid pair
                                                        entity-source-layer)
  (setq payload (${u}-link-payload block-reference))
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
          (${u}-source-target-layer-compatible-p source-layer (cdr (assoc 8 data)))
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
            (setq source-payload (if source (${u}-link-payload source) nil))
            (setq entity-source-layer
              (if source-payload (cdr (nth 3 source-payload)) nil))
            (setq source-state
              (if entity-source-layer (tblsearch "LAYER" entity-source-layer) nil))
            (if (not
                  (and source source-payload
                    (= (cdr (nth 1 source-payload)) stable-id)
                    (= (cdr (nth 2 source-payload)) "SOURCE")
                    (${u}-pdf-source-layer-p entity-source-layer)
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
            (setq payload (${u}-link-payload entity))
            (if (and payload (>= (length payload) 9)
                     (= (cdr (nth 2 payload)) "BLOCK")
                     (= (cdr (nth 8 payload)) "PASS"))
              (progn
                (setq stable-id (cdr (nth 1 payload)))
                (setq validation-result
                  (vl-catch-all-apply '${u}-persisted-replacement-valid-p (list entity)))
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
                    (${u}-restore-replacement stable-id nil)
                    (prompt (strcat "\\nNEEDS_REVIEW|REOPEN_VALIDATION_FAILED|" stable-id
                      "|Available source restored; CAD retained for review."))))))
            (setq entity next-entity))
          (${u}-validate-text-reopen)
          (prompt
            (strcat "\\nReopen validation: " (itoa passed) " passed, " (itoa failed)
              " need review. Source archives are retained; no purge is available."))))))
  (princ)
)

(defun c:P2DWGSOURCEVIEW ()
  (${u}-set-pdf-layer-prefix-visibility "PDF_" T)
  (prompt "\\nSource view: archived PDF source geometry is visible; CAD objects and pending source remain.")
  (princ)
)

(defun c:P2DWGMAPPEDVIEW ()
  (${u}-set-pdf-layer-prefix-visibility "PDF_" T)
  (${u}-set-pdf-layer-prefix-visibility "PDF_DONE_" nil)
  (${u}-set-layer-state "PID-REVIEW-CLOUD" nil T)
  (prompt "\\nMapped view: completed PDF source is hidden; approved CAD and pending source remain visible.")
  (princ)
)

(defun c:P2DWGREVIEWVIEW ()
  (${u}-set-pdf-layer-prefix-visibility "PDF_" T)
  (${u}-set-pdf-layer-prefix-visibility "PDF_DONE_" nil)
  (${u}-set-layer-state "PID-REVIEW-CLOUD" T T)
  (prompt "\\nReview view: approved CAD, pending PDF source, and review clouds are visible.")
  (princ)
)

(defun ${u}-make-valve-wipeout (boundary block-reference layer / vertices point polyline result wipeout data center scale-x scale-y rotation x y)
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

${gT(u)}

(defun ${u}-apply-approved-cad-standards (/ entry name color linetype style style-data style-entity)
  (foreach linetype *p2dwg-approved-linetypes*
    (if (not (${u}-ensure-linetype (car linetype)))
      (p2dwg-raise (strcat "Approved linetype " (car linetype) " could not be loaded."))
      (${u}-batch-log
        (strcat "CAD_LINETYPE_STANDARD_APPLIED|" (car linetype)
          "|PATTERN_LENGTH=" (rtos (caddr linetype) 2 4)
          "|SEGMENTS=" (itoa (length (cadddr linetype)))))
    )
  )
  (foreach entry *p2dwg-approved-layers*
    (${u}-ensure-layer (car entry) (cadr entry) (caddr entry) (cadddr entry))
    (${u}-batch-log
      (strcat "CAD_LAYER_STANDARD_APPLIED|" (car entry)
        "|ACI=" (itoa (cadr entry))
        "|LINETYPE=" (cadddr entry)
        "|LINEWEIGHT=" (itoa (caddr entry))))
  )
  (foreach style *p2dwg-approved-text-styles*
    (if (or (not (${u}-find-text-font (nth 4 style)))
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
          (setq style-data (${u}-put-group (car entry) (cdr entry) style-data)))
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
  (${u}-apply-dimension-standards)
  (setvar "INSUNITS" 4)
  (setvar "MEASUREMENT" 1)
  (setvar "LTSCALE" 1.0)
  (setvar "CELTSCALE" 1.0)
  (setvar "MSLTSCALE" 1)
  (setvar "PSLTSCALE" 0)
)

(defun ${u}-tag-page-entity (entity / data layer-entity layer-data flags result restored)
  (setq data (entget entity))
  (setq layer-entity (if data (tblobjname "LAYER" (cdr (assoc 8 data))) nil))
  (setq layer-data (if layer-entity (entget layer-entity) nil))
  (setq flags (if layer-data (cdr (assoc 70 layer-data)) 0))
  ; Identity writes must work on locked PDF/archived layers without leaving them unlocked.
  (if (= 4 (logand flags 4))
    (if (not (entmod (${u}-put-group 70 (- flags 4) layer-data)))
      (p2dwg-raise "Could not temporarily unlock source layer for page identity.")))
  (setq result (vl-catch-all-apply '${u}-tag-page-entity-unlocked (list entity)))
  (setq restored
    (if (= 4 (logand flags 4)) (entmod layer-data) T))
  (if (not restored)
    (p2dwg-raise "Could not restore source layer lock after page identity."))
  (if (vl-catch-all-error-p result)
    (p2dwg-raise (vl-catch-all-error-message result))
    result)
)

(defun ${u}-tag-page-entity-unlocked (entity / data payloads)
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
        (${u}-job-entity-matches entity)
      )
    )
    nil
  )
)

(defun ${u}-collect-imported-entities (before-entity / entity data entity-type selection)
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

(defun ${u}-tag-review-entity (entity role item category block / data)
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

(defun ${u}-batch-log (message / handle)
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

(defun ${u}-record-mapping (selection status item block-asset-id / index entity data handle entity-type log-handle)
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

(defun ${u}-stamp-page (selection / index entity data handle entity-type)
  (if selection
    (progn
      (setq index 0)
      (while (< index (sslength selection))
        (setq entity (ssname selection index))
        (if (not (${u}-tag-page-entity entity))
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

(defun ${u}-selection-bounds (selection / index entity low high result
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

(defun ${u}-set-reviewed-line-layer (entity layer-name / data updated verified geometry-before)
  (setq data (entget entity))
  (if (and data
           (tblsearch "LAYER" layer-name)
           (member (cdr (assoc 0 data)) '("LINE" "LWPOLYLINE" "POLYLINE" "ARC")))
    (progn
      (setq geometry-before (${u}-primary-pipe-geometry-data data))
      (setq updated
        (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data))
      (setq updated (${u}-put-group 8 layer-name updated))
      (setq updated (${u}-put-group 62 256 updated))
      (setq updated (${u}-put-group 6 "BYLAYER" updated))
      (setq updated (${u}-put-group 370 -1 updated))
      (if (entmod updated)
        (progn
          (entupd entity)
          (setq verified (entget entity))
          (and
            (= (cdr (assoc 8 verified)) layer-name)
            (= (cdr (assoc 62 verified)) 256)
            (= (cdr (assoc 6 verified)) "BYLAYER")
            (= (cdr (assoc 370 verified)) -1)
            (not (assoc 420 verified))
            (not (assoc 430 verified))
            (equal geometry-before (${u}-primary-pipe-geometry-data verified)))
        )
        nil)
    )
    nil)
)

(defun ${u}-tag-pipe-runs (imported-selection / answer selection index entity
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
                            (${u}-pad-page *p2dwg-source-page*)
                            "-R"
                            (${u}-pad-page run-index)
                          )
                        )
                        (regapp "PIDPIPE")
                        (setq selection-index 0)
                        (while (< selection-index (sslength selection))
                          (setq entity (ssname selection selection-index))
                          (if (not (${u}-set-reviewed-line-layer entity layer-name))
                            (p2dwg-raise "A reviewed Pipe Run segment did not inherit its approved layer appearance; this page will not be saved.")
                          )
                          (setq data (entget entity))
                          (setq updated
                            (append data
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
                        (${u}-batch-log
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

(defun ${u}-manual-reference-calibration-archive (selection / reference reference-name known-length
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
      (${u}-batch-log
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
      (${u}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*) "|CALIBRATION_INPUT"))
      (p2dwg-raise "Scale calibration was cancelled. This page was not saved.")
    )
  )
  (setq measured (distance first-point second-point))
  (if (<= measured 0.0)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${u}-batch-log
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
      (${u}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*) "|VERIFY_INPUT"))
      (p2dwg-raise "Scale verification was cancelled. This page was not saved.")
    )
  )
  (setq checked-length (distance check-first check-second))
  (if (<= checked-length 0.0)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${u}-batch-log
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
      (${u}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|PRIMARY=" reference-name "|ERROR_PERCENT=" (rtos error-percent 2 4)))
      (p2dwg-raise
        (strcat "Scale verification missed the 0.5% tolerance ("
          (rtos error-percent 2 4) "%). This page was not saved.")
    )
  )
  )
  (${u}-batch-log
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
          (${u}-batch-log
            (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
              "|CROSSCHECK_INPUT|" cross-name))
          (p2dwg-raise "The standard cross-check was cancelled. This page was not saved.")
        )
      )
      (setq cross-measured (distance cross-first cross-second))
      (if (<= cross-measured 0.0)
        (progn
          (setq *p2dwg-scale-status* "FAILED")
          (${u}-batch-log
            (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
              "|CROSSCHECK_ZERO_LENGTH|" cross-name))
          (p2dwg-raise "The standard cross-check could not measure the symbol side.")
        )
      )
      (setq cross-error
        (* 100.0 (/ (abs (- cross-measured cross-length)) cross-length))
      )
      (${u}-batch-log
        (strcat "SCALE_REFERENCE_CROSSCHECK|SOURCE_${m}.pdf|"
          (itoa *p2dwg-source-page*) "|REFERENCE=" cross-name
          "|KNOWN_MM=" (rtos cross-length 2 4)
          "|REMEASURED_MM=" (rtos cross-measured 2 4)
          "|ERROR_PERCENT=" (rtos cross-error 2 4)
          "|TOLERANCE_PERCENT=0.5"))
      (if (> cross-error 0.5)
        (progn
          (setq *p2dwg-scale-status* "FAILED")
          (${u}-batch-log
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
    (${u}-batch-log
      (strcat "SCALE_REFERENCE_CROSSCHECK_SKIPPED|SOURCE_${m}.pdf|"
        (itoa *p2dwg-source-page*) "|OTHER_STANDARD_NOT_PRESENT"))
  )
  (setq *p2dwg-scale-status* "PLAN_VERIFIED")
  (${u}-batch-log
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

(defun ${u}-calibrate-import (selection scaleFactor scaleMode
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
      (${u}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=FIXED_SHEET_PLAN_MISSING|MODE=" scaleMode))
      (p2dwg-raise "Automatic scale failed: no valid PDF page-size plan. No block placement or DWG save was attempted."))
    ((or (<= scaleFactor 0.0) (<= pageWidthMm 0.0) (<= pageHeightMm 0.0)
         (/= targetWidthMm 841.0) (/= targetHeightMm 594.0))
      (setq *p2dwg-scale-status* "FAILED")
      (${u}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=INVALID_FIXED_SHEET_INPUT"))
      (p2dwg-raise "Automatic scale failed: invalid scale or nonstandard sheet dimensions. No block placement or DWG save was attempted."))
  )
  (if (or (null selection) (= (sslength selection) 0))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${u}-batch-log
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
      (${u}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=TITLE_BLOCK_XREF_BOUNDS_UNAVAILABLE"))
      (p2dwg-raise "Automatic scale failed: the single approved title-block XREF could not be measured."))
  )
  (setq beforeBounds (${u}-selection-bounds selection))
  (if (null beforeBounds)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${u}-batch-log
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
      (${u}-batch-log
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
      (${u}-batch-log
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
      (${u}-batch-log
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
      (${u}-batch-log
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
      (${u}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=PAGE_ALIGNMENT_TO_TITLE_BLOCK_FAILED"))
      (p2dwg-raise "Automatic page alignment to the title-block XREF failed. No block placement or DWG save was attempted."))
  )
  (setq afterBounds (${u}-selection-bounds selection))
  (if (null afterBounds)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${u}-batch-log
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
      (${u}-batch-log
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
  (${u}-batch-log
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

(defun ${u}-cloud-vertices (min-x min-y max-x max-y / step-x step-y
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

(defun ${u}-make-review-cloud (bounds item category block / min-x min-y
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
  (${u}-ensure-layer "PID-REVIEW-CLOUD" 1 35 "CONTINUOUS")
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
        (${u}-cloud-vertices min-x min-y max-x max-y)
      )
    )
  )
  (${u}-tag-page-entity cloud)
  (${u}-tag-review-entity cloud "RED_REVISION_CLOUD" item category block)
  cloud
)

(defun ${u}-category-for-source-layer (source-layer / suffix)
  (setq suffix
    (if source-layer (${u}-source-layer-suffix source-layer) nil))
  (cond
    ((equal suffix "EQUIP") "equipment")
    ((equal suffix "INST") "instrument")
    ((equal suffix "PIPE_INLINE") "inline component")
    (T nil)
  )
)

(defun ${u}-choose-approved-symbol (category / options index choice mask-note)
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

(defun ${u}-review-unsupported (imported / answer selection bounds index entity
                                            selection-index category block-name target-layer
                                            center fallback item choice source-path mask-boundary
                                            wipeout block-asset-id exact-match-answer
                                              exact-match-confirmed required-fonts source-layer source-layers
                                             rotation identity-confirmed overlay-answer ede-record stable-id
                                              attribute-plan candidate-id order-result)
  (${u}-prepare-source-layer-review)
  (${u}-ensure-layer "PID-PROVISIONAL-FALLBACK" 1 35 "CONTINUOUS")
  (initget "Yes No")
  (setq answer
    (getkword
      "\\nDo you want to replace any PDF-imported symbols with approved Legends Library blocks on this page? [Yes/No] <No>: "
    )
  )
  (if (null answer) (setq answer "No"))
  (progn
      (${u}-batch-log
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
            (${u}-prepare-source-layer-review)
            (setq selection (ssget))
            (if selection
              (progn
                ; Text has its own confirmation/attribute association path.
                (setq selection (${u}-geometry-only-selection selection))
                (setq source-layers (${u}-selection-source-layers selection))
                (setq bounds
                  (if (and source-layers (${u}-source-selection-p selection imported))
                    (${u}-selection-bounds selection)
                    nil))
                (if (null bounds)
                  (prompt "\\nSelect only live PDF_ source entities from this page, including any fills that belong to this one symbol. The selection was not changed.")
                  (progn
                    (setq wipeout nil stable-id nil ede-record nil)
                    (setq category
                      (${u}-category-for-source-layers source-layers))
                    (if (null category)
                      (progn
                        (prompt
                          (strcat
                            "\\nSelected PDF layer names do not identify the symbol category: "
                            (vl-princ-to-string source-layers)
                            ". Choose by the visible item only if you are sure."))
                        (setq category (${u}-choose-source-category))
                      )
                    )
                    (setq source-layer
                      (if category
                        (${u}-source-layer-for-category category)
                        nil))
                    (if category
                      (setq choice (${u}-choose-approved-symbol category))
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
                      (${u}-batch-log
                        (strcat "BLOCK_SELECTION_CONFIRMED|" *p2dwg-source-alias* "|"
                          (itoa *p2dwg-source-page*) "|CATEGORY=" category
                          "|BLOCK=" block-asset-id "|" block-name "|" target-layer))
                    )
                    (setq item
                      (strcat
                        "REV-${String(t).padStart(2,"0")}-"
                        (${u}-pad-page index)
                      )
                    )
                    (${u}-record-mapping selection "CANDIDATE" item nil)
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
                            (${u}-batch-log
                              (strcat "FAILED: approved target layer is unavailable|"
                                block-asset-id "|" target-layer))
                            (prompt "\\nThe approved target layer is not available. Source geometry will be preserved and clouded.")
                          )
                          ((not (findfile source-path))
                            (${u}-batch-log
                              (strcat "FAILED: approved block source is missing|" block-asset-id "|" source-path))
                            (prompt "\\nThe approved block DXF/DWG is missing from the runner folder. Source geometry will be preserved and clouded.")
                          )
                          ((and source-layer
                                (not (${u}-source-target-layer-compatible-p source-layer target-layer)))
                            (${u}-batch-log
                              (strcat "FAILED: incompatible source/approved layer|" source-layer "|" target-layer))
                            (prompt "\\nThe approved target layer is incompatible with this PDF source layer. Source stays visible for review.")
                          )
                          (T
                            (setq rotation (getangle "\\nApproved block rotation angle <0>: "))
                            (if (null rotation) (setq rotation 0.0))
                            (setq fallback
                              (${u}-insert-approved-block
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
                          (${u}-make-valve-wipeout mask-boundary fallback target-layer)
                        )
                        (if wipeout
                          (progn
                            (${u}-tag-page-entity wipeout)
                            (${u}-tag-review-entity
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
                            (setq ede-record (${u}-choose-ede-record source-layer))
                            (if ede-record
                              (progn
                                (setq stable-id (strcase (car ede-record)))
                                 (setq candidate-id
                                   (strcat *p2dwg-source-alias* "#" (itoa *p2dwg-source-page*)
                                     ":" (cdr (assoc 5 (entget (ssname selection 0))))))
                                (setq exact-match-confirmed
                                  (${u}-archive-replaced-source
                                    selection source-layer stable-id (nth 1 ede-record)
                                    fallback block-asset-id target-layer rotation wipeout))
                                 (if exact-match-confirmed
                                   (progn
                                     ; Body placement is independently verified first.
                                     ; Label width must never become a geometry-fit signal.
                                     (setq attribute-plan
                                       (${u}-prepare-attributes fallback ede-record bounds imported
                                         block-asset-id candidate-id))
                                     (${u}-commit-attributes attribute-plan fallback ede-record block-asset-id candidate-id))
                                   (progn
                                     (${u}-attribute-summary fallback ede-record block-asset-id candidate-id "NEEDS_REVIEW")))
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
                        (${u}-tag-page-entity fallback)
                        (${u}-tag-review-entity
                          fallback
                          (if exact-match-confirmed
                            "CONFIRMED_BLOCK_MAPPING"
                            "PROVISIONAL_SAME_CATEGORY_FALLBACK"
                          )
                          item category block-name
                        )
                        (${u}-record-mapping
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
                    (${u}-record-mapping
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
                        (${u}-tag-review-entity
                          entity "UNSUPPORTED_SOURCE_RETAINED" item category block-name))
                      (setq selection-index (1+ selection-index))
                    )
                    (if (not (and exact-match-confirmed fallback))
                      (${u}-make-review-cloud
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
        (${u}-batch-log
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

${T2(u)}
${D2(u)}
${N2(u)}
${C2(u)}
${A2(u)}
${b2(u,A)}
${f2(t,r)}
`,N=O.indexOf(`(defun ${u}-manual-reference-calibration-archive`),k=O.indexOf(`(defun ${u}-calibrate-import`);return N<0||k<N?O:`${O.slice(0,N)}${O.slice(k)}`}function q2(t,r,s){const o=t.map((p,g)=>{const f=g+1;return{documentNumber:f,sourceId:p.sourceId??`SOURCE_${String(f).padStart(2,"0")}`,sourceFile:`SOURCE_${String(f).padStart(2,"0")}.pdf`,sourceName:p.sourceName??`PDF ${f}`,sha256:p.sourceHash??"",pageCount:p.pageCount,pageDrawingNames:p.pageDrawingNames}}),l=t.flatMap((p,g)=>(p.pageSizesPoints??[]).flatMap((f,m)=>{const y=w2(f);return!y||!x2(f,y).valid?[{documentNumber:g+1,pageNumber:m+1,scaleFactor:1,method:"FIXED_SHEET_SIZE",pageWidthMm:0,pageHeightMm:0,targetWidthMm:841,targetHeightMm:594}]:[{documentNumber:g+1,pageNumber:m+1,scaleFactor:y.scaleFactor,method:y.method,pageWidthMm:y.pageWidthMm,pageHeightMm:y.pageHeightMm,targetWidthMm:y.targetWidthMm,targetHeightMm:y.targetHeightMm}]}));return u2(o,!!r,s,l)}function M2(){return`param(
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
`}function $2(t,r){const s=g=>{const f=[2166136261,2654435769,2246822507,3266489909],m=[16777619,1540483477,668265261,374761393];for(const y of g)for(let u=0;u<f.length;u+=1)f[u]=Math.imul(f[u]^y,m[u])>>>0;return f.map(y=>y.toString(16).padStart(8,"0")).join("")},o=t.map((g,f)=>[f+1,g.sourceHash?.toLowerCase()??s(g.pdfBytes),g.pageCount,g.discipline,g.sourceId??"",g.sourceName??"",g.originalName??"",g.projectId??"",g.titleBlockGroupId??"",JSON.stringify(g.pageSizesPoints??[]),JSON.stringify(g.pageDrawingNames??[])].join("|")),l=[];for(const g of r)g.path==="RUN_BATCH.lsp"||g.path==="README_LOCAL_AUTOCAD.txt"||/^SOURCE_\d+\.pdf$/i.test(g.path)||l.push(`${g.path}|${g.content.length}|${s(g.content)}`);const p=["LOCAL_AUTOCAD_BATCH_V1",`RUNNER_BUILD|${bs}`,...o.map(g=>`JOB|${g}`),...l.map(g=>`FILE|${g}`)].join(`
`);return s(new TextEncoder().encode(p))}function F2(t,r){const s=t.map((l,p)=>`- PDF ${p+1} (${l.discipline}): ${l.pageCount} page(s) -> ${l.pageCount} native DWG file(s)`).join(`
`)+`

OUTPUT NAMES
Page DWGs use the reviewed drawing numbers entered in the browser, not equipment tags.
Duplicate names get a document/page suffix; existing DWGs are never overwritten.
Interactive batches require confirmation of every drawing number; unreadable labels must be entered manually.
Legacy non-interactive packages can still use fallback names marked FALLBACK_REVIEW.
See each PDF pageOutputs entry in batch_manifest.json for the exact filenames.
`;return`LOCAL AUTOCAD PDF-TO-DWG RUNNER
 ---------------------------------
Runner build: ${bs}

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
   filename matching the reviewed PDF drawing number (with a page suffix only
   when needed to prevent a duplicate name).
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
  lineweight, and linetype. Approved inserted block contents on layer 0 or an
  approved Legends layer also inherit ByLayer appearance, including nested
  blocks. Unknown internal layers retain their original properties. External
  references, the project title block and unmatched PDF geometry are excluded.
  Each successful imported block records APPROVED_BLOCK_APPEARANCE_VERIFIED.
  Block references and matched source objects use
  ByLayer properties. Manually reviewed Pipe Run segments also inherit the
  selected approved layer's color, linetype, and lineweight; PDF true-color
  overrides are removed only from those selected segments, with geometry
  checked unchanged. PDF_ source layer names and colors remain unchanged until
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
`}function U2(t,r=[],s=[],o=[],l){if(t.length===0||t.some(C=>!Number.isInteger(C.pageCount)||C.pageCount<1||!["PFD","P&ID"].includes(C.discipline)||!(C.pdfBytes instanceof Uint8Array)||C.pdfBytes.length===0||C.pageSizesPoints!==void 0&&(C.pageSizesPoints.length!==C.pageCount||C.pageSizesPoints.some(x=>!Number.isFinite(x.width)||!Number.isFinite(x.height)||x.width<=0||x.height<=0))||typeof C.sourceHash!="string"||!/^[a-f0-9]{64}$/i.test(C.sourceHash)||C.pageDrawingNames!==void 0&&(C.pageDrawingNames.length!==C.pageCount||C.pageDrawingNames.some(x=>x!==null&&typeof x!="string"))||C.sourceId!==void 0&&!C.sourceId.trim()||C.sourceName!==void 0&&!C.sourceName.trim()))throw new Error("Every runner PDF needs readable bytes and a verified SHA-256 source hash.");CS(t);const p=t.map((C,x)=>C.sourceId??`SOURCE_${String(x+1).padStart(2,"0")}`);if(new Set(p).size!==p.length)throw new Error("Each selected PDF must have a unique source ID before the runner can be prepared.");if(t.some(C=>(C.edeRecords??[]).some(x=>!/^[0-9A-F]{32}$/i.test(x.stableId)||typeof x.itemTag!="string"||!x.type.trim()||Object.entries(x.fields??{}).some(([O,N])=>!Bi.includes(O)||typeof N!="string")||!Number.isInteger(x.pageNumber)||x.pageNumber<1||x.pageNumber>C.pageCount)))throw new Error("An EDE link in the AutoCAD runner is invalid. Reopen the EDE record and prepare a fresh runner.");if(t.some(C=>(C.conflictingTags??[]).some(x=>typeof x!="string")))throw new Error("The runner duplicate-tag registry is invalid.");const g=new Set(t.map(C=>C.titleBlockGroupId?.trim()??""));if(g.size>1)throw new Error("Prepare one AutoCAD runner per group so each batch uses only its own title block.");const f=[...g][0]??"";if(f){if(!l||l.groupId!==f)throw new Error("Upload a standalone DWG title block for the selected group before preparing its AutoCAD runner.");const C=new Set(t.map(O=>O.discipline));if(C.size!==1)throw new Error("Prepare separate PFD and P&ID runners so each workspace keeps its own shared title block.");if(l.workspaceType!==[...C][0])throw new Error(`The selected title block belongs to ${l.workspaceType}; choose the matching workspace title block.`);if(!(l.content instanceof Uint8Array)||!l.content.length)throw new Error("The selected group title block is not a valid AutoCAD DWG file.");const x=new TextDecoder().decode(l.content.subarray(0,6));if(!/^AC10\d{2}$/.test(x))throw new Error("The selected group title block is not a valid AutoCAD DWG file.");if(l.titleBlockPath!=="PROJECT_TITLE_BLOCK.dwg"||l.xrefName!=="P2DWG_PROJECT_TITLE_BLOCK"||!l.titleBlockId.trim()||!Number.isInteger(l.version)||l.version<1||!Number.isFinite(l.expectedSize.widthMm)||!Number.isFinite(l.expectedSize.heightMm)||l.expectedSize.widthMm<=0||l.expectedSize.heightMm<=0)throw new Error("The project title-block record is incomplete. Save the title block again in the selected workspace.");if(l.expectedSize.widthMm!==xn.width||l.expectedSize.heightMm!==xn.height)throw new Error("The project title block must use the fixed 841 x 594 mm sheet size.")}else if(l)throw new Error("A project title block can only be used with PDFs from the same selected group.");const m=t.map(C=>r.filter(x=>(x.discipline===C.discipline||x.discipline==="Shared")&&(x.projectId?x.projectId===C.projectId:!0))),y=[...new Map(m.flat().map(C=>[`${C.blockAssetId}|${C.blockName}|${C.fallbackCategory}`,C])).values()];for(const C of y)if(C.fallbackCategory.trim().toLowerCase()==="valve"){if(!C.wipeoutBoundary)throw new Error(`Valve "${C.blockName}" has no reviewed body mask outline. Re-review the valve in the Legends Library before preparing the AutoCAD runner.`);try{ms(C.wipeoutBoundary.map(([x,O])=>`${x},${O}`).join(";"))}catch(x){throw new Error(`Valve "${C.blockName}" has an invalid reviewed body mask outline. ${x instanceof Error?x.message:"Re-review the valve mask."}`)}}const u=new Set(s.map(C=>C.id));if(y.some(C=>!u.has(C.blockAssetId)))throw new Error("An approved symbol refers to a missing locally extracted block drawing.");if(y.some(C=>!C.targetLayer.trim()||C.targetLayer.trim().toUpperCase()==="0"))throw new Error("Every approved block needs an approved non-zero target CAD layer before the AutoCAD runner can be prepared.");const b=new Map,v=new Map,E=new Map,R=new Map,T=[...new Set(y.map(C=>C.blockAssetId))];T.forEach((C,x)=>{const O=s.find(k=>k.id===C),N=`CAD_SYMBOLS/SYMBOL_${String(x+1).padStart(3,"0")}`;if(O.format==="DXF"){const k=co(O.content).content,P=new rf(k).nativeAssetInfo();v.set(C,`${N}.dxf`),b.set(C,`${N}.dxf`),E.set(C,P.requiredShapeFonts),R.set(C,k)}else b.set(C,`${N}.dwg`),v.set(C,`${N}.dwg`),E.set(C,[])});const S=tf(t),A={schemaVersion:1,runnerBuildVersion:bs,pdfs:t.map((C,x)=>({sourceId:C.sourceId??`SOURCE_${String(x+1).padStart(2,"0")}`,sourceFile:`SOURCE_${String(x+1).padStart(2,"0")}.pdf`,originalName:C.originalName??C.sourceName??`PDF ${x+1}`,originalAlias:C.sourceName??`PDF ${x+1}`,sha256:C.sourceHash.toLowerCase(),pageCount:C.pageCount,pageOutputs:S[x].map((O,N)=>({page:N+1,outputDwg:O,drawingName:C.pageDrawingNames?.[N]??null,namingStatus:C.drawingNumbersReviewed?"CONFIRMED_DRAWING_NUMBER":C.pageDrawingNames?.[N]?"DETECTED_LABEL":"FALLBACK_REVIEW"}))}))},I=[{path:"RUN_BATCH.lsp",content:new Uint8Array},{path:"batch_manifest.json",content:new TextEncoder().encode(JSON.stringify(A,null,2))},{path:"VERIFY_BATCH.ps1",content:new TextEncoder().encode(M2())},...l?[{path:"PROJECT_TITLE_BLOCK.dwg",content:l.content},{path:"PROJECT_TITLE_BLOCK_SCOPE.txt",content:new TextEncoder().encode(_2(l))}]:[],...s.filter(C=>T.includes(C.id)).map(C=>({path:v.get(C.id),content:R.get(C.id)??C.content})),...y.length?[{path:"CAD_BLOCK_GEOMETRY_INDEX.json",content:new TextEncoder().encode(JSON.stringify({schemaVersion:1,localOnly:!0,note:"Descriptors are local geometry data, not validated match signatures. Missing or empty descriptors require re-importing the extraction ZIP with its overview DXF or reviewing unsupported geometry.",blocks:y.map(C=>{const x=s.find(P=>P.id===C.blockAssetId),O=x?.geometryDescriptor??null,k=!!(O?.primitives.length&&O.bounds)?"INDEXED":x?.geometryIndexError??(O?"EMPTY_OR_UNSUPPORTED":"OVERVIEW_DXF_REQUIRED");return{blockAssetId:C.blockAssetId,blockName:C.blockName,category:C.fallbackCategory,discipline:C.discipline,targetLayer:C.targetLayer,targetLayerRules:o.find(P=>P.category==="layer"&&P.name.trim().toLowerCase()===C.targetLayer.trim().toLowerCase())?.detail??null,projectScope:C.projectId?"project":"company",indexStatus:k,indexError:x?.geometryIndexError??null,geometry:O}})},null,2))}]:[],...t.flatMap((C,x)=>{const O=String(x+1).padStart(2,"0"),N=r.filter(X=>(X.discipline===C.discipline||X.discipline==="Shared")&&(X.projectId?X.projectId===C.projectId:!0)&&X.blockAssetId&&b.has(X.blockAssetId)).map(X=>{const ae=b.get(X.blockAssetId),de=ae.split("/").at(-1)?.replace(/\.(?:dwg|dxf)$/i,"")??"APPROVED_SYMBOL",ve=s.find(se=>se.id===X.blockAssetId)?.geometryDescriptor;return{...X,blockName:de,sourcePath:ae,requiredShapeFonts:E.get(X.blockAssetId)??[],autoPlacementSignature:ve?RA(ve):null}}),k=o.filter(X=>(X.discipline===C.discipline||X.discipline==="Shared")&&(X.projectId?X.projectId===C.projectId:!0)),P=eb(k,C.projectId,C.requireLegendsLibrary);if(C.requireLegendsLibrary){const X=["f_Pipe_Pri","f_Inst","f_gen_Text"].filter(ae=>!P.some(de=>de.category==="layer"&&de.name.toUpperCase()===ae.toUpperCase()));if(X.length)throw new Error(`LEGENDS_LIBRARY_INCOMPLETE: required reviewed layers are missing: ${X.join(", ")}. No approximate layer defaults were substituted.`)}const te=N.find(X=>!P.some(ae=>ae.category==="layer"&&ae.name.toLowerCase()===X.targetLayer.toLowerCase()));if(te)throw new Error(`Approved CAD layer "${te.targetLayer}" is not included in this runner page's approved standards.`);return[{path:`DOC_${O}.lsp`,content:new TextEncoder().encode(j2(x+1,C.pageCount,N,P,C.edeRecords??[],so(C.attributeRules??[]),C.conflictingTags??[],C.requireLegendsLibrary??!1))},{path:`SOURCE_${O}.pdf`,content:C.pdfBytes}]})];I.push({path:"CAD_STANDARDS_MANIFEST.json",content:new TextEncoder().encode(JSON.stringify({schemaVersion:1,localOnly:!0,fontPolicy:"ARIAL_NARROW",sheetSizeMm:xn,documents:t.map((C,x)=>{const O=eb(o.filter(N=>(N.discipline===C.discipline||N.discipline==="Shared")&&(!N.projectId||N.projectId===C.projectId)),C.projectId,C.requireLegendsLibrary);return{documentNumber:x+1,discipline:C.discipline,policy:C.requireLegendsLibrary?"STRICT_LEGENDS_LIBRARY":"COMPATIBILITY_DEFAULTS",counts:Object.fromEntries(["layer","linetype","textStyle","dimensionStyle"].map(N=>[N,O.filter(k=>k.category===N).length])),standards:O}})},null,2))});const L=$2(t,I);return I[0].content=new TextEncoder().encode(q2(t,l,L)),I.push({path:"README_LOCAL_AUTOCAD.txt",content:new TextEncoder().encode(F2(t,!!l))}),I}function B2(t,r=[],s=[],o=[],l,p){return eT(U2(t,r,s,o,l),p)}const kv={name:$p,category:"layer",detail:`color=${Lv};lineweight=-3;linetype=CONTINUOUS`,discipline:"Shared"},z2=[kv,{name:"f_Pipe_Inline",category:"layer",detail:"color=60;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Equip",category:"layer",detail:"color=80;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Equip_Int",category:"layer",detail:"color=74;lineweight=-3;linetype=HIDDEN2",discipline:"Shared"},{name:"f_gen_Text",category:"layer",detail:"color=50;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"ATT_HID",category:"layer",detail:"color=11;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Misc",category:"layer",detail:"color=9;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Inst",category:"layer",detail:"color=115;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Elec",category:"layer",detail:"color=115;lineweight=-3;linetype=HIDDEN2",discipline:"Shared"},{name:"f_Vendor",category:"layer",detail:"color=164;lineweight=-3;linetype=CENTER2",discipline:"Shared"},{name:"f_Batt_Lim",category:"layer",detail:"color=194;lineweight=-3;linetype=PHANTOM2",discipline:"Shared"},{name:"f_gen_Hatch",category:"layer",detail:"color=7;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"FIRE",category:"layer",detail:"color=22;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"F_FIRE_SAFETY",category:"layer",detail:"color=1;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"}],Y2=[{name:"HIDDEN2",category:"linetype",detail:"description=Hidden (.5x);patternLength=4.7625;pattern=(3.175,-1.5875);patternFlags=(0,0)",discipline:"Shared"},{name:"CENTER2",category:"linetype",detail:"description=Center (.5x);patternLength=28.575;pattern=(19.05,-3.175,3.175,-3.175);patternFlags=(0,0,0,0)",discipline:"Shared"},{name:"PHANTOM2",category:"linetype",detail:"description=Phantom (.5x);patternLength=31.75;pattern=(15.875,-3.175,3.175,-3.175,3.175,-3.175);patternFlags=(0,0,0,0,0,0)",discipline:"Shared"}];function Jy(t){return`${t.category}:${t.name.trim().toUpperCase()}`}function eb(t,r,s=!1){const o=s?[]:[...z2,...Y2],l=new Map;for(const f of o)l.set(Jy(f),f);const p=new Map,g=f=>(f.projectId===r&&f.projectId?2:0)+(f.discipline==="Shared"?0:1);for(const f of t){if(f.projectId&&f.projectId!==r)continue;const m=Jy(f),y=p.get(m);if(y&&g(y)===g(f)&&y.detail!==f.detail)throw new Error(`Conflicting approved Legends ${f.category} records named "${f.name}". No arbitrary record was selected.`);(!y||g(f)>g(y))&&p.set(m,f)}for(const[f,m]of p)l.set(f,m);return[...l.values()].map(H2)}function H2(t){if(t.category!=="layer"||t.name.trim().toLowerCase()!==kv.name.toLowerCase())return t;const r=t.detail.split(";").map(o=>o.trim()).filter(Boolean),s=r.findIndex(o=>/^linetype\s*=/i.test(o));return s>=0?r[s]="linetype=CONTINUOUS":r.push("linetype=CONTINUOUS"),{...t,detail:r.join(";")}}function tb(t,r){const s=t.match(new RegExp(`(?:^|;)${r}=\\(([^)]*)\\)`,"i"));if(!s)return null;const o=s[1].trim();return!o||/^nil$/i.test(o)?[]:o.split(/[\s,]+/)}function V2(t,r){const s=t.match(new RegExp(`(?:^|;)${r}=(.*?)(?=;[A-Za-z][A-Za-z0-9_]*=|$)`,"i"));if(!s)return null;const o=[],l=/\(\s*(\d+)\s*\.\s*(?:"((?:\\.|[^"])*)"|([^\s)]+))\s*\)/g;let p;for(;(p=l.exec(s[1]))!==null;){const g=p[2]===void 0?p[3]:p[2].replaceAll('\\"','"').replaceAll("\\\\","\\");o.push({code:Number(p[1]),value:g})}return o}function ab(t,r){let s=0;for(const l of`${t.toUpperCase()}|${r?.toUpperCase()??""}`)s=s*31+l.charCodeAt(0)>>>0;return`P2DWG_${t.toUpperCase().replace(/[^A-Z0-9_-]/g,"_").slice(0,16)||"SHAPE"}_${s.toString(36).toUpperCase()}`}function Pv(t,r){const s=tb(r,"pattern"),o=tb(r,"patternFlags")??[];if(!s?.length||o.length>0&&o.length!==s.length)return null;const l=s.map(Number),p=o.map(Number);if(l.some(S=>!Number.isFinite(S))||l.every(S=>S===0)||l.reduce((S,A)=>S+Math.abs(A),0)<=0||p.some(S=>!Number.isInteger(S)))return null;const g=V2(r,"complexData"),f=new Map,m=/\(\s*"((?:\\.|[^"])*)"\s*\.\s*"((?:\\.|[^"])*)"\s*\)/g,y=r.match(/(?:^|;)shapeFonts=(.*)$/i);let u;if(y)for(;(u=m.exec(y[1]))!==null;)f.set(u[1].replaceAll('\\"','"').toUpperCase(),u[2].replaceAll('\\"','"'));const b=[];let v=0;for(let S=0;S<l.length;S+=1){const A=p[S]??0;let I=g?.findIndex((le,Ee)=>Ee>=v&&le.code===49)??-1;if(I<0||!g){if(A!==0)return null;b.push({length:l[S],flags:0,kind:"simple"});continue}const L=g[I];if(Math.abs(Number(L.value)-l[S])>1e-8)return null;const C=g[I+1];if(!C||C.code!==74)return null;const x=Number(C.value);if(!Number.isInteger(x)||x!==A)return null;if(v=I+2,x===0){b.push({length:l[S],flags:0,kind:"simple"});continue}if(!Number.isSafeInteger(x)||x<0)return null;const O=(x&2)===2,N=(x&4)===4;if(O===N)return null;const k=le=>{for(;v<g.length&&g[v].code!==le&&g[v].code!==49;)v+=1;if(v>=g.length||g[v].code!==le)return null;const Ee=g[v].value;return v+=1,Ee},P=k(75),te=P===null?Number.NaN:Number(P),X=k(340),ae=Number(k(46)),de=Number(k(50)),ve=Number(k(44)),se=Number(k(45)),F=O?k(9):null,K=X?f.get(X.toUpperCase()):void 0;if(!Number.isInteger(te)||N&&te<=0||O&&te!==0||!X||!K||![ae,de,ve,se].every(Number.isFinite)||ae<=0||N&&!/^[a-z0-9_.-]+\.shx$/i.test(K)||O&&!/^[a-z0-9 _.-]+$/i.test(K))return null;if(O){if(!F?.trim())return null;b.push({length:l[S],flags:x,kind:"text",text:F,styleName:ab(t,K),fontFile:K,scale:ae,rotation:de,offsetX:ve,offsetY:se})}else b.push({length:l[S],flags:x,kind:"shape",shapeNumber:te,styleName:ab(t,K),shapeFile:K,scale:ae,rotation:de,offsetX:ve,offsetY:se})}const E=l.reduce((S,A)=>S+Math.abs(A),0),R=r.match(/(?:^|;)patternLength=([^;]+)/i)?.[1],T=R===void 0?E:Number(R);return!Number.isFinite(T)||T<=0||Math.abs(T-E)>Math.max(1e-7,E*1e-7)?null:{patternLength:T,segments:b}}function G2(t){const r=new Set(["CONTINUOUS","BYLAYER","BYBLOCK"]),s=new Map(t.filter(o=>o.category==="linetype").map(o=>[o.name.trim().toUpperCase(),o]));for(const o of t.filter(l=>l.category==="layer")){const l=o.detail.match(/(?:^|;)linetype=([^;]+)/i)?.[1]?.trim();if(!l||r.has(l.toUpperCase()))continue;const p=s.get(l.toUpperCase());if(!p||!Pv(p.name,p.detail))throw new Error(`Layer "${o.name}" requires linetype "${l}", but its complete supported definition is not approved. Review/re-extract that linetype first; the runner will not silently substitute Continuous.`)}}function tt(t){return`"${t.replaceAll("\\","\\\\").replaceAll('"','\\"')}"`}function nc(t){if(!Number.isFinite(t))throw new Error("An approved block has a non-finite geometry signature. Re-index it before preparing the runner.");return Number(t.toFixed(8)).toString()}function X2(t,r){return t===null||t.has(r)}function W2(t,r){return r===null?[...t]:t.filter(s=>r.has(s))}function K2(t,r,s){const o=new Set(t??r);return o.has(s)?o.delete(s):o.add(s),o}function Z2(t,r,s){if(t===null)return null;const o=new Set(s),l=new Set([...t].filter(p=>o.has(p)));for(const p of s)r.has(p)||l.add(p);return l}const va=(t,r,s="")=>t.find(o=>o.code===r)?.value.trim()??s,mi=t=>`"${t.replaceAll("\\","\\\\").replaceAll('"','\\"')}"`,sp=t=>t.replaceAll("\\","/").split("/").at(-1)??t,Ai=t=>{const r=Number(t);if(!t.trim()||!Number.isFinite(r))throw new Error("Legends DXF contains an invalid numeric table property.");return r},Q2=t=>t>=40&&t<=99&&t!==70||t>=140&&t<=149||t>=170&&t<=179||t>=270&&t<=299||t>=370&&t<=389||t>=420&&t<=429||t>=440&&t<=459,J2=t=>t.code>=50&&t.code<=58?Ai(t.value)*Math.PI/180:Ai(t.value),nb=t=>`(${t.code} . ${J2(t)})`;function eD(t,r){const s=new rf(t),o=[...s.tables.values()].flatMap(f=>f.records),l=new Map(o.map(f=>[va(f,va(f,0)==="DIMSTYLE"?105:5).toUpperCase(),f])),p=[],g=(f,m,y)=>{p.push({category:f,name:m,detail:y,discipline:r.discipline,sourceId:r.id})};for(const f of s.tables.get("LAYER")?.records??[]){const m=va(f,2);if(va(f,420))throw new Error(`Legends layer "${m}" uses TrueColor; explicit ACI conversion approval is required instead of silently dropping its color.`);g("layer",m,s.layerDetails(m))}for(const f of s.tables.get("STYLE")?.records??[]){const m=va(f,2);m&&g("textStyle",m,`font=${sp(va(f,3))};bigfont=${sp(va(f,4))};height=${va(f,40,"0")};width=${va(f,41,"1")};oblique=${Ai(va(f,50,"0"))*Math.PI/180}`)}for(const f of s.tables.get("LTYPE")?.records??[]){const m=f.filter(v=>v.code===49).map(v=>Ai(v.value)),y=f.filter(v=>v.code===74).map(v=>Ai(v.value)),u=f.filter(v=>[9,40,44,45,46,49,50,73,74,75,340].includes(v.code)).map(v=>[9,340].includes(v.code)?`(${v.code} . ${mi(v.value.trim())})`:nb(v)),b=f.filter(v=>v.code===340).map(v=>{const E=l.get(v.value.trim().toUpperCase());if(!E)throw new Error(`Legends linetype "${va(f,2)}" has an unresolved complex-linetype style reference.`);return`(${mi(v.value.trim())} . ${mi(sp(va(E,3)))})`});g("linetype",va(f,2),`description=${va(f,3).replaceAll(";"," ")};patternLength=${va(f,40,"0")};pattern=(${m.join(" ")});patternFlags=(${y.join(" ")});complexData=(${u.join(" ")});shapeFonts=(${b.join(" ")})`)}for(const f of s.tables.get("DIMSTYLE")?.records??[]){const m=[],y=[],u=[];let b=!1;for(const v of f){if(v.code===1001){b=!0;continue}if(!(b&&v.code>=1e3&&v.code<=1071)&&(b=!1,![-1,0,2,5,70,100,102,105,330].includes(v.code)))if(Q2(v.code))m.push(nb(v));else if([3,4].includes(v.code))m.push(`(${v.code} . ${mi(v.value)})`);else if(v.code>=340&&v.code<=347){const E=l.get(v.value.trim().toUpperCase()),R=E?va(E,2):"";R?y.push(`(${v.code} . ${mi(R)})`):u.push(v.code)}else u.push(v.code)}g("dimensionStyle",va(f,2),`format=DXF_PROPERTIES_V1;recordComplete=1;dxfData=(${m.join(" ")});resources=(${y.join(" ")});unsupportedCodes=(${u.join(" ")})`)}return p}async function tD(t,r,s,o,l){const p=o.filter(E=>E.category==="company-standard"&&E.format==="DXF"&&["Shared",s].includes(E.discipline)),g=p.filter(E=>E.standardsMaster),f=g.length?g:p.length===1?p:[],m=ov(f.length?{...t,companyItems:[]}:t,r,s).map(E=>{const R=T=>E.fields.find(S=>S.label===T)?.value.trim()??"";return{name:R("CAD name"),category:E.category,detail:R("Extracted details"),discipline:R("Source discipline"),libraryItemId:E.id,sourceId:R("Source drawing ID"),...E.projectId?{projectId:E.projectId}:{}}});if(!f.length){if(p.length>1)throw new Error("LEGENDS_SOURCE_REQUIRED: select one or more saved DXFs as global Legends masters once in the Legends Library. The selected standards will be combined for every matching project.");return FS(t,r,s),m}const y=new Map,u=E=>`${E.category}:${E.name.toUpperCase()}`,b=E=>E.discipline===s?1:0;for(const E of f){if(E.bytes>50*1024*1024)throw new Error(`The selected Legends DXF "${E.label}" exceeds the supported 50 MB table-reader limit.`);const R=eD(await l(E.id),E);for(const T of R){const S=u(T),A=y.get(S);if(A){const L=A.detail!==T.detail?[...new Set([...A.conflictSourceIds??[],...A.sourceId?[A.sourceId]:[],E.id])]:A.conflictSourceIds,C=b(T)>=b(A)?T:A;y.set(S,{...C,...L?.length?{conflictSourceIds:L}:{}})}else y.set(S,T)}}const v=new Map(y);for(const E of m)r&&E.projectId===r&&v.set(u(E),E);return[...v.values()]}function aD(t,r,s=""){const o=t.filter(y=>y.reviewStatus==="reviewed"&&y.sourceKind==="extracted-dwg"&&(y.scope!=="project"||!!(s&&y.projectId===s))),l=(y,u)=>y.fields.find(b=>b.label===u)?.value?.trim()??"",p=o.filter(y=>[r,"Shared"].includes(l(y,"Source discipline"))),g=p.filter(y=>y.category==="layer"&&l(y,"CAD name")&&l(y,"CAD name").toUpperCase()!=="0"),f=new Set(g.map(y=>l(y,"CAD name").toLowerCase()));return{symbols:p.filter(y=>y.category==="symbol"&&["Source drawing ID","Block asset ID","Block name","Fallback category"].every(u=>l(y,u))&&f.has(l(y,"Target CAD layer").toLowerCase())).length,layers:g.length,textStyles:p.filter(y=>y.category==="textStyle").length,otherDisciplineSymbols:o.filter(y=>y.category==="symbol"&&["PFD","P&ID"].includes(l(y,"Source discipline"))&&l(y,"Source discipline")!==r).length}}const Fp=1024*1024,nD=500*Fp;function Fr(t){return t<1024?`${t} B`:t<Fp?`${(t/1024).toFixed(1)} KB`:`${(t/Fp).toFixed(1)} MB`}function rD(t){const r=t.type.split(";",1)[0].trim().toLowerCase(),s=t.name.trim().toLowerCase().endsWith(".pdf");return r==="application/pdf"||s}async function sD(t){const[r,s]=await Promise.all([Sn(()=>import("./pdf-TYrZqVzP.js"),[]),Sn(()=>import("./pdf.worker.min-_6FNnbPK.js"),[])]);r.GlobalWorkerOptions.workerSrc=s.default;const o=r.getDocument({data:new Uint8Array(t.slice(0))});try{return(await o.promise).numPages}finally{await o.destroy().catch(()=>{})}}async function oD(t,r){const[s,o]=await Promise.all([Sn(()=>import("./pdf-TYrZqVzP.js"),[]),Sn(()=>import("./pdf.worker.min-_6FNnbPK.js"),[])]);s.GlobalWorkerOptions.workerSrc=o.default;const p=await s.getDocument({data:new Uint8Array(t.slice(0))}).promise;try{const g=[],f=[];for(let m=1;m<=p.numPages;m+=1){r?.(m,p.numPages);const y=await p.getPage(m),u=y.getViewport({scale:1});g.push({width:u.width,height:u.height});const b=await y.getTextContent(),v=[];for(const E of b.items)"str"in E&&v.push({text:E.str,x:E.transform[4],y:E.transform[5],width:E.width,height:E.height||Math.hypot(E.transform[2],E.transform[3])});for(const E of await y.getAnnotations()){const R=E.contentsObj?.str?.trim(),T=E.rect;R&&Array.isArray(T)&&T.length===4&&v.push({text:R,x:T[0],y:T[1],width:Math.abs(T[2]-T[0]),height:Math.abs(T[3]-T[1])||1})}f.push(RS(v)),y.cleanup()}return{pageSizes:g,pageDrawingNames:f}}finally{await p.destroy().catch(()=>{})}}function iD({discipline:t,groups:r,selectedClientId:s,selectedClientLabel:o,onSelectClient:l,onCreateClientFolder:p}){const[g,f]=j.useState([]),[m,y]=j.useState(null),[u,b]=j.useState(!0),[v,E]=j.useState(""),[R,T]=j.useState(0),[S,A]=j.useState([]),[I,L]=j.useState(null),[C,x]=j.useState(null),[O,N]=j.useState(null),[k,P]=j.useState(null),[te,X]=j.useState(0),[ae,de]=j.useState(1),[ve,se]=j.useState(null),[F,K]=j.useState(""),[le,Ee]=j.useState(""),[q,ee]=j.useState([]),[z,V]=j.useState(0),[oe,ge]=j.useState(""),[ye,ze]=j.useState(null),[Ce,gt]=j.useState(null),[at,At]=j.useState(!1),[Je,Ft]=j.useState(!1),[Qt,U]=j.useState(""),[pe,me]=j.useState(!1),[Y,fe]=j.useState({technology:"",project:"",client:""}),[Te,be]=j.useState(!1),[je,$e]=j.useState(""),[Fe,Be]=j.useState(null),[it,xe]=j.useState(null),[nt,st]=j.useState(!1),[sa,Jt]=j.useState(""),[an,Ta]=j.useState("1"),xt=j.useRef([]),Lt=j.useRef(null),kt=j.useRef(null),pa=j.useRef(null),za=j.useRef(null),Ke=j.useRef(!0),oa=j.useRef(!1),Gt=j.useRef(0),ja=j.useRef(new Set),Xt=j.useRef(t);Xt.current=t;const Ya=typeof globalThis.crypto?.subtle<"u",fa=j.useMemo(()=>Yb(r),[r]),Pt=j.useMemo(()=>{const M=new Set(W2(g.map(ue=>ue.id),m));return g.filter(ue=>M.has(ue.id))},[m,g]),qe=JSON.stringify([t,Pt.map(M=>[M.id,M.hash,M.pageCount])]),ia=Fe?.signature===qe?Fe:null,Ut=j.useMemo(()=>JSON.stringify({discipline:t,mappingProjectId:F,titleBlockGroupId:le,titleBlockId:Ce?.titleBlockId??null,titleBlockVersion:Ce?.version??null,sourceRevision:te,sources:Pt.map(M=>[M.id,M.hash,M.alias,M.originalName]),drawingNumberReview:ia}),[t,F,le,Ce?.titleBlockId,Ce?.version,Pt,te,ia]);j.useEffect(()=>{!it||it.inputSignature===Ut||(xe(null),$e("Runner inputs changed. Prepare a new ZIP before downloading the current selection."))},[it,Ut]),j.useEffect(()=>()=>{it&&URL.revokeObjectURL(it.url)},[it]);const lt=it?.inputSignature===Ut?it:null;j.useEffect(()=>{!lt||za.current===lt.url||(za.current=lt.url,kt.current?.click(),$e(`Runner ZIP download started: ${lt.filename} (${Fr(lt.bytes)}). Check your browser’s Downloads list.`))},[lt]);const vt=()=>y(null),Bt=()=>y(new Set),Dn=M=>{y(ue=>K2(ue,g.map(we=>we.id),M))},Ha=M=>{M.preventDefault();try{p(Y),me(!1),fe({technology:"",project:"",client:""}),$e(`${t} client folder created and selected. Upload its title block DWG below.`)}catch(ue){$e(ue instanceof Error?ue.message:"The client folder could not be created.")}};j.useEffect(()=>{if(Ee(s),!s){K("");return}try{const M=qn();K(M.projects[s]?s:"")}catch{K("")}},[s]);const zt=j.useCallback((M,ue)=>{if(!Ke.current)return;Gt.current+=1;const we=Gt.current;A(Re=>[...Re.slice(-5),{id:we,kind:M,text:ue}])},[]);j.useEffect(()=>{const M=()=>{try{const ue=qn(),we=s&&ue.projects[s]?[s]:[];ee(we.map((Re,Me)=>({id:Re,label:fa.find(We=>We.id===Re)?.label??`Project ${String(Me+1).padStart(2,"0")}`}))),ze(aD([...ue.companyItems,...F?ue.projects[F]?.items??[]:[]],t,F)),ge(new Date().toLocaleTimeString())}catch(ue){ze(null),zt("error",ue instanceof Error?ue.message:"The approved CAD library could not be loaded.")}};return M(),window.addEventListener("focus",M),window.addEventListener("storage",M),window.addEventListener(_i,M),()=>{window.removeEventListener("focus",M),window.removeEventListener("storage",M),window.removeEventListener(_i,M)}},[zt,fa,t,F,z,s]),j.useEffect(()=>{let M=!0;return gt(null),U(""),le?(At(!0),Ry(le,t).then(ue=>{M&&gt(ue)}).catch(ue=>{M&&U(ue instanceof Error?ue.message:"The local project title block could not be read.")}).finally(()=>{M&&At(!1)}),()=>{M=!1}):(At(!1),()=>{M=!1})},[t,le]),j.useEffect(()=>{le&&!fa.some(M=>M.id===le)&&(Ee(""),gt(null),U(""))},[fa,le]);const ha=j.useCallback(async()=>{try{const[M,ue]=await Promise.all([gc(t),qA()]);if(!Ke.current||Xt.current!==t)return;const we=M.map(Me=>Me.id),Re=ja.current;y(Me=>Z2(Me,Re,we)),ja.current=new Set(we),f(M),T(ue),E("")}catch(M){Ke.current&&E(M instanceof Error?M.message:"Saved PDFs could not be loaded.")}finally{Ke.current&&b(!1)}},[t]),_a=async(M,ue,we,Re)=>{await ec(M.id,{analysisStatus:"extracting",analysisPagesDone:0,analysisRecordCount:0,analysisMessage:"",autocadStatus:"not-connected"}),Ke.current&&await ha();let Me;try{Me=await JA(ue,Re,we)}catch(Nt){throw we()?Nt:new ra("cancelled","EDE extraction paused.")}if(!we())throw new ra("cancelled","EDE extraction paused.");await $A(M.id,Me.pageText);const We=QA(Me.pageText),Et=i2(t==="PFD"?"pfd":"pid",{id:M.id,alias:M.alias},[...Me.candidates,...We]);Ke.current&&X(Nt=>Nt+1);const Ot=Me.pageText.some(Nt=>Nt.searchableText.trim()||Nt.ocrTiles.some(ga=>ga.trim())),St=Et.recordCount||Ot?"needs-review":"no-tags";return await ec(M.id,{analysisStatus:St,analysisPagesDone:Me.pages,analysisRecordCount:Et.recordCount,analysisMessage:Me.ocrPages?`Page text and OCR from ${Me.ocrPages} page(s) are saved locally. ${Me.candidates.length} tag candidate(s) and ${We.length} note(s) need review.`:`Page text is saved locally. ${Me.candidates.length} tag candidate(s) and ${We.length} note(s) need review.`,autocadStatus:"not-connected"}),{...Et,tagCount:Me.candidates.length,noteCount:We.length}};j.useEffect(()=>{Ke.current=!0,b(!0),N(null),de(1),ha();const M=()=>{ha()};return window.addEventListener("focus",M),()=>{window.removeEventListener("focus",M),Ke.current=!1,xt.current.forEach(ue=>{ue.cancelled=!0}),xt.current=[]}},[ha]),j.useEffect(()=>{if(oa.current)return;const M=new URLSearchParams(window.location.search).get("pdf"),ue=g.find(Me=>Me.id===M);if(!ue)return;const we=new URLSearchParams(window.location.search).get("record");we&&P(we),oa.current=!0,N(ue.id);const Re=Number(new URLSearchParams(window.location.search).get("page"));de(Number.isInteger(Re)&&Re>=1&&Re<=ue.pageCount?Re:1),window.setTimeout(()=>document.querySelector('[data-testid="panel-source-page"]')?.scrollIntoView({behavior:"smooth",block:"center"}),100)},[g]);const zn=async(M,ue,we)=>{const Re=t,Me=()=>!M.cancelled&&Ke.current&&Xt.current===Re;M.state="working";try{if(M.file.size>Op)throw new ra("too-large","A PDF is larger than 100 MB and was skipped.");const We=await M.file.arrayBuffer();if(!Me())return;let Et;try{Et=await sD(We)}catch(Nt){const ga=Nt?.name;throw ga==="PasswordException"?new Error("A PDF is password-protected. Remove the password and add it again."):ga==="InvalidPDFException"||ga==="FormatError"?new Error("A file is not a valid PDF, or it is damaged."):new Error("A PDF could not be read. It may be damaged.")}if(!Me())return;if(Et<1)throw new Error("A PDF has no pages.");let Ot;try{Ot=await np(We)}catch{throw new Error("Duplicate check is not supported in this browser, so the PDF was not saved.")}if(!Me())return;const St=await MA({discipline:Re,bytes:We,pageCount:Et,hash:Ot,originalName:M.file.name},Me);ue.pagesDone+=Et,Ke.current&&(L({total:we,done:ue.done,pagesDone:ue.pagesDone,active:1,phase:"extracting",currentAlias:St.alias,pageNow:0,pageTotal:Et}),await ha());try{const Nt=await _a(St,We,Me,(ga,mn)=>{Ke.current&&L(Nn=>Nn&&{...Nn,phase:"extracting",currentAlias:St.alias,pageNow:ga,pageTotal:mn})});Me()&&zt("info",`${St.alias}: ${Nt.tagCount} tag candidate(s) and ${Nt.noteCount} PDF note(s) were added to EDE for review. Full page text is saved locally; AutoCAD is not connected.`)}catch(Nt){const ga=Nt instanceof ra&&Nt.code==="cancelled",mn=ga?"Extraction paused. Resume it from this saved PDF.":Xy(Nt);await ec(St.id,{analysisStatus:ga?"paused":"failed",analysisMessage:mn}).catch(()=>{}),!ga&&Me()&&zt("error",`${St.alias}: ${mn}`)}M.state="done",Ke.current&&await ha()}catch(We){M.state="failed",!(We instanceof ra&&We.code==="cancelled")&&Me()&&zt("error",We instanceof Error?We.message:"A PDF could not be added.")}finally{ue.done+=1,Ke.current&&L(We=>We&&{...We,total:we,done:ue.done,pagesDone:ue.pagesDone,active:0})}},fr=M=>{if(I||u||v||!M.length)return;const ue=M.filter(rD);if(ue.length<M.length&&zt("error",`${M.length-ue.length} file(s) skipped. Choose PDF files only.`),!ue.length)return;const we=ue.map(Et=>({id:++Gt.current,file:Et,cancelled:!1,state:"queued"}));xt.current=[...xt.current,...we];const Re={done:0,pagesDone:0};L({total:we.length,done:0,pagesDone:0,active:0,phase:"checking"});let Me=0;(async()=>{for(;Me<we.length&&Ke.current;){const Et=we[Me++];if(Et.cancelled){Re.done+=1;continue}await zn(Et,Re,we.length)}})().then(()=>{if(xt.current=xt.current.filter(Ot=>!we.includes(Ot)),!Ke.current)return;const Et=we.filter(Ot=>Ot.state==="done").length;Et&&zt("info",`${Et} PDF(s) saved on this device. Check each PDF's EDE status below; AutoCAD is not connected.`),L(null)})},pn=async M=>{if(!(I||C)){x(M.id),L({total:1,done:0,pagesDone:0,active:1,phase:"extracting",currentAlias:M.alias,pageNow:0,pageTotal:M.pageCount});try{const ue=await ao(M.id),we=await _a(M,ue,()=>Ke.current,(Re,Me)=>{Ke.current&&L(We=>We&&{...We,phase:"extracting",pageNow:Re,pageTotal:Me})});zt("info",`${M.alias}: ${we.tagCount} tag candidate(s) and ${we.noteCount} PDF note(s) were added to EDE for review. Full page text is saved locally; AutoCAD is not connected.`)}catch(ue){const we=Xy(ue);await ec(M.id,{analysisStatus:"failed",analysisMessage:we}).catch(()=>{}),zt("error",`${M.alias}: ${we}`)}finally{L(null),x(null),await ha()}}},fn=()=>{xt.current.forEach(M=>{M.state!=="done"&&(M.cancelled=!0)}),zt("info","Remaining imports were cancelled. Finished files stay saved.")},Yn=async M=>{se(null);try{await sf([M]),O===M&&N(null),await ha()}catch{zt("error","The PDF could not be deleted from local storage.")}},hn=async()=>{se(null),xt.current.forEach(M=>{M.cancelled=!0});try{await FA(t),N(null),await ha()}catch{zt("error","Saved PDFs could not be cleared.")}},_t=async M=>{try{const ue=await ao(M.id),we=URL.createObjectURL(new Blob([ue],{type:"application/pdf"})),Re=document.createElement("a");Re.href=we,Re.download=`original-source-${t==="PFD"?"pfd":"pid"}-pdf-${M.aliasNumber}.pdf`,document.body.appendChild(Re),Re.click(),Re.remove(),setTimeout(()=>URL.revokeObjectURL(we),4e3)}catch{zt("error","The original PDF could not be read for download.")}},ws=async M=>{if(!(!M||!le)){if(M.size>lv){U("The project title block is larger than the 100 MB local upload limit."),Lt.current&&(Lt.current.value="");return}if(Ce&&!window.confirm("Replace the saved title block for this project in this browser? The previous local file will be replaced.")){Lt.current&&(Lt.current.value="");return}Ft(!0),U("");try{await iT(le,t,M.name,new Uint8Array(await M.arrayBuffer())),gt(await Ry(le,t)),U("Title block saved for this group in this browser.")}catch(ue){U(ue instanceof Error?ue.message:"The project title block could not be saved locally.")}finally{Ft(!1),Lt.current&&(Lt.current.value="")}}},Vr=async()=>{if(!(!le||!Ce)&&window.confirm("Remove this client folder title block from this browser? Existing generated DWGs are not changed.")){U("");try{await lT(le,t),gt(null),U("Group title block removed from this browser.")}catch(M){U(M instanceof Error?M.message:"The project title block could not be removed.")}}},gn=async()=>{if(!Pt.length){$e("Select at least one PDF to include in the AutoCAD runner.");return}if(!le){$e("Choose the project folder and its saved title block. Every drawing page needs the shared title-block XREF for automatic scaling.");return}if(I!==null||Te||Je||u||v)return;be(!0),xe(null);const M=async ue=>{Ke.current&&($e(ue),await new Promise(we=>window.setTimeout(we,0)))};try{await M("Checking selected PDFs and project title block…");const ue=Pt.reduce((_e,Se)=>_e+Se.size,0);await M("Reading the saved project title block…");const we=le?await oT(le,t):null;if(!we)throw new Error("Upload a standalone DWG title block for the selected client folder before preparing its AutoCAD runner.");if(ue+(we?.bytes??0)>nD)throw new Error("The saved source PDFs and client title block exceed the 500 MB limit for this local AutoCAD runner package.");if(!ia){const _e=[];for(const Se of Pt){await M(`Reading ${Se.alias} · detecting drawing numbers for filename review…`);const jt=await ao(Se.id);if((await np(jt)).toLowerCase()!==Se.hash.toLowerCase())throw new Error(`${Se.alias} changed in local storage. Re-upload it before preparing the runner.`);const ut=await oD(jt,(ct,ea)=>{Ke.current&&$e(`Reading ${Se.alias} · page ${ct} of ${ea} · drawing numbers…`)});if(ut.pageSizes.length!==Se.pageCount)throw new Error(`${Se.alias} page count changed. Re-upload it before preparing the runner.`);_e.push({sourceId:Se.id,alias:Se.alias,pageCount:Se.pageCount,pageSizes:ut.pageSizes,pageDrawingNames:ut.pageDrawingNames.map(ct=>ct??"")})}Ke.current&&(Be({signature:qe,documents:_e,confirmed:!1}),$e("Check every PDF drawing number below, fill any blank fields, and tick the confirmation. Then prepare the runner; the ZIP downloads automatically."));return}if(!av(ia.documents)||!ia.confirmed)throw new Error("Enter and confirm the actual drawing number for every page before preparing the runner. Generic output filenames are not allowed.");await M("Loading approved Legends and project mappings…");const Re=qn();if(F&&!Re.projects[F])throw new Error("That project library is no longer available. Select a current project mapping or use Legends Library only.");const Et=[...Re.companyItems,...F?Re.projects[F]?.items??[]:[]].filter(_e=>_e.category==="symbol"&&_e.reviewStatus==="reviewed"&&_e.sourceKind==="extracted-dwg"&&[t,"Shared"].includes(_e.fields.find(Se=>Se.label==="Source discipline")?.value?.trim()??"")).flatMap(_e=>{const Se=Da=>_e.fields.find(yn=>yn.label===Da)?.value?.trim()??"",jt=Se("Source drawing ID"),ut=Se("Block asset ID"),ct=Se("Block name"),ea=Se("Fallback category"),Rn=Se("Target CAD layer"),Aa=Se("Source discipline");if(!jt||!ut||!ct||!ea||Aa!=="PFD"&&Aa!=="P&ID"&&Aa!=="Shared")return[];if(!Rn||Rn.toUpperCase()==="0")throw new Error(`Approved block "${ct}" has no valid target CAD layer. Re-review it and select an approved non-zero layer.`);let Va;if(ea.toLowerCase()==="valve"){const Da=Se("Wipeout mask boundary");try{Va=ms(Da)}catch(yn){throw new Error(`Approved valve "${ct}" has no valid reviewed body mask. Re-review the valve outline before preparing the AutoCAD runner. ${yn instanceof Error?yn.message:""}`)}}return[{sourceId:jt,blockAssetId:ut,blockName:ct,fallbackCategory:ea,targetLayer:Rn,discipline:Aa,...Va?{wipeoutBoundary:Va}:{},..._e.scope==="project"&&_e.projectId?{projectId:_e.projectId}:{}}]});await M("Checking the approved Legends layer, text, and linetype standards…");const Ot=await tD(Re,F||void 0,t,await fc(),oo),St=[...new Set(Et.map(_e=>_e.blockAssetId))],Nt=[];for(const[_e,Se]of St.entries()){await M(`Loading approved CAD block ${_e+1} of ${St.length}…`);const[jt,ut]=await Promise.all([dv(Se),cv(Se)]);Nt.push({id:Se,content:jt,format:ut.format??"DWG",...ut.geometryDescriptor?{geometryDescriptor:ut.geometryDescriptor}:{}})}const ga=new Map(Nt.map(_e=>[_e.id,_e])),mn=new Map((await fc()).map(_e=>[_e.id,_e])),Nn=new Map;for(const _e of Et){const Se=ga.get(_e.blockAssetId)?.geometryDescriptor;if(Se?.primitives.length&&Se.bounds)continue;const jt=Nn.get(_e.sourceId)??[];jt.push(_e),Nn.set(_e.sourceId,jt)}const hr=[];for(const[_e,Se]of Nn){await M("Checking approved block geometry against its local source drawing…");const jt=mn.get(_e),ut=Se.map(ct=>ga.get(ct.blockAssetId)).filter(ct=>!!ct);if(!jt||jt.format!=="DXF"){for(const ct of ut)ct.geometryIndexError=jt?"SOURCE_DWG_REQUIRES_OVERVIEW_DXF":"SOURCE_NOT_AVAILABLE";continue}try{const ct=await oo(_e);if(ct.byteLength>50*1024*1024){for(const Aa of ut)Aa.geometryIndexError="SOURCE_DXF_TOO_LARGE";continue}const ea=new TextDecoder("windows-1252").decode(ct),Rn=hc(ea,[...new Set(Se.map(Aa=>Aa.blockName))]);for(const Aa of Se){const Va=ga.get(Aa.blockAssetId);if(!Va)continue;const Da=Rn.get(Aa.blockName)?.geometryDescriptor;if(!Da||!Da.primitives.length||!Da.bounds){Va.geometryIndexError="BLOCK_NOT_FOUND_OR_UNSUPPORTED";continue}Va.geometryDescriptor=Da,hr.push({id:Va.id,sourceId:_e,blockName:Aa.blockName,content:Va.content,geometryDescriptor:Da})}}catch{for(const ct of ut)ct.geometryIndexError="SOURCE_DXF_UNREADABLE"}}hr.length&&(await M("Saving verified block geometry locally…"),await Np(hr));const fo=new Map;await M("Linking reviewed EDE records to the selected PDFs…");const Ia=Pi(t==="PFD"?"pfd":"pid"),ho=IS(Ia.flatMap(_e=>_e.rows.map(Se=>({stableId:Se.id,itemTag:Se.itemTag})))),Yi=kS(t,F||void 0);for(const _e of Ia)for(const Se of _e.rows){if(!Se.sourcePdfId)continue;const jt=new Set([Number(Se.sourcePage),...(Se.sourceLocations??[]).map(ut=>ut.pageNumber)].filter(ut=>Number.isInteger(ut)&&ut>0));for(const ut of jt){const ct=fo.get(Se.sourcePdfId)??[];ct.some(ea=>ea.stableId===Se.id&&ea.pageNumber===ut)||(ct.push({stableId:Se.id,itemTag:Se.itemTag,type:Se.type,pageNumber:ut,fields:Object.fromEntries(Bi.map(ea=>[ea,Se[ea]]))}),fo.set(Se.sourcePdfId,ct))}}const xs=[];for(const[_e,Se]of Pt.entries()){await M(`Reading PDF ${_e+1} of ${Pt.length}: ${Se.alias}…`);const jt=await ao(Se.id),ut=await np(jt);if(ut.toLowerCase()!==Se.hash.toLowerCase())throw new Error(`${Se.alias} changed in local storage. Re-upload it before creating the AutoCAD runner.`);const ct=ia.documents.find(ea=>ea.sourceId===Se.id);if(!ct||ct.pageCount!==Se.pageCount)throw new Error(`Review the drawing numbers for ${Se.alias} again before preparing the runner.`);xs.push({pageCount:Se.pageCount,pageSizesPoints:ct.pageSizes,pageDrawingNames:ct.pageDrawingNames.map(ea=>ea.trim()),drawingNumbersReviewed:!0,pdfBytes:new Uint8Array(jt),sourceHash:ut,sourceId:Se.id,sourceName:Se.alias,originalName:Se.originalName??Se.alias,discipline:t,edeRecords:fo.get(Se.id)??[],attributeRules:Yi,conflictingTags:ho,requireLegendsLibrary:!0,...F?{projectId:F}:{},...le?{titleBlockGroupId:le}:{}})}await M("Building the runner and packaging PDFs in the background…");const Cn=await B2(xs,Et,Nt,Ot,we?{groupId:we.projectId,workspaceType:we.workspaceType,titleBlockId:we.titleBlockId,titleBlockPath:we.titleBlockPath,xrefName:we.xrefName,expectedSize:we.expectedSize,version:we.version,content:we.content}:void 0,_e=>{Ke.current&&$e(`Packaging runner ZIP · file ${_e.fileIndex} of ${_e.fileCount} · ${_e.path} · ${Fr(_e.processedBytes)} of ${Fr(_e.fileBytes)}`)}),Hi=URL.createObjectURL(Cn),go=Pt.reduce((_e,Se)=>_e+Se.pageCount,0),Hn=Ot.filter(_e=>_e.conflictSourceIds?.length).length;xe({url:Hi,blob:Cn,filename:d2,version:bs,bytes:Cn.size,sourceCount:Pt.length,pageCount:go,inputSignature:Ut}),$e(`Runner ${bs} is being downloaded. It contains ${Pt.length} selected PDF(s) and can create ${go} separate DWG file(s). DWG filenames use your confirmed PDF drawing numbers; check pageOutputs in batch_manifest.json. Duplicate numbers receive a unique page suffix. ${Et.filter(_e=>(_e.discipline===t||_e.discipline==="Shared")&&(!_e.projectId||_e.projectId===F)).length} reviewed symbol mapping(s) and ${Ot.length} approved-source Legends layer/text/linetype/dimension standard(s) are included; exact records are in CAD_STANDARDS_MANIFEST.json. No generic layer defaults were substituted.`+(Hn?` ${Hn} duplicate standard definition(s) were merged consistently: discipline-specific sources override Shared, and same-scope conflicts use the later saved source. See conflictSourceIds in CAD_STANDARDS_MANIFEST.json.`:"")+" Each page is uniformly calibrated to the shared title-block XREF frame; approved symbol/text checks run automatically and no calibration input is requested."+(we?" The selected client title block is included for 1:1 XREF attachment; keep its output companion DWG beside the generated pages.":""))}catch(ue){$e(ue instanceof Error?ue.message:"The AutoCAD runner could not be prepared. Try a smaller PDF batch."),window.setTimeout(()=>pa.current?.scrollIntoView({behavior:"smooth",block:"center"}),0)}finally{be(!1)}},qa=async M=>{const ue=Number(an);if(!Number.isFinite(ue)||ue<=0){Jt("Enter a scale multiplier greater than zero.");return}st(!0),Jt("Reading PDF vector geometry…");try{const{buildPdfDxfPackage:we}=await Sn(async()=>{const{buildPdfDxfPackage:Ot}=await import("./pdf-dxf-export-DdMQpx02.js");return{buildPdfDxfPackage:Ot}},[]),Re=await we((M?[M]:g).map(Ot=>({aliasNumber:Ot.aliasNumber,bytes:()=>ao(Ot.id)})),ue,(Ot,St,Nt)=>{Ke.current&&Jt(`Creating DXF: PDF ${Ot} · page ${St} of ${Nt}…`)},()=>Ke.current&&Xt.current===t);if(!Ke.current||Xt.current!==t)return;const Me=URL.createObjectURL(Re.blob),We=document.createElement("a");We.href=Me,We.download="pdf-dxf-pages.zip",document.body.append(We),We.click(),We.remove(),window.setTimeout(()=>URL.revokeObjectURL(Me),1e3);const Et=Re.reports.length-Re.exported;Jt(`${Re.exported} DXF page(s) created${Et?`; ${Et} page(s) skipped—read the report`:""}. Raw vector output—not a verified exact PDF match. Compare each page with its source; library replacement and engineering scale are not verified.`)}catch(we){Ke.current&&Jt(we instanceof Error?we.message:"DXF export failed; no CAD output was confirmed.")}finally{Ke.current&&st(!1)}},_=j.useMemo(()=>g.find(M=>M.id===O)??null,[g,O]),Z=j.useMemo(()=>{if(!O||!k)return[];try{const we=Pi(t==="PFD"?"pfd":"pid").find(Re=>Re.sourcePdfId===O)?.rows.find(Re=>Re.id===k);return(we?.sourceLocations??[]).filter(Re=>Re.pageNumber===ae).map(Re=>({id:we.id,label:we.itemTag,location:Re}))}catch{return[]}},[t,ae,O,te,k]),he=g.reduce((M,ue)=>M+ue.pageCount,0),De=I!==null,Oe=Math.min(100,R/jp*100),ke=v?"The saved PDF list could not be loaded. Resolve the storage warning before preparing the runner.":u?"Wait for the saved PDF list to finish loading.":De?"Finish the current PDF operation before preparing the runner.":at?"Loading the selected project title block…":Je?"Wait for the project title block to finish saving.":Pt.length?le?Ce?null:"Upload and save a standalone DWG title block for the selected project/client folder.":"Select the project/client folder that owns the saved title block.":"Select at least one PDF in “Choose PDFs for AutoCAD” using its Process checkbox (not the delete checkbox).";return c.jsxs("section",{className:"pdf-workflow","aria-labelledby":"pdf-workflow-title","data-testid":"panel-pdf-workflow",children:[c.jsxs("div",{className:"pdf-panel-heading",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"pdf-kicker",children:["PDF INPUT · LOCAL SOURCE FILES · ",t]}),c.jsx("h2",{id:"pdf-workflow-title",children:"Source PDF files"}),c.jsxs("p",{children:["Add PDFs for this ",t," workspace. They stay in this browser and appear as PDF 1, PDF 2, and so on."]})]}),c.jsxs("div",{className:"pdf-actions",children:[c.jsxs("label",{className:"btn primary pdf-add-control","data-testid":"label-add-pdfs",children:[c.jsx(Hm,{size:15})," Add PDFs",c.jsx("input",{type:"file",accept:"application/pdf,.pdf",multiple:!0,"aria-label":"Add PDF files",disabled:De||u||!!v||!Ya,onChange:M=>{fr(Array.from(M.currentTarget.files??[])),M.currentTarget.value=""},"data-testid":"input-add-pdfs"})]}),c.jsxs("button",{className:"btn subtle",type:"button",onClick:()=>se({type:"all"}),disabled:!g.length,"aria-label":"Clear all saved PDFs","data-testid":"button-clear-pdfs",children:[c.jsx(ps,{size:14})," Clear all"]})]})]}),c.jsxs("div",{className:"pdf-trust-note","data-testid":"text-pdf-local-only",children:[c.jsx(pr,{size:15}),c.jsxs("div",{className:"pdf-trust-copy",children:[c.jsxs("span",{children:[c.jsx("strong",{children:"Saved on this device only."})," PDFs are not uploaded, backed up, or synced. Clearing browser data removes them.",!Ya&&" New PDFs cannot be added in this browser because duplicate checking needs a secure connection."]}),c.jsxs("details",{className:"pdf-privacy-details",children:[c.jsx("summary",{children:"Privacy and scanned PDFs"}),c.jsxs("p",{children:["Original PDFs are not changed. Searchable text and scanned pages are read in this browser. The OCR code and language files may be downloaded, but the PDF itself is not sent. PDF aliases hide file names only; names and logos printed inside the pages remain visible."," ","Download an original if you need a separate copy."]})]})]})]}),c.jsx(mS,{}),c.jsxs("div",{className:"pdf-storage-line","data-testid":"text-pdf-storage",children:[c.jsxs("span",{children:[Fr(R)," of ",Fr(jp)," used (all disciplines)"]}),c.jsxs("span",{children:["Limit ",Fr(Op)," per PDF"]})]}),c.jsx("div",{className:"pdf-meter",role:"progressbar","aria-label":"Local storage used","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(Oe),children:c.jsx("span",{style:{width:`${Oe}%`}})}),c.jsx("div",{style:{height:12}}),I&&c.jsxs("div",{className:"pdf-progress",role:"status","aria-live":"polite","data-testid":"status-pdf-progress",children:[c.jsxs("div",{className:"pdf-progress-top",children:[c.jsxs("span",{children:[c.jsx(Ba,{size:12,className:"pdf-spin"})," ",I.phase==="checking"?`Checking and saving: ${I.done} of ${I.total} file(s) finished · ${I.pagesDone} page(s) verified`:`${I.currentAlias??"PDF"} · reading page ${I.pageNow??0} of ${I.pageTotal??0} for EDE`]}),c.jsx("button",{type:"button",className:"btn",onClick:fn,"data-testid":"button-cancel-import","aria-label":"Cancel remaining imports",children:"Cancel"})]}),c.jsx("div",{className:"pdf-meter",children:c.jsx("span",{style:{width:`${I.phase==="checking"?I.done/I.total*100:(I.done+(I.pageTotal?(I.pageNow??0)/I.pageTotal:0))/I.total*100}%`}})})]}),S.length>0&&c.jsx("ul",{className:"pdf-notes","aria-live":"polite","data-testid":"list-pdf-notes",children:S.map(M=>c.jsxs("li",{className:M.kind==="info"?"info":"",role:M.kind==="error"?"alert":void 0,"data-testid":`status-pdf-note-${M.id}`,children:[M.kind==="error"?c.jsx(zr,{size:14}):c.jsx(ur,{size:14}),c.jsx("span",{children:M.text}),c.jsx("button",{type:"button","aria-label":"Dismiss message",onClick:()=>A(ue=>ue.filter(we=>we.id!==M.id)),children:c.jsx(cp,{size:13})})]},M.id))}),g.length>0&&c.jsxs("div",{className:"pdf-batch-controls","data-testid":"pdf-batch-controls",children:[c.jsxs("div",{className:"pdf-batch-controls-copy",children:[c.jsx("strong",{children:"Choose PDFs for AutoCAD"}),c.jsxs("span",{"aria-live":"polite","data-testid":"text-pdf-batch-selection-count",children:[Pt.length," of ",g.length," selected"]}),c.jsx("small",{children:"Only checked PDFs go into the runner. Select one or several."})]}),c.jsxs("div",{className:"pdf-batch-control-actions",children:[c.jsx("button",{type:"button",className:"btn",onClick:vt,disabled:De||Te,"data-testid":"button-select-all-pdfs",children:"Select all"}),c.jsx("button",{type:"button",className:"btn",onClick:Bt,disabled:De||Te,"data-testid":"button-deselect-all-pdfs",children:"Deselect all"})]})]}),g.length>0&&Pt.length===0&&c.jsx("p",{className:"pdf-batch-empty",role:"status","data-testid":"status-no-pdfs-selected",children:"No PDFs selected. Use Select all or tick a PDF row before downloading the runner."}),c.jsxs("div",{className:"pdf-queue","aria-label":"Saved PDF files",children:[ve&&c.jsxs("div",{className:"pdf-confirm",role:"alertdialog","aria-label":"Confirm delete","data-testid":"dialog-confirm-delete",children:[c.jsx("span",{children:ve.type==="all"?`Delete all ${g.length} saved ${t} PDF(s) from this device? This cannot be undone.`:"Delete this PDF from this device? This cannot be undone."}),c.jsx("button",{type:"button",className:"btn danger","data-testid":"button-confirm-delete",onClick:()=>ve.type==="all"?void hn():void Yn(ve.id),children:"Delete"}),c.jsx("button",{type:"button",className:"btn","data-testid":"button-cancel-delete",onClick:()=>se(null),children:"Keep"})]}),u?c.jsxs("div",{className:"pdf-queue-empty",role:"status","data-testid":"status-pdf-loading",children:[c.jsx(Ba,{size:16,className:"pdf-spin"})," Loading saved PDFs"]}):v?c.jsxs("div",{className:"pdf-queue-empty",role:"alert","data-testid":"status-pdf-load-error",children:[c.jsx(zr,{size:16})," ",v,c.jsx("button",{type:"button",className:"btn",onClick:()=>{b(!0),ha()},"data-testid":"button-retry-load",children:"Try again"})]}):g.length?g.map(M=>c.jsxs("div",{className:`pdf-file-row${M.id===O?" is-selected":""}`,"data-testid":`row-pdf-file-${M.id}`,children:[c.jsxs("button",{type:"button",className:"pdf-select",onClick:()=>{N(M.id),P(null),de(1)},"aria-label":`Preview ${M.alias}`,"aria-pressed":M.id===O,"data-testid":`button-select-pdf-${M.id}`,children:[c.jsx("span",{className:"pdf-file-icon",children:c.jsx(ur,{size:17})}),c.jsxs("span",{className:"pdf-file-details",children:[c.jsx("strong",{className:"pdf-filename","data-testid":`text-pdf-name-${M.id}`,children:M.alias}),c.jsxs("span",{className:"pdf-file-meta",children:[M.pageCount," page(s) · ",Fr(M.size)," · saved locally"]}),c.jsxs("span",{className:"pdf-analysis-state","data-testid":`status-ede-${M.id}`,children:["EDE: ",M.analysisStatus==="needs-review"?`${M.analysisRecordCount??0} candidate(s) · review required`:M.analysisStatus==="no-tags"?"No tag candidates found":M.analysisStatus==="extracting"?C===M.id?"Extraction in progress":"Paused · resume available":M.analysisStatus==="failed"?"Extraction failed":M.analysisStatus==="paused"?"Paused · resume available":"Not extracted yet"," · AutoCAD: not connected"]}),M.analysisStatus==="failed"&&M.analysisMessage&&c.jsx("span",{className:"pdf-analysis-state",role:"status",children:M.analysisMessage})]})]}),c.jsxs("span",{className:"pdf-row-actions",children:[c.jsxs("label",{className:"pdf-batch-choice",children:[c.jsx("input",{type:"checkbox",checked:X2(m,M.id),disabled:De||Te,onChange:()=>Dn(M.id),"aria-label":`Process ${M.alias} in the AutoCAD batch`,"data-testid":`checkbox-batch-pdf-${M.id}`}),c.jsx("span",{children:"Process"})]}),M.analysisStatus!=="needs-review"&&C!==M.id&&c.jsxs("button",{type:"button",className:"btn pdf-extract-btn",disabled:De,onClick:()=>{pn(M)},"data-testid":`button-extract-ede-${M.id}`,children:[c.jsx(ur,{size:13})," ",M.analysisStatus==="failed"?"Retry EDE":M.analysisStatus==="paused"||M.analysisStatus==="extracting"?"Resume EDE":"Create EDE data"]}),(M.analysisStatus==="needs-review"||M.analysisStatus==="no-tags")&&c.jsx(xa,{className:"btn pdf-extract-btn",href:`/workspace/${t==="PFD"?"pfd":"pid"}/engineering-data?source=${encodeURIComponent(M.id)}`,children:"Open EDE"}),M.analysisStatus==="needs-review"&&c.jsxs("button",{type:"button",className:"btn pdf-extract-btn",disabled:De,onClick:()=>{pn(M)},"data-testid":`button-refresh-source-links-${M.id}`,children:[c.jsx(Yw,{size:13})," Recheck tags & locations"]}),C===M.id&&c.jsxs("span",{className:"pdf-running-label",children:[c.jsx(Ba,{size:13,className:"pdf-spin"})," Reading"]}),c.jsx("button",{type:"button",className:"pdf-icon-btn","aria-label":`Preview ${M.alias}`,onClick:()=>{N(M.id),P(null),de(1)},"data-testid":`button-preview-pdf-${M.id}`,children:c.jsx(Sw,{size:15})}),c.jsx("button",{type:"button",className:"pdf-icon-btn","aria-label":`Download original source ${M.alias}`,onClick:()=>{_t(M)},"data-testid":`button-download-pdf-${M.id}`,children:c.jsx(hs,{size:15})}),c.jsx("button",{type:"button",className:"pdf-icon-btn danger","aria-label":`Remove ${M.alias}`,onClick:()=>se({type:"one",id:M.id}),"data-testid":`button-remove-pdf-${M.id}`,children:c.jsx(cp,{size:15})})]})]},M.id)):c.jsxs("div",{className:"pdf-queue-empty","data-testid":"empty-pdf-queue",children:[c.jsx(ur,{size:18}),c.jsxs("span",{children:["No saved PDFs for ",t]}),c.jsx("small",{children:"Add PDFs to keep them on this device. You can add several at once."})]})]}),c.jsx("div",{className:"pdf-page-summary",style:{marginTop:10},"data-testid":"text-pdf-page-summary",children:g.length?`${g.length} PDF(s) · ${he} total page(s)`:De?"Working on your files":"No readable PDFs saved yet"}),g.length>=100&&c.jsxs("div",{className:"pdf-trust-note",role:"note","data-testid":"text-large-batch-resume",children:[c.jsx(pr,{size:15}),c.jsxs("span",{children:["This batch contains ",g.length," PDFs and ",he," pages. The AutoCAD runner tracks every page in a local journal beside the DWGs, so you can resume later with the same unchanged kit and output name. Progress is recorded on the Windows workstation, not in this browser."]})]}),_&&c.jsxs("div",{className:"pdf-source-box","data-testid":"panel-source-page",children:[c.jsxs("div",{className:"pdf-page-select",children:[c.jsx("label",{htmlFor:"pdf-page-picker",children:"Source page"}),c.jsx("select",{id:"pdf-page-picker",value:ae,onChange:M=>de(Number(M.target.value)),"data-testid":"select-source-page","aria-label":"Select source page",children:Array.from({length:_.pageCount},(M,ue)=>c.jsxs("option",{value:ue+1,children:["Page ",ue+1]},ue+1))}),c.jsxs("span",{children:["of ",_.pageCount," in ",_.alias]})]}),c.jsx(z1,{fileId:_.id,alias:_.alias,pageCount:_.pageCount,page:ae,onPageChange:de,loadBytes:ao,markers:Z,onMarkerClick:M=>{const ue=t==="PFD"?"pfd":"pid";window.location.assign(`/workspace/${ue}/engineering-data?source=${encodeURIComponent(_.id)}&record=${encodeURIComponent(M)}`)}})]}),c.jsxs("div",{className:"pdf-capabilities",children:[c.jsxs("div",{className:"pdf-capability-storage pdf-dxf-export",children:[c.jsx("div",{className:"capability-heading",children:c.jsx("strong",{children:"Create DXF — no AutoCAD needed"})}),c.jsxs("label",{className:"runner-project-choice",children:[c.jsx("span",{children:"Scale multiplier · 1 = PDF paper size in mm"}),c.jsx("input",{type:"number",min:"0.000001",step:"any",value:an,onChange:M=>Ta(M.target.value),"aria-label":"DXF scale multiplier"})]}),c.jsx("button",{className:"btn primary",type:"button",disabled:!g.length||De||u||nt||Te||!!v,onClick:()=>{qa(_??void 0)},"data-testid":"button-export-dxf",children:nt?c.jsxs(c.Fragment,{children:[c.jsx(Ba,{size:14,className:"pdf-spin"})," Creating DXF…"]}):c.jsxs(c.Fragment,{children:[c.jsx(hs,{size:14})," ",_?`${_.alias} · Download DXF pages`:"Download all DXF pages"]})}),_&&g.length>1&&c.jsx("button",{className:"btn",type:"button",disabled:De||u||nt||Te||!!v,onClick:()=>{qa()},"data-testid":"button-export-all-dxf",children:"All PDFs · Download DXF pages"}),c.jsx("p",{children:"One editable DXF per vector PDF page. Scanned pages are not automatically traced. This exports raw PDF geometry, not library-standard symbols. Source details may remain—review/redact before sharing."}),sa&&c.jsx("p",{role:"status",className:"pdf-runner-message",children:sa}),c.jsx(NS,{})]}),c.jsxs("div",{className:"pdf-capability-convert",children:[c.jsxs("div",{className:"capability-heading",children:[c.jsx("span",{className:"capability-number",children:"01"}),c.jsx("strong",{children:"Page check"})]}),c.jsx("div",{className:"pdf-page-summary","data-testid":"text-pdf-page-summary",children:g.length?`${g.length} PDF(s) · ${he} total page(s)`:"Add PDFs to prepare an AutoCAD runner."})]}),c.jsxs("div",{className:"pdf-capability-storage",children:[c.jsxs("div",{className:"capability-heading",children:[c.jsx("span",{className:"capability-number",children:"02"}),c.jsx("strong",{children:"Local AutoCAD runner"})]}),c.jsxs("label",{className:"runner-project-choice",children:[c.jsx("span",{children:"Approved CAD mappings"}),c.jsxs("select",{value:F,disabled:Je,onChange:M=>K(M.target.value),"aria-label":"Approved CAD mappings for this runner",children:[c.jsx("option",{value:"",children:"Legends Library only"}),q.map(M=>c.jsx("option",{value:M.id,children:M.label},M.id))]})]}),c.jsxs("div",{className:"runner-group-hint","aria-live":"polite","data-testid":"runner-mapping-inventory",children:[ye?c.jsxs(c.Fragment,{children:[c.jsxs("strong",{children:[ye.symbols," usable approved blocks · ",ye.layers," layers · ",ye.textStyles," Legends text styles for ",t]}),ye.symbols===0&&c.jsxs("p",{role:"status",children:["No compatible approved blocks: this kit cannot convert PDF symbols into approved CAD blocks. Approve ",t," or Shared symbols with an approved target layer first. Other-discipline symbols are not reused automatically."]}),ye.textStyles===0&&c.jsx("p",{children:"The runner uses the fixed global Arial Narrow style automatically; imported text height and position stay unchanged. Unconfirmed PDF text stays visible for review, and loose text needs an approved final text layer after review."}),ye.otherDisciplineSymbols>0&&c.jsxs("p",{children:[ye.otherDisciplineSymbols," approved symbol(s) belong to the other discipline and are excluded."]})]}):c.jsx("p",{children:"The mapping library could not be checked. Do not assume blocks or text formatting are available."}),c.jsx("button",{type:"button",className:"btn btn-ghost btn-small",onClick:()=>V(M=>M+1),children:"Refresh mapping counts"}),oe&&c.jsxs("p",{role:"status",children:["Local mapping counts checked at ",oe,". Refresh recounts saved approvals; it does not approve symbols."]})]}),c.jsxs("label",{className:"runner-group-choice",children:[c.jsxs("span",{children:[t," client folder for this batch"]}),c.jsxs("select",{value:le,disabled:Je||Te,onChange:M=>l(M.target.value),"aria-label":`${t} client folder for title block`,children:[c.jsx("option",{value:"",children:fa.length?`Choose a ${t} client folder`:`No ${t} client folders yet`}),fa.map(M=>c.jsx("option",{value:M.id,children:M.label},M.id))]})]}),!fa.length&&c.jsxs("div",{className:"runner-group-hint","data-testid":"create-client-folder",children:[c.jsxs("p",{children:["No ",t," client folder is saved in this browser yet. PFD and P&ID folders are separate."]}),pe?c.jsxs("form",{className:"runner-client-folder-form",onSubmit:Ha,children:[c.jsxs("label",{children:["Technology",c.jsx("input",{required:!0,maxLength:80,value:Y.technology,onChange:M=>fe(ue=>({...ue,technology:M.target.value}))})]}),c.jsxs("label",{children:["Project",c.jsx("input",{required:!0,maxLength:80,value:Y.project,onChange:M=>fe(ue=>({...ue,project:M.target.value}))})]}),c.jsxs("label",{children:["Client folder",c.jsx("input",{required:!0,maxLength:80,value:Y.client,onChange:M=>fe(ue=>({...ue,client:M.target.value}))})]}),c.jsxs("div",{className:"runner-title-block-actions",children:[c.jsx("button",{type:"submit",className:"btn primary",children:"Create and select folder"}),c.jsx("button",{type:"button",className:"btn",onClick:()=>me(!1),children:"Cancel"})]})]}):c.jsxs("button",{type:"button",className:"btn btn-small",onClick:()=>me(!0),children:["Create ",t," client folder"]})]}),c.jsx("p",{className:"runner-group-hint",children:"Choose the client folder for this batch. All selected PDFs will use its title block, so select PDFs from one project."}),le?c.jsxs("div",{className:"runner-title-block","aria-label":"Project title block",children:[c.jsxs("div",{className:"runner-title-block-heading",children:[c.jsxs("strong",{children:["Client title block",o&&le===s?` · ${o}`:""]}),at?c.jsx("span",{children:"Checking this browser…"}):Ce?c.jsxs("span",{children:["Saved locally · ",Fr(Ce.bytes)]}):c.jsx("span",{children:"Required for this project"})]}),!at&&!Ce&&c.jsx("p",{children:"Upload a standalone .DWG for this project. The runner attaches it as a model-space XREF at (0,0,0), rotation 0, scale 1:1, preserving its layers. Use matching drawing units."}),c.jsx("input",{ref:Lt,className:"runner-title-block-file",type:"file",accept:".dwg,application/acad","aria-label":"Choose project title block DWG",onChange:M=>{ws(M.currentTarget.files?.[0])}}),c.jsxs("div",{className:"runner-title-block-actions",children:[c.jsx("button",{className:"btn",type:"button",disabled:at||Je||Te,onClick:()=>Lt.current?.click(),children:Je?c.jsxs(c.Fragment,{children:[c.jsx(Ba,{size:14,className:"pdf-spin"})," Saving locally…"]}):c.jsxs(c.Fragment,{children:[c.jsx(Hm,{size:14})," ",Ce?"Replace title block DWG":"Upload title block DWG"]})}),Ce&&c.jsx("button",{className:"btn",type:"button",disabled:Je||Te,onClick:()=>{Vr()},children:"Remove"})]}),c.jsxs("p",{className:"runner-title-block-note",children:["The file stays in this browser and is added only to this ",t," workspace’s local runner. Use the same project output folder for future batches: all page DWGs reuse one PROJECT_TITLE_BLOCK.dwg by relative XREF. The runner keeps a local scope marker beside it; upload the shared DWG once, not the marker. Existing numbered copies are only reported, never deleted."]}),Qt&&c.jsx("p",{role:"status",className:"pdf-runner-message",children:Qt})]}):c.jsx("p",{className:"runner-title-block-empty",children:fa.length?`Select a ${t} client folder above to upload or use its title block.`:`Create and select a ${t} client folder above to upload its title block.`}),c.jsx(PS,{scope:`${t}:${F||"legends-default"}`},`${t}:${F}`),ia&&c.jsx(_S,{review:ia,disabled:Te,onChange:Be}),c.jsx("button",{className:"btn primary",type:"button",disabled:!Pt.length||!le||!Ce||De||u||Te||at||Je||!!v,"aria-describedby":"runner-description",onClick:()=>{gn()},"data-testid":"button-convert-to-dwg",children:Te?c.jsxs(c.Fragment,{children:[c.jsx(Ba,{size:14,className:"pdf-spin"})," Preparing…"]}):c.jsxs(c.Fragment,{children:[c.jsx(tx,{size:14})," ",ia?"Prepare and download runner ZIP":"Review drawing numbers for runner"]})}),ke&&!Te&&c.jsx("p",{className:"runner-requirement-hint",role:"note",children:ke}),c.jsx("p",{id:"runner-description",children:"The ZIP contains only the checked PDFs, individually exported approved blocks, and the selected project’s one shared title-block DWG XREF. A project folder and its saved title block are required for automatic 841 × 594 mm scaling. It does not include original mapping source DWGs. Run it in Windows AutoCAD. Unmatched symbols retain source geometry or use an approved same-category fallback with a red review cloud and source-page reference. A local journal tracks each page and lets the same unchanged batch resume without overwriting completed DWGs."}),c.jsx("a",{ref:kt,href:lt?.url,download:lt?.filename,"aria-hidden":"true",tabIndex:-1,style:{display:"none"},"data-testid":"runner-auto-download"}),je&&c.jsx("p",{ref:pa,role:"status","aria-live":"polite",className:"pdf-runner-message",children:je})]})]}),c.jsxs("div",{className:"pdf-final-status",role:"note","data-testid":"text-conversion-unavailable",children:[c.jsxs("strong",{children:[c.jsx(Uw,{size:13,style:{verticalAlign:"-2px"}})," AutoCAD 2020 is not connected to this browser."]})," ","DXF vector export runs directly in this browser. Native DWG still requires the downloaded helper to run in Windows AutoCAD; the browser does not connect to AutoCAD."]}),c.jsx(OA,{discipline:t,onAddPdfs:fr,clientFolderId:s||void 0,clientFolderLabel:o||void 0})]})}function rb({discipline:t}){const[r]=j.useState(()=>{try{return{hierarchy:q1(),recovery:null}}catch(se){const F=se instanceof Ti?se:new Ti("Saved groups could not be loaded from this browser.");return{hierarchy:dp(),recovery:{message:F.message,rawValue:F.rawValue}}}}),[s,o]=j.useState(r.hierarchy),[l,p]=j.useState(r.recovery),[g,f]=j.useState(""),[m,y]=j.useState(null),[u,b]=j.useState(""),[v,E]=j.useState(null),R=s[t],T=t==="pfd"?"PFD":"P&ID",S=fp(R,v),A=S&&(S.kind==="client"||S.kind==="legacy")?S.id:"",I=A?Yb(R).find(se=>se.id===A)?.label??S?.name??"":"",L=se=>E(se||null),C=se=>{const F=$1(R,se,()=>globalThis.crypto?.randomUUID?.()??`group-${Date.now()}-${Math.random().toString(36).slice(2)}`);o(K=>({...K,[t]:F.groups})),E(F.clientId)};j.useEffect(()=>{if(!l)try{M1(s),f("")}catch(se){f(se instanceof Error?se.message:"Groups could not be saved in this browser.")}},[s,l]);const x=(se,F,K=[])=>({id:globalThis.crypto?.randomUUID?.()??`group-${Date.now()}-${Math.random().toString(36).slice(2)}`,name:se,kind:F,expanded:!0,children:K}),O=(se,F)=>{b(F),y(se)},N=()=>{const se=x("New technology","technology",[x("Projects","projects"),x("Proposals","proposals")]);o(F=>({...F,[t]:[...F[t],se]})),O(se.id,se.name),E(se.id)},k=se=>{const F=fp(R,se);if(!F)return;const K=F.kind==="projects"?"project":F.kind==="proposals"?"proposal":F.kind==="project"||F.kind==="proposal"?"client":null;if(!K)return;const Ee=x(K==="project"?"New project":K==="proposal"?"New proposal":"New client",K);o(q=>({...q,[t]:rc(q[t],se,ee=>({...ee,expanded:!0,children:[...ee.children,Ee]}))})),O(Ee.id,Ee.name),E(Ee.id)},P=se=>{const F=u.trim();if(!F||F.length>lo){f(`Folder names must be 1–${lo} characters.`),y(null);return}o(K=>({...K,[t]:rc(K[t],se,le=>({...le,name:F}))})),y(null),f("")},te=()=>y(null),X=se=>o(F=>({...F,[t]:rc(F[t],se,K=>({...K,expanded:!K.expanded}))})),ae=se=>{window.confirm(`Delete “${se.name}” and all folders inside it? Saved title blocks and CAD sources are not deleted.`)&&(Bb(se,v)&&E(null),Ov(se,m)&&y(null),o(F=>({...F,[t]:Ub(F[t],se.id)})))},de=()=>{if(l?.rawValue===null||l?.rawValue===void 0)return;const se=new Blob([l.rawValue],{type:"application/json;charset=utf-8"}),F=URL.createObjectURL(se),K=document.createElement("a");K.href=F,K.download="mapping-studio-hierarchy-backup.json",K.click(),window.setTimeout(()=>URL.revokeObjectURL(F),1e3)},ve=()=>{if(window.confirm("Clear the unreadable hierarchy saved in this browser? This cannot be undone. Download a backup first if you may need the saved data."))try{window.localStorage.removeItem(Kp),window.localStorage.removeItem($b),o(dp()),p(null),f("")}catch{f("Browser storage could not be cleared. The saved hierarchy remains locked and unchanged.")}};return c.jsxs("main",{className:"hierarchy-page","data-discipline":t,children:[c.jsxs("header",{className:"hierarchy-topbar",children:[c.jsxs(xa,{href:"/",className:"studio-wordmark","data-testid":"link-home",children:[c.jsx("span",{className:"wordmark-icon",children:"PM"})," Mapping Studio"]}),c.jsxs("div",{className:"hierarchy-top-actions",children:[c.jsxs("span",{className:"local-chip",children:[c.jsx("span",{className:"local-dot"}),"Saved on this device"]}),c.jsxs(xa,{href:"/",className:"btn subtle","data-testid":"link-discipline-selection",children:[c.jsx(yb,{size:14})," Disciplines"]})]})]}),c.jsxs("div",{className:"hierarchy-frame",children:[c.jsxs("aside",{className:"hierarchy-sidebar",children:[c.jsx("div",{className:"sidebar-label",children:"DISCIPLINES"}),c.jsxs(xa,{href:"/workspace/pfd",className:`discipline-nav ${t==="pfd"?"active":""}`,"data-testid":"nav-pfd",children:[c.jsx(jw,{size:16})," PFD"]}),c.jsxs(xa,{href:"/workspace/pid",className:`discipline-nav ${t==="pid"?"active":""}`,"data-testid":"nav-pid",children:[c.jsx(bi,{size:16})," P&ID"]}),c.jsxs("div",{className:"sidebar-local-note",children:[c.jsx(pr,{size:14}),c.jsx("span",{children:"PFD and P&ID groups stay separate."})]})]}),c.jsxs("section",{className:"hierarchy-main","aria-label":`${T} workspace`,children:[c.jsxs("div",{className:"hierarchy-heading",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"eyebrow",children:[T," workspace"]}),c.jsx("h1",{children:T}),c.jsx("p",{children:"Organize technology, project/proposal and client folders. Common standards stay in the company library."})]}),c.jsxs("div",{className:"hierarchy-heading-actions",children:[c.jsxs(xa,{href:`/workspace/${t}/engineering-data`,className:"btn edm-entry-link","data-testid":`link-engineering-data-${t}`,children:[c.jsx(Vp,{size:14})," Engineering data"]}),c.jsxs("button",{className:"btn primary",onClick:N,disabled:!!l,"data-testid":"button-add-group",children:[c.jsx(Di,{size:15})," New technology"]})]})]}),l&&c.jsxs("div",{className:"hierarchy-recovery",role:"alert","data-testid":"status-hierarchy-recovery",children:[c.jsxs("div",{className:"recovery-title",children:[c.jsx(zr,{size:17}),c.jsx("strong",{children:"Saved groups need recovery"})]}),c.jsxs("p",{children:[l.message," Editing is disabled to protect the saved data."]}),l.rawValue!==null?c.jsx("button",{className:"btn",onClick:de,"data-testid":"button-download-hierarchy-backup",children:"Download raw backup"}):c.jsx("p",{className:"recovery-unavailable",children:"A raw backup is unavailable because browser storage could not be read."}),c.jsx("button",{className:"btn danger",onClick:ve,"data-testid":"button-clear-hierarchy-storage",children:"Clear saved data and start over"})]}),g&&!l&&c.jsxs("div",{className:"storage-banner",role:"alert","data-testid":"status-hierarchy-storage",children:[c.jsx(zr,{size:15}),g]}),c.jsxs("div",{className:"hierarchy-panel",children:[c.jsxs("div",{className:"tree-head",children:[c.jsx("span",{children:"TECHNOLOGY · PROJECTS · PROPOSALS · CLIENTS"}),c.jsxs("span",{"data-testid":"text-group-count",children:[pp(R)," ",pp(R)===1?"folder":"folders"]})]}),R.length===0?c.jsxs("div",{className:"hierarchy-empty","data-testid":"empty-hierarchy",children:[c.jsx("div",{className:"empty-folder",children:c.jsx(op,{size:23})}),c.jsx("strong",{children:l?"Folders are locked":"No technology folders yet"}),c.jsx("p",{children:l?"Recover or clear the saved data to continue.":"Create a technology folder, then add projects or proposals and their clients."}),!l&&c.jsxs("button",{className:"btn",onClick:N,"data-testid":"button-create-first-group",children:[c.jsx(Di,{size:14})," Create first technology"]})]}):c.jsx("div",{className:"tree-list",role:"tree","aria-label":`${T} project folders`,children:R.map(se=>c.jsx(jv,{node:se,depth:0,selectedId:v,editingId:m,editName:u,setEditName:b,onSelect:E,onToggle:X,onAdd:k,onRename:O,onCommit:P,onCancel:te,onDelete:ae,disabled:!!l},se.id))})]}),A&&c.jsxs("div",{className:"hierarchy-client-context",role:"status","data-testid":"selected-client-folder",children:[c.jsx(op,{size:15}),c.jsxs("span",{children:[c.jsx("strong",{children:I})," selected. Its title block and client source library will be used below."]})]}),c.jsxs("div",{className:"hierarchy-footnote",children:[c.jsx(pr,{size:14}),c.jsx("span",{children:"Saved in this browser. PFD and P&ID folder trees stay separate."})]}),c.jsx(iD,{discipline:t==="pfd"?"PFD":"P&ID",groups:R,selectedClientId:A,selectedClientLabel:I,onSelectClient:L,onCreateClientFolder:C},t)]})]})]})}function Ov(t,r){return r!==null&&(t.id===r||t.children.some(s=>Ov(s,r)))}function jv({node:t,depth:r,selectedId:s,editingId:o,editName:l,setEditName:p,onSelect:g,onToggle:f,onAdd:m,onRename:y,onCommit:u,onCancel:b,onDelete:v,disabled:E}){const R=o===t.id,T=["projects","proposals","project","proposal"].includes(t.kind),S=!["projects","proposals"].includes(t.kind),A=t.kind==="projects"?"Add project":t.kind==="proposals"?"Add proposal":t.kind==="project"||t.kind==="proposal"?"Add client":"Add folder",I={technology:"Technology",projects:"Projects",proposals:"Proposals",project:"Project",proposal:"Proposal",client:"Client",legacy:"Existing group"},L=j.useRef(null),C=()=>{L.current!==t.id&&(L.current=t.id,u(t.id))},x=()=>{L.current!==t.id&&(L.current=t.id,b())};return c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:`tree-row ${s===t.id?"selected":""}`,role:"treeitem","aria-expanded":t.children.length?t.expanded:void 0,"aria-level":r+1,style:{"--tree-depth":r},"data-testid":`tree-group-${t.id}`,children:[c.jsx("button",{className:"tree-toggle","aria-label":`${t.expanded?"Collapse":"Expand"} ${t.name}`,disabled:E,onClick:()=>f(t.id),"data-testid":`button-toggle-group-${t.id}`,children:t.expanded?c.jsx(Br,{size:15}):c.jsx(Hp,{size:15})}),c.jsx(op,{className:"tree-folder",size:16}),R?c.jsx("input",{autoFocus:!0,maxLength:lo,className:"tree-rename-input","aria-label":"Folder name",value:l,disabled:E,onChange:O=>p(O.target.value),onFocus:()=>{L.current=null},onBlur:C,onKeyDown:O=>{O.key==="Enter"&&C(),O.key==="Escape"&&(O.preventDefault(),x())},"data-testid":`input-rename-group-${t.id}`}):c.jsx("button",{className:"tree-name",disabled:E,onClick:()=>g(t.id),onDoubleClick:()=>S&&y(t.id,t.name),title:"Select folder; double-click to rename","data-testid":`button-select-group-${t.id}`,children:t.name}),c.jsx("span",{className:"tree-kind-badge",children:I[t.kind]}),c.jsxs("span",{className:"tree-actions",children:[T&&c.jsx("button",{"aria-label":`${A} under ${t.name}`,title:A,disabled:E,onClick:()=>m(t.id),"data-testid":`button-add-subgroup-${t.id}`,children:c.jsx(Di,{size:14})}),S&&c.jsx("button",{"aria-label":`Rename ${t.name}`,title:"Rename folder",disabled:E,onClick:()=>y(t.id,t.name),"data-testid":`button-rename-group-${t.id}`,children:c.jsx(Xw,{size:13})}),S&&c.jsx("button",{"aria-label":`Delete ${t.name}`,title:"Delete folder",disabled:E,onClick:()=>v(t),"data-testid":`button-delete-group-${t.id}`,children:c.jsx(ps,{size:13})})]})]}),t.expanded&&t.children.map(O=>c.jsx(jv,{node:O,depth:r+1,selectedId:s,editingId:o,editName:l,setEditName:p,onSelect:g,onToggle:f,onAdd:m,onRename:y,onCommit:u,onCancel:b,onDelete:v,disabled:E},O.id))]})}function lD({order:t,hidden:r,onChange:s}){const o=(l,p)=>{const g=[...t];[g[l],g[l+p]]=[g[l+p],g[l]],s(g,r)};return c.jsxs("details",{className:"edm-column-picker",children:[c.jsxs("summary",{children:["Columns (",t.length-r.length,")"]}),c.jsxs("div",{className:"edm-column-options",children:[c.jsx("p",{children:"Use these checkboxes to show or hide columns. The filter icon in each heading filters row values, including (Blanks), and does not hide the column."}),t.map((l,p)=>c.jsxs("div",{className:"edm-column-option",children:[c.jsxs("label",{children:[c.jsx("input",{type:"checkbox",checked:!r.includes(l),"aria-label":`Show ${Rt[l]}`,disabled:!r.includes(l)&&r.length===t.length-1,onChange:()=>s(t,r.includes(l)?r.filter(g=>g!==l):[...r,l])}),Rt[l]]}),c.jsx("button",{type:"button",disabled:p===0,onClick:()=>o(p,-1),"aria-label":`Move ${Rt[l]} up`,children:c.jsx(pw,{size:14})}),c.jsx("button",{type:"button",disabled:p===t.length-1,onClick:()=>o(p,1),"aria-label":`Move ${Rt[l]} down`,children:c.jsx(iw,{size:14})})]},l)),c.jsx("button",{className:"btn subtle",type:"button",onClick:()=>s([...cr],[]),children:"Reset columns"})]})]})}function sb(t){const r=Math.min(272,window.innerWidth-16),s=Math.min(360,window.innerHeight-16),o=Math.max(8,Math.min(t.left,window.innerWidth-r-8)),l=t.bottom+4;return{top:l+s<=window.innerHeight-8?l:Math.max(8,t.top-s-4),left:o}}function ob({label:t,options:r,selectedValues:s,onApply:o}){const l=j.useRef(null),p=j.useRef(null),g=j.useRef(null),[f,m]=j.useState(!1),[y,u]=j.useState(null),[b,v]=j.useState([]),[E,R]=j.useState(""),T=s!==void 0,S=j.useMemo(()=>r.map(N=>N.value),[r]),A=j.useMemo(()=>{const N=E.trim().toLowerCase();return N?r.filter(k=>(k.value||"(Blanks)").toLowerCase().includes(N)):r},[r,E]),I=r.reduce((N,k)=>N+Number(b.includes(k.value)),0),L=r.length>0&&I===r.length;j.useEffect(()=>{g.current&&(g.current.indeterminate=I>0&&I<r.length)},[b,r.length,I]),j.useEffect(()=>{if(!f)return;const N=()=>{const te=l.current?.getBoundingClientRect();te&&u(sb(te))},k=te=>{const X=te.target;!p.current?.contains(X)&&!l.current?.contains(X)&&m(!1)},P=te=>{te.key==="Escape"&&m(!1)};return N(),document.addEventListener("pointerdown",k),document.addEventListener("keydown",P),window.addEventListener("resize",N),window.addEventListener("scroll",N,!0),()=>{document.removeEventListener("pointerdown",k),document.removeEventListener("keydown",P),window.removeEventListener("resize",N),window.removeEventListener("scroll",N,!0)}},[f]);const C=()=>{if(f){m(!1);return}const N=l.current?.getBoundingClientRect();N&&u(sb(N)),v(s?[...s]:S),R(""),m(!0)},x=N=>{v(k=>k.includes(N)?k.filter(P=>P!==N):[...k,N])},O=()=>{o(b),m(!1)};return c.jsxs(c.Fragment,{children:[c.jsxs("button",{ref:l,type:"button",className:`edm-column-filter-trigger${T?" active":""}`,title:`${T?"Filtered":"Filter"} ${t}`,"aria-label":`${T?"Edit filter for":"Filter"} ${t}`,"aria-expanded":f,onClick:C,"data-testid":`button-filter-${t.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,children:[c.jsx(Pw,{size:12}),c.jsx(Br,{size:10})]}),f&&y&&wc.createPortal(c.jsxs("div",{ref:p,className:"edm-column-filter-menu",style:{top:y.top,left:y.left},role:"dialog","aria-label":`${t} filter`,"data-testid":"menu-column-filter",children:[c.jsxs("strong",{className:"edm-column-filter-title",children:["Filter: ",t]}),c.jsxs("label",{className:"edm-column-filter-search",children:[c.jsx(Ni,{size:14}),c.jsx("input",{value:E,onChange:N=>R(N.target.value),placeholder:"Search values…","aria-label":`Search ${t} values`})]}),c.jsxs("label",{className:"edm-column-filter-select-all",children:[c.jsx("input",{ref:g,type:"checkbox",checked:L,disabled:!r.length,onChange:()=>v(L?[]:S)}),c.jsx("span",{children:"Select all"})]}),c.jsxs("div",{className:"edm-column-filter-options",role:"group","aria-label":`${t} values`,children:[!A.length&&c.jsx("p",{className:"edm-column-filter-empty",children:r.length?"No matching values.":"No values in this drawing yet."}),A.map(N=>c.jsxs("label",{className:"edm-column-filter-option",children:[c.jsx("input",{type:"checkbox",checked:b.includes(N.value),onChange:()=>x(N.value)}),c.jsx("span",{children:N.value||"(Blanks)"}),c.jsx("small",{children:N.count})]},JSON.stringify(N.value)))]}),c.jsxs("div",{className:"edm-column-filter-actions",children:[c.jsx("button",{type:"button",className:"edm-column-filter-clear",disabled:!T,onClick:()=>{o(void 0),m(!1)},children:"Clear filter"}),c.jsx("span",{}),c.jsx("button",{type:"button",onClick:()=>m(!1),children:"Cancel"}),c.jsx("button",{type:"button",className:"apply",disabled:!r.length,onClick:O,children:"Apply"})]})]}),document.body)]})}function qv(t){return{headers:["#","Object type",...t.fields.map(r=>Rt[r])],rows:t.rows.map((r,s)=>[s+1,r.type,...t.fields.map(o=>Mn(r,o))])}}function Mv(t){return t.groups.map(r=>{const s=new Map;for(const o of t.rows){const l=Mn(o,r)||"—";s.set(l,(s.get(l)??0)+1)}return{field:r,label:Rt[r],values:[...s].map(([o,l])=>({value:o,count:l}))}})}function cD(t){const r=qv(t);return Iv(r.headers,r.rows)}async function dD(t,r){const{default:s}=await Sn(async()=>{const{default:u}=await import("./exceljs.min-C_dqpDLZ.js").then(b=>b.e);return{default:u}},__vite__mapDeps([2,1])),o=new s.Workbook;o.creator="gaurav.cbiindia";const l=o.addWorksheet("Engineering data",{pageSetup:{orientation:"landscape",fitToPage:!0,fitToWidth:1,fitToHeight:0}}),p=qv(t),g=Mv(t),f=p.headers.length;["Engineering Data Editor",`${r.discipline} · ${r.drawing}${r.revision?` · ${r.revision}`:""} · ${t.rows.length} records`,`Object type: ${r.filter} · Search: ${r.search||"(none)"} · Sort: ${r.sort}`,...g.map(u=>{const b=u.values.map(({value:v,count:E})=>`${v} (${E})`).join(" · ");return`${u.label}: ${b.length>1500?b.slice(0,1500)+"… (see Group summaries sheet)":b}`})].forEach((u,b)=>{const v=l.addRow([u]);l.mergeCells(v.number,1,v.number,f),v.height=b===0?30:32,v.getCell(1).font={name:"Calibri",size:b===0?16:10,bold:b===0,color:{argb:b===0?"FFF0F0E8":"FF405A55"}},v.getCell(1).fill={type:"pattern",pattern:"solid",fgColor:{argb:b===0?"FF203940":"FFF9F8F2"}},v.getCell(1).alignment={vertical:"middle",wrapText:!0}});const y=l.addRow(p.headers);if(y.height=30,y.eachCell(u=>{u.font={name:"Calibri",bold:!0,size:10,color:{argb:"FF405A55"}},u.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFF0F1E9"}},u.alignment={vertical:"middle",wrapText:!0},u.border={bottom:{style:"thin",color:{argb:"FFD9DED5"}}}}),p.rows.forEach((u,b)=>{const v=l.addRow(u);v.height=30,v.eachCell({includeEmpty:!0},(E,R)=>{E.numFmt=R===1?"0":"@",E.font={name:R>2&&t.fields[R-3]==="itemTag"?"Consolas":"Calibri",size:10,color:{argb:"FF405A55"}},E.alignment={vertical:"middle",wrapText:!0},E.fill={type:"pattern",pattern:"solid",fgColor:{argb:b%2?"FFF2F5EE":"FFFBFAF6"}},E.border={right:{style:"thin",color:{argb:"FFECEEE8"}},bottom:{style:"thin",color:{argb:"FFE7E9E2"}}}})}),l.columns.forEach((u,b)=>{const v=t.fields[b-2];u.width=b===0?7:b===1?18:v==="notes"?52:v==="description"||v==="connection"?38:Math.max(18,p.headers[b].length+3)}),l.views=[{state:"frozen",ySplit:y.number,xSplit:2}],l.autoFilter={from:{row:y.number,column:1},to:{row:y.number+p.rows.length,column:f}},l.pageSetup.printTitlesRow=`${y.number}:${y.number}`,l.headerFooter.oddFooter="© gaurav.cbiindia | &P of &N",g.length){const u=o.addWorksheet("Group summaries");u.columns=[{header:"Group field",width:25},{header:"Value",width:42},{header:"Records",width:12}],g.forEach(b=>b.values.forEach(({value:v,count:E})=>u.addRow([b.label,v,E]))),u.getRow(1).font={bold:!0},u.views=[{state:"frozen",ySplit:1}],u.autoFilter="A1:C1"}return new Uint8Array(await o.xlsx.writeBuffer())}function $v(t,r){const s=String(r==="type"?t.type:Mn(t,r));return s.trim()?s:""}function uD(t,r){const s=new Map;for(const o of t){const l=$v(o,r);s.set(l,(s.get(l)??0)+1)}return[...s.entries()].map(([o,l])=>({value:o,count:l})).sort((o,l)=>o.value===""?l.value===""?0:1:l.value===""?-1:o.value.localeCompare(l.value,void 0,{numeric:!0,sensitivity:"base"}))}function ib(t,r){return Object.entries(r).every(([s,o])=>o===void 0||o.includes($v(t,s)))}const pD=["All types",...ki],fD=["type",...cr],Fv="pid-mapping-studio:engineering-column-widths:v1",Up=44,Bp=720,hD=t=>t==="rowNumber"?44:t==="type"?154:t==="itemTag"?250:t==="notes"?300:t==="description"||t==="stableId"?220:t==="drawingRef"?180:t==="sourcePage"?100:t==="reviewStatus"?150:136;function gD(){try{const t=JSON.parse(window.localStorage.getItem(Fv)??"{}");return!t||typeof t!="object"||Array.isArray(t)?{}:Object.fromEntries(Object.entries(t).filter(r=>typeof r[1]=="number"&&Number.isFinite(r[1])).map(([r,s])=>[r,Math.max(Up,Math.min(Bp,s))]))}catch{return{}}}function lb(t){try{window.localStorage.setItem(Fv,JSON.stringify(t))}catch{}}const mD=t=>t.split(/\s+/).map(r=>r[0]).join("").slice(0,2).toUpperCase();function cb({discipline:t}){const[r]=j.useState(()=>{try{return{drawings:Pi(t),raw:io(t),error:""}}catch{return{drawings:[],raw:null,error:"Saved engineering data could not be read. Editing is blocked to protect it. Export a raw backup before recovery."}}}),[s,o]=j.useState(r.drawings),l=j.useRef(s),p=j.useRef(!0),g=j.useRef(r.raw),[f,m]=j.useState(s[0]?.id??""),y=s.find(_=>_.id===f)??s[0]??{id:"",name:"No drawing selected",revision:"",rows:[]};j.useEffect(()=>{const _=new URLSearchParams(window.location.search).get("source"),Z=_?s.find(he=>he.sourcePdfId===_):void 0;Z&&Z.id!==f&&m(Z.id)},[s,f]),j.useEffect(()=>{q({}),O(""),te("All types"),ae(0)},[f,t]);const u=y.rows,[b,v]=j.useState(u[0]?.id??""),[E,R]=j.useState(""),[T,S]=j.useState("Rev 0"),[A,I]=j.useState(""),[L,C]=j.useState("Equipment"),[x,O]=j.useState(""),[N,k]=j.useState(""),[P,te]=j.useState("All types"),[X,ae]=j.useState(0),[de,ve]=j.useState(12),[se,F]=j.useState({field:"itemTag",direction:1}),[K,le]=j.useState([]),[Ee,q]=j.useState({}),[ee,z]=j.useState([...cr]),[V,oe]=j.useState([]),[ge,ye]=j.useState(gD),ze=j.useRef(ge),Ce=j.useRef(null),gt=j.useRef(null),[at,At]=j.useState("records"),Je=ee.filter(_=>!V.includes(_)),Ft=["rowNumber","type",...Je],Qt=_=>ge[_]??hD(_),U=Ft.reduce((_,Z)=>_+Qt(Z),0),[pe,me]=j.useState(!1),[Y,fe]=j.useState(""),[Te,be]=j.useState(""),[je,$e]=j.useState(r.error),[Fe,Be]=j.useState([]),[it,xe]=j.useState(()=>new Set),[nt,st]=j.useState(!1),[sa,Jt]=j.useState(!1),[an,Ta]=j.useState(""),[xt,Lt]=j.useState(!1),[kt,pa]=j.useState(""),za=(_,Z,he=!1)=>{const De={...ze.current,[_]:Math.max(Up,Math.min(Bp,Math.round(Z)))};ze.current=De,ye(De),he&&lb(De)},Ke=_=>{const Z=document.createElement("canvas").getContext("2d"),he=Ce.current?getComputedStyle(Ce.current).font:"";Z&&(Z.font=he||"12px sans-serif");const De=_==="rowNumber"?"#":_==="type"?"Object type":Rt[_],Oe=_==="rowNumber"?[]:_==="type"?u.map(we=>we.type):u.map(we=>Mn(we,_)),ke=we=>we.split(/\r?\n/).reduce((Re,Me)=>Math.max(Re,Z?Z.measureText(Me||"—").width:Me.length*7),0),M=Oe.reduce((we,Re)=>Math.max(we,ke(Re)),ke(De));za(_,M+(_==="itemTag"?158:_==="rowNumber"?18:54),!0)},oa=(_,Z)=>{Z.preventDefault(),Z.stopPropagation(),Z.currentTarget.setPointerCapture(Z.pointerId),gt.current={column:_,pointerId:Z.pointerId,startX:Z.clientX,startWidth:Qt(_)}},Gt=(_,Z)=>{const he=gt.current;!he||he.column!==_||he.pointerId!==Z.pointerId||(Z.preventDefault(),za(_,he.startWidth+Z.clientX-he.startX))},ja=(_,Z)=>{const he=gt.current;!he||he.column!==_||he.pointerId!==Z.pointerId||(gt.current=null,lb(ze.current),Z.currentTarget.hasPointerCapture(Z.pointerId)&&Z.currentTarget.releasePointerCapture(Z.pointerId))},Xt=(_,Z)=>{Z.key==="Enter"?(Z.preventDefault(),Ke(_)):(Z.key==="ArrowLeft"||Z.key==="ArrowRight")&&(Z.preventDefault(),za(_,Qt(_)+(Z.key==="ArrowRight"?16:-16),!0))},Ya=(_,Z)=>c.jsx("span",{className:"edm-column-resize-handle",role:"separator","aria-orientation":"vertical","aria-label":`Resize ${Z} column`,"aria-valuenow":Qt(_),"aria-valuemin":Up,"aria-valuemax":Bp,title:"Drag to resize · double-click to fit text",tabIndex:0,onPointerDown:he=>oa(_,he),onPointerMove:he=>Gt(_,he),onPointerUp:he=>ja(_,he),onPointerCancel:he=>ja(_,he),onDoubleClick:he=>{he.preventDefault(),he.stopPropagation(),Ke(_)},onKeyDown:he=>Xt(_,he),"data-testid":`resize-column-${_}`});j.useEffect(()=>{p.current=!0;const _=Z=>{if(Z.key===`pid-mapping-studio:engineering-workspace:v2:${t}`)try{const he=Pi(t);l.current=he,o(he),g.current=io(t),$e("")}catch{$e("Saved data changed and could not be read. Reload this page before editing.")}};return window.addEventListener("storage",_),()=>{p.current=!1,window.removeEventListener("storage",_)}},[t]);const fa=async()=>{st(!0),Jt(!0),Be([]),xe(new Set),Ta(""),pa("");try{const[_,Z]=await Promise.all([gc("PFD"),gc("P&ID")]);if(!p.current)return;Be([..._,...Z].sort((he,De)=>he.discipline.localeCompare(De.discipline)||he.aliasNumber-De.aliasNumber)),xe(new Set)}catch{p.current&&Ta("Saved PDF list could not be read from this device. Close and retry.")}finally{p.current&&Jt(!1)}},Pt=async()=>{const _=Fe.filter(Oe=>it.has(Oe.id)).map(Oe=>Oe.id);if(!_.length||xt)return;const Z=Fe.filter(Oe=>it.has(Oe.id)),he=Z.slice(0,5).map(Oe=>`${Oe.discipline} · ${Oe.alias}${Oe.originalName?` (${Oe.originalName})`:""}`),De=Z.length>he.length?` and ${Z.length-he.length} more`:"";if(window.confirm(`Permanently delete ${Z.length} selected PDF(s) and their saved text/OCR?

${he.join(`
`)}${De}

EDE records and Legends will remain, but source PDF links for these files will no longer work.`)){Lt(!0),pa("");try{if(await sf(_),!p.current)return;Be(Oe=>Oe.filter(ke=>!it.has(ke.id))),xe(new Set),pa(`Deleted ${_.length} selected PDF(s) and their text/OCR. EDE records and Legends were kept.`)}catch{p.current&&pa("Selected PDFs could not be deleted. No success was reported.")}finally{p.current&&Lt(!1)}}},qe=u.find(_=>_.id===b)??null;j.useEffect(()=>{const _=new URLSearchParams(window.location.search).get("record");if(!_)return;let Z=_;try{Z=of(_)}catch{}const he=u.find(De=>De.id===Z);he&&he.id!==b&&v(he.id)},[u,b]);const ia=j.useMemo(()=>{const _=x.trim().toLowerCase();return Object.fromEntries(fD.map(Z=>{const he={...Ee};delete he[Z];const De=u.filter(Oe=>(P==="All types"||Oe.type===P)&&(!_||Object.values(Oe).join(" ").toLowerCase().includes(_))&&ib(Oe,he));return[Z,uD(De,Z)]}))},[u,x,P,Ee]),Ut=j.useMemo(()=>{const _=x.trim().toLowerCase();return u.filter(Z=>(P==="All types"||Z.type===P)&&(!_||Object.values(Z).join(" ").toLowerCase().includes(_))&&ib(Z,Ee))},[u,x,P,Ee]),lt=j.useMemo(()=>[...Ut].sort((_,Z)=>{for(const he of K){const De=Mn(_,he).localeCompare(Mn(Z,he)||"—",void 0,{numeric:!0});if(De)return De}return Mn(_,se.field).localeCompare(Mn(Z,se.field),void 0,{numeric:!0})*se.direction}),[Ut,se,K]),vt=Math.max(1,Math.ceil(lt.length/de)),Bt={fields:Je,rows:lt,groups:K},Dn=Mv(Bt),Ha=lt.slice(X*de,(X+1)*de);j.useEffect(()=>{Ha.length&&!Ha.some(_=>_.id===b)?v(Ha[0].id):!Ha.length&&b&&v("")},[Ha,b]),j.useEffect(()=>ae(_=>Math.min(_,vt-1)),[vt]);const zt=_=>{if(r.error)return!1;try{return g.current=Mp(t,_,g.current),l.current=_,o(_),$e(""),!0}catch(Z){return $e(Z instanceof Error&&Z.name!=="QuotaExceededError"?Z.message:"Device storage is full or unavailable. This change was not saved. Download a backup and free space."),!1}},ha=_=>zt(s.map(Z=>Z.id===y.id?{...Z,rows:_}:Z)),_a=(_,Z,he)=>{ha(u.map(De=>De.id===_?{...De,[Z]:he}:De))},zn=_=>{_.preventDefault();const Z=E.trim();if(!Z||s.some(De=>De.name.toLowerCase()===Z.toLowerCase())){$e("Enter a new, unique drawing reference.");return}const he={id:crypto.randomUUID(),name:Z,revision:T.trim()||"Rev 0",rows:[]};zt([...s,he])&&(m(he.id),R(""),ae(0))},fr=_=>{if(_.preventDefault(),!y.id)return;const Z=lf(L,A,y.name);if(ha([...u,Z])){I(""),O(""),te("All types"),F({field:"itemTag",direction:1}),le([]);const he=[...u,Z].sort((De,Oe)=>De.itemTag.localeCompare(Oe.itemTag,void 0,{numeric:!0})).findIndex(De=>De.id===Z.id);ae(Math.floor(he/de)),v(Z.id)}},pn=()=>{!qe||!window.confirm(`Delete record ${qe.itemTag}? This cannot be undone without a backup.`)||ha(u.filter(_=>_.id!==qe.id))&&v("")},fn=async(_,Z)=>{if(_.size>5*1024*1024){$e("Import a file smaller than 5 MB.");return}try{const he=y.id,De=await _.text();if(!p.current)return;if(Z==="csv"){const Oe=l.current.find(M=>M.id===he);if(!Oe)throw new Error("The target drawing no longer exists. Choose a drawing and try again.");const ke=c2(De,Oe.name);zt(l.current.map(M=>M.id===he?{...M,rows:[...M.rows,...ke]}:M))&&(O(""),te("All types"),ae(0))}else{const Oe=s2(De,t);zt([...l.current,...Oe])&&(m(Oe[0]?.id??y.id),ae(0))}}catch(he){$e(he instanceof Error?he.message:"This file could not be imported. No records were changed.")}},Yn=_=>F(Z=>({field:_,direction:Z.field===_&&Z.direction===1?-1:1})),hn=(_,Z)=>{const he=ia[_].map(Oe=>Oe.value),De=Z!==void 0&&he.every(Oe=>Z.includes(Oe))&&Z.length===he.length;q(Oe=>{const ke={...Oe};return Z===void 0||De?delete ke[_]:ke[_]=Z,ke}),ae(0)},_t=_=>le(Z=>Z.includes(_)?Z:[...Z,_]),ws=_=>{_.preventDefault();const Z=_.dataTransfer.getData("text/engineering-field");cr.includes(Z)&&_t(Z)},Vr=_=>{const Z=Math.max(0,Math.min(vt-1,_));ae(Z);const he=lt.slice(Z*de,(Z+1)*de)[0];he&&v(he.id)},gn=_=>{m(_),O(""),ae(0)},qa=async(_,Z=!1)=>{if(pe)return;const he=Z?{fields:cr,rows:s.flatMap(ke=>ke.rows),groups:[]}:Bt,De=Z?"all-records":"current-view",Oe={discipline:t==="pid"?"P&ID":"PFD",drawing:Z?"All drawings":y.name,revision:Z?void 0:y.revision,filter:Z?"All types":P,search:Z?"":x.trim(),sort:Z?"Drawing order":`${Rt[se.field]} ${se.direction===1?"ascending":"descending"}`};me(!0),fe(""),be("");try{const ke=_==="csv"?cD(he):await dD(he,Oe);tc(`engineering-${t}-${De}.${_}`,ke,_==="csv"?"text/csv;charset=utf-8":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"),p.current&&fe(`Prepared ${_==="csv"?"CSV":"Excel"}: ${he.rows.length} records · ${Z?"all records":"current view"}.`)}catch(ke){p.current&&be(ke instanceof Error?ke.message:"Export could not be prepared. Your saved records have not changed.")}finally{p.current&&me(!1)}};return c.jsxs("main",{className:"edm-page","data-mobile-panel":at,children:[c.jsxs("header",{className:"edm-topbar",children:[c.jsxs(xa,{href:`/workspace/${t}`,className:"edm-brand","data-testid":"link-edm-workspace",children:[c.jsx("span",{className:"edm-mark",children:"ED"}),c.jsxs("span",{children:["Engineering Data Manager",c.jsx("small",{children:"Mapping Studio / browser-local workspace"})]})]}),c.jsxs("div",{className:"edm-toplinks",children:[c.jsxs("nav",{className:"edm-disciplines","aria-label":"Discipline navigation",children:[c.jsx(xa,{href:"/workspace/pfd/engineering-data",className:t==="pfd"?"active":"","data-testid":"link-edm-pfd",children:"PFD"}),c.jsx(xa,{href:"/workspace/pid/engineering-data",className:t==="pid"?"active":"","data-testid":"link-edm-pid",children:"P&ID"})]}),c.jsxs("span",{className:"edm-local",children:[c.jsx(pr,{size:13}),"Saved on this device"]}),c.jsxs(xa,{href:`/workspace/${t}`,className:"btn subtle","aria-label":"Back to the PFD or P&ID workspace","data-testid":"link-back-workspace",children:[c.jsx(yb,{size:13})," Workspace"]})]})]}),c.jsxs("nav",{className:"edm-mobile-tabs","aria-label":"Engineering data panels",children:[c.jsx("button",{type:"button",className:at==="catalog"?"active":"","aria-pressed":at==="catalog",onClick:()=>At("catalog"),"data-testid":"tab-edm-catalog",children:"Catalog"}),c.jsx("button",{type:"button",className:at==="records"?"active":"","aria-pressed":at==="records",onClick:()=>At("records"),"data-testid":"tab-edm-records",children:"Records"}),c.jsx("button",{type:"button",className:at==="properties"?"active":"","aria-pressed":at==="properties",onClick:()=>At("properties"),"data-testid":"tab-edm-properties",children:"Properties"})]}),c.jsxs("div",{className:"edm-titlebar",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"edm-eyebrow",children:[t==="pfd"?"PROCESS FLOW DIAGRAM":"PIPING & INSTRUMENTATION"," / YOUR RECORDS"]}),c.jsx("h1",{children:"Engineering data"}),c.jsx("p",{children:"Add or import your records. PFD and P&ID stay separate on this device."})]}),c.jsxs("div",{className:"edm-object-select",children:[c.jsx("span",{children:"Object type"}),c.jsx("select",{value:P,onChange:_=>{te(_.target.value),ae(0)},"aria-label":"Object type filter","data-testid":"select-object-type",children:pD.map(_=>c.jsx("option",{children:_},_))}),c.jsx(Br,{size:14})]})]}),c.jsxs("div",{className:"edm-file-actions",children:[c.jsxs("button",{className:"btn",disabled:!s.length,onClick:()=>tc(`engineering-${t}-backup.json`,r2(t,s),"application/json"),"data-testid":"button-backup-data",children:[c.jsx(hs,{size:14})," Download backup"]}),c.jsxs("label",{className:"btn",children:[c.jsx(gs,{size:14})," Import backup",c.jsx("input",{type:"file",accept:".json,application/json","aria-label":"Import engineering backup",disabled:!!r.error,onChange:_=>{const Z=_.currentTarget.files?.[0];_.currentTarget.value="",Z&&fn(Z,"backup")}})]}),c.jsx("button",{className:"btn",disabled:pe||!s.some(_=>_.rows.length),onClick:()=>{qa("csv",!0)},"data-testid":"button-report-all",children:"All records · CSV"}),c.jsx("button",{className:"btn",disabled:pe||!s.some(_=>_.rows.length),onClick:()=>{qa("xlsx",!0)},"data-testid":"button-report-all-excel",children:"All records · Excel"}),c.jsxs("button",{className:"btn danger",type:"button",onClick:()=>{fa()},disabled:xt,"data-testid":"button-manage-saved-pdfs",children:[c.jsx(ps,{size:14}),"Select PDFs to delete"]}),r.error&&c.jsx("button",{className:"btn",onClick:()=>{try{const _=io(t);_&&tc(`engineering-${t}-raw.json`,_,"application/json")}catch{$e("Device storage cannot be accessed. The saved data has not been changed.")}},children:"Export raw backup"}),r.error&&c.jsx("button",{className:"btn danger",onClick:()=>{if(window.confirm("Delete unreadable engineering data for this discipline? Download a raw backup first. This cannot be undone and does not delete PDFs or the old demo data."))try{window.localStorage.removeItem(`pid-mapping-studio:engineering-workspace:v2:${t}`),window.location.reload()}catch{$e("Device storage cannot be cleared. The saved data has not been changed.")}},children:"Reset unreadable data"}),c.jsx("span",{children:"Local storage only · download backups regularly"})]}),kt&&c.jsx("div",{className:"edm-pdf-clear-message",role:"status","data-testid":"status-pdf-clear",children:kt}),nt&&c.jsx("div",{className:"edm-pdf-dialog-backdrop",children:c.jsxs("section",{className:"edm-pdf-dialog",role:"dialog","aria-modal":"true","aria-labelledby":"edm-pdf-dialog-title","data-testid":"dialog-manage-saved-pdfs",children:[c.jsxs("header",{children:[c.jsxs("div",{children:[c.jsx("span",{className:"edm-section-kicker",children:"DEVICE-LOCAL SOURCE FILES"}),c.jsx("h2",{id:"edm-pdf-dialog-title",children:"Choose PDFs to delete"}),c.jsx("p",{children:"Tick only files to remove. Unchecked PDFs stay saved."})]}),c.jsx("button",{className:"btn subtle",type:"button",disabled:xt,"aria-label":"Close PDF selection",onClick:()=>st(!1),children:"Close"})]}),c.jsxs("div",{className:"edm-pdf-dialog-controls",children:[c.jsxs("span",{role:"status",children:[it.size," selected of ",Fe.length]}),c.jsx("button",{className:"btn",type:"button",disabled:sa||xt||!Fe.length,onClick:()=>xe(new Set(Fe.map(_=>_.id))),children:"Select all"}),c.jsx("button",{className:"btn",type:"button",disabled:xt||!it.size,onClick:()=>xe(new Set),children:"Clear selection"})]}),c.jsx("div",{className:"edm-pdf-dialog-list",children:sa?c.jsx("p",{role:"status",children:"Loading saved PDFs…"}):an?c.jsx("p",{role:"alert",children:an}):Fe.length?Fe.map(_=>c.jsxs("label",{className:"edm-pdf-dialog-item",children:[c.jsx("input",{type:"checkbox",checked:it.has(_.id),disabled:xt,onChange:Z=>xe(he=>{const De=new Set(he);return Z.target.checked?De.add(_.id):De.delete(_.id),De}),"aria-label":`Select ${_.discipline} ${_.alias} for deletion`,"data-testid":`checkbox-delete-pdf-${_.id}`}),c.jsxs("span",{children:[c.jsxs("strong",{children:[_.discipline," · ",_.alias]}),c.jsxs("small",{children:[_.originalName||"Original filename unavailable"," · ",_.pageCount," page(s) · ",Math.max(.01,_.size/(1024*1024)).toFixed(2)," MB"]})]})]},_.id)):c.jsx("p",{className:"edm-pdf-dialog-empty",children:"No saved PDFs on this device."})}),c.jsx("p",{className:"edm-pdf-dialog-warning",children:"Deleting removes the PDF and its saved text/OCR. EDE records and Legends stay, but links to deleted source PDFs will stop working."}),c.jsxs("footer",{children:[c.jsx("button",{className:"btn subtle",type:"button",disabled:xt,onClick:()=>st(!1),children:"Cancel"}),c.jsxs("button",{className:"btn danger",type:"button",disabled:xt||sa||!it.size,onClick:()=>{Pt()},"data-testid":"button-delete-selected-pdfs",children:[c.jsx(ps,{size:14}),xt?"Deleting…":`Delete selected (${it.size})`]})]})]})}),c.jsxs("div",{className:"edm-workspace",children:[c.jsxs("aside",{className:"edm-catalog",children:[c.jsxs("div",{className:"edm-panel-head",children:[c.jsxs("span",{children:[c.jsx(Vp,{size:15})," Catalog"]}),c.jsx("span",{className:"edm-counter",children:s.length})]}),c.jsxs("div",{className:"edm-catalog-search",children:[c.jsx(Ni,{size:13}),c.jsx("input",{"aria-label":"Filter drawings",placeholder:"Filter drawings…",value:N,onChange:_=>k(_.target.value),"data-testid":"input-catalog-filter"})]}),c.jsxs("div",{className:"edm-catalog-label",children:["DRAWINGS · ",t.toUpperCase()]}),c.jsxs("div",{className:"edm-drawing-list",children:[s.filter(_=>_.name.toLowerCase().includes(N.toLowerCase())).map(_=>c.jsxs("button",{className:`edm-drawing-item ${y.id===_.id?"selected":""}`,onClick:()=>gn(_.id),"data-testid":`button-drawing-${_.id}`,children:[c.jsx(ur,{size:15}),c.jsxs("span",{children:[c.jsx("strong",{children:_.name}),c.jsxs("small",{children:[_.revision," · ",_.rows.length," records"]})]})]},_.id)),!s.some(_=>_.name.toLowerCase().includes(N.toLowerCase()))&&c.jsx("div",{className:"edm-empty",children:"No drawings match."})]}),c.jsxs("form",{className:"edm-create-drawing",onSubmit:zn,children:[c.jsxs("label",{children:["Drawing reference",c.jsx("input",{value:E,onChange:_=>R(_.target.value),maxLength:160,required:!0,placeholder:"e.g. PID-001","aria-label":"New drawing reference","data-testid":"input-new-drawing"})]}),c.jsxs("label",{children:["Revision",c.jsx("input",{value:T,onChange:_=>S(_.target.value),maxLength:80,"aria-label":"New drawing revision"})]}),c.jsxs("button",{className:"btn primary",disabled:!!r.error,"data-testid":"button-add-drawing",children:[c.jsx(Di,{size:14})," Add drawing"]})]}),y.id&&c.jsxs("button",{className:"btn danger edm-delete-drawing",disabled:!!r.error,onClick:()=>{if(!window.confirm(`Delete drawing ${y.name} and its ${u.length} records? Download a backup first. This does not delete source PDFs.`))return;const _=s.filter(Z=>Z.id!==y.id);zt(_)&&(m(_[0]?.id??""),v(""),ae(0))},"data-testid":"button-delete-drawing",children:[c.jsx(ps,{size:14})," Delete drawing"]}),c.jsxs("div",{className:"edm-catalog-foot",children:["No invented sample records.",c.jsx("br",{}),"Source PDFs stay in your workspace."]})]}),c.jsxs("section",{className:"edm-main",children:[c.jsxs("section",{className:"edm-preview panel edm-source-summary",children:[c.jsxs("header",{children:[c.jsxs("div",{children:[c.jsx("span",{className:"edm-section-kicker",children:"ACTIVE DRAWING RECORD"}),c.jsx("strong",{"data-testid":"text-active-drawing",children:y.name})]}),c.jsx("span",{className:"edm-revision",children:y.revision})]}),c.jsx("p",{children:y.sourcePdfId?`${y.sourceAlias??"PDF"} tag candidates and clearly labelled values are stored here. Every extracted record needs review. Blank fields mean the PDF text/OCR did not provide a clear value.`:"Add records manually or import them from CSV. New PDF tag candidates appear here with a source page and a review status."}),c.jsxs(xa,{href:y.sourcePdfId?`/workspace/${t}?pdf=${encodeURIComponent(y.sourcePdfId)}&page=${encodeURIComponent(y.rows.find(_=>_.sourcePdfId)?.sourcePage||"1")}#pdf-workflow-title`:`/workspace/${t}`,className:"btn subtle",children:[c.jsx(ur,{size:14})," ",y.sourcePdfId?"Open source PDF page":"View original PDFs"]}),c.jsxs("div",{className:"edm-autocad-status",role:"note",children:[c.jsx("strong",{children:"AutoCAD 2020: not connected."})," EDE extraction does not create a DWG."]})]}),c.jsxs("section",{className:"edm-editor panel",children:[c.jsxs("div",{className:"edm-editor-title",children:[c.jsxs("div",{children:[c.jsx("span",{className:"edm-section-kicker",children:"DATA WORKSPACE"}),c.jsx("h2",{children:"Engineering Data Editor"})]}),c.jsx("div",{className:"edm-type-chip",children:P})]}),c.jsxs("form",{className:"edm-add-record",onSubmit:fr,children:[c.jsxs("label",{children:["Object type",c.jsx("select",{value:L,onChange:_=>C(_.target.value),"aria-label":"New record type",children:ki.map(_=>c.jsx("option",{children:_},_))})]}),c.jsxs("label",{children:["Item tag",c.jsx("input",{value:A,onChange:_=>I(_.target.value),maxLength:160,required:!0,placeholder:"e.g. P-101","aria-label":"New item tag","data-testid":"input-new-tag"})]}),c.jsxs("button",{className:"btn primary",disabled:!y.id||!!r.error,"data-testid":"button-add-record",children:[c.jsx(Di,{size:14})," Add record"]})]}),c.jsxs("div",{className:"edm-report-actions",children:[c.jsxs("button",{className:"btn",disabled:pe||!lt.length,onClick:()=>{qa("csv")},"data-testid":"button-export-report",children:[c.jsx(hs,{size:14})," Current view · CSV"]}),c.jsxs("button",{className:"btn",disabled:pe||!lt.length,onClick:()=>{qa("xlsx")},"data-testid":"button-export-excel",children:[c.jsx(hs,{size:14})," Current view · Excel"]}),c.jsxs("label",{className:"btn",children:[c.jsx(gs,{size:14})," Import CSV",c.jsx("input",{type:"file",accept:".csv,text/csv","aria-label":"Import engineering CSV",disabled:!y.id||!!r.error,onChange:_=>{const Z=_.currentTarget.files?.[0];_.currentTarget.value="",Z&&fn(Z,"csv")}})]}),c.jsx("button",{className:"btn subtle",onClick:()=>tc("engineering-import-template.csv",l2([]),"text/csv;charset=utf-8"),"data-testid":"button-csv-template",children:"CSV template"}),c.jsxs("button",{className:"btn danger",disabled:!qe||!!r.error,onClick:pn,"data-testid":"button-delete-record",children:[c.jsx(ps,{size:14})," Delete selected"]})]}),c.jsxs("div",{className:"edm-export-note","aria-live":"polite",children:[c.jsx("span",{children:"Current view: shown columns, filters, sorting and all matching rows across pages. Excel also includes group summaries. CSV has no visual formatting."}),pe&&c.jsx("strong",{role:"status",children:"Preparing export…"}),Y&&c.jsx("strong",{role:"status",children:Y}),Te&&c.jsx("strong",{role:"alert",children:Te})]}),c.jsx(lD,{order:ee,hidden:V,onChange:(_,Z)=>{z(_),oe(Z)}}),c.jsxs("div",{className:"edm-placement-legend","aria-label":"CAD placement status legend",children:[c.jsxs("span",{children:[c.jsx("i",{className:"available","aria-hidden":"true",children:"●"})," Available / not placed"]}),c.jsxs("span",{children:[c.jsx("i",{className:"current","aria-hidden":"true",children:"●"})," On this drawing"]}),c.jsxs("span",{children:[c.jsx("i",{className:"another","aria-hidden":"true",children:"●"})," On another drawing"]}),c.jsx("small",{children:"Based on the saved reference only; CAD is not connected for live verification."})]}),c.jsxs("div",{className:"edm-grid-toolbar",children:[c.jsxs("label",{className:"edm-global-search",children:[c.jsx(Ni,{size:14}),c.jsx("input",{placeholder:"Search all fields…","aria-label":"Search engineering data",value:x,onChange:_=>{O(_.target.value),ae(0)},"data-testid":"input-engineering-search"})]}),c.jsxs("span",{className:"edm-result-total","data-testid":"text-result-count",children:[Ut.length," records"]}),c.jsxs("button",{className:"edm-toolbar-button",onClick:()=>{O(""),te("All types"),q({}),ae(0)},"data-testid":"button-clear-filters",children:[c.jsx(lp,{size:14})," Clear filters"]})]}),c.jsxs("div",{className:"edm-groups",onDragOver:_=>_.preventDefault(),onDrop:ws,"data-testid":"drop-column-group",children:[c.jsx("span",{children:"GROUP BY"}),K.length?K.map(_=>c.jsxs("button",{onClick:()=>le(Z=>Z.filter(he=>he!==_)),title:"Remove group",children:[Rt[_]," ",c.jsx("b",{children:"×"})]},_)):c.jsx("em",{children:"Drag a column header here to group records"})]}),c.jsxs("label",{className:"edm-group-select",children:["Add group",c.jsxs("select",{value:"","aria-label":"Add group",onChange:_=>{_.target.value&&(_t(_.target.value),ae(0))},children:[c.jsx("option",{value:"",children:"Choose a column…"}),cr.filter(_=>!K.includes(_)).map(_=>c.jsx("option",{value:_,children:Rt[_]},_))]})]}),c.jsx("p",{className:"edm-table-sizing-help",children:"Drag a column edge to resize it. Double-click an edge to fit the text."}),Dn.map(_=>c.jsxs("div",{className:"edm-group-summary",children:[c.jsx("strong",{children:_.label}),_.values.map(({value:Z,count:he})=>c.jsxs("span",{children:[Z,c.jsx("i",{children:he})]},Z))]},_.field)),c.jsx("div",{className:"edm-table-wrap",children:c.jsxs("table",{ref:Ce,className:"edm-table",style:{width:U,minWidth:U},children:[c.jsx("colgroup",{children:Ft.map(_=>c.jsx("col",{style:{width:Qt(_)}},_))}),c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsxs("th",{className:"edm-rownum",children:[c.jsx("div",{className:"edm-column-heading",children:c.jsx("span",{className:"edm-column-heading-label",children:"#"})}),Ya("rowNumber","row number")]}),c.jsxs("th",{children:[c.jsxs("div",{className:"edm-column-heading",children:[c.jsx("span",{className:"edm-column-heading-label",children:"Object type"}),c.jsx(ob,{label:"Object type",options:ia.type,selectedValues:Ee.type,onApply:_=>hn("type",_)})]}),Ya("type","Object type")]}),Je.map(_=>c.jsxs("th",{draggable:!0,onDragStart:Z=>Z.dataTransfer.setData("text/engineering-field",_),children:[c.jsxs("div",{className:"edm-column-heading",children:[c.jsxs("button",{className:"edm-column-sort",title:no[_],onClick:()=>Yn(_),"data-testid":`button-sort-${_}`,children:[Rt[_],c.jsx("span",{children:se.field===_?se.direction===1?"↑":"↓":"↕"})]}),c.jsx(ob,{label:Rt[_],options:ia[_],selectedValues:Ee[_],onApply:Z=>hn(_,Z)})]}),Ya(_,Rt[_])]},_))]})}),c.jsxs("tbody",{children:[Ha.map((_,Z)=>{const he=b===_.id,De=n2(_,y),Oe=De==="current"?"On this drawing":De==="another"?"On another drawing":"Available / not placed";return c.jsxs("tr",{className:he?"selected":"","data-stable-id":_.id,"data-placement-status":De,onClick:()=>v(_.id),"data-testid":`row-engineering-${_.id}`,children:[c.jsx("td",{className:"edm-rownum",children:X*de+Z+1}),c.jsx("td",{children:c.jsx("span",{className:`edm-type-badge ${_.type.toLowerCase().replace(/\s+/g,"-")}`,children:_.type})}),Je.map(ke=>{const M=Mn(_,ke);return ke==="notes"?c.jsx("td",{className:"edm-notes-cell",children:he?c.jsx("textarea",{"aria-label":`Notes for ${_.itemTag}`,rows:2,maxLength:2e3,value:M,onClick:ue=>ue.stopPropagation(),onChange:ue=>_a(_.id,ke,ue.target.value),"data-testid":`input-cell-${_.id}-${ke}`}):c.jsx("span",{title:M,children:M||"—"})},ke):ke==="itemTag"?c.jsxs("td",{className:"mono edm-item-tag-cell",children:[c.jsxs("span",{className:`edm-placement-indicator ${De}`,"aria-label":`Placement: ${Oe}`,title:`Placement: ${Oe}`,children:[c.jsx("i",{"aria-hidden":"true",children:"●"}),c.jsx("span",{children:Oe})]}),he?c.jsx("input",{className:"edm-item-tag-editor","aria-label":`${Rt[ke]} for ${_.itemTag}`,value:M,onClick:ue=>ue.stopPropagation(),onChange:ue=>_a(_.id,ke,ue.target.value),"data-testid":`input-cell-${_.id}-${ke}`}):c.jsx("span",{className:`edm-tag-value ${De}`,"data-testid":`text-item-tag-${_.id}`,children:M})]},ke):c.jsx("td",{className:ke==="stableId"?"mono":"",children:ke==="stableId"?c.jsx("span",{className:"edm-stable-id-value",title:M,"aria-label":`Stable ID ${M}`,children:M}):he&&(ke==="reviewStatus"||ke==="groupStatus")?c.jsx("select",{"aria-label":`${Rt[ke]} for ${_.itemTag}`,value:M,onClick:ue=>ue.stopPropagation(),onChange:ue=>_a(_.id,ke,ue.target.value),"data-testid":`input-cell-${_.id}-${ke}`,children:(ke==="reviewStatus"?["Needs review","Reviewed","Manual"]:["","Start","Continue","Branch","Merge","End-of-Group"]).map(ue=>c.jsx("option",{value:ue,children:ue||"Not set"},ue))}):he?c.jsx("input",{"aria-label":`${Rt[ke]} for ${_.itemTag}`,value:M,onClick:ue=>ue.stopPropagation(),onChange:ue=>_a(_.id,ke,ue.target.value),"data-testid":`input-cell-${_.id}-${ke}`}):c.jsx("span",{title:M,children:M||"—"})},ke)})]},_.id)}),!Ha.length&&c.jsx("tr",{children:c.jsx("td",{colSpan:Je.length+2,children:c.jsx("div",{className:"edm-empty",children:"No records match these filters."})})})]})]})}),c.jsxs("footer",{className:"edm-pagination",children:[c.jsxs("span",{children:["Showing ",c.jsxs("strong",{children:[lt.length?X*de+1:0,"–",Math.min((X+1)*de,lt.length)]})," of ",c.jsx("strong",{children:lt.length})]}),c.jsxs("label",{children:["Rows ",c.jsx("select",{value:de,onChange:_=>{ve(Number(_.target.value)),ae(0)},"aria-label":"Rows per page","data-testid":"select-page-size",children:[8,12,24,36].map(_=>c.jsx("option",{value:_,children:_},_))})," per page"]}),c.jsxs("div",{className:"edm-page-controls",children:[c.jsx("button",{disabled:X===0,onClick:()=>Vr(X-1),"aria-label":"Previous page","data-testid":"button-page-previous",children:c.jsx(bb,{size:15})}),c.jsxs("span",{children:["Page ",X+1," of ",vt]}),c.jsx("button",{disabled:X>=vt-1,onClick:()=>Vr(X+1),"aria-label":"Next page","data-testid":"button-page-next",children:c.jsx(Hp,{size:15})})]})]})]})]}),c.jsxs("aside",{className:"edm-properties panel",children:[c.jsxs("div",{className:"edm-panel-head",children:[c.jsx("span",{children:"Properties"}),c.jsx("span",{className:"edm-counter",children:qe?"EDIT":""})]}),c.jsxs("details",{className:"edm-field-guide",children:[c.jsx("summary",{children:"What do these fields mean?"}),c.jsx("dl",{children:cr.map(_=>c.jsxs("div",{children:[c.jsx("dt",{children:Rt[_]}),c.jsx("dd",{children:no[_]})]},_))})]}),qe&&c.jsxs("label",{className:"edm-record-type",children:["Object type",c.jsx("select",{value:qe.type,"aria-label":"Selected record type",disabled:!!r.error,onChange:_=>ha(u.map(Z=>Z.id===qe.id?{...Z,type:_.target.value}:Z)),children:ki.map(_=>c.jsx("option",{children:_},_))})]}),qe?c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"edm-property-summary",children:[c.jsx("span",{className:"edm-property-icon",children:mD(qe.type)}),c.jsxs("div",{children:[c.jsx("strong",{"data-testid":"text-selected-tag",children:qe.itemTag}),c.jsxs("small",{children:[qe.type," · ",y.revision]})]})]}),(qe.sourcePdfId??y.sourcePdfId)&&c.jsxs(xa,{className:"btn subtle edm-source-locate",href:`/workspace/${t}?pdf=${encodeURIComponent(qe.sourcePdfId??y.sourcePdfId??"")}&page=${encodeURIComponent(String(qe.sourceLocations?.[0]?.pageNumber??qe.sourcePage??"1"))}&record=${encodeURIComponent(qe.id)}#pdf-workflow-title`,"data-testid":"link-selected-source-location",children:[c.jsx(ur,{size:13})," Locate on source PDF",c.jsx("small",{children:qe.sourceLocations?.length?`${qe.sourceLocations.length} OCR location(s) · review required`:`Page ${qe.sourcePage||"1"} · no exact position saved`})]}),c.jsxs("div",{className:"edm-stable-id-panel",children:[c.jsx("span",{children:"STABLE ID"}),c.jsx("code",{"data-testid":"text-stable-id",children:qe.id}),c.jsx("small",{children:"Permanent record identity. It does not change with the tag or drawing."})]}),c.jsxs("div",{className:"edm-property-scroll",children:[c.jsx("div",{className:"edm-property-group",children:"IDENTIFICATION"}),["itemTag","tagPrefix","tagSequence","tagSuffix","equipmentClass","equipmentType","equipmentName","drawingRef"].map(_=>c.jsxs("label",{className:"edm-property-field",children:[c.jsx("span",{title:no[_],children:Rt[_]}),c.jsx("input",{value:qe[_],onChange:Z=>_a(qe.id,_,Z.target.value),"data-testid":`property-${_}`})]},_)),c.jsx("div",{className:"edm-property-group",children:"CAD PLACEMENT"}),c.jsxs("label",{className:"edm-property-field",children:[c.jsx("span",{title:no.placementDrawingRef,children:Rt.placementDrawingRef}),c.jsx("input",{list:"edm-placement-drawings",value:qe.placementDrawingRef,onChange:_=>_a(qe.id,"placementDrawingRef",_.target.value),"data-testid":"property-placementDrawingRef",placeholder:"Blank = available / not placed"}),c.jsx("small",{children:"Reference only. This browser is not connected to CAD geometry."})]}),c.jsx("datalist",{id:"edm-placement-drawings",children:s.map(_=>c.jsx("option",{value:_.name},_.id))}),c.jsx("div",{className:"edm-property-group",children:qe.type==="Pipe Run"?"PIPE RUN & PROCESS":"PROCESS & CONNECTION"}),(qe.type==="Pipe Run"?["nominalDiameter","plantGroup","fluidService","pipingMaterial","lineSpec","flow","flowDirection","heatTracing","insulation","fromTag","toTag","groupStatus","opcDrawing","connection","description"]:["nominalDiameter","pipingMaterial","lineSpec","flow","heatTracing","insulation","opcDrawing","connection","description"]).map(_=>{const Z=_;return c.jsxs("label",{className:"edm-property-field",children:[c.jsx("span",{title:no[Z],children:Rt[Z]}),Z==="groupStatus"?c.jsx("select",{value:qe.groupStatus,onChange:he=>_a(qe.id,"groupStatus",he.target.value),"aria-label":"Pipe run group status",children:["","Start","Continue","Branch","Merge","End-of-Group"].map(he=>c.jsx("option",{value:he,children:he||"Not set"},he))}):c.jsx("input",{value:qe[Z],onChange:he=>_a(qe.id,Z,he.target.value),"data-testid":`property-${Z}`})]},Z)}),c.jsx("div",{className:"edm-property-group",children:"NOTES"}),c.jsxs("label",{className:"edm-property-field",children:[c.jsx("span",{title:no.notes,children:Rt.notes}),c.jsx("textarea",{rows:5,maxLength:2e3,value:qe.notes,onChange:_=>_a(qe.id,"notes",_.target.value),"data-testid":"property-notes"})]})]}),c.jsxs("div",{className:"edm-save-state",role:"status","data-testid":"status-local-save",children:[c.jsx("span",{})," Edits save automatically in this browser"]})]}):c.jsx("div",{className:"edm-empty",children:"Select a graphic or table row to inspect properties."})]})]}),c.jsxs("footer",{className:"edm-footnote",children:[c.jsx("span",{children:"© 2026 gaurav.cbiindia · DEVICE-LOCAL DATA"}),c.jsxs("span",{children:[u.length," records · ",y.name," · ",t.toUpperCase(),"-isolated browser storage"]})]}),je&&c.jsx("div",{className:"edm-storage-error",role:"alert","data-testid":"status-storage-error",children:je})]})}function yD({assetId:t,candidateId:r,blockName:s,entityType:o,description:l,disabled:p,onDescriptionChange:g}){const[f,m]=j.useState(null),[y,u]=j.useState("");j.useEffect(()=>{let v=!0;return m(null),u(""),cv(t).then(E=>{v&&m(E)},E=>{v&&u(E instanceof Error?E.message:"Preview could not be read.")}),()=>{v=!1}},[t]);const b=o==="directionArrow"?[]:(f?.nearbyLabels??[]).filter(v=>!nf(v));return c.jsxs("section",{className:"cad-block-review-visual","aria-label":`Identify block ${s}`,"data-testid":`preview-block-${r}`,children:[c.jsxs("div",{className:"cad-block-review-image",children:[f?.previewSvg?c.jsx("img",{src:`data:image/svg+xml;charset=utf-8,${encodeURIComponent(f.previewSvg)}`,alt:`DXF geometry preview of block ${s}`,"data-testid":`img-block-${r}`}):c.jsxs("div",{className:"cad-block-preview-empty",role:"status",children:[c.jsx("strong",{children:y?"Preview could not load":f?"Overview DXF needed":"Loading local preview…"}),c.jsx("span",{children:y||(f?"Run PIDEXPORTOVERVIEW on the original SOURCE drawing. Add its *_OVERVIEW.dxf to the existing extraction ZIP and import again. Do not repeat the full block extraction.":"")})]}),c.jsx("small",{children:"Visual aid only—not a fidelity check. Fonts, hatches, masks and some CAD entities may be simplified or absent."})]}),c.jsxs("div",{className:"cad-block-review-labels",children:[c.jsx("strong",{children:o==="directionArrow"?"Direction Arrow":"Nearby legend text"}),c.jsx("small",{children:o==="directionArrow"?"Kept as its own P&ID entity; no equipment, instrument, or component name is inferred from nearby text.":"Suggested by position, not confirmed identity. Multiple parts may share one assembly description."}),b.length?c.jsx("div",{className:"cad-block-label-choices",children:b.map((v,E)=>c.jsx("button",{type:"button",className:"btn subtle",disabled:p,onClick:()=>g(v),"data-testid":`button-use-label-${r}-${E}`,children:v},`${v}-${E}`))}):c.jsx("p",{"data-testid":`status-no-label-${r}`,children:o==="directionArrow"?f?.sourcePlacements?.length?`Source insert context retained: ${f.sourcePlacements.map(v=>`${v.layer}, ${v.rotationDegrees}° (${v.count})`).join("; ")}.`:"Source rotation and layer context will be used if an overview DXF is available.":f?.labelMatchAmbiguous?"Ambiguous: this block is used beside different legend labels. No item name is suggested; verify it from the source.":f?.labelMatchSkipped?"Skipped: this insert is on layer 0 or a primary process-pipe layer, so its nearby label is not used as an item mapping.":f?.previewSvg?"No nearby label found. Verify the source drawing and enter the description below.":"Label suggestions appear after an overview DXF is imported."}),c.jsxs("label",{children:[c.jsx("span",{children:"Confirmed item description"}),c.jsx("input",{value:l,onChange:v=>g(v.target.value),placeholder:"Verify the source, then enter the real item name",disabled:p,"data-testid":`input-item-description-${r}`})]}),c.jsx("small",{children:"Saved only when you approve this record. A label does not automatically choose a category or CAD layer."})]})]})}const Uv={titleBlock:"Title block",layer:"Layer",textStyle:"Text style",linetype:"Linetype",dimensionStyle:"Dimension style",symbol:"Symbol",directionArrow:"Direction Arrow",legend:"Legend"};function yi(t){return Uv[t]??"CAD standard"}function bD(t,r){if(t.proposedScope==="project"&&t.projectId){const s=[...new Set(r.filter(o=>o.proposedScope==="project"&&o.projectId).map(o=>o.projectId))].sort();return`Project ${String(s.indexOf(t.projectId)+1).padStart(2,"0")}`}if(t.proposedScope==="company"){const s=[...new Set(r.filter(o=>o.proposedScope==="company").map(o=>o.sourceGroup))].sort();return`Legends Library source ${String(s.indexOf(t.sourceGroup)+1).padStart(2,"0")}`}return"Unclassified source"}function db(t,r){return`Project ${String(r.indexOf(t)+1).padStart(2,"0")}`}function jn(t,r){return t.find(s=>s.label===r)?.value.trim()??""}function ub({value:t,disabled:r,onChange:s}){let o=null,l="";try{o=ms(t)}catch(T){l=T instanceof Error?T.message:"Enter a valid X,Y outline."}const p=o?.map(([T])=>T)??[],g=o?.map(([,T])=>T)??[],f=Math.min(...p),m=Math.max(...p),y=Math.min(...g),u=Math.max(...g),b=m-f||1,v=u-y||1,E=9,R=o?.map(([T,S])=>`${E+(T-f)/b*(160-E*2)},${90-E-(S-y)/v*(90-E*2)}`).join(" ");return c.jsxs("label",{className:"candidate-fallback-category valve-mask-editor",children:[c.jsxs("span",{children:["Valve-body Wipeout outline ",c.jsx("small",{children:"Reviewed block-local X,Y points; do not include pipe tails. Separate points with semicolons."})]}),c.jsx("textarea",{value:t,onChange:T=>s(T.target.value),placeholder:"x,y; x,y; x,y; …","aria-label":"Valve-body Wipeout outline points",rows:3,disabled:r}),c.jsx("small",{className:"candidate-layer-help",children:"Enter vertices in order using the valve block’s local drawing units. The small preview shows only the mask contour, not the source CAD block."}),o&&R?c.jsx("svg",{className:"valve-mask-preview",viewBox:"0 0 160 90",role:"img","aria-label":"Preview of the saved valve mask outline",children:c.jsx("polygon",{points:R})}):c.jsx("small",{className:"candidate-layer-help",children:l}),c.jsx("small",{className:"candidate-layer-help",children:"The runner masks only inside this polygon, leaves the underlying Pipe Run continuous, and draws the valve block on top."})]})}function Ur(t,r){const s=jn(t.item.fields,"Source discipline");if(s!=="PFD"&&s!=="P&ID"&&s!=="Shared")return[];const g=[...(t.proposedScope==="company"?"company":"project")==="project"&&t.projectId?r.projects[t.projectId]?.items??[]:[],...r.companyItems].filter(f=>{if(f.category!=="layer"||f.sourceKind!=="extracted-dwg"||f.reviewStatus!=="reviewed")return!1;const m=jn(f.fields,"Source discipline");return s==="Shared"?m==="Shared":m==="Shared"||m===s}).map(f=>jn(f.fields,"CAD name")).filter(f=>f&&f.toUpperCase()!=="0");return[...new Set(g)].sort((f,m)=>f.localeCompare(m))}function vD({library:t,reviewCandidates:r,onApproveCompany:s,onApproveProject:o,onDismiss:l,onUpdateReviewedItem:p,onSetCompanyDefault:g,onSetProjectDefault:f,storageNotice:m="",readOnly:y=!1,reviewOnly:u=!1,backHref:b="/"}){const[v,E]=j.useState("company"),[R,T]=j.useState(""),[S,A]=j.useState("all"),[I,L]=j.useState(""),[C,x]=j.useState(0),[O,N]=j.useState(""),[k,P]=j.useState({}),[te,X]=j.useState({}),[ae,de]=j.useState({}),[ve,se]=j.useState({}),[F,K]=j.useState({}),[le,Ee]=j.useState({}),q=20,ee=j.useMemo(()=>Object.keys(t.projects).sort(),[t.projects]),z=ee.includes(I)?I:ee[0]??"",V=r.filter(Y=>Y.status==="needs-review"),oe=r.filter(Y=>Y.status==="approved").length,ge=r.filter(Y=>Y.status==="dismissed").length,ye=Y=>le[Y.id]??Y.item.category,ze=(Y,fe)=>{const Te=ye(Y),be=Y.item.sourceKind==="extracted-dwg"&&!!Y.item.fields.find(xe=>xe.label==="Block asset ID")?.value.trim(),je=(k[Y.id]??Y.item.fields.find(xe=>xe.label==="Fallback category")?.value??"").trim(),$e=te[Y.id]??Y.item.fields.find(xe=>xe.label==="Target CAD layer")?.value??"";if(Te==="symbol"&&be&&!je){N("Enter the real equipment category (such as pump or valve) before approving an extracted block.");return}if(Te==="symbol"&&be&&!Ur(Y,t).includes($e)){N(Ur(Y,t).length?"Choose an approved non-zero CAD layer for this block before approving it.":"Approve a matching Equipment, Instrument, or other placement layer first. Layer 0 cannot be used for block placement.");return}const Fe=ae[Y.id]??Y.item.fields.find(xe=>xe.label==="Wipeout mask boundary")?.value??"";if(Te==="symbol"&&je.toLowerCase()==="valve")try{ms(Fe)}catch(xe){N(xe instanceof Error?xe.message:"Enter and review a valve-body Wipeout outline before approval.");return}N("");const Be=be?Te==="directionArrow"?[{label:"Entity type",value:"Direction Arrow"},{label:"Item description",value:F[Y.id]||"Direction Arrow"}]:[{label:"Fallback category",value:je},{label:"Target CAD layer",value:$e},{label:"Item description",value:F[Y.id]??jn(Y.item.fields,"Item description")},...je.toLowerCase()==="valve"?[{label:"Wipeout mask boundary",value:Fe}]:[]]:void 0;(fe==="company"?s:o)(Y.id,Be,be?Te:void 0)&&N(fe==="company"?"Approved and added to the Legends Library.":"Approved and added to the project library.")},Ce=Y=>{l(Y)&&N("Record dismissed from the review queue.")},gt=(Y,fe)=>{const Te=ve[Y]??fe.find(be=>be.label==="Wipeout mask boundary")?.value??"";try{ms(Te)}catch(be){N(be instanceof Error?be.message:"Enter a valid valve-body mask outline.");return}p(Y,[{label:"Wipeout mask boundary",value:Te}])&&N("Reviewed valve-body mask saved to the Legends Library.")},at=j.useMemo(()=>{const Y=R.trim().toLowerCase();return V.filter(fe=>{const Te=ye(fe),be=S==="all"||Te===S,je=fe.item.fields.some($e=>`${$e.label} ${$e.value}`.toLowerCase().includes(Y));return be&&(!Y||je||yi(Te).toLowerCase().includes(Y))})},[V,R,S,le]),At=Math.max(1,Math.ceil(at.length/q)),Je=Math.min(C,At-1),Ft=at.slice(Je*q,(Je+1)*q);j.useEffect(()=>x(0),[R,S]);const U=(v==="company"?t.companyItems:t.projects[z]?.items??[]).filter(Y=>{const fe=R.trim().toLowerCase(),Te=S==="all"||Y.category===S,be=Y.fields.some(je=>`${je.label} ${je.value}`.toLowerCase().includes(fe));return Te&&(!fe||be||yi(Y.category).toLowerCase().includes(fe))}),pe=(Y,fe)=>{if(!fs.includes(fe))return;const Te=fe,be=t.companyItems.some(je=>je.category==="titleBlock"&&je.reviewStatus==="reviewed"&&(je.sheetSize===Te||je.fields.some($e=>$e.label==="Sheet size"&&$e.value===Te)));if(Te!==t.companyDefaults[Y]&&!be){N(`Approve a company title-block mapping for ${Te} before changing this default.`);return}N(""),g(Y,Te)},me=(Y,fe,Te)=>{if(!fs.includes(Te))return;const be=Te;if(![...t.projects[Y]?.items??[],...t.companyItems].some(Fe=>Fe.category==="titleBlock"&&Fe.reviewStatus==="reviewed"&&(Fe.sheetSize===be||Fe.fields.some(Be=>Be.label==="Sheet size"&&Be.value===be)))){N(`Approve a title-block mapping for ${be} before saving this project default.`);return}N(""),f(Y,fe,be)};return c.jsxs("main",{className:`standards-page${u?" standards-review-only":""}`,children:[c.jsxs("header",{className:"standards-topbar",children:[c.jsxs(xa,{href:u?b:"/",className:"standards-brand","data-testid":"link-standards-home",children:[c.jsx("span",{className:"standards-mark",children:"PM"}),c.jsxs("span",{children:["Mapping Studio",c.jsx("small",{children:u?"Legends Library / review":"Drafting standards / browser-local"})]})]}),c.jsxs("div",{className:"standards-top-meta",children:[c.jsxs("span",{className:"standards-local",children:[c.jsx("i",{}),y?"Read only · storage issue":"Browser-local"]}),c.jsx("span",{className:"standards-version",children:"LIBRARY · 1.0"})]})]}),c.jsxs("div",{className:"standards-content",children:[c.jsxs("section",{className:"standards-intro",children:[c.jsxs("div",{children:[u&&c.jsxs(xa,{className:"standards-return",href:b,children:["← Back to ",b.endsWith("/pfd")?"PFD":"P&ID"," workspace"]}),c.jsxs("div",{className:"standards-eyebrow",children:[u?"Legends Library":"Standards library"," ",c.jsx("span",{children:"/"})," human review"]}),c.jsx("h1",{children:u?"Review extracted standards":"Drafting standards"}),c.jsx("p",{children:u?"Check extracted blocks, layers, text styles, and line types. Nothing becomes part of the Legends Library until you approve it.":"Inspect source-derived CAD values before they become defaults. Project choices stay separate from the Legends Library."})]}),c.jsxs("div",{className:"standards-local-seal",children:[c.jsx(pr,{size:15}),c.jsxs("span",{children:["LOCAL ONLY",c.jsx("small",{children:"Nothing is uploaded or shared"})]})]})]}),c.jsxs("div",{className:"standards-trust-note",children:[c.jsx(ip,{size:16}),c.jsxs("span",{children:[c.jsx("strong",{children:"Review before use."})," ",u?"Each extracted record remains pending until you approve it to the Legends Library or dismiss it. Source filenames are hidden.":"Source-derived values remain unapproved until you choose a scope. Company/client identifiers and source file names are hidden here."]}),c.jsxs("span",{className:"standards-schema",children:["SCHEMA ",t.schemaVersion]})]}),m&&c.jsx("div",{className:"standards-storage-banner",role:"alert",children:m}),c.jsxs("section",{className:"standards-metrics","aria-label":"Review summary",children:[c.jsxs("div",{className:"standards-metric metric-pending",children:[c.jsx("span",{className:"metric-icon",children:c.jsx(zr,{size:16})}),c.jsxs("span",{children:[c.jsx("small",{children:"Awaiting review"}),c.jsx("strong",{children:V.length.toString().padStart(2,"0")})]}),c.jsx("span",{className:"metric-note",children:"SOURCE MAPPINGS"})]}),c.jsxs("div",{className:"standards-metric",children:[c.jsx("span",{className:"metric-icon",children:c.jsx(Ym,{size:16})}),c.jsxs("span",{children:[c.jsx("small",{children:"Approved from queue"}),c.jsx("strong",{children:oe.toString().padStart(2,"0")})]}),c.jsx("span",{className:"metric-note",children:"HUMAN CONFIRMED"})]}),c.jsxs("div",{className:"standards-metric",children:[c.jsx("span",{className:"metric-icon",children:c.jsx(Yp,{size:16})}),c.jsxs("span",{children:[c.jsx("small",{children:"Dismissed"}),c.jsx("strong",{children:ge.toString().padStart(2,"0")})]}),c.jsx("span",{className:"metric-note",children:"NOT IN LIBRARY"})]})]}),c.jsxs("div",{className:"standards-layout",children:[c.jsxs("section",{className:"standards-review panel",children:[c.jsxs("div",{className:"standards-panel-head",children:[c.jsxs("div",{children:[c.jsx("span",{className:"standards-kicker",children:"INBOX / SOURCE-DERIVED"}),c.jsxs("h2",{children:[c.jsx(Aw,{size:17}),"Review queue"]})]}),c.jsxs("span",{className:"standards-count",children:[V.length," pending"]})]}),c.jsxs("div",{className:"standards-controls",children:[c.jsxs("label",{className:"standards-search",children:[c.jsx(Ni,{size:14}),c.jsx("input",{value:R,onChange:Y=>T(Y.target.value),placeholder:"Search CAD field values…","aria-label":"Search standards","data-testid":"input-standards-search"})]}),c.jsxs("label",{className:"standards-filter",children:[c.jsx(lp,{size:13}),c.jsxs("select",{"aria-label":"Filter by category",value:S,onChange:Y=>A(Y.target.value),"data-testid":"select-standards-category",children:[c.jsx("option",{value:"all",children:"All categories"}),Object.entries(Uv).map(([Y,fe])=>c.jsx("option",{value:Y,children:fe},Y))]}),c.jsx(Br,{size:13})]})]}),O&&c.jsx("div",{className:"standards-action-note",role:"status",children:O}),c.jsxs("div",{className:"standards-candidate-list",children:[Ft.map(Y=>{const fe=ye(Y),Te=Y.item.sourceKind==="extracted-dwg"&&!!jn(Y.item.fields,"Block asset ID");return c.jsxs("article",{className:"candidate-card","data-testid":`candidate-${Y.id}`,children:[c.jsxs("div",{className:"candidate-top",children:[c.jsxs("div",{className:"candidate-category",children:[c.jsx("span",{className:"candidate-glyph",children:c.jsx(bi,{size:15})}),c.jsxs("span",{children:[c.jsx("strong",{children:yi(fe)}),c.jsxs("small",{children:[bD(Y,r)," · ",Y.proposedScope==="project"?"Project proposal":Y.proposedScope==="company"?"Pending review":"Scope not classified"]})]})]}),c.jsxs("span",{className:"candidate-status",children:[c.jsx("i",{}),"Needs review"]})]}),Te&&c.jsxs("label",{className:"candidate-fallback-category",children:[c.jsx("span",{children:"Review entity as"}),c.jsxs("select",{value:fe==="directionArrow"?"directionArrow":"symbol",onChange:be=>{N(""),Ee(je=>({...je,[Y.id]:be.target.value}))},"aria-label":`Review entity type for ${Y.item.name}`,disabled:y,"data-testid":`select-entity-role-${Y.id}`,children:[c.jsx("option",{value:"symbol",children:"Equipment / instrument / component symbol"}),c.jsx("option",{value:"directionArrow",children:"Direction Arrow"})]}),fe==="directionArrow"&&c.jsx("small",{children:"Kept separate from equipment matching. Source insert layers and rotations are retained for later pipe alignment."})]}),(fe==="symbol"||fe==="directionArrow")&&Y.item.sourceKind==="extracted-dwg"&&jn(Y.item.fields,"Block asset ID")&&c.jsx(yD,{assetId:jn(Y.item.fields,"Block asset ID"),candidateId:Y.id,blockName:jn(Y.item.fields,"Block name"),entityType:fe,description:F[Y.id]??(fe==="directionArrow"?"Direction Arrow":jn(Y.item.fields,"Item description")),disabled:y,onDescriptionChange:be=>K(je=>({...je,[Y.id]:be}))}),c.jsx("div",{className:"candidate-fields","aria-label":`${yi(fe)} CAD standard values`,children:Y.item.fields.filter(be=>fe!=="directionArrow"||!["Fallback category","Target CAD layer","Wipeout mask boundary"].includes(be.label)).map((be,je)=>c.jsxs("div",{className:"candidate-field",children:[c.jsx("span",{children:be.label}),c.jsx("strong",{children:be.value||"—"})]},`${be.label}-${je}`))}),fe==="symbol"&&Te&&c.jsxs(c.Fragment,{children:[c.jsxs("label",{className:"candidate-fallback-category",children:[c.jsxs("span",{children:["Fallback category ",c.jsx("small",{children:"Required for safe same-category substitution"})]}),c.jsx("input",{value:k[Y.id]??Y.item.fields.find(be=>be.label==="Fallback category")?.value??"",onChange:be=>{N(""),P(je=>({...je,[Y.id]:be.target.value}))},placeholder:"For example: pump, valve, or instrument","aria-label":`Fallback category for ${Y.item.name}`})]}),(k[Y.id]??Y.item.fields.find(be=>be.label==="Fallback category")?.value??"").trim().toLowerCase()==="valve"&&c.jsx(ub,{value:ae[Y.id]??Y.item.fields.find(be=>be.label==="Wipeout mask boundary")?.value??"",disabled:y,onChange:be=>{N(""),de(je=>({...je,[Y.id]:be}))}}),c.jsxs("label",{className:"candidate-fallback-category",children:[c.jsxs("span",{children:["Target CAD layer ",c.jsx("small",{children:"Actual approved layer; layer 0 is not allowed"})]}),c.jsxs("select",{value:te[Y.id]??Y.item.fields.find(be=>be.label==="Target CAD layer")?.value??"",onChange:be=>{N(""),X(je=>({...je,[Y.id]:be.target.value}))},"aria-label":`Target CAD layer for ${Y.item.name}`,disabled:y||Ur(Y,t).length===0,children:[c.jsx("option",{value:"",children:Ur(Y,t).length?"Select an approved CAD layer…":"Approve a compatible layer first"}),Ur(Y,t).map(be=>c.jsx("option",{value:be,children:be},be))]}),c.jsx("small",{className:"candidate-layer-help",children:Ur(Y,t).length?"The AutoCAD runner will put the inserted block reference on this layer.":"Review and approve the matching source layer first. No layer is guessed automatically."}),c.jsx("small",{className:"candidate-layer-help",children:"Stated Legends layers: equipment uses EQUIP or f_EQUIP; instruments use f_Inst. Extract and approve the matching layer before it appears here."})]})]}),c.jsxs("div",{className:"candidate-actions",children:[c.jsx("span",{className:"candidate-scope-note",children:Y.proposedScope==="project"?"Approve into isolated project library":Y.proposedScope==="company"?"Approve to the Legends Library":"Unclassified source · project-only approval"}),(()=>{const be=fe==="symbol"&&Te;return Y.proposedScope==="company"?c.jsxs("button",{className:"btn primary",onClick:()=>ze(Y,"company"),disabled:y,title:be&&Ur(Y,t).length===0?"Approve a matching non-zero layer first.":void 0,"data-testid":`button-approve-company-${Y.id}`,children:[c.jsx(ro,{size:14}),"Approve to Legends Library"]}):c.jsxs("button",{className:"btn primary",onClick:()=>ze(Y,"project"),disabled:y,title:be&&Ur(Y,t).length===0?"Approve a matching non-zero layer first.":void 0,"data-testid":`button-approve-project-${Y.id}`,children:[c.jsx(ro,{size:14}),"Approve to project"]})})(),c.jsx("button",{className:"btn subtle",onClick:()=>Ce(Y.id),disabled:y,"data-testid":`button-dismiss-${Y.id}`,children:"Dismiss"})]})]},Y.id)}),!Ft.length&&c.jsxs("div",{className:"standards-empty",children:[c.jsx("span",{className:"empty-seal",children:V.length?c.jsx(Ni,{size:20}):c.jsx(Ym,{size:20})}),c.jsx("strong",{children:V.length?"No source mappings match":"Review queue is clear"}),c.jsx("p",{children:V.length?"Try another field value or category.":"New source-derived standards will appear here for human review."}),R||S!=="all"?c.jsx("button",{className:"btn subtle",onClick:()=>{T(""),A("all")},children:"Clear filters"}):null]})]}),at.length>q&&c.jsxs("div",{className:"candidate-pagination",children:[c.jsxs("span",{children:["Showing ",Je*q+1,"–",Math.min((Je+1)*q,at.length)," of ",at.length," matching mappings"]}),c.jsxs("div",{children:[c.jsx("button",{className:"btn subtle",onClick:()=>x(Y=>Math.max(0,Y-1)),disabled:Je===0,children:"Previous"}),c.jsxs("span",{children:["Page ",Je+1," of ",At]}),c.jsx("button",{className:"btn subtle",onClick:()=>x(Y=>Math.min(At-1,Y+1)),disabled:Je>=At-1,children:"Next"})]})]}),c.jsxs("footer",{className:"standards-list-foot",children:[c.jsx("span",{children:"CAD field values only"}),c.jsx("span",{children:"Source labels anonymized"})]})]}),!u&&c.jsxs("aside",{className:"standards-side",children:[c.jsxs("section",{className:"defaults-panel panel",children:[c.jsx("div",{className:"standards-panel-head",children:c.jsxs("div",{children:[c.jsx("span",{className:"standards-kicker",children:"ACTIVE CONFIGURATION"}),c.jsxs("h2",{children:[c.jsx(lp,{size:16}),"Sheet-size defaults"]})]})}),c.jsxs("div",{className:"default-scope-tabs",role:"tablist","aria-label":"Defaults scope",children:[c.jsx("button",{role:"tab","aria-selected":v==="company",className:v==="company"?"selected":"",onClick:()=>E("company"),children:"Company"}),c.jsxs("button",{role:"tab","aria-selected":v==="projects",className:v==="projects"?"selected":"",onClick:()=>E("projects"),children:["Projects ",c.jsx("span",{children:ee.length})]})]}),v==="projects"&&c.jsx("div",{className:"project-picker",children:ee.length?c.jsxs("label",{children:[c.jsx("span",{children:"PROJECT LIBRARY"}),c.jsxs("div",{children:[c.jsx("select",{value:z,onChange:Y=>L(Y.target.value),"aria-label":"Select project library",children:ee.map(Y=>c.jsx("option",{value:Y,children:db(Y,ee)},Y))}),c.jsx(Br,{size:14})]})]}):c.jsxs("div",{className:"project-none",children:[c.jsx("span",{className:"empty-seal",children:c.jsx(bi,{size:17})}),c.jsx("strong",{children:"No project overrides yet"}),c.jsx("small",{children:"Project-specific standards will appear here once available."})]})}),c.jsxs("div",{className:"default-table",children:[c.jsxs("div",{className:"default-table-head",children:[c.jsx("span",{children:"DRAWING PURPOSE"}),c.jsx("span",{children:"SIZE"})]}),xp.map(Y=>{const fe=v==="projects"&&z?t.projects[z]?.defaults[Y]:void 0,Te=fe??t.companyDefaults[Y];return c.jsxs("div",{className:"default-row",children:[c.jsxs("div",{children:[c.jsx("strong",{children:Y}),v==="projects"&&c.jsx("small",{children:fe?"Project override":"Inherited company default"})]}),v==="company"?c.jsxs("label",{className:"size-select",children:[c.jsx("select",{"aria-label":`${Y} company sheet size`,value:t.companyDefaults[Y],onChange:be=>pe(Y,be.target.value),disabled:y,children:fs.map(be=>c.jsx("option",{value:be,children:be},be))}),c.jsx(Br,{size:13})]}):z?c.jsxs("label",{className:`size-select ${fe?"override":""}`,children:[c.jsx("select",{"aria-label":`${Y} project sheet size`,value:Te,onChange:be=>me(z,Y,be.target.value),disabled:y,children:fs.map(be=>c.jsx("option",{value:be,children:be},be))}),c.jsx(Br,{size:13})]}):c.jsx("span",{className:"default-value",children:"—"})]},Y)})]}),c.jsxs("div",{className:"defaults-note",children:[c.jsx(ip,{size:14}),c.jsx("span",{children:"Project selections change only that project. Legends Library defaults remain unchanged."})]})]}),c.jsxs("section",{className:"library-panel panel",children:[c.jsxs("div",{className:"standards-panel-head",children:[c.jsxs("div",{children:[c.jsx("span",{className:"standards-kicker",children:"APPROVED STANDARDS"}),c.jsxs("h2",{children:[c.jsx(bi,{size:16}),v==="company"?"Legends Library":"Project library"]})]}),c.jsx("span",{className:"standards-count",children:U.length})]}),c.jsxs("div",{className:"approved-list",children:[U.map(Y=>c.jsxs("article",{className:"approved-item",children:[c.jsxs("div",{className:"approved-item-head",children:[c.jsx("span",{className:"approved-glyph",children:c.jsx(ro,{size:13})}),c.jsxs("div",{children:[c.jsx("strong",{children:yi(Y.category)}),c.jsx("small",{children:v==="company"?"Legends Library standard":`${db(z,ee)} · project-only`})]})]}),c.jsx("div",{className:"approved-fields",children:Y.fields.map((fe,Te)=>c.jsxs("div",{children:[c.jsx("span",{children:fe.label}),c.jsx("strong",{children:fe.value||"—"})]},`${fe.label}-${Te}`))}),Y.category==="symbol"&&Y.sourceKind==="extracted-dwg"&&jn(Y.fields,"Fallback category").toLowerCase()==="valve"&&c.jsxs(c.Fragment,{children:[c.jsx(ub,{value:ve[Y.id]??Y.fields.find(fe=>fe.label==="Wipeout mask boundary")?.value??"",disabled:y,onChange:fe=>{N(""),se(Te=>({...Te,[Y.id]:fe}))}}),c.jsx("div",{className:"approved-mask-actions",children:c.jsxs("button",{type:"button",className:"btn primary",disabled:y,onClick:()=>gt(Y.id,Y.fields),"data-testid":`button-save-valve-mask-${Y.id}`,children:[c.jsx(ro,{size:13}),"Save reviewed outline"]})})]})]},Y.id)),!U.length&&c.jsxs("div",{className:"approved-empty",children:[c.jsx("span",{className:"empty-seal",children:c.jsx(bi,{size:18})}),c.jsx("strong",{children:v==="company"?"No approved Legends Library standards":"No standards in this project"}),c.jsx("small",{children:v==="company"?"Review and approve source mappings to build the Legends Library.":"Project-approved standards remain isolated from Legends Library defaults."})]})]}),c.jsxs("footer",{className:"library-foot",children:[c.jsx("span",{children:"Visible values are standards fields"}),c.jsx("span",{children:"Descriptions hidden"})]})]})]})]}),c.jsxs("footer",{className:"standards-page-foot",children:[c.jsx("span",{children:"LOCAL-FIRST ENGINEERING WORKSPACE"}),c.jsx("span",{children:u?"Only approved mappings are offered to the CAD runner":"Legends Library and project standards are reviewed separately"})]})]})]})}function pb({backHref:t}){const[r]=j.useState(()=>{try{return{library:qn(),canSave:!0,error:""}}catch(S){return{library:MS(),canSave:!1,error:S instanceof Error?S.message:"The local standards library could not be loaded."}}}),[s,o]=j.useState(r.library),l=j.useRef(r.library),[p,g]=j.useState(r.canSave),[f,m]=j.useState(r.error),y=S=>{if(!p)return m("The local library could not be read safely. Its saved contents were left unchanged."),!1;let A;try{A=S(l.current)}catch(I){return m(I instanceof Error?I.message:"The standards change could not be applied."),!1}try{return Ii(A),l.current=A,o(A),m(""),!0}catch(I){const L=I instanceof Error?I.message:"The standards change could not be saved locally.";return L.startsWith("This browser could not save the CAD standards locally.")&&g(!1),m(L),!1}},u=(S,A,I)=>y(L=>pc(L,S,"company",A,I)),b=(S,A,I)=>y(L=>pc(L,S,"project",A,I)),v=(S,A)=>y(I=>XS(I,S,A)),E=S=>y(A=>WS(A,S)),R=(S,A)=>y(I=>BS(I,S,A)),T=(S,A,I)=>{const L=l.current.projects[S]?.projectName??`Project ${String(Object.keys(l.current.projects).sort().indexOf(S)+1).padStart(2,"0")}`;y(C=>KS(C,S,L,A,I))};return c.jsx(vD,{library:s,reviewCandidates:s.reviewCandidates,reviewOnly:!0,backHref:t,onApproveCompany:u,onApproveProject:b,onUpdateReviewedItem:v,onDismiss:E,onSetCompanyDefault:R,onSetProjectDefault:T,storageNotice:f,readOnly:!p})}const ED="/pid-mapping-studio-app/".replace(/\/$/,"");function wD(){const[t]=Tb();return t==="/admin/library"||t.startsWith("/sign-in")||t.startsWith("/sign-up")?c.jsx(vx,{to:"/"}):t==="/portal"||t==="/library"||t==="/"?c.jsx(_1,{}):t==="/workspace/pfd"?c.jsx(rb,{discipline:"pfd"}):t==="/workspace/pid"?c.jsx(rb,{discipline:"pid"}):t==="/workspace/pfd/engineering-data"?c.jsx(cb,{discipline:"pfd"}):t==="/workspace/pid/engineering-data"?c.jsx(cb,{discipline:"pid"}):t==="/standards-review/pfd"?c.jsx(pb,{backHref:"/workspace/pfd"}):t==="/standards-review/pid"?c.jsx(pb,{backHref:"/workspace/pid"}):c.jsx(I1,{})}function xD(){return c.jsx(bx,{base:ED,children:c.jsx(R1,{children:c.jsx(wD,{})})})}zp.createRoot(document.getElementById("root"),{onCaughtError:(t,r)=>{console.error(t,r.componentStack)}}).render(c.jsx(xD,{}));export{Sn as _,SD as a,JS as c,Oi as g,ef as v,AD as w};
