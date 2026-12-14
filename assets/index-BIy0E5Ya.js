const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-olnI-e7e.js","assets/_commonjs-dynamic-modules-TDtrdbi3.js","assets/exceljs.min-CpVBAG5u.js"])))=>i.map(i=>d[i]);
function yc(t,r){for(var s=0;s<r.length;s++){const o=r[s];if(typeof o!="string"&&!Array.isArray(o)){for(const l in o)if(l!=="default"&&!(l in t)){const u=Object.getOwnPropertyDescriptor(o,l);u&&Object.defineProperty(t,l,u.get?u:{enumerable:!0,get:()=>o[l]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const g of u.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&o(g)}).observe(document,{childList:!0,subtree:!0});function s(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function o(l){if(l.ep)return;l.ep=!0;const u=s(l);fetch(l.href,u)}})();var AD=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Mi(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}function yb(t){if(Object.prototype.hasOwnProperty.call(t,"__esModule"))return t;var r=t.default;if(typeof r=="function"){var s=function o(){var l=!1;try{l=this instanceof o}catch{}return l?Reflect.construct(r,arguments,this.constructor):r.apply(this,arguments)};s.prototype=r.prototype}else s={};return Object.defineProperty(s,"__esModule",{value:!0}),Object.keys(t).forEach(function(o){var l=Object.getOwnPropertyDescriptor(t,o);Object.defineProperty(s,o,l.get?l:{enumerable:!0,get:function(){return t[o]}})}),s}var Ru={exports:{}},di={};var km;function X0(){if(km)return di;km=1;var t=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function s(o,l,u){var g=null;if(u!==void 0&&(g=""+u),l.key!==void 0&&(g=""+l.key),"key"in l){u={};for(var p in l)p!=="key"&&(u[p]=l[p])}else u=l;return l=u.ref,{$$typeof:t,type:o,key:g,ref:l!==void 0?l:null,props:u}}return di.Fragment=r,di.jsx=s,di.jsxs=s,di}var Om;function W0(){return Om||(Om=1,Ru.exports=X0()),Ru.exports}var c=W0();const K0=Mi(c),Z0=yc({__proto__:null,default:K0},[c]);var _u={exports:{}},ui={},Iu={exports:{}},Lu={};var jm;function Q0(){return jm||(jm=1,(function(t){function r(k,G){var ue=k.length;k.push(G);e:for(;0<ue;){var we=ue-1>>>1,O=k[we];if(0<l(O,G))k[we]=G,k[ue]=O,ue=we;else break e}}function s(k){return k.length===0?null:k[0]}function o(k){if(k.length===0)return null;var G=k[0],ue=k.pop();if(ue!==G){k[0]=ue;e:for(var we=0,O=k.length,ee=O>>>1;we<ee;){var z=2*(we+1)-1,X=k[z],ie=z+1,me=k[ie];if(0>l(X,ue))ie<O&&0>l(me,X)?(k[we]=me,k[ie]=ue,we=ie):(k[we]=X,k[z]=ue,we=z);else if(ie<O&&0>l(me,ue))k[we]=me,k[ie]=ue,we=ie;else break e}}return G}function l(k,G){var ue=k.sortIndex-G.sortIndex;return ue!==0?ue:k.id-G.id}if(t.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;t.unstable_now=function(){return u.now()}}else{var g=Date,p=g.now();t.unstable_now=function(){return g.now()-p}}var m=[],y=[],b=1,v=null,f=3,E=!1,C=!1,T=!1,S=!1,A=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function N(k){for(var G=s(y);G!==null;){if(G.callback===null)o(y);else if(G.startTime<=k)o(y),G.sortIndex=G.expirationTime,r(m,G);else break;G=s(y)}}function x(k){if(T=!1,N(k),!C)if(s(m)!==null)C=!0,M||(M=!0,F());else{var G=s(y);G!==null&&se(x,G.startTime-k)}}var M=!1,R=-1,P=5,B=-1;function ne(){return S?!0:!(t.unstable_now()-B<P)}function te(){if(S=!1,M){var k=t.unstable_now();B=k;var G=!0;try{e:{C=!1,T&&(T=!1,I(R),R=-1),E=!0;var ue=f;try{t:{for(N(k),v=s(m);v!==null&&!(v.expirationTime>k&&ne());){var we=v.callback;if(typeof we=="function"){v.callback=null,f=v.priorityLevel;var O=we(v.expirationTime<=k);if(k=t.unstable_now(),typeof O=="function"){v.callback=O,N(k),G=!0;break t}v===s(m)&&o(m),N(k)}else o(m);v=s(m)}if(v!==null)G=!0;else{var ee=s(y);ee!==null&&se(x,ee.startTime-k),G=!1}}break e}finally{v=null,f=ue,E=!1}G=void 0}}finally{G?F():M=!1}}}var F;if(typeof L=="function")F=function(){L(te)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,ve=ce.port2;ce.port1.onmessage=te,F=function(){ve.postMessage(null)}}else F=function(){A(te,0)};function se(k,G){R=A(function(){k(t.unstable_now())},G)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(k){k.callback=null},t.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<k?Math.floor(1e3/k):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_next=function(k){switch(f){case 1:case 2:case 3:var G=3;break;default:G=f}var ue=f;f=G;try{return k()}finally{f=ue}},t.unstable_requestPaint=function(){S=!0},t.unstable_runWithPriority=function(k,G){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var ue=f;f=k;try{return G()}finally{f=ue}},t.unstable_scheduleCallback=function(k,G,ue){var we=t.unstable_now();switch(typeof ue=="object"&&ue!==null?(ue=ue.delay,ue=typeof ue=="number"&&0<ue?we+ue:we):ue=we,k){case 1:var O=-1;break;case 2:O=250;break;case 5:O=1073741823;break;case 4:O=1e4;break;default:O=5e3}return O=ue+O,k={id:b++,callback:G,priorityLevel:k,startTime:ue,expirationTime:O,sortIndex:-1},ue>we?(k.sortIndex=ue,r(y,k),s(m)===null&&k===s(y)&&(T?(I(R),R=-1):T=!0,se(x,ue-we))):(k.sortIndex=O,r(m,k),C||E||(C=!0,M||(M=!0,F()))),k},t.unstable_shouldYield=ne,t.unstable_wrapCallback=function(k){var G=f;return function(){var ue=f;f=G;try{return k.apply(this,arguments)}finally{f=ue}}}})(Lu)),Lu}var qm;function J0(){return qm||(qm=1,Iu.exports=Q0()),Iu.exports}var Pu={exports:{}},Fe={};var Mm;function ew(){if(Mm)return Fe;Mm=1;var t=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),g=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),y=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),v=Symbol.iterator;function f(O){return O===null||typeof O!="object"?null:(O=v&&O[v]||O["@@iterator"],typeof O=="function"?O:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,T={};function S(O,ee,z){this.props=O,this.context=ee,this.refs=T,this.updater=z||E}S.prototype.isReactComponent={},S.prototype.setState=function(O,ee){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,ee,"setState")},S.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function A(){}A.prototype=S.prototype;function I(O,ee,z){this.props=O,this.context=ee,this.refs=T,this.updater=z||E}var L=I.prototype=new A;L.constructor=I,C(L,S.prototype),L.isPureReactComponent=!0;var N=Array.isArray,x={H:null,A:null,T:null,S:null,V:null},M=Object.prototype.hasOwnProperty;function R(O,ee,z,X,ie,me){return z=me.ref,{$$typeof:t,type:O,key:ee,ref:z!==void 0?z:null,props:me}}function P(O,ee){return R(O.type,ee,void 0,void 0,void 0,O.props)}function B(O){return typeof O=="object"&&O!==null&&O.$$typeof===t}function ne(O){var ee={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(z){return ee[z]})}var te=/\/+/g;function F(O,ee){return typeof O=="object"&&O!==null&&O.key!=null?ne(""+O.key):ee.toString(36)}function ce(){}function ve(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(ce,ce):(O.status="pending",O.then(function(ee){O.status==="pending"&&(O.status="fulfilled",O.value=ee)},function(ee){O.status==="pending"&&(O.status="rejected",O.reason=ee)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function se(O,ee,z,X,ie){var me=typeof O;(me==="undefined"||me==="boolean")&&(O=null);var Ee=!1;if(O===null)Ee=!0;else switch(me){case"bigint":case"string":case"number":Ee=!0;break;case"object":switch(O.$$typeof){case t:case r:Ee=!0;break;case b:return Ee=O._init,se(Ee(O._payload),ee,z,X,ie)}}if(Ee)return ie=ie(O),Ee=X===""?"."+F(O,0):X,N(ie)?(z="",Ee!=null&&(z=Ee.replace(te,"$&/")+"/"),se(ie,ee,z,"",function(Tt){return Tt})):ie!=null&&(B(ie)&&(ie=P(ie,z+(ie.key==null||O&&O.key===ie.key?"":(""+ie.key).replace(te,"$&/")+"/")+Ee)),ee.push(ie)),1;Ee=0;var ze=X===""?".":X+":";if(N(O))for(var Re=0;Re<O.length;Re++)X=O[Re],me=ze+F(X,Re),Ee+=se(X,ee,z,me,ie);else if(Re=f(O),typeof Re=="function")for(O=Re.call(O),Re=0;!(X=O.next()).done;)X=X.value,me=ze+F(X,Re++),Ee+=se(X,ee,z,me,ie);else if(me==="object"){if(typeof O.then=="function")return se(ve(O),ee,z,X,ie);throw ee=String(O),Error("Objects are not valid as a React child (found: "+(ee==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":ee)+"). If you meant to render a collection of children, use an array instead.")}return Ee}function k(O,ee,z){if(O==null)return O;var X=[],ie=0;return se(O,X,"","",function(me){return ee.call(z,me,ie++)}),X}function G(O){if(O._status===-1){var ee=O._result;ee=ee(),ee.then(function(z){(O._status===0||O._status===-1)&&(O._status=1,O._result=z)},function(z){(O._status===0||O._status===-1)&&(O._status=2,O._result=z)}),O._status===-1&&(O._status=0,O._result=ee)}if(O._status===1)return O._result.default;throw O._result}var ue=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ee=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(ee))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)};function we(){}return Fe.Children={map:k,forEach:function(O,ee,z){k(O,function(){ee.apply(this,arguments)},z)},count:function(O){var ee=0;return k(O,function(){ee++}),ee},toArray:function(O){return k(O,function(ee){return ee})||[]},only:function(O){if(!B(O))throw Error("React.Children.only expected to receive a single React element child.");return O}},Fe.Component=S,Fe.Fragment=s,Fe.Profiler=l,Fe.PureComponent=I,Fe.StrictMode=o,Fe.Suspense=m,Fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,Fe.__COMPILER_RUNTIME={__proto__:null,c:function(O){return x.H.useMemoCache(O)}},Fe.cache=function(O){return function(){return O.apply(null,arguments)}},Fe.cloneElement=function(O,ee,z){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var X=C({},O.props),ie=O.key,me=void 0;if(ee!=null)for(Ee in ee.ref!==void 0&&(me=void 0),ee.key!==void 0&&(ie=""+ee.key),ee)!M.call(ee,Ee)||Ee==="key"||Ee==="__self"||Ee==="__source"||Ee==="ref"&&ee.ref===void 0||(X[Ee]=ee[Ee]);var Ee=arguments.length-2;if(Ee===1)X.children=z;else if(1<Ee){for(var ze=Array(Ee),Re=0;Re<Ee;Re++)ze[Re]=arguments[Re+2];X.children=ze}return R(O.type,ie,void 0,void 0,me,X)},Fe.createContext=function(O){return O={$$typeof:g,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:u,_context:O},O},Fe.createElement=function(O,ee,z){var X,ie={},me=null;if(ee!=null)for(X in ee.key!==void 0&&(me=""+ee.key),ee)M.call(ee,X)&&X!=="key"&&X!=="__self"&&X!=="__source"&&(ie[X]=ee[X]);var Ee=arguments.length-2;if(Ee===1)ie.children=z;else if(1<Ee){for(var ze=Array(Ee),Re=0;Re<Ee;Re++)ze[Re]=arguments[Re+2];ie.children=ze}if(O&&O.defaultProps)for(X in Ee=O.defaultProps,Ee)ie[X]===void 0&&(ie[X]=Ee[X]);return R(O,me,void 0,void 0,null,ie)},Fe.createRef=function(){return{current:null}},Fe.forwardRef=function(O){return{$$typeof:p,render:O}},Fe.isValidElement=B,Fe.lazy=function(O){return{$$typeof:b,_payload:{_status:-1,_result:O},_init:G}},Fe.memo=function(O,ee){return{$$typeof:y,type:O,compare:ee===void 0?null:ee}},Fe.startTransition=function(O){var ee=x.T,z={};x.T=z;try{var X=O(),ie=x.S;ie!==null&&ie(z,X),typeof X=="object"&&X!==null&&typeof X.then=="function"&&X.then(we,ue)}catch(me){ue(me)}finally{x.T=ee}},Fe.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},Fe.use=function(O){return x.H.use(O)},Fe.useActionState=function(O,ee,z){return x.H.useActionState(O,ee,z)},Fe.useCallback=function(O,ee){return x.H.useCallback(O,ee)},Fe.useContext=function(O){return x.H.useContext(O)},Fe.useDebugValue=function(){},Fe.useDeferredValue=function(O,ee){return x.H.useDeferredValue(O,ee)},Fe.useEffect=function(O,ee,z){var X=x.H;if(typeof z=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return X.useEffect(O,ee)},Fe.useId=function(){return x.H.useId()},Fe.useImperativeHandle=function(O,ee,z){return x.H.useImperativeHandle(O,ee,z)},Fe.useInsertionEffect=function(O,ee){return x.H.useInsertionEffect(O,ee)},Fe.useLayoutEffect=function(O,ee){return x.H.useLayoutEffect(O,ee)},Fe.useMemo=function(O,ee){return x.H.useMemo(O,ee)},Fe.useOptimistic=function(O,ee){return x.H.useOptimistic(O,ee)},Fe.useReducer=function(O,ee,z){return x.H.useReducer(O,ee,z)},Fe.useRef=function(O){return x.H.useRef(O)},Fe.useState=function(O){return x.H.useState(O)},Fe.useSyncExternalStore=function(O,ee,z){return x.H.useSyncExternalStore(O,ee,z)},Fe.useTransition=function(){return x.H.useTransition()},Fe.version="19.1.4",Fe}var $m;function bc(){return $m||($m=1,Pu.exports=ew()),Pu.exports}var ku={exports:{}},Ra={};var Fm;function tw(){if(Fm)return Ra;Fm=1;var t=bc();function r(m){var y="https://react.dev/errors/"+m;if(1<arguments.length){y+="?args[]="+encodeURIComponent(arguments[1]);for(var b=2;b<arguments.length;b++)y+="&args[]="+encodeURIComponent(arguments[b])}return"Minified React error #"+m+"; visit "+y+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var o={d:{f:s,r:function(){throw Error(r(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},l=Symbol.for("react.portal");function u(m,y,b){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:v==null?null:""+v,children:m,containerInfo:y,implementation:b}}var g=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(m,y){if(m==="font")return"";if(typeof y=="string")return y==="use-credentials"?y:""}return Ra.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,Ra.createPortal=function(m,y){var b=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!y||y.nodeType!==1&&y.nodeType!==9&&y.nodeType!==11)throw Error(r(299));return u(m,y,null,b)},Ra.flushSync=function(m){var y=g.T,b=o.p;try{if(g.T=null,o.p=2,m)return m()}finally{g.T=y,o.p=b,o.d.f()}},Ra.preconnect=function(m,y){typeof m=="string"&&(y?(y=y.crossOrigin,y=typeof y=="string"?y==="use-credentials"?y:"":void 0):y=null,o.d.C(m,y))},Ra.prefetchDNS=function(m){typeof m=="string"&&o.d.D(m)},Ra.preinit=function(m,y){if(typeof m=="string"&&y&&typeof y.as=="string"){var b=y.as,v=p(b,y.crossOrigin),f=typeof y.integrity=="string"?y.integrity:void 0,E=typeof y.fetchPriority=="string"?y.fetchPriority:void 0;b==="style"?o.d.S(m,typeof y.precedence=="string"?y.precedence:void 0,{crossOrigin:v,integrity:f,fetchPriority:E}):b==="script"&&o.d.X(m,{crossOrigin:v,integrity:f,fetchPriority:E,nonce:typeof y.nonce=="string"?y.nonce:void 0})}},Ra.preinitModule=function(m,y){if(typeof m=="string")if(typeof y=="object"&&y!==null){if(y.as==null||y.as==="script"){var b=p(y.as,y.crossOrigin);o.d.M(m,{crossOrigin:b,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0})}}else y==null&&o.d.M(m)},Ra.preload=function(m,y){if(typeof m=="string"&&typeof y=="object"&&y!==null&&typeof y.as=="string"){var b=y.as,v=p(b,y.crossOrigin);o.d.L(m,b,{crossOrigin:v,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,type:typeof y.type=="string"?y.type:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0,referrerPolicy:typeof y.referrerPolicy=="string"?y.referrerPolicy:void 0,imageSrcSet:typeof y.imageSrcSet=="string"?y.imageSrcSet:void 0,imageSizes:typeof y.imageSizes=="string"?y.imageSizes:void 0,media:typeof y.media=="string"?y.media:void 0})}},Ra.preloadModule=function(m,y){if(typeof m=="string")if(y){var b=p(y.as,y.crossOrigin);o.d.m(m,{as:typeof y.as=="string"&&y.as!=="script"?y.as:void 0,crossOrigin:b,integrity:typeof y.integrity=="string"?y.integrity:void 0})}else o.d.m(m)},Ra.requestFormReset=function(m){o.d.r(m)},Ra.unstable_batchedUpdates=function(m,y){return m(y)},Ra.useFormState=function(m,y,b){return g.H.useFormState(m,y,b)},Ra.useFormStatus=function(){return g.H.useHostTransitionStatus()},Ra.version="19.1.4",Ra}var Um;function bb(){if(Um)return ku.exports;Um=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(r){console.error(r)}}return t(),ku.exports=tw(),ku.exports}var Bm;function aw(){if(Bm)return ui;Bm=1;var t=J0(),r=bc(),s=bb();function o(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)a+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){var a=e,n=e;if(e.alternate)for(;a.return;)a=a.return;else{e=a;do a=e,(a.flags&4098)!==0&&(n=a.return),e=a.return;while(e)}return a.tag===3?n:null}function g(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(o(188))}function m(e){var a=e.alternate;if(!a){if(a=u(e),a===null)throw Error(o(188));return a!==e?null:e}for(var n=e,i=a;;){var d=n.return;if(d===null)break;var h=d.alternate;if(h===null){if(i=d.return,i!==null){n=i;continue}break}if(d.child===h.child){for(h=d.child;h;){if(h===n)return p(d),e;if(h===i)return p(d),a;h=h.sibling}throw Error(o(188))}if(n.return!==i.return)n=d,i=h;else{for(var w=!1,D=d.child;D;){if(D===n){w=!0,n=d,i=h;break}if(D===i){w=!0,i=d,n=h;break}D=D.sibling}if(!w){for(D=h.child;D;){if(D===n){w=!0,n=h,i=d;break}if(D===i){w=!0,i=h,n=d;break}D=D.sibling}if(!w)throw Error(o(189))}}if(n.alternate!==i)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?e:a}function y(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=y(e),a!==null)return a;e=e.sibling}return null}var b=Object.assign,v=Symbol.for("react.element"),f=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),C=Symbol.for("react.fragment"),T=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),I=Symbol.for("react.consumer"),L=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),M=Symbol.for("react.suspense_list"),R=Symbol.for("react.memo"),P=Symbol.for("react.lazy"),B=Symbol.for("react.activity"),ne=Symbol.for("react.memo_cache_sentinel"),te=Symbol.iterator;function F(e){return e===null||typeof e!="object"?null:(e=te&&e[te]||e["@@iterator"],typeof e=="function"?e:null)}var ce=Symbol.for("react.client.reference");function ve(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ce?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case C:return"Fragment";case S:return"Profiler";case T:return"StrictMode";case x:return"Suspense";case M:return"SuspenseList";case B:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case L:return(e.displayName||"Context")+".Provider";case I:return(e._context.displayName||"Context")+".Consumer";case N:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case R:return a=e.displayName||null,a!==null?a:ve(e.type)||"Memo";case P:a=e._payload,e=e._init;try{return ve(e(a))}catch{}}return null}var se=Array.isArray,k=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ue={pending:!1,data:null,method:null,action:null},we=[],O=-1;function ee(e){return{current:e}}function z(e){0>O||(e.current=we[O],we[O]=null,O--)}function X(e,a){O++,we[O]=e.current,e.current=a}var ie=ee(null),me=ee(null),Ee=ee(null),ze=ee(null);function Re(e,a){switch(X(Ee,a),X(me,e),X(ie,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?lm(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=lm(a),e=cm(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}z(ie),X(ie,e)}function Tt(){z(ie),z(me),z(Ee)}function Me(e){e.memoizedState!==null&&X(ze,e);var a=ie.current,n=cm(a,e.type);a!==n&&(X(me,e),X(ie,n))}function mt(e){me.current===e&&(z(ie),z(me)),ze.current===e&&(z(ze),si._currentValue=ue)}var rt=Object.prototype.hasOwnProperty,kt=t.unstable_scheduleCallback,Et=t.unstable_cancelCallback,Y=t.unstable_shouldYield,pe=t.unstable_requestPaint,fe=t.unstable_now,H=t.unstable_getCurrentPriorityLevel,he=t.unstable_ImmediatePriority,Ne=t.unstable_UserBlockingPriority,be=t.unstable_NormalPriority,De=t.unstable_LowPriority,Je=t.unstable_IdlePriority,$e=t.log,Le=t.unstable_setDisableYieldValue,it=null,Se=null;function tt(e){if(typeof $e=="function"&&Le(e),Se&&typeof Se.setStrictMode=="function")try{Se.setStrictMode(it,e)}catch{}}var st=Math.clz32?Math.clz32:rn,oa=Math.log,ea=Math.LN2;function rn(e){return e>>>=0,e===0?32:31-(oa(e)/ea|0)|0}var Da=256,wt=4194304;function Ot(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function jt(e,a,n){var i=e.pendingLanes;if(i===0)return 0;var d=0,h=e.suspendedLanes,w=e.pingedLanes;e=e.warmLanes;var D=i&134217727;return D!==0?(i=D&~h,i!==0?d=Ot(i):(w&=D,w!==0?d=Ot(w):n||(n=D&~e,n!==0&&(d=Ot(n))))):(D=i&~h,D!==0?d=Ot(D):w!==0?d=Ot(w):n||(n=i&~e,n!==0&&(d=Ot(n)))),d===0?0:a!==0&&a!==d&&(a&h)===0&&(h=d&-d,n=a&-a,h>=n||h===32&&(n&4194048)!==0)?a:d}function ga(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function Ya(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ze(){var e=Da;return Da<<=1,(Da&4194048)===0&&(Da=256),e}function ia(){var e=wt;return wt<<=1,(wt&62914560)===0&&(wt=4194304),e}function Xt(e){for(var a=[],n=0;31>n;n++)a.push(e);return a}function qa(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Wt(e,a,n,i,d,h){var w=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var D=e.entanglements,$=e.expirationTimes,Z=e.hiddenUpdates;for(n=w&~n;0<n;){var oe=31-st(n),de=1<<oe;D[oe]=0,$[oe]=-1;var Q=Z[oe];if(Q!==null)for(Z[oe]=null,oe=0;oe<Q.length;oe++){var J=Q[oe];J!==null&&(J.lane&=-536870913)}n&=~de}i!==0&&Ha(e,i,0),h!==0&&d===0&&e.tag!==0&&(e.suspendedLanes|=h&~(w&~a))}function Ha(e,a,n){e.pendingLanes|=a,e.suspendedLanes&=~a;var i=31-st(a);e.entangledLanes|=a,e.entanglements[i]=e.entanglements[i]|1073741824|n&4194090}function ma(e,a){var n=e.entangledLanes|=a;for(e=e.entanglements;n;){var i=31-st(n),d=1<<i;d&a|e[i]&a&&(e[i]|=a),n&=~d}}function Kt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function je(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function ya(){var e=G.p;return e!==0?e:(e=window.event,e===void 0?32:Cm(e.type))}function la(e,a){var n=G.p;try{return G.p=e,a()}finally{G.p=n}}var Rt=Math.random().toString(36).slice(2),yt="__reactFiber$"+Rt,Yt="__reactProps$"+Rt,qt="__reactContainer$"+Rt,Mt="__reactEvents$"+Rt,Rn="__reactListeners$"+Rt,gr="__reactHandles$"+Rt,Ia="__reactResources$"+Rt,_n="__reactMarker$"+Rt;function Wr(e){delete e[yt],delete e[Yt],delete e[Mt],delete e[Rn],delete e[gr]}function In(e){var a=e[yt];if(a)return a;for(var n=e.parentNode;n;){if(a=n[qt]||n[yt]){if(n=a.alternate,a.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[yt])return n;e=fm(e)}return a}e=n,n=e.parentNode}return null}function hn(e){if(e=e[yt]||e[qt]){var a=e.tag;if(a===5||a===6||a===13||a===26||a===27||a===3)return e}return null}function Hn(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(o(33))}function gn(e){var a=e[Ia];return a||(a=e[Ia]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function _t(e){e[_n]=!0}var Ds=new Set,mr={};function $t(e,a){Va(e,a),Va(e+"Capture",a)}function Va(e,a){for(mr[e]=a,e=0;e<a.length;e++)Ds.add(a[e])}var _=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),K={},ge={};function Pe(e){return rt.call(ge,e)?!0:rt.call(K,e)?!1:_.test(e)?ge[e]=!0:(K[e]=!0,!1)}function j(e,a,n){if(Pe(a))if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var i=a.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,""+n)}}function ae(e,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,""+n)}}function ye(e,a,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(a,n,""+i)}}var xe,Ce;function ke(e){if(xe===void 0)try{throw Error()}catch(n){var a=n.stack.trim().match(/\n( *(at )?)/);xe=a&&a[1]||"",Ce=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+xe+e+Ce}var at=!1;function It(e,a){if(!e||at)return"";at=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(a){var de=function(){throw Error()};if(Object.defineProperty(de.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(de,[])}catch(J){var Q=J}Reflect.construct(e,[],de)}else{try{de.call()}catch(J){Q=J}e.call(de.prototype)}}else{try{throw Error()}catch(J){Q=J}(de=e())&&typeof de.catch=="function"&&de.catch(function(){})}}catch(J){if(J&&Q&&typeof J.stack=="string")return[J.stack,Q.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var d=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");d&&d.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=i.DetermineComponentFrameRoot(),w=h[0],D=h[1];if(w&&D){var $=w.split(`
`),Z=D.split(`
`);for(d=i=0;i<$.length&&!$[i].includes("DetermineComponentFrameRoot");)i++;for(;d<Z.length&&!Z[d].includes("DetermineComponentFrameRoot");)d++;if(i===$.length||d===Z.length)for(i=$.length-1,d=Z.length-1;1<=i&&0<=d&&$[i]!==Z[d];)d--;for(;1<=i&&0<=d;i--,d--)if($[i]!==Z[d]){if(i!==1||d!==1)do if(i--,d--,0>d||$[i]!==Z[d]){var oe=`
`+$[i].replace(" at new "," at ");return e.displayName&&oe.includes("<anonymous>")&&(oe=oe.replace("<anonymous>",e.displayName)),oe}while(1<=i&&0<=d);break}}}finally{at=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ke(n):""}function La(e){switch(e.tag){case 26:case 27:case 5:return ke(e.type);case 16:return ke("Lazy");case 13:return ke("Suspense");case 19:return ke("SuspenseList");case 0:case 15:return It(e.type,!1);case 11:return It(e.type.render,!1);case 1:return It(e.type,!0);case 31:return ke("Activity");default:return""}}function Ft(e){try{var a="";do a+=La(e),e=e.return;while(e);return a}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function xt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ln(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function Vn(e){var a=Ln(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,a),i=""+e[a];if(!e.hasOwnProperty(a)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var d=n.get,h=n.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return d.call(this)},set:function(w){i=""+w,h.call(this,w)}}),Object.defineProperty(e,a,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(w){i=""+w},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function Ns(e){e._valueTracker||(e._valueTracker=Vn(e))}function yo(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var n=a.getValue(),i="";return e&&(i=Ln(e)?e.checked?"true":"false":e.value),e=i,e!==n?(a.setValue(e),!0):!1}function Kr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var et=/[\n"\\]/g;function qe(e){return e.replace(et,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function mn(e,a,n,i,d,h,w,D){e.name="",w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.type=w:e.removeAttribute("type"),a!=null?w==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+xt(a)):e.value!==""+xt(a)&&(e.value=""+xt(a)):w!=="submit"&&w!=="reset"||e.removeAttribute("value"),a!=null?pt(e,w,xt(a)):n!=null?pt(e,w,xt(n)):i!=null&&e.removeAttribute("value"),d==null&&h!=null&&(e.defaultChecked=!!h),d!=null&&(e.checked=d&&typeof d!="function"&&typeof d!="symbol"),D!=null&&typeof D!="function"&&typeof D!="symbol"&&typeof D!="boolean"?e.name=""+xt(D):e.removeAttribute("name")}function ca(e,a,n,i,d,h,w,D){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.type=h),a!=null||n!=null){if(!(h!=="submit"&&h!=="reset"||a!=null))return;n=n!=null?""+xt(n):"",a=a!=null?""+xt(a):n,D||a===e.value||(e.value=a),e.defaultValue=a}i=i??d,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=D?e.checked:!!i,e.defaultChecked=!!i,w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"&&(e.name=w)}function pt(e,a,n){a==="number"&&Kr(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function bt(e,a,n,i){if(e=e.options,a){a={};for(var d=0;d<n.length;d++)a["$"+n[d]]=!0;for(n=0;n<e.length;n++)d=a.hasOwnProperty("$"+e[n].value),e[n].selected!==d&&(e[n].selected=d),d&&i&&(e[n].defaultSelected=!0)}else{for(n=""+xt(n),a=null,d=0;d<e.length;d++){if(e[d].value===n){e[d].selected=!0,i&&(e[d].defaultSelected=!0);return}a!==null||e[d].disabled||(a=e[d])}a!==null&&(a.selected=!0)}}function yn(e,a,n){if(a!=null&&(a=""+xt(a),a!==e.value&&(e.value=a),n==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=n!=null?""+xt(n):""}function bn(e,a,n,i){if(a==null){if(i!=null){if(n!=null)throw Error(o(92));if(se(i)){if(1<i.length)throw Error(o(93));i=i[0]}n=i}n==null&&(n=""),a=n}n=xt(a),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i)}function Ye(e,a){if(a){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=a;return}}e.textContent=a}var Dt=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ta(e,a,n){var i=a.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":i?e.setProperty(a,n):typeof n!="number"||n===0||Dt.has(a)?a==="float"?e.cssFloat=n:e[a]=(""+n).trim():e[a]=n+"px"}function Na(e,a,n){if(a!=null&&typeof a!="object")throw Error(o(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||a!=null&&a.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var d in a)i=a[d],a.hasOwnProperty(d)&&n[d]!==i&&ta(e,d,i)}else for(var h in a)a.hasOwnProperty(h)&&ta(e,h,a[h])}function Lt(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ma=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Zr=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ba(e){return Zr.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Ga=null;function Xa(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var vn=null,Cs=null;function df(e){var a=hn(e);if(a&&(e=a.stateNode)){var n=e[Yt]||null;e:switch(e=a.stateNode,a.type){case"input":if(mn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),a=n.name,n.type==="radio"&&a!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+qe(""+a)+'"][type="radio"]'),a=0;a<n.length;a++){var i=n[a];if(i!==e&&i.form===e.form){var d=i[Yt]||null;if(!d)throw Error(o(90));mn(i,d.value,d.defaultValue,d.defaultValue,d.checked,d.defaultChecked,d.type,d.name)}}for(a=0;a<n.length;a++)i=n[a],i.form===e.form&&yo(i)}break e;case"textarea":yn(e,n.value,n.defaultValue);break e;case"select":a=n.value,a!=null&&bt(e,!!n.multiple,a,!1)}}}var Ic=!1;function uf(e,a,n){if(Ic)return e(a,n);Ic=!0;try{var i=e(a);return i}finally{if(Ic=!1,(vn!==null||Cs!==null)&&(Il(),vn&&(a=vn,e=Cs,Cs=vn=null,df(a),e)))for(a=0;a<e.length;a++)df(e[a])}}function bo(e,a){var n=e.stateNode;if(n===null)return null;var i=n[Yt]||null;if(i===null)return null;n=i[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(o(231,a,typeof n));return n}var Gn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Lc=!1;if(Gn)try{var vo={};Object.defineProperty(vo,"passive",{get:function(){Lc=!0}}),window.addEventListener("test",vo,vo),window.removeEventListener("test",vo,vo)}catch{Lc=!1}var yr=null,Pc=null,Gi=null;function pf(){if(Gi)return Gi;var e,a=Pc,n=a.length,i,d="value"in yr?yr.value:yr.textContent,h=d.length;for(e=0;e<n&&a[e]===d[e];e++);var w=n-e;for(i=1;i<=w&&a[n-i]===d[h-i];i++);return Gi=d.slice(e,1<i?1-i:void 0)}function Xi(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function Wi(){return!0}function ff(){return!1}function $a(e){function a(n,i,d,h,w){this._reactName=n,this._targetInst=d,this.type=i,this.nativeEvent=h,this.target=w,this.currentTarget=null;for(var D in e)e.hasOwnProperty(D)&&(n=e[D],this[D]=n?n(h):h[D]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Wi:ff,this.isPropagationStopped=ff,this}return b(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Wi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Wi)},persist:function(){},isPersistent:Wi}),a}var Qr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ki=$a(Qr),Eo=b({},Qr,{view:0,detail:0}),Xv=$a(Eo),kc,Oc,wo,Zi=b({},Eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==wo&&(wo&&e.type==="mousemove"?(kc=e.screenX-wo.screenX,Oc=e.screenY-wo.screenY):Oc=kc=0,wo=e),kc)},movementY:function(e){return"movementY"in e?e.movementY:Oc}}),hf=$a(Zi),Wv=b({},Zi,{dataTransfer:0}),Kv=$a(Wv),Zv=b({},Eo,{relatedTarget:0}),jc=$a(Zv),Qv=b({},Qr,{animationName:0,elapsedTime:0,pseudoElement:0}),Jv=$a(Qv),eE=b({},Qr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),tE=$a(eE),aE=b({},Qr,{data:0}),gf=$a(aE),nE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},rE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},sE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function oE(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=sE[e])?!!a[e]:!1}function qc(){return oE}var iE=b({},Eo,{key:function(e){if(e.key){var a=nE[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=Xi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?rE[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qc,charCode:function(e){return e.type==="keypress"?Xi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Xi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),lE=$a(iE),cE=b({},Zi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),mf=$a(cE),dE=b({},Eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qc}),uE=$a(dE),pE=b({},Qr,{propertyName:0,elapsedTime:0,pseudoElement:0}),fE=$a(pE),hE=b({},Zi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),gE=$a(hE),mE=b({},Qr,{newState:0,oldState:0}),yE=$a(mE),bE=[9,13,27,32],Mc=Gn&&"CompositionEvent"in window,xo=null;Gn&&"documentMode"in document&&(xo=document.documentMode);var vE=Gn&&"TextEvent"in window&&!xo,yf=Gn&&(!Mc||xo&&8<xo&&11>=xo),bf=" ",vf=!1;function Ef(e,a){switch(e){case"keyup":return bE.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Rs=!1;function EE(e,a){switch(e){case"compositionend":return wf(a);case"keypress":return a.which!==32?null:(vf=!0,bf);case"textInput":return e=a.data,e===bf&&vf?null:e;default:return null}}function wE(e,a){if(Rs)return e==="compositionend"||!Mc&&Ef(e,a)?(e=pf(),Gi=Pc=yr=null,Rs=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return yf&&a.locale!=="ko"?null:a.data;default:return null}}var xE={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xf(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!xE[e.type]:a==="textarea"}function Sf(e,a,n,i){vn?Cs?Cs.push(i):Cs=[i]:vn=i,a=ql(a,"onChange"),0<a.length&&(n=new Ki("onChange","change",null,n,i),e.push({event:n,listeners:a}))}var So=null,To=null;function SE(e){nm(e,0)}function Qi(e){var a=Hn(e);if(yo(a))return e}function Tf(e,a){if(e==="change")return a}var Af=!1;if(Gn){var $c;if(Gn){var Fc="oninput"in document;if(!Fc){var Df=document.createElement("div");Df.setAttribute("oninput","return;"),Fc=typeof Df.oninput=="function"}$c=Fc}else $c=!1;Af=$c&&(!document.documentMode||9<document.documentMode)}function Nf(){So&&(So.detachEvent("onpropertychange",Cf),To=So=null)}function Cf(e){if(e.propertyName==="value"&&Qi(To)){var a=[];Sf(a,To,e,Xa(e)),uf(SE,a)}}function TE(e,a,n){e==="focusin"?(Nf(),So=a,To=n,So.attachEvent("onpropertychange",Cf)):e==="focusout"&&Nf()}function AE(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Qi(To)}function DE(e,a){if(e==="click")return Qi(a)}function NE(e,a){if(e==="input"||e==="change")return Qi(a)}function CE(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var Wa=typeof Object.is=="function"?Object.is:CE;function Ao(e,a){if(Wa(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var n=Object.keys(e),i=Object.keys(a);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var d=n[i];if(!rt.call(a,d)||!Wa(e[d],a[d]))return!1}return!0}function Rf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function _f(e,a){var n=Rf(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=a&&i>=a)return{node:n,offset:a-e};e=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Rf(n)}}function If(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?If(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function Lf(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=Kr(e.document);a instanceof e.HTMLIFrameElement;){try{var n=typeof a.contentWindow.location.href=="string"}catch{n=!1}if(n)e=a.contentWindow;else break;a=Kr(e.document)}return a}function Uc(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var RE=Gn&&"documentMode"in document&&11>=document.documentMode,_s=null,Bc=null,Do=null,zc=!1;function Pf(e,a,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;zc||_s==null||_s!==Kr(i)||(i=_s,"selectionStart"in i&&Uc(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Do&&Ao(Do,i)||(Do=i,i=ql(Bc,"onSelect"),0<i.length&&(a=new Ki("onSelect","select",null,a,n),e.push({event:a,listeners:i}),a.target=_s)))}function Jr(e,a){var n={};return n[e.toLowerCase()]=a.toLowerCase(),n["Webkit"+e]="webkit"+a,n["Moz"+e]="moz"+a,n}var Is={animationend:Jr("Animation","AnimationEnd"),animationiteration:Jr("Animation","AnimationIteration"),animationstart:Jr("Animation","AnimationStart"),transitionrun:Jr("Transition","TransitionRun"),transitionstart:Jr("Transition","TransitionStart"),transitioncancel:Jr("Transition","TransitionCancel"),transitionend:Jr("Transition","TransitionEnd")},Yc={},kf={};Gn&&(kf=document.createElement("div").style,"AnimationEvent"in window||(delete Is.animationend.animation,delete Is.animationiteration.animation,delete Is.animationstart.animation),"TransitionEvent"in window||delete Is.transitionend.transition);function es(e){if(Yc[e])return Yc[e];if(!Is[e])return e;var a=Is[e],n;for(n in a)if(a.hasOwnProperty(n)&&n in kf)return Yc[e]=a[n];return e}var Of=es("animationend"),jf=es("animationiteration"),qf=es("animationstart"),_E=es("transitionrun"),IE=es("transitionstart"),LE=es("transitioncancel"),Mf=es("transitionend"),$f=new Map,Hc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Hc.push("scrollEnd");function En(e,a){$f.set(e,a),$t(a,[e])}var Ff=new WeakMap;function sn(e,a){if(typeof e=="object"&&e!==null){var n=Ff.get(e);return n!==void 0?n:(a={value:e,source:a,stack:Ft(a)},Ff.set(e,a),a)}return{value:e,source:a,stack:Ft(a)}}var on=[],Ls=0,Vc=0;function Ji(){for(var e=Ls,a=Vc=Ls=0;a<e;){var n=on[a];on[a++]=null;var i=on[a];on[a++]=null;var d=on[a];on[a++]=null;var h=on[a];if(on[a++]=null,i!==null&&d!==null){var w=i.pending;w===null?d.next=d:(d.next=w.next,w.next=d),i.pending=d}h!==0&&Uf(n,d,h)}}function el(e,a,n,i){on[Ls++]=e,on[Ls++]=a,on[Ls++]=n,on[Ls++]=i,Vc|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Gc(e,a,n,i){return el(e,a,n,i),tl(e)}function Ps(e,a){return el(e,null,null,a),tl(e)}function Uf(e,a,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var d=!1,h=e.return;h!==null;)h.childLanes|=n,i=h.alternate,i!==null&&(i.childLanes|=n),h.tag===22&&(e=h.stateNode,e===null||e._visibility&1||(d=!0)),e=h,h=h.return;return e.tag===3?(h=e.stateNode,d&&a!==null&&(d=31-st(n),e=h.hiddenUpdates,i=e[d],i===null?e[d]=[a]:i.push(a),a.lane=n|536870912),h):null}function tl(e){if(50<Zo)throw Zo=0,Jd=null,Error(o(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var ks={};function PE(e,a,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ka(e,a,n,i){return new PE(e,a,n,i)}function Xc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Xn(e,a){var n=e.alternate;return n===null?(n=Ka(e.tag,a,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=a,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,a=e.dependencies,n.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Bf(e,a){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,a=n.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function al(e,a,n,i,d,h){var w=0;if(i=e,typeof e=="function")Xc(e)&&(w=1);else if(typeof e=="string")w=O0(e,n,ie.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case B:return e=Ka(31,n,a,d),e.elementType=B,e.lanes=h,e;case C:return ts(n.children,d,h,a);case T:w=8,d|=24;break;case S:return e=Ka(12,n,a,d|2),e.elementType=S,e.lanes=h,e;case x:return e=Ka(13,n,a,d),e.elementType=x,e.lanes=h,e;case M:return e=Ka(19,n,a,d),e.elementType=M,e.lanes=h,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case A:case L:w=10;break e;case I:w=9;break e;case N:w=11;break e;case R:w=14;break e;case P:w=16,i=null;break e}w=29,n=Error(o(130,e===null?"null":typeof e,"")),i=null}return a=Ka(w,n,a,d),a.elementType=e,a.type=i,a.lanes=h,a}function ts(e,a,n,i){return e=Ka(7,e,i,a),e.lanes=n,e}function Wc(e,a,n){return e=Ka(6,e,null,a),e.lanes=n,e}function Kc(e,a,n){return a=Ka(4,e.children!==null?e.children:[],e.key,a),a.lanes=n,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var Os=[],js=0,nl=null,rl=0,ln=[],cn=0,as=null,Wn=1,Kn="";function ns(e,a){Os[js++]=rl,Os[js++]=nl,nl=e,rl=a}function zf(e,a,n){ln[cn++]=Wn,ln[cn++]=Kn,ln[cn++]=as,as=e;var i=Wn;e=Kn;var d=32-st(i)-1;i&=~(1<<d),n+=1;var h=32-st(a)+d;if(30<h){var w=d-d%5;h=(i&(1<<w)-1).toString(32),i>>=w,d-=w,Wn=1<<32-st(a)+d|n<<d|i,Kn=h+e}else Wn=1<<h|n<<d|i,Kn=e}function Zc(e){e.return!==null&&(ns(e,1),zf(e,1,0))}function Qc(e){for(;e===nl;)nl=Os[--js],Os[js]=null,rl=Os[--js],Os[js]=null;for(;e===as;)as=ln[--cn],ln[cn]=null,Kn=ln[--cn],ln[cn]=null,Wn=ln[--cn],ln[cn]=null}var Pa=null,Ut=null,ot=!1,rs=null,Pn=!1,Jc=Error(o(519));function ss(e){var a=Error(o(418,""));throw Ro(sn(a,e)),Jc}function Yf(e){var a=e.stateNode,n=e.type,i=e.memoizedProps;switch(a[yt]=e,a[Yt]=i,n){case"dialog":Xe("cancel",a),Xe("close",a);break;case"iframe":case"object":case"embed":Xe("load",a);break;case"video":case"audio":for(n=0;n<Jo.length;n++)Xe(Jo[n],a);break;case"source":Xe("error",a);break;case"img":case"image":case"link":Xe("error",a),Xe("load",a);break;case"details":Xe("toggle",a);break;case"input":Xe("invalid",a),ca(a,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0),Ns(a);break;case"select":Xe("invalid",a);break;case"textarea":Xe("invalid",a),bn(a,i.value,i.defaultValue,i.children),Ns(a)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||a.textContent===""+n||i.suppressHydrationWarning===!0||im(a.textContent,n)?(i.popover!=null&&(Xe("beforetoggle",a),Xe("toggle",a)),i.onScroll!=null&&Xe("scroll",a),i.onScrollEnd!=null&&Xe("scrollend",a),i.onClick!=null&&(a.onclick=Ml),a=!0):a=!1,a||ss(e)}function Hf(e){for(Pa=e.return;Pa;)switch(Pa.tag){case 5:case 13:Pn=!1;return;case 27:case 3:Pn=!0;return;default:Pa=Pa.return}}function No(e){if(e!==Pa)return!1;if(!ot)return Hf(e),ot=!0,!1;var a=e.tag,n;if((n=a!==3&&a!==27)&&((n=a===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||gu(e.type,e.memoizedProps)),n=!n),n&&Ut&&ss(e),Hf(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));e:{for(e=e.nextSibling,a=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(a===0){Ut=xn(e.nextSibling);break e}a--}else n!=="$"&&n!=="$!"&&n!=="$?"||a++;e=e.nextSibling}Ut=null}}else a===27?(a=Ut,Pr(e.type)?(e=vu,vu=null,Ut=e):Ut=a):Ut=Pa?xn(e.stateNode.nextSibling):null;return!0}function Co(){Ut=Pa=null,ot=!1}function Vf(){var e=rs;return e!==null&&(Ba===null?Ba=e:Ba.push.apply(Ba,e),rs=null),e}function Ro(e){rs===null?rs=[e]:rs.push(e)}var ed=ee(null),os=null,Zn=null;function br(e,a,n){X(ed,a._currentValue),a._currentValue=n}function Qn(e){e._currentValue=ed.current,z(ed)}function td(e,a,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,i!==null&&(i.childLanes|=a)):i!==null&&(i.childLanes&a)!==a&&(i.childLanes|=a),e===n)break;e=e.return}}function ad(e,a,n,i){var d=e.child;for(d!==null&&(d.return=e);d!==null;){var h=d.dependencies;if(h!==null){var w=d.child;h=h.firstContext;e:for(;h!==null;){var D=h;h=d;for(var $=0;$<a.length;$++)if(D.context===a[$]){h.lanes|=n,D=h.alternate,D!==null&&(D.lanes|=n),td(h.return,n,e),i||(w=null);break e}h=D.next}}else if(d.tag===18){if(w=d.return,w===null)throw Error(o(341));w.lanes|=n,h=w.alternate,h!==null&&(h.lanes|=n),td(w,n,e),w=null}else w=d.child;if(w!==null)w.return=d;else for(w=d;w!==null;){if(w===e){w=null;break}if(d=w.sibling,d!==null){d.return=w.return,w=d;break}w=w.return}d=w}}function _o(e,a,n,i){e=null;for(var d=a,h=!1;d!==null;){if(!h){if((d.flags&524288)!==0)h=!0;else if((d.flags&262144)!==0)break}if(d.tag===10){var w=d.alternate;if(w===null)throw Error(o(387));if(w=w.memoizedProps,w!==null){var D=d.type;Wa(d.pendingProps.value,w.value)||(e!==null?e.push(D):e=[D])}}else if(d===ze.current){if(w=d.alternate,w===null)throw Error(o(387));w.memoizedState.memoizedState!==d.memoizedState.memoizedState&&(e!==null?e.push(si):e=[si])}d=d.return}e!==null&&ad(a,e,n,i),a.flags|=262144}function sl(e){for(e=e.firstContext;e!==null;){if(!Wa(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function is(e){os=e,Zn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ca(e){return Gf(os,e)}function ol(e,a){return os===null&&is(e),Gf(e,a)}function Gf(e,a){var n=a._currentValue;if(a={context:a,memoizedValue:n,next:null},Zn===null){if(e===null)throw Error(o(308));Zn=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else Zn=Zn.next=a;return n}var kE=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){a.aborted=!0,e.forEach(function(n){return n()})}},OE=t.unstable_scheduleCallback,jE=t.unstable_NormalPriority,aa={$$typeof:L,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function nd(){return{controller:new kE,data:new Map,refCount:0}}function Io(e){e.refCount--,e.refCount===0&&OE(jE,function(){e.controller.abort()})}var Lo=null,rd=0,qs=0,Ms=null;function qE(e,a){if(Lo===null){var n=Lo=[];rd=0,qs=ou(),Ms={status:"pending",value:void 0,then:function(i){n.push(i)}}}return rd++,a.then(Xf,Xf),a}function Xf(){if(--rd===0&&Lo!==null){Ms!==null&&(Ms.status="fulfilled");var e=Lo;Lo=null,qs=0,Ms=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function ME(e,a){var n=[],i={status:"pending",value:null,reason:null,then:function(d){n.push(d)}};return e.then(function(){i.status="fulfilled",i.value=a;for(var d=0;d<n.length;d++)(0,n[d])(a)},function(d){for(i.status="rejected",i.reason=d,d=0;d<n.length;d++)(0,n[d])(void 0)}),i}var Wf=k.S;k.S=function(e,a){typeof a=="object"&&a!==null&&typeof a.then=="function"&&qE(e,a),Wf!==null&&Wf(e,a)};var ls=ee(null);function sd(){var e=ls.current;return e!==null?e:St.pooledCache}function il(e,a){a===null?X(ls,ls.current):X(ls,a.pool)}function Kf(){var e=sd();return e===null?null:{parent:aa._currentValue,pool:e}}var Po=Error(o(460)),Zf=Error(o(474)),ll=Error(o(542)),od={then:function(){}};function Qf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function cl(){}function Jf(e,a,n){switch(n=e[n],n===void 0?e.push(a):n!==a&&(a.then(cl,cl),a=n),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,th(e),e;default:if(typeof a.status=="string")a.then(cl,cl);else{if(e=St,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=a,e.status="pending",e.then(function(i){if(a.status==="pending"){var d=a;d.status="fulfilled",d.value=i}},function(i){if(a.status==="pending"){var d=a;d.status="rejected",d.reason=i}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,th(e),e}throw ko=a,Po}}var ko=null;function eh(){if(ko===null)throw Error(o(459));var e=ko;return ko=null,e}function th(e){if(e===Po||e===ll)throw Error(o(483))}var vr=!1;function id(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ld(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Er(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wr(e,a,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(ct&2)!==0){var d=i.pending;return d===null?a.next=a:(a.next=d.next,d.next=a),i.pending=a,a=tl(e),Uf(e,null,n),a}return el(e,i,a,n),tl(e)}function Oo(e,a,n){if(a=a.updateQueue,a!==null&&(a=a.shared,(n&4194048)!==0)){var i=a.lanes;i&=e.pendingLanes,n|=i,a.lanes=n,ma(e,n)}}function cd(e,a){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var d=null,h=null;if(n=n.firstBaseUpdate,n!==null){do{var w={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};h===null?d=h=w:h=h.next=w,n=n.next}while(n!==null);h===null?d=h=a:h=h.next=a}else d=h=a;n={baseState:i.baseState,firstBaseUpdate:d,lastBaseUpdate:h,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=a:e.next=a,n.lastBaseUpdate=a}var dd=!1;function jo(){if(dd){var e=Ms;if(e!==null)throw e}}function qo(e,a,n,i){dd=!1;var d=e.updateQueue;vr=!1;var h=d.firstBaseUpdate,w=d.lastBaseUpdate,D=d.shared.pending;if(D!==null){d.shared.pending=null;var $=D,Z=$.next;$.next=null,w===null?h=Z:w.next=Z,w=$;var oe=e.alternate;oe!==null&&(oe=oe.updateQueue,D=oe.lastBaseUpdate,D!==w&&(D===null?oe.firstBaseUpdate=Z:D.next=Z,oe.lastBaseUpdate=$))}if(h!==null){var de=d.baseState;w=0,oe=Z=$=null,D=h;do{var Q=D.lane&-536870913,J=Q!==D.lane;if(J?(Qe&Q)===Q:(i&Q)===Q){Q!==0&&Q===qs&&(dd=!0),oe!==null&&(oe=oe.next={lane:0,tag:D.tag,payload:D.payload,callback:null,next:null});e:{var Oe=e,_e=D;Q=a;var gt=n;switch(_e.tag){case 1:if(Oe=_e.payload,typeof Oe=="function"){de=Oe.call(gt,de,Q);break e}de=Oe;break e;case 3:Oe.flags=Oe.flags&-65537|128;case 0:if(Oe=_e.payload,Q=typeof Oe=="function"?Oe.call(gt,de,Q):Oe,Q==null)break e;de=b({},de,Q);break e;case 2:vr=!0}}Q=D.callback,Q!==null&&(e.flags|=64,J&&(e.flags|=8192),J=d.callbacks,J===null?d.callbacks=[Q]:J.push(Q))}else J={lane:Q,tag:D.tag,payload:D.payload,callback:D.callback,next:null},oe===null?(Z=oe=J,$=de):oe=oe.next=J,w|=Q;if(D=D.next,D===null){if(D=d.shared.pending,D===null)break;J=D,D=J.next,J.next=null,d.lastBaseUpdate=J,d.shared.pending=null}}while(!0);oe===null&&($=de),d.baseState=$,d.firstBaseUpdate=Z,d.lastBaseUpdate=oe,h===null&&(d.shared.lanes=0),Rr|=w,e.lanes=w,e.memoizedState=de}}function ah(e,a){if(typeof e!="function")throw Error(o(191,e));e.call(a)}function nh(e,a){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)ah(n[e],a)}var $s=ee(null),dl=ee(0);function rh(e,a){e=sr,X(dl,e),X($s,a),sr=e|a.baseLanes}function ud(){X(dl,sr),X($s,$s.current)}function pd(){sr=dl.current,z($s),z(dl)}var xr=0,Ue=null,ft=null,Zt=null,ul=!1,Fs=!1,cs=!1,pl=0,Mo=0,Us=null,$E=0;function Ht(){throw Error(o(321))}function fd(e,a){if(a===null)return!1;for(var n=0;n<a.length&&n<e.length;n++)if(!Wa(e[n],a[n]))return!1;return!0}function hd(e,a,n,i,d,h){return xr=h,Ue=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,k.H=e===null||e.memoizedState===null?Uh:Bh,cs=!1,h=n(i,d),cs=!1,Fs&&(h=oh(a,n,i,d)),sh(e),h}function sh(e){k.H=bl;var a=ft!==null&&ft.next!==null;if(xr=0,Zt=ft=Ue=null,ul=!1,Mo=0,Us=null,a)throw Error(o(300));e===null||da||(e=e.dependencies,e!==null&&sl(e)&&(da=!0))}function oh(e,a,n,i){Ue=e;var d=0;do{if(Fs&&(Us=null),Mo=0,Fs=!1,25<=d)throw Error(o(301));if(d+=1,Zt=ft=null,e.updateQueue!=null){var h=e.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}k.H=VE,h=a(n,i)}while(Fs);return h}function FE(){var e=k.H,a=e.useState()[0];return a=typeof a.then=="function"?$o(a):a,e=e.useState()[0],(ft!==null?ft.memoizedState:null)!==e&&(Ue.flags|=1024),a}function gd(){var e=pl!==0;return pl=0,e}function md(e,a,n){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~n}function yd(e){if(ul){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}ul=!1}xr=0,Zt=ft=Ue=null,Fs=!1,Mo=pl=0,Us=null}function Fa(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Zt===null?Ue.memoizedState=Zt=e:Zt=Zt.next=e,Zt}function Qt(){if(ft===null){var e=Ue.alternate;e=e!==null?e.memoizedState:null}else e=ft.next;var a=Zt===null?Ue.memoizedState:Zt.next;if(a!==null)Zt=a,ft=e;else{if(e===null)throw Ue.alternate===null?Error(o(467)):Error(o(310));ft=e,e={memoizedState:ft.memoizedState,baseState:ft.baseState,baseQueue:ft.baseQueue,queue:ft.queue,next:null},Zt===null?Ue.memoizedState=Zt=e:Zt=Zt.next=e}return Zt}function bd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $o(e){var a=Mo;return Mo+=1,Us===null&&(Us=[]),e=Jf(Us,e,a),a=Ue,(Zt===null?a.memoizedState:Zt.next)===null&&(a=a.alternate,k.H=a===null||a.memoizedState===null?Uh:Bh),e}function fl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return $o(e);if(e.$$typeof===L)return Ca(e)}throw Error(o(438,String(e)))}function vd(e){var a=null,n=Ue.updateQueue;if(n!==null&&(a=n.memoCache),a==null){var i=Ue.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(a={data:i.data.map(function(d){return d.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),n===null&&(n=bd(),Ue.updateQueue=n),n.memoCache=a,n=a.data[a.index],n===void 0)for(n=a.data[a.index]=Array(e),i=0;i<e;i++)n[i]=ne;return a.index++,n}function Jn(e,a){return typeof a=="function"?a(e):a}function hl(e){var a=Qt();return Ed(a,ft,e)}function Ed(e,a,n){var i=e.queue;if(i===null)throw Error(o(311));i.lastRenderedReducer=n;var d=e.baseQueue,h=i.pending;if(h!==null){if(d!==null){var w=d.next;d.next=h.next,h.next=w}a.baseQueue=d=h,i.pending=null}if(h=e.baseState,d===null)e.memoizedState=h;else{a=d.next;var D=w=null,$=null,Z=a,oe=!1;do{var de=Z.lane&-536870913;if(de!==Z.lane?(Qe&de)===de:(xr&de)===de){var Q=Z.revertLane;if(Q===0)$!==null&&($=$.next={lane:0,revertLane:0,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),de===qs&&(oe=!0);else if((xr&Q)===Q){Z=Z.next,Q===qs&&(oe=!0);continue}else de={lane:0,revertLane:Z.revertLane,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},$===null?(D=$=de,w=h):$=$.next=de,Ue.lanes|=Q,Rr|=Q;de=Z.action,cs&&n(h,de),h=Z.hasEagerState?Z.eagerState:n(h,de)}else Q={lane:de,revertLane:Z.revertLane,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},$===null?(D=$=Q,w=h):$=$.next=Q,Ue.lanes|=de,Rr|=de;Z=Z.next}while(Z!==null&&Z!==a);if($===null?w=h:$.next=D,!Wa(h,e.memoizedState)&&(da=!0,oe&&(n=Ms,n!==null)))throw n;e.memoizedState=h,e.baseState=w,e.baseQueue=$,i.lastRenderedState=h}return d===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function wd(e){var a=Qt(),n=a.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=e;var i=n.dispatch,d=n.pending,h=a.memoizedState;if(d!==null){n.pending=null;var w=d=d.next;do h=e(h,w.action),w=w.next;while(w!==d);Wa(h,a.memoizedState)||(da=!0),a.memoizedState=h,a.baseQueue===null&&(a.baseState=h),n.lastRenderedState=h}return[h,i]}function ih(e,a,n){var i=Ue,d=Qt(),h=ot;if(h){if(n===void 0)throw Error(o(407));n=n()}else n=a();var w=!Wa((ft||d).memoizedState,n);w&&(d.memoizedState=n,da=!0),d=d.queue;var D=dh.bind(null,i,d,e);if(Fo(2048,8,D,[e]),d.getSnapshot!==a||w||Zt!==null&&Zt.memoizedState.tag&1){if(i.flags|=2048,Bs(9,gl(),ch.bind(null,i,d,n,a),null),St===null)throw Error(o(349));h||(xr&124)!==0||lh(i,a,n)}return n}function lh(e,a,n){e.flags|=16384,e={getSnapshot:a,value:n},a=Ue.updateQueue,a===null?(a=bd(),Ue.updateQueue=a,a.stores=[e]):(n=a.stores,n===null?a.stores=[e]:n.push(e))}function ch(e,a,n,i){a.value=n,a.getSnapshot=i,uh(a)&&ph(e)}function dh(e,a,n){return n(function(){uh(a)&&ph(e)})}function uh(e){var a=e.getSnapshot;e=e.value;try{var n=a();return!Wa(e,n)}catch{return!0}}function ph(e){var a=Ps(e,2);a!==null&&tn(a,e,2)}function xd(e){var a=Fa();if(typeof e=="function"){var n=e;if(e=n(),cs){tt(!0);try{n()}finally{tt(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jn,lastRenderedState:e},a}function fh(e,a,n,i){return e.baseState=n,Ed(e,ft,typeof i=="function"?i:Jn)}function UE(e,a,n,i,d){if(yl(e))throw Error(o(485));if(e=a.action,e!==null){var h={payload:d,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(w){h.listeners.push(w)}};k.T!==null?n(!0):h.isTransition=!1,i(h),n=a.pending,n===null?(h.next=a.pending=h,hh(a,h)):(h.next=n.next,a.pending=n.next=h)}}function hh(e,a){var n=a.action,i=a.payload,d=e.state;if(a.isTransition){var h=k.T,w={};k.T=w;try{var D=n(d,i),$=k.S;$!==null&&$(w,D),gh(e,a,D)}catch(Z){Sd(e,a,Z)}finally{k.T=h}}else try{h=n(d,i),gh(e,a,h)}catch(Z){Sd(e,a,Z)}}function gh(e,a,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){mh(e,a,i)},function(i){return Sd(e,a,i)}):mh(e,a,n)}function mh(e,a,n){a.status="fulfilled",a.value=n,yh(a),e.state=n,a=e.pending,a!==null&&(n=a.next,n===a?e.pending=null:(n=n.next,a.next=n,hh(e,n)))}function Sd(e,a,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do a.status="rejected",a.reason=n,yh(a),a=a.next;while(a!==i)}e.action=null}function yh(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function bh(e,a){return a}function vh(e,a){if(ot){var n=St.formState;if(n!==null){e:{var i=Ue;if(ot){if(Ut){t:{for(var d=Ut,h=Pn;d.nodeType!==8;){if(!h){d=null;break t}if(d=xn(d.nextSibling),d===null){d=null;break t}}h=d.data,d=h==="F!"||h==="F"?d:null}if(d){Ut=xn(d.nextSibling),i=d.data==="F!";break e}}ss(i)}i=!1}i&&(a=n[0])}}return n=Fa(),n.memoizedState=n.baseState=a,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bh,lastRenderedState:a},n.queue=i,n=Mh.bind(null,Ue,i),i.dispatch=n,i=xd(!1),h=Cd.bind(null,Ue,!1,i.queue),i=Fa(),d={state:a,dispatch:null,action:e,pending:null},i.queue=d,n=UE.bind(null,Ue,d,h,n),d.dispatch=n,i.memoizedState=e,[a,n,!1]}function Eh(e){var a=Qt();return wh(a,ft,e)}function wh(e,a,n){if(a=Ed(e,a,bh)[0],e=hl(Jn)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var i=$o(a)}catch(w){throw w===Po?ll:w}else i=a;a=Qt();var d=a.queue,h=d.dispatch;return n!==a.memoizedState&&(Ue.flags|=2048,Bs(9,gl(),BE.bind(null,d,n),null)),[i,h,e]}function BE(e,a){e.action=a}function xh(e){var a=Qt(),n=ft;if(n!==null)return wh(a,n,e);Qt(),a=a.memoizedState,n=Qt();var i=n.queue.dispatch;return n.memoizedState=e,[a,i,!1]}function Bs(e,a,n,i){return e={tag:e,create:n,deps:i,inst:a,next:null},a=Ue.updateQueue,a===null&&(a=bd(),Ue.updateQueue=a),n=a.lastEffect,n===null?a.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,a.lastEffect=e),e}function gl(){return{destroy:void 0,resource:void 0}}function Sh(){return Qt().memoizedState}function ml(e,a,n,i){var d=Fa();i=i===void 0?null:i,Ue.flags|=e,d.memoizedState=Bs(1|a,gl(),n,i)}function Fo(e,a,n,i){var d=Qt();i=i===void 0?null:i;var h=d.memoizedState.inst;ft!==null&&i!==null&&fd(i,ft.memoizedState.deps)?d.memoizedState=Bs(a,h,n,i):(Ue.flags|=e,d.memoizedState=Bs(1|a,h,n,i))}function Th(e,a){ml(8390656,8,e,a)}function Ah(e,a){Fo(2048,8,e,a)}function Dh(e,a){return Fo(4,2,e,a)}function Nh(e,a){return Fo(4,4,e,a)}function Ch(e,a){if(typeof a=="function"){e=e();var n=a(e);return function(){typeof n=="function"?n():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function Rh(e,a,n){n=n!=null?n.concat([e]):null,Fo(4,4,Ch.bind(null,a,e),n)}function Td(){}function _h(e,a){var n=Qt();a=a===void 0?null:a;var i=n.memoizedState;return a!==null&&fd(a,i[1])?i[0]:(n.memoizedState=[e,a],e)}function Ih(e,a){var n=Qt();a=a===void 0?null:a;var i=n.memoizedState;if(a!==null&&fd(a,i[1]))return i[0];if(i=e(),cs){tt(!0);try{e()}finally{tt(!1)}}return n.memoizedState=[i,a],i}function Ad(e,a,n){return n===void 0||(xr&1073741824)!==0?e.memoizedState=a:(e.memoizedState=n,e=kg(),Ue.lanes|=e,Rr|=e,n)}function Lh(e,a,n,i){return Wa(n,a)?n:$s.current!==null?(e=Ad(e,n,i),Wa(e,a)||(da=!0),e):(xr&42)===0?(da=!0,e.memoizedState=n):(e=kg(),Ue.lanes|=e,Rr|=e,a)}function Ph(e,a,n,i,d){var h=G.p;G.p=h!==0&&8>h?h:8;var w=k.T,D={};k.T=D,Cd(e,!1,a,n);try{var $=d(),Z=k.S;if(Z!==null&&Z(D,$),$!==null&&typeof $=="object"&&typeof $.then=="function"){var oe=ME($,i);Uo(e,a,oe,en(e))}else Uo(e,a,i,en(e))}catch(de){Uo(e,a,{then:function(){},status:"rejected",reason:de},en())}finally{G.p=h,k.T=w}}function zE(){}function Dd(e,a,n,i){if(e.tag!==5)throw Error(o(476));var d=kh(e).queue;Ph(e,d,a,ue,n===null?zE:function(){return Oh(e),n(i)})}function kh(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:ue,baseState:ue,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jn,lastRenderedState:ue},next:null};var n={};return a.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jn,lastRenderedState:n},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function Oh(e){var a=kh(e).next.queue;Uo(e,a,{},en())}function Nd(){return Ca(si)}function jh(){return Qt().memoizedState}function qh(){return Qt().memoizedState}function YE(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var n=en();e=Er(n);var i=wr(a,e,n);i!==null&&(tn(i,a,n),Oo(i,a,n)),a={cache:nd()},e.payload=a;return}a=a.return}}function HE(e,a,n){var i=en();n={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},yl(e)?$h(a,n):(n=Gc(e,a,n,i),n!==null&&(tn(n,e,i),Fh(n,a,i)))}function Mh(e,a,n){var i=en();Uo(e,a,n,i)}function Uo(e,a,n,i){var d={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(yl(e))$h(a,d);else{var h=e.alternate;if(e.lanes===0&&(h===null||h.lanes===0)&&(h=a.lastRenderedReducer,h!==null))try{var w=a.lastRenderedState,D=h(w,n);if(d.hasEagerState=!0,d.eagerState=D,Wa(D,w))return el(e,a,d,0),St===null&&Ji(),!1}catch{}if(n=Gc(e,a,d,i),n!==null)return tn(n,e,i),Fh(n,a,i),!0}return!1}function Cd(e,a,n,i){if(i={lane:2,revertLane:ou(),action:i,hasEagerState:!1,eagerState:null,next:null},yl(e)){if(a)throw Error(o(479))}else a=Gc(e,n,i,2),a!==null&&tn(a,e,2)}function yl(e){var a=e.alternate;return e===Ue||a!==null&&a===Ue}function $h(e,a){Fs=ul=!0;var n=e.pending;n===null?a.next=a:(a.next=n.next,n.next=a),e.pending=a}function Fh(e,a,n){if((n&4194048)!==0){var i=a.lanes;i&=e.pendingLanes,n|=i,a.lanes=n,ma(e,n)}}var bl={readContext:Ca,use:fl,useCallback:Ht,useContext:Ht,useEffect:Ht,useImperativeHandle:Ht,useLayoutEffect:Ht,useInsertionEffect:Ht,useMemo:Ht,useReducer:Ht,useRef:Ht,useState:Ht,useDebugValue:Ht,useDeferredValue:Ht,useTransition:Ht,useSyncExternalStore:Ht,useId:Ht,useHostTransitionStatus:Ht,useFormState:Ht,useActionState:Ht,useOptimistic:Ht,useMemoCache:Ht,useCacheRefresh:Ht},Uh={readContext:Ca,use:fl,useCallback:function(e,a){return Fa().memoizedState=[e,a===void 0?null:a],e},useContext:Ca,useEffect:Th,useImperativeHandle:function(e,a,n){n=n!=null?n.concat([e]):null,ml(4194308,4,Ch.bind(null,a,e),n)},useLayoutEffect:function(e,a){return ml(4194308,4,e,a)},useInsertionEffect:function(e,a){ml(4,2,e,a)},useMemo:function(e,a){var n=Fa();a=a===void 0?null:a;var i=e();if(cs){tt(!0);try{e()}finally{tt(!1)}}return n.memoizedState=[i,a],i},useReducer:function(e,a,n){var i=Fa();if(n!==void 0){var d=n(a);if(cs){tt(!0);try{n(a)}finally{tt(!1)}}}else d=a;return i.memoizedState=i.baseState=d,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:d},i.queue=e,e=e.dispatch=HE.bind(null,Ue,e),[i.memoizedState,e]},useRef:function(e){var a=Fa();return e={current:e},a.memoizedState=e},useState:function(e){e=xd(e);var a=e.queue,n=Mh.bind(null,Ue,a);return a.dispatch=n,[e.memoizedState,n]},useDebugValue:Td,useDeferredValue:function(e,a){var n=Fa();return Ad(n,e,a)},useTransition:function(){var e=xd(!1);return e=Ph.bind(null,Ue,e.queue,!0,!1),Fa().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,n){var i=Ue,d=Fa();if(ot){if(n===void 0)throw Error(o(407));n=n()}else{if(n=a(),St===null)throw Error(o(349));(Qe&124)!==0||lh(i,a,n)}d.memoizedState=n;var h={value:n,getSnapshot:a};return d.queue=h,Th(dh.bind(null,i,h,e),[e]),i.flags|=2048,Bs(9,gl(),ch.bind(null,i,h,n,a),null),n},useId:function(){var e=Fa(),a=St.identifierPrefix;if(ot){var n=Kn,i=Wn;n=(i&~(1<<32-st(i)-1)).toString(32)+n,a="«"+a+"R"+n,n=pl++,0<n&&(a+="H"+n.toString(32)),a+="»"}else n=$E++,a="«"+a+"r"+n.toString(32)+"»";return e.memoizedState=a},useHostTransitionStatus:Nd,useFormState:vh,useActionState:vh,useOptimistic:function(e){var a=Fa();a.memoizedState=a.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=n,a=Cd.bind(null,Ue,!0,n),n.dispatch=a,[e,a]},useMemoCache:vd,useCacheRefresh:function(){return Fa().memoizedState=YE.bind(null,Ue)}},Bh={readContext:Ca,use:fl,useCallback:_h,useContext:Ca,useEffect:Ah,useImperativeHandle:Rh,useInsertionEffect:Dh,useLayoutEffect:Nh,useMemo:Ih,useReducer:hl,useRef:Sh,useState:function(){return hl(Jn)},useDebugValue:Td,useDeferredValue:function(e,a){var n=Qt();return Lh(n,ft.memoizedState,e,a)},useTransition:function(){var e=hl(Jn)[0],a=Qt().memoizedState;return[typeof e=="boolean"?e:$o(e),a]},useSyncExternalStore:ih,useId:jh,useHostTransitionStatus:Nd,useFormState:Eh,useActionState:Eh,useOptimistic:function(e,a){var n=Qt();return fh(n,ft,e,a)},useMemoCache:vd,useCacheRefresh:qh},VE={readContext:Ca,use:fl,useCallback:_h,useContext:Ca,useEffect:Ah,useImperativeHandle:Rh,useInsertionEffect:Dh,useLayoutEffect:Nh,useMemo:Ih,useReducer:wd,useRef:Sh,useState:function(){return wd(Jn)},useDebugValue:Td,useDeferredValue:function(e,a){var n=Qt();return ft===null?Ad(n,e,a):Lh(n,ft.memoizedState,e,a)},useTransition:function(){var e=wd(Jn)[0],a=Qt().memoizedState;return[typeof e=="boolean"?e:$o(e),a]},useSyncExternalStore:ih,useId:jh,useHostTransitionStatus:Nd,useFormState:xh,useActionState:xh,useOptimistic:function(e,a){var n=Qt();return ft!==null?fh(n,ft,e,a):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:vd,useCacheRefresh:qh},zs=null,Bo=0;function vl(e){var a=Bo;return Bo+=1,zs===null&&(zs=[]),Jf(zs,e,a)}function zo(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function El(e,a){throw a.$$typeof===v?Error(o(525)):(e=Object.prototype.toString.call(a),Error(o(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function zh(e){var a=e._init;return a(e._payload)}function Yh(e){function a(V,U){if(e){var W=V.deletions;W===null?(V.deletions=[U],V.flags|=16):W.push(U)}}function n(V,U){if(!e)return null;for(;U!==null;)a(V,U),U=U.sibling;return null}function i(V){for(var U=new Map;V!==null;)V.key!==null?U.set(V.key,V):U.set(V.index,V),V=V.sibling;return U}function d(V,U){return V=Xn(V,U),V.index=0,V.sibling=null,V}function h(V,U,W){return V.index=W,e?(W=V.alternate,W!==null?(W=W.index,W<U?(V.flags|=67108866,U):W):(V.flags|=67108866,U)):(V.flags|=1048576,U)}function w(V){return e&&V.alternate===null&&(V.flags|=67108866),V}function D(V,U,W,le){return U===null||U.tag!==6?(U=Wc(W,V.mode,le),U.return=V,U):(U=d(U,W),U.return=V,U)}function $(V,U,W,le){var Te=W.type;return Te===C?oe(V,U,W.props.children,le,W.key):U!==null&&(U.elementType===Te||typeof Te=="object"&&Te!==null&&Te.$$typeof===P&&zh(Te)===U.type)?(U=d(U,W.props),zo(U,W),U.return=V,U):(U=al(W.type,W.key,W.props,null,V.mode,le),zo(U,W),U.return=V,U)}function Z(V,U,W,le){return U===null||U.tag!==4||U.stateNode.containerInfo!==W.containerInfo||U.stateNode.implementation!==W.implementation?(U=Kc(W,V.mode,le),U.return=V,U):(U=d(U,W.children||[]),U.return=V,U)}function oe(V,U,W,le,Te){return U===null||U.tag!==7?(U=ts(W,V.mode,le,Te),U.return=V,U):(U=d(U,W),U.return=V,U)}function de(V,U,W){if(typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint")return U=Wc(""+U,V.mode,W),U.return=V,U;if(typeof U=="object"&&U!==null){switch(U.$$typeof){case f:return W=al(U.type,U.key,U.props,null,V.mode,W),zo(W,U),W.return=V,W;case E:return U=Kc(U,V.mode,W),U.return=V,U;case P:var le=U._init;return U=le(U._payload),de(V,U,W)}if(se(U)||F(U))return U=ts(U,V.mode,W,null),U.return=V,U;if(typeof U.then=="function")return de(V,vl(U),W);if(U.$$typeof===L)return de(V,ol(V,U),W);El(V,U)}return null}function Q(V,U,W,le){var Te=U!==null?U.key:null;if(typeof W=="string"&&W!==""||typeof W=="number"||typeof W=="bigint")return Te!==null?null:D(V,U,""+W,le);if(typeof W=="object"&&W!==null){switch(W.$$typeof){case f:return W.key===Te?$(V,U,W,le):null;case E:return W.key===Te?Z(V,U,W,le):null;case P:return Te=W._init,W=Te(W._payload),Q(V,U,W,le)}if(se(W)||F(W))return Te!==null?null:oe(V,U,W,le,null);if(typeof W.then=="function")return Q(V,U,vl(W),le);if(W.$$typeof===L)return Q(V,U,ol(V,W),le);El(V,W)}return null}function J(V,U,W,le,Te){if(typeof le=="string"&&le!==""||typeof le=="number"||typeof le=="bigint")return V=V.get(W)||null,D(U,V,""+le,Te);if(typeof le=="object"&&le!==null){switch(le.$$typeof){case f:return V=V.get(le.key===null?W:le.key)||null,$(U,V,le,Te);case E:return V=V.get(le.key===null?W:le.key)||null,Z(U,V,le,Te);case P:var He=le._init;return le=He(le._payload),J(V,U,W,le,Te)}if(se(le)||F(le))return V=V.get(W)||null,oe(U,V,le,Te,null);if(typeof le.then=="function")return J(V,U,W,vl(le),Te);if(le.$$typeof===L)return J(V,U,W,ol(U,le),Te);El(U,le)}return null}function Oe(V,U,W,le){for(var Te=null,He=null,Ae=U,Ie=U=0,pa=null;Ae!==null&&Ie<W.length;Ie++){Ae.index>Ie?(pa=Ae,Ae=null):pa=Ae.sibling;var nt=Q(V,Ae,W[Ie],le);if(nt===null){Ae===null&&(Ae=pa);break}e&&Ae&&nt.alternate===null&&a(V,Ae),U=h(nt,U,Ie),He===null?Te=nt:He.sibling=nt,He=nt,Ae=pa}if(Ie===W.length)return n(V,Ae),ot&&ns(V,Ie),Te;if(Ae===null){for(;Ie<W.length;Ie++)Ae=de(V,W[Ie],le),Ae!==null&&(U=h(Ae,U,Ie),He===null?Te=Ae:He.sibling=Ae,He=Ae);return ot&&ns(V,Ie),Te}for(Ae=i(Ae);Ie<W.length;Ie++)pa=J(Ae,V,Ie,W[Ie],le),pa!==null&&(e&&pa.alternate!==null&&Ae.delete(pa.key===null?Ie:pa.key),U=h(pa,U,Ie),He===null?Te=pa:He.sibling=pa,He=pa);return e&&Ae.forEach(function(Mr){return a(V,Mr)}),ot&&ns(V,Ie),Te}function _e(V,U,W,le){if(W==null)throw Error(o(151));for(var Te=null,He=null,Ae=U,Ie=U=0,pa=null,nt=W.next();Ae!==null&&!nt.done;Ie++,nt=W.next()){Ae.index>Ie?(pa=Ae,Ae=null):pa=Ae.sibling;var Mr=Q(V,Ae,nt.value,le);if(Mr===null){Ae===null&&(Ae=pa);break}e&&Ae&&Mr.alternate===null&&a(V,Ae),U=h(Mr,U,Ie),He===null?Te=Mr:He.sibling=Mr,He=Mr,Ae=pa}if(nt.done)return n(V,Ae),ot&&ns(V,Ie),Te;if(Ae===null){for(;!nt.done;Ie++,nt=W.next())nt=de(V,nt.value,le),nt!==null&&(U=h(nt,U,Ie),He===null?Te=nt:He.sibling=nt,He=nt);return ot&&ns(V,Ie),Te}for(Ae=i(Ae);!nt.done;Ie++,nt=W.next())nt=J(Ae,V,Ie,nt.value,le),nt!==null&&(e&&nt.alternate!==null&&Ae.delete(nt.key===null?Ie:nt.key),U=h(nt,U,Ie),He===null?Te=nt:He.sibling=nt,He=nt);return e&&Ae.forEach(function(G0){return a(V,G0)}),ot&&ns(V,Ie),Te}function gt(V,U,W,le){if(typeof W=="object"&&W!==null&&W.type===C&&W.key===null&&(W=W.props.children),typeof W=="object"&&W!==null){switch(W.$$typeof){case f:e:{for(var Te=W.key;U!==null;){if(U.key===Te){if(Te=W.type,Te===C){if(U.tag===7){n(V,U.sibling),le=d(U,W.props.children),le.return=V,V=le;break e}}else if(U.elementType===Te||typeof Te=="object"&&Te!==null&&Te.$$typeof===P&&zh(Te)===U.type){n(V,U.sibling),le=d(U,W.props),zo(le,W),le.return=V,V=le;break e}n(V,U);break}else a(V,U);U=U.sibling}W.type===C?(le=ts(W.props.children,V.mode,le,W.key),le.return=V,V=le):(le=al(W.type,W.key,W.props,null,V.mode,le),zo(le,W),le.return=V,V=le)}return w(V);case E:e:{for(Te=W.key;U!==null;){if(U.key===Te)if(U.tag===4&&U.stateNode.containerInfo===W.containerInfo&&U.stateNode.implementation===W.implementation){n(V,U.sibling),le=d(U,W.children||[]),le.return=V,V=le;break e}else{n(V,U);break}else a(V,U);U=U.sibling}le=Kc(W,V.mode,le),le.return=V,V=le}return w(V);case P:return Te=W._init,W=Te(W._payload),gt(V,U,W,le)}if(se(W))return Oe(V,U,W,le);if(F(W)){if(Te=F(W),typeof Te!="function")throw Error(o(150));return W=Te.call(W),_e(V,U,W,le)}if(typeof W.then=="function")return gt(V,U,vl(W),le);if(W.$$typeof===L)return gt(V,U,ol(V,W),le);El(V,W)}return typeof W=="string"&&W!==""||typeof W=="number"||typeof W=="bigint"?(W=""+W,U!==null&&U.tag===6?(n(V,U.sibling),le=d(U,W),le.return=V,V=le):(n(V,U),le=Wc(W,V.mode,le),le.return=V,V=le),w(V)):n(V,U)}return function(V,U,W,le){try{Bo=0;var Te=gt(V,U,W,le);return zs=null,Te}catch(Ae){if(Ae===Po||Ae===ll)throw Ae;var He=Ka(29,Ae,null,V.mode);return He.lanes=le,He.return=V,He}}}var Ys=Yh(!0),Hh=Yh(!1),dn=ee(null),kn=null;function Sr(e){var a=e.alternate;X(na,na.current&1),X(dn,e),kn===null&&(a===null||$s.current!==null||a.memoizedState!==null)&&(kn=e)}function Vh(e){if(e.tag===22){if(X(na,na.current),X(dn,e),kn===null){var a=e.alternate;a!==null&&a.memoizedState!==null&&(kn=e)}}else Tr()}function Tr(){X(na,na.current),X(dn,dn.current)}function er(e){z(dn),kn===e&&(kn=null),z(na)}var na=ee(0);function wl(e){for(var a=e;a!==null;){if(a.tag===13){var n=a.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||bu(n)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!==void 0){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}function Rd(e,a,n,i){a=e.memoizedState,n=n(i,a),n=n==null?a:b({},a,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var _d={enqueueSetState:function(e,a,n){e=e._reactInternals;var i=en(),d=Er(i);d.payload=a,n!=null&&(d.callback=n),a=wr(e,d,i),a!==null&&(tn(a,e,i),Oo(a,e,i))},enqueueReplaceState:function(e,a,n){e=e._reactInternals;var i=en(),d=Er(i);d.tag=1,d.payload=a,n!=null&&(d.callback=n),a=wr(e,d,i),a!==null&&(tn(a,e,i),Oo(a,e,i))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var n=en(),i=Er(n);i.tag=2,a!=null&&(i.callback=a),a=wr(e,i,n),a!==null&&(tn(a,e,n),Oo(a,e,n))}};function Gh(e,a,n,i,d,h,w){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,h,w):a.prototype&&a.prototype.isPureReactComponent?!Ao(n,i)||!Ao(d,h):!0}function Xh(e,a,n,i){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(n,i),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(n,i),a.state!==e&&_d.enqueueReplaceState(a,a.state,null)}function ds(e,a){var n=a;if("ref"in a){n={};for(var i in a)i!=="ref"&&(n[i]=a[i])}if(e=e.defaultProps){n===a&&(n=b({},n));for(var d in e)n[d]===void 0&&(n[d]=e[d])}return n}var xl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Wh(e){xl(e)}function Kh(e){console.error(e)}function Zh(e){xl(e)}function Sl(e,a){try{var n=e.onUncaughtError;n(a.value,{componentStack:a.stack})}catch(i){setTimeout(function(){throw i})}}function Qh(e,a,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(d){setTimeout(function(){throw d})}}function Id(e,a,n){return n=Er(n),n.tag=3,n.payload={element:null},n.callback=function(){Sl(e,a)},n}function Jh(e){return e=Er(e),e.tag=3,e}function eg(e,a,n,i){var d=n.type.getDerivedStateFromError;if(typeof d=="function"){var h=i.value;e.payload=function(){return d(h)},e.callback=function(){Qh(a,n,i)}}var w=n.stateNode;w!==null&&typeof w.componentDidCatch=="function"&&(e.callback=function(){Qh(a,n,i),typeof d!="function"&&(_r===null?_r=new Set([this]):_r.add(this));var D=i.stack;this.componentDidCatch(i.value,{componentStack:D!==null?D:""})})}function GE(e,a,n,i,d){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(a=n.alternate,a!==null&&_o(a,n,d,!0),n=dn.current,n!==null){switch(n.tag){case 13:return kn===null?tu():n.alternate===null&&Bt===0&&(Bt=3),n.flags&=-257,n.flags|=65536,n.lanes=d,i===od?n.flags|=16384:(a=n.updateQueue,a===null?n.updateQueue=new Set([i]):a.add(i),nu(e,i,d)),!1;case 22:return n.flags|=65536,i===od?n.flags|=16384:(a=n.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=a):(n=a.retryQueue,n===null?a.retryQueue=new Set([i]):n.add(i)),nu(e,i,d)),!1}throw Error(o(435,n.tag))}return nu(e,i,d),tu(),!1}if(ot)return a=dn.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=d,i!==Jc&&(e=Error(o(422),{cause:i}),Ro(sn(e,n)))):(i!==Jc&&(a=Error(o(423),{cause:i}),Ro(sn(a,n))),e=e.current.alternate,e.flags|=65536,d&=-d,e.lanes|=d,i=sn(i,n),d=Id(e.stateNode,i,d),cd(e,d),Bt!==4&&(Bt=2)),!1;var h=Error(o(520),{cause:i});if(h=sn(h,n),Ko===null?Ko=[h]:Ko.push(h),Bt!==4&&(Bt=2),a===null)return!0;i=sn(i,n),n=a;do{switch(n.tag){case 3:return n.flags|=65536,e=d&-d,n.lanes|=e,e=Id(n.stateNode,i,e),cd(n,e),!1;case 1:if(a=n.type,h=n.stateNode,(n.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(_r===null||!_r.has(h))))return n.flags|=65536,d&=-d,n.lanes|=d,d=Jh(d),eg(d,e,n,i),cd(n,d),!1}n=n.return}while(n!==null);return!1}var tg=Error(o(461)),da=!1;function va(e,a,n,i){a.child=e===null?Hh(a,null,n,i):Ys(a,e.child,n,i)}function ag(e,a,n,i,d){n=n.render;var h=a.ref;if("ref"in i){var w={};for(var D in i)D!=="ref"&&(w[D]=i[D])}else w=i;return is(a),i=hd(e,a,n,w,h,d),D=gd(),e!==null&&!da?(md(e,a,d),tr(e,a,d)):(ot&&D&&Zc(a),a.flags|=1,va(e,a,i,d),a.child)}function ng(e,a,n,i,d){if(e===null){var h=n.type;return typeof h=="function"&&!Xc(h)&&h.defaultProps===void 0&&n.compare===null?(a.tag=15,a.type=h,rg(e,a,h,i,d)):(e=al(n.type,null,i,a,a.mode,d),e.ref=a.ref,e.return=a,a.child=e)}if(h=e.child,!$d(e,d)){var w=h.memoizedProps;if(n=n.compare,n=n!==null?n:Ao,n(w,i)&&e.ref===a.ref)return tr(e,a,d)}return a.flags|=1,e=Xn(h,i),e.ref=a.ref,e.return=a,a.child=e}function rg(e,a,n,i,d){if(e!==null){var h=e.memoizedProps;if(Ao(h,i)&&e.ref===a.ref)if(da=!1,a.pendingProps=i=h,$d(e,d))(e.flags&131072)!==0&&(da=!0);else return a.lanes=e.lanes,tr(e,a,d)}return Ld(e,a,n,i,d)}function sg(e,a,n){var i=a.pendingProps,d=i.children,h=e!==null?e.memoizedState:null;if(i.mode==="hidden"){if((a.flags&128)!==0){if(i=h!==null?h.baseLanes|n:n,e!==null){for(d=a.child=e.child,h=0;d!==null;)h=h|d.lanes|d.childLanes,d=d.sibling;a.childLanes=h&~i}else a.childLanes=0,a.child=null;return og(e,a,i,n)}if((n&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&il(a,h!==null?h.cachePool:null),h!==null?rh(a,h):ud(),Vh(a);else return a.lanes=a.childLanes=536870912,og(e,a,h!==null?h.baseLanes|n:n,n)}else h!==null?(il(a,h.cachePool),rh(a,h),Tr(),a.memoizedState=null):(e!==null&&il(a,null),ud(),Tr());return va(e,a,d,n),a.child}function og(e,a,n,i){var d=sd();return d=d===null?null:{parent:aa._currentValue,pool:d},a.memoizedState={baseLanes:n,cachePool:d},e!==null&&il(a,null),ud(),Vh(a),e!==null&&_o(e,a,i,!0),null}function Tl(e,a){var n=a.ref;if(n===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(o(284));(e===null||e.ref!==n)&&(a.flags|=4194816)}}function Ld(e,a,n,i,d){return is(a),n=hd(e,a,n,i,void 0,d),i=gd(),e!==null&&!da?(md(e,a,d),tr(e,a,d)):(ot&&i&&Zc(a),a.flags|=1,va(e,a,n,d),a.child)}function ig(e,a,n,i,d,h){return is(a),a.updateQueue=null,n=oh(a,i,n,d),sh(e),i=gd(),e!==null&&!da?(md(e,a,h),tr(e,a,h)):(ot&&i&&Zc(a),a.flags|=1,va(e,a,n,h),a.child)}function lg(e,a,n,i,d){if(is(a),a.stateNode===null){var h=ks,w=n.contextType;typeof w=="object"&&w!==null&&(h=Ca(w)),h=new n(i,h),a.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=_d,a.stateNode=h,h._reactInternals=a,h=a.stateNode,h.props=i,h.state=a.memoizedState,h.refs={},id(a),w=n.contextType,h.context=typeof w=="object"&&w!==null?Ca(w):ks,h.state=a.memoizedState,w=n.getDerivedStateFromProps,typeof w=="function"&&(Rd(a,n,w,i),h.state=a.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(w=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),w!==h.state&&_d.enqueueReplaceState(h,h.state,null),qo(a,i,h,d),jo(),h.state=a.memoizedState),typeof h.componentDidMount=="function"&&(a.flags|=4194308),i=!0}else if(e===null){h=a.stateNode;var D=a.memoizedProps,$=ds(n,D);h.props=$;var Z=h.context,oe=n.contextType;w=ks,typeof oe=="object"&&oe!==null&&(w=Ca(oe));var de=n.getDerivedStateFromProps;oe=typeof de=="function"||typeof h.getSnapshotBeforeUpdate=="function",D=a.pendingProps!==D,oe||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(D||Z!==w)&&Xh(a,h,i,w),vr=!1;var Q=a.memoizedState;h.state=Q,qo(a,i,h,d),jo(),Z=a.memoizedState,D||Q!==Z||vr?(typeof de=="function"&&(Rd(a,n,de,i),Z=a.memoizedState),($=vr||Gh(a,n,$,i,Q,Z,w))?(oe||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(a.flags|=4194308)):(typeof h.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=i,a.memoizedState=Z),h.props=i,h.state=Z,h.context=w,i=$):(typeof h.componentDidMount=="function"&&(a.flags|=4194308),i=!1)}else{h=a.stateNode,ld(e,a),w=a.memoizedProps,oe=ds(n,w),h.props=oe,de=a.pendingProps,Q=h.context,Z=n.contextType,$=ks,typeof Z=="object"&&Z!==null&&($=Ca(Z)),D=n.getDerivedStateFromProps,(Z=typeof D=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(w!==de||Q!==$)&&Xh(a,h,i,$),vr=!1,Q=a.memoizedState,h.state=Q,qo(a,i,h,d),jo();var J=a.memoizedState;w!==de||Q!==J||vr||e!==null&&e.dependencies!==null&&sl(e.dependencies)?(typeof D=="function"&&(Rd(a,n,D,i),J=a.memoizedState),(oe=vr||Gh(a,n,oe,i,Q,J,$)||e!==null&&e.dependencies!==null&&sl(e.dependencies))?(Z||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(i,J,$),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(i,J,$)),typeof h.componentDidUpdate=="function"&&(a.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof h.componentDidUpdate!="function"||w===e.memoizedProps&&Q===e.memoizedState||(a.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||w===e.memoizedProps&&Q===e.memoizedState||(a.flags|=1024),a.memoizedProps=i,a.memoizedState=J),h.props=i,h.state=J,h.context=$,i=oe):(typeof h.componentDidUpdate!="function"||w===e.memoizedProps&&Q===e.memoizedState||(a.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||w===e.memoizedProps&&Q===e.memoizedState||(a.flags|=1024),i=!1)}return h=i,Tl(e,a),i=(a.flags&128)!==0,h||i?(h=a.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:h.render(),a.flags|=1,e!==null&&i?(a.child=Ys(a,e.child,null,d),a.child=Ys(a,null,n,d)):va(e,a,n,d),a.memoizedState=h.state,e=a.child):e=tr(e,a,d),e}function cg(e,a,n,i){return Co(),a.flags|=256,va(e,a,n,i),a.child}var Pd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function kd(e){return{baseLanes:e,cachePool:Kf()}}function Od(e,a,n){return e=e!==null?e.childLanes&~n:0,a&&(e|=un),e}function dg(e,a,n){var i=a.pendingProps,d=!1,h=(a.flags&128)!==0,w;if((w=h)||(w=e!==null&&e.memoizedState===null?!1:(na.current&2)!==0),w&&(d=!0,a.flags&=-129),w=(a.flags&32)!==0,a.flags&=-33,e===null){if(ot){if(d?Sr(a):Tr(),ot){var D=Ut,$;if($=D){e:{for($=D,D=Pn;$.nodeType!==8;){if(!D){D=null;break e}if($=xn($.nextSibling),$===null){D=null;break e}}D=$}D!==null?(a.memoizedState={dehydrated:D,treeContext:as!==null?{id:Wn,overflow:Kn}:null,retryLane:536870912,hydrationErrors:null},$=Ka(18,null,null,0),$.stateNode=D,$.return=a,a.child=$,Pa=a,Ut=null,$=!0):$=!1}$||ss(a)}if(D=a.memoizedState,D!==null&&(D=D.dehydrated,D!==null))return bu(D)?a.lanes=32:a.lanes=536870912,null;er(a)}return D=i.children,i=i.fallback,d?(Tr(),d=a.mode,D=Al({mode:"hidden",children:D},d),i=ts(i,d,n,null),D.return=a,i.return=a,D.sibling=i,a.child=D,d=a.child,d.memoizedState=kd(n),d.childLanes=Od(e,w,n),a.memoizedState=Pd,i):(Sr(a),jd(a,D))}if($=e.memoizedState,$!==null&&(D=$.dehydrated,D!==null)){if(h)a.flags&256?(Sr(a),a.flags&=-257,a=qd(e,a,n)):a.memoizedState!==null?(Tr(),a.child=e.child,a.flags|=128,a=null):(Tr(),d=i.fallback,D=a.mode,i=Al({mode:"visible",children:i.children},D),d=ts(d,D,n,null),d.flags|=2,i.return=a,d.return=a,i.sibling=d,a.child=i,Ys(a,e.child,null,n),i=a.child,i.memoizedState=kd(n),i.childLanes=Od(e,w,n),a.memoizedState=Pd,a=d);else if(Sr(a),bu(D)){if(w=D.nextSibling&&D.nextSibling.dataset,w)var Z=w.dgst;w=Z,i=Error(o(419)),i.stack="",i.digest=w,Ro({value:i,source:null,stack:null}),a=qd(e,a,n)}else if(da||_o(e,a,n,!1),w=(n&e.childLanes)!==0,da||w){if(w=St,w!==null&&(i=n&-n,i=(i&42)!==0?1:Kt(i),i=(i&(w.suspendedLanes|n))!==0?0:i,i!==0&&i!==$.retryLane))throw $.retryLane=i,Ps(e,i),tn(w,e,i),tg;D.data==="$?"||tu(),a=qd(e,a,n)}else D.data==="$?"?(a.flags|=192,a.child=e.child,a=null):(e=$.treeContext,Ut=xn(D.nextSibling),Pa=a,ot=!0,rs=null,Pn=!1,e!==null&&(ln[cn++]=Wn,ln[cn++]=Kn,ln[cn++]=as,Wn=e.id,Kn=e.overflow,as=a),a=jd(a,i.children),a.flags|=4096);return a}return d?(Tr(),d=i.fallback,D=a.mode,$=e.child,Z=$.sibling,i=Xn($,{mode:"hidden",children:i.children}),i.subtreeFlags=$.subtreeFlags&65011712,Z!==null?d=Xn(Z,d):(d=ts(d,D,n,null),d.flags|=2),d.return=a,i.return=a,i.sibling=d,a.child=i,i=d,d=a.child,D=e.child.memoizedState,D===null?D=kd(n):($=D.cachePool,$!==null?(Z=aa._currentValue,$=$.parent!==Z?{parent:Z,pool:Z}:$):$=Kf(),D={baseLanes:D.baseLanes|n,cachePool:$}),d.memoizedState=D,d.childLanes=Od(e,w,n),a.memoizedState=Pd,i):(Sr(a),n=e.child,e=n.sibling,n=Xn(n,{mode:"visible",children:i.children}),n.return=a,n.sibling=null,e!==null&&(w=a.deletions,w===null?(a.deletions=[e],a.flags|=16):w.push(e)),a.child=n,a.memoizedState=null,n)}function jd(e,a){return a=Al({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function Al(e,a){return e=Ka(22,e,null,a),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function qd(e,a,n){return Ys(a,e.child,null,n),e=jd(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function ug(e,a,n){e.lanes|=a;var i=e.alternate;i!==null&&(i.lanes|=a),td(e.return,a,n)}function Md(e,a,n,i,d){var h=e.memoizedState;h===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:d}:(h.isBackwards=a,h.rendering=null,h.renderingStartTime=0,h.last=i,h.tail=n,h.tailMode=d)}function pg(e,a,n){var i=a.pendingProps,d=i.revealOrder,h=i.tail;if(va(e,a,i.children,n),i=na.current,(i&2)!==0)i=i&1|2,a.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ug(e,n,a);else if(e.tag===19)ug(e,n,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}switch(X(na,i),d){case"forwards":for(n=a.child,d=null;n!==null;)e=n.alternate,e!==null&&wl(e)===null&&(d=n),n=n.sibling;n=d,n===null?(d=a.child,a.child=null):(d=n.sibling,n.sibling=null),Md(a,!1,d,n,h);break;case"backwards":for(n=null,d=a.child,a.child=null;d!==null;){if(e=d.alternate,e!==null&&wl(e)===null){a.child=d;break}e=d.sibling,d.sibling=n,n=d,d=e}Md(a,!0,n,null,h);break;case"together":Md(a,!1,null,null,void 0);break;default:a.memoizedState=null}return a.child}function tr(e,a,n){if(e!==null&&(a.dependencies=e.dependencies),Rr|=a.lanes,(n&a.childLanes)===0)if(e!==null){if(_o(e,a,n,!1),(n&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(o(153));if(a.child!==null){for(e=a.child,n=Xn(e,e.pendingProps),a.child=n,n.return=a;e.sibling!==null;)e=e.sibling,n=n.sibling=Xn(e,e.pendingProps),n.return=a;n.sibling=null}return a.child}function $d(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&sl(e)))}function XE(e,a,n){switch(a.tag){case 3:Re(a,a.stateNode.containerInfo),br(a,aa,e.memoizedState.cache),Co();break;case 27:case 5:Me(a);break;case 4:Re(a,a.stateNode.containerInfo);break;case 10:br(a,a.type,a.memoizedProps.value);break;case 13:var i=a.memoizedState;if(i!==null)return i.dehydrated!==null?(Sr(a),a.flags|=128,null):(n&a.child.childLanes)!==0?dg(e,a,n):(Sr(a),e=tr(e,a,n),e!==null?e.sibling:null);Sr(a);break;case 19:var d=(e.flags&128)!==0;if(i=(n&a.childLanes)!==0,i||(_o(e,a,n,!1),i=(n&a.childLanes)!==0),d){if(i)return pg(e,a,n);a.flags|=128}if(d=a.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),X(na,na.current),i)break;return null;case 22:case 23:return a.lanes=0,sg(e,a,n);case 24:br(a,aa,e.memoizedState.cache)}return tr(e,a,n)}function fg(e,a,n){if(e!==null)if(e.memoizedProps!==a.pendingProps)da=!0;else{if(!$d(e,n)&&(a.flags&128)===0)return da=!1,XE(e,a,n);da=(e.flags&131072)!==0}else da=!1,ot&&(a.flags&1048576)!==0&&zf(a,rl,a.index);switch(a.lanes=0,a.tag){case 16:e:{e=a.pendingProps;var i=a.elementType,d=i._init;if(i=d(i._payload),a.type=i,typeof i=="function")Xc(i)?(e=ds(i,e),a.tag=1,a=lg(null,a,i,e,n)):(a.tag=0,a=Ld(null,a,i,e,n));else{if(i!=null){if(d=i.$$typeof,d===N){a.tag=11,a=ag(null,a,i,e,n);break e}else if(d===R){a.tag=14,a=ng(null,a,i,e,n);break e}}throw a=ve(i)||i,Error(o(306,a,""))}}return a;case 0:return Ld(e,a,a.type,a.pendingProps,n);case 1:return i=a.type,d=ds(i,a.pendingProps),lg(e,a,i,d,n);case 3:e:{if(Re(a,a.stateNode.containerInfo),e===null)throw Error(o(387));i=a.pendingProps;var h=a.memoizedState;d=h.element,ld(e,a),qo(a,i,null,n);var w=a.memoizedState;if(i=w.cache,br(a,aa,i),i!==h.cache&&ad(a,[aa],n,!0),jo(),i=w.element,h.isDehydrated)if(h={element:i,isDehydrated:!1,cache:w.cache},a.updateQueue.baseState=h,a.memoizedState=h,a.flags&256){a=cg(e,a,i,n);break e}else if(i!==d){d=sn(Error(o(424)),a),Ro(d),a=cg(e,a,i,n);break e}else for(e=a.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ut=xn(e.firstChild),Pa=a,ot=!0,rs=null,Pn=!0,n=Hh(a,null,i,n),a.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Co(),i===d){a=tr(e,a,n);break e}va(e,a,i,n)}a=a.child}return a;case 26:return Tl(e,a),e===null?(n=ym(a.type,null,a.pendingProps,null))?a.memoizedState=n:ot||(n=a.type,e=a.pendingProps,i=$l(Ee.current).createElement(n),i[yt]=a,i[Yt]=e,wa(i,n,e),_t(i),a.stateNode=i):a.memoizedState=ym(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return Me(a),e===null&&ot&&(i=a.stateNode=hm(a.type,a.pendingProps,Ee.current),Pa=a,Pn=!0,d=Ut,Pr(a.type)?(vu=d,Ut=xn(i.firstChild)):Ut=d),va(e,a,a.pendingProps.children,n),Tl(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&ot&&((d=i=Ut)&&(i=x0(i,a.type,a.pendingProps,Pn),i!==null?(a.stateNode=i,Pa=a,Ut=xn(i.firstChild),Pn=!1,d=!0):d=!1),d||ss(a)),Me(a),d=a.type,h=a.pendingProps,w=e!==null?e.memoizedProps:null,i=h.children,gu(d,h)?i=null:w!==null&&gu(d,w)&&(a.flags|=32),a.memoizedState!==null&&(d=hd(e,a,FE,null,null,n),si._currentValue=d),Tl(e,a),va(e,a,i,n),a.child;case 6:return e===null&&ot&&((e=n=Ut)&&(n=S0(n,a.pendingProps,Pn),n!==null?(a.stateNode=n,Pa=a,Ut=null,e=!0):e=!1),e||ss(a)),null;case 13:return dg(e,a,n);case 4:return Re(a,a.stateNode.containerInfo),i=a.pendingProps,e===null?a.child=Ys(a,null,i,n):va(e,a,i,n),a.child;case 11:return ag(e,a,a.type,a.pendingProps,n);case 7:return va(e,a,a.pendingProps,n),a.child;case 8:return va(e,a,a.pendingProps.children,n),a.child;case 12:return va(e,a,a.pendingProps.children,n),a.child;case 10:return i=a.pendingProps,br(a,a.type,i.value),va(e,a,i.children,n),a.child;case 9:return d=a.type._context,i=a.pendingProps.children,is(a),d=Ca(d),i=i(d),a.flags|=1,va(e,a,i,n),a.child;case 14:return ng(e,a,a.type,a.pendingProps,n);case 15:return rg(e,a,a.type,a.pendingProps,n);case 19:return pg(e,a,n);case 31:return i=a.pendingProps,n=a.mode,i={mode:i.mode,children:i.children},e===null?(n=Al(i,n),n.ref=a.ref,a.child=n,n.return=a,a=n):(n=Xn(e.child,i),n.ref=a.ref,a.child=n,n.return=a,a=n),a;case 22:return sg(e,a,n);case 24:return is(a),i=Ca(aa),e===null?(d=sd(),d===null&&(d=St,h=nd(),d.pooledCache=h,h.refCount++,h!==null&&(d.pooledCacheLanes|=n),d=h),a.memoizedState={parent:i,cache:d},id(a),br(a,aa,d)):((e.lanes&n)!==0&&(ld(e,a),qo(a,null,null,n),jo()),d=e.memoizedState,h=a.memoizedState,d.parent!==i?(d={parent:i,cache:i},a.memoizedState=d,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=d),br(a,aa,i)):(i=h.cache,br(a,aa,i),i!==d.cache&&ad(a,[aa],n,!0))),va(e,a,a.pendingProps.children,n),a.child;case 29:throw a.pendingProps}throw Error(o(156,a.tag))}function ar(e){e.flags|=4}function hg(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!xm(a)){if(a=dn.current,a!==null&&((Qe&4194048)===Qe?kn!==null:(Qe&62914560)!==Qe&&(Qe&536870912)===0||a!==kn))throw ko=od,Zf;e.flags|=8192}}function Dl(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?ia():536870912,e.lanes|=a,Xs|=a)}function Yo(e,a){if(!ot)switch(e.tailMode){case"hidden":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Pt(e){var a=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(a)for(var d=e.child;d!==null;)n|=d.lanes|d.childLanes,i|=d.subtreeFlags&65011712,i|=d.flags&65011712,d.return=e,d=d.sibling;else for(d=e.child;d!==null;)n|=d.lanes|d.childLanes,i|=d.subtreeFlags,i|=d.flags,d.return=e,d=d.sibling;return e.subtreeFlags|=i,e.childLanes=n,a}function WE(e,a,n){var i=a.pendingProps;switch(Qc(a),a.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pt(a),null;case 1:return Pt(a),null;case 3:return n=a.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),a.memoizedState.cache!==i&&(a.flags|=2048),Qn(aa),Tt(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(No(a)?ar(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Vf())),Pt(a),null;case 26:return n=a.memoizedState,e===null?(ar(a),n!==null?(Pt(a),hg(a,n)):(Pt(a),a.flags&=-16777217)):n?n!==e.memoizedState?(ar(a),Pt(a),hg(a,n)):(Pt(a),a.flags&=-16777217):(e.memoizedProps!==i&&ar(a),Pt(a),a.flags&=-16777217),null;case 27:mt(a),n=Ee.current;var d=a.type;if(e!==null&&a.stateNode!=null)e.memoizedProps!==i&&ar(a);else{if(!i){if(a.stateNode===null)throw Error(o(166));return Pt(a),null}e=ie.current,No(a)?Yf(a):(e=hm(d,i,n),a.stateNode=e,ar(a))}return Pt(a),null;case 5:if(mt(a),n=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==i&&ar(a);else{if(!i){if(a.stateNode===null)throw Error(o(166));return Pt(a),null}if(e=ie.current,No(a))Yf(a);else{switch(d=$l(Ee.current),e){case 1:e=d.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=d.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=d.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=d.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=d.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof i.is=="string"?d.createElement("select",{is:i.is}):d.createElement("select"),i.multiple?e.multiple=!0:i.size&&(e.size=i.size);break;default:e=typeof i.is=="string"?d.createElement(n,{is:i.is}):d.createElement(n)}}e[yt]=a,e[Yt]=i;e:for(d=a.child;d!==null;){if(d.tag===5||d.tag===6)e.appendChild(d.stateNode);else if(d.tag!==4&&d.tag!==27&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===a)break e;for(;d.sibling===null;){if(d.return===null||d.return===a)break e;d=d.return}d.sibling.return=d.return,d=d.sibling}a.stateNode=e;e:switch(wa(e,n,i),n){case"button":case"input":case"select":case"textarea":e=!!i.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&ar(a)}}return Pt(a),a.flags&=-16777217,null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==i&&ar(a);else{if(typeof i!="string"&&a.stateNode===null)throw Error(o(166));if(e=Ee.current,No(a)){if(e=a.stateNode,n=a.memoizedProps,i=null,d=Pa,d!==null)switch(d.tag){case 27:case 5:i=d.memoizedProps}e[yt]=a,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||im(e.nodeValue,n)),e||ss(a)}else e=$l(e).createTextNode(i),e[yt]=a,a.stateNode=e}return Pt(a),null;case 13:if(i=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(d=No(a),i!==null&&i.dehydrated!==null){if(e===null){if(!d)throw Error(o(318));if(d=a.memoizedState,d=d!==null?d.dehydrated:null,!d)throw Error(o(317));d[yt]=a}else Co(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Pt(a),d=!1}else d=Vf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=d),d=!0;if(!d)return a.flags&256?(er(a),a):(er(a),null)}if(er(a),(a.flags&128)!==0)return a.lanes=n,a;if(n=i!==null,e=e!==null&&e.memoizedState!==null,n){i=a.child,d=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(d=i.alternate.memoizedState.cachePool.pool);var h=null;i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(h=i.memoizedState.cachePool.pool),h!==d&&(i.flags|=2048)}return n!==e&&n&&(a.child.flags|=8192),Dl(a,a.updateQueue),Pt(a),null;case 4:return Tt(),e===null&&du(a.stateNode.containerInfo),Pt(a),null;case 10:return Qn(a.type),Pt(a),null;case 19:if(z(na),d=a.memoizedState,d===null)return Pt(a),null;if(i=(a.flags&128)!==0,h=d.rendering,h===null)if(i)Yo(d,!1);else{if(Bt!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(h=wl(e),h!==null){for(a.flags|=128,Yo(d,!1),e=h.updateQueue,a.updateQueue=e,Dl(a,e),a.subtreeFlags=0,e=n,n=a.child;n!==null;)Bf(n,e),n=n.sibling;return X(na,na.current&1|2),a.child}e=e.sibling}d.tail!==null&&fe()>Rl&&(a.flags|=128,i=!0,Yo(d,!1),a.lanes=4194304)}else{if(!i)if(e=wl(h),e!==null){if(a.flags|=128,i=!0,e=e.updateQueue,a.updateQueue=e,Dl(a,e),Yo(d,!0),d.tail===null&&d.tailMode==="hidden"&&!h.alternate&&!ot)return Pt(a),null}else 2*fe()-d.renderingStartTime>Rl&&n!==536870912&&(a.flags|=128,i=!0,Yo(d,!1),a.lanes=4194304);d.isBackwards?(h.sibling=a.child,a.child=h):(e=d.last,e!==null?e.sibling=h:a.child=h,d.last=h)}return d.tail!==null?(a=d.tail,d.rendering=a,d.tail=a.sibling,d.renderingStartTime=fe(),a.sibling=null,e=na.current,X(na,i?e&1|2:e&1),a):(Pt(a),null);case 22:case 23:return er(a),pd(),i=a.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(a.flags|=8192):i&&(a.flags|=8192),i?(n&536870912)!==0&&(a.flags&128)===0&&(Pt(a),a.subtreeFlags&6&&(a.flags|=8192)):Pt(a),n=a.updateQueue,n!==null&&Dl(a,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==n&&(a.flags|=2048),e!==null&&z(ls),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),a.memoizedState.cache!==n&&(a.flags|=2048),Qn(aa),Pt(a),null;case 25:return null;case 30:return null}throw Error(o(156,a.tag))}function KE(e,a){switch(Qc(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return Qn(aa),Tt(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return mt(a),null;case 13:if(er(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(o(340));Co()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return z(na),null;case 4:return Tt(),null;case 10:return Qn(a.type),null;case 22:case 23:return er(a),pd(),e!==null&&z(ls),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return Qn(aa),null;case 25:return null;default:return null}}function gg(e,a){switch(Qc(a),a.tag){case 3:Qn(aa),Tt();break;case 26:case 27:case 5:mt(a);break;case 4:Tt();break;case 13:er(a);break;case 19:z(na);break;case 10:Qn(a.type);break;case 22:case 23:er(a),pd(),e!==null&&z(ls);break;case 24:Qn(aa)}}function Ho(e,a){try{var n=a.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var d=i.next;n=d;do{if((n.tag&e)===e){i=void 0;var h=n.create,w=n.inst;i=h(),w.destroy=i}n=n.next}while(n!==d)}}catch(D){vt(a,a.return,D)}}function Ar(e,a,n){try{var i=a.updateQueue,d=i!==null?i.lastEffect:null;if(d!==null){var h=d.next;i=h;do{if((i.tag&e)===e){var w=i.inst,D=w.destroy;if(D!==void 0){w.destroy=void 0,d=a;var $=n,Z=D;try{Z()}catch(oe){vt(d,$,oe)}}}i=i.next}while(i!==h)}}catch(oe){vt(a,a.return,oe)}}function mg(e){var a=e.updateQueue;if(a!==null){var n=e.stateNode;try{nh(a,n)}catch(i){vt(e,e.return,i)}}}function yg(e,a,n){n.props=ds(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){vt(e,a,i)}}function Vo(e,a){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(d){vt(e,a,d)}}function On(e,a){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(d){vt(e,a,d)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(d){vt(e,a,d)}else n.current=null}function bg(e){var a=e.type,n=e.memoizedProps,i=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(d){vt(e,e.return,d)}}function Fd(e,a,n){try{var i=e.stateNode;y0(i,e.type,n,a),i[Yt]=a}catch(d){vt(e,e.return,d)}}function vg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Pr(e.type)||e.tag===4}function Ud(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||vg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Pr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Bd(e,a,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,a?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,a):(a=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,a.appendChild(e),n=n._reactRootContainer,n!=null||a.onclick!==null||(a.onclick=Ml));else if(i!==4&&(i===27&&Pr(e.type)&&(n=e.stateNode,a=null),e=e.child,e!==null))for(Bd(e,a,n),e=e.sibling;e!==null;)Bd(e,a,n),e=e.sibling}function Nl(e,a,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,a?n.insertBefore(e,a):n.appendChild(e);else if(i!==4&&(i===27&&Pr(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Nl(e,a,n),e=e.sibling;e!==null;)Nl(e,a,n),e=e.sibling}function Eg(e){var a=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,d=a.attributes;d.length;)a.removeAttributeNode(d[0]);wa(a,i,n),a[yt]=e,a[Yt]=n}catch(h){vt(e,e.return,h)}}var nr=!1,Vt=!1,zd=!1,wg=typeof WeakSet=="function"?WeakSet:Set,ua=null;function ZE(e,a){if(e=e.containerInfo,fu=Hl,e=Lf(e),Uc(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var d=i.anchorOffset,h=i.focusNode;i=i.focusOffset;try{n.nodeType,h.nodeType}catch{n=null;break e}var w=0,D=-1,$=-1,Z=0,oe=0,de=e,Q=null;t:for(;;){for(var J;de!==n||d!==0&&de.nodeType!==3||(D=w+d),de!==h||i!==0&&de.nodeType!==3||($=w+i),de.nodeType===3&&(w+=de.nodeValue.length),(J=de.firstChild)!==null;)Q=de,de=J;for(;;){if(de===e)break t;if(Q===n&&++Z===d&&(D=w),Q===h&&++oe===i&&($=w),(J=de.nextSibling)!==null)break;de=Q,Q=de.parentNode}de=J}n=D===-1||$===-1?null:{start:D,end:$}}else n=null}n=n||{start:0,end:0}}else n=null;for(hu={focusedElem:e,selectionRange:n},Hl=!1,ua=a;ua!==null;)if(a=ua,e=a.child,(a.subtreeFlags&1024)!==0&&e!==null)e.return=a,ua=e;else for(;ua!==null;){switch(a=ua,h=a.alternate,e=a.flags,a.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&h!==null){e=void 0,n=a,d=h.memoizedProps,h=h.memoizedState,i=n.stateNode;try{var Oe=ds(n.type,d,n.elementType===n.type);e=i.getSnapshotBeforeUpdate(Oe,h),i.__reactInternalSnapshotBeforeUpdate=e}catch(_e){vt(n,n.return,_e)}}break;case 3:if((e&1024)!==0){if(e=a.stateNode.containerInfo,n=e.nodeType,n===9)yu(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":yu(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(o(163))}if(e=a.sibling,e!==null){e.return=a.return,ua=e;break}ua=a.return}}function xg(e,a,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Dr(e,n),i&4&&Ho(5,n);break;case 1:if(Dr(e,n),i&4)if(e=n.stateNode,a===null)try{e.componentDidMount()}catch(w){vt(n,n.return,w)}else{var d=ds(n.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(d,a,e.__reactInternalSnapshotBeforeUpdate)}catch(w){vt(n,n.return,w)}}i&64&&mg(n),i&512&&Vo(n,n.return);break;case 3:if(Dr(e,n),i&64&&(e=n.updateQueue,e!==null)){if(a=null,n.child!==null)switch(n.child.tag){case 27:case 5:a=n.child.stateNode;break;case 1:a=n.child.stateNode}try{nh(e,a)}catch(w){vt(n,n.return,w)}}break;case 27:a===null&&i&4&&Eg(n);case 26:case 5:Dr(e,n),a===null&&i&4&&bg(n),i&512&&Vo(n,n.return);break;case 12:Dr(e,n);break;case 13:Dr(e,n),i&4&&Ag(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=o0.bind(null,n),T0(e,n))));break;case 22:if(i=n.memoizedState!==null||nr,!i){a=a!==null&&a.memoizedState!==null||Vt,d=nr;var h=Vt;nr=i,(Vt=a)&&!h?Nr(e,n,(n.subtreeFlags&8772)!==0):Dr(e,n),nr=d,Vt=h}break;case 30:break;default:Dr(e,n)}}function Sg(e){var a=e.alternate;a!==null&&(e.alternate=null,Sg(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&Wr(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Nt=null,Ua=!1;function rr(e,a,n){for(n=n.child;n!==null;)Tg(e,a,n),n=n.sibling}function Tg(e,a,n){if(Se&&typeof Se.onCommitFiberUnmount=="function")try{Se.onCommitFiberUnmount(it,n)}catch{}switch(n.tag){case 26:Vt||On(n,a),rr(e,a,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Vt||On(n,a);var i=Nt,d=Ua;Pr(n.type)&&(Nt=n.stateNode,Ua=!1),rr(e,a,n),ti(n.stateNode),Nt=i,Ua=d;break;case 5:Vt||On(n,a);case 6:if(i=Nt,d=Ua,Nt=null,rr(e,a,n),Nt=i,Ua=d,Nt!==null)if(Ua)try{(Nt.nodeType===9?Nt.body:Nt.nodeName==="HTML"?Nt.ownerDocument.body:Nt).removeChild(n.stateNode)}catch(h){vt(n,a,h)}else try{Nt.removeChild(n.stateNode)}catch(h){vt(n,a,h)}break;case 18:Nt!==null&&(Ua?(e=Nt,pm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),ci(e)):pm(Nt,n.stateNode));break;case 4:i=Nt,d=Ua,Nt=n.stateNode.containerInfo,Ua=!0,rr(e,a,n),Nt=i,Ua=d;break;case 0:case 11:case 14:case 15:Vt||Ar(2,n,a),Vt||Ar(4,n,a),rr(e,a,n);break;case 1:Vt||(On(n,a),i=n.stateNode,typeof i.componentWillUnmount=="function"&&yg(n,a,i)),rr(e,a,n);break;case 21:rr(e,a,n);break;case 22:Vt=(i=Vt)||n.memoizedState!==null,rr(e,a,n),Vt=i;break;default:rr(e,a,n)}}function Ag(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ci(e)}catch(n){vt(a,a.return,n)}}function QE(e){switch(e.tag){case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new wg),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new wg),a;default:throw Error(o(435,e.tag))}}function Yd(e,a){var n=QE(e);a.forEach(function(i){var d=i0.bind(null,e,i);n.has(i)||(n.add(i),i.then(d,d))})}function Za(e,a){var n=a.deletions;if(n!==null)for(var i=0;i<n.length;i++){var d=n[i],h=e,w=a,D=w;e:for(;D!==null;){switch(D.tag){case 27:if(Pr(D.type)){Nt=D.stateNode,Ua=!1;break e}break;case 5:Nt=D.stateNode,Ua=!1;break e;case 3:case 4:Nt=D.stateNode.containerInfo,Ua=!0;break e}D=D.return}if(Nt===null)throw Error(o(160));Tg(h,w,d),Nt=null,Ua=!1,h=d.alternate,h!==null&&(h.return=null),d.return=null}if(a.subtreeFlags&13878)for(a=a.child;a!==null;)Dg(a,e),a=a.sibling}var wn=null;function Dg(e,a){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Za(a,e),Qa(e),i&4&&(Ar(3,e,e.return),Ho(3,e),Ar(5,e,e.return));break;case 1:Za(a,e),Qa(e),i&512&&(Vt||n===null||On(n,n.return)),i&64&&nr&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var d=wn;if(Za(a,e),Qa(e),i&512&&(Vt||n===null||On(n,n.return)),i&4){var h=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){e:{i=e.type,n=e.memoizedProps,d=d.ownerDocument||d;t:switch(i){case"title":h=d.getElementsByTagName("title")[0],(!h||h[_n]||h[yt]||h.namespaceURI==="http://www.w3.org/2000/svg"||h.hasAttribute("itemprop"))&&(h=d.createElement(i),d.head.insertBefore(h,d.querySelector("head > title"))),wa(h,i,n),h[yt]=e,_t(h),i=h;break e;case"link":var w=Em("link","href",d).get(i+(n.href||""));if(w){for(var D=0;D<w.length;D++)if(h=w[D],h.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&h.getAttribute("rel")===(n.rel==null?null:n.rel)&&h.getAttribute("title")===(n.title==null?null:n.title)&&h.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){w.splice(D,1);break t}}h=d.createElement(i),wa(h,i,n),d.head.appendChild(h);break;case"meta":if(w=Em("meta","content",d).get(i+(n.content||""))){for(D=0;D<w.length;D++)if(h=w[D],h.getAttribute("content")===(n.content==null?null:""+n.content)&&h.getAttribute("name")===(n.name==null?null:n.name)&&h.getAttribute("property")===(n.property==null?null:n.property)&&h.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&h.getAttribute("charset")===(n.charSet==null?null:n.charSet)){w.splice(D,1);break t}}h=d.createElement(i),wa(h,i,n),d.head.appendChild(h);break;default:throw Error(o(468,i))}h[yt]=e,_t(h),i=h}e.stateNode=i}else wm(d,e.type,e.stateNode);else e.stateNode=vm(d,i,e.memoizedProps);else h!==i?(h===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):h.count--,i===null?wm(d,e.type,e.stateNode):vm(d,i,e.memoizedProps)):i===null&&e.stateNode!==null&&Fd(e,e.memoizedProps,n.memoizedProps)}break;case 27:Za(a,e),Qa(e),i&512&&(Vt||n===null||On(n,n.return)),n!==null&&i&4&&Fd(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Za(a,e),Qa(e),i&512&&(Vt||n===null||On(n,n.return)),e.flags&32){d=e.stateNode;try{Ye(d,"")}catch(J){vt(e,e.return,J)}}i&4&&e.stateNode!=null&&(d=e.memoizedProps,Fd(e,d,n!==null?n.memoizedProps:d)),i&1024&&(zd=!0);break;case 6:if(Za(a,e),Qa(e),i&4){if(e.stateNode===null)throw Error(o(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(J){vt(e,e.return,J)}}break;case 3:if(Bl=null,d=wn,wn=Fl(a.containerInfo),Za(a,e),wn=d,Qa(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ci(a.containerInfo)}catch(J){vt(e,e.return,J)}zd&&(zd=!1,Ng(e));break;case 4:i=wn,wn=Fl(e.stateNode.containerInfo),Za(a,e),Qa(e),wn=i;break;case 12:Za(a,e),Qa(e);break;case 13:Za(a,e),Qa(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Kd=fe()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Yd(e,i)));break;case 22:d=e.memoizedState!==null;var $=n!==null&&n.memoizedState!==null,Z=nr,oe=Vt;if(nr=Z||d,Vt=oe||$,Za(a,e),Vt=oe,nr=Z,Qa(e),i&8192)e:for(a=e.stateNode,a._visibility=d?a._visibility&-2:a._visibility|1,d&&(n===null||$||nr||Vt||us(e)),n=null,a=e;;){if(a.tag===5||a.tag===26){if(n===null){$=n=a;try{if(h=$.stateNode,d)w=h.style,typeof w.setProperty=="function"?w.setProperty("display","none","important"):w.display="none";else{D=$.stateNode;var de=$.memoizedProps.style,Q=de!=null&&de.hasOwnProperty("display")?de.display:null;D.style.display=Q==null||typeof Q=="boolean"?"":(""+Q).trim()}}catch(J){vt($,$.return,J)}}}else if(a.tag===6){if(n===null){$=a;try{$.stateNode.nodeValue=d?"":$.memoizedProps}catch(J){vt($,$.return,J)}}}else if((a.tag!==22&&a.tag!==23||a.memoizedState===null||a===e)&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break e;for(;a.sibling===null;){if(a.return===null||a.return===e)break e;n===a&&(n=null),a=a.return}n===a&&(n=null),a.sibling.return=a.return,a=a.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Yd(e,n))));break;case 19:Za(a,e),Qa(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Yd(e,i)));break;case 30:break;case 21:break;default:Za(a,e),Qa(e)}}function Qa(e){var a=e.flags;if(a&2){try{for(var n,i=e.return;i!==null;){if(vg(i)){n=i;break}i=i.return}if(n==null)throw Error(o(160));switch(n.tag){case 27:var d=n.stateNode,h=Ud(e);Nl(e,h,d);break;case 5:var w=n.stateNode;n.flags&32&&(Ye(w,""),n.flags&=-33);var D=Ud(e);Nl(e,D,w);break;case 3:case 4:var $=n.stateNode.containerInfo,Z=Ud(e);Bd(e,Z,$);break;default:throw Error(o(161))}}catch(oe){vt(e,e.return,oe)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function Ng(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;Ng(a),a.tag===5&&a.flags&1024&&a.stateNode.reset(),e=e.sibling}}function Dr(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)xg(e,a.alternate,a),a=a.sibling}function us(e){for(e=e.child;e!==null;){var a=e;switch(a.tag){case 0:case 11:case 14:case 15:Ar(4,a,a.return),us(a);break;case 1:On(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&yg(a,a.return,n),us(a);break;case 27:ti(a.stateNode);case 26:case 5:On(a,a.return),us(a);break;case 22:a.memoizedState===null&&us(a);break;case 30:us(a);break;default:us(a)}e=e.sibling}}function Nr(e,a,n){for(n=n&&(a.subtreeFlags&8772)!==0,a=a.child;a!==null;){var i=a.alternate,d=e,h=a,w=h.flags;switch(h.tag){case 0:case 11:case 15:Nr(d,h,n),Ho(4,h);break;case 1:if(Nr(d,h,n),i=h,d=i.stateNode,typeof d.componentDidMount=="function")try{d.componentDidMount()}catch(Z){vt(i,i.return,Z)}if(i=h,d=i.updateQueue,d!==null){var D=i.stateNode;try{var $=d.shared.hiddenCallbacks;if($!==null)for(d.shared.hiddenCallbacks=null,d=0;d<$.length;d++)ah($[d],D)}catch(Z){vt(i,i.return,Z)}}n&&w&64&&mg(h),Vo(h,h.return);break;case 27:Eg(h);case 26:case 5:Nr(d,h,n),n&&i===null&&w&4&&bg(h),Vo(h,h.return);break;case 12:Nr(d,h,n);break;case 13:Nr(d,h,n),n&&w&4&&Ag(d,h);break;case 22:h.memoizedState===null&&Nr(d,h,n),Vo(h,h.return);break;case 30:break;default:Nr(d,h,n)}a=a.sibling}}function Hd(e,a){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Io(n))}function Vd(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Io(e))}function jn(e,a,n,i){if(a.subtreeFlags&10256)for(a=a.child;a!==null;)Cg(e,a,n,i),a=a.sibling}function Cg(e,a,n,i){var d=a.flags;switch(a.tag){case 0:case 11:case 15:jn(e,a,n,i),d&2048&&Ho(9,a);break;case 1:jn(e,a,n,i);break;case 3:jn(e,a,n,i),d&2048&&(e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Io(e)));break;case 12:if(d&2048){jn(e,a,n,i),e=a.stateNode;try{var h=a.memoizedProps,w=h.id,D=h.onPostCommit;typeof D=="function"&&D(w,a.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch($){vt(a,a.return,$)}}else jn(e,a,n,i);break;case 13:jn(e,a,n,i);break;case 23:break;case 22:h=a.stateNode,w=a.alternate,a.memoizedState!==null?h._visibility&2?jn(e,a,n,i):Go(e,a):h._visibility&2?jn(e,a,n,i):(h._visibility|=2,Hs(e,a,n,i,(a.subtreeFlags&10256)!==0)),d&2048&&Hd(w,a);break;case 24:jn(e,a,n,i),d&2048&&Vd(a.alternate,a);break;default:jn(e,a,n,i)}}function Hs(e,a,n,i,d){for(d=d&&(a.subtreeFlags&10256)!==0,a=a.child;a!==null;){var h=e,w=a,D=n,$=i,Z=w.flags;switch(w.tag){case 0:case 11:case 15:Hs(h,w,D,$,d),Ho(8,w);break;case 23:break;case 22:var oe=w.stateNode;w.memoizedState!==null?oe._visibility&2?Hs(h,w,D,$,d):Go(h,w):(oe._visibility|=2,Hs(h,w,D,$,d)),d&&Z&2048&&Hd(w.alternate,w);break;case 24:Hs(h,w,D,$,d),d&&Z&2048&&Vd(w.alternate,w);break;default:Hs(h,w,D,$,d)}a=a.sibling}}function Go(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var n=e,i=a,d=i.flags;switch(i.tag){case 22:Go(n,i),d&2048&&Hd(i.alternate,i);break;case 24:Go(n,i),d&2048&&Vd(i.alternate,i);break;default:Go(n,i)}a=a.sibling}}var Xo=8192;function Vs(e){if(e.subtreeFlags&Xo)for(e=e.child;e!==null;)Rg(e),e=e.sibling}function Rg(e){switch(e.tag){case 26:Vs(e),e.flags&Xo&&e.memoizedState!==null&&q0(wn,e.memoizedState,e.memoizedProps);break;case 5:Vs(e);break;case 3:case 4:var a=wn;wn=Fl(e.stateNode.containerInfo),Vs(e),wn=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Xo,Xo=16777216,Vs(e),Xo=a):Vs(e));break;default:Vs(e)}}function _g(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function Wo(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];ua=i,Lg(i,e)}_g(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ig(e),e=e.sibling}function Ig(e){switch(e.tag){case 0:case 11:case 15:Wo(e),e.flags&2048&&Ar(9,e,e.return);break;case 3:Wo(e);break;case 12:Wo(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,Cl(e)):Wo(e);break;default:Wo(e)}}function Cl(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];ua=i,Lg(i,e)}_g(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:Ar(8,a,a.return),Cl(a);break;case 22:n=a.stateNode,n._visibility&2&&(n._visibility&=-3,Cl(a));break;default:Cl(a)}e=e.sibling}}function Lg(e,a){for(;ua!==null;){var n=ua;switch(n.tag){case 0:case 11:case 15:Ar(8,n,a);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Io(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,ua=i;else e:for(n=e;ua!==null;){i=ua;var d=i.sibling,h=i.return;if(Sg(i),i===n){ua=null;break e}if(d!==null){d.return=h,ua=d;break e}ua=h}}}var JE={getCacheForType:function(e){var a=Ca(aa),n=a.data.get(e);return n===void 0&&(n=e(),a.data.set(e,n)),n}},e0=typeof WeakMap=="function"?WeakMap:Map,ct=0,St=null,Ge=null,Qe=0,dt=0,Ja=null,Cr=!1,Gs=!1,Gd=!1,sr=0,Bt=0,Rr=0,ps=0,Xd=0,un=0,Xs=0,Ko=null,Ba=null,Wd=!1,Kd=0,Rl=1/0,_l=null,_r=null,Ea=0,Ir=null,Ws=null,Ks=0,Zd=0,Qd=null,Pg=null,Zo=0,Jd=null;function en(){if((ct&2)!==0&&Qe!==0)return Qe&-Qe;if(k.T!==null){var e=qs;return e!==0?e:ou()}return ya()}function kg(){un===0&&(un=(Qe&536870912)===0||ot?Ze():536870912);var e=dn.current;return e!==null&&(e.flags|=32),un}function tn(e,a,n){(e===St&&(dt===2||dt===9)||e.cancelPendingCommit!==null)&&(Zs(e,0),Lr(e,Qe,un,!1)),qa(e,n),((ct&2)===0||e!==St)&&(e===St&&((ct&2)===0&&(ps|=n),Bt===4&&Lr(e,Qe,un,!1)),qn(e))}function Og(e,a,n){if((ct&6)!==0)throw Error(o(327));var i=!n&&(a&124)===0&&(a&e.expiredLanes)===0||ga(e,a),d=i?n0(e,a):au(e,a,!0),h=i;do{if(d===0){Gs&&!i&&Lr(e,a,0,!1);break}else{if(n=e.current.alternate,h&&!t0(n)){d=au(e,a,!1),h=!1;continue}if(d===2){if(h=a,e.errorRecoveryDisabledLanes&h)var w=0;else w=e.pendingLanes&-536870913,w=w!==0?w:w&536870912?536870912:0;if(w!==0){a=w;e:{var D=e;d=Ko;var $=D.current.memoizedState.isDehydrated;if($&&(Zs(D,w).flags|=256),w=au(D,w,!1),w!==2){if(Gd&&!$){D.errorRecoveryDisabledLanes|=h,ps|=h,d=4;break e}h=Ba,Ba=d,h!==null&&(Ba===null?Ba=h:Ba.push.apply(Ba,h))}d=w}if(h=!1,d!==2)continue}}if(d===1){Zs(e,0),Lr(e,a,0,!0);break}e:{switch(i=e,h=d,h){case 0:case 1:throw Error(o(345));case 4:if((a&4194048)!==a)break;case 6:Lr(i,a,un,!Cr);break e;case 2:Ba=null;break;case 3:case 5:break;default:throw Error(o(329))}if((a&62914560)===a&&(d=Kd+300-fe(),10<d)){if(Lr(i,a,un,!Cr),jt(i,0,!0)!==0)break e;i.timeoutHandle=dm(jg.bind(null,i,n,Ba,_l,Wd,a,un,ps,Xs,Cr,h,2,-0,0),d);break e}jg(i,n,Ba,_l,Wd,a,un,ps,Xs,Cr,h,0,-0,0)}}break}while(!0);qn(e)}function jg(e,a,n,i,d,h,w,D,$,Z,oe,de,Q,J){if(e.timeoutHandle=-1,de=a.subtreeFlags,(de&8192||(de&16785408)===16785408)&&(ri={stylesheets:null,count:0,unsuspend:j0},Rg(a),de=M0(),de!==null)){e.cancelPendingCommit=de(zg.bind(null,e,a,h,n,i,d,w,D,$,oe,1,Q,J)),Lr(e,h,w,!Z);return}zg(e,a,h,n,i,d,w,D,$)}function t0(e){for(var a=e;;){var n=a.tag;if((n===0||n===11||n===15)&&a.flags&16384&&(n=a.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var d=n[i],h=d.getSnapshot;d=d.value;try{if(!Wa(h(),d))return!1}catch{return!1}}if(n=a.child,a.subtreeFlags&16384&&n!==null)n.return=a,a=n;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function Lr(e,a,n,i){a&=~Xd,a&=~ps,e.suspendedLanes|=a,e.pingedLanes&=~a,i&&(e.warmLanes|=a),i=e.expirationTimes;for(var d=a;0<d;){var h=31-st(d),w=1<<h;i[h]=-1,d&=~w}n!==0&&Ha(e,n,a)}function Il(){return(ct&6)===0?(Qo(0),!1):!0}function eu(){if(Ge!==null){if(dt===0)var e=Ge.return;else e=Ge,Zn=os=null,yd(e),zs=null,Bo=0,e=Ge;for(;e!==null;)gg(e.alternate,e),e=e.return;Ge=null}}function Zs(e,a){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,v0(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),eu(),St=e,Ge=n=Xn(e.current,null),Qe=a,dt=0,Ja=null,Cr=!1,Gs=ga(e,a),Gd=!1,Xs=un=Xd=ps=Rr=Bt=0,Ba=Ko=null,Wd=!1,(a&8)!==0&&(a|=a&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=a;0<i;){var d=31-st(i),h=1<<d;a|=e[d],i&=~h}return sr=a,Ji(),n}function qg(e,a){Ue=null,k.H=bl,a===Po||a===ll?(a=eh(),dt=3):a===Zf?(a=eh(),dt=4):dt=a===tg?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,Ja=a,Ge===null&&(Bt=1,Sl(e,sn(a,e.current)))}function Mg(){var e=k.H;return k.H=bl,e===null?bl:e}function $g(){var e=k.A;return k.A=JE,e}function tu(){Bt=4,Cr||(Qe&4194048)!==Qe&&dn.current!==null||(Gs=!0),(Rr&134217727)===0&&(ps&134217727)===0||St===null||Lr(St,Qe,un,!1)}function au(e,a,n){var i=ct;ct|=2;var d=Mg(),h=$g();(St!==e||Qe!==a)&&(_l=null,Zs(e,a)),a=!1;var w=Bt;e:do try{if(dt!==0&&Ge!==null){var D=Ge,$=Ja;switch(dt){case 8:eu(),w=6;break e;case 3:case 2:case 9:case 6:dn.current===null&&(a=!0);var Z=dt;if(dt=0,Ja=null,Qs(e,D,$,Z),n&&Gs){w=0;break e}break;default:Z=dt,dt=0,Ja=null,Qs(e,D,$,Z)}}a0(),w=Bt;break}catch(oe){qg(e,oe)}while(!0);return a&&e.shellSuspendCounter++,Zn=os=null,ct=i,k.H=d,k.A=h,Ge===null&&(St=null,Qe=0,Ji()),w}function a0(){for(;Ge!==null;)Fg(Ge)}function n0(e,a){var n=ct;ct|=2;var i=Mg(),d=$g();St!==e||Qe!==a?(_l=null,Rl=fe()+500,Zs(e,a)):Gs=ga(e,a);e:do try{if(dt!==0&&Ge!==null){a=Ge;var h=Ja;t:switch(dt){case 1:dt=0,Ja=null,Qs(e,a,h,1);break;case 2:case 9:if(Qf(h)){dt=0,Ja=null,Ug(a);break}a=function(){dt!==2&&dt!==9||St!==e||(dt=7),qn(e)},h.then(a,a);break e;case 3:dt=7;break e;case 4:dt=5;break e;case 7:Qf(h)?(dt=0,Ja=null,Ug(a)):(dt=0,Ja=null,Qs(e,a,h,7));break;case 5:var w=null;switch(Ge.tag){case 26:w=Ge.memoizedState;case 5:case 27:var D=Ge;if(!w||xm(w)){dt=0,Ja=null;var $=D.sibling;if($!==null)Ge=$;else{var Z=D.return;Z!==null?(Ge=Z,Ll(Z)):Ge=null}break t}}dt=0,Ja=null,Qs(e,a,h,5);break;case 6:dt=0,Ja=null,Qs(e,a,h,6);break;case 8:eu(),Bt=6;break e;default:throw Error(o(462))}}r0();break}catch(oe){qg(e,oe)}while(!0);return Zn=os=null,k.H=i,k.A=d,ct=n,Ge!==null?0:(St=null,Qe=0,Ji(),Bt)}function r0(){for(;Ge!==null&&!Y();)Fg(Ge)}function Fg(e){var a=fg(e.alternate,e,sr);e.memoizedProps=e.pendingProps,a===null?Ll(e):Ge=a}function Ug(e){var a=e,n=a.alternate;switch(a.tag){case 15:case 0:a=ig(n,a,a.pendingProps,a.type,void 0,Qe);break;case 11:a=ig(n,a,a.pendingProps,a.type.render,a.ref,Qe);break;case 5:yd(a);default:gg(n,a),a=Ge=Bf(a,sr),a=fg(n,a,sr)}e.memoizedProps=e.pendingProps,a===null?Ll(e):Ge=a}function Qs(e,a,n,i){Zn=os=null,yd(a),zs=null,Bo=0;var d=a.return;try{if(GE(e,d,a,n,Qe)){Bt=1,Sl(e,sn(n,e.current)),Ge=null;return}}catch(h){if(d!==null)throw Ge=d,h;Bt=1,Sl(e,sn(n,e.current)),Ge=null;return}a.flags&32768?(ot||i===1?e=!0:Gs||(Qe&536870912)!==0?e=!1:(Cr=e=!0,(i===2||i===9||i===3||i===6)&&(i=dn.current,i!==null&&i.tag===13&&(i.flags|=16384))),Bg(a,e)):Ll(a)}function Ll(e){var a=e;do{if((a.flags&32768)!==0){Bg(a,Cr);return}e=a.return;var n=WE(a.alternate,a,sr);if(n!==null){Ge=n;return}if(a=a.sibling,a!==null){Ge=a;return}Ge=a=e}while(a!==null);Bt===0&&(Bt=5)}function Bg(e,a){do{var n=KE(e.alternate,e);if(n!==null){n.flags&=32767,Ge=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!a&&(e=e.sibling,e!==null)){Ge=e;return}Ge=e=n}while(e!==null);Bt=6,Ge=null}function zg(e,a,n,i,d,h,w,D,$){e.cancelPendingCommit=null;do Pl();while(Ea!==0);if((ct&6)!==0)throw Error(o(327));if(a!==null){if(a===e.current)throw Error(o(177));if(h=a.lanes|a.childLanes,h|=Vc,Wt(e,n,h,w,D,$),e===St&&(Ge=St=null,Qe=0),Ws=a,Ir=e,Ks=n,Zd=h,Qd=d,Pg=i,(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,l0(be,function(){return Xg(),null})):(e.callbackNode=null,e.callbackPriority=0),i=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||i){i=k.T,k.T=null,d=G.p,G.p=2,w=ct,ct|=4;try{ZE(e,a,n)}finally{ct=w,G.p=d,k.T=i}}Ea=1,Yg(),Hg(),Vg()}}function Yg(){if(Ea===1){Ea=0;var e=Ir,a=Ws,n=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||n){n=k.T,k.T=null;var i=G.p;G.p=2;var d=ct;ct|=4;try{Dg(a,e);var h=hu,w=Lf(e.containerInfo),D=h.focusedElem,$=h.selectionRange;if(w!==D&&D&&D.ownerDocument&&If(D.ownerDocument.documentElement,D)){if($!==null&&Uc(D)){var Z=$.start,oe=$.end;if(oe===void 0&&(oe=Z),"selectionStart"in D)D.selectionStart=Z,D.selectionEnd=Math.min(oe,D.value.length);else{var de=D.ownerDocument||document,Q=de&&de.defaultView||window;if(Q.getSelection){var J=Q.getSelection(),Oe=D.textContent.length,_e=Math.min($.start,Oe),gt=$.end===void 0?_e:Math.min($.end,Oe);!J.extend&&_e>gt&&(w=gt,gt=_e,_e=w);var V=_f(D,_e),U=_f(D,gt);if(V&&U&&(J.rangeCount!==1||J.anchorNode!==V.node||J.anchorOffset!==V.offset||J.focusNode!==U.node||J.focusOffset!==U.offset)){var W=de.createRange();W.setStart(V.node,V.offset),J.removeAllRanges(),_e>gt?(J.addRange(W),J.extend(U.node,U.offset)):(W.setEnd(U.node,U.offset),J.addRange(W))}}}}for(de=[],J=D;J=J.parentNode;)J.nodeType===1&&de.push({element:J,left:J.scrollLeft,top:J.scrollTop});for(typeof D.focus=="function"&&D.focus(),D=0;D<de.length;D++){var le=de[D];le.element.scrollLeft=le.left,le.element.scrollTop=le.top}}Hl=!!fu,hu=fu=null}finally{ct=d,G.p=i,k.T=n}}e.current=a,Ea=2}}function Hg(){if(Ea===2){Ea=0;var e=Ir,a=Ws,n=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||n){n=k.T,k.T=null;var i=G.p;G.p=2;var d=ct;ct|=4;try{xg(e,a.alternate,a)}finally{ct=d,G.p=i,k.T=n}}Ea=3}}function Vg(){if(Ea===4||Ea===3){Ea=0,pe();var e=Ir,a=Ws,n=Ks,i=Pg;(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?Ea=5:(Ea=0,Ws=Ir=null,Gg(e,e.pendingLanes));var d=e.pendingLanes;if(d===0&&(_r=null),je(n),a=a.stateNode,Se&&typeof Se.onCommitFiberRoot=="function")try{Se.onCommitFiberRoot(it,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=k.T,d=G.p,G.p=2,k.T=null;try{for(var h=e.onRecoverableError,w=0;w<i.length;w++){var D=i[w];h(D.value,{componentStack:D.stack})}}finally{k.T=a,G.p=d}}(Ks&3)!==0&&Pl(),qn(e),d=e.pendingLanes,(n&4194090)!==0&&(d&42)!==0?e===Jd?Zo++:(Zo=0,Jd=e):Zo=0,Qo(0)}}function Gg(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,Io(a)))}function Pl(e){return Yg(),Hg(),Vg(),Xg()}function Xg(){if(Ea!==5)return!1;var e=Ir,a=Zd;Zd=0;var n=je(Ks),i=k.T,d=G.p;try{G.p=32>n?32:n,k.T=null,n=Qd,Qd=null;var h=Ir,w=Ks;if(Ea=0,Ws=Ir=null,Ks=0,(ct&6)!==0)throw Error(o(331));var D=ct;if(ct|=4,Ig(h.current),Cg(h,h.current,w,n),ct=D,Qo(0,!1),Se&&typeof Se.onPostCommitFiberRoot=="function")try{Se.onPostCommitFiberRoot(it,h)}catch{}return!0}finally{G.p=d,k.T=i,Gg(e,a)}}function Wg(e,a,n){a=sn(n,a),a=Id(e.stateNode,a,2),e=wr(e,a,2),e!==null&&(qa(e,2),qn(e))}function vt(e,a,n){if(e.tag===3)Wg(e,e,n);else for(;a!==null;){if(a.tag===3){Wg(a,e,n);break}else if(a.tag===1){var i=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(_r===null||!_r.has(i))){e=sn(n,e),n=Jh(2),i=wr(a,n,2),i!==null&&(eg(n,i,a,e),qa(i,2),qn(i));break}}a=a.return}}function nu(e,a,n){var i=e.pingCache;if(i===null){i=e.pingCache=new e0;var d=new Set;i.set(a,d)}else d=i.get(a),d===void 0&&(d=new Set,i.set(a,d));d.has(n)||(Gd=!0,d.add(n),e=s0.bind(null,e,a,n),a.then(e,e))}function s0(e,a,n){var i=e.pingCache;i!==null&&i.delete(a),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,St===e&&(Qe&n)===n&&(Bt===4||Bt===3&&(Qe&62914560)===Qe&&300>fe()-Kd?(ct&2)===0&&Zs(e,0):Xd|=n,Xs===Qe&&(Xs=0)),qn(e)}function Kg(e,a){a===0&&(a=ia()),e=Ps(e,a),e!==null&&(qa(e,a),qn(e))}function o0(e){var a=e.memoizedState,n=0;a!==null&&(n=a.retryLane),Kg(e,n)}function i0(e,a){var n=0;switch(e.tag){case 13:var i=e.stateNode,d=e.memoizedState;d!==null&&(n=d.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(o(314))}i!==null&&i.delete(a),Kg(e,n)}function l0(e,a){return kt(e,a)}var kl=null,Js=null,ru=!1,Ol=!1,su=!1,fs=0;function qn(e){e!==Js&&e.next===null&&(Js===null?kl=Js=e:Js=Js.next=e),Ol=!0,ru||(ru=!0,d0())}function Qo(e,a){if(!su&&Ol){su=!0;do for(var n=!1,i=kl;i!==null;){if(e!==0){var d=i.pendingLanes;if(d===0)var h=0;else{var w=i.suspendedLanes,D=i.pingedLanes;h=(1<<31-st(42|e)+1)-1,h&=d&~(w&~D),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(n=!0,em(i,h))}else h=Qe,h=jt(i,i===St?h:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(h&3)===0||ga(i,h)||(n=!0,em(i,h));i=i.next}while(n);su=!1}}function c0(){Zg()}function Zg(){Ol=ru=!1;var e=0;fs!==0&&(b0()&&(e=fs),fs=0);for(var a=fe(),n=null,i=kl;i!==null;){var d=i.next,h=Qg(i,a);h===0?(i.next=null,n===null?kl=d:n.next=d,d===null&&(Js=n)):(n=i,(e!==0||(h&3)!==0)&&(Ol=!0)),i=d}Qo(e)}function Qg(e,a){for(var n=e.suspendedLanes,i=e.pingedLanes,d=e.expirationTimes,h=e.pendingLanes&-62914561;0<h;){var w=31-st(h),D=1<<w,$=d[w];$===-1?((D&n)===0||(D&i)!==0)&&(d[w]=Ya(D,a)):$<=a&&(e.expiredLanes|=D),h&=~D}if(a=St,n=Qe,n=jt(e,e===a?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===a&&(dt===2||dt===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Et(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||ga(e,n)){if(a=n&-n,a===e.callbackPriority)return a;switch(i!==null&&Et(i),je(n)){case 2:case 8:n=Ne;break;case 32:n=be;break;case 268435456:n=Je;break;default:n=be}return i=Jg.bind(null,e),n=kt(n,i),e.callbackPriority=a,e.callbackNode=n,a}return i!==null&&i!==null&&Et(i),e.callbackPriority=2,e.callbackNode=null,2}function Jg(e,a){if(Ea!==0&&Ea!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Pl()&&e.callbackNode!==n)return null;var i=Qe;return i=jt(e,e===St?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(Og(e,i,a),Qg(e,fe()),e.callbackNode!=null&&e.callbackNode===n?Jg.bind(null,e):null)}function em(e,a){if(Pl())return null;Og(e,a,!0)}function d0(){E0(function(){(ct&6)!==0?kt(he,c0):Zg()})}function ou(){return fs===0&&(fs=Ze()),fs}function tm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ba(""+e)}function am(e,a){var n=a.ownerDocument.createElement("input");return n.name=a.name,n.value=a.value,e.id&&n.setAttribute("form",e.id),a.parentNode.insertBefore(n,a),e=new FormData(e),n.parentNode.removeChild(n),e}function u0(e,a,n,i,d){if(a==="submit"&&n&&n.stateNode===d){var h=tm((d[Yt]||null).action),w=i.submitter;w&&(a=(a=w[Yt]||null)?tm(a.formAction):w.getAttribute("formAction"),a!==null&&(h=a,w=null));var D=new Ki("action","action",null,i,d);e.push({event:D,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(fs!==0){var $=w?am(d,w):new FormData(d);Dd(n,{pending:!0,data:$,method:d.method,action:h},null,$)}}else typeof h=="function"&&(D.preventDefault(),$=w?am(d,w):new FormData(d),Dd(n,{pending:!0,data:$,method:d.method,action:h},h,$))},currentTarget:d}]})}}for(var iu=0;iu<Hc.length;iu++){var lu=Hc[iu],p0=lu.toLowerCase(),f0=lu[0].toUpperCase()+lu.slice(1);En(p0,"on"+f0)}En(Of,"onAnimationEnd"),En(jf,"onAnimationIteration"),En(qf,"onAnimationStart"),En("dblclick","onDoubleClick"),En("focusin","onFocus"),En("focusout","onBlur"),En(_E,"onTransitionRun"),En(IE,"onTransitionStart"),En(LE,"onTransitionCancel"),En(Mf,"onTransitionEnd"),Va("onMouseEnter",["mouseout","mouseover"]),Va("onMouseLeave",["mouseout","mouseover"]),Va("onPointerEnter",["pointerout","pointerover"]),Va("onPointerLeave",["pointerout","pointerover"]),$t("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),$t("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),$t("onBeforeInput",["compositionend","keypress","textInput","paste"]),$t("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),$t("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),$t("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),h0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Jo));function nm(e,a){a=(a&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],d=i.event;i=i.listeners;e:{var h=void 0;if(a)for(var w=i.length-1;0<=w;w--){var D=i[w],$=D.instance,Z=D.currentTarget;if(D=D.listener,$!==h&&d.isPropagationStopped())break e;h=D,d.currentTarget=Z;try{h(d)}catch(oe){xl(oe)}d.currentTarget=null,h=$}else for(w=0;w<i.length;w++){if(D=i[w],$=D.instance,Z=D.currentTarget,D=D.listener,$!==h&&d.isPropagationStopped())break e;h=D,d.currentTarget=Z;try{h(d)}catch(oe){xl(oe)}d.currentTarget=null,h=$}}}}function Xe(e,a){var n=a[Mt];n===void 0&&(n=a[Mt]=new Set);var i=e+"__bubble";n.has(i)||(rm(a,e,2,!1),n.add(i))}function cu(e,a,n){var i=0;a&&(i|=4),rm(n,e,i,a)}var jl="_reactListening"+Math.random().toString(36).slice(2);function du(e){if(!e[jl]){e[jl]=!0,Ds.forEach(function(n){n!=="selectionchange"&&(h0.has(n)||cu(n,!1,e),cu(n,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[jl]||(a[jl]=!0,cu("selectionchange",!1,a))}}function rm(e,a,n,i){switch(Cm(a)){case 2:var d=U0;break;case 8:d=B0;break;default:d=Tu}n=d.bind(null,a,n,e),d=void 0,!Lc||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(d=!0),i?d!==void 0?e.addEventListener(a,n,{capture:!0,passive:d}):e.addEventListener(a,n,!0):d!==void 0?e.addEventListener(a,n,{passive:d}):e.addEventListener(a,n,!1)}function uu(e,a,n,i,d){var h=i;if((a&1)===0&&(a&2)===0&&i!==null)e:for(;;){if(i===null)return;var w=i.tag;if(w===3||w===4){var D=i.stateNode.containerInfo;if(D===d)break;if(w===4)for(w=i.return;w!==null;){var $=w.tag;if(($===3||$===4)&&w.stateNode.containerInfo===d)return;w=w.return}for(;D!==null;){if(w=In(D),w===null)return;if($=w.tag,$===5||$===6||$===26||$===27){i=h=w;continue e}D=D.parentNode}}i=i.return}uf(function(){var Z=h,oe=Xa(n),de=[];e:{var Q=$f.get(e);if(Q!==void 0){var J=Ki,Oe=e;switch(e){case"keypress":if(Xi(n)===0)break e;case"keydown":case"keyup":J=lE;break;case"focusin":Oe="focus",J=jc;break;case"focusout":Oe="blur",J=jc;break;case"beforeblur":case"afterblur":J=jc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":J=hf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":J=Kv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":J=uE;break;case Of:case jf:case qf:J=Jv;break;case Mf:J=fE;break;case"scroll":case"scrollend":J=Xv;break;case"wheel":J=gE;break;case"copy":case"cut":case"paste":J=tE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":J=mf;break;case"toggle":case"beforetoggle":J=yE}var _e=(a&4)!==0,gt=!_e&&(e==="scroll"||e==="scrollend"),V=_e?Q!==null?Q+"Capture":null:Q;_e=[];for(var U=Z,W;U!==null;){var le=U;if(W=le.stateNode,le=le.tag,le!==5&&le!==26&&le!==27||W===null||V===null||(le=bo(U,V),le!=null&&_e.push(ei(U,le,W))),gt)break;U=U.return}0<_e.length&&(Q=new J(Q,Oe,null,n,oe),de.push({event:Q,listeners:_e}))}}if((a&7)===0){e:{if(Q=e==="mouseover"||e==="pointerover",J=e==="mouseout"||e==="pointerout",Q&&n!==Ga&&(Oe=n.relatedTarget||n.fromElement)&&(In(Oe)||Oe[qt]))break e;if((J||Q)&&(Q=oe.window===oe?oe:(Q=oe.ownerDocument)?Q.defaultView||Q.parentWindow:window,J?(Oe=n.relatedTarget||n.toElement,J=Z,Oe=Oe?In(Oe):null,Oe!==null&&(gt=u(Oe),_e=Oe.tag,Oe!==gt||_e!==5&&_e!==27&&_e!==6)&&(Oe=null)):(J=null,Oe=Z),J!==Oe)){if(_e=hf,le="onMouseLeave",V="onMouseEnter",U="mouse",(e==="pointerout"||e==="pointerover")&&(_e=mf,le="onPointerLeave",V="onPointerEnter",U="pointer"),gt=J==null?Q:Hn(J),W=Oe==null?Q:Hn(Oe),Q=new _e(le,U+"leave",J,n,oe),Q.target=gt,Q.relatedTarget=W,le=null,In(oe)===Z&&(_e=new _e(V,U+"enter",Oe,n,oe),_e.target=W,_e.relatedTarget=gt,le=_e),gt=le,J&&Oe)t:{for(_e=J,V=Oe,U=0,W=_e;W;W=eo(W))U++;for(W=0,le=V;le;le=eo(le))W++;for(;0<U-W;)_e=eo(_e),U--;for(;0<W-U;)V=eo(V),W--;for(;U--;){if(_e===V||V!==null&&_e===V.alternate)break t;_e=eo(_e),V=eo(V)}_e=null}else _e=null;J!==null&&sm(de,Q,J,_e,!1),Oe!==null&&gt!==null&&sm(de,gt,Oe,_e,!0)}}e:{if(Q=Z?Hn(Z):window,J=Q.nodeName&&Q.nodeName.toLowerCase(),J==="select"||J==="input"&&Q.type==="file")var Te=Tf;else if(xf(Q))if(Af)Te=NE;else{Te=AE;var He=TE}else J=Q.nodeName,!J||J.toLowerCase()!=="input"||Q.type!=="checkbox"&&Q.type!=="radio"?Z&&Lt(Z.elementType)&&(Te=Tf):Te=DE;if(Te&&(Te=Te(e,Z))){Sf(de,Te,n,oe);break e}He&&He(e,Q,Z),e==="focusout"&&Z&&Q.type==="number"&&Z.memoizedProps.value!=null&&pt(Q,"number",Q.value)}switch(He=Z?Hn(Z):window,e){case"focusin":(xf(He)||He.contentEditable==="true")&&(_s=He,Bc=Z,Do=null);break;case"focusout":Do=Bc=_s=null;break;case"mousedown":zc=!0;break;case"contextmenu":case"mouseup":case"dragend":zc=!1,Pf(de,n,oe);break;case"selectionchange":if(RE)break;case"keydown":case"keyup":Pf(de,n,oe)}var Ae;if(Mc)e:{switch(e){case"compositionstart":var Ie="onCompositionStart";break e;case"compositionend":Ie="onCompositionEnd";break e;case"compositionupdate":Ie="onCompositionUpdate";break e}Ie=void 0}else Rs?Ef(e,n)&&(Ie="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(Ie="onCompositionStart");Ie&&(yf&&n.locale!=="ko"&&(Rs||Ie!=="onCompositionStart"?Ie==="onCompositionEnd"&&Rs&&(Ae=pf()):(yr=oe,Pc="value"in yr?yr.value:yr.textContent,Rs=!0)),He=ql(Z,Ie),0<He.length&&(Ie=new gf(Ie,e,null,n,oe),de.push({event:Ie,listeners:He}),Ae?Ie.data=Ae:(Ae=wf(n),Ae!==null&&(Ie.data=Ae)))),(Ae=vE?EE(e,n):wE(e,n))&&(Ie=ql(Z,"onBeforeInput"),0<Ie.length&&(He=new gf("onBeforeInput","beforeinput",null,n,oe),de.push({event:He,listeners:Ie}),He.data=Ae)),u0(de,e,Z,n,oe)}nm(de,a)})}function ei(e,a,n){return{instance:e,listener:a,currentTarget:n}}function ql(e,a){for(var n=a+"Capture",i=[];e!==null;){var d=e,h=d.stateNode;if(d=d.tag,d!==5&&d!==26&&d!==27||h===null||(d=bo(e,n),d!=null&&i.unshift(ei(e,d,h)),d=bo(e,a),d!=null&&i.push(ei(e,d,h))),e.tag===3)return i;e=e.return}return[]}function eo(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function sm(e,a,n,i,d){for(var h=a._reactName,w=[];n!==null&&n!==i;){var D=n,$=D.alternate,Z=D.stateNode;if(D=D.tag,$!==null&&$===i)break;D!==5&&D!==26&&D!==27||Z===null||($=Z,d?(Z=bo(n,h),Z!=null&&w.unshift(ei(n,Z,$))):d||(Z=bo(n,h),Z!=null&&w.push(ei(n,Z,$)))),n=n.return}w.length!==0&&e.push({event:a,listeners:w})}var g0=/\r\n?/g,m0=/\u0000|\uFFFD/g;function om(e){return(typeof e=="string"?e:""+e).replace(g0,`
`).replace(m0,"")}function im(e,a){return a=om(a),om(e)===a}function Ml(){}function ht(e,a,n,i,d,h){switch(n){case"children":typeof i=="string"?a==="body"||a==="textarea"&&i===""||Ye(e,i):(typeof i=="number"||typeof i=="bigint")&&a!=="body"&&Ye(e,""+i);break;case"className":ae(e,"class",i);break;case"tabIndex":ae(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":ae(e,n,i);break;case"style":Na(e,i,h);break;case"data":if(a!=="object"){ae(e,"data",i);break}case"src":case"href":if(i===""&&(a!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=ba(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(n==="formAction"?(a!=="input"&&ht(e,a,"name",d.name,d,null),ht(e,a,"formEncType",d.formEncType,d,null),ht(e,a,"formMethod",d.formMethod,d,null),ht(e,a,"formTarget",d.formTarget,d,null)):(ht(e,a,"encType",d.encType,d,null),ht(e,a,"method",d.method,d,null),ht(e,a,"target",d.target,d,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=ba(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Ml);break;case"onScroll":i!=null&&Xe("scroll",e);break;case"onScrollEnd":i!=null&&Xe("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(o(61));if(n=i.__html,n!=null){if(d.children!=null)throw Error(o(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=ba(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":Xe("beforetoggle",e),Xe("toggle",e),j(e,"popover",i);break;case"xlinkActuate":ye(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":ye(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":ye(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":ye(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":ye(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":ye(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":ye(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":ye(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":ye(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":j(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=Ma.get(n)||n,j(e,n,i))}}function pu(e,a,n,i,d,h){switch(n){case"style":Na(e,i,h);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(o(61));if(n=i.__html,n!=null){if(d.children!=null)throw Error(o(60));e.innerHTML=n}}break;case"children":typeof i=="string"?Ye(e,i):(typeof i=="number"||typeof i=="bigint")&&Ye(e,""+i);break;case"onScroll":i!=null&&Xe("scroll",e);break;case"onScrollEnd":i!=null&&Xe("scrollend",e);break;case"onClick":i!=null&&(e.onclick=Ml);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!mr.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(d=n.endsWith("Capture"),a=n.slice(2,d?n.length-7:void 0),h=e[Yt]||null,h=h!=null?h[n]:null,typeof h=="function"&&e.removeEventListener(a,h,d),typeof i=="function")){typeof h!="function"&&h!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,d);break e}n in e?e[n]=i:i===!0?e.setAttribute(n,""):j(e,n,i)}}}function wa(e,a,n){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Xe("error",e),Xe("load",e);var i=!1,d=!1,h;for(h in n)if(n.hasOwnProperty(h)){var w=n[h];if(w!=null)switch(h){case"src":i=!0;break;case"srcSet":d=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,a));default:ht(e,a,h,w,n,null)}}d&&ht(e,a,"srcSet",n.srcSet,n,null),i&&ht(e,a,"src",n.src,n,null);return;case"input":Xe("invalid",e);var D=h=w=d=null,$=null,Z=null;for(i in n)if(n.hasOwnProperty(i)){var oe=n[i];if(oe!=null)switch(i){case"name":d=oe;break;case"type":w=oe;break;case"checked":$=oe;break;case"defaultChecked":Z=oe;break;case"value":h=oe;break;case"defaultValue":D=oe;break;case"children":case"dangerouslySetInnerHTML":if(oe!=null)throw Error(o(137,a));break;default:ht(e,a,i,oe,n,null)}}ca(e,h,D,$,Z,w,d,!1),Ns(e);return;case"select":Xe("invalid",e),i=w=h=null;for(d in n)if(n.hasOwnProperty(d)&&(D=n[d],D!=null))switch(d){case"value":h=D;break;case"defaultValue":w=D;break;case"multiple":i=D;default:ht(e,a,d,D,n,null)}a=h,n=w,e.multiple=!!i,a!=null?bt(e,!!i,a,!1):n!=null&&bt(e,!!i,n,!0);return;case"textarea":Xe("invalid",e),h=d=i=null;for(w in n)if(n.hasOwnProperty(w)&&(D=n[w],D!=null))switch(w){case"value":i=D;break;case"defaultValue":d=D;break;case"children":h=D;break;case"dangerouslySetInnerHTML":if(D!=null)throw Error(o(91));break;default:ht(e,a,w,D,n,null)}bn(e,i,d,h),Ns(e);return;case"option":for($ in n)n.hasOwnProperty($)&&(i=n[$],i!=null)&&($==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":ht(e,a,$,i,n,null));return;case"dialog":Xe("beforetoggle",e),Xe("toggle",e),Xe("cancel",e),Xe("close",e);break;case"iframe":case"object":Xe("load",e);break;case"video":case"audio":for(i=0;i<Jo.length;i++)Xe(Jo[i],e);break;case"image":Xe("error",e),Xe("load",e);break;case"details":Xe("toggle",e);break;case"embed":case"source":case"link":Xe("error",e),Xe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in n)if(n.hasOwnProperty(Z)&&(i=n[Z],i!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,a));default:ht(e,a,Z,i,n,null)}return;default:if(Lt(a)){for(oe in n)n.hasOwnProperty(oe)&&(i=n[oe],i!==void 0&&pu(e,a,oe,i,n,void 0));return}}for(D in n)n.hasOwnProperty(D)&&(i=n[D],i!=null&&ht(e,a,D,i,n,null))}function y0(e,a,n,i){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var d=null,h=null,w=null,D=null,$=null,Z=null,oe=null;for(J in n){var de=n[J];if(n.hasOwnProperty(J)&&de!=null)switch(J){case"checked":break;case"value":break;case"defaultValue":$=de;default:i.hasOwnProperty(J)||ht(e,a,J,null,i,de)}}for(var Q in i){var J=i[Q];if(de=n[Q],i.hasOwnProperty(Q)&&(J!=null||de!=null))switch(Q){case"type":h=J;break;case"name":d=J;break;case"checked":Z=J;break;case"defaultChecked":oe=J;break;case"value":w=J;break;case"defaultValue":D=J;break;case"children":case"dangerouslySetInnerHTML":if(J!=null)throw Error(o(137,a));break;default:J!==de&&ht(e,a,Q,J,i,de)}}mn(e,w,D,$,Z,oe,h,d);return;case"select":J=w=D=Q=null;for(h in n)if($=n[h],n.hasOwnProperty(h)&&$!=null)switch(h){case"value":break;case"multiple":J=$;default:i.hasOwnProperty(h)||ht(e,a,h,null,i,$)}for(d in i)if(h=i[d],$=n[d],i.hasOwnProperty(d)&&(h!=null||$!=null))switch(d){case"value":Q=h;break;case"defaultValue":D=h;break;case"multiple":w=h;default:h!==$&&ht(e,a,d,h,i,$)}a=D,n=w,i=J,Q!=null?bt(e,!!n,Q,!1):!!i!=!!n&&(a!=null?bt(e,!!n,a,!0):bt(e,!!n,n?[]:"",!1));return;case"textarea":J=Q=null;for(D in n)if(d=n[D],n.hasOwnProperty(D)&&d!=null&&!i.hasOwnProperty(D))switch(D){case"value":break;case"children":break;default:ht(e,a,D,null,i,d)}for(w in i)if(d=i[w],h=n[w],i.hasOwnProperty(w)&&(d!=null||h!=null))switch(w){case"value":Q=d;break;case"defaultValue":J=d;break;case"children":break;case"dangerouslySetInnerHTML":if(d!=null)throw Error(o(91));break;default:d!==h&&ht(e,a,w,d,i,h)}yn(e,Q,J);return;case"option":for(var Oe in n)Q=n[Oe],n.hasOwnProperty(Oe)&&Q!=null&&!i.hasOwnProperty(Oe)&&(Oe==="selected"?e.selected=!1:ht(e,a,Oe,null,i,Q));for($ in i)Q=i[$],J=n[$],i.hasOwnProperty($)&&Q!==J&&(Q!=null||J!=null)&&($==="selected"?e.selected=Q&&typeof Q!="function"&&typeof Q!="symbol":ht(e,a,$,Q,i,J));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _e in n)Q=n[_e],n.hasOwnProperty(_e)&&Q!=null&&!i.hasOwnProperty(_e)&&ht(e,a,_e,null,i,Q);for(Z in i)if(Q=i[Z],J=n[Z],i.hasOwnProperty(Z)&&Q!==J&&(Q!=null||J!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(o(137,a));break;default:ht(e,a,Z,Q,i,J)}return;default:if(Lt(a)){for(var gt in n)Q=n[gt],n.hasOwnProperty(gt)&&Q!==void 0&&!i.hasOwnProperty(gt)&&pu(e,a,gt,void 0,i,Q);for(oe in i)Q=i[oe],J=n[oe],!i.hasOwnProperty(oe)||Q===J||Q===void 0&&J===void 0||pu(e,a,oe,Q,i,J);return}}for(var V in n)Q=n[V],n.hasOwnProperty(V)&&Q!=null&&!i.hasOwnProperty(V)&&ht(e,a,V,null,i,Q);for(de in i)Q=i[de],J=n[de],!i.hasOwnProperty(de)||Q===J||Q==null&&J==null||ht(e,a,de,Q,i,J)}var fu=null,hu=null;function $l(e){return e.nodeType===9?e:e.ownerDocument}function lm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function cm(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function gu(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var mu=null;function b0(){var e=window.event;return e&&e.type==="popstate"?e===mu?!1:(mu=e,!0):(mu=null,!1)}var dm=typeof setTimeout=="function"?setTimeout:void 0,v0=typeof clearTimeout=="function"?clearTimeout:void 0,um=typeof Promise=="function"?Promise:void 0,E0=typeof queueMicrotask=="function"?queueMicrotask:typeof um<"u"?function(e){return um.resolve(null).then(e).catch(w0)}:dm;function w0(e){setTimeout(function(){throw e})}function Pr(e){return e==="head"}function pm(e,a){var n=a,i=0,d=0;do{var h=n.nextSibling;if(e.removeChild(n),h&&h.nodeType===8)if(n=h.data,n==="/$"){if(0<i&&8>i){n=i;var w=e.ownerDocument;if(n&1&&ti(w.documentElement),n&2&&ti(w.body),n&4)for(n=w.head,ti(n),w=n.firstChild;w;){var D=w.nextSibling,$=w.nodeName;w[_n]||$==="SCRIPT"||$==="STYLE"||$==="LINK"&&w.rel.toLowerCase()==="stylesheet"||n.removeChild(w),w=D}}if(d===0){e.removeChild(h),ci(a);return}d--}else n==="$"||n==="$?"||n==="$!"?d++:i=n.charCodeAt(0)-48;else i=0;n=h}while(n);ci(a)}function yu(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var n=a;switch(a=a.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":yu(n),Wr(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function x0(e,a,n,i){for(;e.nodeType===1;){var d=n;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[_n])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(h=e.getAttribute("rel"),h==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(h!==d.rel||e.getAttribute("href")!==(d.href==null||d.href===""?null:d.href)||e.getAttribute("crossorigin")!==(d.crossOrigin==null?null:d.crossOrigin)||e.getAttribute("title")!==(d.title==null?null:d.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(h=e.getAttribute("src"),(h!==(d.src==null?null:d.src)||e.getAttribute("type")!==(d.type==null?null:d.type)||e.getAttribute("crossorigin")!==(d.crossOrigin==null?null:d.crossOrigin))&&h&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var h=d.name==null?null:""+d.name;if(d.type==="hidden"&&e.getAttribute("name")===h)return e}else return e;if(e=xn(e.nextSibling),e===null)break}return null}function S0(e,a,n){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=xn(e.nextSibling),e===null))return null;return e}function bu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function T0(e,a){var n=e.ownerDocument;if(e.data!=="$?"||n.readyState==="complete")a();else{var i=function(){a(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function xn(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="F!"||a==="F")break;if(a==="/$")return null}}return e}var vu=null;function fm(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(a===0)return e;a--}else n==="/$"&&a++}e=e.previousSibling}return null}function hm(e,a,n){switch(a=$l(n),e){case"html":if(e=a.documentElement,!e)throw Error(o(452));return e;case"head":if(e=a.head,!e)throw Error(o(453));return e;case"body":if(e=a.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function ti(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);Wr(e)}var pn=new Map,gm=new Set;function Fl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var or=G.d;G.d={f:A0,r:D0,D:N0,C:C0,L:R0,m:_0,X:L0,S:I0,M:P0};function A0(){var e=or.f(),a=Il();return e||a}function D0(e){var a=hn(e);a!==null&&a.tag===5&&a.type==="form"?Oh(a):or.r(e)}var to=typeof document>"u"?null:document;function mm(e,a,n){var i=to;if(i&&typeof a=="string"&&a){var d=qe(a);d='link[rel="'+e+'"][href="'+d+'"]',typeof n=="string"&&(d+='[crossorigin="'+n+'"]'),gm.has(d)||(gm.add(d),e={rel:e,crossOrigin:n,href:a},i.querySelector(d)===null&&(a=i.createElement("link"),wa(a,"link",e),_t(a),i.head.appendChild(a)))}}function N0(e){or.D(e),mm("dns-prefetch",e,null)}function C0(e,a){or.C(e,a),mm("preconnect",e,a)}function R0(e,a,n){or.L(e,a,n);var i=to;if(i&&e&&a){var d='link[rel="preload"][as="'+qe(a)+'"]';a==="image"&&n&&n.imageSrcSet?(d+='[imagesrcset="'+qe(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(d+='[imagesizes="'+qe(n.imageSizes)+'"]')):d+='[href="'+qe(e)+'"]';var h=d;switch(a){case"style":h=ao(e);break;case"script":h=no(e)}pn.has(h)||(e=b({rel:"preload",href:a==="image"&&n&&n.imageSrcSet?void 0:e,as:a},n),pn.set(h,e),i.querySelector(d)!==null||a==="style"&&i.querySelector(ai(h))||a==="script"&&i.querySelector(ni(h))||(a=i.createElement("link"),wa(a,"link",e),_t(a),i.head.appendChild(a)))}}function _0(e,a){or.m(e,a);var n=to;if(n&&e){var i=a&&typeof a.as=="string"?a.as:"script",d='link[rel="modulepreload"][as="'+qe(i)+'"][href="'+qe(e)+'"]',h=d;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=no(e)}if(!pn.has(h)&&(e=b({rel:"modulepreload",href:e},a),pn.set(h,e),n.querySelector(d)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(ni(h)))return}i=n.createElement("link"),wa(i,"link",e),_t(i),n.head.appendChild(i)}}}function I0(e,a,n){or.S(e,a,n);var i=to;if(i&&e){var d=gn(i).hoistableStyles,h=ao(e);a=a||"default";var w=d.get(h);if(!w){var D={loading:0,preload:null};if(w=i.querySelector(ai(h)))D.loading=5;else{e=b({rel:"stylesheet",href:e,"data-precedence":a},n),(n=pn.get(h))&&Eu(e,n);var $=w=i.createElement("link");_t($),wa($,"link",e),$._p=new Promise(function(Z,oe){$.onload=Z,$.onerror=oe}),$.addEventListener("load",function(){D.loading|=1}),$.addEventListener("error",function(){D.loading|=2}),D.loading|=4,Ul(w,a,i)}w={type:"stylesheet",instance:w,count:1,state:D},d.set(h,w)}}}function L0(e,a){or.X(e,a);var n=to;if(n&&e){var i=gn(n).hoistableScripts,d=no(e),h=i.get(d);h||(h=n.querySelector(ni(d)),h||(e=b({src:e,async:!0},a),(a=pn.get(d))&&wu(e,a),h=n.createElement("script"),_t(h),wa(h,"link",e),n.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},i.set(d,h))}}function P0(e,a){or.M(e,a);var n=to;if(n&&e){var i=gn(n).hoistableScripts,d=no(e),h=i.get(d);h||(h=n.querySelector(ni(d)),h||(e=b({src:e,async:!0,type:"module"},a),(a=pn.get(d))&&wu(e,a),h=n.createElement("script"),_t(h),wa(h,"link",e),n.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},i.set(d,h))}}function ym(e,a,n,i){var d=(d=Ee.current)?Fl(d):null;if(!d)throw Error(o(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(a=ao(n.href),n=gn(d).hoistableStyles,i=n.get(a),i||(i={type:"style",instance:null,count:0,state:null},n.set(a,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=ao(n.href);var h=gn(d).hoistableStyles,w=h.get(e);if(w||(d=d.ownerDocument||d,w={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(e,w),(h=d.querySelector(ai(e)))&&!h._p&&(w.instance=h,w.state.loading=5),pn.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},pn.set(e,n),h||k0(d,e,n,w.state))),a&&i===null)throw Error(o(528,""));return w}if(a&&i!==null)throw Error(o(529,""));return null;case"script":return a=n.async,n=n.src,typeof n=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(a=no(n),n=gn(d).hoistableScripts,i=n.get(a),i||(i={type:"script",instance:null,count:0,state:null},n.set(a,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,e))}}function ao(e){return'href="'+qe(e)+'"'}function ai(e){return'link[rel="stylesheet"]['+e+"]"}function bm(e){return b({},e,{"data-precedence":e.precedence,precedence:null})}function k0(e,a,n,i){e.querySelector('link[rel="preload"][as="style"]['+a+"]")?i.loading=1:(a=e.createElement("link"),i.preload=a,a.addEventListener("load",function(){return i.loading|=1}),a.addEventListener("error",function(){return i.loading|=2}),wa(a,"link",n),_t(a),e.head.appendChild(a))}function no(e){return'[src="'+qe(e)+'"]'}function ni(e){return"script[async]"+e}function vm(e,a,n){if(a.count++,a.instance===null)switch(a.type){case"style":var i=e.querySelector('style[data-href~="'+qe(n.href)+'"]');if(i)return a.instance=i,_t(i),i;var d=b({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),_t(i),wa(i,"style",d),Ul(i,n.precedence,e),a.instance=i;case"stylesheet":d=ao(n.href);var h=e.querySelector(ai(d));if(h)return a.state.loading|=4,a.instance=h,_t(h),h;i=bm(n),(d=pn.get(d))&&Eu(i,d),h=(e.ownerDocument||e).createElement("link"),_t(h);var w=h;return w._p=new Promise(function(D,$){w.onload=D,w.onerror=$}),wa(h,"link",i),a.state.loading|=4,Ul(h,n.precedence,e),a.instance=h;case"script":return h=no(n.src),(d=e.querySelector(ni(h)))?(a.instance=d,_t(d),d):(i=n,(d=pn.get(h))&&(i=b({},n),wu(i,d)),e=e.ownerDocument||e,d=e.createElement("script"),_t(d),wa(d,"link",i),e.head.appendChild(d),a.instance=d);case"void":return null;default:throw Error(o(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(i=a.instance,a.state.loading|=4,Ul(i,n.precedence,e));return a.instance}function Ul(e,a,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),d=i.length?i[i.length-1]:null,h=d,w=0;w<i.length;w++){var D=i[w];if(D.dataset.precedence===a)h=D;else if(h!==d)break}h?h.parentNode.insertBefore(e,h.nextSibling):(a=n.nodeType===9?n.head:n,a.insertBefore(e,a.firstChild))}function Eu(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function wu(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var Bl=null;function Em(e,a,n){if(Bl===null){var i=new Map,d=Bl=new Map;d.set(n,i)}else d=Bl,i=d.get(n),i||(i=new Map,d.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),d=0;d<n.length;d++){var h=n[d];if(!(h[_n]||h[yt]||e==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var w=h.getAttribute(a)||"";w=e+w;var D=i.get(w);D?D.push(h):i.set(w,[h])}}return i}function wm(e,a,n){e=e.ownerDocument||e,e.head.insertBefore(n,a==="title"?e.querySelector("head > title"):null)}function O0(e,a,n){if(n===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;return a.rel==="stylesheet"?(e=a.disabled,typeof a.precedence=="string"&&e==null):!0;case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function xm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var ri=null;function j0(){}function q0(e,a,n){if(ri===null)throw Error(o(475));var i=ri;if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var d=ao(n.href),h=e.querySelector(ai(d));if(h){e=h._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(i.count++,i=zl.bind(i),e.then(i,i)),a.state.loading|=4,a.instance=h,_t(h);return}h=e.ownerDocument||e,n=bm(n),(d=pn.get(d))&&Eu(n,d),h=h.createElement("link"),_t(h);var w=h;w._p=new Promise(function(D,$){w.onload=D,w.onerror=$}),wa(h,"link",n),a.instance=h}i.stylesheets===null&&(i.stylesheets=new Map),i.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(i.count++,a=zl.bind(i),e.addEventListener("load",a),e.addEventListener("error",a))}}function M0(){if(ri===null)throw Error(o(475));var e=ri;return e.stylesheets&&e.count===0&&xu(e,e.stylesheets),0<e.count?function(a){var n=setTimeout(function(){if(e.stylesheets&&xu(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n)}}:null}function zl(){if(this.count--,this.count===0){if(this.stylesheets)xu(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yl=null;function xu(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yl=new Map,a.forEach($0,e),Yl=null,zl.call(e))}function $0(e,a){if(!(a.state.loading&4)){var n=Yl.get(e);if(n)var i=n.get(null);else{n=new Map,Yl.set(e,n);for(var d=e.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<d.length;h++){var w=d[h];(w.nodeName==="LINK"||w.getAttribute("media")!=="not all")&&(n.set(w.dataset.precedence,w),i=w)}i&&n.set(null,i)}d=a.instance,w=d.getAttribute("data-precedence"),h=n.get(w)||i,h===i&&n.set(null,d),n.set(w,d),this.count++,i=zl.bind(this),d.addEventListener("load",i),d.addEventListener("error",i),h?h.parentNode.insertBefore(d,h.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(d,e.firstChild)),a.state.loading|=4}}var si={$$typeof:L,Provider:null,Consumer:null,_currentValue:ue,_currentValue2:ue,_threadCount:0};function F0(e,a,n,i,d,h,w,D){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Xt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xt(0),this.hiddenUpdates=Xt(null),this.identifierPrefix=i,this.onUncaughtError=d,this.onCaughtError=h,this.onRecoverableError=w,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=D,this.incompleteTransitions=new Map}function Sm(e,a,n,i,d,h,w,D,$,Z,oe,de){return e=new F0(e,a,n,w,D,$,Z,de),a=1,h===!0&&(a|=24),h=Ka(3,null,null,a),e.current=h,h.stateNode=e,a=nd(),a.refCount++,e.pooledCache=a,a.refCount++,h.memoizedState={element:i,isDehydrated:n,cache:a},id(h),e}function Tm(e){return e?(e=ks,e):ks}function Am(e,a,n,i,d,h){d=Tm(d),i.context===null?i.context=d:i.pendingContext=d,i=Er(a),i.payload={element:n},h=h===void 0?null:h,h!==null&&(i.callback=h),n=wr(e,i,a),n!==null&&(tn(n,e,a),Oo(n,e,a))}function Dm(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<a?n:a}}function Su(e,a){Dm(e,a),(e=e.alternate)&&Dm(e,a)}function Nm(e){if(e.tag===13){var a=Ps(e,67108864);a!==null&&tn(a,e,67108864),Su(e,67108864)}}var Hl=!0;function U0(e,a,n,i){var d=k.T;k.T=null;var h=G.p;try{G.p=2,Tu(e,a,n,i)}finally{G.p=h,k.T=d}}function B0(e,a,n,i){var d=k.T;k.T=null;var h=G.p;try{G.p=8,Tu(e,a,n,i)}finally{G.p=h,k.T=d}}function Tu(e,a,n,i){if(Hl){var d=Au(i);if(d===null)uu(e,a,i,Vl,n),Rm(e,i);else if(Y0(d,e,a,n,i))i.stopPropagation();else if(Rm(e,i),a&4&&-1<z0.indexOf(e)){for(;d!==null;){var h=hn(d);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var w=Ot(h.pendingLanes);if(w!==0){var D=h;for(D.pendingLanes|=2,D.entangledLanes|=2;w;){var $=1<<31-st(w);D.entanglements[1]|=$,w&=~$}qn(h),(ct&6)===0&&(Rl=fe()+500,Qo(0))}}break;case 13:D=Ps(h,2),D!==null&&tn(D,h,2),Il(),Su(h,2)}if(h=Au(i),h===null&&uu(e,a,i,Vl,n),h===d)break;d=h}d!==null&&i.stopPropagation()}else uu(e,a,i,null,n)}}function Au(e){return e=Xa(e),Du(e)}var Vl=null;function Du(e){if(Vl=null,e=In(e),e!==null){var a=u(e);if(a===null)e=null;else{var n=a.tag;if(n===13){if(e=g(a),e!==null)return e;e=null}else if(n===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return Vl=e,null}function Cm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(H()){case he:return 2;case Ne:return 8;case be:case De:return 32;case Je:return 268435456;default:return 32}default:return 32}}var Nu=!1,kr=null,Or=null,jr=null,oi=new Map,ii=new Map,qr=[],z0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Rm(e,a){switch(e){case"focusin":case"focusout":kr=null;break;case"dragenter":case"dragleave":Or=null;break;case"mouseover":case"mouseout":jr=null;break;case"pointerover":case"pointerout":oi.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":ii.delete(a.pointerId)}}function li(e,a,n,i,d,h){return e===null||e.nativeEvent!==h?(e={blockedOn:a,domEventName:n,eventSystemFlags:i,nativeEvent:h,targetContainers:[d]},a!==null&&(a=hn(a),a!==null&&Nm(a)),e):(e.eventSystemFlags|=i,a=e.targetContainers,d!==null&&a.indexOf(d)===-1&&a.push(d),e)}function Y0(e,a,n,i,d){switch(a){case"focusin":return kr=li(kr,e,a,n,i,d),!0;case"dragenter":return Or=li(Or,e,a,n,i,d),!0;case"mouseover":return jr=li(jr,e,a,n,i,d),!0;case"pointerover":var h=d.pointerId;return oi.set(h,li(oi.get(h)||null,e,a,n,i,d)),!0;case"gotpointercapture":return h=d.pointerId,ii.set(h,li(ii.get(h)||null,e,a,n,i,d)),!0}return!1}function _m(e){var a=In(e.target);if(a!==null){var n=u(a);if(n!==null){if(a=n.tag,a===13){if(a=g(n),a!==null){e.blockedOn=a,la(e.priority,function(){if(n.tag===13){var i=en();i=Kt(i);var d=Ps(n,i);d!==null&&tn(d,n,i),Su(n,i)}});return}}else if(a===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Gl(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var n=Au(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Ga=i,n.target.dispatchEvent(i),Ga=null}else return a=hn(n),a!==null&&Nm(a),e.blockedOn=n,!1;a.shift()}return!0}function Im(e,a,n){Gl(e)&&n.delete(a)}function H0(){Nu=!1,kr!==null&&Gl(kr)&&(kr=null),Or!==null&&Gl(Or)&&(Or=null),jr!==null&&Gl(jr)&&(jr=null),oi.forEach(Im),ii.forEach(Im)}function Xl(e,a){e.blockedOn===a&&(e.blockedOn=null,Nu||(Nu=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,H0)))}var Wl=null;function Lm(e){Wl!==e&&(Wl=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Wl===e&&(Wl=null);for(var a=0;a<e.length;a+=3){var n=e[a],i=e[a+1],d=e[a+2];if(typeof i!="function"){if(Du(i||n)===null)continue;break}var h=hn(n);h!==null&&(e.splice(a,3),a-=3,Dd(h,{pending:!0,data:d,method:n.method,action:i},i,d))}}))}function ci(e){function a($){return Xl($,e)}kr!==null&&Xl(kr,e),Or!==null&&Xl(Or,e),jr!==null&&Xl(jr,e),oi.forEach(a),ii.forEach(a);for(var n=0;n<qr.length;n++){var i=qr[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<qr.length&&(n=qr[0],n.blockedOn===null);)_m(n),n.blockedOn===null&&qr.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var d=n[i],h=n[i+1],w=d[Yt]||null;if(typeof h=="function")w||Lm(n);else if(w){var D=null;if(h&&h.hasAttribute("formAction")){if(d=h,w=h[Yt]||null)D=w.formAction;else if(Du(d)!==null)continue}else D=w.action;typeof D=="function"?n[i+1]=D:(n.splice(i,3),i-=3),Lm(n)}}}function Cu(e){this._internalRoot=e}Kl.prototype.render=Cu.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(o(409));var n=a.current,i=en();Am(n,i,e,a,null,null)},Kl.prototype.unmount=Cu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;Am(e.current,2,null,e,null,null),Il(),a[qt]=null}};function Kl(e){this._internalRoot=e}Kl.prototype.unstable_scheduleHydration=function(e){if(e){var a=ya();e={blockedOn:null,target:e,priority:a};for(var n=0;n<qr.length&&a!==0&&a<qr[n].priority;n++);qr.splice(n,0,e),n===0&&_m(e)}};var Pm=r.version;if(Pm!=="19.1.4")throw Error(o(527,Pm,"19.1.4"));G.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(o(188)):(e=Object.keys(e).join(","),Error(o(268,e)));return e=m(a),e=e!==null?y(e):null,e=e===null?null:e.stateNode,e};var V0={bundleType:0,version:"19.1.4",rendererPackageName:"react-dom",currentDispatcherRef:k,reconcilerVersion:"19.1.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zl.isDisabled&&Zl.supportsFiber)try{it=Zl.inject(V0),Se=Zl}catch{}}return ui.createRoot=function(e,a){if(!l(e))throw Error(o(299));var n=!1,i="",d=Wh,h=Kh,w=Zh,D=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(d=a.onUncaughtError),a.onCaughtError!==void 0&&(h=a.onCaughtError),a.onRecoverableError!==void 0&&(w=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(D=a.unstable_transitionCallbacks)),a=Sm(e,1,!1,null,null,n,i,d,h,w,D,null),e[qt]=a.current,du(e),new Cu(a)},ui.hydrateRoot=function(e,a,n){if(!l(e))throw Error(o(299));var i=!1,d="",h=Wh,w=Kh,D=Zh,$=null,Z=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(d=n.identifierPrefix),n.onUncaughtError!==void 0&&(h=n.onUncaughtError),n.onCaughtError!==void 0&&(w=n.onCaughtError),n.onRecoverableError!==void 0&&(D=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&($=n.unstable_transitionCallbacks),n.formState!==void 0&&(Z=n.formState)),a=Sm(e,1,!0,a,n??null,i,d,h,w,D,$,Z),a.context=Tm(null),n=a.current,i=en(),i=Kt(i),d=Er(i),d.callback=null,wr(n,d,i),n=i,a.current.lanes=n,qa(a,n),qn(a),e[qt]=a.current,du(e),new Kl(a)},ui.version="19.1.4",ui}var zm;function nw(){if(zm)return _u.exports;zm=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(r){console.error(r)}}return t(),_u.exports=aw(),_u.exports}var zp=nw();const rw=Mi(zp),sw=yc({__proto__:null,default:rw},[zp]);var q=bc();const re=Mi(q),vb=yc({__proto__:null,default:re},[q]);const ow=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),iw=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(r,s,o)=>o?o.toUpperCase():s.toLowerCase()),Ym=t=>{const r=iw(t);return r.charAt(0).toUpperCase()+r.slice(1)},Eb=(...t)=>t.filter((r,s,o)=>!!r&&r.trim()!==""&&o.indexOf(r)===s).join(" ").trim(),lw=t=>{for(const r in t)if(r.startsWith("aria-")||r==="role"||r==="title")return!0};var cw={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const dw=q.forwardRef(({color:t="currentColor",size:r=24,strokeWidth:s=2,absoluteStrokeWidth:o,className:l="",children:u,iconNode:g,...p},m)=>q.createElement("svg",{ref:m,...cw,width:r,height:r,stroke:t,strokeWidth:o?Number(s)*24/Number(r):s,className:Eb("lucide",l),...!u&&!lw(p)&&{"aria-hidden":"true"},...p},[...g.map(([y,b])=>q.createElement(y,b)),...Array.isArray(u)?u:[u]]));const Ve=(t,r)=>{const s=q.forwardRef(({className:o,...l},u)=>q.createElement(dw,{ref:u,iconNode:r,className:Eb(`lucide-${ow(Ym(t))}`,`lucide-${t}`,o),...l}));return s.displayName=Ym(t),s};const uw=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]],Yp=Ve("archive",uw);const pw=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],fw=Ve("arrow-down",pw);const hw=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],wb=Ve("arrow-left",hw);const gw=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],mw=Ve("arrow-right",gw);const yw=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],bw=Ve("arrow-up",yw);const vw=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],co=Ve("check",vw);const Ew=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Yr=Ve("chevron-down",Ew);const ww=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],xb=Ve("chevron-left",ww);const xw=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Hp=Ve("chevron-right",xw);const Sw=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Hm=Ve("circle-check",Sw);const Tw=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"m9 14 2 2 4-4",key:"df797q"}]],Aw=Ve("clipboard-check",Tw);const Dw=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],Vp=Ve("database",Dw);const Nw=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Es=Ve("download",Nw);const Cw=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Rw=Ve("eye",Cw);const _w=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]],Iw=Ve("file-check-2",_w);const Lw=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]],Pw=Ve("file-code-2",Lw);const kw=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M3 15h6",key:"4e2qda"}],["path",{d:"M6 12v6",key:"1u72j0"}]],Vm=Ve("file-plus-2",kw);const Ow=[["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3",key:"ms7g94"}],["path",{d:"m9 18-1.5-1.5",key:"1j6qii"}],["circle",{cx:"5",cy:"14",r:"3",key:"ufru5t"}]],jw=Ve("file-search",Ow);const qw=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],pr=Ve("file-text",qw);const Mw=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]],rp=Ve("folder",Mw);const $w=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",key:"sc7q7i"}]],Fw=Ve("funnel",$w);const Uw=[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]],Bw=Ve("git-branch",Uw);const zw=[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]],fr=Ve("hard-drive",zw);const Yw=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],wi=Ve("layers",Yw);const Hw=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],za=Ve("loader-circle",Hw);const Vw=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]],Gw=Ve("monitor",Vw);const Xw=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],_i=Ve("plus",Xw);const Ww=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Kw=Ve("refresh-cw",Ww);const Zw=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],Gm=Ve("save",Zw);const Qw=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Ii=Ve("search",Qw);const Jw=[["path",{d:"M14 17H5",key:"gfn3mx"}],["path",{d:"M19 7h-9",key:"6i9tg"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]],ex=Ve("settings-2",Jw);const tx=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],sp=Ve("shield-check",tx);const ax=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],op=Ve("sliders-horizontal",ax);const nx=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],bs=Ve("trash-2",nx);const rx=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Hr=Ve("triangle-alert",rx);const sx=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],ws=Ve("upload",sx);const ox=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",key:"1ngwbx"}]],ix=Ve("wrench",ox);const lx=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ip=Ve("x",lx);function cx(t,r){if(t instanceof RegExp)return{keys:!1,pattern:t};var s,o,l,u,g=[],p="",m=t.split("/");for(m[0]||m.shift();l=m.shift();)s=l[0],s==="*"?(g.push(s),p+=l[1]==="?"?"(?:/(.*))?":"/(.*)"):s===":"?(o=l.indexOf("?",1),u=l.indexOf(".",1),g.push(l.substring(1,~o?o:~u?u:l.length)),p+=~o&&!~u?"(?:/([^/]+?))?":"/([^/]+?)",~u&&(p+=(~o?"?":"")+"\\"+l.substring(u))):p+="/"+l;return{keys:g,pattern:new RegExp("^"+p+(r?"(?=$|/)":"/?$"),"i")}}var Ou={exports:{}},ju={};var Xm;function dx(){if(Xm)return ju;Xm=1;var t=bc();function r(v,f){return v===f&&(v!==0||1/v===1/f)||v!==v&&f!==f}var s=typeof Object.is=="function"?Object.is:r,o=t.useState,l=t.useEffect,u=t.useLayoutEffect,g=t.useDebugValue;function p(v,f){var E=f(),C=o({inst:{value:E,getSnapshot:f}}),T=C[0].inst,S=C[1];return u(function(){T.value=E,T.getSnapshot=f,m(T)&&S({inst:T})},[v,E,f]),l(function(){return m(T)&&S({inst:T}),v(function(){m(T)&&S({inst:T})})},[v]),g(E),E}function m(v){var f=v.getSnapshot;v=v.value;try{var E=f();return!s(v,E)}catch{return!0}}function y(v,f){return f()}var b=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?y:p;return ju.useSyncExternalStore=t.useSyncExternalStore!==void 0?t.useSyncExternalStore:b,ju}var Wm;function ux(){return Wm||(Wm=1,Ou.exports=dx()),Ou.exports}var px=ux();const fx=vb.useInsertionEffect,hx=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Sb=hx?q.useLayoutEffect:q.useEffect,gx=fx||Sb,Gp=t=>{const r=q.useRef([t,(...s)=>r[0](...s)]).current;return gx(()=>{r[0]=t}),r[1]},Km=["popstate","pushState","replaceState","hashchange"];let xi=[];const Zm=()=>xi.forEach(t=>t()),mx=t=>(xi.push(t)===1&&Km.forEach(r=>addEventListener(r,Zm)),()=>{xi=xi.filter(r=>r!==t),xi.length||Km.forEach(r=>removeEventListener(r,Zm))}),Tb=(t,r)=>px.useSyncExternalStore(mx,t,r),Qm=()=>location.search,yx=({ssrSearch:t}={})=>Tb(Qm,t!=null?()=>t:Qm),Jm=()=>location.pathname,bx=({ssrPath:t}={})=>Tb(Jm,t!=null?()=>t:Jm),vx=(t,{replace:r=!1,state:s=null}={})=>history[r?"replaceState":"pushState"](s,"",t),Ex=t=>[bx(t),vx],ey=Symbol.for("wouter_v3");if(typeof history<"u"&&typeof window[ey]>"u"){for(const t of["pushState","replaceState"]){const r=history[t];history[t]=function(){const s=r.apply(this,arguments),o=new Event(t);return o.arguments=arguments,dispatchEvent(o),s}}Object.defineProperty(window,ey,{value:!0})}const Ab=(t="")=>t==="/"?"":t,wx=(t,r)=>t[0]==="~"?t.slice(1):Ab(r)+t,xx=(t,r)=>(t=ty(Ab(t)),r=ty(r),!t||(r.toLowerCase()+"/").startsWith(t.toLowerCase()+"/")?r.slice(t.length)||"/":"~"+r),ty=t=>{try{return t.includes("%")?decodeURI(t):t}catch{return t}},Db={hook:Ex,searchHook:yx,parser:cx,base:"",ssrPath:void 0,ssrSearch:void 0,ssrContext:void 0,hrefs:t=>t,aroundNav:(t,r,s)=>t(r,s)},Nb=q.createContext(Db),vc=()=>q.useContext(Nb),Sx={};q.createContext(Sx);const Xp=t=>{const[r,s]=t.hook(t);return[xx(t.base,r),Gp((o,l)=>t.aroundNav(s,wx(o,t.base),l))]},Cb=()=>Xp(vc()),Tx=({children:t,...r})=>{const s=vc(),o=r.hook?Db:s;let l=o;if(r.ssrPath){const[m,y=r.ssrSearch??""]=r.ssrPath.split("?");m&&(r.ssrSearch=y,r.ssrPath=m)}r.hrefs=r.hrefs??r.hook?.hrefs,r.searchHook=r.searchHook??r.hook?.searchHook;let u=q.useRef(o),g=u.current,p=g;for(let m in o){const y=m==="base"?o[m]+(r[m]??""):r[m]??o[m];y!==p[m]&&(g===p&&(u.current=p={...p}),p[m]=y),(y!==o[m]||y!==l[m])&&(l=p)}return q.createElement(Nb.Provider,{value:l},t)},Ta=q.forwardRef((t,r)=>{const s=vc(),[o,l]=Xp(s),{to:u="",href:g=u,onClick:p,asChild:m,children:y,className:b,replace:v,state:f,transition:E,...C}=t;return C.onClick=Gp(T=>{T.ctrlKey||T.metaKey||T.altKey||T.shiftKey||T.button!==0||(p?.(T),T.defaultPrevented||(T.preventDefault(),l(g,t)))}),C.href=s.hrefs(g[0]==="~"?g.slice(1):s.base+g,s),b!==void 0&&(C.className=b?.call?b(o===g):b),r&&(C.ref=r),m&&q.isValidElement(y)?q.cloneElement(y,C):q.createElement("a",C,y)}),Ax=t=>{const{to:r,href:s=r}=t,o=vc(),[,l]=Xp(o),u=Gp(()=>l(r||s,t)),{ssrContext:g}=o;return Sb(()=>{u()},[]),g&&(g.redirectTo=r),null},Rb=`To use an existing Clerk app, run:
npx clerk@latest link
npx clerk@latest env pull

For production keys, run:
npx clerk@latest env pull --instance prod`,_b="Or copy keys from https://dashboard.clerk.com/~/api-keys into your .env file.",ay=`To create a new Clerk app, run:
npx clerk@latest init

'npx clerk@latest init' does not need a Clerk account and writes temporary dev keys.

${Rb}

${_b}`,Dx=`${Rb}

${_b}`,Nx=Object.freeze({InvalidProxyUrlErrorMessage:"The proxyUrl passed to Clerk is invalid. The expected value for proxyUrl is an absolute URL or a relative path with a leading '/'. (key={{url}})",InvalidPublishableKeyErrorMessage:`The publishableKey passed to Clerk is invalid (key={{key}}, expected format: pk_test_... or pk_live_...).

${ay}`,MissingPublishableKeyErrorMessage:`Clerk keys are missing from your environment.

${ay}`,MissingSecretKeyErrorMessage:`Missing secretKey.

${Dx}`,MissingClerkProvider:"{{source}} can only be used within the <ClerkProvider /> component. Learn more: https://clerk.com/docs/components/clerk-provider"});function Ib({packageName:t,customMessages:r}){let s=t;function o(u,g){if(!g)return`${s}: ${u}`;let p=u;const m=u.matchAll(/{{([a-zA-Z0-9-_]+)}}/g);for(const y of m){const b=(g[y[1]]||"").toString();p=p.replace(`{{${y[1]}}}`,b)}return`${s}: ${p}`}const l={...Nx,...r};return{setPackageName({packageName:u}){return typeof u=="string"&&(s=u),this},setMessages({customMessages:u}){return Object.assign(l,u||{}),this},throwInvalidPublishableKeyError(u){throw new Error(o(l.InvalidPublishableKeyErrorMessage,u))},throwInvalidProxyUrl(u){throw new Error(o(l.InvalidProxyUrlErrorMessage,u))},throwMissingPublishableKeyError(){throw new Error(o(l.MissingPublishableKeyErrorMessage))},throwMissingSecretKeyError(){throw new Error(o(l.MissingSecretKeyErrorMessage))},throwMissingClerkProviderError(u){throw new Error(o(l.MissingClerkProvider,u))},throw(u){throw new Error(o(u))}}}const Cx=()=>{try{return!1}catch{}return!1},Rx=()=>{try{return!1}catch{}return!1},_x=()=>{try{return!0}catch{}return!1};var ny=Object.prototype.hasOwnProperty;function ry(t,r,s){for(s of t.keys())if(Ai(s,r))return s}function Ai(t,r){var s,o,l;if(t===r)return!0;if(t&&r&&(s=t.constructor)===r.constructor){if(s===Date)return t.getTime()===r.getTime();if(s===RegExp)return t.toString()===r.toString();if(s===Array){if((o=t.length)===r.length)for(;o--&&Ai(t[o],r[o]););return o===-1}if(s===Set){if(t.size!==r.size)return!1;for(o of t)if(l=o,l&&typeof l=="object"&&(l=ry(r,l),!l)||!r.has(l))return!1;return!0}if(s===Map){if(t.size!==r.size)return!1;for(o of t)if(l=o[0],l&&typeof l=="object"&&(l=ry(r,l),!l)||!Ai(o[1],r.get(l)))return!1;return!0}if(s===ArrayBuffer)t=new Uint8Array(t),r=new Uint8Array(r);else if(s===DataView){if((o=t.byteLength)===r.byteLength)for(;o--&&t.getInt8(o)===r.getInt8(o););return o===-1}if(ArrayBuffer.isView(t)){if((o=t.byteLength)===r.byteLength)for(;o--&&t[o]===r[o];);return o===-1}if(!s||typeof t=="object"){o=0;for(s in t)if(ny.call(t,s)&&++o&&!ny.call(r,s)||!(s in r)||!Ai(t[s],r[s]))return!1;return Object.keys(r).length===o}}return t!==t&&r!==r}function Ix(t,r){if(!t)throw typeof r=="string"?new Error(r):new Error(`${r.displayName} not found`)}const go=(t,r)=>{const{assertCtxFn:s=Ix}={},o=re.createContext(void 0);return o.displayName=t,[o,()=>{const g=re.useContext(o);return s(g,`${t} not found`),g.value},()=>{const g=re.useContext(o);return g?g.value:{}}]},[Lx,Px]=go("ClerkInstanceContext");go("InitialStateContext");re.createContext({});go("CheckoutContext");function kx(t){if(!re.useContext(Lx)){if(typeof t=="function"){t();return}throw new Error(`${t} can only be used within the <ClerkProvider /> component.

Possible fixes:
1. Ensure that the <ClerkProvider /> is correctly wrapping your application where this component is used.
2. Check for multiple versions of the \`@clerk/shared\` package in your project. Use a tool like \`npm ls @clerk/shared\` to identify multiple versions, and update your dependencies to only rely on one.

Learn more: https://clerk.com/docs/components/clerk-provider`.trim())}}function Ox(t){const r=function(){};let s;return s=new Proxy(r,{get(o,l){if(l!=="then")return l==="toString"?()=>`[${t}]`:l===Symbol.toPrimitive?()=>0:s},apply(){return s},construct(){return s},has(){return!1},set(){return!1}}),s}Ox("ClerkMockQueryClient");typeof window<"u"?re.useLayoutEffect:re.useEffect;const sy=Ai,jx=t=>{const r=q.useRef(t);return q.useEffect(()=>{r.current=t},[t]),r.current},an=(t,r,s)=>{const o=!!s,l=q.useRef(s);q.useEffect(()=>{l.current=s},[s]),q.useEffect(()=>{if(!o||!t)return()=>{};const u=(...g)=>{l.current&&l.current(...g)};return t.on(r,u),()=>{t.off(r,u)}},[o,r,t,l])},Lb=re.createContext(null);Lb.displayName="ElementsContext";const qx=(t,r)=>{if(!t)throw new Error(`Could not find Elements context; You need to wrap the part of your app that ${r} in an <Elements> provider.`);return t},dc=t=>t!==null&&typeof t=="object",Mx=(t,r,s)=>dc(t)?Object.keys(t).reduce((o,l)=>{const u=!dc(r)||!Pb(t[l],r[l]);return s.includes(l)?(u&&console.warn(`Unsupported prop change: options.${l} is not a mutable property.`),o):u?{...o||{},[l]:t[l]}:o},null):null,oy="[object Object]",Pb=(t,r)=>{if(!dc(t)||!dc(r))return t===r;const s=Array.isArray(t);if(s!==Array.isArray(r))return!1;const o=Object.prototype.toString.call(t)===oy;if(o!==(Object.prototype.toString.call(r)===oy))return!1;if(!o&&!s)return t===r;const l=Object.keys(t),u=Object.keys(r);if(l.length!==u.length)return!1;const g={};for(let v=0;v<l.length;v+=1)g[l[v]]=!0;for(let v=0;v<u.length;v+=1)g[u[v]]=!0;const p=Object.keys(g);if(p.length!==l.length)return!1;const m=t,y=r,b=v=>Pb(m[v],y[v]);return p.every(b)},iy=t=>qx(re.useContext(Lb),t),$x=t=>t.charAt(0).toUpperCase()+t.slice(1),Fx=(t,r)=>{const s=`${$x(t)}Element`,u=r?g=>{iy(`mounts <${s}>`);const{id:p,className:m}=g;return re.createElement("div",{id:p,className:m})}:({id:g,className:p,fallback:m,options:y={},onBlur:b,onFocus:v,onReady:f,onChange:E,onEscape:C,onClick:T,onLoadError:S,onLoaderStart:A,onNetworksChange:I,onConfirm:L,onCancel:N,onShippingAddressChange:x,onShippingRateChange:M})=>{const R=iy(`mounts <${s}>`),P="elements"in R?R.elements:null,[B,ne]=re.useState(null),te=re.useRef(null),F=re.useRef(null),[ce,ve]=q.useState(!1);an(B,"blur",b),an(B,"focus",v),an(B,"escape",C),an(B,"click",T),an(B,"loaderror",S),an(B,"loaderstart",A),an(B,"networkschange",I),an(B,"confirm",L),an(B,"cancel",N),an(B,"shippingaddresschange",x),an(B,"shippingratechange",M),an(B,"change",E);let se;f&&(se=()=>{ve(!0),f(B)}),an(B,"ready",se),re.useLayoutEffect(()=>{if(te.current===null&&F.current!==null&&P){let G=null;P&&(G=P.create(t,y)),te.current=G,ne(G),G&&G.mount(F.current)}},[P,y]);const k=jx(y);return re.useEffect(()=>{if(!te.current)return;const G=Mx(y,k,["paymentRequest"]);G&&"update"in te.current&&te.current.update(G)},[y,k]),re.useLayoutEffect(()=>()=>{if(te.current&&typeof te.current.destroy=="function")try{te.current.destroy(),te.current=null}catch{}},[]),re.createElement(re.Fragment,null,!ce&&m,re.createElement("div",{id:g,style:{height:ce?"unset":"0px",visibility:ce?"visible":"hidden"},className:p,ref:F}))};return u.displayName=s,u.__elementType=t,u};Fx("payment",typeof window>"u");go("PaymentElementContext");go("StripeUtilsContext");const[DD,,Ux]=go("PortalProvider"),Bx=()=>{const t=Ux();return t&&"getContainer"in t&&t.getContainer?t.getContainer:()=>null},Wp=Ib({packageName:"@clerk/react"});function zx(t){Wp.setMessages(t).setPackageName(t)}const Yx=Px,Hx=t=>{kx(()=>{Wp.throwMissingClerkProviderError({source:t})})};var Ec=bb();const Vx=Mi(Ec),Gx=yc({__proto__:null,default:Vx},[Ec]),ja=t=>{Cx()&&console.error(`Clerk: ${t}`)},ly=(t,...r)=>{const s={...t};for(const o of r)delete s[o];return s},Xx=t=>`You've passed multiple children components to <${t}/>. You can only pass a single child component or text.`,Wx="<UserProfile.Page /> component needs to be a direct child of `<UserProfile />` or `<UserButton />`.",Kx="<UserProfile.Link /> component needs to be a direct child of `<UserProfile />` or `<UserButton />`.",Zx="<OrganizationProfile.Page /> component needs to be a direct child of `<OrganizationProfile />` or `<OrganizationSwitcher />`.",Qx="<OrganizationProfile.Link /> component needs to be a direct child of `<OrganizationProfile />` or `<OrganizationSwitcher />`.",Jx=t=>`<${t} /> can only accept <${t}.Page /> and <${t}.Link /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component.`,e1=t=>`Missing props. <${t}.Page /> component requires the following props: url, label, labelIcon, alongside with children to be rendered inside the page.`,t1=t=>`Missing props. <${t}.Link /> component requires the following props: url, label and labelIcon.`,a1="<UserButton /> can only accept <UserButton.UserProfilePage />, <UserButton.UserProfileLink /> and <UserButton.MenuItems /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component.",n1="<UserButton.MenuItems /> component can only accept <UserButton.Action /> and <UserButton.Link /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component.",r1="<UserButton.MenuItems /> component needs to be a direct child of `<UserButton />`.",s1="<UserButton.Action /> component needs to be a direct child of `<UserButton.MenuItems />`.",o1="<UserButton.Link /> component needs to be a direct child of `<UserButton.MenuItems />`.",i1="Missing props. <UserButton.Link /> component requires the following props: href, label and labelIcon.",l1="Missing props. <UserButton.Action /> component requires the following props: label.",$i=t=>r=>{try{return re.Children.only(t)}catch{const s=re.Children.toArray(t);return s.length===1&&re.isValidElement(s[0])?s[0]:Wp.throw(Xx(r))}},Fi=(t,r)=>(t||(t=r),typeof t=="string"&&(t=re.createElement("button",null,t)),t),Ui=t=>(...r)=>{if(t&&typeof t=="function")return t(...r)},Di=t=>{const[r,s]=q.useState(new Map),o=q.useRef(r),l=q.useRef(new Map),u=q.useRef(new Map);o.current=r,l.current=new Map(t.map(p=>[p.id,p.component]));const g=new Set(t.map(p=>p.id));return u.current.forEach((p,m)=>{g.has(m)||u.current.delete(m)}),t.map(p=>{const m=p.id,y=u.current.get(m);if(y)return y;const b=()=>{const f=o.current.get(m),E=l.current.get(m);return f?Ec.createPortal(E,f):null},v={id:p.id,mount:f=>s(E=>new Map(E).set(m,f)),unmount:()=>s(f=>{const E=new Map(f);return E.set(m,null),E}),portal:b};return u.current.set(m,v),v})},ka=(t,r)=>!!t&&re.isValidElement(t)&&t?.type===r,kb=(t,r)=>qb({children:t,reorderItemsLabels:["account","security","billing","apiKeys"],LinkComponent:zi,PageComponent:Bi,MenuItemsComponent:xc,componentName:"UserProfile"},r),Ob=(t,r)=>qb({children:t,reorderItemsLabels:["general","members","billing","apiKeys"],LinkComponent:Tc,PageComponent:Sc,componentName:"OrganizationProfile"},r),jb=t=>{const r=[],s=[Tc,Sc,xc,Bi,zi];return re.Children.forEach(t,o=>{s.some(l=>ka(o,l))||r.push(o)}),r},qb=(t,r)=>{const{children:s,LinkComponent:o,PageComponent:l,MenuItemsComponent:u,reorderItemsLabels:g,componentName:p}=t,{allowForAnyChildren:m=!1}=r||{},y=[],b=new Map;re.Children.forEach(s,L=>{if(!ka(L,l)&&!ka(L,o)&&!ka(L,u)){L&&!m&&ja(Jx(p));return}const{props:N}=L,{children:x,label:M,url:R,labelIcon:P}=N,B=L.key;if(ka(L,l))if(dy(N,g))y.push({label:M});else if(qu(N))y.push({label:M,labelIcon:P,children:x,url:R,portalId:cy("page",N,B,b)});else{ja(e1(p));return}if(ka(L,o))if(Mu(N))y.push({label:M,labelIcon:P,url:R,portalId:cy("link",N,B,b)});else{ja(t1(p));return}});const v=[],f=[],E=[];y.forEach((L,N)=>{if(qu(L)){v.push({component:L.children,id:L.portalId||N}),f.push({component:L.labelIcon,id:L.portalId||N});return}Mu(L)&&E.push({component:L.labelIcon,id:L.portalId||N})});const C=Di(v),T=Di(f),S=Di(E),A=[],I=[];return y.forEach((L,N)=>{if(dy(L,g)){A.push({label:L.label});return}if(qu(L)){const{portal:x,mount:M,unmount:R}=C.find(te=>te.id===(L.portalId||N)),{portal:P,mount:B,unmount:ne}=T.find(te=>te.id===(L.portalId||N));A.push({label:L.label,url:L.url,mount:M,unmount:R,mountIcon:B,unmountIcon:ne}),I.push({key:`content:${L.portalId||N}`,portal:x}),I.push({key:`label:${L.portalId||N}`,portal:P});return}if(Mu(L)){const{portal:x,mount:M,unmount:R}=S.find(P=>P.id===(L.portalId||N));A.push({label:L.label,url:L.url,mountIcon:M,unmountIcon:R}),I.push({key:`label:${L.portalId||N}`,portal:x});return}}),{customPages:A,customPagesPortals:I}},cy=(t,r,s,o)=>{if(s!=null)return`${t}:key:${s}`;const l=`${t}:${r.label}:${r.url}`,u=o.get(l)??0;return o.set(l,u+1),`${l}:${u}`},dy=(t,r)=>{const{children:s,label:o,url:l,labelIcon:u}=t;return!s&&!l&&!u&&r.some(g=>g===o)},qu=t=>{const{children:r,label:s,url:o,labelIcon:l}=t;return!!r&&!!o&&!!l&&!!s},Mu=t=>{const{children:r,label:s,url:o,labelIcon:l}=t;return!r&&!!o&&!!l&&!!s},c1=(t,r)=>d1({children:t,reorderItemsLabels:["manageAccount","signOut"],MenuItemsComponent:xc,MenuActionComponent:$b,MenuLinkComponent:Fb,UserProfileLinkComponent:zi,UserProfilePageComponent:Bi,allowForAnyChildren:r?.allowForAnyChildren??!1}),d1=({children:t,MenuItemsComponent:r,MenuActionComponent:s,MenuLinkComponent:o,UserProfileLinkComponent:l,UserProfilePageComponent:u,reorderItemsLabels:g,allowForAnyChildren:p=!1})=>{const m=[],y=[],b=[],v=new Map;re.Children.forEach(t,S=>{if(!ka(S,r)&&!ka(S,l)&&!ka(S,u)){S&&!p&&ja(a1);return}if(ka(S,l)||ka(S,u))return;const{props:A}=S;re.Children.forEach(A.children,I=>{if(!ka(I,s)&&!ka(I,o)){I&&ja(n1);return}const{props:L}=I,N=I.key,{label:x,labelIcon:M,href:R,onClick:P,open:B}=L;if(ka(I,s))if(uy(L,g))m.push({label:x});else if(Fu(L)){const ne={label:x,labelIcon:M};if(P!==void 0)m.push({...ne,onClick:P,portalId:$u("action",L,N,v)});else if(B!==void 0)m.push({...ne,open:B.startsWith("/")?B:`/${B}`,portalId:$u("action",L,N,v)});else{ja("Custom menu item must have either onClick or open property");return}}else{ja(l1);return}if(ka(I,o))if(Uu(L))m.push({label:x,labelIcon:M,href:R,portalId:$u("link",L,N,v)});else{ja(i1);return}})});const f=[],E=[];m.forEach((S,A)=>{Fu(S)&&f.push({component:S.labelIcon,id:S.portalId||A}),Uu(S)&&E.push({component:S.labelIcon,id:S.portalId||A})});const C=Di(f),T=Di(E);return m.forEach((S,A)=>{if(uy(S,g)&&y.push({label:S.label}),Fu(S)){const{portal:I,mount:L,unmount:N}=C.find(M=>M.id===(S.portalId||A)),x={label:S.label,mountIcon:L,unmountIcon:N};"onClick"in S?x.onClick=S.onClick:"open"in S&&(x.open=S.open),y.push(x),b.push({key:`icon:${S.portalId||A}`,portal:I})}if(Uu(S)){const{portal:I,mount:L,unmount:N}=T.find(x=>x.id===(S.portalId||A));y.push({label:S.label,href:S.href,mountIcon:L,unmountIcon:N}),b.push({key:`icon:${S.portalId||A}`,portal:I})}}),{customMenuItems:y,customMenuItemsPortals:b}},$u=(t,r,s,o)=>{if(s!=null)return`${t}:key:${s}`;const l=r.href||r.open||"",u=`${t}:${r.label}:${l}`,g=o.get(u)??0;return o.set(u,g+1),`${u}:${g}`},uy=(t,r)=>{const{children:s,label:o,onClick:l,labelIcon:u}=t;return!s&&!l&&!u&&r.some(g=>g===o)},Fu=t=>{const{label:r,labelIcon:s,onClick:o,open:l}=t;return!!s&&!!r&&(typeof o=="function"||typeof l=="string")},Uu=t=>{const{label:r,href:s,labelIcon:o}=t;return!!s&&!!o&&!!r},u1=t=>{const r=t?.isReady;return s=>new Promise((o,l)=>{const{root:u=document?.body,selector:g,timeout:p=0}=s;if(!u){l(new Error("No root element provided"));return}let m=u;if(g&&(m=u?.querySelector(g)),r(m,g)){o();return}const y=new MutationObserver(b=>{for(const v of b)if(!m&&g&&(m=u?.querySelector(g)),(t.childList&&v.type==="childList"||t.attributes&&v.type==="attributes")&&r(m,g)){y.disconnect(),o();return}});y.observe(u,t),p>0&&setTimeout(()=>{y.disconnect(),l(new Error(`Timeout waiting for ${g}`))},p)})},p1=u1({childList:!0,subtree:!0,isReady:(t,r)=>!!t?.childElementCount&&t?.matches?.(r)&&t.childElementCount>0});function ha(t,r){const s=q.useRef(),[o,l]=q.useState("rendering");return q.useEffect(()=>{if(!t)throw new Error("Clerk: no component name provided, unable to detect mount.");if(typeof window<"u"&&!s.current){const u=`[data-clerk-component="${t}"]`,g=r?.selector;s.current=p1({selector:g?u+g:u}).then(()=>{l("rendered")}).catch(()=>{l("error")})}},[t,r?.selector]),o}const Ql=t=>"mount"in t,py=t=>"open"in t,fy=t=>t?.map(({mountIcon:r,unmountIcon:s,...o})=>o);var Jt=class extends re.PureComponent{constructor(...t){super(...t),this.rootRef=re.createRef()}componentDidUpdate(t){if(!Ql(t)||!Ql(this.props))return;const r=ly(t.props||{},"customPages","customMenuItems","children"),s=ly(this.props.props||{},"customPages","customMenuItems","children"),o=t.props?.customPages?.length!==this.props.props?.customPages?.length,l=t.props?.customMenuItems?.length!==this.props.props?.customMenuItems?.length,u=fy(t.props?.customMenuItems),g=fy(this.props.props?.customMenuItems);(!sy(r,s)||!sy(u,g)||o||l)&&this.rootRef.current&&this.props.updateProps({node:this.rootRef.current,props:this.props.props})}componentDidMount(){this.rootRef.current&&(Ql(this.props)&&this.props.mount(this.rootRef.current,this.props.props),py(this.props)&&this.props.open(this.props.props))}componentWillUnmount(){this.rootRef.current&&(Ql(this.props)&&this.props.unmount(this.rootRef.current),py(this.props)&&this.props.close())}render(){const{hideRootHtmlElement:t=!1}=this.props,r={ref:this.rootRef,...this.props.rootProps,...this.props.component&&{"data-clerk-component":this.props.component}};return re.createElement(re.Fragment,null,!t&&re.createElement("div",r),this.props.children)}};const lt=(t,r)=>{const s=(typeof r=="string"?r:r?.component)||t.displayName||t.name||"Component";t.displayName=s;const o=typeof r=="string"?void 0:r,l=u=>{Hx(s||"withClerk");const g=Yx(),p=Bx();return!g.loaded&&!o?.renderWhileLoading?null:re.createElement(t,{getContainer:p,...u,component:s,clerk:g})};return l.displayName=`withClerk(${s})`,l},wc=t=>re.createElement(re.Fragment,null,t?.customPagesPortals?.map(({key:r,portal:s})=>q.createElement(s,{key:r})),t?.customMenuItemsPortals?.map(({key:r,portal:s})=>q.createElement(s,{key:r})));lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,t.loaded&&re.createElement(Jt,{component:r,mount:t.mountSignIn,unmount:t.unmountSignIn,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"SignIn",renderWhileLoading:!0});lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,t.loaded&&re.createElement(Jt,{component:r,mount:t.mountSignUp,unmount:t.unmountSignUp,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"SignUp",renderWhileLoading:!0});function Bi({children:t}){return ja(Wx),re.createElement(re.Fragment,null,t)}function zi({children:t}){return ja(Kx),re.createElement(re.Fragment,null,t)}const f1=lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}},{customPages:g,customPagesPortals:p}=kb(o.children);return re.createElement(re.Fragment,null,l&&s,re.createElement(Jt,{component:r,mount:t.mountUserProfile,unmount:t.unmountUserProfile,updateProps:t.__internal_updateProps,props:{...o,customPages:g},rootProps:u},re.createElement(wc,{customPagesPortals:p})))},{component:"UserProfile",renderWhileLoading:!0});Object.assign(f1,{Page:Bi,Link:zi});const Mb=q.createContext({mount:()=>{},unmount:()=>{},updateProps:()=>{}}),h1=lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}},{customPages:g,customPagesPortals:p}=kb(o.children,{allowForAnyChildren:!!o.__experimental_asProvider}),m={...o.userProfileProps,customPages:g},{customMenuItems:y,customMenuItemsPortals:b}=c1(o.children,{allowForAnyChildren:!!o.__experimental_asProvider}),v=jb(o.children),f={mount:t.mountUserButton,unmount:t.unmountUserButton,updateProps:t.__internal_updateProps,props:{...o,userProfileProps:m,customMenuItems:y}},E={customPagesPortals:p,customMenuItemsPortals:b};return re.createElement(Mb.Provider,{value:f},l&&s,t.loaded&&re.createElement(Jt,{component:r,...f,hideRootHtmlElement:!!o.__experimental_asProvider,rootProps:u},o.__experimental_asProvider?v:null,re.createElement(wc,E)))},{component:"UserButton",renderWhileLoading:!0});function xc({children:t}){return ja(r1),re.createElement(re.Fragment,null,t)}function $b({children:t}){return ja(s1),re.createElement(re.Fragment,null,t)}function Fb({children:t}){return ja(o1),re.createElement(re.Fragment,null,t)}function g1(t){const r=q.useContext(Mb),s={...r,props:{...r.props,...t}};return re.createElement(Jt,s)}Object.assign(h1,{UserProfilePage:Bi,UserProfileLink:zi,MenuItems:xc,Action:$b,Link:Fb,__experimental_Outlet:g1});function Sc({children:t}){return ja(Zx),re.createElement(re.Fragment,null,t)}function Tc({children:t}){return ja(Qx),re.createElement(re.Fragment,null,t)}const m1=lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}},{customPages:g,customPagesPortals:p}=Ob(o.children);return re.createElement(re.Fragment,null,l&&s,t.loaded&&re.createElement(Jt,{component:r,mount:t.mountOrganizationProfile,unmount:t.unmountOrganizationProfile,updateProps:t.__internal_updateProps,props:{...o,customPages:g},rootProps:u},re.createElement(wc,{customPagesPortals:p})))},{component:"OrganizationProfile",renderWhileLoading:!0});Object.assign(m1,{Page:Sc,Link:Tc});lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,t.loaded&&re.createElement(Jt,{component:r,mount:t.mountCreateOrganization,unmount:t.unmountCreateOrganization,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"CreateOrganization",renderWhileLoading:!0});const Ub=q.createContext({mount:()=>{},unmount:()=>{},updateProps:()=>{}}),y1=lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}},{customPages:g,customPagesPortals:p}=Ob(o.children,{allowForAnyChildren:!!o.__experimental_asProvider}),m={...o.organizationProfileProps,customPages:g},y=jb(o.children),b={mount:t.mountOrganizationSwitcher,unmount:t.unmountOrganizationSwitcher,updateProps:t.__internal_updateProps,props:{...o,organizationProfileProps:m},rootProps:u,component:r};return t.__experimental_prefetchOrganizationSwitcher(),re.createElement(Ub.Provider,{value:b},re.createElement(re.Fragment,null,l&&s,t.loaded&&re.createElement(Jt,{...b,hideRootHtmlElement:!!o.__experimental_asProvider},o.__experimental_asProvider?y:null,re.createElement(wc,{customPagesPortals:p}))))},{component:"OrganizationSwitcher",renderWhileLoading:!0});function b1(t){const r=q.useContext(Ub),s={...r,props:{...r.props,...t}};return re.createElement(Jt,s)}Object.assign(y1,{OrganizationProfilePage:Sc,OrganizationProfileLink:Tc,__experimental_Outlet:b1});lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,t.loaded&&re.createElement(Jt,{component:r,mount:t.mountOrganizationList,unmount:t.unmountOrganizationList,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"OrganizationList",renderWhileLoading:!0});lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,t.loaded&&re.createElement(Jt,{component:r,open:t.openGoogleOneTap,close:t.closeGoogleOneTap,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"GoogleOneTap",renderWhileLoading:!0});lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,t.loaded&&re.createElement(Jt,{component:r,mount:t.mountWaitlist,unmount:t.unmountWaitlist,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"Waitlist",renderWhileLoading:!0});lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r,{selector:'[data-component-status="ready"]'})==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,t.loaded&&re.createElement(Jt,{component:r,mount:t.mountPricingTable,unmount:t.unmountPricingTable,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"PricingTable",renderWhileLoading:!0});lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,t.loaded&&re.createElement(Jt,{component:r,mount:t.mountAPIKeys,unmount:t.unmountAPIKeys,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"ApiKeys",renderWhileLoading:!0});lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,t.loaded&&re.createElement(Jt,{component:r,mount:t.__internal_mountOAuthConsent,unmount:t.__internal_unmountOAuthConsent,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"OAuthConsent",renderWhileLoading:!0});lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,t.loaded&&re.createElement(Jt,{component:r,mount:t.__internal_mountOAuthDeviceVerification,unmount:t.__internal_unmountOAuthDeviceVerification,updateProps:g=>{t.__internal_updateProps(g)},props:o,rootProps:u}))},{component:"OAuthDeviceVerification",renderWhileLoading:!0});lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,t.loaded&&re.createElement(Jt,{component:r,mount:t.mountUserAvatar,unmount:t.unmountUserAvatar,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"UserAvatar",renderWhileLoading:!0});lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,t.loaded&&re.createElement(Jt,{component:r,mount:t.mountTaskChooseOrganization,unmount:t.unmountTaskChooseOrganization,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"TaskChooseOrganization",renderWhileLoading:!0});lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,t.loaded&&re.createElement(Jt,{component:r,mount:t.mountTaskResetPassword,unmount:t.unmountTaskResetPassword,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"TaskResetPassword",renderWhileLoading:!0});lt(({clerk:t,component:r,fallback:s,...o})=>{const l=ha(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return re.createElement(re.Fragment,null,l&&s,t.loaded&&re.createElement(Jt,{component:r,mount:t.mountTaskSetupMFA,unmount:t.unmountTaskSetupMFA,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"TaskSetupMFA",renderWhileLoading:!0});const v1=Ib({packageName:"@clerk/shared"});function E1(t){v1.setPackageName({packageName:t})}const hy=new Set,Ac=(t,r,s)=>{const o=Rx()||_x(),l=t;hy.has(l)||o||(hy.add(l),console.warn(`Clerk - DEPRECATION WARNING: "${t}" is deprecated and will be removed in the next major release.
${r}`))};function w1(t){const r=t.match(/^(\d+)\.(\d+)\.(\d+)/);if(!r)return null;const[,s,o,l]=r;return{major:parseInt(s,10),minor:parseInt(o,10),patch:parseInt(l,10)}}function x1(t,r){const{major:s,minor:o,patch:l}=t;return r.some(([u,g,p,m])=>s!==u?!1:p===-1?o>g||o===g&&l>=m:o===p&&l>=m)}function S1(t,r){const s=w1(t);return s?x1(s,r):!1}lt(({clerk:t,...r})=>{const{client:s,session:o}=t,l=(s.signedInSessions?.length??0)>0;return re.useEffect(()=>{o===null&&l?t.redirectToAfterSignOut():t.redirectToSignIn(r)},[]),null},"RedirectToSignIn");lt(({clerk:t,...r})=>(re.useEffect(()=>{t.redirectToSignUp(r)},[]),null),"RedirectToSignUp");lt(({clerk:t,...r})=>(re.useEffect(()=>{t.redirectToTasks(r)},[]),null),"RedirectToTasks");lt(({clerk:t})=>(re.useEffect(()=>{Ac("RedirectToUserProfile","Use the `redirectToUserProfile()` method instead."),t.redirectToUserProfile()},[]),null),"RedirectToUserProfile");lt(({clerk:t})=>(re.useEffect(()=>{Ac("RedirectToOrganizationProfile","Use the `redirectToOrganizationProfile()` method instead."),t.redirectToOrganizationProfile()},[]),null),"RedirectToOrganizationProfile");lt(({clerk:t})=>(re.useEffect(()=>{Ac("RedirectToCreateOrganization","Use the `redirectToCreateOrganization()` method instead."),t.redirectToCreateOrganization()},[]),null),"RedirectToCreateOrganization");lt(({clerk:t,...r})=>(re.useEffect(()=>{t.handleRedirectCallback(r)},[]),null),"AuthenticateWithRedirectCallback");typeof globalThis.__BUILD_DISABLE_RHC__>"u"&&(globalThis.__BUILD_DISABLE_RHC__=!1);function T1(){try{return S1(re.version,[[18,0,-1,0],[19,0,0,3],[19,1,1,4],[19,2,2,3],[19,3,3,0]])}catch{return!1}}T1();typeof window<"u"&&!window.global&&(window.global=typeof global>"u"?window:global);if(globalThis.__clerkSharedModules){const t=globalThis.__clerkSharedModules.react?.version;t&&t!==q.version&&console.warn(`[@clerk/ui/register] React version mismatch detected. Already registered: ${t}, current import: ${q.version}. This may cause issues with the shared @clerk/ui variant.`)}else globalThis.__clerkSharedModules={react:vb,"react-dom":Gx,"react-dom/client":sw,"react/jsx-runtime":Z0};lt(({clerk:t,children:r,...s})=>{const{appearance:o,getContainer:l,component:u,...g}=s;r=Fi(r,"Invite members");const p=$i(r)("InviteMembersButton"),m=()=>t.openInviteMembers({appearance:o,getContainer:l}),b={...g,onClick:async v=>(p&&typeof p=="object"&&"props"in p&&await Ui(p.props.onClick)(v),m())};return re.cloneElement(p,b)},{component:"InviteMembersButton",renderWhileLoading:!0});lt(({clerk:t,children:r,...s})=>{const{appearance:o,getContainer:l,component:u,signUpFallbackRedirectUrl:g,forceRedirectUrl:p,fallbackRedirectUrl:m,signUpForceRedirectUrl:y,mode:b,initialValues:v,withSignUp:f,oauthFlow:E,...C}=s;r=Fi(r,"Sign in");const T=$i(r)("SignInButton"),S=()=>{const L={forceRedirectUrl:p,fallbackRedirectUrl:m,signUpFallbackRedirectUrl:g,signUpForceRedirectUrl:y,initialValues:v,withSignUp:f,oauthFlow:E};return b==="modal"?t.openSignIn({...L,appearance:o,getContainer:l}):t.redirectToSignIn({...L,signInFallbackRedirectUrl:m,signInForceRedirectUrl:p})},I={...C,onClick:async L=>(T&&typeof T=="object"&&"props"in T&&await Ui(T.props.onClick)(L),S())};return re.cloneElement(T,I)},{component:"SignInButton",renderWhileLoading:!0});lt(({clerk:t,children:r,...s})=>{const{redirectUrl:o,getContainer:l,component:u,...g}=s;r=Fi(r,"Sign in with Metamask");const p=$i(r)("SignInWithMetamaskButton"),m=async()=>{async function v(){await t.authenticateWithMetamask({redirectUrl:o||void 0})}v()},b={...g,onClick:async v=>(await Ui(p.props.onClick)(v),m())};return re.cloneElement(p,b)},{component:"SignInWithMetamask",renderWhileLoading:!0});lt(({clerk:t,children:r,...s})=>{const{redirectUrl:o="/",sessionId:l,signOutOptions:u,getContainer:g,component:p,...m}=s;u&&Ac("SignOutButton `signOutOptions`","Use the `redirectUrl` and `sessionId` props directly instead."),r=Fi(r,"Sign out");const y=$i(r)("SignOutButton"),b=()=>t.signOut({redirectUrl:o,...l!==void 0&&{sessionId:l},...u}),f={...m,onClick:async E=>(await Ui(y.props.onClick)(E),b())};return re.cloneElement(y,f)},{component:"SignOutButton",renderWhileLoading:!0});lt(({clerk:t,children:r,...s})=>{const{appearance:o,unsafeMetadata:l,getContainer:u,component:g,fallbackRedirectUrl:p,forceRedirectUrl:m,signInFallbackRedirectUrl:y,signInForceRedirectUrl:b,mode:v,initialValues:f,oauthFlow:E,...C}=s;r=Fi(r,"Sign up");const T=$i(r)("SignUpButton"),S=()=>{const L={fallbackRedirectUrl:p,forceRedirectUrl:m,signInFallbackRedirectUrl:y,signInForceRedirectUrl:b,initialValues:f,oauthFlow:E};return v==="modal"?t.openSignUp({...L,appearance:o,unsafeMetadata:l,getContainer:u}):t.redirectToSignUp({...L,signUpFallbackRedirectUrl:p,signUpForceRedirectUrl:m})},I={...C,onClick:async L=>(T&&typeof T=="object"&&"props"in T&&await Ui(T.props.onClick)(L),S())};return re.cloneElement(T,I)},{component:"SignUpButton",renderWhileLoading:!0});zx({packageName:"@clerk/react"});E1("@clerk/react");var Bu={exports:{}};const mo=t=>({...t,__type:"prebuilt_appearance"}),A1=Object.freeze(Object.defineProperty({__proto__:null,experimental_createTheme:mo},Symbol.toStringTag,{value:"Module"})),D1=yb(A1),Bb=mo({name:"dark",variables:{colorBackground:"#212126",colorNeutral:"white",colorPrimary:"#ffffff",colorPrimaryForeground:"black",colorForeground:"white",colorInputForeground:"white",colorInput:"#26262B"},elements:{providerIcon__apple:{filter:"invert(1)"},providerIcon__github:{filter:"invert(1)"},providerIcon__okx_wallet:{filter:"invert(1)"},providerIcon__vercel:{filter:"invert(1)"},activeDeviceIcon:{"--cl-chassis-bottom":"#d2d2d2","--cl-chassis-back":"#e6e6e6","--cl-chassis-screen":"#e6e6e6","--cl-screen":"#111111"}}}),N1=mo({name:"shadesOfPurple",baseTheme:Bb,variables:{colorBackground:"#3f3c77",colorPrimary:"#f8d80d",colorPrimaryForeground:"#38375f",colorInputForeground:"#a1fdfe",colorShimmer:"rgba(161,253,254,0.36)"}}),$r={boxShadow:"3px 3px 0px #000",border:"2px solid #000","&:focus":{boxShadow:"4px 4px 0px #000",border:"2px solid #000",transform:"scale(1.01)"},"&:active":{boxShadow:"2px 2px 0px #000",transform:"translate(1px)"}},hs={boxShadow:"3px 3px 0px #000",border:"2px solid #000"},C1=mo({name:"neobrutalism",simpleStyles:!0,variables:{colorPrimary:"#DF1B1B",colorShimmer:"rgba(255,255,255,0.64)",fontWeight:{normal:500,medium:600,bold:700}},elements:{cardBox:{boxShadow:"7px 7px 0px #000",border:"3px solid #000"},card:{borderRadius:"0"},headerSubtitle:{color:"#212126"},alternativeMethodsBlockButton:$r,socialButtonsIconButton:{...$r},selectButton:{...$r,...hs,transition:"all 0.2s ease-in-out","&:focus":{boxShadow:"4px 4px 0px #000",border:"2px solid #000",transform:"scale(1.01)"}},socialButtonsBlockButton:{...$r,color:"#212126"},profileSectionPrimaryButton:$r,profileSectionItem:{color:"#212126"},avatarImageActionsUpload:$r,menuButton:hs,menuList:hs,formButtonPrimary:$r,navbarButton:$r,formFieldAction:{fontWeight:"700"},formFieldInput:{...hs,transition:"all 0.2s ease-in-out","&:focus":{boxShadow:"4px 4px 0px #000",border:"2px solid #000",transform:"scale(1.01)"},"&:hover":{...hs,transform:"scale(1.01)"}},table:hs,tableHead:{color:"#212126"},dividerLine:{background:"#000"},dividerText:{fontWeight:"700",color:"#212126"},footer:{background:"#fff","& div":{color:"#212126"}},footerActionText:{color:"#212126"},footerActionLink:{fontWeight:"700",borderBottom:"3px solid","&:focus":{boxShadow:"none"}},actionCard:{...hs},badge:{border:"1px solid #000",background:"#fff",color:"#212126"}}}),R1=mo({name:"shadcn",cssLayerName:"components",variables:{colorBackground:"var(--card)",colorDanger:"var(--destructive)",colorForeground:"var(--card-foreground)",colorInput:"var(--input)",colorInputForeground:"var(--card-foreground)",colorModalBackdrop:"var(--color-black)",colorMuted:"var(--muted)",colorMutedForeground:"var(--muted-foreground)",colorNeutral:"var(--foreground)",colorPrimary:"var(--primary)",colorPrimaryForeground:"var(--primary-foreground)",colorRing:"var(--ring)",fontWeight:{normal:"var(--font-weight-normal)",medium:"var(--font-weight-medium)",semibold:"var(--font-weight-semibold)",bold:"var(--font-weight-semibold)"}},elements:{input:"bg-transparent dark:bg-input/30",cardBox:"shadow-sm border",popoverBox:"shadow-sm border",button:{'&[data-variant="solid"]::after':{display:"none"}},providerIcon__apple:"dark:invert",providerIcon__github:"dark:invert",providerIcon__okx_wallet:"dark:invert",providerIcon__vercel:"dark:invert"}}),_1=mo({name:"simple",simpleStyles:!0}),I1=Object.freeze(Object.defineProperty({__proto__:null,dark:Bb,experimental__simple:_1,neobrutalism:C1,shadcn:R1,shadesOfPurple:N1},Symbol.toStringTag,{value:"Module"})),L1=yb(I1);var gy;function P1(){return gy||(gy=1,(function(t){var r=Object.defineProperty,s=Object.getOwnPropertyDescriptor,o=Object.getOwnPropertyNames,l=Object.prototype.hasOwnProperty,u=(y,b,v,f)=>{if(b&&typeof b=="object"||typeof b=="function")for(let E of o(b))!l.call(y,E)&&E!==v&&r(y,E,{get:()=>b[E],enumerable:!(f=s(b,E))||f.enumerable});return y},g=(y,b,v)=>(u(y,b,"default"),v&&u(v,b,"default")),p=y=>u(r({},"__esModule",{value:!0}),y),m={};t.exports=p(m),g(m,D1,t.exports),g(m,L1,t.exports)})(Bu)),Bu.exports}P1();function my(t){if(t instanceof Error)return t;if(typeof t=="string")return new Error(t);try{return new Error(JSON.stringify(t))}catch{return new Error(String(t))}}function k1({error:t,resetError:r}){return c.jsx("div",{className:"min-h-screen w-full flex items-center justify-center bg-gray-50 p-6",children:c.jsxs("div",{className:"max-w-lg w-full text-center",children:[c.jsx("h1",{className:"text-xl font-semibold text-gray-900",children:"Something went wrong"}),c.jsx("p",{className:"mt-2 text-sm text-gray-600",children:"This part of the app hit an error. The rest of the app is still running."}),null,c.jsx("button",{type:"button",onClick:r,className:"mt-4 rounded bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-700",children:"Try again"})]})})}class O1 extends q.Component{state={error:null};static getDerivedStateFromError(r){return{error:my(r)}}componentDidCatch(r,s){console.error("ErrorBoundary caught an error:",my(r),s.componentStack)}componentDidUpdate(r){this.state.error!==null&&r.resetKey!==this.props.resetKey&&this.resetError()}resetError=()=>{this.setState({error:null})};render(){const{error:r}=this.state;if(r===null)return this.props.children;const s=this.props.FallbackComponent??k1;return c.jsx(s,{error:r,resetError:this.resetError})}}function j1({showLocalChip:t=!0}){const[r,s]=q.useState(""),[,o]=Cb(),l=u=>{u.preventDefault(),r&&o(`/workspace/${r}`)};return c.jsxs("main",{className:"chooser-page",children:[c.jsxs("header",{className:"chooser-top",children:[c.jsxs(Ta,{href:"/",className:"studio-wordmark","aria-label":"Mapping Studio home","data-testid":"link-home",children:[c.jsx("span",{className:"wordmark-icon",children:"PM"})," Mapping Studio"]}),t&&c.jsxs("span",{className:"local-chip",children:[c.jsx("span",{className:"local-dot"}),"Browser-local workspace"]})]}),c.jsxs("section",{className:"chooser-content","aria-labelledby":"chooser-title",children:[c.jsxs("div",{className:"chooser-intro",children:[c.jsx("div",{className:"eyebrow",children:"Engineering workspace"}),c.jsx("h1",{id:"chooser-title",children:"Choose a discipline"}),c.jsx("p",{children:"Keep drawing groups organized and traceable on this device."})]}),c.jsxs("form",{className:"discipline-picker",onSubmit:l,"data-testid":"form-discipline-picker",children:[c.jsxs("div",{className:"discipline-field",children:[c.jsx("label",{htmlFor:"discipline-select",children:"Drawing type"}),c.jsxs("div",{className:"discipline-select-control",children:[c.jsxs("select",{id:"discipline-select",value:r,onChange:u=>s(u.target.value),"aria-label":"Drawing type","data-testid":"select-discipline",children:[c.jsx("option",{value:"",disabled:!0,children:"Select PFD or P&ID"}),c.jsx("option",{value:"pfd",children:"PFD — Process Flow Diagram"}),c.jsx("option",{value:"pid",children:"P&ID — Piping and Instrumentation Diagram"})]}),c.jsx(Yr,{size:17,"aria-hidden":"true"})]})]}),c.jsxs("button",{className:"btn primary discipline-submit",type:"submit",disabled:!r,"data-testid":"button-open-discipline",children:["Open workspace ",c.jsx(mw,{size:16,"aria-hidden":"true"})]})]}),c.jsxs("div",{className:"chooser-foot",children:[c.jsx(fr,{size:15}),c.jsxs("span",{children:[c.jsx("strong",{children:"Stored in this browser only."})," Nothing is uploaded or shared."]})]})]}),c.jsxs("footer",{className:"chooser-footer",children:[c.jsx("span",{children:"LOCAL-FIRST ENGINEERING WORKSPACE"}),c.jsx("span",{children:"PDFs and project data stay in this browser"}),c.jsx("span",{children:"© 2026 gaurav.cbiindia"})]})]})}function q1(){return c.jsx("main",{className:"chooser-page not-found",children:c.jsxs("div",{className:"not-found-card",children:[c.jsx("div",{className:"eyebrow",children:"Page not found"}),c.jsx("h1",{children:"This workspace does not exist."}),c.jsx(Ta,{href:"/",className:"btn primary","data-testid":"link-not-found-home",children:"Return to disciplines"})]})})}const Kp="pid-mapping-studio:hierarchies:v2",zb="pid-mapping-studio:hierarchies:v1",fo=80,M1=128,$1=5e3,F1=64;class Ni extends Error{rawValue;constructor(r,s=null){super(r),this.name="HierarchyLoadError",this.rawValue=s}}function lp(){return{version:2,pfd:[],pid:[]}}function Zp(t,r){return Object.keys(t).length===r.length&&r.every(o=>Object.prototype.hasOwnProperty.call(t,o))}function uc(t,r,s=new Set){let o=0;const l=(u,g)=>{if(g>F1)return!1;for(const p of u){if(!p||typeof p!="object"||Array.isArray(p))return!1;const m=p;if(!Zp(m,r?["id","name","kind","expanded","children"]:["id","name","expanded","children"])||typeof m.id!="string"||m.id.length===0||m.id.length>M1||typeof m.name!="string"||m.name.trim().length===0||m.name!==m.name.trim()||m.name.length>fo||r&&!["technology","projects","proposals","project","proposal","client","legacy"].includes(String(m.kind))||typeof m.expanded!="boolean"||!Array.isArray(m.children)||s.has(m.id)||(s.add(m.id),o+=1,o>$1||!l(m.children,g+1)))return!1}return!0};return l(t,0)}function Si(t,r){if(t.kind==="legacy")return(r===null||r==="legacy")&&t.children.every(o=>Si(o,"legacy"));const s={technology:null,projects:"technology",proposals:"technology",project:"projects",proposal:"proposals",client:"project"};return t.kind==="client"&&r!=="project"&&r!=="proposal"||t.kind!=="client"&&s[t.kind]!==r?!1:t.kind==="technology"?t.children.filter(o=>o.kind==="projects").length===1&&t.children.filter(o=>o.kind==="proposals").length===1&&t.children.every(o=>Si(o,"technology")):t.kind==="projects"||t.kind==="proposals"?t.children.every(o=>Si(o,t.kind)):t.kind==="project"||t.kind==="proposal"?t.children.every(o=>Si(o,t.kind)):t.children.length===0}function Yb(t){if(!t||typeof t!="object"||Array.isArray(t))return!1;const r=t;if(!Zp(r,["version","pfd","pid"])||r.version!==2||!Array.isArray(r.pfd)||!Array.isArray(r.pid))return!1;const s=new Set;return uc(r.pfd,!0,s)&&uc(r.pid,!0,s)&&[...r.pfd,...r.pid].every(o=>Si(o,null))}function U1(t){if(!t||typeof t!="object"||Array.isArray(t))return!1;const r=t;if(!Zp(r,["version","pfd","pid"])||r.version!==1||!Array.isArray(r.pfd)||!Array.isArray(r.pid))return!1;const s=new Set;return uc(r.pfd,!1,s)&&uc(r.pid,!1,s)}function cp(t){return t.map(r=>({id:r.id,name:r.name,kind:"legacy",expanded:r.expanded,children:cp(r.children)}))}function B1(t){return{version:2,pfd:cp(t.pfd),pid:cp(t.pid)}}function z1(){let t;try{t=window.localStorage.getItem(Kp),t===null&&(t=window.localStorage.getItem(zb))}catch{throw new Ni("Saved groups could not be read from browser storage.")}if(t===null)return lp();let r;try{r=JSON.parse(t)}catch{throw new Ni("Saved group data is not valid JSON.",t)}if(Yb(r))return r;if(U1(r))return B1(r);throw new Ni("Saved group data is malformed or uses an unsupported format.",t)}function Y1(t){if(!Yb(t))throw new Error("Groups could not be saved because the hierarchy is invalid.");window.localStorage.setItem(Kp,JSON.stringify(t))}function rc(t,r,s){return t.map(o=>o.id===r?s(o):{...o,children:rc(o.children,r,s)})}function Hb(t,r){return t.filter(s=>s.id!==r).map(s=>({...s,children:Hb(s.children,r)}))}function Vb(t,r){return r?t.id===r||t.children.some(s=>Vb(s,r)):!1}function dp(t){return t.reduce((r,s)=>r+1+dp(s.children),0)}function up(t,r){if(!r)return null;for(const s of t){if(s.id===r)return s;const o=up(s.children,r);if(o)return o}return null}function Gb(t,r,s){return t.flatMap(o=>{const l=r?`${r} / ${o.name}`:o.name;return[...s(o)?[{id:o.id,label:l}]:[],...Gb(o.children,l,s)]})}function Xb(t){return Gb(t,"",r=>r.kind==="client"||r.kind==="legacy")}function H1(t,r,s){const o=r.technology.trim(),l=r.project.trim(),u=r.client.trim();if(!o||!l||!u||[o,l,u].some(T=>T.length>fo))throw new Error(`Technology, project and client names must each be 1–${fo} characters.`);const g=(T,S)=>T.localeCompare(S,void 0,{sensitivity:"accent"})===0,p=t.find(T=>T.kind==="technology"&&g(T.name,o)),m=p?.children.find(T=>T.kind==="projects"),y=m?.children.find(T=>T.kind==="project"&&g(T.name,l)),b=y?.children.find(T=>T.kind==="client"&&g(T.name,u));if(b)return{groups:t,clientId:b.id};const v={id:s(),name:u,kind:"client",expanded:!0,children:[]};if(!p){const T={id:s(),name:l,kind:"project",expanded:!0,children:[v]},S={id:s(),name:o,kind:"technology",expanded:!0,children:[{id:s(),name:"Projects",kind:"projects",expanded:!0,children:[T]},{id:s(),name:"Proposals",kind:"proposals",expanded:!0,children:[]}]};return{groups:[...t,S],clientId:v.id}}if(!m)throw new Error("The selected technology is missing its Projects folder.");const f=y?{...y,expanded:!0,children:[...y.children,v]}:{id:s(),name:l,kind:"project",expanded:!0,children:[v]},E={...m,expanded:!0,children:y?m.children.map(T=>T.id===y.id?f:T):[...m.children,f]},C={...p,expanded:!0,children:p.children.map(T=>T.id===m.id?E:T)};return{groups:t.map(T=>T.id===p.id?C:T),clientId:v.id}}const V1="modulepreload",G1=function(t){return"/pid-mapping-studio-app/"+t},yy={},Dn=function(r,s,o){let l=Promise.resolve();if(s&&s.length>0){let m=function(y){return Promise.all(y.map(b=>Promise.resolve(b).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};document.getElementsByTagName("link");const g=document.querySelector("meta[property=csp-nonce]"),p=g?.nonce||g?.getAttribute("nonce");l=m(s.map(y=>{if(y=G1(y),y in yy)return;yy[y]=!0;const b=y.endsWith(".css"),v=b?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${y}"]${v}`))return;const f=document.createElement("link");if(f.rel=b?"stylesheet":V1,b||(f.as="script"),f.crossOrigin="",f.href=y,p&&f.setAttribute("nonce",p),document.head.appendChild(f),b)return new Promise((E,C)=>{f.addEventListener("load",E),f.addEventListener("error",()=>C(new Error(`Unable to preload CSS for ${y}`)))})}))}function u(g){const p=new Event("vite:preloadError",{cancelable:!0});if(p.payload=g,window.dispatchEvent(p),!p.defaultPrevented)throw g}return l.then(g=>{for(const p of g||[])p.status==="rejected"&&u(p.reason);return r().catch(u)})};async function X1(){const[t,r]=await Promise.all([Dn(()=>import("./pdf-TYrZqVzP.js"),[]),Dn(()=>import("./pdf.worker.min-_6FNnbPK.js"),[])]);return t.GlobalWorkerOptions.workerSrc=r.default,t}function W1({fileId:t,alias:r,pageCount:s,page:o,onPageChange:l,loadBytes:u,markers:g=[],onMarkerClick:p}){const m=q.useRef(null),y=q.useRef(null),[b,v]=q.useState(0),[f,E]=q.useState("loading"),[C,T]=q.useState(0),S=q.useRef(u);return S.current=u,q.useEffect(()=>{const A=y.current;if(!A)return;v(A.clientWidth);const I=new ResizeObserver(()=>v(Math.round(A.clientWidth/24)*24));return I.observe(A),()=>I.disconnect()},[]),q.useEffect(()=>{if(!b)return;let A=!1,I=null,L=null;return E("loading"),(async()=>{try{const[N,x]=await Promise.all([X1(),S.current(t)]);if(A)return;L=N.getDocument({data:new Uint8Array(x.slice(0))});const M=await L.promise;if(A)return;const R=await M.getPage(Math.min(Math.max(o,1),M.numPages)),P=R.getViewport({scale:1}),B=Math.min(window.devicePixelRatio||1,2),ne=b/P.width*B,te=R.getViewport({scale:ne}),F=m.current;if(!F||A)return;F.width=Math.floor(te.width),F.height=Math.floor(te.height),F.style.width="100%";const ce=R.render({canvas:F,canvasContext:F.getContext("2d"),viewport:te});I=ce,await ce.promise,A||E("ready")}catch(N){if(A||N?.name==="RenderingCancelledException")return;E("error")}})(),()=>{A=!0,I?.cancel(),L?.destroy().catch(()=>{})}},[t,o,b,C]),c.jsxs("div",{className:"ppv","data-testid":"panel-source-preview",children:[c.jsxs("div",{className:"ppv-bar",children:[c.jsx("span",{className:"ppv-label","data-testid":"text-preview-label",children:"Original source PDF · not generated CAD"}),c.jsxs("div",{className:"ppv-nav",children:[c.jsx("button",{type:"button",className:"ppv-btn","aria-label":"Previous page",disabled:o<=1,onClick:()=>l(o-1),"data-testid":"button-preview-prev",children:c.jsx(xb,{size:15})}),c.jsxs("span",{"data-testid":"text-preview-page","aria-live":"polite",children:[r," · page ",o," of ",s]}),c.jsx("button",{type:"button",className:"ppv-btn","aria-label":"Next page",disabled:o>=s,onClick:()=>l(o+1),"data-testid":"button-preview-next",children:c.jsx(Hp,{size:15})})]})]}),c.jsxs("div",{className:"ppv-stage",ref:y,children:[c.jsxs("div",{className:"ppv-canvas-wrap",style:{visibility:f==="ready"?"visible":"hidden"},children:[c.jsx("canvas",{ref:m,"aria-label":`Original source page ${o} of ${r}`,"data-testid":"canvas-source-preview"}),f==="ready"&&g.length>0&&c.jsx("div",{className:"ppv-markers","aria-label":"Extracted tag source locations",children:g.map((A,I)=>c.jsx("button",{className:"ppv-marker",type:"button",style:{left:`${A.location.x*100}%`,top:`${A.location.y*100}%`,width:`${Math.max(A.location.width*100,1.1)}%`,height:`${Math.max(A.location.height*100,1.2)}%`},"aria-label":`OCR location for ${A.label}; verify against the PDF`,title:`${A.label} · OCR candidate location`,onClick:()=>p?.(A.id),"data-testid":`marker-source-${A.id}-${I}`,children:c.jsx("span",{children:A.label})},`${A.id}-${A.location.pageNumber}-${I}`))})]}),g.length>0&&c.jsx("div",{className:"ppv-marker-note",role:"note",children:"Red boxes show OCR candidate locations. Confirm each tag against the original PDF."}),f==="loading"&&c.jsxs("div",{className:"ppv-overlay",role:"status","data-testid":"status-preview-loading",children:[c.jsx(za,{size:18,className:"pdf-spin"})," Rendering page"]}),f==="error"&&c.jsxs("div",{className:"ppv-overlay ppv-error",role:"alert","data-testid":"status-preview-error",children:[c.jsx(Hr,{size:18})," This page could not be shown.",c.jsx("button",{type:"button",className:"btn",onClick:()=>T(A=>A+1),"data-testid":"button-preview-retry",children:"Try again"})]})]})]})}var Gt=Uint8Array,nn=Uint16Array,Qp=Int32Array,Dc=new Gt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Nc=new Gt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),pp=new Gt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Wb=function(t,r){for(var s=new nn(31),o=0;o<31;++o)s[o]=r+=1<<t[o-1];for(var l=new Qp(s[30]),o=1;o<30;++o)for(var u=s[o];u<s[o+1];++u)l[u]=u-s[o]<<5|o;return{b:s,r:l}},Kb=Wb(Dc,2),Zb=Kb.b,fp=Kb.r;Zb[28]=258,fp[258]=28;var Qb=Wb(Nc,0),K1=Qb.b,by=Qb.r,hp=new nn(32768);for(var At=0;At<32768;++At){var Fr=(At&43690)>>1|(At&21845)<<1;Fr=(Fr&52428)>>2|(Fr&13107)<<2,Fr=(Fr&61680)>>4|(Fr&3855)<<4,hp[At]=((Fr&65280)>>8|(Fr&255)<<8)>>1}var Bn=(function(t,r,s){for(var o=t.length,l=0,u=new nn(r);l<o;++l)t[l]&&++u[t[l]-1];var g=new nn(r);for(l=1;l<r;++l)g[l]=g[l-1]+u[l-1]<<1;var p;if(s){p=new nn(1<<r);var m=15-r;for(l=0;l<o;++l)if(t[l])for(var y=l<<4|t[l],b=r-t[l],v=g[t[l]-1]++<<b,f=v|(1<<b)-1;v<=f;++v)p[hp[v]>>m]=y}else for(p=new nn(o),l=0;l<o;++l)t[l]&&(p[l]=hp[g[t[l]-1]++]>>15-t[l]);return p}),Vr=new Gt(288);for(var At=0;At<144;++At)Vr[At]=8;for(var At=144;At<256;++At)Vr[At]=9;for(var At=256;At<280;++At)Vr[At]=7;for(var At=280;At<288;++At)Vr[At]=8;var Li=new Gt(32);for(var At=0;At<32;++At)Li[At]=5;var Z1=Bn(Vr,9,0),Q1=Bn(Vr,9,1),J1=Bn(Li,5,0),eS=Bn(Li,5,1),zu=function(t){for(var r=t[0],s=1;s<t.length;++s)t[s]>r&&(r=t[s]);return r},Sn=function(t,r,s){var o=r/8|0;return(t[o]|t[o+1]<<8)>>(r&7)&s},Yu=function(t,r){var s=r/8|0;return(t[s]|t[s+1]<<8|t[s+2]<<16)>>(r&7)},Jp=function(t){return(t+7)/8|0},Yi=function(t,r,s){return(r==null||r<0)&&(r=0),(s==null||s>t.length)&&(s=t.length),new Gt(t.subarray(r,s))},tS=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],_a=function(t,r,s){var o=new Error(r||tS[t]);if(o.code=t,Error.captureStackTrace&&Error.captureStackTrace(o,_a),!s)throw o;return o},aS=function(t,r,s,o){var l=t.length,u=o?o.length:0;if(!l||r.f&&!r.l)return s||new Gt(0);var g=!s,p=g||r.i!=2,m=r.i;g&&(s=new Gt(l*3));var y=function(mt){var rt=s.length;if(mt>rt){var kt=new Gt(Math.max(rt*2,mt));kt.set(s),s=kt}},b=r.f||0,v=r.p||0,f=r.b||0,E=r.l,C=r.d,T=r.m,S=r.n,A=l*8;do{if(!E){b=Sn(t,v,1);var I=Sn(t,v+1,3);if(v+=3,I)if(I==1)E=Q1,C=eS,T=9,S=5;else if(I==2){var M=Sn(t,v,31)+257,R=Sn(t,v+10,15)+4,P=M+Sn(t,v+5,31)+1;v+=14;for(var B=new Gt(P),ne=new Gt(19),te=0;te<R;++te)ne[pp[te]]=Sn(t,v+te*3,7);v+=R*3;for(var F=zu(ne),ce=(1<<F)-1,ve=Bn(ne,F,1),te=0;te<P;){var se=ve[Sn(t,v,ce)];v+=se&15;var L=se>>4;if(L<16)B[te++]=L;else{var k=0,G=0;for(L==16?(G=3+Sn(t,v,3),v+=2,k=B[te-1]):L==17?(G=3+Sn(t,v,7),v+=3):L==18&&(G=11+Sn(t,v,127),v+=7);G--;)B[te++]=k}}var ue=B.subarray(0,M),we=B.subarray(M);T=zu(ue),S=zu(we),E=Bn(ue,T,1),C=Bn(we,S,1)}else _a(1);else{var L=Jp(v)+4,N=t[L-4]|t[L-3]<<8,x=L+N;if(x>l){m&&_a(0);break}p&&y(f+N),s.set(t.subarray(L,x),f),r.b=f+=N,r.p=v=x*8,r.f=b;continue}if(v>A){m&&_a(0);break}}p&&y(f+131072);for(var O=(1<<T)-1,ee=(1<<S)-1,z=v;;z=v){var k=E[Yu(t,v)&O],X=k>>4;if(v+=k&15,v>A){m&&_a(0);break}if(k||_a(2),X<256)s[f++]=X;else if(X==256){z=v,E=null;break}else{var ie=X-254;if(X>264){var te=X-257,me=Dc[te];ie=Sn(t,v,(1<<me)-1)+Zb[te],v+=me}var Ee=C[Yu(t,v)&ee],ze=Ee>>4;Ee||_a(3),v+=Ee&15;var we=K1[ze];if(ze>3){var me=Nc[ze];we+=Yu(t,v)&(1<<me)-1,v+=me}if(v>A){m&&_a(0);break}p&&y(f+131072);var Re=f+ie;if(f<we){var Tt=u-we,Me=Math.min(we,Re);for(Tt+f<0&&_a(3);f<Me;++f)s[f]=o[Tt+f]}for(;f<Re;++f)s[f]=s[f-we]}}r.l=E,r.p=z,r.b=f,r.f=b,E&&(b=1,r.m=T,r.d=C,r.n=S)}while(!b);return f!=s.length&&g?Yi(s,0,f):s.subarray(0,f)},ir=function(t,r,s){s<<=r&7;var o=r/8|0;t[o]|=s,t[o+1]|=s>>8},pi=function(t,r,s){s<<=r&7;var o=r/8|0;t[o]|=s,t[o+1]|=s>>8,t[o+2]|=s>>16},Hu=function(t,r){for(var s=[],o=0;o<t.length;++o)t[o]&&s.push({s:o,f:t[o]});var l=s.length,u=s.slice();if(!l)return{t:ev,l:0};if(l==1){var g=new Gt(s[0].s+1);return g[s[0].s]=1,{t:g,l:1}}s.sort(function(x,M){return x.f-M.f}),s.push({s:-1,f:25001});var p=s[0],m=s[1],y=0,b=1,v=2;for(s[0]={s:-1,f:p.f+m.f,l:p,r:m};b!=l-1;)p=s[s[y].f<s[v].f?y++:v++],m=s[y!=b&&s[y].f<s[v].f?y++:v++],s[b++]={s:-1,f:p.f+m.f,l:p,r:m};for(var f=u[0].s,o=1;o<l;++o)u[o].s>f&&(f=u[o].s);var E=new nn(f+1),C=gp(s[b-1],E,0);if(C>r){var o=0,T=0,S=C-r,A=1<<S;for(u.sort(function(M,R){return E[R.s]-E[M.s]||M.f-R.f});o<l;++o){var I=u[o].s;if(E[I]>r)T+=A-(1<<C-E[I]),E[I]=r;else break}for(T>>=S;T>0;){var L=u[o].s;E[L]<r?T-=1<<r-E[L]++-1:++o}for(;o>=0&&T;--o){var N=u[o].s;E[N]==r&&(--E[N],++T)}C=r}return{t:new Gt(E),l:C}},gp=function(t,r,s){return t.s==-1?Math.max(gp(t.l,r,s+1),gp(t.r,r,s+1)):r[t.s]=s},vy=function(t){for(var r=t.length;r&&!t[--r];);for(var s=new nn(++r),o=0,l=t[0],u=1,g=function(m){s[o++]=m},p=1;p<=r;++p)if(t[p]==l&&p!=r)++u;else{if(!l&&u>2){for(;u>138;u-=138)g(32754);u>2&&(g(u>10?u-11<<5|28690:u-3<<5|12305),u=0)}else if(u>3){for(g(l),--u;u>6;u-=6)g(8304);u>2&&(g(u-3<<5|8208),u=0)}for(;u--;)g(l);u=1,l=t[p]}return{c:s.subarray(0,o),n:r}},fi=function(t,r){for(var s=0,o=0;o<r.length;++o)s+=t[o]*r[o];return s},Jb=function(t,r,s){var o=s.length,l=Jp(r+2);t[l]=o&255,t[l+1]=o>>8,t[l+2]=t[l]^255,t[l+3]=t[l+1]^255;for(var u=0;u<o;++u)t[l+u+4]=s[u];return(l+4+o)*8},Ey=function(t,r,s,o,l,u,g,p,m,y,b){ir(r,b++,s),++l[256];for(var v=Hu(l,15),f=v.t,E=v.l,C=Hu(u,15),T=C.t,S=C.l,A=vy(f),I=A.c,L=A.n,N=vy(T),x=N.c,M=N.n,R=new nn(19),P=0;P<I.length;++P)++R[I[P]&31];for(var P=0;P<x.length;++P)++R[x[P]&31];for(var B=Hu(R,7),ne=B.t,te=B.l,F=19;F>4&&!ne[pp[F-1]];--F);var ce=y+5<<3,ve=fi(l,Vr)+fi(u,Li)+g,se=fi(l,f)+fi(u,T)+g+14+3*F+fi(R,ne)+2*R[16]+3*R[17]+7*R[18];if(m>=0&&ce<=ve&&ce<=se)return Jb(r,b,t.subarray(m,m+y));var k,G,ue,we;if(ir(r,b,1+(se<ve)),b+=2,se<ve){k=Bn(f,E,0),G=f,ue=Bn(T,S,0),we=T;var O=Bn(ne,te,0);ir(r,b,L-257),ir(r,b+5,M-1),ir(r,b+10,F-4),b+=14;for(var P=0;P<F;++P)ir(r,b+3*P,ne[pp[P]]);b+=3*F;for(var ee=[I,x],z=0;z<2;++z)for(var X=ee[z],P=0;P<X.length;++P){var ie=X[P]&31;ir(r,b,O[ie]),b+=ne[ie],ie>15&&(ir(r,b,X[P]>>5&127),b+=X[P]>>12)}}else k=Z1,G=Vr,ue=J1,we=Li;for(var P=0;P<p;++P){var me=o[P];if(me>255){var ie=me>>18&31;pi(r,b,k[ie+257]),b+=G[ie+257],ie>7&&(ir(r,b,me>>23&31),b+=Dc[ie]);var Ee=me&31;pi(r,b,ue[Ee]),b+=we[Ee],Ee>3&&(pi(r,b,me>>5&8191),b+=Nc[Ee])}else pi(r,b,k[me]),b+=G[me]}return pi(r,b,k[256]),b+G[256]},nS=new Qp([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),ev=new Gt(0),rS=function(t,r,s,o,l,u){var g=u.z||t.length,p=new Gt(o+g+5*(1+Math.ceil(g/7e3))+l),m=p.subarray(o,p.length-l),y=u.l,b=(u.r||0)&7;if(r){b&&(m[0]=u.r>>3);for(var v=nS[r-1],f=v>>13,E=v&8191,C=(1<<s)-1,T=u.p||new nn(32768),S=u.h||new nn(C+1),A=Math.ceil(s/3),I=2*A,L=function(Et){return(t[Et]^t[Et+1]<<A^t[Et+2]<<I)&C},N=new Qp(25e3),x=new nn(288),M=new nn(32),R=0,P=0,B=u.i||0,ne=0,te=u.w||0,F=0;B+2<g;++B){var ce=L(B),ve=B&32767,se=S[ce];if(T[ve]=se,S[ce]=ve,te<=B){var k=g-B;if((R>7e3||ne>24576)&&(k>423||!y)){b=Ey(t,m,0,N,x,M,P,ne,F,B-F,b),ne=R=P=0,F=B;for(var G=0;G<286;++G)x[G]=0;for(var G=0;G<30;++G)M[G]=0}var ue=2,we=0,O=E,ee=ve-se&32767;if(k>2&&ce==L(B-ee))for(var z=Math.min(f,k)-1,X=Math.min(32767,B),ie=Math.min(258,k);ee<=X&&--O&&ve!=se;){if(t[B+ue]==t[B+ue-ee]){for(var me=0;me<ie&&t[B+me]==t[B+me-ee];++me);if(me>ue){if(ue=me,we=ee,me>z)break;for(var Ee=Math.min(ee,me-2),ze=0,G=0;G<Ee;++G){var Re=B-ee+G&32767,Tt=T[Re],Me=Re-Tt&32767;Me>ze&&(ze=Me,se=Re)}}}ve=se,se=T[ve],ee+=ve-se&32767}if(we){N[ne++]=268435456|fp[ue]<<18|by[we];var mt=fp[ue]&31,rt=by[we]&31;P+=Dc[mt]+Nc[rt],++x[257+mt],++M[rt],te=B+ue,++R}else N[ne++]=t[B],++x[t[B]]}}for(B=Math.max(B,te);B<g;++B)N[ne++]=t[B],++x[t[B]];b=Ey(t,m,y,N,x,M,P,ne,F,B-F,b),y||(u.r=b&7|m[b/8|0]<<3,b-=7,u.h=S,u.p=T,u.i=B,u.w=te)}else{for(var B=u.w||0;B<g+y;B+=65535){var kt=B+65535;kt>=g&&(m[b/8|0]=y,kt=g),b=Jb(m,b+1,t.subarray(B,kt))}u.i=g}return Yi(p,0,o+Jp(b)+l)},sS=(function(){for(var t=new Int32Array(256),r=0;r<256;++r){for(var s=r,o=9;--o;)s=(s&1&&-306674912)^s>>>1;t[r]=s}return t})(),oS=function(){var t=-1;return{p:function(r){for(var s=t,o=0;o<r.length;++o)s=sS[s&255^r[o]]^s>>>8;t=s},d:function(){return~t}}},iS=function(t,r,s,o,l){if(!l&&(l={l:1},r.dictionary)){var u=r.dictionary.subarray(-32768),g=new Gt(u.length+t.length);g.set(u),g.set(t,u.length),t=g,l.w=u.length}return rS(t,r.level==null?6:r.level,r.mem==null?l.l?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):20:12+r.mem,s,o,l)},tv=function(t,r){var s={};for(var o in t)s[o]=t[o];for(var o in r)s[o]=r[o];return s},Un=function(t,r){return t[r]|t[r+1]<<8},fn=function(t,r){return(t[r]|t[r+1]<<8|t[r+2]<<16|t[r+3]<<24)>>>0},Vu=function(t,r){return fn(t,r)+fn(t,r+4)*4294967296},Sa=function(t,r,s){for(;s;++r)t[r]=s,s>>>=8};function lS(t,r){return iS(t,r||{},0,0)}function cS(t,r){return aS(t,{i:2},r&&r.out,r&&r.dictionary)}var av=function(t,r,s,o){for(var l in t){var u=t[l],g=r+l,p=o;Array.isArray(u)&&(p=tv(o,u[1]),u=u[0]),ArrayBuffer.isView(u)?s[g]=[u,p]:(s[g+="/"]=[new Gt(0),p],av(u,g,s,o))}},wy=typeof TextEncoder<"u"&&new TextEncoder,mp=typeof TextDecoder<"u"&&new TextDecoder,dS=0;try{mp.decode(ev,{stream:!0}),dS=1}catch{}var uS=function(t){for(var r="",s=0;;){var o=t[s++],l=(o>127)+(o>223)+(o>239);if(s+l>t.length)return{s:r,r:Yi(t,s-1)};l?l==3?(o=((o&15)<<18|(t[s++]&63)<<12|(t[s++]&63)<<6|t[s++]&63)-65536,r+=String.fromCharCode(55296|o>>10,56320|o&1023)):l&1?r+=String.fromCharCode((o&31)<<6|t[s++]&63):r+=String.fromCharCode((o&15)<<12|(t[s++]&63)<<6|t[s++]&63):r+=String.fromCharCode(o)}};function yp(t,r){var s;if(wy)return wy.encode(t);for(var o=t.length,l=new Gt(t.length+(t.length>>1)),u=0,g=function(y){l[u++]=y},s=0;s<o;++s){if(u+5>l.length){var p=new Gt(u+8+(o-s<<1));p.set(l),l=p}var m=t.charCodeAt(s);m<128||r?g(m):m<2048?(g(192|m>>6),g(128|m&63)):m>55295&&m<57344?(m=65536+(m&1047552)|t.charCodeAt(++s)&1023,g(240|m>>18),g(128|m>>12&63),g(128|m>>6&63),g(128|m&63)):(g(224|m>>12),g(128|m>>6&63),g(128|m&63))}return Yi(l,0,u)}function pS(t,r){if(r){for(var s="",o=0;o<t.length;o+=16384)s+=String.fromCharCode.apply(null,t.subarray(o,o+16384));return s}else{if(mp)return mp.decode(t);var l=uS(t),u=l.s,s=l.r;return s.length&&_a(8),u}}var fS=function(t,r){return r+30+Un(t,r+26)+Un(t,r+28)},hS=function(t,r,s){var o=Un(t,r+28),l=Un(t,r+30),u=pS(t.subarray(r+46,r+46+o),!(Un(t,r+8)&2048)),g=r+46+o,p=gS(t,g,l,s,fn(t,r+20),fn(t,r+24),fn(t,r+42)),m=p[0],y=p[1],b=p[2];return[Un(t,r+10),m,y,u,g+l+Un(t,r+32),b]},gS=function(t,r,s,o,l,u,g){var p=l==4294967295,m=u==4294967295,y=g==4294967295,b=r+s,v=p+m+y;if(o&&v){for(;r+4<b;r+=4+Un(t,r+2))if(Un(t,r)==1)return[p?Vu(t,r+4+8*m):l,m?Vu(t,r+4):u,y?Vu(t,r+4+8*(m+p)):g,1];o<2&&_a(13)}return[l,u,g,0]},bp=function(t){var r=0;if(t)for(var s in t){var o=t[s].length;o>65535&&_a(9),r+=o+4}return r},xy=function(t,r,s,o,l,u,g,p){var m=o.length,y=s.extra,b=p&&p.length,v=bp(y);Sa(t,r,g!=null?33639248:67324752),r+=4,g!=null&&(t[r++]=20,t[r++]=s.os),t[r]=20,r+=2,t[r++]=s.flag<<1|(u<0&&8),t[r++]=l&&8,t[r++]=s.compression&255,t[r++]=s.compression>>8;var f=new Date(s.mtime==null?Date.now():s.mtime),E=f.getFullYear()-1980;if((E<0||E>119)&&_a(10),Sa(t,r,E<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),r+=4,u!=-1&&(Sa(t,r,s.crc),Sa(t,r+4,u<0?-u-2:u),Sa(t,r+8,s.size)),Sa(t,r+12,m),Sa(t,r+14,v),r+=16,g!=null&&(Sa(t,r,b),Sa(t,r+6,s.attrs),Sa(t,r+10,g),r+=14),t.set(o,r),r+=m,v)for(var C in y){var T=y[C],S=T.length;Sa(t,r,+C),Sa(t,r+2,S),t.set(T,r+4),r+=4+S}return b&&(t.set(p,r),r+=b),r},mS=function(t,r,s,o,l){Sa(t,r,101010256),Sa(t,r+8,s),Sa(t,r+10,s),Sa(t,r+12,o),Sa(t,r+16,l)};function yS(t,r){r||(r={});var s={},o=[];av(t,"",s,r);var l=0,u=0;for(var g in s){var p=s[g],m=p[0],y=p[1],b=y.level==0?0:8,v=yp(g),f=v.length,E=y.comment,C=E&&yp(E),T=C&&C.length,S=bp(y.extra);f>65535&&_a(11);var A=b?lS(m,y):m,I=A.length,L=oS();L.p(m),o.push(tv(y,{size:m.length,crc:L.d(),c:A,f:v,m:C,u:f!=g.length||C&&E.length!=T,o:l,compression:b})),l+=30+f+S+I,u+=76+2*(f+S)+(T||0)+I}for(var N=new Gt(u+22),x=l,M=u-l,R=0;R<o.length;++R){var v=o[R];xy(N,v.o,v,v.f,v.u,v.c.length);var P=30+v.f.length+bp(v.extra);N.set(v.c,v.o+P),xy(N,l,v,v.f,v.u,v.c.length,v.o,v.m),l+=16+P+(v.m?v.m.length:0)}return mS(N,l,o.length,M,x),N}function Sy(t,r){for(var s={},o=t.length-22;fn(t,o)!=101010256;--o)(!o||t.length-o>65558)&&_a(13);var l=Un(t,o+8);if(!l)return{};var u=fn(t,o+16),g=fn(t,o-20)==117853008;if(g){var p=fn(t,o-12);g=fn(t,p)==101075792,g&&(l=fn(t,p+32),u=fn(t,p+48))}for(var m=0;m<l;++m){var y=hS(t,u,g),b=y[0],v=y[1],f=y[2],E=y[3],C=y[4],T=y[5],S=fS(t,T);u=C,b?b==8?s[E]=cS(t.subarray(S,S+v),{out:new Gt(f)}):_a(14,"unknown compression type "+b):s[E]=Yi(t,S,S+v)}return s}const Ty="DIAGNOSTIC_README.txt";function bS(t){return(t.split(/[\\/]/).pop()??"").replace(/[\u0000-\u001f<>:"/\\|?*]/g,"_").trim().replace(/^[. ]+|[. ]+$/g,"")||"diagnostic-file"}function vS(t,r){const s=t.lastIndexOf("."),o=s>0?t.slice(0,s):t,l=s>0?t.slice(s):"";let u=t,g=2;for(;r.has(u.toLocaleLowerCase());)u=`${o}-${g}${l}`,g+=1;return r.add(u.toLocaleLowerCase()),u}function ES(t){if(t.length===0)throw new Error("Add at least one diagnostic file before downloading the ZIP.");const r=Object.create(null),s=new Set([Ty.toLocaleLowerCase()]),o=[];return t.forEach((l,u)=>{const g=vS(bS(l.name),s);r[g]=l.bytes,o.push(`${String(u+1).padStart(2,"0")}. ${g} | ${l.bytes.byteLength} bytes | ${l.mimeType||"type not provided"}`)}),r[Ty]=yp(["P&ID Mapping Studio diagnostic bundle","Files were selected locally. The app did not upload them to a server.","","Files included:",...o,""].join(`
`)),yS(r,{level:1})}const wS=200*1024*1024;function Ay(t){return t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KB`:`${(t/(1024*1024)).toFixed(1)} MB`}function xS(){const[t,r]=q.useState([]),[s,o]=q.useState(!1),[l,u]=q.useState(""),[g,p]=q.useState(""),m=q.useMemo(()=>t.reduce((f,E)=>f+E.size,0),[t]),y=f=>{if(u(""),p(""),f.length===0)return;const E=new Set(t.map(S=>`${S.name}:${S.size}:${S.lastModified}`)),C=f.filter(S=>{const A=`${S.name}:${S.size}:${S.lastModified}`;return E.has(A)?!1:(E.add(A),!0)});if(m+C.reduce((S,A)=>S+A.size,0)>wS){p("The selected files exceed the 200 MB bundle limit. Remove some files and try again.");return}r(S=>[...S,...C]),C.length<f.length&&u(`${f.length-C.length} duplicate file(s) were skipped.`)},b=f=>{r(E=>E.filter(C=>C!==f)),u(""),p("")},v=async()=>{if(!(t.length===0||s)){o(!0),u(""),p("");try{const f=await Promise.all(t.map(async I=>({name:I.name,mimeType:I.type,bytes:new Uint8Array(await I.arrayBuffer())}))),E=ES(f),C=new Uint8Array(E.byteLength);C.set(E);const T=new Blob([C.buffer],{type:"application/zip"}),S=URL.createObjectURL(T),A=document.createElement("a");A.href=S,A.download="pid-mapping-diagnostics.zip",A.click(),window.setTimeout(()=>URL.revokeObjectURL(S),5e3),u(`ZIP ready with ${t.length} file(s). Attach pid-mapping-diagnostics.zip to the chat.`)}catch(f){p(f instanceof Error?f.message:"The diagnostic ZIP could not be created.")}finally{o(!1)}}};return c.jsxs("section",{className:"diagnostic-upload-panel","aria-labelledby":"diagnostic-upload-title","data-testid":"panel-diagnostic-upload",children:[c.jsxs("div",{className:"diagnostic-upload-heading",children:[c.jsxs("div",{className:"diagnostic-upload-copy",children:[c.jsx("span",{className:"diagnostic-upload-kicker",children:"LOCAL DIAGNOSTICS"}),c.jsx("h3",{id:"diagnostic-upload-title",children:"Share run files"}),c.jsx("p",{children:"Select AutoCAD logs, DXF/DWG, ZIP, JSON, scripts, screenshots, or other files."})]}),c.jsxs("div",{className:"diagnostic-upload-actions",children:[c.jsxs("label",{className:"btn primary diagnostic-upload-select","data-testid":"label-add-diagnostic-files",children:[c.jsx(ws,{size:16})," Add files",c.jsx("input",{type:"file",multiple:!0,"aria-label":"Choose diagnostic files from this device","data-testid":"input-add-diagnostic-files",onChange:f=>{y(Array.from(f.currentTarget.files??[])),f.currentTarget.value=""}})]}),c.jsxs("button",{className:"btn primary",type:"button",onClick:()=>{v()},disabled:t.length===0||s,"data-testid":"button-download-diagnostic-zip",children:[s?c.jsx(za,{size:16,className:"diagnostic-upload-spin"}):c.jsx(Yp,{size:16}),s?"Preparing ZIP…":"Download one ZIP"]}),c.jsxs("button",{className:"btn subtle",type:"button",onClick:()=>{r([]),u(""),p("")},disabled:t.length===0||s,"data-testid":"button-clear-diagnostic-files",children:[c.jsx(bs,{size:15})," Clear"]})]})]}),c.jsxs("div",{className:"diagnostic-upload-privacy","data-testid":"text-diagnostic-local-only",children:[c.jsx(fr,{size:15}),c.jsxs("span",{children:[c.jsx("strong",{children:"Files stay on this device."})," Nothing is sent to a server. Download one ZIP, then attach it to the chat to share it."]})]}),c.jsxs("div",{className:"diagnostic-upload-count","data-testid":"text-diagnostic-file-count",children:[t.length," file(s) selected · ",Ay(m)," of 200 MB"]}),t.length>0&&c.jsx("ul",{className:"diagnostic-upload-list","aria-label":"Selected diagnostic files","data-testid":"list-diagnostic-files",children:t.map((f,E)=>c.jsxs("li",{"data-testid":`row-diagnostic-file-${E}`,children:[c.jsx(pr,{size:15,"aria-hidden":"true"}),c.jsx("span",{className:"diagnostic-upload-file-name",title:f.name,children:f.name}),c.jsx("span",{className:"diagnostic-upload-file-size",children:Ay(f.size)}),c.jsx("button",{type:"button",className:"diagnostic-upload-remove",onClick:()=>b(f),"aria-label":`Remove ${f.name}`,"data-testid":`button-remove-diagnostic-file-${E}`,children:c.jsx(ip,{size:16})})]},`${f.name}:${f.size}:${f.lastModified}:${E}`))}),l&&c.jsx("p",{className:"diagnostic-upload-status",role:"status","data-testid":"status-diagnostic-upload",children:l}),g&&c.jsx("p",{className:"diagnostic-upload-error",role:"alert","data-testid":"error-diagnostic-upload",children:g})]})}const Gu="STANDARD",SS="STANDARD";function TS(t,r,s){const o=t(),l=t(),u=t(),g=t(),p=t(),m=t(),y=t(),b=t(),v=t();function f(x,M,R){const P=t();return x(0,"TABLE"),x(2,M),x(5,P),x(330,"0"),x(100,"AcDbSymbolTable"),x(70,R),P}function E(x,M,R,P,B=t()){return x(0,M),x(M==="DIMSTYLE"?105:5,B),x(330,R),x(100,"AcDbSymbolTableRecord"),x(100,P),B}function C(x){const M=f(x,"VPORT",1);E(x,"VPORT",M,"AcDbViewportTableRecord"),x(2,"*ACTIVE"),x(70,0),x(10,0),x(20,0),x(11,1),x(21,1),x(12,r/2),x(22,s/2),x(13,0),x(23,0),x(14,10),x(24,10),x(15,10),x(25,10),x(16,0),x(26,0),x(36,1),x(17,0),x(27,0),x(37,0),x(40,s*1.1),x(41,r/s),x(42,50),x(43,0),x(44,0),x(50,0),x(51,0),x(71,0),x(72,1e3),x(73,1),x(74,3),x(75,0),x(76,0),x(77,0),x(78,0),x(281,0),x(0,"ENDTAB")}function T(x,M){for(const ne of["VIEW","UCS"])f(x,ne,0),x(0,"ENDTAB");const R=f(x,"APPID",1);E(x,"APPID",R,"AcDbRegAppTableRecord"),x(2,"ACAD"),x(70,0),x(0,"ENDTAB");const P=f(x,"DIMSTYLE",1);x(100,"AcDbDimStyleTable"),x(71,0),E(x,"DIMSTYLE",P,"AcDbDimStyleTableRecord"),x(2,SS),x(70,0),x(40,1),x(140,2.5),x(340,M),x(0,"ENDTAB");const B=f(x,"BLOCK_RECORD",2);for(const[ne,te,F]of[["*Model_Space",m,b],["*Paper_Space",y,v]])E(x,"BLOCK_RECORD",B,"AcDbBlockTableRecord",te),x(2,ne),x(340,F),x(70,4),x(280,1),x(281,0);x(0,"ENDTAB")}function S(x){x(0,"SECTION"),x(2,"BLOCKS");for(const[M,R]of[["*Model_Space",m],["*Paper_Space",y]])x(0,"BLOCK"),x(5,t()),x(330,R),x(100,"AcDbEntity"),x(8,"0"),x(100,"AcDbBlockBegin"),x(2,M),x(70,0),x(10,0),x(20,0),x(30,0),x(3,M),x(1,""),x(0,"ENDBLK"),x(5,t()),x(330,R),x(100,"AcDbEntity"),x(8,"0"),x(100,"AcDbBlockEnd");x(0,"ENDSEC")}function A(x,M,R,P,B=!1){x(0,B?"ACDBDICTIONARYWDFLT":"DICTIONARY"),x(5,M),x(330,R),x(100,"AcDbDictionary"),x(280,0),x(281,1);for(const[ne,te]of P)x(3,ne),x(350,te);B&&(x(100,"AcDbDictionaryWithDefault"),x(340,p))}function I(x,M,R,P,B){x(0,"LAYOUT"),x(5,R),x(330,u),x(100,"AcDbPlotSettings"),x(1,""),x(4,""),x(6,"");for(const ne of[40,41,42,43])x(ne,0);x(44,r),x(45,s);for(const ne of[46,47,48,49,140,141])x(ne,0);x(142,1),x(143,1),x(70,B===0?1024:0),x(72,1),x(73,0),x(74,5),x(7,""),x(75,16),x(76,0),x(77,2),x(78,300),x(147,1),x(148,0),x(149,0),x(100,"AcDbLayout"),x(1,M),x(70,1),x(71,B),x(10,0),x(20,0),x(11,r),x(21,s),x(12,0),x(22,0),x(32,0),x(14,0),x(24,0),x(34,0),x(15,r),x(25,s),x(35,0),x(146,0),x(13,0),x(23,0),x(33,0),x(16,1),x(26,0),x(36,0),x(17,0),x(27,1),x(37,0),x(76,1),x(330,P)}function L(x){x(0,"SECTION"),x(2,"OBJECTS"),A(x,o,"0",[["ACAD_GROUP",l],["ACAD_LAYOUT",u],["ACAD_PLOTSTYLENAME",g]]),A(x,l,o,[]),A(x,u,o,[["Model",b],["Layout1",v]]),A(x,g,o,[["Normal",p]],!0),x(0,"ACDBPLACEHOLDER"),x(5,p),x(330,g),I(x,"Model",b,m,0),I(x,"Layout1",v,y,1),x(0,"ENDSEC")}function N(x){x(0,"SECTION"),x(2,"CLASSES");for(const[M,R,P]of[["LAYOUT","AcDbLayout",2],["ACDBDICTIONARYWDFLT","AcDbDictionaryWithDefault",1],["ACDBPLACEHOLDER","AcDbPlaceHolder",1]])x(0,"CLASS"),x(1,M),x(2,R),x(3,"ObjectDBX Classes"),x(90,0),x(91,P),x(280,0),x(281,0);x(0,"ENDSEC")}return{modelSpace:m,normalPlotStyle:p,beginTable:f,tableRecord:E,writeViewport:C,writeRemainingTables:T,writeBlocks:S,writeObjects:L,writeClasses:N}}function Xu(t){if(!Number.isFinite(t))throw new Error("A PDF coordinate is not a finite number.");return Number(t.toFixed(7)).toString()}function AS(t){return t.replace(/[\r\n\t]/g," ").replace(/\\/g,"\\\\").replace(/[^\x20-\x7e]/g,r=>`\\U+${r.charCodeAt(0).toString(16).toUpperCase().padStart(4,"0")}`)}const Dy=/[<>\/\\":;?*|,=\u0000-\u001f\u007f]/;function nv(t){const r=t.replace(/^\uFEFF/,"").split(/\r?\n/);for(;r.at(-1)==="";)r.pop();if(!r.length||r.length%2!==0)throw new Error("DXF export rejected: the output does not contain complete group-code/value pairs.");const s=[];for(let o=0;o<r.length;o+=2){const l=Number(r[o].trim());if(!/^\d+$/.test(r[o].trim())||!Number.isInteger(l)||r[o+1]===void 0)throw new Error(`DXF export rejected: malformed group-code/value pair at line ${o+1}.`);s.push({code:l,value:r[o+1]})}if(s.at(-1)?.code!==0||s.at(-1)?.value!=="EOF")throw new Error("DXF export rejected: the output is incomplete (missing EOF).");return s}function DS(t,r,s=0){return!t||t.trim()!==t||t.length>255?!1:r==="BLOCK_RECORD"&&/^\*[A-Za-z0-9_.$-]+$/.test(t)||r==="VPORT"&&t.toUpperCase()==="*ACTIVE"?!0:s&16&&t.includes("|")?t.split("|").every(o=>o.length>0&&!Dy.test(o)):!Dy.test(t)}function rv(t,r,s,o=[]){const l=new Set;let u=!1,g=!1;for(let p=0;p<t.length;p+=1){const m=t[p];if(m.code===0&&m.value==="SECTION"&&t[p+1]?.code===2&&t[p+1]?.value==="TABLES"){u=!0,g=!0,p+=1;continue}if(!u)continue;if(m.code===0&&m.value==="ENDSEC"){u=!1;continue}if(m.code!==0||m.value!=="TABLE")continue;const y=t[p+1];if(y?.code!==2||!y.value.trim())throw new Error("DXF export rejected: a symbol table has a blank or missing table name.");const b=y.value.toUpperCase();if(l.has(b))throw new Error(`DXF export rejected: the ${b} symbol table is duplicated.`);l.add(b);const v=new Set;let f=p+1;for(;f<t.length&&t[f].code!==0;)f+=1;const E=new Set;for(let S=f;S<t.length&&!(t[S].code===0&&["ENDTAB","ENDSEC"].includes(t[S].value));S+=1)t[S].code===2&&t[S].value.trim()&&E.add(t[S].value.toUpperCase());let C=0,T=!1;for(;f<t.length&&t[f].code===0;){if(t[f].value==="ENDTAB"){T=!0,p=f;break}if(t[f].value==="ENDSEC")break;C+=1;let S=f+1;for(;S<t.length&&t[S].code!==0;)S+=1;if(t[f].value!==b)throw new Error(`DXF export rejected: ${b} contains an unexpected ${t[f].value} record at line ${f*2+2}.`);let A=-1,I=0,L="";for(let P=f+1;P<S;P+=1){if(t[P].code===2){if(A>=0)throw new Error(`DXF export rejected: ${b} record has multiple name fields at line ${P*2+1}.`);A=P}t[P].code===70&&(I=Number(t[P].value)),t[P].code===3&&(L=t[P].value)}const N=A>=0?t[A].value:"",x=!N.trim();let M=N;if(b==="STYLE"&&(I&1)!==0){const P=(A>=0?A:f)*2+2;if(A<0)throw new Error(`DXF export rejected: STYLE shape-file record is missing its group-2 name field at line ${P}.`);if(!L.trim())throw new Error(`DXF export rejected: STYLE shape-file record has no font file in group 3 at line ${P}.`);if(N!==""){if(!r)throw new Error(`DXF export rejected: STYLE shape-file record must have an empty name per DXF format at line ${P}.`);o.push({table:b,line:P,previousName:N,name:""}),t[A].value="",M=""}}else if(x||!DS(N,b,I)){const P=(A>=0?A:f)*2+2;if(!x||!["STYLE","DIMSTYLE"].includes(b))throw new Error(`DXF export rejected: ${b} table record ${C} has ${x?"a blank name":`an invalid name ${JSON.stringify(N)}`} at line ${P}. Correct the source value before exporting.`);if(!r)throw new Error(`DXF export rejected: ${b} table record ${C} still has ${x?"a blank name":"an invalid name"} after repair at line ${P}.`);const B=b==="DIMSTYLE"?"AUTOMATION_DIMSTYLE":"AUTOMATION_TEXTSTYLE";M=B;let ne=2;for(;E.has(M.toUpperCase());)M=`${B}_${ne++}`;if(E.add(M.toUpperCase()),o.push({table:b,line:P,previousName:N,name:M}),A>=0)t[A].value=M;else{let te=f+1;for(;te<S&&[5,105,330,100].includes(t[te].code);)te+=1;s.push({index:te,pair:{code:2,value:M}})}}if(M){const P=M.toUpperCase();if(v.has(P))throw new Error(`DXF export rejected: ${b} table record ${C} duplicates the name ${JSON.stringify(M)}.`);v.add(P)}f=S}if(!T)throw new Error(`DXF export rejected: the ${b} symbol table is missing ENDTAB.`)}if(!g)throw new Error("DXF export rejected: the output has no TABLES section to validate.");if(u)throw new Error("DXF export rejected: TABLES section is missing ENDSEC.");for(const p of["STYLE","DIMSTYLE"])if(!l.has(p))throw new Error(`DXF export rejected: the required ${p} symbol table is missing.`)}function NS(t){return sv(t).dxf}function sv(t){const r=nv(t),s=[],o=[];rv(r,!0,s,o),s.sort((u,g)=>g.index-u.index);for(const u of s)r.splice(u.index,0,u.pair);const l=`${r.flatMap(({code:u,value:g})=>[String(u),g]).join(`\r
`)}\r
`;return ef(l),{dxf:l,repairs:o}}function ef(t){rv(nv(t),!1,[])}function CS(t){const r=Number.parseInt(t.replace("#",""),16);return Number.isFinite(r)?r:0}function ND(t,r,s){if(!Number.isFinite(r)||!Number.isFinite(s)||r<=0||s<=0)throw new Error("A DXF page must have positive finite dimensions.");const o=[],l=(A,I)=>o.push(String(A),typeof I=="number"?Xu(I):I);let u=256;const g=()=>(u++).toString(16).toUpperCase(),p=TS(g,r,s),m=new Map;for(const A of t)if(A.kind==="polyline"&&A.dash?.some(I=>I>0)){const I=A.dash.map(L=>Xu(L)).join(",");m.has(I)||m.set(I,{name:`PDF_DASH_${m.size+1}`,pattern:A.dash})}const y=A=>A.trim()||"0",b=A=>{l(5,g()),l(330,p.modelSpace),l(100,"AcDbEntity"),l(67,0),l(410,"Model"),l(8,y(A.layer));const I=CS(A.color);(I>>16&255)<16&&(I>>8&255)<16&&(I&255)<16?l(62,7):(l(62,256),l(420,I)),A.opacity!==void 0&&A.opacity<1&&l(440,33554432|Math.round(Math.max(0,A.opacity)*255))};p.writeClasses(l),l(0,"SECTION"),l(2,"TABLES"),p.writeViewport(l);const v=p.beginTable(l,"LTYPE",3+m.size);for(const A of["BYBLOCK","BYLAYER","CONTINUOUS"])p.tableRecord(l,"LTYPE",v,"AcDbLinetypeTableRecord"),l(2,A),l(70,0),l(3,A==="CONTINUOUS"?"Solid line":""),l(72,65),l(73,0),l(40,0);for(const{name:A,pattern:I}of m.values()){const L=I.length%2?[...I,...I]:I;p.tableRecord(l,"LTYPE",v,"AcDbLinetypeTableRecord"),l(2,A),l(70,0),l(3,"Source PDF dash pattern"),l(72,65),l(73,L.length),l(40,L.reduce((N,x)=>N+Math.abs(x),0)),L.forEach((N,x)=>{l(49,x%2?-N:N),l(74,0)})}l(0,"ENDTAB");const f=[...new Set(["0",...t.map(A=>y(A.layer))])],E=p.beginTable(l,"LAYER",f.length);for(const A of f)p.tableRecord(l,"LAYER",E,"AcDbLayerTableRecord"),l(2,A),l(70,0),l(62,7),l(6,"CONTINUOUS"),l(290,1),l(370,-3),l(390,p.normalPlotStyle);l(0,"ENDTAB");const C=p.beginTable(l,"STYLE",1),T=p.tableRecord(l,"STYLE",C,"AcDbTextStyleTableRecord");l(2,Gu),l(70,0),l(40,0),l(41,1),l(50,0),l(71,0),l(42,2.5),l(3,"txt.shx"),l(4,""),l(0,"ENDTAB"),p.writeRemainingTables(l,T),l(0,"ENDSEC"),p.writeBlocks(l),l(0,"SECTION"),l(2,"ENTITIES");for(const A of t)if(A.kind==="polyline"){if(A.points.length<2)continue;l(0,"LWPOLYLINE"),b(A),l(370,A.lineWeight);const I=A.dash?.length?m.get(A.dash.map(L=>Xu(L)).join(",")):void 0;I&&l(6,I.name),l(100,"AcDbPolyline"),l(90,A.points.length),l(70,(A.closed?1:0)|(I?128:0));for(const L of A.points)l(10,L.x),l(20,L.y)}else if(A.kind==="hatch"){const I=A.loops.filter(L=>L.length>=3);if(!I.length)continue;l(0,"HATCH"),b(A),l(100,"AcDbHatch"),l(10,0),l(20,0),l(30,0),l(210,0),l(220,0),l(230,1),l(2,"SOLID"),l(70,1),l(71,0),l(91,I.length);for(const L of I){l(92,2),l(72,0),l(73,1),l(93,L.length);for(const N of L)l(10,N.x),l(20,N.y);l(97,0)}l(75,0),l(76,1),l(98,0)}else{if(!A.text.trim()||!(A.height>0))continue;const I=A.text.match(/[\s\S]{1,180}/g)??[];let L=0;for(const N of I){const x=L/A.text.length,M=(L+N.length)/A.text.length,R={x:A.start.x+(A.end.x-A.start.x)*x,y:A.start.y+(A.end.y-A.start.y)*x},P={x:A.start.x+(A.end.x-A.start.x)*M,y:A.start.y+(A.end.y-A.start.y)*M};l(0,"TEXT"),b(A),l(100,"AcDbText"),l(10,R.x),l(20,R.y),l(30,0),l(40,A.height),l(1,AS(N)),l(50,A.rotation),l(7,Gu),l(72,Math.hypot(P.x-R.x,P.y-R.y)>1e-8?5:0),l(11,P.x),l(21,P.y),l(31,0),l(100,"AcDbText"),l(73,0),L+=N.length}}l(0,"ENDSEC"),p.writeObjects(l),l(0,"EOF");const S=o.splice(0);return l(0,"SECTION"),l(2,"HEADER"),l(9,"$ACADVER"),l(1,"AC1018"),l(9,"$DWGCODEPAGE"),l(3,"ANSI_1252"),l(9,"$HANDSEED"),l(5,u.toString(16).toUpperCase()),l(9,"$INSUNITS"),l(70,4),l(9,"$MEASUREMENT"),l(70,1),l(9,"$INSBASE"),l(10,0),l(20,0),l(30,0),l(9,"$EXTMIN"),l(10,0),l(20,0),l(30,0),l(9,"$EXTMAX"),l(10,r),l(20,s),l(30,0),l(9,"$LIMMIN"),l(10,0),l(20,0),l(9,"$LIMMAX"),l(10,r),l(20,s),l(9,"$TILEMODE"),l(70,1),l(9,"$CTAB"),l(1,"Model"),l(9,"$CLAYER"),l(8,"0"),l(9,"$CELTYPE"),l(6,"BYLAYER"),l(9,"$TEXTSTYLE"),l(7,Gu),l(9,"$CECOLOR"),l(62,256),l(9,"$LTSCALE"),l(40,1),l(9,"$CELTSCALE"),l(40,1),l(9,"$PSLTSCALE"),l(70,0),l(0,"ENDSEC"),NS(`${o.concat(S).join(`\r
`)}\r
`)}const RS=["LTYPE","LAYER","STYLE","APPID","DIMSTYLE","BLOCK_RECORD"];function _S(t){const r=t.replace(/^\uFEFF/,"").split(/\r\n|\n|\r/);for(;r.at(-1)==="";)r.pop();if(!r.length||r.length%2!==0)throw new Error("DXF structural repair rejected: incomplete group-code/value pairs.");const s=[];for(let o=0;o<r.length;o+=2){const l=Number(r[o].trim());if(!/^\d+$/.test(r[o].trim())||!Number.isInteger(l))throw new Error(`DXF structural repair rejected: invalid group code at line ${o+1}.`);s.push({code:l,value:r[o+1]})}return s}function IS(t){return`${t.flatMap(({code:r,value:s})=>[String(r),s]).join(`\r
`)}\r
`}function LS(t){const r=_S(t),s=new Map;let o="",l=-1;for(let T=0;T<r.length;T+=1){const S=r[T];if(S.code===0&&S.value.trim().toUpperCase()==="SECTION"&&r[T+1]?.code===2){o=r[++T].value.trim().toUpperCase();continue}if(S.code===0&&S.value.trim().toUpperCase()==="ENDSEC"){o==="TABLES"&&(l=T),o="";continue}if(o!=="TABLES"||S.code!==0||S.value.trim().toUpperCase()!=="TABLE")continue;const A=r[T+1]?.code===2?r[T+1].value.trim().toUpperCase():"";if(!A)throw new Error("DXF structural repair rejected: a TABLES record has no table name.");let I=T+1;for(;I<r.length&&!(r[I].code===0&&r[I].value.trim().toUpperCase()==="ENDTAB");)I+=1;if(I>=r.length)throw new Error(`DXF structural repair rejected: ${A} table is missing ENDTAB.`);s.set(A,{start:T,end:I,name:A})}if(l<0)throw new Error("DXF structural repair rejected: TABLES section is missing ENDSEC.");for(const T of RS)if(!s.has(T))throw new Error(`DXF structural repair rejected: required ${T} symbol table is missing; re-save the source as a modern ASCII DXF.`);const u=new Set(r.filter(T=>T.code===5||T.code===105).map(T=>T.value.trim().toUpperCase()).filter(T=>/^[0-9A-F]+$/.test(T)));let g=0n;for(const T of u){const S=BigInt(`0x${T}`);S>g&&(g=S)}const p=()=>{do g+=1n;while(u.has(g.toString(16).toUpperCase()));const T=g.toString(16).toUpperCase();return u.add(T),T},m=(...T)=>{const S=[];for(let A=0;A<T.length;A+=2)S.push({code:Number(T[A]),value:String(T[A+1])});return S},y=[],b=T=>m(0,"TABLE",2,T,5,p(),330,"0",100,"AcDbSymbolTable",70,0,0,"ENDTAB"),v=()=>{const T=p();return m(0,"TABLE",2,"VPORT",5,T,330,"0",100,"AcDbSymbolTable",70,1,0,"VPORT",5,p(),330,T,100,"AcDbSymbolTableRecord",100,"AcDbViewportTableRecord",2,"*ACTIVE",70,0,10,0,20,0,11,1,21,1,12,0,22,0,13,0,23,0,14,10,24,10,15,10,25,10,16,0,26,0,36,1,17,0,27,0,37,0,40,1e3,41,1,42,50,43,0,44,0,50,0,51,0,71,0,72,1e3,73,1,74,3,75,0,76,0,77,0,78,0,281,0,0,"ENDTAB")},f=["VPORT","VIEW","UCS"].filter(T=>!s.has(T));for(const T of f){const S=T==="VPORT"?v():b(T);r.splice(l,0,...S),l+=S.length,y.push(T)}const E=s.get("VPORT");if(E){let T=!1;for(let S=E.start+1;S<E.end;S+=1){if(r[S].code!==0||r[S].value.trim().toUpperCase()!=="VPORT")continue;let A=S+1;for(;A<E.end&&r[A].code!==0;)A+=1;if(r.slice(S,A).some(I=>I.code===2&&I.value.trim().toUpperCase()==="*ACTIVE")){T=!0;break}S=A-1}if(!T){const S=r.findIndex((x,M)=>M>E.start&&M<E.end&&x.code===0),A=r.slice(E.start+1,S).find(x=>x.code===5)?.value.trim();if(!A)throw new Error("DXF structural repair rejected: VPORT table header has no handle.");const I=r.findIndex((x,M)=>M>E.start&&M<S&&x.code===70);I<0?r.splice(S,0,{code:70,value:"1"}):r[I].value=String(Number(r[I].value)+1);const L=m(0,"VPORT",5,p(),330,A,100,"AcDbSymbolTableRecord",100,"AcDbViewportTableRecord",2,"*ACTIVE",70,0,10,0,20,0,11,1,21,1,12,0,22,0,13,0,23,0,14,10,24,10,15,10,25,10,16,0,26,0,36,1,17,0,27,0,37,0,40,1e3,41,1,42,50,43,0,44,0,50,0,51,0,71,0,72,1e3,73,1,74,3,75,0,76,0,77,0,78,0,281,0),N=r.findIndex((x,M)=>M>E.start&&x.code===0&&x.value.trim().toUpperCase()==="ENDTAB");r.splice(N,0,...L),y.push("VPORT:*ACTIVE")}}if(!y.length)return{dxf:t,addedTables:y};const C=IS(r);return ef(C),{dxf:C,addedTables:y}}function ho(t){if(t.byteLength>50*1024*1024)throw new Error("DXF repair limit is 50 MB per file. The original file was not changed.");let r="";const s=t[0]===239&&t[1]===187&&t[2]===191?3:0;for(let p=s;p<t.length;p+=16384)r+=String.fromCharCode(...t.subarray(p,p+16384));if(r.startsWith("AutoCAD Binary DXF"))throw new Error("Binary DXF cannot be repaired in this browser. Save an ASCII DXF copy in AutoCAD first.");const o=sv(r),l=LS(o.dxf);if(!o.repairs.length&&!l.addedTables.length)return{content:t,repairs:[],addedTables:[]};const u=l.addedTables.length?l.dxf:o.dxf,g=new Uint8Array(u.length);for(let p=0;p<u.length;p+=1)g[p]=u.charCodeAt(p);return{content:g,repairs:o.repairs,addedTables:l.addedTables}}function PS(){const[t,r]=q.useState(""),[s,o]=q.useState(!1),[l,u]=q.useState(!1),g=q.useRef(null);async function p(m){o(!0),u(!1),r("");try{const y=ho(new Uint8Array(await m.arrayBuffer())),b=new Blob([new Uint8Array(y.content)],{type:"application/dxf"}),v=URL.createObjectURL(b),f=document.createElement("a");f.href=v,f.download="REPAIRED_DRAWING.dxf",document.body.appendChild(f),f.click(),f.remove(),window.setTimeout(()=>URL.revokeObjectURL(v),1e4),r(`${y.repairs.length} symbol-table name(s) repaired; validated copy downloaded. Original file unchanged. AutoCAD open test still required.`)}catch(y){u(!0),r(y instanceof Error?y.message:"DXF repair failed. No download was created.")}finally{o(!1)}}return c.jsxs("div",{className:"dxf-repair-control",children:[c.jsx("button",{className:"btn",type:"button",disabled:s,onClick:()=>g.current?.click(),children:s?"Checking DXF…":"Repair an existing DXF"}),c.jsx("input",{ref:g,type:"file",accept:".dxf",disabled:s,"aria-label":"DXF to repair",hidden:!0,onChange:m=>{const y=m.target.files?.[0];m.target.value="",y&&p(y)}}),c.jsx("p",{children:"Local only · Repairs blank ordinary STYLE/DIMSTYLE names and preserves anonymous SHX shape-font STYLE records as DXF requires. Geometry, layers and SHX definitions stay unchanged. Maximum 50 MB."}),t&&c.jsx("p",{role:l?"alert":"status",children:t})]})}const Hi=["itemTag","description","equipmentName","equipmentType","nominalDiameter","fluidService","lineSpec","fromTag","toTag","notes"];function uo(t){if(!Array.isArray(t)||t.length>64)throw new Error("Use at most 64 explicit attribute rules.");const r=new Set;return t.map(s=>{const o=s,l=typeof o?.attributeTag=="string"?o.attributeTag.trim().toUpperCase():"";if(!/^[A-Z][A-Z0-9_-]{0,63}$/.test(l)||r.has(l))throw new Error("Attribute tags must be unique, nonblank CAD field names (for example TAG_NO).");if(!Hi.includes(o.edeField)||!["tag","text","number"].includes(o.valueType)||!["inside","above","below"].includes(o.textZone))throw new Error(`Attribute rule ${l} has an unsupported field, value type or text zone.`);return r.add(l),{attributeTag:l,edeField:o.edeField,valueType:o.valueType,textZone:o.textZone}})}function kS(t){const r=new Map;for(const s of t){const o=s.itemTag.trim().toUpperCase();if(!o)continue;const l=r.get(o)??new Set;l.add(s.stableId.toUpperCase()),r.set(o,l)}return[...r].filter(([,s])=>s.size>1).map(([s])=>s).sort()}const ov=t=>`pid-cad-attribute-rules:v1:${t||"legends-default"}`;function vp(t){const r=localStorage.getItem(ov(t));return r?uo(JSON.parse(r)):[]}function OS(t,r){const s=new Map(uo(t).map(o=>[o.attributeTag,o]));for(const o of uo(r))s.set(o.attributeTag,o);return uo([...s.values()])}function jS(t,r){return OS(vp(`${t}:legends-default`),r?vp(`${t}:${r}`):[])}function qS({scope:t}){const[r,s]=q.useState(()=>{try{return vp(t)}catch{return[]}}),[o,l]=q.useState(""),[u,g]=q.useState(!1);function p(m,y){s(b=>b.map((v,f)=>f===m?{...v,...y}:v)),g(!0),l("Unsaved changes: save these rules before downloading a runner.")}return c.jsxs("details",{className:"runner-group-hint",children:[c.jsx("summary",{children:"Block attributes · Arial Narrow text"}),c.jsx("p",{children:"Final text keeps its imported height and position. AutoCAD must have Arial Narrow installed. Global Legends attribute rules are inherited by every project automatically. Rules saved here override the same attribute tags only for this scope. No proven value means review—not guessing."}),r.map((m,y)=>c.jsxs("fieldset",{style:{marginBlock:8},children:[c.jsxs("legend",{children:["Attribute rule ",y+1]}),c.jsxs("label",{children:["Block field ",c.jsx("input",{"aria-label":`Attribute tag ${y+1}`,value:m.attributeTag,onChange:b=>p(y,{attributeTag:b.target.value})})]}),c.jsxs("label",{children:["EDE value ",c.jsx("select",{value:m.edeField,onChange:b=>p(y,{edeField:b.target.value}),children:Hi.map(b=>c.jsx("option",{children:b},b))})]}),c.jsxs("label",{children:["Expected type ",c.jsxs("select",{value:m.valueType,onChange:b=>p(y,{valueType:b.target.value}),children:[c.jsx("option",{value:"tag",children:"Tag"}),c.jsx("option",{value:"text",children:"Text"}),c.jsx("option",{value:"number",children:"Number"})]})]}),c.jsxs("label",{children:["PDF text location ",c.jsxs("select",{value:m.textZone,onChange:b=>p(y,{textZone:b.target.value}),children:[c.jsx("option",{value:"inside",children:"Inside symbol"}),c.jsx("option",{value:"above",children:"Above symbol"}),c.jsx("option",{value:"below",children:"Below symbol"})]})]}),c.jsx("button",{className:"btn subtle danger",type:"button",onClick:()=>{s(b=>b.filter((v,f)=>f!==y)),g(!0),l("Save to apply the removal.")},children:"Remove rule"})]},y)),c.jsx("button",{className:"btn subtle",type:"button",onClick:()=>{s(m=>[...m,{attributeTag:"TAG_NO",edeField:"itemTag",valueType:"tag",textZone:"above"}]),g(!0),l("Save rules before downloading a runner.")},disabled:r.length>=64,children:"Add attribute rule"})," ",c.jsx("button",{className:"btn primary",type:"button",disabled:!u,onClick:()=>{try{const m=uo(r);localStorage.setItem(ov(t),JSON.stringify(m)),s(m),g(!1),l("Rules saved locally for this mapping scope.")}catch(m){l(m instanceof Error?m.message:"Rules could not be saved.")}},children:"Save rules"}),o&&c.jsx("p",{role:"status",children:o})]})}const Ny=128,ra=1e-9;function Ti(t,r,s){return(r[0]-t[0])*(s[1]-t[1])-(r[1]-t[1])*(s[0]-t[0])}function Jl(t,r,s){return Math.abs(Ti(t,r,s))<=ra&&s[0]>=Math.min(t[0],r[0])-ra&&s[0]<=Math.max(t[0],r[0])+ra&&s[1]>=Math.min(t[1],r[1])-ra&&s[1]<=Math.max(t[1],r[1])+ra}function MS(t,r,s,o){const l=Ti(t,r,s),u=Ti(t,r,o),g=Ti(s,o,t),p=Ti(s,o,r);return(l>ra&&u<-ra||l<-ra&&u>ra)&&(g>ra&&p<-ra||g<-ra&&p>ra)?!0:Math.abs(l)<=ra&&Jl(t,r,s)||Math.abs(u)<=ra&&Jl(t,r,o)||Math.abs(g)<=ra&&Jl(s,o,t)||Math.abs(p)<=ra&&Jl(s,o,r)}function $S(t){return t.reduce((r,s,o)=>{const l=t[(o+1)%t.length];return r+s[0]*l[1]-l[0]*s[1]},0)/2}function hr(t){const r=t.split(";").map(o=>o.trim()).filter(Boolean);if(r.length<3||r.length>Ny)throw new Error(`Enter 3-${Ny} valve-body outline points.`);const s=r.map((o,l)=>{const u=o.split(",").map(p=>p.trim());if(u.length!==2||!u[0]||!u[1])throw new Error(`Mask point ${l+1} must be written as X,Y.`);const g=[Number(u[0]),Number(u[1])];if(!g.every(Number.isFinite))throw new Error(`Mask point ${l+1} must contain finite X,Y values.`);return g});if(s.some((o,l)=>{const u=s[(l+1)%s.length];return Math.hypot(o[0]-u[0],o[1]-u[1])<=ra}))throw new Error("The valve mask outline cannot contain duplicate adjacent points.");for(let o=0;o<s.length;o+=1){const l=(o+1)%s.length;for(let u=o+1;u<s.length;u+=1){const g=(u+1)%s.length;if(!(o===u||l===u||g===o)&&MS(s[o],s[l],s[u],s[g]))throw new Error("The valve mask outline must not cross or touch itself.")}}if(Math.abs($S(s))<=ra)throw new Error("The valve mask outline must enclose an area.");return s}function Cy(t){return`(${t.map(([r,s])=>`(${r} ${s})`).join(" ")})`}const Ep=["PFD","P&ID","Data sheet"],vs=["A0","A1","A2","A3","A4"],iv="pid-mapping-studio:cad-standards:v1";function wp(){return{schemaVersion:"1.0.0",companyDefaults:{PFD:"A1","P&ID":"A1","Data sheet":"A4"},companyItems:[],projects:{},reviewCandidates:[],auditTrail:[]}}function FS(){return wp()}function Ts(t,r,s){return{id:`audit-${globalThis.crypto.randomUUID()}`,at:new Date().toISOString(),action:t,detail:r,...s?{projectName:s}:{}}}function xp(t){if(!t||typeof t!="object")return!1;const r=t;return!!(typeof r.id=="string"&&typeof r.name=="string"&&typeof r.summary=="string"&&typeof r.sourceFile=="string"&&["titleBlock","layer","textStyle","linetype","dimensionStyle","symbol","directionArrow","legend"].includes(String(r.category))&&["extracted-dwg","approved-source-drawing","synthetic-demo"].includes(String(r.sourceKind))&&["company","project"].includes(String(r.scope))&&["reviewed","needs-review"].includes(String(r.reviewStatus))&&typeof r.canPromote=="boolean"&&Array.isArray(r.fields)&&r.fields.every(s=>typeof s?.label=="string"&&typeof s?.value=="string")&&(r.sheetSize===void 0||vs.includes(r.sheetSize))&&(r.scope!=="project"||typeof r.projectId=="string"&&typeof r.projectName=="string"))}function US(t){if(!t||typeof t!="object")return!1;const r=t;return!!(typeof r.id=="string"&&xp(r.item)&&["company","project","unclassified"].includes(String(r.proposedScope))&&typeof r.sourceGroup=="string"&&["needs-review","approved","dismissed"].includes(String(r.status))&&(r.proposedScope==="company"||typeof r.projectId=="string"&&typeof r.projectName=="string"))}function lv(t){if(!t||typeof t!="object")return!1;const r=t;return r.schemaVersion!=="1.0.0"||!r.companyDefaults||!r.companyItems||!Array.isArray(r.companyItems)||!r.projects||typeof r.projects!="object"||r.reviewCandidates!==void 0&&!Array.isArray(r.reviewCandidates)||!Array.isArray(r.auditTrail)||!Ep.every(s=>vs.includes(r.companyDefaults[s]))||!r.companyItems.every(s=>xp(s)&&s.scope==="company")||!(r.reviewCandidates??[]).every(s=>US(s))||!r.auditTrail.every(s=>!!(s&&typeof s.id=="string"&&typeof s.at=="string"&&typeof s.action=="string"&&typeof s.detail=="string"))?!1:Object.entries(r.projects).every(([s,o])=>!!(s&&o&&typeof o.projectName=="string"&&o.defaults&&Object.entries(o.defaults).every(([l,u])=>Ep.includes(l)&&vs.includes(u))&&Array.isArray(o.items)&&o.items.every(l=>xp(l)&&l.scope==="project"&&l.projectId===s)))}const Pi="cad-standards-changed";function ki(t){if(!lv(t))throw new Error("CAD standards could not be saved because the library data is invalid.");try{window.localStorage.setItem(iv,JSON.stringify(t))}catch{throw new Error("This browser could not save the CAD standards locally. Export or back up the library before leaving this page.")}typeof window.dispatchEvent=="function"&&window.dispatchEvent(new Event(Pi))}function Tn(){let t;try{t=window.localStorage.getItem(iv)}catch{throw new Error("This browser could not read its local CAD standards library.")}if(t===null){const m=wp();return ki(m),m}let r;try{r=JSON.parse(t)}catch{throw new Error("The locally saved CAD standards library is not valid JSON. It was left unchanged.")}if(!lv(r))throw new Error("The locally saved CAD standards library has invalid fields. It was left unchanged.");const s={...r,reviewCandidates:r.reviewCandidates??[]},o=wp(),l=o.companyItems.filter(m=>!s.companyItems.some(y=>y.id===m.id)),u=new Set(s.reviewCandidates.map(m=>m.id)),g=o.reviewCandidates.filter(m=>!u.has(m.id));if(!l.length&&!g.length)return s;const p={...s,companyItems:[...s.companyItems,...l],reviewCandidates:[...s.reviewCandidates,...g],auditTrail:[...s.auditTrail,Ts("Source mappings added to review queue",`${g.length} anonymized source mappings were added as pending review. Existing approvals, dismissals, and project settings were preserved.`)]};return ki(p),p}function cv(t,r,s){const o=[...t.companyItems.map(g=>({item:g,scopePriority:0})),...r?(t.projects[r]?.items??[]).map(g=>({item:g,scopePriority:2})):[]],l=new Map;for(const{item:g,scopePriority:p}of o){if(!["layer","textStyle","linetype","dimensionStyle"].includes(g.category)||g.sourceKind!=="extracted-dwg"||g.reviewStatus!=="reviewed")continue;const m=C=>g.fields.find(T=>T.label===C)?.value?.trim()??"",y=m("CAD name"),b=m("Source discipline");if(!y)throw new Error(`Reviewed Legends Library ${g.category} standard "${g.name}" has no CAD name. Re-extract it before generating the runner.`);if(!["Shared",s].includes(b))continue;const v=m("Extracted details"),f=`${g.category}:${y.toUpperCase()}`,E=l.get(f)??[];E.push({item:g,priority:p+(b===s?1:0),cadName:y,sourceDiscipline:b,detail:v}),l.set(f,E)}const u=[];for(const g of l.values()){const p=Math.max(...g.map(b=>b.priority)),m=g.filter(b=>b.priority===p).sort((b,v)=>b.item.id.localeCompare(v.item.id));if(new Set(m.map(b=>b.detail)).size>1){const b=m[0];throw new Error(`Conflicting reviewed Legends Library ${b.item.category} standards named "${b.cadName}" for ${b.sourceDiscipline}. Resolve the duplicate before generating the runner.`)}u.push(m[0].item)}return u.sort((g,p)=>g.category.localeCompare(p.category)||g.name.localeCompare(p.name))}function BS(t,r,s){const o=cv(t,r,s),l=(p,m)=>p.fields.find(y=>y.label===m)?.value?.trim()??"";if(!o.some(p=>p.category==="layer")||!o.some(p=>p.category==="textStyle"&&/(?:^|;)font=(?:[^;]*[\\/])?arial(?:n|narrow)(?:\.ttf)?(?:;|$)/i.test(l(p,"Extracted details"))))throw new Error("LEGENDS_LIBRARY_INCOMPLETE: reviewed CAD layers and Arial Narrow text styles are required. Import/review the private Legends Library once in this browser; company approvals then apply to every project automatically. No approximate runner was downloaded.");const u=new Set(o.map(p=>l(p,"Source drawing ID")).filter(Boolean)),g=t.reviewCandidates.filter(p=>p.status==="needs-review"&&["layer","textStyle","linetype","dimensionStyle"].includes(p.item.category)&&u.has(l(p.item,"Source drawing ID"))&&(p.proposedScope!=="project"||p.projectId===r)&&["Shared",s].includes(l(p.item,"Source discipline")));if(g.length)throw new Error(`LEGENDS_LIBRARY_INCOMPLETE: ${g.length} standard record(s) from the active Legends source still need review. Existing approvals were preserved; no partial standards runner was downloaded.`);return o}function zS(t,r){return t.some(s=>s.category==="titleBlock"&&s.reviewStatus==="reviewed"&&(s.sheetSize===r||s.fields.some(o=>o.label==="Sheet size"&&o.value===r)))}function YS(t,r,s){if(t.companyDefaults[r]===s)return t;if(!zS(t.companyItems,s))throw new Error(`Approve a company title-block mapping for ${s} before making it a company default.`);return{...t,companyDefaults:{...t.companyDefaults,[r]:s},auditTrail:[Ts("Company sheet-size default changed",`${r} changed to ${s} after an approved company title-block mapping was available.`),...t.auditTrail]}}function pc(t,r,s,o=[],l){const u=t.reviewCandidates.find(E=>E.id===r);if(!u||u.status!=="needs-review")throw new Error("The selected source mapping is no longer awaiting review.");if(s==="company"&&u.proposedScope!=="company")throw new Error("Only a source classified for the Legends Library can be approved there.");if(s==="project"&&u.proposedScope==="company")throw new Error("Legends Library source mappings must be approved to the Legends Library.");if(l&&!(u.item.sourceKind==="extracted-dwg"&&["symbol","directionArrow"].includes(u.item.category)&&["symbol","directionArrow"].includes(l)))throw new Error("Only an extracted CAD block can be reviewed as a Direction Arrow or a standard symbol.");const g=l??u.item.category;let p=[...u.item.fields.filter(E=>!o.some(C=>C.label===E.label)),...o];if(g==="directionArrow"&&(p=p.filter(E=>!["Fallback category","Target CAD layer","Wipeout mask boundary"].includes(E.label))),g==="symbol"&&u.item.sourceKind==="extracted-dwg"&&(!p.some(E=>E.label==="Fallback category"&&E.value.trim())||!p.some(E=>E.label==="Block asset ID"&&E.value.trim())))throw new Error("A fallback category and locally extracted block file are required before approving this symbol.");if(g==="symbol"&&u.item.sourceKind==="extracted-dwg"&&p.find(E=>E.label==="Fallback category")?.value.trim().toLowerCase()==="valve"){const E=p.find(C=>C.label==="Wipeout mask boundary")?.value??"";try{hr(E)}catch(C){throw new Error(`A reviewed valve-body mask outline is required before approving this valve. ${C instanceof Error?C.message:"Check the X,Y point list."}`)}}if(g==="symbol"&&u.item.sourceKind==="extracted-dwg"){const E=p.find(A=>A.label==="Target CAD layer")?.value.trim()??"",C=p.find(A=>A.label==="Source discipline")?.value.trim()??"";if(!(s==="company"?t.companyItems:[...u.projectId?t.projects[u.projectId]?.items??[]:[],...t.companyItems]).some(A=>{if(A.category!=="layer"||A.sourceKind!=="extracted-dwg"||A.reviewStatus!=="reviewed")return!1;const I=A.fields.find(x=>x.label==="CAD name")?.value.trim()??"",L=A.fields.find(x=>x.label==="Source discipline")?.value.trim()??"",N=C==="Shared"?L==="Shared":L==="Shared"||L===C;return E&&E.toUpperCase()!=="0"&&I.toLowerCase()===E.toLowerCase()&&N}))throw new Error("Approve a compatible non-zero CAD layer before approving this symbol. Layer 0 cannot be used for block placement.")}const m={...u.item,category:g,fields:p,scope:s,reviewStatus:"reviewed",canPromote:!1,...s==="project"?{projectId:u.projectId,projectName:u.projectName}:{projectId:void 0,projectName:void 0}};let y=t.companyItems,b=t.projects;if(s==="company")y=[...t.companyItems.filter(E=>E.id!==m.id),m];else{const E=u.projectId,C=u.projectName;if(!E||!C)throw new Error("The isolated project scope is not available for this mapping.");const T=t.projects[E]??{projectName:C,defaults:{},items:[]};b={...t.projects,[E]:{...T,projectName:C,items:[...T.items.filter(S=>S.id!==m.id),m]}}}const v=t.reviewCandidates.map(E=>E.id===r?{...E,status:"approved"}:E),f=s==="company"?"Legends Library":`isolated ${u.projectName} library`;return{...t,companyItems:y,projects:b,reviewCandidates:v,auditTrail:[Ts("Source mapping approved",`${g} mapping ${u.item.name} was approved to ${f}.`,u.projectName),...t.auditTrail]}}const Sp={EQUIP:{layerName:"EQUIP",fallbackCategory:"equipment"},F_EQUIP:{layerName:"f_Equip",fallbackCategory:"equipment"},F_INST:{layerName:"f_Inst",fallbackCategory:"instrument"},F_PIPE_INLINE:{layerName:"f_Pipe_Inline",fallbackCategory:"inline component"}};function Tp(t,r){return t.item.fields.find(s=>s.label===r)?.value.trim()??""}function HS(t,r,s){return[...t.filter(o=>o.label!==r),{label:r,value:s}]}function VS(t){const o=Tp(t,"Extracted details").match(/(?:^|;)sourceLayer=([^;]*)/i)?.[1]??Tp(t,"Source insert layer(s)");return[...new Set(o.split(",").map(l=>l.trim().toUpperCase()).filter(Boolean))]}function ys(t){return t.fields.find(r=>r.label==="CAD name")?.value.trim()??""}function GS(t){return t.fields.find(r=>r.label==="Source drawing ID")?.value.trim()??""}function Ry(t){return t.fields.find(r=>r.label==="Extracted details")?.value.trim()??""}function dv(t){return t.fields.find(r=>r.label==="Source discipline")?.value.trim()??""}function XS(t,r){return t.category==="layer"&&t.sourceKind==="extracted-dwg"&&t.reviewStatus==="reviewed"&&t.scope==="company"&&ys(t).toUpperCase()===r.toUpperCase()&&dv(t).toUpperCase()==="SHARED"}function WS(t,r,s){const o=new Set(r),l={unsupportedLayer:0,ambiguousLayer:0,missingAsset:0,missingLayer:0,invalidCandidate:0},u=t.reviewCandidates.filter(f=>f.status==="needs-review"&&f.proposedScope==="company"&&o.has(f.sourceGroup)),g=new Map,p=[];for(const f of u){if(f.item.category!=="symbol"||f.item.sourceKind!=="extracted-dwg")continue;const E=VS(f);if(E.length!==1){l.ambiguousLayer+=E.length>1?1:0,l.unsupportedLayer+=E.length===0?1:0;continue}const C=E[0].toUpperCase(),T=Sp[C];if(!T){l.unsupportedLayer+=1;continue}const S=Tp(f,"Block asset ID");if(!S||!s.has(S)){l.missingAsset+=1;continue}const A=`${f.sourceGroup}|${C}`;g.set(A,{sourceId:f.sourceGroup,layerName:T.layerName}),p.push({candidateId:f.id,sourceId:f.sourceGroup,layerKey:A,fallbackCategory:T.fallbackCategory,blockAssetId:S})}let m=t;const y=new Map;let b=0;for(const[f,E]of g){const C=m.companyItems.find(A=>A.category==="layer"&&A.sourceKind==="extracted-dwg"&&A.reviewStatus==="reviewed"&&GS(A)===E.sourceId&&ys(A).toUpperCase()===E.layerName.toUpperCase());if(C){const A={...C,fields:HS(C.fields,"Source discipline","Shared")};m={...m,companyItems:m.companyItems.map(I=>I.id===C.id?A:I),reviewCandidates:m.reviewCandidates.map(I=>I.id===C.id?{...I,item:A}:I)},dv(C).toUpperCase()!=="SHARED"&&(b+=1),y.set(f,ys(A));continue}const T=m.reviewCandidates.find(A=>A.status==="needs-review"&&A.proposedScope==="company"&&A.sourceGroup===E.sourceId&&A.item.category==="layer"&&A.item.sourceKind==="extracted-dwg"&&ys(A.item).toUpperCase()===E.layerName.toUpperCase()),S=m.companyItems.find(A=>XS(A,E.layerName));if(S){const A=T?Ry(T.item):"",I=Ry(S);if(!T||A&&A===I){y.set(f,ys(S));continue}l.invalidCandidate+=1;continue}if(!T){l.missingLayer+=1;continue}try{m=pc(m,T.id,"company",[{label:"Source discipline",value:"Shared"}]);const A=m.companyItems.find(L=>L.id===T.item.id),I=ys(A||T.item);y.set(f,I),b+=1}catch{l.invalidCandidate+=1}}let v=0;for(const f of p){const E=y.get(f.layerKey);if(!E){l.missingLayer+=1;continue}try{m=pc(m,f.candidateId,"company",[{label:"Source discipline",value:"Shared"},{label:"Fallback category",value:f.fallbackCategory},{label:"Target CAD layer",value:E}]),v+=1}catch{l.invalidCandidate+=1}}return(b||v)&&(m={...m,auditTrail:[Ts("Categorized CAD source batch approved",`${b} placement layer(s) and ${v} layer-matched symbol(s) approved for shared PFD/P&ID use.`),...t.auditTrail]}),{library:m,approvedLayers:b,approvedSymbols:v,skipped:l}}function KS(t,r,s){const o=t.companyItems.find(b=>b.id===r),l=Object.entries(t.projects).find(([,b])=>b.items.some(v=>v.id===r)),u=o??l?.[1].items.find(b=>b.id===r);if(!u||u.reviewStatus!=="reviewed")throw new Error("The selected approved CAD mapping is no longer available.");if(u.category!=="symbol"||u.sourceKind!=="extracted-dwg")throw new Error("Only reviewed extracted symbol mappings can be updated here.");const g=[...u.fields.filter(b=>!s.some(v=>v.label===b.label)),...s];if(g.find(b=>b.label==="Fallback category")?.value.trim().toLowerCase()==="valve")try{hr(g.find(b=>b.label==="Wipeout mask boundary")?.value??"")}catch(b){throw new Error(`A reviewed valve-body mask outline is required. ${b instanceof Error?b.message:"Check the X,Y point list."}`)}const p={...u,fields:g},m=o?t.companyItems.map(b=>b.id===r?p:b):t.companyItems,y=l?{...t.projects,[l[0]]:{...l[1],items:l[1].items.map(b=>b.id===r?p:b)}}:t.projects;return{...t,companyItems:m,projects:y,auditTrail:[Ts("Reviewed valve mask updated",`The approved symbol mapping ${u.name} received a reviewed Wipeout mask outline.`,u.projectName),...t.auditTrail]}}function ZS(t,r){const s=t.reviewCandidates.find(o=>o.id===r);if(!s||s.status!=="needs-review")throw new Error("The selected source mapping is no longer awaiting review.");return{...t,reviewCandidates:t.reviewCandidates.map(o=>o.id===r?{...o,status:"dismissed"}:o),auditTrail:[Ts("Source mapping dismissed",`${s.item.category} mapping ${s.item.name} was dismissed from the review queue.`,s.projectName),...t.auditTrail]}}function QS(t,r,s,o,l){if(!r.trim()||!s.trim())throw new Error("Choose a project before saving its title-block override.");const u=t.projects[r]??{defaults:{},items:[]},g={...u.defaults,[o]:l},p=[...t.projects[r]?.items??[],...t.companyItems].find(v=>v.category==="titleBlock"&&v.reviewStatus==="reviewed"&&(v.sheetSize===l||v.fields.some(f=>f.label==="Sheet size"&&f.value===l)));if(!p)throw new Error(`Approve a title-block mapping for ${l} before saving this project default.`);const m=`project-default-${o.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,y={...p,id:m,name:`${l} · ${o} project default`,summary:`Project-only choice for ${o}. The company default remains ${t.companyDefaults[o]}.`,scope:"project",projectId:r,projectName:s,canPromote:!1,fields:[...p.fields,{label:"Override purpose",value:o},{label:"Project choice",value:l},{label:"Company default",value:t.companyDefaults[o]}]};return{...t,projects:{...t.projects,[r]:{projectName:s,defaults:g,items:[...u.items.filter(v=>v.id!==m),y]}},auditTrail:[Ts("Project title-block override saved",`${o} set to ${l}; company default remains ${t.companyDefaults[o]}. Other project libraries are unchanged.`,s),...t.auditTrail]}}const Wu=4294967295,JS=(()=>{const t=new Uint32Array(256);for(let r=0;r<t.length;r+=1){let s=r;for(let o=0;o<8;o+=1)s=s&1?3988292384^s>>>1:s>>>1;t[r]=s>>>0}return t})();function Ku(t,r){const s=new Uint8Array(t);return r(new DataView(s.buffer)),s}function _y(t){return t.buffer instanceof ArrayBuffer?new Uint8Array(t.buffer,t.byteOffset,t.byteLength):t.slice().buffer}function eT(t,r){if(t.length===0)throw new Error("The runner ZIP contains no files.");if(t.length>65535)throw new Error("The local ZIP cannot contain more than 65,535 files.");const s=new TextEncoder,o=[],l=[];let u=0,g=0;for(const[m,y]of t.entries()){const b=s.encode(y.path),v=y.content.byteLength;if(!b.length||b.length>65535)throw new Error(`A runner ZIP path is empty or too long: ${y.path||"(empty path)"}`);if(v>Wu)throw new Error(`A file is too large for a standard ZIP archive: ${y.path}`);if(u+30+b.length+v>Wu)throw new Error("The runner ZIP is larger than the supported 4 GB ZIP limit.");let f=4294967295;for(let S=0;S<v;S+=1){const A=y.content[S];f=JS[(f^A)&255]^f>>>8}const E=(f^4294967295)>>>0,C=Ku(30+b.length,S=>{S.setUint32(0,67324752,!0),S.setUint16(4,20,!0),S.setUint16(6,2048,!0),S.setUint16(8,0,!0),S.setUint16(10,0,!0),S.setUint16(12,33,!0),S.setUint32(14,E,!0),S.setUint32(18,v,!0),S.setUint32(22,v,!0),S.setUint16(26,b.length,!0),S.setUint16(28,0,!0),new Uint8Array(S.buffer,30,b.length).set(b)});o.push(C,_y(y.content));const T=Ku(46+b.length,S=>{S.setUint32(0,33639248,!0),S.setUint16(4,20,!0),S.setUint16(6,20,!0),S.setUint16(8,2048,!0),S.setUint16(10,0,!0),S.setUint16(12,0,!0),S.setUint16(14,33,!0),S.setUint32(16,E,!0),S.setUint32(20,v,!0),S.setUint32(24,v,!0),S.setUint16(28,b.length,!0),S.setUint16(30,0,!0),S.setUint16(32,0,!0),S.setUint16(34,0,!0),S.setUint16(36,0,!0),S.setUint32(38,0,!0),S.setUint32(42,u,!0),new Uint8Array(S.buffer,46,b.length).set(b)});if(l.push(T),g+=T.length,u+=C.length+v,g>Wu)throw new Error("The runner ZIP index is larger than the supported 4 GB ZIP limit.")}const p=Ku(22,m=>{m.setUint32(0,101010256,!0),m.setUint16(4,0,!0),m.setUint16(6,0,!0),m.setUint16(8,t.length,!0),m.setUint16(10,t.length,!0),m.setUint32(12,g,!0),m.setUint32(16,u,!0),m.setUint16(20,0,!0)});return new Blob([...o,...l.map(_y),p],{type:"application/zip"})}function tT(t){return eT(t)}function aT(t,r){return typeof Worker>"u"?Promise.reject(new Error("This browser cannot prepare a large runner ZIP in the background. Open the app in current Chrome or Edge and retry.")):new Promise((s,o)=>{let l;try{l=new Worker(new URL("/pid-mapping-studio-app/assets/zip-binary.worker-BYy3I0Xl.js",import.meta.url),{type:"module"})}catch{o(new Error("The background ZIP worker could not start. Refresh the app and retry in Chrome or Edge."));return}let u=!1;const g=window.setTimeout(()=>{p(new Error("Runner ZIP preparation exceeded 10 minutes. The current download was not created; try a smaller PDF batch."))},600*1e3),p=(m,y)=>{u||(u=!0,window.clearTimeout(g),l.terminate(),m?o(m):y?s(y):o(new Error("The background ZIP worker returned no download file.")))};l.onmessage=m=>{m.data.type==="progress"&&m.data.progress?r?.(m.data.progress):m.data.type==="complete"&&m.data.blob?p(void 0,m.data.blob):m.data.type==="error"&&p(new Error(m.data.message||"Runner ZIP preparation failed."))},l.onerror=m=>{m.preventDefault(),p(new Error(m.message||"The background ZIP worker failed."))};try{const m=new Set,y=t.map(b=>{let v,f=b.content.byteOffset,E=b.content.byteLength;if(b.content.buffer instanceof ArrayBuffer)v=b.content.buffer;else{const C=new Uint8Array(b.content);v=C.buffer,f=0,E=C.byteLength}return m.add(v),{path:b.path,buffer:v,byteOffset:f,byteLength:E}});l.postMessage({files:y},[...m])}catch(m){p(m instanceof Error?m:new Error("Runner files could not be sent to the ZIP worker."))}})}function nT(t,r,s){return t.filter(o=>(o.discipline===r||o.discipline==="Shared")&&(!s||o.category==="company-standard"||o.projectLabel===s))}const rT="pid-mapping-studio-local-cad-library",sT=3,zn="source-drawings",Yn="extracted-block-assets",Gr="project-title-blocks",uv=100*1024*1024;function oT(t,r){if(!/\.dwg$/i.test(t.trim()))throw new Error("Upload a standalone AutoCAD DWG title block. Save a DWT as DWG first.");if(r.byteLength>uv)throw new Error("The project title block is larger than the 100 MB local upload limit.");const s=new TextDecoder().decode(r.subarray(0,6));if(!/^AC10\d{2}$/.test(s))throw new Error("This file does not have a recognized AutoCAD DWG header.")}function Cn(){return typeof indexedDB>"u"?Promise.reject(new Error("This browser does not support local drawing-library storage.")):new Promise((t,r)=>{const s=indexedDB.open(rT,sT);s.onupgradeneeded=()=>{const o=s.result;o.objectStoreNames.contains(zn)||o.createObjectStore(zn,{keyPath:"id"}),o.objectStoreNames.contains(Yn)||o.createObjectStore(Yn,{keyPath:"id"}),o.objectStoreNames.contains(Gr)||o.createObjectStore(Gr,{keyPath:"projectId"})},s.onsuccess=()=>t(s.result),s.onerror=()=>r(s.error??new Error("The local drawing library could not be opened.")),s.onblocked=()=>r(new Error("The local drawing library is busy in another browser tab. Close the other tab and try again."))})}async function Ci(){const t=await Cn();try{return await new Promise((r,s)=>{const l=t.transaction(zn,"readonly").objectStore(zn).getAll();l.onsuccess=()=>{const u=l.result;r(u.map(({id:g,label:p,category:m,discipline:y,format:b,bytes:v,projectLabel:f,standardsMaster:E})=>({id:g,label:p,category:m,discipline:y??"Shared",format:b??"DWG",bytes:v,...f?{projectLabel:f}:{},...E?{standardsMaster:!0}:{}})).sort((g,p)=>g.label.localeCompare(p.label)))},l.onerror=()=>s(l.error??new Error("The local drawing library could not be read."))})}finally{t.close()}}async function xs(t){const r=await Cn();try{return await new Promise((s,o)=>{const l=r.transaction(zn,"readonly").objectStore(zn).get(t);l.onsuccess=()=>{const u=l.result;if(!u){o(new Error("An approved mapping refers to a source DWG that is no longer in the local library."));return}s(new Uint8Array(u.content))},l.onerror=()=>o(l.error??new Error("The local source drawing could not be read."))})}finally{r.close()}}async function Ap(t,r=!1){if(!t.length)return;const s=await Cn();try{await new Promise((o,l)=>{const u=s.transaction(Yn,"readwrite"),g=u.objectStore(Yn);for(const p of t){const m=g.get(p.id);m.onsuccess=()=>{const y=m.result;if(r&&y)return;const b={id:p.id,sourceId:p.sourceId,blockName:p.blockName,content:p.content.slice().buffer,format:p.format??y?.format??"DWG",...p.previewSvg===null?{}:p.previewSvg!==void 0?{previewSvg:p.previewSvg}:y?.previewSvg?{previewSvg:y.previewSvg}:{},...p.nearbyLabels!==void 0?{nearbyLabels:p.nearbyLabels}:y?.nearbyLabels?{nearbyLabels:y.nearbyLabels}:{},...p.labelMatchSkipped!==void 0?{labelMatchSkipped:p.labelMatchSkipped}:y?.labelMatchSkipped!==void 0?{labelMatchSkipped:y.labelMatchSkipped}:{},...p.labelMatchAmbiguous!==void 0?{labelMatchAmbiguous:p.labelMatchAmbiguous}:y?.labelMatchAmbiguous!==void 0?{labelMatchAmbiguous:y.labelMatchAmbiguous}:{},...p.sourcePlacements!==void 0?{sourcePlacements:p.sourcePlacements}:y?.sourcePlacements?{sourcePlacements:y.sourcePlacements}:{},...p.geometryDescriptor!==void 0?{geometryDescriptor:p.geometryDescriptor}:y?.geometryDescriptor?{geometryDescriptor:y.geometryDescriptor}:{}};g.put(b)}}u.oncomplete=()=>o(),u.onerror=()=>l(u.error??new Error("Extracted symbol blocks could not be saved locally.")),u.onabort=()=>l(u.error??new Error("Saving extracted symbol blocks was cancelled."))})}finally{s.close()}}async function iT(){const t=await Cn();try{return await new Promise((r,s)=>{const o=t.transaction(Yn,"readonly").objectStore(Yn).getAllKeys();o.onsuccess=()=>r(new Set(o.result.map(String))),o.onerror=()=>s(o.error??new Error("Local block availability could not be checked."))})}finally{t.close()}}async function Dp(t){const r=await Cn();try{return await new Promise((s,o)=>{const l=r.transaction(Yn,"readonly").objectStore(Yn).get(t);l.onsuccess=()=>{const u=l.result;if(!u){s({nearbyLabels:[],labelMatchSkipped:!1});return}s({format:u.format??"DWG",...u.previewSvg?{previewSvg:u.previewSvg}:{},nearbyLabels:u.nearbyLabels??[],labelMatchSkipped:u.labelMatchSkipped??!1,...u.labelMatchAmbiguous?{labelMatchAmbiguous:!0}:{},...u.sourcePlacements?{sourcePlacements:u.sourcePlacements}:{},...u.geometryDescriptor?{geometryDescriptor:u.geometryDescriptor}:{}})},l.onerror=()=>o(l.error??new Error("The local block preview could not be read."))})}finally{r.close()}}async function pv(t){const r=await Cn();try{return await new Promise((s,o)=>{const l=r.transaction(Yn,"readonly").objectStore(Yn).get(t);l.onsuccess=()=>{const u=l.result;if(!u){o(new Error("An approved symbol block is missing from this browser’s local CAD library. Re-import its extraction package."));return}s(new Uint8Array(u.content))},l.onerror=()=>o(l.error??new Error("The approved symbol block could not be read locally."))})}finally{r.close()}}async function Cc(t){if(!t.trim())return null;const r=await Cn();try{return await new Promise((s,o)=>{const l=r.transaction(Gr,"readonly").objectStore(Gr).get(t);l.onsuccess=()=>s(l.result??null),l.onerror=()=>o(l.error??new Error("The project title block could not be read locally."))})}finally{r.close()}}function tf(t,r){if(t.workspaceType&&t.workspaceType!==r)throw new Error(`This title block belongs to ${t.workspaceType}, not ${r}. Upload a separate title block for each workspace.`);return{projectId:t.projectId,workspaceType:r,titleBlockId:t.titleBlockId??`legacy-${t.projectId}-${t.uploadedAt}`,titleBlockPath:t.titleBlockPath??"PROJECT_TITLE_BLOCK.dwg",xrefName:t.xrefName??"P2DWG_PROJECT_TITLE_BLOCK",expectedSize:t.expectedSize??{widthMm:841,heightMm:594},version:t.version??1,bytes:t.bytes,uploadedAt:t.uploadedAt}}async function Iy(t,r){const s=await Cc(t);return s?tf(s,r):null}async function lT(t,r){const s=await Cc(t);return s?{...tf(s,r),content:new Uint8Array(s.content)}:null}async function cT(t,r,s,o){if(!t.trim())throw new Error("Select a project before uploading its title block.");if(!["PFD","P&ID"].includes(r))throw new Error("Choose either a PFD or P&ID workspace for this title block.");oT(s,o);const l=await Cc(t);if(l?.workspaceType&&l.workspaceType!==r)throw new Error(`This folder already has a ${l.workspaceType} title block. Keep PFD and P&ID title blocks in separate workspaces.`);const u=new Date().toISOString(),g=(l?.version??(l?1:0))+1,p={projectId:t,workspaceType:r,titleBlockId:globalThis.crypto?.randomUUID?.()??`title-block-${Date.now()}`,titleBlockPath:"PROJECT_TITLE_BLOCK.dwg",xrefName:"P2DWG_PROJECT_TITLE_BLOCK",expectedSize:{widthMm:841,heightMm:594},version:g,bytes:o.byteLength,uploadedAt:u,content:o.slice().buffer},m=await Cn();try{await new Promise((y,b)=>{const v=m.transaction(Gr,"readwrite");v.objectStore(Gr).put(p),v.oncomplete=()=>y(),v.onerror=()=>b(v.error??new Error("The project title block could not be saved locally.")),v.onabort=()=>b(v.error??new Error("Saving the project title block was cancelled."))})}finally{m.close()}return{...tf(p,r)}}async function dT(t,r){if(!t.trim())return;const s=await Cc(t);if(s?.workspaceType&&s.workspaceType!==r)throw new Error(`This title block belongs to ${s.workspaceType}; it was not removed from the ${r} workspace.`);const o=await Cn();try{await new Promise((l,u)=>{const g=o.transaction(Gr,"readwrite");g.objectStore(Gr).delete(t),g.oncomplete=()=>l(),g.onerror=()=>u(g.error??new Error("The project title block could not be removed locally.")),g.onabort=()=>u(g.error??new Error("Removing the project title block was cancelled."))})}finally{o.close()}}async function uT(t){if(!t.length)return;const r=await Cn();try{await new Promise((s,o)=>{const l=r.transaction(zn,"readwrite"),u=l.objectStore(zn);for(const g of t){const p=g.content.slice().buffer,{content:m,...y}=g;u.put({...y,content:p,createdAt:new Date().toISOString()})}l.oncomplete=()=>s(),l.onerror=()=>o(l.error??new Error("The local drawing library could not be saved.")),l.onabort=()=>o(l.error??new Error("The local drawing library save was cancelled."))})}finally{r.close()}}async function pT(t,r){const s=await Cn();try{await new Promise((o,l)=>{const u=s.transaction(zn,"readwrite"),g=u.objectStore(zn),p=g.get(t);p.onsuccess=()=>{const m=p.result;if(!m){u.abort(),l(new Error("That source drawing is no longer in the local library."));return}g.put({...m,...r,standardsMaster:r.category==="company-standard"&&m.format==="DXF"?r.standardsMaster??m.standardsMaster:!1,projectLabel:r.projectLabel?.trim()||void 0})},p.onerror=()=>l(p.error??new Error("The source drawing could not be updated.")),u.oncomplete=()=>o(),u.onerror=()=>l(u.error??new Error("The source drawing update failed.")),u.onabort=()=>l(u.error??new Error("The source drawing update was cancelled."))})}finally{s.close()}}const fT=String.raw`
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
`;function hi(t,r){let s=0,o=!1,l=!1,u=0;for(let g=0;g<=t.length;g+=1){const p=t[g];if(o?l?l=!1:p==="\\"?l=!0:p==='"'&&(o=!1):p==='"'?o=!0:p==="("?u+=1:p===")"&&(u-=1),g===t.length||p===";"&&!o&&u===0){const m=t.slice(s,g).trim(),y=m.indexOf("=");if(m.slice(0,y).trim().toLowerCase()===r.toLowerCase())return m.slice(y+1).trim();s=g+1}}}function Ly(t){if(/^nil$/i.test(t.trim()))return[];let r=0;const s=()=>{for(;/\s/.test(t[r]??"")&&r<t.length;)r+=1},o=m=>{if(s(),!t.startsWith(m,r))throw new Error("Invalid DXF property list.");r+=m.length},l=()=>{s();const m=t.slice(r).match(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i)?.[0];if(!m||!Number.isFinite(Number(m)))throw new Error("Invalid DXF numeric property.");return r+=m.length,Number(m)},u=()=>{o('"');let m="";for(;r<t.length;){const y=t[r++];if(y==='"')return m;if(y==="\\"){const b=t[r++];if(b!=="\\"&&b!=='"')throw new Error("Unsupported DXF string escape.");m+=b}else{if(y.charCodeAt(0)<32)throw new Error("Invalid control character in DXF property.");m+=y}}throw new Error("Unterminated DXF string.")};o("(");const g=[],p=new Set;for(;;){if(s(),t[r]===")"){r+=1;break}o("(");const m=l();if(!Number.isInteger(m)||p.has(m))throw new Error("Duplicate or invalid DXF property code.");p.add(m),o("."),s();const y=t[r]==='"'?u():l();if(o(")"),g.push([m,y]),g.length>200)throw new Error("Too many DXF properties.")}if(s(),r!==t.length)throw new Error("Unexpected code after DXF properties.");return g}function hT(t){return t>=40&&t<=99&&t!==70||t>=140&&t<=149||t>=170&&t<=179||t>=270&&t<=299||t>=370&&t<=389||t>=420&&t<=429||t>=440&&t<=459}function gT(t,r){const s=o=>{throw new Error(`Legends dimension style "${t}": ${o} Re-extract it with the current local extractor; partial dimension settings are not substituted.`)};hi(r,"format")!=="DXF_PROPERTIES_V1"&&s("complete DXF properties are missing."),hi(r,"recordComplete")!=="1"&&s("the complete native DXF table-record declaration is missing."),/^(?:\(\s*\)|nil)$/i.test(hi(r,"unsupportedCodes")??"")||s("unsupported source properties were reported.");try{const o=Ly(hi(r,"dxfData")??""),l=Ly(hi(r,"resources")??"");return o.every(([u,g])=>hT(u)&&typeof g=="number"||[3,4].includes(u)&&typeof g=="string")||s("invalid property type."),l.every(([u,g])=>u>=340&&u<=347&&typeof g=="string"&&g.trim())||s("invalid named resource."),l.some(([u])=>u===340)||s("the source text-style reference is missing."),{properties:o,resources:l}}catch(o){if(o instanceof Error&&o.message.startsWith("Legends dimension style"))throw o;return s(o instanceof Error?o.message:"invalid DXF properties.")}}const mT=String.raw`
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
`;function yT(t){return`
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
`}const bT=fT+mT+String.raw`; Local CAD standards extractor. Run in Windows AutoCAD on each source drawing.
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
`;function vT(t,r){return`SOURCE_${String(t+1).padStart(3,"0")}.${r==="DXF"?"dxf":"dwg"}`}async function ET(t){if(t.length===0)throw new Error("There are no eligible local source drawings to package.");const r=[{path:"EXTRACT_CAD_STANDARDS.lsp",content:new TextEncoder().encode(bT)},{path:"README_LOCAL_EXTRACTION.txt",content:new TextEncoder().encode(`LOCAL CAD STANDARDS EXTRACTION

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
`)}],s=await Promise.all(t.map(o=>xs(o.id)));return t.forEach((o,l)=>{const u=o.format==="DXF"?ho(s[l]):null;r.push({path:vT(l,o.format),content:u?.content??s[l]})}),tT(r)}function Py(t,r,s){let o=0,l=0;const u=new Map([...s].map(([p,m])=>[p.toUpperCase(),m])),g=t.reviewCandidates.map(p=>{if(p.sourceGroup!==r||p.status!=="needs-review"||p.proposedScope!=="company"||p.item.category!=="symbol"||p.item.sourceKind!=="extracted-dwg")return p;const m=p.item.fields,y=m.find(T=>T.label==="Block name")?.value.trim()??"";if(!y)return p;const b=u.get(y.toUpperCase())?.sourcePlacements??[],v=[...new Set(b.map(T=>T.layer.trim()).filter(Boolean))];v.length&&(l+=1);const E=(m.find(T=>T.label==="Extracted details")?.value??"").split(";").filter(T=>!/^\s*sourceLayer=/i.test(T)).join(";"),C=[...m.filter(T=>!["Extracted details","Source insert layer(s)","Source insert rotation(s)"].includes(T.label)),{label:"Extracted details",value:E+(v.length?`;sourceLayer=${v.join(", ")}`:"")},...v.length?[{label:"Source insert layer(s)",value:v.join(", ")},{label:"Source insert rotation(s)",value:b.map(T=>`${T.rotationDegrees}° on ${T.layer} (${T.count})`).join("; ")}]:[]];return JSON.stringify(m)===JSON.stringify(C)?p:(o+=1,{...p,item:{...p.item,fields:C}})});return{library:o?{...t,reviewCandidates:g}:t,updatedRecords:o,recoveredSymbols:l}}class wT{constructor(r){this._pointer=0,this._eof=!1,this._data=r}next(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);const r={code:parseInt(this._data[this._pointer])};return this._pointer++,r.value=ky(r.code,this._data[this._pointer].trim()),this._pointer++,r.code===0&&r.value==="EOF"&&(this._eof=!0),this.lastReadGroup=r,r}peek(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);const r={code:parseInt(this._data[this._pointer])};return r.value=ky(r.code,this._data[this._pointer+1].trim()),r}rewind(r=1){this._pointer=this._pointer-r*2}hasNext(){return!(this._eof||this._pointer>this._data.length-2)}isEOF(){return this._eof}}function ky(t,r){return t<=9?r:t>=10&&t<=59?parseFloat(r):t>=60&&t<=99?parseInt(r):t>=100&&t<=109?r:t>=110&&t<=149?parseFloat(r):t>=160&&t<=179?parseInt(r):t>=210&&t<=239?parseFloat(r):t>=270&&t<=289?parseInt(r):t>=290&&t<=299?xT(r):t>=300&&t<=369?r:t>=370&&t<=389?parseInt(r):t>=390&&t<=399?r:t>=400&&t<=409?parseInt(r):t>=410&&t<=419?r:t>=420&&t<=429?parseInt(r):t>=430&&t<=439?r:t>=440&&t<=459?parseInt(r):t>=460&&t<=469?parseFloat(r):t>=470&&t<=481||t===999||t>=1e3&&t<=1009?r:t>=1010&&t<=1059?parseFloat(r):t>=1060&&t<=1071?parseInt(r):(console.log("WARNING: Group code does not have a defined type: %j",{code:t,value:r}),r)}function xT(t){if(t==="0")return!1;if(t==="1")return!0;throw TypeError("String '"+t+"' cannot be cast to Boolean type")}const fv=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256,16711680,16744319,13369344,13395558,10027008,10046540,8323072,8339263,4980736,4990502,16727808,16752511,13382400,13401958,10036736,10051404,8331008,8343359,4985600,4992806,16744192,16760703,13395456,13408614,10046464,10056268,8339200,8347455,4990464,4995366,16760576,16768895,13408512,13415014,10056192,10061132,8347392,8351551,4995328,4997670,16776960,16777087,13421568,13421670,10000384,10000460,8355584,8355647,5000192,5000230,12582656,14679935,10079232,11717734,7510016,8755276,6258432,7307071,3755008,4344870,8388352,12582783,6736896,10079334,5019648,7510092,4161280,6258495,2509824,3755046,4194048,10485631,3394560,8375398,2529280,6264908,2064128,5209919,1264640,3099686,65280,8388479,52224,6736998,38912,5019724,32512,4161343,19456,2509862,65343,8388511,52275,6737023,38950,5019743,32543,4161359,19475,2509871,65407,8388543,52326,6737049,38988,5019762,32575,4161375,19494,2509881,65471,8388575,52377,6737074,39026,5019781,32607,4161391,19513,2509890,65535,8388607,52428,6737100,39064,5019800,32639,4161407,19532,2509900,49151,8380415,39372,6730444,29336,5014936,24447,4157311,14668,2507340,32767,8372223,26316,6724044,19608,5010072,16255,4153215,9804,2505036,16383,8364031,13260,6717388,9880,5005208,8063,4149119,4940,2502476,255,8355839,204,6710988,152,5000344,127,4145023,76,2500172,4129023,10452991,3342540,8349388,2490520,6245528,2031743,5193599,1245260,3089996,8323327,12550143,6684876,10053324,4980888,7490712,4128895,6242175,2490444,3745356,12517631,14647295,10027212,11691724,7471256,8735896,6226047,7290751,3735628,4335180,16711935,16744447,13369548,13395660,9961624,9981080,8323199,8339327,4980812,4990540,16711871,16744415,13369497,13395634,9961586,9981061,8323167,8339311,4980793,4990530,16711807,16744383,13369446,13395609,9961548,9981042,8323135,8339295,4980774,4990521,16711743,16744351,13369395,13395583,9961510,9981023,8323103,8339279,4980755,4990511,3355443,5987163,8684676,11382189,14079702,16777215];function ST(t){return fv[t]}function Ke(t){const r={};t.rewind();let s=t.next(),o=s.code;if(r.x=s.value,o+=10,s=t.next(),s.code!=o)throw new Error("Expected code for point value to be "+o+" but got "+s.code+".");return r.y=s.value,o+=10,s=t.next(),s.code!=o?(t.rewind(),r):(r.z=s.value,r)}function Aa(t,r,s){switch(r.code){case 0:t.type=r.value;break;case 5:t.handle=r.value;break;case 6:t.lineType=r.value;break;case 8:t.layer=r.value;break;case 48:t.lineTypeScale=r.value;break;case 60:t.visible=r.value===0;break;case 62:t.colorIndex=r.value,t.color=ST(Math.abs(r.value));break;case 67:t.inPaperSpace=r.value!==0;break;case 100:break;case 101:for(;r.code!=0;)r=s.next();s.rewind();break;case 330:t.ownerHandle=r.value;break;case 347:t.materialObjectHandle=r.value;break;case 370:t.lineweight=r.value;break;case 420:t.color=r.value;break;case 1e3:t.extendedData=t.extendedData||{},t.extendedData.customStrings=t.extendedData.customStrings||[],t.extendedData.customStrings.push(r.value);break;case 1001:t.extendedData=t.extendedData||{},t.extendedData.applicationName=r.value;break;default:return!1}return!0}class TT{constructor(){this.ForEntityName="3DFACE"}parseEntity(r,s){const o={type:s.value,vertices:[]};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 70:o.shape=(s.value&1)===1,o.hasContinuousLinetypePattern=(s.value&128)===128;break;case 10:o.vertices=AT(r,s),s=r.lastReadGroup;break;default:Aa(o,s,r);break}s=r.next()}return o}}function AT(t,r){var s=[],o=!1,l=!1,u=4;for(let p=0;p<=u;p++){for(var g={};!t.isEOF()&&!(r.code===0||l);){switch(r.code){case 10:case 11:case 12:case 13:if(o){l=!0;continue}g.x=r.value,o=!0;break;case 20:case 21:case 22:case 23:g.y=r.value;break;case 30:case 31:case 32:case 33:g.z=r.value;break;default:return s}r=t.next()}s.push(g),o=!1,l=!1}return t.rewind(),s}class DT{constructor(){this.ForEntityName="ARC"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.center=Ke(r);break;case 40:o.radius=s.value;break;case 50:o.startAngle=Math.PI/180*s.value;break;case 51:o.endAngle=Math.PI/180*s.value,o.angleLength=o.endAngle-o.startAngle;break;case 210:o.extrusionDirectionX=s.value;break;case 220:o.extrusionDirectionY=s.value;break;case 230:o.extrusionDirectionZ=s.value;break;default:Aa(o,s,r);break}s=r.next()}return o}}class NT{constructor(){this.ForEntityName="ATTDEF"}parseEntity(r,s){var o={type:s.value,scale:1,textStyle:"STANDARD"};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 1:o.text=s.value;break;case 2:o.tag=s.value;break;case 3:o.prompt=s.value;break;case 7:o.textStyle=s.value;break;case 10:o.startPoint=Ke(r);break;case 11:o.endPoint=Ke(r);break;case 39:o.thickness=s.value;break;case 40:o.textHeight=s.value;break;case 41:o.scale=s.value;break;case 50:o.rotation=s.value;break;case 51:o.obliqueAngle=s.value;break;case 70:o.invisible=!!(s.value&1),o.constant=!!(s.value&2),o.verificationRequired=!!(s.value&4),o.preset=!!(s.value&8);break;case 71:o.backwards=!!(s.value&2),o.mirrored=!!(s.value&4);break;case 72:o.horizontalJustification=s.value;break;case 73:o.fieldLength=s.value;break;case 74:o.verticalJustification=s.value;break;case 100:break;case 210:o.extrusionDirectionX=s.value;break;case 220:o.extrusionDirectionY=s.value;break;case 230:o.extrusionDirectionZ=s.value;break;default:Aa(o,s,r);break}s=r.next()}return o}}class CT{constructor(){this.ForEntityName="CIRCLE"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.center=Ke(r);break;case 40:o.radius=s.value;break;case 50:o.startAngle=Math.PI/180*s.value;break;case 51:const l=Math.PI/180*s.value;l<o.startAngle?o.angleLength=l+2*Math.PI-o.startAngle:o.angleLength=l-o.startAngle,o.endAngle=l;break;default:Aa(o,s,r);break}s=r.next()}return o}}class RT{constructor(){this.ForEntityName="DIMENSION"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 2:o.block=s.value;break;case 10:o.anchorPoint=Ke(r);break;case 11:o.middleOfText=Ke(r);break;case 12:o.insertionPoint=Ke(r);break;case 13:o.linearOrAngularPoint1=Ke(r);break;case 14:o.linearOrAngularPoint2=Ke(r);break;case 15:o.diameterOrRadiusPoint=Ke(r);break;case 16:o.arcPoint=Ke(r);break;case 70:o.dimensionType=s.value;break;case 71:o.attachmentPoint=s.value;break;case 42:o.actualMeasurement=s.value;break;case 1:o.text=s.value;break;case 50:o.angle=s.value;break;default:Aa(o,s,r);break}s=r.next()}return o}}class _T{constructor(){this.ForEntityName="ELLIPSE"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.center=Ke(r);break;case 11:o.majorAxisEndPoint=Ke(r);break;case 40:o.axisRatio=s.value;break;case 41:o.startAngle=s.value;break;case 42:o.endAngle=s.value;break;case 2:o.name=s.value;break;default:Aa(o,s,r);break}s=r.next()}return o}}class IT{constructor(){this.ForEntityName="INSERT"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 2:o.name=s.value;break;case 41:o.xScale=s.value;break;case 42:o.yScale=s.value;break;case 43:o.zScale=s.value;break;case 10:o.position=Ke(r);break;case 50:o.rotation=s.value;break;case 70:o.columnCount=s.value;break;case 71:o.rowCount=s.value;break;case 44:o.columnSpacing=s.value;break;case 45:o.rowSpacing=s.value;break;case 210:o.extrusionDirection=Ke(r);break;default:Aa(o,s,r);break}s=r.next()}return o}}class LT{constructor(){this.ForEntityName="LINE"}parseEntity(r,s){const o={type:s.value,vertices:[]};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.vertices.unshift(Ke(r));break;case 11:o.vertices.push(Ke(r));break;case 210:o.extrusionDirection=Ke(r);break;case 100:break;default:Aa(o,s,r);break}s=r.next()}return o}}class PT{constructor(){this.ForEntityName="LWPOLYLINE"}parseEntity(r,s){const o={type:s.value,vertices:[]};let l=0;for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 38:o.elevation=s.value;break;case 39:o.depth=s.value;break;case 70:o.shape=(s.value&1)===1,o.hasContinuousLinetypePattern=(s.value&128)===128;break;case 90:l=s.value;break;case 10:o.vertices=kT(l,r);break;case 43:s.value!==0&&(o.width=s.value);break;case 210:o.extrusionDirectionX=s.value;break;case 220:o.extrusionDirectionY=s.value;break;case 230:o.extrusionDirectionZ=s.value;break;default:Aa(o,s,r);break}s=r.next()}return o}}function kT(t,r){if(!t||t<=0)throw Error("n must be greater than 0 verticies");const s=[];let o=!1,l=!1,u=r.lastReadGroup;for(let g=0;g<t;g++){const p={};for(;!r.isEOF()&&!(u.code===0||l);){switch(u.code){case 10:if(o){l=!0;continue}p.x=u.value,o=!0;break;case 20:p.y=u.value;break;case 30:p.z=u.value;break;case 40:p.startWidth=u.value;break;case 41:p.endWidth=u.value;break;case 42:u.value!=0&&(p.bulge=u.value);break;default:return r.rewind(),o&&s.push(p),r.rewind(),s}u=r.next()}s.push(p),o=!1,l=!1}return r.rewind(),s}class OT{constructor(){this.ForEntityName="MTEXT"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 3:o.text?o.text+=s.value:o.text=s.value;break;case 1:o.text?o.text+=s.value:o.text=s.value;break;case 10:o.position=Ke(r);break;case 11:o.directionVector=Ke(r);break;case 40:o.height=s.value;break;case 41:o.width=s.value;break;case 50:o.rotation=s.value;break;case 71:o.attachmentPoint=s.value;break;case 72:o.drawingDirection=s.value;break;default:Aa(o,s,r);break}s=r.next()}return o}}class jT{constructor(){this.ForEntityName="POINT"}parseEntity(r,s){const l={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:l.position=Ke(r);break;case 39:l.thickness=s.value;break;case 210:l.extrusionDirection=Ke(r);break;case 100:break;default:Aa(l,s,r);break}s=r.next()}return l}}class qT{constructor(){this.ForEntityName="VERTEX"}parseEntity(r,s){var o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.x=s.value;break;case 20:o.y=s.value;break;case 30:o.z=s.value;break;case 40:break;case 41:break;case 42:s.value!=0&&(o.bulge=s.value);break;case 70:o.curveFittingVertex=(s.value&1)!==0,o.curveFitTangent=(s.value&2)!==0,o.splineVertex=(s.value&8)!==0,o.splineControlPoint=(s.value&16)!==0,o.threeDPolylineVertex=(s.value&32)!==0,o.threeDPolylineMesh=(s.value&64)!==0,o.polyfaceMeshVertex=(s.value&128)!==0;break;case 50:break;case 71:o.faceA=s.value;break;case 72:o.faceB=s.value;break;case 73:o.faceC=s.value;break;case 74:o.faceD=s.value;break;default:Aa(o,s,r);break}s=r.next()}return o}}class MT{constructor(){this.ForEntityName="POLYLINE"}parseEntity(r,s){var o={type:s.value,vertices:[]};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:break;case 20:break;case 30:break;case 39:o.thickness=s.value;break;case 40:break;case 41:break;case 70:o.shape=(s.value&1)!==0,o.includesCurveFitVertices=(s.value&2)!==0,o.includesSplineFitVertices=(s.value&4)!==0,o.is3dPolyline=(s.value&8)!==0,o.is3dPolygonMesh=(s.value&16)!==0,o.is3dPolygonMeshClosed=(s.value&32)!==0,o.isPolyfaceMesh=(s.value&64)!==0,o.hasContinuousLinetypePattern=(s.value&128)!==0;break;case 71:break;case 72:break;case 73:break;case 74:break;case 75:break;case 210:o.extrusionDirection=Ke(r);break;default:Aa(o,s,r);break}s=r.next()}return o.vertices=$T(r,s),o}}function $T(t,r){const s=new qT,o=[];for(;!t.isEOF();)if(r.code===0){if(r.value==="VERTEX")o.push(s.parseEntity(t,r)),r=t.lastReadGroup;else if(r.value==="SEQEND"){FT(t,r);break}}return o}function FT(t,r){const s={type:r.value};for(r=t.next();!t.isEOF()&&r.code!=0;)Aa(s,r,t),r=t.next();return s}class UT{constructor(){this.ForEntityName="SOLID"}parseEntity(r,s){const o={type:s.value,points:[]};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.points[0]=Ke(r);break;case 11:o.points[1]=Ke(r);break;case 12:o.points[2]=Ke(r);break;case 13:o.points[3]=Ke(r);break;case 210:o.extrusionDirection=Ke(r);break;default:Aa(o,s,r);break}s=r.next()}return o}}class BT{constructor(){this.ForEntityName="SPLINE"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.controlPoints||(o.controlPoints=[]),o.controlPoints.push(Ke(r));break;case 11:o.fitPoints||(o.fitPoints=[]),o.fitPoints.push(Ke(r));break;case 12:o.startTangent=Ke(r);break;case 13:o.endTangent=Ke(r);break;case 40:o.knotValues||(o.knotValues=[]),o.knotValues.push(s.value);break;case 70:(s.value&1)!=0&&(o.closed=!0),(s.value&2)!=0&&(o.periodic=!0),(s.value&4)!=0&&(o.rational=!0),(s.value&8)!=0&&(o.planar=!0),(s.value&16)!=0&&(o.planar=!0,o.linear=!0);break;case 71:o.degreeOfSplineCurve=s.value;break;case 72:o.numberOfKnots=s.value;break;case 73:o.numberOfControlPoints=s.value;break;case 74:o.numberOfFitPoints=s.value;break;case 210:o.normalVector=Ke(r);break;default:Aa(o,s,r);break}s=r.next()}return o}}class zT{constructor(){this.ForEntityName="TEXT"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.startPoint=Ke(r);break;case 11:o.endPoint=Ke(r);break;case 40:o.textHeight=s.value;break;case 41:o.xScale=s.value;break;case 50:o.rotation=s.value;break;case 1:o.text=s.value;break;case 72:o.halign=s.value;break;case 73:o.valign=s.value;break;default:Aa(o,s,r);break}s=r.next()}return o}}var sc={exports:{}},YT=sc.exports,Oy;function HT(){return Oy||(Oy=1,(function(t){(function(r,s){t.exports?t.exports=s():r.log=s()})(YT,function(){var r=function(){},s="undefined",o=typeof window!==s&&typeof window.navigator!==s&&/Trident\/|MSIE /.test(window.navigator.userAgent),l=["trace","debug","info","warn","error"],u={},g=null;function p(T,S){var A=T[S];if(typeof A.bind=="function")return A.bind(T);try{return Function.prototype.bind.call(A,T)}catch{return function(){return Function.prototype.apply.apply(A,[T,arguments])}}}function m(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function y(T){return T==="debug"&&(T="log"),typeof console===s?!1:T==="trace"&&o?m:console[T]!==void 0?p(console,T):console.log!==void 0?p(console,"log"):r}function b(){for(var T=this.getLevel(),S=0;S<l.length;S++){var A=l[S];this[A]=S<T?r:this.methodFactory(A,T,this.name)}if(this.log=this.debug,typeof console===s&&T<this.levels.SILENT)return"No console available for logging"}function v(T){return function(){typeof console!==s&&(b.call(this),this[T].apply(this,arguments))}}function f(T,S,A){return y(T)||v.apply(this,arguments)}function E(T,S){var A=this,I,L,N,x="loglevel";typeof T=="string"?x+=":"+T:typeof T=="symbol"&&(x=void 0);function M(te){var F=(l[te]||"silent").toUpperCase();if(!(typeof window===s||!x)){try{window.localStorage[x]=F;return}catch{}try{window.document.cookie=encodeURIComponent(x)+"="+F+";"}catch{}}}function R(){var te;if(!(typeof window===s||!x)){try{te=window.localStorage[x]}catch{}if(typeof te===s)try{var F=window.document.cookie,ce=encodeURIComponent(x),ve=F.indexOf(ce+"=");ve!==-1&&(te=/^([^;]+)/.exec(F.slice(ve+ce.length+1))[1])}catch{}return A.levels[te]===void 0&&(te=void 0),te}}function P(){if(!(typeof window===s||!x)){try{window.localStorage.removeItem(x)}catch{}try{window.document.cookie=encodeURIComponent(x)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}function B(te){var F=te;if(typeof F=="string"&&A.levels[F.toUpperCase()]!==void 0&&(F=A.levels[F.toUpperCase()]),typeof F=="number"&&F>=0&&F<=A.levels.SILENT)return F;throw new TypeError("log.setLevel() called with invalid level: "+te)}A.name=T,A.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},A.methodFactory=S||f,A.getLevel=function(){return N??L??I},A.setLevel=function(te,F){return N=B(te),F!==!1&&M(N),b.call(A)},A.setDefaultLevel=function(te){L=B(te),R()||A.setLevel(te,!1)},A.resetLevel=function(){N=null,P(),b.call(A)},A.enableAll=function(te){A.setLevel(A.levels.TRACE,te)},A.disableAll=function(te){A.setLevel(A.levels.SILENT,te)},A.rebuild=function(){if(g!==A&&(I=B(g.getLevel())),b.call(A),g===A)for(var te in u)u[te].rebuild()},I=B(g?g.getLevel():"WARN");var ne=R();ne!=null&&(N=B(ne)),b.call(A)}g=new E,g.getLogger=function(S){if(typeof S!="symbol"&&typeof S!="string"||S==="")throw new TypeError("You must supply a name when creating a logger.");var A=u[S];return A||(A=u[S]=new E(S,g.methodFactory)),A};var C=typeof window!==s?window.log:void 0;return g.noConflict=function(){return typeof window!==s&&window.log===g&&(window.log=C),g},g.getLoggers=function(){return u},g.default=g,g})})(sc)),sc.exports}var VT=HT();const We=Mi(VT);We.setLevel("error");function GT(t){t.registerEntityHandler(TT),t.registerEntityHandler(DT),t.registerEntityHandler(NT),t.registerEntityHandler(CT),t.registerEntityHandler(RT),t.registerEntityHandler(_T),t.registerEntityHandler(IT),t.registerEntityHandler(LT),t.registerEntityHandler(PT),t.registerEntityHandler(OT),t.registerEntityHandler(jT),t.registerEntityHandler(MT),t.registerEntityHandler(UT),t.registerEntityHandler(BT),t.registerEntityHandler(zT)}class hv{constructor(){this._entityHandlers={},GT(this)}parse(r){return typeof r=="string"?this._parse(r):(console.error("Cannot read dxf source of type `"+typeof r),null)}registerEntityHandler(r){const s=new r;this._entityHandlers[s.ForEntityName]=s}parseSync(r){return this.parse(r)}parseStream(r){let s="";const o=this;return new Promise((l,u)=>{r.on("data",g=>{s+=g}),r.on("end",()=>{try{l(o._parse(s))}catch(g){u(g)}}),r.on("error",g=>{u(g)})})}_parse(r){const s={};let o=0;const l=r.split(/\r\n|\r|\n/g),u=new wT(l);if(!u.hasNext())throw Error("Empty file");const g=this;let p;function m(){for(p=u.next();!u.isEOF();)if(p.code===0&&p.value==="SECTION"){if(p=u.next(),p.code!==2){console.error("Unexpected code %s after 0:SECTION",gv(p)),p=u.next();continue}p.value==="HEADER"?(We.debug("> HEADER"),s.header=y(),We.debug("<")):p.value==="BLOCKS"?(We.debug("> BLOCKS"),s.blocks=b(),We.debug("<")):p.value==="ENTITIES"?(We.debug("> ENTITIES"),s.entities=L(!1),We.debug("<")):p.value==="TABLES"?(We.debug("> TABLES"),s.tables=f(),We.debug("<")):p.value==="EOF"?We.debug("EOF"):We.warn("Skipping section '%s'",p.value)}else p=u.next()}function y(){let M=null,R=null;const P={};for(p=u.next();;){if(Mn(p,0,"ENDSEC")){M&&(P[M]=R);break}else p.code===9?(M&&(P[M]=R),M=p.value):p.code===10?R={x:p.value}:p.code===20?R.y=p.value:p.code===30?R.z=p.value:R=p.value;p=u.next()}return p=u.next(),P}function b(){const M={};for(p=u.next();p.value!=="EOF"&&!Mn(p,0,"ENDSEC");)if(Mn(p,0,"BLOCK")){We.debug("block {");const R=v();We.debug("}"),x(R),R.name?M[R.name]=R:We.error('block with handle "'+R.handle+'" is missing a name.')}else gs(p),p=u.next();return M}function v(){const M={};for(p=u.next();p.value!=="EOF";){switch(p.code){case 1:M.xrefPath=p.value,p=u.next();break;case 2:M.name=p.value,p=u.next();break;case 3:M.name2=p.value,p=u.next();break;case 5:M.handle=p.value,p=u.next();break;case 8:M.layer=p.value,p=u.next();break;case 10:M.position=N(p),p=u.next();break;case 67:M.paperSpace=!!(p.value&&p.value==1),p=u.next();break;case 70:p.value!=0&&(M.type=p.value),p=u.next();break;case 100:p=u.next();break;case 330:M.ownerHandle=p.value,p=u.next();break;case 0:if(p.value=="ENDBLK")break;M.entities=L(!0);break;default:gs(p),p=u.next()}if(Mn(p,0,"ENDBLK")){p=u.next();break}}return M}function f(){const M={};for(p=u.next();p.value!=="EOF"&&!Mn(p,0,"ENDSEC");)Mn(p,0,"TABLE")?(p=u.next(),I[p.value]?(We.debug(p.value+" Table {"),M[I[p.value].tableName]=C(p),We.debug("}")):We.debug("Unhandled Table "+p.value)):p=u.next();return p=u.next(),M}const E="ENDTAB";function C(M){const R=I[M.value],P={};let B=0;for(p=u.next();!Mn(p,0,E);)switch(p.code){case 5:P.handle=p.value,p=u.next();break;case 330:P.ownerHandle=p.value,p=u.next();break;case 100:p.value==="AcDbSymbolTable"||gs(p),p=u.next();break;case 70:B=p.value,p=u.next();break;case 0:p.value===R.dxfSymbolName?P[R.tableRecordsProperty]=R.parseTableRecords():(gs(p),p=u.next());break;default:gs(p),p=u.next()}const ne=P[R.tableRecordsProperty];if(ne){let te=(()=>{if(ne.constructor===Array)return ne.length;if(typeof ne=="object")return Object.keys(ne).length})();B!==te&&We.warn("Parsed "+te+" "+R.dxfSymbolName+"'s but expected "+B)}return p=u.next(),P}function T(){const M=[];let R={};for(We.debug("ViewPort {"),p=u.next();!Mn(p,0,E);)switch(p.code){case 2:R.name=p.value,p=u.next();break;case 10:R.lowerLeftCorner=N(p),p=u.next();break;case 11:R.upperRightCorner=N(p),p=u.next();break;case 12:R.center=N(p),p=u.next();break;case 13:R.snapBasePoint=N(p),p=u.next();break;case 14:R.snapSpacing=N(p),p=u.next();break;case 15:R.gridSpacing=N(p),p=u.next();break;case 16:R.viewDirectionFromTarget=N(p),p=u.next();break;case 17:R.viewTarget=N(p),p=u.next();break;case 42:R.lensLength=p.value,p=u.next();break;case 43:R.frontClippingPlane=p.value,p=u.next();break;case 44:R.backClippingPlane=p.value,p=u.next();break;case 45:R.viewHeight=p.value,p=u.next();break;case 50:R.snapRotationAngle=p.value,p=u.next();break;case 51:R.viewTwistAngle=p.value,p=u.next();break;case 79:R.orthographicType=p.value,p=u.next();break;case 110:R.ucsOrigin=N(p),p=u.next();break;case 111:R.ucsXAxis=N(p),p=u.next();break;case 112:R.ucsYAxis=N(p),p=u.next();break;case 110:R.ucsOrigin=N(p),p=u.next();break;case 281:R.renderMode=p.value,p=u.next();break;case 281:R.defaultLightingType=p.value,p=u.next();break;case 292:R.defaultLightingOn=p.value,p=u.next();break;case 330:R.ownerHandle=p.value,p=u.next();break;case 63:case 421:case 431:R.ambientColor=p.value,p=u.next();break;case 0:p.value==="VPORT"&&(We.debug("}"),M.push(R),We.debug("ViewPort {"),R={},p=u.next());break;default:gs(p),p=u.next();break}return We.debug("}"),M.push(R),M}function S(){const M={};let R={},P=0,B;for(We.debug("LType {"),p=u.next();!Mn(p,0,"ENDTAB");)switch(p.code){case 2:R.name=p.value,B=p.value,p=u.next();break;case 3:R.description=p.value,p=u.next();break;case 73:P=p.value,P>0&&(R.pattern=[]),p=u.next();break;case 40:R.patternLength=p.value,p=u.next();break;case 49:R.pattern.push(p.value),p=u.next();break;case 0:We.debug("}"),P>0&&P!==R.pattern.length&&We.warn("lengths do not match on LTYPE pattern"),M[B]=R,R={},We.debug("LType {"),p=u.next();break;default:p=u.next()}return We.debug("}"),M[B]=R,M}function A(){const M={};let R={},P;for(We.debug("Layer {"),p=u.next();!Mn(p,0,"ENDTAB");)switch(p.code){case 2:R.name=p.value,P=p.value,p=u.next();break;case 62:R.visible=p.value>=0,R.colorIndex=Math.abs(p.value),R.color=XT(R.colorIndex),p=u.next();break;case 70:R.frozen=(p.value&1)!=0||(p.value&2)!=0,p=u.next();break;case 0:p.value==="LAYER"&&(We.debug("}"),M[P]=R,We.debug("Layer {"),R={},P=void 0,p=u.next());break;default:gs(p),p=u.next();break}return We.debug("}"),M[P]=R,M}const I={VPORT:{tableRecordsProperty:"viewPorts",tableName:"viewPort",dxfSymbolName:"VPORT",parseTableRecords:T},LTYPE:{tableRecordsProperty:"lineTypes",tableName:"lineType",dxfSymbolName:"LTYPE",parseTableRecords:S},LAYER:{tableRecordsProperty:"layers",tableName:"layer",dxfSymbolName:"LAYER",parseTableRecords:A}};function L(M){const R=[],P=M?"ENDBLK":"ENDSEC";for(M||(p=u.next());;)if(p.code===0){if(p.value===P)break;const B=g._entityHandlers[p.value];if(B!=null){We.debug(p.value+" {");const ne=B.parseEntity(u,p);p=u.lastReadGroup,We.debug("}"),x(ne),R.push(ne)}else{We.warn("Unhandled entity "+p.value),p=u.next();continue}}else p=u.next();return P=="ENDSEC"&&(p=u.next()),R}function N(M){const R={};let P=M.code;if(R.x=M.value,P+=10,M=u.next(),M.code!=P)throw new Error("Expected code for point value to be "+P+" but got "+M.code+".");return R.y=M.value,P+=10,M=u.next(),M.code!=P?(u.rewind(),R):(R.z=M.value,R)}function x(M){if(!M)throw new TypeError("entity cannot be undefined or null");M.handle||(M.handle=o++)}return m(),s}}function Mn(t,r,s){return t.code===r&&t.value===s}function gs(t){We.debug("unhandled group "+gv(t))}function gv(t){return t.code+":"+t.value}function XT(t){return fv[t]}const ec=360,gi=210,ro=16,WT="#78d8b0",KT=[1,0,0,1,0,0],ZT=new Set(["0","PIPE_PRI","F_PIPE_PRI","PIPE_PRIMARY","F_PIPE_PRIMARY","PRIMARY PIPING"]);function QT(t){const r=String(t??"").trim().toUpperCase().replace(/\s+/g," ");return!r||ZT.has(r)}function af(t){return/\barrow\b/i.test(t.replace(/[_-]+/g," "))}function mv(t){return af(t)}function Oa(t){if(!t||typeof t!="object")return null;const r=t;return typeof r.x=="number"&&Number.isFinite(r.x)&&typeof r.y=="number"&&Number.isFinite(r.y)?{x:r.x,y:r.y}:null}function yv(t,r){return{x:t[0]*r.x+t[2]*r.y+t[4],y:t[1]*r.x+t[3]*r.y+t[5]}}function JT(t,r){return[t[0]*r[0]+t[2]*r[1],t[1]*r[0]+t[3]*r[1],t[0]*r[2]+t[2]*r[3],t[1]*r[2]+t[3]*r[3],t[0]*r[4]+t[2]*r[5]+t[4],t[1]*r[4]+t[3]*r[5]+t[5]]}function zt(t,r){return typeof t=="number"&&Number.isFinite(t)?t:r}function mi(t){return Array.isArray(t)?t.map(Oa).filter(r=>r!==null):[]}function Np(t){const r=Oa(t);return r?{...r,z:zt(t.z,0)}:null}function eA(t,r,s){const o={},l=(p,m)=>{const y=Np(m);y&&(o[p]=y)},u=(p,m)=>{Array.isArray(m)&&(o[p]=m.flatMap(y=>{const b=Np(y);return b?[b]:[]}))},g=(p,m)=>{typeof m=="number"&&Number.isFinite(m)&&(o[p]=m)};if(t==="LINE")u("vertices",r.vertices);else if(t==="ARC"||t==="CIRCLE")l("center",r.center),g("radius",r.radius),t==="ARC"&&(g("startAngle",r.startAngle),g("endAngle",r.endAngle));else if(t==="LWPOLYLINE"||t==="POLYLINE")Array.isArray(r.vertices)&&(o.vertices=r.vertices.flatMap(p=>{if(!p||typeof p!="object")return[];const m=p;return typeof m.x!="number"||typeof m.y!="number"||!Number.isFinite(m.x)||!Number.isFinite(m.y)?[]:[{x:m.x,y:m.y,z:zt(m.z,0),bulge:zt(m.bulge,0)}]})),o.closed=r.shape===!0||(Number(r.shape)&1)===1;else if(t==="ELLIPSE")l("center",r.center),l("majorAxisEndPoint",r.majorAxisEndPoint),g("axisRatio",r.axisRatio),g("startAngle",r.startAngle),g("endAngle",r.endAngle);else if(t==="SPLINE"){u("fitPoints",r.fitPoints),u("controlPoints",r.controlPoints);for(const p of["degreeOfSplineCurve","closed","periodic","knots","weights"]){const m=r[p];(typeof m=="number"||typeof m=="boolean"||Array.isArray(m)&&m.every(y=>typeof y=="number"&&Number.isFinite(y)))&&(o[p]=m)}}else return null;return{type:t,transform:[...s],geometry:o}}function bv(t){return typeof t!="string"?"":t.replace(/\\P/gi," ").replace(/\\[A-Za-z][^;]*;/g,"").replace(/[{}]/g,"").replace(/\s+/g," ").trim()}function tA(t,r,s){return t.layer&&t.layer!=="0"?r.get(t.layer)??s:s}function aA(t){const r=Math.max(0,Math.min(16777215,Math.trunc(t))),s=`#${r.toString(16).padStart(6,"0")}`,o=r>>16&255,l=r>>8&255,u=r&255;return o+l+u<72?"#d5e1e8":s}function nA(t){const r=new Map;for(const s of Object.values(t.tables?.layer?.layers??{}))Number.isFinite(s.color)&&r.set(s.name,aA(s.color));return r}function rA(t,r,s,o){const l=o-s;if(!Number.isFinite(l))return[];const u=(l%(Math.PI*2)+Math.PI*2)%(Math.PI*2)||Math.PI*2,g=Math.max(8,Math.min(96,Math.ceil(Math.abs(u)/(Math.PI/24))));return Array.from({length:g+1},(p,m)=>{const y=s+u*m/g;return{x:t.x+Math.cos(y)*r,y:t.y+Math.sin(y)*r}})}function sA(t,r){if(!Array.isArray(t))return[];const s=t.map(u=>{if(!u||typeof u!="object")return null;const g=u,p=Oa(g);return p?{...p,bulge:zt(g.bulge,0)}:null}).filter(u=>u!==null);if(s.length<2)return s.map(({x:u,y:g})=>({x:u,y:g}));const o=[{x:s[0].x,y:s[0].y}],l=r?s.length:s.length-1;for(let u=0;u<l;u+=1){const g=s[u],p=s[(u+1)%s.length],m=g.bulge,y=p.x-g.x,b=p.y-g.y,v=Math.hypot(y,b);if(Math.abs(m)<1e-5||v<1e-8){o.push({x:p.x,y:p.y});continue}const f=4*Math.atan(m),E=v*(1-m*m)/(4*m),C={x:(g.x+p.x)/2-b/v*E,y:(g.y+p.y)/2+y/v*E},T=Math.atan2(g.y-C.y,g.x-C.x),S=Math.max(4,Math.min(48,Math.ceil(Math.abs(f)/(Math.PI/16))));for(let A=1;A<=S;A+=1){const I=T+f*A/S;o.push({x:C.x+Math.cos(I)*Math.hypot(g.x-C.x,g.y-C.y),y:C.y+Math.sin(I)*Math.hypot(g.x-C.x,g.y-C.y)})}}return r&&o.length>1&&o.pop(),o}function oA(t,r){const s=Oa(t.position)??{x:0,y:0},o=Oa(r.position)??{x:0,y:0},l=zt(t.xScale,1),u=zt(t.yScale,1),g=zt(t.rotation,0)*Math.PI/180,p=Math.cos(g),m=Math.sin(g),y=p*l,b=m*l,v=-m*u,f=p*u;return[y,b,v,f,s.x-y*o.x-v*o.y,s.y-b*o.x-f*o.y]}function Ur(t,r,s,o,l){const u=r.map(g=>yv(o,g));u.length>=2&&t.paths.push({points:u,closed:s,color:l})}function vv(t,r,s,o,l,u,g=new Set,p=0){if(p>8){u.unsupported.add("nested block depth");return}for(const m of t){if(!m)continue;const y=m,b=String(y.type??"").toUpperCase();if(!b||y.visible===!1)continue;const v=tA(y,s,l);if(b==="INSERT"){const E=String(y.name??""),C=Object.entries(r).find(([I])=>I.toUpperCase()===E.toUpperCase())?.[1];if(!C||g.has(E.toUpperCase())){u.unsupported.add(b);continue}u.nestedInsertCount+=1;const T=JT(o,oA(y,C)),S=y.layer&&y.layer!=="0"?s.get(y.layer)??l:l,A=new Set(g);A.add(E.toUpperCase()),vv(C.entities??[],r,s,T,S,u,A,p+1);continue}const f=eA(b,y,o);if(f&&u.primitives.push(f),b==="LINE"){Ur(u,mi(y.vertices),!1,o,v);continue}if(b==="CIRCLE"||b==="ARC"){const E=Oa(y.center),C=zt(y.radius,0);if(!E||C<=0)continue;const T=b==="ARC"?zt(y.startAngle,0):0,S=b==="ARC"?zt(y.endAngle,Math.PI*2):Math.PI*2;Ur(u,rA(E,C,T,S),b==="CIRCLE",o,v);continue}if(b==="ELLIPSE"){const E=Oa(y.center),C=Oa(y.majorAxisEndPoint),T=zt(y.axisRatio,1);if(!E||!C||T<=0)continue;const S=zt(y.startAngle,0),A=zt(y.endAngle,Math.PI*2)-S;if(!Number.isFinite(A))continue;const I=(A%(Math.PI*2)+Math.PI*2)%(Math.PI*2)||Math.PI*2,L=S+I,N=Math.max(12,Math.min(96,Math.ceil((L-S)*24))),x=Array.from({length:N+1},(M,R)=>{const P=S+(L-S)*R/N;return{x:E.x+C.x*Math.cos(P)-C.y*T*Math.sin(P),y:E.y+C.y*Math.cos(P)+C.x*T*Math.sin(P)}});Ur(u,x,Math.abs(L-S-Math.PI*2)<.03,o,v);continue}if(b==="LWPOLYLINE"||b==="POLYLINE"){const E=y.shape===!0||(Number(y.shape)&1)===1,C=sA(y.vertices,E);Ur(u,C,E,o,v);continue}if(b==="SOLID"||b==="3DFACE"){const E=mi(y.points??y.vertices);Ur(u,E,!0,o,v);continue}if(b==="SPLINE"){const E=mi(y.fitPoints).length>=2?mi(y.fitPoints):mi(y.controlPoints);Ur(u,E,y.closed===!0,o,v),E.length&&u.unsupported.add("SPLINE approximation");continue}if(b==="TEXT"||b==="MTEXT"||b==="ATTDEF"){const E=bv(y.text),C=Oa(y.startPoint)??Oa(y.position);if(!C||!E)continue;const T=yv(o,C),S=Math.max(1,zt(y.textHeight,zt(y.height,2.5))),A=Math.max(Math.hypot(o[0],o[1]),Math.hypot(o[2],o[3]),.1);u.texts.push({point:T,text:E,height:S*A,rotation:zt(y.rotation,0)-Math.atan2(o[1],o[0])*180/Math.PI,color:v});continue}if(b==="POINT"){const E=Oa(y.position);E&&(Ur(u,[{x:E.x-.5,y:E.y},{x:E.x+.5,y:E.y}],!1,o,v),Ur(u,[{x:E.x,y:E.y-.5},{x:E.x,y:E.y+.5}],!1,o,v));continue}u.unsupported.add(b)}}function Ev(t){const r=[...t.paths.flatMap(s=>s.points),...t.texts.map(s=>s.point)];return r.length?{minX:Math.min(...r.map(s=>s.x)),minY:Math.min(...r.map(s=>s.y)),maxX:Math.max(...r.map(s=>s.x)),maxY:Math.max(...r.map(s=>s.y))}:null}function iA(t){const r=Ev(t);if(!r)return;const s=Math.max(r.maxX-r.minX,1e-6),o=Math.max(r.maxY-r.minY,1e-6),l=Math.min((ec-ro*2)/s,(gi-ro*2)/o),u=b=>ro+(b-r.minX)*l+(ec-ro*2-s*l)/2,g=b=>gi-ro-(b-r.minY)*l-(gi-ro*2-o*l)/2,p=b=>b.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&apos;"),m=t.paths.map(b=>{const v=b.points.map((f,E)=>`${E?"L":"M"}${u(f.x).toFixed(2)} ${g(f.y).toFixed(2)}`);return b.closed&&v.push("Z"),`<path d="${v.join(" ")}" fill="none" stroke="${b.color}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>`}).join(""),y=t.texts.map(b=>{const v=u(b.point.x),f=g(b.point.y),E=Math.max(4,Math.min(20,b.height*l));return`<text x="${v.toFixed(2)}" y="${f.toFixed(2)}" fill="${b.color}" font-family="Arial Narrow,sans-serif" font-size="${E.toFixed(2)}" transform="rotate(${-b.rotation.toFixed(2)} ${v.toFixed(2)} ${f.toFixed(2)})">${p(b.text)}</text>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ec} ${gi}" role="img"><rect width="${ec}" height="${gi}" fill="#0d1722"/>${m}${y}</svg>`}function lA(t,r,s){const o=Oa(s.position)??{x:0,y:0},l=Oa(r.position)??{x:0,y:0},u=zt(s.xScale,1),g=zt(s.yScale,1),p=zt(s.rotation,0)*Math.PI/180,m=Math.cos(p),y=Math.sin(p),b=[{x:t.minX,y:t.minY},{x:t.minX,y:t.maxY},{x:t.maxX,y:t.minY},{x:t.maxX,y:t.maxY}].map(v=>{const f=(v.x-l.x)*u,E=(v.y-l.y)*g;return{x:o.x+m*f-y*E,y:o.y+y*f+m*E}});return{minX:Math.min(...b.map(v=>v.x)),minY:Math.min(...b.map(v=>v.y)),maxX:Math.max(...b.map(v=>v.x)),maxY:Math.max(...b.map(v=>v.y))}}function cA(t){return Oa(t.startPoint)??Oa(t.position)}function dA(t){return bv(t.text)}function wv(t,r){return r.map(s=>s).filter(s=>s.type?.toUpperCase()==="INSERT"&&String(s.name??"").toUpperCase()===t.toUpperCase())}function uA(t){const r=new Map;for(const s of t){const o=String(s.layer??"0").trim()||"0",l=zt(s.rotation,0),u=Math.round((l%360+360)%360),g=`${o.toUpperCase()}|${u}`,p=r.get(g);p?p.count+=1:r.set(g,{layer:o,rotationDegrees:u,count:1})}return[...r.values()].sort((s,o)=>s.layer.localeCompare(o.layer)||s.rotationDegrees-o.rotationDegrees)}function pA(t,r,s,o){const l=wv(t,o),u=l.filter(v=>!QT(v.layer)),g=l.length>0&&u.length===0;if(mv(t))return{labels:[],skippedContextOnly:g};const p=o.map(v=>v).filter(v=>["TEXT","MTEXT","ATTRIB"].includes(String(v.type??"").toUpperCase())).map(v=>({text:dA(v),point:cA(v),height:Math.max(1,zt(v.textHeight,zt(v.height,2.5)))})).filter(v=>!!(v.text&&v.point)&&!af(v.text)),m=[];for(const v of u){const f=lA(s,r,v),E=(f.minY+f.maxY)/2,C=Math.max(f.maxX-f.minX,1),T=Math.max(f.maxY-f.minY,1),A=p.map(P=>{const B=P.point.x-f.maxX,ne=Math.abs(P.point.y-E),te=Math.max(C*8,P.height*40,30),F=Math.max(T*1.1,P.height*7);return{...P,dx:B,dy:ne,score:Math.max(0,B)+ne*1.75,maxGap:te,maxVertical:F}}).filter(P=>P.dx>=-P.height*.5&&P.dx<=P.maxGap&&P.dy<=P.maxVertical).filter(P=>P.dx>=0).sort((P,B)=>P.score-B.score),I=A.length?A:p.map(P=>({...P,dx:P.point.x-f.maxX,dy:Math.abs(P.point.y-E),score:Math.hypot(P.point.x-(f.minX+f.maxX)/2,P.point.y-E),maxGap:Math.max(C*10,P.height*50,40),maxVertical:Math.max(T*2,P.height*10)})).filter(P=>P.score<=Math.max(C*8,T*10,P.height*60)).sort((P,B)=>P.score-B.score),L=I[0];if(!L)continue;const N=Math.max(L.height*2,C*.04,.5),x=Math.max(L.height*7,T*.8),M=I.filter(P=>Math.abs(P.point.x-L.point.x)<=N&&Math.abs(P.point.y-L.point.y)<=x).sort((P,B)=>B.point.y-P.point.y).slice(0,8),R=[...new Set(M.map(P=>P.text))].join(" · ");R&&m.push({text:R,score:L.score})}const y=new Map;for(const v of m){const f=v.text.toLowerCase().replace(/\s+/g," ").trim(),E=y.get(f);(E===void 0||v.score<E.score)&&y.set(f,v)}const b=u.length>1&&y.size>1;return{labels:b?[]:[...y.values()].sort((v,f)=>v.score-f.score).slice(0,4).map(v=>v.text),skippedContextOnly:g,...b?{ambiguous:!0}:{}}}function fc(t,r){let s;try{s=new hv().parseSync(t)}catch(g){const p=g instanceof Error?g.message:"Unknown DXF parser error";throw new Error(`The overview DXF could not be read: ${p}`)}if(!s?.blocks||!Array.isArray(s.entities))throw new Error("The overview DXF does not contain readable block and model-space data.");const o=nA(s),l=new Map(Object.entries(s.blocks).map(([g,p])=>[g.toUpperCase(),p])),u=new Map;for(const g of new Set(r)){const p=l.get(g.toUpperCase());if(!p||g.startsWith("*"))continue;const m={paths:[],texts:[],unsupported:new Set,primitives:[],nestedInsertCount:0};vv(p.entities??[],s.blocks,o,KT,WT,m,new Set([p.name.toUpperCase()]));const y=Ev(m),b=m.paths.flatMap(N=>N.points),v=b.length?{minX:Math.min(...b.map(N=>N.x)),minY:Math.min(...b.map(N=>N.y)),maxX:Math.max(...b.map(N=>N.x)),maxY:Math.max(...b.map(N=>N.y))}:null,f=v?v.maxX-v.minX:null,E=v?v.maxY-v.minY:null,C=m.primitives.reduce((N,x)=>(N[x.type]=(N[x.type]??0)+1,N),{}),T=s.header?.$INSUNITS,S={schemaVersion:1,blockName:g,unitsCode:typeof T=="number"&&Number.isInteger(T)?T:null,basePoint:Np(p.position)??{x:0,y:0,z:0},bounds:v,width:f,height:E,aspectRatio:f!==null&&E!==null&&E>0?f/E:null,primitiveCounts:C,primitives:m.primitives,nestedInsertCount:m.nestedInsertCount,unsupportedEntities:[...m.unsupported].sort(),transformPolicy:{allowedRotationsDegrees:null,mirrorAllowed:null,uniformScalingAllowed:null,nonUniformScalingAllowed:null,status:"UNSPECIFIED_REQUIRES_REVIEW"}},A=iA(m),I=uA(wv(g,s.entities)),L=y?pA(g,p,y,s.entities):{labels:[],skippedContextOnly:!1};u.set(g,{...A?{previewSvg:A}:{},geometryDescriptor:S,nearbyLabels:L.labels,...L.skippedContextOnly?{labelMatchSkipped:!0}:{},...L.ambiguous?{labelMatchAmbiguous:!0}:{},...I.length?{sourcePlacements:I}:{}})}return u}const ut=(t,r)=>t.find(s=>s.code===r)?.value.trim()??"",xa=t=>ut(t,0).toUpperCase(),so=t=>ut(t,xa(t)==="DIMSTYLE"?105:5).toUpperCase(),lr=(...t)=>{const r=[];for(let s=0;s<t.length;s+=2)r.push({code:Number(t[s]),value:String(t[s+1])});return r},jy=t=>t>=330&&t<=369||t>=390&&t<=399||t===480||t===481||t===1005,Zu=t=>["DICTIONARY","ACDBDICTIONARYWDFLT"].includes(xa(t)),fA=new Set(["BLOCK","ENDBLK","LINE","ARC","CIRCLE","ELLIPSE","LWPOLYLINE","POLYLINE","VERTEX","SEQEND","SPLINE","POINT","SOLID","TRACE","3DFACE","TEXT","MTEXT","ATTDEF","ATTRIB","INSERT","HATCH","DIMENSION","LEADER","TOLERANCE"]),hA=["VPORT","LTYPE","LAYER","STYLE","VIEW","UCS","APPID","DIMSTYLE","BLOCK_RECORD"];function cr(t){const r=[];for(const s of t){if(s.code===0&&r.push([]),!r.length)throw new Error("Invalid DXF record boundary.");r[r.length-1].push(s)}return r}function gA(t){let r=0;return t.filter(s=>s.code===102&&s.value.trim()==="{BLKREFS"?(r=1,!1):r?(s.code===102&&s.value.trim().startsWith("{")&&r++,s.code===102&&s.value.trim()==="}"&&r--,!1):!0)}class nf{sections=new Map;tables=new Map;blocks=new Map;modelRecords;text;objects;recordsByHandle=new Map;blockForRecord=new Map;tableForRecord=new Map;tableHandles=new Set;maxHandle=0;constructor(r){const s=ho(r);let o="";for(let b=0;b<s.content.length;b+=16384)o+=String.fromCharCode(...s.content.subarray(b,b+16384));this.text=o;const l=o.replace(/^\uFEFF/,"").split(/\r\n|\n|\r/);for(;l.length&&l.at(-1)==="";)l.pop();if(l.length%2)throw new Error("DXF has an incomplete group-code/value pair.");const u=[];for(let b=0;b<l.length;b+=2){const v=Number(l[b].trim());if(!Number.isInteger(v))throw new Error("DXF has an invalid group code.");u.push({code:v,value:l[b+1]})}let g="";for(let b=0;b<u.length;b++){const v=u[b];if(v.code===0&&v.value.trim()==="SECTION"){if(g||u[b+1]?.code!==2)throw new Error("Invalid DXF section.");if(g=u[++b].value.trim().toUpperCase(),this.sections.has(g))throw new Error("Duplicate DXF section.");this.sections.set(g,[])}else v.code===0&&v.value.trim()==="ENDSEC"?g="":g&&this.sections.get(g).push(v)}if(g||!this.sections.has("BLOCKS")||!this.sections.has("ENTITIES"))throw new Error("A complete ASCII source DXF with BLOCKS and ENTITIES is required.");const p=cr(this.sections.get("TABLES")??[]);let m;for(const b of p)if(xa(b)==="TABLE")m={name:ut(b,2).toUpperCase(),header:b,records:[]},this.tables.set(m.name,m),this.tableHandles.add(so(b));else if(xa(b)==="ENDTAB")m=void 0;else if(m){const v=xa(b)==="BLOCK_RECORD"?gA(b):b;m.records.push(v),this.tableForRecord.set(v,m)}let y;for(const b of cr(this.sections.get("BLOCKS"))){if(xa(b)==="BLOCK"){const v=ut(b,2);if(y={name:v,records:[]},this.blocks.has(v.toUpperCase()))throw new Error("Duplicate source block definition.");this.blocks.set(v.toUpperCase(),y)}if(!y)throw new Error("DXF block definition is incomplete.");y.records.push(b),this.blockForRecord.set(b,y.name.toUpperCase()),xa(b)==="ENDBLK"&&(y=void 0)}if(y)throw new Error("DXF block definition has no ENDBLK.");this.modelRecords=cr(this.sections.get("ENTITIES")),this.objects=cr(this.sections.get("OBJECTS")??[]);for(const b of[...[...this.tables.values()].flatMap(v=>v.records),...[...this.blocks.values()].flatMap(v=>v.records),...this.modelRecords,...this.objects]){const v=so(b);if(v){if(this.recordsByHandle.has(v))throw new Error("Duplicate DXF entity handle.");this.recordsByHandle.set(v,b),this.maxHandle=Math.max(this.maxHandle,parseInt(v,16)||0)}}for(const b of this.tableHandles)this.maxHandle=Math.max(this.maxHandle,parseInt(b,16)||0)}placements(){const r=new Map;for(const s of this.modelRecords){if(xa(s)!=="INSERT"||ut(s,67)==="1"||ut(s,410)&&ut(s,410).toUpperCase()!=="MODEL")continue;const o=ut(s,2);if(!o||o.startsWith("*"))continue;const l=this.blocks.get(o.toUpperCase())?.name??o,u=r.get(l)??new Set;u.add(ut(s,8)||"0"),r.set(l,u)}return r}layerDetails(r){const s=this.tables.get("LAYER")?.records.find(o=>ut(o,2).toUpperCase()===r.toUpperCase());return s?`color=${Math.abs(Number(ut(s,62)||"7"))};lineweight=${ut(s,370)||"-3"};linetype=${ut(s,6)||"CONTINUOUS"}`:null}nativeAssetInfo(){const r=this.modelRecords.filter(l=>!["ATTRIB","VERTEX","SEQEND"].includes(xa(l))),s=r.length?so(r[0]):"";if(!r.length||!s)throw new Error("Native symbol DXF has no verifiable model-space geometry.");const o=this.tables.get("STYLE")?.records.flatMap(l=>[ut(l,3),ut(l,4)].filter(Boolean).flatMap(u=>/\.shx$/i.test(u)?[u]:u.includes(".")?[]:[`${u}.shx`]))??[];return{entityCount:r.length,firstHandle:s,requiredShapeFonts:[...new Set(o)]}}isolate(r){let s=this.maxHandle+1;const o=()=>(s++).toString(16).toUpperCase(),l=new Set,u=new Set,g=new Set,p=new Set,m=[],y=(z,X=!0)=>{Zu(z)&&X&&!g.has(z)&&(g.add(z),l.has(z)&&m.push(z)),l.has(z)||(l.add(z),m.push(z));const ie=this.tableForRecord.get(z);ie&&p.add(ie)},b=z=>{const X=z.toUpperCase();if(u.has(X))return;const ie=this.blocks.get(X);if(!ie||X.startsWith("*MODEL_SPACE")||X.startsWith("*PAPER_SPACE"))throw new Error(`Missing or external block dependency: ${z}`);if(Number(ut(ie.records[0],70))&28)throw new Error("External-reference blocks require native AutoCAD extraction.");u.add(X),ie.records.forEach(Ee=>{if(!fA.has(xa(Ee)))throw new Error(`Unsupported native block entity: ${xa(Ee)}`);y(Ee)});const me=this.tables.get("BLOCK_RECORD")?.records.find(Ee=>ut(Ee,2).toUpperCase()===X);if(!me)throw new Error("Source block has no BLOCK_RECORD; save a modern ASCII DXF first.");y(me)},v=(z,X,ie=!0)=>{const me=this.tables.get(z)?.records.find(Ee=>ut(Ee,2).toUpperCase()===X.toUpperCase());if(me)z==="BLOCK_RECORD"?b(ut(me,2)):y(me);else if(ie)throw new Error(`Missing ${z} dependency: ${X}`)};b(r);for(const z of hA){const X=this.tables.get(z);if(!X)throw new Error(`Native symbol DXF is missing required ${z} table after safe repair.`);if(p.add(X),z==="VPORT"){const ie=X.records.find(me=>ut(me,2).toUpperCase()==="*ACTIVE");if(!ie)throw new Error("Native symbol DXF has no active *ACTIVE VPORT record after safe repair.");y(ie)}}v("LAYER","0");for(const z of["CONTINUOUS","BYLAYER","BYBLOCK"])v("LTYPE",z,!1);for(v("STYLE","STANDARD",!1),v("APPID","ACAD",!1),v("DIMSTYLE","STANDARD",!1);m.length;){const z=m.shift(),X=xa(z);if(/IMAGEDEF|UNDERLAY|PDFDEFINITION|DGNDEFINITION|DWFDEFINITION|PROXY/.test(X))throw new Error(`External/proxy dependency ${X} requires native AutoCAD extraction.`);(X==="INSERT"||X==="DIMENSION")&&b(ut(z,2)),X==="DIMENSION"&&v("DIMSTYLE",ut(z,3)||"STANDARD");for(let ie=0;ie<z.length;ie++){const me=z[ie];if(me.code===8&&v("LAYER",me.value.trim()||"0"),me.code===6&&!["BYLAYER","BYBLOCK",""].includes(me.value.trim().toUpperCase())&&v("LTYPE",me.value.trim()),me.code===7&&me.value.trim()&&v("STYLE",me.value.trim()),me.code===1001&&v("APPID",me.value.trim()),!jy(me.code)||!me.value.trim()||me.value.trim()==="0"||Zu(z)&&[350,360].includes(me.code)&&z[ie-1]?.code===3&&!g.has(z))continue;const Ee=me.value.trim().toUpperCase();if(this.tableHandles.has(Ee))continue;const ze=this.recordsByHandle.get(Ee);if(!ze)throw new Error(`Unresolved native DXF handle reference (${me.code}).`);const Re=this.blockForRecord.get(ze);if(Re&&!u.has(Re))throw new Error("Block metadata references unrelated drawing geometry; use native AutoCAD extraction.");if(this.modelRecords.includes(ze))throw new Error("Block metadata references source model-space geometry; use native AutoCAD extraction.");xa(ze)==="BLOCK_RECORD"?b(ut(ze,2)):y(ze,me.code!==330)}}const f=new Set,E=new Set,C=z=>{if(f.has(z))throw new Error("Circular block references cannot be isolated safely.");if(!E.has(z)){f.add(z);for(const X of this.blocks.get(z).records)["INSERT","DIMENSION"].includes(xa(X))&&C(ut(X,2).toUpperCase());f.delete(z),E.add(z)}};if(C(r.toUpperCase()),[...l].some(z=>/BLOCK.*(?:PARAMETER|ACTION)|BLOCKREPRESENTATION|EVALUATION_GRAPH/.test(xa(z))||z.some(X=>X.code===3&&/ACAD_ENHANCEDBLOCK/i.test(X.value))))throw new Error("Dynamic blocks require native AutoCAD extraction; their behavior is not approximated.");const T=this.tables.get("BLOCK_RECORD");p.add(T);const S=this.blocks.get(r.toUpperCase()),A=T.records.find(z=>ut(z,2).toUpperCase()===r.toUpperCase()),I=o(),L=(z,X)=>lr(0,"BLOCK_RECORD",5,X,330,so(T.header),100,"AcDbSymbolTableRecord",100,"AcDbBlockTableRecord",2,z,70,0,280,1,281,0),N=z=>z.map(X=>[2,3].includes(X.code)?{...X,value:"*Model_Space"}:xa(z)==="BLOCK"&&[10,20,30,70].includes(X.code)?{...X,value:"0"}:X),x=[];for(const z of[...p].sort((X,ie)=>X.name==="BLOCK_RECORD"?1:ie.name==="BLOCK_RECORD"?-1:0)){const X=z.records.filter(ie=>l.has(ie)).map(ie=>ie===A?N(ie):ie);z.name==="BLOCK_RECORD"&&X.push(L("*Paper_Space",I)),x.push(...lr(0,"TABLE",2,z.name,5,so(z.header),330,"0",100,"AcDbSymbolTable",70,X.length),...z.name==="DIMSTYLE"?lr(100,"AcDbDimStyleTable"):[],...X.flat(),...lr(0,"ENDTAB"))}const M=[...N(S.records[0]),...S.records.at(-1),...lr(0,"BLOCK",5,o(),330,I,100,"AcDbEntity",8,"0",100,"AcDbBlockBegin",2,"*Paper_Space",70,0,10,0,20,0,30,0,3,"*Paper_Space",1,"",0,"ENDBLK",5,o(),330,I,100,"AcDbEntity",8,"0",100,"AcDbBlockEnd")];for(const z of u)z!==r.toUpperCase()&&M.push(...this.blocks.get(z).records.flat());const R=this.objects.filter(z=>l.has(z)).map(z=>!Zu(z)||g.has(z)?z:z.filter((X,ie)=>X.code===3&&[350,360].includes(z[ie+1]?.code)?l.has(this.recordsByHandle.get(z[ie+1].value.trim().toUpperCase())):[350,360].includes(X.code)&&z[ie-1]?.code===3?l.has(this.recordsByHandle.get(X.value.trim().toUpperCase())):!0)).flat(),P=S.records.slice(1,-1).flat();if(!P.length)throw new Error("The selected block contains no native entities.");const B=new Set(["$ACADVER","$DWGCODEPAGE","$INSUNITS","$MEASUREMENT","$LTSCALE","$CELTSCALE","$PSLTSCALE"]),ne=[];let te=!1;for(const z of this.sections.get("HEADER")??[])z.code===9&&(te=B.has(z.value.trim())),te&&ne.push(z);ne.push(...lr(9,"$HANDSEED",5,o(),9,"$INSBASE",10,ut(S.records[0],10)||"0",20,ut(S.records[0],20)||"0",30,ut(S.records[0],30)||"0"));const F=new Set([...l].map(z=>xa(z))),ce=cr(this.sections.get("CLASSES")??[]).filter(z=>F.has(ut(z,1).toUpperCase())).flat(),ve=(z,X)=>[...lr(0,"SECTION",2,z),...X,...lr(0,"ENDSEC")],se=[...ve("HEADER",ne),...ce.length?ve("CLASSES",ce):[],...ve("TABLES",x),...ve("BLOCKS",M),...ve("ENTITIES",P),...R.length?ve("OBJECTS",R):[],...lr(0,"EOF")],k=new Set;for(const z of[...cr(x),...cr(M),...cr(P),...cr(R)]){const X=so(z);if(X){if(k.has(X))throw new Error("Duplicate handle in isolated DXF.");k.add(X)}}for(const z of se)if(jy(z.code)&&z.value.trim()&&z.value.trim()!=="0"&&!k.has(z.value.trim().toUpperCase()))throw new Error(`A required DXF reference was not retained (${z.code}).`);const G=se.map(z=>`${z.code}\r
${z.value}\r
`).join(""),ue=new Uint8Array(G.length);for(let z=0;z<G.length;z++)ue[z]=G.charCodeAt(z);const we=ho(ue).content;let O="";for(let z=0;z<we.length;z+=16384)O+=String.fromCharCode(...we.subarray(z,z+16384));ef(O);const ee=new hv().parseSync(O);if(!ee?.entities.length||!ee.blocks?.["*Model_Space"])throw new Error("The isolated block DXF failed its structural round-trip validation.");return we}}const Qu=(t,r)=>t.item.fields.find(s=>s.label===r)?.value.trim()??"";function qy(t,r){const o=t.reviewCandidates.filter(p=>p.sourceGroup===r).filter(p=>p.item.category==="symbol"),u=[...t.companyItems,...Object.values(t.projects).flatMap(p=>p.items)].filter(p=>p.category==="symbol"&&p.fields.some(m=>m.label==="Source drawing ID"&&m.value===r)).filter(p=>p.reviewStatus==="reviewed"),g=[...new Set(u.flatMap(p=>p.fields.filter(m=>m.label==="Target CAD layer"||m.label==="Source insert layer(s)").map(m=>m.value).filter(Boolean)))];return{pending:o.filter(p=>p.status==="needs-review").length,approved:u.length,dismissed:o.filter(p=>p.status==="dismissed").length,layers:g}}function mA(t,r,s,o=new Set){if(t.format!=="DXF"||t.category!=="company-standard")throw new Error("Select a saved DXF classified as a Legends Library standard. DWG still uses the AutoCAD extractor.");const l=new nf(r),u=l.placements(),g=[...u].filter(([,S])=>S.size===1&&!!Sp[[...S][0].trim().toUpperCase()]),p=fc(l.text,g.map(([S])=>S)),m=[],y=[],b=new Map,v=[];let f=0;const E=new Set,C=[...s.reviewCandidates],T=(S,A,I,L=[])=>{const N=`extract-${t.id}-${S}-${A}`;return{id:N,proposedScope:"company",sourceGroup:t.id,status:"needs-review",item:{id:N,category:S==="BLOCK"?"symbol":"layer",name:`${S==="BLOCK"?"Block":"LAYER"} · ${A}`,summary:"Extracted from the saved DXF on this device. Only verified placement layers can be batch-approved.",sourceFile:t.label,sourceKind:"extracted-dwg",scope:"company",reviewStatus:"needs-review",canPromote:!1,fields:[{label:S==="BLOCK"?"Block name":"CAD name",value:A},{label:"Source drawing ID",value:t.id},{label:"Source discipline",value:t.discipline},{label:"Neutral source alias",value:"SOURCE_LOCAL"},{label:"Extracted details",value:I},...L]}}};for(const[S,A]of u){const I=[...A][0];if(A.size!==1||!Sp[I.trim().toUpperCase()]){v.push({blockName:S,reason:A.size>1?"Mixed placement layers; review required.":"Internal or unsupported placement layer."});continue}const L=C.find(R=>R.sourceGroup===t.id&&Qu(R,"Block name").toUpperCase()===S.toUpperCase()),N=[...s.companyItems,...Object.values(s.projects).flatMap(R=>R.items)].some(R=>R.fields.some(P=>P.label==="Source drawing ID"&&P.value===t.id)&&R.fields.some(P=>P.label==="Block name"&&P.value.trim().toUpperCase()===S.toUpperCase()));if(L&&L.status!=="needs-review"||N){f++;continue}if(!l.layerDetails(I)){v.push({blockName:S,reason:"The placement layer has no LAYER table record."});continue}const M=L&&Qu(L,"Block asset ID")||`${t.id}|${S}`;try{if(!o.has(M)){const P=l.isolate(S),B=p.get(S);m.push({id:M,sourceId:t.id,blockName:S,content:P,format:"DXF",previewSvg:B?.previewSvg??null,nearbyLabels:B?.nearbyLabels??[],labelMatchAmbiguous:B?.labelMatchAmbiguous??!1,labelMatchSkipped:B?.labelMatchSkipped??!0,sourcePlacements:B?.sourcePlacements??[],...B?.geometryDescriptor?{geometryDescriptor:B.geometryDescriptor}:{}})}const R=T("BLOCK",S,`sourceLayer=${I};nativeIsolatedDxf=true`,[{label:"Block asset ID",value:M},{label:"Fallback category",value:""},{label:"Source insert layer(s)",value:I}]);if(L){const P=new Set(["Extracted details","Source insert layer(s)","Block asset ID"]);b.set(L.id,{...L,item:{...L.item,fields:[...L.item.fields.filter(B=>!P.has(B.label)),...R.item.fields.filter(B=>P.has(B.label))]}})}else y.push(R);E.add(I)}catch(R){v.push({blockName:S,reason:R instanceof Error?R.message:"Native DXF isolation failed."})}}for(const S of E){const A=C.some(L=>L.sourceGroup===t.id&&L.item.category==="layer"&&Qu(L,"CAD name").toUpperCase()===S.toUpperCase()),I=s.companyItems.some(L=>L.category==="layer"&&L.fields.some(N=>N.label==="Source drawing ID"&&N.value===t.id)&&L.fields.some(N=>N.label==="CAD name"&&N.value.toUpperCase()===S.toUpperCase()));!A&&!I&&y.push(T("LAYER",S,l.layerDetails(S)))}return{library:{...s,reviewCandidates:[...s.reviewCandidates.map(S=>b.get(S.id)??S),...y]},assets:m,skipped:v,preserved:f,prepared:E.size?m.length:0,eligibleSymbols:g.length,addedSymbols:y.filter(S=>S.item.category==="symbol").length,updatedSymbols:b.size,detectedLayers:[...new Set([...u.values()].flatMap(S=>[...S]))]}}const yA=40*1024*1024,bA=40*1024*1024,vA=48,EA=15,wA=32;function xA(t){const r=[];let s=0;for(;s<t.length;){const o=t[s];if(/\s/.test(o)){s+=1;continue}if(o==="("||o===")"){r.push(o),s+=1;continue}if(o==="."&&(s+1===t.length||/[\s)]/.test(t[s+1]))){r.push(o),s+=1;continue}if(o==='"'){let u="";for(s+=1;s<t.length&&t[s]!=='"';)if(t[s]==="\\"&&s+1<t.length){s+=1;const g=t[s];u+=g==="n"?`
`:g==="r"?"\r":g,s+=1}else u+=t[s],s+=1;if(t[s]!=='"')throw new Error("The AutoCAD geometry log contains an unfinished string value.");s+=1,r.push(JSON.stringify(u));continue}const l=s;for(;s<t.length&&!/[\s()]/.test(t[s]);)s+=1;if(l===s)throw new Error("The AutoCAD geometry log contains an invalid value.");r.push(t.slice(l,s))}return r}function Cp(t,r,s=0){if(s>40)throw new Error("The AutoCAD geometry log nesting is too deep to read safely.");const o=t[r.index++];if(o===void 0)throw new Error("The AutoCAD geometry log contains an incomplete geometry record.");if(o!=="("){if(o===")")throw new Error("The AutoCAD geometry log contains an unexpected closing bracket.");return o.startsWith('"')?JSON.parse(o):/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(o)?Number(o):o.toLowerCase()==="nil"?null:o.toUpperCase()==="T"?!0:o}const l=[];for(;r.index<t.length&&t[r.index]!==")";){if(t[r.index]==="."){if(l.length!==1)throw new Error("The AutoCAD geometry log contains a malformed pair.");r.index+=1;const u=Cp(t,r,s+1);if(t[r.index++]!==")")throw new Error("The AutoCAD geometry log contains a malformed pair.");return{kind:"pair",first:l[0],rest:u}}l.push(Cp(t,r,s+1))}if(t[r.index++]!==")")throw new Error("The AutoCAD geometry log contains an incomplete list.");return l}function oc(t){const r=xA(t),s={index:0},o=Cp(r,s);if(s.index!==r.length)throw new Error("The AutoCAD geometry log has trailing geometry data.");return o}function ic(t,r){if(Array.isArray(t))for(const s of t){if(s&&typeof s=="object"&&!Array.isArray(s)&&"kind"in s&&String(s.first)===r)return s.rest;if(Array.isArray(s)&&s.length>=2&&s[0]===r)return s.length===2?s[1]:s.slice(1)}}function SA(t,r){return!Array.isArray(t)||t.length<r||t.slice(0,r).some(s=>typeof s!="number"||!Number.isFinite(s))?null:t.slice(0,r)}function TA(t){if(!Array.isArray(t))return{};const r={};for(const s of t){if(s&&typeof s=="object"&&!Array.isArray(s)&&"kind"in s){const o=s;typeof o.first=="string"&&typeof o.rest=="number"&&Number.isFinite(o.rest)&&(r[o.first]=o.rest);continue}!Array.isArray(s)||typeof s[0]!="string"||typeof s[1]!="number"||!Number.isFinite(s[1])||(r[s[0]]=s[1])}return r}function AA(t){const r=oc(t);return Array.isArray(r)?r.filter(s=>typeof s=="string"):[]}function DA(t){if(new TextEncoder().encode(t).byteLength>yA)throw new Error("The AutoCAD geometry log is over the 40 MB local review limit.");const r=new Map,s=[],o=new Set;for(const l of t.split(/\r?\n/)){if(l.startsWith("SCAN|")){const T=l.split("|");T[1]&&Number.isInteger(Number(T[2]))&&o.add(`${T[1]}:${Number(T[2])}`);continue}if(l.startsWith("ENTITY|")){const T=l.indexOf("|NORMALIZED=");if(T<0)continue;const S=l.slice(0,T).split("|"),A=S[3]?.trim(),I=S[4]?.trim().toUpperCase();if(!A||!I)continue;const L=oc(l.slice(T+12));r.set(A,{handle:A,type:I,descriptor:L});continue}if(!l.startsWith("CANDIDATE|"))continue;const u=l.split("|"),g=T=>u.find(S=>S.startsWith(`${T}=`))?.slice(T.length+1),p=u[3]?.trim(),m=u[1]?.trim(),y=Number(u[2]),b=g("SOURCE_HANDLES"),v=g("BOUNDS"),f=g("PRIMITIVE_COUNTS");if(!p||!m||!Number.isInteger(y)||!b)continue;const E=v?oc(v):null,C=SA(E,4);s.push({id:p,sourceAlias:m,page:y,handles:AA(b),bounds:C,primitiveCounts:f?TA(oc(f)):{}})}if(r.size===0||o.size===0)throw new Error("This log has no readable geometry scans. Use AUTOCAD_GEOMETRY_SCAN.log from a current runner.");return{entities:r,candidates:s,pages:o.size}}function Rp(t){return typeof t=="number"&&Number.isFinite(t)?[t]:Array.isArray(t)?t.flatMap(Rp):[]}function xv(t){return Array.isArray(t)?t.flatMap(r=>{if(r&&typeof r=="object"&&!Array.isArray(r)&&"kind"in r){const s=r;return typeof s.first=="number"&&Number.isFinite(s.first)?[{code:s.first,values:Rp(s.rest)}]:[]}return Array.isArray(r)&&typeof r[0]=="number"?[{code:r[0],values:r.slice(1).flatMap(Rp)}]:[]}):[]}function NA(t){return xv(ic(t,"properties"))}function oo(t,r,s=0){const o=t.filter(l=>l.code===r)[s];return!o||o.values.length<2?null:{x:o.values[0],y:o.values[1]}}function _p(t,r,s){if(!Number.isFinite(s)||Math.abs(s)<1e-5)return[t,r];const o=r.x-t.x,l=r.y-t.y,u=Math.hypot(o,l);if(u<1e-9)return[t,r];const g=4*Math.atan(s),p=u*(1-s*s)/(4*s),m={x:(t.x+r.x)/2-l/u*p,y:(t.y+r.y)/2+o/u*p},y=Math.atan2(t.y-m.y,t.x-m.x),b=Math.hypot(t.x-m.x,t.y-m.y),v=Math.max(4,Math.min(32,Math.ceil(Math.abs(g)/(Math.PI/12))));return Array.from({length:v+1},(f,E)=>{const C=y+g*E/v;return{x:m.x+Math.cos(C)*b,y:m.y+Math.sin(C)*b}})}function Sv(t){const r=NA(t.descriptor),s=t.type;if(s==="LINE"){const o=oo(r,10),l=oo(r,11);return o&&l?[o,l]:[]}if(s==="CIRCLE"||s==="ARC"){const o=oo(r,10),l=r.find(v=>v.code===40)?.values[0]??0;if(!o||l<=0)return[];const u=r.find(v=>v.code===50)?.values[0]??0,g=r.find(v=>v.code===51)?.values[0]??Math.PI*2,p=v=>Math.abs(v)>Math.PI*2+.1?v*Math.PI/180:v,m=s==="CIRCLE"?0:p(u);let y=s==="CIRCLE"?Math.PI*2:p(g)-m;for(;y<=0;)y+=Math.PI*2;const b=Math.max(12,Math.min(48,Math.ceil(y/(Math.PI/12))));return Array.from({length:b+1},(v,f)=>{const E=m+y*f/b;return{x:o.x+Math.cos(E)*l,y:o.y+Math.sin(E)*l}})}if(s==="LWPOLYLINE"){const o=[];let l=null;for(const m of r)m.code===10&&m.values.length>=2?(l={point:{x:m.values[0],y:m.values[1]},bulge:0},o.push(l)):m.code===42&&l&&(l.bulge=m.values[0]??0);const u=ic(t.descriptor,"closed")===!0;if(o.length<2)return o.map(m=>m.point);const g=[],p=u?o.length:o.length-1;for(let m=0;m<p;m+=1){const y=o[m],b=o[(m+1)%o.length],v=_p(y.point,b.point,y.bulge);g.push(...m?v.slice(1):v)}return u||g.push(o[o.length-1].point),g}if(s==="POLYLINE"){const o=ic(t.descriptor,"polylineVertices");if(!Array.isArray(o))return[];const l=o.flatMap(m=>{const y=xv(m),b=oo(y,10);return b?[{point:b,bulge:y.find(v=>v.code===42)?.values[0]??0}]:[]});if(l.length<2)return l.map(m=>m.point);const u=ic(t.descriptor,"closed")===!0,g=u?l.length:l.length-1,p=[];for(let m=0;m<g;m+=1){const y=l[m],b=l[(m+1)%l.length],v=_p(y.point,b.point,y.bulge);p.push(...m?v.slice(1):v)}return u||p.push(l[l.length-1].point),p}if(s==="ELLIPSE"){const o=oo(r,10),l=oo(r,11),u=r.find(b=>b.code===40)?.values[0]??0;if(!o||!l||u<=0)return[];const g=r.find(b=>b.code===41)?.values[0]??0;let m=(r.find(b=>b.code===42)?.values[0]??Math.PI*2)-g;for(;m<=0;)m+=Math.PI*2;if(!Number.isFinite(m)||m>Math.PI*2+1e-6)return[];const y=Math.max(12,Math.min(96,Math.ceil(m/(Math.PI/24))));return Array.from({length:y+1},(b,v)=>{const f=g+m*v/y,E=Math.cos(f),C=Math.sin(f)*u;return{x:o.x+l.x*E-l.y*C,y:o.y+l.y*E+l.x*C}})}return s==="SPLINE"?r.filter(o=>o.code===11&&o.values.length>=2).map(o=>({x:o.values[0],y:o.values[1]})):[]}function Tv(t){const r=t.geometry,s=t.transform,o=u=>({x:s[0]*u.x+s[2]*u.y+s[4],y:s[1]*u.x+s[3]*u.y+s[5]}),l=r.vertices??r.fitPoints??r.controlPoints;if((t.type==="LINE"||t.type==="SPLINE")&&l?.length)return l.map(o);if(t.type==="LWPOLYLINE"||t.type==="POLYLINE"){if(!l?.length)return[];const u=r.closed===!0,g=[],p=u?l.length:l.length-1;for(let m=0;m<p;m+=1){const y=l[m],b=l[(m+1)%l.length],v=_p(y,b,y.bulge??0).map(o);g.push(...m?v.slice(1):v)}return u||g.push(o(l[l.length-1])),g}if(t.type==="CIRCLE"||t.type==="ARC"){const u=r.center,g=Number(r.radius);if(!u||!Number.isFinite(g)||g<=0)return[];const p=t.type==="ARC"?Number(r.startAngle??0):0;let m=t.type==="ARC"?Number(r.endAngle??p+Math.PI*2)-p:Math.PI*2;for(;m<=0;)m+=Math.PI*2;const y=Math.max(12,Math.min(48,Math.ceil(m/(Math.PI/12))));return Array.from({length:y+1},(b,v)=>{const f=p+m*v/y;return o({x:u.x+Math.cos(f)*g,y:u.y+Math.sin(f)*g})})}if(t.type==="ELLIPSE"){const u=r.center,g=r.majorAxisEndPoint,p=Number(r.axisRatio);if(!u||!g||!Number.isFinite(p)||p<=0)return[];const m=Number(r.startAngle??0);let b=Number(r.endAngle??Math.PI*2)-m;for(;b<=0;)b+=Math.PI*2;if(!Number.isFinite(b)||b>Math.PI*2+1e-6)return[];const v=Math.max(12,Math.min(96,Math.ceil(b/(Math.PI/24))));return Array.from({length:v+1},(f,E)=>{const C=m+b*E/v;return o({x:u.x+g.x*Math.cos(C)-g.y*p*Math.sin(C),y:u.y+g.y*Math.cos(C)+g.x*p*Math.sin(C)})})}return[]}function Av(t,r=vA){return t.length<=r?t:Array.from({length:r},(s,o)=>t[Math.floor(o*(t.length-1)/(r-1))])}function Ip(t){const r=Av(t.filter(l=>Number.isFinite(l.x)&&Number.isFinite(l.y)));if(r.length<2)return[];const s={x:r.reduce((l,u)=>l+u.x,0)/r.length,y:r.reduce((l,u)=>l+u.y,0)/r.length},o=Math.sqrt(r.reduce((l,u)=>l+(u.x-s.x)**2+(u.y-s.y)**2,0)/r.length);return!Number.isFinite(o)||o<1e-9?[]:r.map(l=>({x:(l.x-s.x)/o,y:(l.y-s.y)/o}))}function Lp(t){return t.length?{minX:Math.min(...t.map(r=>r.x)),minY:Math.min(...t.map(r=>r.y)),maxX:Math.max(...t.map(r=>r.x)),maxY:Math.max(...t.map(r=>r.y))}:null}function My(t){return t?Math.hypot(t.maxX-t.minX,t.maxY-t.minY):0}function $y(t,r){const s=new Set([...Object.keys(t),...Object.keys(r)]);let o=0,l=0;for(const u of s){const g=t[u]??0,p=r[u]??0;o+=Math.max(g,p),l+=Math.abs(g-p)}return o===0?0:Math.max(0,1-l/(2*o))}function Fy(t,r){if(!t||!r)return 0;const s=Math.max(t.maxX-t.minX,1e-9),o=Math.max(t.maxY-t.minY,1e-9),l=Math.max(r.maxX-r.minX,1e-9),u=Math.max(r.maxY-r.minY,1e-9),g=Math.max(s/o,o/s),p=Math.max(l/u,u/l);return Math.exp(-Math.abs(Math.log(g/p)))}function Uy(t,r){let s=0;for(const o of t){let l=Number.POSITIVE_INFINITY;for(const u of r){const g=(o.x-u.x)**2+(o.y-u.y)**2;g<l&&(l=g)}s+=l}return s/t.length}function CA(t,r){let s=Number.POSITIVE_INFINITY,o=0;for(let l=0;l<360;l+=EA){const u=l*Math.PI/180,g=Math.cos(u),p=Math.sin(u),m=r.map(b=>({x:g*b.x-p*b.y,y:p*b.x+g*b.y})),y=Math.sqrt((Uy(t,m)+Uy(m,t))/2);y<s&&(s=y,o=l)}return{residual:s,rotation:o}}function RA(t,r){return t.handles.flatMap(s=>{const o=r.get(s);return o?Sv(o):[]})}function _A(t,r){const s=new Set;for(const o of t.handles){const l=r.get(o);(!l||Sv(l).length<2)&&s.add(l?.type??"MISSING_ENTITY")}return[...s].sort()}function By(t){return t.primitives.flatMap(Tv)}function Dv(t){const r=new Set(["LINE","ARC","CIRCLE","ELLIPSE","LWPOLYLINE","POLYLINE"]),s=new Set(["TEXT","MTEXT","ATTRIB","ATTDEF","HATCH","DIMENSION","LEADER","MLEADER"]),o=t.unsupportedEntities.filter(v=>!s.has(v.toUpperCase())),l=t.primitives.filter(v=>r.has(v.type));if(o.length>0||l.length===0)return null;for(const v of l)if((v.type==="LWPOLYLINE"||v.type==="POLYLINE")&&(v.geometry.vertices??[]).some(f=>Math.abs(f.bulge??0)>1e-6))return null;const u=l.flatMap(Tv),g=Av(Ip(u),24);if(g.length<2)return null;const p=Lp(u);if(!p)return null;const m={PATH:0,CURVE:0};for(const v of l)v.type==="LINE"||v.type==="LWPOLYLINE"||v.type==="POLYLINE"?m.PATH+=1:m.CURVE+=1;const y=p.maxX-p.minX,b=p.maxY-p.minY;return y<=1e-9||b<=1e-9?null:{points:g.map(v=>[v.x,v.y]),primitiveClasses:m,aspectRatio:Math.max(y/b,b/y)}}function IA(t,r){if(new TextEncoder().encode(t).byteLength>bA)throw new Error("The CAD block geometry index is over the 40 MB local review limit.");let s;try{s=JSON.parse(t)}catch{throw new Error("The selected file is not valid CAD_BLOCK_GEOMETRY_INDEX.json.")}if(!s||typeof s!="object"||s.localOnly!==!0||!Array.isArray(s.blocks))throw new Error("This is not a local-only CAD block geometry index from the runner package.");return s.blocks.filter(o=>o.indexStatus==="INDEXED"&&(o.discipline===r||o.discipline==="Shared")&&typeof o.blockName=="string"&&typeof o.blockAssetId=="string"&&o.geometry&&typeof o.geometry=="object")}function LA(t,r,s){const o=DA(t),u=IA(r,s).flatMap(p=>{const m=p.geometry,y=Ip(By(m));return!y.length||!m.bounds?[]:[{block:p,geometry:m,cloud:y,bounds:Lp(By(m)),primitiveCounts:m.primitiveCounts??{}}]}),g=o.candidates.map(p=>{const m=_A(p,o.entities);if(m.length)return{...p,best:null,second:null,status:"UNMATCHED",reason:`Matching withheld because candidate geometry is incomplete or unsupported: ${m.join(", ")}.`};const y=RA(p,o.entities),b=Ip(y),v=p.bounds?{minX:p.bounds[0],minY:p.bounds[1],maxX:p.bounds[2],maxY:p.bounds[3]}:Lp(y);if(u.length===0)return{...p,best:null,second:null,status:"NO_INDEXED_BLOCKS",reason:"No indexed approved blocks for this discipline."};if(b.length<2||!v)return{...p,best:null,second:null,status:"UNMATCHED",reason:"Candidate has too little supported geometry to compare."};const E=u.map(L=>({prepared:L,coarse:Fy(v,L.geometry.bounds)*.75+$y(p.primitiveCounts,L.primitiveCounts)*.25})).sort((L,N)=>N.coarse-L.coarse).slice(0,wA).map(({prepared:L})=>L).map(L=>{const N=$y(p.primitiveCounts,L.primitiveCounts),x=Fy(v,L.geometry.bounds),M=CA(b,L.cloud),R=Math.exp(-M.residual*2.5),P=Math.max(0,Math.min(1,R*.7+N*.2+x*.1)),B=My(v),ne=My(L.geometry.bounds),te=String(L.block.category??""),F=/\b(equipment|tower|vessel|tank|exchanger|column|drum)\b/i.test(te);return{blockAssetId:String(L.block.blockAssetId),blockName:String(L.block.blockName),category:te,targetLayer:String(L.block.targetLayer??""),score:P,geometryResidual:M.residual,primitiveSimilarity:N,aspectSimilarity:x,rotationDegrees:M.rotation,estimatedUniformScale:F||ne<=1e-9?null:B/ne,indexStatus:String(L.block.indexStatus)}}).sort((L,N)=>N.score-L.score||L.blockName.localeCompare(N.blockName)),C=E[0]??null,T=E[1]??null,S=C&&T?C.score-T.score:Number.POSITIVE_INFINITY,A=!C||C.score<.9?"UNMATCHED":S<.02?"AMBIGUOUS_REVIEW":C.score>=.97?"HIGH_CANDIDATE_REVIEW":"REVIEW";return{...p,best:C,second:T,status:A,reason:A==="AMBIGUOUS_REVIEW"?"Top library shapes are too close to identify safely.":A==="UNMATCHED"?"No geometry match reached the initial review threshold.":"Experimental shape score only; human confirmation is required."}});return{scan:o,candidates:g,indexedBlockCount:u.length}}function PA(t,r){return JSON.stringify({schemaVersion:1,localOnly:!0,discipline:r,generatedAt:new Date().toISOString(),note:"Experimental geometry similarity rankings. Scores are not probabilities or approvals. Source geometry was not changed; every candidate requires human review.",pagesScanned:t.scan.pages,indexedBlocks:t.indexedBlockCount,candidates:t.candidates},null,2)}function zy(t){return t===void 0?"—":`${(t*100).toFixed(1)}%`}function kA(t){return t==null?"Review":`${t.toFixed(3)}×`}function OA({discipline:t}){const[r,s]=q.useState(null),[o,l]=q.useState(null),[u,g]=q.useState(null),[p,m]=q.useState(""),[y,b]=q.useState(!1),v=async()=>{if(!r||!o){m("Choose both AUTOCAD_GEOMETRY_SCAN.log and CAD_BLOCK_GEOMETRY_INDEX.json.");return}b(!0),m(""),g(null);try{const[E,C]=await Promise.all([r.text(),o.text()]),T=LA(E,C,t);g({scanName:r.name,indexName:o.name,discipline:t,indexedBlockCount:T.indexedBlockCount,pagesScanned:T.scan.pages,candidates:T.candidates})}catch(E){m(E instanceof Error?E.message:"The local geometry report could not be compared.")}finally{b(!1)}},f=()=>{if(!u)return;const E=PA({scan:{entities:new Map,candidates:[],pages:u.pagesScanned},candidates:u.candidates,indexedBlockCount:u.indexedBlockCount},u.discipline),C=URL.createObjectURL(new Blob([E],{type:"application/json"})),T=document.createElement("a");T.href=C,T.download="LOCAL_GEOMETRY_MATCH_REVIEW.json",T.click(),URL.revokeObjectURL(C)};return c.jsxs("section",{className:"geometry-match-review","aria-labelledby":"geometry-match-title","data-testid":"panel-geometry-match-review",children:[c.jsxs("div",{className:"geometry-match-heading",children:[c.jsx("span",{className:"geometry-match-icon",children:c.jsx(jw,{size:16})}),c.jsxs("div",{children:[c.jsx("h3",{id:"geometry-match-title",children:"Review geometry matches"}),c.jsx("p",{children:"Compare a local AutoCAD scan with indexed approved blocks. Source drawings are not changed."})]})]}),c.jsxs("div",{className:"geometry-match-privacy",children:[c.jsx(sp,{size:14})," Both files are read and compared in this browser; nothing is uploaded."]}),c.jsx("p",{className:"geometry-match-instructions",children:"Use the scan log from AutoCAD and the index file from that same runner kit. The result is a local review aid only."}),c.jsxs("div",{className:"geometry-match-inputs",children:[c.jsxs("label",{children:[c.jsx("span",{children:"AutoCAD geometry scan log"}),c.jsx("input",{type:"file",accept:".log,.txt","aria-label":"Select AutoCAD geometry scan log",onChange:E=>{s(E.currentTarget.files?.[0]??null),g(null),m("")},"data-testid":"input-geometry-scan-log"})]}),c.jsxs("label",{children:[c.jsx("span",{children:"CAD block geometry index"}),c.jsx("input",{type:"file",accept:".json,application/json","aria-label":"Select CAD block geometry index",onChange:E=>{l(E.currentTarget.files?.[0]??null),g(null),m("")},"data-testid":"input-cad-geometry-index"})]}),c.jsxs("button",{className:"btn primary",type:"button",onClick:()=>{v()},disabled:y||!r||!o,"data-testid":"button-build-geometry-match-report",children:[c.jsx(ws,{size:14}),y?"Comparing…":"Compare geometry"]})]}),p&&c.jsx("p",{className:"geometry-match-error",role:"alert",children:p}),u&&c.jsxs("div",{className:"geometry-match-results","data-testid":"geometry-match-results",children:[c.jsxs("div",{className:"geometry-match-summary",role:"status",children:[u.discipline,": ",u.candidates.length," candidate group(s) across ",u.pagesScanned," page(s); ",u.indexedBlockCount," indexed approved block(s)."]}),u.indexedBlockCount===0&&c.jsx("p",{className:"geometry-match-warning",children:"No matching indexed blocks were found for this discipline. Check that the selected index came from the same local runner package."}),u.indexedBlockCount>0&&u.candidates.length===0&&c.jsx("p",{className:"geometry-match-warning",children:"AutoCAD found no geometry candidate groups on the scanned pages. No blocks were inserted or drawings changed."}),u.candidates.map(E=>c.jsxs("article",{className:"geometry-match-card",children:[c.jsxs("div",{className:"geometry-match-card-head",children:[c.jsx("strong",{children:E.id}),c.jsx("span",{className:`geometry-match-status status-${E.status.toLowerCase()}`,children:E.status.replaceAll("_"," ")})]}),c.jsxs("div",{className:"geometry-match-card-meta",children:["Page ",E.page," · ",E.handles.length," source entities · ",E.sourceAlias]}),c.jsxs("div",{className:"geometry-match-ranking",children:[c.jsxs("div",{children:[c.jsx("span",{children:"Best shape match"}),c.jsx("strong",{children:E.best?.blockName??"No match"}),c.jsxs("small",{children:[zy(E.best?.score)," · ",E.best?.targetLayer||"no target layer"," ·"," ",E.best?.rotationDegrees??"—","° · scale ",kA(E.best?.estimatedUniformScale)]})]}),c.jsxs("div",{children:[c.jsx("span",{children:"Second match"}),c.jsx("strong",{children:E.second?.blockName??"—"}),c.jsx("small",{children:zy(E.second?.score)})]})]}),c.jsx("p",{children:E.reason})]},`${E.sourceAlias}-${E.page}-${E.id}`)),c.jsxs("div",{className:"geometry-match-foot",children:[c.jsx("span",{children:"Experimental shape scores are not probabilities or approvals. Every result needs a person to verify it."}),c.jsxs("button",{className:"btn subtle",type:"button",onClick:f,"data-testid":"button-download-geometry-match-report",children:[c.jsx(Es,{size:13})," Download local report"]})]})]})]})}const Yy=250*1024*1024,Hy=500*1024*1024,Pp={"needs-review":"Needs review","company-standard":"Legends Library standard","project-example":"Project example","markup-reference":"Markup reference",ignore:"Do not use"};function Vy(t,r){return r&&t==="project-example"?"Client-specific library source":Pp[t]}function Ju(){return globalThis.crypto?.randomUUID?.()??`source-${Date.now()}-${Math.random().toString(36).slice(2)}`}function ep(t){return t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KB`:`${(t/(1024*1024)).toFixed(2)} MB`}function Gy(t){return(t.replace(/\\/g,"/").split("/").pop()??"").replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,180)||"Unnamed CAD drawing"}function jA({onAddPdfs:t,discipline:r,clientFolderId:s,clientFolderLabel:o}){const[l,u]=q.useState([]),[g,p]=q.useState({}),[m,y]=q.useState([]),[b,v]=q.useState([]),[f,E]=q.useState(""),[C,T]=q.useState(""),[S,A]=q.useState(!1),[I,L]=q.useState(!1),[N,x]=q.useState(""),[M,R]=q.useState(!1),[P,B]=q.useState(()=>{try{return Tn().reviewCandidates.filter(Y=>Y.status==="needs-review").length}catch{return 0}}),[ne,te]=q.useState(!1),[F,ce]=q.useState(""),[ve,se]=q.useState(!1),[k,G]=q.useState(!1),[ue,we]=q.useState(0),[O,ee]=q.useState([]);q.useEffect(()=>{const Y=()=>we(pe=>pe+1);return window.addEventListener(Pi,Y),window.addEventListener("storage",Y),window.addEventListener("focus",Y),()=>{window.removeEventListener(Pi,Y),window.removeEventListener("storage",Y),window.removeEventListener("focus",Y)}},[]);const z=q.useMemo(()=>{try{const Y=Tn();return Object.fromEntries(l.map(pe=>[pe.id,qy(Y,pe.id)]))}catch{return{}}},[l,ue]);q.useEffect(()=>{Ci().then(Y=>{u(Y),p(Object.fromEntries(Y.map(pe=>[pe.id,{category:pe.category,discipline:pe.discipline,projectLabel:pe.projectLabel}])))}).catch(Y=>{x(Y instanceof Error?Y.message:"The local CAD library could not be opened.")})},[]);const X=q.useMemo(()=>nT(l,r,s),[l,r,s]),ie=q.useMemo(()=>X.filter(Y=>Y.category==="company-standard"||!!s&&Y.category==="project-example"&&Y.projectLabel===s),[X,s]);q.useEffect(()=>{ie.some(Y=>Y.id===F)||ce(ie[0]?.id??"")},[ie,F]);const me=q.useMemo(()=>X.reduce((Y,pe)=>(Y[pe.category]+=1,Y),{"needs-review":0,"company-standard":0,"project-example":0,"markup-reference":0,ignore:0}),[X]),Ee=m.some(Y=>s?Y.projectLabel!==s:!!Y.projectLabel),ze=async Y=>{A(!0),T(""),x(""),E(""),R(!1),y([]),v([]);try{if(Y.size>Yy)throw new Error("The archive is larger than the 250 MB limit for this local test.");const pe=Sy(new Uint8Array(await Y.arrayBuffer())),fe=Object.entries(pe).filter(([$e])=>!$e.endsWith("/")),H=fe.filter(([$e])=>/\.(dwg|dxf)$/i.test($e)&&!/_OVERVIEW\.dxf$/i.test($e)),he=fe.filter(([$e])=>/\.pdf$/i.test($e)),Ne=fe.filter(([$e])=>/\.bak$/i.test($e)).length;if([...H,...he].reduce(($e,[,Le])=>$e+Le.byteLength,0)>Hy)throw new Error("The PDF and CAD source files together exceed the 500 MB local test limit.");if(H.length===0&&he.length===0)throw new Error("No PDF, DWG, or source DXF files were found in this ZIP. Overview DXFs and other file types are not saved as source drawings.");const De=H.map(([$e,Le],it)=>({id:Ju(),label:`Source CAD ${String(l.length+it+1).padStart(3,"0")}`,reviewFilename:Gy($e),category:"needs-review",discipline:r,format:/\.dxf$/i.test($e)?"DXF":"DWG",projectLabel:s??"",bytes:Le.byteLength,content:Le})),Je=he.map(([,$e],Le)=>({id:Ju(),label:`PDF ${String(Le+1).padStart(2,"0")}`,file:new File([$e],`SOURCE_${String(Le+1).padStart(2,"0")}.pdf`,{type:"application/pdf"})}));y(De),v(Je),E(`Found ${H.length} CAD drawing file(s) and ${he.length} PDF file(s). ${Ne} backup file(s) ignored.`),H.length?T("Assign a use to each CAD drawing before saving it. ZIP filenames are shown only during review; the saved library keeps generic source IDs."):T("No CAD drawings to add. You can add the extracted PDF to the conversion queue.")}catch(pe){x(pe instanceof Error?pe.message:"The ZIP could not be read. Check that it is not damaged or password-protected.")}finally{A(!1)}},Re=async Y=>{x(""),E(""),T(""),y([]),v([]),R(!1);const pe=Y.filter(H=>/\.(dwg|dxf)$/i.test(H.name)&&!/_OVERVIEW\.dxf$/i.test(H.name));if(pe.length!==Y.length){x("Choose source DWG/DXF files only. Overview DXFs are not source drawings.");return}if(pe.reduce((H,he)=>H+he.size,0)>Hy){x("The selected CAD source files exceed the 500 MB local test limit.");return}if(!pe.length){x("Choose at least one DWG or DXF source drawing.");return}A(!0);try{const H=await Promise.all(pe.map(async(he,Ne)=>({id:Ju(),label:`Source CAD ${String(l.length+Ne+1).padStart(3,"0")}`,reviewFilename:Gy(he.name),category:"needs-review",discipline:r,format:/\.dxf$/i.test(he.name)?"DXF":"DWG",projectLabel:s??"",bytes:he.size,content:new Uint8Array(await he.arrayBuffer())})));y(H),E(`Prepared ${H.length} CAD source file(s) for local review.`),T("Choose the correct discipline and local library category for each file. Filenames are discarded when saved.")}catch(H){x(H instanceof Error?H.message:"The CAD files could not be read locally.")}finally{A(!1)}},Tt=async()=>{if(Ee){x("The selected client folder changed after these files were staged. Re-select the original client folder or add the files again.");return}if(m.some(Y=>Y.category==="needs-review")){x("Choose a category for every CAD drawing before saving the library.");return}if(m.some(Y=>["project-example","markup-reference"].includes(Y.category)&&!Y.projectLabel?.trim())){x("Enter a neutral project code for every project example and markup reference.");return}L(!0),x("");try{let Y=0;const pe=m.filter(he=>he.category!=="ignore").map(he=>{const Ne=he.format==="DXF"?ho(he.content):null;return Y+=Ne?.repairs.length??0,{id:he.id,label:he.label,category:he.category,discipline:he.discipline,format:he.format,projectLabel:he.projectLabel,bytes:Ne?.content.byteLength??he.bytes,content:Ne?.content??he.content}});await uT(pe);const fe=await Ci();u(fe),p(Object.fromEntries(fe.map(he=>[he.id,{category:he.category,discipline:he.discipline,projectLabel:he.projectLabel}])));const H=m.length-pe.length;y([]),T(`${pe.length} source CAD drawing(s) saved in this browser's local library. ${H} marked “Do not use”. ${Y} DXF symbol name(s) repaired in local copies; original disk files unchanged.`)}catch(Y){x(Y instanceof Error?Y.message:"The CAD sources could not be saved locally.")}finally{L(!1)}},Me=(Y,pe)=>{p(fe=>({...fe,[Y.id]:{...Y,...fe[Y.id],...pe}}))},mt=async Y=>{const pe=g[Y.id]??{category:Y.category,discipline:Y.discipline,projectLabel:Y.projectLabel,standardsMaster:Y.standardsMaster};if(["project-example","markup-reference"].includes(pe.category)&&!pe.projectLabel?.trim()){x("Enter a neutral project code before saving this project-specific source.");return}x("");try{await pT(Y.id,pe),u(fe=>fe.map(H=>H.id===Y.id?{...H,...pe,...pe.projectLabel?.trim()?{projectLabel:pe.projectLabel.trim()}:{projectLabel:void 0}}:H))}catch(fe){x(fe instanceof Error?fe.message:"The source drawing category could not be changed.")}},rt=async()=>{if(!(!ie.length||ne)){te(!0),x("");try{const Y=await ET(ie),pe=URL.createObjectURL(Y),fe=document.createElement("a");fe.href=pe,fe.download="local-cad-extractor-kit.zip",fe.click(),window.setTimeout(()=>URL.revokeObjectURL(pe),1e3),T(`Local extractor kit prepared with ${ie.length} source CAD drawing(s).`)}catch(Y){x(Y instanceof Error?Y.message:"The local extractor kit could not be prepared.")}finally{te(!1)}}},kt=async Y=>{const pe=ie.some(H=>H.id===F)?F:ie[0]?.id,fe=ie.find(H=>H.id===pe);if(!fe){x("Choose a reviewed source drawing before importing its extraction.");return}if(fe.category==="project-example"&&!fe.projectLabel?.trim()){x("Add a neutral project code to this source drawing before importing its extraction.");return}se(!0),x("");try{if(Y.size>Yy)throw new Error("The extraction ZIP is larger than the 250 MB limit for this local test.");const H=Sy(new Uint8Array(await Y.arrayBuffer())),he=Object.entries(H).find(([jt])=>/\.tsv$/i.test(jt));if(!he)throw new Error("The ZIP must contain CAD_STANDARDS.tsv from PIDEXTRACTSTANDARDS.");const be=new TextDecoder().decode(he[1]).split(/\r?\n/).filter(Boolean);if(be.length<2||!be[0].toUpperCase().includes("KIND")||!be[0].toUpperCase().includes("NAME"))throw new Error("The ZIP contains an invalid CAD_STANDARDS.tsv extraction.");const De=Tn(),Je=Object.entries(H).filter(([jt])=>/_OVERVIEW\.dxf$/i.test(jt)),$e=be[1]?.split("	")[0]?.trim()??"",Le=Je.find(([jt])=>jt.replaceAll("\\","/").split("/").at(-1)?.toLowerCase()===`${$e}_OVERVIEW.dxf`.toLowerCase());if(Je.length&&(!Le||Je.length!==1))throw new Error("Include exactly one overview DXF for this extraction, named with the same SOURCE alias as the TSV (for example SOURCE_001_OVERVIEW.dxf).");const it=be.slice(1).flatMap(jt=>{const[,ga,Ya]=jt.split("	");return ga?.trim().toUpperCase()==="BLOCK"&&Ya?.trim()?[Ya.trim()]:[]});if(Le&&Le[1].byteLength>30*1024*1024)throw new Error("The overview DXF exceeds the 30 MB preview limit. Keep the original extraction unchanged and export a smaller Legends-only overview.");let Se=null,tt="",st=!1;if(Le)Se=new TextDecoder("windows-1252").decode(Le[1]),tt="overview DXF";else if(fe.format==="DXF"&&fe.bytes<=30*1024*1024)try{Se=new TextDecoder("windows-1252").decode(await xs(fe.id)),tt="saved source DXF"}catch{st=!0}else fe.format==="DXF"&&(st=!0);let oa=new Map;if(Se)try{oa=fc(Se,it)}catch{st=!0}const ea=[],rn=[],Da=[];for(const jt of be.slice(1)){const[,ga,Ya,Ze=""]=jt.split("	"),ia=ga?.trim().toUpperCase(),Xt=Ya?.trim();if(!Xt||!Xy[ia])continue;const qa=ia==="BLOCK"&&mv(Xt)?"directionArrow":Xy[ia],Wt=ia==="BLOCK"?oa.get(Xt):void 0;let Ha;if(ia==="BLOCK"){const la=Ze.match(/(?:^|;)asset=([^;]+)/i)?.[1]?.trim();if(!la){Da.push(Xt);continue}const Rt=la.replaceAll("\\","/").split("/").at(-1),yt=Object.entries(H).find(([Yt])=>Yt.replaceAll("\\","/").split("/").at(-1)?.toLowerCase()===Rt?.toLowerCase());if(!Rt||!yt){Da.push(Xt);continue}Ha=`${fe.id}|${Xt}`,rn.push({id:Ha,sourceId:fe.id,blockName:Xt,content:yt[1],format:"DWG",...Se&&!st?{previewSvg:Wt?.previewSvg??null,nearbyLabels:Wt?.nearbyLabels??[],labelMatchSkipped:Wt?.labelMatchSkipped??!1,labelMatchAmbiguous:Wt?.labelMatchAmbiguous??!1,sourcePlacements:Wt?.sourcePlacements??[],...Wt?.geometryDescriptor?{geometryDescriptor:Wt.geometryDescriptor}:{}}:{}})}const ma=`extract-${fe.id}-${ia}-${Xt}`;if(De.reviewCandidates.find(la=>la.id===ma))continue;const je=fe.category==="project-example",ya=[{label:ia==="BLOCK"?"Block name":"CAD name",value:Xt},{label:"Source drawing ID",value:fe.id},{label:"Source discipline",value:fe.discipline},{label:"Neutral source alias",value:"SOURCE_LOCAL"},{label:"Extracted details",value:Ze.replace(/(?:^|;)asset=[^;]*/i,"").trim()||"No additional table details"},...ia==="BLOCK"?[{label:"Block asset ID",value:Ha??""},{label:"Fallback category",value:""},...Wt?.sourcePlacements?.length?[{label:"Source insert layer(s)",value:[...new Set(Wt.sourcePlacements.map(la=>la.layer))].join(", ")},{label:"Source insert rotation(s)",value:Wt.sourcePlacements.map(la=>`${la.rotationDegrees}° on ${la.layer} (${la.count})`).join("; ")}]:[]]:[]];ea.push({id:ma,item:{id:ma,category:qa,name:`${qa==="directionArrow"?"Direction Arrow":ia==="BLOCK"?"Block":ia.replaceAll("_"," ")} · ${Xt}`,summary:"Extracted locally from a source CAD drawing; confirm each value before use.",sourceFile:fe.label,sourceKind:"extracted-dwg",scope:je?"project":"company",reviewStatus:"needs-review",...je?{projectId:fe.projectLabel,projectName:fe.projectLabel===s&&o||fe.projectLabel}:{},canPromote:!1,fields:ya},proposedScope:je?"project":"company",sourceGroup:fe.id,...je?{projectId:fe.projectLabel,projectName:fe.projectLabel===s&&o||fe.projectLabel}:{},status:"needs-review"})}const wt={...De,reviewCandidates:[...De.reviewCandidates,...ea],auditTrail:ea.length?[{id:`audit-${globalThis.crypto.randomUUID()}`,at:new Date().toISOString(),action:"Local CAD extraction added for review",detail:`${ea.length} extracted records from ${fe.label} were added as pending review.`,...fe.projectLabel?{projectName:fe.projectLabel===s&&o||fe.projectLabel}:{}},...De.auditTrail]:De.auditTrail},Ot=Se&&!st?Py(wt,fe.id,oa).library:wt;await Ap(rn),ki(Ot),B(Ot.reviewCandidates.filter(jt=>jt.status==="needs-review").length),T((ea.length?`${ea.length} extracted record(s) added to Drafting standards for review. Nothing was approved automatically.`:"No new records found; the extracted names are already in the review queue or standards library.")+(oa.size?` ${oa.size} local block previews and source placement-layer details read from the ${tt}. Nearby labels remain suggestions and need confirmation.`:st?" The source preview could not be read; the valid extracted records were still imported without preview-based layer evidence.":fe.format==="DWG"&&!Le?" To identify DWG blocks and their placement layers, include the source *_OVERVIEW.dxf exported with PIDEXPORTOVERVIEW.":"")+(Da.length?` ${Da.length} block asset(s) were missing and skipped: ${[...new Set(Da)].slice(0,5).join(", ")}${Da.length>5?", …":""}. Other valid records were kept.`:""))}catch(H){x(H instanceof Error?H.message:"The CAD extraction could not be imported.")}finally{se(!1)}},Et=async()=>{const Y=ie.find(fe=>fe.id===F&&fe.category==="company-standard"),pe=Y?[Y.id]:[];if(!(!Y||k)){G(!0),x(""),T(""),ee([]);try{let fe=Tn();const H=JSON.stringify(fe);let he="";if(Y.format==="DXF"){T(`${Y.label}: extracting native blocks from the saved DXF on this device…`),await new Promise(st=>window.setTimeout(st,0));const Se=await iT(),tt=mA(Y,await xs(Y.id),fe,Se);if(JSON.stringify(Tn())!==H)throw new Error("The library changed during DXF preparation. No records were changed; retry with the latest library.");await Ap(tt.assets,!0),fe=tt.library,ee(tt.skipped),he=`${tt.addedSymbols} new symbol record(s), ${tt.assets.length} native block file(s) saved; ${tt.preserved} previously reviewed symbol(s) preserved. ${tt.skipped.length} item(s) excluded or need native extraction/review. `}const Ne=fe.reviewCandidates.filter(Se=>Se.sourceGroup===Y.id&&Se.status==="needs-review"&&Se.proposedScope==="company"&&Se.item.category==="symbol"&&Se.item.sourceKind==="extracted-dwg");if(!Ne.length){const Se=qy(fe,Y.id);T(`${Y.label}: ${he}No pending symbols to approve. ${Se.approved} already approved; ${Se.dismissed} dismissed. ${Y.format==="DXF"?"Only named model-space INSERTs on supported placement layers can be extracted. See excluded items below; loose geometry is not guessed into blocks.":"For DWG, import this source’s extraction ZIP with its individual block files."}`);return}let be="";if(Y.format==="DXF"){if(Y.bytes>30*1024*1024)throw new Error("This saved source DXF exceeds the 30 MB recovery limit. Import its extraction with a smaller Legends-only overview DXF.");const Se=await xs(Y.id),tt=Ne.map(ea=>ea.item.fields.find(rn=>rn.label==="Block name")?.value.trim()??"").filter(Boolean),st=fc(new TextDecoder("windows-1252").decode(Se),tt),oa=Py(fe,Y.id,st);fe=oa.library,be=`${oa.recoveredSymbols} pending symbol(s) have INSERT-layer evidence in the saved DXF; ${oa.updatedRecords} existing record(s) updated. `}const De=new Set(pe),Je=new Set(fe.reviewCandidates.filter(Se=>Se.status==="needs-review"&&De.has(Se.sourceGroup)&&Se.item.category==="symbol").map(Se=>Se.item.fields.find(tt=>tt.label==="Block asset ID")?.value.trim()??"").filter(Boolean)),$e=new Set;await Promise.all([...Je].map(async Se=>{try{await pv(Se),$e.add(Se)}catch{}}));const Le=WS(fe,pe,$e);if(JSON.stringify(Tn())!==H)throw new Error("The local standards library changed while this source was being checked. No approval changes were saved; retry to use the latest records.");ki(Le.library),B(Le.library.reviewCandidates.filter(Se=>Se.status==="needs-review").length);const it=Object.values(Le.skipped).reduce((Se,tt)=>Se+tt,0);T(`${Y.label}: ${he}${be}`+(Le.approvedSymbols?`${Le.approvedSymbols} layer-matched symbol(s) approved for shared PFD/P&ID use; ${Le.approvedLayers} placement layer(s) approved or updated.`:"0 symbols approved. Only exact placement layers with local block files and a matching layer record can be approved.")),it&&T(Se=>`${Se} ${Le.skipped.missingAsset} missing asset(s), ${Le.skipped.unsupportedLayer} internal/unsupported layer item(s), ${Le.skipped.ambiguousLayer} ambiguous layer item(s), ${Le.skipped.missingLayer} missing layer record(s), and ${Le.skipped.invalidCandidate} invalid item(s) stayed unapproved.`)}catch(fe){T(""),x(fe instanceof Error?fe.message:"The categorized CAD mappings could not be approved locally.")}finally{G(!1)}}};return c.jsxs("section",{className:"local-cad-library","aria-labelledby":"local-library-title","data-testid":"panel-local-cad-library",children:[c.jsxs("div",{className:"local-library-heading",children:[c.jsx("div",{className:"local-library-icon",children:c.jsx(Vp,{size:17})}),c.jsxs("div",{className:"local-library-title",children:[c.jsx("div",{className:"pdf-kicker",children:"SOURCE DRAWINGS · LOCAL ONLY"}),c.jsx("h3",{id:"local-library-title",children:s?"Client Source Library":"Legends Library"}),c.jsx("p",{children:s?`Manage CAD sources for ${o||"this client folder"}. Company standards remain the common default.`:"Add common company standards here. Select a Client folder first to add client-specific sources."})]}),c.jsxs("label",{className:"btn pdf-add-control","data-testid":"label-add-cad-files",children:[S?c.jsx(za,{size:14,className:"pdf-spin"}):c.jsx(ws,{size:14}),S?"Reading…":"Add DWG/DXF",c.jsx("input",{type:"file",accept:".dwg,.dxf,application/acad,application/x-dwg,application/dxf",multiple:!0,"aria-label":"Add local DWG or DXF source files",disabled:S,onChange:Y=>{const pe=[...Y.currentTarget.files??[]];pe.length&&Re(pe),Y.currentTarget.value=""},"data-testid":"input-add-cad-files"})]}),c.jsxs("label",{className:"btn pdf-add-control","data-testid":"label-add-cad-archive",children:[S?c.jsx(za,{size:14,className:"pdf-spin"}):c.jsx(Yp,{size:14}),S?"Reading ZIP…":"Add ZIP",c.jsx("input",{type:"file",accept:".zip,application/zip","aria-label":"Add a ZIP with PDF and DWG/DXF source files",disabled:S,onChange:Y=>{const pe=Y.currentTarget.files?.[0];pe&&ze(pe),Y.currentTarget.value=""},"data-testid":"input-add-cad-archive"})]})]}),c.jsxs("div",{className:"local-library-privacy",children:[c.jsx(fr,{size:14}),c.jsxs("span",{children:[c.jsx("strong",{children:"Files stay in this browser."})," ",s?"This client source list is separate from the company Legends Library and other client folders.":"Company-standard sources remain shared defaults; project/client examples stay separate from them."]})]}),c.jsxs("div",{className:"local-library-extraction",children:[c.jsxs("div",{children:[c.jsxs("strong",{children:[c.jsx(Pw,{size:14})," Extract drawing standards locally"]}),c.jsx("span",{children:"Package eligible DWG/DXF drawings with a Windows AutoCAD script. It exports only blocks actually inserted on approved equipment, instrument, or inline-component layers—unused internal definitions are skipped. Source drawings are not uploaded or changed."})]}),c.jsxs("button",{className:"btn subtle",type:"button",onClick:()=>{rt()},disabled:!ie.length||ne,"data-testid":"button-download-cad-extractor",children:[ne?c.jsx(za,{size:13,className:"pdf-spin"}):c.jsx(Es,{size:13}),ne?"Preparing…":"Download extractor kit"]})]}),ie.length>0&&c.jsxs("div",{className:"local-library-import",children:[c.jsxs("label",{children:[c.jsx("span",{children:"Import AutoCAD extraction"}),c.jsx("select",{value:F||ie[0].id,disabled:k||ve,onChange:Y=>{ce(Y.target.value),T(""),ee([])},"aria-label":"Source drawing for extracted CAD standards",children:ie.map(Y=>c.jsxs("option",{value:Y.id,children:[Y.label," · ",Y.format??"DWG"," · ",z[Y.id]?.pending??0," pending / ",z[Y.id]?.approved??0," approved",Y.projectLabel?` · ${Y.projectLabel}`:""]},Y.id))})]}),c.jsxs("label",{className:"btn subtle local-library-import-button",children:[ve?c.jsx(za,{size:13,className:"pdf-spin"}):c.jsx(ws,{size:13}),ve?"Importing…":"Import extraction ZIP",c.jsx("input",{type:"file",accept:".zip,application/zip","aria-label":"Import AutoCAD extraction ZIP",disabled:ve||k,onChange:Y=>{const pe=Y.currentTarget.files?.[0];pe&&kt(pe),Y.currentTarget.value=""}})]})]}),!s&&ie.some(Y=>Y.category==="company-standard")&&c.jsxs("div",{className:"local-library-approval",children:[c.jsxs("div",{children:[c.jsx("strong",{children:"Approve supplied company symbols by placement layer"}),c.jsxs("span",{"data-testid":"status-selected-cad-source",children:[ie.find(Y=>Y.id===F)?.label,": ",z[F]?.pending??0," pending symbols · ",z[F]?.approved??0," approved · ",z[F]?.dismissed??0," dismissed.",z[F]?.layers.length?` Approved placement layers: ${z[F].layers.join(", ")}.`:""]}),c.jsx("span",{children:"Saved DXF: this action first extracts individual native blocks locally, then approves eligible placement-layer mappings. Existing approvals, dismissed records and saved block files are not replaced. DWG: import its AutoCAD extraction ZIP first."}),c.jsx("span",{children:"Approves only the selected company source; repeat for each source. EQUIP/f_Equip → equipment, f_Inst → instruments, f_Pipe_Inline → inline components. Mappings are shared across PFD and P&ID; internal, ambiguous, and missing-asset items stay pending."})]}),c.jsxs("button",{className:"btn primary",type:"button",disabled:k||ve||!ie.some(Y=>Y.id===F&&Y.category==="company-standard"),onClick:()=>{Et()},"data-testid":"button-approve-categorized-company-symbols",children:[k?c.jsx(za,{size:13,className:"pdf-spin"}):c.jsx(co,{size:13}),k?"Extracting / approving locally…":"Approve selected source"]})]}),N&&c.jsxs("div",{className:"pdf-validation",role:"alert","data-testid":"status-cad-library-error",children:[c.jsx(Hr,{size:15}),c.jsx("span",{children:N})]}),C&&c.jsx("p",{className:"local-library-message",role:"status","aria-live":"polite","data-testid":"status-cad-source-action",children:C}),O.length>0&&c.jsxs("details",{className:"local-library-message",children:[c.jsxs("summary",{children:[O.length," excluded / review-required DXF items — show reasons"]}),c.jsx("ul",{children:O.map(Y=>c.jsxs("li",{children:[Y.blockName,": ",Y.reason]},Y.blockName))})]}),c.jsxs("div",{className:"local-library-summary","aria-label":"Local library totals",children:[c.jsxs("span",{children:[c.jsx("strong",{children:X.length})," saved CAD sources",s?` for ${o||"this client"}`:` for ${r}`]}),c.jsxs("span",{children:[c.jsx("strong",{children:me["company-standard"]})," Legends Library sources"]}),c.jsxs("span",{children:[c.jsx("strong",{children:me["project-example"]+me["markup-reference"]})," reference drawings"]}),me["needs-review"]>0&&c.jsxs("span",{className:"local-library-review-count",children:[c.jsx("strong",{children:me["needs-review"]})," need review"]})]}),c.jsx(OA,{discipline:r}),P>0&&c.jsxs(Ta,{href:r==="PFD"?"/standards-review/pfd":"/standards-review/pid",className:"btn primary local-library-review-link","data-testid":"link-review-extracted-standards",children:[c.jsx(Aw,{size:15}),"Review extracted standards",c.jsx("span",{children:P})]}),Ee&&c.jsxs("div",{className:"pdf-validation",role:"alert","data-testid":"status-cad-source-folder-mismatch",children:[c.jsx(Hr,{size:15}),c.jsx("span",{children:"These staged drawings belong to a different folder. Re-select that client or add them again here."})]}),f&&c.jsx("div",{className:"local-library-archive-summary",role:"status",children:f}),b.length>0&&c.jsxs("div",{className:"local-library-pdf-list","aria-label":"PDF files found in ZIP",children:[b.map(Y=>c.jsxs("div",{className:"local-library-pdf-row",children:[c.jsx(pr,{size:15}),c.jsx("span",{children:Y.label}),c.jsx("span",{className:"pdf-file-meta",children:ep(Y.file.size)})]},Y.id)),c.jsxs("button",{className:"btn subtle",type:"button",disabled:M,onClick:()=>{t(b.map(({file:Y})=>Y)),R(!0)},"data-testid":"button-add-archive-pdfs",children:[M?c.jsx(co,{size:14}):c.jsx(ws,{size:14}),M?"PDFs added to queue":"Add PDF(s) to conversion queue"]})]}),m.length>0&&c.jsxs("div",{className:"local-library-staging",children:[c.jsxs("div",{className:"local-library-staging-title",children:[c.jsx("strong",{children:s?"Choose how each client CAD drawing will be used":"Choose what each CAD drawing is for"}),c.jsx("span",{children:"Unmarked files will not be saved."})]}),m.map(Y=>c.jsxs("label",{className:"local-library-source-row",children:[c.jsxs("span",{className:"local-library-source-name",children:[c.jsx("span",{className:"local-library-source-id",children:Y.label}),c.jsxs("span",{className:"local-library-review-filename",title:Y.reviewFilename,children:["Selected filename: ",Y.reviewFilename]})]}),c.jsx("span",{className:"pdf-file-meta",children:ep(Y.bytes)}),c.jsxs("div",{className:"local-library-row-controls",children:[c.jsx("select",{"aria-label":`Category for ${Y.label}`,value:Y.category,onChange:pe=>{const fe=pe.target.value;y(H=>H.map(he=>he.id===Y.id?{...he,category:fe}:he))},"data-testid":`select-category-${Y.id}`,children:Object.entries(Pp).filter(([pe])=>s?["needs-review","project-example","markup-reference","ignore"].includes(pe):["needs-review","company-standard","ignore"].includes(pe)).map(([pe,fe])=>c.jsx("option",{value:pe,children:Vy(pe,s)},pe))}),c.jsx("select",{"aria-label":`Discipline for ${Y.label}`,value:Y.discipline,onChange:pe=>{const fe=pe.target.value;y(H=>H.map(he=>he.id===Y.id?{...he,discipline:fe}:he))},"data-testid":`select-discipline-${Y.id}`,children:["PFD","P&ID","Shared"].map(pe=>c.jsx("option",{value:pe,children:pe},pe))}),["project-example","markup-reference"].includes(Y.category)&&!s&&c.jsx("input",{"aria-label":`Project code for ${Y.label}`,placeholder:"Neutral project code",value:Y.projectLabel,onChange:pe=>y(fe=>fe.map(H=>H.id===Y.id?{...H,projectLabel:pe.target.value}:H)),"data-testid":`input-project-${Y.id}`}),s&&["project-example","markup-reference"].includes(Y.category)&&c.jsx("span",{className:"local-library-scope-tag",children:"Saved only in this client folder"})]})]},Y.id)),c.jsxs("button",{className:"btn primary local-library-save",type:"button",disabled:I||Ee||m.some(Y=>Y.category==="needs-review"||["project-example","markup-reference"].includes(Y.category)&&!Y.projectLabel?.trim()),onClick:()=>{Tt()},"data-testid":"button-save-local-library",children:[I?c.jsx(za,{size:14,className:"pdf-spin"}):c.jsx(Gm,{size:14}),I?"Saving locally…":"Save reviewed sources locally"]})]}),X.length>0&&c.jsxs("details",{className:"local-library-saved-list",children:[c.jsxs("summary",{children:["Saved source drawings for ",r," (",X.length,")"]}),c.jsx("div",{className:"local-library-saved-items",children:X.map(Y=>c.jsxs("div",{className:"local-library-source-row",children:[c.jsxs("span",{className:"local-library-source-id",children:[Y.label," · ",Y.format??"DWG",s?` · ${Y.category==="company-standard"?"Company standard":"This client"}`:Y.projectLabel?` · ${Y.projectLabel}`:""]}),c.jsx("span",{className:"pdf-file-meta",children:ep(Y.bytes)}),c.jsxs("div",{className:"local-library-row-controls",children:[c.jsx("select",{"aria-label":`Change category for ${Y.label}`,value:(g[Y.id]??Y).category,disabled:!!(s&&Y.category==="company-standard"),onChange:pe=>Me(Y,{category:pe.target.value}),"data-testid":`saved-category-${Y.id}`,children:Object.entries(Pp).filter(([pe])=>!s||["project-example","markup-reference","ignore"].includes(pe)||Y.category==="company-standard"&&pe==="company-standard").map(([pe,fe])=>c.jsx("option",{value:pe,children:Vy(pe,s)},pe))}),c.jsx("select",{"aria-label":`Change discipline for ${Y.label}`,value:(g[Y.id]??Y).discipline,disabled:!!(s&&Y.category==="company-standard"),onChange:pe=>Me(Y,{discipline:pe.target.value}),"data-testid":`saved-discipline-${Y.id}`,children:["PFD","P&ID","Shared"].map(pe=>c.jsx("option",{value:pe,children:pe},pe))}),!s&&Y.format==="DXF"&&(g[Y.id]??Y).category==="company-standard"&&c.jsxs("label",{children:[c.jsx("input",{type:"checkbox","aria-label":`Use ${Y.label} as global Legends master`,checked:!!(g[Y.id]??Y).standardsMaster,onChange:pe=>Me(Y,{standardsMaster:pe.target.checked})}),"Global Legends master · all ",Y.discipline==="Shared"?"PFD/P&ID":Y.discipline," projects"]}),!s&&["project-example","markup-reference"].includes((g[Y.id]??Y).category)&&c.jsx("input",{"aria-label":`Neutral project code for ${Y.label}`,placeholder:"Neutral project code",value:(g[Y.id]??Y).projectLabel??"",onChange:pe=>Me(Y,{projectLabel:pe.target.value}),"data-testid":`saved-project-${Y.id}`}),c.jsxs("button",{className:"btn subtle local-library-save-row",type:"button",disabled:!!(s&&Y.category==="company-standard"),onClick:()=>{mt(Y)},"data-testid":`button-save-source-${Y.id}`,children:[c.jsx(Gm,{size:12})," Save"]})]})]},Y.id))})]}),c.jsx("p",{className:"local-library-limit",children:"Extracted records enter the standards review queue. Only approved mappings are offered to the matching PFD or P&ID runner. Original DWG/DXF sources stay local; only individually exported block files are included with approved mappings."})]})}const Xy={BLOCK:"symbol",LAYER:"layer",TEXT_STYLE:"textStyle",LINETYPE:"linetype",DIMENSION_STYLE:"dimensionStyle"},kp=100*1024*1024,Op=500*1024*1024,qA="pid-studio-local-pdfs",Nn="meta",Ss="bytes",Oi="extractedText";class sa extends Error{code;constructor(r,s){super(s),this.code=r}}let io=null,Wy=Promise.resolve();function As(){return io||(io=new Promise((t,r)=>{if(typeof indexedDB>"u"){r(new sa("storage","This browser does not allow local file storage."));return}const s=indexedDB.open(qA,2);s.onupgradeneeded=o=>{const l=s.result;o.oldVersion<1&&(l.createObjectStore(Nn,{keyPath:"id"}).createIndex("discipline","discipline"),l.createObjectStore(Ss)),o.oldVersion<2&&l.createObjectStore(Oi)},s.onsuccess=()=>{s.result.onversionchange=()=>{s.result.close(),io=null},t(s.result)},s.onerror=()=>{io=null,r(new sa("storage","Local storage could not be opened."))},s.onblocked=()=>{io=null,r(new sa("storage","Local file storage is busy in another tab. Close that tab and reload."))}})),io}function Vi(t){return new Promise((r,s)=>{t.onsuccess=()=>r(t.result),t.onerror=()=>s(t.error)})}function Rc(t){return new Promise((r,s)=>{t.oncomplete=()=>r(),t.onerror=()=>s(t.error),t.onabort=()=>s(t.error??new sa("storage","Local storage write was stopped."))})}function _c(t){const r=Wy.then(t,t);return Wy=r.catch(()=>{}),r}async function hc(t){const r=await As();return(await Vi(r.transaction(Nn).objectStore(Nn).index("discipline").getAll(t))).sort((o,l)=>o.aliasNumber-l.aliasNumber)}async function MA(){const t=await As();return(await Vi(t.transaction(Nn).objectStore(Nn).getAll())).reduce((s,o)=>s+o.size,0)}async function Ky(t){const r=globalThis.crypto?.subtle;if(!r)throw new Error("hash-unsupported");const s=await r.digest("SHA-256",t);return Array.from(new Uint8Array(s)).map(o=>o.toString(16).padStart(2,"0")).join("")}function $A(t,r){return _c(async()=>{if(!r())throw new sa("cancelled","Cancelled.");const s=t.bytes.byteLength;if(s>kp)throw new sa("too-large","This PDF is larger than 100 MB.");const l=(await As()).transaction([Nn,Ss],"readwrite"),u=Rc(l);u.catch(()=>{});const g=l.objectStore(Nn),p=await Vi(g.getAll());if(!r())throw l.abort(),new sa("cancelled","Cancelled.");if(p.some(v=>v.discipline===t.discipline&&v.hash===t.hash))throw l.abort(),new sa("duplicate","This PDF has the same content as a saved file.");if(p.reduce((v,f)=>v+f.size,0)+s>Op)throw l.abort(),new sa("total-limit","Saved PDFs would pass the 500 MB total limit.");const y=p.filter(v=>v.discipline===t.discipline).reduce((v,f)=>Math.max(v,f.aliasNumber),0)+1,b={id:globalThis.crypto?.randomUUID?.()??`pdf-${Date.now()}-${Math.random().toString(36).slice(2)}`,discipline:t.discipline,aliasNumber:y,alias:`PDF ${y}`,originalName:t.originalName?.trim()||void 0,size:s,pageCount:t.pageCount,hash:t.hash,addedAt:Date.now(),analysisStatus:"queued",analysisPagesDone:0,analysisRecordCount:0,autocadStatus:"not-connected"};g.put(b),l.objectStore(Ss).put(t.bytes,b.id);try{await u}catch(v){throw v instanceof sa?v:new sa("storage","The browser could not save this PDF. Storage may be full.")}return b})}async function yi(t){const r=await As(),s=await Vi(r.transaction(Ss).objectStore(Ss).get(t));if(!s)throw new sa("storage","Saved PDF data was not found.");return s}function FA(t,r){return _c(async()=>{const o=(await As()).transaction(Oi,"readwrite"),l=Rc(o);o.objectStore(Oi).put({pdfId:t,pages:r,savedAt:Date.now()},t);try{await l}catch{throw new sa("storage","PDF text was read, but the browser could not save the full text index. The original PDF remains saved; free browser storage and retry EDE.")}})}function tc(t,r){return _c(async()=>{const o=(await As()).transaction(Nn,"readwrite"),l=Rc(o),u=o.objectStore(Nn),g=await Vi(u.get(t));if(!g)throw o.abort(),new sa("storage","The saved PDF record could not be found.");const p={...g,...r};return u.put(p),await l,p})}function rf(t){return _c(async()=>{const s=(await As()).transaction([Nn,Ss,Oi],"readwrite");t.forEach(o=>{s.objectStore(Nn).delete(o),s.objectStore(Ss).delete(o),s.objectStore(Oi).delete(o)}),await Rc(s)})}async function UA(t){const r=await hc(t);await rf(r.map(s=>s.id))}class lc extends Error{constructor(r,s,o){super(`Page ${r}: ${s} failed.`,{cause:o}),this.page=r,this.stage=s,this.name="PdfExtractionError"}page;stage}function Zy(t){const r=t instanceof lc?t.cause:t,s=r instanceof Error?r.name:"",o=r instanceof Error?r.message:typeof r=="string"?r:"",l=t instanceof lc?`Page ${t.page} stopped during ${t.stage}. `:"EDE extraction stopped. ";return s==="QuotaExceededError"?`${l}Browser storage is full. Back up your records before freeing space, then retry EDE. Your PDF remains saved.`:/memory|allocation|out of bounds/i.test(o)?`${l}The browser ran out of processing memory. Close other tabs and retry, or use a desktop browser. Your PDF remains saved.`:/fetch|network|importscripts|load.*(worker|core|language)|failed to load/i.test(o)||t instanceof lc&&t.stage==="OCR startup"?`${l}The OCR engine could not start. Check internet access to the OCR downloads, then retry EDE. Your PDF remains saved.`:`${l}The PDF could not be processed${s?` (${s.replace(/[^a-zA-Z0-9]/g,"").slice(0,60)})`:""}. Retry EDE; if it repeats, report this message. Your PDF remains saved.`}const BA=/\b(?:[A-Z]{1,8}\s*[-–]\s*)+\d{1,6}[A-Z0-9]*(?:\s*[-–]\s*[A-Z0-9]{1,8}){0,3}\b/g,Nv=/^(?:AI|DI|FI|FIC|FIT|FQI|LI|LIC|LS|LSH|LSL|PI|PIC|PDI|PSH|PSL|TI|TIC|TSH|TSL|TT|PT|FT|LT|FC|PC|TC|LC|AT|AIT|XV|ZSO|ZSC)$/,zA=/^(?:XV|HV|BV|CV|PCV|FCV|LCV|TCV|PSV|PRV|MOV|SDV|BDV|NRV)$/,YA=/\b(?:LINE|PIPING)\s+SPEC(?:IFICATION)?\s*[:#=-]?\s*([A-Z0-9][A-Z0-9._/-]{1,15})\b/g,HA=/\b(?:LINE|PIPING)\s+SPEC(?:IFICATION)?\s*[:#=-]?\s*([A-Z0-9][A-Z0-9._/-]{1,15})\b/i;function Cv(t){const r=t.map((m,y)=>({token:m,index:y,value:m.text.trim().toUpperCase()})).filter(({value:m})=>Nv.test(m)),s=t.map((m,y)=>({token:m,index:y,value:m.text.trim().toUpperCase()})).filter(({value:m})=>/^\d{2,5}[A-Z]?$/.test(m)),o=[];for(const m of r){const y=m.token.location,b=y.x+y.width/2,v=y.y+y.height/2;for(const f of s){if(m.index===f.index)continue;const E=f.token.location,C=E.x+E.width/2,T=E.y+E.height/2,S=Math.max(y.height,E.height,.004),A=C-b,I=T-v,L=Math.abs(I)<=S*.55&&A>=-S*.4&&A<=S*4,N=I>S*.35&&I<=S*3.2&&Math.abs(A)<=S*1.8;if(!L&&!N)continue;const x=L?1-Math.abs(I)/(S*.55)-Math.max(0,A)/(S*8):.85-I/(S*10)-Math.abs(A)/(S*8);o.push({functionToken:m.token,numberToken:f.token,score:x})}}const l=new Map,u=new Map,g=m=>{const y=[...m].sort((b,v)=>v.score-b.score);if(y.length&&!(y.length>1&&y[0].score-y[1].score<.18))return y[0]};for(const m of r.map(({token:y})=>y)){const y=g(o.filter(b=>b.functionToken===m));y&&l.set(m,y)}for(const m of s.map(({token:y})=>y)){const y=g(o.filter(b=>b.numberToken===m));y&&u.set(m,y)}const p=[];for(const m of o){if(l.get(m.functionToken)!==m||u.get(m.numberToken)!==m)continue;const y=m.functionToken.text.trim().toUpperCase(),b=m.numberToken.text.trim().toUpperCase();p.push({tag:`${y}-${b}`,type:"Instrument",tagPrefix:y,tagSequence:b,tagSuffix:"",pageNumber:m.functionToken.location.pageNumber,sourceLocations:[m.functionToken.location,m.numberToken.location]})}return p}function Rv(t,r,s,o,l,u,g){const p=Math.max(0,Math.min(1,o/r)),m=Math.max(0,Math.min(1,l/s)),y=Math.max(p,Math.min(1,u/r)),b=Math.max(m,Math.min(1,g/s));return y-p<1e-4||b-m<1e-4?null:{pageNumber:t,x:p,y:m,width:y-p,height:b-m}}function Qy(t,r,s){const o=[s.convertToViewportPoint(t.x,t.y),s.convertToViewportPoint(t.x+t.width,t.y),s.convertToViewportPoint(t.x,t.y+t.height),s.convertToViewportPoint(t.x+t.width,t.y+t.height)];return Rv(r,s.width,s.height,Math.min(...o.map(l=>l[0]??0)),Math.min(...o.map(l=>l[1]??0)),Math.max(...o.map(l=>l[0]??0)),Math.max(...o.map(l=>l[1]??0)))}function VA(t,r,s){const o=[],l=[];for(const u of t){if(!u.text||!u.bbox)continue;const g=Rv(r,s.pageWidth,s.pageHeight,s.left+u.bbox.x0,s.top+u.bbox.y0,s.left+u.bbox.x1,s.top+u.bbox.y1);g&&(l.push({text:u.text,location:g}),o.push(...cc(u.text,r).map(p=>({...p,sourceLocations:[g]}))))}return[...o,...Cv(l)]}function GA(t,r){const s=new Map;for(const o of[...t??[],...r??[]]){const l=[o.pageNumber,o.x.toFixed(4),o.y.toFixed(4),o.width.toFixed(4),o.height.toFixed(4)].join(":");!s.has(l)&&s.size<500&&s.set(l,o)}return[...s.values()]}function XA(t){let r="",s;for(const o of t){const l=o.str.replace(/\s+/g," ").trim();if(l){if(s){const u=Math.max(1,(s.fontSize+o.fontSize)/2),g=Math.abs(o.y-s.y)<=Math.max(1,u*.3),p=o.x-(s.x+s.width),m=g&&p>=-u*.5&&p<=u*.35;r+=m?"":g?" ":`
`,s.hasEOL&&!r.endsWith(`
`)&&(r+=`
`)}r+=l,s=o}}return r}function Jy(t,r=1700,s=120){if(t<=r+s)return[0];const o=r-s,l=[];for(let u=0;u<t;u+=o){const g=t-(u+r);if(g>0&&g<=s&&(u=t-r),l.push(u),u+r>=t)break}return l}function cc(t,r){const s=new Map,o=t.toUpperCase();for(const l of o.matchAll(BA)){const u=l[0].replace(/[–\s]/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,""),g=u.split("-").filter(Boolean),p=u.match(/^([A-Z]{1,8})-(\d{1,6})(.*)$/);if(!p||u.length<3||g.length>6)continue;const m=p[1],y=/^OPC$/.test(m)?"OPC":zA.test(m)?"Valve":Nv.test(m)?"Instrument":g.length>=4||/^(?:L|LINE|PIPE)$/.test(m)?"Pipe Run":"Equipment",b=Math.max(0,(l.index??0)-180),v=Math.min(o.length,(l.index??0)+l[0].length+180),f=o.slice(b,v),E=f.match(/\b(?:NOMINAL\s*(?:DIA(?:METER)?|SIZE)|NPS|DN)\s*[:#=-]?\s*((?:(?:NPS|DN)\s*)?\d{1,3}(?:\s*\/\s*\d{1,2})?(?:\.\d+)?\s*(?:MM|IN(?:CH)?)?["”]?)/i)?.[1]??"",C=f.match(/\b(?:PIPING|PIPE)\s*(?:MATERIAL|MATL)\s*[:#=-]?\s*([A-Z0-9][A-Z0-9._/-]{1,15})/i)?.[1]??"",T=f.match(/\b(?:DESIGN\s+FLOW|FLOW(?:\s+RATE)?)\s*[:=]?\s*([\d.,]+\s*(?:KG\/H|M3\/H|NM3\/H|T\/H|L\/S|M3\/D|GPM|M\/S)?)/i)?.[1]??"",S=f.match(/\b(?:HEAT\s+TRACING|HEAT\s+TRACE)\s*[:=]?\s*(YES|NO|ELECTRIC|STEAM|NONE|N\/A)\b/i)?.[1]??"",A=f.match(/\bINSULATION\s*[:=]?\s*([A-Z0-9][A-Z0-9._/-]{0,12})/i)?.[1]??"",L=p[3].split("-").filter(Boolean).at(-1)??"",N=y==="Pipe Run"&&/[A-Z]/i.test(L)&&/\d/.test(L)?L:"",x=f.match(HA)?.[1]??N,M=`${y}:${u.toLowerCase()}`;s.has(M)||s.set(M,{tag:u,type:y,tagPrefix:m,tagSequence:p[2],tagSuffix:p[3].replace(/^-/,""),pageNumber:r,nominalDiameter:E.replace(/\s+/g," ").trim(),pipingMaterial:C,lineSpec:x,flow:T,heatTracing:S,insulation:A})}for(const l of o.matchAll(YA)){const u=l[1].replace(/\s+/g,"").toUpperCase(),g=`Line Spec:${u.toLowerCase()}`;s.has(g)||s.set(g,{tag:u,type:"Line Spec",tagPrefix:"LINE SPEC",tagSequence:u,tagSuffix:"",lineSpec:u,pageNumber:r})}return[...s.values()]}const WA=/^(?:(?:GENERAL|PROCESS|DESIGN|SAFETY|OPERATING|CONSTRUCTION)\s+)?NOTES?\s*[:.-]?\s*(.*)$/i,KA=/^(?:LEGENDS?|ABBREVIATIONS?|SYMBOLS?|REFERENCES?|REVISION(?:S)?|DRAWING\s+(?:TITLE|NO|NUMBER)|PROJECT|CLIENT|SCALE|TITLE\s*BLOCK|EQUIPMENT\s+LIST|LINE\s+LIST)\b/i,ZA=/^(?:(?:NOTE\s*)?\d{1,3}\s*[.)-]\s+|[A-Z]\s*[.)]\s+).+/i,QA=/^(?:GENERAL\s+)?NOTE(?:\s+\d+)?\s*[:#-]\s*.+/i;function JA(t){const r=[];for(const s of t){const o=[{text:s.searchableText,label:"PDF text"},...s.ocrTiles.map(p=>({text:p,label:"OCR text"}))],l=new Set,u=[];for(const p of o){let m=!1,y="";const b=()=>{const v=y.replace(/\s+/g," ").trim();if(v.length>=8){const f=v.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();f&&!l.has(f)&&(l.add(f),u.push({text:v,label:p.label}))}y=""};for(const v of p.text.replace(/\r/g,`
`).split(`
`)){const f=v.replace(/\s+/g," ").trim();if(!f)continue;const E=f.match(WA);if(E){b(),m=!0,E[1]&&(y=E[1].trim());continue}if(m&&KA.test(f)){b(),m=!1;continue}if(QA.test(f)){b(),y=f,m=!0;continue}if(ZA.test(f)){const C=f.length>=36&&f.split(/\s+/).length>=7;m||C?(b(),y=f,m=!0):b();continue}m?y=y?`${y} ${f}`:f:b()}b()}let g=0;for(const p of u){const m=[];for(let y=0;y<p.text.length;){let b=Math.min(y+1500,p.text.length);if(b<p.text.length){const v=p.text.lastIndexOf(" ",b);v>y+700&&(b=v)}m.push(p.text.slice(y,b)),y=b}for(const y of m){const b=y.trim();b&&(g+=1,r.push({tag:`NOTE-P${s.pageNumber}-${g}`,type:"Item Note",tagPrefix:"NOTE",tagSequence:String(g),tagSuffix:`P${s.pageNumber}`,pageNumber:s.pageNumber,description:`${p.label} note — review against source: ${b}`}))}}}return r}function tp(t,r){const s=new Map(t.map(o=>[`${o.type}:${o.tag.toLowerCase()}`,{...o}]));for(const o of r){const l=`${o.type}:${o.tag.toLowerCase()}`,u=s.get(l);if(!u){s.set(l,{...o});continue}u.sourceLocations=GA(u.sourceLocations,o.sourceLocations);for(const g of["nominalDiameter","pipingMaterial","lineSpec","flow","heatTracing","insulation","equipmentType","equipmentName","equipmentClass","opcDrawing","connection"])!u[g]&&o[g]&&(u[g]=o[g])}return[...s.values()]}async function e2(t,r,s=()=>!0){const[o,l]=await Promise.all([Dn(()=>import("./pdf-TYrZqVzP.js"),[]),Dn(()=>import("./pdf.worker.min-_6FNnbPK.js"),[])]);o.GlobalWorkerOptions.workerSrc=l.default;const u=o.getDocument({data:new Uint8Array(t.slice(0))}),g=await u.promise;let p=null;const m=new Map,y=[];let b=0,v=1,f="PDF text";try{for(let E=1;E<=g.numPages;E++){if(v=E,f="PDF text",!s())throw new Error("Processing paused. Resume EDE extraction from the saved PDF.");const C=await g.getPage(E),T=await C.getTextContent(),S=C.getViewport({scale:1}),A=T.items.flatMap(R=>{if(!("str"in R)||typeof R.str!="string"||!R.str||!("transform"in R)||!Array.isArray(R.transform))return[];const P=R.transform;return[{str:R.str,x:P[4]??0,y:P[5]??0,width:"width"in R&&typeof R.width=="number"?R.width:0,height:"height"in R&&typeof R.height=="number"?R.height:0,fontSize:Math.hypot(P[0]??0,P[1]??0)||10,hasEOL:"hasEOL"in R&&R.hasEOL===!0}]}),I=XA(A),L=[];let N=cc(I,E);const x=A.flatMap(R=>{const P=Qy({...R,height:R.height||R.fontSize},E,S);return P?cc(R.str,E).map(B=>({...B,sourceLocations:[P]})):[]}),M=A.flatMap(R=>{const P=Qy({...R,height:R.height||R.fontSize},E,S);return P?[{text:R.str,location:P}]:[]});if(N=tp(N,[...x,...Cv(M)]),I.replace(/\s/g,"").length<800||N.length<20){if(r?.(E,g.numPages,"OCR"),!p){f="OCR startup";const{createWorker:ce,PSM:ve}=await Dn(async()=>{const{createWorker:se,PSM:k}=await import("./index-olnI-e7e.js").then(G=>G.i);return{createWorker:se,PSM:k}},__vite__mapDeps([0,1]));p=await ce("eng",1,{workerPath:"https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/worker.min.js",corePath:"https://cdn.jsdelivr.net/npm/tesseract.js-core@7.0.0",langPath:"https://tessdata.projectnaptha.com/4.0.0"}),await p.setParameters({tessedit_pageseg_mode:ve.SPARSE_TEXT,preserve_interword_spaces:"1"})}const R=C.getViewport({scale:1});f="page image";const P=Math.min(3.5,3200/Math.max(R.width,R.height)),B=C.getViewport({scale:P}),ne=document.createElement("canvas"),te=document.createElement("canvas");ne.width=Math.ceil(B.width),ne.height=Math.ceil(B.height);const F=ne.getContext("2d",{willReadFrequently:!1});if(!F)throw new Error("This browser cannot prepare a page image for local OCR.");try{await C.render({canvas:ne,canvasContext:F,viewport:B}).promise;const ce=1700,ve=120,se=[],k=Jy(ne.width,ce,ve),G=Jy(ne.height,ce,ve);for(const ue of G)for(const we of k){if(!s())throw new Error("Processing paused. Resume EDE extraction from the saved PDF.");const O=Math.min(ne.width<=ce+ve?ne.width:ce,ne.width-we),ee=Math.min(ne.height<=ce+ve?ne.height:ce,ne.height-ue);te.width=O,te.height=ee;const z=te.getContext("2d",{willReadFrequently:!1});if(!z)throw new Error("This browser cannot prepare a page image for local OCR.");z.drawImage(ne,we,ue,O,ee,0,0,O,ee),f="OCR reading";const X=await p.recognize(te);L.push(X.data.text),se.push(...cc(X.data.text,E)),se.push(...VA(X.data.words??[],E,{left:we,top:ue,pageWidth:ne.width,pageHeight:ne.height}))}b+=1,N=tp(N,se)}finally{ne.width=0,ne.height=0,te.width=0,te.height=0}}else r?.(E,g.numPages,"PDF text");for(const R of N){const P=`${R.type}:${R.tag.toLowerCase()}`,B=m.get(P);m.set(P,B?tp([B],[R])[0]:R)}y.push({pageNumber:E,searchableText:I,ocrTiles:L}),C.cleanup()}return{candidates:[...m.values()],pages:g.numPages,ocrPages:b,pageText:y}}catch(E){throw s()?new lc(v,f,E):E}finally{await p?.terminate().catch(()=>{}),await u.destroy().catch(()=>{})}}const _v=["itemTag","tagPrefix","tagSequence","tagSuffix","equipmentClass","equipmentType","equipmentName","drawingRef","placementDrawingRef","nominalDiameter","plantGroup","fluidService","pipingMaterial","lineSpec","flow","flowDirection","heatTracing","insulation","fromTag","toTag","groupStatus","opcDrawing","connection","description","notes","sourcePage","reviewStatus"],dr=[..._v,"stableId"],Iv=/^[0-9A-F]{32}$/,t2=/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i,a2=["plantGroup","fluidService","nominalDiameter","pipingMaterial","lineSpec","insulation","heatTracing","groupStatus"],n2=["","Start","Continue","Branch","Merge","End-of-Group"];function Lv(){return crypto.randomUUID().replaceAll("-","").toUpperCase()}function sf(t){const r=t.toUpperCase();if(Iv.test(r))return r;if(t2.test(t))return r.replaceAll("-","");throw new Error("A Stable ID must contain exactly 32 letters or numbers (A–F, 0–9).")}function Fn(t,r){return r==="stableId"?t.id:t[r]}function r2(t,r){const s=t.placementDrawingRef.trim().normalize("NFKC").replace(/\s+/g," ").toLocaleLowerCase();return s?[r.id,r.name].map(l=>l.trim().normalize("NFKC").replace(/\s+/g," ").toLocaleLowerCase()).includes(s)?"current":"another":"available"}const Ct={itemTag:"Item Tag",tagPrefix:"Tag Prefix",tagSequence:"Tag Sequence",tagSuffix:"Tag Suffix",equipmentClass:"Equipment Class",equipmentType:"Equipment Type",equipmentName:"Equipment Name",drawingRef:"Source Drawing / Page",placementDrawingRef:"Placed on Drawing",nominalDiameter:"Nominal Diameter",plantGroup:"Plant Group",fluidService:"Fluid / Service",pipingMaterial:"Piping Material Class",lineSpec:"Line Spec",flow:"Flow",flowDirection:"Flow Direction",heatTracing:"Heat Tracing",insulation:"Insulation",fromTag:"From",toTag:"To",groupStatus:"Group Status",opcDrawing:"OPC Drawing",connection:"Connection",description:"Description",notes:"Notes",sourcePage:"Source page",reviewStatus:"Review status",stableId:"Stable ID"},gc=_v,lo={itemTag:"The tag printed beside the equipment, line, valve, or instrument. A repeated Pipe Run tag needs different line data.",tagPrefix:"The letter code at the start of the tag.",tagSequence:"The main number in the tag.",tagSuffix:"Extra letters or numbers after the main tag number.",equipmentClass:"The approved class or family for this equipment.",equipmentType:"What the equipment is, such as a pump or vessel, when the drawing states it.",equipmentName:"The equipment name or service, only when the source clearly labels it.",drawingRef:"The source drawing or PDF page where this record came from.",placementDrawingRef:"The CAD drawing that contains this object. Blank means available or not placed. This is a reference only; it does not place or move CAD entities.",nominalDiameter:"The stated pipe or nozzle size, such as DN50 or 2 inch.",plantGroup:"The plant, unit, or area group, if stated.",fluidService:"The stated fluid or process service for this line.",pipingMaterial:"The approved piping material class or code.",lineSpec:"The piping line class/specification code. It is separate from the pipe run tag.",flow:"The stated flow value or direction. A line arrow alone is not converted to a value.",flowDirection:"The confirmed upstream/downstream flow direction.",heatTracing:"The stated heat-tracing requirement or type.",insulation:"The stated insulation requirement or code.",fromTag:"The connected source tag or point shown for this pipe run.",toTag:"The connected destination tag or point shown for this pipe run.",groupStatus:"Start, Continue, Branch, Merge, or End-of-Group for the pipe run.",opcDrawing:"The linked off-page connector drawing number, if shown.",connection:"A stated connection or connected item; line geometry is not inferred here.",description:"A short object description from the source. Blank means no clear value was found.",notes:"Drawing notes or additional comments associated with this record.",sourcePage:"The page in the original PDF where this candidate was found.",reviewStatus:"Needs review means check the tag and fields before using them.",stableId:"Permanent object identity. It stays the same when the tag, drawing, size, or geometry changes."},ji=["Equipment","Equipment Component","Equipment Heat Transfer","Equipment Mechanical","Equipment Other","Equipment Vessel","Hydraulic Circuit","Instrument","Instrument Loop","Item Note","Line Spec","Nozzle","OPC","Package","Pipe Run","Valve"],mc=t=>`pid-mapping-studio:engineering-workspace:v2:${t}`;function Pv(t,r){if(!Array.isArray(t))return jp(t);const s=t.map(o=>!o||typeof o!="object"||!Array.isArray(o.rows)?o:{...o,rows:o.rows.map(l=>{if(!l||typeof l!="object")return l;const u=typeof l.id=="string"?l.id:"";let g;try{g=sf(u)}catch{g=Lv()}g!==l.id&&r?.();const p=typeof l.description=="string"?l.description:"",m=typeof l.notes=="string",y=/^(?:PDF text|OCR text) note — review against source:\s*/iu,b=m?l.notes:l.type==="Item Note"?p.replace(y,""):"",v=!m&&l.type==="Item Note"&&p?y.test(p)?"Drawing note extracted from PDF; check the source page.":"":p;return(!m||v!==p)&&r?.(),{...l,id:g,description:v,notes:b,sourcePage:typeof l.sourcePage=="string"?l.sourcePage:"",placementDrawingRef:typeof l.placementDrawingRef=="string"?l.placementDrawingRef:"",lineSpec:typeof l.lineSpec=="string"?l.lineSpec:"",plantGroup:typeof l.plantGroup=="string"?l.plantGroup:"",fluidService:typeof l.fluidService=="string"?l.fluidService:"",flowDirection:typeof l.flowDirection=="string"?l.flowDirection:"",fromTag:typeof l.fromTag=="string"?l.fromTag:"",toTag:typeof l.toTag=="string"?l.toTag:"",groupStatus:typeof l.groupStatus=="string"?l.groupStatus:"",...l.sourceLocations===void 0?{}:{sourceLocations:l.sourceLocations},reviewStatus:l.reviewStatus==="Needs review"||l.reviewStatus==="Reviewed"?l.reviewStatus:"Manual"}})});return jp(s)}function jp(t){if(!Array.isArray(t)||t.length>500)throw new Error("Invalid drawing catalog. Keep a backup and do not overwrite saved data.");const r=new Set,s=new Set;let o=0;for(const l of t){if(!l||typeof l!="object"||typeof l.id!="string"||typeof l.name!="string"||!l.name.trim()||l.name.length>160||typeof l.revision!="string"||l.revision.length>80||!Array.isArray(l.rows)||r.has(l.id))throw new Error("The drawing catalog contains an invalid or duplicate drawing.");r.add(l.id);const u=new Map;for(const g of l.rows){if(g?.type==="Pipe Run"&&!n2.includes(g.groupStatus))throw new Error("Pipe Run group status must be Start, Continue, Branch, Merge, or End-of-Group.");if(!g||typeof g!="object"||typeof g.id!="string"||!Iv.test(g.id)||s.has(g.id)||!ji.includes(g.type)||gc.some(y=>typeof g[y]!="string"||g[y].length>2e3)||!["Manual","Needs review","Reviewed"].includes(g.reviewStatus)||g.sourcePdfId!==void 0&&typeof g.sourcePdfId!="string"||g.sourceLocations!==void 0&&(!Array.isArray(g.sourceLocations)||g.sourceLocations.length>500||g.sourceLocations.some(y=>{if(!y||typeof y!="object")return!0;const b=y;return!Number.isInteger(b.pageNumber)||b.pageNumber<1||!["x","y","width","height"].every(v=>typeof b[v]=="number"&&Number.isFinite(b[v]))||b.x<0||b.y<0||b.width<=0||b.height<=0||b.x>1||b.y>1||b.x+b.width>1.02||b.y+b.height>1.02}))||!g.itemTag.trim())throw new Error("Each record needs a valid Stable ID, object type, and text fields.");const p=g.itemTag.trim().toLowerCase(),m=u.get(p)??[];if(m.length&&(g.type!=="Pipe Run"||m.some(y=>y.type!=="Pipe Run"||!a2.some(b=>y[b]!==g[b]))))throw new Error("This tag is already used. Repeated Pipe Run tags need different line-defining data.");if(typeof g.x!="number"||typeof g.y!="number"||!Number.isFinite(g.x)||!Number.isFinite(g.y))throw new Error("A record contains invalid coordinates.");u.set(p,[...m,g]),s.add(g.id),o+=1}}if(o>2e4)throw new Error("This local workspace supports up to 20,000 engineering records.");return t}function qi(t){const r=window.localStorage.getItem(mc(t));if(!r)return[];let s=!1;const o=Pv(JSON.parse(r),()=>{s=!0});if(s)try{window.localStorage.setItem(mc(t),JSON.stringify(o))}catch{throw new Error("Saved records were read, but the data-format update could not be saved because browser storage is full. The original saved data was not overwritten; download a backup before freeing space.")}return o}function po(t){return window.localStorage.getItem(mc(t))}function qp(t,r,s){if(jp(r),po(t)!==s)throw new Error("This workspace changed in another tab. Reload before editing to avoid overwriting its records.");const o=JSON.stringify(r);return window.localStorage.setItem(mc(t),o),o}function of(t,r,s){return{...Object.fromEntries(gc.map(o=>[o,""])),id:Lv(),type:t,itemTag:r.trim(),drawingRef:s,reviewStatus:"Manual",x:0,y:0}}function s2(t,r){return JSON.stringify({version:5,discipline:t,drawings:r},null,2)}function o2(t,r){const s=JSON.parse(t);if(![2,3,4,5].includes(s?.version)||s?.discipline!==r)throw new Error(`Choose a ${r.toUpperCase()} workspace backup. PFD and P&ID backups stay separate.`);return Pv(s.drawings)}function i2(t,r){const s=new Map;for(const o of[...t??[],...r??[]]){const l=[o.pageNumber,o.x.toFixed(4),o.y.toFixed(4),o.width.toFixed(4),o.height.toFixed(4)].join(":");!s.has(l)&&s.size<500&&s.set(l,o)}return[...s.values()]}function eb(t,r){const s=of(t.type,t.tag,`${r.alias} · Page ${t.pageNumber}`);s.tagPrefix=t.tagPrefix??"",s.tagSequence=t.tagSequence??"",s.tagSuffix=t.tagSuffix??"";for(const o of["nominalDiameter","pipingMaterial","lineSpec","flow","heatTracing","insulation","equipmentType","equipmentName","equipmentClass","opcDrawing","connection"])s[o]=t[o]??"";return s.sourcePage=String(t.pageNumber),s.sourcePdfId=r.id,s.sourceLocations=t.sourceLocations?.slice(0,500),s.reviewStatus="Needs review",t.type==="Item Note"?(s.notes=(t.description??"").replace(/^(?:PDF text|OCR text) note — review against source:\s*/iu,""),s.description="Drawing note extracted from PDF; check the source page."):s.description=t.description??"Tag candidate found in the PDF. Confirm the object type and details before using it.",s}function l2(t,r,s){const o=qi(t),l=o.find(E=>E.sourcePdfId===r.id);if(l){const E=new Map(s.map(I=>[I.tag.trim().toLowerCase(),I])),C=new Set(l.rows.map(I=>I.itemTag.trim().toLowerCase()));let T=!1;const S=l.rows.map(I=>{const L=E.get(I.itemTag.trim().toLowerCase());if(!L)return I;const N=i2(I.sourceLocations,L.sourceLocations),x=I.sourcePage||String(L.pageNumber);return N.length===(I.sourceLocations?.length??0)&&x===I.sourcePage?I:(T=!0,{...I,sourcePage:x,sourceLocations:N})}),A=s.flatMap(I=>{const L=I.tag.trim().toLowerCase();return!L||C.has(L)?[]:(C.add(L),T=!0,[eb(I,r)])});if(T){const I=o.map(L=>L.id===l.id?{...L,rows:[...S,...A]}:L);qp(t,I,po(t))}return{drawingId:l.id,recordCount:S.length+A.length}}const u=new Set(o.map(E=>E.name.toLowerCase())),g=`${r.alias} · Extracted data`;let p=g,m=2;for(;u.has(p.toLowerCase());)p=`${g} (${m++})`;const y=new Set,b=s.flatMap(E=>{const C=E.tag.trim().toLowerCase();return!C||y.has(C)?[]:(y.add(C),[eb(E,r)])}),v={id:crypto.randomUUID(),name:p,revision:"Local PDF extraction · review required",sourcePdfId:r.id,sourceAlias:r.alias,rows:b},f=po(t);return qp(t,[...o,v],f),{drawingId:v.id,recordCount:b.length}}function ac(t,r,s){const o=URL.createObjectURL(new Blob([r],{type:s})),l=document.createElement("a");l.href=o,l.download=t,l.click(),setTimeout(()=>URL.revokeObjectURL(o),1e3)}function c2(t){return kv(["Object type",...dr.map(r=>Ct[r])],t.map(r=>[r.type,...dr.map(s=>Fn(r,s))]))}function kv(t,r){const s=o=>`"${(/^[\s]*[=+\-@\t\r]/.test(o)?`'${o}`:o).replaceAll('"','""')}"`;return"\uFEFF"+[t,...r].map(o=>o.map(l=>s(String(l))).join(",")).join(`\r
`)}function d2(t,r){const s=[];let o=[],l="",u=!1;const g=t.replace(/^\uFEFF/,"");for(let f=0;f<g.length;f++){const E=g[f];if(E==='"')if(u&&g[f+1]==='"')l+='"',f++;else{if(!u&&l!=="")throw new Error("Invalid CSV quoting.");u=!u}else!u&&E===","?(o.push(l),l=""):!u&&(E===`
`||E==="\r")?(o.push(l),o.some(C=>C.trim())&&s.push(o),o=[],l="",E==="\r"&&g[f+1]===`
`&&f++):l+=E}if(u)throw new Error("The CSV has an unclosed quoted cell.");o.push(l),o.some(f=>f.trim())&&s.push(o);const p=s.shift()?.map(f=>f.trim().toLowerCase())??[],m=p.findIndex(f=>f==="object type"||f==="type"),y=gc.map(f=>p.findIndex(E=>E===f.toLowerCase()||E===Ct[f].toLowerCase())),b=p.findIndex(f=>f==="stableid"||f===Ct.stableId.toLowerCase());if(m<0||y[0]<0)throw new Error("CSV needs Object type and Item Tag columns. Download the template first.");if(!s.length)throw new Error("The CSV contains no records.");if(s.length>2e4)throw new Error("Import at most 20,000 records.");const v=new Set;return s.map((f,E)=>{if(f.length!==p.length)throw new Error(`CSV row ${E+2} has the wrong number of columns.`);const C=ji.find(S=>S.toLowerCase()===f[m]?.trim().toLowerCase());if(!C)throw new Error(`CSV row ${E+2} has an unsupported object type.`);const T=of(C,f[y[0]]??"",r);if(b>=0&&f[b]?.trim())try{T.id=sf(f[b].trim())}catch{throw new Error(`CSV row ${E+2} has an invalid Stable ID.`)}if(v.has(T.id))throw new Error(`CSV row ${E+2} repeats a Stable ID.`);return v.add(T.id),gc.forEach((S,A)=>{if(y[A]<0)return;const I=f[y[A]].trim();S==="reviewStatus"?T.reviewStatus=["Needs review","Reviewed","Manual"].includes(I)?I:"Manual":T[S]=I}),T.drawingRef||(T.drawingRef=r),T})}function ap(t){const r=t.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);for(const s of[/^(?:drawing|dwg|drg)\.?\s*(?:number|no\.?|#)\s*[:：-]?\s*(.*)$/i,/^(?:drawing\s*(?:title|name)|title)\s*[:：-]?\s*(.*)$/i]){const o=new Set;if(r.forEach((l,u)=>{const g=l.match(s);if(!g)return;const p=(g[1]||r[u+1]||"").trim();p&&p.length<=120&&!/^(?:rev(?:ision)?|scale|sheet|date|drawn|checked|drawing|dwg|title)\b/i.test(p)&&o.add(p)}),o.size===1)return[...o][0];if(o.size>1)return null}return null}function Ov(t){const r=t.normalize("NFKC").replace(/[<>:"/\\|?*\u0000-\u001f]/g,"_").replace(/\s+/g," ").replace(/[. ]+$/g,"").trim().slice(0,120).replace(/[. ]+$/g,"");return/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(r)?`_${r}`:r}function u2(t){for(const[r,s]of t.entries())if(s.drawingNumbersReviewed&&(s.pageDrawingNames?.length!==s.pageCount||s.pageDrawingNames.some(o=>typeof o!="string"||!Ov(o))))throw new Error(`PDF ${r+1}: enter and confirm a drawing number for every page. Generic output filenames are not allowed.`)}function p2(t){const r=[],s=/^(?:(?:drawing|dwg|drg)\.?\s*(?:number|no\.?|#|title|name)|title)\s*[:：-]?\s*$/i,o=l=>l.match(/\b(?:[A-Z]{1,6}\d{0,4}[-_/][A-Z0-9]+(?:[-_/][A-Z0-9]+)*|\d{3,}[-_/][A-Z0-9]+(?:[-_/][A-Z0-9]+)*)\b/i)?.[0]??null;for(const l of t){if(ap(l.text)){r.push(l.text);continue}if(!s.test(l.text.trim()))continue;const g=Math.max(l.height,1),p=(b,v)=>{if(b===l||!b.text.trim()||s.test(b.text.trim()))return!1;const f=b.x-(l.x+l.width),E=l.y-b.y;return v?Math.abs(b.y-l.y)<=g*.6&&f>=-g&&f<=g*10:E>g*.6&&E<=g*3&&Math.abs(b.x-l.x)<=g*3},m=t.filter(b=>p(b,!0)).sort((b,v)=>b.x-v.x);if(m.length){const b=`${l.text}
${m.map(C=>C.text).join(" ")}`,v=ap(b),f=v&&o(v),E=t.filter(C=>p(C,!1)&&!/\b(?:last\s+saved|date|revision|rev)\b/i.test(C.text)).map(C=>o(C.text)).some(C=>C&&f&&C.toUpperCase()!==f.toUpperCase());v&&!E&&r.push(b);continue}const y=t.filter(b=>p(b,!1));y.length===1&&r.push(`${l.text}
${y[0].text}`)}return ap(r.join(`
`))}function jv(t){const r=new Set(["project_title_block"]);return t.map((s,o)=>Array.from({length:s.pageCount},(l,u)=>{const g=`doc-${String(o+1).padStart(2,"0")}_page-${String(u+1).padStart(3,"0")}`;let p=Ov(s.pageDrawingNames?.[u]??"")||`drawing-batch_${g}`;/_working-\d+$/i.test(p)&&(p=`sheet_${p}`);let m=p,y=0;for(;r.has(m.toLowerCase());)m=`${p}_${g}${y?`_${y}`:""}`,y++;return r.add(m.toLowerCase()),`${m}.dwg`}))}const Xr="P2DWG-RUNNER-2026.12.09.04",f2=`autocad-runner-${Xr}-with-source-pdfs.zip`;function bi(t){return`"${t.replaceAll("\\","\\\\").replaceAll('"','\\"')}"`}function h2(t,r=!1,s="",o=[]){const l=jv(t),u=t.map((p,m)=>`("${String(p.documentNumber).padStart(2,"0")}" ${bi(p.sourceFile)} ${bi(p.sourceId)} ${bi(p.sourceName)} ${bi(p.sha256.toLowerCase())} ${p.pageCount} (${l[m].map(bi).join(" ")}))`).join(`
  `),g=o.map(p=>`("${String(p.documentNumber).padStart(2,"0")}" ${p.pageNumber} ${p.scaleFactor} "${p.method}" ${p.pageWidthMm} ${p.pageHeightMm} ${p.targetWidthMm} ${p.targetHeightMm})`).join(`
  `);return`; Single working drawing PDF batch runner.
; Each approved page is saved to a separate, never-overwritten DWG.
(vl-load-com)
(setq *p2dwg-project-title-block-enabled* ${r?"T":"nil"})
(setq *p2dwg-batch-run-id* "${s}")
(setq *p2dwg-runner-build-version* "${Xr}")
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
    (p2dwg-raise "PDF manifest verification failed: a packaged source PDF is missing, the manifest is invalid, or the verifier could not write the actual-hash list. No AutoCAD jobs were started."))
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

(defun p2dwg-read-verified-source-hashes (path / handle line parts hashes valid)
  (setq handle (open path "r") hashes nil valid T)
  (if handle
    (progn
      (while (setq line (read-line handle))
        (setq parts (p2dwg-split-pipe line))
        (if (and (= (length parts) 2)
                 (= (strlen (cadr parts)) 64)
                 (= (substr (strcase (car parts)) 1 7) "SOURCE_"))
          (setq hashes (cons (cons (strcase (car parts)) (strcase (cadr parts))) hashes))
          (setq valid nil)))
      (close handle)
      (if valid (reverse hashes) nil))
    nil)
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
                         sourceFile sourceId sourceName sourceHash jobId actualHash
                         verifiedHashes hashOverrides verifiedSpecs)
  (if (and (boundp '*p2dwg-controller-active*) *p2dwg-controller-active*)
    (p2dwg-raise "A batch is already running in this working drawing."))
  (p2dwg-assert-blank)
  (setq directory (vl-filename-directory firstPdf))
  (if (not (findfile (strcat directory "/RUN_BATCH.lsp")))
    (p2dwg-raise "RUN_BATCH.lsp must remain in the extracted folder with the source PDFs."))
  (p2dwg-verify-batch-package directory (length documentSpecs) *p2dwg-runner-build-version*)
  (setq verifiedHashes
    (p2dwg-read-verified-source-hashes
      (strcat directory "/VERIFIED_SOURCE_HASHES.txt")))
  (if (/= (length verifiedHashes) (length documentSpecs))
    (p2dwg-raise "The PDF verifier did not return one valid SHA-256 for each packaged source. No AutoCAD jobs were started."))
  (setq hashOverrides nil verifiedSpecs nil)
  (foreach spec documentSpecs
    (setq sourceFile (nth 1 spec)
          actualHash (cdr (assoc (strcase sourceFile) verifiedHashes)))
    (if (or (null actualHash) (/= (strlen actualHash) 64))
      (p2dwg-raise (strcat "The verifier did not return a valid SHA-256 for " sourceFile ". No AutoCAD jobs were started.")))
    (if (/= (strcase (nth 4 spec)) actualHash)
      (setq hashOverrides
        (cons (list sourceFile (strcase (nth 4 spec)) actualHash) hashOverrides)))
    (setq verifiedSpecs
      (cons (list (nth 0 spec) sourceFile (nth 2 spec) (nth 3 spec)
                  actualHash (nth 5 spec) (nth 6 spec))
        verifiedSpecs)))
  (setq documentSpecs (reverse verifiedSpecs))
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
       (foreach entry (reverse hashOverrides)
         (p2dwg-log logPath
           (strcat "SHA256_OVERRIDE|sourceFile=" (nth 0 entry)
             "|expected=" (nth 1 entry) "|actual=" (nth 2 entry)
             "|policy=USE_ACTUAL_PACKAGED_PDF")))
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
`}const g2=[{field:"sourceFile",xdataIndex:1,global:"*p2dwg-source-alias*"},{field:"pageNumber",xdataIndex:2,global:"*p2dwg-source-page*"},{field:"jobId",xdataIndex:3,global:"*p2dwg-job-id*"},{field:"sourceId",xdataIndex:4,global:"*p2dwg-source-id*"},{field:"sourceSha256",xdataIndex:5,global:"*p2dwg-source-hash*"},{field:"sourceName",xdataIndex:6,global:"*p2dwg-source-name*"}];function m2(t,r,s=!1){const o=String(t).padStart(2,"0"),l=`p2dwg${o}`,u=g2.map(({xdataIndex:g,global:p})=>`(= (cdr (nth ${g} app-data)) ${p})`).join(`
    `);return`
(defun ${l}-job-entity-matches (entity / data record app-data)
  (setq data (entget entity '("PIDPAGE")))
  (setq record (assoc -3 data))
  (setq app-data (if record (car (cdr record)) nil))
  (and app-data
    (= (car app-data) "PIDPAGE")
    ${u})
)

(defun ${l}-verify-job-entities (selection / index entity checked valid)
  (setq index 0 checked 0 valid T)
  (while (and selection (< index (sslength selection)) valid)
    (setq entity (ssname selection index))
    (if (entget entity)
      (progn
        (setq checked (1+ checked))
        (if (not (${l}-job-entity-matches entity))
          (setq valid nil))))
    (setq index (1+ index)))
  (and valid (> checked 0))
)

(defun ${l}-run-pdfimport (pdfPath page / cmdResult)
  ; Use synchronous command-s (or vl-cmdf) inside vl-catch-all-apply: legacy
  ; (command ...) calls can unwind vl-catch-all-apply with nil after PDFIMPORT.
  (setq cmdResult
    (if (boundp 'command-s)
      (vl-catch-all-apply 'command-s
        (list "_.-PDFIMPORT" "_File" pdfPath (itoa page) '(0.0 0.0 0.0) 1.0 0.0))
      (vl-catch-all-apply 'vl-cmdf
        (list "_.-PDFIMPORT" "_File" pdfPath (itoa page) '(0.0 0.0 0.0) 1.0 0.0))))
  (if (vl-catch-all-error-p cmdResult)
    (p2dwg-raise
      (strcat "PDFIMPORT command failed: " (vl-catch-all-error-message cmdResult))))
  (if (wcmatch (strcase (getvar "CMDNAMES")) "*PDFIMPORT*")
    (p2dwg-raise "PDFIMPORT did not finish after rotation. No page was saved."))
  T
)

(defun ${l}-run-page (pdfPath page outputPath scaleFactor scaleMode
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
  ${s?`(${l}-batch-log "CONVERSION_MODE|BASIC_PDF|LEGENDS_SETUP_SKIPPED|BLOCK_REPLACEMENT_DISABLED")`:`(setq *p2dwg-stage* "APPROVED_STANDARDS")
  (${l}-apply-approved-cad-standards)
  (${l}-batch-log (strcat "MAPPING_PREFLIGHT|BLOCKS="
    (itoa (length *p2dwg-approved-symbols*)) "|TEXT_STYLES="
    (itoa (length *p2dwg-approved-text-styles*))
    "|TEXT_STYLE_SOURCE=" *p2dwg-approved-text-style-source*))
  (if (null *p2dwg-approved-symbols*)
    (progn
      (initget "Yes No")
      (if (/= (getkword "\\nNo compatible approved blocks are available. This run can only retain RAW PDF geometry. Continue a raw-only test? [Yes/No] <No>: ") "Yes")
        (p2dwg-raise "No approved blocks for this discipline/project. Approve compatible Legends Library symbols before a mapped CAD test."))))`}
  (setq *p2dwg-stage* "PDFIMPORT_START")
  (${l}-batch-log
    (strcat "PDFIMPORT_START|jobId=" jobId "|sourceId=" sourceId
      "|sourceFile=" sourceFile "|sourceSha256=" (strcase sourceHash)
      "|page=" (itoa page)))
  (${l}-batch-log
    (strcat "PDFIMPORT_SOURCE|jobId=" jobId "|sourceId=" sourceId
      "|sourceFile=" sourceFile "|sourceName=" sourceName
      "|sourceSha256=" (strcase sourceHash) "|page=" (itoa page)))
  (${l}-batch-log (strcat "IMPORT_STARTED|SOURCE_${o}.pdf|" (itoa page)))
  (prompt (strcat "\\nImporting PDF page " (itoa page) " of ${r}..."))
  (setq beforeEntity (entlast))
  ; Import synchronously in native PDF-inch units, then uniformly scale the complete page.
  (setq *p2dwg-stage* "PDFIMPORT_EXECUTE")
  (${l}-run-pdfimport pdfPath page)
  (setvar "OSMODE" oldOsMode)
  (setq *p2dwg-stage* "PDFIMPORT_COLLECT_ENTITIES")
  (setq importedEntities (${l}-collect-imported-entities beforeEntity))
  (if (null importedEntities)
    (p2dwg-raise "PDFIMPORT produced no usable drawing entities. PDF underlays or raster-only pages are not accepted as editable CAD."))
  ${s?"; Basic mode retains imported layers, colours and text styles.":`(${l}-normalize-pdf-import-layers importedEntities)
  (${l}-standardize-imported-text importedEntities nil)`}
  (setq *p2dwg-stage* "PDFIMPORT_CALIBRATE")
  (${l}-calibrate-import importedEntities scaleFactor scaleMode
    pageWidthMm pageHeightMm targetWidthMm targetHeightMm)
  ${s?`(if (= (strcase *p2dwg-scale-status*) "APPLIED")
    (progn
      (setq *p2dwg-scale-status* "VERIFIED")
      (${l}-batch-log
        (strcat "SCALE_VERIFIED|" *p2dwg-source-alias* "|"
          (itoa *p2dwg-source-page*)
          "|METHOD=BASIC_FIXED_SHEET_TITLE_BLOCK_FIT|SHEET_PRIMARY=841x594"))))`:""}
  (${l}-batch-log (strcat "IMPORT_COMPLETED|SOURCE_${o}.pdf|"
    (itoa page) "|ENTITIES=" (itoa (sslength importedEntities))))
  (${l}-batch-log
    (strcat "PDFIMPORT_DONE|jobId=" jobId "|sourceId=" sourceId
      "|sourceFile=" sourceFile "|sourceSha256=" (strcase sourceHash)
      "|page=" (itoa page) "|entities=" (itoa (sslength importedEntities))))
  (${l}-record-mapping importedEntities "RAW" nil nil)
  (setq *p2dwg-stage* "SCALE_APPLIED")
  (vl-catch-all-apply 'vl-cmdf (list "_.ZOOM" "_Extents"))
  (setq *p2dwg-stage* "PRE_SAVE_REVIEW")
  (${l}-batch-log
    (strcat "CONFIDENTIALITY_REDACTION_DISABLED|jobId=" jobId
      "|SOURCE_DETAILS_RETAINED"))
  (prompt
    "\\nRunner will not delete source entities. Company/client details may remain; review before sharing.")
  ${s?`(setq *p2dwg-stage* "BASIC_LAYER_COLOURS")
  (${l}-batch-log
    (strcat "BASIC_LAYER_COLOUR_STANDARDS|COUNT="
      (itoa (length *p2dwg-approved-layers*))))
  (${l}-apply-approved-layer-colours importedEntities)
  (setq *p2dwg-stage* "BASIC_VALVE_MASKS")
  (${l}-batch-log
    (strcat "BASIC_VALVE_MASK_STANDARDS|COUNT="
      (itoa (length *p2dwg-basic-valve-masks*))))
  (${l}-mask-confirmed-basic-valves importedEntities)
  (setq reviewConfirmed nil)
  (${l}-batch-log "BASIC_PDF_GEOMETRY_RETAINED|COMPANY_MAPPING=NOT_APPLIED|LAYER_COLOURS=APPROVED_ONLY|VALVE_MASKS=CONFIRMED_ONLY|VISUAL_REVIEW=PENDING")`:`(setq *p2dwg-stage* "APPROVED_BLOCK_REVIEW")
       (${l}-review-approved-blocks importedEntities)
        ; iComputerLink is a client signal linetype, not the approved output style.
        ; Map its imported line/circle geometry to f_Inst so it inherits the
        ; approved continuous signal appearance while preserving coordinates.
        (setq *p2dwg-stage* "AUTO_SOFTWARE_SIGNAL_LAYER_MAPPING")
        (${l}-auto-map-software-signal-lines importedEntities)
        ; Exact EDE identity plus connected geometry also works when PDFIMPORT
        ; discarded every meaningful source layer/linetype name.
        (setq *p2dwg-stage* "AUTO_EDE_TOPOLOGY_ROUTE_MAPPING")
        (${l}-auto-map-ede-routes importedEntities)
        ; Main process piping is continuous linework, not a block. Map only
        ; recognized ProcessLine or exact PDF_f_Pipe_Pri source linework after
        ; scale and symbol review. Generic PDF layers are not pipe identity.
        (setq *p2dwg-stage* "AUTO_PRIMARY_PIPE_LAYER_MAPPING")
        (${l}-auto-map-primary-pipe-lines importedEntities)
        ; Pipe Run tagging is a separate optional operation, not a required
        ; per-page layer-number prompt in the PDF conversion batch.
       (setq pipeConfirmed T)
       ; Geometry matching inserts only unique high-confidence block overlays.
       ; Unmatched source remains visible and is saved as NEEDS_REVIEW; the
       ; batch queue continues so later pages are not lost to a review prompt.
       (setq *p2dwg-stage* "AUTO_SYMBOL_REVIEW")
        (${l}-batch-log
          (strcat "GEOMETRY_SCAN_DONE|jobId=" jobId "|sourceId=" sourceId
            "|sourceFile=" sourceFile "|page=" (itoa page)))
       (setq reviewConfirmed nil)
       (prompt
         "\\nAutomatic block placement finished. Unmatched or unlinked items remain visible for review; this page will be saved NEEDS_REVIEW and the queue will continue.")
        ; Apply Legends text style after geometry review; only loose TEXT/MTEXT
        ; receive the approved general text layer. Attributes keep their owner.
        (setq *p2dwg-stage* "SAVE_STANDARDIZE_TEXT")
       (setq allEditableText (ssget "_X" '((0 . "TEXT,MTEXT,ATTRIB"))))
        (${l}-standardize-imported-text allEditableText T)
        (setq *p2dwg-stage* "SAVE_FINALIZE_SOURCE_LAYERS")
       (${l}-finalize-source-layer-states)
        ; Layer Continuous alone is insufficient when an entity still carries
        ; an explicit PDF_IMPORT linetype. Verify effective appearance per page.
        (setq *p2dwg-stage* "SAVE_VERIFY_PRIMARY_PIPE_CONTINUOUS")
        (${l}-verify-primary-pipe-continuous importedEntities)`}
        (setq *p2dwg-stage* "SAVE_VERIFY_ENTITY_IDENTITY")
        ; Stamp after all text/layer entmod passes so those edits cannot strip
        ; the source/page XData used by the save identity guard.
        (${l}-stamp-page importedEntities)
        (${l}-batch-log
          (strcat "PAGE_IDENTITY_STAMPED|jobId=" jobId
            "|sourceId=" sourceId "|page=" (itoa page)
            "|entities=" (itoa (sslength importedEntities))))
       (setq identityResult
          (vl-catch-all-apply
            '(lambda () (${l}-verify-job-entities importedEntities))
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
        (${l}-batch-log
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
               (${l}-verify-job-entities importedEntities)))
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
                 (${l}-batch-log
                   (strcat "IDENTITY_ROLLBACK|jobId=" jobId "|OUTPUT_REMOVED"))
                 (${l}-batch-log
                   (strcat "IDENTITY_ROLLBACK_FAILED|jobId=" jobId
                     "|OUTPUT_RETAINED_AS_FAILED")))
             (${l}-batch-log
               (strcat "IDENTITY_ROLLBACK_FAILED|jobId=" jobId
                 "|RECOVERY=" recoveryPath)))
            (p2dwg-raise *p2dwg-failure-message*))))
        (setq *p2dwg-stage* "SAVEAS_CONFIRMATION")
        (setq saveConfirmationLine
          (strcat "SAVEAS_CONFIRMED|jobId=" jobId "|sourceId=" sourceId
            "|sourceFile=" sourceFile "|sourceSha256=" (strcase sourceHash)
            "|page=" (itoa page) "|outputDwg="
            (strcat (vl-filename-base outputPath) ".dwg")))
        (${l}-batch-log saveConfirmationLine)
        (p2dwg-add-save-confirmation saveConfirmationLine)
         (${l}-batch-log
           (strcat "DWG_REOPEN_VERIFICATION_PENDING|jobId=" jobId
             "|sourceId=" sourceId "|page=" (itoa page)
             "|outputDwg=" (strcat (vl-filename-base outputPath) ".dwg")
             "|reason=Windows_AutoCAD_reopen_check_not_run"))
       (${l}-batch-log
         (strcat "SAVED|jobId=" jobId "|sourceId=" sourceId
           "|sourceFile=" sourceFile "|sourceName=" sourceName
           "|sourceSha256=" (strcase sourceHash)
           "|SOURCE_${o}.pdf|" (itoa page) "|" outputPath
           "|SCALE=" *p2dwg-scale-status* "|"
           (rtos *p2dwg-effective-scale* 2 8)
           "|REVIEW=" (if reviewConfirmed "PASS" "NEEDS_REVIEW")))
        (setq finalPageResult (if reviewConfirmed T "NEEDS_REVIEW"))
        (setq *p2dwg-stage* "SAVEAS_RETURN")
       (prompt (strcat "\\nSaved native DWG: " outputPath))
        finalPageResult
)

(defun c:PDF2DWG${o} (/ pdfPath runnerPath result)
  (setq pdfPath (getfiled "Select SOURCE_${o}.pdf from the extracted runner folder" "" "pdf" 0))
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
(princ "\\nLoaded PDF2DWG${o} (single working drawing page worker).")
(princ)
`}function y2(t){return`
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
`}const Mp="f_Pipe_Pri",qv=240,b2="f_Inst",v2=115;function E2(t){return[]}function w2(t,r=[]){return`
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
  (setq target-layer "${b2}")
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
        "|COLOR=${v2}|SOURCE_LINETYPE=iComputerLink"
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
  (setq target-layer "${Mp}")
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
      (strcat "PRIMARY_PIPE_MAPPING|STATUS=CONFIRMED|LAYER=" target-layer "|COLOR=${qv}"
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
  (setq target "${Mp}" spec nil mapped 0 unresolved 0 index 0)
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
${y2(t)}
`}const tb=25.4/72,x2=1e-6,S2=1e3,An={width:841,height:594};function T2(t,r){if(!Number.isFinite(t.width)||!Number.isFinite(t.height)||t.width<1||t.height<1||t.width>1e5||t.height>1e5)return null;const s=t.width*tb,o=t.height*tb,l=An.width/(t.width/72),u=An.height/(t.height/72),g=Math.min(l,u);return!Number.isFinite(g)||g<x2||g>S2?null:{scaleFactor:g,method:"FIXED_SHEET_SIZE",pageWidthMm:s,pageHeightMm:o,targetWidthMm:An.width,targetHeightMm:An.height}}function A2(t,r){const s=(b,v=0,f=0)=>({valid:!1,reason:b,outputWidthMm:v,outputHeightMm:f});if(!Number.isFinite(r.scaleFactor)||r.scaleFactor<=0)return s("INVALID_SCALE_FACTOR");const o=t.width/72*r.scaleFactor,l=t.height/72*r.scaleFactor;if(!Number.isFinite(o)||!Number.isFinite(l)||o<=0||l<=0)return s("INVALID_SCALED_PAGE_EXTENTS",o,l);const u=An.width,g=An.height,p=.005;if(o>u*(1+p)||l>g*(1+p))return s("SCALED_PAGE_EXCEEDS_FIXED_SHEET",o,l);const m=Math.abs(o-u)/u<=p,y=Math.abs(l-g)/g<=p;return!m&&!y?s("SCALED_PAGE_DOES_NOT_REACH_SHEET_EDGE",o,l):r.targetWidthMm!==u||r.targetHeightMm!==g?s("PLAN_TARGET_DOES_NOT_MATCH_FIXED_SHEET",o,l):{valid:!0,reason:"FIXED_SHEET_FIT_VERIFIED",outputWidthMm:o,outputHeightMm:l}}const D2=["RAW","CANDIDATE","MATCHED","CONFIRMED","UNMATCHED","NEEDS_REVIEW"];function N2(t){return`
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

(defun ${t}-rank-auto-symbols-against (records bounds source-cloud symbols require-layer /
                                            symbol block-cloud classes residual score aspect
                                            ranked symbol-classes block-aspect class-score)
  (setq ranked nil classes (${t}-candidate-classes records))
  (foreach symbol symbols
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
             (or (not require-layer) (tblsearch "LAYER" (nth 3 symbol))))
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

(defun ${t}-rank-auto-symbols (records bounds source-cloud)
  (${t}-rank-auto-symbols-against records bounds source-cloud *p2dwg-approved-symbols* T)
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
                                        mask-boundary wipeout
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
              output-layer (nth 3 symbol)
              mask-boundary (nth 4 symbol)
              wipeout nil)
        (if (and (findfile block-path) (> (sslength source-selection) 0))
          (setq block-reference
            (${t}-insert-approved-block document block-path center bounds rotation
              output-layer (cadr symbol) (nth 5 symbol) (nth 6 symbol)))
          (setq block-reference nil))
        (if (and block-reference mask-boundary)
          (progn
            (setq wipeout
              (${t}-make-valve-wipeout mask-boundary block-reference output-layer))
            (if wipeout
              (progn
                (${t}-tag-page-entity wipeout)
                (${t}-tag-review-entity wipeout
                  "VALVE_BODY_WIPEOUT" item (car symbol) (cadr symbol)))
              (progn
                (vl-catch-all-apply 'vla-Delete
                  (list (vlax-ename->vla-object block-reference)))
                (setq block-reference nil)))))
        (if block-reference
          (progn
            ; This is a provisional overlay. Source remains visible until EDE
            ; identity and text/attribute associations are independently checked.
            (setq result
              (vl-catch-all-apply
                'vl-cmdf (list "_.DRAWORDER" block-reference "" "_F")))
            (if (vl-catch-all-error-p result)
              (progn
                (if (and wipeout (entget wipeout)) (entdel wipeout))
                (setq wipeout nil)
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
              (if (and wipeout (entget wipeout)) (entdel wipeout))
              (setq wipeout nil)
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
                "|VALVE_MASK=" (if wipeout "APPLIED" "NONE")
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
                (if log-handle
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
      )
      candidate-index
    )
  )
)

(defun ${t}-local-valve-point (point center rotation / dx dy cosine sine)
  (setq dx (- (car point) (car center))
        dy (- (cadr point) (cadr center))
        cosine (cos rotation)
        sine (sin rotation))
  (list
    (+ (* dx cosine) (* dy sine))
    (+ (* -1.0 dx sine) (* dy cosine)))
)

(defun ${t}-valve-axis-line-record-p
       (record center rotation mask-boundary scale / entity-type properties closed points
               point min-x min-y max-x max-y body-width body-height body-center-x body-center-y
               index first second local-first local-second delta-x delta-y midpoint-x midpoint-y
               horizontal-tolerance vertical-tolerance found)
  (setq entity-type (nth 2 record)
        properties (nth 4 record)
        closed (and (assoc 70 properties)
                    (= 1 (logand 1 (cdr (assoc 70 properties)))))
        found nil)
  (if (and (member entity-type '("LINE" "LWPOLYLINE" "POLYLINE"))
           (not closed)
           (setq points (${t}-record-cloud-points record)))
    (progn
      (setq min-x nil min-y nil max-x nil max-y nil)
      (foreach point mask-boundary
        (setq min-x (if min-x (min min-x (car point)) (car point))
              min-y (if min-y (min min-y (cadr point)) (cadr point))
              max-x (if max-x (max max-x (car point)) (car point))
              max-y (if max-y (max max-y (cadr point)) (cadr point))))
      (setq body-width (* scale (- max-x min-x))
            body-height (* scale (- max-y min-y))
            body-center-x (* scale (/ (+ min-x max-x) 2.0))
            body-center-y (* scale (/ (+ min-y max-y) 2.0))
            horizontal-tolerance (max (* body-height 0.04) (* scale 0.01))
            vertical-tolerance (max (* body-width 0.04) (* scale 0.01))
            index 0)
      (while (and (< index (1- (length points))) (not found))
        (setq first (${t}-local-valve-point (nth index points) center rotation)
              second (${t}-local-valve-point (nth (1+ index) points) center rotation)
              delta-x (abs (- (car second) (car first)))
              delta-y (abs (- (cadr second) (cadr first)))
              midpoint-x (/ (+ (car first) (car second)) 2.0)
              midpoint-y (/ (+ (cadr first) (cadr second)) 2.0))
        (if (and (> body-width 0.000001) (> body-height 0.000001))
          (if (>= body-width body-height)
            (if (and
                  (>= delta-x (* body-width 0.65))
                  (<= delta-y horizontal-tolerance)
                  (<= (abs (- midpoint-y body-center-y)) (* body-height 0.12))
                  (<= (abs (- midpoint-x body-center-x)) (* body-width 0.20)))
              (setq found T))
            (if (and
                  (>= delta-y (* body-height 0.65))
                  (<= delta-x vertical-tolerance)
                  (<= (abs (- midpoint-x body-center-x)) (* body-width 0.12))
                  (<= (abs (- midpoint-y body-center-y)) (* body-height 0.20)))
              (setq found T)))
        (setq index (1+ index)))
    )))
  found)

(defun ${t}-basic-valve-foreground-selection
       (records imported center rotation mask-boundary scale / foreground pipe-count record entity)
  (setq foreground (ssadd) pipe-count 0)
  (foreach record records
    (setq entity (nth 0 record))
    (if (and entity (ssmemb entity imported))
      (if (${t}-valve-axis-line-record-p record center rotation mask-boundary scale)
        (setq pipe-count (1+ pipe-count))
        (ssadd entity foreground))))
  (list foreground pipe-count)
)

(defun ${t}-mask-confirmed-basic-valves
       (imported / index entity data handle entity-type bounds properties descriptor
                   geometry-records page-bounds candidates candidate candidate-id records
                   source-cloud source-selection handles ranked best second
                   score-gap symbol rotation center cand-span mask-norm mask-layer wipeout
                   foreground-result foreground-selection foreground-count pipe-count
                   axis-count-total order-result masked-count skipped-count used-handles)
  (setq masked-count 0 skipped-count 0 axis-count-total 0 used-handles nil)
  (if (and imported *p2dwg-basic-valve-masks*)
    (progn
      (setq index 0 geometry-records nil page-bounds (${t}-selection-bounds imported))
      (while (< index (sslength imported))
        (setq entity (ssname imported index)
              data (entget entity)
              handle (if data (cdr (assoc 5 data)) nil)
              entity-type (if data (cdr (assoc 0 data)) nil))
        (if (and handle entity-type (${t}-supported-geometry-type-p entity-type))
          (progn
            (setq bounds (${t}-selection-bounds (ssadd entity)))
            (if bounds
              (progn
                (setq properties (${t}-geometry-properties data)
                      descriptor (${t}-normalized-geometry entity data bounds)
                      geometry-records
                        (cons (list entity handle entity-type bounds properties descriptor) geometry-records))))))
        (setq index (1+ index)))
      (setq *p2dwg-auto-candidates* nil)
      (${t}-candidate-groups (reverse geometry-records) page-bounds nil)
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
              (setq handles (cons (nth 1 record) handles)))))
        (setq ranked
          (if (and source-cloud bounds (> (sslength source-selection) 0)
                   (not (${t}-handle-overlap-p records used-handles)))
            (${t}-rank-auto-symbols-against records bounds source-cloud *p2dwg-basic-valve-masks* nil)
            nil))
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
                  cand-span (${t}-geometry-span bounds)
                  mask-norm (nth 4 symbol)
               mask-layer "0"
               foreground-result
                 (${t}-basic-valve-foreground-selection
                   records imported center rotation mask-norm cand-span)
               foreground-selection (car foreground-result)
               foreground-count (sslength foreground-selection)
               pipe-count (cadr foreground-result)
               axis-count-total (+ axis-count-total pipe-count)
               wipeout nil)
         (if (and mask-norm (> cand-span 1e-6) (> foreground-count 0))
              (setq wipeout
                (${t}-make-valve-wipeout-from-transform
                  mask-norm center cand-span cand-span rotation mask-layer)))
            (if wipeout
              (progn
                (${t}-tag-page-entity wipeout)
                (${t}-tag-review-entity wipeout
                  "BASIC_VALVE_BODY_WIPEOUT" candidate-id (car symbol) (cadr symbol))
                (setq order-result
               (vl-catch-all-apply 'vl-cmdf
                 (list "_.DRAWORDER" foreground-selection "" "_F")))
                (if (vl-catch-all-error-p order-result)
                  (progn
                    (if (entget wipeout) (entdel wipeout))
                    (setq skipped-count (1+ skipped-count)))
                  (progn
                    (setq used-handles (append used-handles (reverse handles))
                       masked-count (1+ masked-count))
                 (${t}-batch-log
                   (strcat "BASIC_VALVE_MASK|candidate=" candidate-id
                     "|BODY_ENTITIES_FRONT=" (itoa foreground-count)
                     "|AXIS_LINE_ENTITIES_LEFT_BEHIND=" (itoa pipe-count)
                     "|MASK=APPLIED"))))
              (setq skipped-count (1+ skipped-count))))
          (setq skipped-count (1+ skipped-count)))))))
  (${t}-batch-log
    (strcat "BASIC_VALVE_MASKS_APPLIED|CONFIRMED=" (itoa masked-count)
      "|SKIPPED=" (itoa skipped-count)
      "|AXIS_LINE_ENTITIES_LEFT_BEHIND=" (itoa axis-count-total)
      "|WIPEOUTFRAME=0|GEOMETRY=UNCHANGED"))
  masked-count)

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
`}function C2(t){return`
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
`}function R2(t){return`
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
`}function _2(t){return`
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
`}function I2(t){return`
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
`}function L2(t){return`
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

(defun ${t}-strip-pdf-layer-prefix (name / normalized index)
  (setq normalized (if name (strcase name) "")
        index 4)
  (if (and (>= (strlen normalized) 5)
           (= (substr normalized 1 3) "PDF")
           (/= (substr normalized 1 9) "PDF_DONE_"))
    (progn
      (while (and (<= index (strlen normalized))
                  (wcmatch (substr normalized index 1) "#"))
        (setq index (1+ index)))
      (if (and (< index (strlen normalized))
               (= (substr normalized index 1) "_"))
        (substr name (1+ index))
        nil))
    nil))

(defun ${t}-lookup-approved-layer-color (target-name / entry found)
  (setq found nil)
  (foreach entry *p2dwg-approved-layers*
    (if (and (null found) (= (strcase target-name) (strcase (car entry))))
      (setq found (cadr entry))))
  found)

(defun ${t}-approved-layer-color-for (layer-name / suffix upper found)
  (setq found nil)
  (if (and layer-name
           (/= (strcase layer-name) "0")
           (not (wcmatch layer-name "*|*")))
    (progn
      (setq found (${t}-lookup-approved-layer-color layer-name))
      (if (null found)
        (progn
          (setq suffix (${t}-strip-pdf-layer-prefix layer-name))
          (if suffix
            (progn
              (setq found (${t}-lookup-approved-layer-color suffix))
              (if (null found)
                (progn
                  (setq upper (strcase suffix))
                  (cond
                    ((wcmatch upper "*BORDER*,*TITLE*,*GRID*,*CUTLINE*,*REVISION*,*REV")
                      nil)
                    ((or (= upper "EQUIPMENT") (= upper "EQUIP"))
                      (setq found (${t}-lookup-approved-layer-color "f_Equip")))
                    ((or (= upper "INSTRUMENT") (= upper "INSTRUMENT OPC") (= upper "INST")
                         (= upper "CAPILLARY"))
                      (setq found (${t}-lookup-approved-layer-color "f_Inst")))
                    ((or (= upper "PIPE_INLINE") (= upper "INLINE"))
                      (setq found (${t}-lookup-approved-layer-color "f_Pipe_Inline")))
                    ((or (= upper "TEXT") (= upper "GEN_TEXT") (= upper "GENTEXT")
                         (= upper "NOTES") (= upper "LABELS"))
                      (setq found (${t}-lookup-approved-layer-color "f_gen_Text")))
                    ((or (wcmatch upper "*UTILITY*") (wcmatch upper "*UTYLITY*"))
                      (setq found (or (${t}-lookup-approved-layer-color "f_Pipe_Sec")
                                      (${t}-lookup-approved-layer-color "f_Pipe_Util"))))
                    ((or (= upper "ELECTRICITY") (= upper "ELEC"))
                      (setq found (or (${t}-lookup-approved-layer-color "f_Elec")
                                      (${t}-lookup-approved-layer-color "f_Inst"))))
                    ((or (= upper "PIPING") (= upper "PIPING OPC") (= upper "LINES"))
                      (setq found (${t}-lookup-approved-layer-color "f_Pipe_Pri"))))))))))
      (if (and (null found) (${t}-primary-process-pipe-source-layer-p layer-name))
        (setq found (${t}-lookup-approved-layer-color "f_Pipe_Pri")))))
  found)

(defun ${t}-set-approved-layer-colour (layer color / layer-entity layer-data existing-color signed-color updated verified)
  (setq layer-entity (tblobjname "LAYER" layer))
  (if layer-entity
    (progn
      (setq layer-data (entget layer-entity)
            existing-color (if (assoc 62 layer-data) (cdr (assoc 62 layer-data)) 7)
            signed-color (if (< existing-color 0) (- color) color)
            updated (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) layer-data)
            updated (${t}-put-group 62 signed-color updated))
      (and
        (entmod updated)
        (setq verified (entget layer-entity))
        (= (cdr (assoc 62 verified)) signed-color)
        (not (assoc 420 verified))
        (not (assoc 430 verified))))
    nil)
)

(defun ${t}-set-entity-by-layer-colour (entity data / updated verified)
  (setq updated (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data)
        updated (${t}-put-group 62 256 updated))
  (and
    (entmod updated)
    (progn
      (entupd entity)
      (setq verified (entget entity)))
    (= (cdr (assoc 62 verified)) 256)
    (not (assoc 420 verified))
    (not (assoc 430 verified)))
)

(defun ${t}-apply-approved-layer-colours
       (selection / index entity data layer color updated-layers checked-layers
                     layer-count entity-count unmatched-count failure-count)
  (setq index 0 updated-layers nil checked-layers nil layer-count 0
        entity-count 0 unmatched-count 0 failure-count 0)
  (if (and selection *p2dwg-approved-layers*)
    (progn
      (while (< index (sslength selection))
        (setq entity (ssname selection index)
              data (entget entity)
              layer (if (assoc 8 data) (cdr (assoc 8 data)) nil)
              color (if layer (${t}-approved-layer-color-for layer) nil))
        (if color
          (progn
            (if (not (member (strcase layer) checked-layers))
              (progn
                (setq checked-layers (cons (strcase layer) checked-layers))
                (if (${t}-set-approved-layer-colour layer color)
                  (setq layer-count (1+ layer-count)
                        updated-layers (cons (strcase layer) updated-layers))
                  (setq failure-count (1+ failure-count)))))
            (if (member (strcase layer) updated-layers)
              (if (${t}-set-entity-by-layer-colour entity data)
                (setq entity-count (1+ entity-count))
                (setq failure-count (1+ failure-count)))))
          (setq unmatched-count (1+ unmatched-count)))
        (setq index (1+ index)))))
  (${t}-batch-log
    (strcat "APPROVED_LAYER_COLOURS_APPLIED|LAYERS=" (itoa layer-count)
      "|ENTITIES_BYLAYER=" (itoa entity-count)
      "|UNMATCHED_RETAINED=" (itoa unmatched-count)
      "|VERIFY_FAILED=" (itoa failure-count)
      "|TRACING_SETUP=SKIPPED"))
  (if (> failure-count 0)
    (p2dwg-raise
      "Approved PDF layer colours could not be verified. This page was not saved."))
  entity-count)
`}const lf=["EP","EW","HW","TI","TM","TW"];function cf(t){return!t.projectId&&t.category==="linetype"&&lf.some(r=>r===t.name.trim().toUpperCase())}function P2(t){return["PROJECT_TITLE_BLOCK_SCOPE_V1",`workspaceType=${t.workspaceType}`,`projectId=${t.groupId}`,`titleBlockId=${t.titleBlockId}`,`titleBlockPath=${t.titleBlockPath}`,`xrefName=${t.xrefName}`,`expectedSizeMm=${An.width}x${An.height}`,`version=${t.version}`,""].join(`
`)}function ur(t,r){return t.match(new RegExp(`(?:^|;)${r}=([^;]*)`,"i"))?.[1]?.trim()??null}function k2(t){const r=t.flatMap(o=>{if(o.category!=="textStyle")return[];const g=(ur(o.detail,"font")?.split(/[\\/]/).pop()?.replace(/\.(ttf|shx|otf)$/i,"")??"").replace(/[\s_-]/g,"").toUpperCase(),p=ur(o.detail,"height"),m=ur(o.detail,"width"),y=ur(o.detail,"oblique");if(!["ARIALN","ARIALNARROW"].includes(g)||p===null||m===null||y===null||Number(p)!==0)return[];const b=Number(m),v=Number(y);return!Number.isFinite(b)||b<=0||!Number.isFinite(v)?[]:[{name:o.name.trim(),signature:`${g}|${b}|${v}|${ur(o.detail,"bigfont")??""}`}]});if(r.length===0)return null;if(new Set(r.map(o=>o.signature)).size>1)throw new Error("Legends Library has conflicting variable-height Arial Narrow text styles. Keep one approved general style or resolve the conflicting standards before downloading the runner.");return r.map(o=>o.name).sort((o,l)=>o.localeCompare(l))[0]}function O2(t){return t.filter(r=>{if(r.category!=="textStyle")return!1;const s=ur(r.detail,"font")??"",o=ur(r.detail,"bigfont")??"";return/\.shx$/i.test(s)||/\.shx$/i.test(o)})}function j2(t){for(const r of t)if(r.category==="textStyle"){if(!ur(r.detail,"font"))throw new Error(`Approved text style "${r.name}" has no font.`);for(const s of["height","width","oblique"]){const o=ur(r.detail,s);if(o===null)continue;const l=Number(o);if(!Number.isFinite(l)||s==="height"&&l<0||s==="width"&&l<=0)throw new Error(`Approved text style "${r.name}" has an invalid ${s}.`)}}}const nc={name:"P2DWG_ARIAL_NARROW_GLOBAL",category:"textStyle",detail:"font=arialn.ttf;height=0;width=1;oblique=0;bigfont=",discipline:"Shared"};function q2(t,r=!1){const s=k2(t),o=O2(t),l=[...t,...o.filter(u=>!t.some(g=>g.category==="textStyle"&&g.name.toUpperCase()===u.name.toUpperCase()))];if(s)return{standards:l,styleName:s,source:"LEGENDS_LIBRARY"};if(r)throw new Error("LEGENDS_LIBRARY_INCOMPLETE: the active Legends Library has no reviewed variable-height Arial Narrow style. The runner will not replace its text standards with a generic style.");if(t.some(u=>u.category==="textStyle"&&u.name.trim().toUpperCase()===nc.name.toUpperCase()))throw new Error(`Legends Library text style "${nc.name}" conflicts with the fixed Arial Narrow default.`);return{standards:[...l,nc],styleName:nc.name,source:"GLOBAL_USER_APPROVED_DEFAULT"}}function M2(t){const r=t.flatMap(l=>{if(l.category!=="layer")return[];const u=l.name.trim(),g=u.toUpperCase();if(!u||g==="0"||/^(PDF|P2DWG)|TITLE|LOGO|BORDER|FRAME/.test(g))return[];const p=g.replace(/[^A-Z0-9]/g,""),m=p==="FGENTEXT"?100:p==="GENTEXT"?90:/TEXT|ANNOT|NOTE/.test(g)?50:0;return m?[{name:u,priority:m}]:[]});if(r.length===0)return null;const s=Math.max(...r.map(l=>l.priority)),o=r.filter(l=>l.priority===s);if(o.length>1)throw new Error(`Legends Library has multiple equally suitable general text layers: ${o.map(l=>l.name).join(", ")}. Resolve the default text layer before downloading the runner.`);return o[0].name}function $2(t,r,s,o,l=[],u=[],g=[],p=!1,m=!1,y=[]){const b=String(t).padStart(2,"0"),v=`PDF2DWG${b}`,f=`p2dwg${b}`,E=D2.map(Be).join(" ");j2(o);const C=m?{standards:[],styleName:"Standard",source:"PDF_ORIGINAL"}:q2(o,p),T=C.standards,S=M2(o),A=s.map(F=>`(${Be(F.fallbackCategory.toLowerCase())} ${Be(F.blockName)} ${Be(F.sourcePath)} ${Be(F.targetLayer)} ${F.wipeoutBoundary?Cy(F.wipeoutBoundary):"nil"} ${Be(F.blockAssetId)} (${(F.requiredShapeFonts??[]).map(Be).join(" ")}) ${F.autoPlacementSignature?`(${F.autoPlacementSignature.points.map(ce=>`(${ms(ce[0])} ${ms(ce[1])})`).join(" ")})`:"nil"} ${F.autoPlacementSignature?`(("PATH" . ${F.autoPlacementSignature.primitiveClasses.PATH}) ("CURVE" . ${F.autoPlacementSignature.primitiveClasses.CURVE}))`:"nil"} ${F.autoPlacementSignature?ms(F.autoPlacementSignature.aspectRatio):"nil"})`).join(`
    `),I=y.map(F=>`(${Be(F.fallbackCategory.toLowerCase())} ${Be(F.blockName)} ${Be(F.sourcePath)} ${Be(F.targetLayer)} ${Cy(F.normalizedMaskBoundary)} ${Be(F.blockAssetId)} () ${F.autoPlacementSignature?`(${F.autoPlacementSignature.points.map(ce=>`(${ms(ce[0])} ${ms(ce[1])})`).join(" ")})`:"nil"} ${F.autoPlacementSignature?`(("PATH" . ${F.autoPlacementSignature.primitiveClasses.PATH}) ("CURVE" . ${F.autoPlacementSignature.primitiveClasses.CURVE}))`:"nil"} ${F.autoPlacementSignature?ms(F.autoPlacementSignature.aspectRatio):"nil"})`).join(`
    `),L=o.filter(F=>F.category==="layer").map(F=>{const ce=F.detail.match(/(?:^|;)color=(\d+)/i)?.[1],ve=F.detail.match(/(?:^|;)lineweight=(-?\d+)/i)?.[1],se=F.detail.match(/(?:^|;)linetype=([^;]+)/i)?.[1]?.trim();if(!ce||!ve||!se)throw new Error(`Approved layer "${F.name}" is missing its Legends color, lineweight, or linetype. Re-extract the layer instead of substituting defaults.`);const k=Number(ce),G=Number(ve),ue=[-3,-2,-1].includes(G)||Number.isInteger(G)&&G>=0&&G<=211;if(!Number.isInteger(k)||k<1||k>255||!ue)throw new Error(`Approved layer "${F.name}" has invalid color or lineweight values.`);return`(${Be(F.name)} ${k} ${G} ${Be(se)})`}).join(`
    `);o.filter(F=>F.category==="layer").map(F=>F.name.trim()).filter(Boolean);const N=E2(),x=T.filter(F=>F.category==="textStyle").map(F=>{const ce=(k,G)=>F.detail.match(new RegExp(`(?:^|;)${k}=([^;]*)`,"i"))?.[1]??G,ve=(k,G)=>{const ue=Number(ce(k,String(G)));if(!Number.isFinite(ue)||k==="height"&&ue<0||k==="width"&&ue<=0)throw new Error(`Approved text style "${F.name}" has an invalid ${k}. Re-review the supplied CAD text format.`);return String(ue)},se=ce("font","").trim();if(!se)throw new Error(`Approved text style "${F.name}" has no font. Re-review it instead of substituting a default font.`);return`(${Be(F.name)} ${ve("height",0)} ${ve("width",1)} ${ve("oblique",0)} ${Be(se)} ${Be(ce("bigfont",""))})`}).join(`
    `),M=o.filter(F=>F.category==="linetype").filter(F=>!["CONTINUOUS","BYLAYER","BYBLOCK"].includes(F.name.trim().toUpperCase())).flatMap(F=>{const ce=Fv(F.name,F.detail);if(!ce)throw new Error(`Approved linetype "${F.name}" has an unsupported or incomplete definition. Re-extract it with the current extractor; the runner will not omit its marks or substitute Continuous.`);const ve=F.detail.match(/(?:^|;)description=([^;]*)/i)?.[1]?.trim()||F.name,se=ce.segments.map(k=>{const G=[String(k.length),String(k.flags)];return k.kind==="shape"?G.push(String(k.shapeNumber),Be(k.styleName),Be(k.shapeFile),String(k.scale),String(k.rotation),String(k.offsetX),String(k.offsetY)):k.kind==="text"&&G.push(Be(k.text),Be(k.styleName),Be(k.fontFile),String(k.scale),String(k.rotation),String(k.offsetX),String(k.offsetY)),`(${G.join(" ")})`}).join(" ");return[`(${Be(F.name)} ${Be(ve)} ${String(ce.patternLength)} (${se}))`]}).join(`
    `),R=o.filter(F=>F.category==="dimensionStyle").map(F=>{const ce=gT(F.name,F.detail),ve=k=>k.map(([G,ue])=>`(${G} . ${typeof ue=="string"?Be(ue):ms(ue)})`).join(" "),se=ce.resources.map(([k,G])=>[k,k===340?C.styleName:G]);return`(${Be(F.name)} (${ve(ce.properties)}) (${ve(se)}))`}).join(`
    `),P=l.map(F=>`(${Be(F.stableId.toUpperCase())} ${Be(F.itemTag.trim())} ${Be(F.type)} ${F.pageNumber} (${Hi.map(ce=>`(${Be(ce.toUpperCase())} . ${Be(ce==="itemTag"?F.itemTag.trim():F.fields?.[ce]??"")})`).join(" ")}))`).join(`
    `);K2(o);const B=`; Local AutoCAD runner. The matching source PDF is packaged separately.
; Copyright (c) 2026 gaurav.cbiindia.
; Run command ${v} in AutoCAD for Windows.
; Each imported entity is stamped with a generic source alias and source page.

(vl-load-com)
(setq *p2dwg-attribute-rules* '(${u.map(F=>`(${Be(F.attributeTag)} ${Be(F.edeField.toUpperCase())} ${Be(F.valueType)} ${Be(F.textZone)})`).join(" ")}))
(setq *p2dwg-conflicting-tags* '(${g.map(F=>Be(F.toUpperCase())).join(" ")}))
(if (not (boundp '*p2dwg-batch-mode*)) (setq *p2dwg-batch-mode* nil))
(setq *p2dwg-approved-symbols* '(
    ${A}
))
(setq *p2dwg-basic-valve-masks* '(
    ${I}
))
(setq *p2dwg-approved-layers* '(
    ${L}
))
(setq *p2dwg-approved-text-styles* '(
    ${x}
))
(setq *p2dwg-approved-text-style-name* ${Be(C.styleName)})
(setq *p2dwg-approved-text-style-source* ${Be(C.source)})
(setq *p2dwg-approved-text-layer-name* ${S?Be(S):"nil"})
(setq *p2dwg-approved-linetypes* '(
    ${M}
))
(setq *p2dwg-approved-dimension-styles* '(
    ${R}
))
(setq *p2dwg-ede-records* '(
    ${P}
))

(defun ${f}-pad-page (value / text)
  (setq text (itoa value))
  (while (< (strlen text) 3)
    (setq text (strcat "0" text))
  )
  text
)

(defun ${f}-find-text-font (fontFile / resolved windowsDir localFonts fontDirs directory candidate)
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

(defun ${f}-find-linetype-font (fontFile textBased / resolved)
  (setq resolved (${f}-find-text-font fontFile))
  ; Some standard AutoCAD SHX styles store only "txt"; try the conventional
  ; extension for text segments without changing the approved font name.
  (if (and textBased
           (null resolved)
           (null (vl-string-search "." fontFile)))
    (setq resolved (findfile (strcat fontFile ".shx")))
  )
  resolved
)

(defun ${f}-ensure-complex-style (styleName fontFile textBased / resolvedFont data updated styleEntity)
  (setq resolvedFont (${f}-find-linetype-font fontFile textBased))
  (if (not resolvedFont)
    (p2dwg-raise (strcat "Required complex linetype font " fontFile " was not found in AutoCAD's support paths. Install it, then rerun; its marks will not be omitted."))
  )
  (setq data (tblsearch "STYLE" styleName))
  (if data
    (progn
      (setq updated (${f}-put-group 3 resolvedFont data))
      (setq updated (${f}-put-group 4 "" updated))
      (setq updated (${f}-put-group 40 0.0 updated))
      (setq updated (${f}-put-group 41 1.0 updated))
      (setq updated (${f}-put-group 50 0.0 updated))
      (setq updated (${f}-put-group 71 0 updated))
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

(defun ${f}-ensure-layer (name color weight linetype)
  (if (or (= (strcase linetype) "BYLAYER") (= (strcase linetype) "BYBLOCK"))
    (setq linetype "CONTINUOUS")
  )
  (if (not (${f}-ensure-linetype linetype))
    (p2dwg-raise (strcat "Approved linetype " linetype " could not be loaded. Page canceled; no Continuous fallback was applied."))
  )
  (if (not (${f}-set-layer-standard name color weight linetype))
    (p2dwg-raise (strcat "Approved layer " name " could not be created or updated. Page canceled."))
  )
)

(defun ${f}-ensure-linetype (name / definition description segments total record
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
                    (${f}-ensure-complex-style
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

(defun ${f}-put-group (code value data / prior)
  (setq prior (assoc code data))
  (if prior (subst (cons code value) prior data) (append data (list (cons code value))))
)

(defun ${f}-set-layer-standard (name color weight linetype / layer-entity data updated verified)
  (setq layer-entity (tblobjname "LAYER" name))
  (if layer-entity
    (progn
      ; entmod needs the actual table-record entity data, not tblsearch's
      ; lookup result. The first page creates these layers; later pages update them.
      (setq data (entget layer-entity))
      (setq updated (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data))
      (setq updated (${f}-put-group 62 color updated))
      (setq updated (${f}-put-group 6 linetype updated))
      (setq updated (${f}-put-group 370 weight updated))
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

(defun ${f}-set-insert-layer (entity layer-name / data entity-type updated verified)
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
          (setq updated (${f}-put-group 8 layer-name updated))
          (setq updated (${f}-put-group 62 256 updated))
          (setq updated (${f}-put-group 6 "BYLAYER" updated))
          (setq updated (${f}-put-group 370 -1 updated))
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

(defun ${f}-set-layer-state (name visible locked / layer-entity data color flags updated)
  (setq layer-entity (tblobjname "LAYER" name))
  (if layer-entity
    (progn
      (setq data (entget layer-entity))
      (setq color (if (assoc 62 data) (abs (cdr (assoc 62 data))) 7))
      (if (= color 0) (setq color 7))
      (setq updated (${f}-put-group 62 (if visible color (- color)) data))
      (setq flags (if (assoc 70 data) (cdr (assoc 70 data)) 0))
      ; A source layer is never frozen by this workflow; it is only locked.
      (if (= 1 (logand flags 1)) (setq flags (1- flags)))
      (if locked
        (if (= 0 (logand flags 4)) (setq flags (+ flags 4)))
        (if (/= 0 (logand flags 4)) (setq flags (- flags 4)))
      )
      (setq updated (${f}-put-group 70 flags updated))
      (and (entmod updated) (tblsearch "LAYER" name))
    )
    nil
  )
)

(defun ${f}-source-layer-suffix (name)
  (cond
    ((= (strcase name) "PDF_EQUIP") "EQUIP")
    ((= (strcase name) "PDF_INST") "INST")
    ((= (strcase name) "PDF_PIPE_INLINE") "PIPE_INLINE")
    ((= (strcase name) "PDF_TEXT") "TEXT")
    (T nil)
  )
)

(defun ${f}-pdf-source-layer-p (name / normalized character index)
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

(defun ${f}-selection-source-layers (selection / index entity data name layers valid)
  (if selection
    (progn
      (setq index 0 layers nil valid T)
      (while (and valid (< index (sslength selection)))
        (setq entity (ssname selection index))
        (setq data (entget entity))
        (setq name (if (assoc 8 data) (cdr (assoc 8 data)) nil))
        (if (or
              (not (${f}-pdf-source-layer-p name))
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

(defun ${f}-auto-selection-source-layers (selection / index entity data name layers valid)
  (if selection
    (progn
      (setq index 0 layers nil valid T)
      (while (and valid (< index (sslength selection)))
        (setq entity (ssname selection index)
              data (entget entity)
              name (if (assoc 8 data) (strcase (cdr (assoc 8 data))) nil))
        (if (or (null name)
                (and (/= name "0") (not (${f}-pdf-source-layer-p name)))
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

(defun ${f}-category-for-source-layers (source-layers / category current suffix valid source-layer)
  (setq category nil valid T)
  (foreach source-layer source-layers
    (setq suffix (${f}-source-layer-suffix source-layer))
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

(defun ${f}-source-layer-for-category (category)
  (cond
    ((= (strcase category) "EQUIPMENT") "PDF_EQUIP")
    ((= (strcase category) "INSTRUMENT") "PDF_INST")
    ((= (strcase category) "INLINE COMPONENT") "PDF_PIPE_INLINE")
    (T nil)
  )
)

(defun ${f}-choose-source-category (/ answer)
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

(defun ${f}-snapshot-source-layer (entity snapshots / entry source-layer)
  (setq source-layer nil)
  (foreach entry snapshots
    (if (equal entity (car entry))
      (setq source-layer (nth 2 entry))
    )
  )
  source-layer
)

(defun ${f}-source-target-layer-compatible-p (source-layer target-layer / suffix accepted)
  (setq suffix (${f}-source-layer-suffix source-layer))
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

(defun ${f}-auto-source-target-layer-compatible-p
       (source-layers target-layer / category suffix accepted valid source-layer)
  (setq category (${f}-category-for-source-layers source-layers))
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
                   (not (${f}-pdf-source-layer-p source-layer)))
              (wcmatch (if suffix suffix "") "TEXT,BORDER*,ELEC,MISC,VENDOR,PIPE*,TITLE*,DEFPOINTS"))
          (setq valid nil)))
      valid))
)

(defun ${f}-ensure-archive-layer (source-layer archive-layer / source-record
                                               source-data color linetype weight made)
  (setq source-record (tblsearch "LAYER" source-layer))
  (if (not source-record)
    nil
    (if (tblsearch "LAYER" archive-layer)
      (${f}-set-layer-state archive-layer T nil)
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

(defun ${f}-bounds-center (bounds)
  (list
    (/ (+ (nth 0 bounds) (nth 2 bounds)) 2.0)
    (/ (+ (nth 1 bounds) (nth 3 bounds)) 2.0)
    0.0
  )
)

(defun ${f}-fit-block-to-source (block-reference source-bounds / object block-bounds
                                           source-width source-height block-width block-height
                                           scale-x scale-y scale-factor aspect-error position-error
                                           tolerance source-center block-center insertion-point new-point
                                           result final-bounds final-width final-height width-error
                                           height-error coverage-x coverage-y coverage)
  (setq *p2dwg-replacement-validation* nil)
  (setq object (vlax-ename->vla-object block-reference))
  (setq block-bounds (${f}-selection-bounds (ssadd block-reference)))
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
                      (setq final-bounds (${f}-selection-bounds (ssadd block-reference)))
                      (setq source-center (${f}-bounds-center source-bounds))
                      (setq block-center (${f}-bounds-center final-bounds))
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
                              (setq final-bounds (${f}-selection-bounds (ssadd block-reference)))
                              (setq final-width (- (nth 2 final-bounds) (nth 0 final-bounds)))
                              (setq final-height (- (nth 3 final-bounds) (nth 1 final-bounds)))
                              (setq source-center (${f}-bounds-center source-bounds))
                              (setq block-center (${f}-bounds-center final-bounds))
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

${L2(f)}

(defun ${f}-insert-approved-block (document source-path insertion-point source-bounds rotation layer-name block-name block-asset-id required-fonts / model-space block-reference entity result error-message missing-font font)
  (${f}-batch-log
    (strcat "DIRECT_IMPORT_REQUEST|" block-asset-id "|" block-name "|" source-path))
  (setq missing-font nil)
  (foreach font required-fonts
    (if (and (null missing-font) (not (findfile font)))
      (setq missing-font font))
  )
  (if missing-font
    (progn
      (${f}-batch-log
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
                  (${f}-set-insert-layer entity layer-name)
                  (${f}-style-approved-block-definition (cdr (assoc 2 (entget entity))) nil)
                  (${f}-fit-block-to-source entity source-bounds)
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
          (${f}-batch-log
            (strcat "FAILED: direct block import|" block-asset-id "|" block-name "|" error-message))
          nil
        )
        (if result
          (progn
            (${f}-batch-log
              (strcat "DIRECT_IMPORT_CONFIRMED|" block-asset-id "|" block-name "|" layer-name
                "|SCALE=" (rtos (nth 1 *p2dwg-replacement-validation*) 2 6)
                "|ROTATION=" (rtos rotation 2 6)
                "|POSITION_ERROR=" (rtos (nth 2 *p2dwg-replacement-validation*) 2 6)
                "|COVERAGE=" (rtos (nth 5 *p2dwg-replacement-validation*) 2 6)))
            result
          )
          (progn
            (${f}-batch-log
              (strcat "FAILED: AutoCAD did not create a verified Block Reference on layer "
                layer-name "|" block-asset-id "|" block-name))
            nil
          )
        )
      )
    )
  )
)

(defun ${f}-write-replacement-xdata (entity stable-id role source-layer archive-layer block-handle block-asset-id mapping-rule status / data updated block-data)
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

(defun ${f}-write-source-handle-links (block-reference handles / data payload updated)
  (setq data (entget block-reference))
  (setq payload (${f}-link-payload block-reference))
  (if payload
    (progn
      (setq payload
        (append
          (vl-remove-if '(lambda (pair) (and (listp pair) (= (car pair) 1005))) payload)
          (mapcar '(lambda (handle) (cons 1005 handle)) handles)))
      (and (entmod (append data (list (list -3 payload)))) T))
    nil)
)

(defun ${f}-current-overlay-valid-p (selection block-reference target-layer rotation validation / source-bounds block-bounds data sw sh bw bh tolerance center-error coverage)
  (setq source-bounds (${f}-selection-bounds selection))
  (setq block-bounds (${f}-selection-bounds (ssadd block-reference)))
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
            (distance (${f}-bounds-center source-bounds)
              (${f}-bounds-center block-bounds)))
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

(defun ${f}-auto-match-archive-suffix (category)
  (cond
    ((= (strcase category) "EQUIPMENT") "EQUIP")
    ((= (strcase category) "INSTRUMENT") "INST")
    ((= (strcase category) "INLINE COMPONENT") "PIPE_INLINE")
    (T nil)
  )
)

(defun ${f}-auto-xdata-group-p (pair)
  (and
    (= (car pair) -3)
    (vl-some
      '(lambda (entry)
         (and (listp entry)
              (= (type (car entry)) 'STR)
              (= (strcase (car entry)) "P2DWGAUTO")))
      (cdr pair)))
)

(defun ${f}-write-auto-match-xdata
       (entity candidate-id source-layer archive-layer block-handle block-asset-id target-layer / data updated)
  (if (and entity
           (entget entity)
           (or (tblsearch "APPID" "P2DWGAUTO") (regapp "P2DWGAUTO")))
    (progn
      (setq data (entget entity '("*")))
      (setq updated (vl-remove-if '${f}-auto-xdata-group-p data))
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

(defun ${f}-archive-auto-matched-source
       (selection candidate-id category block-reference block-asset-id target-layer rotation /
        suffix archive-layer archive-record archive-created source-layers snapshots index
        entity data source-layer updated block-data validation success archive-final snapshot)
  (setq suffix (${f}-auto-match-archive-suffix category)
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
        (${f}-current-overlay-valid-p selection block-reference target-layer rotation validation))
    (progn
      (setq index 0)
      (while (and success (< index (sslength selection)))
        (setq entity (ssname selection index)
              data (entget entity '("*"))
              source-layer (if (assoc 8 data) (cdr (assoc 8 data)) nil))
        (if (or (null data)
              (and (/= (strcase source-layer) "0")
                   (not (${f}-pdf-source-layer-p source-layer)))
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
          (if (not (${f}-ensure-archive-layer (car source-layers) archive-layer))
            (setq success nil)
            (if (null archive-record) (setq archive-created T)))
          (foreach snapshot snapshots
            (if success
              (progn
                (setq entity (car snapshot)
                      data (cadr snapshot)
                      source-layer (caddr snapshot)
                      updated (${f}-put-group 8 archive-layer data))
                (if (or
                      (not (entmod updated))
                      (not (${f}-write-auto-match-xdata
                        entity candidate-id source-layer archive-layer
                        (cdr (assoc 5 block-data)) block-asset-id target-layer))
                      (/= (strcase (cdr (assoc 8 (entget entity)))) (strcase archive-layer)))
                  (setq success nil)))))
          (if success
            (progn
              (setq archive-final (${f}-set-layer-state archive-layer nil T))
              (if (not archive-final) (setq success nil))))))
      (if success
        (${f}-batch-log
          (strcat "AUTO_SOURCE_ARCHIVED|candidate=" candidate-id
            "|BLOCK_ASSET=" block-asset-id
            "|SOURCE_HANDLES=" (vl-princ-to-string
              (mapcar '(lambda (entry) (cdr (assoc 5 (cadr entry)))) snapshots))
            "|SOURCE_LAYERS=" (vl-princ-to-string source-layers)
            "|ARCHIVE_LAYER=" archive-layer
            "|TARGET_LAYER=" target-layer
            "|ATTRIBUTES=PENDING_EDE|VALIDATION=PASS"))
        (progn
          (if snapshots (${f}-restore-source-snapshot snapshots))
          (if archive-record
            (entmod archive-record)
            (if (and archive-created (tblobjname "LAYER" archive-layer))
              (entdel (tblobjname "LAYER" archive-layer)))
          )
          (${f}-batch-log
            (strcat "AUTO_SOURCE_ARCHIVE_FAILED|candidate=" candidate-id
              "|REASON=VALIDATION_OR_LAYER_TRANSACTION_FAILED|SOURCE=VISIBLE"))))
      success)
    (progn
      (${f}-batch-log
        (strcat "AUTO_SOURCE_ARCHIVE_FAILED|candidate=" candidate-id
          "|REASON=BLOCK_OR_SOURCE_NOT_VALIDATED|SOURCE=VISIBLE"))
      nil))
)

(defun ${f}-write-replacement-log (stable-id item-tag source-handles block-handle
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

(defun ${f}-restore-source-snapshot (snapshots / entry entity restored)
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

(defun ${f}-archive-replaced-source-worker (selection source-layer stable-id item-tag
                                                 block-reference block-asset-id target-layer
                                                 rotation mask-reference / suffix archive-layer source-layers
                                                 source-records archive-record archive-created index entity data
                                                 handle handles snapshots updated moved success validation scale
                                                 source-final archive-final layer-entry original-source-layer)
  (setq suffix (${f}-source-layer-suffix source-layer))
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
        (${f}-source-target-layer-compatible-p source-layer target-layer)
        validation
        (car validation)
        (${f}-current-overlay-valid-p selection block-reference target-layer rotation validation)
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
              (not (${f}-pdf-source-layer-p original-source-layer))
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
            (if (not (${f}-set-layer-state (car layer-entry) T nil))
              (setq success nil)
            )
          )
          (if success
            (progn
              (if (not
                    (${f}-ensure-archive-layer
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
        (setq updated (${f}-put-group 8 archive-layer data))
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
              (${f}-snapshot-source-layer entity snapshots))
            (if (not
                  (${f}-write-replacement-xdata
                    entity stable-id "SOURCE" original-source-layer archive-layer
                    (cdr (assoc 5 (entget block-reference))) block-asset-id
                    "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "PASS"))
              (setq success nil)
            )
            (setq index (1+ index))
          )
          (if success
            (if (not
                  (${f}-write-replacement-xdata
                    block-reference stable-id "BLOCK" source-layer archive-layer
                    (cdr (assoc 5 (entget block-reference))) block-asset-id
                    "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "PASS"))
              (setq success nil)
            )
          )
          (if (and success mask-reference)
            (if (not
                  (${f}-write-replacement-xdata
                    mask-reference stable-id "MASK" source-layer archive-layer
                    (cdr (assoc 5 (entget block-reference))) block-asset-id
                    "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "PASS"))
              (setq success nil)))
          (if success
            (if (not (${f}-write-source-handle-links block-reference handles))
              (setq success nil)))
          (if success
            (progn
              (setq source-final T)
              (foreach layer-entry source-records
                (if (not (${f}-set-layer-state (car layer-entry) T T))
                  (setq source-final nil)
                )
              )
              (setq archive-final (${f}-set-layer-state archive-layer nil T))
              (if (not (and source-final archive-final)) (setq success nil))
            )
          )
          (if success
            (if (not
                  (${f}-write-replacement-log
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
          (${f}-batch-log
            (strcat "SOURCE_ARCHIVED|" stable-id "|" source-layer "|" archive-layer
              "|SOURCE_LAYERS=" (vl-princ-to-string source-layers)
              "|ENTITIES=" (itoa (length handles))))
          (setq *p2dwg-archive-created-doc* (vla-get-ActiveDocument (vlax-get-acad-object)))
          T
        )
        (progn
          (${f}-restore-source-snapshot snapshots)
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
          (${f}-write-replacement-xdata
            block-reference stable-id "BLOCK" source-layer archive-layer
            (cdr (assoc 5 (entget block-reference))) block-asset-id
            "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "NEEDS_REVIEW")
          (${f}-batch-log
            (strcat "FAILED: source archive transaction rolled back|" stable-id "|" source-layer))
          nil
        )
      )
    )
    (progn
      (${f}-batch-log
        (strcat "FAILED: replacement validation incomplete|" (if stable-id stable-id "-")
          "|" (if source-layer source-layer "-") "|" target-layer))
      nil
    )
  )
)

(defun ${f}-stable-id-in-use-p (stable-id / entity payload found)
  (setq entity (entnext) found nil)
  (while (and entity (not found))
    (setq payload (${f}-link-payload entity))
    (if (and payload (>= (length payload) 9)
             (= (cdr (nth 1 payload)) stable-id)
             (= (cdr (nth 2 payload)) "BLOCK")
             (= (cdr (nth 8 payload)) "PASS"))
      (setq found T))
    (setq entity (entnext entity)))
  found
)

(defun ${f}-archive-replaced-source (selection source-layer stable-id item-tag
                                                block-reference block-asset-id target-layer rotation
                                                mask-reference / index entity snapshots result archive-layer
                                                source-records archive-record source-restored layer-entity
                                                layer-name layer-record)
  ; Catch cancellation and unexpected ActiveX errors as well as explicit failures.
  ; Snapshot only the selected source entities; never UNDO an entire drawing.
  (setq snapshots nil source-records nil index 0)
  (setq archive-layer (strcat "PDF_DONE_" (${f}-source-layer-suffix source-layer)))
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
  (if (${f}-stable-id-in-use-p stable-id)
    (progn
      (prompt "\\nThis EDE StableID already has a replacement in this drawing. Source stays visible; review the duplicate.")
      nil)
    (progn
      (setq result
        (vl-catch-all-apply
          '${f}-archive-replaced-source-worker
          (list selection source-layer stable-id item-tag block-reference
            block-asset-id target-layer rotation mask-reference)))
       (if (or (vl-catch-all-error-p result) (null result))
         (progn
           (foreach layer-record source-records
             (${f}-set-layer-state (car layer-record) T nil))
          (if (tblsearch "LAYER" archive-layer)
            (${f}-set-layer-state archive-layer T nil))
          (setq source-restored (${f}-restore-source-snapshot snapshots))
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
                 (${f}-set-layer-state (car layer-record) T nil))
              (${f}-set-layer-state archive-layer T nil)))
          (${f}-write-replacement-xdata
            block-reference stable-id "BLOCK" source-layer archive-layer
            (cdr (assoc 5 (entget block-reference))) block-asset-id
            "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "NEEDS_REVIEW")
          (if mask-reference
            (${f}-write-replacement-xdata
              mask-reference stable-id "MASK" source-layer archive-layer
              (cdr (assoc 5 (entget block-reference))) block-asset-id
              "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "NEEDS_REVIEW"))
          (${f}-batch-log
            (strcat "NEEDS_REVIEW|ARCHIVE_ROLLBACK|" stable-id
              (if (vl-catch-all-error-p result)
                (strcat "|" (vl-catch-all-error-message result)) "")))
          (if (not source-restored)
            (p2dwg-raise "Archive rollback needs review. Source and archive layers remain visible; this page was not saved."))
          nil)
        T))
  )
)

(defun ${f}-ede-type-compatible-p (source-layer record-type / suffix)
  (setq suffix (${f}-source-layer-suffix source-layer))
  (cond
    ((= suffix "EQUIP") (wcmatch (strcase record-type) "EQUIPMENT*,PACKAGE"))
    ((= suffix "INST") (wcmatch (strcase record-type) "INSTRUMENT*"))
    ((= suffix "PIPE_INLINE") (= (strcase record-type) "VALVE"))
    ((= suffix "TEXT") (= (strcase record-type) "ITEM NOTE"))
    (T nil))
)

(defun ${f}-choose-ede-record (source-layer / options index entry choice)
  (setq options
    (vl-remove-if-not
      '(lambda (entry)
         (and (= (nth 3 entry) *p2dwg-source-page*)
              (${f}-ede-type-compatible-p source-layer (nth 2 entry))))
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

(defun ${f}-set-pdf-layer-prefix-visibility (prefix visible / record name count)
  (setq record (tblnext "LAYER" T) count 0)
  (while record
    (setq name (cdr (assoc 2 record)))
    (if (and name
             (>= (strlen name) (strlen prefix))
             (= (strcase (substr name 1 (strlen prefix))) (strcase prefix)))
      (progn
        (if (${f}-set-layer-state name visible T)
          (setq count (1+ count))
        )
      )
    )
    (setq record (tblnext "LAYER"))
  )
  count
)

(defun ${f}-prepare-source-layer-review (/ record name)
  (setq record (tblnext "LAYER" T))
  (while record
    (setq name (cdr (assoc 2 record)))
    (if (and name
             (>= (strlen name) 4)
             (= (strcase (substr name 1 4)) "PDF_")
             (/= (substr (strcase name) 1 9) "PDF_DONE_"))
      (${f}-set-layer-state name T nil)
    )
    (setq record (tblnext "LAYER"))
  )
  T
)

(defun ${f}-finalize-source-layer-states (/ record name)
  (setq record (tblnext "LAYER" T))
  (while record
    (setq name (cdr (assoc 2 record)))
    (cond
      ((and name
            (>= (strlen name) 9)
            (= (strcase (substr name 1 9)) "PDF_DONE_"))
        (if (not (${f}-set-layer-state name nil T))
          (p2dwg-raise (strcat "Could not hide and lock archived source layer " name "."))
        )
      )
      ((and name
            (>= (strlen name) 4)
            (= (strcase (substr name 1 4)) "PDF_"))
        (if (not (${f}-set-layer-state name T T))
          (p2dwg-raise (strcat "Could not keep pending source layer visible and locked: " name "."))
        )
      )
    )
    (setq record (tblnext "LAYER"))
  )
  T
)

(defun ${f}-link-payload (entity / data link)
  (setq data (entget entity '("PIDMAPLINK")))
  (setq link (assoc -3 data))
  (if (and link (listp (cadr link))
           (= (strcase (car (cadr link))) "PIDMAPLINK"))
    (cadr link)
    nil
  )
)

(defun ${f}-restore-replacement (stable-id remove-generated / entity payload role source-layer
                                              archive-layer block-handle sources blocks
                                              masks restored data updated value text-restored
                                              source-payload entity-source-layer)
  (setq text-restored (${f}-rollback-text-links stable-id remove-generated))
  (setq entity (entnext) sources nil blocks nil masks nil)
  (while entity
    (setq payload (${f}-link-payload entity))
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
          (${f}-link-payload (car blocks))
          (${f}-link-payload (car sources))))
      (setq source-layer (cdr (nth 3 payload)))
      (setq archive-layer (cdr (nth 4 payload)))
      (foreach entity sources
        (setq source-payload (${f}-link-payload entity))
        (setq entity-source-layer (cdr (nth 3 source-payload)))
        (${f}-set-layer-state entity-source-layer T nil))
      (${f}-set-layer-state archive-layer T nil)
      (setq restored T)
      (foreach entity sources
        (setq source-payload (${f}-link-payload entity))
        (setq entity-source-layer (cdr (nth 3 source-payload)))
        (setq data (entget entity))
        (setq updated (${f}-put-group 8 entity-source-layer data))
        (if (not (and (entmod updated)
                      (${f}-write-replacement-xdata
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
              (${f}-write-replacement-xdata
                entity stable-id role source-layer archive-layer
                (cdr (nth 5 payload)) (cdr (nth 6 payload))
                (cdr (nth 7 payload)) "NEEDS_REVIEW")))
          (foreach entity sources
            (setq source-payload (${f}-link-payload entity))
            (${f}-set-layer-state
              (cdr (nth 3 source-payload)) T T))
          (${f}-set-layer-state archive-layer nil T)
          (prompt
            (strcat "\\nRollback complete for StableID " stable-id
              ". Source entities are visible again; no PDF source was deleted."))
          T
        )
        (progn
          (foreach entity sources
            (setq source-payload (${f}-link-payload entity))
            (${f}-set-layer-state
              (cdr (nth 3 source-payload)) T nil))
          (${f}-set-layer-state archive-layer T nil)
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
        (${f}-restore-replacement stable-id T)))
    (prompt "\\nA 32-character StableID is required. Nothing was changed.")
  )
  (princ)
)

(defun ${f}-persisted-replacement-valid-p (block-reference / payload data source-layer archive-layer
                                                       source-state archive-state target-state
                                                        stable-id source-handle source source-payload count valid pair
                                                        entity-source-layer)
  (setq payload (${f}-link-payload block-reference))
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
          (${f}-source-target-layer-compatible-p source-layer (cdr (assoc 8 data)))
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
            (setq source-payload (if source (${f}-link-payload source) nil))
            (setq entity-source-layer
              (if source-payload (cdr (nth 3 source-payload)) nil))
            (setq source-state
              (if entity-source-layer (tblsearch "LAYER" entity-source-layer) nil))
            (if (not
                  (and source source-payload
                    (= (cdr (nth 1 source-payload)) stable-id)
                    (= (cdr (nth 2 source-payload)) "SOURCE")
                    (${f}-pdf-source-layer-p entity-source-layer)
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
            (setq payload (${f}-link-payload entity))
            (if (and payload (>= (length payload) 9)
                     (= (cdr (nth 2 payload)) "BLOCK")
                     (= (cdr (nth 8 payload)) "PASS"))
              (progn
                (setq stable-id (cdr (nth 1 payload)))
                (setq validation-result
                  (vl-catch-all-apply '${f}-persisted-replacement-valid-p (list entity)))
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
                    (${f}-restore-replacement stable-id nil)
                    (prompt (strcat "\\nNEEDS_REVIEW|REOPEN_VALIDATION_FAILED|" stable-id
                      "|Available source restored; CAD retained for review."))))))
            (setq entity next-entity))
          (${f}-validate-text-reopen)
          (prompt
            (strcat "\\nReopen validation: " (itoa passed) " passed, " (itoa failed)
              " need review. Source archives are retained; no purge is available."))))))
  (princ)
)

(defun c:P2DWGSOURCEVIEW ()
  (${f}-set-pdf-layer-prefix-visibility "PDF_" T)
  (prompt "\\nSource view: archived PDF source geometry is visible; CAD objects and pending source remain.")
  (princ)
)

(defun c:P2DWGMAPPEDVIEW ()
  (${f}-set-pdf-layer-prefix-visibility "PDF_" T)
  (${f}-set-pdf-layer-prefix-visibility "PDF_DONE_" nil)
  (${f}-set-layer-state "PID-REVIEW-CLOUD" nil T)
  (prompt "\\nMapped view: completed PDF source is hidden; approved CAD and pending source remain visible.")
  (princ)
)

(defun c:P2DWGREVIEWVIEW ()
  (${f}-set-pdf-layer-prefix-visibility "PDF_" T)
  (${f}-set-pdf-layer-prefix-visibility "PDF_DONE_" nil)
  (${f}-set-layer-state "PID-REVIEW-CLOUD" T T)
  (prompt "\\nReview view: approved CAD, pending PDF source, and review clouds are visible.")
  (princ)
)

(defun ${f}-make-valve-wipeout-from-transform
       (boundary center scale-x scale-y rotation layer / vertices point polyline result wipeout data x y old-wipeout-frame)
  (setq vertices nil wipeout nil)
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
          (setq old-wipeout-frame (getvar "WIPEOUTFRAME"))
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
          (setvar "WIPEOUTFRAME" old-wipeout-frame)
        )
      )
    )
  )
  wipeout
)

(defun ${f}-make-valve-wipeout (boundary block-reference layer / data center scale-x scale-y rotation)
  (setq data (entget block-reference))
  (setq center (cdr (assoc 10 data)))
  (setq scale-x (if (assoc 41 data) (cdr (assoc 41 data)) 1.0))
  (setq scale-y (if (assoc 42 data) (cdr (assoc 42 data)) 1.0))
  (setq rotation (if (assoc 50 data) (cdr (assoc 50 data)) 0.0))
  (${f}-make-valve-wipeout-from-transform boundary center scale-x scale-y rotation layer)
)

${yT(f)}

(defun ${f}-apply-approved-cad-standards (/ entry name color linetype style style-data style-entity)
  (foreach linetype *p2dwg-approved-linetypes*
    (if (not (${f}-ensure-linetype (car linetype)))
      (p2dwg-raise (strcat "Approved linetype " (car linetype) " could not be loaded."))
      (${f}-batch-log
        (strcat "CAD_LINETYPE_STANDARD_APPLIED|" (car linetype)
          "|PATTERN_LENGTH=" (rtos (caddr linetype) 2 4)
          "|SEGMENTS=" (itoa (length (cadddr linetype)))))
    )
  )
  (foreach entry *p2dwg-approved-layers*
    (${f}-ensure-layer (car entry) (cadr entry) (caddr entry) (cadddr entry))
    (${f}-batch-log
      (strcat "CAD_LAYER_STANDARD_APPLIED|" (car entry)
        "|ACI=" (itoa (cadr entry))
        "|LINETYPE=" (cadddr entry)
        "|LINEWEIGHT=" (itoa (caddr entry))))
  )
  (foreach style *p2dwg-approved-text-styles*
    (if (or (not (${f}-find-text-font (nth 4 style)))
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
          (setq style-data (${f}-put-group (car entry) (cdr entry) style-data)))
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
  (${f}-apply-dimension-standards)
  (setvar "INSUNITS" 4)
  (setvar "MEASUREMENT" 1)
  (setvar "LTSCALE" 1.0)
  (setvar "CELTSCALE" 1.0)
  (setvar "MSLTSCALE" 1)
  (setvar "PSLTSCALE" 0)
)

(defun ${f}-tag-page-entity (entity / data layer-entity layer-data flags result restored)
  (setq data (entget entity))
  (setq layer-entity (if data (tblobjname "LAYER" (cdr (assoc 8 data))) nil))
  (setq layer-data (if layer-entity (entget layer-entity) nil))
  (setq flags (if layer-data (cdr (assoc 70 layer-data)) 0))
  ; Identity writes must work on locked PDF/archived layers without leaving them unlocked.
  (if (= 4 (logand flags 4))
    (if (not (entmod (${f}-put-group 70 (- flags 4) layer-data)))
      (p2dwg-raise "Could not temporarily unlock source layer for page identity.")))
  (setq result (vl-catch-all-apply '${f}-tag-page-entity-unlocked (list entity)))
  (setq restored
    (if (= 4 (logand flags 4)) (entmod layer-data) T))
  (if (not restored)
    (p2dwg-raise "Could not restore source layer lock after page identity."))
  (if (vl-catch-all-error-p result)
    (p2dwg-raise (vl-catch-all-error-message result))
    result)
)

(defun ${f}-tag-page-entity-unlocked (entity / data payloads)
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
        (${f}-job-entity-matches entity)
      )
    )
    nil
  )
)

(defun ${f}-collect-imported-entities (before-entity / entity data entity-type selection)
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

(defun ${f}-tag-review-entity (entity role item category block / data)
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

(defun ${f}-batch-log (message / handle)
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

(defun ${f}-record-mapping (selection status item block-asset-id / index entity data handle entity-type log-handle)
  (if (not (member (strcase status) '(${E})))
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

(defun ${f}-stamp-page (selection / index entity data handle entity-type)
  (if selection
    (progn
      (setq index 0)
      (while (< index (sslength selection))
        (setq entity (ssname selection index))
        (if (not (${f}-tag-page-entity entity))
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

(defun ${f}-selection-bounds (selection / index entity low high result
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

(defun ${f}-set-reviewed-line-layer (entity layer-name / data updated verified geometry-before)
  (setq data (entget entity))
  (if (and data
           (tblsearch "LAYER" layer-name)
           (member (cdr (assoc 0 data)) '("LINE" "LWPOLYLINE" "POLYLINE" "ARC")))
    (progn
      (setq geometry-before (${f}-primary-pipe-geometry-data data))
      (setq updated
        (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data))
      (setq updated (${f}-put-group 8 layer-name updated))
      (setq updated (${f}-put-group 62 256 updated))
      (setq updated (${f}-put-group 6 "BYLAYER" updated))
      (setq updated (${f}-put-group 370 -1 updated))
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
            (equal geometry-before (${f}-primary-pipe-geometry-data verified)))
        )
        nil)
    )
    nil)
)

(defun ${f}-tag-pipe-runs (imported-selection / answer selection index entity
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
                            (${f}-pad-page *p2dwg-source-page*)
                            "-R"
                            (${f}-pad-page run-index)
                          )
                        )
                        (regapp "PIDPIPE")
                        (setq selection-index 0)
                        (while (< selection-index (sslength selection))
                          (setq entity (ssname selection selection-index))
                          (if (not (${f}-set-reviewed-line-layer entity layer-name))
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
                        (${f}-batch-log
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

(defun ${f}-manual-reference-calibration-archive (selection / reference reference-name known-length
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
      (${f}-batch-log
        (strcat "SCALE_UNVERIFIED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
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
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*) "|CALIBRATION_INPUT"))
      (p2dwg-raise "Scale calibration was cancelled. This page was not saved.")
    )
  )
  (setq measured (distance first-point second-point))
  (if (<= measured 0.0)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*) "|INVALID_MEASUREMENT"))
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
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*) "|VERIFY_INPUT"))
      (p2dwg-raise "Scale verification was cancelled. This page was not saved.")
    )
  )
  (setq checked-length (distance check-first check-second))
  (if (<= checked-length 0.0)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*) "|ZERO_REMEASUREMENT"))
      (p2dwg-raise "Scale verification could not measure the symbol side. This page was not saved.")
    )
  )
  (setq error-percent
    (* 100.0 (/ (abs (- checked-length known-length)) known-length))
  )
  (if (> error-percent 0.5)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
          "|PRIMARY=" reference-name "|ERROR_PERCENT=" (rtos error-percent 2 4)))
      (p2dwg-raise
        (strcat "Scale verification missed the 0.5% tolerance ("
          (rtos error-percent 2 4) "%). This page was not saved.")
    )
  )
  )
  (${f}-batch-log
    (strcat "SCALE_PRIMARY_REFERENCE|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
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
          (${f}-batch-log
            (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
              "|CROSSCHECK_INPUT|" cross-name))
          (p2dwg-raise "The standard cross-check was cancelled. This page was not saved.")
        )
      )
      (setq cross-measured (distance cross-first cross-second))
      (if (<= cross-measured 0.0)
        (progn
          (setq *p2dwg-scale-status* "FAILED")
          (${f}-batch-log
            (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
              "|CROSSCHECK_ZERO_LENGTH|" cross-name))
          (p2dwg-raise "The standard cross-check could not measure the symbol side.")
        )
      )
      (setq cross-error
        (* 100.0 (/ (abs (- cross-measured cross-length)) cross-length))
      )
      (${f}-batch-log
        (strcat "SCALE_REFERENCE_CROSSCHECK|SOURCE_${b}.pdf|"
          (itoa *p2dwg-source-page*) "|REFERENCE=" cross-name
          "|KNOWN_MM=" (rtos cross-length 2 4)
          "|REMEASURED_MM=" (rtos cross-measured 2 4)
          "|ERROR_PERCENT=" (rtos cross-error 2 4)
          "|TOLERANCE_PERCENT=0.5"))
      (if (> cross-error 0.5)
        (progn
          (setq *p2dwg-scale-status* "FAILED")
          (${f}-batch-log
            (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
              "|CROSSCHECK_ERROR_PERCENT=" (rtos cross-error 2 4)))
          (p2dwg-raise
            (strcat "The valve/instrument standards disagree by "
              (rtos cross-error 2 4)
              "%. No second scale was applied; this page was not saved.")
        )
      )
      )
    )
    (${f}-batch-log
      (strcat "SCALE_REFERENCE_CROSSCHECK_SKIPPED|SOURCE_${b}.pdf|"
        (itoa *p2dwg-source-page*) "|OTHER_STANDARD_NOT_PRESENT"))
  )
  (setq *p2dwg-scale-status* "PLAN_VERIFIED")
  (${f}-batch-log
    (strcat "SCALE_PLAN_VERIFIED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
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

(defun ${f}-calibrate-import (selection scaleFactor scaleMode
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
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=FIXED_SHEET_PLAN_MISSING|MODE=" scaleMode))
      (p2dwg-raise "Automatic scale failed: no valid PDF page-size plan. No block placement or DWG save was attempted."))
    ((or (<= scaleFactor 0.0) (<= pageWidthMm 0.0) (<= pageHeightMm 0.0)
         (/= targetWidthMm 841.0) (/= targetHeightMm 594.0))
      (setq *p2dwg-scale-status* "FAILED")
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=INVALID_FIXED_SHEET_INPUT"))
      (p2dwg-raise "Automatic scale failed: invalid scale or nonstandard sheet dimensions. No block placement or DWG save was attempted."))
  )
  (if (or (null selection) (= (sslength selection) 0))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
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
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=TITLE_BLOCK_XREF_BOUNDS_UNAVAILABLE"))
      (p2dwg-raise "Automatic scale failed: the single approved title-block XREF could not be measured."))
  )
  (setq beforeBounds (${f}-selection-bounds selection))
  (if (null beforeBounds)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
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
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=DEGENERATE_PRE_SCALE_EXTENTS"))
      (p2dwg-raise "Automatic scale failed: imported drawing has zero-width or zero-height extents."))
  )
  (setq frameWidthError (/ (abs (- frameWidth targetWidthMm)) targetWidthMm)
        frameHeightError (/ (abs (- frameHeight targetHeightMm)) targetHeightMm))
  (if (or (> frameWidthError frameTolerance)
          (> frameHeightError frameTolerance))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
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
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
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
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=UNIFORM_SCALE_COMMAND_FAILED"))
      (p2dwg-raise "Automatic uniform scale command failed. No block placement or DWG save was attempted."))
  )
  (setq moveResult
    (vl-catch-all-apply 'vl-cmdf
      (list "_.MOVE" selection "" pageOrigin targetPageMin)))
  (if (vl-catch-all-error-p moveResult)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=PAGE_ALIGNMENT_TO_TITLE_BLOCK_FAILED"))
      (p2dwg-raise "Automatic page alignment to the title-block XREF failed. No block placement or DWG save was attempted."))
  )
  (setq afterBounds (${f}-selection-bounds selection))
  (if (null afterBounds)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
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
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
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
  (${f}-batch-log
    (strcat "SCALE_APPLIED|SOURCE_${b}.pdf|" (itoa *p2dwg-source-page*)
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

(defun ${f}-cloud-vertices (min-x min-y max-x max-y / step-x step-y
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

(defun ${f}-make-review-cloud (bounds item category block / min-x min-y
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
  (${f}-ensure-layer "PID-REVIEW-CLOUD" 1 35 "CONTINUOUS")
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
        (${f}-cloud-vertices min-x min-y max-x max-y)
      )
    )
  )
  (${f}-tag-page-entity cloud)
  (${f}-tag-review-entity cloud "RED_REVISION_CLOUD" item category block)
  cloud
)

(defun ${f}-category-for-source-layer (source-layer / suffix)
  (setq suffix
    (if source-layer (${f}-source-layer-suffix source-layer) nil))
  (cond
    ((equal suffix "EQUIP") "equipment")
    ((equal suffix "INST") "instrument")
    ((equal suffix "PIPE_INLINE") "inline component")
    (T nil)
  )
)

(defun ${f}-choose-approved-symbol (category / options index choice mask-note)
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

(defun ${f}-review-unsupported (imported / answer selection bounds index entity
                                            selection-index category block-name target-layer
                                            center fallback item choice source-path mask-boundary
                                            wipeout block-asset-id exact-match-answer
                                              exact-match-confirmed required-fonts source-layer source-layers
                                             rotation identity-confirmed overlay-answer ede-record stable-id
                                              attribute-plan candidate-id order-result)
  (${f}-prepare-source-layer-review)
  (${f}-ensure-layer "PID-PROVISIONAL-FALLBACK" 1 35 "CONTINUOUS")
  (initget "Yes No")
  (setq answer
    (getkword
      "\\nDo you want to replace any PDF-imported symbols with approved Legends Library blocks on this page? [Yes/No] <No>: "
    )
  )
  (if (null answer) (setq answer "No"))
  (progn
      (${f}-batch-log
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
            (${f}-prepare-source-layer-review)
            (setq selection (ssget))
            (if selection
              (progn
                ; Text has its own confirmation/attribute association path.
                (setq selection (${f}-geometry-only-selection selection))
                (setq source-layers (${f}-selection-source-layers selection))
                (setq bounds
                  (if (and source-layers (${f}-source-selection-p selection imported))
                    (${f}-selection-bounds selection)
                    nil))
                (if (null bounds)
                  (prompt "\\nSelect only live PDF_ source entities from this page, including any fills that belong to this one symbol. The selection was not changed.")
                  (progn
                    (setq wipeout nil stable-id nil ede-record nil)
                    (setq category
                      (${f}-category-for-source-layers source-layers))
                    (if (null category)
                      (progn
                        (prompt
                          (strcat
                            "\\nSelected PDF layer names do not identify the symbol category: "
                            (vl-princ-to-string source-layers)
                            ". Choose by the visible item only if you are sure."))
                        (setq category (${f}-choose-source-category))
                      )
                    )
                    (setq source-layer
                      (if category
                        (${f}-source-layer-for-category category)
                        nil))
                    (if category
                      (setq choice (${f}-choose-approved-symbol category))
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
                      (${f}-batch-log
                        (strcat "BLOCK_SELECTION_CONFIRMED|" *p2dwg-source-alias* "|"
                          (itoa *p2dwg-source-page*) "|CATEGORY=" category
                          "|BLOCK=" block-asset-id "|" block-name "|" target-layer))
                    )
                    (setq item
                      (strcat
                        "REV-${String(t).padStart(2,"0")}-"
                        (${f}-pad-page index)
                      )
                    )
                    (${f}-record-mapping selection "CANDIDATE" item nil)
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
                            (${f}-batch-log
                              (strcat "FAILED: approved target layer is unavailable|"
                                block-asset-id "|" target-layer))
                            (prompt "\\nThe approved target layer is not available. Source geometry will be preserved and clouded.")
                          )
                          ((not (findfile source-path))
                            (${f}-batch-log
                              (strcat "FAILED: approved block source is missing|" block-asset-id "|" source-path))
                            (prompt "\\nThe approved block DXF/DWG is missing from the runner folder. Source geometry will be preserved and clouded.")
                          )
                          ((and source-layer
                                (not (${f}-source-target-layer-compatible-p source-layer target-layer)))
                            (${f}-batch-log
                              (strcat "FAILED: incompatible source/approved layer|" source-layer "|" target-layer))
                            (prompt "\\nThe approved target layer is incompatible with this PDF source layer. Source stays visible for review.")
                          )
                          (T
                            (setq rotation (getangle "\\nApproved block rotation angle <0>: "))
                            (if (null rotation) (setq rotation 0.0))
                            (setq fallback
                              (${f}-insert-approved-block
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
                          (${f}-make-valve-wipeout mask-boundary fallback target-layer)
                        )
                        (if wipeout
                          (progn
                            (${f}-tag-page-entity wipeout)
                            (${f}-tag-review-entity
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
                            (setq ede-record (${f}-choose-ede-record source-layer))
                            (if ede-record
                              (progn
                                (setq stable-id (strcase (car ede-record)))
                                 (setq candidate-id
                                   (strcat *p2dwg-source-alias* "#" (itoa *p2dwg-source-page*)
                                     ":" (cdr (assoc 5 (entget (ssname selection 0))))))
                                (setq exact-match-confirmed
                                  (${f}-archive-replaced-source
                                    selection source-layer stable-id (nth 1 ede-record)
                                    fallback block-asset-id target-layer rotation wipeout))
                                 (if exact-match-confirmed
                                   (progn
                                     ; Body placement is independently verified first.
                                     ; Label width must never become a geometry-fit signal.
                                     (setq attribute-plan
                                       (${f}-prepare-attributes fallback ede-record bounds imported
                                         block-asset-id candidate-id))
                                     (${f}-commit-attributes attribute-plan fallback ede-record block-asset-id candidate-id))
                                   (progn
                                     (${f}-attribute-summary fallback ede-record block-asset-id candidate-id "NEEDS_REVIEW")))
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
                        (${f}-tag-page-entity fallback)
                        (${f}-tag-review-entity
                          fallback
                          (if exact-match-confirmed
                            "CONFIRMED_BLOCK_MAPPING"
                            "PROVISIONAL_SAME_CATEGORY_FALLBACK"
                          )
                          item category block-name
                        )
                        (${f}-record-mapping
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
                    (${f}-record-mapping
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
                        (${f}-tag-review-entity
                          entity "UNSUPPORTED_SOURCE_RETAINED" item category block-name))
                      (setq selection-index (1+ selection-index))
                    )
                    (if (not (and exact-match-confirmed fallback))
                      (${f}-make-review-cloud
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
        (${f}-batch-log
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

${N2(f)}
${R2(f)}
${_2(f)}
${I2(f)}
${C2(f)}
${w2(f,N)}
${m2(t,r,m)}
`,ne=B.indexOf(`(defun ${f}-manual-reference-calibration-archive`),te=B.indexOf(`(defun ${f}-calibrate-import`);return ne<0||te<ne?B:`${B.slice(0,ne)}${B.slice(te)}`}function F2(t,r,s){const o=t.map((u,g)=>{const p=g+1;return{documentNumber:p,sourceId:u.sourceId??`SOURCE_${String(p).padStart(2,"0")}`,sourceFile:`SOURCE_${String(p).padStart(2,"0")}.pdf`,sourceName:u.sourceName??`PDF ${p}`,sha256:u.sourceHash??"",pageCount:u.pageCount,pageDrawingNames:u.pageDrawingNames}}),l=t.flatMap((u,g)=>(u.pageSizesPoints??[]).flatMap((p,m)=>{const y=T2(p);return!y||!A2(p,y).valid?[{documentNumber:g+1,pageNumber:m+1,scaleFactor:1,method:"FIXED_SHEET_SIZE",pageWidthMm:0,pageHeightMm:0,targetWidthMm:841,targetHeightMm:594}]:[{documentNumber:g+1,pageNumber:m+1,scaleFactor:y.scaleFactor,method:y.method,pageWidthMm:y.pageWidthMm,pageHeightMm:y.pageHeightMm,targetWidthMm:y.targetWidthMm,targetHeightMm:y.targetHeightMm}]}));return h2(o,!!r,s,l)}function U2(){return`param(
  [Parameter(Mandatory=$true)][int]$ExpectedCount,
  [Parameter(Mandatory=$true)][string]$ExpectedRunnerBuildVersion
)
$ErrorActionPreference = 'Stop'
try {
  $manifestPath = Join-Path $PSScriptRoot 'batch_manifest.json'
  $verifiedHashesPath = Join-Path $PSScriptRoot 'VERIFIED_SOURCE_HASHES.txt'
  if (Test-Path -LiteralPath $verifiedHashesPath -PathType Leaf) {
    Remove-Item -LiteralPath $verifiedHashesPath -Force
  }
  if (-not (Test-Path -LiteralPath $manifestPath -PathType Leaf)) { throw 'batch_manifest.json is missing' }
  $manifest = Get-Content -LiteralPath $manifestPath -Raw | ConvertFrom-Json
  if ($manifest.schemaVersion -ne 1) { throw 'Unsupported batch manifest schema' }
  if ([string]$manifest.runnerBuildVersion -cne $ExpectedRunnerBuildVersion) {
    throw "Runner build mismatch. Expected $ExpectedRunnerBuildVersion; manifest has $($manifest.runnerBuildVersion). Extract a fresh complete ZIP."
  }
  $entries = @($manifest.pdfs)
  if ($entries.Count -ne $ExpectedCount) { throw 'Manifest PDF count does not match the runner queue' }
  $seenIds = @{}
  $verifiedHashes = @()
  $hashOverrideCount = 0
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
    if ($actualHash -ine [string]$entry.sha256) { $hashOverrideCount++ }
    $verifiedHashes += "$expectedFile|$actualHash"
  }
  [System.IO.File]::WriteAllLines($verifiedHashesPath, [string[]]$verifiedHashes, [System.Text.Encoding]::ASCII)
  Write-Output "BATCH_MANIFEST_VERIFIED|PDFS=$($entries.Count)|RUNNER=$($manifest.runnerBuildVersion)|HASH_OVERRIDES=$hashOverrideCount"
  exit 0
} catch {
  if (Test-Path -LiteralPath $verifiedHashesPath -PathType Leaf) {
    Remove-Item -LiteralPath $verifiedHashesPath -Force -ErrorAction SilentlyContinue
  }
  [Console]::Error.WriteLine("BATCH_MANIFEST_FAILED|$($_.Exception.Message)")
  exit 1
}
`}function B2(t,r){const s=g=>{const p=[2166136261,2654435769,2246822507,3266489909],m=[16777619,1540483477,668265261,374761393];for(const y of g)for(let b=0;b<p.length;b+=1)p[b]=Math.imul(p[b]^y,m[b])>>>0;return p.map(y=>y.toString(16).padStart(8,"0")).join("")},o=t.map((g,p)=>[p+1,g.sourceHash?.toLowerCase()??s(g.pdfBytes),g.pageCount,g.discipline,g.conversionMode??"mapped",g.sourceId??"",g.sourceName??"",g.originalName??"",g.projectId??"",g.titleBlockGroupId??"",JSON.stringify(g.pageSizesPoints??[]),JSON.stringify(g.pageDrawingNames??[])].join("|")),l=[];for(const g of r)g.path==="RUN_BATCH.lsp"||g.path==="README_LOCAL_AUTOCAD.txt"||/^SOURCE_\d+\.pdf$/i.test(g.path)||l.push(`${g.path}|${g.content.length}|${s(g.content)}`);const u=["LOCAL_AUTOCAD_BATCH_V1",`RUNNER_BUILD|${Xr}`,...o.map(g=>`JOB|${g}`),...l.map(g=>`FILE|${g}`)].join(`
`);return s(new TextEncoder().encode(u))}function z2(t,r){const s=t.map((l,u)=>`- PDF ${u+1} (${l.discipline}): ${l.pageCount} page(s) -> ${l.pageCount} native DWG file(s). Mode: ${l.conversionMode==="basic"?"BASIC_PDF — original PDF geometry and title block, with approved layer colours and confirmed valve-body masks only; no text formatting or block replacement. Visual review required.":"MAPPED — approved Legends setup and mapping."}`).join(`
`)+`

OUTPUT NAMES
Page DWGs use automatically detected PDF drawing numbers, not equipment tags.
Duplicate names get a document/page suffix; existing DWGs are never overwritten.
No filename entry or checkbox is required. Unreadable numbers use temporary names marked FALLBACK_REVIEW.
The global tracing-code records ${lf.join(", ")} are deferred pending a separate approved tracing source. They are not loaded or replaced with Continuous.
See each PDF pageOutputs entry in batch_manifest.json for the exact filenames.
`,o=r?`PROJECT TITLE BLOCK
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

`;return t.every(l=>l.conversionMode==="basic")?`BASIC LOCAL AUTOCAD PDF-TO-DWG RUNNER
Runner build: ${Xr}

${s}

BASIC MODE
- Imports the PDF's editable vector geometry and attaches the selected title block.
- No full mapped Legends setup, custom linetype loading, tracing setup, text
  restyling, EDE attribute linking, or approved block replacement runs in this mode.
- When valid approved Legends layer colours exist, matching layers receive their
  approved ACI colour and their entities are set to ByLayer colour only.
- When reviewed valve geometry and body mask boundaries exist, confirmed valves
  receive a polygonal WIPEOUT (WIPEOUTFRAME 0) behind the valve entities without
  trimming or modifying underlying pipe geometry.
- Existing library records and private source drawings are not modified.
- PDF appearance is retained as supported by AutoCAD PDFIMPORT, not guaranteed
  pixel-for-pixel. Raster-only pages cannot become editable CAD in this mode.
- A ZIP download does not mean AutoCAD ran or that a final DWG was verified.

RUN
1. Extract the complete ZIP into a separate folder on Windows.
2. In licensed desktop AutoCAD, start a NEW unsaved blank drawing.
3. APPLOAD RUN_BATCH.lsp, then run PDF2DWGBATCH.
4. Select SOURCE_01.pdf from this folder and choose the output folder/base name.
   If a PDF hash differs, the runner automatically uses the extracted PDF's
   actual hash and records both values; a missing PDF still stops the batch.
5. The runner imports each page, uniformly fits it to the selected 841 x 594 mm
   title-block frame, checks source/page identity, and saves a separate DWG.
   Existing output DWGs are never overwritten. Empty or raster-only imports,
   invalid scale, or failed saves are reported rather than called successful.
6. Check AUTOCAD_BATCH_PROGRESS in the output folder for PDFIMPORT_DONE,
   SAVEAS_CONFIRMED and any JOB_FAILED reason. Working copies are not final DWGs.
7. Saved pages remain NEEDS_REVIEW because company mapping was not applied.
   Open each final DWG, verify PDF linework, text and scale, then close/reopen it.
   Source/company/client details remain; review before sharing.

${o}
Keep the package private: it contains the selected source PDFs and title block.
`:`LOCAL AUTOCAD PDF-TO-DWG RUNNER
 ---------------------------------
Runner build: ${Xr}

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
    creates the queue. If a source hash differs, it continues with the actual
    hash of the extracted PDF and records both hashes in the progress log;
    missing PDFs and invalid manifests still stop the batch. Then choose a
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
   filename matching the detected PDF drawing number (with a page suffix only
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
  ${o}5. Check BASE_AUTOCAD_BATCH_PROGRESS.log in the output folder. It records each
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
`}function Y2(t,r=[],s=[],o=[],l){if(t.length===0||t.some(N=>!Number.isInteger(N.pageCount)||N.pageCount<1||!["PFD","P&ID"].includes(N.discipline)||N.conversionMode!==void 0&&!["basic","mapped"].includes(N.conversionMode)||!(N.pdfBytes instanceof Uint8Array)||N.pdfBytes.length===0||N.pageSizesPoints!==void 0&&(N.pageSizesPoints.length!==N.pageCount||N.pageSizesPoints.some(x=>!Number.isFinite(x.width)||!Number.isFinite(x.height)||x.width<=0||x.height<=0))||typeof N.sourceHash!="string"||!/^[a-f0-9]{64}$/i.test(N.sourceHash)||N.pageDrawingNames!==void 0&&(N.pageDrawingNames.length!==N.pageCount||N.pageDrawingNames.some(x=>x!==null&&typeof x!="string"))||N.sourceId!==void 0&&!N.sourceId.trim()||N.sourceName!==void 0&&!N.sourceName.trim()))throw new Error("Every runner PDF needs readable bytes and a verified SHA-256 source hash.");u2(t);const u=t.map((N,x)=>N.sourceId??`SOURCE_${String(x+1).padStart(2,"0")}`);if(new Set(u).size!==u.length)throw new Error("Each selected PDF must have a unique source ID before the runner can be prepared.");if(t.some(N=>(N.edeRecords??[]).some(x=>!/^[0-9A-F]{32}$/i.test(x.stableId)||typeof x.itemTag!="string"||!x.type.trim()||Object.entries(x.fields??{}).some(([M,R])=>!Hi.includes(M)||typeof R!="string")||!Number.isInteger(x.pageNumber)||x.pageNumber<1||x.pageNumber>N.pageCount)))throw new Error("An EDE link in the AutoCAD runner is invalid. Reopen the EDE record and prepare a fresh runner.");if(t.some(N=>(N.conflictingTags??[]).some(x=>typeof x!="string")))throw new Error("The runner duplicate-tag registry is invalid.");const g=new Set(t.map(N=>N.titleBlockGroupId?.trim()??""));if(g.size>1)throw new Error("Prepare one AutoCAD runner per group so each batch uses only its own title block.");const p=[...g][0]??"";if(p){if(!l||l.groupId!==p)throw new Error("Upload a standalone DWG title block for the selected group before preparing its AutoCAD runner.");const N=new Set(t.map(M=>M.discipline));if(N.size!==1)throw new Error("Prepare separate PFD and P&ID runners so each workspace keeps its own shared title block.");if(l.workspaceType!==[...N][0])throw new Error(`The selected title block belongs to ${l.workspaceType}; choose the matching workspace title block.`);if(!(l.content instanceof Uint8Array)||!l.content.length)throw new Error("The selected group title block is not a valid AutoCAD DWG file.");const x=new TextDecoder().decode(l.content.subarray(0,6));if(!/^AC10\d{2}$/.test(x))throw new Error("The selected group title block is not a valid AutoCAD DWG file.");if(l.titleBlockPath!=="PROJECT_TITLE_BLOCK.dwg"||l.xrefName!=="P2DWG_PROJECT_TITLE_BLOCK"||!l.titleBlockId.trim()||!Number.isInteger(l.version)||l.version<1||!Number.isFinite(l.expectedSize.widthMm)||!Number.isFinite(l.expectedSize.heightMm)||l.expectedSize.widthMm<=0||l.expectedSize.heightMm<=0)throw new Error("The project title-block record is incomplete. Save the title block again in the selected workspace.");if(l.expectedSize.widthMm!==An.width||l.expectedSize.heightMm!==An.height)throw new Error("The project title block must use the fixed 841 x 594 mm sheet size.")}else if(l)throw new Error("A project title block can only be used with PDFs from the same selected group.");const m=t.map(N=>N.conversionMode==="basic"?[]:r.filter(x=>(x.discipline===N.discipline||x.discipline==="Shared")&&(x.projectId?x.projectId===N.projectId:!0))),y=[...new Map(m.flat().map(N=>[`${N.blockAssetId}|${N.blockName}|${N.fallbackCategory}`,N])).values()];for(const N of y)if(N.fallbackCategory.trim().toLowerCase()==="valve"){if(!N.wipeoutBoundary)throw new Error(`Valve "${N.blockName}" has no reviewed body mask outline. Re-review the valve in the Legends Library before preparing the AutoCAD runner.`);try{hr(N.wipeoutBoundary.map(([x,M])=>`${x},${M}`).join(";"))}catch(x){throw new Error(`Valve "${N.blockName}" has an invalid reviewed body mask outline. ${x instanceof Error?x.message:"Re-review the valve mask."}`)}}const b=new Set(s.map(N=>N.id));if(y.some(N=>!b.has(N.blockAssetId)))throw new Error("An approved symbol refers to a missing locally extracted block drawing.");if(y.some(N=>!N.targetLayer.trim()||N.targetLayer.trim().toUpperCase()==="0"))throw new Error("Every approved block needs an approved non-zero target CAD layer before the AutoCAD runner can be prepared.");const v=new Map,f=new Map,E=new Map,C=new Map,T=[...new Set(y.map(N=>N.blockAssetId))];T.forEach((N,x)=>{const M=s.find(P=>P.id===N),R=`CAD_SYMBOLS/SYMBOL_${String(x+1).padStart(3,"0")}`;if(M.format==="DXF"){const P=ho(M.content).content,B=new nf(P).nativeAssetInfo();f.set(N,`${R}.dxf`),v.set(N,`${R}.dxf`),E.set(N,B.requiredShapeFonts),C.set(N,P)}else v.set(N,`${R}.dwg`),f.set(N,`${R}.dwg`),E.set(N,[])});const S=jv(t),A={schemaVersion:1,runnerBuildVersion:Xr,pdfs:t.map((N,x)=>({sourceId:N.sourceId??`SOURCE_${String(x+1).padStart(2,"0")}`,sourceFile:`SOURCE_${String(x+1).padStart(2,"0")}.pdf`,originalName:N.originalName??N.sourceName??`PDF ${x+1}`,conversionMode:N.conversionMode==="basic"?"BASIC_PDF":"MAPPED",originalAlias:N.sourceName??`PDF ${x+1}`,sha256:N.sourceHash.toLowerCase(),pageCount:N.pageCount,pageOutputs:S[x].map((M,R)=>({page:R+1,outputDwg:M,drawingName:N.pageDrawingNames?.[R]??null,namingStatus:N.drawingNumbersReviewed?"CONFIRMED_DRAWING_NUMBER":N.pageDrawingNames?.[R]?"DETECTED_LABEL":"FALLBACK_REVIEW"}))}))},I=[{path:"RUN_BATCH.lsp",content:new Uint8Array},{path:"batch_manifest.json",content:new TextEncoder().encode(JSON.stringify(A,null,2))},{path:"VERIFY_BATCH.ps1",content:new TextEncoder().encode(U2())},...l?[{path:"PROJECT_TITLE_BLOCK.dwg",content:l.content},{path:"PROJECT_TITLE_BLOCK_SCOPE.txt",content:new TextEncoder().encode(P2(l))}]:[],...s.filter(N=>T.includes(N.id)).map(N=>({path:f.get(N.id),content:C.get(N.id)??N.content})),...y.length?[{path:"CAD_BLOCK_GEOMETRY_INDEX.json",content:new TextEncoder().encode(JSON.stringify({schemaVersion:1,localOnly:!0,note:"Descriptors are local geometry data, not validated match signatures. Missing or empty descriptors require re-importing the extraction ZIP with its overview DXF or reviewing unsupported geometry.",blocks:y.map(N=>{const x=s.find(B=>B.id===N.blockAssetId),M=x?.geometryDescriptor??null,P=!!(M?.primitives.length&&M.bounds)?"INDEXED":x?.geometryIndexError??(M?"EMPTY_OR_UNSUPPORTED":"OVERVIEW_DXF_REQUIRED");return{blockAssetId:N.blockAssetId,blockName:N.blockName,category:N.fallbackCategory,discipline:N.discipline,targetLayer:N.targetLayer,targetLayerRules:o.find(B=>B.category==="layer"&&B.name.trim().toLowerCase()===N.targetLayer.trim().toLowerCase())?.detail??null,projectScope:N.projectId?"project":"company",indexStatus:P,indexError:x?.geometryIndexError??null,geometry:M}})},null,2))}]:[],...t.flatMap((N,x)=>{const M=String(x+1).padStart(2,"0"),R=m[x].filter(ce=>(ce.discipline===N.discipline||ce.discipline==="Shared")&&(ce.projectId?ce.projectId===N.projectId:!0)&&ce.blockAssetId&&v.has(ce.blockAssetId)).map(ce=>{const ve=v.get(ce.blockAssetId),se=ve.split("/").at(-1)?.replace(/\.(?:dwg|dxf)$/i,"")??"APPROVED_SYMBOL",k=s.find(G=>G.id===ce.blockAssetId)?.geometryDescriptor;return{...ce,blockName:se,sourcePath:ve,requiredShapeFonts:E.get(ce.blockAssetId)??[],autoPlacementSignature:k?Dv(k):null}}),P=o.filter(ce=>(ce.discipline===N.discipline||ce.discipline==="Shared")&&(ce.projectId?ce.projectId===N.projectId:!0)),B=N.conversionMode==="basic",ne=B?ab(P,N.projectId):nb(P,N.projectId,N.requireLegendsLibrary),te=B?G2(r,s,N.discipline,N.projectId):[];if(!B&&N.requireLegendsLibrary){const ce=["f_Pipe_Pri","f_Inst","f_gen_Text"].filter(ve=>!ne.some(se=>se.category==="layer"&&se.name.toUpperCase()===ve.toUpperCase()));if(ce.length)throw new Error(`LEGENDS_LIBRARY_INCOMPLETE: required reviewed layers are missing: ${ce.join(", ")}. No approximate layer defaults were substituted.`)}const F=R.find(ce=>!ne.some(ve=>ve.category==="layer"&&ve.name.toLowerCase()===ce.targetLayer.toLowerCase()));if(F)throw new Error(`Approved CAD layer "${F.targetLayer}" is not included in this runner page's approved standards.`);return[{path:`DOC_${M}.lsp`,content:new TextEncoder().encode($2(x+1,N.pageCount,R,ne,B?[]:N.edeRecords??[],B?[]:uo(N.attributeRules??[]),B?[]:N.conflictingTags??[],N.requireLegendsLibrary??!1,B,te))},{path:`SOURCE_${M}.pdf`,content:N.pdfBytes}]})];I.push({path:"CAD_STANDARDS_MANIFEST.json",content:new TextEncoder().encode(JSON.stringify({schemaVersion:1,localOnly:!0,fontPolicy:t.every(N=>N.conversionMode==="basic")?"PDF_ORIGINAL":t.some(N=>N.conversionMode==="basic")?"DOCUMENT_SPECIFIC":"ARIAL_NARROW",sheetSizeMm:An,documents:t.map((N,x)=>{const M=o.filter(P=>(P.discipline===N.discipline||P.discipline==="Shared")&&(!P.projectId||P.projectId===N.projectId)),R=N.conversionMode==="basic"?ab(M,N.projectId):nb(M,N.projectId,N.requireLegendsLibrary);return{documentNumber:x+1,discipline:N.discipline,fontPolicy:N.conversionMode==="basic"?"PDF_ORIGINAL":"ARIAL_NARROW",policy:N.conversionMode==="basic"?"BASIC_PDF_NO_COMPANY_MAPPING":N.requireLegendsLibrary?"STRICT_LEGENDS_LIBRARY":"COMPATIBILITY_DEFAULTS",deferredGlobalStandards:lf.filter(P=>!R.some(B=>B.category==="linetype"&&B.projectId&&B.name.trim().toUpperCase()===P)).map(P=>({category:"linetype",name:P,reason:"USER_WITHDRAWN_PENDING_TRACING_SOURCE"})),counts:Object.fromEntries(["layer","linetype","textStyle","dimensionStyle"].map(P=>[P,R.filter(B=>B.category===P).length])),standards:R}})},null,2))});const L=B2(t,I);return I[0].content=new TextEncoder().encode(F2(t,l,L)),I.push({path:"README_LOCAL_AUTOCAD.txt",content:new TextEncoder().encode(z2(t,!!l))}),I}function H2(t,r=[],s=[],o=[],l,u){return aT(Y2(t,r,s,o,l),u)}const Mv={name:Mp,category:"layer",detail:`color=${qv};lineweight=-3;linetype=CONTINUOUS`,discipline:"Shared"},$v=[Mv,{name:"f_Pipe_Inline",category:"layer",detail:"color=60;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Equip",category:"layer",detail:"color=80;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Equip_Int",category:"layer",detail:"color=74;lineweight=-3;linetype=HIDDEN2",discipline:"Shared"},{name:"f_gen_Text",category:"layer",detail:"color=50;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"ATT_HID",category:"layer",detail:"color=11;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Misc",category:"layer",detail:"color=9;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Inst",category:"layer",detail:"color=115;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Elec",category:"layer",detail:"color=115;lineweight=-3;linetype=HIDDEN2",discipline:"Shared"},{name:"f_Vendor",category:"layer",detail:"color=164;lineweight=-3;linetype=CENTER2",discipline:"Shared"},{name:"f_Batt_Lim",category:"layer",detail:"color=194;lineweight=-3;linetype=PHANTOM2",discipline:"Shared"},{name:"f_gen_Hatch",category:"layer",detail:"color=7;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"FIRE",category:"layer",detail:"color=22;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"F_FIRE_SAFETY",category:"layer",detail:"color=1;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"}],V2=[{name:"HIDDEN2",category:"linetype",detail:"description=Hidden (.5x);patternLength=4.7625;pattern=(3.175,-1.5875);patternFlags=(0,0)",discipline:"Shared"},{name:"CENTER2",category:"linetype",detail:"description=Center (.5x);patternLength=28.575;pattern=(19.05,-3.175,3.175,-3.175);patternFlags=(0,0,0,0)",discipline:"Shared"},{name:"PHANTOM2",category:"linetype",detail:"description=Phantom (.5x);patternLength=31.75;pattern=(15.875,-3.175,3.175,-3.175,3.175,-3.175);patternFlags=(0,0,0,0,0,0)",discipline:"Shared"}];function $p(t){return`${t.category}:${t.name.trim().toUpperCase()}`}function ab(t,r){const s=new Map,o=l=>(l.projectId===r&&l.projectId?2:0)+(l.discipline==="Shared"?0:1);for(const l of[...$v,...t]){if(l.category!=="layer"||l.projectId&&l.projectId!==r)continue;const u=l.name.trim();if(!u||u==="0")continue;const g=l.detail.match(/(?:^|;)color=(\d+)/i)?.[1];if(!g)continue;const p=Number(g);if(!Number.isInteger(p)||p<1||p>255)continue;const m=l.detail.match(/(?:^|;)lineweight=(-?\d+)/i)?.[1],y=m!==void 0?Number(m):-3;if(!([-3,-2,-1].includes(y)||Number.isInteger(y)&&y>=0&&y<=211))continue;const v={...l,name:u,detail:`color=${p};lineweight=${y};linetype=CONTINUOUS`},f=$p(v),E=s.get(f);(!E||o(v)>=o(E))&&s.set(f,v)}return[...s.values()]}function G2(t,r,s,o){const l=[];for(const u of t){if(u.fallbackCategory.trim().toLowerCase()!=="valve"||u.discipline!==s&&u.discipline!=="Shared"||u.projectId&&u.projectId!==o||!u.wipeoutBoundary?.length||!u.blockAssetId)continue;try{hr(u.wipeoutBoundary.map(([C,T])=>`${C},${T}`).join(";"))}catch{continue}const g=r.find(C=>C.id===u.blockAssetId)?.geometryDescriptor;if(!g?.bounds)continue;const p=Dv(g);if(!p)continue;const m=g.bounds.maxX-g.bounds.minX,y=g.bounds.maxY-g.bounds.minY,b=Math.max(m,y);if(!Number.isFinite(b)||b<=1e-6)continue;const v=(g.bounds.minX+g.bounds.maxX)/2,f=(g.bounds.minY+g.bounds.maxY)/2,E=u.wipeoutBoundary.map(([C,T])=>[(C-v)/b,(T-f)/b]);l.push({...u,sourcePath:"",autoPlacementSignature:p,normalizedMaskBoundary:E})}return l}function nb(t,r,s=!1){const o=s?[]:[...$v,...V2],l=new Map;for(const p of o)l.set($p(p),p);const u=new Map,g=p=>(p.projectId===r&&p.projectId?2:0)+(p.discipline==="Shared"?0:1);for(const p of t){if(p.projectId&&p.projectId!==r||cf(p))continue;const m=$p(p),y=u.get(m);if(y&&g(y)===g(p)&&y.detail!==p.detail)throw new Error(`Conflicting approved Legends ${p.category} records named "${p.name}". No arbitrary record was selected.`);(!y||g(p)>g(y))&&u.set(m,p)}for(const[p,m]of u)l.set(p,m);return[...l.values()].map(X2)}function X2(t){if(t.category!=="layer"||t.name.trim().toLowerCase()!==Mv.name.toLowerCase())return t;const r=t.detail.split(";").map(o=>o.trim()).filter(Boolean),s=r.findIndex(o=>/^linetype\s*=/i.test(o));return s>=0?r[s]="linetype=CONTINUOUS":r.push("linetype=CONTINUOUS"),{...t,detail:r.join(";")}}function rb(t,r){const s=t.match(new RegExp(`(?:^|;)${r}=\\(([^)]*)\\)`,"i"));if(!s)return null;const o=s[1].trim();return!o||/^nil$/i.test(o)?[]:o.split(/[\s,]+/)}function W2(t,r){const s=t.match(new RegExp(`(?:^|;)${r}=(.*?)(?=;[A-Za-z][A-Za-z0-9_]*=|$)`,"i"));if(!s)return null;const o=[],l=/\(\s*(\d+)\s*\.\s*(?:"((?:\\.|[^"])*)"|([^\s)]+))\s*\)/g;let u;for(;(u=l.exec(s[1]))!==null;){const g=u[2]===void 0?u[3]:u[2].replaceAll('\\"','"').replaceAll("\\\\","\\");o.push({code:Number(u[1]),value:g})}return o}function sb(t,r){let s=0;for(const l of`${t.toUpperCase()}|${r?.toUpperCase()??""}`)s=s*31+l.charCodeAt(0)>>>0;return`P2DWG_${t.toUpperCase().replace(/[^A-Z0-9_-]/g,"_").slice(0,16)||"SHAPE"}_${s.toString(36).toUpperCase()}`}function Fv(t,r){const s=rb(r,"pattern"),o=rb(r,"patternFlags")??[];if(!s?.length||o.length>0&&o.length!==s.length)return null;const l=s.map(Number),u=o.map(Number);if(l.some(S=>!Number.isFinite(S))||l.every(S=>S===0)||l.reduce((S,A)=>S+Math.abs(A),0)<=0||u.some(S=>!Number.isInteger(S)))return null;const g=W2(r,"complexData"),p=new Map,m=/\(\s*"((?:\\.|[^"])*)"\s*\.\s*"((?:\\.|[^"])*)"\s*\)/g,y=r.match(/(?:^|;)shapeFonts=(.*)$/i);let b;if(y)for(;(b=m.exec(y[1]))!==null;)p.set(b[1].replaceAll('\\"','"').toUpperCase(),b[2].replaceAll('\\"','"'));const v=[];let f=0;for(let S=0;S<l.length;S+=1){const A=u[S]??0;let I=g?.findIndex((ue,we)=>we>=f&&ue.code===49)??-1;if(I<0||!g){if(A!==0)return null;v.push({length:l[S],flags:0,kind:"simple"});continue}const L=g[I];if(Math.abs(Number(L.value)-l[S])>1e-8)return null;const N=g[I+1];if(!N||N.code!==74)return null;const x=Number(N.value);if(!Number.isInteger(x)||x!==A)return null;if(f=I+2,x===0){v.push({length:l[S],flags:0,kind:"simple"});continue}if(!Number.isSafeInteger(x)||x<0)return null;const M=(x&2)===2,R=(x&4)===4;if(M===R)return null;const P=ue=>{for(;f<g.length&&g[f].code!==ue&&g[f].code!==49;)f+=1;if(f>=g.length||g[f].code!==ue)return null;const we=g[f].value;return f+=1,we},B=P(75),ne=B===null?Number.NaN:Number(B),te=P(340),F=Number(P(46)),ce=Number(P(50)),ve=Number(P(44)),se=Number(P(45)),k=M?P(9):null,G=te?p.get(te.toUpperCase()):void 0;if(!Number.isInteger(ne)||R&&ne<=0||M&&ne!==0||!te||!G||![F,ce,ve,se].every(Number.isFinite)||F<=0||R&&!/^[a-z0-9_.-]+\.shx$/i.test(G)||M&&!/^[a-z0-9 _.-]+$/i.test(G))return null;if(M){if(!k?.trim())return null;v.push({length:l[S],flags:x,kind:"text",text:k,styleName:sb(t,G),fontFile:G,scale:F,rotation:ce,offsetX:ve,offsetY:se})}else v.push({length:l[S],flags:x,kind:"shape",shapeNumber:ne,styleName:sb(t,G),shapeFile:G,scale:F,rotation:ce,offsetX:ve,offsetY:se})}const E=l.reduce((S,A)=>S+Math.abs(A),0),C=r.match(/(?:^|;)patternLength=([^;]+)/i)?.[1],T=C===void 0?E:Number(C);return!Number.isFinite(T)||T<=0||Math.abs(T-E)>Math.max(1e-7,E*1e-7)?null:{patternLength:T,segments:v}}function K2(t){const r=new Set(["CONTINUOUS","BYLAYER","BYBLOCK"]),s=new Map(t.filter(o=>o.category==="linetype").map(o=>[o.name.trim().toUpperCase(),o]));for(const o of t.filter(l=>l.category==="layer")){const l=o.detail.match(/(?:^|;)linetype=([^;]+)/i)?.[1]?.trim();if(!l||r.has(l.toUpperCase()))continue;const u=s.get(l.toUpperCase());if(!u||!Fv(u.name,u.detail))throw new Error(`Layer "${o.name}" requires linetype "${l}", but its complete supported definition is not approved. Review/re-extract that linetype first; the runner will not silently substitute Continuous.`)}}function Be(t){return`"${t.replaceAll("\\","\\\\").replaceAll('"','\\"')}"`}function ms(t){if(!Number.isFinite(t))throw new Error("An approved block has a non-finite geometry signature. Re-index it before preparing the runner.");return Number(t.toFixed(8)).toString()}function Z2(t,r){return t===null||t.has(r)}function Q2(t,r){return r===null?[...t]:t.filter(s=>r.has(s))}function J2(t,r,s){const o=new Set(t??r);return o.has(s)?o.delete(s):o.add(s),o}function eD(t,r,s){if(t===null)return null;const o=new Set(s),l=new Set([...t].filter(u=>o.has(u)));for(const u of s)r.has(u)||l.add(u);return l}const fa=(t,r,s="")=>t.find(o=>o.code===r)?.value.trim()??s,vi=t=>`"${t.replaceAll("\\","\\\\").replaceAll('"','\\"')}"`,np=t=>t.replaceAll("\\","/").split("/").at(-1)??t,Ri=t=>{const r=Number(t);if(!t.trim()||!Number.isFinite(r))throw new Error("Legends DXF contains an invalid numeric table property.");return r},tD=t=>t>=40&&t<=99&&t!==70||t>=140&&t<=149||t>=170&&t<=179||t>=270&&t<=299||t>=370&&t<=389||t>=420&&t<=429||t>=440&&t<=459,aD=t=>t.code>=50&&t.code<=58?Ri(t.value)*Math.PI/180:Ri(t.value),ob=t=>`(${t.code} . ${aD(t)})`;function nD(t,r){const s=new nf(t),o=[...s.tables.values()].flatMap(p=>p.records),l=new Map(o.map(p=>[fa(p,fa(p,0)==="DIMSTYLE"?105:5).toUpperCase(),p])),u=[],g=(p,m,y)=>{u.push({category:p,name:m,detail:y,discipline:r.discipline,sourceId:r.id})};for(const p of s.tables.get("LAYER")?.records??[]){const m=fa(p,2);if(fa(p,420))throw new Error(`Legends layer "${m}" uses TrueColor; explicit ACI conversion approval is required instead of silently dropping its color.`);g("layer",m,s.layerDetails(m))}for(const p of s.tables.get("STYLE")?.records??[]){const m=fa(p,2);m&&g("textStyle",m,`font=${np(fa(p,3))};bigfont=${np(fa(p,4))};height=${fa(p,40,"0")};width=${fa(p,41,"1")};oblique=${Ri(fa(p,50,"0"))*Math.PI/180}`)}for(const p of s.tables.get("LTYPE")?.records??[]){if(cf({category:"linetype",name:fa(p,2)}))continue;const m=p.filter(f=>f.code===49).map(f=>Ri(f.value)),y=p.filter(f=>f.code===74).map(f=>Ri(f.value)),b=p.filter(f=>[9,40,44,45,46,49,50,73,74,75,340].includes(f.code)).map(f=>[9,340].includes(f.code)?`(${f.code} . ${vi(f.value.trim())})`:ob(f)),v=p.filter(f=>f.code===340).map(f=>{const E=l.get(f.value.trim().toUpperCase());if(!E)throw new Error(`Legends linetype "${fa(p,2)}" has an unresolved complex-linetype style reference.`);return`(${vi(f.value.trim())} . ${vi(np(fa(E,3)))})`});g("linetype",fa(p,2),`description=${fa(p,3).replaceAll(";"," ")};patternLength=${fa(p,40,"0")};pattern=(${m.join(" ")});patternFlags=(${y.join(" ")});complexData=(${b.join(" ")});shapeFonts=(${v.join(" ")})`)}for(const p of s.tables.get("DIMSTYLE")?.records??[]){const m=[],y=[],b=[];let v=!1;for(const f of p){if(f.code===1001){v=!0;continue}if(!(v&&f.code>=1e3&&f.code<=1071)&&(v=!1,![-1,0,2,5,70,100,102,105,330].includes(f.code)))if(tD(f.code))m.push(ob(f));else if([3,4].includes(f.code))m.push(`(${f.code} . ${vi(f.value)})`);else if(f.code>=340&&f.code<=347){const E=l.get(f.value.trim().toUpperCase()),C=E?fa(E,2):"";C?y.push(`(${f.code} . ${vi(C)})`):b.push(f.code)}else b.push(f.code)}g("dimensionStyle",fa(p,2),`format=DXF_PROPERTIES_V1;recordComplete=1;dxfData=(${m.join(" ")});resources=(${y.join(" ")});unsupportedCodes=(${b.join(" ")})`)}return u}async function ib(t,r,s,o,l){const u=o.filter(E=>E.category==="company-standard"&&E.format==="DXF"&&["Shared",s].includes(E.discipline)),g=u.filter(E=>E.standardsMaster),p=g.length?g:u.length===1?u:[],m=cv(p.length?{...t,companyItems:[]}:t,r,s).map(E=>{const C=T=>E.fields.find(S=>S.label===T)?.value.trim()??"";return{name:C("CAD name"),category:E.category,detail:C("Extracted details"),discipline:C("Source discipline"),libraryItemId:E.id,sourceId:C("Source drawing ID"),...E.projectId?{projectId:E.projectId}:{}}});if(!p.length){if(u.length>1)throw new Error("LEGENDS_SOURCE_REQUIRED: select one or more saved DXFs as global Legends masters once in the Legends Library. The selected standards will be combined for every matching project.");return BS(t,r,s),m.filter(E=>!cf(E))}const y=new Map,b=E=>`${E.category}:${E.name.toUpperCase()}`,v=E=>E.discipline===s?1:0;for(const E of p){if(E.bytes>50*1024*1024)throw new Error(`The selected Legends DXF "${E.label}" exceeds the supported 50 MB table-reader limit.`);const C=nD(await l(E.id),E);for(const T of C){const S=b(T),A=y.get(S);if(A){const L=A.detail!==T.detail?[...new Set([...A.conflictSourceIds??[],...A.sourceId?[A.sourceId]:[],E.id])]:A.conflictSourceIds,N=v(T)>=v(A)?T:A;y.set(S,{...N,...L?.length?{conflictSourceIds:L}:{}})}else y.set(S,T)}}const f=new Map(y);for(const E of m)r&&E.projectId===r&&f.set(b(E),E);return[...f.values()]}function rD(t,r,s=""){const o=t.filter(y=>y.reviewStatus==="reviewed"&&y.sourceKind==="extracted-dwg"&&(y.scope!=="project"||!!(s&&y.projectId===s))),l=(y,b)=>y.fields.find(v=>v.label===b)?.value?.trim()??"",u=o.filter(y=>[r,"Shared"].includes(l(y,"Source discipline"))),g=u.filter(y=>y.category==="layer"&&l(y,"CAD name")&&l(y,"CAD name").toUpperCase()!=="0"),p=new Set(g.map(y=>l(y,"CAD name").toLowerCase()));return{symbols:u.filter(y=>y.category==="symbol"&&["Source drawing ID","Block asset ID","Block name","Fallback category"].every(b=>l(y,b))&&p.has(l(y,"Target CAD layer").toLowerCase())).length,layers:g.length,textStyles:u.filter(y=>y.category==="textStyle").length,otherDisciplineSymbols:o.filter(y=>y.category==="symbol"&&["PFD","P&ID"].includes(l(y,"Source discipline"))&&l(y,"Source discipline")!==r).length}}const Fp=1024*1024,sD=500*Fp;function Br(t){return t<1024?`${t} B`:t<Fp?`${(t/1024).toFixed(1)} KB`:`${(t/Fp).toFixed(1)} MB`}function oD(t){const r=t.type.split(";",1)[0].trim().toLowerCase(),s=t.name.trim().toLowerCase().endsWith(".pdf");return r==="application/pdf"||s}async function iD(t){const[r,s]=await Promise.all([Dn(()=>import("./pdf-TYrZqVzP.js"),[]),Dn(()=>import("./pdf.worker.min-_6FNnbPK.js"),[])]);r.GlobalWorkerOptions.workerSrc=s.default;const o=r.getDocument({data:new Uint8Array(t.slice(0))});try{return(await o.promise).numPages}finally{await o.destroy().catch(()=>{})}}async function lD(t,r){const[s,o]=await Promise.all([Dn(()=>import("./pdf-TYrZqVzP.js"),[]),Dn(()=>import("./pdf.worker.min-_6FNnbPK.js"),[])]);s.GlobalWorkerOptions.workerSrc=o.default;const u=await s.getDocument({data:new Uint8Array(t.slice(0))}).promise;try{const g=[],p=[];for(let m=1;m<=u.numPages;m+=1){r?.(m,u.numPages);const y=await u.getPage(m),b=y.getViewport({scale:1});g.push({width:b.width,height:b.height});const v=await y.getTextContent(),f=[];for(const E of v.items)"str"in E&&f.push({text:E.str,x:E.transform[4],y:E.transform[5],width:E.width,height:E.height||Math.hypot(E.transform[2],E.transform[3])});for(const E of await y.getAnnotations()){const C=E.contentsObj?.str?.trim(),T=E.rect;C&&Array.isArray(T)&&T.length===4&&f.push({text:C,x:T[0],y:T[1],width:Math.abs(T[2]-T[0]),height:Math.abs(T[3]-T[1])||1})}p.push(p2(f)),y.cleanup()}return{pageSizes:g,pageDrawingNames:p}}finally{await u.destroy().catch(()=>{})}}function cD({discipline:t,groups:r,selectedClientId:s,selectedClientLabel:o,onSelectClient:l,onCreateClientFolder:u}){const[g,p]=q.useState([]),[m,y]=q.useState(null),[b,v]=q.useState(!0),[f,E]=q.useState(""),[C,T]=q.useState(0),[S,A]=q.useState([]),[I,L]=q.useState(null),[N,x]=q.useState(null),[M,R]=q.useState(null),[P,B]=q.useState(null),[ne,te]=q.useState(0),[F,ce]=q.useState(1),[ve,se]=q.useState(null),[k,G]=q.useState(""),[ue,we]=q.useState("basic"),[O,ee]=q.useState(""),[z,X]=q.useState([]),[ie,me]=q.useState(0),[Ee,ze]=q.useState(""),[Re,Tt]=q.useState(null),[Me,mt]=q.useState(null),[rt,kt]=q.useState(!1),[Et,Y]=q.useState(!1),[pe,fe]=q.useState(""),[H,he]=q.useState(!1),[Ne,be]=q.useState({technology:"",project:"",client:""}),[De,Je]=q.useState(!1),[$e,Le]=q.useState(""),[it,Se]=q.useState(null),[tt,st]=q.useState(!1),[oa,ea]=q.useState(""),[rn,Da]=q.useState("1"),wt=q.useRef([]),Ot=q.useRef(null),jt=q.useRef(null),ga=q.useRef(null),Ya=q.useRef(null),Ze=q.useRef(!0),ia=q.useRef(!1),Xt=q.useRef(0),qa=q.useRef(new Set),Wt=q.useRef(t);Wt.current=t;const Ha=typeof globalThis.crypto?.subtle<"u",ma=q.useMemo(()=>Xb(r),[r]),Kt=q.useMemo(()=>{const j=new Set(Q2(g.map(ae=>ae.id),m));return g.filter(ae=>j.has(ae.id))},[m,g]),je=q.useMemo(()=>JSON.stringify({discipline:t,runnerMode:ue,mappingProjectId:k,titleBlockGroupId:O,titleBlockId:Me?.titleBlockId??null,titleBlockVersion:Me?.version??null,sourceRevision:ne,sources:Kt.map(j=>[j.id,j.hash,j.alias,j.originalName])}),[t,ue,k,O,Me?.titleBlockId,Me?.version,Kt,ne]);q.useEffect(()=>{!it||it.inputSignature===je||(Se(null),Le("Runner inputs changed. Prepare a new ZIP before downloading the current selection."))},[it,je]),q.useEffect(()=>()=>{it&&URL.revokeObjectURL(it.url)},[it]);const ya=it?.inputSignature===je?it:null;q.useEffect(()=>{!ya||Ya.current===ya.url||(Ya.current=ya.url,jt.current?.click(),Le(`Runner ZIP download started: ${ya.filename} (${Br(ya.bytes)}). Check your browser’s Downloads list.`))},[ya]);const la=()=>y(null),Rt=()=>y(new Set),yt=j=>{y(ae=>J2(ae,g.map(ye=>ye.id),j))},Yt=j=>{j.preventDefault();try{u(Ne),he(!1),be({technology:"",project:"",client:""}),Le(`${t} client folder created and selected. Upload its title block DWG below.`)}catch(ae){Le(ae instanceof Error?ae.message:"The client folder could not be created.")}};q.useEffect(()=>{if(ee(s),!s){G("");return}try{const j=Tn();G(j.projects[s]?s:"")}catch{G("")}},[s]);const qt=q.useCallback((j,ae)=>{if(!Ze.current)return;Xt.current+=1;const ye=Xt.current;A(xe=>[...xe.slice(-5),{id:ye,kind:j,text:ae}])},[]);q.useEffect(()=>{const j=()=>{try{const ae=Tn(),ye=s&&ae.projects[s]?[s]:[];X(ye.map((xe,Ce)=>({id:xe,label:ma.find(ke=>ke.id===xe)?.label??`Project ${String(Ce+1).padStart(2,"0")}`}))),Tt(rD([...ae.companyItems,...k?ae.projects[k]?.items??[]:[]],t,k)),ze(new Date().toLocaleTimeString())}catch(ae){Tt(null),qt("error",ae instanceof Error?ae.message:"The approved CAD library could not be loaded.")}};return j(),window.addEventListener("focus",j),window.addEventListener("storage",j),window.addEventListener(Pi,j),()=>{window.removeEventListener("focus",j),window.removeEventListener("storage",j),window.removeEventListener(Pi,j)}},[qt,ma,t,k,ie,s]),q.useEffect(()=>{let j=!0;return mt(null),fe(""),O?(kt(!0),Iy(O,t).then(ae=>{j&&mt(ae)}).catch(ae=>{j&&fe(ae instanceof Error?ae.message:"The local project title block could not be read.")}).finally(()=>{j&&kt(!1)}),()=>{j=!1}):(kt(!1),()=>{j=!1})},[t,O]),q.useEffect(()=>{O&&!ma.some(j=>j.id===O)&&(ee(""),mt(null),fe(""))},[ma,O]);const Mt=q.useCallback(async()=>{try{const[j,ae]=await Promise.all([hc(t),MA()]);if(!Ze.current||Wt.current!==t)return;const ye=j.map(Ce=>Ce.id),xe=qa.current;y(Ce=>eD(Ce,xe,ye)),qa.current=new Set(ye),p(j),T(ae),E("")}catch(j){Ze.current&&E(j instanceof Error?j.message:"Saved PDFs could not be loaded.")}finally{Ze.current&&v(!1)}},[t]),Rn=async(j,ae,ye,xe)=>{await tc(j.id,{analysisStatus:"extracting",analysisPagesDone:0,analysisRecordCount:0,analysisMessage:"",autocadStatus:"not-connected"}),Ze.current&&await Mt();let Ce;try{Ce=await e2(ae,xe,ye)}catch(Ft){throw ye()?Ft:new sa("cancelled","EDE extraction paused.")}if(!ye())throw new sa("cancelled","EDE extraction paused.");await FA(j.id,Ce.pageText);const ke=JA(Ce.pageText),at=l2(t==="PFD"?"pfd":"pid",{id:j.id,alias:j.alias},[...Ce.candidates,...ke]);Ze.current&&te(Ft=>Ft+1);const It=Ce.pageText.some(Ft=>Ft.searchableText.trim()||Ft.ocrTiles.some(xt=>xt.trim())),La=at.recordCount||It?"needs-review":"no-tags";return await tc(j.id,{analysisStatus:La,analysisPagesDone:Ce.pages,analysisRecordCount:at.recordCount,analysisMessage:Ce.ocrPages?`Page text and OCR from ${Ce.ocrPages} page(s) are saved locally. ${Ce.candidates.length} tag candidate(s) and ${ke.length} note(s) need review.`:`Page text is saved locally. ${Ce.candidates.length} tag candidate(s) and ${ke.length} note(s) need review.`,autocadStatus:"not-connected"}),{...at,tagCount:Ce.candidates.length,noteCount:ke.length}};q.useEffect(()=>{Ze.current=!0,v(!0),R(null),ce(1),Mt();const j=()=>{Mt()};return window.addEventListener("focus",j),()=>{window.removeEventListener("focus",j),Ze.current=!1,wt.current.forEach(ae=>{ae.cancelled=!0}),wt.current=[]}},[Mt]),q.useEffect(()=>{if(ia.current)return;const j=new URLSearchParams(window.location.search).get("pdf"),ae=g.find(Ce=>Ce.id===j);if(!ae)return;const ye=new URLSearchParams(window.location.search).get("record");ye&&B(ye),ia.current=!0,R(ae.id);const xe=Number(new URLSearchParams(window.location.search).get("page"));ce(Number.isInteger(xe)&&xe>=1&&xe<=ae.pageCount?xe:1),window.setTimeout(()=>document.querySelector('[data-testid="panel-source-page"]')?.scrollIntoView({behavior:"smooth",block:"center"}),100)},[g]);const gr=async(j,ae,ye)=>{const xe=t,Ce=()=>!j.cancelled&&Ze.current&&Wt.current===xe;j.state="working";try{if(j.file.size>kp)throw new sa("too-large","A PDF is larger than 100 MB and was skipped.");const ke=await j.file.arrayBuffer();if(!Ce())return;let at;try{at=await iD(ke)}catch(Ft){const xt=Ft?.name;throw xt==="PasswordException"?new Error("A PDF is password-protected. Remove the password and add it again."):xt==="InvalidPDFException"||xt==="FormatError"?new Error("A file is not a valid PDF, or it is damaged."):new Error("A PDF could not be read. It may be damaged.")}if(!Ce())return;if(at<1)throw new Error("A PDF has no pages.");let It;try{It=await Ky(ke)}catch{throw new Error("Duplicate check is not supported in this browser, so the PDF was not saved.")}if(!Ce())return;const La=await $A({discipline:xe,bytes:ke,pageCount:at,hash:It,originalName:j.file.name},Ce);ae.pagesDone+=at,Ze.current&&(L({total:ye,done:ae.done,pagesDone:ae.pagesDone,active:1,phase:"extracting",currentAlias:La.alias,pageNow:0,pageTotal:at}),await Mt());try{const Ft=await Rn(La,ke,Ce,(xt,Ln)=>{Ze.current&&L(Vn=>Vn&&{...Vn,phase:"extracting",currentAlias:La.alias,pageNow:xt,pageTotal:Ln})});Ce()&&qt("info",`${La.alias}: ${Ft.tagCount} tag candidate(s) and ${Ft.noteCount} PDF note(s) were added to EDE for review. Full page text is saved locally; AutoCAD is not connected.`)}catch(Ft){const xt=Ft instanceof sa&&Ft.code==="cancelled",Ln=xt?"Extraction paused. Resume it from this saved PDF.":Zy(Ft);await tc(La.id,{analysisStatus:xt?"paused":"failed",analysisMessage:Ln}).catch(()=>{}),!xt&&Ce()&&qt("error",`${La.alias}: ${Ln}`)}j.state="done",Ze.current&&await Mt()}catch(ke){j.state="failed",!(ke instanceof sa&&ke.code==="cancelled")&&Ce()&&qt("error",ke instanceof Error?ke.message:"A PDF could not be added.")}finally{ae.done+=1,Ze.current&&L(ke=>ke&&{...ke,total:ye,done:ae.done,pagesDone:ae.pagesDone,active:0})}},Ia=j=>{if(I||b||f||!j.length)return;const ae=j.filter(oD);if(ae.length<j.length&&qt("error",`${j.length-ae.length} file(s) skipped. Choose PDF files only.`),!ae.length)return;const ye=ae.map(at=>({id:++Xt.current,file:at,cancelled:!1,state:"queued"}));wt.current=[...wt.current,...ye];const xe={done:0,pagesDone:0};L({total:ye.length,done:0,pagesDone:0,active:0,phase:"checking"});let Ce=0;(async()=>{for(;Ce<ye.length&&Ze.current;){const at=ye[Ce++];if(at.cancelled){xe.done+=1;continue}await gr(at,xe,ye.length)}})().then(()=>{if(wt.current=wt.current.filter(It=>!ye.includes(It)),!Ze.current)return;const at=ye.filter(It=>It.state==="done").length;at&&qt("info",`${at} PDF(s) saved on this device. Check each PDF's EDE status below; AutoCAD is not connected.`),L(null)})},_n=async j=>{if(!(I||N)){x(j.id),L({total:1,done:0,pagesDone:0,active:1,phase:"extracting",currentAlias:j.alias,pageNow:0,pageTotal:j.pageCount});try{const ae=await yi(j.id),ye=await Rn(j,ae,()=>Ze.current,(xe,Ce)=>{Ze.current&&L(ke=>ke&&{...ke,phase:"extracting",pageNow:xe,pageTotal:Ce})});qt("info",`${j.alias}: ${ye.tagCount} tag candidate(s) and ${ye.noteCount} PDF note(s) were added to EDE for review. Full page text is saved locally; AutoCAD is not connected.`)}catch(ae){const ye=Zy(ae);await tc(j.id,{analysisStatus:"failed",analysisMessage:ye}).catch(()=>{}),qt("error",`${j.alias}: ${ye}`)}finally{L(null),x(null),await Mt()}}},Wr=()=>{wt.current.forEach(j=>{j.state!=="done"&&(j.cancelled=!0)}),qt("info","Remaining imports were cancelled. Finished files stay saved.")},In=async j=>{se(null);try{await rf([j]),M===j&&R(null),await Mt()}catch{qt("error","The PDF could not be deleted from local storage.")}},hn=async()=>{se(null),wt.current.forEach(j=>{j.cancelled=!0});try{await UA(t),R(null),await Mt()}catch{qt("error","Saved PDFs could not be cleared.")}},Hn=async j=>{try{const ae=await yi(j.id),ye=URL.createObjectURL(new Blob([ae],{type:"application/pdf"})),xe=document.createElement("a");xe.href=ye,xe.download=`original-source-${t==="PFD"?"pfd":"pid"}-pdf-${j.aliasNumber}.pdf`,document.body.appendChild(xe),xe.click(),xe.remove(),setTimeout(()=>URL.revokeObjectURL(ye),4e3)}catch{qt("error","The original PDF could not be read for download.")}},gn=async j=>{if(!(!j||!O)){if(j.size>uv){fe("The project title block is larger than the 100 MB local upload limit."),Ot.current&&(Ot.current.value="");return}if(Me&&!window.confirm("Replace the saved title block for this project in this browser? The previous local file will be replaced.")){Ot.current&&(Ot.current.value="");return}Y(!0),fe("");try{await cT(O,t,j.name,new Uint8Array(await j.arrayBuffer())),mt(await Iy(O,t)),fe("Title block saved for this group in this browser.")}catch(ae){fe(ae instanceof Error?ae.message:"The project title block could not be saved locally.")}finally{Y(!1),Ot.current&&(Ot.current.value="")}}},_t=async()=>{if(!(!O||!Me)&&window.confirm("Remove this client folder title block from this browser? Existing generated DWGs are not changed.")){fe("");try{await dT(O,t),mt(null),fe("Group title block removed from this browser.")}catch(j){fe(j instanceof Error?j.message:"The project title block could not be removed.")}}},Ds=async()=>{if(!Kt.length){Le("Select at least one PDF to include in the AutoCAD runner.");return}if(!O){Le("Choose the project folder and its saved title block. Every drawing page needs the shared title-block XREF for automatic scaling.");return}if(I!==null||De||Et||b||f)return;Je(!0),Se(null);const j=async ae=>{Ze.current&&(Le(ae),await new Promise(ye=>window.setTimeout(ye,0)))};try{await j("Checking selected PDFs and project title block…");const ae=Kt.reduce((et,qe)=>et+qe.size,0);await j("Reading the saved project title block…");const ye=O?await lT(O,t):null;if(!ye)throw new Error("Upload a standalone DWG title block for the selected client folder before preparing its AutoCAD runner.");if(ae+(ye?.bytes??0)>sD)throw new Error("The saved source PDFs and client title block exceed the 500 MB limit for this local AutoCAD runner package.");const xe=ue==="basic";let Ce=[],ke=[];const at=[];if(xe){await j("Basic mode: loading approved Legends layer colours and confirmed valve masks…");try{const et=Tn();ke=(await ib(et,k||void 0,t,await Ci(),xs)).filter(pt=>pt.category==="layer");const ca=[...et.companyItems,...k?et.projects[k]?.items??[]:[]].filter(pt=>pt.category==="symbol"&&pt.reviewStatus==="reviewed"&&pt.sourceKind==="extracted-dwg"&&[t,"Shared"].includes(pt.fields.find(bt=>bt.label==="Source discipline")?.value?.trim()??"")&&(pt.fields.find(bt=>bt.label==="Fallback category")?.value?.trim().toLowerCase()??"")==="valve");for(const pt of ca){const bt=Lt=>pt.fields.find(Ma=>Ma.label===Lt)?.value?.trim()??"",yn=bt("Source drawing ID"),bn=bt("Block asset ID"),Ye=bt("Block name"),Dt=bt("Target CAD layer"),ta=bt("Source discipline"),Na=bt("Wipeout mask boundary");if(!(!yn||!bn||!Ye||!Na||ta!=="PFD"&&ta!=="P&ID"&&ta!=="Shared"))try{const Lt=hr(Na),Ma=await Dp(bn);if(!Ma.geometryDescriptor?.primitives.length||!Ma.geometryDescriptor.bounds)continue;Ce.push({sourceId:yn,blockAssetId:bn,blockName:Ye,fallbackCategory:"valve",targetLayer:Dt||"0",discipline:ta,wipeoutBoundary:Lt,...pt.scope==="project"&&pt.projectId?{projectId:pt.projectId}:{}}),at.push({id:bn,content:new Uint8Array(0),format:Ma.format??"DWG",geometryDescriptor:Ma.geometryDescriptor})}catch{}}}catch{}}if(!xe){await j("Loading approved Legends and project mappings…");const et=Tn();if(k&&!et.projects[k])throw new Error("That project library is no longer available. Select a current project mapping or use Legends Library only.");Ce=[...et.companyItems,...k?et.projects[k]?.items??[]:[]].filter(Ye=>Ye.category==="symbol"&&Ye.reviewStatus==="reviewed"&&Ye.sourceKind==="extracted-dwg"&&[t,"Shared"].includes(Ye.fields.find(Dt=>Dt.label==="Source discipline")?.value?.trim()??"")).flatMap(Ye=>{const Dt=Xa=>Ye.fields.find(vn=>vn.label===Xa)?.value?.trim()??"",ta=Dt("Source drawing ID"),Na=Dt("Block asset ID"),Lt=Dt("Block name"),Ma=Dt("Fallback category"),Zr=Dt("Target CAD layer"),ba=Dt("Source discipline");if(!ta||!Na||!Lt||!Ma||ba!=="PFD"&&ba!=="P&ID"&&ba!=="Shared")return[];if(!Zr||Zr.toUpperCase()==="0")throw new Error(`Approved block "${Lt}" has no valid target CAD layer. Re-review it and select an approved non-zero layer.`);let Ga;if(Ma.toLowerCase()==="valve"){const Xa=Dt("Wipeout mask boundary");try{Ga=hr(Xa)}catch(vn){throw new Error(`Approved valve "${Lt}" has no valid reviewed body mask. Re-review the valve outline before preparing the AutoCAD runner. ${vn instanceof Error?vn.message:""}`)}}return[{sourceId:ta,blockAssetId:Na,blockName:Lt,fallbackCategory:Ma,targetLayer:Zr,discipline:ba,...Ga?{wipeoutBoundary:Ga}:{},...Ye.scope==="project"&&Ye.projectId?{projectId:Ye.projectId}:{}}]}),await j("Checking the approved Legends layer, text, and linetype standards…"),ke=await ib(et,k||void 0,t,await Ci(),xs);const ca=[...new Set(Ce.map(Ye=>Ye.blockAssetId))];for(const[Ye,Dt]of ca.entries()){await j(`Loading approved CAD block ${Ye+1} of ${ca.length}…`);const[ta,Na]=await Promise.all([pv(Dt),Dp(Dt)]);at.push({id:Dt,content:ta,format:Na.format??"DWG",...Na.geometryDescriptor?{geometryDescriptor:Na.geometryDescriptor}:{}})}const pt=new Map(at.map(Ye=>[Ye.id,Ye])),bt=new Map((await Ci()).map(Ye=>[Ye.id,Ye])),yn=new Map;for(const Ye of Ce){const Dt=pt.get(Ye.blockAssetId)?.geometryDescriptor;if(Dt?.primitives.length&&Dt.bounds)continue;const ta=yn.get(Ye.sourceId)??[];ta.push(Ye),yn.set(Ye.sourceId,ta)}const bn=[];for(const[Ye,Dt]of yn){await j("Checking approved block geometry against its local source drawing…");const ta=bt.get(Ye),Na=Dt.map(Lt=>pt.get(Lt.blockAssetId)).filter(Lt=>!!Lt);if(!ta||ta.format!=="DXF"){for(const Lt of Na)Lt.geometryIndexError=ta?"SOURCE_DWG_REQUIRES_OVERVIEW_DXF":"SOURCE_NOT_AVAILABLE";continue}try{const Lt=await xs(Ye);if(Lt.byteLength>50*1024*1024){for(const ba of Na)ba.geometryIndexError="SOURCE_DXF_TOO_LARGE";continue}const Ma=new TextDecoder("windows-1252").decode(Lt),Zr=fc(Ma,[...new Set(Dt.map(ba=>ba.blockName))]);for(const ba of Dt){const Ga=pt.get(ba.blockAssetId);if(!Ga)continue;const Xa=Zr.get(ba.blockName)?.geometryDescriptor;if(!Xa||!Xa.primitives.length||!Xa.bounds){Ga.geometryIndexError="BLOCK_NOT_FOUND_OR_UNSUPPORTED";continue}Ga.geometryDescriptor=Xa,bn.push({id:Ga.id,sourceId:Ye,blockName:ba.blockName,content:Ga.content,geometryDescriptor:Xa})}}catch{for(const Lt of Na)Lt.geometryIndexError="SOURCE_DXF_UNREADABLE"}}bn.length&&(await j("Saving verified block geometry locally…"),await Ap(bn))}const It=new Map;await j(xe?"Basic mode: retaining original PDF geometry with approved layer colours and confirmed valve masks…":"Linking reviewed EDE records to the selected PDFs…");const La=xe?[]:qi(t==="PFD"?"pfd":"pid"),Ft=kS(La.flatMap(et=>et.rows.map(qe=>({stableId:qe.id,itemTag:qe.itemTag})))),xt=xe?[]:jS(t,k||void 0);for(const et of La)for(const qe of et.rows){if(!qe.sourcePdfId)continue;const mn=new Set([Number(qe.sourcePage),...(qe.sourceLocations??[]).map(ca=>ca.pageNumber)].filter(ca=>Number.isInteger(ca)&&ca>0));for(const ca of mn){const pt=It.get(qe.sourcePdfId)??[];pt.some(bt=>bt.stableId===qe.id&&bt.pageNumber===ca)||(pt.push({stableId:qe.id,itemTag:qe.itemTag,type:qe.type,pageNumber:ca,fields:Object.fromEntries(Hi.map(bt=>[bt,qe[bt]]))}),It.set(qe.sourcePdfId,pt))}}const Ln=[];for(const[et,qe]of Kt.entries()){await j(`Reading PDF ${et+1} of ${Kt.length}: ${qe.alias}…`);const mn=await yi(qe.id),ca=await Ky(mn);if(ca.toLowerCase()!==qe.hash.toLowerCase())throw new Error(`${qe.alias} changed in local storage. Re-upload it before creating the AutoCAD runner.`);const pt=await lD(mn,(bt,yn)=>{Ze.current&&Le(`Reading ${qe.alias} · page ${bt} of ${yn} · detecting drawing number…`)});if(pt.pageSizes.length!==qe.pageCount)throw new Error(`${qe.alias} page count changed. Re-upload it before preparing the runner.`);Ln.push({pageCount:qe.pageCount,pageSizesPoints:pt.pageSizes,pageDrawingNames:pt.pageDrawingNames,pdfBytes:new Uint8Array(mn),sourceHash:ca,sourceId:qe.id,sourceName:qe.alias,originalName:qe.originalName??qe.alias,discipline:t,edeRecords:It.get(qe.id)??[],attributeRules:xt,conflictingTags:Ft,conversionMode:ue,requireLegendsLibrary:!xe,...k?{projectId:k}:{},...O?{titleBlockGroupId:O}:{}})}await j("Building the runner and packaging PDFs in the background…");const Vn=await H2(Ln,Ce,at,ke,ye?{groupId:ye.projectId,workspaceType:ye.workspaceType,titleBlockId:ye.titleBlockId,titleBlockPath:ye.titleBlockPath,xrefName:ye.xrefName,expectedSize:ye.expectedSize,version:ye.version,content:ye.content}:void 0,et=>{Ze.current&&Le(`Packaging runner ZIP · file ${et.fileIndex} of ${et.fileCount} · ${et.path} · ${Br(et.processedBytes)} of ${Br(et.fileBytes)}`)}),Ns=URL.createObjectURL(Vn),yo=Kt.reduce((et,qe)=>et+qe.pageCount,0),Kr=ke.filter(et=>et.conflictSourceIds?.length).length;Se({url:Ns,blob:Vn,filename:f2,version:Xr,bytes:Vn.size,sourceCount:Kt.length,pageCount:yo,inputSignature:je}),Le(`Runner ${Xr} is being downloaded. It contains ${Kt.length} selected PDF(s) and can create ${yo} separate DWG file(s). DWG filenames use automatically detected PDF drawing numbers. Unreadable numbers use temporary names marked FALLBACK_REVIEW in batch_manifest.json; duplicate numbers receive a unique page suffix. `+(xe?"BASIC PDF mode: original imported geometry and selected title block, with approved Legends layer colours (ByLayer) and confirmed valve body masks when available. No tracing/linetype setup, text restyling or block replacement. Visual review remains required. ":`${Ce.filter(et=>(et.discipline===t||et.discipline==="Shared")&&(!et.projectId||et.projectId===k)).length} reviewed symbol mapping(s) and ${ke.length} approved-source Legends layer/text/linetype/dimension standard(s) are included; exact records are in CAD_STANDARDS_MANIFEST.json. No generic layer defaults were substituted.`+(Kr?` ${Kr} duplicate standard definition(s) were merged consistently: discipline-specific sources override Shared, and same-scope conflicts use the later saved source. See conflictSourceIds in CAD_STANDARDS_MANIFEST.json.`:""))+" Each page is uniformly calibrated to the shared title-block XREF frame; no calibration input is requested."+(ye?" The selected client title block is included for 1:1 XREF attachment; keep its output companion DWG beside the generated pages.":""))}catch(ae){Le(ae instanceof Error?ae.message:"The AutoCAD runner could not be prepared. Try a smaller PDF batch."),window.setTimeout(()=>ga.current?.scrollIntoView({behavior:"smooth",block:"center"}),0)}finally{Je(!1)}},mr=async j=>{const ae=Number(rn);if(!Number.isFinite(ae)||ae<=0){ea("Enter a scale multiplier greater than zero.");return}st(!0),ea("Reading PDF vector geometry…");try{const{buildPdfDxfPackage:ye}=await Dn(async()=>{const{buildPdfDxfPackage:It}=await import("./pdf-dxf-export-B1BGy2jz.js");return{buildPdfDxfPackage:It}},[]),xe=await ye((j?[j]:g).map(It=>({aliasNumber:It.aliasNumber,bytes:()=>yi(It.id)})),ae,(It,La,Ft)=>{Ze.current&&ea(`Creating DXF: PDF ${It} · page ${La} of ${Ft}…`)},()=>Ze.current&&Wt.current===t);if(!Ze.current||Wt.current!==t)return;const Ce=URL.createObjectURL(xe.blob),ke=document.createElement("a");ke.href=Ce,ke.download="pdf-dxf-pages.zip",document.body.append(ke),ke.click(),ke.remove(),window.setTimeout(()=>URL.revokeObjectURL(Ce),1e3);const at=xe.reports.length-xe.exported;ea(`${xe.exported} DXF page(s) created${at?`; ${at} page(s) skipped—read the report`:""}. Raw vector output—not a verified exact PDF match. Compare each page with its source; library replacement and engineering scale are not verified.`)}catch(ye){Ze.current&&ea(ye instanceof Error?ye.message:"DXF export failed; no CAD output was confirmed.")}finally{Ze.current&&st(!1)}},$t=q.useMemo(()=>g.find(j=>j.id===M)??null,[g,M]),Va=q.useMemo(()=>{if(!M||!P)return[];try{const ye=qi(t==="PFD"?"pfd":"pid").find(xe=>xe.sourcePdfId===M)?.rows.find(xe=>xe.id===P);return(ye?.sourceLocations??[]).filter(xe=>xe.pageNumber===F).map(xe=>({id:ye.id,label:ye.itemTag,location:xe}))}catch{return[]}},[t,F,M,ne,P]),_=g.reduce((j,ae)=>j+ae.pageCount,0),K=I!==null,ge=Math.min(100,C/Op*100),Pe=f?"The saved PDF list could not be loaded. Resolve the storage warning before preparing the runner.":b?"Wait for the saved PDF list to finish loading.":K?"Finish the current PDF operation before preparing the runner.":rt?"Loading the selected project title block…":Et?"Wait for the project title block to finish saving.":Kt.length?O?Me?null:"Upload and save a standalone DWG title block for the selected project/client folder.":"Select the project/client folder that owns the saved title block.":"Select at least one PDF in “Choose PDFs for AutoCAD” using its Process checkbox (not the delete checkbox).";return c.jsxs("section",{className:"pdf-workflow","aria-labelledby":"pdf-workflow-title","data-testid":"panel-pdf-workflow",children:[c.jsxs("div",{className:"pdf-panel-heading",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"pdf-kicker",children:["PDF INPUT · LOCAL SOURCE FILES · ",t]}),c.jsx("h2",{id:"pdf-workflow-title",children:"Source PDF files"}),c.jsxs("p",{children:["Add PDFs for this ",t," workspace. They stay in this browser and appear as PDF 1, PDF 2, and so on."]})]}),c.jsxs("div",{className:"pdf-actions",children:[c.jsxs("label",{className:"btn primary pdf-add-control","data-testid":"label-add-pdfs",children:[c.jsx(Vm,{size:15})," Add PDFs",c.jsx("input",{type:"file",accept:"application/pdf,.pdf",multiple:!0,"aria-label":"Add PDF files",disabled:K||b||!!f||!Ha,onChange:j=>{Ia(Array.from(j.currentTarget.files??[])),j.currentTarget.value=""},"data-testid":"input-add-pdfs"})]}),c.jsxs("button",{className:"btn subtle",type:"button",onClick:()=>se({type:"all"}),disabled:!g.length,"aria-label":"Clear all saved PDFs","data-testid":"button-clear-pdfs",children:[c.jsx(bs,{size:14})," Clear all"]})]})]}),c.jsxs("div",{className:"pdf-trust-note","data-testid":"text-pdf-local-only",children:[c.jsx(fr,{size:15}),c.jsxs("div",{className:"pdf-trust-copy",children:[c.jsxs("span",{children:[c.jsx("strong",{children:"Saved on this device only."})," PDFs are not uploaded, backed up, or synced. Clearing browser data removes them.",!Ha&&" New PDFs cannot be added in this browser because duplicate checking needs a secure connection."]}),c.jsxs("details",{className:"pdf-privacy-details",children:[c.jsx("summary",{children:"Privacy and scanned PDFs"}),c.jsxs("p",{children:["Original PDFs are not changed. Searchable text and scanned pages are read in this browser. The OCR code and language files may be downloaded, but the PDF itself is not sent. PDF aliases hide file names only; names and logos printed inside the pages remain visible."," ","Download an original if you need a separate copy."]})]})]})]}),c.jsx(xS,{}),c.jsxs("div",{className:"pdf-storage-line","data-testid":"text-pdf-storage",children:[c.jsxs("span",{children:[Br(C)," of ",Br(Op)," used (all disciplines)"]}),c.jsxs("span",{children:["Limit ",Br(kp)," per PDF"]})]}),c.jsx("div",{className:"pdf-meter",role:"progressbar","aria-label":"Local storage used","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(ge),children:c.jsx("span",{style:{width:`${ge}%`}})}),c.jsx("div",{style:{height:12}}),I&&c.jsxs("div",{className:"pdf-progress",role:"status","aria-live":"polite","data-testid":"status-pdf-progress",children:[c.jsxs("div",{className:"pdf-progress-top",children:[c.jsxs("span",{children:[c.jsx(za,{size:12,className:"pdf-spin"})," ",I.phase==="checking"?`Checking and saving: ${I.done} of ${I.total} file(s) finished · ${I.pagesDone} page(s) verified`:`${I.currentAlias??"PDF"} · reading page ${I.pageNow??0} of ${I.pageTotal??0} for EDE`]}),c.jsx("button",{type:"button",className:"btn",onClick:Wr,"data-testid":"button-cancel-import","aria-label":"Cancel remaining imports",children:"Cancel"})]}),c.jsx("div",{className:"pdf-meter",children:c.jsx("span",{style:{width:`${I.phase==="checking"?I.done/I.total*100:(I.done+(I.pageTotal?(I.pageNow??0)/I.pageTotal:0))/I.total*100}%`}})})]}),S.length>0&&c.jsx("ul",{className:"pdf-notes","aria-live":"polite","data-testid":"list-pdf-notes",children:S.map(j=>c.jsxs("li",{className:j.kind==="info"?"info":"",role:j.kind==="error"?"alert":void 0,"data-testid":`status-pdf-note-${j.id}`,children:[j.kind==="error"?c.jsx(Hr,{size:14}):c.jsx(pr,{size:14}),c.jsx("span",{children:j.text}),c.jsx("button",{type:"button","aria-label":"Dismiss message",onClick:()=>A(ae=>ae.filter(ye=>ye.id!==j.id)),children:c.jsx(ip,{size:13})})]},j.id))}),g.length>0&&c.jsxs("div",{className:"pdf-batch-controls","data-testid":"pdf-batch-controls",children:[c.jsxs("div",{className:"pdf-batch-controls-copy",children:[c.jsx("strong",{children:"Choose PDFs for AutoCAD"}),c.jsxs("span",{"aria-live":"polite","data-testid":"text-pdf-batch-selection-count",children:[Kt.length," of ",g.length," selected"]}),c.jsx("small",{children:"Only checked PDFs go into the runner. Select one or several."})]}),c.jsxs("div",{className:"pdf-batch-control-actions",children:[c.jsx("button",{type:"button",className:"btn",onClick:la,disabled:K||De,"data-testid":"button-select-all-pdfs",children:"Select all"}),c.jsx("button",{type:"button",className:"btn",onClick:Rt,disabled:K||De,"data-testid":"button-deselect-all-pdfs",children:"Deselect all"})]})]}),g.length>0&&Kt.length===0&&c.jsx("p",{className:"pdf-batch-empty",role:"status","data-testid":"status-no-pdfs-selected",children:"No PDFs selected. Use Select all or tick a PDF row before downloading the runner."}),c.jsxs("div",{className:"pdf-queue","aria-label":"Saved PDF files",children:[ve&&c.jsxs("div",{className:"pdf-confirm",role:"alertdialog","aria-label":"Confirm delete","data-testid":"dialog-confirm-delete",children:[c.jsx("span",{children:ve.type==="all"?`Delete all ${g.length} saved ${t} PDF(s) from this device? This cannot be undone.`:"Delete this PDF from this device? This cannot be undone."}),c.jsx("button",{type:"button",className:"btn danger","data-testid":"button-confirm-delete",onClick:()=>ve.type==="all"?void hn():void In(ve.id),children:"Delete"}),c.jsx("button",{type:"button",className:"btn","data-testid":"button-cancel-delete",onClick:()=>se(null),children:"Keep"})]}),b?c.jsxs("div",{className:"pdf-queue-empty",role:"status","data-testid":"status-pdf-loading",children:[c.jsx(za,{size:16,className:"pdf-spin"})," Loading saved PDFs"]}):f?c.jsxs("div",{className:"pdf-queue-empty",role:"alert","data-testid":"status-pdf-load-error",children:[c.jsx(Hr,{size:16})," ",f,c.jsx("button",{type:"button",className:"btn",onClick:()=>{v(!0),Mt()},"data-testid":"button-retry-load",children:"Try again"})]}):g.length?g.map(j=>c.jsxs("div",{className:`pdf-file-row${j.id===M?" is-selected":""}`,"data-testid":`row-pdf-file-${j.id}`,children:[c.jsxs("button",{type:"button",className:"pdf-select",onClick:()=>{R(j.id),B(null),ce(1)},"aria-label":`Preview ${j.alias}`,"aria-pressed":j.id===M,"data-testid":`button-select-pdf-${j.id}`,children:[c.jsx("span",{className:"pdf-file-icon",children:c.jsx(pr,{size:17})}),c.jsxs("span",{className:"pdf-file-details",children:[c.jsx("strong",{className:"pdf-filename","data-testid":`text-pdf-name-${j.id}`,children:j.alias}),c.jsxs("span",{className:"pdf-file-meta",children:[j.pageCount," page(s) · ",Br(j.size)," · saved locally"]}),c.jsxs("span",{className:"pdf-analysis-state","data-testid":`status-ede-${j.id}`,children:["EDE: ",j.analysisStatus==="needs-review"?`${j.analysisRecordCount??0} candidate(s) · review required`:j.analysisStatus==="no-tags"?"No tag candidates found":j.analysisStatus==="extracting"?N===j.id?"Extraction in progress":"Paused · resume available":j.analysisStatus==="failed"?"Extraction failed":j.analysisStatus==="paused"?"Paused · resume available":"Not extracted yet"," · AutoCAD: not connected"]}),j.analysisStatus==="failed"&&j.analysisMessage&&c.jsx("span",{className:"pdf-analysis-state",role:"status",children:j.analysisMessage})]})]}),c.jsxs("span",{className:"pdf-row-actions",children:[c.jsxs("label",{className:"pdf-batch-choice",children:[c.jsx("input",{type:"checkbox",checked:Z2(m,j.id),disabled:K||De,onChange:()=>yt(j.id),"aria-label":`Process ${j.alias} in the AutoCAD batch`,"data-testid":`checkbox-batch-pdf-${j.id}`}),c.jsx("span",{children:"Process"})]}),j.analysisStatus!=="needs-review"&&N!==j.id&&c.jsxs("button",{type:"button",className:"btn pdf-extract-btn",disabled:K,onClick:()=>{_n(j)},"data-testid":`button-extract-ede-${j.id}`,children:[c.jsx(pr,{size:13})," ",j.analysisStatus==="failed"?"Retry EDE":j.analysisStatus==="paused"||j.analysisStatus==="extracting"?"Resume EDE":"Create EDE data"]}),(j.analysisStatus==="needs-review"||j.analysisStatus==="no-tags")&&c.jsx(Ta,{className:"btn pdf-extract-btn",href:`/workspace/${t==="PFD"?"pfd":"pid"}/engineering-data?source=${encodeURIComponent(j.id)}`,children:"Open EDE"}),j.analysisStatus==="needs-review"&&c.jsxs("button",{type:"button",className:"btn pdf-extract-btn",disabled:K,onClick:()=>{_n(j)},"data-testid":`button-refresh-source-links-${j.id}`,children:[c.jsx(Kw,{size:13})," Recheck tags & locations"]}),N===j.id&&c.jsxs("span",{className:"pdf-running-label",children:[c.jsx(za,{size:13,className:"pdf-spin"})," Reading"]}),c.jsx("button",{type:"button",className:"pdf-icon-btn","aria-label":`Preview ${j.alias}`,onClick:()=>{R(j.id),B(null),ce(1)},"data-testid":`button-preview-pdf-${j.id}`,children:c.jsx(Rw,{size:15})}),c.jsx("button",{type:"button",className:"pdf-icon-btn","aria-label":`Download original source ${j.alias}`,onClick:()=>{Hn(j)},"data-testid":`button-download-pdf-${j.id}`,children:c.jsx(Es,{size:15})}),c.jsx("button",{type:"button",className:"pdf-icon-btn danger","aria-label":`Remove ${j.alias}`,onClick:()=>se({type:"one",id:j.id}),"data-testid":`button-remove-pdf-${j.id}`,children:c.jsx(ip,{size:15})})]})]},j.id)):c.jsxs("div",{className:"pdf-queue-empty","data-testid":"empty-pdf-queue",children:[c.jsx(pr,{size:18}),c.jsxs("span",{children:["No saved PDFs for ",t]}),c.jsx("small",{children:"Add PDFs to keep them on this device. You can add several at once."})]})]}),c.jsx("div",{className:"pdf-page-summary",style:{marginTop:10},"data-testid":"text-pdf-page-summary",children:g.length?`${g.length} PDF(s) · ${_} total page(s)`:K?"Working on your files":"No readable PDFs saved yet"}),g.length>=100&&c.jsxs("div",{className:"pdf-trust-note",role:"note","data-testid":"text-large-batch-resume",children:[c.jsx(fr,{size:15}),c.jsxs("span",{children:["This batch contains ",g.length," PDFs and ",_," pages. The AutoCAD runner tracks every page in a local journal beside the DWGs, so you can resume later with the same unchanged kit and output name. Progress is recorded on the Windows workstation, not in this browser."]})]}),$t&&c.jsxs("div",{className:"pdf-source-box","data-testid":"panel-source-page",children:[c.jsxs("div",{className:"pdf-page-select",children:[c.jsx("label",{htmlFor:"pdf-page-picker",children:"Source page"}),c.jsx("select",{id:"pdf-page-picker",value:F,onChange:j=>ce(Number(j.target.value)),"data-testid":"select-source-page","aria-label":"Select source page",children:Array.from({length:$t.pageCount},(j,ae)=>c.jsxs("option",{value:ae+1,children:["Page ",ae+1]},ae+1))}),c.jsxs("span",{children:["of ",$t.pageCount," in ",$t.alias]})]}),c.jsx(W1,{fileId:$t.id,alias:$t.alias,pageCount:$t.pageCount,page:F,onPageChange:ce,loadBytes:yi,markers:Va,onMarkerClick:j=>{const ae=t==="PFD"?"pfd":"pid";window.location.assign(`/workspace/${ae}/engineering-data?source=${encodeURIComponent($t.id)}&record=${encodeURIComponent(j)}`)}})]}),c.jsxs("div",{className:"pdf-capabilities",children:[c.jsxs("div",{className:"pdf-capability-storage pdf-dxf-export",children:[c.jsx("div",{className:"capability-heading",children:c.jsx("strong",{children:"Create DXF — no AutoCAD needed"})}),c.jsxs("label",{className:"runner-project-choice",children:[c.jsx("span",{children:"Scale multiplier · 1 = PDF paper size in mm"}),c.jsx("input",{type:"number",min:"0.000001",step:"any",value:rn,onChange:j=>Da(j.target.value),"aria-label":"DXF scale multiplier"})]}),c.jsx("button",{className:"btn primary",type:"button",disabled:!g.length||K||b||tt||De||!!f,onClick:()=>{mr($t??void 0)},"data-testid":"button-export-dxf",children:tt?c.jsxs(c.Fragment,{children:[c.jsx(za,{size:14,className:"pdf-spin"})," Creating DXF…"]}):c.jsxs(c.Fragment,{children:[c.jsx(Es,{size:14})," ",$t?`${$t.alias} · Download DXF pages`:"Download all DXF pages"]})}),$t&&g.length>1&&c.jsx("button",{className:"btn",type:"button",disabled:K||b||tt||De||!!f,onClick:()=>{mr()},"data-testid":"button-export-all-dxf",children:"All PDFs · Download DXF pages"}),c.jsx("p",{children:"One editable DXF per vector PDF page. Scanned pages are not automatically traced. This exports raw PDF geometry, not library-standard symbols. Source details may remain—review/redact before sharing."}),oa&&c.jsx("p",{role:"status",className:"pdf-runner-message",children:oa}),c.jsx(PS,{})]}),c.jsxs("div",{className:"pdf-capability-convert",children:[c.jsxs("div",{className:"capability-heading",children:[c.jsx("span",{className:"capability-number",children:"01"}),c.jsx("strong",{children:"Page check"})]}),c.jsx("div",{className:"pdf-page-summary","data-testid":"text-pdf-page-summary",children:g.length?`${g.length} PDF(s) · ${_} total page(s)`:"Add PDFs to prepare an AutoCAD runner."})]}),c.jsxs("div",{className:"pdf-capability-storage",children:[c.jsxs("div",{className:"capability-heading",children:[c.jsx("span",{className:"capability-number",children:"02"}),c.jsx("strong",{children:"Local AutoCAD runner"})]}),c.jsxs("label",{className:"runner-project-choice",children:[c.jsx("span",{children:"Conversion mode"}),c.jsxs("select",{value:ue,disabled:De||Et,onChange:j=>we(j.target.value),"aria-label":"AutoCAD conversion mode",children:[c.jsx("option",{value:"basic",children:"Basic PDF + title block"}),c.jsx("option",{value:"mapped",children:"Approved Legends mapping"})]})]}),c.jsx("p",{className:"runner-group-hint",role:"status",children:ue==="basic"?"Basic mode keeps the original PDF geometry and selected title block, applies approved Legends layer colours (ByLayer), and hides pipe lines inside confirmed valve bodies. Tracing/linetype setup, text restyling and block replacement stay disabled. Raster-only pages cannot become editable CAD automatically.":"Mapped mode applies reviewed Legends standards and block matching. Missing standards or fonts can block conversion."}),ue==="mapped"&&c.jsxs(c.Fragment,{children:[c.jsxs("label",{className:"runner-project-choice",children:[c.jsx("span",{children:"Approved CAD mappings"}),c.jsxs("select",{value:k,disabled:Et,onChange:j=>G(j.target.value),"aria-label":"Approved CAD mappings for this runner",children:[c.jsx("option",{value:"",children:"Legends Library only"}),z.map(j=>c.jsx("option",{value:j.id,children:j.label},j.id))]})]}),c.jsxs("div",{className:"runner-group-hint","aria-live":"polite","data-testid":"runner-mapping-inventory",children:[Re?c.jsxs(c.Fragment,{children:[c.jsxs("strong",{children:[Re.symbols," usable approved blocks · ",Re.layers," layers · ",Re.textStyles," Legends text styles for ",t]}),Re.symbols===0&&c.jsxs("p",{role:"status",children:["No compatible approved blocks: this kit cannot convert PDF symbols into approved CAD blocks. Approve ",t," or Shared symbols with an approved target layer first. Other-discipline symbols are not reused automatically."]}),Re.textStyles===0&&c.jsx("p",{children:"The runner uses the fixed global Arial Narrow style automatically; imported text height and position stay unchanged. Unconfirmed PDF text stays visible for review, and loose text needs an approved final text layer after review."}),Re.otherDisciplineSymbols>0&&c.jsxs("p",{children:[Re.otherDisciplineSymbols," approved symbol(s) belong to the other discipline and are excluded."]})]}):c.jsx("p",{children:"The mapping library could not be checked. Do not assume blocks or text formatting are available."}),c.jsx("button",{type:"button",className:"btn btn-ghost btn-small",onClick:()=>me(j=>j+1),children:"Refresh mapping counts"}),Ee&&c.jsxs("p",{role:"status",children:["Local mapping counts checked at ",Ee,". Refresh recounts saved approvals; it does not approve symbols."]})]})]}),c.jsxs("label",{className:"runner-group-choice",children:[c.jsxs("span",{children:[t," client folder for this batch"]}),c.jsxs("select",{value:O,disabled:Et||De,onChange:j=>l(j.target.value),"aria-label":`${t} client folder for title block`,children:[c.jsx("option",{value:"",children:ma.length?`Choose a ${t} client folder`:`No ${t} client folders yet`}),ma.map(j=>c.jsx("option",{value:j.id,children:j.label},j.id))]})]}),!ma.length&&c.jsxs("div",{className:"runner-group-hint","data-testid":"create-client-folder",children:[c.jsxs("p",{children:["No ",t," client folder is saved in this browser yet. PFD and P&ID folders are separate."]}),H?c.jsxs("form",{className:"runner-client-folder-form",onSubmit:Yt,children:[c.jsxs("label",{children:["Technology",c.jsx("input",{required:!0,maxLength:80,value:Ne.technology,onChange:j=>be(ae=>({...ae,technology:j.target.value}))})]}),c.jsxs("label",{children:["Project",c.jsx("input",{required:!0,maxLength:80,value:Ne.project,onChange:j=>be(ae=>({...ae,project:j.target.value}))})]}),c.jsxs("label",{children:["Client folder",c.jsx("input",{required:!0,maxLength:80,value:Ne.client,onChange:j=>be(ae=>({...ae,client:j.target.value}))})]}),c.jsxs("div",{className:"runner-title-block-actions",children:[c.jsx("button",{type:"submit",className:"btn primary",children:"Create and select folder"}),c.jsx("button",{type:"button",className:"btn",onClick:()=>he(!1),children:"Cancel"})]})]}):c.jsxs("button",{type:"button",className:"btn btn-small",onClick:()=>he(!0),children:["Create ",t," client folder"]})]}),c.jsx("p",{className:"runner-group-hint",children:"Choose the client folder for this batch. All selected PDFs will use its title block, so select PDFs from one project."}),O?c.jsxs("div",{className:"runner-title-block","aria-label":"Project title block",children:[c.jsxs("div",{className:"runner-title-block-heading",children:[c.jsxs("strong",{children:["Client title block",o&&O===s?` · ${o}`:""]}),rt?c.jsx("span",{children:"Checking this browser…"}):Me?c.jsxs("span",{children:["Saved locally · ",Br(Me.bytes)]}):c.jsx("span",{children:"Required for this project"})]}),!rt&&!Me&&c.jsx("p",{children:"Upload a standalone .DWG for this project. The runner attaches it as a model-space XREF at (0,0,0), rotation 0, scale 1:1, preserving its layers. Use matching drawing units."}),c.jsx("input",{ref:Ot,className:"runner-title-block-file",type:"file",accept:".dwg,application/acad","aria-label":"Choose project title block DWG",onChange:j=>{gn(j.currentTarget.files?.[0])}}),c.jsxs("div",{className:"runner-title-block-actions",children:[c.jsx("button",{className:"btn",type:"button",disabled:rt||Et||De,onClick:()=>Ot.current?.click(),children:Et?c.jsxs(c.Fragment,{children:[c.jsx(za,{size:14,className:"pdf-spin"})," Saving locally…"]}):c.jsxs(c.Fragment,{children:[c.jsx(Vm,{size:14})," ",Me?"Replace title block DWG":"Upload title block DWG"]})}),Me&&c.jsx("button",{className:"btn",type:"button",disabled:Et||De,onClick:()=>{_t()},children:"Remove"})]}),c.jsxs("p",{className:"runner-title-block-note",children:["The file stays in this browser and is added only to this ",t," workspace’s local runner. Use the same project output folder for future batches: all page DWGs reuse one PROJECT_TITLE_BLOCK.dwg by relative XREF. The runner keeps a local scope marker beside it; upload the shared DWG once, not the marker. Existing numbered copies are only reported, never deleted."]}),pe&&c.jsx("p",{role:"status",className:"pdf-runner-message",children:pe})]}):c.jsx("p",{className:"runner-title-block-empty",children:ma.length?`Select a ${t} client folder above to upload or use its title block.`:`Create and select a ${t} client folder above to upload its title block.`}),ue==="mapped"&&c.jsx(qS,{scope:`${t}:${k||"legends-default"}`},`${t}:${k}`),c.jsxs("p",{className:"runner-group-hint",children:["Drawing numbers are detected automatically; unreadable numbers use temporary filenames without blocking download. ",ue==="basic"?"Basic mode does not load Legends line styles.":"Global tracing codes EP, EW, HW, TI, TM, TW are deferred until a separate approved tracing source is supplied; no replacement line style is invented."]}),c.jsx("button",{className:"btn primary",type:"button",disabled:!Kt.length||!O||!Me||K||b||De||rt||Et||!!f,"aria-describedby":"runner-description",onClick:()=>{Ds()},"data-testid":"button-convert-to-dwg",children:De?c.jsxs(c.Fragment,{children:[c.jsx(za,{size:14,className:"pdf-spin"})," Preparing…"]}):c.jsxs(c.Fragment,{children:[c.jsx(ix,{size:14})," Prepare and download runner ZIP"]})}),Pe&&!De&&c.jsx("p",{className:"runner-requirement-hint",role:"note",children:Pe}),c.jsxs("p",{id:"runner-description",children:[ue==="basic"?"The basic ZIP contains the checked PDFs and selected project’s shared title-block DWG XREF. It imports original PDF geometry without company mapping or block replacement.":"The ZIP contains the checked PDFs, individually exported approved blocks and selected project’s shared title-block DWG XREF. Unmatched symbols retain source geometry or use an approved same-category fallback with a red review cloud."," A project folder and saved title block are required for automatic 841 × 594 mm scaling. Run in Windows AutoCAD. A local journal tracks each page and resumes an unchanged batch without overwriting completed DWGs. A downloaded ZIP is not a verified DWG result."]}),c.jsx("a",{ref:jt,href:ya?.url,download:ya?.filename,"aria-hidden":"true",tabIndex:-1,style:{display:"none"},"data-testid":"runner-auto-download"}),$e&&c.jsx("p",{ref:ga,role:"status","aria-live":"polite",className:"pdf-runner-message",children:$e})]})]}),c.jsxs("div",{className:"pdf-final-status",role:"note","data-testid":"text-conversion-unavailable",children:[c.jsxs("strong",{children:[c.jsx(Gw,{size:13,style:{verticalAlign:"-2px"}})," AutoCAD 2020 is not connected to this browser."]})," ","DXF vector export runs directly in this browser. Native DWG still requires the downloaded helper to run in Windows AutoCAD; the browser does not connect to AutoCAD."]}),c.jsx(jA,{discipline:t,onAddPdfs:Ia,clientFolderId:s||void 0,clientFolderLabel:o||void 0})]})}function lb({discipline:t}){const[r]=q.useState(()=>{try{return{hierarchy:z1(),recovery:null}}catch(se){const k=se instanceof Ni?se:new Ni("Saved groups could not be loaded from this browser.");return{hierarchy:lp(),recovery:{message:k.message,rawValue:k.rawValue}}}}),[s,o]=q.useState(r.hierarchy),[l,u]=q.useState(r.recovery),[g,p]=q.useState(""),[m,y]=q.useState(null),[b,v]=q.useState(""),[f,E]=q.useState(null),C=s[t],T=t==="pfd"?"PFD":"P&ID",S=up(C,f),A=S&&(S.kind==="client"||S.kind==="legacy")?S.id:"",I=A?Xb(C).find(se=>se.id===A)?.label??S?.name??"":"",L=se=>E(se||null),N=se=>{const k=H1(C,se,()=>globalThis.crypto?.randomUUID?.()??`group-${Date.now()}-${Math.random().toString(36).slice(2)}`);o(G=>({...G,[t]:k.groups})),E(k.clientId)};q.useEffect(()=>{if(!l)try{Y1(s),p("")}catch(se){p(se instanceof Error?se.message:"Groups could not be saved in this browser.")}},[s,l]);const x=(se,k,G=[])=>({id:globalThis.crypto?.randomUUID?.()??`group-${Date.now()}-${Math.random().toString(36).slice(2)}`,name:se,kind:k,expanded:!0,children:G}),M=(se,k)=>{v(k),y(se)},R=()=>{const se=x("New technology","technology",[x("Projects","projects"),x("Proposals","proposals")]);o(k=>({...k,[t]:[...k[t],se]})),M(se.id,se.name),E(se.id)},P=se=>{const k=up(C,se);if(!k)return;const G=k.kind==="projects"?"project":k.kind==="proposals"?"proposal":k.kind==="project"||k.kind==="proposal"?"client":null;if(!G)return;const we=x(G==="project"?"New project":G==="proposal"?"New proposal":"New client",G);o(O=>({...O,[t]:rc(O[t],se,ee=>({...ee,expanded:!0,children:[...ee.children,we]}))})),M(we.id,we.name),E(we.id)},B=se=>{const k=b.trim();if(!k||k.length>fo){p(`Folder names must be 1–${fo} characters.`),y(null);return}o(G=>({...G,[t]:rc(G[t],se,ue=>({...ue,name:k}))})),y(null),p("")},ne=()=>y(null),te=se=>o(k=>({...k,[t]:rc(k[t],se,G=>({...G,expanded:!G.expanded}))})),F=se=>{window.confirm(`Delete “${se.name}” and all folders inside it? Saved title blocks and CAD sources are not deleted.`)&&(Vb(se,f)&&E(null),Uv(se,m)&&y(null),o(k=>({...k,[t]:Hb(k[t],se.id)})))},ce=()=>{if(l?.rawValue===null||l?.rawValue===void 0)return;const se=new Blob([l.rawValue],{type:"application/json;charset=utf-8"}),k=URL.createObjectURL(se),G=document.createElement("a");G.href=k,G.download="mapping-studio-hierarchy-backup.json",G.click(),window.setTimeout(()=>URL.revokeObjectURL(k),1e3)},ve=()=>{if(window.confirm("Clear the unreadable hierarchy saved in this browser? This cannot be undone. Download a backup first if you may need the saved data."))try{window.localStorage.removeItem(Kp),window.localStorage.removeItem(zb),o(lp()),u(null),p("")}catch{p("Browser storage could not be cleared. The saved hierarchy remains locked and unchanged.")}};return c.jsxs("main",{className:"hierarchy-page","data-discipline":t,children:[c.jsxs("header",{className:"hierarchy-topbar",children:[c.jsxs(Ta,{href:"/",className:"studio-wordmark","data-testid":"link-home",children:[c.jsx("span",{className:"wordmark-icon",children:"PM"})," Mapping Studio"]}),c.jsxs("div",{className:"hierarchy-top-actions",children:[c.jsxs("span",{className:"local-chip",children:[c.jsx("span",{className:"local-dot"}),"Saved on this device"]}),c.jsxs(Ta,{href:"/",className:"btn subtle","data-testid":"link-discipline-selection",children:[c.jsx(wb,{size:14})," Disciplines"]})]})]}),c.jsxs("div",{className:"hierarchy-frame",children:[c.jsxs("aside",{className:"hierarchy-sidebar",children:[c.jsx("div",{className:"sidebar-label",children:"DISCIPLINES"}),c.jsxs(Ta,{href:"/workspace/pfd",className:`discipline-nav ${t==="pfd"?"active":""}`,"data-testid":"nav-pfd",children:[c.jsx(Bw,{size:16})," PFD"]}),c.jsxs(Ta,{href:"/workspace/pid",className:`discipline-nav ${t==="pid"?"active":""}`,"data-testid":"nav-pid",children:[c.jsx(wi,{size:16})," P&ID"]}),c.jsxs("div",{className:"sidebar-local-note",children:[c.jsx(fr,{size:14}),c.jsx("span",{children:"PFD and P&ID groups stay separate."})]})]}),c.jsxs("section",{className:"hierarchy-main","aria-label":`${T} workspace`,children:[c.jsxs("div",{className:"hierarchy-heading",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"eyebrow",children:[T," workspace"]}),c.jsx("h1",{children:T}),c.jsx("p",{children:"Organize technology, project/proposal and client folders. Common standards stay in the company library."})]}),c.jsxs("div",{className:"hierarchy-heading-actions",children:[c.jsxs(Ta,{href:`/workspace/${t}/engineering-data`,className:"btn edm-entry-link","data-testid":`link-engineering-data-${t}`,children:[c.jsx(Vp,{size:14})," Engineering data"]}),c.jsxs("button",{className:"btn primary",onClick:R,disabled:!!l,"data-testid":"button-add-group",children:[c.jsx(_i,{size:15})," New technology"]})]})]}),l&&c.jsxs("div",{className:"hierarchy-recovery",role:"alert","data-testid":"status-hierarchy-recovery",children:[c.jsxs("div",{className:"recovery-title",children:[c.jsx(Hr,{size:17}),c.jsx("strong",{children:"Saved groups need recovery"})]}),c.jsxs("p",{children:[l.message," Editing is disabled to protect the saved data."]}),l.rawValue!==null?c.jsx("button",{className:"btn",onClick:ce,"data-testid":"button-download-hierarchy-backup",children:"Download raw backup"}):c.jsx("p",{className:"recovery-unavailable",children:"A raw backup is unavailable because browser storage could not be read."}),c.jsx("button",{className:"btn danger",onClick:ve,"data-testid":"button-clear-hierarchy-storage",children:"Clear saved data and start over"})]}),g&&!l&&c.jsxs("div",{className:"storage-banner",role:"alert","data-testid":"status-hierarchy-storage",children:[c.jsx(Hr,{size:15}),g]}),c.jsxs("div",{className:"hierarchy-panel",children:[c.jsxs("div",{className:"tree-head",children:[c.jsx("span",{children:"TECHNOLOGY · PROJECTS · PROPOSALS · CLIENTS"}),c.jsxs("span",{"data-testid":"text-group-count",children:[dp(C)," ",dp(C)===1?"folder":"folders"]})]}),C.length===0?c.jsxs("div",{className:"hierarchy-empty","data-testid":"empty-hierarchy",children:[c.jsx("div",{className:"empty-folder",children:c.jsx(rp,{size:23})}),c.jsx("strong",{children:l?"Folders are locked":"No technology folders yet"}),c.jsx("p",{children:l?"Recover or clear the saved data to continue.":"Create a technology folder, then add projects or proposals and their clients."}),!l&&c.jsxs("button",{className:"btn",onClick:R,"data-testid":"button-create-first-group",children:[c.jsx(_i,{size:14})," Create first technology"]})]}):c.jsx("div",{className:"tree-list",role:"tree","aria-label":`${T} project folders`,children:C.map(se=>c.jsx(Bv,{node:se,depth:0,selectedId:f,editingId:m,editName:b,setEditName:v,onSelect:E,onToggle:te,onAdd:P,onRename:M,onCommit:B,onCancel:ne,onDelete:F,disabled:!!l},se.id))})]}),A&&c.jsxs("div",{className:"hierarchy-client-context",role:"status","data-testid":"selected-client-folder",children:[c.jsx(rp,{size:15}),c.jsxs("span",{children:[c.jsx("strong",{children:I})," selected. Its title block and client source library will be used below."]})]}),c.jsxs("div",{className:"hierarchy-footnote",children:[c.jsx(fr,{size:14}),c.jsx("span",{children:"Saved in this browser. PFD and P&ID folder trees stay separate."})]}),c.jsx(cD,{discipline:t==="pfd"?"PFD":"P&ID",groups:C,selectedClientId:A,selectedClientLabel:I,onSelectClient:L,onCreateClientFolder:N},t)]})]})]})}function Uv(t,r){return r!==null&&(t.id===r||t.children.some(s=>Uv(s,r)))}function Bv({node:t,depth:r,selectedId:s,editingId:o,editName:l,setEditName:u,onSelect:g,onToggle:p,onAdd:m,onRename:y,onCommit:b,onCancel:v,onDelete:f,disabled:E}){const C=o===t.id,T=["projects","proposals","project","proposal"].includes(t.kind),S=!["projects","proposals"].includes(t.kind),A=t.kind==="projects"?"Add project":t.kind==="proposals"?"Add proposal":t.kind==="project"||t.kind==="proposal"?"Add client":"Add folder",I={technology:"Technology",projects:"Projects",proposals:"Proposals",project:"Project",proposal:"Proposal",client:"Client",legacy:"Existing group"},L=q.useRef(null),N=()=>{L.current!==t.id&&(L.current=t.id,b(t.id))},x=()=>{L.current!==t.id&&(L.current=t.id,v())};return c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:`tree-row ${s===t.id?"selected":""}`,role:"treeitem","aria-expanded":t.children.length?t.expanded:void 0,"aria-level":r+1,style:{"--tree-depth":r},"data-testid":`tree-group-${t.id}`,children:[c.jsx("button",{className:"tree-toggle","aria-label":`${t.expanded?"Collapse":"Expand"} ${t.name}`,disabled:E,onClick:()=>p(t.id),"data-testid":`button-toggle-group-${t.id}`,children:t.expanded?c.jsx(Yr,{size:15}):c.jsx(Hp,{size:15})}),c.jsx(rp,{className:"tree-folder",size:16}),C?c.jsx("input",{autoFocus:!0,maxLength:fo,className:"tree-rename-input","aria-label":"Folder name",value:l,disabled:E,onChange:M=>u(M.target.value),onFocus:()=>{L.current=null},onBlur:N,onKeyDown:M=>{M.key==="Enter"&&N(),M.key==="Escape"&&(M.preventDefault(),x())},"data-testid":`input-rename-group-${t.id}`}):c.jsx("button",{className:"tree-name",disabled:E,onClick:()=>g(t.id),onDoubleClick:()=>S&&y(t.id,t.name),title:"Select folder; double-click to rename","data-testid":`button-select-group-${t.id}`,children:t.name}),c.jsx("span",{className:"tree-kind-badge",children:I[t.kind]}),c.jsxs("span",{className:"tree-actions",children:[T&&c.jsx("button",{"aria-label":`${A} under ${t.name}`,title:A,disabled:E,onClick:()=>m(t.id),"data-testid":`button-add-subgroup-${t.id}`,children:c.jsx(_i,{size:14})}),S&&c.jsx("button",{"aria-label":`Rename ${t.name}`,title:"Rename folder",disabled:E,onClick:()=>y(t.id,t.name),"data-testid":`button-rename-group-${t.id}`,children:c.jsx(ex,{size:13})}),S&&c.jsx("button",{"aria-label":`Delete ${t.name}`,title:"Delete folder",disabled:E,onClick:()=>f(t),"data-testid":`button-delete-group-${t.id}`,children:c.jsx(bs,{size:13})})]})]}),t.expanded&&t.children.map(M=>c.jsx(Bv,{node:M,depth:r+1,selectedId:s,editingId:o,editName:l,setEditName:u,onSelect:g,onToggle:p,onAdd:m,onRename:y,onCommit:b,onCancel:v,onDelete:f,disabled:E},M.id))]})}function dD({order:t,hidden:r,onChange:s}){const o=(l,u)=>{const g=[...t];[g[l],g[l+u]]=[g[l+u],g[l]],s(g,r)};return c.jsxs("details",{className:"edm-column-picker",children:[c.jsxs("summary",{children:["Columns (",t.length-r.length,")"]}),c.jsxs("div",{className:"edm-column-options",children:[c.jsx("p",{children:"Use these checkboxes to show or hide columns. The filter icon in each heading filters row values, including (Blanks), and does not hide the column."}),t.map((l,u)=>c.jsxs("div",{className:"edm-column-option",children:[c.jsxs("label",{children:[c.jsx("input",{type:"checkbox",checked:!r.includes(l),"aria-label":`Show ${Ct[l]}`,disabled:!r.includes(l)&&r.length===t.length-1,onChange:()=>s(t,r.includes(l)?r.filter(g=>g!==l):[...r,l])}),Ct[l]]}),c.jsx("button",{type:"button",disabled:u===0,onClick:()=>o(u,-1),"aria-label":`Move ${Ct[l]} up`,children:c.jsx(bw,{size:14})}),c.jsx("button",{type:"button",disabled:u===t.length-1,onClick:()=>o(u,1),"aria-label":`Move ${Ct[l]} down`,children:c.jsx(fw,{size:14})})]},l)),c.jsx("button",{className:"btn subtle",type:"button",onClick:()=>s([...dr],[]),children:"Reset columns"})]})]})}function cb(t){const r=Math.min(272,window.innerWidth-16),s=Math.min(360,window.innerHeight-16),o=Math.max(8,Math.min(t.left,window.innerWidth-r-8)),l=t.bottom+4;return{top:l+s<=window.innerHeight-8?l:Math.max(8,t.top-s-4),left:o}}function db({label:t,options:r,selectedValues:s,onApply:o}){const l=q.useRef(null),u=q.useRef(null),g=q.useRef(null),[p,m]=q.useState(!1),[y,b]=q.useState(null),[v,f]=q.useState([]),[E,C]=q.useState(""),T=s!==void 0,S=q.useMemo(()=>r.map(R=>R.value),[r]),A=q.useMemo(()=>{const R=E.trim().toLowerCase();return R?r.filter(P=>(P.value||"(Blanks)").toLowerCase().includes(R)):r},[r,E]),I=r.reduce((R,P)=>R+Number(v.includes(P.value)),0),L=r.length>0&&I===r.length;q.useEffect(()=>{g.current&&(g.current.indeterminate=I>0&&I<r.length)},[v,r.length,I]),q.useEffect(()=>{if(!p)return;const R=()=>{const ne=l.current?.getBoundingClientRect();ne&&b(cb(ne))},P=ne=>{const te=ne.target;!u.current?.contains(te)&&!l.current?.contains(te)&&m(!1)},B=ne=>{ne.key==="Escape"&&m(!1)};return R(),document.addEventListener("pointerdown",P),document.addEventListener("keydown",B),window.addEventListener("resize",R),window.addEventListener("scroll",R,!0),()=>{document.removeEventListener("pointerdown",P),document.removeEventListener("keydown",B),window.removeEventListener("resize",R),window.removeEventListener("scroll",R,!0)}},[p]);const N=()=>{if(p){m(!1);return}const R=l.current?.getBoundingClientRect();R&&b(cb(R)),f(s?[...s]:S),C(""),m(!0)},x=R=>{f(P=>P.includes(R)?P.filter(B=>B!==R):[...P,R])},M=()=>{o(v),m(!1)};return c.jsxs(c.Fragment,{children:[c.jsxs("button",{ref:l,type:"button",className:`edm-column-filter-trigger${T?" active":""}`,title:`${T?"Filtered":"Filter"} ${t}`,"aria-label":`${T?"Edit filter for":"Filter"} ${t}`,"aria-expanded":p,onClick:N,"data-testid":`button-filter-${t.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,children:[c.jsx(Fw,{size:12}),c.jsx(Yr,{size:10})]}),p&&y&&Ec.createPortal(c.jsxs("div",{ref:u,className:"edm-column-filter-menu",style:{top:y.top,left:y.left},role:"dialog","aria-label":`${t} filter`,"data-testid":"menu-column-filter",children:[c.jsxs("strong",{className:"edm-column-filter-title",children:["Filter: ",t]}),c.jsxs("label",{className:"edm-column-filter-search",children:[c.jsx(Ii,{size:14}),c.jsx("input",{value:E,onChange:R=>C(R.target.value),placeholder:"Search values…","aria-label":`Search ${t} values`})]}),c.jsxs("label",{className:"edm-column-filter-select-all",children:[c.jsx("input",{ref:g,type:"checkbox",checked:L,disabled:!r.length,onChange:()=>f(L?[]:S)}),c.jsx("span",{children:"Select all"})]}),c.jsxs("div",{className:"edm-column-filter-options",role:"group","aria-label":`${t} values`,children:[!A.length&&c.jsx("p",{className:"edm-column-filter-empty",children:r.length?"No matching values.":"No values in this drawing yet."}),A.map(R=>c.jsxs("label",{className:"edm-column-filter-option",children:[c.jsx("input",{type:"checkbox",checked:v.includes(R.value),onChange:()=>x(R.value)}),c.jsx("span",{children:R.value||"(Blanks)"}),c.jsx("small",{children:R.count})]},JSON.stringify(R.value)))]}),c.jsxs("div",{className:"edm-column-filter-actions",children:[c.jsx("button",{type:"button",className:"edm-column-filter-clear",disabled:!T,onClick:()=>{o(void 0),m(!1)},children:"Clear filter"}),c.jsx("span",{}),c.jsx("button",{type:"button",onClick:()=>m(!1),children:"Cancel"}),c.jsx("button",{type:"button",className:"apply",disabled:!r.length,onClick:M,children:"Apply"})]})]}),document.body)]})}function zv(t){return{headers:["#","Object type",...t.fields.map(r=>Ct[r])],rows:t.rows.map((r,s)=>[s+1,r.type,...t.fields.map(o=>Fn(r,o))])}}function Yv(t){return t.groups.map(r=>{const s=new Map;for(const o of t.rows){const l=Fn(o,r)||"—";s.set(l,(s.get(l)??0)+1)}return{field:r,label:Ct[r],values:[...s].map(([o,l])=>({value:o,count:l}))}})}function uD(t){const r=zv(t);return kv(r.headers,r.rows)}async function pD(t,r){const{default:s}=await Dn(async()=>{const{default:b}=await import("./exceljs.min-CpVBAG5u.js").then(v=>v.e);return{default:b}},__vite__mapDeps([2,1])),o=new s.Workbook;o.creator="gaurav.cbiindia";const l=o.addWorksheet("Engineering data",{pageSetup:{orientation:"landscape",fitToPage:!0,fitToWidth:1,fitToHeight:0}}),u=zv(t),g=Yv(t),p=u.headers.length;["Engineering Data Editor",`${r.discipline} · ${r.drawing}${r.revision?` · ${r.revision}`:""} · ${t.rows.length} records`,`Object type: ${r.filter} · Search: ${r.search||"(none)"} · Sort: ${r.sort}`,...g.map(b=>{const v=b.values.map(({value:f,count:E})=>`${f} (${E})`).join(" · ");return`${b.label}: ${v.length>1500?v.slice(0,1500)+"… (see Group summaries sheet)":v}`})].forEach((b,v)=>{const f=l.addRow([b]);l.mergeCells(f.number,1,f.number,p),f.height=v===0?30:32,f.getCell(1).font={name:"Calibri",size:v===0?16:10,bold:v===0,color:{argb:v===0?"FFF0F0E8":"FF405A55"}},f.getCell(1).fill={type:"pattern",pattern:"solid",fgColor:{argb:v===0?"FF203940":"FFF9F8F2"}},f.getCell(1).alignment={vertical:"middle",wrapText:!0}});const y=l.addRow(u.headers);if(y.height=30,y.eachCell(b=>{b.font={name:"Calibri",bold:!0,size:10,color:{argb:"FF405A55"}},b.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFF0F1E9"}},b.alignment={vertical:"middle",wrapText:!0},b.border={bottom:{style:"thin",color:{argb:"FFD9DED5"}}}}),u.rows.forEach((b,v)=>{const f=l.addRow(b);f.height=30,f.eachCell({includeEmpty:!0},(E,C)=>{E.numFmt=C===1?"0":"@",E.font={name:C>2&&t.fields[C-3]==="itemTag"?"Consolas":"Calibri",size:10,color:{argb:"FF405A55"}},E.alignment={vertical:"middle",wrapText:!0},E.fill={type:"pattern",pattern:"solid",fgColor:{argb:v%2?"FFF2F5EE":"FFFBFAF6"}},E.border={right:{style:"thin",color:{argb:"FFECEEE8"}},bottom:{style:"thin",color:{argb:"FFE7E9E2"}}}})}),l.columns.forEach((b,v)=>{const f=t.fields[v-2];b.width=v===0?7:v===1?18:f==="notes"?52:f==="description"||f==="connection"?38:Math.max(18,u.headers[v].length+3)}),l.views=[{state:"frozen",ySplit:y.number,xSplit:2}],l.autoFilter={from:{row:y.number,column:1},to:{row:y.number+u.rows.length,column:p}},l.pageSetup.printTitlesRow=`${y.number}:${y.number}`,l.headerFooter.oddFooter="© gaurav.cbiindia | &P of &N",g.length){const b=o.addWorksheet("Group summaries");b.columns=[{header:"Group field",width:25},{header:"Value",width:42},{header:"Records",width:12}],g.forEach(v=>v.values.forEach(({value:f,count:E})=>b.addRow([v.label,f,E]))),b.getRow(1).font={bold:!0},b.views=[{state:"frozen",ySplit:1}],b.autoFilter="A1:C1"}return new Uint8Array(await o.xlsx.writeBuffer())}function Hv(t,r){const s=String(r==="type"?t.type:Fn(t,r));return s.trim()?s:""}function fD(t,r){const s=new Map;for(const o of t){const l=Hv(o,r);s.set(l,(s.get(l)??0)+1)}return[...s.entries()].map(([o,l])=>({value:o,count:l})).sort((o,l)=>o.value===""?l.value===""?0:1:l.value===""?-1:o.value.localeCompare(l.value,void 0,{numeric:!0,sensitivity:"base"}))}function ub(t,r){return Object.entries(r).every(([s,o])=>o===void 0||o.includes(Hv(t,s)))}const hD=["All types",...ji],gD=["type",...dr],Vv="pid-mapping-studio:engineering-column-widths:v1",Up=44,Bp=720,mD=t=>t==="rowNumber"?44:t==="type"?154:t==="itemTag"?250:t==="notes"?300:t==="description"||t==="stableId"?220:t==="drawingRef"?180:t==="sourcePage"?100:t==="reviewStatus"?150:136;function yD(){try{const t=JSON.parse(window.localStorage.getItem(Vv)??"{}");return!t||typeof t!="object"||Array.isArray(t)?{}:Object.fromEntries(Object.entries(t).filter(r=>typeof r[1]=="number"&&Number.isFinite(r[1])).map(([r,s])=>[r,Math.max(Up,Math.min(Bp,s))]))}catch{return{}}}function pb(t){try{window.localStorage.setItem(Vv,JSON.stringify(t))}catch{}}const bD=t=>t.split(/\s+/).map(r=>r[0]).join("").slice(0,2).toUpperCase();function fb({discipline:t}){const[r]=q.useState(()=>{try{return{drawings:qi(t),raw:po(t),error:""}}catch{return{drawings:[],raw:null,error:"Saved engineering data could not be read. Editing is blocked to protect it. Export a raw backup before recovery."}}}),[s,o]=q.useState(r.drawings),l=q.useRef(s),u=q.useRef(!0),g=q.useRef(r.raw),[p,m]=q.useState(s[0]?.id??""),y=s.find(_=>_.id===p)??s[0]??{id:"",name:"No drawing selected",revision:"",rows:[]};q.useEffect(()=>{const _=new URLSearchParams(window.location.search).get("source"),K=_?s.find(ge=>ge.sourcePdfId===_):void 0;K&&K.id!==p&&m(K.id)},[s,p]),q.useEffect(()=>{O({}),M(""),ne("All types"),F(0)},[p,t]);const b=y.rows,[v,f]=q.useState(b[0]?.id??""),[E,C]=q.useState(""),[T,S]=q.useState("Rev 0"),[A,I]=q.useState(""),[L,N]=q.useState("Equipment"),[x,M]=q.useState(""),[R,P]=q.useState(""),[B,ne]=q.useState("All types"),[te,F]=q.useState(0),[ce,ve]=q.useState(12),[se,k]=q.useState({field:"itemTag",direction:1}),[G,ue]=q.useState([]),[we,O]=q.useState({}),[ee,z]=q.useState([...dr]),[X,ie]=q.useState([]),[me,Ee]=q.useState(yD),ze=q.useRef(me),Re=q.useRef(null),Tt=q.useRef(null),[Me,mt]=q.useState("records"),rt=ee.filter(_=>!X.includes(_)),kt=["rowNumber","type",...rt],Et=_=>me[_]??mD(_),Y=kt.reduce((_,K)=>_+Et(K),0),[pe,fe]=q.useState(!1),[H,he]=q.useState(""),[Ne,be]=q.useState(""),[De,Je]=q.useState(r.error),[$e,Le]=q.useState([]),[it,Se]=q.useState(()=>new Set),[tt,st]=q.useState(!1),[oa,ea]=q.useState(!1),[rn,Da]=q.useState(""),[wt,Ot]=q.useState(!1),[jt,ga]=q.useState(""),Ya=(_,K,ge=!1)=>{const Pe={...ze.current,[_]:Math.max(Up,Math.min(Bp,Math.round(K)))};ze.current=Pe,Ee(Pe),ge&&pb(Pe)},Ze=_=>{const K=document.createElement("canvas").getContext("2d"),ge=Re.current?getComputedStyle(Re.current).font:"";K&&(K.font=ge||"12px sans-serif");const Pe=_==="rowNumber"?"#":_==="type"?"Object type":Ct[_],j=_==="rowNumber"?[]:_==="type"?b.map(Ce=>Ce.type):b.map(Ce=>Fn(Ce,_)),ae=Ce=>Ce.split(/\r?\n/).reduce((ke,at)=>Math.max(ke,K?K.measureText(at||"—").width:at.length*7),0),ye=j.reduce((Ce,ke)=>Math.max(Ce,ae(ke)),ae(Pe));Ya(_,ye+(_==="itemTag"?158:_==="rowNumber"?18:54),!0)},ia=(_,K)=>{K.preventDefault(),K.stopPropagation(),K.currentTarget.setPointerCapture(K.pointerId),Tt.current={column:_,pointerId:K.pointerId,startX:K.clientX,startWidth:Et(_)}},Xt=(_,K)=>{const ge=Tt.current;!ge||ge.column!==_||ge.pointerId!==K.pointerId||(K.preventDefault(),Ya(_,ge.startWidth+K.clientX-ge.startX))},qa=(_,K)=>{const ge=Tt.current;!ge||ge.column!==_||ge.pointerId!==K.pointerId||(Tt.current=null,pb(ze.current),K.currentTarget.hasPointerCapture(K.pointerId)&&K.currentTarget.releasePointerCapture(K.pointerId))},Wt=(_,K)=>{K.key==="Enter"?(K.preventDefault(),Ze(_)):(K.key==="ArrowLeft"||K.key==="ArrowRight")&&(K.preventDefault(),Ya(_,Et(_)+(K.key==="ArrowRight"?16:-16),!0))},Ha=(_,K)=>c.jsx("span",{className:"edm-column-resize-handle",role:"separator","aria-orientation":"vertical","aria-label":`Resize ${K} column`,"aria-valuenow":Et(_),"aria-valuemin":Up,"aria-valuemax":Bp,title:"Drag to resize · double-click to fit text",tabIndex:0,onPointerDown:ge=>ia(_,ge),onPointerMove:ge=>Xt(_,ge),onPointerUp:ge=>qa(_,ge),onPointerCancel:ge=>qa(_,ge),onDoubleClick:ge=>{ge.preventDefault(),ge.stopPropagation(),Ze(_)},onKeyDown:ge=>Wt(_,ge),"data-testid":`resize-column-${_}`});q.useEffect(()=>{u.current=!0;const _=K=>{if(K.key===`pid-mapping-studio:engineering-workspace:v2:${t}`)try{const ge=qi(t);l.current=ge,o(ge),g.current=po(t),Je("")}catch{Je("Saved data changed and could not be read. Reload this page before editing.")}};return window.addEventListener("storage",_),()=>{u.current=!1,window.removeEventListener("storage",_)}},[t]);const ma=async()=>{st(!0),ea(!0),Le([]),Se(new Set),Da(""),ga("");try{const[_,K]=await Promise.all([hc("PFD"),hc("P&ID")]);if(!u.current)return;Le([..._,...K].sort((ge,Pe)=>ge.discipline.localeCompare(Pe.discipline)||ge.aliasNumber-Pe.aliasNumber)),Se(new Set)}catch{u.current&&Da("Saved PDF list could not be read from this device. Close and retry.")}finally{u.current&&ea(!1)}},Kt=async()=>{const _=$e.filter(j=>it.has(j.id)).map(j=>j.id);if(!_.length||wt)return;const K=$e.filter(j=>it.has(j.id)),ge=K.slice(0,5).map(j=>`${j.discipline} · ${j.alias}${j.originalName?` (${j.originalName})`:""}`),Pe=K.length>ge.length?` and ${K.length-ge.length} more`:"";if(window.confirm(`Permanently delete ${K.length} selected PDF(s) and their saved text/OCR?

${ge.join(`
`)}${Pe}

EDE records and Legends will remain, but source PDF links for these files will no longer work.`)){Ot(!0),ga("");try{if(await rf(_),!u.current)return;Le(j=>j.filter(ae=>!it.has(ae.id))),Se(new Set),ga(`Deleted ${_.length} selected PDF(s) and their text/OCR. EDE records and Legends were kept.`)}catch{u.current&&ga("Selected PDFs could not be deleted. No success was reported.")}finally{u.current&&Ot(!1)}}},je=b.find(_=>_.id===v)??null;q.useEffect(()=>{const _=new URLSearchParams(window.location.search).get("record");if(!_)return;let K=_;try{K=sf(_)}catch{}const ge=b.find(Pe=>Pe.id===K);ge&&ge.id!==v&&f(ge.id)},[b,v]);const ya=q.useMemo(()=>{const _=x.trim().toLowerCase();return Object.fromEntries(gD.map(K=>{const ge={...we};delete ge[K];const Pe=b.filter(j=>(B==="All types"||j.type===B)&&(!_||Object.values(j).join(" ").toLowerCase().includes(_))&&ub(j,ge));return[K,fD(Pe,K)]}))},[b,x,B,we]),la=q.useMemo(()=>{const _=x.trim().toLowerCase();return b.filter(K=>(B==="All types"||K.type===B)&&(!_||Object.values(K).join(" ").toLowerCase().includes(_))&&ub(K,we))},[b,x,B,we]),Rt=q.useMemo(()=>[...la].sort((_,K)=>{for(const ge of G){const Pe=Fn(_,ge).localeCompare(Fn(K,ge)||"—",void 0,{numeric:!0});if(Pe)return Pe}return Fn(_,se.field).localeCompare(Fn(K,se.field),void 0,{numeric:!0})*se.direction}),[la,se,G]),yt=Math.max(1,Math.ceil(Rt.length/ce)),Yt={fields:rt,rows:Rt,groups:G},qt=Yv(Yt),Mt=Rt.slice(te*ce,(te+1)*ce);q.useEffect(()=>{Mt.length&&!Mt.some(_=>_.id===v)?f(Mt[0].id):!Mt.length&&v&&f("")},[Mt,v]),q.useEffect(()=>F(_=>Math.min(_,yt-1)),[yt]);const Rn=_=>{if(r.error)return!1;try{return g.current=qp(t,_,g.current),l.current=_,o(_),Je(""),!0}catch(K){return Je(K instanceof Error&&K.name!=="QuotaExceededError"?K.message:"Device storage is full or unavailable. This change was not saved. Download a backup and free space."),!1}},gr=_=>Rn(s.map(K=>K.id===y.id?{...K,rows:_}:K)),Ia=(_,K,ge)=>{gr(b.map(Pe=>Pe.id===_?{...Pe,[K]:ge}:Pe))},_n=_=>{_.preventDefault();const K=E.trim();if(!K||s.some(Pe=>Pe.name.toLowerCase()===K.toLowerCase())){Je("Enter a new, unique drawing reference.");return}const ge={id:crypto.randomUUID(),name:K,revision:T.trim()||"Rev 0",rows:[]};Rn([...s,ge])&&(m(ge.id),C(""),F(0))},Wr=_=>{if(_.preventDefault(),!y.id)return;const K=of(L,A,y.name);if(gr([...b,K])){I(""),M(""),ne("All types"),k({field:"itemTag",direction:1}),ue([]);const ge=[...b,K].sort((Pe,j)=>Pe.itemTag.localeCompare(j.itemTag,void 0,{numeric:!0})).findIndex(Pe=>Pe.id===K.id);F(Math.floor(ge/ce)),f(K.id)}},In=()=>{!je||!window.confirm(`Delete record ${je.itemTag}? This cannot be undone without a backup.`)||gr(b.filter(_=>_.id!==je.id))&&f("")},hn=async(_,K)=>{if(_.size>5*1024*1024){Je("Import a file smaller than 5 MB.");return}try{const ge=y.id,Pe=await _.text();if(!u.current)return;if(K==="csv"){const j=l.current.find(ye=>ye.id===ge);if(!j)throw new Error("The target drawing no longer exists. Choose a drawing and try again.");const ae=d2(Pe,j.name);Rn(l.current.map(ye=>ye.id===ge?{...ye,rows:[...ye.rows,...ae]}:ye))&&(M(""),ne("All types"),F(0))}else{const j=o2(Pe,t);Rn([...l.current,...j])&&(m(j[0]?.id??y.id),F(0))}}catch(ge){Je(ge instanceof Error?ge.message:"This file could not be imported. No records were changed.")}},Hn=_=>k(K=>({field:_,direction:K.field===_&&K.direction===1?-1:1})),gn=(_,K)=>{const ge=ya[_].map(j=>j.value),Pe=K!==void 0&&ge.every(j=>K.includes(j))&&K.length===ge.length;O(j=>{const ae={...j};return K===void 0||Pe?delete ae[_]:ae[_]=K,ae}),F(0)},_t=_=>ue(K=>K.includes(_)?K:[...K,_]),Ds=_=>{_.preventDefault();const K=_.dataTransfer.getData("text/engineering-field");dr.includes(K)&&_t(K)},mr=_=>{const K=Math.max(0,Math.min(yt-1,_));F(K);const ge=Rt.slice(K*ce,(K+1)*ce)[0];ge&&f(ge.id)},$t=_=>{m(_),M(""),F(0)},Va=async(_,K=!1)=>{if(pe)return;const ge=K?{fields:dr,rows:s.flatMap(ae=>ae.rows),groups:[]}:Yt,Pe=K?"all-records":"current-view",j={discipline:t==="pid"?"P&ID":"PFD",drawing:K?"All drawings":y.name,revision:K?void 0:y.revision,filter:K?"All types":B,search:K?"":x.trim(),sort:K?"Drawing order":`${Ct[se.field]} ${se.direction===1?"ascending":"descending"}`};fe(!0),he(""),be("");try{const ae=_==="csv"?uD(ge):await pD(ge,j);ac(`engineering-${t}-${Pe}.${_}`,ae,_==="csv"?"text/csv;charset=utf-8":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"),u.current&&he(`Prepared ${_==="csv"?"CSV":"Excel"}: ${ge.rows.length} records · ${K?"all records":"current view"}.`)}catch(ae){u.current&&be(ae instanceof Error?ae.message:"Export could not be prepared. Your saved records have not changed.")}finally{u.current&&fe(!1)}};return c.jsxs("main",{className:"edm-page","data-mobile-panel":Me,children:[c.jsxs("header",{className:"edm-topbar",children:[c.jsxs(Ta,{href:`/workspace/${t}`,className:"edm-brand","data-testid":"link-edm-workspace",children:[c.jsx("span",{className:"edm-mark",children:"ED"}),c.jsxs("span",{children:["Engineering Data Manager",c.jsx("small",{children:"Mapping Studio / browser-local workspace"})]})]}),c.jsxs("div",{className:"edm-toplinks",children:[c.jsxs("nav",{className:"edm-disciplines","aria-label":"Discipline navigation",children:[c.jsx(Ta,{href:"/workspace/pfd/engineering-data",className:t==="pfd"?"active":"","data-testid":"link-edm-pfd",children:"PFD"}),c.jsx(Ta,{href:"/workspace/pid/engineering-data",className:t==="pid"?"active":"","data-testid":"link-edm-pid",children:"P&ID"})]}),c.jsxs("span",{className:"edm-local",children:[c.jsx(fr,{size:13}),"Saved on this device"]}),c.jsxs(Ta,{href:`/workspace/${t}`,className:"btn subtle","aria-label":"Back to the PFD or P&ID workspace","data-testid":"link-back-workspace",children:[c.jsx(wb,{size:13})," Workspace"]})]})]}),c.jsxs("nav",{className:"edm-mobile-tabs","aria-label":"Engineering data panels",children:[c.jsx("button",{type:"button",className:Me==="catalog"?"active":"","aria-pressed":Me==="catalog",onClick:()=>mt("catalog"),"data-testid":"tab-edm-catalog",children:"Catalog"}),c.jsx("button",{type:"button",className:Me==="records"?"active":"","aria-pressed":Me==="records",onClick:()=>mt("records"),"data-testid":"tab-edm-records",children:"Records"}),c.jsx("button",{type:"button",className:Me==="properties"?"active":"","aria-pressed":Me==="properties",onClick:()=>mt("properties"),"data-testid":"tab-edm-properties",children:"Properties"})]}),c.jsxs("div",{className:"edm-titlebar",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"edm-eyebrow",children:[t==="pfd"?"PROCESS FLOW DIAGRAM":"PIPING & INSTRUMENTATION"," / YOUR RECORDS"]}),c.jsx("h1",{children:"Engineering data"}),c.jsx("p",{children:"Add or import your records. PFD and P&ID stay separate on this device."})]}),c.jsxs("div",{className:"edm-object-select",children:[c.jsx("span",{children:"Object type"}),c.jsx("select",{value:B,onChange:_=>{ne(_.target.value),F(0)},"aria-label":"Object type filter","data-testid":"select-object-type",children:hD.map(_=>c.jsx("option",{children:_},_))}),c.jsx(Yr,{size:14})]})]}),c.jsxs("div",{className:"edm-file-actions",children:[c.jsxs("button",{className:"btn",disabled:!s.length,onClick:()=>ac(`engineering-${t}-backup.json`,s2(t,s),"application/json"),"data-testid":"button-backup-data",children:[c.jsx(Es,{size:14})," Download backup"]}),c.jsxs("label",{className:"btn",children:[c.jsx(ws,{size:14})," Import backup",c.jsx("input",{type:"file",accept:".json,application/json","aria-label":"Import engineering backup",disabled:!!r.error,onChange:_=>{const K=_.currentTarget.files?.[0];_.currentTarget.value="",K&&hn(K,"backup")}})]}),c.jsx("button",{className:"btn",disabled:pe||!s.some(_=>_.rows.length),onClick:()=>{Va("csv",!0)},"data-testid":"button-report-all",children:"All records · CSV"}),c.jsx("button",{className:"btn",disabled:pe||!s.some(_=>_.rows.length),onClick:()=>{Va("xlsx",!0)},"data-testid":"button-report-all-excel",children:"All records · Excel"}),c.jsxs("button",{className:"btn danger",type:"button",onClick:()=>{ma()},disabled:wt,"data-testid":"button-manage-saved-pdfs",children:[c.jsx(bs,{size:14}),"Select PDFs to delete"]}),r.error&&c.jsx("button",{className:"btn",onClick:()=>{try{const _=po(t);_&&ac(`engineering-${t}-raw.json`,_,"application/json")}catch{Je("Device storage cannot be accessed. The saved data has not been changed.")}},children:"Export raw backup"}),r.error&&c.jsx("button",{className:"btn danger",onClick:()=>{if(window.confirm("Delete unreadable engineering data for this discipline? Download a raw backup first. This cannot be undone and does not delete PDFs or the old demo data."))try{window.localStorage.removeItem(`pid-mapping-studio:engineering-workspace:v2:${t}`),window.location.reload()}catch{Je("Device storage cannot be cleared. The saved data has not been changed.")}},children:"Reset unreadable data"}),c.jsx("span",{children:"Local storage only · download backups regularly"})]}),jt&&c.jsx("div",{className:"edm-pdf-clear-message",role:"status","data-testid":"status-pdf-clear",children:jt}),tt&&c.jsx("div",{className:"edm-pdf-dialog-backdrop",children:c.jsxs("section",{className:"edm-pdf-dialog",role:"dialog","aria-modal":"true","aria-labelledby":"edm-pdf-dialog-title","data-testid":"dialog-manage-saved-pdfs",children:[c.jsxs("header",{children:[c.jsxs("div",{children:[c.jsx("span",{className:"edm-section-kicker",children:"DEVICE-LOCAL SOURCE FILES"}),c.jsx("h2",{id:"edm-pdf-dialog-title",children:"Choose PDFs to delete"}),c.jsx("p",{children:"Tick only files to remove. Unchecked PDFs stay saved."})]}),c.jsx("button",{className:"btn subtle",type:"button",disabled:wt,"aria-label":"Close PDF selection",onClick:()=>st(!1),children:"Close"})]}),c.jsxs("div",{className:"edm-pdf-dialog-controls",children:[c.jsxs("span",{role:"status",children:[it.size," selected of ",$e.length]}),c.jsx("button",{className:"btn",type:"button",disabled:oa||wt||!$e.length,onClick:()=>Se(new Set($e.map(_=>_.id))),children:"Select all"}),c.jsx("button",{className:"btn",type:"button",disabled:wt||!it.size,onClick:()=>Se(new Set),children:"Clear selection"})]}),c.jsx("div",{className:"edm-pdf-dialog-list",children:oa?c.jsx("p",{role:"status",children:"Loading saved PDFs…"}):rn?c.jsx("p",{role:"alert",children:rn}):$e.length?$e.map(_=>c.jsxs("label",{className:"edm-pdf-dialog-item",children:[c.jsx("input",{type:"checkbox",checked:it.has(_.id),disabled:wt,onChange:K=>Se(ge=>{const Pe=new Set(ge);return K.target.checked?Pe.add(_.id):Pe.delete(_.id),Pe}),"aria-label":`Select ${_.discipline} ${_.alias} for deletion`,"data-testid":`checkbox-delete-pdf-${_.id}`}),c.jsxs("span",{children:[c.jsxs("strong",{children:[_.discipline," · ",_.alias]}),c.jsxs("small",{children:[_.originalName||"Original filename unavailable"," · ",_.pageCount," page(s) · ",Math.max(.01,_.size/(1024*1024)).toFixed(2)," MB"]})]})]},_.id)):c.jsx("p",{className:"edm-pdf-dialog-empty",children:"No saved PDFs on this device."})}),c.jsx("p",{className:"edm-pdf-dialog-warning",children:"Deleting removes the PDF and its saved text/OCR. EDE records and Legends stay, but links to deleted source PDFs will stop working."}),c.jsxs("footer",{children:[c.jsx("button",{className:"btn subtle",type:"button",disabled:wt,onClick:()=>st(!1),children:"Cancel"}),c.jsxs("button",{className:"btn danger",type:"button",disabled:wt||oa||!it.size,onClick:()=>{Kt()},"data-testid":"button-delete-selected-pdfs",children:[c.jsx(bs,{size:14}),wt?"Deleting…":`Delete selected (${it.size})`]})]})]})}),c.jsxs("div",{className:"edm-workspace",children:[c.jsxs("aside",{className:"edm-catalog",children:[c.jsxs("div",{className:"edm-panel-head",children:[c.jsxs("span",{children:[c.jsx(Vp,{size:15})," Catalog"]}),c.jsx("span",{className:"edm-counter",children:s.length})]}),c.jsxs("div",{className:"edm-catalog-search",children:[c.jsx(Ii,{size:13}),c.jsx("input",{"aria-label":"Filter drawings",placeholder:"Filter drawings…",value:R,onChange:_=>P(_.target.value),"data-testid":"input-catalog-filter"})]}),c.jsxs("div",{className:"edm-catalog-label",children:["DRAWINGS · ",t.toUpperCase()]}),c.jsxs("div",{className:"edm-drawing-list",children:[s.filter(_=>_.name.toLowerCase().includes(R.toLowerCase())).map(_=>c.jsxs("button",{className:`edm-drawing-item ${y.id===_.id?"selected":""}`,onClick:()=>$t(_.id),"data-testid":`button-drawing-${_.id}`,children:[c.jsx(pr,{size:15}),c.jsxs("span",{children:[c.jsx("strong",{children:_.name}),c.jsxs("small",{children:[_.revision," · ",_.rows.length," records"]})]})]},_.id)),!s.some(_=>_.name.toLowerCase().includes(R.toLowerCase()))&&c.jsx("div",{className:"edm-empty",children:"No drawings match."})]}),c.jsxs("form",{className:"edm-create-drawing",onSubmit:_n,children:[c.jsxs("label",{children:["Drawing reference",c.jsx("input",{value:E,onChange:_=>C(_.target.value),maxLength:160,required:!0,placeholder:"e.g. PID-001","aria-label":"New drawing reference","data-testid":"input-new-drawing"})]}),c.jsxs("label",{children:["Revision",c.jsx("input",{value:T,onChange:_=>S(_.target.value),maxLength:80,"aria-label":"New drawing revision"})]}),c.jsxs("button",{className:"btn primary",disabled:!!r.error,"data-testid":"button-add-drawing",children:[c.jsx(_i,{size:14})," Add drawing"]})]}),y.id&&c.jsxs("button",{className:"btn danger edm-delete-drawing",disabled:!!r.error,onClick:()=>{if(!window.confirm(`Delete drawing ${y.name} and its ${b.length} records? Download a backup first. This does not delete source PDFs.`))return;const _=s.filter(K=>K.id!==y.id);Rn(_)&&(m(_[0]?.id??""),f(""),F(0))},"data-testid":"button-delete-drawing",children:[c.jsx(bs,{size:14})," Delete drawing"]}),c.jsxs("div",{className:"edm-catalog-foot",children:["No invented sample records.",c.jsx("br",{}),"Source PDFs stay in your workspace."]})]}),c.jsxs("section",{className:"edm-main",children:[c.jsxs("section",{className:"edm-preview panel edm-source-summary",children:[c.jsxs("header",{children:[c.jsxs("div",{children:[c.jsx("span",{className:"edm-section-kicker",children:"ACTIVE DRAWING RECORD"}),c.jsx("strong",{"data-testid":"text-active-drawing",children:y.name})]}),c.jsx("span",{className:"edm-revision",children:y.revision})]}),c.jsx("p",{children:y.sourcePdfId?`${y.sourceAlias??"PDF"} tag candidates and clearly labelled values are stored here. Every extracted record needs review. Blank fields mean the PDF text/OCR did not provide a clear value.`:"Add records manually or import them from CSV. New PDF tag candidates appear here with a source page and a review status."}),c.jsxs(Ta,{href:y.sourcePdfId?`/workspace/${t}?pdf=${encodeURIComponent(y.sourcePdfId)}&page=${encodeURIComponent(y.rows.find(_=>_.sourcePdfId)?.sourcePage||"1")}#pdf-workflow-title`:`/workspace/${t}`,className:"btn subtle",children:[c.jsx(pr,{size:14})," ",y.sourcePdfId?"Open source PDF page":"View original PDFs"]}),c.jsxs("div",{className:"edm-autocad-status",role:"note",children:[c.jsx("strong",{children:"AutoCAD 2020: not connected."})," EDE extraction does not create a DWG."]})]}),c.jsxs("section",{className:"edm-editor panel",children:[c.jsxs("div",{className:"edm-editor-title",children:[c.jsxs("div",{children:[c.jsx("span",{className:"edm-section-kicker",children:"DATA WORKSPACE"}),c.jsx("h2",{children:"Engineering Data Editor"})]}),c.jsx("div",{className:"edm-type-chip",children:B})]}),c.jsxs("form",{className:"edm-add-record",onSubmit:Wr,children:[c.jsxs("label",{children:["Object type",c.jsx("select",{value:L,onChange:_=>N(_.target.value),"aria-label":"New record type",children:ji.map(_=>c.jsx("option",{children:_},_))})]}),c.jsxs("label",{children:["Item tag",c.jsx("input",{value:A,onChange:_=>I(_.target.value),maxLength:160,required:!0,placeholder:"e.g. P-101","aria-label":"New item tag","data-testid":"input-new-tag"})]}),c.jsxs("button",{className:"btn primary",disabled:!y.id||!!r.error,"data-testid":"button-add-record",children:[c.jsx(_i,{size:14})," Add record"]})]}),c.jsxs("div",{className:"edm-report-actions",children:[c.jsxs("button",{className:"btn",disabled:pe||!Rt.length,onClick:()=>{Va("csv")},"data-testid":"button-export-report",children:[c.jsx(Es,{size:14})," Current view · CSV"]}),c.jsxs("button",{className:"btn",disabled:pe||!Rt.length,onClick:()=>{Va("xlsx")},"data-testid":"button-export-excel",children:[c.jsx(Es,{size:14})," Current view · Excel"]}),c.jsxs("label",{className:"btn",children:[c.jsx(ws,{size:14})," Import CSV",c.jsx("input",{type:"file",accept:".csv,text/csv","aria-label":"Import engineering CSV",disabled:!y.id||!!r.error,onChange:_=>{const K=_.currentTarget.files?.[0];_.currentTarget.value="",K&&hn(K,"csv")}})]}),c.jsx("button",{className:"btn subtle",onClick:()=>ac("engineering-import-template.csv",c2([]),"text/csv;charset=utf-8"),"data-testid":"button-csv-template",children:"CSV template"}),c.jsxs("button",{className:"btn danger",disabled:!je||!!r.error,onClick:In,"data-testid":"button-delete-record",children:[c.jsx(bs,{size:14})," Delete selected"]})]}),c.jsxs("div",{className:"edm-export-note","aria-live":"polite",children:[c.jsx("span",{children:"Current view: shown columns, filters, sorting and all matching rows across pages. Excel also includes group summaries. CSV has no visual formatting."}),pe&&c.jsx("strong",{role:"status",children:"Preparing export…"}),H&&c.jsx("strong",{role:"status",children:H}),Ne&&c.jsx("strong",{role:"alert",children:Ne})]}),c.jsx(dD,{order:ee,hidden:X,onChange:(_,K)=>{z(_),ie(K)}}),c.jsxs("div",{className:"edm-placement-legend","aria-label":"CAD placement status legend",children:[c.jsxs("span",{children:[c.jsx("i",{className:"available","aria-hidden":"true",children:"●"})," Available / not placed"]}),c.jsxs("span",{children:[c.jsx("i",{className:"current","aria-hidden":"true",children:"●"})," On this drawing"]}),c.jsxs("span",{children:[c.jsx("i",{className:"another","aria-hidden":"true",children:"●"})," On another drawing"]}),c.jsx("small",{children:"Based on the saved reference only; CAD is not connected for live verification."})]}),c.jsxs("div",{className:"edm-grid-toolbar",children:[c.jsxs("label",{className:"edm-global-search",children:[c.jsx(Ii,{size:14}),c.jsx("input",{placeholder:"Search all fields…","aria-label":"Search engineering data",value:x,onChange:_=>{M(_.target.value),F(0)},"data-testid":"input-engineering-search"})]}),c.jsxs("span",{className:"edm-result-total","data-testid":"text-result-count",children:[la.length," records"]}),c.jsxs("button",{className:"edm-toolbar-button",onClick:()=>{M(""),ne("All types"),O({}),F(0)},"data-testid":"button-clear-filters",children:[c.jsx(op,{size:14})," Clear filters"]})]}),c.jsxs("div",{className:"edm-groups",onDragOver:_=>_.preventDefault(),onDrop:Ds,"data-testid":"drop-column-group",children:[c.jsx("span",{children:"GROUP BY"}),G.length?G.map(_=>c.jsxs("button",{onClick:()=>ue(K=>K.filter(ge=>ge!==_)),title:"Remove group",children:[Ct[_]," ",c.jsx("b",{children:"×"})]},_)):c.jsx("em",{children:"Drag a column header here to group records"})]}),c.jsxs("label",{className:"edm-group-select",children:["Add group",c.jsxs("select",{value:"","aria-label":"Add group",onChange:_=>{_.target.value&&(_t(_.target.value),F(0))},children:[c.jsx("option",{value:"",children:"Choose a column…"}),dr.filter(_=>!G.includes(_)).map(_=>c.jsx("option",{value:_,children:Ct[_]},_))]})]}),c.jsx("p",{className:"edm-table-sizing-help",children:"Drag a column edge to resize it. Double-click an edge to fit the text."}),qt.map(_=>c.jsxs("div",{className:"edm-group-summary",children:[c.jsx("strong",{children:_.label}),_.values.map(({value:K,count:ge})=>c.jsxs("span",{children:[K,c.jsx("i",{children:ge})]},K))]},_.field)),c.jsx("div",{className:"edm-table-wrap",children:c.jsxs("table",{ref:Re,className:"edm-table",style:{width:Y,minWidth:Y},children:[c.jsx("colgroup",{children:kt.map(_=>c.jsx("col",{style:{width:Et(_)}},_))}),c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsxs("th",{className:"edm-rownum",children:[c.jsx("div",{className:"edm-column-heading",children:c.jsx("span",{className:"edm-column-heading-label",children:"#"})}),Ha("rowNumber","row number")]}),c.jsxs("th",{children:[c.jsxs("div",{className:"edm-column-heading",children:[c.jsx("span",{className:"edm-column-heading-label",children:"Object type"}),c.jsx(db,{label:"Object type",options:ya.type,selectedValues:we.type,onApply:_=>gn("type",_)})]}),Ha("type","Object type")]}),rt.map(_=>c.jsxs("th",{draggable:!0,onDragStart:K=>K.dataTransfer.setData("text/engineering-field",_),children:[c.jsxs("div",{className:"edm-column-heading",children:[c.jsxs("button",{className:"edm-column-sort",title:lo[_],onClick:()=>Hn(_),"data-testid":`button-sort-${_}`,children:[Ct[_],c.jsx("span",{children:se.field===_?se.direction===1?"↑":"↓":"↕"})]}),c.jsx(db,{label:Ct[_],options:ya[_],selectedValues:we[_],onApply:K=>gn(_,K)})]}),Ha(_,Ct[_])]},_))]})}),c.jsxs("tbody",{children:[Mt.map((_,K)=>{const ge=v===_.id,Pe=r2(_,y),j=Pe==="current"?"On this drawing":Pe==="another"?"On another drawing":"Available / not placed";return c.jsxs("tr",{className:ge?"selected":"","data-stable-id":_.id,"data-placement-status":Pe,onClick:()=>f(_.id),"data-testid":`row-engineering-${_.id}`,children:[c.jsx("td",{className:"edm-rownum",children:te*ce+K+1}),c.jsx("td",{children:c.jsx("span",{className:`edm-type-badge ${_.type.toLowerCase().replace(/\s+/g,"-")}`,children:_.type})}),rt.map(ae=>{const ye=Fn(_,ae);return ae==="notes"?c.jsx("td",{className:"edm-notes-cell",children:ge?c.jsx("textarea",{"aria-label":`Notes for ${_.itemTag}`,rows:2,maxLength:2e3,value:ye,onClick:xe=>xe.stopPropagation(),onChange:xe=>Ia(_.id,ae,xe.target.value),"data-testid":`input-cell-${_.id}-${ae}`}):c.jsx("span",{title:ye,children:ye||"—"})},ae):ae==="itemTag"?c.jsxs("td",{className:"mono edm-item-tag-cell",children:[c.jsxs("span",{className:`edm-placement-indicator ${Pe}`,"aria-label":`Placement: ${j}`,title:`Placement: ${j}`,children:[c.jsx("i",{"aria-hidden":"true",children:"●"}),c.jsx("span",{children:j})]}),ge?c.jsx("input",{className:"edm-item-tag-editor","aria-label":`${Ct[ae]} for ${_.itemTag}`,value:ye,onClick:xe=>xe.stopPropagation(),onChange:xe=>Ia(_.id,ae,xe.target.value),"data-testid":`input-cell-${_.id}-${ae}`}):c.jsx("span",{className:`edm-tag-value ${Pe}`,"data-testid":`text-item-tag-${_.id}`,children:ye})]},ae):c.jsx("td",{className:ae==="stableId"?"mono":"",children:ae==="stableId"?c.jsx("span",{className:"edm-stable-id-value",title:ye,"aria-label":`Stable ID ${ye}`,children:ye}):ge&&(ae==="reviewStatus"||ae==="groupStatus")?c.jsx("select",{"aria-label":`${Ct[ae]} for ${_.itemTag}`,value:ye,onClick:xe=>xe.stopPropagation(),onChange:xe=>Ia(_.id,ae,xe.target.value),"data-testid":`input-cell-${_.id}-${ae}`,children:(ae==="reviewStatus"?["Needs review","Reviewed","Manual"]:["","Start","Continue","Branch","Merge","End-of-Group"]).map(xe=>c.jsx("option",{value:xe,children:xe||"Not set"},xe))}):ge?c.jsx("input",{"aria-label":`${Ct[ae]} for ${_.itemTag}`,value:ye,onClick:xe=>xe.stopPropagation(),onChange:xe=>Ia(_.id,ae,xe.target.value),"data-testid":`input-cell-${_.id}-${ae}`}):c.jsx("span",{title:ye,children:ye||"—"})},ae)})]},_.id)}),!Mt.length&&c.jsx("tr",{children:c.jsx("td",{colSpan:rt.length+2,children:c.jsx("div",{className:"edm-empty",children:"No records match these filters."})})})]})]})}),c.jsxs("footer",{className:"edm-pagination",children:[c.jsxs("span",{children:["Showing ",c.jsxs("strong",{children:[Rt.length?te*ce+1:0,"–",Math.min((te+1)*ce,Rt.length)]})," of ",c.jsx("strong",{children:Rt.length})]}),c.jsxs("label",{children:["Rows ",c.jsx("select",{value:ce,onChange:_=>{ve(Number(_.target.value)),F(0)},"aria-label":"Rows per page","data-testid":"select-page-size",children:[8,12,24,36].map(_=>c.jsx("option",{value:_,children:_},_))})," per page"]}),c.jsxs("div",{className:"edm-page-controls",children:[c.jsx("button",{disabled:te===0,onClick:()=>mr(te-1),"aria-label":"Previous page","data-testid":"button-page-previous",children:c.jsx(xb,{size:15})}),c.jsxs("span",{children:["Page ",te+1," of ",yt]}),c.jsx("button",{disabled:te>=yt-1,onClick:()=>mr(te+1),"aria-label":"Next page","data-testid":"button-page-next",children:c.jsx(Hp,{size:15})})]})]})]})]}),c.jsxs("aside",{className:"edm-properties panel",children:[c.jsxs("div",{className:"edm-panel-head",children:[c.jsx("span",{children:"Properties"}),c.jsx("span",{className:"edm-counter",children:je?"EDIT":""})]}),c.jsxs("details",{className:"edm-field-guide",children:[c.jsx("summary",{children:"What do these fields mean?"}),c.jsx("dl",{children:dr.map(_=>c.jsxs("div",{children:[c.jsx("dt",{children:Ct[_]}),c.jsx("dd",{children:lo[_]})]},_))})]}),je&&c.jsxs("label",{className:"edm-record-type",children:["Object type",c.jsx("select",{value:je.type,"aria-label":"Selected record type",disabled:!!r.error,onChange:_=>gr(b.map(K=>K.id===je.id?{...K,type:_.target.value}:K)),children:ji.map(_=>c.jsx("option",{children:_},_))})]}),je?c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"edm-property-summary",children:[c.jsx("span",{className:"edm-property-icon",children:bD(je.type)}),c.jsxs("div",{children:[c.jsx("strong",{"data-testid":"text-selected-tag",children:je.itemTag}),c.jsxs("small",{children:[je.type," · ",y.revision]})]})]}),(je.sourcePdfId??y.sourcePdfId)&&c.jsxs(Ta,{className:"btn subtle edm-source-locate",href:`/workspace/${t}?pdf=${encodeURIComponent(je.sourcePdfId??y.sourcePdfId??"")}&page=${encodeURIComponent(String(je.sourceLocations?.[0]?.pageNumber??je.sourcePage??"1"))}&record=${encodeURIComponent(je.id)}#pdf-workflow-title`,"data-testid":"link-selected-source-location",children:[c.jsx(pr,{size:13})," Locate on source PDF",c.jsx("small",{children:je.sourceLocations?.length?`${je.sourceLocations.length} OCR location(s) · review required`:`Page ${je.sourcePage||"1"} · no exact position saved`})]}),c.jsxs("div",{className:"edm-stable-id-panel",children:[c.jsx("span",{children:"STABLE ID"}),c.jsx("code",{"data-testid":"text-stable-id",children:je.id}),c.jsx("small",{children:"Permanent record identity. It does not change with the tag or drawing."})]}),c.jsxs("div",{className:"edm-property-scroll",children:[c.jsx("div",{className:"edm-property-group",children:"IDENTIFICATION"}),["itemTag","tagPrefix","tagSequence","tagSuffix","equipmentClass","equipmentType","equipmentName","drawingRef"].map(_=>c.jsxs("label",{className:"edm-property-field",children:[c.jsx("span",{title:lo[_],children:Ct[_]}),c.jsx("input",{value:je[_],onChange:K=>Ia(je.id,_,K.target.value),"data-testid":`property-${_}`})]},_)),c.jsx("div",{className:"edm-property-group",children:"CAD PLACEMENT"}),c.jsxs("label",{className:"edm-property-field",children:[c.jsx("span",{title:lo.placementDrawingRef,children:Ct.placementDrawingRef}),c.jsx("input",{list:"edm-placement-drawings",value:je.placementDrawingRef,onChange:_=>Ia(je.id,"placementDrawingRef",_.target.value),"data-testid":"property-placementDrawingRef",placeholder:"Blank = available / not placed"}),c.jsx("small",{children:"Reference only. This browser is not connected to CAD geometry."})]}),c.jsx("datalist",{id:"edm-placement-drawings",children:s.map(_=>c.jsx("option",{value:_.name},_.id))}),c.jsx("div",{className:"edm-property-group",children:je.type==="Pipe Run"?"PIPE RUN & PROCESS":"PROCESS & CONNECTION"}),(je.type==="Pipe Run"?["nominalDiameter","plantGroup","fluidService","pipingMaterial","lineSpec","flow","flowDirection","heatTracing","insulation","fromTag","toTag","groupStatus","opcDrawing","connection","description"]:["nominalDiameter","pipingMaterial","lineSpec","flow","heatTracing","insulation","opcDrawing","connection","description"]).map(_=>{const K=_;return c.jsxs("label",{className:"edm-property-field",children:[c.jsx("span",{title:lo[K],children:Ct[K]}),K==="groupStatus"?c.jsx("select",{value:je.groupStatus,onChange:ge=>Ia(je.id,"groupStatus",ge.target.value),"aria-label":"Pipe run group status",children:["","Start","Continue","Branch","Merge","End-of-Group"].map(ge=>c.jsx("option",{value:ge,children:ge||"Not set"},ge))}):c.jsx("input",{value:je[K],onChange:ge=>Ia(je.id,K,ge.target.value),"data-testid":`property-${K}`})]},K)}),c.jsx("div",{className:"edm-property-group",children:"NOTES"}),c.jsxs("label",{className:"edm-property-field",children:[c.jsx("span",{title:lo.notes,children:Ct.notes}),c.jsx("textarea",{rows:5,maxLength:2e3,value:je.notes,onChange:_=>Ia(je.id,"notes",_.target.value),"data-testid":"property-notes"})]})]}),c.jsxs("div",{className:"edm-save-state",role:"status","data-testid":"status-local-save",children:[c.jsx("span",{})," Edits save automatically in this browser"]})]}):c.jsx("div",{className:"edm-empty",children:"Select a graphic or table row to inspect properties."})]})]}),c.jsxs("footer",{className:"edm-footnote",children:[c.jsx("span",{children:"© 2026 gaurav.cbiindia · DEVICE-LOCAL DATA"}),c.jsxs("span",{children:[b.length," records · ",y.name," · ",t.toUpperCase(),"-isolated browser storage"]})]}),De&&c.jsx("div",{className:"edm-storage-error",role:"alert","data-testid":"status-storage-error",children:De})]})}function vD({assetId:t,candidateId:r,blockName:s,entityType:o,description:l,disabled:u,onDescriptionChange:g}){const[p,m]=q.useState(null),[y,b]=q.useState("");q.useEffect(()=>{let f=!0;return m(null),b(""),Dp(t).then(E=>{f&&m(E)},E=>{f&&b(E instanceof Error?E.message:"Preview could not be read.")}),()=>{f=!1}},[t]);const v=o==="directionArrow"?[]:(p?.nearbyLabels??[]).filter(f=>!af(f));return c.jsxs("section",{className:"cad-block-review-visual","aria-label":`Identify block ${s}`,"data-testid":`preview-block-${r}`,children:[c.jsxs("div",{className:"cad-block-review-image",children:[p?.previewSvg?c.jsx("img",{src:`data:image/svg+xml;charset=utf-8,${encodeURIComponent(p.previewSvg)}`,alt:`DXF geometry preview of block ${s}`,"data-testid":`img-block-${r}`}):c.jsxs("div",{className:"cad-block-preview-empty",role:"status",children:[c.jsx("strong",{children:y?"Preview could not load":p?"Overview DXF needed":"Loading local preview…"}),c.jsx("span",{children:y||(p?"Run PIDEXPORTOVERVIEW on the original SOURCE drawing. Add its *_OVERVIEW.dxf to the existing extraction ZIP and import again. Do not repeat the full block extraction.":"")})]}),c.jsx("small",{children:"Visual aid only—not a fidelity check. Fonts, hatches, masks and some CAD entities may be simplified or absent."})]}),c.jsxs("div",{className:"cad-block-review-labels",children:[c.jsx("strong",{children:o==="directionArrow"?"Direction Arrow":"Nearby legend text"}),c.jsx("small",{children:o==="directionArrow"?"Kept as its own P&ID entity; no equipment, instrument, or component name is inferred from nearby text.":"Suggested by position, not confirmed identity. Multiple parts may share one assembly description."}),v.length?c.jsx("div",{className:"cad-block-label-choices",children:v.map((f,E)=>c.jsx("button",{type:"button",className:"btn subtle",disabled:u,onClick:()=>g(f),"data-testid":`button-use-label-${r}-${E}`,children:f},`${f}-${E}`))}):c.jsx("p",{"data-testid":`status-no-label-${r}`,children:o==="directionArrow"?p?.sourcePlacements?.length?`Source insert context retained: ${p.sourcePlacements.map(f=>`${f.layer}, ${f.rotationDegrees}° (${f.count})`).join("; ")}.`:"Source rotation and layer context will be used if an overview DXF is available.":p?.labelMatchAmbiguous?"Ambiguous: this block is used beside different legend labels. No item name is suggested; verify it from the source.":p?.labelMatchSkipped?"Skipped: this insert is on layer 0 or a primary process-pipe layer, so its nearby label is not used as an item mapping.":p?.previewSvg?"No nearby label found. Verify the source drawing and enter the description below.":"Label suggestions appear after an overview DXF is imported."}),c.jsxs("label",{children:[c.jsx("span",{children:"Confirmed item description"}),c.jsx("input",{value:l,onChange:f=>g(f.target.value),placeholder:"Verify the source, then enter the real item name",disabled:u,"data-testid":`input-item-description-${r}`})]}),c.jsx("small",{children:"Saved only when you approve this record. A label does not automatically choose a category or CAD layer."})]})]})}const Gv={titleBlock:"Title block",layer:"Layer",textStyle:"Text style",linetype:"Linetype",dimensionStyle:"Dimension style",symbol:"Symbol",directionArrow:"Direction Arrow",legend:"Legend"};function Ei(t){return Gv[t]??"CAD standard"}function ED(t,r){if(t.proposedScope==="project"&&t.projectId){const s=[...new Set(r.filter(o=>o.proposedScope==="project"&&o.projectId).map(o=>o.projectId))].sort();return`Project ${String(s.indexOf(t.projectId)+1).padStart(2,"0")}`}if(t.proposedScope==="company"){const s=[...new Set(r.filter(o=>o.proposedScope==="company").map(o=>o.sourceGroup))].sort();return`Legends Library source ${String(s.indexOf(t.sourceGroup)+1).padStart(2,"0")}`}return"Unclassified source"}function hb(t,r){return`Project ${String(r.indexOf(t)+1).padStart(2,"0")}`}function $n(t,r){return t.find(s=>s.label===r)?.value.trim()??""}function gb({value:t,disabled:r,onChange:s}){let o=null,l="";try{o=hr(t)}catch(T){l=T instanceof Error?T.message:"Enter a valid X,Y outline."}const u=o?.map(([T])=>T)??[],g=o?.map(([,T])=>T)??[],p=Math.min(...u),m=Math.max(...u),y=Math.min(...g),b=Math.max(...g),v=m-p||1,f=b-y||1,E=9,C=o?.map(([T,S])=>`${E+(T-p)/v*(160-E*2)},${90-E-(S-y)/f*(90-E*2)}`).join(" ");return c.jsxs("label",{className:"candidate-fallback-category valve-mask-editor",children:[c.jsxs("span",{children:["Valve-body Wipeout outline ",c.jsx("small",{children:"Reviewed block-local X,Y points; do not include pipe tails. Separate points with semicolons."})]}),c.jsx("textarea",{value:t,onChange:T=>s(T.target.value),placeholder:"x,y; x,y; x,y; …","aria-label":"Valve-body Wipeout outline points",rows:3,disabled:r}),c.jsx("small",{className:"candidate-layer-help",children:"Enter vertices in order using the valve block’s local drawing units. The small preview shows only the mask contour, not the source CAD block."}),o&&C?c.jsx("svg",{className:"valve-mask-preview",viewBox:"0 0 160 90",role:"img","aria-label":"Preview of the saved valve mask outline",children:c.jsx("polygon",{points:C})}):c.jsx("small",{className:"candidate-layer-help",children:l}),c.jsx("small",{className:"candidate-layer-help",children:"The runner masks only inside this polygon, leaves the underlying Pipe Run continuous, and draws the valve block on top."})]})}function zr(t,r){const s=$n(t.item.fields,"Source discipline");if(s!=="PFD"&&s!=="P&ID"&&s!=="Shared")return[];const g=[...(t.proposedScope==="company"?"company":"project")==="project"&&t.projectId?r.projects[t.projectId]?.items??[]:[],...r.companyItems].filter(p=>{if(p.category!=="layer"||p.sourceKind!=="extracted-dwg"||p.reviewStatus!=="reviewed")return!1;const m=$n(p.fields,"Source discipline");return s==="Shared"?m==="Shared":m==="Shared"||m===s}).map(p=>$n(p.fields,"CAD name")).filter(p=>p&&p.toUpperCase()!=="0");return[...new Set(g)].sort((p,m)=>p.localeCompare(m))}function wD({library:t,reviewCandidates:r,onApproveCompany:s,onApproveProject:o,onDismiss:l,onUpdateReviewedItem:u,onSetCompanyDefault:g,onSetProjectDefault:p,storageNotice:m="",readOnly:y=!1,reviewOnly:b=!1,backHref:v="/"}){const[f,E]=q.useState("company"),[C,T]=q.useState(""),[S,A]=q.useState("all"),[I,L]=q.useState(""),[N,x]=q.useState(0),[M,R]=q.useState(""),[P,B]=q.useState({}),[ne,te]=q.useState({}),[F,ce]=q.useState({}),[ve,se]=q.useState({}),[k,G]=q.useState({}),[ue,we]=q.useState({}),O=20,ee=q.useMemo(()=>Object.keys(t.projects).sort(),[t.projects]),z=ee.includes(I)?I:ee[0]??"",X=r.filter(H=>H.status==="needs-review"),ie=r.filter(H=>H.status==="approved").length,me=r.filter(H=>H.status==="dismissed").length,Ee=H=>ue[H.id]??H.item.category,ze=(H,he)=>{const Ne=Ee(H),be=H.item.sourceKind==="extracted-dwg"&&!!H.item.fields.find(Se=>Se.label==="Block asset ID")?.value.trim(),De=(P[H.id]??H.item.fields.find(Se=>Se.label==="Fallback category")?.value??"").trim(),Je=ne[H.id]??H.item.fields.find(Se=>Se.label==="Target CAD layer")?.value??"";if(Ne==="symbol"&&be&&!De){R("Enter the real equipment category (such as pump or valve) before approving an extracted block.");return}if(Ne==="symbol"&&be&&!zr(H,t).includes(Je)){R(zr(H,t).length?"Choose an approved non-zero CAD layer for this block before approving it.":"Approve a matching Equipment, Instrument, or other placement layer first. Layer 0 cannot be used for block placement.");return}const $e=F[H.id]??H.item.fields.find(Se=>Se.label==="Wipeout mask boundary")?.value??"";if(Ne==="symbol"&&De.toLowerCase()==="valve")try{hr($e)}catch(Se){R(Se instanceof Error?Se.message:"Enter and review a valve-body Wipeout outline before approval.");return}R("");const Le=be?Ne==="directionArrow"?[{label:"Entity type",value:"Direction Arrow"},{label:"Item description",value:k[H.id]||"Direction Arrow"}]:[{label:"Fallback category",value:De},{label:"Target CAD layer",value:Je},{label:"Item description",value:k[H.id]??$n(H.item.fields,"Item description")},...De.toLowerCase()==="valve"?[{label:"Wipeout mask boundary",value:$e}]:[]]:void 0;(he==="company"?s:o)(H.id,Le,be?Ne:void 0)&&R(he==="company"?"Approved and added to the Legends Library.":"Approved and added to the project library.")},Re=H=>{l(H)&&R("Record dismissed from the review queue.")},Tt=(H,he)=>{const Ne=ve[H]??he.find(be=>be.label==="Wipeout mask boundary")?.value??"";try{hr(Ne)}catch(be){R(be instanceof Error?be.message:"Enter a valid valve-body mask outline.");return}u(H,[{label:"Wipeout mask boundary",value:Ne}])&&R("Reviewed valve-body mask saved to the Legends Library.")},Me=q.useMemo(()=>{const H=C.trim().toLowerCase();return X.filter(he=>{const Ne=Ee(he),be=S==="all"||Ne===S,De=he.item.fields.some(Je=>`${Je.label} ${Je.value}`.toLowerCase().includes(H));return be&&(!H||De||Ei(Ne).toLowerCase().includes(H))})},[X,C,S,ue]),mt=Math.max(1,Math.ceil(Me.length/O)),rt=Math.min(N,mt-1),kt=Me.slice(rt*O,(rt+1)*O);q.useEffect(()=>x(0),[C,S]);const Y=(f==="company"?t.companyItems:t.projects[z]?.items??[]).filter(H=>{const he=C.trim().toLowerCase(),Ne=S==="all"||H.category===S,be=H.fields.some(De=>`${De.label} ${De.value}`.toLowerCase().includes(he));return Ne&&(!he||be||Ei(H.category).toLowerCase().includes(he))}),pe=(H,he)=>{if(!vs.includes(he))return;const Ne=he,be=t.companyItems.some(De=>De.category==="titleBlock"&&De.reviewStatus==="reviewed"&&(De.sheetSize===Ne||De.fields.some(Je=>Je.label==="Sheet size"&&Je.value===Ne)));if(Ne!==t.companyDefaults[H]&&!be){R(`Approve a company title-block mapping for ${Ne} before changing this default.`);return}R(""),g(H,Ne)},fe=(H,he,Ne)=>{if(!vs.includes(Ne))return;const be=Ne;if(![...t.projects[H]?.items??[],...t.companyItems].some($e=>$e.category==="titleBlock"&&$e.reviewStatus==="reviewed"&&($e.sheetSize===be||$e.fields.some(Le=>Le.label==="Sheet size"&&Le.value===be)))){R(`Approve a title-block mapping for ${be} before saving this project default.`);return}R(""),p(H,he,be)};return c.jsxs("main",{className:`standards-page${b?" standards-review-only":""}`,children:[c.jsxs("header",{className:"standards-topbar",children:[c.jsxs(Ta,{href:b?v:"/",className:"standards-brand","data-testid":"link-standards-home",children:[c.jsx("span",{className:"standards-mark",children:"PM"}),c.jsxs("span",{children:["Mapping Studio",c.jsx("small",{children:b?"Legends Library / review":"Drafting standards / browser-local"})]})]}),c.jsxs("div",{className:"standards-top-meta",children:[c.jsxs("span",{className:"standards-local",children:[c.jsx("i",{}),y?"Read only · storage issue":"Browser-local"]}),c.jsx("span",{className:"standards-version",children:"LIBRARY · 1.0"})]})]}),c.jsxs("div",{className:"standards-content",children:[c.jsxs("section",{className:"standards-intro",children:[c.jsxs("div",{children:[b&&c.jsxs(Ta,{className:"standards-return",href:v,children:["← Back to ",v.endsWith("/pfd")?"PFD":"P&ID"," workspace"]}),c.jsxs("div",{className:"standards-eyebrow",children:[b?"Legends Library":"Standards library"," ",c.jsx("span",{children:"/"})," human review"]}),c.jsx("h1",{children:b?"Review extracted standards":"Drafting standards"}),c.jsx("p",{children:b?"Check extracted blocks, layers, text styles, and line types. Nothing becomes part of the Legends Library until you approve it.":"Inspect source-derived CAD values before they become defaults. Project choices stay separate from the Legends Library."})]}),c.jsxs("div",{className:"standards-local-seal",children:[c.jsx(fr,{size:15}),c.jsxs("span",{children:["LOCAL ONLY",c.jsx("small",{children:"Nothing is uploaded or shared"})]})]})]}),c.jsxs("div",{className:"standards-trust-note",children:[c.jsx(sp,{size:16}),c.jsxs("span",{children:[c.jsx("strong",{children:"Review before use."})," ",b?"Each extracted record remains pending until you approve it to the Legends Library or dismiss it. Source filenames are hidden.":"Source-derived values remain unapproved until you choose a scope. Company/client identifiers and source file names are hidden here."]}),c.jsxs("span",{className:"standards-schema",children:["SCHEMA ",t.schemaVersion]})]}),m&&c.jsx("div",{className:"standards-storage-banner",role:"alert",children:m}),c.jsxs("section",{className:"standards-metrics","aria-label":"Review summary",children:[c.jsxs("div",{className:"standards-metric metric-pending",children:[c.jsx("span",{className:"metric-icon",children:c.jsx(Hr,{size:16})}),c.jsxs("span",{children:[c.jsx("small",{children:"Awaiting review"}),c.jsx("strong",{children:X.length.toString().padStart(2,"0")})]}),c.jsx("span",{className:"metric-note",children:"SOURCE MAPPINGS"})]}),c.jsxs("div",{className:"standards-metric",children:[c.jsx("span",{className:"metric-icon",children:c.jsx(Hm,{size:16})}),c.jsxs("span",{children:[c.jsx("small",{children:"Approved from queue"}),c.jsx("strong",{children:ie.toString().padStart(2,"0")})]}),c.jsx("span",{className:"metric-note",children:"HUMAN CONFIRMED"})]}),c.jsxs("div",{className:"standards-metric",children:[c.jsx("span",{className:"metric-icon",children:c.jsx(Yp,{size:16})}),c.jsxs("span",{children:[c.jsx("small",{children:"Dismissed"}),c.jsx("strong",{children:me.toString().padStart(2,"0")})]}),c.jsx("span",{className:"metric-note",children:"NOT IN LIBRARY"})]})]}),c.jsxs("div",{className:"standards-layout",children:[c.jsxs("section",{className:"standards-review panel",children:[c.jsxs("div",{className:"standards-panel-head",children:[c.jsxs("div",{children:[c.jsx("span",{className:"standards-kicker",children:"INBOX / SOURCE-DERIVED"}),c.jsxs("h2",{children:[c.jsx(Iw,{size:17}),"Review queue"]})]}),c.jsxs("span",{className:"standards-count",children:[X.length," pending"]})]}),c.jsxs("div",{className:"standards-controls",children:[c.jsxs("label",{className:"standards-search",children:[c.jsx(Ii,{size:14}),c.jsx("input",{value:C,onChange:H=>T(H.target.value),placeholder:"Search CAD field values…","aria-label":"Search standards","data-testid":"input-standards-search"})]}),c.jsxs("label",{className:"standards-filter",children:[c.jsx(op,{size:13}),c.jsxs("select",{"aria-label":"Filter by category",value:S,onChange:H=>A(H.target.value),"data-testid":"select-standards-category",children:[c.jsx("option",{value:"all",children:"All categories"}),Object.entries(Gv).map(([H,he])=>c.jsx("option",{value:H,children:he},H))]}),c.jsx(Yr,{size:13})]})]}),M&&c.jsx("div",{className:"standards-action-note",role:"status",children:M}),c.jsxs("div",{className:"standards-candidate-list",children:[kt.map(H=>{const he=Ee(H),Ne=H.item.sourceKind==="extracted-dwg"&&!!$n(H.item.fields,"Block asset ID");return c.jsxs("article",{className:"candidate-card","data-testid":`candidate-${H.id}`,children:[c.jsxs("div",{className:"candidate-top",children:[c.jsxs("div",{className:"candidate-category",children:[c.jsx("span",{className:"candidate-glyph",children:c.jsx(wi,{size:15})}),c.jsxs("span",{children:[c.jsx("strong",{children:Ei(he)}),c.jsxs("small",{children:[ED(H,r)," · ",H.proposedScope==="project"?"Project proposal":H.proposedScope==="company"?"Pending review":"Scope not classified"]})]})]}),c.jsxs("span",{className:"candidate-status",children:[c.jsx("i",{}),"Needs review"]})]}),Ne&&c.jsxs("label",{className:"candidate-fallback-category",children:[c.jsx("span",{children:"Review entity as"}),c.jsxs("select",{value:he==="directionArrow"?"directionArrow":"symbol",onChange:be=>{R(""),we(De=>({...De,[H.id]:be.target.value}))},"aria-label":`Review entity type for ${H.item.name}`,disabled:y,"data-testid":`select-entity-role-${H.id}`,children:[c.jsx("option",{value:"symbol",children:"Equipment / instrument / component symbol"}),c.jsx("option",{value:"directionArrow",children:"Direction Arrow"})]}),he==="directionArrow"&&c.jsx("small",{children:"Kept separate from equipment matching. Source insert layers and rotations are retained for later pipe alignment."})]}),(he==="symbol"||he==="directionArrow")&&H.item.sourceKind==="extracted-dwg"&&$n(H.item.fields,"Block asset ID")&&c.jsx(vD,{assetId:$n(H.item.fields,"Block asset ID"),candidateId:H.id,blockName:$n(H.item.fields,"Block name"),entityType:he,description:k[H.id]??(he==="directionArrow"?"Direction Arrow":$n(H.item.fields,"Item description")),disabled:y,onDescriptionChange:be=>G(De=>({...De,[H.id]:be}))}),c.jsx("div",{className:"candidate-fields","aria-label":`${Ei(he)} CAD standard values`,children:H.item.fields.filter(be=>he!=="directionArrow"||!["Fallback category","Target CAD layer","Wipeout mask boundary"].includes(be.label)).map((be,De)=>c.jsxs("div",{className:"candidate-field",children:[c.jsx("span",{children:be.label}),c.jsx("strong",{children:be.value||"—"})]},`${be.label}-${De}`))}),he==="symbol"&&Ne&&c.jsxs(c.Fragment,{children:[c.jsxs("label",{className:"candidate-fallback-category",children:[c.jsxs("span",{children:["Fallback category ",c.jsx("small",{children:"Required for safe same-category substitution"})]}),c.jsx("input",{value:P[H.id]??H.item.fields.find(be=>be.label==="Fallback category")?.value??"",onChange:be=>{R(""),B(De=>({...De,[H.id]:be.target.value}))},placeholder:"For example: pump, valve, or instrument","aria-label":`Fallback category for ${H.item.name}`})]}),(P[H.id]??H.item.fields.find(be=>be.label==="Fallback category")?.value??"").trim().toLowerCase()==="valve"&&c.jsx(gb,{value:F[H.id]??H.item.fields.find(be=>be.label==="Wipeout mask boundary")?.value??"",disabled:y,onChange:be=>{R(""),ce(De=>({...De,[H.id]:be}))}}),c.jsxs("label",{className:"candidate-fallback-category",children:[c.jsxs("span",{children:["Target CAD layer ",c.jsx("small",{children:"Actual approved layer; layer 0 is not allowed"})]}),c.jsxs("select",{value:ne[H.id]??H.item.fields.find(be=>be.label==="Target CAD layer")?.value??"",onChange:be=>{R(""),te(De=>({...De,[H.id]:be.target.value}))},"aria-label":`Target CAD layer for ${H.item.name}`,disabled:y||zr(H,t).length===0,children:[c.jsx("option",{value:"",children:zr(H,t).length?"Select an approved CAD layer…":"Approve a compatible layer first"}),zr(H,t).map(be=>c.jsx("option",{value:be,children:be},be))]}),c.jsx("small",{className:"candidate-layer-help",children:zr(H,t).length?"The AutoCAD runner will put the inserted block reference on this layer.":"Review and approve the matching source layer first. No layer is guessed automatically."}),c.jsx("small",{className:"candidate-layer-help",children:"Stated Legends layers: equipment uses EQUIP or f_EQUIP; instruments use f_Inst. Extract and approve the matching layer before it appears here."})]})]}),c.jsxs("div",{className:"candidate-actions",children:[c.jsx("span",{className:"candidate-scope-note",children:H.proposedScope==="project"?"Approve into isolated project library":H.proposedScope==="company"?"Approve to the Legends Library":"Unclassified source · project-only approval"}),(()=>{const be=he==="symbol"&&Ne;return H.proposedScope==="company"?c.jsxs("button",{className:"btn primary",onClick:()=>ze(H,"company"),disabled:y,title:be&&zr(H,t).length===0?"Approve a matching non-zero layer first.":void 0,"data-testid":`button-approve-company-${H.id}`,children:[c.jsx(co,{size:14}),"Approve to Legends Library"]}):c.jsxs("button",{className:"btn primary",onClick:()=>ze(H,"project"),disabled:y,title:be&&zr(H,t).length===0?"Approve a matching non-zero layer first.":void 0,"data-testid":`button-approve-project-${H.id}`,children:[c.jsx(co,{size:14}),"Approve to project"]})})(),c.jsx("button",{className:"btn subtle",onClick:()=>Re(H.id),disabled:y,"data-testid":`button-dismiss-${H.id}`,children:"Dismiss"})]})]},H.id)}),!kt.length&&c.jsxs("div",{className:"standards-empty",children:[c.jsx("span",{className:"empty-seal",children:X.length?c.jsx(Ii,{size:20}):c.jsx(Hm,{size:20})}),c.jsx("strong",{children:X.length?"No source mappings match":"Review queue is clear"}),c.jsx("p",{children:X.length?"Try another field value or category.":"New source-derived standards will appear here for human review."}),C||S!=="all"?c.jsx("button",{className:"btn subtle",onClick:()=>{T(""),A("all")},children:"Clear filters"}):null]})]}),Me.length>O&&c.jsxs("div",{className:"candidate-pagination",children:[c.jsxs("span",{children:["Showing ",rt*O+1,"–",Math.min((rt+1)*O,Me.length)," of ",Me.length," matching mappings"]}),c.jsxs("div",{children:[c.jsx("button",{className:"btn subtle",onClick:()=>x(H=>Math.max(0,H-1)),disabled:rt===0,children:"Previous"}),c.jsxs("span",{children:["Page ",rt+1," of ",mt]}),c.jsx("button",{className:"btn subtle",onClick:()=>x(H=>Math.min(mt-1,H+1)),disabled:rt>=mt-1,children:"Next"})]})]}),c.jsxs("footer",{className:"standards-list-foot",children:[c.jsx("span",{children:"CAD field values only"}),c.jsx("span",{children:"Source labels anonymized"})]})]}),!b&&c.jsxs("aside",{className:"standards-side",children:[c.jsxs("section",{className:"defaults-panel panel",children:[c.jsx("div",{className:"standards-panel-head",children:c.jsxs("div",{children:[c.jsx("span",{className:"standards-kicker",children:"ACTIVE CONFIGURATION"}),c.jsxs("h2",{children:[c.jsx(op,{size:16}),"Sheet-size defaults"]})]})}),c.jsxs("div",{className:"default-scope-tabs",role:"tablist","aria-label":"Defaults scope",children:[c.jsx("button",{role:"tab","aria-selected":f==="company",className:f==="company"?"selected":"",onClick:()=>E("company"),children:"Company"}),c.jsxs("button",{role:"tab","aria-selected":f==="projects",className:f==="projects"?"selected":"",onClick:()=>E("projects"),children:["Projects ",c.jsx("span",{children:ee.length})]})]}),f==="projects"&&c.jsx("div",{className:"project-picker",children:ee.length?c.jsxs("label",{children:[c.jsx("span",{children:"PROJECT LIBRARY"}),c.jsxs("div",{children:[c.jsx("select",{value:z,onChange:H=>L(H.target.value),"aria-label":"Select project library",children:ee.map(H=>c.jsx("option",{value:H,children:hb(H,ee)},H))}),c.jsx(Yr,{size:14})]})]}):c.jsxs("div",{className:"project-none",children:[c.jsx("span",{className:"empty-seal",children:c.jsx(wi,{size:17})}),c.jsx("strong",{children:"No project overrides yet"}),c.jsx("small",{children:"Project-specific standards will appear here once available."})]})}),c.jsxs("div",{className:"default-table",children:[c.jsxs("div",{className:"default-table-head",children:[c.jsx("span",{children:"DRAWING PURPOSE"}),c.jsx("span",{children:"SIZE"})]}),Ep.map(H=>{const he=f==="projects"&&z?t.projects[z]?.defaults[H]:void 0,Ne=he??t.companyDefaults[H];return c.jsxs("div",{className:"default-row",children:[c.jsxs("div",{children:[c.jsx("strong",{children:H}),f==="projects"&&c.jsx("small",{children:he?"Project override":"Inherited company default"})]}),f==="company"?c.jsxs("label",{className:"size-select",children:[c.jsx("select",{"aria-label":`${H} company sheet size`,value:t.companyDefaults[H],onChange:be=>pe(H,be.target.value),disabled:y,children:vs.map(be=>c.jsx("option",{value:be,children:be},be))}),c.jsx(Yr,{size:13})]}):z?c.jsxs("label",{className:`size-select ${he?"override":""}`,children:[c.jsx("select",{"aria-label":`${H} project sheet size`,value:Ne,onChange:be=>fe(z,H,be.target.value),disabled:y,children:vs.map(be=>c.jsx("option",{value:be,children:be},be))}),c.jsx(Yr,{size:13})]}):c.jsx("span",{className:"default-value",children:"—"})]},H)})]}),c.jsxs("div",{className:"defaults-note",children:[c.jsx(sp,{size:14}),c.jsx("span",{children:"Project selections change only that project. Legends Library defaults remain unchanged."})]})]}),c.jsxs("section",{className:"library-panel panel",children:[c.jsxs("div",{className:"standards-panel-head",children:[c.jsxs("div",{children:[c.jsx("span",{className:"standards-kicker",children:"APPROVED STANDARDS"}),c.jsxs("h2",{children:[c.jsx(wi,{size:16}),f==="company"?"Legends Library":"Project library"]})]}),c.jsx("span",{className:"standards-count",children:Y.length})]}),c.jsxs("div",{className:"approved-list",children:[Y.map(H=>c.jsxs("article",{className:"approved-item",children:[c.jsxs("div",{className:"approved-item-head",children:[c.jsx("span",{className:"approved-glyph",children:c.jsx(co,{size:13})}),c.jsxs("div",{children:[c.jsx("strong",{children:Ei(H.category)}),c.jsx("small",{children:f==="company"?"Legends Library standard":`${hb(z,ee)} · project-only`})]})]}),c.jsx("div",{className:"approved-fields",children:H.fields.map((he,Ne)=>c.jsxs("div",{children:[c.jsx("span",{children:he.label}),c.jsx("strong",{children:he.value||"—"})]},`${he.label}-${Ne}`))}),H.category==="symbol"&&H.sourceKind==="extracted-dwg"&&$n(H.fields,"Fallback category").toLowerCase()==="valve"&&c.jsxs(c.Fragment,{children:[c.jsx(gb,{value:ve[H.id]??H.fields.find(he=>he.label==="Wipeout mask boundary")?.value??"",disabled:y,onChange:he=>{R(""),se(Ne=>({...Ne,[H.id]:he}))}}),c.jsx("div",{className:"approved-mask-actions",children:c.jsxs("button",{type:"button",className:"btn primary",disabled:y,onClick:()=>Tt(H.id,H.fields),"data-testid":`button-save-valve-mask-${H.id}`,children:[c.jsx(co,{size:13}),"Save reviewed outline"]})})]})]},H.id)),!Y.length&&c.jsxs("div",{className:"approved-empty",children:[c.jsx("span",{className:"empty-seal",children:c.jsx(wi,{size:18})}),c.jsx("strong",{children:f==="company"?"No approved Legends Library standards":"No standards in this project"}),c.jsx("small",{children:f==="company"?"Review and approve source mappings to build the Legends Library.":"Project-approved standards remain isolated from Legends Library defaults."})]})]}),c.jsxs("footer",{className:"library-foot",children:[c.jsx("span",{children:"Visible values are standards fields"}),c.jsx("span",{children:"Descriptions hidden"})]})]})]})]}),c.jsxs("footer",{className:"standards-page-foot",children:[c.jsx("span",{children:"LOCAL-FIRST ENGINEERING WORKSPACE"}),c.jsx("span",{children:b?"Only approved mappings are offered to the CAD runner":"Legends Library and project standards are reviewed separately"})]})]})]})}function mb({backHref:t}){const[r]=q.useState(()=>{try{return{library:Tn(),canSave:!0,error:""}}catch(S){return{library:FS(),canSave:!1,error:S instanceof Error?S.message:"The local standards library could not be loaded."}}}),[s,o]=q.useState(r.library),l=q.useRef(r.library),[u,g]=q.useState(r.canSave),[p,m]=q.useState(r.error),y=S=>{if(!u)return m("The local library could not be read safely. Its saved contents were left unchanged."),!1;let A;try{A=S(l.current)}catch(I){return m(I instanceof Error?I.message:"The standards change could not be applied."),!1}try{return ki(A),l.current=A,o(A),m(""),!0}catch(I){const L=I instanceof Error?I.message:"The standards change could not be saved locally.";return L.startsWith("This browser could not save the CAD standards locally.")&&g(!1),m(L),!1}},b=(S,A,I)=>y(L=>pc(L,S,"company",A,I)),v=(S,A,I)=>y(L=>pc(L,S,"project",A,I)),f=(S,A)=>y(I=>KS(I,S,A)),E=S=>y(A=>ZS(A,S)),C=(S,A)=>y(I=>YS(I,S,A)),T=(S,A,I)=>{const L=l.current.projects[S]?.projectName??`Project ${String(Object.keys(l.current.projects).sort().indexOf(S)+1).padStart(2,"0")}`;y(N=>QS(N,S,L,A,I))};return c.jsx(wD,{library:s,reviewCandidates:s.reviewCandidates,reviewOnly:!0,backHref:t,onApproveCompany:b,onApproveProject:v,onUpdateReviewedItem:f,onDismiss:E,onSetCompanyDefault:C,onSetProjectDefault:T,storageNotice:p,readOnly:!u})}const xD="/pid-mapping-studio-app/".replace(/\/$/,"");function SD(){const[t]=Cb();return t==="/admin/library"||t.startsWith("/sign-in")||t.startsWith("/sign-up")?c.jsx(Ax,{to:"/"}):t==="/portal"||t==="/library"||t==="/"?c.jsx(j1,{}):t==="/workspace/pfd"?c.jsx(lb,{discipline:"pfd"}):t==="/workspace/pid"?c.jsx(lb,{discipline:"pid"}):t==="/workspace/pfd/engineering-data"?c.jsx(fb,{discipline:"pfd"}):t==="/workspace/pid/engineering-data"?c.jsx(fb,{discipline:"pid"}):t==="/standards-review/pfd"?c.jsx(mb,{backHref:"/workspace/pfd"}):t==="/standards-review/pid"?c.jsx(mb,{backHref:"/workspace/pid"}):c.jsx(q1,{})}function TD(){return c.jsx(Tx,{base:xD,children:c.jsx(O1,{children:c.jsx(SD,{})})})}zp.createRoot(document.getElementById("root"),{onCaughtError:(t,r)=>{console.error(t,r.componentStack)}}).render(c.jsx(TD,{}));export{Dn as _,AD as a,tT as c,Mi as g,ef as v,ND as w};
