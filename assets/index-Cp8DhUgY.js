const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-Cz5pwGIw.js","assets/_commonjs-dynamic-modules-TDtrdbi3.js","assets/exceljs.min-C4OREO5O.js"])))=>i.map(i=>d[i]);
function yc(t,r){for(var s=0;s<r.length;s++){const o=r[s];if(typeof o!="string"&&!Array.isArray(o)){for(const l in o)if(l!=="default"&&!(l in t)){const u=Object.getOwnPropertyDescriptor(o,l);u&&Object.defineProperty(t,l,u.get?u:{enumerable:!0,get:()=>o[l]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const g of u.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&o(g)}).observe(document,{childList:!0,subtree:!0});function s(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function o(l){if(l.ep)return;l.ep=!0;const u=s(l);fetch(l.href,u)}})();var SD=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function ji(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}function fb(t){if(Object.prototype.hasOwnProperty.call(t,"__esModule"))return t;var r=t.default;if(typeof r=="function"){var s=function o(){var l=!1;try{l=this instanceof o}catch{}return l?Reflect.construct(r,arguments,this.constructor):r.apply(this,arguments)};s.prototype=r.prototype}else s={};return Object.defineProperty(s,"__esModule",{value:!0}),Object.keys(t).forEach(function(o){var l=Object.getOwnPropertyDescriptor(t,o);Object.defineProperty(s,o,l.get?l:{enumerable:!0,get:function(){return t[o]}})}),s}var Ru={exports:{}},ci={};var Lm;function z0(){if(Lm)return ci;Lm=1;var t=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function s(o,l,u){var g=null;if(u!==void 0&&(g=""+u),l.key!==void 0&&(g=""+l.key),"key"in l){u={};for(var p in l)p!=="key"&&(u[p]=l[p])}else u=l;return l=u.ref,{$$typeof:t,type:o,key:g,ref:l!==void 0?l:null,props:u}}return ci.Fragment=r,ci.jsx=s,ci.jsxs=s,ci}var Pm;function Y0(){return Pm||(Pm=1,Ru.exports=z0()),Ru.exports}var c=Y0();const H0=ji(c),V0=yc({__proto__:null,default:H0},[c]);var _u={exports:{}},di={},Iu={exports:{}},Lu={};var km;function G0(){return km||(km=1,(function(t){function r($,Z){var fe=$.length;$.push(Z);e:for(;0<fe;){var we=fe-1>>>1,k=$[we];if(0<l(k,Z))$[we]=Z,$[fe]=k,fe=we;else break e}}function s($){return $.length===0?null:$[0]}function o($){if($.length===0)return null;var Z=$[0],fe=$.pop();if(fe!==Z){$[0]=fe;e:for(var we=0,k=$.length,ae=k>>>1;we<ae;){var U=2*(we+1)-1,G=$[U],ie=U+1,me=$[ie];if(0>l(G,fe))ie<k&&0>l(me,G)?($[we]=me,$[ie]=fe,we=ie):($[we]=G,$[U]=fe,we=U);else if(ie<k&&0>l(me,fe))$[we]=me,$[ie]=fe,we=ie;else break e}}return Z}function l($,Z){var fe=$.sortIndex-Z.sortIndex;return fe!==0?fe:$.id-Z.id}if(t.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;t.unstable_now=function(){return u.now()}}else{var g=Date,p=g.now();t.unstable_now=function(){return g.now()-p}}var y=[],m=[],b=1,f=null,v=3,E=!1,R=!1,T=!1,S=!1,A=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function N($){for(var Z=s(m);Z!==null;){if(Z.callback===null)o(m);else if(Z.startTime<=$)o(m),Z.sortIndex=Z.expirationTime,r(y,Z);else break;Z=s(m)}}function x($){if(T=!1,N($),!R)if(s(y)!==null)R=!0,q||(q=!0,J());else{var Z=s(m);Z!==null&&ne(x,Z.startTime-$)}}var q=!1,C=-1,P=5,z=-1;function Y(){return S?!0:!(t.unstable_now()-z<P)}function ee(){if(S=!1,q){var $=t.unstable_now();z=$;var Z=!0;try{e:{R=!1,T&&(T=!1,I(C),C=-1),E=!0;var fe=v;try{t:{for(N($),f=s(y);f!==null&&!(f.expirationTime>$&&Y());){var we=f.callback;if(typeof we=="function"){f.callback=null,v=f.priorityLevel;var k=we(f.expirationTime<=$);if($=t.unstable_now(),typeof k=="function"){f.callback=k,N($),Z=!0;break t}f===s(y)&&o(y),N($)}else o(y);f=s(y)}if(f!==null)Z=!0;else{var ae=s(m);ae!==null&&ne(x,ae.startTime-$),Z=!1}}break e}finally{f=null,v=fe,E=!1}Z=void 0}}finally{Z?J():q=!1}}}var J;if(typeof L=="function")J=function(){L(ee)};else if(typeof MessageChannel<"u"){var be=new MessageChannel,de=be.port2;be.port1.onmessage=ee,J=function(){de.postMessage(null)}}else J=function(){A(ee,0)};function ne($,Z){C=A(function(){$(t.unstable_now())},Z)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function($){$.callback=null},t.unstable_forceFrameRate=function($){0>$||125<$?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<$?Math.floor(1e3/$):5},t.unstable_getCurrentPriorityLevel=function(){return v},t.unstable_next=function($){switch(v){case 1:case 2:case 3:var Z=3;break;default:Z=v}var fe=v;v=Z;try{return $()}finally{v=fe}},t.unstable_requestPaint=function(){S=!0},t.unstable_runWithPriority=function($,Z){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var fe=v;v=$;try{return Z()}finally{v=fe}},t.unstable_scheduleCallback=function($,Z,fe){var we=t.unstable_now();switch(typeof fe=="object"&&fe!==null?(fe=fe.delay,fe=typeof fe=="number"&&0<fe?we+fe:we):fe=we,$){case 1:var k=-1;break;case 2:k=250;break;case 5:k=1073741823;break;case 4:k=1e4;break;default:k=5e3}return k=fe+k,$={id:b++,callback:Z,priorityLevel:$,startTime:fe,expirationTime:k,sortIndex:-1},fe>we?($.sortIndex=fe,r(m,$),s(y)===null&&$===s(m)&&(T?(I(C),C=-1):T=!0,ne(x,fe-we))):($.sortIndex=k,r(y,$),R||E||(R=!0,q||(q=!0,J()))),$},t.unstable_shouldYield=Y,t.unstable_wrapCallback=function($){var Z=v;return function(){var fe=v;v=Z;try{return $.apply(this,arguments)}finally{v=fe}}}})(Lu)),Lu}var Om;function X0(){return Om||(Om=1,Iu.exports=G0()),Iu.exports}var Pu={exports:{}},Fe={};var jm;function W0(){if(jm)return Fe;jm=1;var t=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),g=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),f=Symbol.iterator;function v(k){return k===null||typeof k!="object"?null:(k=f&&k[f]||k["@@iterator"],typeof k=="function"?k:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R=Object.assign,T={};function S(k,ae,U){this.props=k,this.context=ae,this.refs=T,this.updater=U||E}S.prototype.isReactComponent={},S.prototype.setState=function(k,ae){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,ae,"setState")},S.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function A(){}A.prototype=S.prototype;function I(k,ae,U){this.props=k,this.context=ae,this.refs=T,this.updater=U||E}var L=I.prototype=new A;L.constructor=I,R(L,S.prototype),L.isPureReactComponent=!0;var N=Array.isArray,x={H:null,A:null,T:null,S:null,V:null},q=Object.prototype.hasOwnProperty;function C(k,ae,U,G,ie,me){return U=me.ref,{$$typeof:t,type:k,key:ae,ref:U!==void 0?U:null,props:me}}function P(k,ae){return C(k.type,ae,void 0,void 0,void 0,k.props)}function z(k){return typeof k=="object"&&k!==null&&k.$$typeof===t}function Y(k){var ae={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(U){return ae[U]})}var ee=/\/+/g;function J(k,ae){return typeof k=="object"&&k!==null&&k.key!=null?Y(""+k.key):ae.toString(36)}function be(){}function de(k){switch(k.status){case"fulfilled":return k.value;case"rejected":throw k.reason;default:switch(typeof k.status=="string"?k.then(be,be):(k.status="pending",k.then(function(ae){k.status==="pending"&&(k.status="fulfilled",k.value=ae)},function(ae){k.status==="pending"&&(k.status="rejected",k.reason=ae)})),k.status){case"fulfilled":return k.value;case"rejected":throw k.reason}}throw k}function ne(k,ae,U,G,ie){var me=typeof k;(me==="undefined"||me==="boolean")&&(k=null);var Ee=!1;if(k===null)Ee=!0;else switch(me){case"bigint":case"string":case"number":Ee=!0;break;case"object":switch(k.$$typeof){case t:case r:Ee=!0;break;case b:return Ee=k._init,ne(Ee(k._payload),ae,U,G,ie)}}if(Ee)return ie=ie(k),Ee=G===""?"."+J(k,0):G,N(ie)?(U="",Ee!=null&&(U=Ee.replace(ee,"$&/")+"/"),ne(ie,ae,U,"",function(xt){return xt})):ie!=null&&(z(ie)&&(ie=P(ie,U+(ie.key==null||k&&k.key===ie.key?"":(""+ie.key).replace(ee,"$&/")+"/")+Ee)),ae.push(ie)),1;Ee=0;var Be=G===""?".":G+":";if(N(k))for(var Re=0;Re<k.length;Re++)G=k[Re],me=Be+J(G,Re),Ee+=ne(G,ae,U,me,ie);else if(Re=v(k),typeof Re=="function")for(k=Re.call(k),Re=0;!(G=k.next()).done;)G=G.value,me=Be+J(G,Re++),Ee+=ne(G,ae,U,me,ie);else if(me==="object"){if(typeof k.then=="function")return ne(de(k),ae,U,G,ie);throw ae=String(k),Error("Objects are not valid as a React child (found: "+(ae==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":ae)+"). If you meant to render a collection of children, use an array instead.")}return Ee}function $(k,ae,U){if(k==null)return k;var G=[],ie=0;return ne(k,G,"","",function(me){return ae.call(U,me,ie++)}),G}function Z(k){if(k._status===-1){var ae=k._result;ae=ae(),ae.then(function(U){(k._status===0||k._status===-1)&&(k._status=1,k._result=U)},function(U){(k._status===0||k._status===-1)&&(k._status=2,k._result=U)}),k._status===-1&&(k._status=0,k._result=ae)}if(k._status===1)return k._result.default;throw k._result}var fe=typeof reportError=="function"?reportError:function(k){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ae=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof k=="object"&&k!==null&&typeof k.message=="string"?String(k.message):String(k),error:k});if(!window.dispatchEvent(ae))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",k);return}console.error(k)};function we(){}return Fe.Children={map:$,forEach:function(k,ae,U){$(k,function(){ae.apply(this,arguments)},U)},count:function(k){var ae=0;return $(k,function(){ae++}),ae},toArray:function(k){return $(k,function(ae){return ae})||[]},only:function(k){if(!z(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},Fe.Component=S,Fe.Fragment=s,Fe.Profiler=l,Fe.PureComponent=I,Fe.StrictMode=o,Fe.Suspense=y,Fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,Fe.__COMPILER_RUNTIME={__proto__:null,c:function(k){return x.H.useMemoCache(k)}},Fe.cache=function(k){return function(){return k.apply(null,arguments)}},Fe.cloneElement=function(k,ae,U){if(k==null)throw Error("The argument must be a React element, but you passed "+k+".");var G=R({},k.props),ie=k.key,me=void 0;if(ae!=null)for(Ee in ae.ref!==void 0&&(me=void 0),ae.key!==void 0&&(ie=""+ae.key),ae)!q.call(ae,Ee)||Ee==="key"||Ee==="__self"||Ee==="__source"||Ee==="ref"&&ae.ref===void 0||(G[Ee]=ae[Ee]);var Ee=arguments.length-2;if(Ee===1)G.children=U;else if(1<Ee){for(var Be=Array(Ee),Re=0;Re<Ee;Re++)Be[Re]=arguments[Re+2];G.children=Be}return C(k.type,ie,void 0,void 0,me,G)},Fe.createContext=function(k){return k={$$typeof:g,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null},k.Provider=k,k.Consumer={$$typeof:u,_context:k},k},Fe.createElement=function(k,ae,U){var G,ie={},me=null;if(ae!=null)for(G in ae.key!==void 0&&(me=""+ae.key),ae)q.call(ae,G)&&G!=="key"&&G!=="__self"&&G!=="__source"&&(ie[G]=ae[G]);var Ee=arguments.length-2;if(Ee===1)ie.children=U;else if(1<Ee){for(var Be=Array(Ee),Re=0;Re<Ee;Re++)Be[Re]=arguments[Re+2];ie.children=Be}if(k&&k.defaultProps)for(G in Ee=k.defaultProps,Ee)ie[G]===void 0&&(ie[G]=Ee[G]);return C(k,me,void 0,void 0,null,ie)},Fe.createRef=function(){return{current:null}},Fe.forwardRef=function(k){return{$$typeof:p,render:k}},Fe.isValidElement=z,Fe.lazy=function(k){return{$$typeof:b,_payload:{_status:-1,_result:k},_init:Z}},Fe.memo=function(k,ae){return{$$typeof:m,type:k,compare:ae===void 0?null:ae}},Fe.startTransition=function(k){var ae=x.T,U={};x.T=U;try{var G=k(),ie=x.S;ie!==null&&ie(U,G),typeof G=="object"&&G!==null&&typeof G.then=="function"&&G.then(we,fe)}catch(me){fe(me)}finally{x.T=ae}},Fe.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},Fe.use=function(k){return x.H.use(k)},Fe.useActionState=function(k,ae,U){return x.H.useActionState(k,ae,U)},Fe.useCallback=function(k,ae){return x.H.useCallback(k,ae)},Fe.useContext=function(k){return x.H.useContext(k)},Fe.useDebugValue=function(){},Fe.useDeferredValue=function(k,ae){return x.H.useDeferredValue(k,ae)},Fe.useEffect=function(k,ae,U){var G=x.H;if(typeof U=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return G.useEffect(k,ae)},Fe.useId=function(){return x.H.useId()},Fe.useImperativeHandle=function(k,ae,U){return x.H.useImperativeHandle(k,ae,U)},Fe.useInsertionEffect=function(k,ae){return x.H.useInsertionEffect(k,ae)},Fe.useLayoutEffect=function(k,ae){return x.H.useLayoutEffect(k,ae)},Fe.useMemo=function(k,ae){return x.H.useMemo(k,ae)},Fe.useOptimistic=function(k,ae){return x.H.useOptimistic(k,ae)},Fe.useReducer=function(k,ae,U){return x.H.useReducer(k,ae,U)},Fe.useRef=function(k){return x.H.useRef(k)},Fe.useState=function(k){return x.H.useState(k)},Fe.useSyncExternalStore=function(k,ae,U){return x.H.useSyncExternalStore(k,ae,U)},Fe.useTransition=function(){return x.H.useTransition()},Fe.version="19.1.4",Fe}var qm;function bc(){return qm||(qm=1,Pu.exports=W0()),Pu.exports}var ku={exports:{}},Da={};var Mm;function K0(){if(Mm)return Da;Mm=1;var t=bc();function r(y){var m="https://react.dev/errors/"+y;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var b=2;b<arguments.length;b++)m+="&args[]="+encodeURIComponent(arguments[b])}return"Minified React error #"+y+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var o={d:{f:s,r:function(){throw Error(r(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},l=Symbol.for("react.portal");function u(y,m,b){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:f==null?null:""+f,children:y,containerInfo:m,implementation:b}}var g=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(y,m){if(y==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Da.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,Da.createPortal=function(y,m){var b=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(r(299));return u(y,m,null,b)},Da.flushSync=function(y){var m=g.T,b=o.p;try{if(g.T=null,o.p=2,y)return y()}finally{g.T=m,o.p=b,o.d.f()}},Da.preconnect=function(y,m){typeof y=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,o.d.C(y,m))},Da.prefetchDNS=function(y){typeof y=="string"&&o.d.D(y)},Da.preinit=function(y,m){if(typeof y=="string"&&m&&typeof m.as=="string"){var b=m.as,f=p(b,m.crossOrigin),v=typeof m.integrity=="string"?m.integrity:void 0,E=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;b==="style"?o.d.S(y,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:f,integrity:v,fetchPriority:E}):b==="script"&&o.d.X(y,{crossOrigin:f,integrity:v,fetchPriority:E,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Da.preinitModule=function(y,m){if(typeof y=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var b=p(m.as,m.crossOrigin);o.d.M(y,{crossOrigin:b,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&o.d.M(y)},Da.preload=function(y,m){if(typeof y=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var b=m.as,f=p(b,m.crossOrigin);o.d.L(y,b,{crossOrigin:f,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Da.preloadModule=function(y,m){if(typeof y=="string")if(m){var b=p(m.as,m.crossOrigin);o.d.m(y,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:b,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else o.d.m(y)},Da.requestFormReset=function(y){o.d.r(y)},Da.unstable_batchedUpdates=function(y,m){return y(m)},Da.useFormState=function(y,m,b){return g.H.useFormState(y,m,b)},Da.useFormStatus=function(){return g.H.useHostTransitionStatus()},Da.version="19.1.4",Da}var $m;function hb(){if($m)return ku.exports;$m=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(r){console.error(r)}}return t(),ku.exports=K0(),ku.exports}var Fm;function Z0(){if(Fm)return di;Fm=1;var t=X0(),r=bc(),s=hb();function o(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)a+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){var a=e,n=e;if(e.alternate)for(;a.return;)a=a.return;else{e=a;do a=e,(a.flags&4098)!==0&&(n=a.return),e=a.return;while(e)}return a.tag===3?n:null}function g(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(o(188))}function y(e){var a=e.alternate;if(!a){if(a=u(e),a===null)throw Error(o(188));return a!==e?null:e}for(var n=e,i=a;;){var d=n.return;if(d===null)break;var h=d.alternate;if(h===null){if(i=d.return,i!==null){n=i;continue}break}if(d.child===h.child){for(h=d.child;h;){if(h===n)return p(d),e;if(h===i)return p(d),a;h=h.sibling}throw Error(o(188))}if(n.return!==i.return)n=d,i=h;else{for(var w=!1,D=d.child;D;){if(D===n){w=!0,n=d,i=h;break}if(D===i){w=!0,i=d,n=h;break}D=D.sibling}if(!w){for(D=h.child;D;){if(D===n){w=!0,n=h,i=d;break}if(D===i){w=!0,i=h,n=d;break}D=D.sibling}if(!w)throw Error(o(189))}}if(n.alternate!==i)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?e:a}function m(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=m(e),a!==null)return a;e=e.sibling}return null}var b=Object.assign,f=Symbol.for("react.element"),v=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),T=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),I=Symbol.for("react.consumer"),L=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),q=Symbol.for("react.suspense_list"),C=Symbol.for("react.memo"),P=Symbol.for("react.lazy"),z=Symbol.for("react.activity"),Y=Symbol.for("react.memo_cache_sentinel"),ee=Symbol.iterator;function J(e){return e===null||typeof e!="object"?null:(e=ee&&e[ee]||e["@@iterator"],typeof e=="function"?e:null)}var be=Symbol.for("react.client.reference");function de(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===be?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case R:return"Fragment";case S:return"Profiler";case T:return"StrictMode";case x:return"Suspense";case q:return"SuspenseList";case z:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case L:return(e.displayName||"Context")+".Provider";case I:return(e._context.displayName||"Context")+".Consumer";case N:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case C:return a=e.displayName||null,a!==null?a:de(e.type)||"Memo";case P:a=e._payload,e=e._init;try{return de(e(a))}catch{}}return null}var ne=Array.isArray,$=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,fe={pending:!1,data:null,method:null,action:null},we=[],k=-1;function ae(e){return{current:e}}function U(e){0>k||(e.current=we[k],we[k]=null,k--)}function G(e,a){k++,we[k]=e.current,e.current=a}var ie=ae(null),me=ae(null),Ee=ae(null),Be=ae(null);function Re(e,a){switch(G(Ee,a),G(me,e),G(ie,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?om(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=om(a),e=im(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}U(ie),G(ie,e)}function xt(){U(ie),U(me),U(Ee)}function Me(e){e.memoizedState!==null&&G(Be,e);var a=ie.current,n=im(a,e.type);a!==n&&(G(me,e),G(ie,n))}function gt(e){me.current===e&&(U(ie),U(me)),Be.current===e&&(U(Be),ri._currentValue=fe)}var at=Object.prototype.hasOwnProperty,_t=t.unstable_scheduleCallback,bt=t.unstable_cancelCallback,B=t.unstable_shouldYield,ue=t.unstable_requestPaint,pe=t.unstable_now,H=t.unstable_getCurrentPriorityLevel,he=t.unstable_ImmediatePriority,Ne=t.unstable_UserBlockingPriority,ve=t.unstable_NormalPriority,De=t.unstable_LowPriority,Je=t.unstable_IdlePriority,$e=t.log,Le=t.unstable_setDisableYieldValue,ot=null,Se=null;function et(e){if(typeof $e=="function"&&Le(e),Se&&typeof Se.setStrictMode=="function")try{Se.setStrictMode(ot,e)}catch{}}var nt=Math.clz32?Math.clz32:nn,na=Math.log,Zt=Math.LN2;function nn(e){return e>>>=0,e===0?32:31-(na(e)/Zt|0)|0}var xa=256,vt=4194304;function It(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Lt(e,a,n){var i=e.pendingLanes;if(i===0)return 0;var d=0,h=e.suspendedLanes,w=e.pingedLanes;e=e.warmLanes;var D=i&134217727;return D!==0?(i=D&~h,i!==0?d=It(i):(w&=D,w!==0?d=It(w):n||(n=D&~e,n!==0&&(d=It(n))))):(D=i&~h,D!==0?d=It(D):w!==0?d=It(w):n||(n=i&~e,n!==0&&(d=It(n)))),d===0?0:a!==0&&a!==d&&(a&h)===0&&(h=d&-d,n=a&-a,h>=n||h===32&&(n&4194048)!==0)?a:d}function ua(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function Ba(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ke(){var e=xa;return xa<<=1,(xa&4194048)===0&&(xa=256),e}function ra(){var e=vt;return vt<<=1,(vt&62914560)===0&&(vt=4194304),e}function Ht(e){for(var a=[],n=0;31>n;n++)a.push(e);return a}function Oa(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Vt(e,a,n,i,d,h){var w=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var D=e.entanglements,M=e.expirationTimes,K=e.hiddenUpdates;for(n=w&~n;0<n;){var oe=31-nt(n),ce=1<<oe;D[oe]=0,M[oe]=-1;var Q=K[oe];if(Q!==null)for(K[oe]=null,oe=0;oe<Q.length;oe++){var te=Q[oe];te!==null&&(te.lane&=-536870913)}n&=~ce}i!==0&&za(e,i,0),h!==0&&d===0&&e.tag!==0&&(e.suspendedLanes|=h&~(w&~a))}function za(e,a,n){e.pendingLanes|=a,e.suspendedLanes&=~a;var i=31-nt(a);e.entangledLanes|=a,e.entanglements[i]=e.entanglements[i]|1073741824|n&4194090}function pa(e,a){var n=e.entangledLanes|=a;for(e=e.entanglements;n;){var i=31-nt(n),d=1<<i;d&a|e[i]&a&&(e[i]|=a),n&=~d}}function Gt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Oe(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function fa(){var e=Z.p;return e!==0?e:(e=window.event,e===void 0?32:Dm(e.type))}function sa(e,a){var n=Z.p;try{return Z.p=e,a()}finally{Z.p=n}}var Dt=Math.random().toString(36).slice(2),mt="__reactFiber$"+Dt,Ut="__reactProps$"+Dt,Pt="__reactContainer$"+Dt,kt="__reactEvents$"+Dt,Tn="__reactListeners$"+Dt,ur="__reactHandles$"+Dt,Ca="__reactResources$"+Dt,An="__reactMarker$"+Dt;function Vr(e){delete e[mt],delete e[Ut],delete e[kt],delete e[Tn],delete e[ur]}function Dn(e){var a=e[mt];if(a)return a;for(var n=e.parentNode;n;){if(a=n[Pt]||n[mt]){if(n=a.alternate,a.child!==null||n!==null&&n.child!==null)for(e=um(e);e!==null;){if(n=e[mt])return n;e=um(e)}return a}e=n,n=e.parentNode}return null}function fn(e){if(e=e[mt]||e[Pt]){var a=e.tag;if(a===5||a===6||a===13||a===26||a===27||a===3)return e}return null}function Bn(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(o(33))}function hn(e){var a=e[Ca];return a||(a=e[Ca]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function Nt(e){e[An]=!0}var Ss=new Set,pr={};function Ot(e,a){Ya(e,a),Ya(e+"Capture",a)}function Ya(e,a){for(pr[e]=a,e=0;e<a.length;e++)Ss.add(a[e])}var _=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),W={},ge={};function Pe(e){return at.call(ge,e)?!0:at.call(W,e)?!1:_.test(e)?ge[e]=!0:(W[e]=!0,!1)}function O(e,a,n){if(Pe(a))if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var i=a.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,""+n)}}function re(e,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,""+n)}}function ye(e,a,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(a,n,""+i)}}var xe,Ce;function je(e){if(xe===void 0)try{throw Error()}catch(n){var a=n.stack.trim().match(/\n( *(at )?)/);xe=a&&a[1]||"",Ce=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+xe+e+Ce}var rt=!1;function Ct(e,a){if(!e||rt)return"";rt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(a){var ce=function(){throw Error()};if(Object.defineProperty(ce.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ce,[])}catch(te){var Q=te}Reflect.construct(e,[],ce)}else{try{ce.call()}catch(te){Q=te}e.call(ce.prototype)}}else{try{throw Error()}catch(te){Q=te}(ce=e())&&typeof ce.catch=="function"&&ce.catch(function(){})}}catch(te){if(te&&Q&&typeof te.stack=="string")return[te.stack,Q.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var d=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");d&&d.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=i.DetermineComponentFrameRoot(),w=h[0],D=h[1];if(w&&D){var M=w.split(`
`),K=D.split(`
`);for(d=i=0;i<M.length&&!M[i].includes("DetermineComponentFrameRoot");)i++;for(;d<K.length&&!K[d].includes("DetermineComponentFrameRoot");)d++;if(i===M.length||d===K.length)for(i=M.length-1,d=K.length-1;1<=i&&0<=d&&M[i]!==K[d];)d--;for(;1<=i&&0<=d;i--,d--)if(M[i]!==K[d]){if(i!==1||d!==1)do if(i--,d--,0>d||M[i]!==K[d]){var oe=`
`+M[i].replace(" at new "," at ");return e.displayName&&oe.includes("<anonymous>")&&(oe=oe.replace("<anonymous>",e.displayName)),oe}while(1<=i&&0<=d);break}}}finally{rt=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?je(n):""}function Ra(e){switch(e.tag){case 26:case 27:case 5:return je(e.type);case 16:return je("Lazy");case 13:return je("Suspense");case 19:return je("SuspenseList");case 0:case 15:return Ct(e.type,!1);case 11:return Ct(e.type.render,!1);case 1:return Ct(e.type,!0);case 31:return je("Activity");default:return""}}function jt(e){try{var a="";do a+=Ra(e),e=e.return;while(e);return a}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function Et(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Nn(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function zn(e){var a=Nn(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,a),i=""+e[a];if(!e.hasOwnProperty(a)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var d=n.get,h=n.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return d.call(this)},set:function(w){i=""+w,h.call(this,w)}}),Object.defineProperty(e,a,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(w){i=""+w},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function Ts(e){e._valueTracker||(e._valueTracker=zn(e))}function mo(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var n=a.getValue(),i="";return e&&(i=Nn(e)?e.checked?"true":"false":e.value),e=i,e!==n?(a.setValue(e),!0):!1}function Gr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var lt=/[\n"\\]/g;function qe(e){return e.replace(lt,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function Cn(e,a,n,i,d,h,w,D){e.name="",w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.type=w:e.removeAttribute("type"),a!=null?w==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+Et(a)):e.value!==""+Et(a)&&(e.value=""+Et(a)):w!=="submit"&&w!=="reset"||e.removeAttribute("value"),a!=null?_a(e,w,Et(a)):n!=null?_a(e,w,Et(n)):i!=null&&e.removeAttribute("value"),d==null&&h!=null&&(e.defaultChecked=!!h),d!=null&&(e.checked=d&&typeof d!="function"&&typeof d!="symbol"),D!=null&&typeof D!="function"&&typeof D!="symbol"&&typeof D!="boolean"?e.name=""+Et(D):e.removeAttribute("name")}function Sa(e,a,n,i,d,h,w,D){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.type=h),a!=null||n!=null){if(!(h!=="submit"&&h!=="reset"||a!=null))return;n=n!=null?""+Et(n):"",a=a!=null?""+Et(a):n,D||a===e.value||(e.value=a),e.defaultValue=a}i=i??d,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=D?e.checked:!!i,e.defaultChecked=!!i,w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"&&(e.name=w)}function _a(e,a,n){a==="number"&&Gr(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Ta(e,a,n,i){if(e=e.options,a){a={};for(var d=0;d<n.length;d++)a["$"+n[d]]=!0;for(n=0;n<e.length;n++)d=a.hasOwnProperty("$"+e[n].value),e[n].selected!==d&&(e[n].selected=d),d&&i&&(e[n].defaultSelected=!0)}else{for(n=""+Et(n),a=null,d=0;d<e.length;d++){if(e[d].value===n){e[d].selected=!0,i&&(e[d].defaultSelected=!0);return}a!==null||e[d].disabled||(a=e[d])}a!==null&&(a.selected=!0)}}function fr(e,a,n){if(a!=null&&(a=""+Et(a),a!==e.value&&(e.value=a),n==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=n!=null?""+Et(n):""}function As(e,a,n,i){if(a==null){if(i!=null){if(n!=null)throw Error(o(92));if(ne(i)){if(1<i.length)throw Error(o(93));i=i[0]}n=i}n==null&&(n=""),a=n}n=Et(a),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i)}function Ge(e,a){if(a){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=a;return}}e.textContent=a}var qt=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ja(e,a,n){var i=a.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":i?e.setProperty(a,n):typeof n!="number"||n===0||qt.has(a)?a==="float"?e.cssFloat=n:e[a]=(""+n).trim():e[a]=n+"px"}function Ha(e,a,n){if(a!=null&&typeof a!="object")throw Error(o(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||a!=null&&a.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var d in a)i=a[d],a.hasOwnProperty(d)&&n[d]!==i&&ja(e,d,i)}else for(var h in a)a.hasOwnProperty(h)&&ja(e,h,a[h])}function Qt(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Xr=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Wr=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ha(e){return Wr.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Va=null;function Ga(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var gn=null,Ds=null;function lf(e){var a=fn(e);if(a&&(e=a.stateNode)){var n=e[Ut]||null;e:switch(e=a.stateNode,a.type){case"input":if(Cn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),a=n.name,n.type==="radio"&&a!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+qe(""+a)+'"][type="radio"]'),a=0;a<n.length;a++){var i=n[a];if(i!==e&&i.form===e.form){var d=i[Ut]||null;if(!d)throw Error(o(90));Cn(i,d.value,d.defaultValue,d.defaultValue,d.checked,d.defaultChecked,d.type,d.name)}}for(a=0;a<n.length;a++)i=n[a],i.form===e.form&&mo(i)}break e;case"textarea":fr(e,n.value,n.defaultValue);break e;case"select":a=n.value,a!=null&&Ta(e,!!n.multiple,a,!1)}}}var Ic=!1;function cf(e,a,n){if(Ic)return e(a,n);Ic=!0;try{var i=e(a);return i}finally{if(Ic=!1,(gn!==null||Ds!==null)&&(Rl(),gn&&(a=gn,e=Ds,Ds=gn=null,lf(a),e)))for(a=0;a<e.length;a++)lf(e[a])}}function yo(e,a){var n=e.stateNode;if(n===null)return null;var i=n[Ut]||null;if(i===null)return null;n=i[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(o(231,a,typeof n));return n}var Yn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Lc=!1;if(Yn)try{var bo={};Object.defineProperty(bo,"passive",{get:function(){Lc=!0}}),window.addEventListener("test",bo,bo),window.removeEventListener("test",bo,bo)}catch{Lc=!1}var hr=null,Pc=null,Hi=null;function df(){if(Hi)return Hi;var e,a=Pc,n=a.length,i,d="value"in hr?hr.value:hr.textContent,h=d.length;for(e=0;e<n&&a[e]===d[e];e++);var w=n-e;for(i=1;i<=w&&a[n-i]===d[h-i];i++);return Hi=d.slice(e,1<i?1-i:void 0)}function Vi(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function Gi(){return!0}function uf(){return!1}function qa(e){function a(n,i,d,h,w){this._reactName=n,this._targetInst=d,this.type=i,this.nativeEvent=h,this.target=w,this.currentTarget=null;for(var D in e)e.hasOwnProperty(D)&&(n=e[D],this[D]=n?n(h):h[D]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Gi:uf,this.isPropagationStopped=uf,this}return b(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Gi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Gi)},persist:function(){},isPersistent:Gi}),a}var Kr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xi=qa(Kr),vo=b({},Kr,{view:0,detail:0}),zv=qa(vo),kc,Oc,Eo,Wi=b({},vo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Eo&&(Eo&&e.type==="mousemove"?(kc=e.screenX-Eo.screenX,Oc=e.screenY-Eo.screenY):Oc=kc=0,Eo=e),kc)},movementY:function(e){return"movementY"in e?e.movementY:Oc}}),pf=qa(Wi),Yv=b({},Wi,{dataTransfer:0}),Hv=qa(Yv),Vv=b({},vo,{relatedTarget:0}),jc=qa(Vv),Gv=b({},Kr,{animationName:0,elapsedTime:0,pseudoElement:0}),Xv=qa(Gv),Wv=b({},Kr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Kv=qa(Wv),Zv=b({},Kr,{data:0}),ff=qa(Zv),Qv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Jv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},eE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function tE(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=eE[e])?!!a[e]:!1}function qc(){return tE}var aE=b({},vo,{key:function(e){if(e.key){var a=Qv[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=Vi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Jv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qc,charCode:function(e){return e.type==="keypress"?Vi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Vi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),nE=qa(aE),rE=b({},Wi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hf=qa(rE),sE=b({},vo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qc}),oE=qa(sE),iE=b({},Kr,{propertyName:0,elapsedTime:0,pseudoElement:0}),lE=qa(iE),cE=b({},Wi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),dE=qa(cE),uE=b({},Kr,{newState:0,oldState:0}),pE=qa(uE),fE=[9,13,27,32],Mc=Yn&&"CompositionEvent"in window,wo=null;Yn&&"documentMode"in document&&(wo=document.documentMode);var hE=Yn&&"TextEvent"in window&&!wo,gf=Yn&&(!Mc||wo&&8<wo&&11>=wo),mf=" ",yf=!1;function bf(e,a){switch(e){case"keyup":return fE.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function vf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ns=!1;function gE(e,a){switch(e){case"compositionend":return vf(a);case"keypress":return a.which!==32?null:(yf=!0,mf);case"textInput":return e=a.data,e===mf&&yf?null:e;default:return null}}function mE(e,a){if(Ns)return e==="compositionend"||!Mc&&bf(e,a)?(e=df(),Hi=Pc=hr=null,Ns=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return gf&&a.locale!=="ko"?null:a.data;default:return null}}var yE={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ef(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!yE[e.type]:a==="textarea"}function wf(e,a,n,i){gn?Ds?Ds.push(i):Ds=[i]:gn=i,a=Ol(a,"onChange"),0<a.length&&(n=new Xi("onChange","change",null,n,i),e.push({event:n,listeners:a}))}var xo=null,So=null;function bE(e){tm(e,0)}function Ki(e){var a=Bn(e);if(mo(a))return e}function xf(e,a){if(e==="change")return a}var Sf=!1;if(Yn){var $c;if(Yn){var Fc="oninput"in document;if(!Fc){var Tf=document.createElement("div");Tf.setAttribute("oninput","return;"),Fc=typeof Tf.oninput=="function"}$c=Fc}else $c=!1;Sf=$c&&(!document.documentMode||9<document.documentMode)}function Af(){xo&&(xo.detachEvent("onpropertychange",Df),So=xo=null)}function Df(e){if(e.propertyName==="value"&&Ki(So)){var a=[];wf(a,So,e,Ga(e)),cf(bE,a)}}function vE(e,a,n){e==="focusin"?(Af(),xo=a,So=n,xo.attachEvent("onpropertychange",Df)):e==="focusout"&&Af()}function EE(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ki(So)}function wE(e,a){if(e==="click")return Ki(a)}function xE(e,a){if(e==="input"||e==="change")return Ki(a)}function SE(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var Xa=typeof Object.is=="function"?Object.is:SE;function To(e,a){if(Xa(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var n=Object.keys(e),i=Object.keys(a);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var d=n[i];if(!at.call(a,d)||!Xa(e[d],a[d]))return!1}return!0}function Nf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Cf(e,a){var n=Nf(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=a&&i>=a)return{node:n,offset:a-e};e=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Nf(n)}}function Rf(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?Rf(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function _f(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=Gr(e.document);a instanceof e.HTMLIFrameElement;){try{var n=typeof a.contentWindow.location.href=="string"}catch{n=!1}if(n)e=a.contentWindow;else break;a=Gr(e.document)}return a}function Uc(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var TE=Yn&&"documentMode"in document&&11>=document.documentMode,Cs=null,Bc=null,Ao=null,zc=!1;function If(e,a,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;zc||Cs==null||Cs!==Gr(i)||(i=Cs,"selectionStart"in i&&Uc(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ao&&To(Ao,i)||(Ao=i,i=Ol(Bc,"onSelect"),0<i.length&&(a=new Xi("onSelect","select",null,a,n),e.push({event:a,listeners:i}),a.target=Cs)))}function Zr(e,a){var n={};return n[e.toLowerCase()]=a.toLowerCase(),n["Webkit"+e]="webkit"+a,n["Moz"+e]="moz"+a,n}var Rs={animationend:Zr("Animation","AnimationEnd"),animationiteration:Zr("Animation","AnimationIteration"),animationstart:Zr("Animation","AnimationStart"),transitionrun:Zr("Transition","TransitionRun"),transitionstart:Zr("Transition","TransitionStart"),transitioncancel:Zr("Transition","TransitionCancel"),transitionend:Zr("Transition","TransitionEnd")},Yc={},Lf={};Yn&&(Lf=document.createElement("div").style,"AnimationEvent"in window||(delete Rs.animationend.animation,delete Rs.animationiteration.animation,delete Rs.animationstart.animation),"TransitionEvent"in window||delete Rs.transitionend.transition);function Qr(e){if(Yc[e])return Yc[e];if(!Rs[e])return e;var a=Rs[e],n;for(n in a)if(a.hasOwnProperty(n)&&n in Lf)return Yc[e]=a[n];return e}var Pf=Qr("animationend"),kf=Qr("animationiteration"),Of=Qr("animationstart"),AE=Qr("transitionrun"),DE=Qr("transitionstart"),NE=Qr("transitioncancel"),jf=Qr("transitionend"),qf=new Map,Hc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Hc.push("scrollEnd");function mn(e,a){qf.set(e,a),Ot(a,[e])}var Mf=new WeakMap;function rn(e,a){if(typeof e=="object"&&e!==null){var n=Mf.get(e);return n!==void 0?n:(a={value:e,source:a,stack:jt(a)},Mf.set(e,a),a)}return{value:e,source:a,stack:jt(a)}}var sn=[],_s=0,Vc=0;function Zi(){for(var e=_s,a=Vc=_s=0;a<e;){var n=sn[a];sn[a++]=null;var i=sn[a];sn[a++]=null;var d=sn[a];sn[a++]=null;var h=sn[a];if(sn[a++]=null,i!==null&&d!==null){var w=i.pending;w===null?d.next=d:(d.next=w.next,w.next=d),i.pending=d}h!==0&&$f(n,d,h)}}function Qi(e,a,n,i){sn[_s++]=e,sn[_s++]=a,sn[_s++]=n,sn[_s++]=i,Vc|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Gc(e,a,n,i){return Qi(e,a,n,i),Ji(e)}function Is(e,a){return Qi(e,null,null,a),Ji(e)}function $f(e,a,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var d=!1,h=e.return;h!==null;)h.childLanes|=n,i=h.alternate,i!==null&&(i.childLanes|=n),h.tag===22&&(e=h.stateNode,e===null||e._visibility&1||(d=!0)),e=h,h=h.return;return e.tag===3?(h=e.stateNode,d&&a!==null&&(d=31-nt(n),e=h.hiddenUpdates,i=e[d],i===null?e[d]=[a]:i.push(a),a.lane=n|536870912),h):null}function Ji(e){if(50<Ko)throw Ko=0,Jd=null,Error(o(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var Ls={};function CE(e,a,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wa(e,a,n,i){return new CE(e,a,n,i)}function Xc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hn(e,a){var n=e.alternate;return n===null?(n=Wa(e.tag,a,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=a,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,a=e.dependencies,n.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ff(e,a){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,a=n.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function el(e,a,n,i,d,h){var w=0;if(i=e,typeof e=="function")Xc(e)&&(w=1);else if(typeof e=="string")w=_0(e,n,ie.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case z:return e=Wa(31,n,a,d),e.elementType=z,e.lanes=h,e;case R:return Jr(n.children,d,h,a);case T:w=8,d|=24;break;case S:return e=Wa(12,n,a,d|2),e.elementType=S,e.lanes=h,e;case x:return e=Wa(13,n,a,d),e.elementType=x,e.lanes=h,e;case q:return e=Wa(19,n,a,d),e.elementType=q,e.lanes=h,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case A:case L:w=10;break e;case I:w=9;break e;case N:w=11;break e;case C:w=14;break e;case P:w=16,i=null;break e}w=29,n=Error(o(130,e===null?"null":typeof e,"")),i=null}return a=Wa(w,n,a,d),a.elementType=e,a.type=i,a.lanes=h,a}function Jr(e,a,n,i){return e=Wa(7,e,i,a),e.lanes=n,e}function Wc(e,a,n){return e=Wa(6,e,null,a),e.lanes=n,e}function Kc(e,a,n){return a=Wa(4,e.children!==null?e.children:[],e.key,a),a.lanes=n,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var Ps=[],ks=0,tl=null,al=0,on=[],ln=0,es=null,Vn=1,Gn="";function ts(e,a){Ps[ks++]=al,Ps[ks++]=tl,tl=e,al=a}function Uf(e,a,n){on[ln++]=Vn,on[ln++]=Gn,on[ln++]=es,es=e;var i=Vn;e=Gn;var d=32-nt(i)-1;i&=~(1<<d),n+=1;var h=32-nt(a)+d;if(30<h){var w=d-d%5;h=(i&(1<<w)-1).toString(32),i>>=w,d-=w,Vn=1<<32-nt(a)+d|n<<d|i,Gn=h+e}else Vn=1<<h|n<<d|i,Gn=e}function Zc(e){e.return!==null&&(ts(e,1),Uf(e,1,0))}function Qc(e){for(;e===tl;)tl=Ps[--ks],Ps[ks]=null,al=Ps[--ks],Ps[ks]=null;for(;e===es;)es=on[--ln],on[ln]=null,Gn=on[--ln],on[ln]=null,Vn=on[--ln],on[ln]=null}var Ia=null,Mt=null,st=!1,as=null,Rn=!1,Jc=Error(o(519));function ns(e){var a=Error(o(418,""));throw Co(rn(a,e)),Jc}function Bf(e){var a=e.stateNode,n=e.type,i=e.memoizedProps;switch(a[mt]=e,a[Ut]=i,n){case"dialog":Ve("cancel",a),Ve("close",a);break;case"iframe":case"object":case"embed":Ve("load",a);break;case"video":case"audio":for(n=0;n<Qo.length;n++)Ve(Qo[n],a);break;case"source":Ve("error",a);break;case"img":case"image":case"link":Ve("error",a),Ve("load",a);break;case"details":Ve("toggle",a);break;case"input":Ve("invalid",a),Sa(a,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0),Ts(a);break;case"select":Ve("invalid",a);break;case"textarea":Ve("invalid",a),As(a,i.value,i.defaultValue,i.children),Ts(a)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||a.textContent===""+n||i.suppressHydrationWarning===!0||sm(a.textContent,n)?(i.popover!=null&&(Ve("beforetoggle",a),Ve("toggle",a)),i.onScroll!=null&&Ve("scroll",a),i.onScrollEnd!=null&&Ve("scrollend",a),i.onClick!=null&&(a.onclick=jl),a=!0):a=!1,a||ns(e)}function zf(e){for(Ia=e.return;Ia;)switch(Ia.tag){case 5:case 13:Rn=!1;return;case 27:case 3:Rn=!0;return;default:Ia=Ia.return}}function Do(e){if(e!==Ia)return!1;if(!st)return zf(e),st=!0,!1;var a=e.tag,n;if((n=a!==3&&a!==27)&&((n=a===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||gu(e.type,e.memoizedProps)),n=!n),n&&Mt&&ns(e),zf(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));e:{for(e=e.nextSibling,a=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(a===0){Mt=bn(e.nextSibling);break e}a--}else n!=="$"&&n!=="$!"&&n!=="$?"||a++;e=e.nextSibling}Mt=null}}else a===27?(a=Mt,_r(e.type)?(e=vu,vu=null,Mt=e):Mt=a):Mt=Ia?bn(e.stateNode.nextSibling):null;return!0}function No(){Mt=Ia=null,st=!1}function Yf(){var e=as;return e!==null&&(Fa===null?Fa=e:Fa.push.apply(Fa,e),as=null),e}function Co(e){as===null?as=[e]:as.push(e)}var ed=ae(null),rs=null,Xn=null;function gr(e,a,n){G(ed,a._currentValue),a._currentValue=n}function Wn(e){e._currentValue=ed.current,U(ed)}function td(e,a,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,i!==null&&(i.childLanes|=a)):i!==null&&(i.childLanes&a)!==a&&(i.childLanes|=a),e===n)break;e=e.return}}function ad(e,a,n,i){var d=e.child;for(d!==null&&(d.return=e);d!==null;){var h=d.dependencies;if(h!==null){var w=d.child;h=h.firstContext;e:for(;h!==null;){var D=h;h=d;for(var M=0;M<a.length;M++)if(D.context===a[M]){h.lanes|=n,D=h.alternate,D!==null&&(D.lanes|=n),td(h.return,n,e),i||(w=null);break e}h=D.next}}else if(d.tag===18){if(w=d.return,w===null)throw Error(o(341));w.lanes|=n,h=w.alternate,h!==null&&(h.lanes|=n),td(w,n,e),w=null}else w=d.child;if(w!==null)w.return=d;else for(w=d;w!==null;){if(w===e){w=null;break}if(d=w.sibling,d!==null){d.return=w.return,w=d;break}w=w.return}d=w}}function Ro(e,a,n,i){e=null;for(var d=a,h=!1;d!==null;){if(!h){if((d.flags&524288)!==0)h=!0;else if((d.flags&262144)!==0)break}if(d.tag===10){var w=d.alternate;if(w===null)throw Error(o(387));if(w=w.memoizedProps,w!==null){var D=d.type;Xa(d.pendingProps.value,w.value)||(e!==null?e.push(D):e=[D])}}else if(d===Be.current){if(w=d.alternate,w===null)throw Error(o(387));w.memoizedState.memoizedState!==d.memoizedState.memoizedState&&(e!==null?e.push(ri):e=[ri])}d=d.return}e!==null&&ad(a,e,n,i),a.flags|=262144}function nl(e){for(e=e.firstContext;e!==null;){if(!Xa(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ss(e){rs=e,Xn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Aa(e){return Hf(rs,e)}function rl(e,a){return rs===null&&ss(e),Hf(e,a)}function Hf(e,a){var n=a._currentValue;if(a={context:a,memoizedValue:n,next:null},Xn===null){if(e===null)throw Error(o(308));Xn=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else Xn=Xn.next=a;return n}var RE=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){a.aborted=!0,e.forEach(function(n){return n()})}},_E=t.unstable_scheduleCallback,IE=t.unstable_NormalPriority,Jt={$$typeof:L,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function nd(){return{controller:new RE,data:new Map,refCount:0}}function _o(e){e.refCount--,e.refCount===0&&_E(IE,function(){e.controller.abort()})}var Io=null,rd=0,Os=0,js=null;function LE(e,a){if(Io===null){var n=Io=[];rd=0,Os=ou(),js={status:"pending",value:void 0,then:function(i){n.push(i)}}}return rd++,a.then(Vf,Vf),a}function Vf(){if(--rd===0&&Io!==null){js!==null&&(js.status="fulfilled");var e=Io;Io=null,Os=0,js=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function PE(e,a){var n=[],i={status:"pending",value:null,reason:null,then:function(d){n.push(d)}};return e.then(function(){i.status="fulfilled",i.value=a;for(var d=0;d<n.length;d++)(0,n[d])(a)},function(d){for(i.status="rejected",i.reason=d,d=0;d<n.length;d++)(0,n[d])(void 0)}),i}var Gf=$.S;$.S=function(e,a){typeof a=="object"&&a!==null&&typeof a.then=="function"&&LE(e,a),Gf!==null&&Gf(e,a)};var os=ae(null);function sd(){var e=os.current;return e!==null?e:wt.pooledCache}function sl(e,a){a===null?G(os,os.current):G(os,a.pool)}function Xf(){var e=sd();return e===null?null:{parent:Jt._currentValue,pool:e}}var Lo=Error(o(460)),Wf=Error(o(474)),ol=Error(o(542)),od={then:function(){}};function Kf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function il(){}function Zf(e,a,n){switch(n=e[n],n===void 0?e.push(a):n!==a&&(a.then(il,il),a=n),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Jf(e),e;default:if(typeof a.status=="string")a.then(il,il);else{if(e=wt,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=a,e.status="pending",e.then(function(i){if(a.status==="pending"){var d=a;d.status="fulfilled",d.value=i}},function(i){if(a.status==="pending"){var d=a;d.status="rejected",d.reason=i}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Jf(e),e}throw Po=a,Lo}}var Po=null;function Qf(){if(Po===null)throw Error(o(459));var e=Po;return Po=null,e}function Jf(e){if(e===Lo||e===ol)throw Error(o(483))}var mr=!1;function id(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ld(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function yr(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function br(e,a,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(ct&2)!==0){var d=i.pending;return d===null?a.next=a:(a.next=d.next,d.next=a),i.pending=a,a=Ji(e),$f(e,null,n),a}return Qi(e,i,a,n),Ji(e)}function ko(e,a,n){if(a=a.updateQueue,a!==null&&(a=a.shared,(n&4194048)!==0)){var i=a.lanes;i&=e.pendingLanes,n|=i,a.lanes=n,pa(e,n)}}function cd(e,a){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var d=null,h=null;if(n=n.firstBaseUpdate,n!==null){do{var w={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};h===null?d=h=w:h=h.next=w,n=n.next}while(n!==null);h===null?d=h=a:h=h.next=a}else d=h=a;n={baseState:i.baseState,firstBaseUpdate:d,lastBaseUpdate:h,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=a:e.next=a,n.lastBaseUpdate=a}var dd=!1;function Oo(){if(dd){var e=js;if(e!==null)throw e}}function jo(e,a,n,i){dd=!1;var d=e.updateQueue;mr=!1;var h=d.firstBaseUpdate,w=d.lastBaseUpdate,D=d.shared.pending;if(D!==null){d.shared.pending=null;var M=D,K=M.next;M.next=null,w===null?h=K:w.next=K,w=M;var oe=e.alternate;oe!==null&&(oe=oe.updateQueue,D=oe.lastBaseUpdate,D!==w&&(D===null?oe.firstBaseUpdate=K:D.next=K,oe.lastBaseUpdate=M))}if(h!==null){var ce=d.baseState;w=0,oe=K=M=null,D=h;do{var Q=D.lane&-536870913,te=Q!==D.lane;if(te?(Ze&Q)===Q:(i&Q)===Q){Q!==0&&Q===Os&&(dd=!0),oe!==null&&(oe=oe.next={lane:0,tag:D.tag,payload:D.payload,callback:null,next:null});e:{var ke=e,_e=D;Q=a;var ht=n;switch(_e.tag){case 1:if(ke=_e.payload,typeof ke=="function"){ce=ke.call(ht,ce,Q);break e}ce=ke;break e;case 3:ke.flags=ke.flags&-65537|128;case 0:if(ke=_e.payload,Q=typeof ke=="function"?ke.call(ht,ce,Q):ke,Q==null)break e;ce=b({},ce,Q);break e;case 2:mr=!0}}Q=D.callback,Q!==null&&(e.flags|=64,te&&(e.flags|=8192),te=d.callbacks,te===null?d.callbacks=[Q]:te.push(Q))}else te={lane:Q,tag:D.tag,payload:D.payload,callback:D.callback,next:null},oe===null?(K=oe=te,M=ce):oe=oe.next=te,w|=Q;if(D=D.next,D===null){if(D=d.shared.pending,D===null)break;te=D,D=te.next,te.next=null,d.lastBaseUpdate=te,d.shared.pending=null}}while(!0);oe===null&&(M=ce),d.baseState=M,d.firstBaseUpdate=K,d.lastBaseUpdate=oe,h===null&&(d.shared.lanes=0),Dr|=w,e.lanes=w,e.memoizedState=ce}}function eh(e,a){if(typeof e!="function")throw Error(o(191,e));e.call(a)}function th(e,a){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)eh(n[e],a)}var qs=ae(null),ll=ae(0);function ah(e,a){e=ar,G(ll,e),G(qs,a),ar=e|a.baseLanes}function ud(){G(ll,ar),G(qs,qs.current)}function pd(){ar=ll.current,U(qs),U(ll)}var vr=0,Ue=null,pt=null,Xt=null,cl=!1,Ms=!1,is=!1,dl=0,qo=0,$s=null,kE=0;function Bt(){throw Error(o(321))}function fd(e,a){if(a===null)return!1;for(var n=0;n<a.length&&n<e.length;n++)if(!Xa(e[n],a[n]))return!1;return!0}function hd(e,a,n,i,d,h){return vr=h,Ue=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,$.H=e===null||e.memoizedState===null?$h:Fh,is=!1,h=n(i,d),is=!1,Ms&&(h=rh(a,n,i,d)),nh(e),h}function nh(e){$.H=ml;var a=pt!==null&&pt.next!==null;if(vr=0,Xt=pt=Ue=null,cl=!1,qo=0,$s=null,a)throw Error(o(300));e===null||oa||(e=e.dependencies,e!==null&&nl(e)&&(oa=!0))}function rh(e,a,n,i){Ue=e;var d=0;do{if(Ms&&($s=null),qo=0,Ms=!1,25<=d)throw Error(o(301));if(d+=1,Xt=pt=null,e.updateQueue!=null){var h=e.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}$.H=UE,h=a(n,i)}while(Ms);return h}function OE(){var e=$.H,a=e.useState()[0];return a=typeof a.then=="function"?Mo(a):a,e=e.useState()[0],(pt!==null?pt.memoizedState:null)!==e&&(Ue.flags|=1024),a}function gd(){var e=dl!==0;return dl=0,e}function md(e,a,n){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~n}function yd(e){if(cl){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}cl=!1}vr=0,Xt=pt=Ue=null,Ms=!1,qo=dl=0,$s=null}function Ma(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Xt===null?Ue.memoizedState=Xt=e:Xt=Xt.next=e,Xt}function Wt(){if(pt===null){var e=Ue.alternate;e=e!==null?e.memoizedState:null}else e=pt.next;var a=Xt===null?Ue.memoizedState:Xt.next;if(a!==null)Xt=a,pt=e;else{if(e===null)throw Ue.alternate===null?Error(o(467)):Error(o(310));pt=e,e={memoizedState:pt.memoizedState,baseState:pt.baseState,baseQueue:pt.baseQueue,queue:pt.queue,next:null},Xt===null?Ue.memoizedState=Xt=e:Xt=Xt.next=e}return Xt}function bd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Mo(e){var a=qo;return qo+=1,$s===null&&($s=[]),e=Zf($s,e,a),a=Ue,(Xt===null?a.memoizedState:Xt.next)===null&&(a=a.alternate,$.H=a===null||a.memoizedState===null?$h:Fh),e}function ul(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Mo(e);if(e.$$typeof===L)return Aa(e)}throw Error(o(438,String(e)))}function vd(e){var a=null,n=Ue.updateQueue;if(n!==null&&(a=n.memoCache),a==null){var i=Ue.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(a={data:i.data.map(function(d){return d.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),n===null&&(n=bd(),Ue.updateQueue=n),n.memoCache=a,n=a.data[a.index],n===void 0)for(n=a.data[a.index]=Array(e),i=0;i<e;i++)n[i]=Y;return a.index++,n}function Kn(e,a){return typeof a=="function"?a(e):a}function pl(e){var a=Wt();return Ed(a,pt,e)}function Ed(e,a,n){var i=e.queue;if(i===null)throw Error(o(311));i.lastRenderedReducer=n;var d=e.baseQueue,h=i.pending;if(h!==null){if(d!==null){var w=d.next;d.next=h.next,h.next=w}a.baseQueue=d=h,i.pending=null}if(h=e.baseState,d===null)e.memoizedState=h;else{a=d.next;var D=w=null,M=null,K=a,oe=!1;do{var ce=K.lane&-536870913;if(ce!==K.lane?(Ze&ce)===ce:(vr&ce)===ce){var Q=K.revertLane;if(Q===0)M!==null&&(M=M.next={lane:0,revertLane:0,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),ce===Os&&(oe=!0);else if((vr&Q)===Q){K=K.next,Q===Os&&(oe=!0);continue}else ce={lane:0,revertLane:K.revertLane,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},M===null?(D=M=ce,w=h):M=M.next=ce,Ue.lanes|=Q,Dr|=Q;ce=K.action,is&&n(h,ce),h=K.hasEagerState?K.eagerState:n(h,ce)}else Q={lane:ce,revertLane:K.revertLane,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},M===null?(D=M=Q,w=h):M=M.next=Q,Ue.lanes|=ce,Dr|=ce;K=K.next}while(K!==null&&K!==a);if(M===null?w=h:M.next=D,!Xa(h,e.memoizedState)&&(oa=!0,oe&&(n=js,n!==null)))throw n;e.memoizedState=h,e.baseState=w,e.baseQueue=M,i.lastRenderedState=h}return d===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function wd(e){var a=Wt(),n=a.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=e;var i=n.dispatch,d=n.pending,h=a.memoizedState;if(d!==null){n.pending=null;var w=d=d.next;do h=e(h,w.action),w=w.next;while(w!==d);Xa(h,a.memoizedState)||(oa=!0),a.memoizedState=h,a.baseQueue===null&&(a.baseState=h),n.lastRenderedState=h}return[h,i]}function sh(e,a,n){var i=Ue,d=Wt(),h=st;if(h){if(n===void 0)throw Error(o(407));n=n()}else n=a();var w=!Xa((pt||d).memoizedState,n);w&&(d.memoizedState=n,oa=!0),d=d.queue;var D=lh.bind(null,i,d,e);if($o(2048,8,D,[e]),d.getSnapshot!==a||w||Xt!==null&&Xt.memoizedState.tag&1){if(i.flags|=2048,Fs(9,fl(),ih.bind(null,i,d,n,a),null),wt===null)throw Error(o(349));h||(vr&124)!==0||oh(i,a,n)}return n}function oh(e,a,n){e.flags|=16384,e={getSnapshot:a,value:n},a=Ue.updateQueue,a===null?(a=bd(),Ue.updateQueue=a,a.stores=[e]):(n=a.stores,n===null?a.stores=[e]:n.push(e))}function ih(e,a,n,i){a.value=n,a.getSnapshot=i,ch(a)&&dh(e)}function lh(e,a,n){return n(function(){ch(a)&&dh(e)})}function ch(e){var a=e.getSnapshot;e=e.value;try{var n=a();return!Xa(e,n)}catch{return!0}}function dh(e){var a=Is(e,2);a!==null&&en(a,e,2)}function xd(e){var a=Ma();if(typeof e=="function"){var n=e;if(e=n(),is){et(!0);try{n()}finally{et(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kn,lastRenderedState:e},a}function uh(e,a,n,i){return e.baseState=n,Ed(e,pt,typeof i=="function"?i:Kn)}function jE(e,a,n,i,d){if(gl(e))throw Error(o(485));if(e=a.action,e!==null){var h={payload:d,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(w){h.listeners.push(w)}};$.T!==null?n(!0):h.isTransition=!1,i(h),n=a.pending,n===null?(h.next=a.pending=h,ph(a,h)):(h.next=n.next,a.pending=n.next=h)}}function ph(e,a){var n=a.action,i=a.payload,d=e.state;if(a.isTransition){var h=$.T,w={};$.T=w;try{var D=n(d,i),M=$.S;M!==null&&M(w,D),fh(e,a,D)}catch(K){Sd(e,a,K)}finally{$.T=h}}else try{h=n(d,i),fh(e,a,h)}catch(K){Sd(e,a,K)}}function fh(e,a,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){hh(e,a,i)},function(i){return Sd(e,a,i)}):hh(e,a,n)}function hh(e,a,n){a.status="fulfilled",a.value=n,gh(a),e.state=n,a=e.pending,a!==null&&(n=a.next,n===a?e.pending=null:(n=n.next,a.next=n,ph(e,n)))}function Sd(e,a,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do a.status="rejected",a.reason=n,gh(a),a=a.next;while(a!==i)}e.action=null}function gh(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function mh(e,a){return a}function yh(e,a){if(st){var n=wt.formState;if(n!==null){e:{var i=Ue;if(st){if(Mt){t:{for(var d=Mt,h=Rn;d.nodeType!==8;){if(!h){d=null;break t}if(d=bn(d.nextSibling),d===null){d=null;break t}}h=d.data,d=h==="F!"||h==="F"?d:null}if(d){Mt=bn(d.nextSibling),i=d.data==="F!";break e}}ns(i)}i=!1}i&&(a=n[0])}}return n=Ma(),n.memoizedState=n.baseState=a,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:mh,lastRenderedState:a},n.queue=i,n=jh.bind(null,Ue,i),i.dispatch=n,i=xd(!1),h=Cd.bind(null,Ue,!1,i.queue),i=Ma(),d={state:a,dispatch:null,action:e,pending:null},i.queue=d,n=jE.bind(null,Ue,d,h,n),d.dispatch=n,i.memoizedState=e,[a,n,!1]}function bh(e){var a=Wt();return vh(a,pt,e)}function vh(e,a,n){if(a=Ed(e,a,mh)[0],e=pl(Kn)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var i=Mo(a)}catch(w){throw w===Lo?ol:w}else i=a;a=Wt();var d=a.queue,h=d.dispatch;return n!==a.memoizedState&&(Ue.flags|=2048,Fs(9,fl(),qE.bind(null,d,n),null)),[i,h,e]}function qE(e,a){e.action=a}function Eh(e){var a=Wt(),n=pt;if(n!==null)return vh(a,n,e);Wt(),a=a.memoizedState,n=Wt();var i=n.queue.dispatch;return n.memoizedState=e,[a,i,!1]}function Fs(e,a,n,i){return e={tag:e,create:n,deps:i,inst:a,next:null},a=Ue.updateQueue,a===null&&(a=bd(),Ue.updateQueue=a),n=a.lastEffect,n===null?a.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,a.lastEffect=e),e}function fl(){return{destroy:void 0,resource:void 0}}function wh(){return Wt().memoizedState}function hl(e,a,n,i){var d=Ma();i=i===void 0?null:i,Ue.flags|=e,d.memoizedState=Fs(1|a,fl(),n,i)}function $o(e,a,n,i){var d=Wt();i=i===void 0?null:i;var h=d.memoizedState.inst;pt!==null&&i!==null&&fd(i,pt.memoizedState.deps)?d.memoizedState=Fs(a,h,n,i):(Ue.flags|=e,d.memoizedState=Fs(1|a,h,n,i))}function xh(e,a){hl(8390656,8,e,a)}function Sh(e,a){$o(2048,8,e,a)}function Th(e,a){return $o(4,2,e,a)}function Ah(e,a){return $o(4,4,e,a)}function Dh(e,a){if(typeof a=="function"){e=e();var n=a(e);return function(){typeof n=="function"?n():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function Nh(e,a,n){n=n!=null?n.concat([e]):null,$o(4,4,Dh.bind(null,a,e),n)}function Td(){}function Ch(e,a){var n=Wt();a=a===void 0?null:a;var i=n.memoizedState;return a!==null&&fd(a,i[1])?i[0]:(n.memoizedState=[e,a],e)}function Rh(e,a){var n=Wt();a=a===void 0?null:a;var i=n.memoizedState;if(a!==null&&fd(a,i[1]))return i[0];if(i=e(),is){et(!0);try{e()}finally{et(!1)}}return n.memoizedState=[i,a],i}function Ad(e,a,n){return n===void 0||(vr&1073741824)!==0?e.memoizedState=a:(e.memoizedState=n,e=Lg(),Ue.lanes|=e,Dr|=e,n)}function _h(e,a,n,i){return Xa(n,a)?n:qs.current!==null?(e=Ad(e,n,i),Xa(e,a)||(oa=!0),e):(vr&42)===0?(oa=!0,e.memoizedState=n):(e=Lg(),Ue.lanes|=e,Dr|=e,a)}function Ih(e,a,n,i,d){var h=Z.p;Z.p=h!==0&&8>h?h:8;var w=$.T,D={};$.T=D,Cd(e,!1,a,n);try{var M=d(),K=$.S;if(K!==null&&K(D,M),M!==null&&typeof M=="object"&&typeof M.then=="function"){var oe=PE(M,i);Fo(e,a,oe,Ja(e))}else Fo(e,a,i,Ja(e))}catch(ce){Fo(e,a,{then:function(){},status:"rejected",reason:ce},Ja())}finally{Z.p=h,$.T=w}}function ME(){}function Dd(e,a,n,i){if(e.tag!==5)throw Error(o(476));var d=Lh(e).queue;Ih(e,d,a,fe,n===null?ME:function(){return Ph(e),n(i)})}function Lh(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:fe,baseState:fe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kn,lastRenderedState:fe},next:null};var n={};return a.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kn,lastRenderedState:n},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function Ph(e){var a=Lh(e).next.queue;Fo(e,a,{},Ja())}function Nd(){return Aa(ri)}function kh(){return Wt().memoizedState}function Oh(){return Wt().memoizedState}function $E(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var n=Ja();e=yr(n);var i=br(a,e,n);i!==null&&(en(i,a,n),ko(i,a,n)),a={cache:nd()},e.payload=a;return}a=a.return}}function FE(e,a,n){var i=Ja();n={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},gl(e)?qh(a,n):(n=Gc(e,a,n,i),n!==null&&(en(n,e,i),Mh(n,a,i)))}function jh(e,a,n){var i=Ja();Fo(e,a,n,i)}function Fo(e,a,n,i){var d={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(gl(e))qh(a,d);else{var h=e.alternate;if(e.lanes===0&&(h===null||h.lanes===0)&&(h=a.lastRenderedReducer,h!==null))try{var w=a.lastRenderedState,D=h(w,n);if(d.hasEagerState=!0,d.eagerState=D,Xa(D,w))return Qi(e,a,d,0),wt===null&&Zi(),!1}catch{}if(n=Gc(e,a,d,i),n!==null)return en(n,e,i),Mh(n,a,i),!0}return!1}function Cd(e,a,n,i){if(i={lane:2,revertLane:ou(),action:i,hasEagerState:!1,eagerState:null,next:null},gl(e)){if(a)throw Error(o(479))}else a=Gc(e,n,i,2),a!==null&&en(a,e,2)}function gl(e){var a=e.alternate;return e===Ue||a!==null&&a===Ue}function qh(e,a){Ms=cl=!0;var n=e.pending;n===null?a.next=a:(a.next=n.next,n.next=a),e.pending=a}function Mh(e,a,n){if((n&4194048)!==0){var i=a.lanes;i&=e.pendingLanes,n|=i,a.lanes=n,pa(e,n)}}var ml={readContext:Aa,use:ul,useCallback:Bt,useContext:Bt,useEffect:Bt,useImperativeHandle:Bt,useLayoutEffect:Bt,useInsertionEffect:Bt,useMemo:Bt,useReducer:Bt,useRef:Bt,useState:Bt,useDebugValue:Bt,useDeferredValue:Bt,useTransition:Bt,useSyncExternalStore:Bt,useId:Bt,useHostTransitionStatus:Bt,useFormState:Bt,useActionState:Bt,useOptimistic:Bt,useMemoCache:Bt,useCacheRefresh:Bt},$h={readContext:Aa,use:ul,useCallback:function(e,a){return Ma().memoizedState=[e,a===void 0?null:a],e},useContext:Aa,useEffect:xh,useImperativeHandle:function(e,a,n){n=n!=null?n.concat([e]):null,hl(4194308,4,Dh.bind(null,a,e),n)},useLayoutEffect:function(e,a){return hl(4194308,4,e,a)},useInsertionEffect:function(e,a){hl(4,2,e,a)},useMemo:function(e,a){var n=Ma();a=a===void 0?null:a;var i=e();if(is){et(!0);try{e()}finally{et(!1)}}return n.memoizedState=[i,a],i},useReducer:function(e,a,n){var i=Ma();if(n!==void 0){var d=n(a);if(is){et(!0);try{n(a)}finally{et(!1)}}}else d=a;return i.memoizedState=i.baseState=d,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:d},i.queue=e,e=e.dispatch=FE.bind(null,Ue,e),[i.memoizedState,e]},useRef:function(e){var a=Ma();return e={current:e},a.memoizedState=e},useState:function(e){e=xd(e);var a=e.queue,n=jh.bind(null,Ue,a);return a.dispatch=n,[e.memoizedState,n]},useDebugValue:Td,useDeferredValue:function(e,a){var n=Ma();return Ad(n,e,a)},useTransition:function(){var e=xd(!1);return e=Ih.bind(null,Ue,e.queue,!0,!1),Ma().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,n){var i=Ue,d=Ma();if(st){if(n===void 0)throw Error(o(407));n=n()}else{if(n=a(),wt===null)throw Error(o(349));(Ze&124)!==0||oh(i,a,n)}d.memoizedState=n;var h={value:n,getSnapshot:a};return d.queue=h,xh(lh.bind(null,i,h,e),[e]),i.flags|=2048,Fs(9,fl(),ih.bind(null,i,h,n,a),null),n},useId:function(){var e=Ma(),a=wt.identifierPrefix;if(st){var n=Gn,i=Vn;n=(i&~(1<<32-nt(i)-1)).toString(32)+n,a="«"+a+"R"+n,n=dl++,0<n&&(a+="H"+n.toString(32)),a+="»"}else n=kE++,a="«"+a+"r"+n.toString(32)+"»";return e.memoizedState=a},useHostTransitionStatus:Nd,useFormState:yh,useActionState:yh,useOptimistic:function(e){var a=Ma();a.memoizedState=a.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=n,a=Cd.bind(null,Ue,!0,n),n.dispatch=a,[e,a]},useMemoCache:vd,useCacheRefresh:function(){return Ma().memoizedState=$E.bind(null,Ue)}},Fh={readContext:Aa,use:ul,useCallback:Ch,useContext:Aa,useEffect:Sh,useImperativeHandle:Nh,useInsertionEffect:Th,useLayoutEffect:Ah,useMemo:Rh,useReducer:pl,useRef:wh,useState:function(){return pl(Kn)},useDebugValue:Td,useDeferredValue:function(e,a){var n=Wt();return _h(n,pt.memoizedState,e,a)},useTransition:function(){var e=pl(Kn)[0],a=Wt().memoizedState;return[typeof e=="boolean"?e:Mo(e),a]},useSyncExternalStore:sh,useId:kh,useHostTransitionStatus:Nd,useFormState:bh,useActionState:bh,useOptimistic:function(e,a){var n=Wt();return uh(n,pt,e,a)},useMemoCache:vd,useCacheRefresh:Oh},UE={readContext:Aa,use:ul,useCallback:Ch,useContext:Aa,useEffect:Sh,useImperativeHandle:Nh,useInsertionEffect:Th,useLayoutEffect:Ah,useMemo:Rh,useReducer:wd,useRef:wh,useState:function(){return wd(Kn)},useDebugValue:Td,useDeferredValue:function(e,a){var n=Wt();return pt===null?Ad(n,e,a):_h(n,pt.memoizedState,e,a)},useTransition:function(){var e=wd(Kn)[0],a=Wt().memoizedState;return[typeof e=="boolean"?e:Mo(e),a]},useSyncExternalStore:sh,useId:kh,useHostTransitionStatus:Nd,useFormState:Eh,useActionState:Eh,useOptimistic:function(e,a){var n=Wt();return pt!==null?uh(n,pt,e,a):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:vd,useCacheRefresh:Oh},Us=null,Uo=0;function yl(e){var a=Uo;return Uo+=1,Us===null&&(Us=[]),Zf(Us,e,a)}function Bo(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function bl(e,a){throw a.$$typeof===f?Error(o(525)):(e=Object.prototype.toString.call(a),Error(o(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function Uh(e){var a=e._init;return a(e._payload)}function Bh(e){function a(V,F){if(e){var X=V.deletions;X===null?(V.deletions=[F],V.flags|=16):X.push(F)}}function n(V,F){if(!e)return null;for(;F!==null;)a(V,F),F=F.sibling;return null}function i(V){for(var F=new Map;V!==null;)V.key!==null?F.set(V.key,V):F.set(V.index,V),V=V.sibling;return F}function d(V,F){return V=Hn(V,F),V.index=0,V.sibling=null,V}function h(V,F,X){return V.index=X,e?(X=V.alternate,X!==null?(X=X.index,X<F?(V.flags|=67108866,F):X):(V.flags|=67108866,F)):(V.flags|=1048576,F)}function w(V){return e&&V.alternate===null&&(V.flags|=67108866),V}function D(V,F,X,le){return F===null||F.tag!==6?(F=Wc(X,V.mode,le),F.return=V,F):(F=d(F,X),F.return=V,F)}function M(V,F,X,le){var Te=X.type;return Te===R?oe(V,F,X.props.children,le,X.key):F!==null&&(F.elementType===Te||typeof Te=="object"&&Te!==null&&Te.$$typeof===P&&Uh(Te)===F.type)?(F=d(F,X.props),Bo(F,X),F.return=V,F):(F=el(X.type,X.key,X.props,null,V.mode,le),Bo(F,X),F.return=V,F)}function K(V,F,X,le){return F===null||F.tag!==4||F.stateNode.containerInfo!==X.containerInfo||F.stateNode.implementation!==X.implementation?(F=Kc(X,V.mode,le),F.return=V,F):(F=d(F,X.children||[]),F.return=V,F)}function oe(V,F,X,le,Te){return F===null||F.tag!==7?(F=Jr(X,V.mode,le,Te),F.return=V,F):(F=d(F,X),F.return=V,F)}function ce(V,F,X){if(typeof F=="string"&&F!==""||typeof F=="number"||typeof F=="bigint")return F=Wc(""+F,V.mode,X),F.return=V,F;if(typeof F=="object"&&F!==null){switch(F.$$typeof){case v:return X=el(F.type,F.key,F.props,null,V.mode,X),Bo(X,F),X.return=V,X;case E:return F=Kc(F,V.mode,X),F.return=V,F;case P:var le=F._init;return F=le(F._payload),ce(V,F,X)}if(ne(F)||J(F))return F=Jr(F,V.mode,X,null),F.return=V,F;if(typeof F.then=="function")return ce(V,yl(F),X);if(F.$$typeof===L)return ce(V,rl(V,F),X);bl(V,F)}return null}function Q(V,F,X,le){var Te=F!==null?F.key:null;if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return Te!==null?null:D(V,F,""+X,le);if(typeof X=="object"&&X!==null){switch(X.$$typeof){case v:return X.key===Te?M(V,F,X,le):null;case E:return X.key===Te?K(V,F,X,le):null;case P:return Te=X._init,X=Te(X._payload),Q(V,F,X,le)}if(ne(X)||J(X))return Te!==null?null:oe(V,F,X,le,null);if(typeof X.then=="function")return Q(V,F,yl(X),le);if(X.$$typeof===L)return Q(V,F,rl(V,X),le);bl(V,X)}return null}function te(V,F,X,le,Te){if(typeof le=="string"&&le!==""||typeof le=="number"||typeof le=="bigint")return V=V.get(X)||null,D(F,V,""+le,Te);if(typeof le=="object"&&le!==null){switch(le.$$typeof){case v:return V=V.get(le.key===null?X:le.key)||null,M(F,V,le,Te);case E:return V=V.get(le.key===null?X:le.key)||null,K(F,V,le,Te);case P:var ze=le._init;return le=ze(le._payload),te(V,F,X,le,Te)}if(ne(le)||J(le))return V=V.get(X)||null,oe(F,V,le,Te,null);if(typeof le.then=="function")return te(V,F,X,yl(le),Te);if(le.$$typeof===L)return te(V,F,X,rl(F,le),Te);bl(F,le)}return null}function ke(V,F,X,le){for(var Te=null,ze=null,Ae=F,Ie=F=0,la=null;Ae!==null&&Ie<X.length;Ie++){Ae.index>Ie?(la=Ae,Ae=null):la=Ae.sibling;var tt=Q(V,Ae,X[Ie],le);if(tt===null){Ae===null&&(Ae=la);break}e&&Ae&&tt.alternate===null&&a(V,Ae),F=h(tt,F,Ie),ze===null?Te=tt:ze.sibling=tt,ze=tt,Ae=la}if(Ie===X.length)return n(V,Ae),st&&ts(V,Ie),Te;if(Ae===null){for(;Ie<X.length;Ie++)Ae=ce(V,X[Ie],le),Ae!==null&&(F=h(Ae,F,Ie),ze===null?Te=Ae:ze.sibling=Ae,ze=Ae);return st&&ts(V,Ie),Te}for(Ae=i(Ae);Ie<X.length;Ie++)la=te(Ae,V,Ie,X[Ie],le),la!==null&&(e&&la.alternate!==null&&Ae.delete(la.key===null?Ie:la.key),F=h(la,F,Ie),ze===null?Te=la:ze.sibling=la,ze=la);return e&&Ae.forEach(function(Or){return a(V,Or)}),st&&ts(V,Ie),Te}function _e(V,F,X,le){if(X==null)throw Error(o(151));for(var Te=null,ze=null,Ae=F,Ie=F=0,la=null,tt=X.next();Ae!==null&&!tt.done;Ie++,tt=X.next()){Ae.index>Ie?(la=Ae,Ae=null):la=Ae.sibling;var Or=Q(V,Ae,tt.value,le);if(Or===null){Ae===null&&(Ae=la);break}e&&Ae&&Or.alternate===null&&a(V,Ae),F=h(Or,F,Ie),ze===null?Te=Or:ze.sibling=Or,ze=Or,Ae=la}if(tt.done)return n(V,Ae),st&&ts(V,Ie),Te;if(Ae===null){for(;!tt.done;Ie++,tt=X.next())tt=ce(V,tt.value,le),tt!==null&&(F=h(tt,F,Ie),ze===null?Te=tt:ze.sibling=tt,ze=tt);return st&&ts(V,Ie),Te}for(Ae=i(Ae);!tt.done;Ie++,tt=X.next())tt=te(Ae,V,Ie,tt.value,le),tt!==null&&(e&&tt.alternate!==null&&Ae.delete(tt.key===null?Ie:tt.key),F=h(tt,F,Ie),ze===null?Te=tt:ze.sibling=tt,ze=tt);return e&&Ae.forEach(function(B0){return a(V,B0)}),st&&ts(V,Ie),Te}function ht(V,F,X,le){if(typeof X=="object"&&X!==null&&X.type===R&&X.key===null&&(X=X.props.children),typeof X=="object"&&X!==null){switch(X.$$typeof){case v:e:{for(var Te=X.key;F!==null;){if(F.key===Te){if(Te=X.type,Te===R){if(F.tag===7){n(V,F.sibling),le=d(F,X.props.children),le.return=V,V=le;break e}}else if(F.elementType===Te||typeof Te=="object"&&Te!==null&&Te.$$typeof===P&&Uh(Te)===F.type){n(V,F.sibling),le=d(F,X.props),Bo(le,X),le.return=V,V=le;break e}n(V,F);break}else a(V,F);F=F.sibling}X.type===R?(le=Jr(X.props.children,V.mode,le,X.key),le.return=V,V=le):(le=el(X.type,X.key,X.props,null,V.mode,le),Bo(le,X),le.return=V,V=le)}return w(V);case E:e:{for(Te=X.key;F!==null;){if(F.key===Te)if(F.tag===4&&F.stateNode.containerInfo===X.containerInfo&&F.stateNode.implementation===X.implementation){n(V,F.sibling),le=d(F,X.children||[]),le.return=V,V=le;break e}else{n(V,F);break}else a(V,F);F=F.sibling}le=Kc(X,V.mode,le),le.return=V,V=le}return w(V);case P:return Te=X._init,X=Te(X._payload),ht(V,F,X,le)}if(ne(X))return ke(V,F,X,le);if(J(X)){if(Te=J(X),typeof Te!="function")throw Error(o(150));return X=Te.call(X),_e(V,F,X,le)}if(typeof X.then=="function")return ht(V,F,yl(X),le);if(X.$$typeof===L)return ht(V,F,rl(V,X),le);bl(V,X)}return typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint"?(X=""+X,F!==null&&F.tag===6?(n(V,F.sibling),le=d(F,X),le.return=V,V=le):(n(V,F),le=Wc(X,V.mode,le),le.return=V,V=le),w(V)):n(V,F)}return function(V,F,X,le){try{Uo=0;var Te=ht(V,F,X,le);return Us=null,Te}catch(Ae){if(Ae===Lo||Ae===ol)throw Ae;var ze=Wa(29,Ae,null,V.mode);return ze.lanes=le,ze.return=V,ze}}}var Bs=Bh(!0),zh=Bh(!1),cn=ae(null),_n=null;function Er(e){var a=e.alternate;G(ea,ea.current&1),G(cn,e),_n===null&&(a===null||qs.current!==null||a.memoizedState!==null)&&(_n=e)}function Yh(e){if(e.tag===22){if(G(ea,ea.current),G(cn,e),_n===null){var a=e.alternate;a!==null&&a.memoizedState!==null&&(_n=e)}}else wr()}function wr(){G(ea,ea.current),G(cn,cn.current)}function Zn(e){U(cn),_n===e&&(_n=null),U(ea)}var ea=ae(0);function vl(e){for(var a=e;a!==null;){if(a.tag===13){var n=a.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||bu(n)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!==void 0){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}function Rd(e,a,n,i){a=e.memoizedState,n=n(i,a),n=n==null?a:b({},a,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var _d={enqueueSetState:function(e,a,n){e=e._reactInternals;var i=Ja(),d=yr(i);d.payload=a,n!=null&&(d.callback=n),a=br(e,d,i),a!==null&&(en(a,e,i),ko(a,e,i))},enqueueReplaceState:function(e,a,n){e=e._reactInternals;var i=Ja(),d=yr(i);d.tag=1,d.payload=a,n!=null&&(d.callback=n),a=br(e,d,i),a!==null&&(en(a,e,i),ko(a,e,i))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var n=Ja(),i=yr(n);i.tag=2,a!=null&&(i.callback=a),a=br(e,i,n),a!==null&&(en(a,e,n),ko(a,e,n))}};function Hh(e,a,n,i,d,h,w){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,h,w):a.prototype&&a.prototype.isPureReactComponent?!To(n,i)||!To(d,h):!0}function Vh(e,a,n,i){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(n,i),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(n,i),a.state!==e&&_d.enqueueReplaceState(a,a.state,null)}function ls(e,a){var n=a;if("ref"in a){n={};for(var i in a)i!=="ref"&&(n[i]=a[i])}if(e=e.defaultProps){n===a&&(n=b({},n));for(var d in e)n[d]===void 0&&(n[d]=e[d])}return n}var El=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Gh(e){El(e)}function Xh(e){console.error(e)}function Wh(e){El(e)}function wl(e,a){try{var n=e.onUncaughtError;n(a.value,{componentStack:a.stack})}catch(i){setTimeout(function(){throw i})}}function Kh(e,a,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(d){setTimeout(function(){throw d})}}function Id(e,a,n){return n=yr(n),n.tag=3,n.payload={element:null},n.callback=function(){wl(e,a)},n}function Zh(e){return e=yr(e),e.tag=3,e}function Qh(e,a,n,i){var d=n.type.getDerivedStateFromError;if(typeof d=="function"){var h=i.value;e.payload=function(){return d(h)},e.callback=function(){Kh(a,n,i)}}var w=n.stateNode;w!==null&&typeof w.componentDidCatch=="function"&&(e.callback=function(){Kh(a,n,i),typeof d!="function"&&(Nr===null?Nr=new Set([this]):Nr.add(this));var D=i.stack;this.componentDidCatch(i.value,{componentStack:D!==null?D:""})})}function BE(e,a,n,i,d){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(a=n.alternate,a!==null&&Ro(a,n,d,!0),n=cn.current,n!==null){switch(n.tag){case 13:return _n===null?tu():n.alternate===null&&$t===0&&($t=3),n.flags&=-257,n.flags|=65536,n.lanes=d,i===od?n.flags|=16384:(a=n.updateQueue,a===null?n.updateQueue=new Set([i]):a.add(i),nu(e,i,d)),!1;case 22:return n.flags|=65536,i===od?n.flags|=16384:(a=n.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=a):(n=a.retryQueue,n===null?a.retryQueue=new Set([i]):n.add(i)),nu(e,i,d)),!1}throw Error(o(435,n.tag))}return nu(e,i,d),tu(),!1}if(st)return a=cn.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=d,i!==Jc&&(e=Error(o(422),{cause:i}),Co(rn(e,n)))):(i!==Jc&&(a=Error(o(423),{cause:i}),Co(rn(a,n))),e=e.current.alternate,e.flags|=65536,d&=-d,e.lanes|=d,i=rn(i,n),d=Id(e.stateNode,i,d),cd(e,d),$t!==4&&($t=2)),!1;var h=Error(o(520),{cause:i});if(h=rn(h,n),Wo===null?Wo=[h]:Wo.push(h),$t!==4&&($t=2),a===null)return!0;i=rn(i,n),n=a;do{switch(n.tag){case 3:return n.flags|=65536,e=d&-d,n.lanes|=e,e=Id(n.stateNode,i,e),cd(n,e),!1;case 1:if(a=n.type,h=n.stateNode,(n.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Nr===null||!Nr.has(h))))return n.flags|=65536,d&=-d,n.lanes|=d,d=Zh(d),Qh(d,e,n,i),cd(n,d),!1}n=n.return}while(n!==null);return!1}var Jh=Error(o(461)),oa=!1;function ga(e,a,n,i){a.child=e===null?zh(a,null,n,i):Bs(a,e.child,n,i)}function eg(e,a,n,i,d){n=n.render;var h=a.ref;if("ref"in i){var w={};for(var D in i)D!=="ref"&&(w[D]=i[D])}else w=i;return ss(a),i=hd(e,a,n,w,h,d),D=gd(),e!==null&&!oa?(md(e,a,d),Qn(e,a,d)):(st&&D&&Zc(a),a.flags|=1,ga(e,a,i,d),a.child)}function tg(e,a,n,i,d){if(e===null){var h=n.type;return typeof h=="function"&&!Xc(h)&&h.defaultProps===void 0&&n.compare===null?(a.tag=15,a.type=h,ag(e,a,h,i,d)):(e=el(n.type,null,i,a,a.mode,d),e.ref=a.ref,e.return=a,a.child=e)}if(h=e.child,!$d(e,d)){var w=h.memoizedProps;if(n=n.compare,n=n!==null?n:To,n(w,i)&&e.ref===a.ref)return Qn(e,a,d)}return a.flags|=1,e=Hn(h,i),e.ref=a.ref,e.return=a,a.child=e}function ag(e,a,n,i,d){if(e!==null){var h=e.memoizedProps;if(To(h,i)&&e.ref===a.ref)if(oa=!1,a.pendingProps=i=h,$d(e,d))(e.flags&131072)!==0&&(oa=!0);else return a.lanes=e.lanes,Qn(e,a,d)}return Ld(e,a,n,i,d)}function ng(e,a,n){var i=a.pendingProps,d=i.children,h=e!==null?e.memoizedState:null;if(i.mode==="hidden"){if((a.flags&128)!==0){if(i=h!==null?h.baseLanes|n:n,e!==null){for(d=a.child=e.child,h=0;d!==null;)h=h|d.lanes|d.childLanes,d=d.sibling;a.childLanes=h&~i}else a.childLanes=0,a.child=null;return rg(e,a,i,n)}if((n&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&sl(a,h!==null?h.cachePool:null),h!==null?ah(a,h):ud(),Yh(a);else return a.lanes=a.childLanes=536870912,rg(e,a,h!==null?h.baseLanes|n:n,n)}else h!==null?(sl(a,h.cachePool),ah(a,h),wr(),a.memoizedState=null):(e!==null&&sl(a,null),ud(),wr());return ga(e,a,d,n),a.child}function rg(e,a,n,i){var d=sd();return d=d===null?null:{parent:Jt._currentValue,pool:d},a.memoizedState={baseLanes:n,cachePool:d},e!==null&&sl(a,null),ud(),Yh(a),e!==null&&Ro(e,a,i,!0),null}function xl(e,a){var n=a.ref;if(n===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(o(284));(e===null||e.ref!==n)&&(a.flags|=4194816)}}function Ld(e,a,n,i,d){return ss(a),n=hd(e,a,n,i,void 0,d),i=gd(),e!==null&&!oa?(md(e,a,d),Qn(e,a,d)):(st&&i&&Zc(a),a.flags|=1,ga(e,a,n,d),a.child)}function sg(e,a,n,i,d,h){return ss(a),a.updateQueue=null,n=rh(a,i,n,d),nh(e),i=gd(),e!==null&&!oa?(md(e,a,h),Qn(e,a,h)):(st&&i&&Zc(a),a.flags|=1,ga(e,a,n,h),a.child)}function og(e,a,n,i,d){if(ss(a),a.stateNode===null){var h=Ls,w=n.contextType;typeof w=="object"&&w!==null&&(h=Aa(w)),h=new n(i,h),a.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=_d,a.stateNode=h,h._reactInternals=a,h=a.stateNode,h.props=i,h.state=a.memoizedState,h.refs={},id(a),w=n.contextType,h.context=typeof w=="object"&&w!==null?Aa(w):Ls,h.state=a.memoizedState,w=n.getDerivedStateFromProps,typeof w=="function"&&(Rd(a,n,w,i),h.state=a.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(w=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),w!==h.state&&_d.enqueueReplaceState(h,h.state,null),jo(a,i,h,d),Oo(),h.state=a.memoizedState),typeof h.componentDidMount=="function"&&(a.flags|=4194308),i=!0}else if(e===null){h=a.stateNode;var D=a.memoizedProps,M=ls(n,D);h.props=M;var K=h.context,oe=n.contextType;w=Ls,typeof oe=="object"&&oe!==null&&(w=Aa(oe));var ce=n.getDerivedStateFromProps;oe=typeof ce=="function"||typeof h.getSnapshotBeforeUpdate=="function",D=a.pendingProps!==D,oe||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(D||K!==w)&&Vh(a,h,i,w),mr=!1;var Q=a.memoizedState;h.state=Q,jo(a,i,h,d),Oo(),K=a.memoizedState,D||Q!==K||mr?(typeof ce=="function"&&(Rd(a,n,ce,i),K=a.memoizedState),(M=mr||Hh(a,n,M,i,Q,K,w))?(oe||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(a.flags|=4194308)):(typeof h.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=i,a.memoizedState=K),h.props=i,h.state=K,h.context=w,i=M):(typeof h.componentDidMount=="function"&&(a.flags|=4194308),i=!1)}else{h=a.stateNode,ld(e,a),w=a.memoizedProps,oe=ls(n,w),h.props=oe,ce=a.pendingProps,Q=h.context,K=n.contextType,M=Ls,typeof K=="object"&&K!==null&&(M=Aa(K)),D=n.getDerivedStateFromProps,(K=typeof D=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(w!==ce||Q!==M)&&Vh(a,h,i,M),mr=!1,Q=a.memoizedState,h.state=Q,jo(a,i,h,d),Oo();var te=a.memoizedState;w!==ce||Q!==te||mr||e!==null&&e.dependencies!==null&&nl(e.dependencies)?(typeof D=="function"&&(Rd(a,n,D,i),te=a.memoizedState),(oe=mr||Hh(a,n,oe,i,Q,te,M)||e!==null&&e.dependencies!==null&&nl(e.dependencies))?(K||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(i,te,M),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(i,te,M)),typeof h.componentDidUpdate=="function"&&(a.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof h.componentDidUpdate!="function"||w===e.memoizedProps&&Q===e.memoizedState||(a.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||w===e.memoizedProps&&Q===e.memoizedState||(a.flags|=1024),a.memoizedProps=i,a.memoizedState=te),h.props=i,h.state=te,h.context=M,i=oe):(typeof h.componentDidUpdate!="function"||w===e.memoizedProps&&Q===e.memoizedState||(a.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||w===e.memoizedProps&&Q===e.memoizedState||(a.flags|=1024),i=!1)}return h=i,xl(e,a),i=(a.flags&128)!==0,h||i?(h=a.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:h.render(),a.flags|=1,e!==null&&i?(a.child=Bs(a,e.child,null,d),a.child=Bs(a,null,n,d)):ga(e,a,n,d),a.memoizedState=h.state,e=a.child):e=Qn(e,a,d),e}function ig(e,a,n,i){return No(),a.flags|=256,ga(e,a,n,i),a.child}var Pd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function kd(e){return{baseLanes:e,cachePool:Xf()}}function Od(e,a,n){return e=e!==null?e.childLanes&~n:0,a&&(e|=dn),e}function lg(e,a,n){var i=a.pendingProps,d=!1,h=(a.flags&128)!==0,w;if((w=h)||(w=e!==null&&e.memoizedState===null?!1:(ea.current&2)!==0),w&&(d=!0,a.flags&=-129),w=(a.flags&32)!==0,a.flags&=-33,e===null){if(st){if(d?Er(a):wr(),st){var D=Mt,M;if(M=D){e:{for(M=D,D=Rn;M.nodeType!==8;){if(!D){D=null;break e}if(M=bn(M.nextSibling),M===null){D=null;break e}}D=M}D!==null?(a.memoizedState={dehydrated:D,treeContext:es!==null?{id:Vn,overflow:Gn}:null,retryLane:536870912,hydrationErrors:null},M=Wa(18,null,null,0),M.stateNode=D,M.return=a,a.child=M,Ia=a,Mt=null,M=!0):M=!1}M||ns(a)}if(D=a.memoizedState,D!==null&&(D=D.dehydrated,D!==null))return bu(D)?a.lanes=32:a.lanes=536870912,null;Zn(a)}return D=i.children,i=i.fallback,d?(wr(),d=a.mode,D=Sl({mode:"hidden",children:D},d),i=Jr(i,d,n,null),D.return=a,i.return=a,D.sibling=i,a.child=D,d=a.child,d.memoizedState=kd(n),d.childLanes=Od(e,w,n),a.memoizedState=Pd,i):(Er(a),jd(a,D))}if(M=e.memoizedState,M!==null&&(D=M.dehydrated,D!==null)){if(h)a.flags&256?(Er(a),a.flags&=-257,a=qd(e,a,n)):a.memoizedState!==null?(wr(),a.child=e.child,a.flags|=128,a=null):(wr(),d=i.fallback,D=a.mode,i=Sl({mode:"visible",children:i.children},D),d=Jr(d,D,n,null),d.flags|=2,i.return=a,d.return=a,i.sibling=d,a.child=i,Bs(a,e.child,null,n),i=a.child,i.memoizedState=kd(n),i.childLanes=Od(e,w,n),a.memoizedState=Pd,a=d);else if(Er(a),bu(D)){if(w=D.nextSibling&&D.nextSibling.dataset,w)var K=w.dgst;w=K,i=Error(o(419)),i.stack="",i.digest=w,Co({value:i,source:null,stack:null}),a=qd(e,a,n)}else if(oa||Ro(e,a,n,!1),w=(n&e.childLanes)!==0,oa||w){if(w=wt,w!==null&&(i=n&-n,i=(i&42)!==0?1:Gt(i),i=(i&(w.suspendedLanes|n))!==0?0:i,i!==0&&i!==M.retryLane))throw M.retryLane=i,Is(e,i),en(w,e,i),Jh;D.data==="$?"||tu(),a=qd(e,a,n)}else D.data==="$?"?(a.flags|=192,a.child=e.child,a=null):(e=M.treeContext,Mt=bn(D.nextSibling),Ia=a,st=!0,as=null,Rn=!1,e!==null&&(on[ln++]=Vn,on[ln++]=Gn,on[ln++]=es,Vn=e.id,Gn=e.overflow,es=a),a=jd(a,i.children),a.flags|=4096);return a}return d?(wr(),d=i.fallback,D=a.mode,M=e.child,K=M.sibling,i=Hn(M,{mode:"hidden",children:i.children}),i.subtreeFlags=M.subtreeFlags&65011712,K!==null?d=Hn(K,d):(d=Jr(d,D,n,null),d.flags|=2),d.return=a,i.return=a,i.sibling=d,a.child=i,i=d,d=a.child,D=e.child.memoizedState,D===null?D=kd(n):(M=D.cachePool,M!==null?(K=Jt._currentValue,M=M.parent!==K?{parent:K,pool:K}:M):M=Xf(),D={baseLanes:D.baseLanes|n,cachePool:M}),d.memoizedState=D,d.childLanes=Od(e,w,n),a.memoizedState=Pd,i):(Er(a),n=e.child,e=n.sibling,n=Hn(n,{mode:"visible",children:i.children}),n.return=a,n.sibling=null,e!==null&&(w=a.deletions,w===null?(a.deletions=[e],a.flags|=16):w.push(e)),a.child=n,a.memoizedState=null,n)}function jd(e,a){return a=Sl({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function Sl(e,a){return e=Wa(22,e,null,a),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function qd(e,a,n){return Bs(a,e.child,null,n),e=jd(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function cg(e,a,n){e.lanes|=a;var i=e.alternate;i!==null&&(i.lanes|=a),td(e.return,a,n)}function Md(e,a,n,i,d){var h=e.memoizedState;h===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:d}:(h.isBackwards=a,h.rendering=null,h.renderingStartTime=0,h.last=i,h.tail=n,h.tailMode=d)}function dg(e,a,n){var i=a.pendingProps,d=i.revealOrder,h=i.tail;if(ga(e,a,i.children,n),i=ea.current,(i&2)!==0)i=i&1|2,a.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&cg(e,n,a);else if(e.tag===19)cg(e,n,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}switch(G(ea,i),d){case"forwards":for(n=a.child,d=null;n!==null;)e=n.alternate,e!==null&&vl(e)===null&&(d=n),n=n.sibling;n=d,n===null?(d=a.child,a.child=null):(d=n.sibling,n.sibling=null),Md(a,!1,d,n,h);break;case"backwards":for(n=null,d=a.child,a.child=null;d!==null;){if(e=d.alternate,e!==null&&vl(e)===null){a.child=d;break}e=d.sibling,d.sibling=n,n=d,d=e}Md(a,!0,n,null,h);break;case"together":Md(a,!1,null,null,void 0);break;default:a.memoizedState=null}return a.child}function Qn(e,a,n){if(e!==null&&(a.dependencies=e.dependencies),Dr|=a.lanes,(n&a.childLanes)===0)if(e!==null){if(Ro(e,a,n,!1),(n&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(o(153));if(a.child!==null){for(e=a.child,n=Hn(e,e.pendingProps),a.child=n,n.return=a;e.sibling!==null;)e=e.sibling,n=n.sibling=Hn(e,e.pendingProps),n.return=a;n.sibling=null}return a.child}function $d(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&nl(e)))}function zE(e,a,n){switch(a.tag){case 3:Re(a,a.stateNode.containerInfo),gr(a,Jt,e.memoizedState.cache),No();break;case 27:case 5:Me(a);break;case 4:Re(a,a.stateNode.containerInfo);break;case 10:gr(a,a.type,a.memoizedProps.value);break;case 13:var i=a.memoizedState;if(i!==null)return i.dehydrated!==null?(Er(a),a.flags|=128,null):(n&a.child.childLanes)!==0?lg(e,a,n):(Er(a),e=Qn(e,a,n),e!==null?e.sibling:null);Er(a);break;case 19:var d=(e.flags&128)!==0;if(i=(n&a.childLanes)!==0,i||(Ro(e,a,n,!1),i=(n&a.childLanes)!==0),d){if(i)return dg(e,a,n);a.flags|=128}if(d=a.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),G(ea,ea.current),i)break;return null;case 22:case 23:return a.lanes=0,ng(e,a,n);case 24:gr(a,Jt,e.memoizedState.cache)}return Qn(e,a,n)}function ug(e,a,n){if(e!==null)if(e.memoizedProps!==a.pendingProps)oa=!0;else{if(!$d(e,n)&&(a.flags&128)===0)return oa=!1,zE(e,a,n);oa=(e.flags&131072)!==0}else oa=!1,st&&(a.flags&1048576)!==0&&Uf(a,al,a.index);switch(a.lanes=0,a.tag){case 16:e:{e=a.pendingProps;var i=a.elementType,d=i._init;if(i=d(i._payload),a.type=i,typeof i=="function")Xc(i)?(e=ls(i,e),a.tag=1,a=og(null,a,i,e,n)):(a.tag=0,a=Ld(null,a,i,e,n));else{if(i!=null){if(d=i.$$typeof,d===N){a.tag=11,a=eg(null,a,i,e,n);break e}else if(d===C){a.tag=14,a=tg(null,a,i,e,n);break e}}throw a=de(i)||i,Error(o(306,a,""))}}return a;case 0:return Ld(e,a,a.type,a.pendingProps,n);case 1:return i=a.type,d=ls(i,a.pendingProps),og(e,a,i,d,n);case 3:e:{if(Re(a,a.stateNode.containerInfo),e===null)throw Error(o(387));i=a.pendingProps;var h=a.memoizedState;d=h.element,ld(e,a),jo(a,i,null,n);var w=a.memoizedState;if(i=w.cache,gr(a,Jt,i),i!==h.cache&&ad(a,[Jt],n,!0),Oo(),i=w.element,h.isDehydrated)if(h={element:i,isDehydrated:!1,cache:w.cache},a.updateQueue.baseState=h,a.memoizedState=h,a.flags&256){a=ig(e,a,i,n);break e}else if(i!==d){d=rn(Error(o(424)),a),Co(d),a=ig(e,a,i,n);break e}else for(e=a.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Mt=bn(e.firstChild),Ia=a,st=!0,as=null,Rn=!0,n=zh(a,null,i,n),a.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(No(),i===d){a=Qn(e,a,n);break e}ga(e,a,i,n)}a=a.child}return a;case 26:return xl(e,a),e===null?(n=gm(a.type,null,a.pendingProps,null))?a.memoizedState=n:st||(n=a.type,e=a.pendingProps,i=ql(Ee.current).createElement(n),i[mt]=a,i[Ut]=e,ya(i,n,e),Nt(i),a.stateNode=i):a.memoizedState=gm(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return Me(a),e===null&&st&&(i=a.stateNode=pm(a.type,a.pendingProps,Ee.current),Ia=a,Rn=!0,d=Mt,_r(a.type)?(vu=d,Mt=bn(i.firstChild)):Mt=d),ga(e,a,a.pendingProps.children,n),xl(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&st&&((d=i=Mt)&&(i=y0(i,a.type,a.pendingProps,Rn),i!==null?(a.stateNode=i,Ia=a,Mt=bn(i.firstChild),Rn=!1,d=!0):d=!1),d||ns(a)),Me(a),d=a.type,h=a.pendingProps,w=e!==null?e.memoizedProps:null,i=h.children,gu(d,h)?i=null:w!==null&&gu(d,w)&&(a.flags|=32),a.memoizedState!==null&&(d=hd(e,a,OE,null,null,n),ri._currentValue=d),xl(e,a),ga(e,a,i,n),a.child;case 6:return e===null&&st&&((e=n=Mt)&&(n=b0(n,a.pendingProps,Rn),n!==null?(a.stateNode=n,Ia=a,Mt=null,e=!0):e=!1),e||ns(a)),null;case 13:return lg(e,a,n);case 4:return Re(a,a.stateNode.containerInfo),i=a.pendingProps,e===null?a.child=Bs(a,null,i,n):ga(e,a,i,n),a.child;case 11:return eg(e,a,a.type,a.pendingProps,n);case 7:return ga(e,a,a.pendingProps,n),a.child;case 8:return ga(e,a,a.pendingProps.children,n),a.child;case 12:return ga(e,a,a.pendingProps.children,n),a.child;case 10:return i=a.pendingProps,gr(a,a.type,i.value),ga(e,a,i.children,n),a.child;case 9:return d=a.type._context,i=a.pendingProps.children,ss(a),d=Aa(d),i=i(d),a.flags|=1,ga(e,a,i,n),a.child;case 14:return tg(e,a,a.type,a.pendingProps,n);case 15:return ag(e,a,a.type,a.pendingProps,n);case 19:return dg(e,a,n);case 31:return i=a.pendingProps,n=a.mode,i={mode:i.mode,children:i.children},e===null?(n=Sl(i,n),n.ref=a.ref,a.child=n,n.return=a,a=n):(n=Hn(e.child,i),n.ref=a.ref,a.child=n,n.return=a,a=n),a;case 22:return ng(e,a,n);case 24:return ss(a),i=Aa(Jt),e===null?(d=sd(),d===null&&(d=wt,h=nd(),d.pooledCache=h,h.refCount++,h!==null&&(d.pooledCacheLanes|=n),d=h),a.memoizedState={parent:i,cache:d},id(a),gr(a,Jt,d)):((e.lanes&n)!==0&&(ld(e,a),jo(a,null,null,n),Oo()),d=e.memoizedState,h=a.memoizedState,d.parent!==i?(d={parent:i,cache:i},a.memoizedState=d,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=d),gr(a,Jt,i)):(i=h.cache,gr(a,Jt,i),i!==d.cache&&ad(a,[Jt],n,!0))),ga(e,a,a.pendingProps.children,n),a.child;case 29:throw a.pendingProps}throw Error(o(156,a.tag))}function Jn(e){e.flags|=4}function pg(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Em(a)){if(a=cn.current,a!==null&&((Ze&4194048)===Ze?_n!==null:(Ze&62914560)!==Ze&&(Ze&536870912)===0||a!==_n))throw Po=od,Wf;e.flags|=8192}}function Tl(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?ra():536870912,e.lanes|=a,Vs|=a)}function zo(e,a){if(!st)switch(e.tailMode){case"hidden":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Rt(e){var a=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(a)for(var d=e.child;d!==null;)n|=d.lanes|d.childLanes,i|=d.subtreeFlags&65011712,i|=d.flags&65011712,d.return=e,d=d.sibling;else for(d=e.child;d!==null;)n|=d.lanes|d.childLanes,i|=d.subtreeFlags,i|=d.flags,d.return=e,d=d.sibling;return e.subtreeFlags|=i,e.childLanes=n,a}function YE(e,a,n){var i=a.pendingProps;switch(Qc(a),a.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Rt(a),null;case 1:return Rt(a),null;case 3:return n=a.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),a.memoizedState.cache!==i&&(a.flags|=2048),Wn(Jt),xt(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Do(a)?Jn(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Yf())),Rt(a),null;case 26:return n=a.memoizedState,e===null?(Jn(a),n!==null?(Rt(a),pg(a,n)):(Rt(a),a.flags&=-16777217)):n?n!==e.memoizedState?(Jn(a),Rt(a),pg(a,n)):(Rt(a),a.flags&=-16777217):(e.memoizedProps!==i&&Jn(a),Rt(a),a.flags&=-16777217),null;case 27:gt(a),n=Ee.current;var d=a.type;if(e!==null&&a.stateNode!=null)e.memoizedProps!==i&&Jn(a);else{if(!i){if(a.stateNode===null)throw Error(o(166));return Rt(a),null}e=ie.current,Do(a)?Bf(a):(e=pm(d,i,n),a.stateNode=e,Jn(a))}return Rt(a),null;case 5:if(gt(a),n=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==i&&Jn(a);else{if(!i){if(a.stateNode===null)throw Error(o(166));return Rt(a),null}if(e=ie.current,Do(a))Bf(a);else{switch(d=ql(Ee.current),e){case 1:e=d.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=d.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=d.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=d.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=d.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof i.is=="string"?d.createElement("select",{is:i.is}):d.createElement("select"),i.multiple?e.multiple=!0:i.size&&(e.size=i.size);break;default:e=typeof i.is=="string"?d.createElement(n,{is:i.is}):d.createElement(n)}}e[mt]=a,e[Ut]=i;e:for(d=a.child;d!==null;){if(d.tag===5||d.tag===6)e.appendChild(d.stateNode);else if(d.tag!==4&&d.tag!==27&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===a)break e;for(;d.sibling===null;){if(d.return===null||d.return===a)break e;d=d.return}d.sibling.return=d.return,d=d.sibling}a.stateNode=e;e:switch(ya(e,n,i),n){case"button":case"input":case"select":case"textarea":e=!!i.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&Jn(a)}}return Rt(a),a.flags&=-16777217,null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==i&&Jn(a);else{if(typeof i!="string"&&a.stateNode===null)throw Error(o(166));if(e=Ee.current,Do(a)){if(e=a.stateNode,n=a.memoizedProps,i=null,d=Ia,d!==null)switch(d.tag){case 27:case 5:i=d.memoizedProps}e[mt]=a,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||sm(e.nodeValue,n)),e||ns(a)}else e=ql(e).createTextNode(i),e[mt]=a,a.stateNode=e}return Rt(a),null;case 13:if(i=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(d=Do(a),i!==null&&i.dehydrated!==null){if(e===null){if(!d)throw Error(o(318));if(d=a.memoizedState,d=d!==null?d.dehydrated:null,!d)throw Error(o(317));d[mt]=a}else No(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Rt(a),d=!1}else d=Yf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=d),d=!0;if(!d)return a.flags&256?(Zn(a),a):(Zn(a),null)}if(Zn(a),(a.flags&128)!==0)return a.lanes=n,a;if(n=i!==null,e=e!==null&&e.memoizedState!==null,n){i=a.child,d=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(d=i.alternate.memoizedState.cachePool.pool);var h=null;i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(h=i.memoizedState.cachePool.pool),h!==d&&(i.flags|=2048)}return n!==e&&n&&(a.child.flags|=8192),Tl(a,a.updateQueue),Rt(a),null;case 4:return xt(),e===null&&du(a.stateNode.containerInfo),Rt(a),null;case 10:return Wn(a.type),Rt(a),null;case 19:if(U(ea),d=a.memoizedState,d===null)return Rt(a),null;if(i=(a.flags&128)!==0,h=d.rendering,h===null)if(i)zo(d,!1);else{if($t!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(h=vl(e),h!==null){for(a.flags|=128,zo(d,!1),e=h.updateQueue,a.updateQueue=e,Tl(a,e),a.subtreeFlags=0,e=n,n=a.child;n!==null;)Ff(n,e),n=n.sibling;return G(ea,ea.current&1|2),a.child}e=e.sibling}d.tail!==null&&pe()>Nl&&(a.flags|=128,i=!0,zo(d,!1),a.lanes=4194304)}else{if(!i)if(e=vl(h),e!==null){if(a.flags|=128,i=!0,e=e.updateQueue,a.updateQueue=e,Tl(a,e),zo(d,!0),d.tail===null&&d.tailMode==="hidden"&&!h.alternate&&!st)return Rt(a),null}else 2*pe()-d.renderingStartTime>Nl&&n!==536870912&&(a.flags|=128,i=!0,zo(d,!1),a.lanes=4194304);d.isBackwards?(h.sibling=a.child,a.child=h):(e=d.last,e!==null?e.sibling=h:a.child=h,d.last=h)}return d.tail!==null?(a=d.tail,d.rendering=a,d.tail=a.sibling,d.renderingStartTime=pe(),a.sibling=null,e=ea.current,G(ea,i?e&1|2:e&1),a):(Rt(a),null);case 22:case 23:return Zn(a),pd(),i=a.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(a.flags|=8192):i&&(a.flags|=8192),i?(n&536870912)!==0&&(a.flags&128)===0&&(Rt(a),a.subtreeFlags&6&&(a.flags|=8192)):Rt(a),n=a.updateQueue,n!==null&&Tl(a,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==n&&(a.flags|=2048),e!==null&&U(os),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),a.memoizedState.cache!==n&&(a.flags|=2048),Wn(Jt),Rt(a),null;case 25:return null;case 30:return null}throw Error(o(156,a.tag))}function HE(e,a){switch(Qc(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return Wn(Jt),xt(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return gt(a),null;case 13:if(Zn(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(o(340));No()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return U(ea),null;case 4:return xt(),null;case 10:return Wn(a.type),null;case 22:case 23:return Zn(a),pd(),e!==null&&U(os),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return Wn(Jt),null;case 25:return null;default:return null}}function fg(e,a){switch(Qc(a),a.tag){case 3:Wn(Jt),xt();break;case 26:case 27:case 5:gt(a);break;case 4:xt();break;case 13:Zn(a);break;case 19:U(ea);break;case 10:Wn(a.type);break;case 22:case 23:Zn(a),pd(),e!==null&&U(os);break;case 24:Wn(Jt)}}function Yo(e,a){try{var n=a.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var d=i.next;n=d;do{if((n.tag&e)===e){i=void 0;var h=n.create,w=n.inst;i=h(),w.destroy=i}n=n.next}while(n!==d)}}catch(D){yt(a,a.return,D)}}function xr(e,a,n){try{var i=a.updateQueue,d=i!==null?i.lastEffect:null;if(d!==null){var h=d.next;i=h;do{if((i.tag&e)===e){var w=i.inst,D=w.destroy;if(D!==void 0){w.destroy=void 0,d=a;var M=n,K=D;try{K()}catch(oe){yt(d,M,oe)}}}i=i.next}while(i!==h)}}catch(oe){yt(a,a.return,oe)}}function hg(e){var a=e.updateQueue;if(a!==null){var n=e.stateNode;try{th(a,n)}catch(i){yt(e,e.return,i)}}}function gg(e,a,n){n.props=ls(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){yt(e,a,i)}}function Ho(e,a){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(d){yt(e,a,d)}}function In(e,a){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(d){yt(e,a,d)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(d){yt(e,a,d)}else n.current=null}function mg(e){var a=e.type,n=e.memoizedProps,i=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(d){yt(e,e.return,d)}}function Fd(e,a,n){try{var i=e.stateNode;p0(i,e.type,n,a),i[Ut]=a}catch(d){yt(e,e.return,d)}}function yg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&_r(e.type)||e.tag===4}function Ud(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||yg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&_r(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Bd(e,a,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,a?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,a):(a=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,a.appendChild(e),n=n._reactRootContainer,n!=null||a.onclick!==null||(a.onclick=jl));else if(i!==4&&(i===27&&_r(e.type)&&(n=e.stateNode,a=null),e=e.child,e!==null))for(Bd(e,a,n),e=e.sibling;e!==null;)Bd(e,a,n),e=e.sibling}function Al(e,a,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,a?n.insertBefore(e,a):n.appendChild(e);else if(i!==4&&(i===27&&_r(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Al(e,a,n),e=e.sibling;e!==null;)Al(e,a,n),e=e.sibling}function bg(e){var a=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,d=a.attributes;d.length;)a.removeAttributeNode(d[0]);ya(a,i,n),a[mt]=e,a[Ut]=n}catch(h){yt(e,e.return,h)}}var er=!1,zt=!1,zd=!1,vg=typeof WeakSet=="function"?WeakSet:Set,ia=null;function VE(e,a){if(e=e.containerInfo,fu=zl,e=_f(e),Uc(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var d=i.anchorOffset,h=i.focusNode;i=i.focusOffset;try{n.nodeType,h.nodeType}catch{n=null;break e}var w=0,D=-1,M=-1,K=0,oe=0,ce=e,Q=null;t:for(;;){for(var te;ce!==n||d!==0&&ce.nodeType!==3||(D=w+d),ce!==h||i!==0&&ce.nodeType!==3||(M=w+i),ce.nodeType===3&&(w+=ce.nodeValue.length),(te=ce.firstChild)!==null;)Q=ce,ce=te;for(;;){if(ce===e)break t;if(Q===n&&++K===d&&(D=w),Q===h&&++oe===i&&(M=w),(te=ce.nextSibling)!==null)break;ce=Q,Q=ce.parentNode}ce=te}n=D===-1||M===-1?null:{start:D,end:M}}else n=null}n=n||{start:0,end:0}}else n=null;for(hu={focusedElem:e,selectionRange:n},zl=!1,ia=a;ia!==null;)if(a=ia,e=a.child,(a.subtreeFlags&1024)!==0&&e!==null)e.return=a,ia=e;else for(;ia!==null;){switch(a=ia,h=a.alternate,e=a.flags,a.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&h!==null){e=void 0,n=a,d=h.memoizedProps,h=h.memoizedState,i=n.stateNode;try{var ke=ls(n.type,d,n.elementType===n.type);e=i.getSnapshotBeforeUpdate(ke,h),i.__reactInternalSnapshotBeforeUpdate=e}catch(_e){yt(n,n.return,_e)}}break;case 3:if((e&1024)!==0){if(e=a.stateNode.containerInfo,n=e.nodeType,n===9)yu(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":yu(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(o(163))}if(e=a.sibling,e!==null){e.return=a.return,ia=e;break}ia=a.return}}function Eg(e,a,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Sr(e,n),i&4&&Yo(5,n);break;case 1:if(Sr(e,n),i&4)if(e=n.stateNode,a===null)try{e.componentDidMount()}catch(w){yt(n,n.return,w)}else{var d=ls(n.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(d,a,e.__reactInternalSnapshotBeforeUpdate)}catch(w){yt(n,n.return,w)}}i&64&&hg(n),i&512&&Ho(n,n.return);break;case 3:if(Sr(e,n),i&64&&(e=n.updateQueue,e!==null)){if(a=null,n.child!==null)switch(n.child.tag){case 27:case 5:a=n.child.stateNode;break;case 1:a=n.child.stateNode}try{th(e,a)}catch(w){yt(n,n.return,w)}}break;case 27:a===null&&i&4&&bg(n);case 26:case 5:Sr(e,n),a===null&&i&4&&mg(n),i&512&&Ho(n,n.return);break;case 12:Sr(e,n);break;case 13:Sr(e,n),i&4&&Sg(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=t0.bind(null,n),v0(e,n))));break;case 22:if(i=n.memoizedState!==null||er,!i){a=a!==null&&a.memoizedState!==null||zt,d=er;var h=zt;er=i,(zt=a)&&!h?Tr(e,n,(n.subtreeFlags&8772)!==0):Sr(e,n),er=d,zt=h}break;case 30:break;default:Sr(e,n)}}function wg(e){var a=e.alternate;a!==null&&(e.alternate=null,wg(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&Vr(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Tt=null,$a=!1;function tr(e,a,n){for(n=n.child;n!==null;)xg(e,a,n),n=n.sibling}function xg(e,a,n){if(Se&&typeof Se.onCommitFiberUnmount=="function")try{Se.onCommitFiberUnmount(ot,n)}catch{}switch(n.tag){case 26:zt||In(n,a),tr(e,a,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:zt||In(n,a);var i=Tt,d=$a;_r(n.type)&&(Tt=n.stateNode,$a=!1),tr(e,a,n),ei(n.stateNode),Tt=i,$a=d;break;case 5:zt||In(n,a);case 6:if(i=Tt,d=$a,Tt=null,tr(e,a,n),Tt=i,$a=d,Tt!==null)if($a)try{(Tt.nodeType===9?Tt.body:Tt.nodeName==="HTML"?Tt.ownerDocument.body:Tt).removeChild(n.stateNode)}catch(h){yt(n,a,h)}else try{Tt.removeChild(n.stateNode)}catch(h){yt(n,a,h)}break;case 18:Tt!==null&&($a?(e=Tt,dm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),li(e)):dm(Tt,n.stateNode));break;case 4:i=Tt,d=$a,Tt=n.stateNode.containerInfo,$a=!0,tr(e,a,n),Tt=i,$a=d;break;case 0:case 11:case 14:case 15:zt||xr(2,n,a),zt||xr(4,n,a),tr(e,a,n);break;case 1:zt||(In(n,a),i=n.stateNode,typeof i.componentWillUnmount=="function"&&gg(n,a,i)),tr(e,a,n);break;case 21:tr(e,a,n);break;case 22:zt=(i=zt)||n.memoizedState!==null,tr(e,a,n),zt=i;break;default:tr(e,a,n)}}function Sg(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{li(e)}catch(n){yt(a,a.return,n)}}function GE(e){switch(e.tag){case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new vg),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new vg),a;default:throw Error(o(435,e.tag))}}function Yd(e,a){var n=GE(e);a.forEach(function(i){var d=a0.bind(null,e,i);n.has(i)||(n.add(i),i.then(d,d))})}function Ka(e,a){var n=a.deletions;if(n!==null)for(var i=0;i<n.length;i++){var d=n[i],h=e,w=a,D=w;e:for(;D!==null;){switch(D.tag){case 27:if(_r(D.type)){Tt=D.stateNode,$a=!1;break e}break;case 5:Tt=D.stateNode,$a=!1;break e;case 3:case 4:Tt=D.stateNode.containerInfo,$a=!0;break e}D=D.return}if(Tt===null)throw Error(o(160));xg(h,w,d),Tt=null,$a=!1,h=d.alternate,h!==null&&(h.return=null),d.return=null}if(a.subtreeFlags&13878)for(a=a.child;a!==null;)Tg(a,e),a=a.sibling}var yn=null;function Tg(e,a){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Ka(a,e),Za(e),i&4&&(xr(3,e,e.return),Yo(3,e),xr(5,e,e.return));break;case 1:Ka(a,e),Za(e),i&512&&(zt||n===null||In(n,n.return)),i&64&&er&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var d=yn;if(Ka(a,e),Za(e),i&512&&(zt||n===null||In(n,n.return)),i&4){var h=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){e:{i=e.type,n=e.memoizedProps,d=d.ownerDocument||d;t:switch(i){case"title":h=d.getElementsByTagName("title")[0],(!h||h[An]||h[mt]||h.namespaceURI==="http://www.w3.org/2000/svg"||h.hasAttribute("itemprop"))&&(h=d.createElement(i),d.head.insertBefore(h,d.querySelector("head > title"))),ya(h,i,n),h[mt]=e,Nt(h),i=h;break e;case"link":var w=bm("link","href",d).get(i+(n.href||""));if(w){for(var D=0;D<w.length;D++)if(h=w[D],h.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&h.getAttribute("rel")===(n.rel==null?null:n.rel)&&h.getAttribute("title")===(n.title==null?null:n.title)&&h.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){w.splice(D,1);break t}}h=d.createElement(i),ya(h,i,n),d.head.appendChild(h);break;case"meta":if(w=bm("meta","content",d).get(i+(n.content||""))){for(D=0;D<w.length;D++)if(h=w[D],h.getAttribute("content")===(n.content==null?null:""+n.content)&&h.getAttribute("name")===(n.name==null?null:n.name)&&h.getAttribute("property")===(n.property==null?null:n.property)&&h.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&h.getAttribute("charset")===(n.charSet==null?null:n.charSet)){w.splice(D,1);break t}}h=d.createElement(i),ya(h,i,n),d.head.appendChild(h);break;default:throw Error(o(468,i))}h[mt]=e,Nt(h),i=h}e.stateNode=i}else vm(d,e.type,e.stateNode);else e.stateNode=ym(d,i,e.memoizedProps);else h!==i?(h===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):h.count--,i===null?vm(d,e.type,e.stateNode):ym(d,i,e.memoizedProps)):i===null&&e.stateNode!==null&&Fd(e,e.memoizedProps,n.memoizedProps)}break;case 27:Ka(a,e),Za(e),i&512&&(zt||n===null||In(n,n.return)),n!==null&&i&4&&Fd(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Ka(a,e),Za(e),i&512&&(zt||n===null||In(n,n.return)),e.flags&32){d=e.stateNode;try{Ge(d,"")}catch(te){yt(e,e.return,te)}}i&4&&e.stateNode!=null&&(d=e.memoizedProps,Fd(e,d,n!==null?n.memoizedProps:d)),i&1024&&(zd=!0);break;case 6:if(Ka(a,e),Za(e),i&4){if(e.stateNode===null)throw Error(o(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(te){yt(e,e.return,te)}}break;case 3:if(Fl=null,d=yn,yn=Ml(a.containerInfo),Ka(a,e),yn=d,Za(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{li(a.containerInfo)}catch(te){yt(e,e.return,te)}zd&&(zd=!1,Ag(e));break;case 4:i=yn,yn=Ml(e.stateNode.containerInfo),Ka(a,e),Za(e),yn=i;break;case 12:Ka(a,e),Za(e);break;case 13:Ka(a,e),Za(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Kd=pe()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Yd(e,i)));break;case 22:d=e.memoizedState!==null;var M=n!==null&&n.memoizedState!==null,K=er,oe=zt;if(er=K||d,zt=oe||M,Ka(a,e),zt=oe,er=K,Za(e),i&8192)e:for(a=e.stateNode,a._visibility=d?a._visibility&-2:a._visibility|1,d&&(n===null||M||er||zt||cs(e)),n=null,a=e;;){if(a.tag===5||a.tag===26){if(n===null){M=n=a;try{if(h=M.stateNode,d)w=h.style,typeof w.setProperty=="function"?w.setProperty("display","none","important"):w.display="none";else{D=M.stateNode;var ce=M.memoizedProps.style,Q=ce!=null&&ce.hasOwnProperty("display")?ce.display:null;D.style.display=Q==null||typeof Q=="boolean"?"":(""+Q).trim()}}catch(te){yt(M,M.return,te)}}}else if(a.tag===6){if(n===null){M=a;try{M.stateNode.nodeValue=d?"":M.memoizedProps}catch(te){yt(M,M.return,te)}}}else if((a.tag!==22&&a.tag!==23||a.memoizedState===null||a===e)&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break e;for(;a.sibling===null;){if(a.return===null||a.return===e)break e;n===a&&(n=null),a=a.return}n===a&&(n=null),a.sibling.return=a.return,a=a.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Yd(e,n))));break;case 19:Ka(a,e),Za(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Yd(e,i)));break;case 30:break;case 21:break;default:Ka(a,e),Za(e)}}function Za(e){var a=e.flags;if(a&2){try{for(var n,i=e.return;i!==null;){if(yg(i)){n=i;break}i=i.return}if(n==null)throw Error(o(160));switch(n.tag){case 27:var d=n.stateNode,h=Ud(e);Al(e,h,d);break;case 5:var w=n.stateNode;n.flags&32&&(Ge(w,""),n.flags&=-33);var D=Ud(e);Al(e,D,w);break;case 3:case 4:var M=n.stateNode.containerInfo,K=Ud(e);Bd(e,K,M);break;default:throw Error(o(161))}}catch(oe){yt(e,e.return,oe)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function Ag(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;Ag(a),a.tag===5&&a.flags&1024&&a.stateNode.reset(),e=e.sibling}}function Sr(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)Eg(e,a.alternate,a),a=a.sibling}function cs(e){for(e=e.child;e!==null;){var a=e;switch(a.tag){case 0:case 11:case 14:case 15:xr(4,a,a.return),cs(a);break;case 1:In(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&gg(a,a.return,n),cs(a);break;case 27:ei(a.stateNode);case 26:case 5:In(a,a.return),cs(a);break;case 22:a.memoizedState===null&&cs(a);break;case 30:cs(a);break;default:cs(a)}e=e.sibling}}function Tr(e,a,n){for(n=n&&(a.subtreeFlags&8772)!==0,a=a.child;a!==null;){var i=a.alternate,d=e,h=a,w=h.flags;switch(h.tag){case 0:case 11:case 15:Tr(d,h,n),Yo(4,h);break;case 1:if(Tr(d,h,n),i=h,d=i.stateNode,typeof d.componentDidMount=="function")try{d.componentDidMount()}catch(K){yt(i,i.return,K)}if(i=h,d=i.updateQueue,d!==null){var D=i.stateNode;try{var M=d.shared.hiddenCallbacks;if(M!==null)for(d.shared.hiddenCallbacks=null,d=0;d<M.length;d++)eh(M[d],D)}catch(K){yt(i,i.return,K)}}n&&w&64&&hg(h),Ho(h,h.return);break;case 27:bg(h);case 26:case 5:Tr(d,h,n),n&&i===null&&w&4&&mg(h),Ho(h,h.return);break;case 12:Tr(d,h,n);break;case 13:Tr(d,h,n),n&&w&4&&Sg(d,h);break;case 22:h.memoizedState===null&&Tr(d,h,n),Ho(h,h.return);break;case 30:break;default:Tr(d,h,n)}a=a.sibling}}function Hd(e,a){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&_o(n))}function Vd(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&_o(e))}function Ln(e,a,n,i){if(a.subtreeFlags&10256)for(a=a.child;a!==null;)Dg(e,a,n,i),a=a.sibling}function Dg(e,a,n,i){var d=a.flags;switch(a.tag){case 0:case 11:case 15:Ln(e,a,n,i),d&2048&&Yo(9,a);break;case 1:Ln(e,a,n,i);break;case 3:Ln(e,a,n,i),d&2048&&(e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&_o(e)));break;case 12:if(d&2048){Ln(e,a,n,i),e=a.stateNode;try{var h=a.memoizedProps,w=h.id,D=h.onPostCommit;typeof D=="function"&&D(w,a.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(M){yt(a,a.return,M)}}else Ln(e,a,n,i);break;case 13:Ln(e,a,n,i);break;case 23:break;case 22:h=a.stateNode,w=a.alternate,a.memoizedState!==null?h._visibility&2?Ln(e,a,n,i):Vo(e,a):h._visibility&2?Ln(e,a,n,i):(h._visibility|=2,zs(e,a,n,i,(a.subtreeFlags&10256)!==0)),d&2048&&Hd(w,a);break;case 24:Ln(e,a,n,i),d&2048&&Vd(a.alternate,a);break;default:Ln(e,a,n,i)}}function zs(e,a,n,i,d){for(d=d&&(a.subtreeFlags&10256)!==0,a=a.child;a!==null;){var h=e,w=a,D=n,M=i,K=w.flags;switch(w.tag){case 0:case 11:case 15:zs(h,w,D,M,d),Yo(8,w);break;case 23:break;case 22:var oe=w.stateNode;w.memoizedState!==null?oe._visibility&2?zs(h,w,D,M,d):Vo(h,w):(oe._visibility|=2,zs(h,w,D,M,d)),d&&K&2048&&Hd(w.alternate,w);break;case 24:zs(h,w,D,M,d),d&&K&2048&&Vd(w.alternate,w);break;default:zs(h,w,D,M,d)}a=a.sibling}}function Vo(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var n=e,i=a,d=i.flags;switch(i.tag){case 22:Vo(n,i),d&2048&&Hd(i.alternate,i);break;case 24:Vo(n,i),d&2048&&Vd(i.alternate,i);break;default:Vo(n,i)}a=a.sibling}}var Go=8192;function Ys(e){if(e.subtreeFlags&Go)for(e=e.child;e!==null;)Ng(e),e=e.sibling}function Ng(e){switch(e.tag){case 26:Ys(e),e.flags&Go&&e.memoizedState!==null&&L0(yn,e.memoizedState,e.memoizedProps);break;case 5:Ys(e);break;case 3:case 4:var a=yn;yn=Ml(e.stateNode.containerInfo),Ys(e),yn=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Go,Go=16777216,Ys(e),Go=a):Ys(e));break;default:Ys(e)}}function Cg(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function Xo(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];ia=i,_g(i,e)}Cg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Rg(e),e=e.sibling}function Rg(e){switch(e.tag){case 0:case 11:case 15:Xo(e),e.flags&2048&&xr(9,e,e.return);break;case 3:Xo(e);break;case 12:Xo(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,Dl(e)):Xo(e);break;default:Xo(e)}}function Dl(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];ia=i,_g(i,e)}Cg(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:xr(8,a,a.return),Dl(a);break;case 22:n=a.stateNode,n._visibility&2&&(n._visibility&=-3,Dl(a));break;default:Dl(a)}e=e.sibling}}function _g(e,a){for(;ia!==null;){var n=ia;switch(n.tag){case 0:case 11:case 15:xr(8,n,a);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:_o(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,ia=i;else e:for(n=e;ia!==null;){i=ia;var d=i.sibling,h=i.return;if(wg(i),i===n){ia=null;break e}if(d!==null){d.return=h,ia=d;break e}ia=h}}}var XE={getCacheForType:function(e){var a=Aa(Jt),n=a.data.get(e);return n===void 0&&(n=e(),a.data.set(e,n)),n}},WE=typeof WeakMap=="function"?WeakMap:Map,ct=0,wt=null,He=null,Ze=0,dt=0,Qa=null,Ar=!1,Hs=!1,Gd=!1,ar=0,$t=0,Dr=0,ds=0,Xd=0,dn=0,Vs=0,Wo=null,Fa=null,Wd=!1,Kd=0,Nl=1/0,Cl=null,Nr=null,ma=0,Cr=null,Gs=null,Xs=0,Zd=0,Qd=null,Ig=null,Ko=0,Jd=null;function Ja(){if((ct&2)!==0&&Ze!==0)return Ze&-Ze;if($.T!==null){var e=Os;return e!==0?e:ou()}return fa()}function Lg(){dn===0&&(dn=(Ze&536870912)===0||st?Ke():536870912);var e=cn.current;return e!==null&&(e.flags|=32),dn}function en(e,a,n){(e===wt&&(dt===2||dt===9)||e.cancelPendingCommit!==null)&&(Ws(e,0),Rr(e,Ze,dn,!1)),Oa(e,n),((ct&2)===0||e!==wt)&&(e===wt&&((ct&2)===0&&(ds|=n),$t===4&&Rr(e,Ze,dn,!1)),Pn(e))}function Pg(e,a,n){if((ct&6)!==0)throw Error(o(327));var i=!n&&(a&124)===0&&(a&e.expiredLanes)===0||ua(e,a),d=i?QE(e,a):au(e,a,!0),h=i;do{if(d===0){Hs&&!i&&Rr(e,a,0,!1);break}else{if(n=e.current.alternate,h&&!KE(n)){d=au(e,a,!1),h=!1;continue}if(d===2){if(h=a,e.errorRecoveryDisabledLanes&h)var w=0;else w=e.pendingLanes&-536870913,w=w!==0?w:w&536870912?536870912:0;if(w!==0){a=w;e:{var D=e;d=Wo;var M=D.current.memoizedState.isDehydrated;if(M&&(Ws(D,w).flags|=256),w=au(D,w,!1),w!==2){if(Gd&&!M){D.errorRecoveryDisabledLanes|=h,ds|=h,d=4;break e}h=Fa,Fa=d,h!==null&&(Fa===null?Fa=h:Fa.push.apply(Fa,h))}d=w}if(h=!1,d!==2)continue}}if(d===1){Ws(e,0),Rr(e,a,0,!0);break}e:{switch(i=e,h=d,h){case 0:case 1:throw Error(o(345));case 4:if((a&4194048)!==a)break;case 6:Rr(i,a,dn,!Ar);break e;case 2:Fa=null;break;case 3:case 5:break;default:throw Error(o(329))}if((a&62914560)===a&&(d=Kd+300-pe(),10<d)){if(Rr(i,a,dn,!Ar),Lt(i,0,!0)!==0)break e;i.timeoutHandle=lm(kg.bind(null,i,n,Fa,Cl,Wd,a,dn,ds,Vs,Ar,h,2,-0,0),d);break e}kg(i,n,Fa,Cl,Wd,a,dn,ds,Vs,Ar,h,0,-0,0)}}break}while(!0);Pn(e)}function kg(e,a,n,i,d,h,w,D,M,K,oe,ce,Q,te){if(e.timeoutHandle=-1,ce=a.subtreeFlags,(ce&8192||(ce&16785408)===16785408)&&(ni={stylesheets:null,count:0,unsuspend:I0},Ng(a),ce=P0(),ce!==null)){e.cancelPendingCommit=ce(Ug.bind(null,e,a,h,n,i,d,w,D,M,oe,1,Q,te)),Rr(e,h,w,!K);return}Ug(e,a,h,n,i,d,w,D,M)}function KE(e){for(var a=e;;){var n=a.tag;if((n===0||n===11||n===15)&&a.flags&16384&&(n=a.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var d=n[i],h=d.getSnapshot;d=d.value;try{if(!Xa(h(),d))return!1}catch{return!1}}if(n=a.child,a.subtreeFlags&16384&&n!==null)n.return=a,a=n;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function Rr(e,a,n,i){a&=~Xd,a&=~ds,e.suspendedLanes|=a,e.pingedLanes&=~a,i&&(e.warmLanes|=a),i=e.expirationTimes;for(var d=a;0<d;){var h=31-nt(d),w=1<<h;i[h]=-1,d&=~w}n!==0&&za(e,n,a)}function Rl(){return(ct&6)===0?(Zo(0),!1):!0}function eu(){if(He!==null){if(dt===0)var e=He.return;else e=He,Xn=rs=null,yd(e),Us=null,Uo=0,e=He;for(;e!==null;)fg(e.alternate,e),e=e.return;He=null}}function Ws(e,a){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,h0(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),eu(),wt=e,He=n=Hn(e.current,null),Ze=a,dt=0,Qa=null,Ar=!1,Hs=ua(e,a),Gd=!1,Vs=dn=Xd=ds=Dr=$t=0,Fa=Wo=null,Wd=!1,(a&8)!==0&&(a|=a&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=a;0<i;){var d=31-nt(i),h=1<<d;a|=e[d],i&=~h}return ar=a,Zi(),n}function Og(e,a){Ue=null,$.H=ml,a===Lo||a===ol?(a=Qf(),dt=3):a===Wf?(a=Qf(),dt=4):dt=a===Jh?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,Qa=a,He===null&&($t=1,wl(e,rn(a,e.current)))}function jg(){var e=$.H;return $.H=ml,e===null?ml:e}function qg(){var e=$.A;return $.A=XE,e}function tu(){$t=4,Ar||(Ze&4194048)!==Ze&&cn.current!==null||(Hs=!0),(Dr&134217727)===0&&(ds&134217727)===0||wt===null||Rr(wt,Ze,dn,!1)}function au(e,a,n){var i=ct;ct|=2;var d=jg(),h=qg();(wt!==e||Ze!==a)&&(Cl=null,Ws(e,a)),a=!1;var w=$t;e:do try{if(dt!==0&&He!==null){var D=He,M=Qa;switch(dt){case 8:eu(),w=6;break e;case 3:case 2:case 9:case 6:cn.current===null&&(a=!0);var K=dt;if(dt=0,Qa=null,Ks(e,D,M,K),n&&Hs){w=0;break e}break;default:K=dt,dt=0,Qa=null,Ks(e,D,M,K)}}ZE(),w=$t;break}catch(oe){Og(e,oe)}while(!0);return a&&e.shellSuspendCounter++,Xn=rs=null,ct=i,$.H=d,$.A=h,He===null&&(wt=null,Ze=0,Zi()),w}function ZE(){for(;He!==null;)Mg(He)}function QE(e,a){var n=ct;ct|=2;var i=jg(),d=qg();wt!==e||Ze!==a?(Cl=null,Nl=pe()+500,Ws(e,a)):Hs=ua(e,a);e:do try{if(dt!==0&&He!==null){a=He;var h=Qa;t:switch(dt){case 1:dt=0,Qa=null,Ks(e,a,h,1);break;case 2:case 9:if(Kf(h)){dt=0,Qa=null,$g(a);break}a=function(){dt!==2&&dt!==9||wt!==e||(dt=7),Pn(e)},h.then(a,a);break e;case 3:dt=7;break e;case 4:dt=5;break e;case 7:Kf(h)?(dt=0,Qa=null,$g(a)):(dt=0,Qa=null,Ks(e,a,h,7));break;case 5:var w=null;switch(He.tag){case 26:w=He.memoizedState;case 5:case 27:var D=He;if(!w||Em(w)){dt=0,Qa=null;var M=D.sibling;if(M!==null)He=M;else{var K=D.return;K!==null?(He=K,_l(K)):He=null}break t}}dt=0,Qa=null,Ks(e,a,h,5);break;case 6:dt=0,Qa=null,Ks(e,a,h,6);break;case 8:eu(),$t=6;break e;default:throw Error(o(462))}}JE();break}catch(oe){Og(e,oe)}while(!0);return Xn=rs=null,$.H=i,$.A=d,ct=n,He!==null?0:(wt=null,Ze=0,Zi(),$t)}function JE(){for(;He!==null&&!B();)Mg(He)}function Mg(e){var a=ug(e.alternate,e,ar);e.memoizedProps=e.pendingProps,a===null?_l(e):He=a}function $g(e){var a=e,n=a.alternate;switch(a.tag){case 15:case 0:a=sg(n,a,a.pendingProps,a.type,void 0,Ze);break;case 11:a=sg(n,a,a.pendingProps,a.type.render,a.ref,Ze);break;case 5:yd(a);default:fg(n,a),a=He=Ff(a,ar),a=ug(n,a,ar)}e.memoizedProps=e.pendingProps,a===null?_l(e):He=a}function Ks(e,a,n,i){Xn=rs=null,yd(a),Us=null,Uo=0;var d=a.return;try{if(BE(e,d,a,n,Ze)){$t=1,wl(e,rn(n,e.current)),He=null;return}}catch(h){if(d!==null)throw He=d,h;$t=1,wl(e,rn(n,e.current)),He=null;return}a.flags&32768?(st||i===1?e=!0:Hs||(Ze&536870912)!==0?e=!1:(Ar=e=!0,(i===2||i===9||i===3||i===6)&&(i=cn.current,i!==null&&i.tag===13&&(i.flags|=16384))),Fg(a,e)):_l(a)}function _l(e){var a=e;do{if((a.flags&32768)!==0){Fg(a,Ar);return}e=a.return;var n=YE(a.alternate,a,ar);if(n!==null){He=n;return}if(a=a.sibling,a!==null){He=a;return}He=a=e}while(a!==null);$t===0&&($t=5)}function Fg(e,a){do{var n=HE(e.alternate,e);if(n!==null){n.flags&=32767,He=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!a&&(e=e.sibling,e!==null)){He=e;return}He=e=n}while(e!==null);$t=6,He=null}function Ug(e,a,n,i,d,h,w,D,M){e.cancelPendingCommit=null;do Il();while(ma!==0);if((ct&6)!==0)throw Error(o(327));if(a!==null){if(a===e.current)throw Error(o(177));if(h=a.lanes|a.childLanes,h|=Vc,Vt(e,n,h,w,D,M),e===wt&&(He=wt=null,Ze=0),Gs=a,Cr=e,Xs=n,Zd=h,Qd=d,Ig=i,(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,n0(ve,function(){return Vg(),null})):(e.callbackNode=null,e.callbackPriority=0),i=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||i){i=$.T,$.T=null,d=Z.p,Z.p=2,w=ct,ct|=4;try{VE(e,a,n)}finally{ct=w,Z.p=d,$.T=i}}ma=1,Bg(),zg(),Yg()}}function Bg(){if(ma===1){ma=0;var e=Cr,a=Gs,n=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||n){n=$.T,$.T=null;var i=Z.p;Z.p=2;var d=ct;ct|=4;try{Tg(a,e);var h=hu,w=_f(e.containerInfo),D=h.focusedElem,M=h.selectionRange;if(w!==D&&D&&D.ownerDocument&&Rf(D.ownerDocument.documentElement,D)){if(M!==null&&Uc(D)){var K=M.start,oe=M.end;if(oe===void 0&&(oe=K),"selectionStart"in D)D.selectionStart=K,D.selectionEnd=Math.min(oe,D.value.length);else{var ce=D.ownerDocument||document,Q=ce&&ce.defaultView||window;if(Q.getSelection){var te=Q.getSelection(),ke=D.textContent.length,_e=Math.min(M.start,ke),ht=M.end===void 0?_e:Math.min(M.end,ke);!te.extend&&_e>ht&&(w=ht,ht=_e,_e=w);var V=Cf(D,_e),F=Cf(D,ht);if(V&&F&&(te.rangeCount!==1||te.anchorNode!==V.node||te.anchorOffset!==V.offset||te.focusNode!==F.node||te.focusOffset!==F.offset)){var X=ce.createRange();X.setStart(V.node,V.offset),te.removeAllRanges(),_e>ht?(te.addRange(X),te.extend(F.node,F.offset)):(X.setEnd(F.node,F.offset),te.addRange(X))}}}}for(ce=[],te=D;te=te.parentNode;)te.nodeType===1&&ce.push({element:te,left:te.scrollLeft,top:te.scrollTop});for(typeof D.focus=="function"&&D.focus(),D=0;D<ce.length;D++){var le=ce[D];le.element.scrollLeft=le.left,le.element.scrollTop=le.top}}zl=!!fu,hu=fu=null}finally{ct=d,Z.p=i,$.T=n}}e.current=a,ma=2}}function zg(){if(ma===2){ma=0;var e=Cr,a=Gs,n=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||n){n=$.T,$.T=null;var i=Z.p;Z.p=2;var d=ct;ct|=4;try{Eg(e,a.alternate,a)}finally{ct=d,Z.p=i,$.T=n}}ma=3}}function Yg(){if(ma===4||ma===3){ma=0,ue();var e=Cr,a=Gs,n=Xs,i=Ig;(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?ma=5:(ma=0,Gs=Cr=null,Hg(e,e.pendingLanes));var d=e.pendingLanes;if(d===0&&(Nr=null),Oe(n),a=a.stateNode,Se&&typeof Se.onCommitFiberRoot=="function")try{Se.onCommitFiberRoot(ot,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=$.T,d=Z.p,Z.p=2,$.T=null;try{for(var h=e.onRecoverableError,w=0;w<i.length;w++){var D=i[w];h(D.value,{componentStack:D.stack})}}finally{$.T=a,Z.p=d}}(Xs&3)!==0&&Il(),Pn(e),d=e.pendingLanes,(n&4194090)!==0&&(d&42)!==0?e===Jd?Ko++:(Ko=0,Jd=e):Ko=0,Zo(0)}}function Hg(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,_o(a)))}function Il(e){return Bg(),zg(),Yg(),Vg()}function Vg(){if(ma!==5)return!1;var e=Cr,a=Zd;Zd=0;var n=Oe(Xs),i=$.T,d=Z.p;try{Z.p=32>n?32:n,$.T=null,n=Qd,Qd=null;var h=Cr,w=Xs;if(ma=0,Gs=Cr=null,Xs=0,(ct&6)!==0)throw Error(o(331));var D=ct;if(ct|=4,Rg(h.current),Dg(h,h.current,w,n),ct=D,Zo(0,!1),Se&&typeof Se.onPostCommitFiberRoot=="function")try{Se.onPostCommitFiberRoot(ot,h)}catch{}return!0}finally{Z.p=d,$.T=i,Hg(e,a)}}function Gg(e,a,n){a=rn(n,a),a=Id(e.stateNode,a,2),e=br(e,a,2),e!==null&&(Oa(e,2),Pn(e))}function yt(e,a,n){if(e.tag===3)Gg(e,e,n);else for(;a!==null;){if(a.tag===3){Gg(a,e,n);break}else if(a.tag===1){var i=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Nr===null||!Nr.has(i))){e=rn(n,e),n=Zh(2),i=br(a,n,2),i!==null&&(Qh(n,i,a,e),Oa(i,2),Pn(i));break}}a=a.return}}function nu(e,a,n){var i=e.pingCache;if(i===null){i=e.pingCache=new WE;var d=new Set;i.set(a,d)}else d=i.get(a),d===void 0&&(d=new Set,i.set(a,d));d.has(n)||(Gd=!0,d.add(n),e=e0.bind(null,e,a,n),a.then(e,e))}function e0(e,a,n){var i=e.pingCache;i!==null&&i.delete(a),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,wt===e&&(Ze&n)===n&&($t===4||$t===3&&(Ze&62914560)===Ze&&300>pe()-Kd?(ct&2)===0&&Ws(e,0):Xd|=n,Vs===Ze&&(Vs=0)),Pn(e)}function Xg(e,a){a===0&&(a=ra()),e=Is(e,a),e!==null&&(Oa(e,a),Pn(e))}function t0(e){var a=e.memoizedState,n=0;a!==null&&(n=a.retryLane),Xg(e,n)}function a0(e,a){var n=0;switch(e.tag){case 13:var i=e.stateNode,d=e.memoizedState;d!==null&&(n=d.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(o(314))}i!==null&&i.delete(a),Xg(e,n)}function n0(e,a){return _t(e,a)}var Ll=null,Zs=null,ru=!1,Pl=!1,su=!1,us=0;function Pn(e){e!==Zs&&e.next===null&&(Zs===null?Ll=Zs=e:Zs=Zs.next=e),Pl=!0,ru||(ru=!0,s0())}function Zo(e,a){if(!su&&Pl){su=!0;do for(var n=!1,i=Ll;i!==null;){if(e!==0){var d=i.pendingLanes;if(d===0)var h=0;else{var w=i.suspendedLanes,D=i.pingedLanes;h=(1<<31-nt(42|e)+1)-1,h&=d&~(w&~D),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(n=!0,Qg(i,h))}else h=Ze,h=Lt(i,i===wt?h:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(h&3)===0||ua(i,h)||(n=!0,Qg(i,h));i=i.next}while(n);su=!1}}function r0(){Wg()}function Wg(){Pl=ru=!1;var e=0;us!==0&&(f0()&&(e=us),us=0);for(var a=pe(),n=null,i=Ll;i!==null;){var d=i.next,h=Kg(i,a);h===0?(i.next=null,n===null?Ll=d:n.next=d,d===null&&(Zs=n)):(n=i,(e!==0||(h&3)!==0)&&(Pl=!0)),i=d}Zo(e)}function Kg(e,a){for(var n=e.suspendedLanes,i=e.pingedLanes,d=e.expirationTimes,h=e.pendingLanes&-62914561;0<h;){var w=31-nt(h),D=1<<w,M=d[w];M===-1?((D&n)===0||(D&i)!==0)&&(d[w]=Ba(D,a)):M<=a&&(e.expiredLanes|=D),h&=~D}if(a=wt,n=Ze,n=Lt(e,e===a?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===a&&(dt===2||dt===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&bt(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||ua(e,n)){if(a=n&-n,a===e.callbackPriority)return a;switch(i!==null&&bt(i),Oe(n)){case 2:case 8:n=Ne;break;case 32:n=ve;break;case 268435456:n=Je;break;default:n=ve}return i=Zg.bind(null,e),n=_t(n,i),e.callbackPriority=a,e.callbackNode=n,a}return i!==null&&i!==null&&bt(i),e.callbackPriority=2,e.callbackNode=null,2}function Zg(e,a){if(ma!==0&&ma!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Il()&&e.callbackNode!==n)return null;var i=Ze;return i=Lt(e,e===wt?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(Pg(e,i,a),Kg(e,pe()),e.callbackNode!=null&&e.callbackNode===n?Zg.bind(null,e):null)}function Qg(e,a){if(Il())return null;Pg(e,a,!0)}function s0(){g0(function(){(ct&6)!==0?_t(he,r0):Wg()})}function ou(){return us===0&&(us=Ke()),us}function Jg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ha(""+e)}function em(e,a){var n=a.ownerDocument.createElement("input");return n.name=a.name,n.value=a.value,e.id&&n.setAttribute("form",e.id),a.parentNode.insertBefore(n,a),e=new FormData(e),n.parentNode.removeChild(n),e}function o0(e,a,n,i,d){if(a==="submit"&&n&&n.stateNode===d){var h=Jg((d[Ut]||null).action),w=i.submitter;w&&(a=(a=w[Ut]||null)?Jg(a.formAction):w.getAttribute("formAction"),a!==null&&(h=a,w=null));var D=new Xi("action","action",null,i,d);e.push({event:D,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(us!==0){var M=w?em(d,w):new FormData(d);Dd(n,{pending:!0,data:M,method:d.method,action:h},null,M)}}else typeof h=="function"&&(D.preventDefault(),M=w?em(d,w):new FormData(d),Dd(n,{pending:!0,data:M,method:d.method,action:h},h,M))},currentTarget:d}]})}}for(var iu=0;iu<Hc.length;iu++){var lu=Hc[iu],i0=lu.toLowerCase(),l0=lu[0].toUpperCase()+lu.slice(1);mn(i0,"on"+l0)}mn(Pf,"onAnimationEnd"),mn(kf,"onAnimationIteration"),mn(Of,"onAnimationStart"),mn("dblclick","onDoubleClick"),mn("focusin","onFocus"),mn("focusout","onBlur"),mn(AE,"onTransitionRun"),mn(DE,"onTransitionStart"),mn(NE,"onTransitionCancel"),mn(jf,"onTransitionEnd"),Ya("onMouseEnter",["mouseout","mouseover"]),Ya("onMouseLeave",["mouseout","mouseover"]),Ya("onPointerEnter",["pointerout","pointerover"]),Ya("onPointerLeave",["pointerout","pointerover"]),Ot("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ot("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ot("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ot("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ot("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ot("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),c0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Qo));function tm(e,a){a=(a&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],d=i.event;i=i.listeners;e:{var h=void 0;if(a)for(var w=i.length-1;0<=w;w--){var D=i[w],M=D.instance,K=D.currentTarget;if(D=D.listener,M!==h&&d.isPropagationStopped())break e;h=D,d.currentTarget=K;try{h(d)}catch(oe){El(oe)}d.currentTarget=null,h=M}else for(w=0;w<i.length;w++){if(D=i[w],M=D.instance,K=D.currentTarget,D=D.listener,M!==h&&d.isPropagationStopped())break e;h=D,d.currentTarget=K;try{h(d)}catch(oe){El(oe)}d.currentTarget=null,h=M}}}}function Ve(e,a){var n=a[kt];n===void 0&&(n=a[kt]=new Set);var i=e+"__bubble";n.has(i)||(am(a,e,2,!1),n.add(i))}function cu(e,a,n){var i=0;a&&(i|=4),am(n,e,i,a)}var kl="_reactListening"+Math.random().toString(36).slice(2);function du(e){if(!e[kl]){e[kl]=!0,Ss.forEach(function(n){n!=="selectionchange"&&(c0.has(n)||cu(n,!1,e),cu(n,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[kl]||(a[kl]=!0,cu("selectionchange",!1,a))}}function am(e,a,n,i){switch(Dm(a)){case 2:var d=j0;break;case 8:d=q0;break;default:d=Tu}n=d.bind(null,a,n,e),d=void 0,!Lc||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(d=!0),i?d!==void 0?e.addEventListener(a,n,{capture:!0,passive:d}):e.addEventListener(a,n,!0):d!==void 0?e.addEventListener(a,n,{passive:d}):e.addEventListener(a,n,!1)}function uu(e,a,n,i,d){var h=i;if((a&1)===0&&(a&2)===0&&i!==null)e:for(;;){if(i===null)return;var w=i.tag;if(w===3||w===4){var D=i.stateNode.containerInfo;if(D===d)break;if(w===4)for(w=i.return;w!==null;){var M=w.tag;if((M===3||M===4)&&w.stateNode.containerInfo===d)return;w=w.return}for(;D!==null;){if(w=Dn(D),w===null)return;if(M=w.tag,M===5||M===6||M===26||M===27){i=h=w;continue e}D=D.parentNode}}i=i.return}cf(function(){var K=h,oe=Ga(n),ce=[];e:{var Q=qf.get(e);if(Q!==void 0){var te=Xi,ke=e;switch(e){case"keypress":if(Vi(n)===0)break e;case"keydown":case"keyup":te=nE;break;case"focusin":ke="focus",te=jc;break;case"focusout":ke="blur",te=jc;break;case"beforeblur":case"afterblur":te=jc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":te=pf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":te=Hv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":te=oE;break;case Pf:case kf:case Of:te=Xv;break;case jf:te=lE;break;case"scroll":case"scrollend":te=zv;break;case"wheel":te=dE;break;case"copy":case"cut":case"paste":te=Kv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":te=hf;break;case"toggle":case"beforetoggle":te=pE}var _e=(a&4)!==0,ht=!_e&&(e==="scroll"||e==="scrollend"),V=_e?Q!==null?Q+"Capture":null:Q;_e=[];for(var F=K,X;F!==null;){var le=F;if(X=le.stateNode,le=le.tag,le!==5&&le!==26&&le!==27||X===null||V===null||(le=yo(F,V),le!=null&&_e.push(Jo(F,le,X))),ht)break;F=F.return}0<_e.length&&(Q=new te(Q,ke,null,n,oe),ce.push({event:Q,listeners:_e}))}}if((a&7)===0){e:{if(Q=e==="mouseover"||e==="pointerover",te=e==="mouseout"||e==="pointerout",Q&&n!==Va&&(ke=n.relatedTarget||n.fromElement)&&(Dn(ke)||ke[Pt]))break e;if((te||Q)&&(Q=oe.window===oe?oe:(Q=oe.ownerDocument)?Q.defaultView||Q.parentWindow:window,te?(ke=n.relatedTarget||n.toElement,te=K,ke=ke?Dn(ke):null,ke!==null&&(ht=u(ke),_e=ke.tag,ke!==ht||_e!==5&&_e!==27&&_e!==6)&&(ke=null)):(te=null,ke=K),te!==ke)){if(_e=pf,le="onMouseLeave",V="onMouseEnter",F="mouse",(e==="pointerout"||e==="pointerover")&&(_e=hf,le="onPointerLeave",V="onPointerEnter",F="pointer"),ht=te==null?Q:Bn(te),X=ke==null?Q:Bn(ke),Q=new _e(le,F+"leave",te,n,oe),Q.target=ht,Q.relatedTarget=X,le=null,Dn(oe)===K&&(_e=new _e(V,F+"enter",ke,n,oe),_e.target=X,_e.relatedTarget=ht,le=_e),ht=le,te&&ke)t:{for(_e=te,V=ke,F=0,X=_e;X;X=Qs(X))F++;for(X=0,le=V;le;le=Qs(le))X++;for(;0<F-X;)_e=Qs(_e),F--;for(;0<X-F;)V=Qs(V),X--;for(;F--;){if(_e===V||V!==null&&_e===V.alternate)break t;_e=Qs(_e),V=Qs(V)}_e=null}else _e=null;te!==null&&nm(ce,Q,te,_e,!1),ke!==null&&ht!==null&&nm(ce,ht,ke,_e,!0)}}e:{if(Q=K?Bn(K):window,te=Q.nodeName&&Q.nodeName.toLowerCase(),te==="select"||te==="input"&&Q.type==="file")var Te=xf;else if(Ef(Q))if(Sf)Te=xE;else{Te=EE;var ze=vE}else te=Q.nodeName,!te||te.toLowerCase()!=="input"||Q.type!=="checkbox"&&Q.type!=="radio"?K&&Qt(K.elementType)&&(Te=xf):Te=wE;if(Te&&(Te=Te(e,K))){wf(ce,Te,n,oe);break e}ze&&ze(e,Q,K),e==="focusout"&&K&&Q.type==="number"&&K.memoizedProps.value!=null&&_a(Q,"number",Q.value)}switch(ze=K?Bn(K):window,e){case"focusin":(Ef(ze)||ze.contentEditable==="true")&&(Cs=ze,Bc=K,Ao=null);break;case"focusout":Ao=Bc=Cs=null;break;case"mousedown":zc=!0;break;case"contextmenu":case"mouseup":case"dragend":zc=!1,If(ce,n,oe);break;case"selectionchange":if(TE)break;case"keydown":case"keyup":If(ce,n,oe)}var Ae;if(Mc)e:{switch(e){case"compositionstart":var Ie="onCompositionStart";break e;case"compositionend":Ie="onCompositionEnd";break e;case"compositionupdate":Ie="onCompositionUpdate";break e}Ie=void 0}else Ns?bf(e,n)&&(Ie="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(Ie="onCompositionStart");Ie&&(gf&&n.locale!=="ko"&&(Ns||Ie!=="onCompositionStart"?Ie==="onCompositionEnd"&&Ns&&(Ae=df()):(hr=oe,Pc="value"in hr?hr.value:hr.textContent,Ns=!0)),ze=Ol(K,Ie),0<ze.length&&(Ie=new ff(Ie,e,null,n,oe),ce.push({event:Ie,listeners:ze}),Ae?Ie.data=Ae:(Ae=vf(n),Ae!==null&&(Ie.data=Ae)))),(Ae=hE?gE(e,n):mE(e,n))&&(Ie=Ol(K,"onBeforeInput"),0<Ie.length&&(ze=new ff("onBeforeInput","beforeinput",null,n,oe),ce.push({event:ze,listeners:Ie}),ze.data=Ae)),o0(ce,e,K,n,oe)}tm(ce,a)})}function Jo(e,a,n){return{instance:e,listener:a,currentTarget:n}}function Ol(e,a){for(var n=a+"Capture",i=[];e!==null;){var d=e,h=d.stateNode;if(d=d.tag,d!==5&&d!==26&&d!==27||h===null||(d=yo(e,n),d!=null&&i.unshift(Jo(e,d,h)),d=yo(e,a),d!=null&&i.push(Jo(e,d,h))),e.tag===3)return i;e=e.return}return[]}function Qs(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function nm(e,a,n,i,d){for(var h=a._reactName,w=[];n!==null&&n!==i;){var D=n,M=D.alternate,K=D.stateNode;if(D=D.tag,M!==null&&M===i)break;D!==5&&D!==26&&D!==27||K===null||(M=K,d?(K=yo(n,h),K!=null&&w.unshift(Jo(n,K,M))):d||(K=yo(n,h),K!=null&&w.push(Jo(n,K,M)))),n=n.return}w.length!==0&&e.push({event:a,listeners:w})}var d0=/\r\n?/g,u0=/\u0000|\uFFFD/g;function rm(e){return(typeof e=="string"?e:""+e).replace(d0,`
`).replace(u0,"")}function sm(e,a){return a=rm(a),rm(e)===a}function jl(){}function ft(e,a,n,i,d,h){switch(n){case"children":typeof i=="string"?a==="body"||a==="textarea"&&i===""||Ge(e,i):(typeof i=="number"||typeof i=="bigint")&&a!=="body"&&Ge(e,""+i);break;case"className":re(e,"class",i);break;case"tabIndex":re(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":re(e,n,i);break;case"style":Ha(e,i,h);break;case"data":if(a!=="object"){re(e,"data",i);break}case"src":case"href":if(i===""&&(a!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=ha(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(n==="formAction"?(a!=="input"&&ft(e,a,"name",d.name,d,null),ft(e,a,"formEncType",d.formEncType,d,null),ft(e,a,"formMethod",d.formMethod,d,null),ft(e,a,"formTarget",d.formTarget,d,null)):(ft(e,a,"encType",d.encType,d,null),ft(e,a,"method",d.method,d,null),ft(e,a,"target",d.target,d,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=ha(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=jl);break;case"onScroll":i!=null&&Ve("scroll",e);break;case"onScrollEnd":i!=null&&Ve("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(o(61));if(n=i.__html,n!=null){if(d.children!=null)throw Error(o(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=ha(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":Ve("beforetoggle",e),Ve("toggle",e),O(e,"popover",i);break;case"xlinkActuate":ye(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":ye(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":ye(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":ye(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":ye(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":ye(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":ye(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":ye(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":ye(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":O(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=Xr.get(n)||n,O(e,n,i))}}function pu(e,a,n,i,d,h){switch(n){case"style":Ha(e,i,h);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(o(61));if(n=i.__html,n!=null){if(d.children!=null)throw Error(o(60));e.innerHTML=n}}break;case"children":typeof i=="string"?Ge(e,i):(typeof i=="number"||typeof i=="bigint")&&Ge(e,""+i);break;case"onScroll":i!=null&&Ve("scroll",e);break;case"onScrollEnd":i!=null&&Ve("scrollend",e);break;case"onClick":i!=null&&(e.onclick=jl);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!pr.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(d=n.endsWith("Capture"),a=n.slice(2,d?n.length-7:void 0),h=e[Ut]||null,h=h!=null?h[n]:null,typeof h=="function"&&e.removeEventListener(a,h,d),typeof i=="function")){typeof h!="function"&&h!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,d);break e}n in e?e[n]=i:i===!0?e.setAttribute(n,""):O(e,n,i)}}}function ya(e,a,n){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ve("error",e),Ve("load",e);var i=!1,d=!1,h;for(h in n)if(n.hasOwnProperty(h)){var w=n[h];if(w!=null)switch(h){case"src":i=!0;break;case"srcSet":d=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,a));default:ft(e,a,h,w,n,null)}}d&&ft(e,a,"srcSet",n.srcSet,n,null),i&&ft(e,a,"src",n.src,n,null);return;case"input":Ve("invalid",e);var D=h=w=d=null,M=null,K=null;for(i in n)if(n.hasOwnProperty(i)){var oe=n[i];if(oe!=null)switch(i){case"name":d=oe;break;case"type":w=oe;break;case"checked":M=oe;break;case"defaultChecked":K=oe;break;case"value":h=oe;break;case"defaultValue":D=oe;break;case"children":case"dangerouslySetInnerHTML":if(oe!=null)throw Error(o(137,a));break;default:ft(e,a,i,oe,n,null)}}Sa(e,h,D,M,K,w,d,!1),Ts(e);return;case"select":Ve("invalid",e),i=w=h=null;for(d in n)if(n.hasOwnProperty(d)&&(D=n[d],D!=null))switch(d){case"value":h=D;break;case"defaultValue":w=D;break;case"multiple":i=D;default:ft(e,a,d,D,n,null)}a=h,n=w,e.multiple=!!i,a!=null?Ta(e,!!i,a,!1):n!=null&&Ta(e,!!i,n,!0);return;case"textarea":Ve("invalid",e),h=d=i=null;for(w in n)if(n.hasOwnProperty(w)&&(D=n[w],D!=null))switch(w){case"value":i=D;break;case"defaultValue":d=D;break;case"children":h=D;break;case"dangerouslySetInnerHTML":if(D!=null)throw Error(o(91));break;default:ft(e,a,w,D,n,null)}As(e,i,d,h),Ts(e);return;case"option":for(M in n)n.hasOwnProperty(M)&&(i=n[M],i!=null)&&(M==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":ft(e,a,M,i,n,null));return;case"dialog":Ve("beforetoggle",e),Ve("toggle",e),Ve("cancel",e),Ve("close",e);break;case"iframe":case"object":Ve("load",e);break;case"video":case"audio":for(i=0;i<Qo.length;i++)Ve(Qo[i],e);break;case"image":Ve("error",e),Ve("load",e);break;case"details":Ve("toggle",e);break;case"embed":case"source":case"link":Ve("error",e),Ve("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in n)if(n.hasOwnProperty(K)&&(i=n[K],i!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,a));default:ft(e,a,K,i,n,null)}return;default:if(Qt(a)){for(oe in n)n.hasOwnProperty(oe)&&(i=n[oe],i!==void 0&&pu(e,a,oe,i,n,void 0));return}}for(D in n)n.hasOwnProperty(D)&&(i=n[D],i!=null&&ft(e,a,D,i,n,null))}function p0(e,a,n,i){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var d=null,h=null,w=null,D=null,M=null,K=null,oe=null;for(te in n){var ce=n[te];if(n.hasOwnProperty(te)&&ce!=null)switch(te){case"checked":break;case"value":break;case"defaultValue":M=ce;default:i.hasOwnProperty(te)||ft(e,a,te,null,i,ce)}}for(var Q in i){var te=i[Q];if(ce=n[Q],i.hasOwnProperty(Q)&&(te!=null||ce!=null))switch(Q){case"type":h=te;break;case"name":d=te;break;case"checked":K=te;break;case"defaultChecked":oe=te;break;case"value":w=te;break;case"defaultValue":D=te;break;case"children":case"dangerouslySetInnerHTML":if(te!=null)throw Error(o(137,a));break;default:te!==ce&&ft(e,a,Q,te,i,ce)}}Cn(e,w,D,M,K,oe,h,d);return;case"select":te=w=D=Q=null;for(h in n)if(M=n[h],n.hasOwnProperty(h)&&M!=null)switch(h){case"value":break;case"multiple":te=M;default:i.hasOwnProperty(h)||ft(e,a,h,null,i,M)}for(d in i)if(h=i[d],M=n[d],i.hasOwnProperty(d)&&(h!=null||M!=null))switch(d){case"value":Q=h;break;case"defaultValue":D=h;break;case"multiple":w=h;default:h!==M&&ft(e,a,d,h,i,M)}a=D,n=w,i=te,Q!=null?Ta(e,!!n,Q,!1):!!i!=!!n&&(a!=null?Ta(e,!!n,a,!0):Ta(e,!!n,n?[]:"",!1));return;case"textarea":te=Q=null;for(D in n)if(d=n[D],n.hasOwnProperty(D)&&d!=null&&!i.hasOwnProperty(D))switch(D){case"value":break;case"children":break;default:ft(e,a,D,null,i,d)}for(w in i)if(d=i[w],h=n[w],i.hasOwnProperty(w)&&(d!=null||h!=null))switch(w){case"value":Q=d;break;case"defaultValue":te=d;break;case"children":break;case"dangerouslySetInnerHTML":if(d!=null)throw Error(o(91));break;default:d!==h&&ft(e,a,w,d,i,h)}fr(e,Q,te);return;case"option":for(var ke in n)Q=n[ke],n.hasOwnProperty(ke)&&Q!=null&&!i.hasOwnProperty(ke)&&(ke==="selected"?e.selected=!1:ft(e,a,ke,null,i,Q));for(M in i)Q=i[M],te=n[M],i.hasOwnProperty(M)&&Q!==te&&(Q!=null||te!=null)&&(M==="selected"?e.selected=Q&&typeof Q!="function"&&typeof Q!="symbol":ft(e,a,M,Q,i,te));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _e in n)Q=n[_e],n.hasOwnProperty(_e)&&Q!=null&&!i.hasOwnProperty(_e)&&ft(e,a,_e,null,i,Q);for(K in i)if(Q=i[K],te=n[K],i.hasOwnProperty(K)&&Q!==te&&(Q!=null||te!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(o(137,a));break;default:ft(e,a,K,Q,i,te)}return;default:if(Qt(a)){for(var ht in n)Q=n[ht],n.hasOwnProperty(ht)&&Q!==void 0&&!i.hasOwnProperty(ht)&&pu(e,a,ht,void 0,i,Q);for(oe in i)Q=i[oe],te=n[oe],!i.hasOwnProperty(oe)||Q===te||Q===void 0&&te===void 0||pu(e,a,oe,Q,i,te);return}}for(var V in n)Q=n[V],n.hasOwnProperty(V)&&Q!=null&&!i.hasOwnProperty(V)&&ft(e,a,V,null,i,Q);for(ce in i)Q=i[ce],te=n[ce],!i.hasOwnProperty(ce)||Q===te||Q==null&&te==null||ft(e,a,ce,Q,i,te)}var fu=null,hu=null;function ql(e){return e.nodeType===9?e:e.ownerDocument}function om(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function im(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function gu(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var mu=null;function f0(){var e=window.event;return e&&e.type==="popstate"?e===mu?!1:(mu=e,!0):(mu=null,!1)}var lm=typeof setTimeout=="function"?setTimeout:void 0,h0=typeof clearTimeout=="function"?clearTimeout:void 0,cm=typeof Promise=="function"?Promise:void 0,g0=typeof queueMicrotask=="function"?queueMicrotask:typeof cm<"u"?function(e){return cm.resolve(null).then(e).catch(m0)}:lm;function m0(e){setTimeout(function(){throw e})}function _r(e){return e==="head"}function dm(e,a){var n=a,i=0,d=0;do{var h=n.nextSibling;if(e.removeChild(n),h&&h.nodeType===8)if(n=h.data,n==="/$"){if(0<i&&8>i){n=i;var w=e.ownerDocument;if(n&1&&ei(w.documentElement),n&2&&ei(w.body),n&4)for(n=w.head,ei(n),w=n.firstChild;w;){var D=w.nextSibling,M=w.nodeName;w[An]||M==="SCRIPT"||M==="STYLE"||M==="LINK"&&w.rel.toLowerCase()==="stylesheet"||n.removeChild(w),w=D}}if(d===0){e.removeChild(h),li(a);return}d--}else n==="$"||n==="$?"||n==="$!"?d++:i=n.charCodeAt(0)-48;else i=0;n=h}while(n);li(a)}function yu(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var n=a;switch(a=a.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":yu(n),Vr(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function y0(e,a,n,i){for(;e.nodeType===1;){var d=n;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[An])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(h=e.getAttribute("rel"),h==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(h!==d.rel||e.getAttribute("href")!==(d.href==null||d.href===""?null:d.href)||e.getAttribute("crossorigin")!==(d.crossOrigin==null?null:d.crossOrigin)||e.getAttribute("title")!==(d.title==null?null:d.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(h=e.getAttribute("src"),(h!==(d.src==null?null:d.src)||e.getAttribute("type")!==(d.type==null?null:d.type)||e.getAttribute("crossorigin")!==(d.crossOrigin==null?null:d.crossOrigin))&&h&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var h=d.name==null?null:""+d.name;if(d.type==="hidden"&&e.getAttribute("name")===h)return e}else return e;if(e=bn(e.nextSibling),e===null)break}return null}function b0(e,a,n){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=bn(e.nextSibling),e===null))return null;return e}function bu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function v0(e,a){var n=e.ownerDocument;if(e.data!=="$?"||n.readyState==="complete")a();else{var i=function(){a(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function bn(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="F!"||a==="F")break;if(a==="/$")return null}}return e}var vu=null;function um(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(a===0)return e;a--}else n==="/$"&&a++}e=e.previousSibling}return null}function pm(e,a,n){switch(a=ql(n),e){case"html":if(e=a.documentElement,!e)throw Error(o(452));return e;case"head":if(e=a.head,!e)throw Error(o(453));return e;case"body":if(e=a.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function ei(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);Vr(e)}var un=new Map,fm=new Set;function Ml(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var nr=Z.d;Z.d={f:E0,r:w0,D:x0,C:S0,L:T0,m:A0,X:N0,S:D0,M:C0};function E0(){var e=nr.f(),a=Rl();return e||a}function w0(e){var a=fn(e);a!==null&&a.tag===5&&a.type==="form"?Ph(a):nr.r(e)}var Js=typeof document>"u"?null:document;function hm(e,a,n){var i=Js;if(i&&typeof a=="string"&&a){var d=qe(a);d='link[rel="'+e+'"][href="'+d+'"]',typeof n=="string"&&(d+='[crossorigin="'+n+'"]'),fm.has(d)||(fm.add(d),e={rel:e,crossOrigin:n,href:a},i.querySelector(d)===null&&(a=i.createElement("link"),ya(a,"link",e),Nt(a),i.head.appendChild(a)))}}function x0(e){nr.D(e),hm("dns-prefetch",e,null)}function S0(e,a){nr.C(e,a),hm("preconnect",e,a)}function T0(e,a,n){nr.L(e,a,n);var i=Js;if(i&&e&&a){var d='link[rel="preload"][as="'+qe(a)+'"]';a==="image"&&n&&n.imageSrcSet?(d+='[imagesrcset="'+qe(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(d+='[imagesizes="'+qe(n.imageSizes)+'"]')):d+='[href="'+qe(e)+'"]';var h=d;switch(a){case"style":h=eo(e);break;case"script":h=to(e)}un.has(h)||(e=b({rel:"preload",href:a==="image"&&n&&n.imageSrcSet?void 0:e,as:a},n),un.set(h,e),i.querySelector(d)!==null||a==="style"&&i.querySelector(ti(h))||a==="script"&&i.querySelector(ai(h))||(a=i.createElement("link"),ya(a,"link",e),Nt(a),i.head.appendChild(a)))}}function A0(e,a){nr.m(e,a);var n=Js;if(n&&e){var i=a&&typeof a.as=="string"?a.as:"script",d='link[rel="modulepreload"][as="'+qe(i)+'"][href="'+qe(e)+'"]',h=d;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=to(e)}if(!un.has(h)&&(e=b({rel:"modulepreload",href:e},a),un.set(h,e),n.querySelector(d)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(ai(h)))return}i=n.createElement("link"),ya(i,"link",e),Nt(i),n.head.appendChild(i)}}}function D0(e,a,n){nr.S(e,a,n);var i=Js;if(i&&e){var d=hn(i).hoistableStyles,h=eo(e);a=a||"default";var w=d.get(h);if(!w){var D={loading:0,preload:null};if(w=i.querySelector(ti(h)))D.loading=5;else{e=b({rel:"stylesheet",href:e,"data-precedence":a},n),(n=un.get(h))&&Eu(e,n);var M=w=i.createElement("link");Nt(M),ya(M,"link",e),M._p=new Promise(function(K,oe){M.onload=K,M.onerror=oe}),M.addEventListener("load",function(){D.loading|=1}),M.addEventListener("error",function(){D.loading|=2}),D.loading|=4,$l(w,a,i)}w={type:"stylesheet",instance:w,count:1,state:D},d.set(h,w)}}}function N0(e,a){nr.X(e,a);var n=Js;if(n&&e){var i=hn(n).hoistableScripts,d=to(e),h=i.get(d);h||(h=n.querySelector(ai(d)),h||(e=b({src:e,async:!0},a),(a=un.get(d))&&wu(e,a),h=n.createElement("script"),Nt(h),ya(h,"link",e),n.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},i.set(d,h))}}function C0(e,a){nr.M(e,a);var n=Js;if(n&&e){var i=hn(n).hoistableScripts,d=to(e),h=i.get(d);h||(h=n.querySelector(ai(d)),h||(e=b({src:e,async:!0,type:"module"},a),(a=un.get(d))&&wu(e,a),h=n.createElement("script"),Nt(h),ya(h,"link",e),n.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},i.set(d,h))}}function gm(e,a,n,i){var d=(d=Ee.current)?Ml(d):null;if(!d)throw Error(o(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(a=eo(n.href),n=hn(d).hoistableStyles,i=n.get(a),i||(i={type:"style",instance:null,count:0,state:null},n.set(a,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=eo(n.href);var h=hn(d).hoistableStyles,w=h.get(e);if(w||(d=d.ownerDocument||d,w={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(e,w),(h=d.querySelector(ti(e)))&&!h._p&&(w.instance=h,w.state.loading=5),un.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},un.set(e,n),h||R0(d,e,n,w.state))),a&&i===null)throw Error(o(528,""));return w}if(a&&i!==null)throw Error(o(529,""));return null;case"script":return a=n.async,n=n.src,typeof n=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(a=to(n),n=hn(d).hoistableScripts,i=n.get(a),i||(i={type:"script",instance:null,count:0,state:null},n.set(a,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,e))}}function eo(e){return'href="'+qe(e)+'"'}function ti(e){return'link[rel="stylesheet"]['+e+"]"}function mm(e){return b({},e,{"data-precedence":e.precedence,precedence:null})}function R0(e,a,n,i){e.querySelector('link[rel="preload"][as="style"]['+a+"]")?i.loading=1:(a=e.createElement("link"),i.preload=a,a.addEventListener("load",function(){return i.loading|=1}),a.addEventListener("error",function(){return i.loading|=2}),ya(a,"link",n),Nt(a),e.head.appendChild(a))}function to(e){return'[src="'+qe(e)+'"]'}function ai(e){return"script[async]"+e}function ym(e,a,n){if(a.count++,a.instance===null)switch(a.type){case"style":var i=e.querySelector('style[data-href~="'+qe(n.href)+'"]');if(i)return a.instance=i,Nt(i),i;var d=b({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),Nt(i),ya(i,"style",d),$l(i,n.precedence,e),a.instance=i;case"stylesheet":d=eo(n.href);var h=e.querySelector(ti(d));if(h)return a.state.loading|=4,a.instance=h,Nt(h),h;i=mm(n),(d=un.get(d))&&Eu(i,d),h=(e.ownerDocument||e).createElement("link"),Nt(h);var w=h;return w._p=new Promise(function(D,M){w.onload=D,w.onerror=M}),ya(h,"link",i),a.state.loading|=4,$l(h,n.precedence,e),a.instance=h;case"script":return h=to(n.src),(d=e.querySelector(ai(h)))?(a.instance=d,Nt(d),d):(i=n,(d=un.get(h))&&(i=b({},n),wu(i,d)),e=e.ownerDocument||e,d=e.createElement("script"),Nt(d),ya(d,"link",i),e.head.appendChild(d),a.instance=d);case"void":return null;default:throw Error(o(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(i=a.instance,a.state.loading|=4,$l(i,n.precedence,e));return a.instance}function $l(e,a,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),d=i.length?i[i.length-1]:null,h=d,w=0;w<i.length;w++){var D=i[w];if(D.dataset.precedence===a)h=D;else if(h!==d)break}h?h.parentNode.insertBefore(e,h.nextSibling):(a=n.nodeType===9?n.head:n,a.insertBefore(e,a.firstChild))}function Eu(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function wu(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var Fl=null;function bm(e,a,n){if(Fl===null){var i=new Map,d=Fl=new Map;d.set(n,i)}else d=Fl,i=d.get(n),i||(i=new Map,d.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),d=0;d<n.length;d++){var h=n[d];if(!(h[An]||h[mt]||e==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var w=h.getAttribute(a)||"";w=e+w;var D=i.get(w);D?D.push(h):i.set(w,[h])}}return i}function vm(e,a,n){e=e.ownerDocument||e,e.head.insertBefore(n,a==="title"?e.querySelector("head > title"):null)}function _0(e,a,n){if(n===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;return a.rel==="stylesheet"?(e=a.disabled,typeof a.precedence=="string"&&e==null):!0;case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function Em(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var ni=null;function I0(){}function L0(e,a,n){if(ni===null)throw Error(o(475));var i=ni;if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var d=eo(n.href),h=e.querySelector(ti(d));if(h){e=h._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(i.count++,i=Ul.bind(i),e.then(i,i)),a.state.loading|=4,a.instance=h,Nt(h);return}h=e.ownerDocument||e,n=mm(n),(d=un.get(d))&&Eu(n,d),h=h.createElement("link"),Nt(h);var w=h;w._p=new Promise(function(D,M){w.onload=D,w.onerror=M}),ya(h,"link",n),a.instance=h}i.stylesheets===null&&(i.stylesheets=new Map),i.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(i.count++,a=Ul.bind(i),e.addEventListener("load",a),e.addEventListener("error",a))}}function P0(){if(ni===null)throw Error(o(475));var e=ni;return e.stylesheets&&e.count===0&&xu(e,e.stylesheets),0<e.count?function(a){var n=setTimeout(function(){if(e.stylesheets&&xu(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n)}}:null}function Ul(){if(this.count--,this.count===0){if(this.stylesheets)xu(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Bl=null;function xu(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Bl=new Map,a.forEach(k0,e),Bl=null,Ul.call(e))}function k0(e,a){if(!(a.state.loading&4)){var n=Bl.get(e);if(n)var i=n.get(null);else{n=new Map,Bl.set(e,n);for(var d=e.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<d.length;h++){var w=d[h];(w.nodeName==="LINK"||w.getAttribute("media")!=="not all")&&(n.set(w.dataset.precedence,w),i=w)}i&&n.set(null,i)}d=a.instance,w=d.getAttribute("data-precedence"),h=n.get(w)||i,h===i&&n.set(null,d),n.set(w,d),this.count++,i=Ul.bind(this),d.addEventListener("load",i),d.addEventListener("error",i),h?h.parentNode.insertBefore(d,h.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(d,e.firstChild)),a.state.loading|=4}}var ri={$$typeof:L,Provider:null,Consumer:null,_currentValue:fe,_currentValue2:fe,_threadCount:0};function O0(e,a,n,i,d,h,w,D){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ht(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ht(0),this.hiddenUpdates=Ht(null),this.identifierPrefix=i,this.onUncaughtError=d,this.onCaughtError=h,this.onRecoverableError=w,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=D,this.incompleteTransitions=new Map}function wm(e,a,n,i,d,h,w,D,M,K,oe,ce){return e=new O0(e,a,n,w,D,M,K,ce),a=1,h===!0&&(a|=24),h=Wa(3,null,null,a),e.current=h,h.stateNode=e,a=nd(),a.refCount++,e.pooledCache=a,a.refCount++,h.memoizedState={element:i,isDehydrated:n,cache:a},id(h),e}function xm(e){return e?(e=Ls,e):Ls}function Sm(e,a,n,i,d,h){d=xm(d),i.context===null?i.context=d:i.pendingContext=d,i=yr(a),i.payload={element:n},h=h===void 0?null:h,h!==null&&(i.callback=h),n=br(e,i,a),n!==null&&(en(n,e,a),ko(n,e,a))}function Tm(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<a?n:a}}function Su(e,a){Tm(e,a),(e=e.alternate)&&Tm(e,a)}function Am(e){if(e.tag===13){var a=Is(e,67108864);a!==null&&en(a,e,67108864),Su(e,67108864)}}var zl=!0;function j0(e,a,n,i){var d=$.T;$.T=null;var h=Z.p;try{Z.p=2,Tu(e,a,n,i)}finally{Z.p=h,$.T=d}}function q0(e,a,n,i){var d=$.T;$.T=null;var h=Z.p;try{Z.p=8,Tu(e,a,n,i)}finally{Z.p=h,$.T=d}}function Tu(e,a,n,i){if(zl){var d=Au(i);if(d===null)uu(e,a,i,Yl,n),Nm(e,i);else if($0(d,e,a,n,i))i.stopPropagation();else if(Nm(e,i),a&4&&-1<M0.indexOf(e)){for(;d!==null;){var h=fn(d);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var w=It(h.pendingLanes);if(w!==0){var D=h;for(D.pendingLanes|=2,D.entangledLanes|=2;w;){var M=1<<31-nt(w);D.entanglements[1]|=M,w&=~M}Pn(h),(ct&6)===0&&(Nl=pe()+500,Zo(0))}}break;case 13:D=Is(h,2),D!==null&&en(D,h,2),Rl(),Su(h,2)}if(h=Au(i),h===null&&uu(e,a,i,Yl,n),h===d)break;d=h}d!==null&&i.stopPropagation()}else uu(e,a,i,null,n)}}function Au(e){return e=Ga(e),Du(e)}var Yl=null;function Du(e){if(Yl=null,e=Dn(e),e!==null){var a=u(e);if(a===null)e=null;else{var n=a.tag;if(n===13){if(e=g(a),e!==null)return e;e=null}else if(n===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return Yl=e,null}function Dm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(H()){case he:return 2;case Ne:return 8;case ve:case De:return 32;case Je:return 268435456;default:return 32}default:return 32}}var Nu=!1,Ir=null,Lr=null,Pr=null,si=new Map,oi=new Map,kr=[],M0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Nm(e,a){switch(e){case"focusin":case"focusout":Ir=null;break;case"dragenter":case"dragleave":Lr=null;break;case"mouseover":case"mouseout":Pr=null;break;case"pointerover":case"pointerout":si.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":oi.delete(a.pointerId)}}function ii(e,a,n,i,d,h){return e===null||e.nativeEvent!==h?(e={blockedOn:a,domEventName:n,eventSystemFlags:i,nativeEvent:h,targetContainers:[d]},a!==null&&(a=fn(a),a!==null&&Am(a)),e):(e.eventSystemFlags|=i,a=e.targetContainers,d!==null&&a.indexOf(d)===-1&&a.push(d),e)}function $0(e,a,n,i,d){switch(a){case"focusin":return Ir=ii(Ir,e,a,n,i,d),!0;case"dragenter":return Lr=ii(Lr,e,a,n,i,d),!0;case"mouseover":return Pr=ii(Pr,e,a,n,i,d),!0;case"pointerover":var h=d.pointerId;return si.set(h,ii(si.get(h)||null,e,a,n,i,d)),!0;case"gotpointercapture":return h=d.pointerId,oi.set(h,ii(oi.get(h)||null,e,a,n,i,d)),!0}return!1}function Cm(e){var a=Dn(e.target);if(a!==null){var n=u(a);if(n!==null){if(a=n.tag,a===13){if(a=g(n),a!==null){e.blockedOn=a,sa(e.priority,function(){if(n.tag===13){var i=Ja();i=Gt(i);var d=Is(n,i);d!==null&&en(d,n,i),Su(n,i)}});return}}else if(a===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Hl(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var n=Au(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Va=i,n.target.dispatchEvent(i),Va=null}else return a=fn(n),a!==null&&Am(a),e.blockedOn=n,!1;a.shift()}return!0}function Rm(e,a,n){Hl(e)&&n.delete(a)}function F0(){Nu=!1,Ir!==null&&Hl(Ir)&&(Ir=null),Lr!==null&&Hl(Lr)&&(Lr=null),Pr!==null&&Hl(Pr)&&(Pr=null),si.forEach(Rm),oi.forEach(Rm)}function Vl(e,a){e.blockedOn===a&&(e.blockedOn=null,Nu||(Nu=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,F0)))}var Gl=null;function _m(e){Gl!==e&&(Gl=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Gl===e&&(Gl=null);for(var a=0;a<e.length;a+=3){var n=e[a],i=e[a+1],d=e[a+2];if(typeof i!="function"){if(Du(i||n)===null)continue;break}var h=fn(n);h!==null&&(e.splice(a,3),a-=3,Dd(h,{pending:!0,data:d,method:n.method,action:i},i,d))}}))}function li(e){function a(M){return Vl(M,e)}Ir!==null&&Vl(Ir,e),Lr!==null&&Vl(Lr,e),Pr!==null&&Vl(Pr,e),si.forEach(a),oi.forEach(a);for(var n=0;n<kr.length;n++){var i=kr[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<kr.length&&(n=kr[0],n.blockedOn===null);)Cm(n),n.blockedOn===null&&kr.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var d=n[i],h=n[i+1],w=d[Ut]||null;if(typeof h=="function")w||_m(n);else if(w){var D=null;if(h&&h.hasAttribute("formAction")){if(d=h,w=h[Ut]||null)D=w.formAction;else if(Du(d)!==null)continue}else D=w.action;typeof D=="function"?n[i+1]=D:(n.splice(i,3),i-=3),_m(n)}}}function Cu(e){this._internalRoot=e}Xl.prototype.render=Cu.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(o(409));var n=a.current,i=Ja();Sm(n,i,e,a,null,null)},Xl.prototype.unmount=Cu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;Sm(e.current,2,null,e,null,null),Rl(),a[Pt]=null}};function Xl(e){this._internalRoot=e}Xl.prototype.unstable_scheduleHydration=function(e){if(e){var a=fa();e={blockedOn:null,target:e,priority:a};for(var n=0;n<kr.length&&a!==0&&a<kr[n].priority;n++);kr.splice(n,0,e),n===0&&Cm(e)}};var Im=r.version;if(Im!=="19.1.4")throw Error(o(527,Im,"19.1.4"));Z.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(o(188)):(e=Object.keys(e).join(","),Error(o(268,e)));return e=y(a),e=e!==null?m(e):null,e=e===null?null:e.stateNode,e};var U0={bundleType:0,version:"19.1.4",rendererPackageName:"react-dom",currentDispatcherRef:$,reconcilerVersion:"19.1.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wl.isDisabled&&Wl.supportsFiber)try{ot=Wl.inject(U0),Se=Wl}catch{}}return di.createRoot=function(e,a){if(!l(e))throw Error(o(299));var n=!1,i="",d=Gh,h=Xh,w=Wh,D=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(d=a.onUncaughtError),a.onCaughtError!==void 0&&(h=a.onCaughtError),a.onRecoverableError!==void 0&&(w=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(D=a.unstable_transitionCallbacks)),a=wm(e,1,!1,null,null,n,i,d,h,w,D,null),e[Pt]=a.current,du(e),new Cu(a)},di.hydrateRoot=function(e,a,n){if(!l(e))throw Error(o(299));var i=!1,d="",h=Gh,w=Xh,D=Wh,M=null,K=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(d=n.identifierPrefix),n.onUncaughtError!==void 0&&(h=n.onUncaughtError),n.onCaughtError!==void 0&&(w=n.onCaughtError),n.onRecoverableError!==void 0&&(D=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(M=n.unstable_transitionCallbacks),n.formState!==void 0&&(K=n.formState)),a=wm(e,1,!0,a,n??null,i,d,h,w,D,M,K),a.context=xm(null),n=a.current,i=Ja(),i=Gt(i),d=yr(i),d.callback=null,br(n,d,i),n=i,a.current.lanes=n,Oa(a,n),Pn(a),e[Pt]=a.current,du(e),new Xl(a)},di.version="19.1.4",di}var Um;function Q0(){if(Um)return _u.exports;Um=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(r){console.error(r)}}return t(),_u.exports=Z0(),_u.exports}var Up=Q0();const J0=ji(Up),ew=yc({__proto__:null,default:J0},[Up]);var j=bc();const se=ji(j),gb=yc({__proto__:null,default:se},[j]);const tw=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),aw=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(r,s,o)=>o?o.toUpperCase():s.toLowerCase()),Bm=t=>{const r=aw(t);return r.charAt(0).toUpperCase()+r.slice(1)},mb=(...t)=>t.filter((r,s,o)=>!!r&&r.trim()!==""&&o.indexOf(r)===s).join(" ").trim(),nw=t=>{for(const r in t)if(r.startsWith("aria-")||r==="role"||r==="title")return!0};var rw={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const sw=j.forwardRef(({color:t="currentColor",size:r=24,strokeWidth:s=2,absoluteStrokeWidth:o,className:l="",children:u,iconNode:g,...p},y)=>j.createElement("svg",{ref:y,...rw,width:r,height:r,stroke:t,strokeWidth:o?Number(s)*24/Number(r):s,className:mb("lucide",l),...!u&&!nw(p)&&{"aria-hidden":"true"},...p},[...g.map(([m,b])=>j.createElement(m,b)),...Array.isArray(u)?u:[u]]));const Ye=(t,r)=>{const s=j.forwardRef(({className:o,...l},u)=>j.createElement(sw,{ref:u,iconNode:r,className:mb(`lucide-${tw(Bm(t))}`,`lucide-${t}`,o),...l}));return s.displayName=Bm(t),s};const ow=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]],Bp=Ye("archive",ow);const iw=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],lw=Ye("arrow-down",iw);const cw=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],yb=Ye("arrow-left",cw);const dw=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],uw=Ye("arrow-right",dw);const pw=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],fw=Ye("arrow-up",pw);const hw=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],io=Ye("check",hw);const gw=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Ur=Ye("chevron-down",gw);const mw=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],bb=Ye("chevron-left",mw);const yw=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],zp=Ye("chevron-right",yw);const bw=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],zm=Ye("circle-check",bw);const vw=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"m9 14 2 2 4-4",key:"df797q"}]],Ew=Ye("clipboard-check",vw);const ww=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],Yp=Ye("database",ww);const xw=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],ys=Ye("download",xw);const Sw=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Tw=Ye("eye",Sw);const Aw=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]],Dw=Ye("file-check-2",Aw);const Nw=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]],Cw=Ye("file-code-2",Nw);const Rw=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M3 15h6",key:"4e2qda"}],["path",{d:"M6 12v6",key:"1u72j0"}]],Ym=Ye("file-plus-2",Rw);const _w=[["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3",key:"ms7g94"}],["path",{d:"m9 18-1.5-1.5",key:"1j6qii"}],["circle",{cx:"5",cy:"14",r:"3",key:"ufru5t"}]],Iw=Ye("file-search",_w);const Lw=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],cr=Ye("file-text",Lw);const Pw=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]],rp=Ye("folder",Pw);const kw=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",key:"sc7q7i"}]],Ow=Ye("funnel",kw);const jw=[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]],qw=Ye("git-branch",jw);const Mw=[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]],dr=Ye("hard-drive",Mw);const $w=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Ei=Ye("layers",$w);const Fw=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],Ua=Ye("loader-circle",Fw);const Uw=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]],Bw=Ye("monitor",Uw);const zw=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Ci=Ye("plus",zw);const Yw=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Hw=Ye("refresh-cw",Yw);const Vw=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],Hm=Ye("save",Vw);const Gw=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Ri=Ye("search",Gw);const Xw=[["path",{d:"M14 17H5",key:"gfn3mx"}],["path",{d:"M19 7h-9",key:"6i9tg"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]],Ww=Ye("settings-2",Xw);const Kw=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],sp=Ye("shield-check",Kw);const Zw=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],op=Ye("sliders-horizontal",Zw);const Qw=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],gs=Ye("trash-2",Qw);const Jw=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Br=Ye("triangle-alert",Jw);const ex=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],bs=Ye("upload",ex);const tx=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",key:"1ngwbx"}]],ax=Ye("wrench",tx);const nx=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ip=Ye("x",nx);function rx(t,r){if(t instanceof RegExp)return{keys:!1,pattern:t};var s,o,l,u,g=[],p="",y=t.split("/");for(y[0]||y.shift();l=y.shift();)s=l[0],s==="*"?(g.push(s),p+=l[1]==="?"?"(?:/(.*))?":"/(.*)"):s===":"?(o=l.indexOf("?",1),u=l.indexOf(".",1),g.push(l.substring(1,~o?o:~u?u:l.length)),p+=~o&&!~u?"(?:/([^/]+?))?":"/([^/]+?)",~u&&(p+=(~o?"?":"")+"\\"+l.substring(u))):p+="/"+l;return{keys:g,pattern:new RegExp("^"+p+(r?"(?=$|/)":"/?$"),"i")}}var Ou={exports:{}},ju={};var Vm;function sx(){if(Vm)return ju;Vm=1;var t=bc();function r(f,v){return f===v&&(f!==0||1/f===1/v)||f!==f&&v!==v}var s=typeof Object.is=="function"?Object.is:r,o=t.useState,l=t.useEffect,u=t.useLayoutEffect,g=t.useDebugValue;function p(f,v){var E=v(),R=o({inst:{value:E,getSnapshot:v}}),T=R[0].inst,S=R[1];return u(function(){T.value=E,T.getSnapshot=v,y(T)&&S({inst:T})},[f,E,v]),l(function(){return y(T)&&S({inst:T}),f(function(){y(T)&&S({inst:T})})},[f]),g(E),E}function y(f){var v=f.getSnapshot;f=f.value;try{var E=v();return!s(f,E)}catch{return!0}}function m(f,v){return v()}var b=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?m:p;return ju.useSyncExternalStore=t.useSyncExternalStore!==void 0?t.useSyncExternalStore:b,ju}var Gm;function ox(){return Gm||(Gm=1,Ou.exports=sx()),Ou.exports}var ix=ox();const lx=gb.useInsertionEffect,cx=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",vb=cx?j.useLayoutEffect:j.useEffect,dx=lx||vb,Hp=t=>{const r=j.useRef([t,(...s)=>r[0](...s)]).current;return dx(()=>{r[0]=t}),r[1]},Xm=["popstate","pushState","replaceState","hashchange"];let wi=[];const Wm=()=>wi.forEach(t=>t()),ux=t=>(wi.push(t)===1&&Xm.forEach(r=>addEventListener(r,Wm)),()=>{wi=wi.filter(r=>r!==t),wi.length||Xm.forEach(r=>removeEventListener(r,Wm))}),Eb=(t,r)=>ix.useSyncExternalStore(ux,t,r),Km=()=>location.search,px=({ssrSearch:t}={})=>Eb(Km,t!=null?()=>t:Km),Zm=()=>location.pathname,fx=({ssrPath:t}={})=>Eb(Zm,t!=null?()=>t:Zm),hx=(t,{replace:r=!1,state:s=null}={})=>history[r?"replaceState":"pushState"](s,"",t),gx=t=>[fx(t),hx],Qm=Symbol.for("wouter_v3");if(typeof history<"u"&&typeof window[Qm]>"u"){for(const t of["pushState","replaceState"]){const r=history[t];history[t]=function(){const s=r.apply(this,arguments),o=new Event(t);return o.arguments=arguments,dispatchEvent(o),s}}Object.defineProperty(window,Qm,{value:!0})}const wb=(t="")=>t==="/"?"":t,mx=(t,r)=>t[0]==="~"?t.slice(1):wb(r)+t,yx=(t,r)=>(t=Jm(wb(t)),r=Jm(r),!t||(r.toLowerCase()+"/").startsWith(t.toLowerCase()+"/")?r.slice(t.length)||"/":"~"+r),Jm=t=>{try{return t.includes("%")?decodeURI(t):t}catch{return t}},xb={hook:gx,searchHook:px,parser:rx,base:"",ssrPath:void 0,ssrSearch:void 0,ssrContext:void 0,hrefs:t=>t,aroundNav:(t,r,s)=>t(r,s)},Sb=j.createContext(xb),vc=()=>j.useContext(Sb),bx={};j.createContext(bx);const Vp=t=>{const[r,s]=t.hook(t);return[yx(t.base,r),Hp((o,l)=>t.aroundNav(s,mx(o,t.base),l))]},Tb=()=>Vp(vc()),vx=({children:t,...r})=>{const s=vc(),o=r.hook?xb:s;let l=o;if(r.ssrPath){const[y,m=r.ssrSearch??""]=r.ssrPath.split("?");y&&(r.ssrSearch=m,r.ssrPath=y)}r.hrefs=r.hrefs??r.hook?.hrefs,r.searchHook=r.searchHook??r.hook?.searchHook;let u=j.useRef(o),g=u.current,p=g;for(let y in o){const m=y==="base"?o[y]+(r[y]??""):r[y]??o[y];m!==p[y]&&(g===p&&(u.current=p={...p}),p[y]=m),(m!==o[y]||m!==l[y])&&(l=p)}return j.createElement(Sb.Provider,{value:l},t)},Ea=j.forwardRef((t,r)=>{const s=vc(),[o,l]=Vp(s),{to:u="",href:g=u,onClick:p,asChild:y,children:m,className:b,replace:f,state:v,transition:E,...R}=t;return R.onClick=Hp(T=>{T.ctrlKey||T.metaKey||T.altKey||T.shiftKey||T.button!==0||(p?.(T),T.defaultPrevented||(T.preventDefault(),l(g,t)))}),R.href=s.hrefs(g[0]==="~"?g.slice(1):s.base+g,s),b!==void 0&&(R.className=b?.call?b(o===g):b),r&&(R.ref=r),y&&j.isValidElement(m)?j.cloneElement(m,R):j.createElement("a",R,m)}),Ex=t=>{const{to:r,href:s=r}=t,o=vc(),[,l]=Vp(o),u=Hp(()=>l(r||s,t)),{ssrContext:g}=o;return vb(()=>{u()},[]),g&&(g.redirectTo=r),null},Ab=`To use an existing Clerk app, run:
npx clerk@latest link
npx clerk@latest env pull

For production keys, run:
npx clerk@latest env pull --instance prod`,Db="Or copy keys from https://dashboard.clerk.com/~/api-keys into your .env file.",ey=`To create a new Clerk app, run:
npx clerk@latest init

'npx clerk@latest init' does not need a Clerk account and writes temporary dev keys.

${Ab}

${Db}`,wx=`${Ab}

${Db}`,xx=Object.freeze({InvalidProxyUrlErrorMessage:"The proxyUrl passed to Clerk is invalid. The expected value for proxyUrl is an absolute URL or a relative path with a leading '/'. (key={{url}})",InvalidPublishableKeyErrorMessage:`The publishableKey passed to Clerk is invalid (key={{key}}, expected format: pk_test_... or pk_live_...).

${ey}`,MissingPublishableKeyErrorMessage:`Clerk keys are missing from your environment.

${ey}`,MissingSecretKeyErrorMessage:`Missing secretKey.

${wx}`,MissingClerkProvider:"{{source}} can only be used within the <ClerkProvider /> component. Learn more: https://clerk.com/docs/components/clerk-provider"});function Nb({packageName:t,customMessages:r}){let s=t;function o(u,g){if(!g)return`${s}: ${u}`;let p=u;const y=u.matchAll(/{{([a-zA-Z0-9-_]+)}}/g);for(const m of y){const b=(g[m[1]]||"").toString();p=p.replace(`{{${m[1]}}}`,b)}return`${s}: ${p}`}const l={...xx,...r};return{setPackageName({packageName:u}){return typeof u=="string"&&(s=u),this},setMessages({customMessages:u}){return Object.assign(l,u||{}),this},throwInvalidPublishableKeyError(u){throw new Error(o(l.InvalidPublishableKeyErrorMessage,u))},throwInvalidProxyUrl(u){throw new Error(o(l.InvalidProxyUrlErrorMessage,u))},throwMissingPublishableKeyError(){throw new Error(o(l.MissingPublishableKeyErrorMessage))},throwMissingSecretKeyError(){throw new Error(o(l.MissingSecretKeyErrorMessage))},throwMissingClerkProviderError(u){throw new Error(o(l.MissingClerkProvider,u))},throw(u){throw new Error(o(u))}}}const Sx=()=>{try{return!1}catch{}return!1},Tx=()=>{try{return!1}catch{}return!1},Ax=()=>{try{return!0}catch{}return!1};var ty=Object.prototype.hasOwnProperty;function ay(t,r,s){for(s of t.keys())if(Ti(s,r))return s}function Ti(t,r){var s,o,l;if(t===r)return!0;if(t&&r&&(s=t.constructor)===r.constructor){if(s===Date)return t.getTime()===r.getTime();if(s===RegExp)return t.toString()===r.toString();if(s===Array){if((o=t.length)===r.length)for(;o--&&Ti(t[o],r[o]););return o===-1}if(s===Set){if(t.size!==r.size)return!1;for(o of t)if(l=o,l&&typeof l=="object"&&(l=ay(r,l),!l)||!r.has(l))return!1;return!0}if(s===Map){if(t.size!==r.size)return!1;for(o of t)if(l=o[0],l&&typeof l=="object"&&(l=ay(r,l),!l)||!Ti(o[1],r.get(l)))return!1;return!0}if(s===ArrayBuffer)t=new Uint8Array(t),r=new Uint8Array(r);else if(s===DataView){if((o=t.byteLength)===r.byteLength)for(;o--&&t.getInt8(o)===r.getInt8(o););return o===-1}if(ArrayBuffer.isView(t)){if((o=t.byteLength)===r.byteLength)for(;o--&&t[o]===r[o];);return o===-1}if(!s||typeof t=="object"){o=0;for(s in t)if(ty.call(t,s)&&++o&&!ty.call(r,s)||!(s in r)||!Ti(t[s],r[s]))return!1;return Object.keys(r).length===o}}return t!==t&&r!==r}function Dx(t,r){if(!t)throw typeof r=="string"?new Error(r):new Error(`${r.displayName} not found`)}const ho=(t,r)=>{const{assertCtxFn:s=Dx}={},o=se.createContext(void 0);return o.displayName=t,[o,()=>{const g=se.useContext(o);return s(g,`${t} not found`),g.value},()=>{const g=se.useContext(o);return g?g.value:{}}]},[Nx,Cx]=ho("ClerkInstanceContext");ho("InitialStateContext");se.createContext({});ho("CheckoutContext");function Rx(t){if(!se.useContext(Nx)){if(typeof t=="function"){t();return}throw new Error(`${t} can only be used within the <ClerkProvider /> component.

Possible fixes:
1. Ensure that the <ClerkProvider /> is correctly wrapping your application where this component is used.
2. Check for multiple versions of the \`@clerk/shared\` package in your project. Use a tool like \`npm ls @clerk/shared\` to identify multiple versions, and update your dependencies to only rely on one.

Learn more: https://clerk.com/docs/components/clerk-provider`.trim())}}function _x(t){const r=function(){};let s;return s=new Proxy(r,{get(o,l){if(l!=="then")return l==="toString"?()=>`[${t}]`:l===Symbol.toPrimitive?()=>0:s},apply(){return s},construct(){return s},has(){return!1},set(){return!1}}),s}_x("ClerkMockQueryClient");typeof window<"u"?se.useLayoutEffect:se.useEffect;const ny=Ti,Ix=t=>{const r=j.useRef(t);return j.useEffect(()=>{r.current=t},[t]),r.current},tn=(t,r,s)=>{const o=!!s,l=j.useRef(s);j.useEffect(()=>{l.current=s},[s]),j.useEffect(()=>{if(!o||!t)return()=>{};const u=(...g)=>{l.current&&l.current(...g)};return t.on(r,u),()=>{t.off(r,u)}},[o,r,t,l])},Cb=se.createContext(null);Cb.displayName="ElementsContext";const Lx=(t,r)=>{if(!t)throw new Error(`Could not find Elements context; You need to wrap the part of your app that ${r} in an <Elements> provider.`);return t},cc=t=>t!==null&&typeof t=="object",Px=(t,r,s)=>cc(t)?Object.keys(t).reduce((o,l)=>{const u=!cc(r)||!Rb(t[l],r[l]);return s.includes(l)?(u&&console.warn(`Unsupported prop change: options.${l} is not a mutable property.`),o):u?{...o||{},[l]:t[l]}:o},null):null,ry="[object Object]",Rb=(t,r)=>{if(!cc(t)||!cc(r))return t===r;const s=Array.isArray(t);if(s!==Array.isArray(r))return!1;const o=Object.prototype.toString.call(t)===ry;if(o!==(Object.prototype.toString.call(r)===ry))return!1;if(!o&&!s)return t===r;const l=Object.keys(t),u=Object.keys(r);if(l.length!==u.length)return!1;const g={};for(let f=0;f<l.length;f+=1)g[l[f]]=!0;for(let f=0;f<u.length;f+=1)g[u[f]]=!0;const p=Object.keys(g);if(p.length!==l.length)return!1;const y=t,m=r,b=f=>Rb(y[f],m[f]);return p.every(b)},sy=t=>Lx(se.useContext(Cb),t),kx=t=>t.charAt(0).toUpperCase()+t.slice(1),Ox=(t,r)=>{const s=`${kx(t)}Element`,u=r?g=>{sy(`mounts <${s}>`);const{id:p,className:y}=g;return se.createElement("div",{id:p,className:y})}:({id:g,className:p,fallback:y,options:m={},onBlur:b,onFocus:f,onReady:v,onChange:E,onEscape:R,onClick:T,onLoadError:S,onLoaderStart:A,onNetworksChange:I,onConfirm:L,onCancel:N,onShippingAddressChange:x,onShippingRateChange:q})=>{const C=sy(`mounts <${s}>`),P="elements"in C?C.elements:null,[z,Y]=se.useState(null),ee=se.useRef(null),J=se.useRef(null),[be,de]=j.useState(!1);tn(z,"blur",b),tn(z,"focus",f),tn(z,"escape",R),tn(z,"click",T),tn(z,"loaderror",S),tn(z,"loaderstart",A),tn(z,"networkschange",I),tn(z,"confirm",L),tn(z,"cancel",N),tn(z,"shippingaddresschange",x),tn(z,"shippingratechange",q),tn(z,"change",E);let ne;v&&(ne=()=>{de(!0),v(z)}),tn(z,"ready",ne),se.useLayoutEffect(()=>{if(ee.current===null&&J.current!==null&&P){let Z=null;P&&(Z=P.create(t,m)),ee.current=Z,Y(Z),Z&&Z.mount(J.current)}},[P,m]);const $=Ix(m);return se.useEffect(()=>{if(!ee.current)return;const Z=Px(m,$,["paymentRequest"]);Z&&"update"in ee.current&&ee.current.update(Z)},[m,$]),se.useLayoutEffect(()=>()=>{if(ee.current&&typeof ee.current.destroy=="function")try{ee.current.destroy(),ee.current=null}catch{}},[]),se.createElement(se.Fragment,null,!be&&y,se.createElement("div",{id:g,style:{height:be?"unset":"0px",visibility:be?"visible":"hidden"},className:p,ref:J}))};return u.displayName=s,u.__elementType=t,u};Ox("payment",typeof window>"u");ho("PaymentElementContext");ho("StripeUtilsContext");const[TD,,jx]=ho("PortalProvider"),qx=()=>{const t=jx();return t&&"getContainer"in t&&t.getContainer?t.getContainer:()=>null},Gp=Nb({packageName:"@clerk/react"});function Mx(t){Gp.setMessages(t).setPackageName(t)}const $x=Cx,Fx=t=>{Rx(()=>{Gp.throwMissingClerkProviderError({source:t})})};var Ec=hb();const Ux=ji(Ec),Bx=yc({__proto__:null,default:Ux},[Ec]),ka=t=>{Sx()&&console.error(`Clerk: ${t}`)},oy=(t,...r)=>{const s={...t};for(const o of r)delete s[o];return s},zx=t=>`You've passed multiple children components to <${t}/>. You can only pass a single child component or text.`,Yx="<UserProfile.Page /> component needs to be a direct child of `<UserProfile />` or `<UserButton />`.",Hx="<UserProfile.Link /> component needs to be a direct child of `<UserProfile />` or `<UserButton />`.",Vx="<OrganizationProfile.Page /> component needs to be a direct child of `<OrganizationProfile />` or `<OrganizationSwitcher />`.",Gx="<OrganizationProfile.Link /> component needs to be a direct child of `<OrganizationProfile />` or `<OrganizationSwitcher />`.",Xx=t=>`<${t} /> can only accept <${t}.Page /> and <${t}.Link /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component.`,Wx=t=>`Missing props. <${t}.Page /> component requires the following props: url, label, labelIcon, alongside with children to be rendered inside the page.`,Kx=t=>`Missing props. <${t}.Link /> component requires the following props: url, label and labelIcon.`,Zx="<UserButton /> can only accept <UserButton.UserProfilePage />, <UserButton.UserProfileLink /> and <UserButton.MenuItems /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component.",Qx="<UserButton.MenuItems /> component can only accept <UserButton.Action /> and <UserButton.Link /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component.",Jx="<UserButton.MenuItems /> component needs to be a direct child of `<UserButton />`.",e1="<UserButton.Action /> component needs to be a direct child of `<UserButton.MenuItems />`.",t1="<UserButton.Link /> component needs to be a direct child of `<UserButton.MenuItems />`.",a1="Missing props. <UserButton.Link /> component requires the following props: href, label and labelIcon.",n1="Missing props. <UserButton.Action /> component requires the following props: label.",qi=t=>r=>{try{return se.Children.only(t)}catch{const s=se.Children.toArray(t);return s.length===1&&se.isValidElement(s[0])?s[0]:Gp.throw(zx(r))}},Mi=(t,r)=>(t||(t=r),typeof t=="string"&&(t=se.createElement("button",null,t)),t),$i=t=>(...r)=>{if(t&&typeof t=="function")return t(...r)},Ai=t=>{const[r,s]=j.useState(new Map),o=j.useRef(r),l=j.useRef(new Map),u=j.useRef(new Map);o.current=r,l.current=new Map(t.map(p=>[p.id,p.component]));const g=new Set(t.map(p=>p.id));return u.current.forEach((p,y)=>{g.has(y)||u.current.delete(y)}),t.map(p=>{const y=p.id,m=u.current.get(y);if(m)return m;const b=()=>{const v=o.current.get(y),E=l.current.get(y);return v?Ec.createPortal(E,v):null},f={id:p.id,mount:v=>s(E=>new Map(E).set(y,v)),unmount:()=>s(v=>{const E=new Map(v);return E.set(y,null),E}),portal:b};return u.current.set(y,f),f})},La=(t,r)=>!!t&&se.isValidElement(t)&&t?.type===r,_b=(t,r)=>Pb({children:t,reorderItemsLabels:["account","security","billing","apiKeys"],LinkComponent:Ui,PageComponent:Fi,MenuItemsComponent:xc,componentName:"UserProfile"},r),Ib=(t,r)=>Pb({children:t,reorderItemsLabels:["general","members","billing","apiKeys"],LinkComponent:Tc,PageComponent:Sc,componentName:"OrganizationProfile"},r),Lb=t=>{const r=[],s=[Tc,Sc,xc,Fi,Ui];return se.Children.forEach(t,o=>{s.some(l=>La(o,l))||r.push(o)}),r},Pb=(t,r)=>{const{children:s,LinkComponent:o,PageComponent:l,MenuItemsComponent:u,reorderItemsLabels:g,componentName:p}=t,{allowForAnyChildren:y=!1}=r||{},m=[],b=new Map;se.Children.forEach(s,L=>{if(!La(L,l)&&!La(L,o)&&!La(L,u)){L&&!y&&ka(Xx(p));return}const{props:N}=L,{children:x,label:q,url:C,labelIcon:P}=N,z=L.key;if(La(L,l))if(ly(N,g))m.push({label:q});else if(qu(N))m.push({label:q,labelIcon:P,children:x,url:C,portalId:iy("page",N,z,b)});else{ka(Wx(p));return}if(La(L,o))if(Mu(N))m.push({label:q,labelIcon:P,url:C,portalId:iy("link",N,z,b)});else{ka(Kx(p));return}});const f=[],v=[],E=[];m.forEach((L,N)=>{if(qu(L)){f.push({component:L.children,id:L.portalId||N}),v.push({component:L.labelIcon,id:L.portalId||N});return}Mu(L)&&E.push({component:L.labelIcon,id:L.portalId||N})});const R=Ai(f),T=Ai(v),S=Ai(E),A=[],I=[];return m.forEach((L,N)=>{if(ly(L,g)){A.push({label:L.label});return}if(qu(L)){const{portal:x,mount:q,unmount:C}=R.find(ee=>ee.id===(L.portalId||N)),{portal:P,mount:z,unmount:Y}=T.find(ee=>ee.id===(L.portalId||N));A.push({label:L.label,url:L.url,mount:q,unmount:C,mountIcon:z,unmountIcon:Y}),I.push({key:`content:${L.portalId||N}`,portal:x}),I.push({key:`label:${L.portalId||N}`,portal:P});return}if(Mu(L)){const{portal:x,mount:q,unmount:C}=S.find(P=>P.id===(L.portalId||N));A.push({label:L.label,url:L.url,mountIcon:q,unmountIcon:C}),I.push({key:`label:${L.portalId||N}`,portal:x});return}}),{customPages:A,customPagesPortals:I}},iy=(t,r,s,o)=>{if(s!=null)return`${t}:key:${s}`;const l=`${t}:${r.label}:${r.url}`,u=o.get(l)??0;return o.set(l,u+1),`${l}:${u}`},ly=(t,r)=>{const{children:s,label:o,url:l,labelIcon:u}=t;return!s&&!l&&!u&&r.some(g=>g===o)},qu=t=>{const{children:r,label:s,url:o,labelIcon:l}=t;return!!r&&!!o&&!!l&&!!s},Mu=t=>{const{children:r,label:s,url:o,labelIcon:l}=t;return!r&&!!o&&!!l&&!!s},r1=(t,r)=>s1({children:t,reorderItemsLabels:["manageAccount","signOut"],MenuItemsComponent:xc,MenuActionComponent:Ob,MenuLinkComponent:jb,UserProfileLinkComponent:Ui,UserProfilePageComponent:Fi,allowForAnyChildren:r?.allowForAnyChildren??!1}),s1=({children:t,MenuItemsComponent:r,MenuActionComponent:s,MenuLinkComponent:o,UserProfileLinkComponent:l,UserProfilePageComponent:u,reorderItemsLabels:g,allowForAnyChildren:p=!1})=>{const y=[],m=[],b=[],f=new Map;se.Children.forEach(t,S=>{if(!La(S,r)&&!La(S,l)&&!La(S,u)){S&&!p&&ka(Zx);return}if(La(S,l)||La(S,u))return;const{props:A}=S;se.Children.forEach(A.children,I=>{if(!La(I,s)&&!La(I,o)){I&&ka(Qx);return}const{props:L}=I,N=I.key,{label:x,labelIcon:q,href:C,onClick:P,open:z}=L;if(La(I,s))if(cy(L,g))y.push({label:x});else if(Fu(L)){const Y={label:x,labelIcon:q};if(P!==void 0)y.push({...Y,onClick:P,portalId:$u("action",L,N,f)});else if(z!==void 0)y.push({...Y,open:z.startsWith("/")?z:`/${z}`,portalId:$u("action",L,N,f)});else{ka("Custom menu item must have either onClick or open property");return}}else{ka(n1);return}if(La(I,o))if(Uu(L))y.push({label:x,labelIcon:q,href:C,portalId:$u("link",L,N,f)});else{ka(a1);return}})});const v=[],E=[];y.forEach((S,A)=>{Fu(S)&&v.push({component:S.labelIcon,id:S.portalId||A}),Uu(S)&&E.push({component:S.labelIcon,id:S.portalId||A})});const R=Ai(v),T=Ai(E);return y.forEach((S,A)=>{if(cy(S,g)&&m.push({label:S.label}),Fu(S)){const{portal:I,mount:L,unmount:N}=R.find(q=>q.id===(S.portalId||A)),x={label:S.label,mountIcon:L,unmountIcon:N};"onClick"in S?x.onClick=S.onClick:"open"in S&&(x.open=S.open),m.push(x),b.push({key:`icon:${S.portalId||A}`,portal:I})}if(Uu(S)){const{portal:I,mount:L,unmount:N}=T.find(x=>x.id===(S.portalId||A));m.push({label:S.label,href:S.href,mountIcon:L,unmountIcon:N}),b.push({key:`icon:${S.portalId||A}`,portal:I})}}),{customMenuItems:m,customMenuItemsPortals:b}},$u=(t,r,s,o)=>{if(s!=null)return`${t}:key:${s}`;const l=r.href||r.open||"",u=`${t}:${r.label}:${l}`,g=o.get(u)??0;return o.set(u,g+1),`${u}:${g}`},cy=(t,r)=>{const{children:s,label:o,onClick:l,labelIcon:u}=t;return!s&&!l&&!u&&r.some(g=>g===o)},Fu=t=>{const{label:r,labelIcon:s,onClick:o,open:l}=t;return!!s&&!!r&&(typeof o=="function"||typeof l=="string")},Uu=t=>{const{label:r,href:s,labelIcon:o}=t;return!!s&&!!o&&!!r},o1=t=>{const r=t?.isReady;return s=>new Promise((o,l)=>{const{root:u=document?.body,selector:g,timeout:p=0}=s;if(!u){l(new Error("No root element provided"));return}let y=u;if(g&&(y=u?.querySelector(g)),r(y,g)){o();return}const m=new MutationObserver(b=>{for(const f of b)if(!y&&g&&(y=u?.querySelector(g)),(t.childList&&f.type==="childList"||t.attributes&&f.type==="attributes")&&r(y,g)){m.disconnect(),o();return}});m.observe(u,t),p>0&&setTimeout(()=>{m.disconnect(),l(new Error(`Timeout waiting for ${g}`))},p)})},i1=o1({childList:!0,subtree:!0,isReady:(t,r)=>!!t?.childElementCount&&t?.matches?.(r)&&t.childElementCount>0});function da(t,r){const s=j.useRef(),[o,l]=j.useState("rendering");return j.useEffect(()=>{if(!t)throw new Error("Clerk: no component name provided, unable to detect mount.");if(typeof window<"u"&&!s.current){const u=`[data-clerk-component="${t}"]`,g=r?.selector;s.current=i1({selector:g?u+g:u}).then(()=>{l("rendered")}).catch(()=>{l("error")})}},[t,r?.selector]),o}const Kl=t=>"mount"in t,dy=t=>"open"in t,uy=t=>t?.map(({mountIcon:r,unmountIcon:s,...o})=>o);var Kt=class extends se.PureComponent{constructor(...t){super(...t),this.rootRef=se.createRef()}componentDidUpdate(t){if(!Kl(t)||!Kl(this.props))return;const r=oy(t.props||{},"customPages","customMenuItems","children"),s=oy(this.props.props||{},"customPages","customMenuItems","children"),o=t.props?.customPages?.length!==this.props.props?.customPages?.length,l=t.props?.customMenuItems?.length!==this.props.props?.customMenuItems?.length,u=uy(t.props?.customMenuItems),g=uy(this.props.props?.customMenuItems);(!ny(r,s)||!ny(u,g)||o||l)&&this.rootRef.current&&this.props.updateProps({node:this.rootRef.current,props:this.props.props})}componentDidMount(){this.rootRef.current&&(Kl(this.props)&&this.props.mount(this.rootRef.current,this.props.props),dy(this.props)&&this.props.open(this.props.props))}componentWillUnmount(){this.rootRef.current&&(Kl(this.props)&&this.props.unmount(this.rootRef.current),dy(this.props)&&this.props.close())}render(){const{hideRootHtmlElement:t=!1}=this.props,r={ref:this.rootRef,...this.props.rootProps,...this.props.component&&{"data-clerk-component":this.props.component}};return se.createElement(se.Fragment,null,!t&&se.createElement("div",r),this.props.children)}};const it=(t,r)=>{const s=(typeof r=="string"?r:r?.component)||t.displayName||t.name||"Component";t.displayName=s;const o=typeof r=="string"?void 0:r,l=u=>{Fx(s||"withClerk");const g=$x(),p=qx();return!g.loaded&&!o?.renderWhileLoading?null:se.createElement(t,{getContainer:p,...u,component:s,clerk:g})};return l.displayName=`withClerk(${s})`,l},wc=t=>se.createElement(se.Fragment,null,t?.customPagesPortals?.map(({key:r,portal:s})=>j.createElement(s,{key:r})),t?.customMenuItemsPortals?.map(({key:r,portal:s})=>j.createElement(s,{key:r})));it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return se.createElement(se.Fragment,null,l&&s,t.loaded&&se.createElement(Kt,{component:r,mount:t.mountSignIn,unmount:t.unmountSignIn,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"SignIn",renderWhileLoading:!0});it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return se.createElement(se.Fragment,null,l&&s,t.loaded&&se.createElement(Kt,{component:r,mount:t.mountSignUp,unmount:t.unmountSignUp,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"SignUp",renderWhileLoading:!0});function Fi({children:t}){return ka(Yx),se.createElement(se.Fragment,null,t)}function Ui({children:t}){return ka(Hx),se.createElement(se.Fragment,null,t)}const l1=it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}},{customPages:g,customPagesPortals:p}=_b(o.children);return se.createElement(se.Fragment,null,l&&s,se.createElement(Kt,{component:r,mount:t.mountUserProfile,unmount:t.unmountUserProfile,updateProps:t.__internal_updateProps,props:{...o,customPages:g},rootProps:u},se.createElement(wc,{customPagesPortals:p})))},{component:"UserProfile",renderWhileLoading:!0});Object.assign(l1,{Page:Fi,Link:Ui});const kb=j.createContext({mount:()=>{},unmount:()=>{},updateProps:()=>{}}),c1=it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}},{customPages:g,customPagesPortals:p}=_b(o.children,{allowForAnyChildren:!!o.__experimental_asProvider}),y={...o.userProfileProps,customPages:g},{customMenuItems:m,customMenuItemsPortals:b}=r1(o.children,{allowForAnyChildren:!!o.__experimental_asProvider}),f=Lb(o.children),v={mount:t.mountUserButton,unmount:t.unmountUserButton,updateProps:t.__internal_updateProps,props:{...o,userProfileProps:y,customMenuItems:m}},E={customPagesPortals:p,customMenuItemsPortals:b};return se.createElement(kb.Provider,{value:v},l&&s,t.loaded&&se.createElement(Kt,{component:r,...v,hideRootHtmlElement:!!o.__experimental_asProvider,rootProps:u},o.__experimental_asProvider?f:null,se.createElement(wc,E)))},{component:"UserButton",renderWhileLoading:!0});function xc({children:t}){return ka(Jx),se.createElement(se.Fragment,null,t)}function Ob({children:t}){return ka(e1),se.createElement(se.Fragment,null,t)}function jb({children:t}){return ka(t1),se.createElement(se.Fragment,null,t)}function d1(t){const r=j.useContext(kb),s={...r,props:{...r.props,...t}};return se.createElement(Kt,s)}Object.assign(c1,{UserProfilePage:Fi,UserProfileLink:Ui,MenuItems:xc,Action:Ob,Link:jb,__experimental_Outlet:d1});function Sc({children:t}){return ka(Vx),se.createElement(se.Fragment,null,t)}function Tc({children:t}){return ka(Gx),se.createElement(se.Fragment,null,t)}const u1=it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}},{customPages:g,customPagesPortals:p}=Ib(o.children);return se.createElement(se.Fragment,null,l&&s,t.loaded&&se.createElement(Kt,{component:r,mount:t.mountOrganizationProfile,unmount:t.unmountOrganizationProfile,updateProps:t.__internal_updateProps,props:{...o,customPages:g},rootProps:u},se.createElement(wc,{customPagesPortals:p})))},{component:"OrganizationProfile",renderWhileLoading:!0});Object.assign(u1,{Page:Sc,Link:Tc});it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return se.createElement(se.Fragment,null,l&&s,t.loaded&&se.createElement(Kt,{component:r,mount:t.mountCreateOrganization,unmount:t.unmountCreateOrganization,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"CreateOrganization",renderWhileLoading:!0});const qb=j.createContext({mount:()=>{},unmount:()=>{},updateProps:()=>{}}),p1=it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}},{customPages:g,customPagesPortals:p}=Ib(o.children,{allowForAnyChildren:!!o.__experimental_asProvider}),y={...o.organizationProfileProps,customPages:g},m=Lb(o.children),b={mount:t.mountOrganizationSwitcher,unmount:t.unmountOrganizationSwitcher,updateProps:t.__internal_updateProps,props:{...o,organizationProfileProps:y},rootProps:u,component:r};return t.__experimental_prefetchOrganizationSwitcher(),se.createElement(qb.Provider,{value:b},se.createElement(se.Fragment,null,l&&s,t.loaded&&se.createElement(Kt,{...b,hideRootHtmlElement:!!o.__experimental_asProvider},o.__experimental_asProvider?m:null,se.createElement(wc,{customPagesPortals:p}))))},{component:"OrganizationSwitcher",renderWhileLoading:!0});function f1(t){const r=j.useContext(qb),s={...r,props:{...r.props,...t}};return se.createElement(Kt,s)}Object.assign(p1,{OrganizationProfilePage:Sc,OrganizationProfileLink:Tc,__experimental_Outlet:f1});it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return se.createElement(se.Fragment,null,l&&s,t.loaded&&se.createElement(Kt,{component:r,mount:t.mountOrganizationList,unmount:t.unmountOrganizationList,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"OrganizationList",renderWhileLoading:!0});it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return se.createElement(se.Fragment,null,l&&s,t.loaded&&se.createElement(Kt,{component:r,open:t.openGoogleOneTap,close:t.closeGoogleOneTap,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"GoogleOneTap",renderWhileLoading:!0});it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return se.createElement(se.Fragment,null,l&&s,t.loaded&&se.createElement(Kt,{component:r,mount:t.mountWaitlist,unmount:t.unmountWaitlist,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"Waitlist",renderWhileLoading:!0});it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r,{selector:'[data-component-status="ready"]'})==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return se.createElement(se.Fragment,null,l&&s,t.loaded&&se.createElement(Kt,{component:r,mount:t.mountPricingTable,unmount:t.unmountPricingTable,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"PricingTable",renderWhileLoading:!0});it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return se.createElement(se.Fragment,null,l&&s,t.loaded&&se.createElement(Kt,{component:r,mount:t.mountAPIKeys,unmount:t.unmountAPIKeys,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"ApiKeys",renderWhileLoading:!0});it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return se.createElement(se.Fragment,null,l&&s,t.loaded&&se.createElement(Kt,{component:r,mount:t.__internal_mountOAuthConsent,unmount:t.__internal_unmountOAuthConsent,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"OAuthConsent",renderWhileLoading:!0});it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return se.createElement(se.Fragment,null,l&&s,t.loaded&&se.createElement(Kt,{component:r,mount:t.__internal_mountOAuthDeviceVerification,unmount:t.__internal_unmountOAuthDeviceVerification,updateProps:g=>{t.__internal_updateProps(g)},props:o,rootProps:u}))},{component:"OAuthDeviceVerification",renderWhileLoading:!0});it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return se.createElement(se.Fragment,null,l&&s,t.loaded&&se.createElement(Kt,{component:r,mount:t.mountUserAvatar,unmount:t.unmountUserAvatar,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"UserAvatar",renderWhileLoading:!0});it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return se.createElement(se.Fragment,null,l&&s,t.loaded&&se.createElement(Kt,{component:r,mount:t.mountTaskChooseOrganization,unmount:t.unmountTaskChooseOrganization,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"TaskChooseOrganization",renderWhileLoading:!0});it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return se.createElement(se.Fragment,null,l&&s,t.loaded&&se.createElement(Kt,{component:r,mount:t.mountTaskResetPassword,unmount:t.unmountTaskResetPassword,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"TaskResetPassword",renderWhileLoading:!0});it(({clerk:t,component:r,fallback:s,...o})=>{const l=da(r)==="rendering"||!t.loaded,u={...l&&s&&{style:{display:"none"}}};return se.createElement(se.Fragment,null,l&&s,t.loaded&&se.createElement(Kt,{component:r,mount:t.mountTaskSetupMFA,unmount:t.unmountTaskSetupMFA,updateProps:t.__internal_updateProps,props:o,rootProps:u}))},{component:"TaskSetupMFA",renderWhileLoading:!0});const h1=Nb({packageName:"@clerk/shared"});function g1(t){h1.setPackageName({packageName:t})}const py=new Set,Ac=(t,r,s)=>{const o=Tx()||Ax(),l=t;py.has(l)||o||(py.add(l),console.warn(`Clerk - DEPRECATION WARNING: "${t}" is deprecated and will be removed in the next major release.
${r}`))};function m1(t){const r=t.match(/^(\d+)\.(\d+)\.(\d+)/);if(!r)return null;const[,s,o,l]=r;return{major:parseInt(s,10),minor:parseInt(o,10),patch:parseInt(l,10)}}function y1(t,r){const{major:s,minor:o,patch:l}=t;return r.some(([u,g,p,y])=>s!==u?!1:p===-1?o>g||o===g&&l>=y:o===p&&l>=y)}function b1(t,r){const s=m1(t);return s?y1(s,r):!1}it(({clerk:t,...r})=>{const{client:s,session:o}=t,l=(s.signedInSessions?.length??0)>0;return se.useEffect(()=>{o===null&&l?t.redirectToAfterSignOut():t.redirectToSignIn(r)},[]),null},"RedirectToSignIn");it(({clerk:t,...r})=>(se.useEffect(()=>{t.redirectToSignUp(r)},[]),null),"RedirectToSignUp");it(({clerk:t,...r})=>(se.useEffect(()=>{t.redirectToTasks(r)},[]),null),"RedirectToTasks");it(({clerk:t})=>(se.useEffect(()=>{Ac("RedirectToUserProfile","Use the `redirectToUserProfile()` method instead."),t.redirectToUserProfile()},[]),null),"RedirectToUserProfile");it(({clerk:t})=>(se.useEffect(()=>{Ac("RedirectToOrganizationProfile","Use the `redirectToOrganizationProfile()` method instead."),t.redirectToOrganizationProfile()},[]),null),"RedirectToOrganizationProfile");it(({clerk:t})=>(se.useEffect(()=>{Ac("RedirectToCreateOrganization","Use the `redirectToCreateOrganization()` method instead."),t.redirectToCreateOrganization()},[]),null),"RedirectToCreateOrganization");it(({clerk:t,...r})=>(se.useEffect(()=>{t.handleRedirectCallback(r)},[]),null),"AuthenticateWithRedirectCallback");typeof globalThis.__BUILD_DISABLE_RHC__>"u"&&(globalThis.__BUILD_DISABLE_RHC__=!1);function v1(){try{return b1(se.version,[[18,0,-1,0],[19,0,0,3],[19,1,1,4],[19,2,2,3],[19,3,3,0]])}catch{return!1}}v1();typeof window<"u"&&!window.global&&(window.global=typeof global>"u"?window:global);if(globalThis.__clerkSharedModules){const t=globalThis.__clerkSharedModules.react?.version;t&&t!==j.version&&console.warn(`[@clerk/ui/register] React version mismatch detected. Already registered: ${t}, current import: ${j.version}. This may cause issues with the shared @clerk/ui variant.`)}else globalThis.__clerkSharedModules={react:gb,"react-dom":Bx,"react-dom/client":ew,"react/jsx-runtime":V0};it(({clerk:t,children:r,...s})=>{const{appearance:o,getContainer:l,component:u,...g}=s;r=Mi(r,"Invite members");const p=qi(r)("InviteMembersButton"),y=()=>t.openInviteMembers({appearance:o,getContainer:l}),b={...g,onClick:async f=>(p&&typeof p=="object"&&"props"in p&&await $i(p.props.onClick)(f),y())};return se.cloneElement(p,b)},{component:"InviteMembersButton",renderWhileLoading:!0});it(({clerk:t,children:r,...s})=>{const{appearance:o,getContainer:l,component:u,signUpFallbackRedirectUrl:g,forceRedirectUrl:p,fallbackRedirectUrl:y,signUpForceRedirectUrl:m,mode:b,initialValues:f,withSignUp:v,oauthFlow:E,...R}=s;r=Mi(r,"Sign in");const T=qi(r)("SignInButton"),S=()=>{const L={forceRedirectUrl:p,fallbackRedirectUrl:y,signUpFallbackRedirectUrl:g,signUpForceRedirectUrl:m,initialValues:f,withSignUp:v,oauthFlow:E};return b==="modal"?t.openSignIn({...L,appearance:o,getContainer:l}):t.redirectToSignIn({...L,signInFallbackRedirectUrl:y,signInForceRedirectUrl:p})},I={...R,onClick:async L=>(T&&typeof T=="object"&&"props"in T&&await $i(T.props.onClick)(L),S())};return se.cloneElement(T,I)},{component:"SignInButton",renderWhileLoading:!0});it(({clerk:t,children:r,...s})=>{const{redirectUrl:o,getContainer:l,component:u,...g}=s;r=Mi(r,"Sign in with Metamask");const p=qi(r)("SignInWithMetamaskButton"),y=async()=>{async function f(){await t.authenticateWithMetamask({redirectUrl:o||void 0})}f()},b={...g,onClick:async f=>(await $i(p.props.onClick)(f),y())};return se.cloneElement(p,b)},{component:"SignInWithMetamask",renderWhileLoading:!0});it(({clerk:t,children:r,...s})=>{const{redirectUrl:o="/",sessionId:l,signOutOptions:u,getContainer:g,component:p,...y}=s;u&&Ac("SignOutButton `signOutOptions`","Use the `redirectUrl` and `sessionId` props directly instead."),r=Mi(r,"Sign out");const m=qi(r)("SignOutButton"),b=()=>t.signOut({redirectUrl:o,...l!==void 0&&{sessionId:l},...u}),v={...y,onClick:async E=>(await $i(m.props.onClick)(E),b())};return se.cloneElement(m,v)},{component:"SignOutButton",renderWhileLoading:!0});it(({clerk:t,children:r,...s})=>{const{appearance:o,unsafeMetadata:l,getContainer:u,component:g,fallbackRedirectUrl:p,forceRedirectUrl:y,signInFallbackRedirectUrl:m,signInForceRedirectUrl:b,mode:f,initialValues:v,oauthFlow:E,...R}=s;r=Mi(r,"Sign up");const T=qi(r)("SignUpButton"),S=()=>{const L={fallbackRedirectUrl:p,forceRedirectUrl:y,signInFallbackRedirectUrl:m,signInForceRedirectUrl:b,initialValues:v,oauthFlow:E};return f==="modal"?t.openSignUp({...L,appearance:o,unsafeMetadata:l,getContainer:u}):t.redirectToSignUp({...L,signUpFallbackRedirectUrl:p,signUpForceRedirectUrl:y})},I={...R,onClick:async L=>(T&&typeof T=="object"&&"props"in T&&await $i(T.props.onClick)(L),S())};return se.cloneElement(T,I)},{component:"SignUpButton",renderWhileLoading:!0});Mx({packageName:"@clerk/react"});g1("@clerk/react");var Bu={exports:{}};const go=t=>({...t,__type:"prebuilt_appearance"}),E1=Object.freeze(Object.defineProperty({__proto__:null,experimental_createTheme:go},Symbol.toStringTag,{value:"Module"})),w1=fb(E1),Mb=go({name:"dark",variables:{colorBackground:"#212126",colorNeutral:"white",colorPrimary:"#ffffff",colorPrimaryForeground:"black",colorForeground:"white",colorInputForeground:"white",colorInput:"#26262B"},elements:{providerIcon__apple:{filter:"invert(1)"},providerIcon__github:{filter:"invert(1)"},providerIcon__okx_wallet:{filter:"invert(1)"},providerIcon__vercel:{filter:"invert(1)"},activeDeviceIcon:{"--cl-chassis-bottom":"#d2d2d2","--cl-chassis-back":"#e6e6e6","--cl-chassis-screen":"#e6e6e6","--cl-screen":"#111111"}}}),x1=go({name:"shadesOfPurple",baseTheme:Mb,variables:{colorBackground:"#3f3c77",colorPrimary:"#f8d80d",colorPrimaryForeground:"#38375f",colorInputForeground:"#a1fdfe",colorShimmer:"rgba(161,253,254,0.36)"}}),jr={boxShadow:"3px 3px 0px #000",border:"2px solid #000","&:focus":{boxShadow:"4px 4px 0px #000",border:"2px solid #000",transform:"scale(1.01)"},"&:active":{boxShadow:"2px 2px 0px #000",transform:"translate(1px)"}},ps={boxShadow:"3px 3px 0px #000",border:"2px solid #000"},S1=go({name:"neobrutalism",simpleStyles:!0,variables:{colorPrimary:"#DF1B1B",colorShimmer:"rgba(255,255,255,0.64)",fontWeight:{normal:500,medium:600,bold:700}},elements:{cardBox:{boxShadow:"7px 7px 0px #000",border:"3px solid #000"},card:{borderRadius:"0"},headerSubtitle:{color:"#212126"},alternativeMethodsBlockButton:jr,socialButtonsIconButton:{...jr},selectButton:{...jr,...ps,transition:"all 0.2s ease-in-out","&:focus":{boxShadow:"4px 4px 0px #000",border:"2px solid #000",transform:"scale(1.01)"}},socialButtonsBlockButton:{...jr,color:"#212126"},profileSectionPrimaryButton:jr,profileSectionItem:{color:"#212126"},avatarImageActionsUpload:jr,menuButton:ps,menuList:ps,formButtonPrimary:jr,navbarButton:jr,formFieldAction:{fontWeight:"700"},formFieldInput:{...ps,transition:"all 0.2s ease-in-out","&:focus":{boxShadow:"4px 4px 0px #000",border:"2px solid #000",transform:"scale(1.01)"},"&:hover":{...ps,transform:"scale(1.01)"}},table:ps,tableHead:{color:"#212126"},dividerLine:{background:"#000"},dividerText:{fontWeight:"700",color:"#212126"},footer:{background:"#fff","& div":{color:"#212126"}},footerActionText:{color:"#212126"},footerActionLink:{fontWeight:"700",borderBottom:"3px solid","&:focus":{boxShadow:"none"}},actionCard:{...ps},badge:{border:"1px solid #000",background:"#fff",color:"#212126"}}}),T1=go({name:"shadcn",cssLayerName:"components",variables:{colorBackground:"var(--card)",colorDanger:"var(--destructive)",colorForeground:"var(--card-foreground)",colorInput:"var(--input)",colorInputForeground:"var(--card-foreground)",colorModalBackdrop:"var(--color-black)",colorMuted:"var(--muted)",colorMutedForeground:"var(--muted-foreground)",colorNeutral:"var(--foreground)",colorPrimary:"var(--primary)",colorPrimaryForeground:"var(--primary-foreground)",colorRing:"var(--ring)",fontWeight:{normal:"var(--font-weight-normal)",medium:"var(--font-weight-medium)",semibold:"var(--font-weight-semibold)",bold:"var(--font-weight-semibold)"}},elements:{input:"bg-transparent dark:bg-input/30",cardBox:"shadow-sm border",popoverBox:"shadow-sm border",button:{'&[data-variant="solid"]::after':{display:"none"}},providerIcon__apple:"dark:invert",providerIcon__github:"dark:invert",providerIcon__okx_wallet:"dark:invert",providerIcon__vercel:"dark:invert"}}),A1=go({name:"simple",simpleStyles:!0}),D1=Object.freeze(Object.defineProperty({__proto__:null,dark:Mb,experimental__simple:A1,neobrutalism:S1,shadcn:T1,shadesOfPurple:x1},Symbol.toStringTag,{value:"Module"})),N1=fb(D1);var fy;function C1(){return fy||(fy=1,(function(t){var r=Object.defineProperty,s=Object.getOwnPropertyDescriptor,o=Object.getOwnPropertyNames,l=Object.prototype.hasOwnProperty,u=(m,b,f,v)=>{if(b&&typeof b=="object"||typeof b=="function")for(let E of o(b))!l.call(m,E)&&E!==f&&r(m,E,{get:()=>b[E],enumerable:!(v=s(b,E))||v.enumerable});return m},g=(m,b,f)=>(u(m,b,"default"),f&&u(f,b,"default")),p=m=>u(r({},"__esModule",{value:!0}),m),y={};t.exports=p(y),g(y,w1,t.exports),g(y,N1,t.exports)})(Bu)),Bu.exports}C1();function hy(t){if(t instanceof Error)return t;if(typeof t=="string")return new Error(t);try{return new Error(JSON.stringify(t))}catch{return new Error(String(t))}}function R1({error:t,resetError:r}){return c.jsx("div",{className:"min-h-screen w-full flex items-center justify-center bg-gray-50 p-6",children:c.jsxs("div",{className:"max-w-lg w-full text-center",children:[c.jsx("h1",{className:"text-xl font-semibold text-gray-900",children:"Something went wrong"}),c.jsx("p",{className:"mt-2 text-sm text-gray-600",children:"This part of the app hit an error. The rest of the app is still running."}),null,c.jsx("button",{type:"button",onClick:r,className:"mt-4 rounded bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-700",children:"Try again"})]})})}class _1 extends j.Component{state={error:null};static getDerivedStateFromError(r){return{error:hy(r)}}componentDidCatch(r,s){console.error("ErrorBoundary caught an error:",hy(r),s.componentStack)}componentDidUpdate(r){this.state.error!==null&&r.resetKey!==this.props.resetKey&&this.resetError()}resetError=()=>{this.setState({error:null})};render(){const{error:r}=this.state;if(r===null)return this.props.children;const s=this.props.FallbackComponent??R1;return c.jsx(s,{error:r,resetError:this.resetError})}}function I1({showLocalChip:t=!0}){const[r,s]=j.useState(""),[,o]=Tb(),l=u=>{u.preventDefault(),r&&o(`/workspace/${r}`)};return c.jsxs("main",{className:"chooser-page",children:[c.jsxs("header",{className:"chooser-top",children:[c.jsxs(Ea,{href:"/",className:"studio-wordmark","aria-label":"Mapping Studio home","data-testid":"link-home",children:[c.jsx("span",{className:"wordmark-icon",children:"PM"})," Mapping Studio"]}),t&&c.jsxs("span",{className:"local-chip",children:[c.jsx("span",{className:"local-dot"}),"Browser-local workspace"]})]}),c.jsxs("section",{className:"chooser-content","aria-labelledby":"chooser-title",children:[c.jsxs("div",{className:"chooser-intro",children:[c.jsx("div",{className:"eyebrow",children:"Engineering workspace"}),c.jsx("h1",{id:"chooser-title",children:"Choose a discipline"}),c.jsx("p",{children:"Keep drawing groups organized and traceable on this device."})]}),c.jsxs("form",{className:"discipline-picker",onSubmit:l,"data-testid":"form-discipline-picker",children:[c.jsxs("div",{className:"discipline-field",children:[c.jsx("label",{htmlFor:"discipline-select",children:"Drawing type"}),c.jsxs("div",{className:"discipline-select-control",children:[c.jsxs("select",{id:"discipline-select",value:r,onChange:u=>s(u.target.value),"aria-label":"Drawing type","data-testid":"select-discipline",children:[c.jsx("option",{value:"",disabled:!0,children:"Select PFD or P&ID"}),c.jsx("option",{value:"pfd",children:"PFD — Process Flow Diagram"}),c.jsx("option",{value:"pid",children:"P&ID — Piping and Instrumentation Diagram"})]}),c.jsx(Ur,{size:17,"aria-hidden":"true"})]})]}),c.jsxs("button",{className:"btn primary discipline-submit",type:"submit",disabled:!r,"data-testid":"button-open-discipline",children:["Open workspace ",c.jsx(uw,{size:16,"aria-hidden":"true"})]})]}),c.jsxs("div",{className:"chooser-foot",children:[c.jsx(dr,{size:15}),c.jsxs("span",{children:[c.jsx("strong",{children:"Stored in this browser only."})," Nothing is uploaded or shared."]})]})]}),c.jsxs("footer",{className:"chooser-footer",children:[c.jsx("span",{children:"LOCAL-FIRST ENGINEERING WORKSPACE"}),c.jsx("span",{children:"PDFs and project data stay in this browser"}),c.jsx("span",{children:"© 2026 gaurav.cbiindia"})]})]})}function L1(){return c.jsx("main",{className:"chooser-page not-found",children:c.jsxs("div",{className:"not-found-card",children:[c.jsx("div",{className:"eyebrow",children:"Page not found"}),c.jsx("h1",{children:"This workspace does not exist."}),c.jsx(Ea,{href:"/",className:"btn primary","data-testid":"link-not-found-home",children:"Return to disciplines"})]})})}const Xp="pid-mapping-studio:hierarchies:v2",$b="pid-mapping-studio:hierarchies:v1",po=80,P1=128,k1=5e3,O1=64;class Di extends Error{rawValue;constructor(r,s=null){super(r),this.name="HierarchyLoadError",this.rawValue=s}}function lp(){return{version:2,pfd:[],pid:[]}}function Wp(t,r){return Object.keys(t).length===r.length&&r.every(o=>Object.prototype.hasOwnProperty.call(t,o))}function dc(t,r,s=new Set){let o=0;const l=(u,g)=>{if(g>O1)return!1;for(const p of u){if(!p||typeof p!="object"||Array.isArray(p))return!1;const y=p;if(!Wp(y,r?["id","name","kind","expanded","children"]:["id","name","expanded","children"])||typeof y.id!="string"||y.id.length===0||y.id.length>P1||typeof y.name!="string"||y.name.trim().length===0||y.name!==y.name.trim()||y.name.length>po||r&&!["technology","projects","proposals","project","proposal","client","legacy"].includes(String(y.kind))||typeof y.expanded!="boolean"||!Array.isArray(y.children)||s.has(y.id)||(s.add(y.id),o+=1,o>k1||!l(y.children,g+1)))return!1}return!0};return l(t,0)}function xi(t,r){if(t.kind==="legacy")return(r===null||r==="legacy")&&t.children.every(o=>xi(o,"legacy"));const s={technology:null,projects:"technology",proposals:"technology",project:"projects",proposal:"proposals",client:"project"};return t.kind==="client"&&r!=="project"&&r!=="proposal"||t.kind!=="client"&&s[t.kind]!==r?!1:t.kind==="technology"?t.children.filter(o=>o.kind==="projects").length===1&&t.children.filter(o=>o.kind==="proposals").length===1&&t.children.every(o=>xi(o,"technology")):t.kind==="projects"||t.kind==="proposals"?t.children.every(o=>xi(o,t.kind)):t.kind==="project"||t.kind==="proposal"?t.children.every(o=>xi(o,t.kind)):t.children.length===0}function Fb(t){if(!t||typeof t!="object"||Array.isArray(t))return!1;const r=t;if(!Wp(r,["version","pfd","pid"])||r.version!==2||!Array.isArray(r.pfd)||!Array.isArray(r.pid))return!1;const s=new Set;return dc(r.pfd,!0,s)&&dc(r.pid,!0,s)&&[...r.pfd,...r.pid].every(o=>xi(o,null))}function j1(t){if(!t||typeof t!="object"||Array.isArray(t))return!1;const r=t;if(!Wp(r,["version","pfd","pid"])||r.version!==1||!Array.isArray(r.pfd)||!Array.isArray(r.pid))return!1;const s=new Set;return dc(r.pfd,!1,s)&&dc(r.pid,!1,s)}function cp(t){return t.map(r=>({id:r.id,name:r.name,kind:"legacy",expanded:r.expanded,children:cp(r.children)}))}function q1(t){return{version:2,pfd:cp(t.pfd),pid:cp(t.pid)}}function M1(){let t;try{t=window.localStorage.getItem(Xp),t===null&&(t=window.localStorage.getItem($b))}catch{throw new Di("Saved groups could not be read from browser storage.")}if(t===null)return lp();let r;try{r=JSON.parse(t)}catch{throw new Di("Saved group data is not valid JSON.",t)}if(Fb(r))return r;if(j1(r))return q1(r);throw new Di("Saved group data is malformed or uses an unsupported format.",t)}function $1(t){if(!Fb(t))throw new Error("Groups could not be saved because the hierarchy is invalid.");window.localStorage.setItem(Xp,JSON.stringify(t))}function nc(t,r,s){return t.map(o=>o.id===r?s(o):{...o,children:nc(o.children,r,s)})}function Ub(t,r){return t.filter(s=>s.id!==r).map(s=>({...s,children:Ub(s.children,r)}))}function Bb(t,r){return r?t.id===r||t.children.some(s=>Bb(s,r)):!1}function dp(t){return t.reduce((r,s)=>r+1+dp(s.children),0)}function up(t,r){if(!r)return null;for(const s of t){if(s.id===r)return s;const o=up(s.children,r);if(o)return o}return null}function zb(t,r,s){return t.flatMap(o=>{const l=r?`${r} / ${o.name}`:o.name;return[...s(o)?[{id:o.id,label:l}]:[],...zb(o.children,l,s)]})}function Yb(t){return zb(t,"",r=>r.kind==="client"||r.kind==="legacy")}function F1(t,r,s){const o=r.technology.trim(),l=r.project.trim(),u=r.client.trim();if(!o||!l||!u||[o,l,u].some(T=>T.length>po))throw new Error(`Technology, project and client names must each be 1–${po} characters.`);const g=(T,S)=>T.localeCompare(S,void 0,{sensitivity:"accent"})===0,p=t.find(T=>T.kind==="technology"&&g(T.name,o)),y=p?.children.find(T=>T.kind==="projects"),m=y?.children.find(T=>T.kind==="project"&&g(T.name,l)),b=m?.children.find(T=>T.kind==="client"&&g(T.name,u));if(b)return{groups:t,clientId:b.id};const f={id:s(),name:u,kind:"client",expanded:!0,children:[]};if(!p){const T={id:s(),name:l,kind:"project",expanded:!0,children:[f]},S={id:s(),name:o,kind:"technology",expanded:!0,children:[{id:s(),name:"Projects",kind:"projects",expanded:!0,children:[T]},{id:s(),name:"Proposals",kind:"proposals",expanded:!0,children:[]}]};return{groups:[...t,S],clientId:f.id}}if(!y)throw new Error("The selected technology is missing its Projects folder.");const v=m?{...m,expanded:!0,children:[...m.children,f]}:{id:s(),name:l,kind:"project",expanded:!0,children:[f]},E={...y,expanded:!0,children:m?y.children.map(T=>T.id===m.id?v:T):[...y.children,v]},R={...p,expanded:!0,children:p.children.map(T=>T.id===y.id?E:T)};return{groups:t.map(T=>T.id===p.id?R:T),clientId:f.id}}const U1="modulepreload",B1=function(t){return"/pid-mapping-studio-app/"+t},gy={},wn=function(r,s,o){let l=Promise.resolve();if(s&&s.length>0){let y=function(m){return Promise.all(m.map(b=>Promise.resolve(b).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};document.getElementsByTagName("link");const g=document.querySelector("meta[property=csp-nonce]"),p=g?.nonce||g?.getAttribute("nonce");l=y(s.map(m=>{if(m=B1(m),m in gy)return;gy[m]=!0;const b=m.endsWith(".css"),f=b?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${m}"]${f}`))return;const v=document.createElement("link");if(v.rel=b?"stylesheet":U1,b||(v.as="script"),v.crossOrigin="",v.href=m,p&&v.setAttribute("nonce",p),document.head.appendChild(v),b)return new Promise((E,R)=>{v.addEventListener("load",E),v.addEventListener("error",()=>R(new Error(`Unable to preload CSS for ${m}`)))})}))}function u(g){const p=new Event("vite:preloadError",{cancelable:!0});if(p.payload=g,window.dispatchEvent(p),!p.defaultPrevented)throw g}return l.then(g=>{for(const p of g||[])p.status==="rejected"&&u(p.reason);return r().catch(u)})};async function z1(){const[t,r]=await Promise.all([wn(()=>import("./pdf-TYrZqVzP.js"),[]),wn(()=>import("./pdf.worker.min-_6FNnbPK.js"),[])]);return t.GlobalWorkerOptions.workerSrc=r.default,t}function Y1({fileId:t,alias:r,pageCount:s,page:o,onPageChange:l,loadBytes:u,markers:g=[],onMarkerClick:p}){const y=j.useRef(null),m=j.useRef(null),[b,f]=j.useState(0),[v,E]=j.useState("loading"),[R,T]=j.useState(0),S=j.useRef(u);return S.current=u,j.useEffect(()=>{const A=m.current;if(!A)return;f(A.clientWidth);const I=new ResizeObserver(()=>f(Math.round(A.clientWidth/24)*24));return I.observe(A),()=>I.disconnect()},[]),j.useEffect(()=>{if(!b)return;let A=!1,I=null,L=null;return E("loading"),(async()=>{try{const[N,x]=await Promise.all([z1(),S.current(t)]);if(A)return;L=N.getDocument({data:new Uint8Array(x.slice(0))});const q=await L.promise;if(A)return;const C=await q.getPage(Math.min(Math.max(o,1),q.numPages)),P=C.getViewport({scale:1}),z=Math.min(window.devicePixelRatio||1,2),Y=b/P.width*z,ee=C.getViewport({scale:Y}),J=y.current;if(!J||A)return;J.width=Math.floor(ee.width),J.height=Math.floor(ee.height),J.style.width="100%";const be=C.render({canvas:J,canvasContext:J.getContext("2d"),viewport:ee});I=be,await be.promise,A||E("ready")}catch(N){if(A||N?.name==="RenderingCancelledException")return;E("error")}})(),()=>{A=!0,I?.cancel(),L?.destroy().catch(()=>{})}},[t,o,b,R]),c.jsxs("div",{className:"ppv","data-testid":"panel-source-preview",children:[c.jsxs("div",{className:"ppv-bar",children:[c.jsx("span",{className:"ppv-label","data-testid":"text-preview-label",children:"Original source PDF · not generated CAD"}),c.jsxs("div",{className:"ppv-nav",children:[c.jsx("button",{type:"button",className:"ppv-btn","aria-label":"Previous page",disabled:o<=1,onClick:()=>l(o-1),"data-testid":"button-preview-prev",children:c.jsx(bb,{size:15})}),c.jsxs("span",{"data-testid":"text-preview-page","aria-live":"polite",children:[r," · page ",o," of ",s]}),c.jsx("button",{type:"button",className:"ppv-btn","aria-label":"Next page",disabled:o>=s,onClick:()=>l(o+1),"data-testid":"button-preview-next",children:c.jsx(zp,{size:15})})]})]}),c.jsxs("div",{className:"ppv-stage",ref:m,children:[c.jsxs("div",{className:"ppv-canvas-wrap",style:{visibility:v==="ready"?"visible":"hidden"},children:[c.jsx("canvas",{ref:y,"aria-label":`Original source page ${o} of ${r}`,"data-testid":"canvas-source-preview"}),v==="ready"&&g.length>0&&c.jsx("div",{className:"ppv-markers","aria-label":"Extracted tag source locations",children:g.map((A,I)=>c.jsx("button",{className:"ppv-marker",type:"button",style:{left:`${A.location.x*100}%`,top:`${A.location.y*100}%`,width:`${Math.max(A.location.width*100,1.1)}%`,height:`${Math.max(A.location.height*100,1.2)}%`},"aria-label":`OCR location for ${A.label}; verify against the PDF`,title:`${A.label} · OCR candidate location`,onClick:()=>p?.(A.id),"data-testid":`marker-source-${A.id}-${I}`,children:c.jsx("span",{children:A.label})},`${A.id}-${A.location.pageNumber}-${I}`))})]}),g.length>0&&c.jsx("div",{className:"ppv-marker-note",role:"note",children:"Red boxes show OCR candidate locations. Confirm each tag against the original PDF."}),v==="loading"&&c.jsxs("div",{className:"ppv-overlay",role:"status","data-testid":"status-preview-loading",children:[c.jsx(Ua,{size:18,className:"pdf-spin"})," Rendering page"]}),v==="error"&&c.jsxs("div",{className:"ppv-overlay ppv-error",role:"alert","data-testid":"status-preview-error",children:[c.jsx(Br,{size:18})," This page could not be shown.",c.jsx("button",{type:"button",className:"btn",onClick:()=>T(A=>A+1),"data-testid":"button-preview-retry",children:"Try again"})]})]})]})}var Yt=Uint8Array,an=Uint16Array,Kp=Int32Array,Dc=new Yt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Nc=new Yt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),pp=new Yt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Hb=function(t,r){for(var s=new an(31),o=0;o<31;++o)s[o]=r+=1<<t[o-1];for(var l=new Kp(s[30]),o=1;o<30;++o)for(var u=s[o];u<s[o+1];++u)l[u]=u-s[o]<<5|o;return{b:s,r:l}},Vb=Hb(Dc,2),Gb=Vb.b,fp=Vb.r;Gb[28]=258,fp[258]=28;var Xb=Hb(Nc,0),H1=Xb.b,my=Xb.r,hp=new an(32768);for(var St=0;St<32768;++St){var qr=(St&43690)>>1|(St&21845)<<1;qr=(qr&52428)>>2|(qr&13107)<<2,qr=(qr&61680)>>4|(qr&3855)<<4,hp[St]=((qr&65280)>>8|(qr&255)<<8)>>1}var $n=(function(t,r,s){for(var o=t.length,l=0,u=new an(r);l<o;++l)t[l]&&++u[t[l]-1];var g=new an(r);for(l=1;l<r;++l)g[l]=g[l-1]+u[l-1]<<1;var p;if(s){p=new an(1<<r);var y=15-r;for(l=0;l<o;++l)if(t[l])for(var m=l<<4|t[l],b=r-t[l],f=g[t[l]-1]++<<b,v=f|(1<<b)-1;f<=v;++f)p[hp[f]>>y]=m}else for(p=new an(o),l=0;l<o;++l)t[l]&&(p[l]=hp[g[t[l]-1]++]>>15-t[l]);return p}),zr=new Yt(288);for(var St=0;St<144;++St)zr[St]=8;for(var St=144;St<256;++St)zr[St]=9;for(var St=256;St<280;++St)zr[St]=7;for(var St=280;St<288;++St)zr[St]=8;var _i=new Yt(32);for(var St=0;St<32;++St)_i[St]=5;var V1=$n(zr,9,0),G1=$n(zr,9,1),X1=$n(_i,5,0),W1=$n(_i,5,1),zu=function(t){for(var r=t[0],s=1;s<t.length;++s)t[s]>r&&(r=t[s]);return r},vn=function(t,r,s){var o=r/8|0;return(t[o]|t[o+1]<<8)>>(r&7)&s},Yu=function(t,r){var s=r/8|0;return(t[s]|t[s+1]<<8|t[s+2]<<16)>>(r&7)},Zp=function(t){return(t+7)/8|0},Bi=function(t,r,s){return(r==null||r<0)&&(r=0),(s==null||s>t.length)&&(s=t.length),new Yt(t.subarray(r,s))},K1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Na=function(t,r,s){var o=new Error(r||K1[t]);if(o.code=t,Error.captureStackTrace&&Error.captureStackTrace(o,Na),!s)throw o;return o},Z1=function(t,r,s,o){var l=t.length,u=o?o.length:0;if(!l||r.f&&!r.l)return s||new Yt(0);var g=!s,p=g||r.i!=2,y=r.i;g&&(s=new Yt(l*3));var m=function(gt){var at=s.length;if(gt>at){var _t=new Yt(Math.max(at*2,gt));_t.set(s),s=_t}},b=r.f||0,f=r.p||0,v=r.b||0,E=r.l,R=r.d,T=r.m,S=r.n,A=l*8;do{if(!E){b=vn(t,f,1);var I=vn(t,f+1,3);if(f+=3,I)if(I==1)E=G1,R=W1,T=9,S=5;else if(I==2){var q=vn(t,f,31)+257,C=vn(t,f+10,15)+4,P=q+vn(t,f+5,31)+1;f+=14;for(var z=new Yt(P),Y=new Yt(19),ee=0;ee<C;++ee)Y[pp[ee]]=vn(t,f+ee*3,7);f+=C*3;for(var J=zu(Y),be=(1<<J)-1,de=$n(Y,J,1),ee=0;ee<P;){var ne=de[vn(t,f,be)];f+=ne&15;var L=ne>>4;if(L<16)z[ee++]=L;else{var $=0,Z=0;for(L==16?(Z=3+vn(t,f,3),f+=2,$=z[ee-1]):L==17?(Z=3+vn(t,f,7),f+=3):L==18&&(Z=11+vn(t,f,127),f+=7);Z--;)z[ee++]=$}}var fe=z.subarray(0,q),we=z.subarray(q);T=zu(fe),S=zu(we),E=$n(fe,T,1),R=$n(we,S,1)}else Na(1);else{var L=Zp(f)+4,N=t[L-4]|t[L-3]<<8,x=L+N;if(x>l){y&&Na(0);break}p&&m(v+N),s.set(t.subarray(L,x),v),r.b=v+=N,r.p=f=x*8,r.f=b;continue}if(f>A){y&&Na(0);break}}p&&m(v+131072);for(var k=(1<<T)-1,ae=(1<<S)-1,U=f;;U=f){var $=E[Yu(t,f)&k],G=$>>4;if(f+=$&15,f>A){y&&Na(0);break}if($||Na(2),G<256)s[v++]=G;else if(G==256){U=f,E=null;break}else{var ie=G-254;if(G>264){var ee=G-257,me=Dc[ee];ie=vn(t,f,(1<<me)-1)+Gb[ee],f+=me}var Ee=R[Yu(t,f)&ae],Be=Ee>>4;Ee||Na(3),f+=Ee&15;var we=H1[Be];if(Be>3){var me=Nc[Be];we+=Yu(t,f)&(1<<me)-1,f+=me}if(f>A){y&&Na(0);break}p&&m(v+131072);var Re=v+ie;if(v<we){var xt=u-we,Me=Math.min(we,Re);for(xt+v<0&&Na(3);v<Me;++v)s[v]=o[xt+v]}for(;v<Re;++v)s[v]=s[v-we]}}r.l=E,r.p=U,r.b=v,r.f=b,E&&(b=1,r.m=T,r.d=R,r.n=S)}while(!b);return v!=s.length&&g?Bi(s,0,v):s.subarray(0,v)},rr=function(t,r,s){s<<=r&7;var o=r/8|0;t[o]|=s,t[o+1]|=s>>8},ui=function(t,r,s){s<<=r&7;var o=r/8|0;t[o]|=s,t[o+1]|=s>>8,t[o+2]|=s>>16},Hu=function(t,r){for(var s=[],o=0;o<t.length;++o)t[o]&&s.push({s:o,f:t[o]});var l=s.length,u=s.slice();if(!l)return{t:Kb,l:0};if(l==1){var g=new Yt(s[0].s+1);return g[s[0].s]=1,{t:g,l:1}}s.sort(function(x,q){return x.f-q.f}),s.push({s:-1,f:25001});var p=s[0],y=s[1],m=0,b=1,f=2;for(s[0]={s:-1,f:p.f+y.f,l:p,r:y};b!=l-1;)p=s[s[m].f<s[f].f?m++:f++],y=s[m!=b&&s[m].f<s[f].f?m++:f++],s[b++]={s:-1,f:p.f+y.f,l:p,r:y};for(var v=u[0].s,o=1;o<l;++o)u[o].s>v&&(v=u[o].s);var E=new an(v+1),R=gp(s[b-1],E,0);if(R>r){var o=0,T=0,S=R-r,A=1<<S;for(u.sort(function(q,C){return E[C.s]-E[q.s]||q.f-C.f});o<l;++o){var I=u[o].s;if(E[I]>r)T+=A-(1<<R-E[I]),E[I]=r;else break}for(T>>=S;T>0;){var L=u[o].s;E[L]<r?T-=1<<r-E[L]++-1:++o}for(;o>=0&&T;--o){var N=u[o].s;E[N]==r&&(--E[N],++T)}R=r}return{t:new Yt(E),l:R}},gp=function(t,r,s){return t.s==-1?Math.max(gp(t.l,r,s+1),gp(t.r,r,s+1)):r[t.s]=s},yy=function(t){for(var r=t.length;r&&!t[--r];);for(var s=new an(++r),o=0,l=t[0],u=1,g=function(y){s[o++]=y},p=1;p<=r;++p)if(t[p]==l&&p!=r)++u;else{if(!l&&u>2){for(;u>138;u-=138)g(32754);u>2&&(g(u>10?u-11<<5|28690:u-3<<5|12305),u=0)}else if(u>3){for(g(l),--u;u>6;u-=6)g(8304);u>2&&(g(u-3<<5|8208),u=0)}for(;u--;)g(l);u=1,l=t[p]}return{c:s.subarray(0,o),n:r}},pi=function(t,r){for(var s=0,o=0;o<r.length;++o)s+=t[o]*r[o];return s},Wb=function(t,r,s){var o=s.length,l=Zp(r+2);t[l]=o&255,t[l+1]=o>>8,t[l+2]=t[l]^255,t[l+3]=t[l+1]^255;for(var u=0;u<o;++u)t[l+u+4]=s[u];return(l+4+o)*8},by=function(t,r,s,o,l,u,g,p,y,m,b){rr(r,b++,s),++l[256];for(var f=Hu(l,15),v=f.t,E=f.l,R=Hu(u,15),T=R.t,S=R.l,A=yy(v),I=A.c,L=A.n,N=yy(T),x=N.c,q=N.n,C=new an(19),P=0;P<I.length;++P)++C[I[P]&31];for(var P=0;P<x.length;++P)++C[x[P]&31];for(var z=Hu(C,7),Y=z.t,ee=z.l,J=19;J>4&&!Y[pp[J-1]];--J);var be=m+5<<3,de=pi(l,zr)+pi(u,_i)+g,ne=pi(l,v)+pi(u,T)+g+14+3*J+pi(C,Y)+2*C[16]+3*C[17]+7*C[18];if(y>=0&&be<=de&&be<=ne)return Wb(r,b,t.subarray(y,y+m));var $,Z,fe,we;if(rr(r,b,1+(ne<de)),b+=2,ne<de){$=$n(v,E,0),Z=v,fe=$n(T,S,0),we=T;var k=$n(Y,ee,0);rr(r,b,L-257),rr(r,b+5,q-1),rr(r,b+10,J-4),b+=14;for(var P=0;P<J;++P)rr(r,b+3*P,Y[pp[P]]);b+=3*J;for(var ae=[I,x],U=0;U<2;++U)for(var G=ae[U],P=0;P<G.length;++P){var ie=G[P]&31;rr(r,b,k[ie]),b+=Y[ie],ie>15&&(rr(r,b,G[P]>>5&127),b+=G[P]>>12)}}else $=V1,Z=zr,fe=X1,we=_i;for(var P=0;P<p;++P){var me=o[P];if(me>255){var ie=me>>18&31;ui(r,b,$[ie+257]),b+=Z[ie+257],ie>7&&(rr(r,b,me>>23&31),b+=Dc[ie]);var Ee=me&31;ui(r,b,fe[Ee]),b+=we[Ee],Ee>3&&(ui(r,b,me>>5&8191),b+=Nc[Ee])}else ui(r,b,$[me]),b+=Z[me]}return ui(r,b,$[256]),b+Z[256]},Q1=new Kp([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Kb=new Yt(0),J1=function(t,r,s,o,l,u){var g=u.z||t.length,p=new Yt(o+g+5*(1+Math.ceil(g/7e3))+l),y=p.subarray(o,p.length-l),m=u.l,b=(u.r||0)&7;if(r){b&&(y[0]=u.r>>3);for(var f=Q1[r-1],v=f>>13,E=f&8191,R=(1<<s)-1,T=u.p||new an(32768),S=u.h||new an(R+1),A=Math.ceil(s/3),I=2*A,L=function(bt){return(t[bt]^t[bt+1]<<A^t[bt+2]<<I)&R},N=new Kp(25e3),x=new an(288),q=new an(32),C=0,P=0,z=u.i||0,Y=0,ee=u.w||0,J=0;z+2<g;++z){var be=L(z),de=z&32767,ne=S[be];if(T[de]=ne,S[be]=de,ee<=z){var $=g-z;if((C>7e3||Y>24576)&&($>423||!m)){b=by(t,y,0,N,x,q,P,Y,J,z-J,b),Y=C=P=0,J=z;for(var Z=0;Z<286;++Z)x[Z]=0;for(var Z=0;Z<30;++Z)q[Z]=0}var fe=2,we=0,k=E,ae=de-ne&32767;if($>2&&be==L(z-ae))for(var U=Math.min(v,$)-1,G=Math.min(32767,z),ie=Math.min(258,$);ae<=G&&--k&&de!=ne;){if(t[z+fe]==t[z+fe-ae]){for(var me=0;me<ie&&t[z+me]==t[z+me-ae];++me);if(me>fe){if(fe=me,we=ae,me>U)break;for(var Ee=Math.min(ae,me-2),Be=0,Z=0;Z<Ee;++Z){var Re=z-ae+Z&32767,xt=T[Re],Me=Re-xt&32767;Me>Be&&(Be=Me,ne=Re)}}}de=ne,ne=T[de],ae+=de-ne&32767}if(we){N[Y++]=268435456|fp[fe]<<18|my[we];var gt=fp[fe]&31,at=my[we]&31;P+=Dc[gt]+Nc[at],++x[257+gt],++q[at],ee=z+fe,++C}else N[Y++]=t[z],++x[t[z]]}}for(z=Math.max(z,ee);z<g;++z)N[Y++]=t[z],++x[t[z]];b=by(t,y,m,N,x,q,P,Y,J,z-J,b),m||(u.r=b&7|y[b/8|0]<<3,b-=7,u.h=S,u.p=T,u.i=z,u.w=ee)}else{for(var z=u.w||0;z<g+m;z+=65535){var _t=z+65535;_t>=g&&(y[b/8|0]=m,_t=g),b=Wb(y,b+1,t.subarray(z,_t))}u.i=g}return Bi(p,0,o+Zp(b)+l)},eS=(function(){for(var t=new Int32Array(256),r=0;r<256;++r){for(var s=r,o=9;--o;)s=(s&1&&-306674912)^s>>>1;t[r]=s}return t})(),tS=function(){var t=-1;return{p:function(r){for(var s=t,o=0;o<r.length;++o)s=eS[s&255^r[o]]^s>>>8;t=s},d:function(){return~t}}},aS=function(t,r,s,o,l){if(!l&&(l={l:1},r.dictionary)){var u=r.dictionary.subarray(-32768),g=new Yt(u.length+t.length);g.set(u),g.set(t,u.length),t=g,l.w=u.length}return J1(t,r.level==null?6:r.level,r.mem==null?l.l?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):20:12+r.mem,s,o,l)},Zb=function(t,r){var s={};for(var o in t)s[o]=t[o];for(var o in r)s[o]=r[o];return s},Mn=function(t,r){return t[r]|t[r+1]<<8},pn=function(t,r){return(t[r]|t[r+1]<<8|t[r+2]<<16|t[r+3]<<24)>>>0},Vu=function(t,r){return pn(t,r)+pn(t,r+4)*4294967296},va=function(t,r,s){for(;s;++r)t[r]=s,s>>>=8};function nS(t,r){return aS(t,r||{},0,0)}function rS(t,r){return Z1(t,{i:2},r&&r.out,r&&r.dictionary)}var Qb=function(t,r,s,o){for(var l in t){var u=t[l],g=r+l,p=o;Array.isArray(u)&&(p=Zb(o,u[1]),u=u[0]),ArrayBuffer.isView(u)?s[g]=[u,p]:(s[g+="/"]=[new Yt(0),p],Qb(u,g,s,o))}},vy=typeof TextEncoder<"u"&&new TextEncoder,mp=typeof TextDecoder<"u"&&new TextDecoder,sS=0;try{mp.decode(Kb,{stream:!0}),sS=1}catch{}var oS=function(t){for(var r="",s=0;;){var o=t[s++],l=(o>127)+(o>223)+(o>239);if(s+l>t.length)return{s:r,r:Bi(t,s-1)};l?l==3?(o=((o&15)<<18|(t[s++]&63)<<12|(t[s++]&63)<<6|t[s++]&63)-65536,r+=String.fromCharCode(55296|o>>10,56320|o&1023)):l&1?r+=String.fromCharCode((o&31)<<6|t[s++]&63):r+=String.fromCharCode((o&15)<<12|(t[s++]&63)<<6|t[s++]&63):r+=String.fromCharCode(o)}};function yp(t,r){var s;if(vy)return vy.encode(t);for(var o=t.length,l=new Yt(t.length+(t.length>>1)),u=0,g=function(m){l[u++]=m},s=0;s<o;++s){if(u+5>l.length){var p=new Yt(u+8+(o-s<<1));p.set(l),l=p}var y=t.charCodeAt(s);y<128||r?g(y):y<2048?(g(192|y>>6),g(128|y&63)):y>55295&&y<57344?(y=65536+(y&1047552)|t.charCodeAt(++s)&1023,g(240|y>>18),g(128|y>>12&63),g(128|y>>6&63),g(128|y&63)):(g(224|y>>12),g(128|y>>6&63),g(128|y&63))}return Bi(l,0,u)}function iS(t,r){if(r){for(var s="",o=0;o<t.length;o+=16384)s+=String.fromCharCode.apply(null,t.subarray(o,o+16384));return s}else{if(mp)return mp.decode(t);var l=oS(t),u=l.s,s=l.r;return s.length&&Na(8),u}}var lS=function(t,r){return r+30+Mn(t,r+26)+Mn(t,r+28)},cS=function(t,r,s){var o=Mn(t,r+28),l=Mn(t,r+30),u=iS(t.subarray(r+46,r+46+o),!(Mn(t,r+8)&2048)),g=r+46+o,p=dS(t,g,l,s,pn(t,r+20),pn(t,r+24),pn(t,r+42)),y=p[0],m=p[1],b=p[2];return[Mn(t,r+10),y,m,u,g+l+Mn(t,r+32),b]},dS=function(t,r,s,o,l,u,g){var p=l==4294967295,y=u==4294967295,m=g==4294967295,b=r+s,f=p+y+m;if(o&&f){for(;r+4<b;r+=4+Mn(t,r+2))if(Mn(t,r)==1)return[p?Vu(t,r+4+8*y):l,y?Vu(t,r+4):u,m?Vu(t,r+4+8*(y+p)):g,1];o<2&&Na(13)}return[l,u,g,0]},bp=function(t){var r=0;if(t)for(var s in t){var o=t[s].length;o>65535&&Na(9),r+=o+4}return r},Ey=function(t,r,s,o,l,u,g,p){var y=o.length,m=s.extra,b=p&&p.length,f=bp(m);va(t,r,g!=null?33639248:67324752),r+=4,g!=null&&(t[r++]=20,t[r++]=s.os),t[r]=20,r+=2,t[r++]=s.flag<<1|(u<0&&8),t[r++]=l&&8,t[r++]=s.compression&255,t[r++]=s.compression>>8;var v=new Date(s.mtime==null?Date.now():s.mtime),E=v.getFullYear()-1980;if((E<0||E>119)&&Na(10),va(t,r,E<<25|v.getMonth()+1<<21|v.getDate()<<16|v.getHours()<<11|v.getMinutes()<<5|v.getSeconds()>>1),r+=4,u!=-1&&(va(t,r,s.crc),va(t,r+4,u<0?-u-2:u),va(t,r+8,s.size)),va(t,r+12,y),va(t,r+14,f),r+=16,g!=null&&(va(t,r,b),va(t,r+6,s.attrs),va(t,r+10,g),r+=14),t.set(o,r),r+=y,f)for(var R in m){var T=m[R],S=T.length;va(t,r,+R),va(t,r+2,S),t.set(T,r+4),r+=4+S}return b&&(t.set(p,r),r+=b),r},uS=function(t,r,s,o,l){va(t,r,101010256),va(t,r+8,s),va(t,r+10,s),va(t,r+12,o),va(t,r+16,l)};function pS(t,r){r||(r={});var s={},o=[];Qb(t,"",s,r);var l=0,u=0;for(var g in s){var p=s[g],y=p[0],m=p[1],b=m.level==0?0:8,f=yp(g),v=f.length,E=m.comment,R=E&&yp(E),T=R&&R.length,S=bp(m.extra);v>65535&&Na(11);var A=b?nS(y,m):y,I=A.length,L=tS();L.p(y),o.push(Zb(m,{size:y.length,crc:L.d(),c:A,f,m:R,u:v!=g.length||R&&E.length!=T,o:l,compression:b})),l+=30+v+S+I,u+=76+2*(v+S)+(T||0)+I}for(var N=new Yt(u+22),x=l,q=u-l,C=0;C<o.length;++C){var f=o[C];Ey(N,f.o,f,f.f,f.u,f.c.length);var P=30+f.f.length+bp(f.extra);N.set(f.c,f.o+P),Ey(N,l,f,f.f,f.u,f.c.length,f.o,f.m),l+=16+P+(f.m?f.m.length:0)}return uS(N,l,o.length,q,x),N}function wy(t,r){for(var s={},o=t.length-22;pn(t,o)!=101010256;--o)(!o||t.length-o>65558)&&Na(13);var l=Mn(t,o+8);if(!l)return{};var u=pn(t,o+16),g=pn(t,o-20)==117853008;if(g){var p=pn(t,o-12);g=pn(t,p)==101075792,g&&(l=pn(t,p+32),u=pn(t,p+48))}for(var y=0;y<l;++y){var m=cS(t,u,g),b=m[0],f=m[1],v=m[2],E=m[3],R=m[4],T=m[5],S=lS(t,T);u=R,b?b==8?s[E]=rS(t.subarray(S,S+f),{out:new Yt(v)}):Na(14,"unknown compression type "+b):s[E]=Bi(t,S,S+f)}return s}const xy="DIAGNOSTIC_README.txt";function fS(t){return(t.split(/[\\/]/).pop()??"").replace(/[\u0000-\u001f<>:"/\\|?*]/g,"_").trim().replace(/^[. ]+|[. ]+$/g,"")||"diagnostic-file"}function hS(t,r){const s=t.lastIndexOf("."),o=s>0?t.slice(0,s):t,l=s>0?t.slice(s):"";let u=t,g=2;for(;r.has(u.toLocaleLowerCase());)u=`${o}-${g}${l}`,g+=1;return r.add(u.toLocaleLowerCase()),u}function gS(t){if(t.length===0)throw new Error("Add at least one diagnostic file before downloading the ZIP.");const r=Object.create(null),s=new Set([xy.toLocaleLowerCase()]),o=[];return t.forEach((l,u)=>{const g=hS(fS(l.name),s);r[g]=l.bytes,o.push(`${String(u+1).padStart(2,"0")}. ${g} | ${l.bytes.byteLength} bytes | ${l.mimeType||"type not provided"}`)}),r[xy]=yp(["P&ID Mapping Studio diagnostic bundle","Files were selected locally. The app did not upload them to a server.","","Files included:",...o,""].join(`
`)),pS(r,{level:1})}const mS=200*1024*1024;function Sy(t){return t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KB`:`${(t/(1024*1024)).toFixed(1)} MB`}function yS(){const[t,r]=j.useState([]),[s,o]=j.useState(!1),[l,u]=j.useState(""),[g,p]=j.useState(""),y=j.useMemo(()=>t.reduce((v,E)=>v+E.size,0),[t]),m=v=>{if(u(""),p(""),v.length===0)return;const E=new Set(t.map(S=>`${S.name}:${S.size}:${S.lastModified}`)),R=v.filter(S=>{const A=`${S.name}:${S.size}:${S.lastModified}`;return E.has(A)?!1:(E.add(A),!0)});if(y+R.reduce((S,A)=>S+A.size,0)>mS){p("The selected files exceed the 200 MB bundle limit. Remove some files and try again.");return}r(S=>[...S,...R]),R.length<v.length&&u(`${v.length-R.length} duplicate file(s) were skipped.`)},b=v=>{r(E=>E.filter(R=>R!==v)),u(""),p("")},f=async()=>{if(!(t.length===0||s)){o(!0),u(""),p("");try{const v=await Promise.all(t.map(async I=>({name:I.name,mimeType:I.type,bytes:new Uint8Array(await I.arrayBuffer())}))),E=gS(v),R=new Uint8Array(E.byteLength);R.set(E);const T=new Blob([R.buffer],{type:"application/zip"}),S=URL.createObjectURL(T),A=document.createElement("a");A.href=S,A.download="pid-mapping-diagnostics.zip",A.click(),window.setTimeout(()=>URL.revokeObjectURL(S),5e3),u(`ZIP ready with ${t.length} file(s). Attach pid-mapping-diagnostics.zip to the chat.`)}catch(v){p(v instanceof Error?v.message:"The diagnostic ZIP could not be created.")}finally{o(!1)}}};return c.jsxs("section",{className:"diagnostic-upload-panel","aria-labelledby":"diagnostic-upload-title","data-testid":"panel-diagnostic-upload",children:[c.jsxs("div",{className:"diagnostic-upload-heading",children:[c.jsxs("div",{className:"diagnostic-upload-copy",children:[c.jsx("span",{className:"diagnostic-upload-kicker",children:"LOCAL DIAGNOSTICS"}),c.jsx("h3",{id:"diagnostic-upload-title",children:"Share run files"}),c.jsx("p",{children:"Select AutoCAD logs, DXF/DWG, ZIP, JSON, scripts, screenshots, or other files."})]}),c.jsxs("div",{className:"diagnostic-upload-actions",children:[c.jsxs("label",{className:"btn primary diagnostic-upload-select","data-testid":"label-add-diagnostic-files",children:[c.jsx(bs,{size:16})," Add files",c.jsx("input",{type:"file",multiple:!0,"aria-label":"Choose diagnostic files from this device","data-testid":"input-add-diagnostic-files",onChange:v=>{m(Array.from(v.currentTarget.files??[])),v.currentTarget.value=""}})]}),c.jsxs("button",{className:"btn primary",type:"button",onClick:()=>{f()},disabled:t.length===0||s,"data-testid":"button-download-diagnostic-zip",children:[s?c.jsx(Ua,{size:16,className:"diagnostic-upload-spin"}):c.jsx(Bp,{size:16}),s?"Preparing ZIP…":"Download one ZIP"]}),c.jsxs("button",{className:"btn subtle",type:"button",onClick:()=>{r([]),u(""),p("")},disabled:t.length===0||s,"data-testid":"button-clear-diagnostic-files",children:[c.jsx(gs,{size:15})," Clear"]})]})]}),c.jsxs("div",{className:"diagnostic-upload-privacy","data-testid":"text-diagnostic-local-only",children:[c.jsx(dr,{size:15}),c.jsxs("span",{children:[c.jsx("strong",{children:"Files stay on this device."})," Nothing is sent to a server. Download one ZIP, then attach it to the chat to share it."]})]}),c.jsxs("div",{className:"diagnostic-upload-count","data-testid":"text-diagnostic-file-count",children:[t.length," file(s) selected · ",Sy(y)," of 200 MB"]}),t.length>0&&c.jsx("ul",{className:"diagnostic-upload-list","aria-label":"Selected diagnostic files","data-testid":"list-diagnostic-files",children:t.map((v,E)=>c.jsxs("li",{"data-testid":`row-diagnostic-file-${E}`,children:[c.jsx(cr,{size:15,"aria-hidden":"true"}),c.jsx("span",{className:"diagnostic-upload-file-name",title:v.name,children:v.name}),c.jsx("span",{className:"diagnostic-upload-file-size",children:Sy(v.size)}),c.jsx("button",{type:"button",className:"diagnostic-upload-remove",onClick:()=>b(v),"aria-label":`Remove ${v.name}`,"data-testid":`button-remove-diagnostic-file-${E}`,children:c.jsx(ip,{size:16})})]},`${v.name}:${v.size}:${v.lastModified}:${E}`))}),l&&c.jsx("p",{className:"diagnostic-upload-status",role:"status","data-testid":"status-diagnostic-upload",children:l}),g&&c.jsx("p",{className:"diagnostic-upload-error",role:"alert","data-testid":"error-diagnostic-upload",children:g})]})}const Gu="STANDARD",bS="STANDARD";function vS(t,r,s){const o=t(),l=t(),u=t(),g=t(),p=t(),y=t(),m=t(),b=t(),f=t();function v(x,q,C){const P=t();return x(0,"TABLE"),x(2,q),x(5,P),x(330,"0"),x(100,"AcDbSymbolTable"),x(70,C),P}function E(x,q,C,P,z=t()){return x(0,q),x(q==="DIMSTYLE"?105:5,z),x(330,C),x(100,"AcDbSymbolTableRecord"),x(100,P),z}function R(x){const q=v(x,"VPORT",1);E(x,"VPORT",q,"AcDbViewportTableRecord"),x(2,"*ACTIVE"),x(70,0),x(10,0),x(20,0),x(11,1),x(21,1),x(12,r/2),x(22,s/2),x(13,0),x(23,0),x(14,10),x(24,10),x(15,10),x(25,10),x(16,0),x(26,0),x(36,1),x(17,0),x(27,0),x(37,0),x(40,s*1.1),x(41,r/s),x(42,50),x(43,0),x(44,0),x(50,0),x(51,0),x(71,0),x(72,1e3),x(73,1),x(74,3),x(75,0),x(76,0),x(77,0),x(78,0),x(281,0),x(0,"ENDTAB")}function T(x,q){for(const Y of["VIEW","UCS"])v(x,Y,0),x(0,"ENDTAB");const C=v(x,"APPID",1);E(x,"APPID",C,"AcDbRegAppTableRecord"),x(2,"ACAD"),x(70,0),x(0,"ENDTAB");const P=v(x,"DIMSTYLE",1);x(100,"AcDbDimStyleTable"),x(71,0),E(x,"DIMSTYLE",P,"AcDbDimStyleTableRecord"),x(2,bS),x(70,0),x(40,1),x(140,2.5),x(340,q),x(0,"ENDTAB");const z=v(x,"BLOCK_RECORD",2);for(const[Y,ee,J]of[["*Model_Space",y,b],["*Paper_Space",m,f]])E(x,"BLOCK_RECORD",z,"AcDbBlockTableRecord",ee),x(2,Y),x(340,J),x(70,4),x(280,1),x(281,0);x(0,"ENDTAB")}function S(x){x(0,"SECTION"),x(2,"BLOCKS");for(const[q,C]of[["*Model_Space",y],["*Paper_Space",m]])x(0,"BLOCK"),x(5,t()),x(330,C),x(100,"AcDbEntity"),x(8,"0"),x(100,"AcDbBlockBegin"),x(2,q),x(70,0),x(10,0),x(20,0),x(30,0),x(3,q),x(1,""),x(0,"ENDBLK"),x(5,t()),x(330,C),x(100,"AcDbEntity"),x(8,"0"),x(100,"AcDbBlockEnd");x(0,"ENDSEC")}function A(x,q,C,P,z=!1){x(0,z?"ACDBDICTIONARYWDFLT":"DICTIONARY"),x(5,q),x(330,C),x(100,"AcDbDictionary"),x(280,0),x(281,1);for(const[Y,ee]of P)x(3,Y),x(350,ee);z&&(x(100,"AcDbDictionaryWithDefault"),x(340,p))}function I(x,q,C,P,z){x(0,"LAYOUT"),x(5,C),x(330,u),x(100,"AcDbPlotSettings"),x(1,""),x(4,""),x(6,"");for(const Y of[40,41,42,43])x(Y,0);x(44,r),x(45,s);for(const Y of[46,47,48,49,140,141])x(Y,0);x(142,1),x(143,1),x(70,z===0?1024:0),x(72,1),x(73,0),x(74,5),x(7,""),x(75,16),x(76,0),x(77,2),x(78,300),x(147,1),x(148,0),x(149,0),x(100,"AcDbLayout"),x(1,q),x(70,1),x(71,z),x(10,0),x(20,0),x(11,r),x(21,s),x(12,0),x(22,0),x(32,0),x(14,0),x(24,0),x(34,0),x(15,r),x(25,s),x(35,0),x(146,0),x(13,0),x(23,0),x(33,0),x(16,1),x(26,0),x(36,0),x(17,0),x(27,1),x(37,0),x(76,1),x(330,P)}function L(x){x(0,"SECTION"),x(2,"OBJECTS"),A(x,o,"0",[["ACAD_GROUP",l],["ACAD_LAYOUT",u],["ACAD_PLOTSTYLENAME",g]]),A(x,l,o,[]),A(x,u,o,[["Model",b],["Layout1",f]]),A(x,g,o,[["Normal",p]],!0),x(0,"ACDBPLACEHOLDER"),x(5,p),x(330,g),I(x,"Model",b,y,0),I(x,"Layout1",f,m,1),x(0,"ENDSEC")}function N(x){x(0,"SECTION"),x(2,"CLASSES");for(const[q,C,P]of[["LAYOUT","AcDbLayout",2],["ACDBDICTIONARYWDFLT","AcDbDictionaryWithDefault",1],["ACDBPLACEHOLDER","AcDbPlaceHolder",1]])x(0,"CLASS"),x(1,q),x(2,C),x(3,"ObjectDBX Classes"),x(90,0),x(91,P),x(280,0),x(281,0);x(0,"ENDSEC")}return{modelSpace:y,normalPlotStyle:p,beginTable:v,tableRecord:E,writeViewport:R,writeRemainingTables:T,writeBlocks:S,writeObjects:L,writeClasses:N}}function Xu(t){if(!Number.isFinite(t))throw new Error("A PDF coordinate is not a finite number.");return Number(t.toFixed(7)).toString()}function ES(t){return t.replace(/[\r\n\t]/g," ").replace(/\\/g,"\\\\").replace(/[^\x20-\x7e]/g,r=>`\\U+${r.charCodeAt(0).toString(16).toUpperCase().padStart(4,"0")}`)}const Ty=/[<>\/\\":;?*|,=\u0000-\u001f\u007f]/;function Jb(t){const r=t.replace(/^\uFEFF/,"").split(/\r?\n/);for(;r.at(-1)==="";)r.pop();if(!r.length||r.length%2!==0)throw new Error("DXF export rejected: the output does not contain complete group-code/value pairs.");const s=[];for(let o=0;o<r.length;o+=2){const l=Number(r[o].trim());if(!/^\d+$/.test(r[o].trim())||!Number.isInteger(l)||r[o+1]===void 0)throw new Error(`DXF export rejected: malformed group-code/value pair at line ${o+1}.`);s.push({code:l,value:r[o+1]})}if(s.at(-1)?.code!==0||s.at(-1)?.value!=="EOF")throw new Error("DXF export rejected: the output is incomplete (missing EOF).");return s}function wS(t,r,s=0){return!t||t.trim()!==t||t.length>255?!1:r==="BLOCK_RECORD"&&/^\*[A-Za-z0-9_.$-]+$/.test(t)||r==="VPORT"&&t.toUpperCase()==="*ACTIVE"?!0:s&16&&t.includes("|")?t.split("|").every(o=>o.length>0&&!Ty.test(o)):!Ty.test(t)}function ev(t,r,s,o=[]){const l=new Set;let u=!1,g=!1;for(let p=0;p<t.length;p+=1){const y=t[p];if(y.code===0&&y.value==="SECTION"&&t[p+1]?.code===2&&t[p+1]?.value==="TABLES"){u=!0,g=!0,p+=1;continue}if(!u)continue;if(y.code===0&&y.value==="ENDSEC"){u=!1;continue}if(y.code!==0||y.value!=="TABLE")continue;const m=t[p+1];if(m?.code!==2||!m.value.trim())throw new Error("DXF export rejected: a symbol table has a blank or missing table name.");const b=m.value.toUpperCase();if(l.has(b))throw new Error(`DXF export rejected: the ${b} symbol table is duplicated.`);l.add(b);const f=new Set;let v=p+1;for(;v<t.length&&t[v].code!==0;)v+=1;const E=new Set;for(let S=v;S<t.length&&!(t[S].code===0&&["ENDTAB","ENDSEC"].includes(t[S].value));S+=1)t[S].code===2&&t[S].value.trim()&&E.add(t[S].value.toUpperCase());let R=0,T=!1;for(;v<t.length&&t[v].code===0;){if(t[v].value==="ENDTAB"){T=!0,p=v;break}if(t[v].value==="ENDSEC")break;R+=1;let S=v+1;for(;S<t.length&&t[S].code!==0;)S+=1;if(t[v].value!==b)throw new Error(`DXF export rejected: ${b} contains an unexpected ${t[v].value} record at line ${v*2+2}.`);let A=-1,I=0,L="";for(let P=v+1;P<S;P+=1){if(t[P].code===2){if(A>=0)throw new Error(`DXF export rejected: ${b} record has multiple name fields at line ${P*2+1}.`);A=P}t[P].code===70&&(I=Number(t[P].value)),t[P].code===3&&(L=t[P].value)}const N=A>=0?t[A].value:"",x=!N.trim();let q=N;if(b==="STYLE"&&(I&1)!==0){const P=(A>=0?A:v)*2+2;if(A<0)throw new Error(`DXF export rejected: STYLE shape-file record is missing its group-2 name field at line ${P}.`);if(!L.trim())throw new Error(`DXF export rejected: STYLE shape-file record has no font file in group 3 at line ${P}.`);if(N!==""){if(!r)throw new Error(`DXF export rejected: STYLE shape-file record must have an empty name per DXF format at line ${P}.`);o.push({table:b,line:P,previousName:N,name:""}),t[A].value="",q=""}}else if(x||!wS(N,b,I)){const P=(A>=0?A:v)*2+2;if(!x||!["STYLE","DIMSTYLE"].includes(b))throw new Error(`DXF export rejected: ${b} table record ${R} has ${x?"a blank name":`an invalid name ${JSON.stringify(N)}`} at line ${P}. Correct the source value before exporting.`);if(!r)throw new Error(`DXF export rejected: ${b} table record ${R} still has ${x?"a blank name":"an invalid name"} after repair at line ${P}.`);const z=b==="DIMSTYLE"?"AUTOMATION_DIMSTYLE":"AUTOMATION_TEXTSTYLE";q=z;let Y=2;for(;E.has(q.toUpperCase());)q=`${z}_${Y++}`;if(E.add(q.toUpperCase()),o.push({table:b,line:P,previousName:N,name:q}),A>=0)t[A].value=q;else{let ee=v+1;for(;ee<S&&[5,105,330,100].includes(t[ee].code);)ee+=1;s.push({index:ee,pair:{code:2,value:q}})}}if(q){const P=q.toUpperCase();if(f.has(P))throw new Error(`DXF export rejected: ${b} table record ${R} duplicates the name ${JSON.stringify(q)}.`);f.add(P)}v=S}if(!T)throw new Error(`DXF export rejected: the ${b} symbol table is missing ENDTAB.`)}if(!g)throw new Error("DXF export rejected: the output has no TABLES section to validate.");if(u)throw new Error("DXF export rejected: TABLES section is missing ENDSEC.");for(const p of["STYLE","DIMSTYLE"])if(!l.has(p))throw new Error(`DXF export rejected: the required ${p} symbol table is missing.`)}function xS(t){return tv(t).dxf}function tv(t){const r=Jb(t),s=[],o=[];ev(r,!0,s,o),s.sort((u,g)=>g.index-u.index);for(const u of s)r.splice(u.index,0,u.pair);const l=`${r.flatMap(({code:u,value:g})=>[String(u),g]).join(`\r
`)}\r
`;return Qp(l),{dxf:l,repairs:o}}function Qp(t){ev(Jb(t),!1,[])}function SS(t){const r=Number.parseInt(t.replace("#",""),16);return Number.isFinite(r)?r:0}function AD(t,r,s){if(!Number.isFinite(r)||!Number.isFinite(s)||r<=0||s<=0)throw new Error("A DXF page must have positive finite dimensions.");const o=[],l=(A,I)=>o.push(String(A),typeof I=="number"?Xu(I):I);let u=256;const g=()=>(u++).toString(16).toUpperCase(),p=vS(g,r,s),y=new Map;for(const A of t)if(A.kind==="polyline"&&A.dash?.some(I=>I>0)){const I=A.dash.map(L=>Xu(L)).join(",");y.has(I)||y.set(I,{name:`PDF_DASH_${y.size+1}`,pattern:A.dash})}const m=A=>A.trim()||"0",b=A=>{l(5,g()),l(330,p.modelSpace),l(100,"AcDbEntity"),l(67,0),l(410,"Model"),l(8,m(A.layer));const I=SS(A.color);(I>>16&255)<16&&(I>>8&255)<16&&(I&255)<16?l(62,7):(l(62,256),l(420,I)),A.opacity!==void 0&&A.opacity<1&&l(440,33554432|Math.round(Math.max(0,A.opacity)*255))};p.writeClasses(l),l(0,"SECTION"),l(2,"TABLES"),p.writeViewport(l);const f=p.beginTable(l,"LTYPE",3+y.size);for(const A of["BYBLOCK","BYLAYER","CONTINUOUS"])p.tableRecord(l,"LTYPE",f,"AcDbLinetypeTableRecord"),l(2,A),l(70,0),l(3,A==="CONTINUOUS"?"Solid line":""),l(72,65),l(73,0),l(40,0);for(const{name:A,pattern:I}of y.values()){const L=I.length%2?[...I,...I]:I;p.tableRecord(l,"LTYPE",f,"AcDbLinetypeTableRecord"),l(2,A),l(70,0),l(3,"Source PDF dash pattern"),l(72,65),l(73,L.length),l(40,L.reduce((N,x)=>N+Math.abs(x),0)),L.forEach((N,x)=>{l(49,x%2?-N:N),l(74,0)})}l(0,"ENDTAB");const v=[...new Set(["0",...t.map(A=>m(A.layer))])],E=p.beginTable(l,"LAYER",v.length);for(const A of v)p.tableRecord(l,"LAYER",E,"AcDbLayerTableRecord"),l(2,A),l(70,0),l(62,7),l(6,"CONTINUOUS"),l(290,1),l(370,-3),l(390,p.normalPlotStyle);l(0,"ENDTAB");const R=p.beginTable(l,"STYLE",1),T=p.tableRecord(l,"STYLE",R,"AcDbTextStyleTableRecord");l(2,Gu),l(70,0),l(40,0),l(41,1),l(50,0),l(71,0),l(42,2.5),l(3,"txt.shx"),l(4,""),l(0,"ENDTAB"),p.writeRemainingTables(l,T),l(0,"ENDSEC"),p.writeBlocks(l),l(0,"SECTION"),l(2,"ENTITIES");for(const A of t)if(A.kind==="polyline"){if(A.points.length<2)continue;l(0,"LWPOLYLINE"),b(A),l(370,A.lineWeight);const I=A.dash?.length?y.get(A.dash.map(L=>Xu(L)).join(",")):void 0;I&&l(6,I.name),l(100,"AcDbPolyline"),l(90,A.points.length),l(70,(A.closed?1:0)|(I?128:0));for(const L of A.points)l(10,L.x),l(20,L.y)}else if(A.kind==="hatch"){const I=A.loops.filter(L=>L.length>=3);if(!I.length)continue;l(0,"HATCH"),b(A),l(100,"AcDbHatch"),l(10,0),l(20,0),l(30,0),l(210,0),l(220,0),l(230,1),l(2,"SOLID"),l(70,1),l(71,0),l(91,I.length);for(const L of I){l(92,2),l(72,0),l(73,1),l(93,L.length);for(const N of L)l(10,N.x),l(20,N.y);l(97,0)}l(75,0),l(76,1),l(98,0)}else{if(!A.text.trim()||!(A.height>0))continue;const I=A.text.match(/[\s\S]{1,180}/g)??[];let L=0;for(const N of I){const x=L/A.text.length,q=(L+N.length)/A.text.length,C={x:A.start.x+(A.end.x-A.start.x)*x,y:A.start.y+(A.end.y-A.start.y)*x},P={x:A.start.x+(A.end.x-A.start.x)*q,y:A.start.y+(A.end.y-A.start.y)*q};l(0,"TEXT"),b(A),l(100,"AcDbText"),l(10,C.x),l(20,C.y),l(30,0),l(40,A.height),l(1,ES(N)),l(50,A.rotation),l(7,Gu),l(72,Math.hypot(P.x-C.x,P.y-C.y)>1e-8?5:0),l(11,P.x),l(21,P.y),l(31,0),l(100,"AcDbText"),l(73,0),L+=N.length}}l(0,"ENDSEC"),p.writeObjects(l),l(0,"EOF");const S=o.splice(0);return l(0,"SECTION"),l(2,"HEADER"),l(9,"$ACADVER"),l(1,"AC1018"),l(9,"$DWGCODEPAGE"),l(3,"ANSI_1252"),l(9,"$HANDSEED"),l(5,u.toString(16).toUpperCase()),l(9,"$INSUNITS"),l(70,4),l(9,"$MEASUREMENT"),l(70,1),l(9,"$INSBASE"),l(10,0),l(20,0),l(30,0),l(9,"$EXTMIN"),l(10,0),l(20,0),l(30,0),l(9,"$EXTMAX"),l(10,r),l(20,s),l(30,0),l(9,"$LIMMIN"),l(10,0),l(20,0),l(9,"$LIMMAX"),l(10,r),l(20,s),l(9,"$TILEMODE"),l(70,1),l(9,"$CTAB"),l(1,"Model"),l(9,"$CLAYER"),l(8,"0"),l(9,"$CELTYPE"),l(6,"BYLAYER"),l(9,"$TEXTSTYLE"),l(7,Gu),l(9,"$CECOLOR"),l(62,256),l(9,"$LTSCALE"),l(40,1),l(9,"$CELTSCALE"),l(40,1),l(9,"$PSLTSCALE"),l(70,0),l(0,"ENDSEC"),xS(`${o.concat(S).join(`\r
`)}\r
`)}const TS=["LTYPE","LAYER","STYLE","APPID","DIMSTYLE","BLOCK_RECORD"];function AS(t){const r=t.replace(/^\uFEFF/,"").split(/\r\n|\n|\r/);for(;r.at(-1)==="";)r.pop();if(!r.length||r.length%2!==0)throw new Error("DXF structural repair rejected: incomplete group-code/value pairs.");const s=[];for(let o=0;o<r.length;o+=2){const l=Number(r[o].trim());if(!/^\d+$/.test(r[o].trim())||!Number.isInteger(l))throw new Error(`DXF structural repair rejected: invalid group code at line ${o+1}.`);s.push({code:l,value:r[o+1]})}return s}function DS(t){return`${t.flatMap(({code:r,value:s})=>[String(r),s]).join(`\r
`)}\r
`}function NS(t){const r=AS(t),s=new Map;let o="",l=-1;for(let T=0;T<r.length;T+=1){const S=r[T];if(S.code===0&&S.value.trim().toUpperCase()==="SECTION"&&r[T+1]?.code===2){o=r[++T].value.trim().toUpperCase();continue}if(S.code===0&&S.value.trim().toUpperCase()==="ENDSEC"){o==="TABLES"&&(l=T),o="";continue}if(o!=="TABLES"||S.code!==0||S.value.trim().toUpperCase()!=="TABLE")continue;const A=r[T+1]?.code===2?r[T+1].value.trim().toUpperCase():"";if(!A)throw new Error("DXF structural repair rejected: a TABLES record has no table name.");let I=T+1;for(;I<r.length&&!(r[I].code===0&&r[I].value.trim().toUpperCase()==="ENDTAB");)I+=1;if(I>=r.length)throw new Error(`DXF structural repair rejected: ${A} table is missing ENDTAB.`);s.set(A,{start:T,end:I,name:A})}if(l<0)throw new Error("DXF structural repair rejected: TABLES section is missing ENDSEC.");for(const T of TS)if(!s.has(T))throw new Error(`DXF structural repair rejected: required ${T} symbol table is missing; re-save the source as a modern ASCII DXF.`);const u=new Set(r.filter(T=>T.code===5||T.code===105).map(T=>T.value.trim().toUpperCase()).filter(T=>/^[0-9A-F]+$/.test(T)));let g=0n;for(const T of u){const S=BigInt(`0x${T}`);S>g&&(g=S)}const p=()=>{do g+=1n;while(u.has(g.toString(16).toUpperCase()));const T=g.toString(16).toUpperCase();return u.add(T),T},y=(...T)=>{const S=[];for(let A=0;A<T.length;A+=2)S.push({code:Number(T[A]),value:String(T[A+1])});return S},m=[],b=T=>y(0,"TABLE",2,T,5,p(),330,"0",100,"AcDbSymbolTable",70,0,0,"ENDTAB"),f=()=>{const T=p();return y(0,"TABLE",2,"VPORT",5,T,330,"0",100,"AcDbSymbolTable",70,1,0,"VPORT",5,p(),330,T,100,"AcDbSymbolTableRecord",100,"AcDbViewportTableRecord",2,"*ACTIVE",70,0,10,0,20,0,11,1,21,1,12,0,22,0,13,0,23,0,14,10,24,10,15,10,25,10,16,0,26,0,36,1,17,0,27,0,37,0,40,1e3,41,1,42,50,43,0,44,0,50,0,51,0,71,0,72,1e3,73,1,74,3,75,0,76,0,77,0,78,0,281,0,0,"ENDTAB")},v=["VPORT","VIEW","UCS"].filter(T=>!s.has(T));for(const T of v){const S=T==="VPORT"?f():b(T);r.splice(l,0,...S),l+=S.length,m.push(T)}const E=s.get("VPORT");if(E){let T=!1;for(let S=E.start+1;S<E.end;S+=1){if(r[S].code!==0||r[S].value.trim().toUpperCase()!=="VPORT")continue;let A=S+1;for(;A<E.end&&r[A].code!==0;)A+=1;if(r.slice(S,A).some(I=>I.code===2&&I.value.trim().toUpperCase()==="*ACTIVE")){T=!0;break}S=A-1}if(!T){const S=r.findIndex((x,q)=>q>E.start&&q<E.end&&x.code===0),A=r.slice(E.start+1,S).find(x=>x.code===5)?.value.trim();if(!A)throw new Error("DXF structural repair rejected: VPORT table header has no handle.");const I=r.findIndex((x,q)=>q>E.start&&q<S&&x.code===70);I<0?r.splice(S,0,{code:70,value:"1"}):r[I].value=String(Number(r[I].value)+1);const L=y(0,"VPORT",5,p(),330,A,100,"AcDbSymbolTableRecord",100,"AcDbViewportTableRecord",2,"*ACTIVE",70,0,10,0,20,0,11,1,21,1,12,0,22,0,13,0,23,0,14,10,24,10,15,10,25,10,16,0,26,0,36,1,17,0,27,0,37,0,40,1e3,41,1,42,50,43,0,44,0,50,0,51,0,71,0,72,1e3,73,1,74,3,75,0,76,0,77,0,78,0,281,0),N=r.findIndex((x,q)=>q>E.start&&x.code===0&&x.value.trim().toUpperCase()==="ENDTAB");r.splice(N,0,...L),m.push("VPORT:*ACTIVE")}}if(!m.length)return{dxf:t,addedTables:m};const R=DS(r);return Qp(R),{dxf:R,addedTables:m}}function fo(t){if(t.byteLength>50*1024*1024)throw new Error("DXF repair limit is 50 MB per file. The original file was not changed.");let r="";const s=t[0]===239&&t[1]===187&&t[2]===191?3:0;for(let p=s;p<t.length;p+=16384)r+=String.fromCharCode(...t.subarray(p,p+16384));if(r.startsWith("AutoCAD Binary DXF"))throw new Error("Binary DXF cannot be repaired in this browser. Save an ASCII DXF copy in AutoCAD first.");const o=tv(r),l=NS(o.dxf);if(!o.repairs.length&&!l.addedTables.length)return{content:t,repairs:[],addedTables:[]};const u=l.addedTables.length?l.dxf:o.dxf,g=new Uint8Array(u.length);for(let p=0;p<u.length;p+=1)g[p]=u.charCodeAt(p);return{content:g,repairs:o.repairs,addedTables:l.addedTables}}function CS(){const[t,r]=j.useState(""),[s,o]=j.useState(!1),[l,u]=j.useState(!1),g=j.useRef(null);async function p(y){o(!0),u(!1),r("");try{const m=fo(new Uint8Array(await y.arrayBuffer())),b=new Blob([new Uint8Array(m.content)],{type:"application/dxf"}),f=URL.createObjectURL(b),v=document.createElement("a");v.href=f,v.download="REPAIRED_DRAWING.dxf",document.body.appendChild(v),v.click(),v.remove(),window.setTimeout(()=>URL.revokeObjectURL(f),1e4),r(`${m.repairs.length} symbol-table name(s) repaired; validated copy downloaded. Original file unchanged. AutoCAD open test still required.`)}catch(m){u(!0),r(m instanceof Error?m.message:"DXF repair failed. No download was created.")}finally{o(!1)}}return c.jsxs("div",{className:"dxf-repair-control",children:[c.jsx("button",{className:"btn",type:"button",disabled:s,onClick:()=>g.current?.click(),children:s?"Checking DXF…":"Repair an existing DXF"}),c.jsx("input",{ref:g,type:"file",accept:".dxf",disabled:s,"aria-label":"DXF to repair",hidden:!0,onChange:y=>{const m=y.target.files?.[0];y.target.value="",m&&p(m)}}),c.jsx("p",{children:"Local only · Repairs blank ordinary STYLE/DIMSTYLE names and preserves anonymous SHX shape-font STYLE records as DXF requires. Geometry, layers and SHX definitions stay unchanged. Maximum 50 MB."}),t&&c.jsx("p",{role:l?"alert":"status",children:t})]})}const zi=["itemTag","description","equipmentName","equipmentType","nominalDiameter","fluidService","lineSpec","fromTag","toTag","notes"];function lo(t){if(!Array.isArray(t)||t.length>64)throw new Error("Use at most 64 explicit attribute rules.");const r=new Set;return t.map(s=>{const o=s,l=typeof o?.attributeTag=="string"?o.attributeTag.trim().toUpperCase():"";if(!/^[A-Z][A-Z0-9_-]{0,63}$/.test(l)||r.has(l))throw new Error("Attribute tags must be unique, nonblank CAD field names (for example TAG_NO).");if(!zi.includes(o.edeField)||!["tag","text","number"].includes(o.valueType)||!["inside","above","below"].includes(o.textZone))throw new Error(`Attribute rule ${l} has an unsupported field, value type or text zone.`);return r.add(l),{attributeTag:l,edeField:o.edeField,valueType:o.valueType,textZone:o.textZone}})}function RS(t){const r=new Map;for(const s of t){const o=s.itemTag.trim().toUpperCase();if(!o)continue;const l=r.get(o)??new Set;l.add(s.stableId.toUpperCase()),r.set(o,l)}return[...r].filter(([,s])=>s.size>1).map(([s])=>s).sort()}const av=t=>`pid-cad-attribute-rules:v1:${t||"legends-default"}`;function vp(t){const r=localStorage.getItem(av(t));return r?lo(JSON.parse(r)):[]}function _S(t,r){const s=new Map(lo(t).map(o=>[o.attributeTag,o]));for(const o of lo(r))s.set(o.attributeTag,o);return lo([...s.values()])}function IS(t,r){return _S(vp(`${t}:legends-default`),r?vp(`${t}:${r}`):[])}function LS({scope:t}){const[r,s]=j.useState(()=>{try{return vp(t)}catch{return[]}}),[o,l]=j.useState(""),[u,g]=j.useState(!1);function p(y,m){s(b=>b.map((f,v)=>v===y?{...f,...m}:f)),g(!0),l("Unsaved changes: save these rules before downloading a runner.")}return c.jsxs("details",{className:"runner-group-hint",children:[c.jsx("summary",{children:"Block attributes · Arial Narrow text"}),c.jsx("p",{children:"Final text keeps its imported height and position. AutoCAD must have Arial Narrow installed. Global Legends attribute rules are inherited by every project automatically. Rules saved here override the same attribute tags only for this scope. No proven value means review—not guessing."}),r.map((y,m)=>c.jsxs("fieldset",{style:{marginBlock:8},children:[c.jsxs("legend",{children:["Attribute rule ",m+1]}),c.jsxs("label",{children:["Block field ",c.jsx("input",{"aria-label":`Attribute tag ${m+1}`,value:y.attributeTag,onChange:b=>p(m,{attributeTag:b.target.value})})]}),c.jsxs("label",{children:["EDE value ",c.jsx("select",{value:y.edeField,onChange:b=>p(m,{edeField:b.target.value}),children:zi.map(b=>c.jsx("option",{children:b},b))})]}),c.jsxs("label",{children:["Expected type ",c.jsxs("select",{value:y.valueType,onChange:b=>p(m,{valueType:b.target.value}),children:[c.jsx("option",{value:"tag",children:"Tag"}),c.jsx("option",{value:"text",children:"Text"}),c.jsx("option",{value:"number",children:"Number"})]})]}),c.jsxs("label",{children:["PDF text location ",c.jsxs("select",{value:y.textZone,onChange:b=>p(m,{textZone:b.target.value}),children:[c.jsx("option",{value:"inside",children:"Inside symbol"}),c.jsx("option",{value:"above",children:"Above symbol"}),c.jsx("option",{value:"below",children:"Below symbol"})]})]}),c.jsx("button",{className:"btn subtle danger",type:"button",onClick:()=>{s(b=>b.filter((f,v)=>v!==m)),g(!0),l("Save to apply the removal.")},children:"Remove rule"})]},m)),c.jsx("button",{className:"btn subtle",type:"button",onClick:()=>{s(y=>[...y,{attributeTag:"TAG_NO",edeField:"itemTag",valueType:"tag",textZone:"above"}]),g(!0),l("Save rules before downloading a runner.")},disabled:r.length>=64,children:"Add attribute rule"})," ",c.jsx("button",{className:"btn primary",type:"button",disabled:!u,onClick:()=>{try{const y=lo(r);localStorage.setItem(av(t),JSON.stringify(y)),s(y),g(!1),l("Rules saved locally for this mapping scope.")}catch(y){l(y instanceof Error?y.message:"Rules could not be saved.")}},children:"Save rules"}),o&&c.jsx("p",{role:"status",children:o})]})}const Ay=128,ta=1e-9;function Si(t,r,s){return(r[0]-t[0])*(s[1]-t[1])-(r[1]-t[1])*(s[0]-t[0])}function Zl(t,r,s){return Math.abs(Si(t,r,s))<=ta&&s[0]>=Math.min(t[0],r[0])-ta&&s[0]<=Math.max(t[0],r[0])+ta&&s[1]>=Math.min(t[1],r[1])-ta&&s[1]<=Math.max(t[1],r[1])+ta}function PS(t,r,s,o){const l=Si(t,r,s),u=Si(t,r,o),g=Si(s,o,t),p=Si(s,o,r);return(l>ta&&u<-ta||l<-ta&&u>ta)&&(g>ta&&p<-ta||g<-ta&&p>ta)?!0:Math.abs(l)<=ta&&Zl(t,r,s)||Math.abs(u)<=ta&&Zl(t,r,o)||Math.abs(g)<=ta&&Zl(s,o,t)||Math.abs(p)<=ta&&Zl(s,o,r)}function kS(t){return t.reduce((r,s,o)=>{const l=t[(o+1)%t.length];return r+s[0]*l[1]-l[0]*s[1]},0)/2}function vs(t){const r=t.split(";").map(o=>o.trim()).filter(Boolean);if(r.length<3||r.length>Ay)throw new Error(`Enter 3-${Ay} valve-body outline points.`);const s=r.map((o,l)=>{const u=o.split(",").map(p=>p.trim());if(u.length!==2||!u[0]||!u[1])throw new Error(`Mask point ${l+1} must be written as X,Y.`);const g=[Number(u[0]),Number(u[1])];if(!g.every(Number.isFinite))throw new Error(`Mask point ${l+1} must contain finite X,Y values.`);return g});if(s.some((o,l)=>{const u=s[(l+1)%s.length];return Math.hypot(o[0]-u[0],o[1]-u[1])<=ta}))throw new Error("The valve mask outline cannot contain duplicate adjacent points.");for(let o=0;o<s.length;o+=1){const l=(o+1)%s.length;for(let u=o+1;u<s.length;u+=1){const g=(u+1)%s.length;if(!(o===u||l===u||g===o)&&PS(s[o],s[l],s[u],s[g]))throw new Error("The valve mask outline must not cross or touch itself.")}}if(Math.abs(kS(s))<=ta)throw new Error("The valve mask outline must enclose an area.");return s}function OS(t){return`(${t.map(([r,s])=>`(${r} ${s})`).join(" ")})`}const Ep=["PFD","P&ID","Data sheet"],ms=["A0","A1","A2","A3","A4"],nv="pid-mapping-studio:cad-standards:v1";function wp(){return{schemaVersion:"1.0.0",companyDefaults:{PFD:"A1","P&ID":"A1","Data sheet":"A4"},companyItems:[],projects:{},reviewCandidates:[],auditTrail:[]}}function jS(){return wp()}function ws(t,r,s){return{id:`audit-${globalThis.crypto.randomUUID()}`,at:new Date().toISOString(),action:t,detail:r,...s?{projectName:s}:{}}}function xp(t){if(!t||typeof t!="object")return!1;const r=t;return!!(typeof r.id=="string"&&typeof r.name=="string"&&typeof r.summary=="string"&&typeof r.sourceFile=="string"&&["titleBlock","layer","textStyle","linetype","dimensionStyle","symbol","directionArrow","legend"].includes(String(r.category))&&["extracted-dwg","approved-source-drawing","synthetic-demo"].includes(String(r.sourceKind))&&["company","project"].includes(String(r.scope))&&["reviewed","needs-review"].includes(String(r.reviewStatus))&&typeof r.canPromote=="boolean"&&Array.isArray(r.fields)&&r.fields.every(s=>typeof s?.label=="string"&&typeof s?.value=="string")&&(r.sheetSize===void 0||ms.includes(r.sheetSize))&&(r.scope!=="project"||typeof r.projectId=="string"&&typeof r.projectName=="string"))}function qS(t){if(!t||typeof t!="object")return!1;const r=t;return!!(typeof r.id=="string"&&xp(r.item)&&["company","project","unclassified"].includes(String(r.proposedScope))&&typeof r.sourceGroup=="string"&&["needs-review","approved","dismissed"].includes(String(r.status))&&(r.proposedScope==="company"||typeof r.projectId=="string"&&typeof r.projectName=="string"))}function rv(t){if(!t||typeof t!="object")return!1;const r=t;return r.schemaVersion!=="1.0.0"||!r.companyDefaults||!r.companyItems||!Array.isArray(r.companyItems)||!r.projects||typeof r.projects!="object"||r.reviewCandidates!==void 0&&!Array.isArray(r.reviewCandidates)||!Array.isArray(r.auditTrail)||!Ep.every(s=>ms.includes(r.companyDefaults[s]))||!r.companyItems.every(s=>xp(s)&&s.scope==="company")||!(r.reviewCandidates??[]).every(s=>qS(s))||!r.auditTrail.every(s=>!!(s&&typeof s.id=="string"&&typeof s.at=="string"&&typeof s.action=="string"&&typeof s.detail=="string"))?!1:Object.entries(r.projects).every(([s,o])=>!!(s&&o&&typeof o.projectName=="string"&&o.defaults&&Object.entries(o.defaults).every(([l,u])=>Ep.includes(l)&&ms.includes(u))&&Array.isArray(o.items)&&o.items.every(l=>xp(l)&&l.scope==="project"&&l.projectId===s)))}const Ii="cad-standards-changed";function Li(t){if(!rv(t))throw new Error("CAD standards could not be saved because the library data is invalid.");try{window.localStorage.setItem(nv,JSON.stringify(t))}catch{throw new Error("This browser could not save the CAD standards locally. Export or back up the library before leaving this page.")}typeof window.dispatchEvent=="function"&&window.dispatchEvent(new Event(Ii))}function jn(){let t;try{t=window.localStorage.getItem(nv)}catch{throw new Error("This browser could not read its local CAD standards library.")}if(t===null){const y=wp();return Li(y),y}let r;try{r=JSON.parse(t)}catch{throw new Error("The locally saved CAD standards library is not valid JSON. It was left unchanged.")}if(!rv(r))throw new Error("The locally saved CAD standards library has invalid fields. It was left unchanged.");const s={...r,reviewCandidates:r.reviewCandidates??[]},o=wp(),l=o.companyItems.filter(y=>!s.companyItems.some(m=>m.id===y.id)),u=new Set(s.reviewCandidates.map(y=>y.id)),g=o.reviewCandidates.filter(y=>!u.has(y.id));if(!l.length&&!g.length)return s;const p={...s,companyItems:[...s.companyItems,...l],reviewCandidates:[...s.reviewCandidates,...g],auditTrail:[...s.auditTrail,ws("Source mappings added to review queue",`${g.length} anonymized source mappings were added as pending review. Existing approvals, dismissals, and project settings were preserved.`)]};return Li(p),p}function sv(t,r,s){const o=[...t.companyItems.map(g=>({item:g,scopePriority:0})),...r?(t.projects[r]?.items??[]).map(g=>({item:g,scopePriority:2})):[]],l=new Map;for(const{item:g,scopePriority:p}of o){if(!["layer","textStyle","linetype","dimensionStyle"].includes(g.category)||g.sourceKind!=="extracted-dwg"||g.reviewStatus!=="reviewed")continue;const y=R=>g.fields.find(T=>T.label===R)?.value?.trim()??"",m=y("CAD name"),b=y("Source discipline");if(!m)throw new Error(`Reviewed Legends Library ${g.category} standard "${g.name}" has no CAD name. Re-extract it before generating the runner.`);if(!["Shared",s].includes(b))continue;const f=y("Extracted details"),v=`${g.category}:${m.toUpperCase()}`,E=l.get(v)??[];E.push({item:g,priority:p+(b===s?1:0),cadName:m,sourceDiscipline:b,detail:f}),l.set(v,E)}const u=[];for(const g of l.values()){const p=Math.max(...g.map(b=>b.priority)),y=g.filter(b=>b.priority===p).sort((b,f)=>b.item.id.localeCompare(f.item.id));if(new Set(y.map(b=>b.detail)).size>1){const b=y[0];throw new Error(`Conflicting reviewed Legends Library ${b.item.category} standards named "${b.cadName}" for ${b.sourceDiscipline}. Resolve the duplicate before generating the runner.`)}u.push(y[0].item)}return u.sort((g,p)=>g.category.localeCompare(p.category)||g.name.localeCompare(p.name))}function MS(t,r,s){const o=sv(t,r,s),l=(p,y)=>p.fields.find(m=>m.label===y)?.value?.trim()??"";if(!o.some(p=>p.category==="layer")||!o.some(p=>p.category==="textStyle"&&/(?:^|;)font=(?:[^;]*[\\/])?arial(?:n|narrow)(?:\.ttf)?(?:;|$)/i.test(l(p,"Extracted details"))))throw new Error("LEGENDS_LIBRARY_INCOMPLETE: reviewed CAD layers and Arial Narrow text styles are required. Import/review the private Legends Library once in this browser; company approvals then apply to every project automatically. No approximate runner was downloaded.");const u=new Set(o.map(p=>l(p,"Source drawing ID")).filter(Boolean)),g=t.reviewCandidates.filter(p=>p.status==="needs-review"&&["layer","textStyle","linetype","dimensionStyle"].includes(p.item.category)&&u.has(l(p.item,"Source drawing ID"))&&(p.proposedScope!=="project"||p.projectId===r)&&["Shared",s].includes(l(p.item,"Source discipline")));if(g.length)throw new Error(`LEGENDS_LIBRARY_INCOMPLETE: ${g.length} standard record(s) from the active Legends source still need review. Existing approvals were preserved; no partial standards runner was downloaded.`);return o}function $S(t,r){return t.some(s=>s.category==="titleBlock"&&s.reviewStatus==="reviewed"&&(s.sheetSize===r||s.fields.some(o=>o.label==="Sheet size"&&o.value===r)))}function FS(t,r,s){if(t.companyDefaults[r]===s)return t;if(!$S(t.companyItems,s))throw new Error(`Approve a company title-block mapping for ${s} before making it a company default.`);return{...t,companyDefaults:{...t.companyDefaults,[r]:s},auditTrail:[ws("Company sheet-size default changed",`${r} changed to ${s} after an approved company title-block mapping was available.`),...t.auditTrail]}}function uc(t,r,s,o=[],l){const u=t.reviewCandidates.find(E=>E.id===r);if(!u||u.status!=="needs-review")throw new Error("The selected source mapping is no longer awaiting review.");if(s==="company"&&u.proposedScope!=="company")throw new Error("Only a source classified for the Legends Library can be approved there.");if(s==="project"&&u.proposedScope==="company")throw new Error("Legends Library source mappings must be approved to the Legends Library.");if(l&&!(u.item.sourceKind==="extracted-dwg"&&["symbol","directionArrow"].includes(u.item.category)&&["symbol","directionArrow"].includes(l)))throw new Error("Only an extracted CAD block can be reviewed as a Direction Arrow or a standard symbol.");const g=l??u.item.category;let p=[...u.item.fields.filter(E=>!o.some(R=>R.label===E.label)),...o];if(g==="directionArrow"&&(p=p.filter(E=>!["Fallback category","Target CAD layer","Wipeout mask boundary"].includes(E.label))),g==="symbol"&&u.item.sourceKind==="extracted-dwg"&&(!p.some(E=>E.label==="Fallback category"&&E.value.trim())||!p.some(E=>E.label==="Block asset ID"&&E.value.trim())))throw new Error("A fallback category and locally extracted block file are required before approving this symbol.");if(g==="symbol"&&u.item.sourceKind==="extracted-dwg"&&p.find(E=>E.label==="Fallback category")?.value.trim().toLowerCase()==="valve"){const E=p.find(R=>R.label==="Wipeout mask boundary")?.value??"";try{vs(E)}catch(R){throw new Error(`A reviewed valve-body mask outline is required before approving this valve. ${R instanceof Error?R.message:"Check the X,Y point list."}`)}}if(g==="symbol"&&u.item.sourceKind==="extracted-dwg"){const E=p.find(A=>A.label==="Target CAD layer")?.value.trim()??"",R=p.find(A=>A.label==="Source discipline")?.value.trim()??"";if(!(s==="company"?t.companyItems:[...u.projectId?t.projects[u.projectId]?.items??[]:[],...t.companyItems]).some(A=>{if(A.category!=="layer"||A.sourceKind!=="extracted-dwg"||A.reviewStatus!=="reviewed")return!1;const I=A.fields.find(x=>x.label==="CAD name")?.value.trim()??"",L=A.fields.find(x=>x.label==="Source discipline")?.value.trim()??"",N=R==="Shared"?L==="Shared":L==="Shared"||L===R;return E&&E.toUpperCase()!=="0"&&I.toLowerCase()===E.toLowerCase()&&N}))throw new Error("Approve a compatible non-zero CAD layer before approving this symbol. Layer 0 cannot be used for block placement.")}const y={...u.item,category:g,fields:p,scope:s,reviewStatus:"reviewed",canPromote:!1,...s==="project"?{projectId:u.projectId,projectName:u.projectName}:{projectId:void 0,projectName:void 0}};let m=t.companyItems,b=t.projects;if(s==="company")m=[...t.companyItems.filter(E=>E.id!==y.id),y];else{const E=u.projectId,R=u.projectName;if(!E||!R)throw new Error("The isolated project scope is not available for this mapping.");const T=t.projects[E]??{projectName:R,defaults:{},items:[]};b={...t.projects,[E]:{...T,projectName:R,items:[...T.items.filter(S=>S.id!==y.id),y]}}}const f=t.reviewCandidates.map(E=>E.id===r?{...E,status:"approved"}:E),v=s==="company"?"Legends Library":`isolated ${u.projectName} library`;return{...t,companyItems:m,projects:b,reviewCandidates:f,auditTrail:[ws("Source mapping approved",`${g} mapping ${u.item.name} was approved to ${v}.`,u.projectName),...t.auditTrail]}}const Sp={EQUIP:{layerName:"EQUIP",fallbackCategory:"equipment"},F_EQUIP:{layerName:"f_Equip",fallbackCategory:"equipment"},F_INST:{layerName:"f_Inst",fallbackCategory:"instrument"},F_PIPE_INLINE:{layerName:"f_Pipe_Inline",fallbackCategory:"inline component"}};function Tp(t,r){return t.item.fields.find(s=>s.label===r)?.value.trim()??""}function US(t,r,s){return[...t.filter(o=>o.label!==r),{label:r,value:s}]}function BS(t){const o=Tp(t,"Extracted details").match(/(?:^|;)sourceLayer=([^;]*)/i)?.[1]??Tp(t,"Source insert layer(s)");return[...new Set(o.split(",").map(l=>l.trim().toUpperCase()).filter(Boolean))]}function hs(t){return t.fields.find(r=>r.label==="CAD name")?.value.trim()??""}function zS(t){return t.fields.find(r=>r.label==="Source drawing ID")?.value.trim()??""}function Dy(t){return t.fields.find(r=>r.label==="Extracted details")?.value.trim()??""}function ov(t){return t.fields.find(r=>r.label==="Source discipline")?.value.trim()??""}function YS(t,r){return t.category==="layer"&&t.sourceKind==="extracted-dwg"&&t.reviewStatus==="reviewed"&&t.scope==="company"&&hs(t).toUpperCase()===r.toUpperCase()&&ov(t).toUpperCase()==="SHARED"}function HS(t,r,s){const o=new Set(r),l={unsupportedLayer:0,ambiguousLayer:0,missingAsset:0,missingLayer:0,invalidCandidate:0},u=t.reviewCandidates.filter(v=>v.status==="needs-review"&&v.proposedScope==="company"&&o.has(v.sourceGroup)),g=new Map,p=[];for(const v of u){if(v.item.category!=="symbol"||v.item.sourceKind!=="extracted-dwg")continue;const E=BS(v);if(E.length!==1){l.ambiguousLayer+=E.length>1?1:0,l.unsupportedLayer+=E.length===0?1:0;continue}const R=E[0].toUpperCase(),T=Sp[R];if(!T){l.unsupportedLayer+=1;continue}const S=Tp(v,"Block asset ID");if(!S||!s.has(S)){l.missingAsset+=1;continue}const A=`${v.sourceGroup}|${R}`;g.set(A,{sourceId:v.sourceGroup,layerName:T.layerName}),p.push({candidateId:v.id,sourceId:v.sourceGroup,layerKey:A,fallbackCategory:T.fallbackCategory,blockAssetId:S})}let y=t;const m=new Map;let b=0;for(const[v,E]of g){const R=y.companyItems.find(A=>A.category==="layer"&&A.sourceKind==="extracted-dwg"&&A.reviewStatus==="reviewed"&&zS(A)===E.sourceId&&hs(A).toUpperCase()===E.layerName.toUpperCase());if(R){const A={...R,fields:US(R.fields,"Source discipline","Shared")};y={...y,companyItems:y.companyItems.map(I=>I.id===R.id?A:I),reviewCandidates:y.reviewCandidates.map(I=>I.id===R.id?{...I,item:A}:I)},ov(R).toUpperCase()!=="SHARED"&&(b+=1),m.set(v,hs(A));continue}const T=y.reviewCandidates.find(A=>A.status==="needs-review"&&A.proposedScope==="company"&&A.sourceGroup===E.sourceId&&A.item.category==="layer"&&A.item.sourceKind==="extracted-dwg"&&hs(A.item).toUpperCase()===E.layerName.toUpperCase()),S=y.companyItems.find(A=>YS(A,E.layerName));if(S){const A=T?Dy(T.item):"",I=Dy(S);if(!T||A&&A===I){m.set(v,hs(S));continue}l.invalidCandidate+=1;continue}if(!T){l.missingLayer+=1;continue}try{y=uc(y,T.id,"company",[{label:"Source discipline",value:"Shared"}]);const A=y.companyItems.find(L=>L.id===T.item.id),I=hs(A||T.item);m.set(v,I),b+=1}catch{l.invalidCandidate+=1}}let f=0;for(const v of p){const E=m.get(v.layerKey);if(!E){l.missingLayer+=1;continue}try{y=uc(y,v.candidateId,"company",[{label:"Source discipline",value:"Shared"},{label:"Fallback category",value:v.fallbackCategory},{label:"Target CAD layer",value:E}]),f+=1}catch{l.invalidCandidate+=1}}return(b||f)&&(y={...y,auditTrail:[ws("Categorized CAD source batch approved",`${b} placement layer(s) and ${f} layer-matched symbol(s) approved for shared PFD/P&ID use.`),...t.auditTrail]}),{library:y,approvedLayers:b,approvedSymbols:f,skipped:l}}function VS(t,r,s){const o=t.companyItems.find(b=>b.id===r),l=Object.entries(t.projects).find(([,b])=>b.items.some(f=>f.id===r)),u=o??l?.[1].items.find(b=>b.id===r);if(!u||u.reviewStatus!=="reviewed")throw new Error("The selected approved CAD mapping is no longer available.");if(u.category!=="symbol"||u.sourceKind!=="extracted-dwg")throw new Error("Only reviewed extracted symbol mappings can be updated here.");const g=[...u.fields.filter(b=>!s.some(f=>f.label===b.label)),...s];if(g.find(b=>b.label==="Fallback category")?.value.trim().toLowerCase()==="valve")try{vs(g.find(b=>b.label==="Wipeout mask boundary")?.value??"")}catch(b){throw new Error(`A reviewed valve-body mask outline is required. ${b instanceof Error?b.message:"Check the X,Y point list."}`)}const p={...u,fields:g},y=o?t.companyItems.map(b=>b.id===r?p:b):t.companyItems,m=l?{...t.projects,[l[0]]:{...l[1],items:l[1].items.map(b=>b.id===r?p:b)}}:t.projects;return{...t,companyItems:y,projects:m,auditTrail:[ws("Reviewed valve mask updated",`The approved symbol mapping ${u.name} received a reviewed Wipeout mask outline.`,u.projectName),...t.auditTrail]}}function GS(t,r){const s=t.reviewCandidates.find(o=>o.id===r);if(!s||s.status!=="needs-review")throw new Error("The selected source mapping is no longer awaiting review.");return{...t,reviewCandidates:t.reviewCandidates.map(o=>o.id===r?{...o,status:"dismissed"}:o),auditTrail:[ws("Source mapping dismissed",`${s.item.category} mapping ${s.item.name} was dismissed from the review queue.`,s.projectName),...t.auditTrail]}}function XS(t,r,s,o,l){if(!r.trim()||!s.trim())throw new Error("Choose a project before saving its title-block override.");const u=t.projects[r]??{defaults:{},items:[]},g={...u.defaults,[o]:l},p=[...t.projects[r]?.items??[],...t.companyItems].find(f=>f.category==="titleBlock"&&f.reviewStatus==="reviewed"&&(f.sheetSize===l||f.fields.some(v=>v.label==="Sheet size"&&v.value===l)));if(!p)throw new Error(`Approve a title-block mapping for ${l} before saving this project default.`);const y=`project-default-${o.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,m={...p,id:y,name:`${l} · ${o} project default`,summary:`Project-only choice for ${o}. The company default remains ${t.companyDefaults[o]}.`,scope:"project",projectId:r,projectName:s,canPromote:!1,fields:[...p.fields,{label:"Override purpose",value:o},{label:"Project choice",value:l},{label:"Company default",value:t.companyDefaults[o]}]};return{...t,projects:{...t.projects,[r]:{projectName:s,defaults:g,items:[...u.items.filter(f=>f.id!==y),m]}},auditTrail:[ws("Project title-block override saved",`${o} set to ${l}; company default remains ${t.companyDefaults[o]}. Other project libraries are unchanged.`,s),...t.auditTrail]}}const Wu=4294967295,WS=(()=>{const t=new Uint32Array(256);for(let r=0;r<t.length;r+=1){let s=r;for(let o=0;o<8;o+=1)s=s&1?3988292384^s>>>1:s>>>1;t[r]=s>>>0}return t})();function Ku(t,r){const s=new Uint8Array(t);return r(new DataView(s.buffer)),s}function Ny(t){return t.buffer instanceof ArrayBuffer?new Uint8Array(t.buffer,t.byteOffset,t.byteLength):t.slice().buffer}function KS(t,r){if(t.length===0)throw new Error("The runner ZIP contains no files.");if(t.length>65535)throw new Error("The local ZIP cannot contain more than 65,535 files.");const s=new TextEncoder,o=[],l=[];let u=0,g=0;for(const[y,m]of t.entries()){const b=s.encode(m.path),f=m.content.byteLength;if(!b.length||b.length>65535)throw new Error(`A runner ZIP path is empty or too long: ${m.path||"(empty path)"}`);if(f>Wu)throw new Error(`A file is too large for a standard ZIP archive: ${m.path}`);if(u+30+b.length+f>Wu)throw new Error("The runner ZIP is larger than the supported 4 GB ZIP limit.");let v=4294967295;for(let S=0;S<f;S+=1){const A=m.content[S];v=WS[(v^A)&255]^v>>>8}const E=(v^4294967295)>>>0,R=Ku(30+b.length,S=>{S.setUint32(0,67324752,!0),S.setUint16(4,20,!0),S.setUint16(6,2048,!0),S.setUint16(8,0,!0),S.setUint16(10,0,!0),S.setUint16(12,33,!0),S.setUint32(14,E,!0),S.setUint32(18,f,!0),S.setUint32(22,f,!0),S.setUint16(26,b.length,!0),S.setUint16(28,0,!0),new Uint8Array(S.buffer,30,b.length).set(b)});o.push(R,Ny(m.content));const T=Ku(46+b.length,S=>{S.setUint32(0,33639248,!0),S.setUint16(4,20,!0),S.setUint16(6,20,!0),S.setUint16(8,2048,!0),S.setUint16(10,0,!0),S.setUint16(12,0,!0),S.setUint16(14,33,!0),S.setUint32(16,E,!0),S.setUint32(20,f,!0),S.setUint32(24,f,!0),S.setUint16(28,b.length,!0),S.setUint16(30,0,!0),S.setUint16(32,0,!0),S.setUint16(34,0,!0),S.setUint16(36,0,!0),S.setUint32(38,0,!0),S.setUint32(42,u,!0),new Uint8Array(S.buffer,46,b.length).set(b)});if(l.push(T),g+=T.length,u+=R.length+f,g>Wu)throw new Error("The runner ZIP index is larger than the supported 4 GB ZIP limit.")}const p=Ku(22,y=>{y.setUint32(0,101010256,!0),y.setUint16(4,0,!0),y.setUint16(6,0,!0),y.setUint16(8,t.length,!0),y.setUint16(10,t.length,!0),y.setUint32(12,g,!0),y.setUint32(16,u,!0),y.setUint16(20,0,!0)});return new Blob([...o,...l.map(Ny),p],{type:"application/zip"})}function ZS(t){return KS(t)}function QS(t,r){return typeof Worker>"u"?Promise.reject(new Error("This browser cannot prepare a large runner ZIP in the background. Open the app in current Chrome or Edge and retry.")):new Promise((s,o)=>{let l;try{l=new Worker(new URL("/pid-mapping-studio-app/assets/zip-binary.worker-BYy3I0Xl.js",import.meta.url),{type:"module"})}catch{o(new Error("The background ZIP worker could not start. Refresh the app and retry in Chrome or Edge."));return}let u=!1;const g=window.setTimeout(()=>{p(new Error("Runner ZIP preparation exceeded 10 minutes. The current download was not created; try a smaller PDF batch."))},600*1e3),p=(y,m)=>{u||(u=!0,window.clearTimeout(g),l.terminate(),y?o(y):m?s(m):o(new Error("The background ZIP worker returned no download file.")))};l.onmessage=y=>{y.data.type==="progress"&&y.data.progress?r?.(y.data.progress):y.data.type==="complete"&&y.data.blob?p(void 0,y.data.blob):y.data.type==="error"&&p(new Error(y.data.message||"Runner ZIP preparation failed."))},l.onerror=y=>{y.preventDefault(),p(new Error(y.message||"The background ZIP worker failed."))};try{const y=new Set,m=t.map(b=>{let f,v=b.content.byteOffset,E=b.content.byteLength;if(b.content.buffer instanceof ArrayBuffer)f=b.content.buffer;else{const R=new Uint8Array(b.content);f=R.buffer,v=0,E=R.byteLength}return y.add(f),{path:b.path,buffer:f,byteOffset:v,byteLength:E}});l.postMessage({files:m},[...y])}catch(y){p(y instanceof Error?y:new Error("Runner files could not be sent to the ZIP worker."))}})}function JS(t,r,s){return t.filter(o=>(o.discipline===r||o.discipline==="Shared")&&(!s||o.category==="company-standard"||o.projectLabel===s))}const eT="pid-mapping-studio-local-cad-library",tT=3,Fn="source-drawings",Un="extracted-block-assets",Yr="project-title-blocks",iv=100*1024*1024;function aT(t,r){if(!/\.dwg$/i.test(t.trim()))throw new Error("Upload a standalone AutoCAD DWG title block. Save a DWT as DWG first.");if(r.byteLength>iv)throw new Error("The project title block is larger than the 100 MB local upload limit.");const s=new TextDecoder().decode(r.subarray(0,6));if(!/^AC10\d{2}$/.test(s))throw new Error("This file does not have a recognized AutoCAD DWG header.")}function Sn(){return typeof indexedDB>"u"?Promise.reject(new Error("This browser does not support local drawing-library storage.")):new Promise((t,r)=>{const s=indexedDB.open(eT,tT);s.onupgradeneeded=()=>{const o=s.result;o.objectStoreNames.contains(Fn)||o.createObjectStore(Fn,{keyPath:"id"}),o.objectStoreNames.contains(Un)||o.createObjectStore(Un,{keyPath:"id"}),o.objectStoreNames.contains(Yr)||o.createObjectStore(Yr,{keyPath:"projectId"})},s.onsuccess=()=>t(s.result),s.onerror=()=>r(s.error??new Error("The local drawing library could not be opened.")),s.onblocked=()=>r(new Error("The local drawing library is busy in another browser tab. Close the other tab and try again."))})}async function pc(){const t=await Sn();try{return await new Promise((r,s)=>{const l=t.transaction(Fn,"readonly").objectStore(Fn).getAll();l.onsuccess=()=>{const u=l.result;r(u.map(({id:g,label:p,category:y,discipline:m,format:b,bytes:f,projectLabel:v,standardsMaster:E})=>({id:g,label:p,category:y,discipline:m??"Shared",format:b??"DWG",bytes:f,...v?{projectLabel:v}:{},...E?{standardsMaster:!0}:{}})).sort((g,p)=>g.label.localeCompare(p.label)))},l.onerror=()=>s(l.error??new Error("The local drawing library could not be read."))})}finally{t.close()}}async function co(t){const r=await Sn();try{return await new Promise((s,o)=>{const l=r.transaction(Fn,"readonly").objectStore(Fn).get(t);l.onsuccess=()=>{const u=l.result;if(!u){o(new Error("An approved mapping refers to a source DWG that is no longer in the local library."));return}s(new Uint8Array(u.content))},l.onerror=()=>o(l.error??new Error("The local source drawing could not be read."))})}finally{r.close()}}async function Ap(t,r=!1){if(!t.length)return;const s=await Sn();try{await new Promise((o,l)=>{const u=s.transaction(Un,"readwrite"),g=u.objectStore(Un);for(const p of t){const y=g.get(p.id);y.onsuccess=()=>{const m=y.result;if(r&&m)return;const b={id:p.id,sourceId:p.sourceId,blockName:p.blockName,content:p.content.slice().buffer,format:p.format??m?.format??"DWG",...p.previewSvg===null?{}:p.previewSvg!==void 0?{previewSvg:p.previewSvg}:m?.previewSvg?{previewSvg:m.previewSvg}:{},...p.nearbyLabels!==void 0?{nearbyLabels:p.nearbyLabels}:m?.nearbyLabels?{nearbyLabels:m.nearbyLabels}:{},...p.labelMatchSkipped!==void 0?{labelMatchSkipped:p.labelMatchSkipped}:m?.labelMatchSkipped!==void 0?{labelMatchSkipped:m.labelMatchSkipped}:{},...p.labelMatchAmbiguous!==void 0?{labelMatchAmbiguous:p.labelMatchAmbiguous}:m?.labelMatchAmbiguous!==void 0?{labelMatchAmbiguous:m.labelMatchAmbiguous}:{},...p.sourcePlacements!==void 0?{sourcePlacements:p.sourcePlacements}:m?.sourcePlacements?{sourcePlacements:m.sourcePlacements}:{},...p.geometryDescriptor!==void 0?{geometryDescriptor:p.geometryDescriptor}:m?.geometryDescriptor?{geometryDescriptor:m.geometryDescriptor}:{}};g.put(b)}}u.oncomplete=()=>o(),u.onerror=()=>l(u.error??new Error("Extracted symbol blocks could not be saved locally.")),u.onabort=()=>l(u.error??new Error("Saving extracted symbol blocks was cancelled."))})}finally{s.close()}}async function nT(){const t=await Sn();try{return await new Promise((r,s)=>{const o=t.transaction(Un,"readonly").objectStore(Un).getAllKeys();o.onsuccess=()=>r(new Set(o.result.map(String))),o.onerror=()=>s(o.error??new Error("Local block availability could not be checked."))})}finally{t.close()}}async function lv(t){const r=await Sn();try{return await new Promise((s,o)=>{const l=r.transaction(Un,"readonly").objectStore(Un).get(t);l.onsuccess=()=>{const u=l.result;if(!u){s({nearbyLabels:[],labelMatchSkipped:!1});return}s({format:u.format??"DWG",...u.previewSvg?{previewSvg:u.previewSvg}:{},nearbyLabels:u.nearbyLabels??[],labelMatchSkipped:u.labelMatchSkipped??!1,...u.labelMatchAmbiguous?{labelMatchAmbiguous:!0}:{},...u.sourcePlacements?{sourcePlacements:u.sourcePlacements}:{},...u.geometryDescriptor?{geometryDescriptor:u.geometryDescriptor}:{}})},l.onerror=()=>o(l.error??new Error("The local block preview could not be read."))})}finally{r.close()}}async function cv(t){const r=await Sn();try{return await new Promise((s,o)=>{const l=r.transaction(Un,"readonly").objectStore(Un).get(t);l.onsuccess=()=>{const u=l.result;if(!u){o(new Error("An approved symbol block is missing from this browser’s local CAD library. Re-import its extraction package."));return}s(new Uint8Array(u.content))},l.onerror=()=>o(l.error??new Error("The approved symbol block could not be read locally."))})}finally{r.close()}}async function Cc(t){if(!t.trim())return null;const r=await Sn();try{return await new Promise((s,o)=>{const l=r.transaction(Yr,"readonly").objectStore(Yr).get(t);l.onsuccess=()=>s(l.result??null),l.onerror=()=>o(l.error??new Error("The project title block could not be read locally."))})}finally{r.close()}}function Jp(t,r){if(t.workspaceType&&t.workspaceType!==r)throw new Error(`This title block belongs to ${t.workspaceType}, not ${r}. Upload a separate title block for each workspace.`);return{projectId:t.projectId,workspaceType:r,titleBlockId:t.titleBlockId??`legacy-${t.projectId}-${t.uploadedAt}`,titleBlockPath:t.titleBlockPath??"PROJECT_TITLE_BLOCK.dwg",xrefName:t.xrefName??"P2DWG_PROJECT_TITLE_BLOCK",expectedSize:t.expectedSize??{widthMm:841,heightMm:594},version:t.version??1,bytes:t.bytes,uploadedAt:t.uploadedAt}}async function Cy(t,r){const s=await Cc(t);return s?Jp(s,r):null}async function rT(t,r){const s=await Cc(t);return s?{...Jp(s,r),content:new Uint8Array(s.content)}:null}async function sT(t,r,s,o){if(!t.trim())throw new Error("Select a project before uploading its title block.");if(!["PFD","P&ID"].includes(r))throw new Error("Choose either a PFD or P&ID workspace for this title block.");aT(s,o);const l=await Cc(t);if(l?.workspaceType&&l.workspaceType!==r)throw new Error(`This folder already has a ${l.workspaceType} title block. Keep PFD and P&ID title blocks in separate workspaces.`);const u=new Date().toISOString(),g=(l?.version??(l?1:0))+1,p={projectId:t,workspaceType:r,titleBlockId:globalThis.crypto?.randomUUID?.()??`title-block-${Date.now()}`,titleBlockPath:"PROJECT_TITLE_BLOCK.dwg",xrefName:"P2DWG_PROJECT_TITLE_BLOCK",expectedSize:{widthMm:841,heightMm:594},version:g,bytes:o.byteLength,uploadedAt:u,content:o.slice().buffer},y=await Sn();try{await new Promise((m,b)=>{const f=y.transaction(Yr,"readwrite");f.objectStore(Yr).put(p),f.oncomplete=()=>m(),f.onerror=()=>b(f.error??new Error("The project title block could not be saved locally.")),f.onabort=()=>b(f.error??new Error("Saving the project title block was cancelled."))})}finally{y.close()}return{...Jp(p,r)}}async function oT(t,r){if(!t.trim())return;const s=await Cc(t);if(s?.workspaceType&&s.workspaceType!==r)throw new Error(`This title block belongs to ${s.workspaceType}; it was not removed from the ${r} workspace.`);const o=await Sn();try{await new Promise((l,u)=>{const g=o.transaction(Yr,"readwrite");g.objectStore(Yr).delete(t),g.oncomplete=()=>l(),g.onerror=()=>u(g.error??new Error("The project title block could not be removed locally.")),g.onabort=()=>u(g.error??new Error("Removing the project title block was cancelled."))})}finally{o.close()}}async function iT(t){if(!t.length)return;const r=await Sn();try{await new Promise((s,o)=>{const l=r.transaction(Fn,"readwrite"),u=l.objectStore(Fn);for(const g of t){const p=g.content.slice().buffer,{content:y,...m}=g;u.put({...m,content:p,createdAt:new Date().toISOString()})}l.oncomplete=()=>s(),l.onerror=()=>o(l.error??new Error("The local drawing library could not be saved.")),l.onabort=()=>o(l.error??new Error("The local drawing library save was cancelled."))})}finally{r.close()}}async function lT(t,r){const s=await Sn();try{await new Promise((o,l)=>{const u=s.transaction(Fn,"readwrite"),g=u.objectStore(Fn),p=g.get(t);p.onsuccess=()=>{const y=p.result;if(!y){u.abort(),l(new Error("That source drawing is no longer in the local library."));return}g.put({...y,...r,standardsMaster:r.category==="company-standard"&&y.format==="DXF"?r.standardsMaster??y.standardsMaster:!1,projectLabel:r.projectLabel?.trim()||void 0})},p.onerror=()=>l(p.error??new Error("The source drawing could not be updated.")),u.oncomplete=()=>o(),u.onerror=()=>l(u.error??new Error("The source drawing update failed.")),u.onabort=()=>l(u.error??new Error("The source drawing update was cancelled."))})}finally{s.close()}}const cT=String.raw`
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
`;function fi(t,r){let s=0,o=!1,l=!1,u=0;for(let g=0;g<=t.length;g+=1){const p=t[g];if(o?l?l=!1:p==="\\"?l=!0:p==='"'&&(o=!1):p==='"'?o=!0:p==="("?u+=1:p===")"&&(u-=1),g===t.length||p===";"&&!o&&u===0){const y=t.slice(s,g).trim(),m=y.indexOf("=");if(y.slice(0,m).trim().toLowerCase()===r.toLowerCase())return y.slice(m+1).trim();s=g+1}}}function Ry(t){if(/^nil$/i.test(t.trim()))return[];let r=0;const s=()=>{for(;/\s/.test(t[r]??"")&&r<t.length;)r+=1},o=y=>{if(s(),!t.startsWith(y,r))throw new Error("Invalid DXF property list.");r+=y.length},l=()=>{s();const y=t.slice(r).match(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i)?.[0];if(!y||!Number.isFinite(Number(y)))throw new Error("Invalid DXF numeric property.");return r+=y.length,Number(y)},u=()=>{o('"');let y="";for(;r<t.length;){const m=t[r++];if(m==='"')return y;if(m==="\\"){const b=t[r++];if(b!=="\\"&&b!=='"')throw new Error("Unsupported DXF string escape.");y+=b}else{if(m.charCodeAt(0)<32)throw new Error("Invalid control character in DXF property.");y+=m}}throw new Error("Unterminated DXF string.")};o("(");const g=[],p=new Set;for(;;){if(s(),t[r]===")"){r+=1;break}o("(");const y=l();if(!Number.isInteger(y)||p.has(y))throw new Error("Duplicate or invalid DXF property code.");p.add(y),o("."),s();const m=t[r]==='"'?u():l();if(o(")"),g.push([y,m]),g.length>200)throw new Error("Too many DXF properties.")}if(s(),r!==t.length)throw new Error("Unexpected code after DXF properties.");return g}function dT(t){return t>=40&&t<=99&&t!==70||t>=140&&t<=149||t>=170&&t<=179||t>=270&&t<=299||t>=370&&t<=389||t>=420&&t<=429||t>=440&&t<=459}function uT(t,r){const s=o=>{throw new Error(`Legends dimension style "${t}": ${o} Re-extract it with the current local extractor; partial dimension settings are not substituted.`)};fi(r,"format")!=="DXF_PROPERTIES_V1"&&s("complete DXF properties are missing."),fi(r,"recordComplete")!=="1"&&s("the complete native DXF table-record declaration is missing."),/^(?:\(\s*\)|nil)$/i.test(fi(r,"unsupportedCodes")??"")||s("unsupported source properties were reported.");try{const o=Ry(fi(r,"dxfData")??""),l=Ry(fi(r,"resources")??"");return o.every(([u,g])=>dT(u)&&typeof g=="number"||[3,4].includes(u)&&typeof g=="string")||s("invalid property type."),l.every(([u,g])=>u>=340&&u<=347&&typeof g=="string"&&g.trim())||s("invalid named resource."),l.some(([u])=>u===340)||s("the source text-style reference is missing."),{properties:o,resources:l}}catch(o){if(o instanceof Error&&o.message.startsWith("Legends dimension style"))throw o;return s(o instanceof Error?o.message:"invalid DXF properties.")}}const pT=String.raw`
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
`;function fT(t){return`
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
`}const hT=cT+pT+String.raw`; Local CAD standards extractor. Run in Windows AutoCAD on each source drawing.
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
`;function gT(t,r){return`SOURCE_${String(t+1).padStart(3,"0")}.${r==="DXF"?"dxf":"dwg"}`}async function mT(t){if(t.length===0)throw new Error("There are no eligible local source drawings to package.");const r=[{path:"EXTRACT_CAD_STANDARDS.lsp",content:new TextEncoder().encode(hT)},{path:"README_LOCAL_EXTRACTION.txt",content:new TextEncoder().encode(`LOCAL CAD STANDARDS EXTRACTION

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
`)}],s=await Promise.all(t.map(o=>co(o.id)));return t.forEach((o,l)=>{const u=o.format==="DXF"?fo(s[l]):null;r.push({path:gT(l,o.format),content:u?.content??s[l]})}),ZS(r)}function _y(t,r,s){let o=0,l=0;const u=new Map([...s].map(([p,y])=>[p.toUpperCase(),y])),g=t.reviewCandidates.map(p=>{if(p.sourceGroup!==r||p.status!=="needs-review"||p.proposedScope!=="company"||p.item.category!=="symbol"||p.item.sourceKind!=="extracted-dwg")return p;const y=p.item.fields,m=y.find(T=>T.label==="Block name")?.value.trim()??"";if(!m)return p;const b=u.get(m.toUpperCase())?.sourcePlacements??[],f=[...new Set(b.map(T=>T.layer.trim()).filter(Boolean))];f.length&&(l+=1);const E=(y.find(T=>T.label==="Extracted details")?.value??"").split(";").filter(T=>!/^\s*sourceLayer=/i.test(T)).join(";"),R=[...y.filter(T=>!["Extracted details","Source insert layer(s)","Source insert rotation(s)"].includes(T.label)),{label:"Extracted details",value:E+(f.length?`;sourceLayer=${f.join(", ")}`:"")},...f.length?[{label:"Source insert layer(s)",value:f.join(", ")},{label:"Source insert rotation(s)",value:b.map(T=>`${T.rotationDegrees}° on ${T.layer} (${T.count})`).join("; ")}]:[]];return JSON.stringify(y)===JSON.stringify(R)?p:(o+=1,{...p,item:{...p.item,fields:R}})});return{library:o?{...t,reviewCandidates:g}:t,updatedRecords:o,recoveredSymbols:l}}class yT{constructor(r){this._pointer=0,this._eof=!1,this._data=r}next(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);const r={code:parseInt(this._data[this._pointer])};return this._pointer++,r.value=Iy(r.code,this._data[this._pointer].trim()),this._pointer++,r.code===0&&r.value==="EOF"&&(this._eof=!0),this.lastReadGroup=r,r}peek(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);const r={code:parseInt(this._data[this._pointer])};return r.value=Iy(r.code,this._data[this._pointer+1].trim()),r}rewind(r=1){this._pointer=this._pointer-r*2}hasNext(){return!(this._eof||this._pointer>this._data.length-2)}isEOF(){return this._eof}}function Iy(t,r){return t<=9?r:t>=10&&t<=59?parseFloat(r):t>=60&&t<=99?parseInt(r):t>=100&&t<=109?r:t>=110&&t<=149?parseFloat(r):t>=160&&t<=179?parseInt(r):t>=210&&t<=239?parseFloat(r):t>=270&&t<=289?parseInt(r):t>=290&&t<=299?bT(r):t>=300&&t<=369?r:t>=370&&t<=389?parseInt(r):t>=390&&t<=399?r:t>=400&&t<=409?parseInt(r):t>=410&&t<=419?r:t>=420&&t<=429?parseInt(r):t>=430&&t<=439?r:t>=440&&t<=459?parseInt(r):t>=460&&t<=469?parseFloat(r):t>=470&&t<=481||t===999||t>=1e3&&t<=1009?r:t>=1010&&t<=1059?parseFloat(r):t>=1060&&t<=1071?parseInt(r):(console.log("WARNING: Group code does not have a defined type: %j",{code:t,value:r}),r)}function bT(t){if(t==="0")return!1;if(t==="1")return!0;throw TypeError("String '"+t+"' cannot be cast to Boolean type")}const dv=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256,16711680,16744319,13369344,13395558,10027008,10046540,8323072,8339263,4980736,4990502,16727808,16752511,13382400,13401958,10036736,10051404,8331008,8343359,4985600,4992806,16744192,16760703,13395456,13408614,10046464,10056268,8339200,8347455,4990464,4995366,16760576,16768895,13408512,13415014,10056192,10061132,8347392,8351551,4995328,4997670,16776960,16777087,13421568,13421670,10000384,10000460,8355584,8355647,5000192,5000230,12582656,14679935,10079232,11717734,7510016,8755276,6258432,7307071,3755008,4344870,8388352,12582783,6736896,10079334,5019648,7510092,4161280,6258495,2509824,3755046,4194048,10485631,3394560,8375398,2529280,6264908,2064128,5209919,1264640,3099686,65280,8388479,52224,6736998,38912,5019724,32512,4161343,19456,2509862,65343,8388511,52275,6737023,38950,5019743,32543,4161359,19475,2509871,65407,8388543,52326,6737049,38988,5019762,32575,4161375,19494,2509881,65471,8388575,52377,6737074,39026,5019781,32607,4161391,19513,2509890,65535,8388607,52428,6737100,39064,5019800,32639,4161407,19532,2509900,49151,8380415,39372,6730444,29336,5014936,24447,4157311,14668,2507340,32767,8372223,26316,6724044,19608,5010072,16255,4153215,9804,2505036,16383,8364031,13260,6717388,9880,5005208,8063,4149119,4940,2502476,255,8355839,204,6710988,152,5000344,127,4145023,76,2500172,4129023,10452991,3342540,8349388,2490520,6245528,2031743,5193599,1245260,3089996,8323327,12550143,6684876,10053324,4980888,7490712,4128895,6242175,2490444,3745356,12517631,14647295,10027212,11691724,7471256,8735896,6226047,7290751,3735628,4335180,16711935,16744447,13369548,13395660,9961624,9981080,8323199,8339327,4980812,4990540,16711871,16744415,13369497,13395634,9961586,9981061,8323167,8339311,4980793,4990530,16711807,16744383,13369446,13395609,9961548,9981042,8323135,8339295,4980774,4990521,16711743,16744351,13369395,13395583,9961510,9981023,8323103,8339279,4980755,4990511,3355443,5987163,8684676,11382189,14079702,16777215];function vT(t){return dv[t]}function We(t){const r={};t.rewind();let s=t.next(),o=s.code;if(r.x=s.value,o+=10,s=t.next(),s.code!=o)throw new Error("Expected code for point value to be "+o+" but got "+s.code+".");return r.y=s.value,o+=10,s=t.next(),s.code!=o?(t.rewind(),r):(r.z=s.value,r)}function wa(t,r,s){switch(r.code){case 0:t.type=r.value;break;case 5:t.handle=r.value;break;case 6:t.lineType=r.value;break;case 8:t.layer=r.value;break;case 48:t.lineTypeScale=r.value;break;case 60:t.visible=r.value===0;break;case 62:t.colorIndex=r.value,t.color=vT(Math.abs(r.value));break;case 67:t.inPaperSpace=r.value!==0;break;case 100:break;case 101:for(;r.code!=0;)r=s.next();s.rewind();break;case 330:t.ownerHandle=r.value;break;case 347:t.materialObjectHandle=r.value;break;case 370:t.lineweight=r.value;break;case 420:t.color=r.value;break;case 1e3:t.extendedData=t.extendedData||{},t.extendedData.customStrings=t.extendedData.customStrings||[],t.extendedData.customStrings.push(r.value);break;case 1001:t.extendedData=t.extendedData||{},t.extendedData.applicationName=r.value;break;default:return!1}return!0}class ET{constructor(){this.ForEntityName="3DFACE"}parseEntity(r,s){const o={type:s.value,vertices:[]};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 70:o.shape=(s.value&1)===1,o.hasContinuousLinetypePattern=(s.value&128)===128;break;case 10:o.vertices=wT(r,s),s=r.lastReadGroup;break;default:wa(o,s,r);break}s=r.next()}return o}}function wT(t,r){var s=[],o=!1,l=!1,u=4;for(let p=0;p<=u;p++){for(var g={};!t.isEOF()&&!(r.code===0||l);){switch(r.code){case 10:case 11:case 12:case 13:if(o){l=!0;continue}g.x=r.value,o=!0;break;case 20:case 21:case 22:case 23:g.y=r.value;break;case 30:case 31:case 32:case 33:g.z=r.value;break;default:return s}r=t.next()}s.push(g),o=!1,l=!1}return t.rewind(),s}class xT{constructor(){this.ForEntityName="ARC"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.center=We(r);break;case 40:o.radius=s.value;break;case 50:o.startAngle=Math.PI/180*s.value;break;case 51:o.endAngle=Math.PI/180*s.value,o.angleLength=o.endAngle-o.startAngle;break;case 210:o.extrusionDirectionX=s.value;break;case 220:o.extrusionDirectionY=s.value;break;case 230:o.extrusionDirectionZ=s.value;break;default:wa(o,s,r);break}s=r.next()}return o}}class ST{constructor(){this.ForEntityName="ATTDEF"}parseEntity(r,s){var o={type:s.value,scale:1,textStyle:"STANDARD"};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 1:o.text=s.value;break;case 2:o.tag=s.value;break;case 3:o.prompt=s.value;break;case 7:o.textStyle=s.value;break;case 10:o.startPoint=We(r);break;case 11:o.endPoint=We(r);break;case 39:o.thickness=s.value;break;case 40:o.textHeight=s.value;break;case 41:o.scale=s.value;break;case 50:o.rotation=s.value;break;case 51:o.obliqueAngle=s.value;break;case 70:o.invisible=!!(s.value&1),o.constant=!!(s.value&2),o.verificationRequired=!!(s.value&4),o.preset=!!(s.value&8);break;case 71:o.backwards=!!(s.value&2),o.mirrored=!!(s.value&4);break;case 72:o.horizontalJustification=s.value;break;case 73:o.fieldLength=s.value;break;case 74:o.verticalJustification=s.value;break;case 100:break;case 210:o.extrusionDirectionX=s.value;break;case 220:o.extrusionDirectionY=s.value;break;case 230:o.extrusionDirectionZ=s.value;break;default:wa(o,s,r);break}s=r.next()}return o}}class TT{constructor(){this.ForEntityName="CIRCLE"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.center=We(r);break;case 40:o.radius=s.value;break;case 50:o.startAngle=Math.PI/180*s.value;break;case 51:const l=Math.PI/180*s.value;l<o.startAngle?o.angleLength=l+2*Math.PI-o.startAngle:o.angleLength=l-o.startAngle,o.endAngle=l;break;default:wa(o,s,r);break}s=r.next()}return o}}class AT{constructor(){this.ForEntityName="DIMENSION"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 2:o.block=s.value;break;case 10:o.anchorPoint=We(r);break;case 11:o.middleOfText=We(r);break;case 12:o.insertionPoint=We(r);break;case 13:o.linearOrAngularPoint1=We(r);break;case 14:o.linearOrAngularPoint2=We(r);break;case 15:o.diameterOrRadiusPoint=We(r);break;case 16:o.arcPoint=We(r);break;case 70:o.dimensionType=s.value;break;case 71:o.attachmentPoint=s.value;break;case 42:o.actualMeasurement=s.value;break;case 1:o.text=s.value;break;case 50:o.angle=s.value;break;default:wa(o,s,r);break}s=r.next()}return o}}class DT{constructor(){this.ForEntityName="ELLIPSE"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.center=We(r);break;case 11:o.majorAxisEndPoint=We(r);break;case 40:o.axisRatio=s.value;break;case 41:o.startAngle=s.value;break;case 42:o.endAngle=s.value;break;case 2:o.name=s.value;break;default:wa(o,s,r);break}s=r.next()}return o}}class NT{constructor(){this.ForEntityName="INSERT"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 2:o.name=s.value;break;case 41:o.xScale=s.value;break;case 42:o.yScale=s.value;break;case 43:o.zScale=s.value;break;case 10:o.position=We(r);break;case 50:o.rotation=s.value;break;case 70:o.columnCount=s.value;break;case 71:o.rowCount=s.value;break;case 44:o.columnSpacing=s.value;break;case 45:o.rowSpacing=s.value;break;case 210:o.extrusionDirection=We(r);break;default:wa(o,s,r);break}s=r.next()}return o}}class CT{constructor(){this.ForEntityName="LINE"}parseEntity(r,s){const o={type:s.value,vertices:[]};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.vertices.unshift(We(r));break;case 11:o.vertices.push(We(r));break;case 210:o.extrusionDirection=We(r);break;case 100:break;default:wa(o,s,r);break}s=r.next()}return o}}class RT{constructor(){this.ForEntityName="LWPOLYLINE"}parseEntity(r,s){const o={type:s.value,vertices:[]};let l=0;for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 38:o.elevation=s.value;break;case 39:o.depth=s.value;break;case 70:o.shape=(s.value&1)===1,o.hasContinuousLinetypePattern=(s.value&128)===128;break;case 90:l=s.value;break;case 10:o.vertices=_T(l,r);break;case 43:s.value!==0&&(o.width=s.value);break;case 210:o.extrusionDirectionX=s.value;break;case 220:o.extrusionDirectionY=s.value;break;case 230:o.extrusionDirectionZ=s.value;break;default:wa(o,s,r);break}s=r.next()}return o}}function _T(t,r){if(!t||t<=0)throw Error("n must be greater than 0 verticies");const s=[];let o=!1,l=!1,u=r.lastReadGroup;for(let g=0;g<t;g++){const p={};for(;!r.isEOF()&&!(u.code===0||l);){switch(u.code){case 10:if(o){l=!0;continue}p.x=u.value,o=!0;break;case 20:p.y=u.value;break;case 30:p.z=u.value;break;case 40:p.startWidth=u.value;break;case 41:p.endWidth=u.value;break;case 42:u.value!=0&&(p.bulge=u.value);break;default:return r.rewind(),o&&s.push(p),r.rewind(),s}u=r.next()}s.push(p),o=!1,l=!1}return r.rewind(),s}class IT{constructor(){this.ForEntityName="MTEXT"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 3:o.text?o.text+=s.value:o.text=s.value;break;case 1:o.text?o.text+=s.value:o.text=s.value;break;case 10:o.position=We(r);break;case 11:o.directionVector=We(r);break;case 40:o.height=s.value;break;case 41:o.width=s.value;break;case 50:o.rotation=s.value;break;case 71:o.attachmentPoint=s.value;break;case 72:o.drawingDirection=s.value;break;default:wa(o,s,r);break}s=r.next()}return o}}class LT{constructor(){this.ForEntityName="POINT"}parseEntity(r,s){const l={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:l.position=We(r);break;case 39:l.thickness=s.value;break;case 210:l.extrusionDirection=We(r);break;case 100:break;default:wa(l,s,r);break}s=r.next()}return l}}class PT{constructor(){this.ForEntityName="VERTEX"}parseEntity(r,s){var o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.x=s.value;break;case 20:o.y=s.value;break;case 30:o.z=s.value;break;case 40:break;case 41:break;case 42:s.value!=0&&(o.bulge=s.value);break;case 70:o.curveFittingVertex=(s.value&1)!==0,o.curveFitTangent=(s.value&2)!==0,o.splineVertex=(s.value&8)!==0,o.splineControlPoint=(s.value&16)!==0,o.threeDPolylineVertex=(s.value&32)!==0,o.threeDPolylineMesh=(s.value&64)!==0,o.polyfaceMeshVertex=(s.value&128)!==0;break;case 50:break;case 71:o.faceA=s.value;break;case 72:o.faceB=s.value;break;case 73:o.faceC=s.value;break;case 74:o.faceD=s.value;break;default:wa(o,s,r);break}s=r.next()}return o}}class kT{constructor(){this.ForEntityName="POLYLINE"}parseEntity(r,s){var o={type:s.value,vertices:[]};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:break;case 20:break;case 30:break;case 39:o.thickness=s.value;break;case 40:break;case 41:break;case 70:o.shape=(s.value&1)!==0,o.includesCurveFitVertices=(s.value&2)!==0,o.includesSplineFitVertices=(s.value&4)!==0,o.is3dPolyline=(s.value&8)!==0,o.is3dPolygonMesh=(s.value&16)!==0,o.is3dPolygonMeshClosed=(s.value&32)!==0,o.isPolyfaceMesh=(s.value&64)!==0,o.hasContinuousLinetypePattern=(s.value&128)!==0;break;case 71:break;case 72:break;case 73:break;case 74:break;case 75:break;case 210:o.extrusionDirection=We(r);break;default:wa(o,s,r);break}s=r.next()}return o.vertices=OT(r,s),o}}function OT(t,r){const s=new PT,o=[];for(;!t.isEOF();)if(r.code===0){if(r.value==="VERTEX")o.push(s.parseEntity(t,r)),r=t.lastReadGroup;else if(r.value==="SEQEND"){jT(t,r);break}}return o}function jT(t,r){const s={type:r.value};for(r=t.next();!t.isEOF()&&r.code!=0;)wa(s,r,t),r=t.next();return s}class qT{constructor(){this.ForEntityName="SOLID"}parseEntity(r,s){const o={type:s.value,points:[]};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.points[0]=We(r);break;case 11:o.points[1]=We(r);break;case 12:o.points[2]=We(r);break;case 13:o.points[3]=We(r);break;case 210:o.extrusionDirection=We(r);break;default:wa(o,s,r);break}s=r.next()}return o}}class MT{constructor(){this.ForEntityName="SPLINE"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.controlPoints||(o.controlPoints=[]),o.controlPoints.push(We(r));break;case 11:o.fitPoints||(o.fitPoints=[]),o.fitPoints.push(We(r));break;case 12:o.startTangent=We(r);break;case 13:o.endTangent=We(r);break;case 40:o.knotValues||(o.knotValues=[]),o.knotValues.push(s.value);break;case 70:(s.value&1)!=0&&(o.closed=!0),(s.value&2)!=0&&(o.periodic=!0),(s.value&4)!=0&&(o.rational=!0),(s.value&8)!=0&&(o.planar=!0),(s.value&16)!=0&&(o.planar=!0,o.linear=!0);break;case 71:o.degreeOfSplineCurve=s.value;break;case 72:o.numberOfKnots=s.value;break;case 73:o.numberOfControlPoints=s.value;break;case 74:o.numberOfFitPoints=s.value;break;case 210:o.normalVector=We(r);break;default:wa(o,s,r);break}s=r.next()}return o}}class $T{constructor(){this.ForEntityName="TEXT"}parseEntity(r,s){const o={type:s.value};for(s=r.next();!r.isEOF()&&s.code!==0;){switch(s.code){case 10:o.startPoint=We(r);break;case 11:o.endPoint=We(r);break;case 40:o.textHeight=s.value;break;case 41:o.xScale=s.value;break;case 50:o.rotation=s.value;break;case 1:o.text=s.value;break;case 72:o.halign=s.value;break;case 73:o.valign=s.value;break;default:wa(o,s,r);break}s=r.next()}return o}}var rc={exports:{}},FT=rc.exports,Ly;function UT(){return Ly||(Ly=1,(function(t){(function(r,s){t.exports?t.exports=s():r.log=s()})(FT,function(){var r=function(){},s="undefined",o=typeof window!==s&&typeof window.navigator!==s&&/Trident\/|MSIE /.test(window.navigator.userAgent),l=["trace","debug","info","warn","error"],u={},g=null;function p(T,S){var A=T[S];if(typeof A.bind=="function")return A.bind(T);try{return Function.prototype.bind.call(A,T)}catch{return function(){return Function.prototype.apply.apply(A,[T,arguments])}}}function y(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function m(T){return T==="debug"&&(T="log"),typeof console===s?!1:T==="trace"&&o?y:console[T]!==void 0?p(console,T):console.log!==void 0?p(console,"log"):r}function b(){for(var T=this.getLevel(),S=0;S<l.length;S++){var A=l[S];this[A]=S<T?r:this.methodFactory(A,T,this.name)}if(this.log=this.debug,typeof console===s&&T<this.levels.SILENT)return"No console available for logging"}function f(T){return function(){typeof console!==s&&(b.call(this),this[T].apply(this,arguments))}}function v(T,S,A){return m(T)||f.apply(this,arguments)}function E(T,S){var A=this,I,L,N,x="loglevel";typeof T=="string"?x+=":"+T:typeof T=="symbol"&&(x=void 0);function q(ee){var J=(l[ee]||"silent").toUpperCase();if(!(typeof window===s||!x)){try{window.localStorage[x]=J;return}catch{}try{window.document.cookie=encodeURIComponent(x)+"="+J+";"}catch{}}}function C(){var ee;if(!(typeof window===s||!x)){try{ee=window.localStorage[x]}catch{}if(typeof ee===s)try{var J=window.document.cookie,be=encodeURIComponent(x),de=J.indexOf(be+"=");de!==-1&&(ee=/^([^;]+)/.exec(J.slice(de+be.length+1))[1])}catch{}return A.levels[ee]===void 0&&(ee=void 0),ee}}function P(){if(!(typeof window===s||!x)){try{window.localStorage.removeItem(x)}catch{}try{window.document.cookie=encodeURIComponent(x)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}function z(ee){var J=ee;if(typeof J=="string"&&A.levels[J.toUpperCase()]!==void 0&&(J=A.levels[J.toUpperCase()]),typeof J=="number"&&J>=0&&J<=A.levels.SILENT)return J;throw new TypeError("log.setLevel() called with invalid level: "+ee)}A.name=T,A.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},A.methodFactory=S||v,A.getLevel=function(){return N??L??I},A.setLevel=function(ee,J){return N=z(ee),J!==!1&&q(N),b.call(A)},A.setDefaultLevel=function(ee){L=z(ee),C()||A.setLevel(ee,!1)},A.resetLevel=function(){N=null,P(),b.call(A)},A.enableAll=function(ee){A.setLevel(A.levels.TRACE,ee)},A.disableAll=function(ee){A.setLevel(A.levels.SILENT,ee)},A.rebuild=function(){if(g!==A&&(I=z(g.getLevel())),b.call(A),g===A)for(var ee in u)u[ee].rebuild()},I=z(g?g.getLevel():"WARN");var Y=C();Y!=null&&(N=z(Y)),b.call(A)}g=new E,g.getLogger=function(S){if(typeof S!="symbol"&&typeof S!="string"||S==="")throw new TypeError("You must supply a name when creating a logger.");var A=u[S];return A||(A=u[S]=new E(S,g.methodFactory)),A};var R=typeof window!==s?window.log:void 0;return g.noConflict=function(){return typeof window!==s&&window.log===g&&(window.log=R),g},g.getLoggers=function(){return u},g.default=g,g})})(rc)),rc.exports}var BT=UT();const Xe=ji(BT);Xe.setLevel("error");function zT(t){t.registerEntityHandler(ET),t.registerEntityHandler(xT),t.registerEntityHandler(ST),t.registerEntityHandler(TT),t.registerEntityHandler(AT),t.registerEntityHandler(DT),t.registerEntityHandler(NT),t.registerEntityHandler(CT),t.registerEntityHandler(RT),t.registerEntityHandler(IT),t.registerEntityHandler(LT),t.registerEntityHandler(kT),t.registerEntityHandler(qT),t.registerEntityHandler(MT),t.registerEntityHandler($T)}class uv{constructor(){this._entityHandlers={},zT(this)}parse(r){return typeof r=="string"?this._parse(r):(console.error("Cannot read dxf source of type `"+typeof r),null)}registerEntityHandler(r){const s=new r;this._entityHandlers[s.ForEntityName]=s}parseSync(r){return this.parse(r)}parseStream(r){let s="";const o=this;return new Promise((l,u)=>{r.on("data",g=>{s+=g}),r.on("end",()=>{try{l(o._parse(s))}catch(g){u(g)}}),r.on("error",g=>{u(g)})})}_parse(r){const s={};let o=0;const l=r.split(/\r\n|\r|\n/g),u=new yT(l);if(!u.hasNext())throw Error("Empty file");const g=this;let p;function y(){for(p=u.next();!u.isEOF();)if(p.code===0&&p.value==="SECTION"){if(p=u.next(),p.code!==2){console.error("Unexpected code %s after 0:SECTION",pv(p)),p=u.next();continue}p.value==="HEADER"?(Xe.debug("> HEADER"),s.header=m(),Xe.debug("<")):p.value==="BLOCKS"?(Xe.debug("> BLOCKS"),s.blocks=b(),Xe.debug("<")):p.value==="ENTITIES"?(Xe.debug("> ENTITIES"),s.entities=L(!1),Xe.debug("<")):p.value==="TABLES"?(Xe.debug("> TABLES"),s.tables=v(),Xe.debug("<")):p.value==="EOF"?Xe.debug("EOF"):Xe.warn("Skipping section '%s'",p.value)}else p=u.next()}function m(){let q=null,C=null;const P={};for(p=u.next();;){if(kn(p,0,"ENDSEC")){q&&(P[q]=C);break}else p.code===9?(q&&(P[q]=C),q=p.value):p.code===10?C={x:p.value}:p.code===20?C.y=p.value:p.code===30?C.z=p.value:C=p.value;p=u.next()}return p=u.next(),P}function b(){const q={};for(p=u.next();p.value!=="EOF"&&!kn(p,0,"ENDSEC");)if(kn(p,0,"BLOCK")){Xe.debug("block {");const C=f();Xe.debug("}"),x(C),C.name?q[C.name]=C:Xe.error('block with handle "'+C.handle+'" is missing a name.')}else fs(p),p=u.next();return q}function f(){const q={};for(p=u.next();p.value!=="EOF";){switch(p.code){case 1:q.xrefPath=p.value,p=u.next();break;case 2:q.name=p.value,p=u.next();break;case 3:q.name2=p.value,p=u.next();break;case 5:q.handle=p.value,p=u.next();break;case 8:q.layer=p.value,p=u.next();break;case 10:q.position=N(p),p=u.next();break;case 67:q.paperSpace=!!(p.value&&p.value==1),p=u.next();break;case 70:p.value!=0&&(q.type=p.value),p=u.next();break;case 100:p=u.next();break;case 330:q.ownerHandle=p.value,p=u.next();break;case 0:if(p.value=="ENDBLK")break;q.entities=L(!0);break;default:fs(p),p=u.next()}if(kn(p,0,"ENDBLK")){p=u.next();break}}return q}function v(){const q={};for(p=u.next();p.value!=="EOF"&&!kn(p,0,"ENDSEC");)kn(p,0,"TABLE")?(p=u.next(),I[p.value]?(Xe.debug(p.value+" Table {"),q[I[p.value].tableName]=R(p),Xe.debug("}")):Xe.debug("Unhandled Table "+p.value)):p=u.next();return p=u.next(),q}const E="ENDTAB";function R(q){const C=I[q.value],P={};let z=0;for(p=u.next();!kn(p,0,E);)switch(p.code){case 5:P.handle=p.value,p=u.next();break;case 330:P.ownerHandle=p.value,p=u.next();break;case 100:p.value==="AcDbSymbolTable"||fs(p),p=u.next();break;case 70:z=p.value,p=u.next();break;case 0:p.value===C.dxfSymbolName?P[C.tableRecordsProperty]=C.parseTableRecords():(fs(p),p=u.next());break;default:fs(p),p=u.next()}const Y=P[C.tableRecordsProperty];if(Y){let ee=(()=>{if(Y.constructor===Array)return Y.length;if(typeof Y=="object")return Object.keys(Y).length})();z!==ee&&Xe.warn("Parsed "+ee+" "+C.dxfSymbolName+"'s but expected "+z)}return p=u.next(),P}function T(){const q=[];let C={};for(Xe.debug("ViewPort {"),p=u.next();!kn(p,0,E);)switch(p.code){case 2:C.name=p.value,p=u.next();break;case 10:C.lowerLeftCorner=N(p),p=u.next();break;case 11:C.upperRightCorner=N(p),p=u.next();break;case 12:C.center=N(p),p=u.next();break;case 13:C.snapBasePoint=N(p),p=u.next();break;case 14:C.snapSpacing=N(p),p=u.next();break;case 15:C.gridSpacing=N(p),p=u.next();break;case 16:C.viewDirectionFromTarget=N(p),p=u.next();break;case 17:C.viewTarget=N(p),p=u.next();break;case 42:C.lensLength=p.value,p=u.next();break;case 43:C.frontClippingPlane=p.value,p=u.next();break;case 44:C.backClippingPlane=p.value,p=u.next();break;case 45:C.viewHeight=p.value,p=u.next();break;case 50:C.snapRotationAngle=p.value,p=u.next();break;case 51:C.viewTwistAngle=p.value,p=u.next();break;case 79:C.orthographicType=p.value,p=u.next();break;case 110:C.ucsOrigin=N(p),p=u.next();break;case 111:C.ucsXAxis=N(p),p=u.next();break;case 112:C.ucsYAxis=N(p),p=u.next();break;case 110:C.ucsOrigin=N(p),p=u.next();break;case 281:C.renderMode=p.value,p=u.next();break;case 281:C.defaultLightingType=p.value,p=u.next();break;case 292:C.defaultLightingOn=p.value,p=u.next();break;case 330:C.ownerHandle=p.value,p=u.next();break;case 63:case 421:case 431:C.ambientColor=p.value,p=u.next();break;case 0:p.value==="VPORT"&&(Xe.debug("}"),q.push(C),Xe.debug("ViewPort {"),C={},p=u.next());break;default:fs(p),p=u.next();break}return Xe.debug("}"),q.push(C),q}function S(){const q={};let C={},P=0,z;for(Xe.debug("LType {"),p=u.next();!kn(p,0,"ENDTAB");)switch(p.code){case 2:C.name=p.value,z=p.value,p=u.next();break;case 3:C.description=p.value,p=u.next();break;case 73:P=p.value,P>0&&(C.pattern=[]),p=u.next();break;case 40:C.patternLength=p.value,p=u.next();break;case 49:C.pattern.push(p.value),p=u.next();break;case 0:Xe.debug("}"),P>0&&P!==C.pattern.length&&Xe.warn("lengths do not match on LTYPE pattern"),q[z]=C,C={},Xe.debug("LType {"),p=u.next();break;default:p=u.next()}return Xe.debug("}"),q[z]=C,q}function A(){const q={};let C={},P;for(Xe.debug("Layer {"),p=u.next();!kn(p,0,"ENDTAB");)switch(p.code){case 2:C.name=p.value,P=p.value,p=u.next();break;case 62:C.visible=p.value>=0,C.colorIndex=Math.abs(p.value),C.color=YT(C.colorIndex),p=u.next();break;case 70:C.frozen=(p.value&1)!=0||(p.value&2)!=0,p=u.next();break;case 0:p.value==="LAYER"&&(Xe.debug("}"),q[P]=C,Xe.debug("Layer {"),C={},P=void 0,p=u.next());break;default:fs(p),p=u.next();break}return Xe.debug("}"),q[P]=C,q}const I={VPORT:{tableRecordsProperty:"viewPorts",tableName:"viewPort",dxfSymbolName:"VPORT",parseTableRecords:T},LTYPE:{tableRecordsProperty:"lineTypes",tableName:"lineType",dxfSymbolName:"LTYPE",parseTableRecords:S},LAYER:{tableRecordsProperty:"layers",tableName:"layer",dxfSymbolName:"LAYER",parseTableRecords:A}};function L(q){const C=[],P=q?"ENDBLK":"ENDSEC";for(q||(p=u.next());;)if(p.code===0){if(p.value===P)break;const z=g._entityHandlers[p.value];if(z!=null){Xe.debug(p.value+" {");const Y=z.parseEntity(u,p);p=u.lastReadGroup,Xe.debug("}"),x(Y),C.push(Y)}else{Xe.warn("Unhandled entity "+p.value),p=u.next();continue}}else p=u.next();return P=="ENDSEC"&&(p=u.next()),C}function N(q){const C={};let P=q.code;if(C.x=q.value,P+=10,q=u.next(),q.code!=P)throw new Error("Expected code for point value to be "+P+" but got "+q.code+".");return C.y=q.value,P+=10,q=u.next(),q.code!=P?(u.rewind(),C):(C.z=q.value,C)}function x(q){if(!q)throw new TypeError("entity cannot be undefined or null");q.handle||(q.handle=o++)}return y(),s}}function kn(t,r,s){return t.code===r&&t.value===s}function fs(t){Xe.debug("unhandled group "+pv(t))}function pv(t){return t.code+":"+t.value}function YT(t){return dv[t]}const Ql=360,hi=210,ao=16,HT="#78d8b0",VT=[1,0,0,1,0,0],GT=new Set(["0","PIPE_PRI","F_PIPE_PRI","PIPE_PRIMARY","F_PIPE_PRIMARY","PRIMARY PIPING"]);function XT(t){const r=String(t??"").trim().toUpperCase().replace(/\s+/g," ");return!r||GT.has(r)}function ef(t){return/\barrow\b/i.test(t.replace(/[_-]+/g," "))}function fv(t){return ef(t)}function Pa(t){if(!t||typeof t!="object")return null;const r=t;return typeof r.x=="number"&&Number.isFinite(r.x)&&typeof r.y=="number"&&Number.isFinite(r.y)?{x:r.x,y:r.y}:null}function hv(t,r){return{x:t[0]*r.x+t[2]*r.y+t[4],y:t[1]*r.x+t[3]*r.y+t[5]}}function WT(t,r){return[t[0]*r[0]+t[2]*r[1],t[1]*r[0]+t[3]*r[1],t[0]*r[2]+t[2]*r[3],t[1]*r[2]+t[3]*r[3],t[0]*r[4]+t[2]*r[5]+t[4],t[1]*r[4]+t[3]*r[5]+t[5]]}function Ft(t,r){return typeof t=="number"&&Number.isFinite(t)?t:r}function gi(t){return Array.isArray(t)?t.map(Pa).filter(r=>r!==null):[]}function Dp(t){const r=Pa(t);return r?{...r,z:Ft(t.z,0)}:null}function KT(t,r,s){const o={},l=(p,y)=>{const m=Dp(y);m&&(o[p]=m)},u=(p,y)=>{Array.isArray(y)&&(o[p]=y.flatMap(m=>{const b=Dp(m);return b?[b]:[]}))},g=(p,y)=>{typeof y=="number"&&Number.isFinite(y)&&(o[p]=y)};if(t==="LINE")u("vertices",r.vertices);else if(t==="ARC"||t==="CIRCLE")l("center",r.center),g("radius",r.radius),t==="ARC"&&(g("startAngle",r.startAngle),g("endAngle",r.endAngle));else if(t==="LWPOLYLINE"||t==="POLYLINE")Array.isArray(r.vertices)&&(o.vertices=r.vertices.flatMap(p=>{if(!p||typeof p!="object")return[];const y=p;return typeof y.x!="number"||typeof y.y!="number"||!Number.isFinite(y.x)||!Number.isFinite(y.y)?[]:[{x:y.x,y:y.y,z:Ft(y.z,0),bulge:Ft(y.bulge,0)}]})),o.closed=r.shape===!0||(Number(r.shape)&1)===1;else if(t==="ELLIPSE")l("center",r.center),l("majorAxisEndPoint",r.majorAxisEndPoint),g("axisRatio",r.axisRatio),g("startAngle",r.startAngle),g("endAngle",r.endAngle);else if(t==="SPLINE"){u("fitPoints",r.fitPoints),u("controlPoints",r.controlPoints);for(const p of["degreeOfSplineCurve","closed","periodic","knots","weights"]){const y=r[p];(typeof y=="number"||typeof y=="boolean"||Array.isArray(y)&&y.every(m=>typeof m=="number"&&Number.isFinite(m)))&&(o[p]=y)}}else return null;return{type:t,transform:[...s],geometry:o}}function gv(t){return typeof t!="string"?"":t.replace(/\\P/gi," ").replace(/\\[A-Za-z][^;]*;/g,"").replace(/[{}]/g,"").replace(/\s+/g," ").trim()}function ZT(t,r,s){return t.layer&&t.layer!=="0"?r.get(t.layer)??s:s}function QT(t){const r=Math.max(0,Math.min(16777215,Math.trunc(t))),s=`#${r.toString(16).padStart(6,"0")}`,o=r>>16&255,l=r>>8&255,u=r&255;return o+l+u<72?"#d5e1e8":s}function JT(t){const r=new Map;for(const s of Object.values(t.tables?.layer?.layers??{}))Number.isFinite(s.color)&&r.set(s.name,QT(s.color));return r}function eA(t,r,s,o){const l=o-s;if(!Number.isFinite(l))return[];const u=(l%(Math.PI*2)+Math.PI*2)%(Math.PI*2)||Math.PI*2,g=Math.max(8,Math.min(96,Math.ceil(Math.abs(u)/(Math.PI/24))));return Array.from({length:g+1},(p,y)=>{const m=s+u*y/g;return{x:t.x+Math.cos(m)*r,y:t.y+Math.sin(m)*r}})}function tA(t,r){if(!Array.isArray(t))return[];const s=t.map(u=>{if(!u||typeof u!="object")return null;const g=u,p=Pa(g);return p?{...p,bulge:Ft(g.bulge,0)}:null}).filter(u=>u!==null);if(s.length<2)return s.map(({x:u,y:g})=>({x:u,y:g}));const o=[{x:s[0].x,y:s[0].y}],l=r?s.length:s.length-1;for(let u=0;u<l;u+=1){const g=s[u],p=s[(u+1)%s.length],y=g.bulge,m=p.x-g.x,b=p.y-g.y,f=Math.hypot(m,b);if(Math.abs(y)<1e-5||f<1e-8){o.push({x:p.x,y:p.y});continue}const v=4*Math.atan(y),E=f*(1-y*y)/(4*y),R={x:(g.x+p.x)/2-b/f*E,y:(g.y+p.y)/2+m/f*E},T=Math.atan2(g.y-R.y,g.x-R.x),S=Math.max(4,Math.min(48,Math.ceil(Math.abs(v)/(Math.PI/16))));for(let A=1;A<=S;A+=1){const I=T+v*A/S;o.push({x:R.x+Math.cos(I)*Math.hypot(g.x-R.x,g.y-R.y),y:R.y+Math.sin(I)*Math.hypot(g.x-R.x,g.y-R.y)})}}return r&&o.length>1&&o.pop(),o}function aA(t,r){const s=Pa(t.position)??{x:0,y:0},o=Pa(r.position)??{x:0,y:0},l=Ft(t.xScale,1),u=Ft(t.yScale,1),g=Ft(t.rotation,0)*Math.PI/180,p=Math.cos(g),y=Math.sin(g),m=p*l,b=y*l,f=-y*u,v=p*u;return[m,b,f,v,s.x-m*o.x-f*o.y,s.y-b*o.x-v*o.y]}function Mr(t,r,s,o,l){const u=r.map(g=>hv(o,g));u.length>=2&&t.paths.push({points:u,closed:s,color:l})}function mv(t,r,s,o,l,u,g=new Set,p=0){if(p>8){u.unsupported.add("nested block depth");return}for(const y of t){if(!y)continue;const m=y,b=String(m.type??"").toUpperCase();if(!b||m.visible===!1)continue;const f=ZT(m,s,l);if(b==="INSERT"){const E=String(m.name??""),R=Object.entries(r).find(([I])=>I.toUpperCase()===E.toUpperCase())?.[1];if(!R||g.has(E.toUpperCase())){u.unsupported.add(b);continue}u.nestedInsertCount+=1;const T=WT(o,aA(m,R)),S=m.layer&&m.layer!=="0"?s.get(m.layer)??l:l,A=new Set(g);A.add(E.toUpperCase()),mv(R.entities??[],r,s,T,S,u,A,p+1);continue}const v=KT(b,m,o);if(v&&u.primitives.push(v),b==="LINE"){Mr(u,gi(m.vertices),!1,o,f);continue}if(b==="CIRCLE"||b==="ARC"){const E=Pa(m.center),R=Ft(m.radius,0);if(!E||R<=0)continue;const T=b==="ARC"?Ft(m.startAngle,0):0,S=b==="ARC"?Ft(m.endAngle,Math.PI*2):Math.PI*2;Mr(u,eA(E,R,T,S),b==="CIRCLE",o,f);continue}if(b==="ELLIPSE"){const E=Pa(m.center),R=Pa(m.majorAxisEndPoint),T=Ft(m.axisRatio,1);if(!E||!R||T<=0)continue;const S=Ft(m.startAngle,0),A=Ft(m.endAngle,Math.PI*2)-S;if(!Number.isFinite(A))continue;const I=(A%(Math.PI*2)+Math.PI*2)%(Math.PI*2)||Math.PI*2,L=S+I,N=Math.max(12,Math.min(96,Math.ceil((L-S)*24))),x=Array.from({length:N+1},(q,C)=>{const P=S+(L-S)*C/N;return{x:E.x+R.x*Math.cos(P)-R.y*T*Math.sin(P),y:E.y+R.y*Math.cos(P)+R.x*T*Math.sin(P)}});Mr(u,x,Math.abs(L-S-Math.PI*2)<.03,o,f);continue}if(b==="LWPOLYLINE"||b==="POLYLINE"){const E=m.shape===!0||(Number(m.shape)&1)===1,R=tA(m.vertices,E);Mr(u,R,E,o,f);continue}if(b==="SOLID"||b==="3DFACE"){const E=gi(m.points??m.vertices);Mr(u,E,!0,o,f);continue}if(b==="SPLINE"){const E=gi(m.fitPoints).length>=2?gi(m.fitPoints):gi(m.controlPoints);Mr(u,E,m.closed===!0,o,f),E.length&&u.unsupported.add("SPLINE approximation");continue}if(b==="TEXT"||b==="MTEXT"||b==="ATTDEF"){const E=gv(m.text),R=Pa(m.startPoint)??Pa(m.position);if(!R||!E)continue;const T=hv(o,R),S=Math.max(1,Ft(m.textHeight,Ft(m.height,2.5))),A=Math.max(Math.hypot(o[0],o[1]),Math.hypot(o[2],o[3]),.1);u.texts.push({point:T,text:E,height:S*A,rotation:Ft(m.rotation,0)-Math.atan2(o[1],o[0])*180/Math.PI,color:f});continue}if(b==="POINT"){const E=Pa(m.position);E&&(Mr(u,[{x:E.x-.5,y:E.y},{x:E.x+.5,y:E.y}],!1,o,f),Mr(u,[{x:E.x,y:E.y-.5},{x:E.x,y:E.y+.5}],!1,o,f));continue}u.unsupported.add(b)}}function yv(t){const r=[...t.paths.flatMap(s=>s.points),...t.texts.map(s=>s.point)];return r.length?{minX:Math.min(...r.map(s=>s.x)),minY:Math.min(...r.map(s=>s.y)),maxX:Math.max(...r.map(s=>s.x)),maxY:Math.max(...r.map(s=>s.y))}:null}function nA(t){const r=yv(t);if(!r)return;const s=Math.max(r.maxX-r.minX,1e-6),o=Math.max(r.maxY-r.minY,1e-6),l=Math.min((Ql-ao*2)/s,(hi-ao*2)/o),u=b=>ao+(b-r.minX)*l+(Ql-ao*2-s*l)/2,g=b=>hi-ao-(b-r.minY)*l-(hi-ao*2-o*l)/2,p=b=>b.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&apos;"),y=t.paths.map(b=>{const f=b.points.map((v,E)=>`${E?"L":"M"}${u(v.x).toFixed(2)} ${g(v.y).toFixed(2)}`);return b.closed&&f.push("Z"),`<path d="${f.join(" ")}" fill="none" stroke="${b.color}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>`}).join(""),m=t.texts.map(b=>{const f=u(b.point.x),v=g(b.point.y),E=Math.max(4,Math.min(20,b.height*l));return`<text x="${f.toFixed(2)}" y="${v.toFixed(2)}" fill="${b.color}" font-family="Arial Narrow,sans-serif" font-size="${E.toFixed(2)}" transform="rotate(${-b.rotation.toFixed(2)} ${f.toFixed(2)} ${v.toFixed(2)})">${p(b.text)}</text>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Ql} ${hi}" role="img"><rect width="${Ql}" height="${hi}" fill="#0d1722"/>${y}${m}</svg>`}function rA(t,r,s){const o=Pa(s.position)??{x:0,y:0},l=Pa(r.position)??{x:0,y:0},u=Ft(s.xScale,1),g=Ft(s.yScale,1),p=Ft(s.rotation,0)*Math.PI/180,y=Math.cos(p),m=Math.sin(p),b=[{x:t.minX,y:t.minY},{x:t.minX,y:t.maxY},{x:t.maxX,y:t.minY},{x:t.maxX,y:t.maxY}].map(f=>{const v=(f.x-l.x)*u,E=(f.y-l.y)*g;return{x:o.x+y*v-m*E,y:o.y+m*v+y*E}});return{minX:Math.min(...b.map(f=>f.x)),minY:Math.min(...b.map(f=>f.y)),maxX:Math.max(...b.map(f=>f.x)),maxY:Math.max(...b.map(f=>f.y))}}function sA(t){return Pa(t.startPoint)??Pa(t.position)}function oA(t){return gv(t.text)}function bv(t,r){return r.map(s=>s).filter(s=>s.type?.toUpperCase()==="INSERT"&&String(s.name??"").toUpperCase()===t.toUpperCase())}function iA(t){const r=new Map;for(const s of t){const o=String(s.layer??"0").trim()||"0",l=Ft(s.rotation,0),u=Math.round((l%360+360)%360),g=`${o.toUpperCase()}|${u}`,p=r.get(g);p?p.count+=1:r.set(g,{layer:o,rotationDegrees:u,count:1})}return[...r.values()].sort((s,o)=>s.layer.localeCompare(o.layer)||s.rotationDegrees-o.rotationDegrees)}function lA(t,r,s,o){const l=bv(t,o),u=l.filter(f=>!XT(f.layer)),g=l.length>0&&u.length===0;if(fv(t))return{labels:[],skippedContextOnly:g};const p=o.map(f=>f).filter(f=>["TEXT","MTEXT","ATTRIB"].includes(String(f.type??"").toUpperCase())).map(f=>({text:oA(f),point:sA(f),height:Math.max(1,Ft(f.textHeight,Ft(f.height,2.5)))})).filter(f=>!!(f.text&&f.point)&&!ef(f.text)),y=[];for(const f of u){const v=rA(s,r,f),E=(v.minY+v.maxY)/2,R=Math.max(v.maxX-v.minX,1),T=Math.max(v.maxY-v.minY,1),A=p.map(P=>{const z=P.point.x-v.maxX,Y=Math.abs(P.point.y-E),ee=Math.max(R*8,P.height*40,30),J=Math.max(T*1.1,P.height*7);return{...P,dx:z,dy:Y,score:Math.max(0,z)+Y*1.75,maxGap:ee,maxVertical:J}}).filter(P=>P.dx>=-P.height*.5&&P.dx<=P.maxGap&&P.dy<=P.maxVertical).filter(P=>P.dx>=0).sort((P,z)=>P.score-z.score),I=A.length?A:p.map(P=>({...P,dx:P.point.x-v.maxX,dy:Math.abs(P.point.y-E),score:Math.hypot(P.point.x-(v.minX+v.maxX)/2,P.point.y-E),maxGap:Math.max(R*10,P.height*50,40),maxVertical:Math.max(T*2,P.height*10)})).filter(P=>P.score<=Math.max(R*8,T*10,P.height*60)).sort((P,z)=>P.score-z.score),L=I[0];if(!L)continue;const N=Math.max(L.height*2,R*.04,.5),x=Math.max(L.height*7,T*.8),q=I.filter(P=>Math.abs(P.point.x-L.point.x)<=N&&Math.abs(P.point.y-L.point.y)<=x).sort((P,z)=>z.point.y-P.point.y).slice(0,8),C=[...new Set(q.map(P=>P.text))].join(" · ");C&&y.push({text:C,score:L.score})}const m=new Map;for(const f of y){const v=f.text.toLowerCase().replace(/\s+/g," ").trim(),E=m.get(v);(E===void 0||f.score<E.score)&&m.set(v,f)}const b=u.length>1&&m.size>1;return{labels:b?[]:[...m.values()].sort((f,v)=>f.score-v.score).slice(0,4).map(f=>f.text),skippedContextOnly:g,...b?{ambiguous:!0}:{}}}function fc(t,r){let s;try{s=new uv().parseSync(t)}catch(g){const p=g instanceof Error?g.message:"Unknown DXF parser error";throw new Error(`The overview DXF could not be read: ${p}`)}if(!s?.blocks||!Array.isArray(s.entities))throw new Error("The overview DXF does not contain readable block and model-space data.");const o=JT(s),l=new Map(Object.entries(s.blocks).map(([g,p])=>[g.toUpperCase(),p])),u=new Map;for(const g of new Set(r)){const p=l.get(g.toUpperCase());if(!p||g.startsWith("*"))continue;const y={paths:[],texts:[],unsupported:new Set,primitives:[],nestedInsertCount:0};mv(p.entities??[],s.blocks,o,VT,HT,y,new Set([p.name.toUpperCase()]));const m=yv(y),b=y.paths.flatMap(N=>N.points),f=b.length?{minX:Math.min(...b.map(N=>N.x)),minY:Math.min(...b.map(N=>N.y)),maxX:Math.max(...b.map(N=>N.x)),maxY:Math.max(...b.map(N=>N.y))}:null,v=f?f.maxX-f.minX:null,E=f?f.maxY-f.minY:null,R=y.primitives.reduce((N,x)=>(N[x.type]=(N[x.type]??0)+1,N),{}),T=s.header?.$INSUNITS,S={schemaVersion:1,blockName:g,unitsCode:typeof T=="number"&&Number.isInteger(T)?T:null,basePoint:Dp(p.position)??{x:0,y:0,z:0},bounds:f,width:v,height:E,aspectRatio:v!==null&&E!==null&&E>0?v/E:null,primitiveCounts:R,primitives:y.primitives,nestedInsertCount:y.nestedInsertCount,unsupportedEntities:[...y.unsupported].sort(),transformPolicy:{allowedRotationsDegrees:null,mirrorAllowed:null,uniformScalingAllowed:null,nonUniformScalingAllowed:null,status:"UNSPECIFIED_REQUIRES_REVIEW"}},A=nA(y),I=iA(bv(g,s.entities)),L=m?lA(g,p,m,s.entities):{labels:[],skippedContextOnly:!1};u.set(g,{...A?{previewSvg:A}:{},geometryDescriptor:S,nearbyLabels:L.labels,...L.skippedContextOnly?{labelMatchSkipped:!0}:{},...L.ambiguous?{labelMatchAmbiguous:!0}:{},...I.length?{sourcePlacements:I}:{}})}return u}const ut=(t,r)=>t.find(s=>s.code===r)?.value.trim()??"",ba=t=>ut(t,0).toUpperCase(),no=t=>ut(t,ba(t)==="DIMSTYLE"?105:5).toUpperCase(),sr=(...t)=>{const r=[];for(let s=0;s<t.length;s+=2)r.push({code:Number(t[s]),value:String(t[s+1])});return r},Py=t=>t>=330&&t<=369||t>=390&&t<=399||t===480||t===481||t===1005,Zu=t=>["DICTIONARY","ACDBDICTIONARYWDFLT"].includes(ba(t)),cA=new Set(["BLOCK","ENDBLK","LINE","ARC","CIRCLE","ELLIPSE","LWPOLYLINE","POLYLINE","VERTEX","SEQEND","SPLINE","POINT","SOLID","TRACE","3DFACE","TEXT","MTEXT","ATTDEF","ATTRIB","INSERT","HATCH","DIMENSION","LEADER","TOLERANCE"]),dA=["VPORT","LTYPE","LAYER","STYLE","VIEW","UCS","APPID","DIMSTYLE","BLOCK_RECORD"];function or(t){const r=[];for(const s of t){if(s.code===0&&r.push([]),!r.length)throw new Error("Invalid DXF record boundary.");r[r.length-1].push(s)}return r}function uA(t){let r=0;return t.filter(s=>s.code===102&&s.value.trim()==="{BLKREFS"?(r=1,!1):r?(s.code===102&&s.value.trim().startsWith("{")&&r++,s.code===102&&s.value.trim()==="}"&&r--,!1):!0)}class tf{sections=new Map;tables=new Map;blocks=new Map;modelRecords;text;objects;recordsByHandle=new Map;blockForRecord=new Map;tableForRecord=new Map;tableHandles=new Set;maxHandle=0;constructor(r){const s=fo(r);let o="";for(let b=0;b<s.content.length;b+=16384)o+=String.fromCharCode(...s.content.subarray(b,b+16384));this.text=o;const l=o.replace(/^\uFEFF/,"").split(/\r\n|\n|\r/);for(;l.length&&l.at(-1)==="";)l.pop();if(l.length%2)throw new Error("DXF has an incomplete group-code/value pair.");const u=[];for(let b=0;b<l.length;b+=2){const f=Number(l[b].trim());if(!Number.isInteger(f))throw new Error("DXF has an invalid group code.");u.push({code:f,value:l[b+1]})}let g="";for(let b=0;b<u.length;b++){const f=u[b];if(f.code===0&&f.value.trim()==="SECTION"){if(g||u[b+1]?.code!==2)throw new Error("Invalid DXF section.");if(g=u[++b].value.trim().toUpperCase(),this.sections.has(g))throw new Error("Duplicate DXF section.");this.sections.set(g,[])}else f.code===0&&f.value.trim()==="ENDSEC"?g="":g&&this.sections.get(g).push(f)}if(g||!this.sections.has("BLOCKS")||!this.sections.has("ENTITIES"))throw new Error("A complete ASCII source DXF with BLOCKS and ENTITIES is required.");const p=or(this.sections.get("TABLES")??[]);let y;for(const b of p)if(ba(b)==="TABLE")y={name:ut(b,2).toUpperCase(),header:b,records:[]},this.tables.set(y.name,y),this.tableHandles.add(no(b));else if(ba(b)==="ENDTAB")y=void 0;else if(y){const f=ba(b)==="BLOCK_RECORD"?uA(b):b;y.records.push(f),this.tableForRecord.set(f,y)}let m;for(const b of or(this.sections.get("BLOCKS"))){if(ba(b)==="BLOCK"){const f=ut(b,2);if(m={name:f,records:[]},this.blocks.has(f.toUpperCase()))throw new Error("Duplicate source block definition.");this.blocks.set(f.toUpperCase(),m)}if(!m)throw new Error("DXF block definition is incomplete.");m.records.push(b),this.blockForRecord.set(b,m.name.toUpperCase()),ba(b)==="ENDBLK"&&(m=void 0)}if(m)throw new Error("DXF block definition has no ENDBLK.");this.modelRecords=or(this.sections.get("ENTITIES")),this.objects=or(this.sections.get("OBJECTS")??[]);for(const b of[...[...this.tables.values()].flatMap(f=>f.records),...[...this.blocks.values()].flatMap(f=>f.records),...this.modelRecords,...this.objects]){const f=no(b);if(f){if(this.recordsByHandle.has(f))throw new Error("Duplicate DXF entity handle.");this.recordsByHandle.set(f,b),this.maxHandle=Math.max(this.maxHandle,parseInt(f,16)||0)}}for(const b of this.tableHandles)this.maxHandle=Math.max(this.maxHandle,parseInt(b,16)||0)}placements(){const r=new Map;for(const s of this.modelRecords){if(ba(s)!=="INSERT"||ut(s,67)==="1"||ut(s,410)&&ut(s,410).toUpperCase()!=="MODEL")continue;const o=ut(s,2);if(!o||o.startsWith("*"))continue;const l=this.blocks.get(o.toUpperCase())?.name??o,u=r.get(l)??new Set;u.add(ut(s,8)||"0"),r.set(l,u)}return r}layerDetails(r){const s=this.tables.get("LAYER")?.records.find(o=>ut(o,2).toUpperCase()===r.toUpperCase());return s?`color=${Math.abs(Number(ut(s,62)||"7"))};lineweight=${ut(s,370)||"-3"};linetype=${ut(s,6)||"CONTINUOUS"}`:null}nativeAssetInfo(){const r=this.modelRecords.filter(l=>!["ATTRIB","VERTEX","SEQEND"].includes(ba(l))),s=r.length?no(r[0]):"";if(!r.length||!s)throw new Error("Native symbol DXF has no verifiable model-space geometry.");const o=this.tables.get("STYLE")?.records.flatMap(l=>[ut(l,3),ut(l,4)].filter(Boolean).flatMap(u=>/\.shx$/i.test(u)?[u]:u.includes(".")?[]:[`${u}.shx`]))??[];return{entityCount:r.length,firstHandle:s,requiredShapeFonts:[...new Set(o)]}}isolate(r){let s=this.maxHandle+1;const o=()=>(s++).toString(16).toUpperCase(),l=new Set,u=new Set,g=new Set,p=new Set,y=[],m=(U,G=!0)=>{Zu(U)&&G&&!g.has(U)&&(g.add(U),l.has(U)&&y.push(U)),l.has(U)||(l.add(U),y.push(U));const ie=this.tableForRecord.get(U);ie&&p.add(ie)},b=U=>{const G=U.toUpperCase();if(u.has(G))return;const ie=this.blocks.get(G);if(!ie||G.startsWith("*MODEL_SPACE")||G.startsWith("*PAPER_SPACE"))throw new Error(`Missing or external block dependency: ${U}`);if(Number(ut(ie.records[0],70))&28)throw new Error("External-reference blocks require native AutoCAD extraction.");u.add(G),ie.records.forEach(Ee=>{if(!cA.has(ba(Ee)))throw new Error(`Unsupported native block entity: ${ba(Ee)}`);m(Ee)});const me=this.tables.get("BLOCK_RECORD")?.records.find(Ee=>ut(Ee,2).toUpperCase()===G);if(!me)throw new Error("Source block has no BLOCK_RECORD; save a modern ASCII DXF first.");m(me)},f=(U,G,ie=!0)=>{const me=this.tables.get(U)?.records.find(Ee=>ut(Ee,2).toUpperCase()===G.toUpperCase());if(me)U==="BLOCK_RECORD"?b(ut(me,2)):m(me);else if(ie)throw new Error(`Missing ${U} dependency: ${G}`)};b(r);for(const U of dA){const G=this.tables.get(U);if(!G)throw new Error(`Native symbol DXF is missing required ${U} table after safe repair.`);if(p.add(G),U==="VPORT"){const ie=G.records.find(me=>ut(me,2).toUpperCase()==="*ACTIVE");if(!ie)throw new Error("Native symbol DXF has no active *ACTIVE VPORT record after safe repair.");m(ie)}}f("LAYER","0");for(const U of["CONTINUOUS","BYLAYER","BYBLOCK"])f("LTYPE",U,!1);for(f("STYLE","STANDARD",!1),f("APPID","ACAD",!1),f("DIMSTYLE","STANDARD",!1);y.length;){const U=y.shift(),G=ba(U);if(/IMAGEDEF|UNDERLAY|PDFDEFINITION|DGNDEFINITION|DWFDEFINITION|PROXY/.test(G))throw new Error(`External/proxy dependency ${G} requires native AutoCAD extraction.`);(G==="INSERT"||G==="DIMENSION")&&b(ut(U,2)),G==="DIMENSION"&&f("DIMSTYLE",ut(U,3)||"STANDARD");for(let ie=0;ie<U.length;ie++){const me=U[ie];if(me.code===8&&f("LAYER",me.value.trim()||"0"),me.code===6&&!["BYLAYER","BYBLOCK",""].includes(me.value.trim().toUpperCase())&&f("LTYPE",me.value.trim()),me.code===7&&me.value.trim()&&f("STYLE",me.value.trim()),me.code===1001&&f("APPID",me.value.trim()),!Py(me.code)||!me.value.trim()||me.value.trim()==="0"||Zu(U)&&[350,360].includes(me.code)&&U[ie-1]?.code===3&&!g.has(U))continue;const Ee=me.value.trim().toUpperCase();if(this.tableHandles.has(Ee))continue;const Be=this.recordsByHandle.get(Ee);if(!Be)throw new Error(`Unresolved native DXF handle reference (${me.code}).`);const Re=this.blockForRecord.get(Be);if(Re&&!u.has(Re))throw new Error("Block metadata references unrelated drawing geometry; use native AutoCAD extraction.");if(this.modelRecords.includes(Be))throw new Error("Block metadata references source model-space geometry; use native AutoCAD extraction.");ba(Be)==="BLOCK_RECORD"?b(ut(Be,2)):m(Be,me.code!==330)}}const v=new Set,E=new Set,R=U=>{if(v.has(U))throw new Error("Circular block references cannot be isolated safely.");if(!E.has(U)){v.add(U);for(const G of this.blocks.get(U).records)["INSERT","DIMENSION"].includes(ba(G))&&R(ut(G,2).toUpperCase());v.delete(U),E.add(U)}};if(R(r.toUpperCase()),[...l].some(U=>/BLOCK.*(?:PARAMETER|ACTION)|BLOCKREPRESENTATION|EVALUATION_GRAPH/.test(ba(U))||U.some(G=>G.code===3&&/ACAD_ENHANCEDBLOCK/i.test(G.value))))throw new Error("Dynamic blocks require native AutoCAD extraction; their behavior is not approximated.");const T=this.tables.get("BLOCK_RECORD");p.add(T);const S=this.blocks.get(r.toUpperCase()),A=T.records.find(U=>ut(U,2).toUpperCase()===r.toUpperCase()),I=o(),L=(U,G)=>sr(0,"BLOCK_RECORD",5,G,330,no(T.header),100,"AcDbSymbolTableRecord",100,"AcDbBlockTableRecord",2,U,70,0,280,1,281,0),N=U=>U.map(G=>[2,3].includes(G.code)?{...G,value:"*Model_Space"}:ba(U)==="BLOCK"&&[10,20,30,70].includes(G.code)?{...G,value:"0"}:G),x=[];for(const U of[...p].sort((G,ie)=>G.name==="BLOCK_RECORD"?1:ie.name==="BLOCK_RECORD"?-1:0)){const G=U.records.filter(ie=>l.has(ie)).map(ie=>ie===A?N(ie):ie);U.name==="BLOCK_RECORD"&&G.push(L("*Paper_Space",I)),x.push(...sr(0,"TABLE",2,U.name,5,no(U.header),330,"0",100,"AcDbSymbolTable",70,G.length),...U.name==="DIMSTYLE"?sr(100,"AcDbDimStyleTable"):[],...G.flat(),...sr(0,"ENDTAB"))}const q=[...N(S.records[0]),...S.records.at(-1),...sr(0,"BLOCK",5,o(),330,I,100,"AcDbEntity",8,"0",100,"AcDbBlockBegin",2,"*Paper_Space",70,0,10,0,20,0,30,0,3,"*Paper_Space",1,"",0,"ENDBLK",5,o(),330,I,100,"AcDbEntity",8,"0",100,"AcDbBlockEnd")];for(const U of u)U!==r.toUpperCase()&&q.push(...this.blocks.get(U).records.flat());const C=this.objects.filter(U=>l.has(U)).map(U=>!Zu(U)||g.has(U)?U:U.filter((G,ie)=>G.code===3&&[350,360].includes(U[ie+1]?.code)?l.has(this.recordsByHandle.get(U[ie+1].value.trim().toUpperCase())):[350,360].includes(G.code)&&U[ie-1]?.code===3?l.has(this.recordsByHandle.get(G.value.trim().toUpperCase())):!0)).flat(),P=S.records.slice(1,-1).flat();if(!P.length)throw new Error("The selected block contains no native entities.");const z=new Set(["$ACADVER","$DWGCODEPAGE","$INSUNITS","$MEASUREMENT","$LTSCALE","$CELTSCALE","$PSLTSCALE"]),Y=[];let ee=!1;for(const U of this.sections.get("HEADER")??[])U.code===9&&(ee=z.has(U.value.trim())),ee&&Y.push(U);Y.push(...sr(9,"$HANDSEED",5,o(),9,"$INSBASE",10,ut(S.records[0],10)||"0",20,ut(S.records[0],20)||"0",30,ut(S.records[0],30)||"0"));const J=new Set([...l].map(U=>ba(U))),be=or(this.sections.get("CLASSES")??[]).filter(U=>J.has(ut(U,1).toUpperCase())).flat(),de=(U,G)=>[...sr(0,"SECTION",2,U),...G,...sr(0,"ENDSEC")],ne=[...de("HEADER",Y),...be.length?de("CLASSES",be):[],...de("TABLES",x),...de("BLOCKS",q),...de("ENTITIES",P),...C.length?de("OBJECTS",C):[],...sr(0,"EOF")],$=new Set;for(const U of[...or(x),...or(q),...or(P),...or(C)]){const G=no(U);if(G){if($.has(G))throw new Error("Duplicate handle in isolated DXF.");$.add(G)}}for(const U of ne)if(Py(U.code)&&U.value.trim()&&U.value.trim()!=="0"&&!$.has(U.value.trim().toUpperCase()))throw new Error(`A required DXF reference was not retained (${U.code}).`);const Z=ne.map(U=>`${U.code}\r
${U.value}\r
`).join(""),fe=new Uint8Array(Z.length);for(let U=0;U<Z.length;U++)fe[U]=Z.charCodeAt(U);const we=fo(fe).content;let k="";for(let U=0;U<we.length;U+=16384)k+=String.fromCharCode(...we.subarray(U,U+16384));Qp(k);const ae=new uv().parseSync(k);if(!ae?.entities.length||!ae.blocks?.["*Model_Space"])throw new Error("The isolated block DXF failed its structural round-trip validation.");return we}}const Qu=(t,r)=>t.item.fields.find(s=>s.label===r)?.value.trim()??"";function ky(t,r){const o=t.reviewCandidates.filter(p=>p.sourceGroup===r).filter(p=>p.item.category==="symbol"),u=[...t.companyItems,...Object.values(t.projects).flatMap(p=>p.items)].filter(p=>p.category==="symbol"&&p.fields.some(y=>y.label==="Source drawing ID"&&y.value===r)).filter(p=>p.reviewStatus==="reviewed"),g=[...new Set(u.flatMap(p=>p.fields.filter(y=>y.label==="Target CAD layer"||y.label==="Source insert layer(s)").map(y=>y.value).filter(Boolean)))];return{pending:o.filter(p=>p.status==="needs-review").length,approved:u.length,dismissed:o.filter(p=>p.status==="dismissed").length,layers:g}}function pA(t,r,s,o=new Set){if(t.format!=="DXF"||t.category!=="company-standard")throw new Error("Select a saved DXF classified as a Legends Library standard. DWG still uses the AutoCAD extractor.");const l=new tf(r),u=l.placements(),g=[...u].filter(([,S])=>S.size===1&&!!Sp[[...S][0].trim().toUpperCase()]),p=fc(l.text,g.map(([S])=>S)),y=[],m=[],b=new Map,f=[];let v=0;const E=new Set,R=[...s.reviewCandidates],T=(S,A,I,L=[])=>{const N=`extract-${t.id}-${S}-${A}`;return{id:N,proposedScope:"company",sourceGroup:t.id,status:"needs-review",item:{id:N,category:S==="BLOCK"?"symbol":"layer",name:`${S==="BLOCK"?"Block":"LAYER"} · ${A}`,summary:"Extracted from the saved DXF on this device. Only verified placement layers can be batch-approved.",sourceFile:t.label,sourceKind:"extracted-dwg",scope:"company",reviewStatus:"needs-review",canPromote:!1,fields:[{label:S==="BLOCK"?"Block name":"CAD name",value:A},{label:"Source drawing ID",value:t.id},{label:"Source discipline",value:t.discipline},{label:"Neutral source alias",value:"SOURCE_LOCAL"},{label:"Extracted details",value:I},...L]}}};for(const[S,A]of u){const I=[...A][0];if(A.size!==1||!Sp[I.trim().toUpperCase()]){f.push({blockName:S,reason:A.size>1?"Mixed placement layers; review required.":"Internal or unsupported placement layer."});continue}const L=R.find(C=>C.sourceGroup===t.id&&Qu(C,"Block name").toUpperCase()===S.toUpperCase()),N=[...s.companyItems,...Object.values(s.projects).flatMap(C=>C.items)].some(C=>C.fields.some(P=>P.label==="Source drawing ID"&&P.value===t.id)&&C.fields.some(P=>P.label==="Block name"&&P.value.trim().toUpperCase()===S.toUpperCase()));if(L&&L.status!=="needs-review"||N){v++;continue}if(!l.layerDetails(I)){f.push({blockName:S,reason:"The placement layer has no LAYER table record."});continue}const q=L&&Qu(L,"Block asset ID")||`${t.id}|${S}`;try{if(!o.has(q)){const P=l.isolate(S),z=p.get(S);y.push({id:q,sourceId:t.id,blockName:S,content:P,format:"DXF",previewSvg:z?.previewSvg??null,nearbyLabels:z?.nearbyLabels??[],labelMatchAmbiguous:z?.labelMatchAmbiguous??!1,labelMatchSkipped:z?.labelMatchSkipped??!0,sourcePlacements:z?.sourcePlacements??[],...z?.geometryDescriptor?{geometryDescriptor:z.geometryDescriptor}:{}})}const C=T("BLOCK",S,`sourceLayer=${I};nativeIsolatedDxf=true`,[{label:"Block asset ID",value:q},{label:"Fallback category",value:""},{label:"Source insert layer(s)",value:I}]);if(L){const P=new Set(["Extracted details","Source insert layer(s)","Block asset ID"]);b.set(L.id,{...L,item:{...L.item,fields:[...L.item.fields.filter(z=>!P.has(z.label)),...C.item.fields.filter(z=>P.has(z.label))]}})}else m.push(C);E.add(I)}catch(C){f.push({blockName:S,reason:C instanceof Error?C.message:"Native DXF isolation failed."})}}for(const S of E){const A=R.some(L=>L.sourceGroup===t.id&&L.item.category==="layer"&&Qu(L,"CAD name").toUpperCase()===S.toUpperCase()),I=s.companyItems.some(L=>L.category==="layer"&&L.fields.some(N=>N.label==="Source drawing ID"&&N.value===t.id)&&L.fields.some(N=>N.label==="CAD name"&&N.value.toUpperCase()===S.toUpperCase()));!A&&!I&&m.push(T("LAYER",S,l.layerDetails(S)))}return{library:{...s,reviewCandidates:[...s.reviewCandidates.map(S=>b.get(S.id)??S),...m]},assets:y,skipped:f,preserved:v,prepared:E.size?y.length:0,eligibleSymbols:g.length,addedSymbols:m.filter(S=>S.item.category==="symbol").length,updatedSymbols:b.size,detectedLayers:[...new Set([...u.values()].flatMap(S=>[...S]))]}}const fA=40*1024*1024,hA=40*1024*1024,gA=48,mA=15,yA=32;function bA(t){const r=[];let s=0;for(;s<t.length;){const o=t[s];if(/\s/.test(o)){s+=1;continue}if(o==="("||o===")"){r.push(o),s+=1;continue}if(o==="."&&(s+1===t.length||/[\s)]/.test(t[s+1]))){r.push(o),s+=1;continue}if(o==='"'){let u="";for(s+=1;s<t.length&&t[s]!=='"';)if(t[s]==="\\"&&s+1<t.length){s+=1;const g=t[s];u+=g==="n"?`
`:g==="r"?"\r":g,s+=1}else u+=t[s],s+=1;if(t[s]!=='"')throw new Error("The AutoCAD geometry log contains an unfinished string value.");s+=1,r.push(JSON.stringify(u));continue}const l=s;for(;s<t.length&&!/[\s()]/.test(t[s]);)s+=1;if(l===s)throw new Error("The AutoCAD geometry log contains an invalid value.");r.push(t.slice(l,s))}return r}function Np(t,r,s=0){if(s>40)throw new Error("The AutoCAD geometry log nesting is too deep to read safely.");const o=t[r.index++];if(o===void 0)throw new Error("The AutoCAD geometry log contains an incomplete geometry record.");if(o!=="("){if(o===")")throw new Error("The AutoCAD geometry log contains an unexpected closing bracket.");return o.startsWith('"')?JSON.parse(o):/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(o)?Number(o):o.toLowerCase()==="nil"?null:o.toUpperCase()==="T"?!0:o}const l=[];for(;r.index<t.length&&t[r.index]!==")";){if(t[r.index]==="."){if(l.length!==1)throw new Error("The AutoCAD geometry log contains a malformed pair.");r.index+=1;const u=Np(t,r,s+1);if(t[r.index++]!==")")throw new Error("The AutoCAD geometry log contains a malformed pair.");return{kind:"pair",first:l[0],rest:u}}l.push(Np(t,r,s+1))}if(t[r.index++]!==")")throw new Error("The AutoCAD geometry log contains an incomplete list.");return l}function sc(t){const r=bA(t),s={index:0},o=Np(r,s);if(s.index!==r.length)throw new Error("The AutoCAD geometry log has trailing geometry data.");return o}function oc(t,r){if(Array.isArray(t))for(const s of t){if(s&&typeof s=="object"&&!Array.isArray(s)&&"kind"in s&&String(s.first)===r)return s.rest;if(Array.isArray(s)&&s.length>=2&&s[0]===r)return s.length===2?s[1]:s.slice(1)}}function vA(t,r){return!Array.isArray(t)||t.length<r||t.slice(0,r).some(s=>typeof s!="number"||!Number.isFinite(s))?null:t.slice(0,r)}function EA(t){if(!Array.isArray(t))return{};const r={};for(const s of t){if(s&&typeof s=="object"&&!Array.isArray(s)&&"kind"in s){const o=s;typeof o.first=="string"&&typeof o.rest=="number"&&Number.isFinite(o.rest)&&(r[o.first]=o.rest);continue}!Array.isArray(s)||typeof s[0]!="string"||typeof s[1]!="number"||!Number.isFinite(s[1])||(r[s[0]]=s[1])}return r}function wA(t){const r=sc(t);return Array.isArray(r)?r.filter(s=>typeof s=="string"):[]}function xA(t){if(new TextEncoder().encode(t).byteLength>fA)throw new Error("The AutoCAD geometry log is over the 40 MB local review limit.");const r=new Map,s=[],o=new Set;for(const l of t.split(/\r?\n/)){if(l.startsWith("SCAN|")){const T=l.split("|");T[1]&&Number.isInteger(Number(T[2]))&&o.add(`${T[1]}:${Number(T[2])}`);continue}if(l.startsWith("ENTITY|")){const T=l.indexOf("|NORMALIZED=");if(T<0)continue;const S=l.slice(0,T).split("|"),A=S[3]?.trim(),I=S[4]?.trim().toUpperCase();if(!A||!I)continue;const L=sc(l.slice(T+12));r.set(A,{handle:A,type:I,descriptor:L});continue}if(!l.startsWith("CANDIDATE|"))continue;const u=l.split("|"),g=T=>u.find(S=>S.startsWith(`${T}=`))?.slice(T.length+1),p=u[3]?.trim(),y=u[1]?.trim(),m=Number(u[2]),b=g("SOURCE_HANDLES"),f=g("BOUNDS"),v=g("PRIMITIVE_COUNTS");if(!p||!y||!Number.isInteger(m)||!b)continue;const E=f?sc(f):null,R=vA(E,4);s.push({id:p,sourceAlias:y,page:m,handles:wA(b),bounds:R,primitiveCounts:v?EA(sc(v)):{}})}if(r.size===0||o.size===0)throw new Error("This log has no readable geometry scans. Use AUTOCAD_GEOMETRY_SCAN.log from a current runner.");return{entities:r,candidates:s,pages:o.size}}function Cp(t){return typeof t=="number"&&Number.isFinite(t)?[t]:Array.isArray(t)?t.flatMap(Cp):[]}function vv(t){return Array.isArray(t)?t.flatMap(r=>{if(r&&typeof r=="object"&&!Array.isArray(r)&&"kind"in r){const s=r;return typeof s.first=="number"&&Number.isFinite(s.first)?[{code:s.first,values:Cp(s.rest)}]:[]}return Array.isArray(r)&&typeof r[0]=="number"?[{code:r[0],values:r.slice(1).flatMap(Cp)}]:[]}):[]}function SA(t){return vv(oc(t,"properties"))}function ro(t,r,s=0){const o=t.filter(l=>l.code===r)[s];return!o||o.values.length<2?null:{x:o.values[0],y:o.values[1]}}function Rp(t,r,s){if(!Number.isFinite(s)||Math.abs(s)<1e-5)return[t,r];const o=r.x-t.x,l=r.y-t.y,u=Math.hypot(o,l);if(u<1e-9)return[t,r];const g=4*Math.atan(s),p=u*(1-s*s)/(4*s),y={x:(t.x+r.x)/2-l/u*p,y:(t.y+r.y)/2+o/u*p},m=Math.atan2(t.y-y.y,t.x-y.x),b=Math.hypot(t.x-y.x,t.y-y.y),f=Math.max(4,Math.min(32,Math.ceil(Math.abs(g)/(Math.PI/12))));return Array.from({length:f+1},(v,E)=>{const R=m+g*E/f;return{x:y.x+Math.cos(R)*b,y:y.y+Math.sin(R)*b}})}function Ev(t){const r=SA(t.descriptor),s=t.type;if(s==="LINE"){const o=ro(r,10),l=ro(r,11);return o&&l?[o,l]:[]}if(s==="CIRCLE"||s==="ARC"){const o=ro(r,10),l=r.find(f=>f.code===40)?.values[0]??0;if(!o||l<=0)return[];const u=r.find(f=>f.code===50)?.values[0]??0,g=r.find(f=>f.code===51)?.values[0]??Math.PI*2,p=f=>Math.abs(f)>Math.PI*2+.1?f*Math.PI/180:f,y=s==="CIRCLE"?0:p(u);let m=s==="CIRCLE"?Math.PI*2:p(g)-y;for(;m<=0;)m+=Math.PI*2;const b=Math.max(12,Math.min(48,Math.ceil(m/(Math.PI/12))));return Array.from({length:b+1},(f,v)=>{const E=y+m*v/b;return{x:o.x+Math.cos(E)*l,y:o.y+Math.sin(E)*l}})}if(s==="LWPOLYLINE"){const o=[];let l=null;for(const y of r)y.code===10&&y.values.length>=2?(l={point:{x:y.values[0],y:y.values[1]},bulge:0},o.push(l)):y.code===42&&l&&(l.bulge=y.values[0]??0);const u=oc(t.descriptor,"closed")===!0;if(o.length<2)return o.map(y=>y.point);const g=[],p=u?o.length:o.length-1;for(let y=0;y<p;y+=1){const m=o[y],b=o[(y+1)%o.length],f=Rp(m.point,b.point,m.bulge);g.push(...y?f.slice(1):f)}return u||g.push(o[o.length-1].point),g}if(s==="POLYLINE"){const o=oc(t.descriptor,"polylineVertices");if(!Array.isArray(o))return[];const l=o.flatMap(y=>{const m=vv(y),b=ro(m,10);return b?[{point:b,bulge:m.find(f=>f.code===42)?.values[0]??0}]:[]});if(l.length<2)return l.map(y=>y.point);const u=oc(t.descriptor,"closed")===!0,g=u?l.length:l.length-1,p=[];for(let y=0;y<g;y+=1){const m=l[y],b=l[(y+1)%l.length],f=Rp(m.point,b.point,m.bulge);p.push(...y?f.slice(1):f)}return u||p.push(l[l.length-1].point),p}if(s==="ELLIPSE"){const o=ro(r,10),l=ro(r,11),u=r.find(b=>b.code===40)?.values[0]??0;if(!o||!l||u<=0)return[];const g=r.find(b=>b.code===41)?.values[0]??0;let y=(r.find(b=>b.code===42)?.values[0]??Math.PI*2)-g;for(;y<=0;)y+=Math.PI*2;if(!Number.isFinite(y)||y>Math.PI*2+1e-6)return[];const m=Math.max(12,Math.min(96,Math.ceil(y/(Math.PI/24))));return Array.from({length:m+1},(b,f)=>{const v=g+y*f/m,E=Math.cos(v),R=Math.sin(v)*u;return{x:o.x+l.x*E-l.y*R,y:o.y+l.y*E+l.x*R}})}return s==="SPLINE"?r.filter(o=>o.code===11&&o.values.length>=2).map(o=>({x:o.values[0],y:o.values[1]})):[]}function wv(t){const r=t.geometry,s=t.transform,o=u=>({x:s[0]*u.x+s[2]*u.y+s[4],y:s[1]*u.x+s[3]*u.y+s[5]}),l=r.vertices??r.fitPoints??r.controlPoints;if((t.type==="LINE"||t.type==="SPLINE")&&l?.length)return l.map(o);if(t.type==="LWPOLYLINE"||t.type==="POLYLINE"){if(!l?.length)return[];const u=r.closed===!0,g=[],p=u?l.length:l.length-1;for(let y=0;y<p;y+=1){const m=l[y],b=l[(y+1)%l.length],f=Rp(m,b,m.bulge??0).map(o);g.push(...y?f.slice(1):f)}return u||g.push(o(l[l.length-1])),g}if(t.type==="CIRCLE"||t.type==="ARC"){const u=r.center,g=Number(r.radius);if(!u||!Number.isFinite(g)||g<=0)return[];const p=t.type==="ARC"?Number(r.startAngle??0):0;let y=t.type==="ARC"?Number(r.endAngle??p+Math.PI*2)-p:Math.PI*2;for(;y<=0;)y+=Math.PI*2;const m=Math.max(12,Math.min(48,Math.ceil(y/(Math.PI/12))));return Array.from({length:m+1},(b,f)=>{const v=p+y*f/m;return o({x:u.x+Math.cos(v)*g,y:u.y+Math.sin(v)*g})})}if(t.type==="ELLIPSE"){const u=r.center,g=r.majorAxisEndPoint,p=Number(r.axisRatio);if(!u||!g||!Number.isFinite(p)||p<=0)return[];const y=Number(r.startAngle??0);let b=Number(r.endAngle??Math.PI*2)-y;for(;b<=0;)b+=Math.PI*2;if(!Number.isFinite(b)||b>Math.PI*2+1e-6)return[];const f=Math.max(12,Math.min(96,Math.ceil(b/(Math.PI/24))));return Array.from({length:f+1},(v,E)=>{const R=y+b*E/f;return o({x:u.x+g.x*Math.cos(R)-g.y*p*Math.sin(R),y:u.y+g.y*Math.cos(R)+g.x*p*Math.sin(R)})})}return[]}function xv(t,r=gA){return t.length<=r?t:Array.from({length:r},(s,o)=>t[Math.floor(o*(t.length-1)/(r-1))])}function _p(t){const r=xv(t.filter(l=>Number.isFinite(l.x)&&Number.isFinite(l.y)));if(r.length<2)return[];const s={x:r.reduce((l,u)=>l+u.x,0)/r.length,y:r.reduce((l,u)=>l+u.y,0)/r.length},o=Math.sqrt(r.reduce((l,u)=>l+(u.x-s.x)**2+(u.y-s.y)**2,0)/r.length);return!Number.isFinite(o)||o<1e-9?[]:r.map(l=>({x:(l.x-s.x)/o,y:(l.y-s.y)/o}))}function Ip(t){return t.length?{minX:Math.min(...t.map(r=>r.x)),minY:Math.min(...t.map(r=>r.y)),maxX:Math.max(...t.map(r=>r.x)),maxY:Math.max(...t.map(r=>r.y))}:null}function Oy(t){return t?Math.hypot(t.maxX-t.minX,t.maxY-t.minY):0}function jy(t,r){const s=new Set([...Object.keys(t),...Object.keys(r)]);let o=0,l=0;for(const u of s){const g=t[u]??0,p=r[u]??0;o+=Math.max(g,p),l+=Math.abs(g-p)}return o===0?0:Math.max(0,1-l/(2*o))}function qy(t,r){if(!t||!r)return 0;const s=Math.max(t.maxX-t.minX,1e-9),o=Math.max(t.maxY-t.minY,1e-9),l=Math.max(r.maxX-r.minX,1e-9),u=Math.max(r.maxY-r.minY,1e-9),g=Math.max(s/o,o/s),p=Math.max(l/u,u/l);return Math.exp(-Math.abs(Math.log(g/p)))}function My(t,r){let s=0;for(const o of t){let l=Number.POSITIVE_INFINITY;for(const u of r){const g=(o.x-u.x)**2+(o.y-u.y)**2;g<l&&(l=g)}s+=l}return s/t.length}function TA(t,r){let s=Number.POSITIVE_INFINITY,o=0;for(let l=0;l<360;l+=mA){const u=l*Math.PI/180,g=Math.cos(u),p=Math.sin(u),y=r.map(b=>({x:g*b.x-p*b.y,y:p*b.x+g*b.y})),m=Math.sqrt((My(t,y)+My(y,t))/2);m<s&&(s=m,o=l)}return{residual:s,rotation:o}}function AA(t,r){return t.handles.flatMap(s=>{const o=r.get(s);return o?Ev(o):[]})}function DA(t,r){const s=new Set;for(const o of t.handles){const l=r.get(o);(!l||Ev(l).length<2)&&s.add(l?.type??"MISSING_ENTITY")}return[...s].sort()}function $y(t){return t.primitives.flatMap(wv)}function NA(t){const r=new Set(["LINE","ARC","CIRCLE","ELLIPSE","LWPOLYLINE","POLYLINE"]),s=new Set(["TEXT","MTEXT","ATTRIB","ATTDEF","HATCH","DIMENSION","LEADER","MLEADER"]),o=t.unsupportedEntities.filter(f=>!s.has(f.toUpperCase())),l=t.primitives.filter(f=>r.has(f.type));if(o.length>0||l.length===0)return null;for(const f of l)if((f.type==="LWPOLYLINE"||f.type==="POLYLINE")&&(f.geometry.vertices??[]).some(v=>Math.abs(v.bulge??0)>1e-6))return null;const u=l.flatMap(wv),g=xv(_p(u),24);if(g.length<2)return null;const p=Ip(u);if(!p)return null;const y={PATH:0,CURVE:0};for(const f of l)f.type==="LINE"||f.type==="LWPOLYLINE"||f.type==="POLYLINE"?y.PATH+=1:y.CURVE+=1;const m=p.maxX-p.minX,b=p.maxY-p.minY;return m<=1e-9||b<=1e-9?null:{points:g.map(f=>[f.x,f.y]),primitiveClasses:y,aspectRatio:Math.max(m/b,b/m)}}function CA(t,r){if(new TextEncoder().encode(t).byteLength>hA)throw new Error("The CAD block geometry index is over the 40 MB local review limit.");let s;try{s=JSON.parse(t)}catch{throw new Error("The selected file is not valid CAD_BLOCK_GEOMETRY_INDEX.json.")}if(!s||typeof s!="object"||s.localOnly!==!0||!Array.isArray(s.blocks))throw new Error("This is not a local-only CAD block geometry index from the runner package.");return s.blocks.filter(o=>o.indexStatus==="INDEXED"&&(o.discipline===r||o.discipline==="Shared")&&typeof o.blockName=="string"&&typeof o.blockAssetId=="string"&&o.geometry&&typeof o.geometry=="object")}function RA(t,r,s){const o=xA(t),u=CA(r,s).flatMap(p=>{const y=p.geometry,m=_p($y(y));return!m.length||!y.bounds?[]:[{block:p,geometry:y,cloud:m,bounds:Ip($y(y)),primitiveCounts:y.primitiveCounts??{}}]}),g=o.candidates.map(p=>{const y=DA(p,o.entities);if(y.length)return{...p,best:null,second:null,status:"UNMATCHED",reason:`Matching withheld because candidate geometry is incomplete or unsupported: ${y.join(", ")}.`};const m=AA(p,o.entities),b=_p(m),f=p.bounds?{minX:p.bounds[0],minY:p.bounds[1],maxX:p.bounds[2],maxY:p.bounds[3]}:Ip(m);if(u.length===0)return{...p,best:null,second:null,status:"NO_INDEXED_BLOCKS",reason:"No indexed approved blocks for this discipline."};if(b.length<2||!f)return{...p,best:null,second:null,status:"UNMATCHED",reason:"Candidate has too little supported geometry to compare."};const E=u.map(L=>({prepared:L,coarse:qy(f,L.geometry.bounds)*.75+jy(p.primitiveCounts,L.primitiveCounts)*.25})).sort((L,N)=>N.coarse-L.coarse).slice(0,yA).map(({prepared:L})=>L).map(L=>{const N=jy(p.primitiveCounts,L.primitiveCounts),x=qy(f,L.geometry.bounds),q=TA(b,L.cloud),C=Math.exp(-q.residual*2.5),P=Math.max(0,Math.min(1,C*.7+N*.2+x*.1)),z=Oy(f),Y=Oy(L.geometry.bounds),ee=String(L.block.category??""),J=/\b(equipment|tower|vessel|tank|exchanger|column|drum)\b/i.test(ee);return{blockAssetId:String(L.block.blockAssetId),blockName:String(L.block.blockName),category:ee,targetLayer:String(L.block.targetLayer??""),score:P,geometryResidual:q.residual,primitiveSimilarity:N,aspectSimilarity:x,rotationDegrees:q.rotation,estimatedUniformScale:J||Y<=1e-9?null:z/Y,indexStatus:String(L.block.indexStatus)}}).sort((L,N)=>N.score-L.score||L.blockName.localeCompare(N.blockName)),R=E[0]??null,T=E[1]??null,S=R&&T?R.score-T.score:Number.POSITIVE_INFINITY,A=!R||R.score<.9?"UNMATCHED":S<.02?"AMBIGUOUS_REVIEW":R.score>=.97?"HIGH_CANDIDATE_REVIEW":"REVIEW";return{...p,best:R,second:T,status:A,reason:A==="AMBIGUOUS_REVIEW"?"Top library shapes are too close to identify safely.":A==="UNMATCHED"?"No geometry match reached the initial review threshold.":"Experimental shape score only; human confirmation is required."}});return{scan:o,candidates:g,indexedBlockCount:u.length}}function _A(t,r){return JSON.stringify({schemaVersion:1,localOnly:!0,discipline:r,generatedAt:new Date().toISOString(),note:"Experimental geometry similarity rankings. Scores are not probabilities or approvals. Source geometry was not changed; every candidate requires human review.",pagesScanned:t.scan.pages,indexedBlocks:t.indexedBlockCount,candidates:t.candidates},null,2)}function Fy(t){return t===void 0?"—":`${(t*100).toFixed(1)}%`}function IA(t){return t==null?"Review":`${t.toFixed(3)}×`}function LA({discipline:t}){const[r,s]=j.useState(null),[o,l]=j.useState(null),[u,g]=j.useState(null),[p,y]=j.useState(""),[m,b]=j.useState(!1),f=async()=>{if(!r||!o){y("Choose both AUTOCAD_GEOMETRY_SCAN.log and CAD_BLOCK_GEOMETRY_INDEX.json.");return}b(!0),y(""),g(null);try{const[E,R]=await Promise.all([r.text(),o.text()]),T=RA(E,R,t);g({scanName:r.name,indexName:o.name,discipline:t,indexedBlockCount:T.indexedBlockCount,pagesScanned:T.scan.pages,candidates:T.candidates})}catch(E){y(E instanceof Error?E.message:"The local geometry report could not be compared.")}finally{b(!1)}},v=()=>{if(!u)return;const E=_A({scan:{entities:new Map,candidates:[],pages:u.pagesScanned},candidates:u.candidates,indexedBlockCount:u.indexedBlockCount},u.discipline),R=URL.createObjectURL(new Blob([E],{type:"application/json"})),T=document.createElement("a");T.href=R,T.download="LOCAL_GEOMETRY_MATCH_REVIEW.json",T.click(),URL.revokeObjectURL(R)};return c.jsxs("section",{className:"geometry-match-review","aria-labelledby":"geometry-match-title","data-testid":"panel-geometry-match-review",children:[c.jsxs("div",{className:"geometry-match-heading",children:[c.jsx("span",{className:"geometry-match-icon",children:c.jsx(Iw,{size:16})}),c.jsxs("div",{children:[c.jsx("h3",{id:"geometry-match-title",children:"Review geometry matches"}),c.jsx("p",{children:"Compare a local AutoCAD scan with indexed approved blocks. Source drawings are not changed."})]})]}),c.jsxs("div",{className:"geometry-match-privacy",children:[c.jsx(sp,{size:14})," Both files are read and compared in this browser; nothing is uploaded."]}),c.jsx("p",{className:"geometry-match-instructions",children:"Use the scan log from AutoCAD and the index file from that same runner kit. The result is a local review aid only."}),c.jsxs("div",{className:"geometry-match-inputs",children:[c.jsxs("label",{children:[c.jsx("span",{children:"AutoCAD geometry scan log"}),c.jsx("input",{type:"file",accept:".log,.txt","aria-label":"Select AutoCAD geometry scan log",onChange:E=>{s(E.currentTarget.files?.[0]??null),g(null),y("")},"data-testid":"input-geometry-scan-log"})]}),c.jsxs("label",{children:[c.jsx("span",{children:"CAD block geometry index"}),c.jsx("input",{type:"file",accept:".json,application/json","aria-label":"Select CAD block geometry index",onChange:E=>{l(E.currentTarget.files?.[0]??null),g(null),y("")},"data-testid":"input-cad-geometry-index"})]}),c.jsxs("button",{className:"btn primary",type:"button",onClick:()=>{f()},disabled:m||!r||!o,"data-testid":"button-build-geometry-match-report",children:[c.jsx(bs,{size:14}),m?"Comparing…":"Compare geometry"]})]}),p&&c.jsx("p",{className:"geometry-match-error",role:"alert",children:p}),u&&c.jsxs("div",{className:"geometry-match-results","data-testid":"geometry-match-results",children:[c.jsxs("div",{className:"geometry-match-summary",role:"status",children:[u.discipline,": ",u.candidates.length," candidate group(s) across ",u.pagesScanned," page(s); ",u.indexedBlockCount," indexed approved block(s)."]}),u.indexedBlockCount===0&&c.jsx("p",{className:"geometry-match-warning",children:"No matching indexed blocks were found for this discipline. Check that the selected index came from the same local runner package."}),u.indexedBlockCount>0&&u.candidates.length===0&&c.jsx("p",{className:"geometry-match-warning",children:"AutoCAD found no geometry candidate groups on the scanned pages. No blocks were inserted or drawings changed."}),u.candidates.map(E=>c.jsxs("article",{className:"geometry-match-card",children:[c.jsxs("div",{className:"geometry-match-card-head",children:[c.jsx("strong",{children:E.id}),c.jsx("span",{className:`geometry-match-status status-${E.status.toLowerCase()}`,children:E.status.replaceAll("_"," ")})]}),c.jsxs("div",{className:"geometry-match-card-meta",children:["Page ",E.page," · ",E.handles.length," source entities · ",E.sourceAlias]}),c.jsxs("div",{className:"geometry-match-ranking",children:[c.jsxs("div",{children:[c.jsx("span",{children:"Best shape match"}),c.jsx("strong",{children:E.best?.blockName??"No match"}),c.jsxs("small",{children:[Fy(E.best?.score)," · ",E.best?.targetLayer||"no target layer"," ·"," ",E.best?.rotationDegrees??"—","° · scale ",IA(E.best?.estimatedUniformScale)]})]}),c.jsxs("div",{children:[c.jsx("span",{children:"Second match"}),c.jsx("strong",{children:E.second?.blockName??"—"}),c.jsx("small",{children:Fy(E.second?.score)})]})]}),c.jsx("p",{children:E.reason})]},`${E.sourceAlias}-${E.page}-${E.id}`)),c.jsxs("div",{className:"geometry-match-foot",children:[c.jsx("span",{children:"Experimental shape scores are not probabilities or approvals. Every result needs a person to verify it."}),c.jsxs("button",{className:"btn subtle",type:"button",onClick:v,"data-testid":"button-download-geometry-match-report",children:[c.jsx(ys,{size:13})," Download local report"]})]})]})]})}const Uy=250*1024*1024,By=500*1024*1024,Lp={"needs-review":"Needs review","company-standard":"Legends Library standard","project-example":"Project example","markup-reference":"Markup reference",ignore:"Do not use"};function zy(t,r){return r&&t==="project-example"?"Client-specific library source":Lp[t]}function Ju(){return globalThis.crypto?.randomUUID?.()??`source-${Date.now()}-${Math.random().toString(36).slice(2)}`}function ep(t){return t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KB`:`${(t/(1024*1024)).toFixed(2)} MB`}function Yy(t){return(t.replace(/\\/g,"/").split("/").pop()??"").replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,180)||"Unnamed CAD drawing"}function PA({onAddPdfs:t,discipline:r,clientFolderId:s,clientFolderLabel:o}){const[l,u]=j.useState([]),[g,p]=j.useState({}),[y,m]=j.useState([]),[b,f]=j.useState([]),[v,E]=j.useState(""),[R,T]=j.useState(""),[S,A]=j.useState(!1),[I,L]=j.useState(!1),[N,x]=j.useState(""),[q,C]=j.useState(!1),[P,z]=j.useState(()=>{try{return jn().reviewCandidates.filter(B=>B.status==="needs-review").length}catch{return 0}}),[Y,ee]=j.useState(!1),[J,be]=j.useState(""),[de,ne]=j.useState(!1),[$,Z]=j.useState(!1),[fe,we]=j.useState(0),[k,ae]=j.useState([]);j.useEffect(()=>{const B=()=>we(ue=>ue+1);return window.addEventListener(Ii,B),window.addEventListener("storage",B),window.addEventListener("focus",B),()=>{window.removeEventListener(Ii,B),window.removeEventListener("storage",B),window.removeEventListener("focus",B)}},[]);const U=j.useMemo(()=>{try{const B=jn();return Object.fromEntries(l.map(ue=>[ue.id,ky(B,ue.id)]))}catch{return{}}},[l,fe]);j.useEffect(()=>{pc().then(B=>{u(B),p(Object.fromEntries(B.map(ue=>[ue.id,{category:ue.category,discipline:ue.discipline,projectLabel:ue.projectLabel}])))}).catch(B=>{x(B instanceof Error?B.message:"The local CAD library could not be opened.")})},[]);const G=j.useMemo(()=>JS(l,r,s),[l,r,s]),ie=j.useMemo(()=>G.filter(B=>B.category==="company-standard"||!!s&&B.category==="project-example"&&B.projectLabel===s),[G,s]);j.useEffect(()=>{ie.some(B=>B.id===J)||be(ie[0]?.id??"")},[ie,J]);const me=j.useMemo(()=>G.reduce((B,ue)=>(B[ue.category]+=1,B),{"needs-review":0,"company-standard":0,"project-example":0,"markup-reference":0,ignore:0}),[G]),Ee=y.some(B=>s?B.projectLabel!==s:!!B.projectLabel),Be=async B=>{A(!0),T(""),x(""),E(""),C(!1),m([]),f([]);try{if(B.size>Uy)throw new Error("The archive is larger than the 250 MB limit for this local test.");const ue=wy(new Uint8Array(await B.arrayBuffer())),pe=Object.entries(ue).filter(([$e])=>!$e.endsWith("/")),H=pe.filter(([$e])=>/\.(dwg|dxf)$/i.test($e)&&!/_OVERVIEW\.dxf$/i.test($e)),he=pe.filter(([$e])=>/\.pdf$/i.test($e)),Ne=pe.filter(([$e])=>/\.bak$/i.test($e)).length;if([...H,...he].reduce(($e,[,Le])=>$e+Le.byteLength,0)>By)throw new Error("The PDF and CAD source files together exceed the 500 MB local test limit.");if(H.length===0&&he.length===0)throw new Error("No PDF, DWG, or source DXF files were found in this ZIP. Overview DXFs and other file types are not saved as source drawings.");const De=H.map(([$e,Le],ot)=>({id:Ju(),label:`Source CAD ${String(l.length+ot+1).padStart(3,"0")}`,reviewFilename:Yy($e),category:"needs-review",discipline:r,format:/\.dxf$/i.test($e)?"DXF":"DWG",projectLabel:s??"",bytes:Le.byteLength,content:Le})),Je=he.map(([,$e],Le)=>({id:Ju(),label:`PDF ${String(Le+1).padStart(2,"0")}`,file:new File([$e],`SOURCE_${String(Le+1).padStart(2,"0")}.pdf`,{type:"application/pdf"})}));m(De),f(Je),E(`Found ${H.length} CAD drawing file(s) and ${he.length} PDF file(s). ${Ne} backup file(s) ignored.`),H.length?T("Assign a use to each CAD drawing before saving it. ZIP filenames are shown only during review; the saved library keeps generic source IDs."):T("No CAD drawings to add. You can add the extracted PDF to the conversion queue.")}catch(ue){x(ue instanceof Error?ue.message:"The ZIP could not be read. Check that it is not damaged or password-protected.")}finally{A(!1)}},Re=async B=>{x(""),E(""),T(""),m([]),f([]),C(!1);const ue=B.filter(H=>/\.(dwg|dxf)$/i.test(H.name)&&!/_OVERVIEW\.dxf$/i.test(H.name));if(ue.length!==B.length){x("Choose source DWG/DXF files only. Overview DXFs are not source drawings.");return}if(ue.reduce((H,he)=>H+he.size,0)>By){x("The selected CAD source files exceed the 500 MB local test limit.");return}if(!ue.length){x("Choose at least one DWG or DXF source drawing.");return}A(!0);try{const H=await Promise.all(ue.map(async(he,Ne)=>({id:Ju(),label:`Source CAD ${String(l.length+Ne+1).padStart(3,"0")}`,reviewFilename:Yy(he.name),category:"needs-review",discipline:r,format:/\.dxf$/i.test(he.name)?"DXF":"DWG",projectLabel:s??"",bytes:he.size,content:new Uint8Array(await he.arrayBuffer())})));m(H),E(`Prepared ${H.length} CAD source file(s) for local review.`),T("Choose the correct discipline and local library category for each file. Filenames are discarded when saved.")}catch(H){x(H instanceof Error?H.message:"The CAD files could not be read locally.")}finally{A(!1)}},xt=async()=>{if(Ee){x("The selected client folder changed after these files were staged. Re-select the original client folder or add the files again.");return}if(y.some(B=>B.category==="needs-review")){x("Choose a category for every CAD drawing before saving the library.");return}if(y.some(B=>["project-example","markup-reference"].includes(B.category)&&!B.projectLabel?.trim())){x("Enter a neutral project code for every project example and markup reference.");return}L(!0),x("");try{let B=0;const ue=y.filter(he=>he.category!=="ignore").map(he=>{const Ne=he.format==="DXF"?fo(he.content):null;return B+=Ne?.repairs.length??0,{id:he.id,label:he.label,category:he.category,discipline:he.discipline,format:he.format,projectLabel:he.projectLabel,bytes:Ne?.content.byteLength??he.bytes,content:Ne?.content??he.content}});await iT(ue);const pe=await pc();u(pe),p(Object.fromEntries(pe.map(he=>[he.id,{category:he.category,discipline:he.discipline,projectLabel:he.projectLabel}])));const H=y.length-ue.length;m([]),T(`${ue.length} source CAD drawing(s) saved in this browser's local library. ${H} marked “Do not use”. ${B} DXF symbol name(s) repaired in local copies; original disk files unchanged.`)}catch(B){x(B instanceof Error?B.message:"The CAD sources could not be saved locally.")}finally{L(!1)}},Me=(B,ue)=>{p(pe=>({...pe,[B.id]:{...B,...pe[B.id],...ue}}))},gt=async B=>{const ue=g[B.id]??{category:B.category,discipline:B.discipline,projectLabel:B.projectLabel,standardsMaster:B.standardsMaster};if(["project-example","markup-reference"].includes(ue.category)&&!ue.projectLabel?.trim()){x("Enter a neutral project code before saving this project-specific source.");return}x("");try{await lT(B.id,ue),u(pe=>pe.map(H=>H.id===B.id?{...H,...ue,...ue.projectLabel?.trim()?{projectLabel:ue.projectLabel.trim()}:{projectLabel:void 0}}:H))}catch(pe){x(pe instanceof Error?pe.message:"The source drawing category could not be changed.")}},at=async()=>{if(!(!ie.length||Y)){ee(!0),x("");try{const B=await mT(ie),ue=URL.createObjectURL(B),pe=document.createElement("a");pe.href=ue,pe.download="local-cad-extractor-kit.zip",pe.click(),window.setTimeout(()=>URL.revokeObjectURL(ue),1e3),T(`Local extractor kit prepared with ${ie.length} source CAD drawing(s).`)}catch(B){x(B instanceof Error?B.message:"The local extractor kit could not be prepared.")}finally{ee(!1)}}},_t=async B=>{const ue=ie.some(H=>H.id===J)?J:ie[0]?.id,pe=ie.find(H=>H.id===ue);if(!pe){x("Choose a reviewed source drawing before importing its extraction.");return}if(pe.category==="project-example"&&!pe.projectLabel?.trim()){x("Add a neutral project code to this source drawing before importing its extraction.");return}ne(!0),x("");try{if(B.size>Uy)throw new Error("The extraction ZIP is larger than the 250 MB limit for this local test.");const H=wy(new Uint8Array(await B.arrayBuffer())),he=Object.entries(H).find(([Lt])=>/\.tsv$/i.test(Lt));if(!he)throw new Error("The ZIP must contain CAD_STANDARDS.tsv from PIDEXTRACTSTANDARDS.");const ve=new TextDecoder().decode(he[1]).split(/\r?\n/).filter(Boolean);if(ve.length<2||!ve[0].toUpperCase().includes("KIND")||!ve[0].toUpperCase().includes("NAME"))throw new Error("The ZIP contains an invalid CAD_STANDARDS.tsv extraction.");const De=jn(),Je=Object.entries(H).filter(([Lt])=>/_OVERVIEW\.dxf$/i.test(Lt)),$e=ve[1]?.split("	")[0]?.trim()??"",Le=Je.find(([Lt])=>Lt.replaceAll("\\","/").split("/").at(-1)?.toLowerCase()===`${$e}_OVERVIEW.dxf`.toLowerCase());if(Je.length&&(!Le||Je.length!==1))throw new Error("Include exactly one overview DXF for this extraction, named with the same SOURCE alias as the TSV (for example SOURCE_001_OVERVIEW.dxf).");const ot=ve.slice(1).flatMap(Lt=>{const[,ua,Ba]=Lt.split("	");return ua?.trim().toUpperCase()==="BLOCK"&&Ba?.trim()?[Ba.trim()]:[]});if(Le&&Le[1].byteLength>30*1024*1024)throw new Error("The overview DXF exceeds the 30 MB preview limit. Keep the original extraction unchanged and export a smaller Legends-only overview.");let Se=null,et="",nt=!1;if(Le)Se=new TextDecoder("windows-1252").decode(Le[1]),et="overview DXF";else if(pe.format==="DXF"&&pe.bytes<=30*1024*1024)try{Se=new TextDecoder("windows-1252").decode(await co(pe.id)),et="saved source DXF"}catch{nt=!0}else pe.format==="DXF"&&(nt=!0);let na=new Map;if(Se)try{na=fc(Se,ot)}catch{nt=!0}const Zt=[],nn=[],xa=[];for(const Lt of ve.slice(1)){const[,ua,Ba,Ke=""]=Lt.split("	"),ra=ua?.trim().toUpperCase(),Ht=Ba?.trim();if(!Ht||!Hy[ra])continue;const Oa=ra==="BLOCK"&&fv(Ht)?"directionArrow":Hy[ra],Vt=ra==="BLOCK"?na.get(Ht):void 0;let za;if(ra==="BLOCK"){const sa=Ke.match(/(?:^|;)asset=([^;]+)/i)?.[1]?.trim();if(!sa){xa.push(Ht);continue}const Dt=sa.replaceAll("\\","/").split("/").at(-1),mt=Object.entries(H).find(([Ut])=>Ut.replaceAll("\\","/").split("/").at(-1)?.toLowerCase()===Dt?.toLowerCase());if(!Dt||!mt){xa.push(Ht);continue}za=`${pe.id}|${Ht}`,nn.push({id:za,sourceId:pe.id,blockName:Ht,content:mt[1],format:"DWG",...Se&&!nt?{previewSvg:Vt?.previewSvg??null,nearbyLabels:Vt?.nearbyLabels??[],labelMatchSkipped:Vt?.labelMatchSkipped??!1,labelMatchAmbiguous:Vt?.labelMatchAmbiguous??!1,sourcePlacements:Vt?.sourcePlacements??[],...Vt?.geometryDescriptor?{geometryDescriptor:Vt.geometryDescriptor}:{}}:{}})}const pa=`extract-${pe.id}-${ra}-${Ht}`;if(De.reviewCandidates.find(sa=>sa.id===pa))continue;const Oe=pe.category==="project-example",fa=[{label:ra==="BLOCK"?"Block name":"CAD name",value:Ht},{label:"Source drawing ID",value:pe.id},{label:"Source discipline",value:pe.discipline},{label:"Neutral source alias",value:"SOURCE_LOCAL"},{label:"Extracted details",value:Ke.replace(/(?:^|;)asset=[^;]*/i,"").trim()||"No additional table details"},...ra==="BLOCK"?[{label:"Block asset ID",value:za??""},{label:"Fallback category",value:""},...Vt?.sourcePlacements?.length?[{label:"Source insert layer(s)",value:[...new Set(Vt.sourcePlacements.map(sa=>sa.layer))].join(", ")},{label:"Source insert rotation(s)",value:Vt.sourcePlacements.map(sa=>`${sa.rotationDegrees}° on ${sa.layer} (${sa.count})`).join("; ")}]:[]]:[]];Zt.push({id:pa,item:{id:pa,category:Oa,name:`${Oa==="directionArrow"?"Direction Arrow":ra==="BLOCK"?"Block":ra.replaceAll("_"," ")} · ${Ht}`,summary:"Extracted locally from a source CAD drawing; confirm each value before use.",sourceFile:pe.label,sourceKind:"extracted-dwg",scope:Oe?"project":"company",reviewStatus:"needs-review",...Oe?{projectId:pe.projectLabel,projectName:pe.projectLabel===s&&o||pe.projectLabel}:{},canPromote:!1,fields:fa},proposedScope:Oe?"project":"company",sourceGroup:pe.id,...Oe?{projectId:pe.projectLabel,projectName:pe.projectLabel===s&&o||pe.projectLabel}:{},status:"needs-review"})}const vt={...De,reviewCandidates:[...De.reviewCandidates,...Zt],auditTrail:Zt.length?[{id:`audit-${globalThis.crypto.randomUUID()}`,at:new Date().toISOString(),action:"Local CAD extraction added for review",detail:`${Zt.length} extracted records from ${pe.label} were added as pending review.`,...pe.projectLabel?{projectName:pe.projectLabel===s&&o||pe.projectLabel}:{}},...De.auditTrail]:De.auditTrail},It=Se&&!nt?_y(vt,pe.id,na).library:vt;await Ap(nn),Li(It),z(It.reviewCandidates.filter(Lt=>Lt.status==="needs-review").length),T((Zt.length?`${Zt.length} extracted record(s) added to Drafting standards for review. Nothing was approved automatically.`:"No new records found; the extracted names are already in the review queue or standards library.")+(na.size?` ${na.size} local block previews and source placement-layer details read from the ${et}. Nearby labels remain suggestions and need confirmation.`:nt?" The source preview could not be read; the valid extracted records were still imported without preview-based layer evidence.":pe.format==="DWG"&&!Le?" To identify DWG blocks and their placement layers, include the source *_OVERVIEW.dxf exported with PIDEXPORTOVERVIEW.":"")+(xa.length?` ${xa.length} block asset(s) were missing and skipped: ${[...new Set(xa)].slice(0,5).join(", ")}${xa.length>5?", …":""}. Other valid records were kept.`:""))}catch(H){x(H instanceof Error?H.message:"The CAD extraction could not be imported.")}finally{ne(!1)}},bt=async()=>{const B=ie.find(pe=>pe.id===J&&pe.category==="company-standard"),ue=B?[B.id]:[];if(!(!B||$)){Z(!0),x(""),T(""),ae([]);try{let pe=jn();const H=JSON.stringify(pe);let he="";if(B.format==="DXF"){T(`${B.label}: extracting native blocks from the saved DXF on this device…`),await new Promise(nt=>window.setTimeout(nt,0));const Se=await nT(),et=pA(B,await co(B.id),pe,Se);if(JSON.stringify(jn())!==H)throw new Error("The library changed during DXF preparation. No records were changed; retry with the latest library.");await Ap(et.assets,!0),pe=et.library,ae(et.skipped),he=`${et.addedSymbols} new symbol record(s), ${et.assets.length} native block file(s) saved; ${et.preserved} previously reviewed symbol(s) preserved. ${et.skipped.length} item(s) excluded or need native extraction/review. `}const Ne=pe.reviewCandidates.filter(Se=>Se.sourceGroup===B.id&&Se.status==="needs-review"&&Se.proposedScope==="company"&&Se.item.category==="symbol"&&Se.item.sourceKind==="extracted-dwg");if(!Ne.length){const Se=ky(pe,B.id);T(`${B.label}: ${he}No pending symbols to approve. ${Se.approved} already approved; ${Se.dismissed} dismissed. ${B.format==="DXF"?"Only named model-space INSERTs on supported placement layers can be extracted. See excluded items below; loose geometry is not guessed into blocks.":"For DWG, import this source’s extraction ZIP with its individual block files."}`);return}let ve="";if(B.format==="DXF"){if(B.bytes>30*1024*1024)throw new Error("This saved source DXF exceeds the 30 MB recovery limit. Import its extraction with a smaller Legends-only overview DXF.");const Se=await co(B.id),et=Ne.map(Zt=>Zt.item.fields.find(nn=>nn.label==="Block name")?.value.trim()??"").filter(Boolean),nt=fc(new TextDecoder("windows-1252").decode(Se),et),na=_y(pe,B.id,nt);pe=na.library,ve=`${na.recoveredSymbols} pending symbol(s) have INSERT-layer evidence in the saved DXF; ${na.updatedRecords} existing record(s) updated. `}const De=new Set(ue),Je=new Set(pe.reviewCandidates.filter(Se=>Se.status==="needs-review"&&De.has(Se.sourceGroup)&&Se.item.category==="symbol").map(Se=>Se.item.fields.find(et=>et.label==="Block asset ID")?.value.trim()??"").filter(Boolean)),$e=new Set;await Promise.all([...Je].map(async Se=>{try{await cv(Se),$e.add(Se)}catch{}}));const Le=HS(pe,ue,$e);if(JSON.stringify(jn())!==H)throw new Error("The local standards library changed while this source was being checked. No approval changes were saved; retry to use the latest records.");Li(Le.library),z(Le.library.reviewCandidates.filter(Se=>Se.status==="needs-review").length);const ot=Object.values(Le.skipped).reduce((Se,et)=>Se+et,0);T(`${B.label}: ${he}${ve}`+(Le.approvedSymbols?`${Le.approvedSymbols} layer-matched symbol(s) approved for shared PFD/P&ID use; ${Le.approvedLayers} placement layer(s) approved or updated.`:"0 symbols approved. Only exact placement layers with local block files and a matching layer record can be approved.")),ot&&T(Se=>`${Se} ${Le.skipped.missingAsset} missing asset(s), ${Le.skipped.unsupportedLayer} internal/unsupported layer item(s), ${Le.skipped.ambiguousLayer} ambiguous layer item(s), ${Le.skipped.missingLayer} missing layer record(s), and ${Le.skipped.invalidCandidate} invalid item(s) stayed unapproved.`)}catch(pe){T(""),x(pe instanceof Error?pe.message:"The categorized CAD mappings could not be approved locally.")}finally{Z(!1)}}};return c.jsxs("section",{className:"local-cad-library","aria-labelledby":"local-library-title","data-testid":"panel-local-cad-library",children:[c.jsxs("div",{className:"local-library-heading",children:[c.jsx("div",{className:"local-library-icon",children:c.jsx(Yp,{size:17})}),c.jsxs("div",{className:"local-library-title",children:[c.jsx("div",{className:"pdf-kicker",children:"SOURCE DRAWINGS · LOCAL ONLY"}),c.jsx("h3",{id:"local-library-title",children:s?"Client Source Library":"Legends Library"}),c.jsx("p",{children:s?`Manage CAD sources for ${o||"this client folder"}. Company standards remain the common default.`:"Add common company standards here. Select a Client folder first to add client-specific sources."})]}),c.jsxs("label",{className:"btn pdf-add-control","data-testid":"label-add-cad-files",children:[S?c.jsx(Ua,{size:14,className:"pdf-spin"}):c.jsx(bs,{size:14}),S?"Reading…":"Add DWG/DXF",c.jsx("input",{type:"file",accept:".dwg,.dxf,application/acad,application/x-dwg,application/dxf",multiple:!0,"aria-label":"Add local DWG or DXF source files",disabled:S,onChange:B=>{const ue=[...B.currentTarget.files??[]];ue.length&&Re(ue),B.currentTarget.value=""},"data-testid":"input-add-cad-files"})]}),c.jsxs("label",{className:"btn pdf-add-control","data-testid":"label-add-cad-archive",children:[S?c.jsx(Ua,{size:14,className:"pdf-spin"}):c.jsx(Bp,{size:14}),S?"Reading ZIP…":"Add ZIP",c.jsx("input",{type:"file",accept:".zip,application/zip","aria-label":"Add a ZIP with PDF and DWG/DXF source files",disabled:S,onChange:B=>{const ue=B.currentTarget.files?.[0];ue&&Be(ue),B.currentTarget.value=""},"data-testid":"input-add-cad-archive"})]})]}),c.jsxs("div",{className:"local-library-privacy",children:[c.jsx(dr,{size:14}),c.jsxs("span",{children:[c.jsx("strong",{children:"Files stay in this browser."})," ",s?"This client source list is separate from the company Legends Library and other client folders.":"Company-standard sources remain shared defaults; project/client examples stay separate from them."]})]}),c.jsxs("div",{className:"local-library-extraction",children:[c.jsxs("div",{children:[c.jsxs("strong",{children:[c.jsx(Cw,{size:14})," Extract drawing standards locally"]}),c.jsx("span",{children:"Package eligible DWG/DXF drawings with a Windows AutoCAD script. It exports only blocks actually inserted on approved equipment, instrument, or inline-component layers—unused internal definitions are skipped. Source drawings are not uploaded or changed."})]}),c.jsxs("button",{className:"btn subtle",type:"button",onClick:()=>{at()},disabled:!ie.length||Y,"data-testid":"button-download-cad-extractor",children:[Y?c.jsx(Ua,{size:13,className:"pdf-spin"}):c.jsx(ys,{size:13}),Y?"Preparing…":"Download extractor kit"]})]}),ie.length>0&&c.jsxs("div",{className:"local-library-import",children:[c.jsxs("label",{children:[c.jsx("span",{children:"Import AutoCAD extraction"}),c.jsx("select",{value:J||ie[0].id,disabled:$||de,onChange:B=>{be(B.target.value),T(""),ae([])},"aria-label":"Source drawing for extracted CAD standards",children:ie.map(B=>c.jsxs("option",{value:B.id,children:[B.label," · ",B.format??"DWG"," · ",U[B.id]?.pending??0," pending / ",U[B.id]?.approved??0," approved",B.projectLabel?` · ${B.projectLabel}`:""]},B.id))})]}),c.jsxs("label",{className:"btn subtle local-library-import-button",children:[de?c.jsx(Ua,{size:13,className:"pdf-spin"}):c.jsx(bs,{size:13}),de?"Importing…":"Import extraction ZIP",c.jsx("input",{type:"file",accept:".zip,application/zip","aria-label":"Import AutoCAD extraction ZIP",disabled:de||$,onChange:B=>{const ue=B.currentTarget.files?.[0];ue&&_t(ue),B.currentTarget.value=""}})]})]}),!s&&ie.some(B=>B.category==="company-standard")&&c.jsxs("div",{className:"local-library-approval",children:[c.jsxs("div",{children:[c.jsx("strong",{children:"Approve supplied company symbols by placement layer"}),c.jsxs("span",{"data-testid":"status-selected-cad-source",children:[ie.find(B=>B.id===J)?.label,": ",U[J]?.pending??0," pending symbols · ",U[J]?.approved??0," approved · ",U[J]?.dismissed??0," dismissed.",U[J]?.layers.length?` Approved placement layers: ${U[J].layers.join(", ")}.`:""]}),c.jsx("span",{children:"Saved DXF: this action first extracts individual native blocks locally, then approves eligible placement-layer mappings. Existing approvals, dismissed records and saved block files are not replaced. DWG: import its AutoCAD extraction ZIP first."}),c.jsx("span",{children:"Approves only the selected company source; repeat for each source. EQUIP/f_Equip → equipment, f_Inst → instruments, f_Pipe_Inline → inline components. Mappings are shared across PFD and P&ID; internal, ambiguous, and missing-asset items stay pending."})]}),c.jsxs("button",{className:"btn primary",type:"button",disabled:$||de||!ie.some(B=>B.id===J&&B.category==="company-standard"),onClick:()=>{bt()},"data-testid":"button-approve-categorized-company-symbols",children:[$?c.jsx(Ua,{size:13,className:"pdf-spin"}):c.jsx(io,{size:13}),$?"Extracting / approving locally…":"Approve selected source"]})]}),N&&c.jsxs("div",{className:"pdf-validation",role:"alert","data-testid":"status-cad-library-error",children:[c.jsx(Br,{size:15}),c.jsx("span",{children:N})]}),R&&c.jsx("p",{className:"local-library-message",role:"status","aria-live":"polite","data-testid":"status-cad-source-action",children:R}),k.length>0&&c.jsxs("details",{className:"local-library-message",children:[c.jsxs("summary",{children:[k.length," excluded / review-required DXF items — show reasons"]}),c.jsx("ul",{children:k.map(B=>c.jsxs("li",{children:[B.blockName,": ",B.reason]},B.blockName))})]}),c.jsxs("div",{className:"local-library-summary","aria-label":"Local library totals",children:[c.jsxs("span",{children:[c.jsx("strong",{children:G.length})," saved CAD sources",s?` for ${o||"this client"}`:` for ${r}`]}),c.jsxs("span",{children:[c.jsx("strong",{children:me["company-standard"]})," Legends Library sources"]}),c.jsxs("span",{children:[c.jsx("strong",{children:me["project-example"]+me["markup-reference"]})," reference drawings"]}),me["needs-review"]>0&&c.jsxs("span",{className:"local-library-review-count",children:[c.jsx("strong",{children:me["needs-review"]})," need review"]})]}),c.jsx(LA,{discipline:r}),P>0&&c.jsxs(Ea,{href:r==="PFD"?"/standards-review/pfd":"/standards-review/pid",className:"btn primary local-library-review-link","data-testid":"link-review-extracted-standards",children:[c.jsx(Ew,{size:15}),"Review extracted standards",c.jsx("span",{children:P})]}),Ee&&c.jsxs("div",{className:"pdf-validation",role:"alert","data-testid":"status-cad-source-folder-mismatch",children:[c.jsx(Br,{size:15}),c.jsx("span",{children:"These staged drawings belong to a different folder. Re-select that client or add them again here."})]}),v&&c.jsx("div",{className:"local-library-archive-summary",role:"status",children:v}),b.length>0&&c.jsxs("div",{className:"local-library-pdf-list","aria-label":"PDF files found in ZIP",children:[b.map(B=>c.jsxs("div",{className:"local-library-pdf-row",children:[c.jsx(cr,{size:15}),c.jsx("span",{children:B.label}),c.jsx("span",{className:"pdf-file-meta",children:ep(B.file.size)})]},B.id)),c.jsxs("button",{className:"btn subtle",type:"button",disabled:q,onClick:()=>{t(b.map(({file:B})=>B)),C(!0)},"data-testid":"button-add-archive-pdfs",children:[q?c.jsx(io,{size:14}):c.jsx(bs,{size:14}),q?"PDFs added to queue":"Add PDF(s) to conversion queue"]})]}),y.length>0&&c.jsxs("div",{className:"local-library-staging",children:[c.jsxs("div",{className:"local-library-staging-title",children:[c.jsx("strong",{children:s?"Choose how each client CAD drawing will be used":"Choose what each CAD drawing is for"}),c.jsx("span",{children:"Unmarked files will not be saved."})]}),y.map(B=>c.jsxs("label",{className:"local-library-source-row",children:[c.jsxs("span",{className:"local-library-source-name",children:[c.jsx("span",{className:"local-library-source-id",children:B.label}),c.jsxs("span",{className:"local-library-review-filename",title:B.reviewFilename,children:["Selected filename: ",B.reviewFilename]})]}),c.jsx("span",{className:"pdf-file-meta",children:ep(B.bytes)}),c.jsxs("div",{className:"local-library-row-controls",children:[c.jsx("select",{"aria-label":`Category for ${B.label}`,value:B.category,onChange:ue=>{const pe=ue.target.value;m(H=>H.map(he=>he.id===B.id?{...he,category:pe}:he))},"data-testid":`select-category-${B.id}`,children:Object.entries(Lp).filter(([ue])=>s?["needs-review","project-example","markup-reference","ignore"].includes(ue):["needs-review","company-standard","ignore"].includes(ue)).map(([ue,pe])=>c.jsx("option",{value:ue,children:zy(ue,s)},ue))}),c.jsx("select",{"aria-label":`Discipline for ${B.label}`,value:B.discipline,onChange:ue=>{const pe=ue.target.value;m(H=>H.map(he=>he.id===B.id?{...he,discipline:pe}:he))},"data-testid":`select-discipline-${B.id}`,children:["PFD","P&ID","Shared"].map(ue=>c.jsx("option",{value:ue,children:ue},ue))}),["project-example","markup-reference"].includes(B.category)&&!s&&c.jsx("input",{"aria-label":`Project code for ${B.label}`,placeholder:"Neutral project code",value:B.projectLabel,onChange:ue=>m(pe=>pe.map(H=>H.id===B.id?{...H,projectLabel:ue.target.value}:H)),"data-testid":`input-project-${B.id}`}),s&&["project-example","markup-reference"].includes(B.category)&&c.jsx("span",{className:"local-library-scope-tag",children:"Saved only in this client folder"})]})]},B.id)),c.jsxs("button",{className:"btn primary local-library-save",type:"button",disabled:I||Ee||y.some(B=>B.category==="needs-review"||["project-example","markup-reference"].includes(B.category)&&!B.projectLabel?.trim()),onClick:()=>{xt()},"data-testid":"button-save-local-library",children:[I?c.jsx(Ua,{size:14,className:"pdf-spin"}):c.jsx(Hm,{size:14}),I?"Saving locally…":"Save reviewed sources locally"]})]}),G.length>0&&c.jsxs("details",{className:"local-library-saved-list",children:[c.jsxs("summary",{children:["Saved source drawings for ",r," (",G.length,")"]}),c.jsx("div",{className:"local-library-saved-items",children:G.map(B=>c.jsxs("div",{className:"local-library-source-row",children:[c.jsxs("span",{className:"local-library-source-id",children:[B.label," · ",B.format??"DWG",s?` · ${B.category==="company-standard"?"Company standard":"This client"}`:B.projectLabel?` · ${B.projectLabel}`:""]}),c.jsx("span",{className:"pdf-file-meta",children:ep(B.bytes)}),c.jsxs("div",{className:"local-library-row-controls",children:[c.jsx("select",{"aria-label":`Change category for ${B.label}`,value:(g[B.id]??B).category,disabled:!!(s&&B.category==="company-standard"),onChange:ue=>Me(B,{category:ue.target.value}),"data-testid":`saved-category-${B.id}`,children:Object.entries(Lp).filter(([ue])=>!s||["project-example","markup-reference","ignore"].includes(ue)||B.category==="company-standard"&&ue==="company-standard").map(([ue,pe])=>c.jsx("option",{value:ue,children:zy(ue,s)},ue))}),c.jsx("select",{"aria-label":`Change discipline for ${B.label}`,value:(g[B.id]??B).discipline,disabled:!!(s&&B.category==="company-standard"),onChange:ue=>Me(B,{discipline:ue.target.value}),"data-testid":`saved-discipline-${B.id}`,children:["PFD","P&ID","Shared"].map(ue=>c.jsx("option",{value:ue,children:ue},ue))}),!s&&B.format==="DXF"&&(g[B.id]??B).category==="company-standard"&&c.jsxs("label",{children:[c.jsx("input",{type:"checkbox","aria-label":`Use ${B.label} as global Legends master`,checked:!!(g[B.id]??B).standardsMaster,onChange:ue=>Me(B,{standardsMaster:ue.target.checked})}),"Global Legends master · all ",B.discipline==="Shared"?"PFD/P&ID":B.discipline," projects"]}),!s&&["project-example","markup-reference"].includes((g[B.id]??B).category)&&c.jsx("input",{"aria-label":`Neutral project code for ${B.label}`,placeholder:"Neutral project code",value:(g[B.id]??B).projectLabel??"",onChange:ue=>Me(B,{projectLabel:ue.target.value}),"data-testid":`saved-project-${B.id}`}),c.jsxs("button",{className:"btn subtle local-library-save-row",type:"button",disabled:!!(s&&B.category==="company-standard"),onClick:()=>{gt(B)},"data-testid":`button-save-source-${B.id}`,children:[c.jsx(Hm,{size:12})," Save"]})]})]},B.id))})]}),c.jsx("p",{className:"local-library-limit",children:"Extracted records enter the standards review queue. Only approved mappings are offered to the matching PFD or P&ID runner. Original DWG/DXF sources stay local; only individually exported block files are included with approved mappings."})]})}const Hy={BLOCK:"symbol",LAYER:"layer",TEXT_STYLE:"textStyle",LINETYPE:"linetype",DIMENSION_STYLE:"dimensionStyle"},Pp=100*1024*1024,kp=500*1024*1024,kA="pid-studio-local-pdfs",xn="meta",Es="bytes",Pi="extractedText";class aa extends Error{code;constructor(r,s){super(s),this.code=r}}let so=null,Vy=Promise.resolve();function xs(){return so||(so=new Promise((t,r)=>{if(typeof indexedDB>"u"){r(new aa("storage","This browser does not allow local file storage."));return}const s=indexedDB.open(kA,2);s.onupgradeneeded=o=>{const l=s.result;o.oldVersion<1&&(l.createObjectStore(xn,{keyPath:"id"}).createIndex("discipline","discipline"),l.createObjectStore(Es)),o.oldVersion<2&&l.createObjectStore(Pi)},s.onsuccess=()=>{s.result.onversionchange=()=>{s.result.close(),so=null},t(s.result)},s.onerror=()=>{so=null,r(new aa("storage","Local storage could not be opened."))},s.onblocked=()=>{so=null,r(new aa("storage","Local file storage is busy in another tab. Close that tab and reload."))}})),so}function Yi(t){return new Promise((r,s)=>{t.onsuccess=()=>r(t.result),t.onerror=()=>s(t.error)})}function Rc(t){return new Promise((r,s)=>{t.oncomplete=()=>r(),t.onerror=()=>s(t.error),t.onabort=()=>s(t.error??new aa("storage","Local storage write was stopped."))})}function _c(t){const r=Vy.then(t,t);return Vy=r.catch(()=>{}),r}async function hc(t){const r=await xs();return(await Yi(r.transaction(xn).objectStore(xn).index("discipline").getAll(t))).sort((o,l)=>o.aliasNumber-l.aliasNumber)}async function OA(){const t=await xs();return(await Yi(t.transaction(xn).objectStore(xn).getAll())).reduce((s,o)=>s+o.size,0)}async function Gy(t){const r=globalThis.crypto?.subtle;if(!r)throw new Error("hash-unsupported");const s=await r.digest("SHA-256",t);return Array.from(new Uint8Array(s)).map(o=>o.toString(16).padStart(2,"0")).join("")}function jA(t,r){return _c(async()=>{if(!r())throw new aa("cancelled","Cancelled.");const s=t.bytes.byteLength;if(s>Pp)throw new aa("too-large","This PDF is larger than 100 MB.");const l=(await xs()).transaction([xn,Es],"readwrite"),u=Rc(l);u.catch(()=>{});const g=l.objectStore(xn),p=await Yi(g.getAll());if(!r())throw l.abort(),new aa("cancelled","Cancelled.");if(p.some(f=>f.discipline===t.discipline&&f.hash===t.hash))throw l.abort(),new aa("duplicate","This PDF has the same content as a saved file.");if(p.reduce((f,v)=>f+v.size,0)+s>kp)throw l.abort(),new aa("total-limit","Saved PDFs would pass the 500 MB total limit.");const m=p.filter(f=>f.discipline===t.discipline).reduce((f,v)=>Math.max(f,v.aliasNumber),0)+1,b={id:globalThis.crypto?.randomUUID?.()??`pdf-${Date.now()}-${Math.random().toString(36).slice(2)}`,discipline:t.discipline,aliasNumber:m,alias:`PDF ${m}`,originalName:t.originalName?.trim()||void 0,size:s,pageCount:t.pageCount,hash:t.hash,addedAt:Date.now(),analysisStatus:"queued",analysisPagesDone:0,analysisRecordCount:0,autocadStatus:"not-connected"};g.put(b),l.objectStore(Es).put(t.bytes,b.id);try{await u}catch(f){throw f instanceof aa?f:new aa("storage","The browser could not save this PDF. Storage may be full.")}return b})}async function mi(t){const r=await xs(),s=await Yi(r.transaction(Es).objectStore(Es).get(t));if(!s)throw new aa("storage","Saved PDF data was not found.");return s}function qA(t,r){return _c(async()=>{const o=(await xs()).transaction(Pi,"readwrite"),l=Rc(o);o.objectStore(Pi).put({pdfId:t,pages:r,savedAt:Date.now()},t);try{await l}catch{throw new aa("storage","PDF text was read, but the browser could not save the full text index. The original PDF remains saved; free browser storage and retry EDE.")}})}function Jl(t,r){return _c(async()=>{const o=(await xs()).transaction(xn,"readwrite"),l=Rc(o),u=o.objectStore(xn),g=await Yi(u.get(t));if(!g)throw o.abort(),new aa("storage","The saved PDF record could not be found.");const p={...g,...r};return u.put(p),await l,p})}function af(t){return _c(async()=>{const s=(await xs()).transaction([xn,Es,Pi],"readwrite");t.forEach(o=>{s.objectStore(xn).delete(o),s.objectStore(Es).delete(o),s.objectStore(Pi).delete(o)}),await Rc(s)})}async function MA(t){const r=await hc(t);await af(r.map(s=>s.id))}class ic extends Error{constructor(r,s,o){super(`Page ${r}: ${s} failed.`,{cause:o}),this.page=r,this.stage=s,this.name="PdfExtractionError"}page;stage}function Xy(t){const r=t instanceof ic?t.cause:t,s=r instanceof Error?r.name:"",o=r instanceof Error?r.message:typeof r=="string"?r:"",l=t instanceof ic?`Page ${t.page} stopped during ${t.stage}. `:"EDE extraction stopped. ";return s==="QuotaExceededError"?`${l}Browser storage is full. Back up your records before freeing space, then retry EDE. Your PDF remains saved.`:/memory|allocation|out of bounds/i.test(o)?`${l}The browser ran out of processing memory. Close other tabs and retry, or use a desktop browser. Your PDF remains saved.`:/fetch|network|importscripts|load.*(worker|core|language)|failed to load/i.test(o)||t instanceof ic&&t.stage==="OCR startup"?`${l}The OCR engine could not start. Check internet access to the OCR downloads, then retry EDE. Your PDF remains saved.`:`${l}The PDF could not be processed${s?` (${s.replace(/[^a-zA-Z0-9]/g,"").slice(0,60)})`:""}. Retry EDE; if it repeats, report this message. Your PDF remains saved.`}const $A=/\b(?:[A-Z]{1,8}\s*[-–]\s*)+\d{1,6}[A-Z0-9]*(?:\s*[-–]\s*[A-Z0-9]{1,8}){0,3}\b/g,Sv=/^(?:AI|DI|FI|FIC|FIT|FQI|LI|LIC|LS|LSH|LSL|PI|PIC|PDI|PSH|PSL|TI|TIC|TSH|TSL|TT|PT|FT|LT|FC|PC|TC|LC|AT|AIT|XV|ZSO|ZSC)$/,FA=/^(?:XV|HV|BV|CV|PCV|FCV|LCV|TCV|PSV|PRV|MOV|SDV|BDV|NRV)$/,UA=/\b(?:LINE|PIPING)\s+SPEC(?:IFICATION)?\s*[:#=-]?\s*([A-Z0-9][A-Z0-9._/-]{1,15})\b/g,BA=/\b(?:LINE|PIPING)\s+SPEC(?:IFICATION)?\s*[:#=-]?\s*([A-Z0-9][A-Z0-9._/-]{1,15})\b/i;function Tv(t){const r=t.map((y,m)=>({token:y,index:m,value:y.text.trim().toUpperCase()})).filter(({value:y})=>Sv.test(y)),s=t.map((y,m)=>({token:y,index:m,value:y.text.trim().toUpperCase()})).filter(({value:y})=>/^\d{2,5}[A-Z]?$/.test(y)),o=[];for(const y of r){const m=y.token.location,b=m.x+m.width/2,f=m.y+m.height/2;for(const v of s){if(y.index===v.index)continue;const E=v.token.location,R=E.x+E.width/2,T=E.y+E.height/2,S=Math.max(m.height,E.height,.004),A=R-b,I=T-f,L=Math.abs(I)<=S*.55&&A>=-S*.4&&A<=S*4,N=I>S*.35&&I<=S*3.2&&Math.abs(A)<=S*1.8;if(!L&&!N)continue;const x=L?1-Math.abs(I)/(S*.55)-Math.max(0,A)/(S*8):.85-I/(S*10)-Math.abs(A)/(S*8);o.push({functionToken:y.token,numberToken:v.token,score:x})}}const l=new Map,u=new Map,g=y=>{const m=[...y].sort((b,f)=>f.score-b.score);if(m.length&&!(m.length>1&&m[0].score-m[1].score<.18))return m[0]};for(const y of r.map(({token:m})=>m)){const m=g(o.filter(b=>b.functionToken===y));m&&l.set(y,m)}for(const y of s.map(({token:m})=>m)){const m=g(o.filter(b=>b.numberToken===y));m&&u.set(y,m)}const p=[];for(const y of o){if(l.get(y.functionToken)!==y||u.get(y.numberToken)!==y)continue;const m=y.functionToken.text.trim().toUpperCase(),b=y.numberToken.text.trim().toUpperCase();p.push({tag:`${m}-${b}`,type:"Instrument",tagPrefix:m,tagSequence:b,tagSuffix:"",pageNumber:y.functionToken.location.pageNumber,sourceLocations:[y.functionToken.location,y.numberToken.location]})}return p}function Av(t,r,s,o,l,u,g){const p=Math.max(0,Math.min(1,o/r)),y=Math.max(0,Math.min(1,l/s)),m=Math.max(p,Math.min(1,u/r)),b=Math.max(y,Math.min(1,g/s));return m-p<1e-4||b-y<1e-4?null:{pageNumber:t,x:p,y,width:m-p,height:b-y}}function Wy(t,r,s){const o=[s.convertToViewportPoint(t.x,t.y),s.convertToViewportPoint(t.x+t.width,t.y),s.convertToViewportPoint(t.x,t.y+t.height),s.convertToViewportPoint(t.x+t.width,t.y+t.height)];return Av(r,s.width,s.height,Math.min(...o.map(l=>l[0]??0)),Math.min(...o.map(l=>l[1]??0)),Math.max(...o.map(l=>l[0]??0)),Math.max(...o.map(l=>l[1]??0)))}function zA(t,r,s){const o=[],l=[];for(const u of t){if(!u.text||!u.bbox)continue;const g=Av(r,s.pageWidth,s.pageHeight,s.left+u.bbox.x0,s.top+u.bbox.y0,s.left+u.bbox.x1,s.top+u.bbox.y1);g&&(l.push({text:u.text,location:g}),o.push(...lc(u.text,r).map(p=>({...p,sourceLocations:[g]}))))}return[...o,...Tv(l)]}function YA(t,r){const s=new Map;for(const o of[...t??[],...r??[]]){const l=[o.pageNumber,o.x.toFixed(4),o.y.toFixed(4),o.width.toFixed(4),o.height.toFixed(4)].join(":");!s.has(l)&&s.size<500&&s.set(l,o)}return[...s.values()]}function HA(t){let r="",s;for(const o of t){const l=o.str.replace(/\s+/g," ").trim();if(l){if(s){const u=Math.max(1,(s.fontSize+o.fontSize)/2),g=Math.abs(o.y-s.y)<=Math.max(1,u*.3),p=o.x-(s.x+s.width),y=g&&p>=-u*.5&&p<=u*.35;r+=y?"":g?" ":`
`,s.hasEOL&&!r.endsWith(`
`)&&(r+=`
`)}r+=l,s=o}}return r}function Ky(t,r=1700,s=120){if(t<=r+s)return[0];const o=r-s,l=[];for(let u=0;u<t;u+=o){const g=t-(u+r);if(g>0&&g<=s&&(u=t-r),l.push(u),u+r>=t)break}return l}function lc(t,r){const s=new Map,o=t.toUpperCase();for(const l of o.matchAll($A)){const u=l[0].replace(/[–\s]/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,""),g=u.split("-").filter(Boolean),p=u.match(/^([A-Z]{1,8})-(\d{1,6})(.*)$/);if(!p||u.length<3||g.length>6)continue;const y=p[1],m=/^OPC$/.test(y)?"OPC":FA.test(y)?"Valve":Sv.test(y)?"Instrument":g.length>=4||/^(?:L|LINE|PIPE)$/.test(y)?"Pipe Run":"Equipment",b=Math.max(0,(l.index??0)-180),f=Math.min(o.length,(l.index??0)+l[0].length+180),v=o.slice(b,f),E=v.match(/\b(?:NOMINAL\s*(?:DIA(?:METER)?|SIZE)|NPS|DN)\s*[:#=-]?\s*((?:(?:NPS|DN)\s*)?\d{1,3}(?:\s*\/\s*\d{1,2})?(?:\.\d+)?\s*(?:MM|IN(?:CH)?)?["”]?)/i)?.[1]??"",R=v.match(/\b(?:PIPING|PIPE)\s*(?:MATERIAL|MATL)\s*[:#=-]?\s*([A-Z0-9][A-Z0-9._/-]{1,15})/i)?.[1]??"",T=v.match(/\b(?:DESIGN\s+FLOW|FLOW(?:\s+RATE)?)\s*[:=]?\s*([\d.,]+\s*(?:KG\/H|M3\/H|NM3\/H|T\/H|L\/S|M3\/D|GPM|M\/S)?)/i)?.[1]??"",S=v.match(/\b(?:HEAT\s+TRACING|HEAT\s+TRACE)\s*[:=]?\s*(YES|NO|ELECTRIC|STEAM|NONE|N\/A)\b/i)?.[1]??"",A=v.match(/\bINSULATION\s*[:=]?\s*([A-Z0-9][A-Z0-9._/-]{0,12})/i)?.[1]??"",L=p[3].split("-").filter(Boolean).at(-1)??"",N=m==="Pipe Run"&&/[A-Z]/i.test(L)&&/\d/.test(L)?L:"",x=v.match(BA)?.[1]??N,q=`${m}:${u.toLowerCase()}`;s.has(q)||s.set(q,{tag:u,type:m,tagPrefix:y,tagSequence:p[2],tagSuffix:p[3].replace(/^-/,""),pageNumber:r,nominalDiameter:E.replace(/\s+/g," ").trim(),pipingMaterial:R,lineSpec:x,flow:T,heatTracing:S,insulation:A})}for(const l of o.matchAll(UA)){const u=l[1].replace(/\s+/g,"").toUpperCase(),g=`Line Spec:${u.toLowerCase()}`;s.has(g)||s.set(g,{tag:u,type:"Line Spec",tagPrefix:"LINE SPEC",tagSequence:u,tagSuffix:"",lineSpec:u,pageNumber:r})}return[...s.values()]}const VA=/^(?:(?:GENERAL|PROCESS|DESIGN|SAFETY|OPERATING|CONSTRUCTION)\s+)?NOTES?\s*[:.-]?\s*(.*)$/i,GA=/^(?:LEGENDS?|ABBREVIATIONS?|SYMBOLS?|REFERENCES?|REVISION(?:S)?|DRAWING\s+(?:TITLE|NO|NUMBER)|PROJECT|CLIENT|SCALE|TITLE\s*BLOCK|EQUIPMENT\s+LIST|LINE\s+LIST)\b/i,XA=/^(?:(?:NOTE\s*)?\d{1,3}\s*[.)-]\s+|[A-Z]\s*[.)]\s+).+/i,WA=/^(?:GENERAL\s+)?NOTE(?:\s+\d+)?\s*[:#-]\s*.+/i;function KA(t){const r=[];for(const s of t){const o=[{text:s.searchableText,label:"PDF text"},...s.ocrTiles.map(p=>({text:p,label:"OCR text"}))],l=new Set,u=[];for(const p of o){let y=!1,m="";const b=()=>{const f=m.replace(/\s+/g," ").trim();if(f.length>=8){const v=f.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();v&&!l.has(v)&&(l.add(v),u.push({text:f,label:p.label}))}m=""};for(const f of p.text.replace(/\r/g,`
`).split(`
`)){const v=f.replace(/\s+/g," ").trim();if(!v)continue;const E=v.match(VA);if(E){b(),y=!0,E[1]&&(m=E[1].trim());continue}if(y&&GA.test(v)){b(),y=!1;continue}if(WA.test(v)){b(),m=v,y=!0;continue}if(XA.test(v)){const R=v.length>=36&&v.split(/\s+/).length>=7;y||R?(b(),m=v,y=!0):b();continue}y?m=m?`${m} ${v}`:v:b()}b()}let g=0;for(const p of u){const y=[];for(let m=0;m<p.text.length;){let b=Math.min(m+1500,p.text.length);if(b<p.text.length){const f=p.text.lastIndexOf(" ",b);f>m+700&&(b=f)}y.push(p.text.slice(m,b)),m=b}for(const m of y){const b=m.trim();b&&(g+=1,r.push({tag:`NOTE-P${s.pageNumber}-${g}`,type:"Item Note",tagPrefix:"NOTE",tagSequence:String(g),tagSuffix:`P${s.pageNumber}`,pageNumber:s.pageNumber,description:`${p.label} note — review against source: ${b}`}))}}}return r}function tp(t,r){const s=new Map(t.map(o=>[`${o.type}:${o.tag.toLowerCase()}`,{...o}]));for(const o of r){const l=`${o.type}:${o.tag.toLowerCase()}`,u=s.get(l);if(!u){s.set(l,{...o});continue}u.sourceLocations=YA(u.sourceLocations,o.sourceLocations);for(const g of["nominalDiameter","pipingMaterial","lineSpec","flow","heatTracing","insulation","equipmentType","equipmentName","equipmentClass","opcDrawing","connection"])!u[g]&&o[g]&&(u[g]=o[g])}return[...s.values()]}async function ZA(t,r,s=()=>!0){const[o,l]=await Promise.all([wn(()=>import("./pdf-TYrZqVzP.js"),[]),wn(()=>import("./pdf.worker.min-_6FNnbPK.js"),[])]);o.GlobalWorkerOptions.workerSrc=l.default;const u=o.getDocument({data:new Uint8Array(t.slice(0))}),g=await u.promise;let p=null;const y=new Map,m=[];let b=0,f=1,v="PDF text";try{for(let E=1;E<=g.numPages;E++){if(f=E,v="PDF text",!s())throw new Error("Processing paused. Resume EDE extraction from the saved PDF.");const R=await g.getPage(E),T=await R.getTextContent(),S=R.getViewport({scale:1}),A=T.items.flatMap(C=>{if(!("str"in C)||typeof C.str!="string"||!C.str||!("transform"in C)||!Array.isArray(C.transform))return[];const P=C.transform;return[{str:C.str,x:P[4]??0,y:P[5]??0,width:"width"in C&&typeof C.width=="number"?C.width:0,height:"height"in C&&typeof C.height=="number"?C.height:0,fontSize:Math.hypot(P[0]??0,P[1]??0)||10,hasEOL:"hasEOL"in C&&C.hasEOL===!0}]}),I=HA(A),L=[];let N=lc(I,E);const x=A.flatMap(C=>{const P=Wy({...C,height:C.height||C.fontSize},E,S);return P?lc(C.str,E).map(z=>({...z,sourceLocations:[P]})):[]}),q=A.flatMap(C=>{const P=Wy({...C,height:C.height||C.fontSize},E,S);return P?[{text:C.str,location:P}]:[]});if(N=tp(N,[...x,...Tv(q)]),I.replace(/\s/g,"").length<800||N.length<20){if(r?.(E,g.numPages,"OCR"),!p){v="OCR startup";const{createWorker:be,PSM:de}=await wn(async()=>{const{createWorker:ne,PSM:$}=await import("./index-Cz5pwGIw.js").then(Z=>Z.i);return{createWorker:ne,PSM:$}},__vite__mapDeps([0,1]));p=await be("eng",1,{workerPath:"https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/worker.min.js",corePath:"https://cdn.jsdelivr.net/npm/tesseract.js-core@7.0.0",langPath:"https://tessdata.projectnaptha.com/4.0.0"}),await p.setParameters({tessedit_pageseg_mode:de.SPARSE_TEXT,preserve_interword_spaces:"1"})}const C=R.getViewport({scale:1});v="page image";const P=Math.min(3.5,3200/Math.max(C.width,C.height)),z=R.getViewport({scale:P}),Y=document.createElement("canvas"),ee=document.createElement("canvas");Y.width=Math.ceil(z.width),Y.height=Math.ceil(z.height);const J=Y.getContext("2d",{willReadFrequently:!1});if(!J)throw new Error("This browser cannot prepare a page image for local OCR.");try{await R.render({canvas:Y,canvasContext:J,viewport:z}).promise;const be=1700,de=120,ne=[],$=Ky(Y.width,be,de),Z=Ky(Y.height,be,de);for(const fe of Z)for(const we of $){if(!s())throw new Error("Processing paused. Resume EDE extraction from the saved PDF.");const k=Math.min(Y.width<=be+de?Y.width:be,Y.width-we),ae=Math.min(Y.height<=be+de?Y.height:be,Y.height-fe);ee.width=k,ee.height=ae;const U=ee.getContext("2d",{willReadFrequently:!1});if(!U)throw new Error("This browser cannot prepare a page image for local OCR.");U.drawImage(Y,we,fe,k,ae,0,0,k,ae),v="OCR reading";const G=await p.recognize(ee);L.push(G.data.text),ne.push(...lc(G.data.text,E)),ne.push(...zA(G.data.words??[],E,{left:we,top:fe,pageWidth:Y.width,pageHeight:Y.height}))}b+=1,N=tp(N,ne)}finally{Y.width=0,Y.height=0,ee.width=0,ee.height=0}}else r?.(E,g.numPages,"PDF text");for(const C of N){const P=`${C.type}:${C.tag.toLowerCase()}`,z=y.get(P);y.set(P,z?tp([z],[C])[0]:C)}m.push({pageNumber:E,searchableText:I,ocrTiles:L}),R.cleanup()}return{candidates:[...y.values()],pages:g.numPages,ocrPages:b,pageText:m}}catch(E){throw s()?new ic(f,v,E):E}finally{await p?.terminate().catch(()=>{}),await u.destroy().catch(()=>{})}}const Dv=["itemTag","tagPrefix","tagSequence","tagSuffix","equipmentClass","equipmentType","equipmentName","drawingRef","placementDrawingRef","nominalDiameter","plantGroup","fluidService","pipingMaterial","lineSpec","flow","flowDirection","heatTracing","insulation","fromTag","toTag","groupStatus","opcDrawing","connection","description","notes","sourcePage","reviewStatus"],ir=[...Dv,"stableId"],Nv=/^[0-9A-F]{32}$/,QA=/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i,JA=["plantGroup","fluidService","nominalDiameter","pipingMaterial","lineSpec","insulation","heatTracing","groupStatus"],e2=["","Start","Continue","Branch","Merge","End-of-Group"];function Cv(){return crypto.randomUUID().replaceAll("-","").toUpperCase()}function nf(t){const r=t.toUpperCase();if(Nv.test(r))return r;if(QA.test(t))return r.replaceAll("-","");throw new Error("A Stable ID must contain exactly 32 letters or numbers (A–F, 0–9).")}function qn(t,r){return r==="stableId"?t.id:t[r]}function t2(t,r){const s=t.placementDrawingRef.trim().normalize("NFKC").replace(/\s+/g," ").toLocaleLowerCase();return s?[r.id,r.name].map(l=>l.trim().normalize("NFKC").replace(/\s+/g," ").toLocaleLowerCase()).includes(s)?"current":"another":"available"}const At={itemTag:"Item Tag",tagPrefix:"Tag Prefix",tagSequence:"Tag Sequence",tagSuffix:"Tag Suffix",equipmentClass:"Equipment Class",equipmentType:"Equipment Type",equipmentName:"Equipment Name",drawingRef:"Source Drawing / Page",placementDrawingRef:"Placed on Drawing",nominalDiameter:"Nominal Diameter",plantGroup:"Plant Group",fluidService:"Fluid / Service",pipingMaterial:"Piping Material Class",lineSpec:"Line Spec",flow:"Flow",flowDirection:"Flow Direction",heatTracing:"Heat Tracing",insulation:"Insulation",fromTag:"From",toTag:"To",groupStatus:"Group Status",opcDrawing:"OPC Drawing",connection:"Connection",description:"Description",notes:"Notes",sourcePage:"Source page",reviewStatus:"Review status",stableId:"Stable ID"},gc=Dv,oo={itemTag:"The tag printed beside the equipment, line, valve, or instrument. A repeated Pipe Run tag needs different line data.",tagPrefix:"The letter code at the start of the tag.",tagSequence:"The main number in the tag.",tagSuffix:"Extra letters or numbers after the main tag number.",equipmentClass:"The approved class or family for this equipment.",equipmentType:"What the equipment is, such as a pump or vessel, when the drawing states it.",equipmentName:"The equipment name or service, only when the source clearly labels it.",drawingRef:"The source drawing or PDF page where this record came from.",placementDrawingRef:"The CAD drawing that contains this object. Blank means available or not placed. This is a reference only; it does not place or move CAD entities.",nominalDiameter:"The stated pipe or nozzle size, such as DN50 or 2 inch.",plantGroup:"The plant, unit, or area group, if stated.",fluidService:"The stated fluid or process service for this line.",pipingMaterial:"The approved piping material class or code.",lineSpec:"The piping line class/specification code. It is separate from the pipe run tag.",flow:"The stated flow value or direction. A line arrow alone is not converted to a value.",flowDirection:"The confirmed upstream/downstream flow direction.",heatTracing:"The stated heat-tracing requirement or type.",insulation:"The stated insulation requirement or code.",fromTag:"The connected source tag or point shown for this pipe run.",toTag:"The connected destination tag or point shown for this pipe run.",groupStatus:"Start, Continue, Branch, Merge, or End-of-Group for the pipe run.",opcDrawing:"The linked off-page connector drawing number, if shown.",connection:"A stated connection or connected item; line geometry is not inferred here.",description:"A short object description from the source. Blank means no clear value was found.",notes:"Drawing notes or additional comments associated with this record.",sourcePage:"The page in the original PDF where this candidate was found.",reviewStatus:"Needs review means check the tag and fields before using them.",stableId:"Permanent object identity. It stays the same when the tag, drawing, size, or geometry changes."},ki=["Equipment","Equipment Component","Equipment Heat Transfer","Equipment Mechanical","Equipment Other","Equipment Vessel","Hydraulic Circuit","Instrument","Instrument Loop","Item Note","Line Spec","Nozzle","OPC","Package","Pipe Run","Valve"],mc=t=>`pid-mapping-studio:engineering-workspace:v2:${t}`;function Rv(t,r){if(!Array.isArray(t))return Op(t);const s=t.map(o=>!o||typeof o!="object"||!Array.isArray(o.rows)?o:{...o,rows:o.rows.map(l=>{if(!l||typeof l!="object")return l;const u=typeof l.id=="string"?l.id:"";let g;try{g=nf(u)}catch{g=Cv()}g!==l.id&&r?.();const p=typeof l.description=="string"?l.description:"",y=typeof l.notes=="string",m=/^(?:PDF text|OCR text) note — review against source:\s*/iu,b=y?l.notes:l.type==="Item Note"?p.replace(m,""):"",f=!y&&l.type==="Item Note"&&p?m.test(p)?"Drawing note extracted from PDF; check the source page.":"":p;return(!y||f!==p)&&r?.(),{...l,id:g,description:f,notes:b,sourcePage:typeof l.sourcePage=="string"?l.sourcePage:"",placementDrawingRef:typeof l.placementDrawingRef=="string"?l.placementDrawingRef:"",lineSpec:typeof l.lineSpec=="string"?l.lineSpec:"",plantGroup:typeof l.plantGroup=="string"?l.plantGroup:"",fluidService:typeof l.fluidService=="string"?l.fluidService:"",flowDirection:typeof l.flowDirection=="string"?l.flowDirection:"",fromTag:typeof l.fromTag=="string"?l.fromTag:"",toTag:typeof l.toTag=="string"?l.toTag:"",groupStatus:typeof l.groupStatus=="string"?l.groupStatus:"",...l.sourceLocations===void 0?{}:{sourceLocations:l.sourceLocations},reviewStatus:l.reviewStatus==="Needs review"||l.reviewStatus==="Reviewed"?l.reviewStatus:"Manual"}})});return Op(s)}function Op(t){if(!Array.isArray(t)||t.length>500)throw new Error("Invalid drawing catalog. Keep a backup and do not overwrite saved data.");const r=new Set,s=new Set;let o=0;for(const l of t){if(!l||typeof l!="object"||typeof l.id!="string"||typeof l.name!="string"||!l.name.trim()||l.name.length>160||typeof l.revision!="string"||l.revision.length>80||!Array.isArray(l.rows)||r.has(l.id))throw new Error("The drawing catalog contains an invalid or duplicate drawing.");r.add(l.id);const u=new Map;for(const g of l.rows){if(g?.type==="Pipe Run"&&!e2.includes(g.groupStatus))throw new Error("Pipe Run group status must be Start, Continue, Branch, Merge, or End-of-Group.");if(!g||typeof g!="object"||typeof g.id!="string"||!Nv.test(g.id)||s.has(g.id)||!ki.includes(g.type)||gc.some(m=>typeof g[m]!="string"||g[m].length>2e3)||!["Manual","Needs review","Reviewed"].includes(g.reviewStatus)||g.sourcePdfId!==void 0&&typeof g.sourcePdfId!="string"||g.sourceLocations!==void 0&&(!Array.isArray(g.sourceLocations)||g.sourceLocations.length>500||g.sourceLocations.some(m=>{if(!m||typeof m!="object")return!0;const b=m;return!Number.isInteger(b.pageNumber)||b.pageNumber<1||!["x","y","width","height"].every(f=>typeof b[f]=="number"&&Number.isFinite(b[f]))||b.x<0||b.y<0||b.width<=0||b.height<=0||b.x>1||b.y>1||b.x+b.width>1.02||b.y+b.height>1.02}))||!g.itemTag.trim())throw new Error("Each record needs a valid Stable ID, object type, and text fields.");const p=g.itemTag.trim().toLowerCase(),y=u.get(p)??[];if(y.length&&(g.type!=="Pipe Run"||y.some(m=>m.type!=="Pipe Run"||!JA.some(b=>m[b]!==g[b]))))throw new Error("This tag is already used. Repeated Pipe Run tags need different line-defining data.");if(typeof g.x!="number"||typeof g.y!="number"||!Number.isFinite(g.x)||!Number.isFinite(g.y))throw new Error("A record contains invalid coordinates.");u.set(p,[...y,g]),s.add(g.id),o+=1}}if(o>2e4)throw new Error("This local workspace supports up to 20,000 engineering records.");return t}function Oi(t){const r=window.localStorage.getItem(mc(t));if(!r)return[];let s=!1;const o=Rv(JSON.parse(r),()=>{s=!0});if(s)try{window.localStorage.setItem(mc(t),JSON.stringify(o))}catch{throw new Error("Saved records were read, but the data-format update could not be saved because browser storage is full. The original saved data was not overwritten; download a backup before freeing space.")}return o}function uo(t){return window.localStorage.getItem(mc(t))}function jp(t,r,s){if(Op(r),uo(t)!==s)throw new Error("This workspace changed in another tab. Reload before editing to avoid overwriting its records.");const o=JSON.stringify(r);return window.localStorage.setItem(mc(t),o),o}function rf(t,r,s){return{...Object.fromEntries(gc.map(o=>[o,""])),id:Cv(),type:t,itemTag:r.trim(),drawingRef:s,reviewStatus:"Manual",x:0,y:0}}function a2(t,r){return JSON.stringify({version:5,discipline:t,drawings:r},null,2)}function n2(t,r){const s=JSON.parse(t);if(![2,3,4,5].includes(s?.version)||s?.discipline!==r)throw new Error(`Choose a ${r.toUpperCase()} workspace backup. PFD and P&ID backups stay separate.`);return Rv(s.drawings)}function r2(t,r){const s=new Map;for(const o of[...t??[],...r??[]]){const l=[o.pageNumber,o.x.toFixed(4),o.y.toFixed(4),o.width.toFixed(4),o.height.toFixed(4)].join(":");!s.has(l)&&s.size<500&&s.set(l,o)}return[...s.values()]}function Zy(t,r){const s=rf(t.type,t.tag,`${r.alias} · Page ${t.pageNumber}`);s.tagPrefix=t.tagPrefix??"",s.tagSequence=t.tagSequence??"",s.tagSuffix=t.tagSuffix??"";for(const o of["nominalDiameter","pipingMaterial","lineSpec","flow","heatTracing","insulation","equipmentType","equipmentName","equipmentClass","opcDrawing","connection"])s[o]=t[o]??"";return s.sourcePage=String(t.pageNumber),s.sourcePdfId=r.id,s.sourceLocations=t.sourceLocations?.slice(0,500),s.reviewStatus="Needs review",t.type==="Item Note"?(s.notes=(t.description??"").replace(/^(?:PDF text|OCR text) note — review against source:\s*/iu,""),s.description="Drawing note extracted from PDF; check the source page."):s.description=t.description??"Tag candidate found in the PDF. Confirm the object type and details before using it.",s}function s2(t,r,s){const o=Oi(t),l=o.find(E=>E.sourcePdfId===r.id);if(l){const E=new Map(s.map(I=>[I.tag.trim().toLowerCase(),I])),R=new Set(l.rows.map(I=>I.itemTag.trim().toLowerCase()));let T=!1;const S=l.rows.map(I=>{const L=E.get(I.itemTag.trim().toLowerCase());if(!L)return I;const N=r2(I.sourceLocations,L.sourceLocations),x=I.sourcePage||String(L.pageNumber);return N.length===(I.sourceLocations?.length??0)&&x===I.sourcePage?I:(T=!0,{...I,sourcePage:x,sourceLocations:N})}),A=s.flatMap(I=>{const L=I.tag.trim().toLowerCase();return!L||R.has(L)?[]:(R.add(L),T=!0,[Zy(I,r)])});if(T){const I=o.map(L=>L.id===l.id?{...L,rows:[...S,...A]}:L);jp(t,I,uo(t))}return{drawingId:l.id,recordCount:S.length+A.length}}const u=new Set(o.map(E=>E.name.toLowerCase())),g=`${r.alias} · Extracted data`;let p=g,y=2;for(;u.has(p.toLowerCase());)p=`${g} (${y++})`;const m=new Set,b=s.flatMap(E=>{const R=E.tag.trim().toLowerCase();return!R||m.has(R)?[]:(m.add(R),[Zy(E,r)])}),f={id:crypto.randomUUID(),name:p,revision:"Local PDF extraction · review required",sourcePdfId:r.id,sourceAlias:r.alias,rows:b},v=uo(t);return jp(t,[...o,f],v),{drawingId:f.id,recordCount:b.length}}function ec(t,r,s){const o=URL.createObjectURL(new Blob([r],{type:s})),l=document.createElement("a");l.href=o,l.download=t,l.click(),setTimeout(()=>URL.revokeObjectURL(o),1e3)}function o2(t){return _v(["Object type",...ir.map(r=>At[r])],t.map(r=>[r.type,...ir.map(s=>qn(r,s))]))}function _v(t,r){const s=o=>`"${(/^[\s]*[=+\-@\t\r]/.test(o)?`'${o}`:o).replaceAll('"','""')}"`;return"\uFEFF"+[t,...r].map(o=>o.map(l=>s(String(l))).join(",")).join(`\r
`)}function i2(t,r){const s=[];let o=[],l="",u=!1;const g=t.replace(/^\uFEFF/,"");for(let v=0;v<g.length;v++){const E=g[v];if(E==='"')if(u&&g[v+1]==='"')l+='"',v++;else{if(!u&&l!=="")throw new Error("Invalid CSV quoting.");u=!u}else!u&&E===","?(o.push(l),l=""):!u&&(E===`
`||E==="\r")?(o.push(l),o.some(R=>R.trim())&&s.push(o),o=[],l="",E==="\r"&&g[v+1]===`
`&&v++):l+=E}if(u)throw new Error("The CSV has an unclosed quoted cell.");o.push(l),o.some(v=>v.trim())&&s.push(o);const p=s.shift()?.map(v=>v.trim().toLowerCase())??[],y=p.findIndex(v=>v==="object type"||v==="type"),m=gc.map(v=>p.findIndex(E=>E===v.toLowerCase()||E===At[v].toLowerCase())),b=p.findIndex(v=>v==="stableid"||v===At.stableId.toLowerCase());if(y<0||m[0]<0)throw new Error("CSV needs Object type and Item Tag columns. Download the template first.");if(!s.length)throw new Error("The CSV contains no records.");if(s.length>2e4)throw new Error("Import at most 20,000 records.");const f=new Set;return s.map((v,E)=>{if(v.length!==p.length)throw new Error(`CSV row ${E+2} has the wrong number of columns.`);const R=ki.find(S=>S.toLowerCase()===v[y]?.trim().toLowerCase());if(!R)throw new Error(`CSV row ${E+2} has an unsupported object type.`);const T=rf(R,v[m[0]]??"",r);if(b>=0&&v[b]?.trim())try{T.id=nf(v[b].trim())}catch{throw new Error(`CSV row ${E+2} has an invalid Stable ID.`)}if(f.has(T.id))throw new Error(`CSV row ${E+2} repeats a Stable ID.`);return f.add(T.id),gc.forEach((S,A)=>{if(m[A]<0)return;const I=v[m[A]].trim();S==="reviewStatus"?T.reviewStatus=["Needs review","Reviewed","Manual"].includes(I)?I:"Manual":T[S]=I}),T.drawingRef||(T.drawingRef=r),T})}function ap(t){const r=t.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);for(const s of[/^(?:drawing|dwg|drg)\.?\s*(?:number|no\.?|#)\s*[:：-]?\s*(.*)$/i,/^(?:drawing\s*(?:title|name)|title)\s*[:：-]?\s*(.*)$/i]){const o=new Set;if(r.forEach((l,u)=>{const g=l.match(s);if(!g)return;const p=(g[1]||r[u+1]||"").trim();p&&p.length<=120&&!/^(?:rev(?:ision)?|scale|sheet|date|drawn|checked|drawing|dwg|title)\b/i.test(p)&&o.add(p)}),o.size===1)return[...o][0];if(o.size>1)return null}return null}function Iv(t){const r=t.normalize("NFKC").replace(/[<>:"/\\|?*\u0000-\u001f]/g,"_").replace(/\s+/g," ").replace(/[. ]+$/g,"").trim().slice(0,120).replace(/[. ]+$/g,"");return/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(r)?`_${r}`:r}function l2(t){for(const[r,s]of t.entries())if(s.drawingNumbersReviewed&&(s.pageDrawingNames?.length!==s.pageCount||s.pageDrawingNames.some(o=>typeof o!="string"||!Iv(o))))throw new Error(`PDF ${r+1}: enter and confirm a drawing number for every page. Generic output filenames are not allowed.`)}function c2(t){const r=[],s=/^(?:(?:drawing|dwg|drg)\.?\s*(?:number|no\.?|#|title|name)|title)\s*[:：-]?\s*$/i,o=l=>l.match(/\b(?:[A-Z]{1,6}\d{0,4}[-_/][A-Z0-9]+(?:[-_/][A-Z0-9]+)*|\d{3,}[-_/][A-Z0-9]+(?:[-_/][A-Z0-9]+)*)\b/i)?.[0]??null;for(const l of t){if(ap(l.text)){r.push(l.text);continue}if(!s.test(l.text.trim()))continue;const g=Math.max(l.height,1),p=(b,f)=>{if(b===l||!b.text.trim()||s.test(b.text.trim()))return!1;const v=b.x-(l.x+l.width),E=l.y-b.y;return f?Math.abs(b.y-l.y)<=g*.6&&v>=-g&&v<=g*10:E>g*.6&&E<=g*3&&Math.abs(b.x-l.x)<=g*3},y=t.filter(b=>p(b,!0)).sort((b,f)=>b.x-f.x);if(y.length){const b=`${l.text}
${y.map(R=>R.text).join(" ")}`,f=ap(b),v=f&&o(f),E=t.filter(R=>p(R,!1)&&!/\b(?:last\s+saved|date|revision|rev)\b/i.test(R.text)).map(R=>o(R.text)).some(R=>R&&v&&R.toUpperCase()!==v.toUpperCase());f&&!E&&r.push(b);continue}const m=t.filter(b=>p(b,!1));m.length===1&&r.push(`${l.text}
${m[0].text}`)}return ap(r.join(`
`))}function Lv(t){const r=new Set(["project_title_block"]);return t.map((s,o)=>Array.from({length:s.pageCount},(l,u)=>{const g=`doc-${String(o+1).padStart(2,"0")}_page-${String(u+1).padStart(3,"0")}`;let p=Iv(s.pageDrawingNames?.[u]??"")||`drawing-batch_${g}`;/_working-\d+$/i.test(p)&&(p=`sheet_${p}`);let y=p,m=0;for(;r.has(y.toLowerCase());)y=`${p}_${g}${m?`_${m}`:""}`,m++;return r.add(y.toLowerCase()),`${y}.dwg`}))}const Hr="P2DWG-RUNNER-2026.12.04.02",d2=`autocad-runner-${Hr}-with-source-pdfs.zip`;function yi(t){return`"${t.replaceAll("\\","\\\\").replaceAll('"','\\"')}"`}function u2(t,r=!1,s="",o=[]){const l=Lv(t),u=t.map((p,y)=>`("${String(p.documentNumber).padStart(2,"0")}" ${yi(p.sourceFile)} ${yi(p.sourceId)} ${yi(p.sourceName)} ${yi(p.sha256.toLowerCase())} ${p.pageCount} (${l[y].map(yi).join(" ")}))`).join(`
  `),g=o.map(p=>`("${String(p.documentNumber).padStart(2,"0")}" ${p.pageNumber} ${p.scaleFactor} "${p.method}" ${p.pageWidthMm} ${p.pageHeightMm} ${p.targetWidthMm} ${p.targetHeightMm})`).join(`
  `);return`; Single working drawing PDF batch runner.
; Each approved page is saved to a separate, never-overwritten DWG.
(vl-load-com)
(setq *p2dwg-project-title-block-enabled* ${r?"T":"nil"})
(setq *p2dwg-batch-run-id* "${s}")
(setq *p2dwg-runner-build-version* "${Hr}")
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
`}const p2=[{field:"sourceFile",xdataIndex:1,global:"*p2dwg-source-alias*"},{field:"pageNumber",xdataIndex:2,global:"*p2dwg-source-page*"},{field:"jobId",xdataIndex:3,global:"*p2dwg-job-id*"},{field:"sourceId",xdataIndex:4,global:"*p2dwg-source-id*"},{field:"sourceSha256",xdataIndex:5,global:"*p2dwg-source-hash*"},{field:"sourceName",xdataIndex:6,global:"*p2dwg-source-name*"}];function f2(t,r,s=!1){const o=String(t).padStart(2,"0"),l=`p2dwg${o}`,u=p2.map(({xdataIndex:g,global:p})=>`(= (cdr (nth ${g} app-data)) ${p})`).join(`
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

(defun ${l}-pdf-input (value)
  ; Do not feed arguments to AutoCAD if PDFIMPORT stopped or never started.
  (if (not (wcmatch (strcase (getvar "CMDNAMES")) "*PDFIMPORT*"))
    (p2dwg-raise "PDFIMPORT is no longer active; remaining inputs were not sent."))
  (command value)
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
  (command "_.-PDFIMPORT")
  (setq *p2dwg-stage* "PDFIMPORT_FILE_OPTION")
  (${l}-pdf-input "_File")
  (setq *p2dwg-stage* "PDFIMPORT_PATH")
  (${l}-pdf-input pdfPath)
  (setq *p2dwg-stage* "PDFIMPORT_PAGE")
  (${l}-pdf-input (itoa page))
  (setq *p2dwg-stage* "PDFIMPORT_ORIGIN")
  (${l}-pdf-input '(0.0 0.0 0.0))
  (setq *p2dwg-stage* "PDFIMPORT_SCALE")
  ; Import in native PDF-inch units, then uniformly scale the complete page.
  (${l}-pdf-input 1.0)
  (setq *p2dwg-stage* "PDFIMPORT_ROTATION")
  (${l}-pdf-input 0.0)
  (if (wcmatch (strcase (getvar "CMDNAMES")) "*PDFIMPORT*")
    (p2dwg-raise "PDFIMPORT did not finish after rotation. No page was saved."))
  (setvar "OSMODE" oldOsMode)
  (setq importedEntities (${l}-collect-imported-entities beforeEntity))
  (if (null importedEntities)
    (p2dwg-raise "PDFIMPORT produced no usable drawing entities. PDF underlays or raster-only pages are not accepted as editable CAD."))
  ${s?"; Basic mode retains imported layers, colours and text styles.":`(${l}-normalize-pdf-import-layers importedEntities)
  (${l}-standardize-imported-text importedEntities nil)`}
  (${l}-calibrate-import importedEntities scaleFactor scaleMode
    pageWidthMm pageHeightMm targetWidthMm targetHeightMm)
  (${l}-batch-log (strcat "IMPORT_COMPLETED|SOURCE_${o}.pdf|"
    (itoa page) "|ENTITIES=" (itoa (sslength importedEntities))))
  (${l}-batch-log
    (strcat "PDFIMPORT_DONE|jobId=" jobId "|sourceId=" sourceId
      "|sourceFile=" sourceFile "|sourceSha256=" (strcase sourceHash)
      "|page=" (itoa page) "|entities=" (itoa (sslength importedEntities))))
  (${l}-record-mapping importedEntities "RAW" nil nil)
  (setq *p2dwg-stage* "SCALE_APPLIED")
  (command "_.ZOOM" "_Extents")
  (setq *p2dwg-stage* "PRE_SAVE_REVIEW")
  (${l}-batch-log
    (strcat "CONFIDENTIALITY_REDACTION_DISABLED|jobId=" jobId
      "|SOURCE_DETAILS_RETAINED"))
  (prompt
    "\\nRunner will not delete source entities. Company/client details may remain; review before sharing.")
  ${s?`(setq reviewConfirmed nil)
  (${l}-batch-log "BASIC_PDF_GEOMETRY_RETAINED|COMPANY_MAPPING=NOT_APPLIED|VISUAL_REVIEW=PENDING")`:`(setq *p2dwg-stage* "APPROVED_BLOCK_REVIEW")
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
`}const qp="f_Pipe_Pri",Pv=240,g2="f_Inst",m2=115;function y2(t){return[]}function b2(t,r=[]){return`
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
      (strcat "PRIMARY_PIPE_MAPPING|STATUS=CONFIRMED|LAYER=" target-layer "|COLOR=${Pv}"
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
  (setq target "${qp}" spec nil mapped 0 unresolved 0 index 0)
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
`}const Qy=25.4/72,v2=1e-6,E2=1e3,En={width:841,height:594};function w2(t,r){if(!Number.isFinite(t.width)||!Number.isFinite(t.height)||t.width<1||t.height<1||t.width>1e5||t.height>1e5)return null;const s=t.width*Qy,o=t.height*Qy,l=En.width/(t.width/72),u=En.height/(t.height/72),g=Math.min(l,u);return!Number.isFinite(g)||g<v2||g>E2?null:{scaleFactor:g,method:"FIXED_SHEET_SIZE",pageWidthMm:s,pageHeightMm:o,targetWidthMm:En.width,targetHeightMm:En.height}}function x2(t,r){const s=(b,f=0,v=0)=>({valid:!1,reason:b,outputWidthMm:f,outputHeightMm:v});if(!Number.isFinite(r.scaleFactor)||r.scaleFactor<=0)return s("INVALID_SCALE_FACTOR");const o=t.width/72*r.scaleFactor,l=t.height/72*r.scaleFactor;if(!Number.isFinite(o)||!Number.isFinite(l)||o<=0||l<=0)return s("INVALID_SCALED_PAGE_EXTENTS",o,l);const u=En.width,g=En.height,p=.005;if(o>u*(1+p)||l>g*(1+p))return s("SCALED_PAGE_EXCEEDS_FIXED_SHEET",o,l);const y=Math.abs(o-u)/u<=p,m=Math.abs(l-g)/g<=p;return!y&&!m?s("SCALED_PAGE_DOES_NOT_REACH_SHEET_EDGE",o,l):r.targetWidthMm!==u||r.targetHeightMm!==g?s("PLAN_TARGET_DOES_NOT_MATCH_FIXED_SHEET",o,l):{valid:!0,reason:"FIXED_SHEET_FIT_VERIFIED",outputWidthMm:o,outputHeightMm:l}}const S2=["RAW","CANDIDATE","MATCHED","CONFIRMED","UNMATCHED","NEEDS_REVIEW"];function T2(t){return`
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
`}const sf=["EP","EW","HW","TI","TM","TW"];function of(t){return!t.projectId&&t.category==="linetype"&&sf.some(r=>r===t.name.trim().toUpperCase())}function _2(t){return["PROJECT_TITLE_BLOCK_SCOPE_V1",`workspaceType=${t.workspaceType}`,`projectId=${t.groupId}`,`titleBlockId=${t.titleBlockId}`,`titleBlockPath=${t.titleBlockPath}`,`xrefName=${t.xrefName}`,`expectedSizeMm=${En.width}x${En.height}`,`version=${t.version}`,""].join(`
`)}function lr(t,r){return t.match(new RegExp(`(?:^|;)${r}=([^;]*)`,"i"))?.[1]?.trim()??null}function I2(t){const r=t.flatMap(o=>{if(o.category!=="textStyle")return[];const g=(lr(o.detail,"font")?.split(/[\\/]/).pop()?.replace(/\.(ttf|shx|otf)$/i,"")??"").replace(/[\s_-]/g,"").toUpperCase(),p=lr(o.detail,"height"),y=lr(o.detail,"width"),m=lr(o.detail,"oblique");if(!["ARIALN","ARIALNARROW"].includes(g)||p===null||y===null||m===null||Number(p)!==0)return[];const b=Number(y),f=Number(m);return!Number.isFinite(b)||b<=0||!Number.isFinite(f)?[]:[{name:o.name.trim(),signature:`${g}|${b}|${f}|${lr(o.detail,"bigfont")??""}`}]});if(r.length===0)return null;if(new Set(r.map(o=>o.signature)).size>1)throw new Error("Legends Library has conflicting variable-height Arial Narrow text styles. Keep one approved general style or resolve the conflicting standards before downloading the runner.");return r.map(o=>o.name).sort((o,l)=>o.localeCompare(l))[0]}function L2(t){return t.filter(r=>{if(r.category!=="textStyle")return!1;const s=lr(r.detail,"font")??"",o=lr(r.detail,"bigfont")??"";return/\.shx$/i.test(s)||/\.shx$/i.test(o)})}function P2(t){for(const r of t)if(r.category==="textStyle"){if(!lr(r.detail,"font"))throw new Error(`Approved text style "${r.name}" has no font.`);for(const s of["height","width","oblique"]){const o=lr(r.detail,s);if(o===null)continue;const l=Number(o);if(!Number.isFinite(l)||s==="height"&&l<0||s==="width"&&l<=0)throw new Error(`Approved text style "${r.name}" has an invalid ${s}.`)}}}const tc={name:"P2DWG_ARIAL_NARROW_GLOBAL",category:"textStyle",detail:"font=arialn.ttf;height=0;width=1;oblique=0;bigfont=",discipline:"Shared"};function k2(t,r=!1){const s=I2(t),o=L2(t),l=[...t,...o.filter(u=>!t.some(g=>g.category==="textStyle"&&g.name.toUpperCase()===u.name.toUpperCase()))];if(s)return{standards:l,styleName:s,source:"LEGENDS_LIBRARY"};if(r)throw new Error("LEGENDS_LIBRARY_INCOMPLETE: the active Legends Library has no reviewed variable-height Arial Narrow style. The runner will not replace its text standards with a generic style.");if(t.some(u=>u.category==="textStyle"&&u.name.trim().toUpperCase()===tc.name.toUpperCase()))throw new Error(`Legends Library text style "${tc.name}" conflicts with the fixed Arial Narrow default.`);return{standards:[...l,tc],styleName:tc.name,source:"GLOBAL_USER_APPROVED_DEFAULT"}}function O2(t){const r=t.flatMap(l=>{if(l.category!=="layer")return[];const u=l.name.trim(),g=u.toUpperCase();if(!u||g==="0"||/^(PDF|P2DWG)|TITLE|LOGO|BORDER|FRAME/.test(g))return[];const p=g.replace(/[^A-Z0-9]/g,""),y=p==="FGENTEXT"?100:p==="GENTEXT"?90:/TEXT|ANNOT|NOTE/.test(g)?50:0;return y?[{name:u,priority:y}]:[]});if(r.length===0)return null;const s=Math.max(...r.map(l=>l.priority)),o=r.filter(l=>l.priority===s);if(o.length>1)throw new Error(`Legends Library has multiple equally suitable general text layers: ${o.map(l=>l.name).join(", ")}. Resolve the default text layer before downloading the runner.`);return o[0].name}function j2(t,r,s,o,l=[],u=[],g=[],p=!1,y=!1){const m=String(t).padStart(2,"0"),b=`PDF2DWG${m}`,f=`p2dwg${m}`,v=S2.map(Qe).join(" ");P2(o);const E=y?{standards:[],styleName:"Standard",source:"PDF_ORIGINAL"}:k2(o,p),R=E.standards,T=O2(o),S=s.map(Y=>`(${Qe(Y.fallbackCategory.toLowerCase())} ${Qe(Y.blockName)} ${Qe(Y.sourcePath)} ${Qe(Y.targetLayer)} ${Y.wipeoutBoundary?OS(Y.wipeoutBoundary):"nil"} ${Qe(Y.blockAssetId)} (${(Y.requiredShapeFonts??[]).map(Qe).join(" ")}) ${Y.autoPlacementSignature?`(${Y.autoPlacementSignature.points.map(ee=>`(${ac(ee[0])} ${ac(ee[1])})`).join(" ")})`:"nil"} ${Y.autoPlacementSignature?`(("PATH" . ${Y.autoPlacementSignature.primitiveClasses.PATH}) ("CURVE" . ${Y.autoPlacementSignature.primitiveClasses.CURVE}))`:"nil"} ${Y.autoPlacementSignature?ac(Y.autoPlacementSignature.aspectRatio):"nil"})`).join(`
    `),A=o.filter(Y=>Y.category==="layer").map(Y=>{const ee=Y.detail.match(/(?:^|;)color=(\d+)/i)?.[1],J=Y.detail.match(/(?:^|;)lineweight=(-?\d+)/i)?.[1],be=Y.detail.match(/(?:^|;)linetype=([^;]+)/i)?.[1]?.trim();if(!ee||!J||!be)throw new Error(`Approved layer "${Y.name}" is missing its Legends color, lineweight, or linetype. Re-extract the layer instead of substituting defaults.`);const de=Number(ee),ne=Number(J),$=[-3,-2,-1].includes(ne)||Number.isInteger(ne)&&ne>=0&&ne<=211;if(!Number.isInteger(de)||de<1||de>255||!$)throw new Error(`Approved layer "${Y.name}" has invalid color or lineweight values.`);return`(${Qe(Y.name)} ${de} ${ne} ${Qe(be)})`}).join(`
    `);o.filter(Y=>Y.category==="layer").map(Y=>Y.name.trim()).filter(Boolean);const I=y2(),L=R.filter(Y=>Y.category==="textStyle").map(Y=>{const ee=(de,ne)=>Y.detail.match(new RegExp(`(?:^|;)${de}=([^;]*)`,"i"))?.[1]??ne,J=(de,ne)=>{const $=Number(ee(de,String(ne)));if(!Number.isFinite($)||de==="height"&&$<0||de==="width"&&$<=0)throw new Error(`Approved text style "${Y.name}" has an invalid ${de}. Re-review the supplied CAD text format.`);return String($)},be=ee("font","").trim();if(!be)throw new Error(`Approved text style "${Y.name}" has no font. Re-review it instead of substituting a default font.`);return`(${Qe(Y.name)} ${J("height",0)} ${J("width",1)} ${J("oblique",0)} ${Qe(be)} ${Qe(ee("bigfont",""))})`}).join(`
    `),N=o.filter(Y=>Y.category==="linetype").filter(Y=>!["CONTINUOUS","BYLAYER","BYBLOCK"].includes(Y.name.trim().toUpperCase())).flatMap(Y=>{const ee=Ov(Y.name,Y.detail);if(!ee)throw new Error(`Approved linetype "${Y.name}" has an unsupported or incomplete definition. Re-extract it with the current extractor; the runner will not omit its marks or substitute Continuous.`);const J=Y.detail.match(/(?:^|;)description=([^;]*)/i)?.[1]?.trim()||Y.name,be=ee.segments.map(de=>{const ne=[String(de.length),String(de.flags)];return de.kind==="shape"?ne.push(String(de.shapeNumber),Qe(de.styleName),Qe(de.shapeFile),String(de.scale),String(de.rotation),String(de.offsetX),String(de.offsetY)):de.kind==="text"&&ne.push(Qe(de.text),Qe(de.styleName),Qe(de.fontFile),String(de.scale),String(de.rotation),String(de.offsetX),String(de.offsetY)),`(${ne.join(" ")})`}).join(" ");return[`(${Qe(Y.name)} ${Qe(J)} ${String(ee.patternLength)} (${be}))`]}).join(`
    `),x=o.filter(Y=>Y.category==="dimensionStyle").map(Y=>{const ee=uT(Y.name,Y.detail),J=de=>de.map(([ne,$])=>`(${ne} . ${typeof $=="string"?Qe($):ac($)})`).join(" "),be=ee.resources.map(([de,ne])=>[de,de===340?E.styleName:ne]);return`(${Qe(Y.name)} (${J(ee.properties)}) (${J(be)}))`}).join(`
    `),q=l.map(Y=>`(${Qe(Y.stableId.toUpperCase())} ${Qe(Y.itemTag.trim())} ${Qe(Y.type)} ${Y.pageNumber} (${zi.map(ee=>`(${Qe(ee.toUpperCase())} . ${Qe(ee==="itemTag"?Y.itemTag.trim():Y.fields?.[ee]??"")})`).join(" ")}))`).join(`
    `);G2(o);const C=`; Local AutoCAD runner. The matching source PDF is packaged separately.
; Copyright (c) 2026 gaurav.cbiindia.
; Run command ${b} in AutoCAD for Windows.
; Each imported entity is stamped with a generic source alias and source page.

(vl-load-com)
(setq *p2dwg-attribute-rules* '(${u.map(Y=>`(${Qe(Y.attributeTag)} ${Qe(Y.edeField.toUpperCase())} ${Qe(Y.valueType)} ${Qe(Y.textZone)})`).join(" ")}))
(setq *p2dwg-conflicting-tags* '(${g.map(Y=>Qe(Y.toUpperCase())).join(" ")}))
(if (not (boundp '*p2dwg-batch-mode*)) (setq *p2dwg-batch-mode* nil))
(setq *p2dwg-approved-symbols* '(
    ${S}
))
(setq *p2dwg-approved-layers* '(
    ${A}
))
(setq *p2dwg-approved-text-styles* '(
    ${L}
))
(setq *p2dwg-approved-text-style-name* ${Qe(E.styleName)})
(setq *p2dwg-approved-text-style-source* ${Qe(E.source)})
(setq *p2dwg-approved-text-layer-name* ${T?Qe(T):"nil"})
(setq *p2dwg-approved-linetypes* '(
    ${N}
))
(setq *p2dwg-approved-dimension-styles* '(
    ${x}
))
(setq *p2dwg-ede-records* '(
    ${q}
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

${R2(f)}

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

(defun ${f}-make-valve-wipeout (boundary block-reference layer / vertices point polyline result wipeout data center scale-x scale-y rotation x y)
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

${fT(f)}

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
  (if (not (member (strcase status) '(${v})))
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
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*) "|CALIBRATION_INPUT"))
      (p2dwg-raise "Scale calibration was cancelled. This page was not saved.")
    )
  )
  (setq measured (distance first-point second-point))
  (if (<= measured 0.0)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${f}-batch-log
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
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*) "|VERIFY_INPUT"))
      (p2dwg-raise "Scale verification was cancelled. This page was not saved.")
    )
  )
  (setq checked-length (distance check-first check-second))
  (if (<= checked-length 0.0)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${f}-batch-log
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
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|PRIMARY=" reference-name "|ERROR_PERCENT=" (rtos error-percent 2 4)))
      (p2dwg-raise
        (strcat "Scale verification missed the 0.5% tolerance ("
          (rtos error-percent 2 4) "%). This page was not saved.")
    )
  )
  )
  (${f}-batch-log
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
          (${f}-batch-log
            (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
              "|CROSSCHECK_INPUT|" cross-name))
          (p2dwg-raise "The standard cross-check was cancelled. This page was not saved.")
        )
      )
      (setq cross-measured (distance cross-first cross-second))
      (if (<= cross-measured 0.0)
        (progn
          (setq *p2dwg-scale-status* "FAILED")
          (${f}-batch-log
            (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
              "|CROSSCHECK_ZERO_LENGTH|" cross-name))
          (p2dwg-raise "The standard cross-check could not measure the symbol side.")
        )
      )
      (setq cross-error
        (* 100.0 (/ (abs (- cross-measured cross-length)) cross-length))
      )
      (${f}-batch-log
        (strcat "SCALE_REFERENCE_CROSSCHECK|SOURCE_${m}.pdf|"
          (itoa *p2dwg-source-page*) "|REFERENCE=" cross-name
          "|KNOWN_MM=" (rtos cross-length 2 4)
          "|REMEASURED_MM=" (rtos cross-measured 2 4)
          "|ERROR_PERCENT=" (rtos cross-error 2 4)
          "|TOLERANCE_PERCENT=0.5"))
      (if (> cross-error 0.5)
        (progn
          (setq *p2dwg-scale-status* "FAILED")
          (${f}-batch-log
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
    (${f}-batch-log
      (strcat "SCALE_REFERENCE_CROSSCHECK_SKIPPED|SOURCE_${m}.pdf|"
        (itoa *p2dwg-source-page*) "|OTHER_STANDARD_NOT_PRESENT"))
  )
  (setq *p2dwg-scale-status* "PLAN_VERIFIED")
  (${f}-batch-log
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
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=FIXED_SHEET_PLAN_MISSING|MODE=" scaleMode))
      (p2dwg-raise "Automatic scale failed: no valid PDF page-size plan. No block placement or DWG save was attempted."))
    ((or (<= scaleFactor 0.0) (<= pageWidthMm 0.0) (<= pageHeightMm 0.0)
         (/= targetWidthMm 841.0) (/= targetHeightMm 594.0))
      (setq *p2dwg-scale-status* "FAILED")
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=INVALID_FIXED_SHEET_INPUT"))
      (p2dwg-raise "Automatic scale failed: invalid scale or nonstandard sheet dimensions. No block placement or DWG save was attempted."))
  )
  (if (or (null selection) (= (sslength selection) 0))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${f}-batch-log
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
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=TITLE_BLOCK_XREF_BOUNDS_UNAVAILABLE"))
      (p2dwg-raise "Automatic scale failed: the single approved title-block XREF could not be measured."))
  )
  (setq beforeBounds (${f}-selection-bounds selection))
  (if (null beforeBounds)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${f}-batch-log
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
      (${f}-batch-log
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
      (${f}-batch-log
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
      (${f}-batch-log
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
      (${f}-batch-log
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
      (${f}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${m}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=PAGE_ALIGNMENT_TO_TITLE_BLOCK_FAILED"))
      (p2dwg-raise "Automatic page alignment to the title-block XREF failed. No block placement or DWG save was attempted."))
  )
  (setq afterBounds (${f}-selection-bounds selection))
  (if (null afterBounds)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${f}-batch-log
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
      (${f}-batch-log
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
  (${f}-batch-log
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

${T2(f)}
${D2(f)}
${N2(f)}
${C2(f)}
${A2(f)}
${b2(f,I)}
${f2(t,r,y)}
`,P=C.indexOf(`(defun ${f}-manual-reference-calibration-archive`),z=C.indexOf(`(defun ${f}-calibrate-import`);return P<0||z<P?C:`${C.slice(0,P)}${C.slice(z)}`}function q2(t,r,s){const o=t.map((u,g)=>{const p=g+1;return{documentNumber:p,sourceId:u.sourceId??`SOURCE_${String(p).padStart(2,"0")}`,sourceFile:`SOURCE_${String(p).padStart(2,"0")}.pdf`,sourceName:u.sourceName??`PDF ${p}`,sha256:u.sourceHash??"",pageCount:u.pageCount,pageDrawingNames:u.pageDrawingNames}}),l=t.flatMap((u,g)=>(u.pageSizesPoints??[]).flatMap((p,y)=>{const m=w2(p);return!m||!x2(p,m).valid?[{documentNumber:g+1,pageNumber:y+1,scaleFactor:1,method:"FIXED_SHEET_SIZE",pageWidthMm:0,pageHeightMm:0,targetWidthMm:841,targetHeightMm:594}]:[{documentNumber:g+1,pageNumber:y+1,scaleFactor:m.scaleFactor,method:m.method,pageWidthMm:m.pageWidthMm,pageHeightMm:m.pageHeightMm,targetWidthMm:m.targetWidthMm,targetHeightMm:m.targetHeightMm}]}));return u2(o,!!r,s,l)}function M2(){return`param(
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
`}function $2(t,r){const s=g=>{const p=[2166136261,2654435769,2246822507,3266489909],y=[16777619,1540483477,668265261,374761393];for(const m of g)for(let b=0;b<p.length;b+=1)p[b]=Math.imul(p[b]^m,y[b])>>>0;return p.map(m=>m.toString(16).padStart(8,"0")).join("")},o=t.map((g,p)=>[p+1,g.sourceHash?.toLowerCase()??s(g.pdfBytes),g.pageCount,g.discipline,g.conversionMode??"mapped",g.sourceId??"",g.sourceName??"",g.originalName??"",g.projectId??"",g.titleBlockGroupId??"",JSON.stringify(g.pageSizesPoints??[]),JSON.stringify(g.pageDrawingNames??[])].join("|")),l=[];for(const g of r)g.path==="RUN_BATCH.lsp"||g.path==="README_LOCAL_AUTOCAD.txt"||/^SOURCE_\d+\.pdf$/i.test(g.path)||l.push(`${g.path}|${g.content.length}|${s(g.content)}`);const u=["LOCAL_AUTOCAD_BATCH_V1",`RUNNER_BUILD|${Hr}`,...o.map(g=>`JOB|${g}`),...l.map(g=>`FILE|${g}`)].join(`
`);return s(new TextEncoder().encode(u))}function F2(t,r){const s=t.map((l,u)=>`- PDF ${u+1} (${l.discipline}): ${l.pageCount} page(s) -> ${l.pageCount} native DWG file(s). Mode: ${l.conversionMode==="basic"?"BASIC_PDF — original PDF geometry and title block only; no company colours, text formatting or block replacement. Visual review required.":"MAPPED — approved Legends setup and mapping."}`).join(`
`)+`

OUTPUT NAMES
Page DWGs use automatically detected PDF drawing numbers, not equipment tags.
Duplicate names get a document/page suffix; existing DWGs are never overwritten.
No filename entry or checkbox is required. Unreadable numbers use temporary names marked FALLBACK_REVIEW.
The global tracing-code records ${sf.join(", ")} are deferred pending a separate approved tracing source. They are not loaded or replaced with Continuous.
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
Runner build: ${Hr}

${s}

BASIC MODE
- Imports the PDF's editable vector geometry and attaches the selected title block.
- No Legends setup, custom linetype loading, company colours, text restyling,
  EDE attribute linking, or approved block replacement runs in this mode.
- Existing library records and private source drawings are not modified.
- PDF appearance is retained as supported by AutoCAD PDFIMPORT, not guaranteed
  pixel-for-pixel. Raster-only pages cannot become editable CAD in this mode.
- A ZIP download does not mean AutoCAD ran or that a final DWG was verified.

RUN
1. Extract the complete ZIP into a separate folder on Windows.
2. In licensed desktop AutoCAD, start a NEW unsaved blank drawing.
3. APPLOAD RUN_BATCH.lsp, then run PDF2DWGBATCH.
4. Select SOURCE_01.pdf from this folder and choose the output folder/base name.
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
Runner build: ${Hr}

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
`}function U2(t,r=[],s=[],o=[],l){if(t.length===0||t.some(N=>!Number.isInteger(N.pageCount)||N.pageCount<1||!["PFD","P&ID"].includes(N.discipline)||N.conversionMode!==void 0&&!["basic","mapped"].includes(N.conversionMode)||!(N.pdfBytes instanceof Uint8Array)||N.pdfBytes.length===0||N.pageSizesPoints!==void 0&&(N.pageSizesPoints.length!==N.pageCount||N.pageSizesPoints.some(x=>!Number.isFinite(x.width)||!Number.isFinite(x.height)||x.width<=0||x.height<=0))||typeof N.sourceHash!="string"||!/^[a-f0-9]{64}$/i.test(N.sourceHash)||N.pageDrawingNames!==void 0&&(N.pageDrawingNames.length!==N.pageCount||N.pageDrawingNames.some(x=>x!==null&&typeof x!="string"))||N.sourceId!==void 0&&!N.sourceId.trim()||N.sourceName!==void 0&&!N.sourceName.trim()))throw new Error("Every runner PDF needs readable bytes and a verified SHA-256 source hash.");l2(t);const u=t.map((N,x)=>N.sourceId??`SOURCE_${String(x+1).padStart(2,"0")}`);if(new Set(u).size!==u.length)throw new Error("Each selected PDF must have a unique source ID before the runner can be prepared.");if(t.some(N=>(N.edeRecords??[]).some(x=>!/^[0-9A-F]{32}$/i.test(x.stableId)||typeof x.itemTag!="string"||!x.type.trim()||Object.entries(x.fields??{}).some(([q,C])=>!zi.includes(q)||typeof C!="string")||!Number.isInteger(x.pageNumber)||x.pageNumber<1||x.pageNumber>N.pageCount)))throw new Error("An EDE link in the AutoCAD runner is invalid. Reopen the EDE record and prepare a fresh runner.");if(t.some(N=>(N.conflictingTags??[]).some(x=>typeof x!="string")))throw new Error("The runner duplicate-tag registry is invalid.");const g=new Set(t.map(N=>N.titleBlockGroupId?.trim()??""));if(g.size>1)throw new Error("Prepare one AutoCAD runner per group so each batch uses only its own title block.");const p=[...g][0]??"";if(p){if(!l||l.groupId!==p)throw new Error("Upload a standalone DWG title block for the selected group before preparing its AutoCAD runner.");const N=new Set(t.map(q=>q.discipline));if(N.size!==1)throw new Error("Prepare separate PFD and P&ID runners so each workspace keeps its own shared title block.");if(l.workspaceType!==[...N][0])throw new Error(`The selected title block belongs to ${l.workspaceType}; choose the matching workspace title block.`);if(!(l.content instanceof Uint8Array)||!l.content.length)throw new Error("The selected group title block is not a valid AutoCAD DWG file.");const x=new TextDecoder().decode(l.content.subarray(0,6));if(!/^AC10\d{2}$/.test(x))throw new Error("The selected group title block is not a valid AutoCAD DWG file.");if(l.titleBlockPath!=="PROJECT_TITLE_BLOCK.dwg"||l.xrefName!=="P2DWG_PROJECT_TITLE_BLOCK"||!l.titleBlockId.trim()||!Number.isInteger(l.version)||l.version<1||!Number.isFinite(l.expectedSize.widthMm)||!Number.isFinite(l.expectedSize.heightMm)||l.expectedSize.widthMm<=0||l.expectedSize.heightMm<=0)throw new Error("The project title-block record is incomplete. Save the title block again in the selected workspace.");if(l.expectedSize.widthMm!==En.width||l.expectedSize.heightMm!==En.height)throw new Error("The project title block must use the fixed 841 x 594 mm sheet size.")}else if(l)throw new Error("A project title block can only be used with PDFs from the same selected group.");const y=t.map(N=>N.conversionMode==="basic"?[]:r.filter(x=>(x.discipline===N.discipline||x.discipline==="Shared")&&(x.projectId?x.projectId===N.projectId:!0))),m=[...new Map(y.flat().map(N=>[`${N.blockAssetId}|${N.blockName}|${N.fallbackCategory}`,N])).values()];for(const N of m)if(N.fallbackCategory.trim().toLowerCase()==="valve"){if(!N.wipeoutBoundary)throw new Error(`Valve "${N.blockName}" has no reviewed body mask outline. Re-review the valve in the Legends Library before preparing the AutoCAD runner.`);try{vs(N.wipeoutBoundary.map(([x,q])=>`${x},${q}`).join(";"))}catch(x){throw new Error(`Valve "${N.blockName}" has an invalid reviewed body mask outline. ${x instanceof Error?x.message:"Re-review the valve mask."}`)}}const b=new Set(s.map(N=>N.id));if(m.some(N=>!b.has(N.blockAssetId)))throw new Error("An approved symbol refers to a missing locally extracted block drawing.");if(m.some(N=>!N.targetLayer.trim()||N.targetLayer.trim().toUpperCase()==="0"))throw new Error("Every approved block needs an approved non-zero target CAD layer before the AutoCAD runner can be prepared.");const f=new Map,v=new Map,E=new Map,R=new Map,T=[...new Set(m.map(N=>N.blockAssetId))];T.forEach((N,x)=>{const q=s.find(P=>P.id===N),C=`CAD_SYMBOLS/SYMBOL_${String(x+1).padStart(3,"0")}`;if(q.format==="DXF"){const P=fo(q.content).content,z=new tf(P).nativeAssetInfo();v.set(N,`${C}.dxf`),f.set(N,`${C}.dxf`),E.set(N,z.requiredShapeFonts),R.set(N,P)}else f.set(N,`${C}.dwg`),v.set(N,`${C}.dwg`),E.set(N,[])});const S=Lv(t),A={schemaVersion:1,runnerBuildVersion:Hr,pdfs:t.map((N,x)=>({sourceId:N.sourceId??`SOURCE_${String(x+1).padStart(2,"0")}`,sourceFile:`SOURCE_${String(x+1).padStart(2,"0")}.pdf`,originalName:N.originalName??N.sourceName??`PDF ${x+1}`,conversionMode:N.conversionMode==="basic"?"BASIC_PDF":"MAPPED",originalAlias:N.sourceName??`PDF ${x+1}`,sha256:N.sourceHash.toLowerCase(),pageCount:N.pageCount,pageOutputs:S[x].map((q,C)=>({page:C+1,outputDwg:q,drawingName:N.pageDrawingNames?.[C]??null,namingStatus:N.drawingNumbersReviewed?"CONFIRMED_DRAWING_NUMBER":N.pageDrawingNames?.[C]?"DETECTED_LABEL":"FALLBACK_REVIEW"}))}))},I=[{path:"RUN_BATCH.lsp",content:new Uint8Array},{path:"batch_manifest.json",content:new TextEncoder().encode(JSON.stringify(A,null,2))},{path:"VERIFY_BATCH.ps1",content:new TextEncoder().encode(M2())},...l?[{path:"PROJECT_TITLE_BLOCK.dwg",content:l.content},{path:"PROJECT_TITLE_BLOCK_SCOPE.txt",content:new TextEncoder().encode(_2(l))}]:[],...s.filter(N=>T.includes(N.id)).map(N=>({path:v.get(N.id),content:R.get(N.id)??N.content})),...m.length?[{path:"CAD_BLOCK_GEOMETRY_INDEX.json",content:new TextEncoder().encode(JSON.stringify({schemaVersion:1,localOnly:!0,note:"Descriptors are local geometry data, not validated match signatures. Missing or empty descriptors require re-importing the extraction ZIP with its overview DXF or reviewing unsupported geometry.",blocks:m.map(N=>{const x=s.find(z=>z.id===N.blockAssetId),q=x?.geometryDescriptor??null,P=!!(q?.primitives.length&&q.bounds)?"INDEXED":x?.geometryIndexError??(q?"EMPTY_OR_UNSUPPORTED":"OVERVIEW_DXF_REQUIRED");return{blockAssetId:N.blockAssetId,blockName:N.blockName,category:N.fallbackCategory,discipline:N.discipline,targetLayer:N.targetLayer,targetLayerRules:o.find(z=>z.category==="layer"&&z.name.trim().toLowerCase()===N.targetLayer.trim().toLowerCase())?.detail??null,projectScope:N.projectId?"project":"company",indexStatus:P,indexError:x?.geometryIndexError??null,geometry:q}})},null,2))}]:[],...t.flatMap((N,x)=>{const q=String(x+1).padStart(2,"0"),C=y[x].filter(J=>(J.discipline===N.discipline||J.discipline==="Shared")&&(J.projectId?J.projectId===N.projectId:!0)&&J.blockAssetId&&f.has(J.blockAssetId)).map(J=>{const be=f.get(J.blockAssetId),de=be.split("/").at(-1)?.replace(/\.(?:dwg|dxf)$/i,"")??"APPROVED_SYMBOL",ne=s.find($=>$.id===J.blockAssetId)?.geometryDescriptor;return{...J,blockName:de,sourcePath:be,requiredShapeFonts:E.get(J.blockAssetId)??[],autoPlacementSignature:ne?NA(ne):null}}),P=o.filter(J=>(J.discipline===N.discipline||J.discipline==="Shared")&&(J.projectId?J.projectId===N.projectId:!0)),z=N.conversionMode==="basic",Y=z?[]:eb(P,N.projectId,N.requireLegendsLibrary);if(!z&&N.requireLegendsLibrary){const J=["f_Pipe_Pri","f_Inst","f_gen_Text"].filter(be=>!Y.some(de=>de.category==="layer"&&de.name.toUpperCase()===be.toUpperCase()));if(J.length)throw new Error(`LEGENDS_LIBRARY_INCOMPLETE: required reviewed layers are missing: ${J.join(", ")}. No approximate layer defaults were substituted.`)}const ee=C.find(J=>!Y.some(be=>be.category==="layer"&&be.name.toLowerCase()===J.targetLayer.toLowerCase()));if(ee)throw new Error(`Approved CAD layer "${ee.targetLayer}" is not included in this runner page's approved standards.`);return[{path:`DOC_${q}.lsp`,content:new TextEncoder().encode(j2(x+1,N.pageCount,C,Y,z?[]:N.edeRecords??[],z?[]:lo(N.attributeRules??[]),z?[]:N.conflictingTags??[],N.requireLegendsLibrary??!1,z))},{path:`SOURCE_${q}.pdf`,content:N.pdfBytes}]})];I.push({path:"CAD_STANDARDS_MANIFEST.json",content:new TextEncoder().encode(JSON.stringify({schemaVersion:1,localOnly:!0,fontPolicy:t.every(N=>N.conversionMode==="basic")?"PDF_ORIGINAL":t.some(N=>N.conversionMode==="basic")?"DOCUMENT_SPECIFIC":"ARIAL_NARROW",sheetSizeMm:En,documents:t.map((N,x)=>{const q=N.conversionMode==="basic"?[]:eb(o.filter(C=>(C.discipline===N.discipline||C.discipline==="Shared")&&(!C.projectId||C.projectId===N.projectId)),N.projectId,N.requireLegendsLibrary);return{documentNumber:x+1,discipline:N.discipline,fontPolicy:N.conversionMode==="basic"?"PDF_ORIGINAL":"ARIAL_NARROW",policy:N.conversionMode==="basic"?"BASIC_PDF_NO_COMPANY_MAPPING":N.requireLegendsLibrary?"STRICT_LEGENDS_LIBRARY":"COMPATIBILITY_DEFAULTS",deferredGlobalStandards:sf.filter(C=>!q.some(P=>P.category==="linetype"&&P.projectId&&P.name.trim().toUpperCase()===C)).map(C=>({category:"linetype",name:C,reason:"USER_WITHDRAWN_PENDING_TRACING_SOURCE"})),counts:Object.fromEntries(["layer","linetype","textStyle","dimensionStyle"].map(C=>[C,q.filter(P=>P.category===C).length])),standards:q}})},null,2))});const L=$2(t,I);return I[0].content=new TextEncoder().encode(q2(t,l,L)),I.push({path:"README_LOCAL_AUTOCAD.txt",content:new TextEncoder().encode(F2(t,!!l))}),I}function B2(t,r=[],s=[],o=[],l,u){return QS(U2(t,r,s,o,l),u)}const kv={name:qp,category:"layer",detail:`color=${Pv};lineweight=-3;linetype=CONTINUOUS`,discipline:"Shared"},z2=[kv,{name:"f_Pipe_Inline",category:"layer",detail:"color=60;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Equip",category:"layer",detail:"color=80;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Equip_Int",category:"layer",detail:"color=74;lineweight=-3;linetype=HIDDEN2",discipline:"Shared"},{name:"f_gen_Text",category:"layer",detail:"color=50;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"ATT_HID",category:"layer",detail:"color=11;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Misc",category:"layer",detail:"color=9;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Inst",category:"layer",detail:"color=115;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"f_Elec",category:"layer",detail:"color=115;lineweight=-3;linetype=HIDDEN2",discipline:"Shared"},{name:"f_Vendor",category:"layer",detail:"color=164;lineweight=-3;linetype=CENTER2",discipline:"Shared"},{name:"f_Batt_Lim",category:"layer",detail:"color=194;lineweight=-3;linetype=PHANTOM2",discipline:"Shared"},{name:"f_gen_Hatch",category:"layer",detail:"color=7;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"FIRE",category:"layer",detail:"color=22;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"},{name:"F_FIRE_SAFETY",category:"layer",detail:"color=1;lineweight=-3;linetype=CONTINUOUS",discipline:"Shared"}],Y2=[{name:"HIDDEN2",category:"linetype",detail:"description=Hidden (.5x);patternLength=4.7625;pattern=(3.175,-1.5875);patternFlags=(0,0)",discipline:"Shared"},{name:"CENTER2",category:"linetype",detail:"description=Center (.5x);patternLength=28.575;pattern=(19.05,-3.175,3.175,-3.175);patternFlags=(0,0,0,0)",discipline:"Shared"},{name:"PHANTOM2",category:"linetype",detail:"description=Phantom (.5x);patternLength=31.75;pattern=(15.875,-3.175,3.175,-3.175,3.175,-3.175);patternFlags=(0,0,0,0,0,0)",discipline:"Shared"}];function Jy(t){return`${t.category}:${t.name.trim().toUpperCase()}`}function eb(t,r,s=!1){const o=s?[]:[...z2,...Y2],l=new Map;for(const p of o)l.set(Jy(p),p);const u=new Map,g=p=>(p.projectId===r&&p.projectId?2:0)+(p.discipline==="Shared"?0:1);for(const p of t){if(p.projectId&&p.projectId!==r||of(p))continue;const y=Jy(p),m=u.get(y);if(m&&g(m)===g(p)&&m.detail!==p.detail)throw new Error(`Conflicting approved Legends ${p.category} records named "${p.name}". No arbitrary record was selected.`);(!m||g(p)>g(m))&&u.set(y,p)}for(const[p,y]of u)l.set(p,y);return[...l.values()].map(H2)}function H2(t){if(t.category!=="layer"||t.name.trim().toLowerCase()!==kv.name.toLowerCase())return t;const r=t.detail.split(";").map(o=>o.trim()).filter(Boolean),s=r.findIndex(o=>/^linetype\s*=/i.test(o));return s>=0?r[s]="linetype=CONTINUOUS":r.push("linetype=CONTINUOUS"),{...t,detail:r.join(";")}}function tb(t,r){const s=t.match(new RegExp(`(?:^|;)${r}=\\(([^)]*)\\)`,"i"));if(!s)return null;const o=s[1].trim();return!o||/^nil$/i.test(o)?[]:o.split(/[\s,]+/)}function V2(t,r){const s=t.match(new RegExp(`(?:^|;)${r}=(.*?)(?=;[A-Za-z][A-Za-z0-9_]*=|$)`,"i"));if(!s)return null;const o=[],l=/\(\s*(\d+)\s*\.\s*(?:"((?:\\.|[^"])*)"|([^\s)]+))\s*\)/g;let u;for(;(u=l.exec(s[1]))!==null;){const g=u[2]===void 0?u[3]:u[2].replaceAll('\\"','"').replaceAll("\\\\","\\");o.push({code:Number(u[1]),value:g})}return o}function ab(t,r){let s=0;for(const l of`${t.toUpperCase()}|${r?.toUpperCase()??""}`)s=s*31+l.charCodeAt(0)>>>0;return`P2DWG_${t.toUpperCase().replace(/[^A-Z0-9_-]/g,"_").slice(0,16)||"SHAPE"}_${s.toString(36).toUpperCase()}`}function Ov(t,r){const s=tb(r,"pattern"),o=tb(r,"patternFlags")??[];if(!s?.length||o.length>0&&o.length!==s.length)return null;const l=s.map(Number),u=o.map(Number);if(l.some(S=>!Number.isFinite(S))||l.every(S=>S===0)||l.reduce((S,A)=>S+Math.abs(A),0)<=0||u.some(S=>!Number.isInteger(S)))return null;const g=V2(r,"complexData"),p=new Map,y=/\(\s*"((?:\\.|[^"])*)"\s*\.\s*"((?:\\.|[^"])*)"\s*\)/g,m=r.match(/(?:^|;)shapeFonts=(.*)$/i);let b;if(m)for(;(b=y.exec(m[1]))!==null;)p.set(b[1].replaceAll('\\"','"').toUpperCase(),b[2].replaceAll('\\"','"'));const f=[];let v=0;for(let S=0;S<l.length;S+=1){const A=u[S]??0;let I=g?.findIndex((fe,we)=>we>=v&&fe.code===49)??-1;if(I<0||!g){if(A!==0)return null;f.push({length:l[S],flags:0,kind:"simple"});continue}const L=g[I];if(Math.abs(Number(L.value)-l[S])>1e-8)return null;const N=g[I+1];if(!N||N.code!==74)return null;const x=Number(N.value);if(!Number.isInteger(x)||x!==A)return null;if(v=I+2,x===0){f.push({length:l[S],flags:0,kind:"simple"});continue}if(!Number.isSafeInteger(x)||x<0)return null;const q=(x&2)===2,C=(x&4)===4;if(q===C)return null;const P=fe=>{for(;v<g.length&&g[v].code!==fe&&g[v].code!==49;)v+=1;if(v>=g.length||g[v].code!==fe)return null;const we=g[v].value;return v+=1,we},z=P(75),Y=z===null?Number.NaN:Number(z),ee=P(340),J=Number(P(46)),be=Number(P(50)),de=Number(P(44)),ne=Number(P(45)),$=q?P(9):null,Z=ee?p.get(ee.toUpperCase()):void 0;if(!Number.isInteger(Y)||C&&Y<=0||q&&Y!==0||!ee||!Z||![J,be,de,ne].every(Number.isFinite)||J<=0||C&&!/^[a-z0-9_.-]+\.shx$/i.test(Z)||q&&!/^[a-z0-9 _.-]+$/i.test(Z))return null;if(q){if(!$?.trim())return null;f.push({length:l[S],flags:x,kind:"text",text:$,styleName:ab(t,Z),fontFile:Z,scale:J,rotation:be,offsetX:de,offsetY:ne})}else f.push({length:l[S],flags:x,kind:"shape",shapeNumber:Y,styleName:ab(t,Z),shapeFile:Z,scale:J,rotation:be,offsetX:de,offsetY:ne})}const E=l.reduce((S,A)=>S+Math.abs(A),0),R=r.match(/(?:^|;)patternLength=([^;]+)/i)?.[1],T=R===void 0?E:Number(R);return!Number.isFinite(T)||T<=0||Math.abs(T-E)>Math.max(1e-7,E*1e-7)?null:{patternLength:T,segments:f}}function G2(t){const r=new Set(["CONTINUOUS","BYLAYER","BYBLOCK"]),s=new Map(t.filter(o=>o.category==="linetype").map(o=>[o.name.trim().toUpperCase(),o]));for(const o of t.filter(l=>l.category==="layer")){const l=o.detail.match(/(?:^|;)linetype=([^;]+)/i)?.[1]?.trim();if(!l||r.has(l.toUpperCase()))continue;const u=s.get(l.toUpperCase());if(!u||!Ov(u.name,u.detail))throw new Error(`Layer "${o.name}" requires linetype "${l}", but its complete supported definition is not approved. Review/re-extract that linetype first; the runner will not silently substitute Continuous.`)}}function Qe(t){return`"${t.replaceAll("\\","\\\\").replaceAll('"','\\"')}"`}function ac(t){if(!Number.isFinite(t))throw new Error("An approved block has a non-finite geometry signature. Re-index it before preparing the runner.");return Number(t.toFixed(8)).toString()}function X2(t,r){return t===null||t.has(r)}function W2(t,r){return r===null?[...t]:t.filter(s=>r.has(s))}function K2(t,r,s){const o=new Set(t??r);return o.has(s)?o.delete(s):o.add(s),o}function Z2(t,r,s){if(t===null)return null;const o=new Set(s),l=new Set([...t].filter(u=>o.has(u)));for(const u of s)r.has(u)||l.add(u);return l}const ca=(t,r,s="")=>t.find(o=>o.code===r)?.value.trim()??s,bi=t=>`"${t.replaceAll("\\","\\\\").replaceAll('"','\\"')}"`,np=t=>t.replaceAll("\\","/").split("/").at(-1)??t,Ni=t=>{const r=Number(t);if(!t.trim()||!Number.isFinite(r))throw new Error("Legends DXF contains an invalid numeric table property.");return r},Q2=t=>t>=40&&t<=99&&t!==70||t>=140&&t<=149||t>=170&&t<=179||t>=270&&t<=299||t>=370&&t<=389||t>=420&&t<=429||t>=440&&t<=459,J2=t=>t.code>=50&&t.code<=58?Ni(t.value)*Math.PI/180:Ni(t.value),nb=t=>`(${t.code} . ${J2(t)})`;function eD(t,r){const s=new tf(t),o=[...s.tables.values()].flatMap(p=>p.records),l=new Map(o.map(p=>[ca(p,ca(p,0)==="DIMSTYLE"?105:5).toUpperCase(),p])),u=[],g=(p,y,m)=>{u.push({category:p,name:y,detail:m,discipline:r.discipline,sourceId:r.id})};for(const p of s.tables.get("LAYER")?.records??[]){const y=ca(p,2);if(ca(p,420))throw new Error(`Legends layer "${y}" uses TrueColor; explicit ACI conversion approval is required instead of silently dropping its color.`);g("layer",y,s.layerDetails(y))}for(const p of s.tables.get("STYLE")?.records??[]){const y=ca(p,2);y&&g("textStyle",y,`font=${np(ca(p,3))};bigfont=${np(ca(p,4))};height=${ca(p,40,"0")};width=${ca(p,41,"1")};oblique=${Ni(ca(p,50,"0"))*Math.PI/180}`)}for(const p of s.tables.get("LTYPE")?.records??[]){if(of({category:"linetype",name:ca(p,2)}))continue;const y=p.filter(v=>v.code===49).map(v=>Ni(v.value)),m=p.filter(v=>v.code===74).map(v=>Ni(v.value)),b=p.filter(v=>[9,40,44,45,46,49,50,73,74,75,340].includes(v.code)).map(v=>[9,340].includes(v.code)?`(${v.code} . ${bi(v.value.trim())})`:nb(v)),f=p.filter(v=>v.code===340).map(v=>{const E=l.get(v.value.trim().toUpperCase());if(!E)throw new Error(`Legends linetype "${ca(p,2)}" has an unresolved complex-linetype style reference.`);return`(${bi(v.value.trim())} . ${bi(np(ca(E,3)))})`});g("linetype",ca(p,2),`description=${ca(p,3).replaceAll(";"," ")};patternLength=${ca(p,40,"0")};pattern=(${y.join(" ")});patternFlags=(${m.join(" ")});complexData=(${b.join(" ")});shapeFonts=(${f.join(" ")})`)}for(const p of s.tables.get("DIMSTYLE")?.records??[]){const y=[],m=[],b=[];let f=!1;for(const v of p){if(v.code===1001){f=!0;continue}if(!(f&&v.code>=1e3&&v.code<=1071)&&(f=!1,![-1,0,2,5,70,100,102,105,330].includes(v.code)))if(Q2(v.code))y.push(nb(v));else if([3,4].includes(v.code))y.push(`(${v.code} . ${bi(v.value)})`);else if(v.code>=340&&v.code<=347){const E=l.get(v.value.trim().toUpperCase()),R=E?ca(E,2):"";R?m.push(`(${v.code} . ${bi(R)})`):b.push(v.code)}else b.push(v.code)}g("dimensionStyle",ca(p,2),`format=DXF_PROPERTIES_V1;recordComplete=1;dxfData=(${y.join(" ")});resources=(${m.join(" ")});unsupportedCodes=(${b.join(" ")})`)}return u}async function tD(t,r,s,o,l){const u=o.filter(E=>E.category==="company-standard"&&E.format==="DXF"&&["Shared",s].includes(E.discipline)),g=u.filter(E=>E.standardsMaster),p=g.length?g:u.length===1?u:[],y=sv(p.length?{...t,companyItems:[]}:t,r,s).map(E=>{const R=T=>E.fields.find(S=>S.label===T)?.value.trim()??"";return{name:R("CAD name"),category:E.category,detail:R("Extracted details"),discipline:R("Source discipline"),libraryItemId:E.id,sourceId:R("Source drawing ID"),...E.projectId?{projectId:E.projectId}:{}}});if(!p.length){if(u.length>1)throw new Error("LEGENDS_SOURCE_REQUIRED: select one or more saved DXFs as global Legends masters once in the Legends Library. The selected standards will be combined for every matching project.");return MS(t,r,s),y.filter(E=>!of(E))}const m=new Map,b=E=>`${E.category}:${E.name.toUpperCase()}`,f=E=>E.discipline===s?1:0;for(const E of p){if(E.bytes>50*1024*1024)throw new Error(`The selected Legends DXF "${E.label}" exceeds the supported 50 MB table-reader limit.`);const R=eD(await l(E.id),E);for(const T of R){const S=b(T),A=m.get(S);if(A){const L=A.detail!==T.detail?[...new Set([...A.conflictSourceIds??[],...A.sourceId?[A.sourceId]:[],E.id])]:A.conflictSourceIds,N=f(T)>=f(A)?T:A;m.set(S,{...N,...L?.length?{conflictSourceIds:L}:{}})}else m.set(S,T)}}const v=new Map(m);for(const E of y)r&&E.projectId===r&&v.set(b(E),E);return[...v.values()]}function aD(t,r,s=""){const o=t.filter(m=>m.reviewStatus==="reviewed"&&m.sourceKind==="extracted-dwg"&&(m.scope!=="project"||!!(s&&m.projectId===s))),l=(m,b)=>m.fields.find(f=>f.label===b)?.value?.trim()??"",u=o.filter(m=>[r,"Shared"].includes(l(m,"Source discipline"))),g=u.filter(m=>m.category==="layer"&&l(m,"CAD name")&&l(m,"CAD name").toUpperCase()!=="0"),p=new Set(g.map(m=>l(m,"CAD name").toLowerCase()));return{symbols:u.filter(m=>m.category==="symbol"&&["Source drawing ID","Block asset ID","Block name","Fallback category"].every(b=>l(m,b))&&p.has(l(m,"Target CAD layer").toLowerCase())).length,layers:g.length,textStyles:u.filter(m=>m.category==="textStyle").length,otherDisciplineSymbols:o.filter(m=>m.category==="symbol"&&["PFD","P&ID"].includes(l(m,"Source discipline"))&&l(m,"Source discipline")!==r).length}}const Mp=1024*1024,nD=500*Mp;function $r(t){return t<1024?`${t} B`:t<Mp?`${(t/1024).toFixed(1)} KB`:`${(t/Mp).toFixed(1)} MB`}function rD(t){const r=t.type.split(";",1)[0].trim().toLowerCase(),s=t.name.trim().toLowerCase().endsWith(".pdf");return r==="application/pdf"||s}async function sD(t){const[r,s]=await Promise.all([wn(()=>import("./pdf-TYrZqVzP.js"),[]),wn(()=>import("./pdf.worker.min-_6FNnbPK.js"),[])]);r.GlobalWorkerOptions.workerSrc=s.default;const o=r.getDocument({data:new Uint8Array(t.slice(0))});try{return(await o.promise).numPages}finally{await o.destroy().catch(()=>{})}}async function oD(t,r){const[s,o]=await Promise.all([wn(()=>import("./pdf-TYrZqVzP.js"),[]),wn(()=>import("./pdf.worker.min-_6FNnbPK.js"),[])]);s.GlobalWorkerOptions.workerSrc=o.default;const u=await s.getDocument({data:new Uint8Array(t.slice(0))}).promise;try{const g=[],p=[];for(let y=1;y<=u.numPages;y+=1){r?.(y,u.numPages);const m=await u.getPage(y),b=m.getViewport({scale:1});g.push({width:b.width,height:b.height});const f=await m.getTextContent(),v=[];for(const E of f.items)"str"in E&&v.push({text:E.str,x:E.transform[4],y:E.transform[5],width:E.width,height:E.height||Math.hypot(E.transform[2],E.transform[3])});for(const E of await m.getAnnotations()){const R=E.contentsObj?.str?.trim(),T=E.rect;R&&Array.isArray(T)&&T.length===4&&v.push({text:R,x:T[0],y:T[1],width:Math.abs(T[2]-T[0]),height:Math.abs(T[3]-T[1])||1})}p.push(c2(v)),m.cleanup()}return{pageSizes:g,pageDrawingNames:p}}finally{await u.destroy().catch(()=>{})}}function iD({discipline:t,groups:r,selectedClientId:s,selectedClientLabel:o,onSelectClient:l,onCreateClientFolder:u}){const[g,p]=j.useState([]),[y,m]=j.useState(null),[b,f]=j.useState(!0),[v,E]=j.useState(""),[R,T]=j.useState(0),[S,A]=j.useState([]),[I,L]=j.useState(null),[N,x]=j.useState(null),[q,C]=j.useState(null),[P,z]=j.useState(null),[Y,ee]=j.useState(0),[J,be]=j.useState(1),[de,ne]=j.useState(null),[$,Z]=j.useState(""),[fe,we]=j.useState("basic"),[k,ae]=j.useState(""),[U,G]=j.useState([]),[ie,me]=j.useState(0),[Ee,Be]=j.useState(""),[Re,xt]=j.useState(null),[Me,gt]=j.useState(null),[at,_t]=j.useState(!1),[bt,B]=j.useState(!1),[ue,pe]=j.useState(""),[H,he]=j.useState(!1),[Ne,ve]=j.useState({technology:"",project:"",client:""}),[De,Je]=j.useState(!1),[$e,Le]=j.useState(""),[ot,Se]=j.useState(null),[et,nt]=j.useState(!1),[na,Zt]=j.useState(""),[nn,xa]=j.useState("1"),vt=j.useRef([]),It=j.useRef(null),Lt=j.useRef(null),ua=j.useRef(null),Ba=j.useRef(null),Ke=j.useRef(!0),ra=j.useRef(!1),Ht=j.useRef(0),Oa=j.useRef(new Set),Vt=j.useRef(t);Vt.current=t;const za=typeof globalThis.crypto?.subtle<"u",pa=j.useMemo(()=>Yb(r),[r]),Gt=j.useMemo(()=>{const O=new Set(W2(g.map(re=>re.id),y));return g.filter(re=>O.has(re.id))},[y,g]),Oe=j.useMemo(()=>JSON.stringify({discipline:t,runnerMode:fe,mappingProjectId:$,titleBlockGroupId:k,titleBlockId:Me?.titleBlockId??null,titleBlockVersion:Me?.version??null,sourceRevision:Y,sources:Gt.map(O=>[O.id,O.hash,O.alias,O.originalName])}),[t,fe,$,k,Me?.titleBlockId,Me?.version,Gt,Y]);j.useEffect(()=>{!ot||ot.inputSignature===Oe||(Se(null),Le("Runner inputs changed. Prepare a new ZIP before downloading the current selection."))},[ot,Oe]),j.useEffect(()=>()=>{ot&&URL.revokeObjectURL(ot.url)},[ot]);const fa=ot?.inputSignature===Oe?ot:null;j.useEffect(()=>{!fa||Ba.current===fa.url||(Ba.current=fa.url,Lt.current?.click(),Le(`Runner ZIP download started: ${fa.filename} (${$r(fa.bytes)}). Check your browser’s Downloads list.`))},[fa]);const sa=()=>m(null),Dt=()=>m(new Set),mt=O=>{m(re=>K2(re,g.map(ye=>ye.id),O))},Ut=O=>{O.preventDefault();try{u(Ne),he(!1),ve({technology:"",project:"",client:""}),Le(`${t} client folder created and selected. Upload its title block DWG below.`)}catch(re){Le(re instanceof Error?re.message:"The client folder could not be created.")}};j.useEffect(()=>{if(ae(s),!s){Z("");return}try{const O=jn();Z(O.projects[s]?s:"")}catch{Z("")}},[s]);const Pt=j.useCallback((O,re)=>{if(!Ke.current)return;Ht.current+=1;const ye=Ht.current;A(xe=>[...xe.slice(-5),{id:ye,kind:O,text:re}])},[]);j.useEffect(()=>{const O=()=>{try{const re=jn(),ye=s&&re.projects[s]?[s]:[];G(ye.map((xe,Ce)=>({id:xe,label:pa.find(je=>je.id===xe)?.label??`Project ${String(Ce+1).padStart(2,"0")}`}))),xt(aD([...re.companyItems,...$?re.projects[$]?.items??[]:[]],t,$)),Be(new Date().toLocaleTimeString())}catch(re){xt(null),Pt("error",re instanceof Error?re.message:"The approved CAD library could not be loaded.")}};return O(),window.addEventListener("focus",O),window.addEventListener("storage",O),window.addEventListener(Ii,O),()=>{window.removeEventListener("focus",O),window.removeEventListener("storage",O),window.removeEventListener(Ii,O)}},[Pt,pa,t,$,ie,s]),j.useEffect(()=>{let O=!0;return gt(null),pe(""),k?(_t(!0),Cy(k,t).then(re=>{O&&gt(re)}).catch(re=>{O&&pe(re instanceof Error?re.message:"The local project title block could not be read.")}).finally(()=>{O&&_t(!1)}),()=>{O=!1}):(_t(!1),()=>{O=!1})},[t,k]),j.useEffect(()=>{k&&!pa.some(O=>O.id===k)&&(ae(""),gt(null),pe(""))},[pa,k]);const kt=j.useCallback(async()=>{try{const[O,re]=await Promise.all([hc(t),OA()]);if(!Ke.current||Vt.current!==t)return;const ye=O.map(Ce=>Ce.id),xe=Oa.current;m(Ce=>Z2(Ce,xe,ye)),Oa.current=new Set(ye),p(O),T(re),E("")}catch(O){Ke.current&&E(O instanceof Error?O.message:"Saved PDFs could not be loaded.")}finally{Ke.current&&f(!1)}},[t]),Tn=async(O,re,ye,xe)=>{await Jl(O.id,{analysisStatus:"extracting",analysisPagesDone:0,analysisRecordCount:0,analysisMessage:"",autocadStatus:"not-connected"}),Ke.current&&await kt();let Ce;try{Ce=await ZA(re,xe,ye)}catch(jt){throw ye()?jt:new aa("cancelled","EDE extraction paused.")}if(!ye())throw new aa("cancelled","EDE extraction paused.");await qA(O.id,Ce.pageText);const je=KA(Ce.pageText),rt=s2(t==="PFD"?"pfd":"pid",{id:O.id,alias:O.alias},[...Ce.candidates,...je]);Ke.current&&ee(jt=>jt+1);const Ct=Ce.pageText.some(jt=>jt.searchableText.trim()||jt.ocrTiles.some(Et=>Et.trim())),Ra=rt.recordCount||Ct?"needs-review":"no-tags";return await Jl(O.id,{analysisStatus:Ra,analysisPagesDone:Ce.pages,analysisRecordCount:rt.recordCount,analysisMessage:Ce.ocrPages?`Page text and OCR from ${Ce.ocrPages} page(s) are saved locally. ${Ce.candidates.length} tag candidate(s) and ${je.length} note(s) need review.`:`Page text is saved locally. ${Ce.candidates.length} tag candidate(s) and ${je.length} note(s) need review.`,autocadStatus:"not-connected"}),{...rt,tagCount:Ce.candidates.length,noteCount:je.length}};j.useEffect(()=>{Ke.current=!0,f(!0),C(null),be(1),kt();const O=()=>{kt()};return window.addEventListener("focus",O),()=>{window.removeEventListener("focus",O),Ke.current=!1,vt.current.forEach(re=>{re.cancelled=!0}),vt.current=[]}},[kt]),j.useEffect(()=>{if(ra.current)return;const O=new URLSearchParams(window.location.search).get("pdf"),re=g.find(Ce=>Ce.id===O);if(!re)return;const ye=new URLSearchParams(window.location.search).get("record");ye&&z(ye),ra.current=!0,C(re.id);const xe=Number(new URLSearchParams(window.location.search).get("page"));be(Number.isInteger(xe)&&xe>=1&&xe<=re.pageCount?xe:1),window.setTimeout(()=>document.querySelector('[data-testid="panel-source-page"]')?.scrollIntoView({behavior:"smooth",block:"center"}),100)},[g]);const ur=async(O,re,ye)=>{const xe=t,Ce=()=>!O.cancelled&&Ke.current&&Vt.current===xe;O.state="working";try{if(O.file.size>Pp)throw new aa("too-large","A PDF is larger than 100 MB and was skipped.");const je=await O.file.arrayBuffer();if(!Ce())return;let rt;try{rt=await sD(je)}catch(jt){const Et=jt?.name;throw Et==="PasswordException"?new Error("A PDF is password-protected. Remove the password and add it again."):Et==="InvalidPDFException"||Et==="FormatError"?new Error("A file is not a valid PDF, or it is damaged."):new Error("A PDF could not be read. It may be damaged.")}if(!Ce())return;if(rt<1)throw new Error("A PDF has no pages.");let Ct;try{Ct=await Gy(je)}catch{throw new Error("Duplicate check is not supported in this browser, so the PDF was not saved.")}if(!Ce())return;const Ra=await jA({discipline:xe,bytes:je,pageCount:rt,hash:Ct,originalName:O.file.name},Ce);re.pagesDone+=rt,Ke.current&&(L({total:ye,done:re.done,pagesDone:re.pagesDone,active:1,phase:"extracting",currentAlias:Ra.alias,pageNow:0,pageTotal:rt}),await kt());try{const jt=await Tn(Ra,je,Ce,(Et,Nn)=>{Ke.current&&L(zn=>zn&&{...zn,phase:"extracting",currentAlias:Ra.alias,pageNow:Et,pageTotal:Nn})});Ce()&&Pt("info",`${Ra.alias}: ${jt.tagCount} tag candidate(s) and ${jt.noteCount} PDF note(s) were added to EDE for review. Full page text is saved locally; AutoCAD is not connected.`)}catch(jt){const Et=jt instanceof aa&&jt.code==="cancelled",Nn=Et?"Extraction paused. Resume it from this saved PDF.":Xy(jt);await Jl(Ra.id,{analysisStatus:Et?"paused":"failed",analysisMessage:Nn}).catch(()=>{}),!Et&&Ce()&&Pt("error",`${Ra.alias}: ${Nn}`)}O.state="done",Ke.current&&await kt()}catch(je){O.state="failed",!(je instanceof aa&&je.code==="cancelled")&&Ce()&&Pt("error",je instanceof Error?je.message:"A PDF could not be added.")}finally{re.done+=1,Ke.current&&L(je=>je&&{...je,total:ye,done:re.done,pagesDone:re.pagesDone,active:0})}},Ca=O=>{if(I||b||v||!O.length)return;const re=O.filter(rD);if(re.length<O.length&&Pt("error",`${O.length-re.length} file(s) skipped. Choose PDF files only.`),!re.length)return;const ye=re.map(rt=>({id:++Ht.current,file:rt,cancelled:!1,state:"queued"}));vt.current=[...vt.current,...ye];const xe={done:0,pagesDone:0};L({total:ye.length,done:0,pagesDone:0,active:0,phase:"checking"});let Ce=0;(async()=>{for(;Ce<ye.length&&Ke.current;){const rt=ye[Ce++];if(rt.cancelled){xe.done+=1;continue}await ur(rt,xe,ye.length)}})().then(()=>{if(vt.current=vt.current.filter(Ct=>!ye.includes(Ct)),!Ke.current)return;const rt=ye.filter(Ct=>Ct.state==="done").length;rt&&Pt("info",`${rt} PDF(s) saved on this device. Check each PDF's EDE status below; AutoCAD is not connected.`),L(null)})},An=async O=>{if(!(I||N)){x(O.id),L({total:1,done:0,pagesDone:0,active:1,phase:"extracting",currentAlias:O.alias,pageNow:0,pageTotal:O.pageCount});try{const re=await mi(O.id),ye=await Tn(O,re,()=>Ke.current,(xe,Ce)=>{Ke.current&&L(je=>je&&{...je,phase:"extracting",pageNow:xe,pageTotal:Ce})});Pt("info",`${O.alias}: ${ye.tagCount} tag candidate(s) and ${ye.noteCount} PDF note(s) were added to EDE for review. Full page text is saved locally; AutoCAD is not connected.`)}catch(re){const ye=Xy(re);await Jl(O.id,{analysisStatus:"failed",analysisMessage:ye}).catch(()=>{}),Pt("error",`${O.alias}: ${ye}`)}finally{L(null),x(null),await kt()}}},Vr=()=>{vt.current.forEach(O=>{O.state!=="done"&&(O.cancelled=!0)}),Pt("info","Remaining imports were cancelled. Finished files stay saved.")},Dn=async O=>{ne(null);try{await af([O]),q===O&&C(null),await kt()}catch{Pt("error","The PDF could not be deleted from local storage.")}},fn=async()=>{ne(null),vt.current.forEach(O=>{O.cancelled=!0});try{await MA(t),C(null),await kt()}catch{Pt("error","Saved PDFs could not be cleared.")}},Bn=async O=>{try{const re=await mi(O.id),ye=URL.createObjectURL(new Blob([re],{type:"application/pdf"})),xe=document.createElement("a");xe.href=ye,xe.download=`original-source-${t==="PFD"?"pfd":"pid"}-pdf-${O.aliasNumber}.pdf`,document.body.appendChild(xe),xe.click(),xe.remove(),setTimeout(()=>URL.revokeObjectURL(ye),4e3)}catch{Pt("error","The original PDF could not be read for download.")}},hn=async O=>{if(!(!O||!k)){if(O.size>iv){pe("The project title block is larger than the 100 MB local upload limit."),It.current&&(It.current.value="");return}if(Me&&!window.confirm("Replace the saved title block for this project in this browser? The previous local file will be replaced.")){It.current&&(It.current.value="");return}B(!0),pe("");try{await sT(k,t,O.name,new Uint8Array(await O.arrayBuffer())),gt(await Cy(k,t)),pe("Title block saved for this group in this browser.")}catch(re){pe(re instanceof Error?re.message:"The project title block could not be saved locally.")}finally{B(!1),It.current&&(It.current.value="")}}},Nt=async()=>{if(!(!k||!Me)&&window.confirm("Remove this client folder title block from this browser? Existing generated DWGs are not changed.")){pe("");try{await oT(k,t),gt(null),pe("Group title block removed from this browser.")}catch(O){pe(O instanceof Error?O.message:"The project title block could not be removed.")}}},Ss=async()=>{if(!Gt.length){Le("Select at least one PDF to include in the AutoCAD runner.");return}if(!k){Le("Choose the project folder and its saved title block. Every drawing page needs the shared title-block XREF for automatic scaling.");return}if(I!==null||De||bt||b||v)return;Je(!0),Se(null);const O=async re=>{Ke.current&&(Le(re),await new Promise(ye=>window.setTimeout(ye,0)))};try{await O("Checking selected PDFs and project title block…");const re=Gt.reduce((lt,qe)=>lt+qe.size,0);await O("Reading the saved project title block…");const ye=k?await rT(k,t):null;if(!ye)throw new Error("Upload a standalone DWG title block for the selected client folder before preparing its AutoCAD runner.");if(re+(ye?.bytes??0)>nD)throw new Error("The saved source PDFs and client title block exceed the 500 MB limit for this local AutoCAD runner package.");const xe=fe==="basic";let Ce=[],je=[];const rt=[];if(!xe){await O("Loading approved Legends and project mappings…");const lt=jn();if($&&!lt.projects[$])throw new Error("That project library is no longer available. Select a current project mapping or use Legends Library only.");Ce=[...lt.companyItems,...$?lt.projects[$]?.items??[]:[]].filter(Ge=>Ge.category==="symbol"&&Ge.reviewStatus==="reviewed"&&Ge.sourceKind==="extracted-dwg"&&[t,"Shared"].includes(Ge.fields.find(qt=>qt.label==="Source discipline")?.value?.trim()??"")).flatMap(Ge=>{const qt=Ga=>Ge.fields.find(gn=>gn.label===Ga)?.value?.trim()??"",ja=qt("Source drawing ID"),Ha=qt("Block asset ID"),Qt=qt("Block name"),Xr=qt("Fallback category"),Wr=qt("Target CAD layer"),ha=qt("Source discipline");if(!ja||!Ha||!Qt||!Xr||ha!=="PFD"&&ha!=="P&ID"&&ha!=="Shared")return[];if(!Wr||Wr.toUpperCase()==="0")throw new Error(`Approved block "${Qt}" has no valid target CAD layer. Re-review it and select an approved non-zero layer.`);let Va;if(Xr.toLowerCase()==="valve"){const Ga=qt("Wipeout mask boundary");try{Va=vs(Ga)}catch(gn){throw new Error(`Approved valve "${Qt}" has no valid reviewed body mask. Re-review the valve outline before preparing the AutoCAD runner. ${gn instanceof Error?gn.message:""}`)}}return[{sourceId:ja,blockAssetId:Ha,blockName:Qt,fallbackCategory:Xr,targetLayer:Wr,discipline:ha,...Va?{wipeoutBoundary:Va}:{},...Ge.scope==="project"&&Ge.projectId?{projectId:Ge.projectId}:{}}]}),await O("Checking the approved Legends layer, text, and linetype standards…"),je=await tD(lt,$||void 0,t,await pc(),co);const Sa=[...new Set(Ce.map(Ge=>Ge.blockAssetId))];for(const[Ge,qt]of Sa.entries()){await O(`Loading approved CAD block ${Ge+1} of ${Sa.length}…`);const[ja,Ha]=await Promise.all([cv(qt),lv(qt)]);rt.push({id:qt,content:ja,format:Ha.format??"DWG",...Ha.geometryDescriptor?{geometryDescriptor:Ha.geometryDescriptor}:{}})}const _a=new Map(rt.map(Ge=>[Ge.id,Ge])),Ta=new Map((await pc()).map(Ge=>[Ge.id,Ge])),fr=new Map;for(const Ge of Ce){const qt=_a.get(Ge.blockAssetId)?.geometryDescriptor;if(qt?.primitives.length&&qt.bounds)continue;const ja=fr.get(Ge.sourceId)??[];ja.push(Ge),fr.set(Ge.sourceId,ja)}const As=[];for(const[Ge,qt]of fr){await O("Checking approved block geometry against its local source drawing…");const ja=Ta.get(Ge),Ha=qt.map(Qt=>_a.get(Qt.blockAssetId)).filter(Qt=>!!Qt);if(!ja||ja.format!=="DXF"){for(const Qt of Ha)Qt.geometryIndexError=ja?"SOURCE_DWG_REQUIRES_OVERVIEW_DXF":"SOURCE_NOT_AVAILABLE";continue}try{const Qt=await co(Ge);if(Qt.byteLength>50*1024*1024){for(const ha of Ha)ha.geometryIndexError="SOURCE_DXF_TOO_LARGE";continue}const Xr=new TextDecoder("windows-1252").decode(Qt),Wr=fc(Xr,[...new Set(qt.map(ha=>ha.blockName))]);for(const ha of qt){const Va=_a.get(ha.blockAssetId);if(!Va)continue;const Ga=Wr.get(ha.blockName)?.geometryDescriptor;if(!Ga||!Ga.primitives.length||!Ga.bounds){Va.geometryIndexError="BLOCK_NOT_FOUND_OR_UNSUPPORTED";continue}Va.geometryDescriptor=Ga,As.push({id:Va.id,sourceId:Ge,blockName:ha.blockName,content:Va.content,geometryDescriptor:Ga})}}catch{for(const Qt of Ha)Qt.geometryIndexError="SOURCE_DXF_UNREADABLE"}}As.length&&(await O("Saving verified block geometry locally…"),await Ap(As))}const Ct=new Map;await O(xe?"Basic mode: retaining original PDF geometry; skipping Legends setup…":"Linking reviewed EDE records to the selected PDFs…");const Ra=xe?[]:Oi(t==="PFD"?"pfd":"pid"),jt=RS(Ra.flatMap(lt=>lt.rows.map(qe=>({stableId:qe.id,itemTag:qe.itemTag})))),Et=xe?[]:IS(t,$||void 0);for(const lt of Ra)for(const qe of lt.rows){if(!qe.sourcePdfId)continue;const Cn=new Set([Number(qe.sourcePage),...(qe.sourceLocations??[]).map(Sa=>Sa.pageNumber)].filter(Sa=>Number.isInteger(Sa)&&Sa>0));for(const Sa of Cn){const _a=Ct.get(qe.sourcePdfId)??[];_a.some(Ta=>Ta.stableId===qe.id&&Ta.pageNumber===Sa)||(_a.push({stableId:qe.id,itemTag:qe.itemTag,type:qe.type,pageNumber:Sa,fields:Object.fromEntries(zi.map(Ta=>[Ta,qe[Ta]]))}),Ct.set(qe.sourcePdfId,_a))}}const Nn=[];for(const[lt,qe]of Gt.entries()){await O(`Reading PDF ${lt+1} of ${Gt.length}: ${qe.alias}…`);const Cn=await mi(qe.id),Sa=await Gy(Cn);if(Sa.toLowerCase()!==qe.hash.toLowerCase())throw new Error(`${qe.alias} changed in local storage. Re-upload it before creating the AutoCAD runner.`);const _a=await oD(Cn,(Ta,fr)=>{Ke.current&&Le(`Reading ${qe.alias} · page ${Ta} of ${fr} · detecting drawing number…`)});if(_a.pageSizes.length!==qe.pageCount)throw new Error(`${qe.alias} page count changed. Re-upload it before preparing the runner.`);Nn.push({pageCount:qe.pageCount,pageSizesPoints:_a.pageSizes,pageDrawingNames:_a.pageDrawingNames,pdfBytes:new Uint8Array(Cn),sourceHash:Sa,sourceId:qe.id,sourceName:qe.alias,originalName:qe.originalName??qe.alias,discipline:t,edeRecords:Ct.get(qe.id)??[],attributeRules:Et,conflictingTags:jt,conversionMode:fe,requireLegendsLibrary:!xe,...$?{projectId:$}:{},...k?{titleBlockGroupId:k}:{}})}await O("Building the runner and packaging PDFs in the background…");const zn=await B2(Nn,Ce,rt,je,ye?{groupId:ye.projectId,workspaceType:ye.workspaceType,titleBlockId:ye.titleBlockId,titleBlockPath:ye.titleBlockPath,xrefName:ye.xrefName,expectedSize:ye.expectedSize,version:ye.version,content:ye.content}:void 0,lt=>{Ke.current&&Le(`Packaging runner ZIP · file ${lt.fileIndex} of ${lt.fileCount} · ${lt.path} · ${$r(lt.processedBytes)} of ${$r(lt.fileBytes)}`)}),Ts=URL.createObjectURL(zn),mo=Gt.reduce((lt,qe)=>lt+qe.pageCount,0),Gr=je.filter(lt=>lt.conflictSourceIds?.length).length;Se({url:Ts,blob:zn,filename:d2,version:Hr,bytes:zn.size,sourceCount:Gt.length,pageCount:mo,inputSignature:Oe}),Le(`Runner ${Hr} is being downloaded. It contains ${Gt.length} selected PDF(s) and can create ${mo} separate DWG file(s). DWG filenames use automatically detected PDF drawing numbers. Unreadable numbers use temporary names marked FALLBACK_REVIEW in batch_manifest.json; duplicate numbers receive a unique page suffix. `+(xe?"BASIC PDF mode: original imported geometry and selected title block only. No Legends setup, company colours, text restyling or block replacement. Visual review remains required. ":`${Ce.filter(lt=>(lt.discipline===t||lt.discipline==="Shared")&&(!lt.projectId||lt.projectId===$)).length} reviewed symbol mapping(s) and ${je.length} approved-source Legends layer/text/linetype/dimension standard(s) are included; exact records are in CAD_STANDARDS_MANIFEST.json. No generic layer defaults were substituted.`+(Gr?` ${Gr} duplicate standard definition(s) were merged consistently: discipline-specific sources override Shared, and same-scope conflicts use the later saved source. See conflictSourceIds in CAD_STANDARDS_MANIFEST.json.`:""))+" Each page is uniformly calibrated to the shared title-block XREF frame; no calibration input is requested."+(ye?" The selected client title block is included for 1:1 XREF attachment; keep its output companion DWG beside the generated pages.":""))}catch(re){Le(re instanceof Error?re.message:"The AutoCAD runner could not be prepared. Try a smaller PDF batch."),window.setTimeout(()=>ua.current?.scrollIntoView({behavior:"smooth",block:"center"}),0)}finally{Je(!1)}},pr=async O=>{const re=Number(nn);if(!Number.isFinite(re)||re<=0){Zt("Enter a scale multiplier greater than zero.");return}nt(!0),Zt("Reading PDF vector geometry…");try{const{buildPdfDxfPackage:ye}=await wn(async()=>{const{buildPdfDxfPackage:Ct}=await import("./pdf-dxf-export-Depnj_kF.js");return{buildPdfDxfPackage:Ct}},[]),xe=await ye((O?[O]:g).map(Ct=>({aliasNumber:Ct.aliasNumber,bytes:()=>mi(Ct.id)})),re,(Ct,Ra,jt)=>{Ke.current&&Zt(`Creating DXF: PDF ${Ct} · page ${Ra} of ${jt}…`)},()=>Ke.current&&Vt.current===t);if(!Ke.current||Vt.current!==t)return;const Ce=URL.createObjectURL(xe.blob),je=document.createElement("a");je.href=Ce,je.download="pdf-dxf-pages.zip",document.body.append(je),je.click(),je.remove(),window.setTimeout(()=>URL.revokeObjectURL(Ce),1e3);const rt=xe.reports.length-xe.exported;Zt(`${xe.exported} DXF page(s) created${rt?`; ${rt} page(s) skipped—read the report`:""}. Raw vector output—not a verified exact PDF match. Compare each page with its source; library replacement and engineering scale are not verified.`)}catch(ye){Ke.current&&Zt(ye instanceof Error?ye.message:"DXF export failed; no CAD output was confirmed.")}finally{Ke.current&&nt(!1)}},Ot=j.useMemo(()=>g.find(O=>O.id===q)??null,[g,q]),Ya=j.useMemo(()=>{if(!q||!P)return[];try{const ye=Oi(t==="PFD"?"pfd":"pid").find(xe=>xe.sourcePdfId===q)?.rows.find(xe=>xe.id===P);return(ye?.sourceLocations??[]).filter(xe=>xe.pageNumber===J).map(xe=>({id:ye.id,label:ye.itemTag,location:xe}))}catch{return[]}},[t,J,q,Y,P]),_=g.reduce((O,re)=>O+re.pageCount,0),W=I!==null,ge=Math.min(100,R/kp*100),Pe=v?"The saved PDF list could not be loaded. Resolve the storage warning before preparing the runner.":b?"Wait for the saved PDF list to finish loading.":W?"Finish the current PDF operation before preparing the runner.":at?"Loading the selected project title block…":bt?"Wait for the project title block to finish saving.":Gt.length?k?Me?null:"Upload and save a standalone DWG title block for the selected project/client folder.":"Select the project/client folder that owns the saved title block.":"Select at least one PDF in “Choose PDFs for AutoCAD” using its Process checkbox (not the delete checkbox).";return c.jsxs("section",{className:"pdf-workflow","aria-labelledby":"pdf-workflow-title","data-testid":"panel-pdf-workflow",children:[c.jsxs("div",{className:"pdf-panel-heading",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"pdf-kicker",children:["PDF INPUT · LOCAL SOURCE FILES · ",t]}),c.jsx("h2",{id:"pdf-workflow-title",children:"Source PDF files"}),c.jsxs("p",{children:["Add PDFs for this ",t," workspace. They stay in this browser and appear as PDF 1, PDF 2, and so on."]})]}),c.jsxs("div",{className:"pdf-actions",children:[c.jsxs("label",{className:"btn primary pdf-add-control","data-testid":"label-add-pdfs",children:[c.jsx(Ym,{size:15})," Add PDFs",c.jsx("input",{type:"file",accept:"application/pdf,.pdf",multiple:!0,"aria-label":"Add PDF files",disabled:W||b||!!v||!za,onChange:O=>{Ca(Array.from(O.currentTarget.files??[])),O.currentTarget.value=""},"data-testid":"input-add-pdfs"})]}),c.jsxs("button",{className:"btn subtle",type:"button",onClick:()=>ne({type:"all"}),disabled:!g.length,"aria-label":"Clear all saved PDFs","data-testid":"button-clear-pdfs",children:[c.jsx(gs,{size:14})," Clear all"]})]})]}),c.jsxs("div",{className:"pdf-trust-note","data-testid":"text-pdf-local-only",children:[c.jsx(dr,{size:15}),c.jsxs("div",{className:"pdf-trust-copy",children:[c.jsxs("span",{children:[c.jsx("strong",{children:"Saved on this device only."})," PDFs are not uploaded, backed up, or synced. Clearing browser data removes them.",!za&&" New PDFs cannot be added in this browser because duplicate checking needs a secure connection."]}),c.jsxs("details",{className:"pdf-privacy-details",children:[c.jsx("summary",{children:"Privacy and scanned PDFs"}),c.jsxs("p",{children:["Original PDFs are not changed. Searchable text and scanned pages are read in this browser. The OCR code and language files may be downloaded, but the PDF itself is not sent. PDF aliases hide file names only; names and logos printed inside the pages remain visible."," ","Download an original if you need a separate copy."]})]})]})]}),c.jsx(yS,{}),c.jsxs("div",{className:"pdf-storage-line","data-testid":"text-pdf-storage",children:[c.jsxs("span",{children:[$r(R)," of ",$r(kp)," used (all disciplines)"]}),c.jsxs("span",{children:["Limit ",$r(Pp)," per PDF"]})]}),c.jsx("div",{className:"pdf-meter",role:"progressbar","aria-label":"Local storage used","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(ge),children:c.jsx("span",{style:{width:`${ge}%`}})}),c.jsx("div",{style:{height:12}}),I&&c.jsxs("div",{className:"pdf-progress",role:"status","aria-live":"polite","data-testid":"status-pdf-progress",children:[c.jsxs("div",{className:"pdf-progress-top",children:[c.jsxs("span",{children:[c.jsx(Ua,{size:12,className:"pdf-spin"})," ",I.phase==="checking"?`Checking and saving: ${I.done} of ${I.total} file(s) finished · ${I.pagesDone} page(s) verified`:`${I.currentAlias??"PDF"} · reading page ${I.pageNow??0} of ${I.pageTotal??0} for EDE`]}),c.jsx("button",{type:"button",className:"btn",onClick:Vr,"data-testid":"button-cancel-import","aria-label":"Cancel remaining imports",children:"Cancel"})]}),c.jsx("div",{className:"pdf-meter",children:c.jsx("span",{style:{width:`${I.phase==="checking"?I.done/I.total*100:(I.done+(I.pageTotal?(I.pageNow??0)/I.pageTotal:0))/I.total*100}%`}})})]}),S.length>0&&c.jsx("ul",{className:"pdf-notes","aria-live":"polite","data-testid":"list-pdf-notes",children:S.map(O=>c.jsxs("li",{className:O.kind==="info"?"info":"",role:O.kind==="error"?"alert":void 0,"data-testid":`status-pdf-note-${O.id}`,children:[O.kind==="error"?c.jsx(Br,{size:14}):c.jsx(cr,{size:14}),c.jsx("span",{children:O.text}),c.jsx("button",{type:"button","aria-label":"Dismiss message",onClick:()=>A(re=>re.filter(ye=>ye.id!==O.id)),children:c.jsx(ip,{size:13})})]},O.id))}),g.length>0&&c.jsxs("div",{className:"pdf-batch-controls","data-testid":"pdf-batch-controls",children:[c.jsxs("div",{className:"pdf-batch-controls-copy",children:[c.jsx("strong",{children:"Choose PDFs for AutoCAD"}),c.jsxs("span",{"aria-live":"polite","data-testid":"text-pdf-batch-selection-count",children:[Gt.length," of ",g.length," selected"]}),c.jsx("small",{children:"Only checked PDFs go into the runner. Select one or several."})]}),c.jsxs("div",{className:"pdf-batch-control-actions",children:[c.jsx("button",{type:"button",className:"btn",onClick:sa,disabled:W||De,"data-testid":"button-select-all-pdfs",children:"Select all"}),c.jsx("button",{type:"button",className:"btn",onClick:Dt,disabled:W||De,"data-testid":"button-deselect-all-pdfs",children:"Deselect all"})]})]}),g.length>0&&Gt.length===0&&c.jsx("p",{className:"pdf-batch-empty",role:"status","data-testid":"status-no-pdfs-selected",children:"No PDFs selected. Use Select all or tick a PDF row before downloading the runner."}),c.jsxs("div",{className:"pdf-queue","aria-label":"Saved PDF files",children:[de&&c.jsxs("div",{className:"pdf-confirm",role:"alertdialog","aria-label":"Confirm delete","data-testid":"dialog-confirm-delete",children:[c.jsx("span",{children:de.type==="all"?`Delete all ${g.length} saved ${t} PDF(s) from this device? This cannot be undone.`:"Delete this PDF from this device? This cannot be undone."}),c.jsx("button",{type:"button",className:"btn danger","data-testid":"button-confirm-delete",onClick:()=>de.type==="all"?void fn():void Dn(de.id),children:"Delete"}),c.jsx("button",{type:"button",className:"btn","data-testid":"button-cancel-delete",onClick:()=>ne(null),children:"Keep"})]}),b?c.jsxs("div",{className:"pdf-queue-empty",role:"status","data-testid":"status-pdf-loading",children:[c.jsx(Ua,{size:16,className:"pdf-spin"})," Loading saved PDFs"]}):v?c.jsxs("div",{className:"pdf-queue-empty",role:"alert","data-testid":"status-pdf-load-error",children:[c.jsx(Br,{size:16})," ",v,c.jsx("button",{type:"button",className:"btn",onClick:()=>{f(!0),kt()},"data-testid":"button-retry-load",children:"Try again"})]}):g.length?g.map(O=>c.jsxs("div",{className:`pdf-file-row${O.id===q?" is-selected":""}`,"data-testid":`row-pdf-file-${O.id}`,children:[c.jsxs("button",{type:"button",className:"pdf-select",onClick:()=>{C(O.id),z(null),be(1)},"aria-label":`Preview ${O.alias}`,"aria-pressed":O.id===q,"data-testid":`button-select-pdf-${O.id}`,children:[c.jsx("span",{className:"pdf-file-icon",children:c.jsx(cr,{size:17})}),c.jsxs("span",{className:"pdf-file-details",children:[c.jsx("strong",{className:"pdf-filename","data-testid":`text-pdf-name-${O.id}`,children:O.alias}),c.jsxs("span",{className:"pdf-file-meta",children:[O.pageCount," page(s) · ",$r(O.size)," · saved locally"]}),c.jsxs("span",{className:"pdf-analysis-state","data-testid":`status-ede-${O.id}`,children:["EDE: ",O.analysisStatus==="needs-review"?`${O.analysisRecordCount??0} candidate(s) · review required`:O.analysisStatus==="no-tags"?"No tag candidates found":O.analysisStatus==="extracting"?N===O.id?"Extraction in progress":"Paused · resume available":O.analysisStatus==="failed"?"Extraction failed":O.analysisStatus==="paused"?"Paused · resume available":"Not extracted yet"," · AutoCAD: not connected"]}),O.analysisStatus==="failed"&&O.analysisMessage&&c.jsx("span",{className:"pdf-analysis-state",role:"status",children:O.analysisMessage})]})]}),c.jsxs("span",{className:"pdf-row-actions",children:[c.jsxs("label",{className:"pdf-batch-choice",children:[c.jsx("input",{type:"checkbox",checked:X2(y,O.id),disabled:W||De,onChange:()=>mt(O.id),"aria-label":`Process ${O.alias} in the AutoCAD batch`,"data-testid":`checkbox-batch-pdf-${O.id}`}),c.jsx("span",{children:"Process"})]}),O.analysisStatus!=="needs-review"&&N!==O.id&&c.jsxs("button",{type:"button",className:"btn pdf-extract-btn",disabled:W,onClick:()=>{An(O)},"data-testid":`button-extract-ede-${O.id}`,children:[c.jsx(cr,{size:13})," ",O.analysisStatus==="failed"?"Retry EDE":O.analysisStatus==="paused"||O.analysisStatus==="extracting"?"Resume EDE":"Create EDE data"]}),(O.analysisStatus==="needs-review"||O.analysisStatus==="no-tags")&&c.jsx(Ea,{className:"btn pdf-extract-btn",href:`/workspace/${t==="PFD"?"pfd":"pid"}/engineering-data?source=${encodeURIComponent(O.id)}`,children:"Open EDE"}),O.analysisStatus==="needs-review"&&c.jsxs("button",{type:"button",className:"btn pdf-extract-btn",disabled:W,onClick:()=>{An(O)},"data-testid":`button-refresh-source-links-${O.id}`,children:[c.jsx(Hw,{size:13})," Recheck tags & locations"]}),N===O.id&&c.jsxs("span",{className:"pdf-running-label",children:[c.jsx(Ua,{size:13,className:"pdf-spin"})," Reading"]}),c.jsx("button",{type:"button",className:"pdf-icon-btn","aria-label":`Preview ${O.alias}`,onClick:()=>{C(O.id),z(null),be(1)},"data-testid":`button-preview-pdf-${O.id}`,children:c.jsx(Tw,{size:15})}),c.jsx("button",{type:"button",className:"pdf-icon-btn","aria-label":`Download original source ${O.alias}`,onClick:()=>{Bn(O)},"data-testid":`button-download-pdf-${O.id}`,children:c.jsx(ys,{size:15})}),c.jsx("button",{type:"button",className:"pdf-icon-btn danger","aria-label":`Remove ${O.alias}`,onClick:()=>ne({type:"one",id:O.id}),"data-testid":`button-remove-pdf-${O.id}`,children:c.jsx(ip,{size:15})})]})]},O.id)):c.jsxs("div",{className:"pdf-queue-empty","data-testid":"empty-pdf-queue",children:[c.jsx(cr,{size:18}),c.jsxs("span",{children:["No saved PDFs for ",t]}),c.jsx("small",{children:"Add PDFs to keep them on this device. You can add several at once."})]})]}),c.jsx("div",{className:"pdf-page-summary",style:{marginTop:10},"data-testid":"text-pdf-page-summary",children:g.length?`${g.length} PDF(s) · ${_} total page(s)`:W?"Working on your files":"No readable PDFs saved yet"}),g.length>=100&&c.jsxs("div",{className:"pdf-trust-note",role:"note","data-testid":"text-large-batch-resume",children:[c.jsx(dr,{size:15}),c.jsxs("span",{children:["This batch contains ",g.length," PDFs and ",_," pages. The AutoCAD runner tracks every page in a local journal beside the DWGs, so you can resume later with the same unchanged kit and output name. Progress is recorded on the Windows workstation, not in this browser."]})]}),Ot&&c.jsxs("div",{className:"pdf-source-box","data-testid":"panel-source-page",children:[c.jsxs("div",{className:"pdf-page-select",children:[c.jsx("label",{htmlFor:"pdf-page-picker",children:"Source page"}),c.jsx("select",{id:"pdf-page-picker",value:J,onChange:O=>be(Number(O.target.value)),"data-testid":"select-source-page","aria-label":"Select source page",children:Array.from({length:Ot.pageCount},(O,re)=>c.jsxs("option",{value:re+1,children:["Page ",re+1]},re+1))}),c.jsxs("span",{children:["of ",Ot.pageCount," in ",Ot.alias]})]}),c.jsx(Y1,{fileId:Ot.id,alias:Ot.alias,pageCount:Ot.pageCount,page:J,onPageChange:be,loadBytes:mi,markers:Ya,onMarkerClick:O=>{const re=t==="PFD"?"pfd":"pid";window.location.assign(`/workspace/${re}/engineering-data?source=${encodeURIComponent(Ot.id)}&record=${encodeURIComponent(O)}`)}})]}),c.jsxs("div",{className:"pdf-capabilities",children:[c.jsxs("div",{className:"pdf-capability-storage pdf-dxf-export",children:[c.jsx("div",{className:"capability-heading",children:c.jsx("strong",{children:"Create DXF — no AutoCAD needed"})}),c.jsxs("label",{className:"runner-project-choice",children:[c.jsx("span",{children:"Scale multiplier · 1 = PDF paper size in mm"}),c.jsx("input",{type:"number",min:"0.000001",step:"any",value:nn,onChange:O=>xa(O.target.value),"aria-label":"DXF scale multiplier"})]}),c.jsx("button",{className:"btn primary",type:"button",disabled:!g.length||W||b||et||De||!!v,onClick:()=>{pr(Ot??void 0)},"data-testid":"button-export-dxf",children:et?c.jsxs(c.Fragment,{children:[c.jsx(Ua,{size:14,className:"pdf-spin"})," Creating DXF…"]}):c.jsxs(c.Fragment,{children:[c.jsx(ys,{size:14})," ",Ot?`${Ot.alias} · Download DXF pages`:"Download all DXF pages"]})}),Ot&&g.length>1&&c.jsx("button",{className:"btn",type:"button",disabled:W||b||et||De||!!v,onClick:()=>{pr()},"data-testid":"button-export-all-dxf",children:"All PDFs · Download DXF pages"}),c.jsx("p",{children:"One editable DXF per vector PDF page. Scanned pages are not automatically traced. This exports raw PDF geometry, not library-standard symbols. Source details may remain—review/redact before sharing."}),na&&c.jsx("p",{role:"status",className:"pdf-runner-message",children:na}),c.jsx(CS,{})]}),c.jsxs("div",{className:"pdf-capability-convert",children:[c.jsxs("div",{className:"capability-heading",children:[c.jsx("span",{className:"capability-number",children:"01"}),c.jsx("strong",{children:"Page check"})]}),c.jsx("div",{className:"pdf-page-summary","data-testid":"text-pdf-page-summary",children:g.length?`${g.length} PDF(s) · ${_} total page(s)`:"Add PDFs to prepare an AutoCAD runner."})]}),c.jsxs("div",{className:"pdf-capability-storage",children:[c.jsxs("div",{className:"capability-heading",children:[c.jsx("span",{className:"capability-number",children:"02"}),c.jsx("strong",{children:"Local AutoCAD runner"})]}),c.jsxs("label",{className:"runner-project-choice",children:[c.jsx("span",{children:"Conversion mode"}),c.jsxs("select",{value:fe,disabled:De||bt,onChange:O=>we(O.target.value),"aria-label":"AutoCAD conversion mode",children:[c.jsx("option",{value:"basic",children:"Basic PDF + title block"}),c.jsx("option",{value:"mapped",children:"Approved Legends mapping"})]})]}),c.jsx("p",{className:"runner-group-hint",role:"status",children:fe==="basic"?"Basic mode keeps the original PDF geometry and selected title block. Legends setup, company colours, text restyling and block replacement are disabled. Your library is not changed. Raster-only pages cannot become editable CAD automatically.":"Mapped mode applies reviewed Legends standards and block matching. Missing standards or fonts can block conversion."}),fe==="mapped"&&c.jsxs(c.Fragment,{children:[c.jsxs("label",{className:"runner-project-choice",children:[c.jsx("span",{children:"Approved CAD mappings"}),c.jsxs("select",{value:$,disabled:bt,onChange:O=>Z(O.target.value),"aria-label":"Approved CAD mappings for this runner",children:[c.jsx("option",{value:"",children:"Legends Library only"}),U.map(O=>c.jsx("option",{value:O.id,children:O.label},O.id))]})]}),c.jsxs("div",{className:"runner-group-hint","aria-live":"polite","data-testid":"runner-mapping-inventory",children:[Re?c.jsxs(c.Fragment,{children:[c.jsxs("strong",{children:[Re.symbols," usable approved blocks · ",Re.layers," layers · ",Re.textStyles," Legends text styles for ",t]}),Re.symbols===0&&c.jsxs("p",{role:"status",children:["No compatible approved blocks: this kit cannot convert PDF symbols into approved CAD blocks. Approve ",t," or Shared symbols with an approved target layer first. Other-discipline symbols are not reused automatically."]}),Re.textStyles===0&&c.jsx("p",{children:"The runner uses the fixed global Arial Narrow style automatically; imported text height and position stay unchanged. Unconfirmed PDF text stays visible for review, and loose text needs an approved final text layer after review."}),Re.otherDisciplineSymbols>0&&c.jsxs("p",{children:[Re.otherDisciplineSymbols," approved symbol(s) belong to the other discipline and are excluded."]})]}):c.jsx("p",{children:"The mapping library could not be checked. Do not assume blocks or text formatting are available."}),c.jsx("button",{type:"button",className:"btn btn-ghost btn-small",onClick:()=>me(O=>O+1),children:"Refresh mapping counts"}),Ee&&c.jsxs("p",{role:"status",children:["Local mapping counts checked at ",Ee,". Refresh recounts saved approvals; it does not approve symbols."]})]})]}),c.jsxs("label",{className:"runner-group-choice",children:[c.jsxs("span",{children:[t," client folder for this batch"]}),c.jsxs("select",{value:k,disabled:bt||De,onChange:O=>l(O.target.value),"aria-label":`${t} client folder for title block`,children:[c.jsx("option",{value:"",children:pa.length?`Choose a ${t} client folder`:`No ${t} client folders yet`}),pa.map(O=>c.jsx("option",{value:O.id,children:O.label},O.id))]})]}),!pa.length&&c.jsxs("div",{className:"runner-group-hint","data-testid":"create-client-folder",children:[c.jsxs("p",{children:["No ",t," client folder is saved in this browser yet. PFD and P&ID folders are separate."]}),H?c.jsxs("form",{className:"runner-client-folder-form",onSubmit:Ut,children:[c.jsxs("label",{children:["Technology",c.jsx("input",{required:!0,maxLength:80,value:Ne.technology,onChange:O=>ve(re=>({...re,technology:O.target.value}))})]}),c.jsxs("label",{children:["Project",c.jsx("input",{required:!0,maxLength:80,value:Ne.project,onChange:O=>ve(re=>({...re,project:O.target.value}))})]}),c.jsxs("label",{children:["Client folder",c.jsx("input",{required:!0,maxLength:80,value:Ne.client,onChange:O=>ve(re=>({...re,client:O.target.value}))})]}),c.jsxs("div",{className:"runner-title-block-actions",children:[c.jsx("button",{type:"submit",className:"btn primary",children:"Create and select folder"}),c.jsx("button",{type:"button",className:"btn",onClick:()=>he(!1),children:"Cancel"})]})]}):c.jsxs("button",{type:"button",className:"btn btn-small",onClick:()=>he(!0),children:["Create ",t," client folder"]})]}),c.jsx("p",{className:"runner-group-hint",children:"Choose the client folder for this batch. All selected PDFs will use its title block, so select PDFs from one project."}),k?c.jsxs("div",{className:"runner-title-block","aria-label":"Project title block",children:[c.jsxs("div",{className:"runner-title-block-heading",children:[c.jsxs("strong",{children:["Client title block",o&&k===s?` · ${o}`:""]}),at?c.jsx("span",{children:"Checking this browser…"}):Me?c.jsxs("span",{children:["Saved locally · ",$r(Me.bytes)]}):c.jsx("span",{children:"Required for this project"})]}),!at&&!Me&&c.jsx("p",{children:"Upload a standalone .DWG for this project. The runner attaches it as a model-space XREF at (0,0,0), rotation 0, scale 1:1, preserving its layers. Use matching drawing units."}),c.jsx("input",{ref:It,className:"runner-title-block-file",type:"file",accept:".dwg,application/acad","aria-label":"Choose project title block DWG",onChange:O=>{hn(O.currentTarget.files?.[0])}}),c.jsxs("div",{className:"runner-title-block-actions",children:[c.jsx("button",{className:"btn",type:"button",disabled:at||bt||De,onClick:()=>It.current?.click(),children:bt?c.jsxs(c.Fragment,{children:[c.jsx(Ua,{size:14,className:"pdf-spin"})," Saving locally…"]}):c.jsxs(c.Fragment,{children:[c.jsx(Ym,{size:14})," ",Me?"Replace title block DWG":"Upload title block DWG"]})}),Me&&c.jsx("button",{className:"btn",type:"button",disabled:bt||De,onClick:()=>{Nt()},children:"Remove"})]}),c.jsxs("p",{className:"runner-title-block-note",children:["The file stays in this browser and is added only to this ",t," workspace’s local runner. Use the same project output folder for future batches: all page DWGs reuse one PROJECT_TITLE_BLOCK.dwg by relative XREF. The runner keeps a local scope marker beside it; upload the shared DWG once, not the marker. Existing numbered copies are only reported, never deleted."]}),ue&&c.jsx("p",{role:"status",className:"pdf-runner-message",children:ue})]}):c.jsx("p",{className:"runner-title-block-empty",children:pa.length?`Select a ${t} client folder above to upload or use its title block.`:`Create and select a ${t} client folder above to upload its title block.`}),fe==="mapped"&&c.jsx(LS,{scope:`${t}:${$||"legends-default"}`},`${t}:${$}`),c.jsxs("p",{className:"runner-group-hint",children:["Drawing numbers are detected automatically; unreadable numbers use temporary filenames without blocking download. ",fe==="basic"?"Basic mode does not load Legends line styles.":"Global tracing codes EP, EW, HW, TI, TM, TW are deferred until a separate approved tracing source is supplied; no replacement line style is invented."]}),c.jsx("button",{className:"btn primary",type:"button",disabled:!Gt.length||!k||!Me||W||b||De||at||bt||!!v,"aria-describedby":"runner-description",onClick:()=>{Ss()},"data-testid":"button-convert-to-dwg",children:De?c.jsxs(c.Fragment,{children:[c.jsx(Ua,{size:14,className:"pdf-spin"})," Preparing…"]}):c.jsxs(c.Fragment,{children:[c.jsx(ax,{size:14})," Prepare and download runner ZIP"]})}),Pe&&!De&&c.jsx("p",{className:"runner-requirement-hint",role:"note",children:Pe}),c.jsxs("p",{id:"runner-description",children:[fe==="basic"?"The basic ZIP contains the checked PDFs and selected project’s shared title-block DWG XREF. It imports original PDF geometry without company mapping or block replacement.":"The ZIP contains the checked PDFs, individually exported approved blocks and selected project’s shared title-block DWG XREF. Unmatched symbols retain source geometry or use an approved same-category fallback with a red review cloud."," A project folder and saved title block are required for automatic 841 × 594 mm scaling. Run in Windows AutoCAD. A local journal tracks each page and resumes an unchanged batch without overwriting completed DWGs. A downloaded ZIP is not a verified DWG result."]}),c.jsx("a",{ref:Lt,href:fa?.url,download:fa?.filename,"aria-hidden":"true",tabIndex:-1,style:{display:"none"},"data-testid":"runner-auto-download"}),$e&&c.jsx("p",{ref:ua,role:"status","aria-live":"polite",className:"pdf-runner-message",children:$e})]})]}),c.jsxs("div",{className:"pdf-final-status",role:"note","data-testid":"text-conversion-unavailable",children:[c.jsxs("strong",{children:[c.jsx(Bw,{size:13,style:{verticalAlign:"-2px"}})," AutoCAD 2020 is not connected to this browser."]})," ","DXF vector export runs directly in this browser. Native DWG still requires the downloaded helper to run in Windows AutoCAD; the browser does not connect to AutoCAD."]}),c.jsx(PA,{discipline:t,onAddPdfs:Ca,clientFolderId:s||void 0,clientFolderLabel:o||void 0})]})}function rb({discipline:t}){const[r]=j.useState(()=>{try{return{hierarchy:M1(),recovery:null}}catch(ne){const $=ne instanceof Di?ne:new Di("Saved groups could not be loaded from this browser.");return{hierarchy:lp(),recovery:{message:$.message,rawValue:$.rawValue}}}}),[s,o]=j.useState(r.hierarchy),[l,u]=j.useState(r.recovery),[g,p]=j.useState(""),[y,m]=j.useState(null),[b,f]=j.useState(""),[v,E]=j.useState(null),R=s[t],T=t==="pfd"?"PFD":"P&ID",S=up(R,v),A=S&&(S.kind==="client"||S.kind==="legacy")?S.id:"",I=A?Yb(R).find(ne=>ne.id===A)?.label??S?.name??"":"",L=ne=>E(ne||null),N=ne=>{const $=F1(R,ne,()=>globalThis.crypto?.randomUUID?.()??`group-${Date.now()}-${Math.random().toString(36).slice(2)}`);o(Z=>({...Z,[t]:$.groups})),E($.clientId)};j.useEffect(()=>{if(!l)try{$1(s),p("")}catch(ne){p(ne instanceof Error?ne.message:"Groups could not be saved in this browser.")}},[s,l]);const x=(ne,$,Z=[])=>({id:globalThis.crypto?.randomUUID?.()??`group-${Date.now()}-${Math.random().toString(36).slice(2)}`,name:ne,kind:$,expanded:!0,children:Z}),q=(ne,$)=>{f($),m(ne)},C=()=>{const ne=x("New technology","technology",[x("Projects","projects"),x("Proposals","proposals")]);o($=>({...$,[t]:[...$[t],ne]})),q(ne.id,ne.name),E(ne.id)},P=ne=>{const $=up(R,ne);if(!$)return;const Z=$.kind==="projects"?"project":$.kind==="proposals"?"proposal":$.kind==="project"||$.kind==="proposal"?"client":null;if(!Z)return;const we=x(Z==="project"?"New project":Z==="proposal"?"New proposal":"New client",Z);o(k=>({...k,[t]:nc(k[t],ne,ae=>({...ae,expanded:!0,children:[...ae.children,we]}))})),q(we.id,we.name),E(we.id)},z=ne=>{const $=b.trim();if(!$||$.length>po){p(`Folder names must be 1–${po} characters.`),m(null);return}o(Z=>({...Z,[t]:nc(Z[t],ne,fe=>({...fe,name:$}))})),m(null),p("")},Y=()=>m(null),ee=ne=>o($=>({...$,[t]:nc($[t],ne,Z=>({...Z,expanded:!Z.expanded}))})),J=ne=>{window.confirm(`Delete “${ne.name}” and all folders inside it? Saved title blocks and CAD sources are not deleted.`)&&(Bb(ne,v)&&E(null),jv(ne,y)&&m(null),o($=>({...$,[t]:Ub($[t],ne.id)})))},be=()=>{if(l?.rawValue===null||l?.rawValue===void 0)return;const ne=new Blob([l.rawValue],{type:"application/json;charset=utf-8"}),$=URL.createObjectURL(ne),Z=document.createElement("a");Z.href=$,Z.download="mapping-studio-hierarchy-backup.json",Z.click(),window.setTimeout(()=>URL.revokeObjectURL($),1e3)},de=()=>{if(window.confirm("Clear the unreadable hierarchy saved in this browser? This cannot be undone. Download a backup first if you may need the saved data."))try{window.localStorage.removeItem(Xp),window.localStorage.removeItem($b),o(lp()),u(null),p("")}catch{p("Browser storage could not be cleared. The saved hierarchy remains locked and unchanged.")}};return c.jsxs("main",{className:"hierarchy-page","data-discipline":t,children:[c.jsxs("header",{className:"hierarchy-topbar",children:[c.jsxs(Ea,{href:"/",className:"studio-wordmark","data-testid":"link-home",children:[c.jsx("span",{className:"wordmark-icon",children:"PM"})," Mapping Studio"]}),c.jsxs("div",{className:"hierarchy-top-actions",children:[c.jsxs("span",{className:"local-chip",children:[c.jsx("span",{className:"local-dot"}),"Saved on this device"]}),c.jsxs(Ea,{href:"/",className:"btn subtle","data-testid":"link-discipline-selection",children:[c.jsx(yb,{size:14})," Disciplines"]})]})]}),c.jsxs("div",{className:"hierarchy-frame",children:[c.jsxs("aside",{className:"hierarchy-sidebar",children:[c.jsx("div",{className:"sidebar-label",children:"DISCIPLINES"}),c.jsxs(Ea,{href:"/workspace/pfd",className:`discipline-nav ${t==="pfd"?"active":""}`,"data-testid":"nav-pfd",children:[c.jsx(qw,{size:16})," PFD"]}),c.jsxs(Ea,{href:"/workspace/pid",className:`discipline-nav ${t==="pid"?"active":""}`,"data-testid":"nav-pid",children:[c.jsx(Ei,{size:16})," P&ID"]}),c.jsxs("div",{className:"sidebar-local-note",children:[c.jsx(dr,{size:14}),c.jsx("span",{children:"PFD and P&ID groups stay separate."})]})]}),c.jsxs("section",{className:"hierarchy-main","aria-label":`${T} workspace`,children:[c.jsxs("div",{className:"hierarchy-heading",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"eyebrow",children:[T," workspace"]}),c.jsx("h1",{children:T}),c.jsx("p",{children:"Organize technology, project/proposal and client folders. Common standards stay in the company library."})]}),c.jsxs("div",{className:"hierarchy-heading-actions",children:[c.jsxs(Ea,{href:`/workspace/${t}/engineering-data`,className:"btn edm-entry-link","data-testid":`link-engineering-data-${t}`,children:[c.jsx(Yp,{size:14})," Engineering data"]}),c.jsxs("button",{className:"btn primary",onClick:C,disabled:!!l,"data-testid":"button-add-group",children:[c.jsx(Ci,{size:15})," New technology"]})]})]}),l&&c.jsxs("div",{className:"hierarchy-recovery",role:"alert","data-testid":"status-hierarchy-recovery",children:[c.jsxs("div",{className:"recovery-title",children:[c.jsx(Br,{size:17}),c.jsx("strong",{children:"Saved groups need recovery"})]}),c.jsxs("p",{children:[l.message," Editing is disabled to protect the saved data."]}),l.rawValue!==null?c.jsx("button",{className:"btn",onClick:be,"data-testid":"button-download-hierarchy-backup",children:"Download raw backup"}):c.jsx("p",{className:"recovery-unavailable",children:"A raw backup is unavailable because browser storage could not be read."}),c.jsx("button",{className:"btn danger",onClick:de,"data-testid":"button-clear-hierarchy-storage",children:"Clear saved data and start over"})]}),g&&!l&&c.jsxs("div",{className:"storage-banner",role:"alert","data-testid":"status-hierarchy-storage",children:[c.jsx(Br,{size:15}),g]}),c.jsxs("div",{className:"hierarchy-panel",children:[c.jsxs("div",{className:"tree-head",children:[c.jsx("span",{children:"TECHNOLOGY · PROJECTS · PROPOSALS · CLIENTS"}),c.jsxs("span",{"data-testid":"text-group-count",children:[dp(R)," ",dp(R)===1?"folder":"folders"]})]}),R.length===0?c.jsxs("div",{className:"hierarchy-empty","data-testid":"empty-hierarchy",children:[c.jsx("div",{className:"empty-folder",children:c.jsx(rp,{size:23})}),c.jsx("strong",{children:l?"Folders are locked":"No technology folders yet"}),c.jsx("p",{children:l?"Recover or clear the saved data to continue.":"Create a technology folder, then add projects or proposals and their clients."}),!l&&c.jsxs("button",{className:"btn",onClick:C,"data-testid":"button-create-first-group",children:[c.jsx(Ci,{size:14})," Create first technology"]})]}):c.jsx("div",{className:"tree-list",role:"tree","aria-label":`${T} project folders`,children:R.map(ne=>c.jsx(qv,{node:ne,depth:0,selectedId:v,editingId:y,editName:b,setEditName:f,onSelect:E,onToggle:ee,onAdd:P,onRename:q,onCommit:z,onCancel:Y,onDelete:J,disabled:!!l},ne.id))})]}),A&&c.jsxs("div",{className:"hierarchy-client-context",role:"status","data-testid":"selected-client-folder",children:[c.jsx(rp,{size:15}),c.jsxs("span",{children:[c.jsx("strong",{children:I})," selected. Its title block and client source library will be used below."]})]}),c.jsxs("div",{className:"hierarchy-footnote",children:[c.jsx(dr,{size:14}),c.jsx("span",{children:"Saved in this browser. PFD and P&ID folder trees stay separate."})]}),c.jsx(iD,{discipline:t==="pfd"?"PFD":"P&ID",groups:R,selectedClientId:A,selectedClientLabel:I,onSelectClient:L,onCreateClientFolder:N},t)]})]})]})}function jv(t,r){return r!==null&&(t.id===r||t.children.some(s=>jv(s,r)))}function qv({node:t,depth:r,selectedId:s,editingId:o,editName:l,setEditName:u,onSelect:g,onToggle:p,onAdd:y,onRename:m,onCommit:b,onCancel:f,onDelete:v,disabled:E}){const R=o===t.id,T=["projects","proposals","project","proposal"].includes(t.kind),S=!["projects","proposals"].includes(t.kind),A=t.kind==="projects"?"Add project":t.kind==="proposals"?"Add proposal":t.kind==="project"||t.kind==="proposal"?"Add client":"Add folder",I={technology:"Technology",projects:"Projects",proposals:"Proposals",project:"Project",proposal:"Proposal",client:"Client",legacy:"Existing group"},L=j.useRef(null),N=()=>{L.current!==t.id&&(L.current=t.id,b(t.id))},x=()=>{L.current!==t.id&&(L.current=t.id,f())};return c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:`tree-row ${s===t.id?"selected":""}`,role:"treeitem","aria-expanded":t.children.length?t.expanded:void 0,"aria-level":r+1,style:{"--tree-depth":r},"data-testid":`tree-group-${t.id}`,children:[c.jsx("button",{className:"tree-toggle","aria-label":`${t.expanded?"Collapse":"Expand"} ${t.name}`,disabled:E,onClick:()=>p(t.id),"data-testid":`button-toggle-group-${t.id}`,children:t.expanded?c.jsx(Ur,{size:15}):c.jsx(zp,{size:15})}),c.jsx(rp,{className:"tree-folder",size:16}),R?c.jsx("input",{autoFocus:!0,maxLength:po,className:"tree-rename-input","aria-label":"Folder name",value:l,disabled:E,onChange:q=>u(q.target.value),onFocus:()=>{L.current=null},onBlur:N,onKeyDown:q=>{q.key==="Enter"&&N(),q.key==="Escape"&&(q.preventDefault(),x())},"data-testid":`input-rename-group-${t.id}`}):c.jsx("button",{className:"tree-name",disabled:E,onClick:()=>g(t.id),onDoubleClick:()=>S&&m(t.id,t.name),title:"Select folder; double-click to rename","data-testid":`button-select-group-${t.id}`,children:t.name}),c.jsx("span",{className:"tree-kind-badge",children:I[t.kind]}),c.jsxs("span",{className:"tree-actions",children:[T&&c.jsx("button",{"aria-label":`${A} under ${t.name}`,title:A,disabled:E,onClick:()=>y(t.id),"data-testid":`button-add-subgroup-${t.id}`,children:c.jsx(Ci,{size:14})}),S&&c.jsx("button",{"aria-label":`Rename ${t.name}`,title:"Rename folder",disabled:E,onClick:()=>m(t.id,t.name),"data-testid":`button-rename-group-${t.id}`,children:c.jsx(Ww,{size:13})}),S&&c.jsx("button",{"aria-label":`Delete ${t.name}`,title:"Delete folder",disabled:E,onClick:()=>v(t),"data-testid":`button-delete-group-${t.id}`,children:c.jsx(gs,{size:13})})]})]}),t.expanded&&t.children.map(q=>c.jsx(qv,{node:q,depth:r+1,selectedId:s,editingId:o,editName:l,setEditName:u,onSelect:g,onToggle:p,onAdd:y,onRename:m,onCommit:b,onCancel:f,onDelete:v,disabled:E},q.id))]})}function lD({order:t,hidden:r,onChange:s}){const o=(l,u)=>{const g=[...t];[g[l],g[l+u]]=[g[l+u],g[l]],s(g,r)};return c.jsxs("details",{className:"edm-column-picker",children:[c.jsxs("summary",{children:["Columns (",t.length-r.length,")"]}),c.jsxs("div",{className:"edm-column-options",children:[c.jsx("p",{children:"Use these checkboxes to show or hide columns. The filter icon in each heading filters row values, including (Blanks), and does not hide the column."}),t.map((l,u)=>c.jsxs("div",{className:"edm-column-option",children:[c.jsxs("label",{children:[c.jsx("input",{type:"checkbox",checked:!r.includes(l),"aria-label":`Show ${At[l]}`,disabled:!r.includes(l)&&r.length===t.length-1,onChange:()=>s(t,r.includes(l)?r.filter(g=>g!==l):[...r,l])}),At[l]]}),c.jsx("button",{type:"button",disabled:u===0,onClick:()=>o(u,-1),"aria-label":`Move ${At[l]} up`,children:c.jsx(fw,{size:14})}),c.jsx("button",{type:"button",disabled:u===t.length-1,onClick:()=>o(u,1),"aria-label":`Move ${At[l]} down`,children:c.jsx(lw,{size:14})})]},l)),c.jsx("button",{className:"btn subtle",type:"button",onClick:()=>s([...ir],[]),children:"Reset columns"})]})]})}function sb(t){const r=Math.min(272,window.innerWidth-16),s=Math.min(360,window.innerHeight-16),o=Math.max(8,Math.min(t.left,window.innerWidth-r-8)),l=t.bottom+4;return{top:l+s<=window.innerHeight-8?l:Math.max(8,t.top-s-4),left:o}}function ob({label:t,options:r,selectedValues:s,onApply:o}){const l=j.useRef(null),u=j.useRef(null),g=j.useRef(null),[p,y]=j.useState(!1),[m,b]=j.useState(null),[f,v]=j.useState([]),[E,R]=j.useState(""),T=s!==void 0,S=j.useMemo(()=>r.map(C=>C.value),[r]),A=j.useMemo(()=>{const C=E.trim().toLowerCase();return C?r.filter(P=>(P.value||"(Blanks)").toLowerCase().includes(C)):r},[r,E]),I=r.reduce((C,P)=>C+Number(f.includes(P.value)),0),L=r.length>0&&I===r.length;j.useEffect(()=>{g.current&&(g.current.indeterminate=I>0&&I<r.length)},[f,r.length,I]),j.useEffect(()=>{if(!p)return;const C=()=>{const Y=l.current?.getBoundingClientRect();Y&&b(sb(Y))},P=Y=>{const ee=Y.target;!u.current?.contains(ee)&&!l.current?.contains(ee)&&y(!1)},z=Y=>{Y.key==="Escape"&&y(!1)};return C(),document.addEventListener("pointerdown",P),document.addEventListener("keydown",z),window.addEventListener("resize",C),window.addEventListener("scroll",C,!0),()=>{document.removeEventListener("pointerdown",P),document.removeEventListener("keydown",z),window.removeEventListener("resize",C),window.removeEventListener("scroll",C,!0)}},[p]);const N=()=>{if(p){y(!1);return}const C=l.current?.getBoundingClientRect();C&&b(sb(C)),v(s?[...s]:S),R(""),y(!0)},x=C=>{v(P=>P.includes(C)?P.filter(z=>z!==C):[...P,C])},q=()=>{o(f),y(!1)};return c.jsxs(c.Fragment,{children:[c.jsxs("button",{ref:l,type:"button",className:`edm-column-filter-trigger${T?" active":""}`,title:`${T?"Filtered":"Filter"} ${t}`,"aria-label":`${T?"Edit filter for":"Filter"} ${t}`,"aria-expanded":p,onClick:N,"data-testid":`button-filter-${t.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,children:[c.jsx(Ow,{size:12}),c.jsx(Ur,{size:10})]}),p&&m&&Ec.createPortal(c.jsxs("div",{ref:u,className:"edm-column-filter-menu",style:{top:m.top,left:m.left},role:"dialog","aria-label":`${t} filter`,"data-testid":"menu-column-filter",children:[c.jsxs("strong",{className:"edm-column-filter-title",children:["Filter: ",t]}),c.jsxs("label",{className:"edm-column-filter-search",children:[c.jsx(Ri,{size:14}),c.jsx("input",{value:E,onChange:C=>R(C.target.value),placeholder:"Search values…","aria-label":`Search ${t} values`})]}),c.jsxs("label",{className:"edm-column-filter-select-all",children:[c.jsx("input",{ref:g,type:"checkbox",checked:L,disabled:!r.length,onChange:()=>v(L?[]:S)}),c.jsx("span",{children:"Select all"})]}),c.jsxs("div",{className:"edm-column-filter-options",role:"group","aria-label":`${t} values`,children:[!A.length&&c.jsx("p",{className:"edm-column-filter-empty",children:r.length?"No matching values.":"No values in this drawing yet."}),A.map(C=>c.jsxs("label",{className:"edm-column-filter-option",children:[c.jsx("input",{type:"checkbox",checked:f.includes(C.value),onChange:()=>x(C.value)}),c.jsx("span",{children:C.value||"(Blanks)"}),c.jsx("small",{children:C.count})]},JSON.stringify(C.value)))]}),c.jsxs("div",{className:"edm-column-filter-actions",children:[c.jsx("button",{type:"button",className:"edm-column-filter-clear",disabled:!T,onClick:()=>{o(void 0),y(!1)},children:"Clear filter"}),c.jsx("span",{}),c.jsx("button",{type:"button",onClick:()=>y(!1),children:"Cancel"}),c.jsx("button",{type:"button",className:"apply",disabled:!r.length,onClick:q,children:"Apply"})]})]}),document.body)]})}function Mv(t){return{headers:["#","Object type",...t.fields.map(r=>At[r])],rows:t.rows.map((r,s)=>[s+1,r.type,...t.fields.map(o=>qn(r,o))])}}function $v(t){return t.groups.map(r=>{const s=new Map;for(const o of t.rows){const l=qn(o,r)||"—";s.set(l,(s.get(l)??0)+1)}return{field:r,label:At[r],values:[...s].map(([o,l])=>({value:o,count:l}))}})}function cD(t){const r=Mv(t);return _v(r.headers,r.rows)}async function dD(t,r){const{default:s}=await wn(async()=>{const{default:b}=await import("./exceljs.min-C4OREO5O.js").then(f=>f.e);return{default:b}},__vite__mapDeps([2,1])),o=new s.Workbook;o.creator="gaurav.cbiindia";const l=o.addWorksheet("Engineering data",{pageSetup:{orientation:"landscape",fitToPage:!0,fitToWidth:1,fitToHeight:0}}),u=Mv(t),g=$v(t),p=u.headers.length;["Engineering Data Editor",`${r.discipline} · ${r.drawing}${r.revision?` · ${r.revision}`:""} · ${t.rows.length} records`,`Object type: ${r.filter} · Search: ${r.search||"(none)"} · Sort: ${r.sort}`,...g.map(b=>{const f=b.values.map(({value:v,count:E})=>`${v} (${E})`).join(" · ");return`${b.label}: ${f.length>1500?f.slice(0,1500)+"… (see Group summaries sheet)":f}`})].forEach((b,f)=>{const v=l.addRow([b]);l.mergeCells(v.number,1,v.number,p),v.height=f===0?30:32,v.getCell(1).font={name:"Calibri",size:f===0?16:10,bold:f===0,color:{argb:f===0?"FFF0F0E8":"FF405A55"}},v.getCell(1).fill={type:"pattern",pattern:"solid",fgColor:{argb:f===0?"FF203940":"FFF9F8F2"}},v.getCell(1).alignment={vertical:"middle",wrapText:!0}});const m=l.addRow(u.headers);if(m.height=30,m.eachCell(b=>{b.font={name:"Calibri",bold:!0,size:10,color:{argb:"FF405A55"}},b.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFF0F1E9"}},b.alignment={vertical:"middle",wrapText:!0},b.border={bottom:{style:"thin",color:{argb:"FFD9DED5"}}}}),u.rows.forEach((b,f)=>{const v=l.addRow(b);v.height=30,v.eachCell({includeEmpty:!0},(E,R)=>{E.numFmt=R===1?"0":"@",E.font={name:R>2&&t.fields[R-3]==="itemTag"?"Consolas":"Calibri",size:10,color:{argb:"FF405A55"}},E.alignment={vertical:"middle",wrapText:!0},E.fill={type:"pattern",pattern:"solid",fgColor:{argb:f%2?"FFF2F5EE":"FFFBFAF6"}},E.border={right:{style:"thin",color:{argb:"FFECEEE8"}},bottom:{style:"thin",color:{argb:"FFE7E9E2"}}}})}),l.columns.forEach((b,f)=>{const v=t.fields[f-2];b.width=f===0?7:f===1?18:v==="notes"?52:v==="description"||v==="connection"?38:Math.max(18,u.headers[f].length+3)}),l.views=[{state:"frozen",ySplit:m.number,xSplit:2}],l.autoFilter={from:{row:m.number,column:1},to:{row:m.number+u.rows.length,column:p}},l.pageSetup.printTitlesRow=`${m.number}:${m.number}`,l.headerFooter.oddFooter="© gaurav.cbiindia | &P of &N",g.length){const b=o.addWorksheet("Group summaries");b.columns=[{header:"Group field",width:25},{header:"Value",width:42},{header:"Records",width:12}],g.forEach(f=>f.values.forEach(({value:v,count:E})=>b.addRow([f.label,v,E]))),b.getRow(1).font={bold:!0},b.views=[{state:"frozen",ySplit:1}],b.autoFilter="A1:C1"}return new Uint8Array(await o.xlsx.writeBuffer())}function Fv(t,r){const s=String(r==="type"?t.type:qn(t,r));return s.trim()?s:""}function uD(t,r){const s=new Map;for(const o of t){const l=Fv(o,r);s.set(l,(s.get(l)??0)+1)}return[...s.entries()].map(([o,l])=>({value:o,count:l})).sort((o,l)=>o.value===""?l.value===""?0:1:l.value===""?-1:o.value.localeCompare(l.value,void 0,{numeric:!0,sensitivity:"base"}))}function ib(t,r){return Object.entries(r).every(([s,o])=>o===void 0||o.includes(Fv(t,s)))}const pD=["All types",...ki],fD=["type",...ir],Uv="pid-mapping-studio:engineering-column-widths:v1",$p=44,Fp=720,hD=t=>t==="rowNumber"?44:t==="type"?154:t==="itemTag"?250:t==="notes"?300:t==="description"||t==="stableId"?220:t==="drawingRef"?180:t==="sourcePage"?100:t==="reviewStatus"?150:136;function gD(){try{const t=JSON.parse(window.localStorage.getItem(Uv)??"{}");return!t||typeof t!="object"||Array.isArray(t)?{}:Object.fromEntries(Object.entries(t).filter(r=>typeof r[1]=="number"&&Number.isFinite(r[1])).map(([r,s])=>[r,Math.max($p,Math.min(Fp,s))]))}catch{return{}}}function lb(t){try{window.localStorage.setItem(Uv,JSON.stringify(t))}catch{}}const mD=t=>t.split(/\s+/).map(r=>r[0]).join("").slice(0,2).toUpperCase();function cb({discipline:t}){const[r]=j.useState(()=>{try{return{drawings:Oi(t),raw:uo(t),error:""}}catch{return{drawings:[],raw:null,error:"Saved engineering data could not be read. Editing is blocked to protect it. Export a raw backup before recovery."}}}),[s,o]=j.useState(r.drawings),l=j.useRef(s),u=j.useRef(!0),g=j.useRef(r.raw),[p,y]=j.useState(s[0]?.id??""),m=s.find(_=>_.id===p)??s[0]??{id:"",name:"No drawing selected",revision:"",rows:[]};j.useEffect(()=>{const _=new URLSearchParams(window.location.search).get("source"),W=_?s.find(ge=>ge.sourcePdfId===_):void 0;W&&W.id!==p&&y(W.id)},[s,p]),j.useEffect(()=>{k({}),q(""),Y("All types"),J(0)},[p,t]);const b=m.rows,[f,v]=j.useState(b[0]?.id??""),[E,R]=j.useState(""),[T,S]=j.useState("Rev 0"),[A,I]=j.useState(""),[L,N]=j.useState("Equipment"),[x,q]=j.useState(""),[C,P]=j.useState(""),[z,Y]=j.useState("All types"),[ee,J]=j.useState(0),[be,de]=j.useState(12),[ne,$]=j.useState({field:"itemTag",direction:1}),[Z,fe]=j.useState([]),[we,k]=j.useState({}),[ae,U]=j.useState([...ir]),[G,ie]=j.useState([]),[me,Ee]=j.useState(gD),Be=j.useRef(me),Re=j.useRef(null),xt=j.useRef(null),[Me,gt]=j.useState("records"),at=ae.filter(_=>!G.includes(_)),_t=["rowNumber","type",...at],bt=_=>me[_]??hD(_),B=_t.reduce((_,W)=>_+bt(W),0),[ue,pe]=j.useState(!1),[H,he]=j.useState(""),[Ne,ve]=j.useState(""),[De,Je]=j.useState(r.error),[$e,Le]=j.useState([]),[ot,Se]=j.useState(()=>new Set),[et,nt]=j.useState(!1),[na,Zt]=j.useState(!1),[nn,xa]=j.useState(""),[vt,It]=j.useState(!1),[Lt,ua]=j.useState(""),Ba=(_,W,ge=!1)=>{const Pe={...Be.current,[_]:Math.max($p,Math.min(Fp,Math.round(W)))};Be.current=Pe,Ee(Pe),ge&&lb(Pe)},Ke=_=>{const W=document.createElement("canvas").getContext("2d"),ge=Re.current?getComputedStyle(Re.current).font:"";W&&(W.font=ge||"12px sans-serif");const Pe=_==="rowNumber"?"#":_==="type"?"Object type":At[_],O=_==="rowNumber"?[]:_==="type"?b.map(Ce=>Ce.type):b.map(Ce=>qn(Ce,_)),re=Ce=>Ce.split(/\r?\n/).reduce((je,rt)=>Math.max(je,W?W.measureText(rt||"—").width:rt.length*7),0),ye=O.reduce((Ce,je)=>Math.max(Ce,re(je)),re(Pe));Ba(_,ye+(_==="itemTag"?158:_==="rowNumber"?18:54),!0)},ra=(_,W)=>{W.preventDefault(),W.stopPropagation(),W.currentTarget.setPointerCapture(W.pointerId),xt.current={column:_,pointerId:W.pointerId,startX:W.clientX,startWidth:bt(_)}},Ht=(_,W)=>{const ge=xt.current;!ge||ge.column!==_||ge.pointerId!==W.pointerId||(W.preventDefault(),Ba(_,ge.startWidth+W.clientX-ge.startX))},Oa=(_,W)=>{const ge=xt.current;!ge||ge.column!==_||ge.pointerId!==W.pointerId||(xt.current=null,lb(Be.current),W.currentTarget.hasPointerCapture(W.pointerId)&&W.currentTarget.releasePointerCapture(W.pointerId))},Vt=(_,W)=>{W.key==="Enter"?(W.preventDefault(),Ke(_)):(W.key==="ArrowLeft"||W.key==="ArrowRight")&&(W.preventDefault(),Ba(_,bt(_)+(W.key==="ArrowRight"?16:-16),!0))},za=(_,W)=>c.jsx("span",{className:"edm-column-resize-handle",role:"separator","aria-orientation":"vertical","aria-label":`Resize ${W} column`,"aria-valuenow":bt(_),"aria-valuemin":$p,"aria-valuemax":Fp,title:"Drag to resize · double-click to fit text",tabIndex:0,onPointerDown:ge=>ra(_,ge),onPointerMove:ge=>Ht(_,ge),onPointerUp:ge=>Oa(_,ge),onPointerCancel:ge=>Oa(_,ge),onDoubleClick:ge=>{ge.preventDefault(),ge.stopPropagation(),Ke(_)},onKeyDown:ge=>Vt(_,ge),"data-testid":`resize-column-${_}`});j.useEffect(()=>{u.current=!0;const _=W=>{if(W.key===`pid-mapping-studio:engineering-workspace:v2:${t}`)try{const ge=Oi(t);l.current=ge,o(ge),g.current=uo(t),Je("")}catch{Je("Saved data changed and could not be read. Reload this page before editing.")}};return window.addEventListener("storage",_),()=>{u.current=!1,window.removeEventListener("storage",_)}},[t]);const pa=async()=>{nt(!0),Zt(!0),Le([]),Se(new Set),xa(""),ua("");try{const[_,W]=await Promise.all([hc("PFD"),hc("P&ID")]);if(!u.current)return;Le([..._,...W].sort((ge,Pe)=>ge.discipline.localeCompare(Pe.discipline)||ge.aliasNumber-Pe.aliasNumber)),Se(new Set)}catch{u.current&&xa("Saved PDF list could not be read from this device. Close and retry.")}finally{u.current&&Zt(!1)}},Gt=async()=>{const _=$e.filter(O=>ot.has(O.id)).map(O=>O.id);if(!_.length||vt)return;const W=$e.filter(O=>ot.has(O.id)),ge=W.slice(0,5).map(O=>`${O.discipline} · ${O.alias}${O.originalName?` (${O.originalName})`:""}`),Pe=W.length>ge.length?` and ${W.length-ge.length} more`:"";if(window.confirm(`Permanently delete ${W.length} selected PDF(s) and their saved text/OCR?

${ge.join(`
`)}${Pe}

EDE records and Legends will remain, but source PDF links for these files will no longer work.`)){It(!0),ua("");try{if(await af(_),!u.current)return;Le(O=>O.filter(re=>!ot.has(re.id))),Se(new Set),ua(`Deleted ${_.length} selected PDF(s) and their text/OCR. EDE records and Legends were kept.`)}catch{u.current&&ua("Selected PDFs could not be deleted. No success was reported.")}finally{u.current&&It(!1)}}},Oe=b.find(_=>_.id===f)??null;j.useEffect(()=>{const _=new URLSearchParams(window.location.search).get("record");if(!_)return;let W=_;try{W=nf(_)}catch{}const ge=b.find(Pe=>Pe.id===W);ge&&ge.id!==f&&v(ge.id)},[b,f]);const fa=j.useMemo(()=>{const _=x.trim().toLowerCase();return Object.fromEntries(fD.map(W=>{const ge={...we};delete ge[W];const Pe=b.filter(O=>(z==="All types"||O.type===z)&&(!_||Object.values(O).join(" ").toLowerCase().includes(_))&&ib(O,ge));return[W,uD(Pe,W)]}))},[b,x,z,we]),sa=j.useMemo(()=>{const _=x.trim().toLowerCase();return b.filter(W=>(z==="All types"||W.type===z)&&(!_||Object.values(W).join(" ").toLowerCase().includes(_))&&ib(W,we))},[b,x,z,we]),Dt=j.useMemo(()=>[...sa].sort((_,W)=>{for(const ge of Z){const Pe=qn(_,ge).localeCompare(qn(W,ge)||"—",void 0,{numeric:!0});if(Pe)return Pe}return qn(_,ne.field).localeCompare(qn(W,ne.field),void 0,{numeric:!0})*ne.direction}),[sa,ne,Z]),mt=Math.max(1,Math.ceil(Dt.length/be)),Ut={fields:at,rows:Dt,groups:Z},Pt=$v(Ut),kt=Dt.slice(ee*be,(ee+1)*be);j.useEffect(()=>{kt.length&&!kt.some(_=>_.id===f)?v(kt[0].id):!kt.length&&f&&v("")},[kt,f]),j.useEffect(()=>J(_=>Math.min(_,mt-1)),[mt]);const Tn=_=>{if(r.error)return!1;try{return g.current=jp(t,_,g.current),l.current=_,o(_),Je(""),!0}catch(W){return Je(W instanceof Error&&W.name!=="QuotaExceededError"?W.message:"Device storage is full or unavailable. This change was not saved. Download a backup and free space."),!1}},ur=_=>Tn(s.map(W=>W.id===m.id?{...W,rows:_}:W)),Ca=(_,W,ge)=>{ur(b.map(Pe=>Pe.id===_?{...Pe,[W]:ge}:Pe))},An=_=>{_.preventDefault();const W=E.trim();if(!W||s.some(Pe=>Pe.name.toLowerCase()===W.toLowerCase())){Je("Enter a new, unique drawing reference.");return}const ge={id:crypto.randomUUID(),name:W,revision:T.trim()||"Rev 0",rows:[]};Tn([...s,ge])&&(y(ge.id),R(""),J(0))},Vr=_=>{if(_.preventDefault(),!m.id)return;const W=rf(L,A,m.name);if(ur([...b,W])){I(""),q(""),Y("All types"),$({field:"itemTag",direction:1}),fe([]);const ge=[...b,W].sort((Pe,O)=>Pe.itemTag.localeCompare(O.itemTag,void 0,{numeric:!0})).findIndex(Pe=>Pe.id===W.id);J(Math.floor(ge/be)),v(W.id)}},Dn=()=>{!Oe||!window.confirm(`Delete record ${Oe.itemTag}? This cannot be undone without a backup.`)||ur(b.filter(_=>_.id!==Oe.id))&&v("")},fn=async(_,W)=>{if(_.size>5*1024*1024){Je("Import a file smaller than 5 MB.");return}try{const ge=m.id,Pe=await _.text();if(!u.current)return;if(W==="csv"){const O=l.current.find(ye=>ye.id===ge);if(!O)throw new Error("The target drawing no longer exists. Choose a drawing and try again.");const re=i2(Pe,O.name);Tn(l.current.map(ye=>ye.id===ge?{...ye,rows:[...ye.rows,...re]}:ye))&&(q(""),Y("All types"),J(0))}else{const O=n2(Pe,t);Tn([...l.current,...O])&&(y(O[0]?.id??m.id),J(0))}}catch(ge){Je(ge instanceof Error?ge.message:"This file could not be imported. No records were changed.")}},Bn=_=>$(W=>({field:_,direction:W.field===_&&W.direction===1?-1:1})),hn=(_,W)=>{const ge=fa[_].map(O=>O.value),Pe=W!==void 0&&ge.every(O=>W.includes(O))&&W.length===ge.length;k(O=>{const re={...O};return W===void 0||Pe?delete re[_]:re[_]=W,re}),J(0)},Nt=_=>fe(W=>W.includes(_)?W:[...W,_]),Ss=_=>{_.preventDefault();const W=_.dataTransfer.getData("text/engineering-field");ir.includes(W)&&Nt(W)},pr=_=>{const W=Math.max(0,Math.min(mt-1,_));J(W);const ge=Dt.slice(W*be,(W+1)*be)[0];ge&&v(ge.id)},Ot=_=>{y(_),q(""),J(0)},Ya=async(_,W=!1)=>{if(ue)return;const ge=W?{fields:ir,rows:s.flatMap(re=>re.rows),groups:[]}:Ut,Pe=W?"all-records":"current-view",O={discipline:t==="pid"?"P&ID":"PFD",drawing:W?"All drawings":m.name,revision:W?void 0:m.revision,filter:W?"All types":z,search:W?"":x.trim(),sort:W?"Drawing order":`${At[ne.field]} ${ne.direction===1?"ascending":"descending"}`};pe(!0),he(""),ve("");try{const re=_==="csv"?cD(ge):await dD(ge,O);ec(`engineering-${t}-${Pe}.${_}`,re,_==="csv"?"text/csv;charset=utf-8":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"),u.current&&he(`Prepared ${_==="csv"?"CSV":"Excel"}: ${ge.rows.length} records · ${W?"all records":"current view"}.`)}catch(re){u.current&&ve(re instanceof Error?re.message:"Export could not be prepared. Your saved records have not changed.")}finally{u.current&&pe(!1)}};return c.jsxs("main",{className:"edm-page","data-mobile-panel":Me,children:[c.jsxs("header",{className:"edm-topbar",children:[c.jsxs(Ea,{href:`/workspace/${t}`,className:"edm-brand","data-testid":"link-edm-workspace",children:[c.jsx("span",{className:"edm-mark",children:"ED"}),c.jsxs("span",{children:["Engineering Data Manager",c.jsx("small",{children:"Mapping Studio / browser-local workspace"})]})]}),c.jsxs("div",{className:"edm-toplinks",children:[c.jsxs("nav",{className:"edm-disciplines","aria-label":"Discipline navigation",children:[c.jsx(Ea,{href:"/workspace/pfd/engineering-data",className:t==="pfd"?"active":"","data-testid":"link-edm-pfd",children:"PFD"}),c.jsx(Ea,{href:"/workspace/pid/engineering-data",className:t==="pid"?"active":"","data-testid":"link-edm-pid",children:"P&ID"})]}),c.jsxs("span",{className:"edm-local",children:[c.jsx(dr,{size:13}),"Saved on this device"]}),c.jsxs(Ea,{href:`/workspace/${t}`,className:"btn subtle","aria-label":"Back to the PFD or P&ID workspace","data-testid":"link-back-workspace",children:[c.jsx(yb,{size:13})," Workspace"]})]})]}),c.jsxs("nav",{className:"edm-mobile-tabs","aria-label":"Engineering data panels",children:[c.jsx("button",{type:"button",className:Me==="catalog"?"active":"","aria-pressed":Me==="catalog",onClick:()=>gt("catalog"),"data-testid":"tab-edm-catalog",children:"Catalog"}),c.jsx("button",{type:"button",className:Me==="records"?"active":"","aria-pressed":Me==="records",onClick:()=>gt("records"),"data-testid":"tab-edm-records",children:"Records"}),c.jsx("button",{type:"button",className:Me==="properties"?"active":"","aria-pressed":Me==="properties",onClick:()=>gt("properties"),"data-testid":"tab-edm-properties",children:"Properties"})]}),c.jsxs("div",{className:"edm-titlebar",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"edm-eyebrow",children:[t==="pfd"?"PROCESS FLOW DIAGRAM":"PIPING & INSTRUMENTATION"," / YOUR RECORDS"]}),c.jsx("h1",{children:"Engineering data"}),c.jsx("p",{children:"Add or import your records. PFD and P&ID stay separate on this device."})]}),c.jsxs("div",{className:"edm-object-select",children:[c.jsx("span",{children:"Object type"}),c.jsx("select",{value:z,onChange:_=>{Y(_.target.value),J(0)},"aria-label":"Object type filter","data-testid":"select-object-type",children:pD.map(_=>c.jsx("option",{children:_},_))}),c.jsx(Ur,{size:14})]})]}),c.jsxs("div",{className:"edm-file-actions",children:[c.jsxs("button",{className:"btn",disabled:!s.length,onClick:()=>ec(`engineering-${t}-backup.json`,a2(t,s),"application/json"),"data-testid":"button-backup-data",children:[c.jsx(ys,{size:14})," Download backup"]}),c.jsxs("label",{className:"btn",children:[c.jsx(bs,{size:14})," Import backup",c.jsx("input",{type:"file",accept:".json,application/json","aria-label":"Import engineering backup",disabled:!!r.error,onChange:_=>{const W=_.currentTarget.files?.[0];_.currentTarget.value="",W&&fn(W,"backup")}})]}),c.jsx("button",{className:"btn",disabled:ue||!s.some(_=>_.rows.length),onClick:()=>{Ya("csv",!0)},"data-testid":"button-report-all",children:"All records · CSV"}),c.jsx("button",{className:"btn",disabled:ue||!s.some(_=>_.rows.length),onClick:()=>{Ya("xlsx",!0)},"data-testid":"button-report-all-excel",children:"All records · Excel"}),c.jsxs("button",{className:"btn danger",type:"button",onClick:()=>{pa()},disabled:vt,"data-testid":"button-manage-saved-pdfs",children:[c.jsx(gs,{size:14}),"Select PDFs to delete"]}),r.error&&c.jsx("button",{className:"btn",onClick:()=>{try{const _=uo(t);_&&ec(`engineering-${t}-raw.json`,_,"application/json")}catch{Je("Device storage cannot be accessed. The saved data has not been changed.")}},children:"Export raw backup"}),r.error&&c.jsx("button",{className:"btn danger",onClick:()=>{if(window.confirm("Delete unreadable engineering data for this discipline? Download a raw backup first. This cannot be undone and does not delete PDFs or the old demo data."))try{window.localStorage.removeItem(`pid-mapping-studio:engineering-workspace:v2:${t}`),window.location.reload()}catch{Je("Device storage cannot be cleared. The saved data has not been changed.")}},children:"Reset unreadable data"}),c.jsx("span",{children:"Local storage only · download backups regularly"})]}),Lt&&c.jsx("div",{className:"edm-pdf-clear-message",role:"status","data-testid":"status-pdf-clear",children:Lt}),et&&c.jsx("div",{className:"edm-pdf-dialog-backdrop",children:c.jsxs("section",{className:"edm-pdf-dialog",role:"dialog","aria-modal":"true","aria-labelledby":"edm-pdf-dialog-title","data-testid":"dialog-manage-saved-pdfs",children:[c.jsxs("header",{children:[c.jsxs("div",{children:[c.jsx("span",{className:"edm-section-kicker",children:"DEVICE-LOCAL SOURCE FILES"}),c.jsx("h2",{id:"edm-pdf-dialog-title",children:"Choose PDFs to delete"}),c.jsx("p",{children:"Tick only files to remove. Unchecked PDFs stay saved."})]}),c.jsx("button",{className:"btn subtle",type:"button",disabled:vt,"aria-label":"Close PDF selection",onClick:()=>nt(!1),children:"Close"})]}),c.jsxs("div",{className:"edm-pdf-dialog-controls",children:[c.jsxs("span",{role:"status",children:[ot.size," selected of ",$e.length]}),c.jsx("button",{className:"btn",type:"button",disabled:na||vt||!$e.length,onClick:()=>Se(new Set($e.map(_=>_.id))),children:"Select all"}),c.jsx("button",{className:"btn",type:"button",disabled:vt||!ot.size,onClick:()=>Se(new Set),children:"Clear selection"})]}),c.jsx("div",{className:"edm-pdf-dialog-list",children:na?c.jsx("p",{role:"status",children:"Loading saved PDFs…"}):nn?c.jsx("p",{role:"alert",children:nn}):$e.length?$e.map(_=>c.jsxs("label",{className:"edm-pdf-dialog-item",children:[c.jsx("input",{type:"checkbox",checked:ot.has(_.id),disabled:vt,onChange:W=>Se(ge=>{const Pe=new Set(ge);return W.target.checked?Pe.add(_.id):Pe.delete(_.id),Pe}),"aria-label":`Select ${_.discipline} ${_.alias} for deletion`,"data-testid":`checkbox-delete-pdf-${_.id}`}),c.jsxs("span",{children:[c.jsxs("strong",{children:[_.discipline," · ",_.alias]}),c.jsxs("small",{children:[_.originalName||"Original filename unavailable"," · ",_.pageCount," page(s) · ",Math.max(.01,_.size/(1024*1024)).toFixed(2)," MB"]})]})]},_.id)):c.jsx("p",{className:"edm-pdf-dialog-empty",children:"No saved PDFs on this device."})}),c.jsx("p",{className:"edm-pdf-dialog-warning",children:"Deleting removes the PDF and its saved text/OCR. EDE records and Legends stay, but links to deleted source PDFs will stop working."}),c.jsxs("footer",{children:[c.jsx("button",{className:"btn subtle",type:"button",disabled:vt,onClick:()=>nt(!1),children:"Cancel"}),c.jsxs("button",{className:"btn danger",type:"button",disabled:vt||na||!ot.size,onClick:()=>{Gt()},"data-testid":"button-delete-selected-pdfs",children:[c.jsx(gs,{size:14}),vt?"Deleting…":`Delete selected (${ot.size})`]})]})]})}),c.jsxs("div",{className:"edm-workspace",children:[c.jsxs("aside",{className:"edm-catalog",children:[c.jsxs("div",{className:"edm-panel-head",children:[c.jsxs("span",{children:[c.jsx(Yp,{size:15})," Catalog"]}),c.jsx("span",{className:"edm-counter",children:s.length})]}),c.jsxs("div",{className:"edm-catalog-search",children:[c.jsx(Ri,{size:13}),c.jsx("input",{"aria-label":"Filter drawings",placeholder:"Filter drawings…",value:C,onChange:_=>P(_.target.value),"data-testid":"input-catalog-filter"})]}),c.jsxs("div",{className:"edm-catalog-label",children:["DRAWINGS · ",t.toUpperCase()]}),c.jsxs("div",{className:"edm-drawing-list",children:[s.filter(_=>_.name.toLowerCase().includes(C.toLowerCase())).map(_=>c.jsxs("button",{className:`edm-drawing-item ${m.id===_.id?"selected":""}`,onClick:()=>Ot(_.id),"data-testid":`button-drawing-${_.id}`,children:[c.jsx(cr,{size:15}),c.jsxs("span",{children:[c.jsx("strong",{children:_.name}),c.jsxs("small",{children:[_.revision," · ",_.rows.length," records"]})]})]},_.id)),!s.some(_=>_.name.toLowerCase().includes(C.toLowerCase()))&&c.jsx("div",{className:"edm-empty",children:"No drawings match."})]}),c.jsxs("form",{className:"edm-create-drawing",onSubmit:An,children:[c.jsxs("label",{children:["Drawing reference",c.jsx("input",{value:E,onChange:_=>R(_.target.value),maxLength:160,required:!0,placeholder:"e.g. PID-001","aria-label":"New drawing reference","data-testid":"input-new-drawing"})]}),c.jsxs("label",{children:["Revision",c.jsx("input",{value:T,onChange:_=>S(_.target.value),maxLength:80,"aria-label":"New drawing revision"})]}),c.jsxs("button",{className:"btn primary",disabled:!!r.error,"data-testid":"button-add-drawing",children:[c.jsx(Ci,{size:14})," Add drawing"]})]}),m.id&&c.jsxs("button",{className:"btn danger edm-delete-drawing",disabled:!!r.error,onClick:()=>{if(!window.confirm(`Delete drawing ${m.name} and its ${b.length} records? Download a backup first. This does not delete source PDFs.`))return;const _=s.filter(W=>W.id!==m.id);Tn(_)&&(y(_[0]?.id??""),v(""),J(0))},"data-testid":"button-delete-drawing",children:[c.jsx(gs,{size:14})," Delete drawing"]}),c.jsxs("div",{className:"edm-catalog-foot",children:["No invented sample records.",c.jsx("br",{}),"Source PDFs stay in your workspace."]})]}),c.jsxs("section",{className:"edm-main",children:[c.jsxs("section",{className:"edm-preview panel edm-source-summary",children:[c.jsxs("header",{children:[c.jsxs("div",{children:[c.jsx("span",{className:"edm-section-kicker",children:"ACTIVE DRAWING RECORD"}),c.jsx("strong",{"data-testid":"text-active-drawing",children:m.name})]}),c.jsx("span",{className:"edm-revision",children:m.revision})]}),c.jsx("p",{children:m.sourcePdfId?`${m.sourceAlias??"PDF"} tag candidates and clearly labelled values are stored here. Every extracted record needs review. Blank fields mean the PDF text/OCR did not provide a clear value.`:"Add records manually or import them from CSV. New PDF tag candidates appear here with a source page and a review status."}),c.jsxs(Ea,{href:m.sourcePdfId?`/workspace/${t}?pdf=${encodeURIComponent(m.sourcePdfId)}&page=${encodeURIComponent(m.rows.find(_=>_.sourcePdfId)?.sourcePage||"1")}#pdf-workflow-title`:`/workspace/${t}`,className:"btn subtle",children:[c.jsx(cr,{size:14})," ",m.sourcePdfId?"Open source PDF page":"View original PDFs"]}),c.jsxs("div",{className:"edm-autocad-status",role:"note",children:[c.jsx("strong",{children:"AutoCAD 2020: not connected."})," EDE extraction does not create a DWG."]})]}),c.jsxs("section",{className:"edm-editor panel",children:[c.jsxs("div",{className:"edm-editor-title",children:[c.jsxs("div",{children:[c.jsx("span",{className:"edm-section-kicker",children:"DATA WORKSPACE"}),c.jsx("h2",{children:"Engineering Data Editor"})]}),c.jsx("div",{className:"edm-type-chip",children:z})]}),c.jsxs("form",{className:"edm-add-record",onSubmit:Vr,children:[c.jsxs("label",{children:["Object type",c.jsx("select",{value:L,onChange:_=>N(_.target.value),"aria-label":"New record type",children:ki.map(_=>c.jsx("option",{children:_},_))})]}),c.jsxs("label",{children:["Item tag",c.jsx("input",{value:A,onChange:_=>I(_.target.value),maxLength:160,required:!0,placeholder:"e.g. P-101","aria-label":"New item tag","data-testid":"input-new-tag"})]}),c.jsxs("button",{className:"btn primary",disabled:!m.id||!!r.error,"data-testid":"button-add-record",children:[c.jsx(Ci,{size:14})," Add record"]})]}),c.jsxs("div",{className:"edm-report-actions",children:[c.jsxs("button",{className:"btn",disabled:ue||!Dt.length,onClick:()=>{Ya("csv")},"data-testid":"button-export-report",children:[c.jsx(ys,{size:14})," Current view · CSV"]}),c.jsxs("button",{className:"btn",disabled:ue||!Dt.length,onClick:()=>{Ya("xlsx")},"data-testid":"button-export-excel",children:[c.jsx(ys,{size:14})," Current view · Excel"]}),c.jsxs("label",{className:"btn",children:[c.jsx(bs,{size:14})," Import CSV",c.jsx("input",{type:"file",accept:".csv,text/csv","aria-label":"Import engineering CSV",disabled:!m.id||!!r.error,onChange:_=>{const W=_.currentTarget.files?.[0];_.currentTarget.value="",W&&fn(W,"csv")}})]}),c.jsx("button",{className:"btn subtle",onClick:()=>ec("engineering-import-template.csv",o2([]),"text/csv;charset=utf-8"),"data-testid":"button-csv-template",children:"CSV template"}),c.jsxs("button",{className:"btn danger",disabled:!Oe||!!r.error,onClick:Dn,"data-testid":"button-delete-record",children:[c.jsx(gs,{size:14})," Delete selected"]})]}),c.jsxs("div",{className:"edm-export-note","aria-live":"polite",children:[c.jsx("span",{children:"Current view: shown columns, filters, sorting and all matching rows across pages. Excel also includes group summaries. CSV has no visual formatting."}),ue&&c.jsx("strong",{role:"status",children:"Preparing export…"}),H&&c.jsx("strong",{role:"status",children:H}),Ne&&c.jsx("strong",{role:"alert",children:Ne})]}),c.jsx(lD,{order:ae,hidden:G,onChange:(_,W)=>{U(_),ie(W)}}),c.jsxs("div",{className:"edm-placement-legend","aria-label":"CAD placement status legend",children:[c.jsxs("span",{children:[c.jsx("i",{className:"available","aria-hidden":"true",children:"●"})," Available / not placed"]}),c.jsxs("span",{children:[c.jsx("i",{className:"current","aria-hidden":"true",children:"●"})," On this drawing"]}),c.jsxs("span",{children:[c.jsx("i",{className:"another","aria-hidden":"true",children:"●"})," On another drawing"]}),c.jsx("small",{children:"Based on the saved reference only; CAD is not connected for live verification."})]}),c.jsxs("div",{className:"edm-grid-toolbar",children:[c.jsxs("label",{className:"edm-global-search",children:[c.jsx(Ri,{size:14}),c.jsx("input",{placeholder:"Search all fields…","aria-label":"Search engineering data",value:x,onChange:_=>{q(_.target.value),J(0)},"data-testid":"input-engineering-search"})]}),c.jsxs("span",{className:"edm-result-total","data-testid":"text-result-count",children:[sa.length," records"]}),c.jsxs("button",{className:"edm-toolbar-button",onClick:()=>{q(""),Y("All types"),k({}),J(0)},"data-testid":"button-clear-filters",children:[c.jsx(op,{size:14})," Clear filters"]})]}),c.jsxs("div",{className:"edm-groups",onDragOver:_=>_.preventDefault(),onDrop:Ss,"data-testid":"drop-column-group",children:[c.jsx("span",{children:"GROUP BY"}),Z.length?Z.map(_=>c.jsxs("button",{onClick:()=>fe(W=>W.filter(ge=>ge!==_)),title:"Remove group",children:[At[_]," ",c.jsx("b",{children:"×"})]},_)):c.jsx("em",{children:"Drag a column header here to group records"})]}),c.jsxs("label",{className:"edm-group-select",children:["Add group",c.jsxs("select",{value:"","aria-label":"Add group",onChange:_=>{_.target.value&&(Nt(_.target.value),J(0))},children:[c.jsx("option",{value:"",children:"Choose a column…"}),ir.filter(_=>!Z.includes(_)).map(_=>c.jsx("option",{value:_,children:At[_]},_))]})]}),c.jsx("p",{className:"edm-table-sizing-help",children:"Drag a column edge to resize it. Double-click an edge to fit the text."}),Pt.map(_=>c.jsxs("div",{className:"edm-group-summary",children:[c.jsx("strong",{children:_.label}),_.values.map(({value:W,count:ge})=>c.jsxs("span",{children:[W,c.jsx("i",{children:ge})]},W))]},_.field)),c.jsx("div",{className:"edm-table-wrap",children:c.jsxs("table",{ref:Re,className:"edm-table",style:{width:B,minWidth:B},children:[c.jsx("colgroup",{children:_t.map(_=>c.jsx("col",{style:{width:bt(_)}},_))}),c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsxs("th",{className:"edm-rownum",children:[c.jsx("div",{className:"edm-column-heading",children:c.jsx("span",{className:"edm-column-heading-label",children:"#"})}),za("rowNumber","row number")]}),c.jsxs("th",{children:[c.jsxs("div",{className:"edm-column-heading",children:[c.jsx("span",{className:"edm-column-heading-label",children:"Object type"}),c.jsx(ob,{label:"Object type",options:fa.type,selectedValues:we.type,onApply:_=>hn("type",_)})]}),za("type","Object type")]}),at.map(_=>c.jsxs("th",{draggable:!0,onDragStart:W=>W.dataTransfer.setData("text/engineering-field",_),children:[c.jsxs("div",{className:"edm-column-heading",children:[c.jsxs("button",{className:"edm-column-sort",title:oo[_],onClick:()=>Bn(_),"data-testid":`button-sort-${_}`,children:[At[_],c.jsx("span",{children:ne.field===_?ne.direction===1?"↑":"↓":"↕"})]}),c.jsx(ob,{label:At[_],options:fa[_],selectedValues:we[_],onApply:W=>hn(_,W)})]}),za(_,At[_])]},_))]})}),c.jsxs("tbody",{children:[kt.map((_,W)=>{const ge=f===_.id,Pe=t2(_,m),O=Pe==="current"?"On this drawing":Pe==="another"?"On another drawing":"Available / not placed";return c.jsxs("tr",{className:ge?"selected":"","data-stable-id":_.id,"data-placement-status":Pe,onClick:()=>v(_.id),"data-testid":`row-engineering-${_.id}`,children:[c.jsx("td",{className:"edm-rownum",children:ee*be+W+1}),c.jsx("td",{children:c.jsx("span",{className:`edm-type-badge ${_.type.toLowerCase().replace(/\s+/g,"-")}`,children:_.type})}),at.map(re=>{const ye=qn(_,re);return re==="notes"?c.jsx("td",{className:"edm-notes-cell",children:ge?c.jsx("textarea",{"aria-label":`Notes for ${_.itemTag}`,rows:2,maxLength:2e3,value:ye,onClick:xe=>xe.stopPropagation(),onChange:xe=>Ca(_.id,re,xe.target.value),"data-testid":`input-cell-${_.id}-${re}`}):c.jsx("span",{title:ye,children:ye||"—"})},re):re==="itemTag"?c.jsxs("td",{className:"mono edm-item-tag-cell",children:[c.jsxs("span",{className:`edm-placement-indicator ${Pe}`,"aria-label":`Placement: ${O}`,title:`Placement: ${O}`,children:[c.jsx("i",{"aria-hidden":"true",children:"●"}),c.jsx("span",{children:O})]}),ge?c.jsx("input",{className:"edm-item-tag-editor","aria-label":`${At[re]} for ${_.itemTag}`,value:ye,onClick:xe=>xe.stopPropagation(),onChange:xe=>Ca(_.id,re,xe.target.value),"data-testid":`input-cell-${_.id}-${re}`}):c.jsx("span",{className:`edm-tag-value ${Pe}`,"data-testid":`text-item-tag-${_.id}`,children:ye})]},re):c.jsx("td",{className:re==="stableId"?"mono":"",children:re==="stableId"?c.jsx("span",{className:"edm-stable-id-value",title:ye,"aria-label":`Stable ID ${ye}`,children:ye}):ge&&(re==="reviewStatus"||re==="groupStatus")?c.jsx("select",{"aria-label":`${At[re]} for ${_.itemTag}`,value:ye,onClick:xe=>xe.stopPropagation(),onChange:xe=>Ca(_.id,re,xe.target.value),"data-testid":`input-cell-${_.id}-${re}`,children:(re==="reviewStatus"?["Needs review","Reviewed","Manual"]:["","Start","Continue","Branch","Merge","End-of-Group"]).map(xe=>c.jsx("option",{value:xe,children:xe||"Not set"},xe))}):ge?c.jsx("input",{"aria-label":`${At[re]} for ${_.itemTag}`,value:ye,onClick:xe=>xe.stopPropagation(),onChange:xe=>Ca(_.id,re,xe.target.value),"data-testid":`input-cell-${_.id}-${re}`}):c.jsx("span",{title:ye,children:ye||"—"})},re)})]},_.id)}),!kt.length&&c.jsx("tr",{children:c.jsx("td",{colSpan:at.length+2,children:c.jsx("div",{className:"edm-empty",children:"No records match these filters."})})})]})]})}),c.jsxs("footer",{className:"edm-pagination",children:[c.jsxs("span",{children:["Showing ",c.jsxs("strong",{children:[Dt.length?ee*be+1:0,"–",Math.min((ee+1)*be,Dt.length)]})," of ",c.jsx("strong",{children:Dt.length})]}),c.jsxs("label",{children:["Rows ",c.jsx("select",{value:be,onChange:_=>{de(Number(_.target.value)),J(0)},"aria-label":"Rows per page","data-testid":"select-page-size",children:[8,12,24,36].map(_=>c.jsx("option",{value:_,children:_},_))})," per page"]}),c.jsxs("div",{className:"edm-page-controls",children:[c.jsx("button",{disabled:ee===0,onClick:()=>pr(ee-1),"aria-label":"Previous page","data-testid":"button-page-previous",children:c.jsx(bb,{size:15})}),c.jsxs("span",{children:["Page ",ee+1," of ",mt]}),c.jsx("button",{disabled:ee>=mt-1,onClick:()=>pr(ee+1),"aria-label":"Next page","data-testid":"button-page-next",children:c.jsx(zp,{size:15})})]})]})]})]}),c.jsxs("aside",{className:"edm-properties panel",children:[c.jsxs("div",{className:"edm-panel-head",children:[c.jsx("span",{children:"Properties"}),c.jsx("span",{className:"edm-counter",children:Oe?"EDIT":""})]}),c.jsxs("details",{className:"edm-field-guide",children:[c.jsx("summary",{children:"What do these fields mean?"}),c.jsx("dl",{children:ir.map(_=>c.jsxs("div",{children:[c.jsx("dt",{children:At[_]}),c.jsx("dd",{children:oo[_]})]},_))})]}),Oe&&c.jsxs("label",{className:"edm-record-type",children:["Object type",c.jsx("select",{value:Oe.type,"aria-label":"Selected record type",disabled:!!r.error,onChange:_=>ur(b.map(W=>W.id===Oe.id?{...W,type:_.target.value}:W)),children:ki.map(_=>c.jsx("option",{children:_},_))})]}),Oe?c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"edm-property-summary",children:[c.jsx("span",{className:"edm-property-icon",children:mD(Oe.type)}),c.jsxs("div",{children:[c.jsx("strong",{"data-testid":"text-selected-tag",children:Oe.itemTag}),c.jsxs("small",{children:[Oe.type," · ",m.revision]})]})]}),(Oe.sourcePdfId??m.sourcePdfId)&&c.jsxs(Ea,{className:"btn subtle edm-source-locate",href:`/workspace/${t}?pdf=${encodeURIComponent(Oe.sourcePdfId??m.sourcePdfId??"")}&page=${encodeURIComponent(String(Oe.sourceLocations?.[0]?.pageNumber??Oe.sourcePage??"1"))}&record=${encodeURIComponent(Oe.id)}#pdf-workflow-title`,"data-testid":"link-selected-source-location",children:[c.jsx(cr,{size:13})," Locate on source PDF",c.jsx("small",{children:Oe.sourceLocations?.length?`${Oe.sourceLocations.length} OCR location(s) · review required`:`Page ${Oe.sourcePage||"1"} · no exact position saved`})]}),c.jsxs("div",{className:"edm-stable-id-panel",children:[c.jsx("span",{children:"STABLE ID"}),c.jsx("code",{"data-testid":"text-stable-id",children:Oe.id}),c.jsx("small",{children:"Permanent record identity. It does not change with the tag or drawing."})]}),c.jsxs("div",{className:"edm-property-scroll",children:[c.jsx("div",{className:"edm-property-group",children:"IDENTIFICATION"}),["itemTag","tagPrefix","tagSequence","tagSuffix","equipmentClass","equipmentType","equipmentName","drawingRef"].map(_=>c.jsxs("label",{className:"edm-property-field",children:[c.jsx("span",{title:oo[_],children:At[_]}),c.jsx("input",{value:Oe[_],onChange:W=>Ca(Oe.id,_,W.target.value),"data-testid":`property-${_}`})]},_)),c.jsx("div",{className:"edm-property-group",children:"CAD PLACEMENT"}),c.jsxs("label",{className:"edm-property-field",children:[c.jsx("span",{title:oo.placementDrawingRef,children:At.placementDrawingRef}),c.jsx("input",{list:"edm-placement-drawings",value:Oe.placementDrawingRef,onChange:_=>Ca(Oe.id,"placementDrawingRef",_.target.value),"data-testid":"property-placementDrawingRef",placeholder:"Blank = available / not placed"}),c.jsx("small",{children:"Reference only. This browser is not connected to CAD geometry."})]}),c.jsx("datalist",{id:"edm-placement-drawings",children:s.map(_=>c.jsx("option",{value:_.name},_.id))}),c.jsx("div",{className:"edm-property-group",children:Oe.type==="Pipe Run"?"PIPE RUN & PROCESS":"PROCESS & CONNECTION"}),(Oe.type==="Pipe Run"?["nominalDiameter","plantGroup","fluidService","pipingMaterial","lineSpec","flow","flowDirection","heatTracing","insulation","fromTag","toTag","groupStatus","opcDrawing","connection","description"]:["nominalDiameter","pipingMaterial","lineSpec","flow","heatTracing","insulation","opcDrawing","connection","description"]).map(_=>{const W=_;return c.jsxs("label",{className:"edm-property-field",children:[c.jsx("span",{title:oo[W],children:At[W]}),W==="groupStatus"?c.jsx("select",{value:Oe.groupStatus,onChange:ge=>Ca(Oe.id,"groupStatus",ge.target.value),"aria-label":"Pipe run group status",children:["","Start","Continue","Branch","Merge","End-of-Group"].map(ge=>c.jsx("option",{value:ge,children:ge||"Not set"},ge))}):c.jsx("input",{value:Oe[W],onChange:ge=>Ca(Oe.id,W,ge.target.value),"data-testid":`property-${W}`})]},W)}),c.jsx("div",{className:"edm-property-group",children:"NOTES"}),c.jsxs("label",{className:"edm-property-field",children:[c.jsx("span",{title:oo.notes,children:At.notes}),c.jsx("textarea",{rows:5,maxLength:2e3,value:Oe.notes,onChange:_=>Ca(Oe.id,"notes",_.target.value),"data-testid":"property-notes"})]})]}),c.jsxs("div",{className:"edm-save-state",role:"status","data-testid":"status-local-save",children:[c.jsx("span",{})," Edits save automatically in this browser"]})]}):c.jsx("div",{className:"edm-empty",children:"Select a graphic or table row to inspect properties."})]})]}),c.jsxs("footer",{className:"edm-footnote",children:[c.jsx("span",{children:"© 2026 gaurav.cbiindia · DEVICE-LOCAL DATA"}),c.jsxs("span",{children:[b.length," records · ",m.name," · ",t.toUpperCase(),"-isolated browser storage"]})]}),De&&c.jsx("div",{className:"edm-storage-error",role:"alert","data-testid":"status-storage-error",children:De})]})}function yD({assetId:t,candidateId:r,blockName:s,entityType:o,description:l,disabled:u,onDescriptionChange:g}){const[p,y]=j.useState(null),[m,b]=j.useState("");j.useEffect(()=>{let v=!0;return y(null),b(""),lv(t).then(E=>{v&&y(E)},E=>{v&&b(E instanceof Error?E.message:"Preview could not be read.")}),()=>{v=!1}},[t]);const f=o==="directionArrow"?[]:(p?.nearbyLabels??[]).filter(v=>!ef(v));return c.jsxs("section",{className:"cad-block-review-visual","aria-label":`Identify block ${s}`,"data-testid":`preview-block-${r}`,children:[c.jsxs("div",{className:"cad-block-review-image",children:[p?.previewSvg?c.jsx("img",{src:`data:image/svg+xml;charset=utf-8,${encodeURIComponent(p.previewSvg)}`,alt:`DXF geometry preview of block ${s}`,"data-testid":`img-block-${r}`}):c.jsxs("div",{className:"cad-block-preview-empty",role:"status",children:[c.jsx("strong",{children:m?"Preview could not load":p?"Overview DXF needed":"Loading local preview…"}),c.jsx("span",{children:m||(p?"Run PIDEXPORTOVERVIEW on the original SOURCE drawing. Add its *_OVERVIEW.dxf to the existing extraction ZIP and import again. Do not repeat the full block extraction.":"")})]}),c.jsx("small",{children:"Visual aid only—not a fidelity check. Fonts, hatches, masks and some CAD entities may be simplified or absent."})]}),c.jsxs("div",{className:"cad-block-review-labels",children:[c.jsx("strong",{children:o==="directionArrow"?"Direction Arrow":"Nearby legend text"}),c.jsx("small",{children:o==="directionArrow"?"Kept as its own P&ID entity; no equipment, instrument, or component name is inferred from nearby text.":"Suggested by position, not confirmed identity. Multiple parts may share one assembly description."}),f.length?c.jsx("div",{className:"cad-block-label-choices",children:f.map((v,E)=>c.jsx("button",{type:"button",className:"btn subtle",disabled:u,onClick:()=>g(v),"data-testid":`button-use-label-${r}-${E}`,children:v},`${v}-${E}`))}):c.jsx("p",{"data-testid":`status-no-label-${r}`,children:o==="directionArrow"?p?.sourcePlacements?.length?`Source insert context retained: ${p.sourcePlacements.map(v=>`${v.layer}, ${v.rotationDegrees}° (${v.count})`).join("; ")}.`:"Source rotation and layer context will be used if an overview DXF is available.":p?.labelMatchAmbiguous?"Ambiguous: this block is used beside different legend labels. No item name is suggested; verify it from the source.":p?.labelMatchSkipped?"Skipped: this insert is on layer 0 or a primary process-pipe layer, so its nearby label is not used as an item mapping.":p?.previewSvg?"No nearby label found. Verify the source drawing and enter the description below.":"Label suggestions appear after an overview DXF is imported."}),c.jsxs("label",{children:[c.jsx("span",{children:"Confirmed item description"}),c.jsx("input",{value:l,onChange:v=>g(v.target.value),placeholder:"Verify the source, then enter the real item name",disabled:u,"data-testid":`input-item-description-${r}`})]}),c.jsx("small",{children:"Saved only when you approve this record. A label does not automatically choose a category or CAD layer."})]})]})}const Bv={titleBlock:"Title block",layer:"Layer",textStyle:"Text style",linetype:"Linetype",dimensionStyle:"Dimension style",symbol:"Symbol",directionArrow:"Direction Arrow",legend:"Legend"};function vi(t){return Bv[t]??"CAD standard"}function bD(t,r){if(t.proposedScope==="project"&&t.projectId){const s=[...new Set(r.filter(o=>o.proposedScope==="project"&&o.projectId).map(o=>o.projectId))].sort();return`Project ${String(s.indexOf(t.projectId)+1).padStart(2,"0")}`}if(t.proposedScope==="company"){const s=[...new Set(r.filter(o=>o.proposedScope==="company").map(o=>o.sourceGroup))].sort();return`Legends Library source ${String(s.indexOf(t.sourceGroup)+1).padStart(2,"0")}`}return"Unclassified source"}function db(t,r){return`Project ${String(r.indexOf(t)+1).padStart(2,"0")}`}function On(t,r){return t.find(s=>s.label===r)?.value.trim()??""}function ub({value:t,disabled:r,onChange:s}){let o=null,l="";try{o=vs(t)}catch(T){l=T instanceof Error?T.message:"Enter a valid X,Y outline."}const u=o?.map(([T])=>T)??[],g=o?.map(([,T])=>T)??[],p=Math.min(...u),y=Math.max(...u),m=Math.min(...g),b=Math.max(...g),f=y-p||1,v=b-m||1,E=9,R=o?.map(([T,S])=>`${E+(T-p)/f*(160-E*2)},${90-E-(S-m)/v*(90-E*2)}`).join(" ");return c.jsxs("label",{className:"candidate-fallback-category valve-mask-editor",children:[c.jsxs("span",{children:["Valve-body Wipeout outline ",c.jsx("small",{children:"Reviewed block-local X,Y points; do not include pipe tails. Separate points with semicolons."})]}),c.jsx("textarea",{value:t,onChange:T=>s(T.target.value),placeholder:"x,y; x,y; x,y; …","aria-label":"Valve-body Wipeout outline points",rows:3,disabled:r}),c.jsx("small",{className:"candidate-layer-help",children:"Enter vertices in order using the valve block’s local drawing units. The small preview shows only the mask contour, not the source CAD block."}),o&&R?c.jsx("svg",{className:"valve-mask-preview",viewBox:"0 0 160 90",role:"img","aria-label":"Preview of the saved valve mask outline",children:c.jsx("polygon",{points:R})}):c.jsx("small",{className:"candidate-layer-help",children:l}),c.jsx("small",{className:"candidate-layer-help",children:"The runner masks only inside this polygon, leaves the underlying Pipe Run continuous, and draws the valve block on top."})]})}function Fr(t,r){const s=On(t.item.fields,"Source discipline");if(s!=="PFD"&&s!=="P&ID"&&s!=="Shared")return[];const g=[...(t.proposedScope==="company"?"company":"project")==="project"&&t.projectId?r.projects[t.projectId]?.items??[]:[],...r.companyItems].filter(p=>{if(p.category!=="layer"||p.sourceKind!=="extracted-dwg"||p.reviewStatus!=="reviewed")return!1;const y=On(p.fields,"Source discipline");return s==="Shared"?y==="Shared":y==="Shared"||y===s}).map(p=>On(p.fields,"CAD name")).filter(p=>p&&p.toUpperCase()!=="0");return[...new Set(g)].sort((p,y)=>p.localeCompare(y))}function vD({library:t,reviewCandidates:r,onApproveCompany:s,onApproveProject:o,onDismiss:l,onUpdateReviewedItem:u,onSetCompanyDefault:g,onSetProjectDefault:p,storageNotice:y="",readOnly:m=!1,reviewOnly:b=!1,backHref:f="/"}){const[v,E]=j.useState("company"),[R,T]=j.useState(""),[S,A]=j.useState("all"),[I,L]=j.useState(""),[N,x]=j.useState(0),[q,C]=j.useState(""),[P,z]=j.useState({}),[Y,ee]=j.useState({}),[J,be]=j.useState({}),[de,ne]=j.useState({}),[$,Z]=j.useState({}),[fe,we]=j.useState({}),k=20,ae=j.useMemo(()=>Object.keys(t.projects).sort(),[t.projects]),U=ae.includes(I)?I:ae[0]??"",G=r.filter(H=>H.status==="needs-review"),ie=r.filter(H=>H.status==="approved").length,me=r.filter(H=>H.status==="dismissed").length,Ee=H=>fe[H.id]??H.item.category,Be=(H,he)=>{const Ne=Ee(H),ve=H.item.sourceKind==="extracted-dwg"&&!!H.item.fields.find(Se=>Se.label==="Block asset ID")?.value.trim(),De=(P[H.id]??H.item.fields.find(Se=>Se.label==="Fallback category")?.value??"").trim(),Je=Y[H.id]??H.item.fields.find(Se=>Se.label==="Target CAD layer")?.value??"";if(Ne==="symbol"&&ve&&!De){C("Enter the real equipment category (such as pump or valve) before approving an extracted block.");return}if(Ne==="symbol"&&ve&&!Fr(H,t).includes(Je)){C(Fr(H,t).length?"Choose an approved non-zero CAD layer for this block before approving it.":"Approve a matching Equipment, Instrument, or other placement layer first. Layer 0 cannot be used for block placement.");return}const $e=J[H.id]??H.item.fields.find(Se=>Se.label==="Wipeout mask boundary")?.value??"";if(Ne==="symbol"&&De.toLowerCase()==="valve")try{vs($e)}catch(Se){C(Se instanceof Error?Se.message:"Enter and review a valve-body Wipeout outline before approval.");return}C("");const Le=ve?Ne==="directionArrow"?[{label:"Entity type",value:"Direction Arrow"},{label:"Item description",value:$[H.id]||"Direction Arrow"}]:[{label:"Fallback category",value:De},{label:"Target CAD layer",value:Je},{label:"Item description",value:$[H.id]??On(H.item.fields,"Item description")},...De.toLowerCase()==="valve"?[{label:"Wipeout mask boundary",value:$e}]:[]]:void 0;(he==="company"?s:o)(H.id,Le,ve?Ne:void 0)&&C(he==="company"?"Approved and added to the Legends Library.":"Approved and added to the project library.")},Re=H=>{l(H)&&C("Record dismissed from the review queue.")},xt=(H,he)=>{const Ne=de[H]??he.find(ve=>ve.label==="Wipeout mask boundary")?.value??"";try{vs(Ne)}catch(ve){C(ve instanceof Error?ve.message:"Enter a valid valve-body mask outline.");return}u(H,[{label:"Wipeout mask boundary",value:Ne}])&&C("Reviewed valve-body mask saved to the Legends Library.")},Me=j.useMemo(()=>{const H=R.trim().toLowerCase();return G.filter(he=>{const Ne=Ee(he),ve=S==="all"||Ne===S,De=he.item.fields.some(Je=>`${Je.label} ${Je.value}`.toLowerCase().includes(H));return ve&&(!H||De||vi(Ne).toLowerCase().includes(H))})},[G,R,S,fe]),gt=Math.max(1,Math.ceil(Me.length/k)),at=Math.min(N,gt-1),_t=Me.slice(at*k,(at+1)*k);j.useEffect(()=>x(0),[R,S]);const B=(v==="company"?t.companyItems:t.projects[U]?.items??[]).filter(H=>{const he=R.trim().toLowerCase(),Ne=S==="all"||H.category===S,ve=H.fields.some(De=>`${De.label} ${De.value}`.toLowerCase().includes(he));return Ne&&(!he||ve||vi(H.category).toLowerCase().includes(he))}),ue=(H,he)=>{if(!ms.includes(he))return;const Ne=he,ve=t.companyItems.some(De=>De.category==="titleBlock"&&De.reviewStatus==="reviewed"&&(De.sheetSize===Ne||De.fields.some(Je=>Je.label==="Sheet size"&&Je.value===Ne)));if(Ne!==t.companyDefaults[H]&&!ve){C(`Approve a company title-block mapping for ${Ne} before changing this default.`);return}C(""),g(H,Ne)},pe=(H,he,Ne)=>{if(!ms.includes(Ne))return;const ve=Ne;if(![...t.projects[H]?.items??[],...t.companyItems].some($e=>$e.category==="titleBlock"&&$e.reviewStatus==="reviewed"&&($e.sheetSize===ve||$e.fields.some(Le=>Le.label==="Sheet size"&&Le.value===ve)))){C(`Approve a title-block mapping for ${ve} before saving this project default.`);return}C(""),p(H,he,ve)};return c.jsxs("main",{className:`standards-page${b?" standards-review-only":""}`,children:[c.jsxs("header",{className:"standards-topbar",children:[c.jsxs(Ea,{href:b?f:"/",className:"standards-brand","data-testid":"link-standards-home",children:[c.jsx("span",{className:"standards-mark",children:"PM"}),c.jsxs("span",{children:["Mapping Studio",c.jsx("small",{children:b?"Legends Library / review":"Drafting standards / browser-local"})]})]}),c.jsxs("div",{className:"standards-top-meta",children:[c.jsxs("span",{className:"standards-local",children:[c.jsx("i",{}),m?"Read only · storage issue":"Browser-local"]}),c.jsx("span",{className:"standards-version",children:"LIBRARY · 1.0"})]})]}),c.jsxs("div",{className:"standards-content",children:[c.jsxs("section",{className:"standards-intro",children:[c.jsxs("div",{children:[b&&c.jsxs(Ea,{className:"standards-return",href:f,children:["← Back to ",f.endsWith("/pfd")?"PFD":"P&ID"," workspace"]}),c.jsxs("div",{className:"standards-eyebrow",children:[b?"Legends Library":"Standards library"," ",c.jsx("span",{children:"/"})," human review"]}),c.jsx("h1",{children:b?"Review extracted standards":"Drafting standards"}),c.jsx("p",{children:b?"Check extracted blocks, layers, text styles, and line types. Nothing becomes part of the Legends Library until you approve it.":"Inspect source-derived CAD values before they become defaults. Project choices stay separate from the Legends Library."})]}),c.jsxs("div",{className:"standards-local-seal",children:[c.jsx(dr,{size:15}),c.jsxs("span",{children:["LOCAL ONLY",c.jsx("small",{children:"Nothing is uploaded or shared"})]})]})]}),c.jsxs("div",{className:"standards-trust-note",children:[c.jsx(sp,{size:16}),c.jsxs("span",{children:[c.jsx("strong",{children:"Review before use."})," ",b?"Each extracted record remains pending until you approve it to the Legends Library or dismiss it. Source filenames are hidden.":"Source-derived values remain unapproved until you choose a scope. Company/client identifiers and source file names are hidden here."]}),c.jsxs("span",{className:"standards-schema",children:["SCHEMA ",t.schemaVersion]})]}),y&&c.jsx("div",{className:"standards-storage-banner",role:"alert",children:y}),c.jsxs("section",{className:"standards-metrics","aria-label":"Review summary",children:[c.jsxs("div",{className:"standards-metric metric-pending",children:[c.jsx("span",{className:"metric-icon",children:c.jsx(Br,{size:16})}),c.jsxs("span",{children:[c.jsx("small",{children:"Awaiting review"}),c.jsx("strong",{children:G.length.toString().padStart(2,"0")})]}),c.jsx("span",{className:"metric-note",children:"SOURCE MAPPINGS"})]}),c.jsxs("div",{className:"standards-metric",children:[c.jsx("span",{className:"metric-icon",children:c.jsx(zm,{size:16})}),c.jsxs("span",{children:[c.jsx("small",{children:"Approved from queue"}),c.jsx("strong",{children:ie.toString().padStart(2,"0")})]}),c.jsx("span",{className:"metric-note",children:"HUMAN CONFIRMED"})]}),c.jsxs("div",{className:"standards-metric",children:[c.jsx("span",{className:"metric-icon",children:c.jsx(Bp,{size:16})}),c.jsxs("span",{children:[c.jsx("small",{children:"Dismissed"}),c.jsx("strong",{children:me.toString().padStart(2,"0")})]}),c.jsx("span",{className:"metric-note",children:"NOT IN LIBRARY"})]})]}),c.jsxs("div",{className:"standards-layout",children:[c.jsxs("section",{className:"standards-review panel",children:[c.jsxs("div",{className:"standards-panel-head",children:[c.jsxs("div",{children:[c.jsx("span",{className:"standards-kicker",children:"INBOX / SOURCE-DERIVED"}),c.jsxs("h2",{children:[c.jsx(Dw,{size:17}),"Review queue"]})]}),c.jsxs("span",{className:"standards-count",children:[G.length," pending"]})]}),c.jsxs("div",{className:"standards-controls",children:[c.jsxs("label",{className:"standards-search",children:[c.jsx(Ri,{size:14}),c.jsx("input",{value:R,onChange:H=>T(H.target.value),placeholder:"Search CAD field values…","aria-label":"Search standards","data-testid":"input-standards-search"})]}),c.jsxs("label",{className:"standards-filter",children:[c.jsx(op,{size:13}),c.jsxs("select",{"aria-label":"Filter by category",value:S,onChange:H=>A(H.target.value),"data-testid":"select-standards-category",children:[c.jsx("option",{value:"all",children:"All categories"}),Object.entries(Bv).map(([H,he])=>c.jsx("option",{value:H,children:he},H))]}),c.jsx(Ur,{size:13})]})]}),q&&c.jsx("div",{className:"standards-action-note",role:"status",children:q}),c.jsxs("div",{className:"standards-candidate-list",children:[_t.map(H=>{const he=Ee(H),Ne=H.item.sourceKind==="extracted-dwg"&&!!On(H.item.fields,"Block asset ID");return c.jsxs("article",{className:"candidate-card","data-testid":`candidate-${H.id}`,children:[c.jsxs("div",{className:"candidate-top",children:[c.jsxs("div",{className:"candidate-category",children:[c.jsx("span",{className:"candidate-glyph",children:c.jsx(Ei,{size:15})}),c.jsxs("span",{children:[c.jsx("strong",{children:vi(he)}),c.jsxs("small",{children:[bD(H,r)," · ",H.proposedScope==="project"?"Project proposal":H.proposedScope==="company"?"Pending review":"Scope not classified"]})]})]}),c.jsxs("span",{className:"candidate-status",children:[c.jsx("i",{}),"Needs review"]})]}),Ne&&c.jsxs("label",{className:"candidate-fallback-category",children:[c.jsx("span",{children:"Review entity as"}),c.jsxs("select",{value:he==="directionArrow"?"directionArrow":"symbol",onChange:ve=>{C(""),we(De=>({...De,[H.id]:ve.target.value}))},"aria-label":`Review entity type for ${H.item.name}`,disabled:m,"data-testid":`select-entity-role-${H.id}`,children:[c.jsx("option",{value:"symbol",children:"Equipment / instrument / component symbol"}),c.jsx("option",{value:"directionArrow",children:"Direction Arrow"})]}),he==="directionArrow"&&c.jsx("small",{children:"Kept separate from equipment matching. Source insert layers and rotations are retained for later pipe alignment."})]}),(he==="symbol"||he==="directionArrow")&&H.item.sourceKind==="extracted-dwg"&&On(H.item.fields,"Block asset ID")&&c.jsx(yD,{assetId:On(H.item.fields,"Block asset ID"),candidateId:H.id,blockName:On(H.item.fields,"Block name"),entityType:he,description:$[H.id]??(he==="directionArrow"?"Direction Arrow":On(H.item.fields,"Item description")),disabled:m,onDescriptionChange:ve=>Z(De=>({...De,[H.id]:ve}))}),c.jsx("div",{className:"candidate-fields","aria-label":`${vi(he)} CAD standard values`,children:H.item.fields.filter(ve=>he!=="directionArrow"||!["Fallback category","Target CAD layer","Wipeout mask boundary"].includes(ve.label)).map((ve,De)=>c.jsxs("div",{className:"candidate-field",children:[c.jsx("span",{children:ve.label}),c.jsx("strong",{children:ve.value||"—"})]},`${ve.label}-${De}`))}),he==="symbol"&&Ne&&c.jsxs(c.Fragment,{children:[c.jsxs("label",{className:"candidate-fallback-category",children:[c.jsxs("span",{children:["Fallback category ",c.jsx("small",{children:"Required for safe same-category substitution"})]}),c.jsx("input",{value:P[H.id]??H.item.fields.find(ve=>ve.label==="Fallback category")?.value??"",onChange:ve=>{C(""),z(De=>({...De,[H.id]:ve.target.value}))},placeholder:"For example: pump, valve, or instrument","aria-label":`Fallback category for ${H.item.name}`})]}),(P[H.id]??H.item.fields.find(ve=>ve.label==="Fallback category")?.value??"").trim().toLowerCase()==="valve"&&c.jsx(ub,{value:J[H.id]??H.item.fields.find(ve=>ve.label==="Wipeout mask boundary")?.value??"",disabled:m,onChange:ve=>{C(""),be(De=>({...De,[H.id]:ve}))}}),c.jsxs("label",{className:"candidate-fallback-category",children:[c.jsxs("span",{children:["Target CAD layer ",c.jsx("small",{children:"Actual approved layer; layer 0 is not allowed"})]}),c.jsxs("select",{value:Y[H.id]??H.item.fields.find(ve=>ve.label==="Target CAD layer")?.value??"",onChange:ve=>{C(""),ee(De=>({...De,[H.id]:ve.target.value}))},"aria-label":`Target CAD layer for ${H.item.name}`,disabled:m||Fr(H,t).length===0,children:[c.jsx("option",{value:"",children:Fr(H,t).length?"Select an approved CAD layer…":"Approve a compatible layer first"}),Fr(H,t).map(ve=>c.jsx("option",{value:ve,children:ve},ve))]}),c.jsx("small",{className:"candidate-layer-help",children:Fr(H,t).length?"The AutoCAD runner will put the inserted block reference on this layer.":"Review and approve the matching source layer first. No layer is guessed automatically."}),c.jsx("small",{className:"candidate-layer-help",children:"Stated Legends layers: equipment uses EQUIP or f_EQUIP; instruments use f_Inst. Extract and approve the matching layer before it appears here."})]})]}),c.jsxs("div",{className:"candidate-actions",children:[c.jsx("span",{className:"candidate-scope-note",children:H.proposedScope==="project"?"Approve into isolated project library":H.proposedScope==="company"?"Approve to the Legends Library":"Unclassified source · project-only approval"}),(()=>{const ve=he==="symbol"&&Ne;return H.proposedScope==="company"?c.jsxs("button",{className:"btn primary",onClick:()=>Be(H,"company"),disabled:m,title:ve&&Fr(H,t).length===0?"Approve a matching non-zero layer first.":void 0,"data-testid":`button-approve-company-${H.id}`,children:[c.jsx(io,{size:14}),"Approve to Legends Library"]}):c.jsxs("button",{className:"btn primary",onClick:()=>Be(H,"project"),disabled:m,title:ve&&Fr(H,t).length===0?"Approve a matching non-zero layer first.":void 0,"data-testid":`button-approve-project-${H.id}`,children:[c.jsx(io,{size:14}),"Approve to project"]})})(),c.jsx("button",{className:"btn subtle",onClick:()=>Re(H.id),disabled:m,"data-testid":`button-dismiss-${H.id}`,children:"Dismiss"})]})]},H.id)}),!_t.length&&c.jsxs("div",{className:"standards-empty",children:[c.jsx("span",{className:"empty-seal",children:G.length?c.jsx(Ri,{size:20}):c.jsx(zm,{size:20})}),c.jsx("strong",{children:G.length?"No source mappings match":"Review queue is clear"}),c.jsx("p",{children:G.length?"Try another field value or category.":"New source-derived standards will appear here for human review."}),R||S!=="all"?c.jsx("button",{className:"btn subtle",onClick:()=>{T(""),A("all")},children:"Clear filters"}):null]})]}),Me.length>k&&c.jsxs("div",{className:"candidate-pagination",children:[c.jsxs("span",{children:["Showing ",at*k+1,"–",Math.min((at+1)*k,Me.length)," of ",Me.length," matching mappings"]}),c.jsxs("div",{children:[c.jsx("button",{className:"btn subtle",onClick:()=>x(H=>Math.max(0,H-1)),disabled:at===0,children:"Previous"}),c.jsxs("span",{children:["Page ",at+1," of ",gt]}),c.jsx("button",{className:"btn subtle",onClick:()=>x(H=>Math.min(gt-1,H+1)),disabled:at>=gt-1,children:"Next"})]})]}),c.jsxs("footer",{className:"standards-list-foot",children:[c.jsx("span",{children:"CAD field values only"}),c.jsx("span",{children:"Source labels anonymized"})]})]}),!b&&c.jsxs("aside",{className:"standards-side",children:[c.jsxs("section",{className:"defaults-panel panel",children:[c.jsx("div",{className:"standards-panel-head",children:c.jsxs("div",{children:[c.jsx("span",{className:"standards-kicker",children:"ACTIVE CONFIGURATION"}),c.jsxs("h2",{children:[c.jsx(op,{size:16}),"Sheet-size defaults"]})]})}),c.jsxs("div",{className:"default-scope-tabs",role:"tablist","aria-label":"Defaults scope",children:[c.jsx("button",{role:"tab","aria-selected":v==="company",className:v==="company"?"selected":"",onClick:()=>E("company"),children:"Company"}),c.jsxs("button",{role:"tab","aria-selected":v==="projects",className:v==="projects"?"selected":"",onClick:()=>E("projects"),children:["Projects ",c.jsx("span",{children:ae.length})]})]}),v==="projects"&&c.jsx("div",{className:"project-picker",children:ae.length?c.jsxs("label",{children:[c.jsx("span",{children:"PROJECT LIBRARY"}),c.jsxs("div",{children:[c.jsx("select",{value:U,onChange:H=>L(H.target.value),"aria-label":"Select project library",children:ae.map(H=>c.jsx("option",{value:H,children:db(H,ae)},H))}),c.jsx(Ur,{size:14})]})]}):c.jsxs("div",{className:"project-none",children:[c.jsx("span",{className:"empty-seal",children:c.jsx(Ei,{size:17})}),c.jsx("strong",{children:"No project overrides yet"}),c.jsx("small",{children:"Project-specific standards will appear here once available."})]})}),c.jsxs("div",{className:"default-table",children:[c.jsxs("div",{className:"default-table-head",children:[c.jsx("span",{children:"DRAWING PURPOSE"}),c.jsx("span",{children:"SIZE"})]}),Ep.map(H=>{const he=v==="projects"&&U?t.projects[U]?.defaults[H]:void 0,Ne=he??t.companyDefaults[H];return c.jsxs("div",{className:"default-row",children:[c.jsxs("div",{children:[c.jsx("strong",{children:H}),v==="projects"&&c.jsx("small",{children:he?"Project override":"Inherited company default"})]}),v==="company"?c.jsxs("label",{className:"size-select",children:[c.jsx("select",{"aria-label":`${H} company sheet size`,value:t.companyDefaults[H],onChange:ve=>ue(H,ve.target.value),disabled:m,children:ms.map(ve=>c.jsx("option",{value:ve,children:ve},ve))}),c.jsx(Ur,{size:13})]}):U?c.jsxs("label",{className:`size-select ${he?"override":""}`,children:[c.jsx("select",{"aria-label":`${H} project sheet size`,value:Ne,onChange:ve=>pe(U,H,ve.target.value),disabled:m,children:ms.map(ve=>c.jsx("option",{value:ve,children:ve},ve))}),c.jsx(Ur,{size:13})]}):c.jsx("span",{className:"default-value",children:"—"})]},H)})]}),c.jsxs("div",{className:"defaults-note",children:[c.jsx(sp,{size:14}),c.jsx("span",{children:"Project selections change only that project. Legends Library defaults remain unchanged."})]})]}),c.jsxs("section",{className:"library-panel panel",children:[c.jsxs("div",{className:"standards-panel-head",children:[c.jsxs("div",{children:[c.jsx("span",{className:"standards-kicker",children:"APPROVED STANDARDS"}),c.jsxs("h2",{children:[c.jsx(Ei,{size:16}),v==="company"?"Legends Library":"Project library"]})]}),c.jsx("span",{className:"standards-count",children:B.length})]}),c.jsxs("div",{className:"approved-list",children:[B.map(H=>c.jsxs("article",{className:"approved-item",children:[c.jsxs("div",{className:"approved-item-head",children:[c.jsx("span",{className:"approved-glyph",children:c.jsx(io,{size:13})}),c.jsxs("div",{children:[c.jsx("strong",{children:vi(H.category)}),c.jsx("small",{children:v==="company"?"Legends Library standard":`${db(U,ae)} · project-only`})]})]}),c.jsx("div",{className:"approved-fields",children:H.fields.map((he,Ne)=>c.jsxs("div",{children:[c.jsx("span",{children:he.label}),c.jsx("strong",{children:he.value||"—"})]},`${he.label}-${Ne}`))}),H.category==="symbol"&&H.sourceKind==="extracted-dwg"&&On(H.fields,"Fallback category").toLowerCase()==="valve"&&c.jsxs(c.Fragment,{children:[c.jsx(ub,{value:de[H.id]??H.fields.find(he=>he.label==="Wipeout mask boundary")?.value??"",disabled:m,onChange:he=>{C(""),ne(Ne=>({...Ne,[H.id]:he}))}}),c.jsx("div",{className:"approved-mask-actions",children:c.jsxs("button",{type:"button",className:"btn primary",disabled:m,onClick:()=>xt(H.id,H.fields),"data-testid":`button-save-valve-mask-${H.id}`,children:[c.jsx(io,{size:13}),"Save reviewed outline"]})})]})]},H.id)),!B.length&&c.jsxs("div",{className:"approved-empty",children:[c.jsx("span",{className:"empty-seal",children:c.jsx(Ei,{size:18})}),c.jsx("strong",{children:v==="company"?"No approved Legends Library standards":"No standards in this project"}),c.jsx("small",{children:v==="company"?"Review and approve source mappings to build the Legends Library.":"Project-approved standards remain isolated from Legends Library defaults."})]})]}),c.jsxs("footer",{className:"library-foot",children:[c.jsx("span",{children:"Visible values are standards fields"}),c.jsx("span",{children:"Descriptions hidden"})]})]})]})]}),c.jsxs("footer",{className:"standards-page-foot",children:[c.jsx("span",{children:"LOCAL-FIRST ENGINEERING WORKSPACE"}),c.jsx("span",{children:b?"Only approved mappings are offered to the CAD runner":"Legends Library and project standards are reviewed separately"})]})]})]})}function pb({backHref:t}){const[r]=j.useState(()=>{try{return{library:jn(),canSave:!0,error:""}}catch(S){return{library:jS(),canSave:!1,error:S instanceof Error?S.message:"The local standards library could not be loaded."}}}),[s,o]=j.useState(r.library),l=j.useRef(r.library),[u,g]=j.useState(r.canSave),[p,y]=j.useState(r.error),m=S=>{if(!u)return y("The local library could not be read safely. Its saved contents were left unchanged."),!1;let A;try{A=S(l.current)}catch(I){return y(I instanceof Error?I.message:"The standards change could not be applied."),!1}try{return Li(A),l.current=A,o(A),y(""),!0}catch(I){const L=I instanceof Error?I.message:"The standards change could not be saved locally.";return L.startsWith("This browser could not save the CAD standards locally.")&&g(!1),y(L),!1}},b=(S,A,I)=>m(L=>uc(L,S,"company",A,I)),f=(S,A,I)=>m(L=>uc(L,S,"project",A,I)),v=(S,A)=>m(I=>VS(I,S,A)),E=S=>m(A=>GS(A,S)),R=(S,A)=>m(I=>FS(I,S,A)),T=(S,A,I)=>{const L=l.current.projects[S]?.projectName??`Project ${String(Object.keys(l.current.projects).sort().indexOf(S)+1).padStart(2,"0")}`;m(N=>XS(N,S,L,A,I))};return c.jsx(vD,{library:s,reviewCandidates:s.reviewCandidates,reviewOnly:!0,backHref:t,onApproveCompany:b,onApproveProject:f,onUpdateReviewedItem:v,onDismiss:E,onSetCompanyDefault:R,onSetProjectDefault:T,storageNotice:p,readOnly:!u})}const ED="/pid-mapping-studio-app/".replace(/\/$/,"");function wD(){const[t]=Tb();return t==="/admin/library"||t.startsWith("/sign-in")||t.startsWith("/sign-up")?c.jsx(Ex,{to:"/"}):t==="/portal"||t==="/library"||t==="/"?c.jsx(I1,{}):t==="/workspace/pfd"?c.jsx(rb,{discipline:"pfd"}):t==="/workspace/pid"?c.jsx(rb,{discipline:"pid"}):t==="/workspace/pfd/engineering-data"?c.jsx(cb,{discipline:"pfd"}):t==="/workspace/pid/engineering-data"?c.jsx(cb,{discipline:"pid"}):t==="/standards-review/pfd"?c.jsx(pb,{backHref:"/workspace/pfd"}):t==="/standards-review/pid"?c.jsx(pb,{backHref:"/workspace/pid"}):c.jsx(L1,{})}function xD(){return c.jsx(vx,{base:ED,children:c.jsx(_1,{children:c.jsx(wD,{})})})}Up.createRoot(document.getElementById("root"),{onCaughtError:(t,r)=>{console.error(t,r.componentStack)}}).render(c.jsx(xD,{}));export{wn as _,SD as a,ZS as c,ji as g,Qp as v,AD as w};
